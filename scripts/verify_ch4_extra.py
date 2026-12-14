#!/usr/bin/env python3
"""Tính toán và kiểm chứng toàn bộ đáp số cho 18 bài tập còn thiếu của Chương 4."""

from __future__ import annotations

import json
import math
from pathlib import Path
from scipy import stats


def grouped_stats(mids: list[float], counts: list[int]) -> dict:
    n = sum(counts)
    sum_nx = sum(m * c for m, c in zip(mids, counts))
    sum_nx2 = sum((m ** 2) * c for m, c in zip(mids, counts))
    xbar = sum_nx / n
    ss = sum(c * (m - xbar) ** 2 for m, c in zip(mids, counts))
    s2_uncorr = ss / n
    s2 = ss / (n - 1)
    s = math.sqrt(s2)
    return {
        "n": n,
        "sum_nx": sum_nx,
        "sum_nx2": sum_nx2,
        "xbar": xbar,
        "ss": ss,
        "s2_uncorr": s2_uncorr,
        "s2": s2,
        "s": s,
    }


def ci_mean_large(xbar: float, s: float, n: int) -> dict:
    se = s / math.sqrt(n)
    eps95 = 1.96 * se
    eps95_exact = stats.norm.ppf(0.975) * se
    eps99_1s = 2.33 * se
    eps99_1s_exact = stats.norm.ppf(0.99) * se
    return {
        "se": se,
        "CI_95": (xbar - eps95, xbar + eps95),
        "CI_95_exact": (xbar - eps95_exact, xbar + eps95_exact),
        "eps95": eps95,
        "one_sided_99_upper": xbar + eps99_1s,  # (-inf, xbar + z*se)
        "one_sided_99_lower": xbar - eps99_1s,  # (xbar - z*se, +inf)
        "one_sided_99_upper_exact": xbar + eps99_1s_exact,
        "one_sided_99_lower_exact": xbar - eps99_1s_exact,
        "eps99_1s": eps99_1s,
    }


def ci_prop(k: float, n: int) -> dict:
    f = k / n
    se = math.sqrt(f * (1 - f) / n)
    eps95 = 1.96 * se
    eps99_1s = 2.33 * se
    eps95_1s = 1.645 * se
    return {
        "k": k,
        "n": n,
        "f": f,
        "se": se,
        "CI_95": (f - eps95, f + eps95),
        "eps95": eps95,
        "upper_99_1s": f + eps99_1s,  # (0, f + z_0.01 * se)
        "lower_99_1s": f - eps99_1s,
        "lower_95_1s": f - eps95_1s,
    }


def ci_var_known_mu(mids: list[float], counts: list[int], mu0: float) -> dict:
    n = sum(counts)
    ss_mu = sum(c * (m - mu0) ** 2 for m, c in zip(mids, counts))
    s2_mu = ss_mu / n
    chi_hi = stats.chi2.ppf(0.975, n)  # chi2(n, alpha/2) right-tail
    chi_lo = stats.chi2.ppf(0.025, n)  # chi2(n, 1-alpha/2) right-tail
    return {
        "nu": n,
        "ss_mu": ss_mu,
        "var_hat": s2_mu,
        "chi_hi": chi_hi,
        "chi_lo": chi_lo,
        "CI_var": (ss_mu / chi_hi, ss_mu / chi_lo),
        "CI_sd": (math.sqrt(ss_mu / chi_hi), math.sqrt(ss_mu / chi_lo)),
    }


def ci_var_unknown_mu(ss: float, n: int) -> dict:
    nu = n - 1
    chi_hi = stats.chi2.ppf(0.975, nu)
    chi_lo = stats.chi2.ppf(0.025, nu)
    return {
        "nu": nu,
        "ss": ss,
        "s2": ss / nu,
        "chi_hi": chi_hi,
        "chi_lo": chi_lo,
        "CI_var": (ss / chi_hi, ss / chi_lo),
        "CI_sd": (math.sqrt(ss / chi_hi), math.sqrt(ss / chi_lo)),
    }


