#!/usr/bin/env python3
"""Kiểm chứng tính toán cho 27 bài tập bổ sung của Chương 5."""

from __future__ import annotations

import json
import math
from pathlib import Path
from scipy import stats


def grouped_stats(midpoints: list[float], counts: list[int]) -> tuple[int, float, float, float]:
    n = sum(counts)
    xbar = sum(x * c for x, c in zip(midpoints, counts)) / n
    ss = sum(c * (x - xbar) ** 2 for x, c in zip(midpoints, counts))
    s2 = ss / (n - 1)
    s = math.sqrt(s2)
    return n, xbar, s2, s


def two_mean_pooled(x1: float, s1: float, n1: int, x2: float, s2: float, n2: int) -> dict:
    df = n1 + n2 - 2
    sp2 = ((n1 - 1) * s1**2 + (n2 - 1) * s2**2) / df
    sp = math.sqrt(sp2)
    t = (x1 - x2) / (sp * math.sqrt(1 / n1 + 1 / n2))
    return {"df": df, "sp2": sp2, "sp": sp, "t": t}


def two_mean_welch(x1: float, s1: float, n1: int, x2: float, s2: float, n2: int) -> dict:
    v1, v2 = s1**2 / n1, s2**2 / n2
    t = (x1 - x2) / math.sqrt(v1 + v2)
    df = (v1 + v2) ** 2 / (v1**2 / (n1 - 1) + v2**2 / (n2 - 1))
    return {"df": df, "t": t}


def two_prop_test(k1: int, n1: int, k2: int, n2: int) -> dict:
    f1 = k1 / n1
    f2 = k2 / n2
    f = (k1 + k2) / (n1 + n2)
    se = math.sqrt(f * (1 - f) * (1 / n1 + 1 / n2))
    t = (f1 - f2) / se
    return {"f1": f1, "f2": f2, "f_pool": f, "se": se, "t": t}


def chi2_indep(table: list[list[int]]) -> dict:
    chi2, p, dof, exp = stats.chi2_contingency(table, correction=False)
    min_exp = min(min(row) for row in exp)
    return {
        "chi2": float(chi2),
        "p_value": float(p),
        "dof": int(dof),
        "exp": [[round(float(v), 4) for v in row] for row in exp],
        "min_exp": float(min_exp),
    }


def main() -> None:
    res: dict[str, dict] = {}

    # BT41: n1=10, x=42.5, s1=3.0; n2=9, y=44.1, s2=2.8; alpha=0.05, 2-sided
    p41 = two_mean_pooled(42.5, 3.0, 10, 44.1, 2.8, 9)
    w41 = two_mean_welch(42.5, 3.0, 10, 44.1, 2.8, 9)
    tcrit41 = float(stats.t.ppf(0.975, p41["df"]))
    tcrit41_w = float(stats.t.ppf(0.975, round(w41["df"])))
    res["BT41"] = {
        "pooled": {k: round(v, 4) for k, v in p41.items()},
        "t_crit_df17": round(tcrit41, 4),
        "reject_pooled": abs(p41["t"]) > tcrit41,
        "welch": {k: round(v, 4) for k, v in w41.items()},
        "t_crit_welch": round(tcrit41_w, 4),
        "reject_welch": abs(w41["t"]) > tcrit41_w,
    }

    # BT42: p0=0.45, n=400, k=215, alpha=0.05, K: p > 0.45
    f42 = 215 / 400
    t42 = (f42 - 0.45) / math.sqrt(0.45 * 0.55 / 400)
    res["BT42"] = {
        "np0": 400 * 0.45,
        "nq0": 400 * 0.55,
        "f": f42,
        "t": round(t42, 4),
        "u_crit": 1.645,
        "reject_H": t42 > 1.645,
    }

    # BT43: mu0=2.8, n=25, x=3.2, s^2=0.25 -> s=0.5, alpha=0.05
    t43a = (3.2 - 2.8) / (0.5 / math.sqrt(25))
    tcrit43a = float(stats.t.ppf(0.95, 24))
    t43b = (3.2 - 3.3) / (0.5 / math.sqrt(25))
    tcrit43b = float(stats.t.ppf(0.975, 24))
    res["BT43"] = {
        "a_t": round(t43a, 4),
        "a_tcrit": round(tcrit43a, 4),
        "a_reject": t43a > tcrit43a,
        "b_t": round(t43b, 4),
        "b_tcrit": round(tcrit43b, 4),
        "b_reject": abs(t43b) > tcrit43b,
    }

    # BT44: p0=0.05, n=800, k=24 -> f=0.03, alpha=0.05
    f44 = 24 / 800
    t44a = (f44 - 0.05) / math.sqrt(0.05 * 0.95 / 800)
    t44b = (f44 - 0.02) / math.sqrt(0.02 * 0.98 / 800)
    res["BT44"] = {
        "f": f44,
        "a_np0": 800 * 0.05,
        "a_t": round(t44a, 4),
        "a_ucrit": -1.645,
        "a_reject": t44a < -1.645,
        "b_np0": 800 * 0.02,
        "b_t": round(t44b, 4),
        "b_ucrit": 1.96,
        "b_reject": abs(t44b) > 1.96,
    }

    # BT45: mu0=500, n=25, data: 480:2, 485:3, 490:8, 495:5, 500:3, 510:4, alpha=0.05, K: mu < 500
    n45, xb45, s2_45, s45 = grouped_stats([480, 485, 490, 495, 500, 510], [2, 3, 8, 5, 3, 4])
    t45 = (xb45 - 500) / (s45 / math.sqrt(n45))
    tcrit45 = float(stats.t.ppf(0.95, n45 - 1))
    res["BT45"] = {
        "n": n45,
        "xbar": round(xb45, 4),
        "s2": round(s2_45, 4),
        "s": round(s45, 4),
        "t": round(t45, 4),
        "t_crit_left": round(-tcrit45, 4),
        "reject_H": t45 < -tcrit45,
    }

    # BT46: sigma0^2=25, n=20, s^2=27.5, alpha=0.02 (2-sided)
    chi46 = 19 * 27.5 / 25
    c46_lo = float(stats.chi2.ppf(0.01, 19))
    c46_hi = float(stats.chi2.ppf(0.99, 19))
    res["BT46"] = {
        "chi2": round(chi46, 4),
        "chi2_low_099": round(c46_lo, 4),
        "chi2_high_001": round(c46_hi, 4),
        "reject_H": chi46 < c46_lo or chi46 > c46_hi,
    }

    # BT47: [100-120, 120-140, 140-160, 160-180, 180-220], ni=[14,25,30,20,11]
    n47, xb47, s2_47, s47 = grouped_stats([110, 130, 150, 170, 200], [14, 25, 30, 20, 11])
    t47a = (xb47 - 140) / (s47 / math.sqrt(n47))
    chi47b = (n47 - 1) * s2_47 / (20**2)
    c47_lo = float(stats.chi2.ppf(0.025, 99))
    c47_hi = float(stats.chi2.ppf(0.975, 99))
    # Normal approx for chi2(99): 0.5*(+-1.96 + sqrt(2*99 - 1))^2
    c47_lo_app = 0.5 * (-1.96 + math.sqrt(2 * 99 - 1)) ** 2
    c47_hi_app = 0.5 * (1.96 + math.sqrt(2 * 99 - 1)) ** 2
    res["BT47"] = {
        "n": n47,
        "xbar": round(xb47, 4),
        "s2": round(s2_47, 4),
        "s": round(s47, 4),
        "a_t": round(t47a, 4),
        "a_ucrit": 1.96,
        "a_reject": abs(t47a) > 1.96,
        "b_chi2": round(chi47b, 4),
        "b_chi2_lo": round(c47_lo, 4),
        "b_chi2_hi": round(c47_hi, 4),
        "b_chi2_lo_app": round(c47_lo_app, 4),
        "b_chi2_hi_app": round(c47_hi_app, 4),
        "b_reject": chi47b < c47_lo or chi47b > c47_hi,
    }

    # BT48: 1-5..33-37, ni=[51,47,39,36,32,8,7,3,2]
    mids48 = [3, 7, 11, 15, 19, 23, 27, 31, 35]
    cnts48 = [51, 47, 39, 36, 32, 8, 7, 3, 2]
    n48, xb48, s2_48, s48 = grouped_stats(mids48, cnts48)
    t48a = (xb48 - 5) / (s48 / math.sqrt(n48))
    u48b = float(stats.norm.ppf((1 + 0.9973) / 2))  # ~3.000
    eps48b = 3.0 * s48 / math.sqrt(n48)
    u48c = 0.8 * math.sqrt(n48) / s48
    conf48c = 2 * float(stats.norm.cdf(u48c)) - 1
    k48d = 8 + 7 + 3 + 2
    f48d = k48d / n48
    eps48d = 1.96 * math.sqrt(f48d * (1 - f48d) / n48)
    chi48e = (n48 - 1) * s2_48 / 500
    c48_lo = float(stats.chi2.ppf(0.025, n48 - 1))
    c48_hi = float(stats.chi2.ppf(0.975, n48 - 1))
    res["BT48"] = {
        "n": n48,
        "xbar": round(xb48, 4),
        "s2": round(s2_48, 4),
        "s": round(s48, 4),
        "a_t": round(t48a, 4),
        "a_ucrit": 2.58,
        "a_reject": abs(t48a) > 2.58,
        "b_u": round(u48b, 4),
        "b_eps_u3": round(eps48b, 4),
        "b_CI": (round(xb48 - eps48b, 4), round(xb48 + eps48b, 4)),
        "c_u": round(u48c, 4),
        "c_conf": round(conf48c, 4),
        "d_k": k48d,
        "d_f": round(f48d, 4),
        "d_eps": round(eps48d, 4),
        "d_CI": (round(f48d - eps48d, 4), round(f48d + eps48d, 4)),
        "e_chi2": round(chi48e, 4),
        "e_chi2_lo": round(c48_lo, 4),
        "e_chi2_hi": round(c48_hi, 4),
        "e_reject": chi48e < c48_lo or chi48e > c48_hi,
    }

    # BT49: 45-50..85-90, ni=[2,11,25,74,187,43,16,2,1]
    mids49 = [47.5, 52.5, 57.5, 62.5, 67.5, 72.5, 77.5, 82.5, 87.5]
    cnts49 = [2, 11, 25, 74, 187, 43, 16, 2, 1]
    n49, xb49, s2_49, s49 = grouped_stats(mids49, cnts49)
    eps49a = 2.58 * s49 / math.sqrt(n49)
    n49b_req = math.ceil((2.58 * s49 / 0.22) ** 2)
    k49c = 2 + 11 + 25
    f49c = k49c / n49
    eps49c = 1.96 * math.sqrt(f49c * (1 - f49c) / n49)
    t49d = (xb49 - 70) / (s49 / math.sqrt(n49))
    chi49e = (n49 - 1) * s2_49 / 60
    c49_lo = float(stats.chi2.ppf(0.025, n49 - 1))
    c49_hi = float(stats.chi2.ppf(0.975, n49 - 1))
    res["BT49"] = {
        "n": n49,
        "xbar": round(xb49, 4),
        "s2": round(s2_49, 4),
        "s": round(s49, 4),
        "a_eps_u258": round(eps49a, 4),
        "a_CI": (round(xb49 - eps49a, 4), round(xb49 + eps49a, 4)),
        "b_n_req": n49b_req,
        "b_extra": n49b_req - n49,
        "c_k": k49c,
        "c_f": round(f49c, 4),
        "c_eps": round(eps49c, 4),
        "c_CI": (round(f49c - eps49c, 4), round(f49c + eps49c, 4)),
        "d_t_vs_70": round(t49d, 4),
        "d_reject_left_u233": t49d < -2.33,
        "e_chi2": round(chi49e, 4),
        "e_chi2_lo": round(c49_lo, 4),
        "e_chi2_hi": round(c49_hi, 4),
        "e_reject": chi49e < c49_lo or chi49e > c49_hi,
    }

    # BT50:
    # X (cols): 10-15 (12.5), 15-20 (17.5), 20-25 (22.5), 25-35 (30) -> marginal [40, 180, 150, 30]
    # Y (rows): 200-400 (300), 400-600 (500), 600-800 (700), 800-1200 (1000) -> marginal [100, 170, 100, 30]
    n50, xb50, s2x_50, sx_50 = grouped_stats([12.5, 17.5, 22.5, 30.0], [40, 180, 150, 30])
    _, yb50, s2y_50, sy_50 = grouped_stats([300.0, 500.0, 700.0, 1000.0], [100, 170, 100, 30])
    eps50a = 1.96 * sx_50 / math.sqrt(n50)
    f50b = 30 / n50
    t50b = (f50b - 0.10) / math.sqrt(0.10 * 0.90 / n50)
    u50c = 0.5 * math.sqrt(n50) / sx_50
    conf50c = 2 * float(stats.norm.cdf(u50c)) - 1
    n50d = math.ceil((2.58 * sy_50 / 20) ** 2)
    n50d_exact = math.ceil((float(stats.norm.ppf(0.995)) * sy_50 / 20) ** 2)
    res["BT50"] = {
        "n": n50,
        "xbar": round(xb50, 4),
        "sx2": round(s2x_50, 4),
        "sx": round(sx_50, 4),
        "ybar": round(yb50, 4),
        "sy2": round(s2y_50, 4),
        "sy": round(sy_50, 4),
        "a_eps": round(eps50a, 4),
        "a_CI": (round(xb50 - eps50a, 4), round(xb50 + eps50a, 4)),
        "b_f": f50b,
        "b_t": round(t50b, 4),
        "b_reject": abs(t50b) > 1.96,
        "c_u": round(u50c, 4),
        "c_conf": round(conf50c, 4),
        "d_n_u258": n50d,
        "d_n_exact": n50d_exact,
    }

    # BT51: n1=120, k1=71; n2=110, k2=28; alpha=0.05, 2-sided
    p51 = two_prop_test(71, 120, 28, 110)
    res["BT51"] = {**{k: round(v, 4) for k, v in p51.items()}, "u_crit": 1.96, "reject_H": abs(p51["t"]) > 1.96}

    # BT52: n1=230, k1=4; n2=160, k2=3; alpha=0.01, 2-sided
    p52 = two_prop_test(4, 230, 3, 160)
    _, fisher_p52 = stats.fisher_exact([[4, 226], [3, 157]])
    res["BT52"] = {
        **{k: round(v, 4) for k, v in p52.items()},
        "u_crit": 2.58,
        "reject_H": abs(p52["t"]) > 2.58,
        "fisher_p": round(float(fisher_p52), 4),
    }

    # BT53: NT1 (n1=100) vs NT2 (n2=361), alpha=0.01, 2-sided
    n53_1, xb53_1, s2_53_1, s53_1 = grouped_stats([45, 65, 85, 105, 125, 145, 165], [3, 10, 25, 35, 20, 6, 1])
    n53_2, xb53_2, s2_53_2, s53_2 = grouped_stats(mids49, cnts49)
    t53 = (xb53_1 - xb53_2) / math.sqrt(s2_53_1 / n53_1 + s2_53_2 / n53_2)
    res["BT53"] = {
        "n1": n53_1,
        "xbar1": round(xb53_1, 4),
        "s1_2": round(s2_53_1, 4),
        "s1": round(s53_1, 4),
        "n2": n53_2,
        "xbar2": round(xb53_2, 4),
        "s2_2": round(s2_53_2, 4),
        "s2": round(s53_2, 4),
        "t": round(t53, 4),
        "u_crit": 2.58,
        "reject_H": abs(t53) > 2.58,
    }

    # BT54: n1=20 raw, n2=22 (y=249.8, s2^2=56.2), alpha=0.05, 2-sided
    d54 = [250, 249, 251, 253, 248, 250, 250, 252, 257, 245, 247, 249, 249, 250, 280, 250, 247, 253, 256, 248]
    n54_1 = len(d54)
    xb54_1 = sum(d54) / n54_1
    s2_54_1 = sum((x - xb54_1) ** 2 for x in d54) / (n54_1 - 1)
    s54_1 = math.sqrt(s2_54_1)
    p54 = two_mean_pooled(xb54_1, s54_1, n54_1, 249.8, math.sqrt(56.2), 22)
    w54 = two_mean_welch(xb54_1, s54_1, n54_1, 249.8, math.sqrt(56.2), 22)
    tcrit54_p = float(stats.t.ppf(0.975, p54["df"]))
    tcrit54_w = float(stats.t.ppf(0.975, round(w54["df"])))
    res["BT54"] = {
        "n1": n54_1,
        "xbar1": round(xb54_1, 4),
        "s1_2": round(s2_54_1, 4),
        "s1": round(s54_1, 4),
        "pooled": {k: round(v, 4) for k, v in p54.items()},
        "tcrit_df40": round(tcrit54_p, 4),
        "reject_pooled": abs(p54["t"]) > tcrit54_p,
        "welch": {k: round(v, 4) for k, v in w54.items()},
        "tcrit_welch": round(tcrit54_w, 4),
        "reject_welch": abs(w54["t"]) > tcrit54_w,
    }

    # BT55: n1=50, x1=1.9, s1^2=1; n2=80, x2=2.0, s2^2=0.8; alpha=0.10, 2-sided
    t55 = (1.9 - 2.0) / math.sqrt(1 / 50 + 0.8 / 80)
    res["BT55"] = {"t": round(t55, 4), "u_crit": 1.645, "reject_H": abs(t55) > 1.645}

    # BT56: n1=20, x1=140, s1=12; n2=22, x2=120, s2=10; equal var, alpha=0.05, K: mu1 > mu2
    p56 = two_mean_pooled(140, 12, 20, 120, 10, 22)
    tcrit56 = float(stats.t.ppf(0.95, 40))
    res["BT56"] = {
        "pooled": {k: round(v, 4) for k, v in p56.items()},
        "tcrit_df40": round(tcrit56, 4),
        "reject_H": p56["t"] > tcrit56,
    }

    # BT57: n1=35, x1=560, s1=20 (old); n2=35, x2=580, s2=30 (new); alpha=0.01, K: mu_old < mu_new
    t57 = (560 - 580) / math.sqrt(20**2 / 35 + 30**2 / 35)
    res["BT57"] = {"t": round(t57, 4), "u_crit_left": -2.33, "reject_H": t57 < -2.33}

    # BT59: n1=2000, k1=1692; n2=1000, k2=810; alpha=0.05, K: p1 > p2
    p59 = two_prop_test(1692, 2000, 810, 1000)
    res["BT59"] = {**{k: round(v, 4) for k, v in p59.items()}, "u_crit": 1.645, "reject_H": p59["t"] > 1.645}

    # BT60: DC1: n1=200, k1=15; DC2: n2=300, k2=21; alpha=0.08, K: p1 > p2 (DC2 better)
    p60 = two_prop_test(15, 200, 21, 300)
    u60 = float(stats.norm.ppf(1 - 0.08))
    res["BT60"] = {
        **{k: round(v, 4) for k, v in p60.items()},
        "u_crit": round(u60, 4),
        "reject_H": p60["t"] > u60,
    }

    # BT61: A: n1=125, k1=90; B: n2=100, k2=85; alpha=0.05, K: p_A < p_B
    p61 = two_prop_test(90, 125, 85, 100)
    res["BT61"] = {**{k: round(v, 4) for k, v in p61.items()}, "u_crit_left": -1.645, "reject_H": p61["t"] < -1.645}

    # BT62: 1000 total: 550 male (30 sick), 450 female (24 sick); alpha=0.05
    t62_1 = (0.55 - 0.5) / math.sqrt(0.5 * 0.5 / 1000)
    p62_2 = two_prop_test(30, 550, 24, 450)
    res["BT62"] = {
        "part1_t": round(t62_1, 4),
        "part1_ucrit": 1.96,
        "part1_reject": abs(t62_1) > 1.96,
        "part2": {k: round(v, 4) for k, v in p62_2.items()},
        "part2_ucrit": 1.645,
        "part2_reject": p62_2["t"] > 1.645,
    }

    # BT63: 2x3 [[84, 64, 70], [2, 8, 2]], alpha=0.05
    c63 = chi2_indep([[84, 64, 70], [2, 8, 2]])
    crit63 = float(stats.chi2.ppf(0.95, c63["dof"]))
    res["BT63"] = {**c63, "chi2_crit": round(crit63, 4), "reject_H": c63["chi2"] > crit63}

    # BT64: 4x3 [[105,90,25],[135,102,13],[124,100,6],[146,138,16]], alpha=0.01
    c64 = chi2_indep([[105, 90, 25], [135, 102, 13], [124, 100, 6], [146, 138, 16]])
    crit64 = float(stats.chi2.ppf(0.99, c64["dof"]))
    res["BT64"] = {**c64, "chi2_crit": round(crit64, 4), "reject_H": c64["chi2"] > crit64}

    # BT65: 2x2 [[30, 48], [15, 75]], alpha=0.05
    c65 = chi2_indep([[30, 48], [15, 75]])
    crit65 = float(stats.chi2.ppf(0.95, c65["dof"]))
    res["BT65"] = {**c65, "chi2_crit": round(crit65, 4), "reject_H": c65["chi2"] > crit65}

    # BT66: 3x4 [[40,125,18,17],[29,91,14,16],[31,84,18,17]], alpha=0.05
    c66 = chi2_indep([[40, 125, 18, 17], [29, 91, 14, 16], [31, 84, 18, 17]])
    crit66 = float(stats.chi2.ppf(0.95, c66["dof"]))
    res["BT66"] = {**c66, "chi2_crit": round(crit66, 4), "reject_H": c66["chi2"] > crit66}

    # BT67: Normal fit on [8-9, 9-10, 10-11, 11-12, 12-13, 13-14, 14-15], ni=[8,15,21,23,16,9,8]
    mids67 = [8.5, 9.5, 10.5, 11.5, 12.5, 13.5, 14.5]
    cnts67 = [8, 15, 21, 23, 16, 9, 8]
    n67, xb67, s2_67, s67 = grouped_stats(mids67, cnts67)
    bounds67 = [(-math.inf, 9), (9, 10), (10, 11), (11, 12), (12, 13), (13, 14), (14, math.inf)]
    p67 = [
        float(stats.norm.cdf(b, xb67, s67) - stats.norm.cdf(a, xb67, s67))
        for a, b in bounds67
    ]
    e67 = [n67 * p for p in p67]
    chi67 = sum((o - e) ** 2 / e for o, e in zip(cnts67, e67))
    dof67 = 7 - 2 - 1
    crit67 = float(stats.chi2.ppf(0.95, dof67))
    res["BT67"] = {
        "n": n67,
        "xbar": round(xb67, 4),
        "s2": round(s2_67, 4),
        "s": round(s67, 4),
        "p": [round(x, 4) for x in p67],
        "E": [round(x, 4) for x in e67],
        "min_E": round(min(e67), 4),
        "chi2": round(chi67, 4),
        "dof": dof67,
        "chi2_crit": round(crit67, 4),
        "reject_H": chi67 > crit67,
    }

    # BT68: Binomial B(10, 0.3), n=100, ni=[3,12,19,29,21,6,9,0,0,1,0]
    cnts68 = [3, 12, 19, 29, 21, 6, 9, 0, 0, 1, 0]
    p68_raw = [float(stats.binom.pmf(k, 10, 0.3)) for k in range(11)]
    e68_raw = [100 * p for p in p68_raw]
    # Merge {0,1} and {5,6,7,8,9,10} so all E_i >= 5
    # Groups: {0,1}, {2}, {3}, {4}, {>=5}
    obs68_merged = [3 + 12, 19, 29, 21, 6 + 9 + 0 + 0 + 1 + 0]
    p68_merged = [
        p68_raw[0] + p68_raw[1],
        p68_raw[2],
        p68_raw[3],
        p68_raw[4],
        sum(p68_raw[5:]),
    ]
    e68_merged = [100 * p for p in p68_merged]
    chi68 = sum((o - e) ** 2 / e for o, e in zip(obs68_merged, e68_merged))
    dof68 = len(obs68_merged) - 0 - 1  # r = 0 (p=0.3 given)
    crit68 = float(stats.chi2.ppf(0.95, dof68))
    res["BT68"] = {
        "E_raw": [round(x, 4) for x in e68_raw],
        "obs_merged": obs68_merged,
        "p_merged": [round(x, 4) for x in p68_merged],
        "E_merged": [round(x, 4) for x in e68_merged],
        "chi2": round(chi68, 4),
        "dof": dof68,
        "chi2_crit": round(crit68, 4),
        "reject_H": chi68 > crit68,
    }

    out = Path(r"C:\Users\PC\.gemini\antigravity\brain\50ca99d5-6b4c-46a9-9249-6487e4bcb308\scratch\verify_ch5b.json")
    out.parent.mkdir(parents=True, exist_ok=True)
    text = json.dumps(res, ensure_ascii=False, indent=2)
    out.write_text(text, encoding="utf-8")
    print(text)


if __name__ == "__main__":
    main()