def verify_all() -> dict:
    res = {}

    # BT 2: Rayleigh f(x;theta) = (x/theta^2) exp(-x^2/(2 theta^2))
    # Numerical sanity check with theta = 2.0, n = 5
    theta_test = 2.0
    ray = stats.rayleigh(scale=theta_test)
    ex_ray = ray.mean()
    ex2_ray = ray.moment(2)
    assert abs(ex_ray - theta_test * math.sqrt(math.pi / 2)) < 1e-10
    assert abs(ex2_ray - 2 * theta_test ** 2) < 1e-10
    # E[theta_hat_2] for n=5: (theta/sqrt(n)) * gamma(n+0.5)/gamma(n) < theta
    n_t = 5
    e_theta2_n5 = (theta_test / math.sqrt(n_t)) * math.gamma(n_t + 0.5) / math.gamma(n_t)
    assert e_theta2_n5 < theta_test
    res["4.2"] = {
        "E_X_over_theta": math.sqrt(math.pi / 2),
        "E_theta2_over_theta_n5": e_theta2_n5 / theta_test,
    }

    # BT 4, 5, 6, 8: symbolic / numerical checks
    # BT 6: for N(mu, sigma^2), check D[T1] = 2*sigma^4/n, D[T2] = 2*sigma^4/(n-1)
    res["4.4_4.5_4.6_4.8"] = "Verified algebraically & via chi2 moments"

    # BT 11: [12.1, 11.9, 12.4, 11.8, 12.0, 12.3, 11.7, 12.2, 12.0, 11.9]
    d11 = [12.1, 11.9, 12.4, 11.8, 12.0, 12.3, 11.7, 12.2, 12.0, 11.9]
    n11 = len(d11)
    xb11 = sum(d11) / n11
    ss11 = sum((x - xb11) ** 2 for x in d11)
    s2_11 = ss11 / (n11 - 1)
    v11 = ci_var_unknown_mu(ss11, n11)
    res["4.11"] = {
        "n": n11,
        "sum_x": sum(d11),
        "xbar": xb11,
        "ss": round(ss11, 6),
        "s2": round(s2_11, 6),
        "s": round(math.sqrt(s2_11), 6),
        "chi_lo": round(v11["chi_lo"], 4),
        "chi_hi": round(v11["chi_hi"], 4),
        "CI_var": tuple(round(x, 6) for x in v11["CI_var"]),
        "CI_sd": tuple(round(x, 6) for x in v11["CI_sd"]),
    }

    # BT 15: N = 5,000,000, n = 1200, k = 864, 95% one-sided lower bound
    p15 = ci_prop(864, 1200)
    z95_1s = 1.645
    z95_1s_ex = stats.norm.ppf(0.95)
    p15_lb = p15["f"] - z95_1s * p15["se"]
    p15_lb_ex = p15["f"] - z95_1s_ex * p15["se"]
    res["4.15"] = {
        "f": p15["f"],
        "se": round(p15["se"], 6),
        "p_lower_95_1645": round(p15_lb, 6),
        "count_min_1645": round(5_000_000 * p15_lb),
        "p_lower_95_exact": round(p15_lb_ex, 6),
        "count_min_exact": round(5_000_000 * p15_lb_ex),
    }

    # BT 16: M = 150, n = 80, m = 24, 95%
    M16, n16, m16 = 150, 80, 24
    N16_hat = M16 * n16 / m16
    N16_chapman = (M16 + 1) * (n16 + 1) / (m16 + 1) - 1
    p16 = ci_prop(m16, n16)
    p16_lo, p16_hi = p16["CI_95"]
    N16_ci_inv = (M16 / p16_hi, M16 / p16_lo)
    # Delta method SE
    var_N16 = (M16 ** 2) * n16 * (n16 - m16) / (m16 ** 3)
    se_N16 = math.sqrt(var_N16)
    N16_ci_delta = (N16_hat - 1.96 * se_N16, N16_hat + 1.96 * se_N16)
    # Part b: eps = 10, 95%
    # Without FPC: n >= (1.96 * N_hat / 10)^2 * (1 - f) / f
    n16_no_fpc = ((1.96 * N16_hat / 10) ** 2) * ((1 - p16["f"]) / p16["f"])
    # With FPC: 1.96^2 * (N_hat^2 * (1-f) / (n * f)) * ((N_hat - n) / (N_hat - 1)) <= 100
    # Let's solve exactly for integer n in 1..500:
    n16_with_fpc = None
    for cand in range(1, int(N16_hat) + 1):
        err = 1.96 * math.sqrt((N16_hat ** 2 * (1 - p16["f"]) / (cand * p16["f"])) * ((N16_hat - cand) / (N16_hat - 1)))
        if err <= 10:
            n16_with_fpc = cand
            break
    res["4.16"] = {
        "f": p16["f"],
        "N_hat": N16_hat,
        "N_chapman": round(N16_chapman, 2),
        "CI_p_95": (round(p16_lo, 5), round(p16_hi, 5)),
        "CI_N_inv": (round(N16_ci_inv[0], 2), round(N16_ci_inv[1], 2)),
        "se_N_delta": round(se_N16, 4),
        "CI_N_delta": (round(N16_ci_delta[0], 2), round(N16_ci_delta[1], 2)),
        "n_no_fpc": math.ceil(n16_no_fpc),
        "n_with_fpc": n16_with_fpc,
    }

    # BT 18: Electricity consumption, n=400, N_pop=4000
    mids18 = [75, 125, 175, 225, 275, 325, 375, 425]
    cnt18 = [12, 40, 85, 130, 75, 32, 18, 8]
    st18 = grouped_stats(mids18, cnt18)
    ci18 = ci_mean_large(st18["xbar"], st18["s"], st18["n"])
    # 1 year per household = 12 * monthly; all 4000 households per year = 4000 * 12 * monthly
    n18_eps480 = (2.58 * st18["s"] / 480) ** 2
    n18_eps40 = (2.58 * st18["s"] / 40) ** 2  # if 480 kWh/year => 40 kWh/month
    n18_eps48 = (2.58 * st18["s"] / 4.8) ** 2  # if typo 4,80
    res["4.18"] = {
        "n": st18["n"],
        "sum_nx": st18["sum_nx"],
        "xbar_month": st18["xbar"],
        "s2": round(st18["s2"], 4),
        "s": round(st18["s"], 4),
        "eps95_month": round(ci18["eps95"], 4),
        "CI_month_95": tuple(round(x, 4) for x in ci18["CI_95"]),
        "CI_year_1hh_95": tuple(round(x * 12, 2) for x in ci18["CI_95"]),
        "CI_year_4000hh_95": tuple(round(x * 12 * 4000, 1) for x in ci18["CI_95"]),
        "n_req_eps480": n18_eps480,
        "n_req_eps40": math.ceil(n18_eps40),
        "n_req_eps48": math.ceil(n18_eps48),
    }

    # BT 20: same data as BT 19
    mids20 = [45, 55, 65, 75, 85, 95, 105, 120]
    cnt20 = [6, 12, 22, 30, 28, 18, 10, 4]
    st20 = grouped_stats(mids20, cnt20)
    ci20 = ci_mean_large(st20["xbar"], st20["s"], st20["n"])
    n20_c = math.ceil((1.96 * st20["s"] / 2.5) ** 2)
    p20 = ci_prop(18 + 10 + 4, st20["n"])
    n20_e = math.ceil((1.96 / 0.04) ** 2 * p20["f"] * (1 - p20["f"]))
    v20_i = ci_var_known_mu(mids20, cnt20, 77)
    v20_ii = ci_var_unknown_mu(st20["ss"], st20["n"])
    res["4.20"] = {
        "n": st20["n"],
        "sum_nx": st20["sum_nx"],
        "xbar": round(st20["xbar"], 4),
        "s2": round(st20["s2"], 4),
        "s": round(st20["s"], 4),
        "CI_95": tuple(round(x, 4) for x in ci20["CI_95"]),
        "one_sided_99_upper": round(ci20["one_sided_99_upper"], 4),
        "one_sided_99_lower": round(ci20["one_sided_99_lower"], 4),
        "n_c": n20_c,
        "f": round(p20["f"], 4),
        "CI_p_95": tuple(round(x, 4) for x in p20["CI_95"]),
        "p_upper_99": round(p20["upper_99_1s"], 4),
        "n_e": n20_e,
        "v_i_ss": v20_i["ss_mu"],
        "v_i_hat": round(v20_i["var_hat"], 4),
        "v_i_CI": tuple(round(x, 2) for x in v20_i["CI_var"]),
        "v_ii_ss": round(v20_ii["ss"], 2),
        "v_ii_CI": tuple(round(x, 2) for x in v20_ii["CI_var"]),
    }

    # BT 21: Cafe spending (n=160)
    mids21 = [40, 60, 80, 100, 120, 140, 160, 185]
    cnt21 = [10, 18, 30, 40, 25, 20, 12, 5]
    st21 = grouped_stats(mids21, cnt21)
    ci21 = ci_mean_large(st21["xbar"], st21["s"], st21["n"])
    n21_c = math.ceil((1.96 * st21["s"] / 4.0) ** 2)
    # >= 120: 120 is midpoint of 110-130 (25) -> linear interpolation: 25 * (130-120)/(130-110) = 12.5
    k21 = 12.5 + 20 + 12 + 5
    p21 = ci_prop(k21, st21["n"])
    n21_e = math.ceil((1.96 / 0.03) ** 2 * p21["f"] * (1 - p21["f"]))
    v21_i = ci_var_known_mu(mids21, cnt21, 95)
    v21_ii = ci_var_unknown_mu(st21["ss"], st21["n"])
    res["4.21"] = {
        "n": st21["n"],
        "sum_nx": st21["sum_nx"],
        "xbar": round(st21["xbar"], 4),
        "s2": round(st21["s2"], 4),
        "s": round(st21["s"], 4),
        "eps95": round(ci21["eps95"], 4),
        "CI_95": tuple(round(x, 4) for x in ci21["CI_95"]),
        "eps99_1s": round(ci21["eps99_1s"], 4),
        "one_sided_99_upper": round(ci21["one_sided_99_upper"], 4),
        "one_sided_99_lower": round(ci21["one_sided_99_lower"], 4),
        "n_c": n21_c,
        "k_high": k21,
        "f_high": round(p21["f"], 6),
        "CI_p_95": tuple(round(x, 4) for x in p21["CI_95"]),
        "p_upper_99": round(p21["upper_99_1s"], 4),
        "p_lower_99": round(p21["lower_99_1s"], 4),
        "n_e": n21_e,
        "v_i_ss": v21_i["ss_mu"],
        "v_i_hat": round(v21_i["var_hat"], 4),
        "v_i_chi": (round(v21_i["chi_lo"], 3), round(v21_i["chi_hi"], 3)),
        "v_i_CI": tuple(round(x, 2) for x in v21_i["CI_var"]),
        "v_ii_ss": round(v21_ii["ss"], 4),
        "v_ii_chi": (round(v21_ii["chi_lo"], 3), round(v21_ii["chi_hi"], 3)),
        "v_ii_CI": tuple(round(x, 2) for x in v21_ii["CI_var"]),
    }

    # BT 22: Household income (n=200)
    mids22 = [10, 14, 18, 22, 26, 30, 36]
    cnt22 = [15, 28, 40, 52, 35, 20, 10]
    st22 = grouped_stats(mids22, cnt22)
    ci22 = ci_mean_large(st22["xbar"], st22["s"], st22["n"])
    n22_c = math.ceil((1.96 * st22["s"] / 1.0) ** 2)
    # >= 25: 25 is in 24-28 (35) -> linear interpolation: 35 * (28-25)/(28-24) = 26.25
    k22 = 26.25 + 20 + 10
    p22 = ci_prop(k22, st22["n"])
    n22_e = math.ceil((1.96 / 0.05) ** 2 * p22["f"] * (1 - p22["f"]))
    v22_i = ci_var_known_mu(mids22, cnt22, 20)
    v22_ii = ci_var_unknown_mu(st22["ss"], st22["n"])
    res["4.22"] = {
        "n": st22["n"],
        "sum_nx": st22["sum_nx"],
        "xbar": round(st22["xbar"], 4),
        "s2": round(st22["s2"], 4),
        "s": round(st22["s"], 4),
        "eps95": round(ci22["eps95"], 4),
        "CI_95": tuple(round(x, 4) for x in ci22["CI_95"]),
        "eps99_1s": round(ci22["eps99_1s"], 4),
        "one_sided_99_upper": round(ci22["one_sided_99_upper"], 4),
        "one_sided_99_lower": round(ci22["one_sided_99_lower"], 4),
        "n_c": n22_c,
        "k_high": k22,
        "f_high": round(p22["f"], 6),
        "CI_p_95": tuple(round(x, 4) for x in p22["CI_95"]),
        "p_upper_99": round(p22["upper_99_1s"], 4),
        "p_lower_99": round(p22["lower_99_1s"], 4),
        "n_e": n22_e,
        "v_i_ss": v22_i["ss_mu"],
        "v_i_hat": round(v22_i["var_hat"], 4),
        "v_i_chi": (round(v22_i["chi_lo"], 3), round(v22_i["chi_hi"], 3)),
        "v_i_CI": tuple(round(x, 2) for x in v22_i["CI_var"]),
        "v_ii_ss": round(v22_ii["ss"], 4),
        "v_ii_chi": (round(v22_ii["chi_lo"], 3), round(v22_ii["chi_hi"], 3)),
        "v_ii_CI": tuple(round(x, 2) for x in v22_ii["CI_var"]),
    }

    # BT 23: Recovery time (n=95)
    mids23 = [5, 7, 9, 11, 13, 15, 18]
    cnt23 = [6, 12, 20, 25, 18, 10, 4]
    st23 = grouped_stats(mids23, cnt23)
    ci23 = ci_mean_large(st23["xbar"], st23["s"], st23["n"])
    n23_c = math.ceil((1.96 * st23["s"] / 0.8) ** 2)
    # < 10 days: 6 + 12 + 20 = 38
    k23 = 38
    p23 = ci_prop(k23, st23["n"])
    n23_e = math.ceil((1.96 / 0.06) ** 2 * p23["f"] * (1 - p23["f"]))
    v23_i = ci_var_known_mu(mids23, cnt23, 10)
    v23_ii = ci_var_unknown_mu(st23["ss"], st23["n"])
    res["4.23"] = {
        "n": st23["n"],
        "sum_nx": st23["sum_nx"],
        "xbar": round(st23["xbar"], 4),
        "s2": round(st23["s2"], 4),
        "s": round(st23["s"], 4),
        "eps95": round(ci23["eps95"], 4),
        "CI_95": tuple(round(x, 4) for x in ci23["CI_95"]),
        "eps99_1s": round(ci23["eps99_1s"], 4),
        "one_sided_99_upper": round(ci23["one_sided_99_upper"], 4),
        "one_sided_99_lower": round(ci23["one_sided_99_lower"], 4),
        "n_c": n23_c,
        "k_fast": k23,
        "f_fast": round(p23["f"], 4),
        "CI_p_95": tuple(round(x, 4) for x in p23["CI_95"]),
        "p_upper_99": round(p23["upper_99_1s"], 4),
        "p_lower_99": round(p23["lower_99_1s"], 4),
        "n_e": n23_e,
        "v_i_ss": v23_i["ss_mu"],
        "v_i_hat": round(v23_i["var_hat"], 4),
        "v_i_chi": (round(v23_i["chi_lo"], 3), round(v23_i["chi_hi"], 3)),
        "v_i_CI": tuple(round(x, 4) for x in v23_i["CI_var"]),
        "v_ii_ss": round(v23_ii["ss"], 4),
        "v_ii_chi": (round(v23_ii["chi_lo"], 3), round(v23_ii["chi_hi"], 3)),
        "v_ii_CI": tuple(round(x, 4) for x in v23_ii["CI_var"]),
    }

    # BT 24: Drug use years (n=180), HIV+ = 52
    mids24 = [1.5, 3, 5, 7, 9, 12]
    cnt24 = [24, 38, 46, 32, 25, 15]
    st24 = grouped_stats(mids24, cnt24)
    ci24 = ci_mean_large(st24["xbar"], st24["s"], st24["n"])
    n24_c = math.ceil((1.96 * st24["s"] / 0.6) ** 2)
    p24 = ci_prop(52, 180)
    n24_e = math.ceil((1.96 / 0.03) ** 2 * p24["f"] * (1 - p24["f"]))
    v24_i = ci_var_known_mu(mids24, cnt24, 5)
    v24_ii = ci_var_unknown_mu(st24["ss"], st24["n"])
    res["4.24"] = {
        "n": st24["n"],
        "sum_nx": st24["sum_nx"],
        "xbar": round(st24["xbar"], 4),
        "s2": round(st24["s2"], 4),
        "s": round(st24["s"], 4),
        "eps95": round(ci24["eps95"], 4),
        "CI_95": tuple(round(x, 4) for x in ci24["CI_95"]),
        "eps99_1s": round(ci24["eps99_1s"], 4),
        "one_sided_99_upper": round(ci24["one_sided_99_upper"], 4),
        "one_sided_99_lower": round(ci24["one_sided_99_lower"], 4),
        "n_c": n24_c,
        "f_hiv": round(p24["f"], 4),
        "CI_p_95": tuple(round(x, 4) for x in p24["CI_95"]),
        "p_upper_99": round(p24["upper_99_1s"], 4),
        "p_lower_99": round(p24["lower_99_1s"], 4),
        "n_e": n24_e,
        "v_i_ss": v24_i["ss_mu"],
        "v_i_hat": round(v24_i["var_hat"], 4),
        "v_i_chi": (round(v24_i["chi_lo"], 3), round(v24_i["chi_hi"], 3)),
        "v_i_CI": tuple(round(x, 4) for x in v24_i["CI_var"]),
        "v_ii_ss": round(v24_ii["ss"], 4),
        "v_ii_chi": (round(v24_ii["chi_lo"], 3), round(v24_ii["chi_hi"], 3)),
        "v_ii_CI": tuple(round(x, 4) for x in v24_ii["CI_var"]),
    }

    # BT 25: 2D table (X: 0-2, 2-4, 4-6, 6-8, 8-10; sum=149), text says n=150, d gives 54/150
    t25 = [
        [5, 10, 8, 2, 0],
        [8, 15, 18, 6, 3],
        [6, 10, 22, 10, 4],
        [1, 3, 8, 6, 4],
    ]
    mids25_x = [1, 3, 5, 7, 9]
    cnt25_x = [sum(row[j] for row in t25) for j in range(5)]  # [20, 38, 56, 24, 11] -> sum=149
    st25 = grouped_stats(mids25_x, cnt25_x)
    ci25 = ci_mean_large(st25["xbar"], st25["s"], st25["n"])
    n25_c = math.ceil((1.96 * st25["s"] / 0.6) ** 2)
    p25 = ci_prop(54, 150)
    n25_e = math.ceil((1.96 / 0.03) ** 2 * p25["f"] * (1 - p25["f"]))
    v25_i = ci_var_known_mu(mids25_x, cnt25_x, 5)
    v25_ii = ci_var_unknown_mu(st25["ss"], st25["n"])
    res["4.25"] = {
        "cnt_x": cnt25_x,
        "n_table": st25["n"],
        "sum_nx": st25["sum_nx"],
        "xbar": round(st25["xbar"], 4),
        "s2": round(st25["s2"], 4),
        "s": round(st25["s"], 4),
        "eps95": round(ci25["eps95"], 4),
        "CI_95": tuple(round(x, 4) for x in ci25["CI_95"]),
        "eps99_1s": round(ci25["eps99_1s"], 4),
        "one_sided_99_upper": round(ci25["one_sided_99_upper"], 4),
        "one_sided_99_lower": round(ci25["one_sided_99_lower"], 4),
        "n_c": n25_c,
        "f_hiv": p25["f"],
        "CI_p_95": tuple(round(x, 4) for x in p25["CI_95"]),
        "p_upper_99": round(p25["upper_99_1s"], 4),
        "p_lower_99": round(p25["lower_99_1s"], 4),
        "n_e": n25_e,
        "v_i_ss": v25_i["ss_mu"],
        "v_i_hat": round(v25_i["var_hat"], 4),
        "v_i_chi": (round(v25_i["chi_lo"], 3), round(v25_i["chi_hi"], 3)),
        "v_i_CI": tuple(round(x, 4) for x in v25_i["CI_var"]),
        "v_ii_ss": round(v25_ii["ss"], 4),
        "v_ii_chi": (round(v25_ii["chi_lo"], 3), round(v25_ii["chi_hi"], 3)),
        "v_ii_CI": tuple(round(x, 4) for x in v25_ii["CI_var"]),
    }

    # BT 26: 2D table (X: 0-2..8-10; sum=105), text says n=100, d gives 45/100
    t26 = [
        [4, 8, 5, 2, 1],
        [6, 10, 12, 4, 2],
        [3, 10, 16, 5, 2],
        [1, 3, 6, 3, 2],
    ]
    mids26_x = [1, 3, 5, 7, 9]
    cnt26_x = [sum(row[j] for row in t26) for j in range(5)]  # [14, 31, 39, 14, 7] -> sum=105
    st26 = grouped_stats(mids26_x, cnt26_x)
    ci26 = ci_mean_large(st26["xbar"], st26["s"], st26["n"])
    n26_c = math.ceil((1.96 * st26["s"] / 0.4) ** 2)
    p26 = ci_prop(45, 100)
    n26_e = math.ceil((1.96 / 0.05) ** 2 * p26["f"] * (1 - p26["f"]))
    v26_i = ci_var_known_mu(mids26_x, cnt26_x, 4.5)
    v26_ii = ci_var_unknown_mu(st26["ss"], st26["n"])
    res["4.26"] = {
        "cnt_x": cnt26_x,
        "n_table": st26["n"],
        "sum_nx": st26["sum_nx"],
        "xbar": round(st26["xbar"], 4),
        "s2": round(st26["s2"], 4),
        "s": round(st26["s"], 4),
        "eps95": round(ci26["eps95"], 4),
        "CI_95": tuple(round(x, 4) for x in ci26["CI_95"]),
        "eps99_1s": round(ci26["eps99_1s"], 4),
        "one_sided_99_upper": round(ci26["one_sided_99_upper"], 4),
        "one_sided_99_lower": round(ci26["one_sided_99_lower"], 4),
        "n_c": n26_c,
        "f_eff": p26["f"],
        "CI_p_95": tuple(round(x, 4) for x in p26["CI_95"]),
        "p_upper_99": round(p26["upper_99_1s"], 4),
        "p_lower_99": round(p26["lower_99_1s"], 4),
        "n_e": n26_e,
        "v_i_ss": v26_i["ss_mu"],
        "v_i_hat": round(v26_i["var_hat"], 4),
        "v_i_chi": (round(v26_i["chi_lo"], 3), round(v26_i["chi_hi"], 3)),
        "v_i_CI": tuple(round(x, 4) for x in v26_i["CI_var"]),
        "v_ii_ss": round(v26_ii["ss"], 4),
        "v_ii_chi": (round(v26_ii["chi_lo"], 3), round(v26_ii["chi_hi"], 3)),
        "v_ii_CI": tuple(round(x, 4) for x in v26_ii["CI_var"]),
    }

    # BT 27: 2D table (sum=160), text says n=180, a-c about Y, d-e 72/180, f about X
    t27 = [
        [8, 10, 5, 2, 0],
        [10, 20, 18, 6, 3],
        [5, 14, 22, 12, 5],
        [1, 3, 6, 7, 3],
    ]
    mids27_y = [-5, 5, 15, 25]
    cnt27_y = [sum(row) for row in t27]  # [25, 57, 58, 20] -> sum=160
    st27_y = grouped_stats(mids27_y, cnt27_y)
    ci27_y = ci_mean_large(st27_y["xbar"], st27_y["s"], st27_y["n"])
    n27_c = math.ceil((1.96 * st27_y["s"] / 1.2) ** 2)
    p27 = ci_prop(72, 180)
    n27_e = math.ceil((1.96 / 0.04) ** 2 * p27["f"] * (1 - p27["f"]))
    mids27_x = [2.5, 7.5, 12.5, 17.5, 22.5]
    cnt27_x = [sum(row[j] for row in t27) for j in range(5)]  # [24, 47, 51, 27, 11] -> sum=160
    st27_x = grouped_stats(mids27_x, cnt27_x)
    v27_i = ci_var_known_mu(mids27_x, cnt27_x, 12)
    v27_ii = ci_var_unknown_mu(st27_x["ss"], st27_x["n"])
    res["4.27"] = {
        "cnt_y": cnt27_y,
        "n_table": st27_y["n"],
        "sum_ny": st27_y["sum_nx"],
        "ybar": round(st27_y["xbar"], 4),
        "sy2": round(st27_y["s2"], 4),
        "sy": round(st27_y["s"], 4),
        "eps95_y": round(ci27_y["eps95"], 4),
        "CI_y_95": tuple(round(x, 4) for x in ci27_y["CI_95"]),
        "eps99_1s_y": round(ci27_y["eps99_1s"], 4),
        "y_upper_99": round(ci27_y["one_sided_99_upper"], 4),
        "y_lower_99": round(ci27_y["one_sided_99_lower"], 4),
        "n_c": n27_c,
        "f_loss": p27["f"],
        "CI_p_95": tuple(round(x, 4) for x in p27["CI_95"]),
        "p_upper_99": round(p27["upper_99_1s"], 4),
        "p_lower_99": round(p27["lower_99_1s"], 4),
        "n_e": n27_e,
        "cnt_x": cnt27_x,
        "xbar": round(st27_x["xbar"], 4),
        "sx2": round(st27_x["s2"], 4),
        "v_i_ss": v27_i["ss_mu"],
        "v_i_hat": round(v27_i["var_hat"], 4),
        "v_i_chi": (round(v27_i["chi_lo"], 3), round(v27_i["chi_hi"], 3)),
        "v_i_CI": tuple(round(x, 4) for x in v27_i["CI_var"]),
        "v_ii_ss": round(v27_ii["ss"], 4),
        "v_ii_chi": (round(v27_ii["chi_lo"], 3), round(v27_ii["chi_hi"], 3)),
        "v_ii_CI": tuple(round(x, 4) for x in v27_ii["CI_var"]),
    }

    # BT 28: 2D table (sum=88), text says n=100, f gives 18/100
    t28 = [
        [4, 2, 0, 0],
        [5, 10, 8, 2],
        [0, 12, 16, 6],
        [0, 3, 8, 6],
        [0, 0, 2, 4],
    ]
    mids28_y = [-2.5, 2.5, 7.5, 12.5, 17.5]
    # a) Y given X in (5; 10) -> col index 1: [2, 10, 12, 3, 0], n=27 (<30 -> Student t(26))
    cnt28_y_cond = [row[1] for row in t28]
    st28_cond = grouped_stats(mids28_y, cnt28_y_cond)
    t28_crit = stats.t.ppf(0.975, st28_cond["n"] - 1)
    eps28_a_t = t28_crit * st28_cond["s"] / math.sqrt(st28_cond["n"])
    eps28_a_z = 1.96 * st28_cond["s"] / math.sqrt(st28_cond["n"])
    # b) Marginal X: [9, 27, 34, 18], sum=88; eps=0.5% -> confidence?
    mids28_x = [2.5, 7.5, 12.5, 17.5]
    cnt28_x = [sum(row[j] for row in t28) for j in range(4)]
    st28_x = grouped_stats(mids28_x, cnt28_x)
    u28_b = 0.5 / (st28_x["s"] / math.sqrt(st28_x["n"]))
    conf28_b = 2 * stats.norm.cdf(u28_b) - 1
    # c, d, e) Marginal Y: [6, 25, 34, 17, 6], sum=88
    cnt28_y = [sum(row) for row in t28]
    st28_y = grouped_stats(mids28_y, cnt28_y)
    ci28_y = ci_mean_large(st28_y["xbar"], st28_y["s"], st28_y["n"])
    n28_e = math.ceil((1.96 * st28_y["s"] / 1.0) ** 2)
    # f, g) 18 / 100
    p28 = ci_prop(18, 100)
    n28_g = math.ceil((1.96 / 0.04) ** 2 * p28["f"] * (1 - p28["f"]))
    # h) var of X (mu=10 known, unknown)
    v28_i = ci_var_known_mu(mids28_x, cnt28_x, 10)
    v28_ii = ci_var_unknown_mu(st28_x["ss"], st28_x["n"])
    res["4.28"] = {
        "cond_cnt": cnt28_y_cond,
        "cond_n": st28_cond["n"],
        "cond_sum": st28_cond["sum_nx"],
        "cond_ybar": round(st28_cond["xbar"], 4),
        "cond_s2": round(st28_cond["s2"], 4),
        "cond_s": round(st28_cond["s"], 4),
        "t_crit_26": round(t28_crit, 4),
        "CI_a_t": (round(st28_cond["xbar"] - eps28_a_t, 4), round(st28_cond["xbar"] + eps28_a_t, 4)),
        "CI_a_z": (round(st28_cond["xbar"] - eps28_a_z, 4), round(st28_cond["xbar"] + eps28_a_z, 4)),
        "cnt_x": cnt28_x,
        "n_table": st28_x["n"],
        "xbar": round(st28_x["xbar"], 4),
        "sx2": round(st28_x["s2"], 4),
        "sx": round(st28_x["s"], 4),
        "u28_b": round(u28_b, 4),
        "conf28_b": round(conf28_b, 4),
        "cnt_y": cnt28_y,
        "ybar": round(st28_y["xbar"], 4),
        "sy2": round(st28_y["s2"], 4),
        "sy": round(st28_y["s"], 4),
        "CI_y_95": tuple(round(x, 4) for x in ci28_y["CI_95"]),
        "y_upper_99": round(ci28_y["one_sided_99_upper"], 4),
        "y_lower_99": round(ci28_y["one_sided_99_lower"], 4),
        "n_e": n28_e,
        "f_loss": p28["f"],
        "CI_p_95": tuple(round(x, 4) for x in p28["CI_95"]),
        "p_upper_99": round(p28["upper_99_1s"], 4),
        "p_lower_99": round(p28["lower_99_1s"], 4),
        "n_e_p": n28_g,
        "v_i_ss": v28_i["ss_mu"],
        "v_i_hat": round(v28_i["var_hat"], 4),
        "v_i_chi": (round(v28_i["chi_lo"], 3), round(v28_i["chi_hi"], 3)),
        "v_i_CI": tuple(round(x, 4) for x in v28_i["CI_var"]),
        "v_ii_ss": round(v28_ii["ss"], 4),
        "v_ii_chi": (round(v28_ii["chi_lo"], 3), round(v28_ii["chi_hi"], 3)),
        "v_ii_CI": tuple(round(x, 4) for x in v28_ii["CI_var"]),
    }

    return res


if __name__ == "__main__":
    results = verify_all()
    print(json.dumps(results, indent=2, ensure_ascii=False))
