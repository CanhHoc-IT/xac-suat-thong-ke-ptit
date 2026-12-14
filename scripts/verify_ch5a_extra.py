#!/usr/bin/env python3
"""Kiểm chứng toàn bộ 28 bài tập Chương 5 (phần A: BT 3,5,6,7,11,12,14-17,19,20,22-24,26-33,35,37-40)."""

from __future__ import annotations

import json
import math
from typing import Sequence
import numpy as np
from scipy import stats


def grouped_stats(midpoints: Sequence[float], counts: Sequence[int]) -> tuple[int, float, float, float]:
    xs = np.asarray(midpoints, dtype=float)
    ns = np.asarray(counts, dtype=float)
    n = int(ns.sum())
    xbar = float((xs * ns).sum() / n)
    s2 = float((ns * (xs - xbar) ** 2).sum() / (n - 1))
    return n, xbar, s2, math.sqrt(s2)


def normal_gof(
    midpoints: Sequence[float],
    counts: Sequence[int],
    upper_bounds: Sequence[float],
    alpha: float = 0.05,
) -> dict:
    n, xbar, s2, s = grouped_stats(midpoints, counts)
    edges = [-math.inf, *upper_bounds, math.inf]
    probs = [
        float(stats.norm.cdf(edges[i + 1], loc=xbar, scale=s) - stats.norm.cdf(edges[i], loc=xbar, scale=s))
        for i in range(len(counts))
    ]
    expected = [n * p for p in probs]
    assert abs(sum(probs) - 1.0) < 1e-12
    assert min(expected) >= 5.0, f"Need merge: min E_i = {min(expected):.4f}"
    chi2_obs = sum((ni - ei) ** 2 / ei for ni, ei in zip(counts, expected))
    k = len(counts)
    r = 2
    df = k - r - 1
    crit = float(stats.chi2.ppf(1.0 - alpha, df))
    return {
        "n": n,
        "xbar": round(xbar, 4),
        "s": round(s, 4),
        "probs": [round(p, 4) for p in probs],
        "expected": [round(e, 3) for e in expected],
        "min_E": round(min(expected), 3),
        "k": k,
        "r": r,
        "df": df,
        "chi2_obs": round(chi2_obs, 4),
        "crit": round(crit, 4),
        "reject_H": bool(chi2_obs > crit),
    }


def chi2_indep(matrix: list[list[int]], alpha: float = 0.05) -> dict:
    arr = np.asarray(matrix, dtype=float)
    chi2_obs, p_val, dof, exp = stats.chi2_contingency(arr, correction=False)
    crit = float(stats.chi2.ppf(1.0 - alpha, dof))
    return {
        "n": int(arr.sum()),
        "row_totals": [int(x) for x in arr.sum(axis=1)],
        "col_totals": [int(x) for x in arr.sum(axis=0)],
        "min_E": round(float(exp.min()), 4),
        "expected": [[round(float(v), 3) for v in row] for row in exp],
        "df": int(dof),
        "chi2_obs": round(float(chi2_obs), 4),
        "crit": round(crit, 4),
        "p_value": round(float(p_val), 6),
        "reject_H": bool(chi2_obs > crit),
    }


def verify_all() -> dict:
    results = {}

    # === 5.1: Kiểm định giá trị trung bình (1 mẫu) ===
    # BT 3: n=50, mu0=330, K: mu < 330, alpha=0.05
    n3, xb3, s2_3, s3 = grouped_stats([322.5, 327.5, 332.5, 337.5], [10, 18, 15, 7])
    t3 = (xb3 - 330.0) / (s3 / math.sqrt(n3))
    crit3 = -float(stats.norm.ppf(0.95))
    results["bt-5-3"] = {
        "n": n3, "xbar": round(xb3, 4), "s": round(s3, 4),
        "t_obs": round(t3, 4), "crit": round(crit3, 4), "crit_book": -1.645,
        "reject_H": bool(t3 < -1.645),
    }

    # BT 5: n=16, mu0=420, xbar=442, s=60, K: mu > 420, alpha=0.05
    t5 = (442.0 - 420.0) / (60.0 / math.sqrt(16))
    crit5 = float(stats.t.ppf(0.95, 15))
    results["bt-5-5"] = {
        "n": 16, "df": 15, "t_obs": round(t5, 4), "crit": round(crit5, 4),
        "reject_H": bool(t5 > crit5),
    }

    # BT 6: n=25, mu0=8, K: mu != 8, alpha=0.05
    n6, xb6, s2_6, s6 = grouped_stats([6.5, 7.5, 8.5, 9.5], [4, 9, 8, 4])
    t6 = (xb6 - 8.0) / (s6 / math.sqrt(n6))
    crit6 = float(stats.t.ppf(0.975, 24))
    results["bt-5-6"] = {
        "n": n6, "df": 24, "xbar": round(xb6, 4), "s": round(s6, 4),
        "t_obs": round(t6, 4), "crit": round(crit6, 4),
        "reject_H": bool(abs(t6) > crit6),
    }

    # BT 7: n=15, mu0=2.5, K: mu < 2.5, alpha=0.05
    n7, xb7, s2_7, s7 = grouped_stats([2.15, 2.45, 2.75], [5, 7, 3])
    t7 = (xb7 - 2.5) / (s7 / math.sqrt(n7))
    crit7 = -float(stats.t.ppf(0.95, 14))
    results["bt-5-7"] = {
        "n": n7, "df": 14, "xbar": round(xb7, 4), "s": round(s7, 4),
        "t_obs": round(t7, 4), "crit": round(crit7, 4),
        "reject_H": bool(t7 < crit7),
    }

    # === 5.3: Kiểm định phương sai ===
    # BT 11: n=12, s=0.35, sig0^2=0.09, K: sig^2 > 0.09, alpha=0.05
    c11 = 11 * (0.35 ** 2) / 0.09
    crit11 = float(stats.chi2.ppf(0.95, 11))
    results["bt-5-11"] = {
        "df": 11, "chi2_obs": round(c11, 4), "crit": round(crit11, 4),
        "reject_H": bool(c11 > crit11),
    }

    # BT 12: n=15, s=17, sig0^2=400, K: sig^2 < 400, alpha=0.05
    c12 = 14 * (17 ** 2) / 400.0
    crit12 = float(stats.chi2.ppf(0.05, 14))
    results["bt-5-12"] = {
        "df": 14, "chi2_obs": round(c12, 4), "crit": round(crit12, 4),
        "reject_H": bool(c12 < crit12),
    }

    # BT 14: n=16, mu0=120, s^2=160, sig0^2=100, K: sig^2 > 100, alpha=0.05
    c14_known = 16 * 160.0 / 100.0
    crit14_known = float(stats.chi2.ppf(0.95, 16))
    c14_unk = 15 * 160.0 / 100.0
    crit14_unk = float(stats.chi2.ppf(0.95, 15))
    results["bt-5-14"] = {
        "df_known": 16, "chi2_known": round(c14_known, 4), "crit_known": round(crit14_known, 4),
        "reject_known": bool(c14_known > crit14_known),
        "df_unk": 15, "chi2_unk": round(c14_unk, 4), "crit_unk": round(crit14_unk, 4),
        "reject_unk": bool(c14_unk > crit14_unk),
    }

    # BT 15: n=10, mu0=41.4, sig0^2=25, K: sig^2 < 25, alpha=0.05
    x15 = np.array([45, 42, 38, 44, 40, 43, 41, 39, 42, 40], dtype=float)
    ss15 = float(((x15 - 41.4) ** 2).sum())
    c15 = ss15 / 25.0
    crit15 = float(stats.chi2.ppf(0.05, 10))
    results["bt-5-15"] = {
        "xbar": round(float(x15.mean()), 4), "sum_sq": round(ss15, 4),
        "df": 10, "chi2_obs": round(c15, 4), "crit": round(crit15, 4),
        "reject_H": bool(c15 < crit15),
    }

    # BT 16: n=20, s=0.12, sig0^2=0.01, K: sig^2 > 0.01, alpha=0.05
    c16 = 19 * (0.12 ** 2) / 0.01
    crit16 = float(stats.chi2.ppf(0.95, 19))
    results["bt-5-16"] = {
        "df": 19, "chi2_obs": round(c16, 4), "crit": round(crit16, 4),
        "reject_H": bool(c16 > crit16),
    }

    # BT 17: n=12, mu0=37, s^2=0.09, sig0^2=0.04, K: sig^2 > 0.04, alpha=0.05
    c17_known = 12 * 0.09 / 0.04
    crit17_known = float(stats.chi2.ppf(0.95, 12))
    c17_unk = 11 * 0.09 / 0.04
    crit17_unk = float(stats.chi2.ppf(0.95, 11))
    results["bt-5-17"] = {
        "df_known": 12, "chi2_known": round(c17_known, 4), "crit_known": round(crit17_known, 4),
        "reject_known": bool(c17_known > crit17_known),
        "df_unk": 11, "chi2_unk": round(c17_unk, 4), "crit_unk": round(crit17_unk, 4),
        "reject_unk": bool(c17_unk > crit17_unk),
    }

    # === 5.4: Kiểm định chi2 tính độc lập ===
    results["bt-5-19"] = chi2_indep([[150, 50], [100, 100]], 0.05)
    results["bt-5-20"] = chi2_indep([[80, 120, 50], [100, 100, 50], [40, 40, 20]], 0.05)
    results["bt-5-22"] = {
        "raw": chi2_indep([[100, 120, 30, 10], [90, 110, 30, 10], [50, 30, 15, 5]], 0.05),
        "merged_col34": chi2_indep([[100, 120, 40], [90, 110, 40], [50, 30, 20]], 0.05),
    }
    res23 = chi2_indep([[90, 70, 40], [80, 90, 80], [30, 70, 50]], 0.05)
    res23["high_rates"] = [round(90 / 200, 4), round(70 / 230, 4), round(40 / 170, 4)]
    results["bt-5-23"] = res23

    res24 = chi2_indep([[80, 70, 50], [40, 70, 40], [20, 10, 20]], 0.05)
    res24["cure_rates"] = [round(80 / 140, 4), round(70 / 150, 4), round(50 / 110, 4)]
    res24["no_change_rates"] = [round(20 / 140, 4), round(10 / 150, 4), round(20 / 110, 4)]
    results["bt-5-24"] = res24

    # === 5.5: Kiểm định chi2 luật phân phối ===
    # BT 26: Normal, n=100
    results["bt-5-26"] = normal_gof([64.5, 74.5, 84.5, 94.5, 104.5], [8, 20, 35, 25, 12], [69.5, 79.5, 89.5, 99.5], 0.05)

    # BT 27: Binomial B(50, 0.1), n=200, alpha=0.01
    n27_raw = [60, 70, 40, 15, 10, 5]
    p27_raw = [float(stats.binom.pmf(k, 50, 0.1)) for k in range(5)]
    p27_raw.append(1.0 - sum(p27_raw))
    e27_raw = [200 * p for p in p27_raw]
    # Merge x=0 and x=1 because E_0 = 1.0308 < 5
    n27_m = [n27_raw[0] + n27_raw[1], *n27_raw[2:]]
    p27_m = [p27_raw[0] + p27_raw[1], *p27_raw[2:]]
    e27_m = [200 * p for p in p27_m]
    assert min(e27_m) >= 5.0
    c27 = sum((ni - ei) ** 2 / ei for ni, ei in zip(n27_m, e27_m))
    crit27 = float(stats.chi2.ppf(0.99, 4))
    results["bt-5-27"] = {
        "E_raw": [round(e, 4) for e in e27_raw],
        "merged_groups": ["<=1", "2", "3", "4", ">=5"],
        "n_merged": n27_m,
        "p_merged": [round(p, 4) for p in p27_m],
        "E_merged": [round(e, 3) for e in e27_m],
        "k": 5, "r": 0, "df": 4,
        "chi2_obs": round(c27, 4), "crit": round(crit27, 4),
        "reject_H": bool(c27 > crit27),
    }

    # BT 28: Poisson, n=60, alpha=0.05
    x28 = [0, 1, 2, 3, 4, 5, 6]
    n28_raw = [2, 8, 15, 20, 10, 3, 2]
    lam28 = sum(xi * ni for xi, ni in zip(x28, n28_raw)) / 60.0
    p28_raw = [float(stats.poisson.pmf(k, lam28)) for k in range(6)]
    p28_raw.append(1.0 - sum(p28_raw))
    e28_raw = [60 * p for p in p28_raw]
    # Merge (0,1) -> <=1 and (5,>=6) -> >=5 because E_0=3.836<5 and E_>=6=3.650<5
    n28_m = [n28_raw[0] + n28_raw[1], n28_raw[2], n28_raw[3], n28_raw[4], n28_raw[5] + n28_raw[6]]
    p28_m = [p28_raw[0] + p28_raw[1], p28_raw[2], p28_raw[3], p28_raw[4], p28_raw[5] + p28_raw[6]]
    e28_m = [60 * p for p in p28_m]
    assert min(e28_m) >= 5.0
    c28 = sum((ni - ei) ** 2 / ei for ni, ei in zip(n28_m, e28_m))
    crit28 = float(stats.chi2.ppf(0.95, 3))
    results["bt-5-28"] = {
        "lambda": round(lam28, 4),
        "E_raw": [round(e, 3) for e in e28_raw],
        "merged_groups": ["<=1", "2", "3", "4", ">=5"],
        "n_merged": n28_m,
        "p_merged": [round(p, 4) for p in p28_m],
        "E_merged": [round(e, 3) for e in e28_m],
        "k": 5, "r": 1, "df": 3,
        "chi2_obs": round(c28, 4), "crit": round(crit28, 4),
        "reject_H": bool(c28 > crit28),
    }

    # BT 29: Normal, n=80
    results["bt-5-29"] = normal_gof(
        [54.5, 64.5, 74.5, 84.5, 94.5, 104.5, 114.5],
        [5, 12, 15, 18, 14, 8, 8],
        [59.5, 69.5, 79.5, 89.5, 99.5, 109.5],
        0.05,
    )

    # BT 30: Binomial B(50, 0.05), n=100, alpha=0.01
    n30 = [40, 35, 15, 6, 3, 1]
    p30 = [float(stats.binom.pmf(k, 50, 0.05)) for k in range(5)]
    p30.append(1.0 - sum(p30))
    e30 = [100 * p for p in p30]
    assert min(e30) >= 5.0
    c30 = sum((ni - ei) ** 2 / ei for ni, ei in zip(n30, e30))
    crit30 = float(stats.chi2.ppf(0.99, 5))
    results["bt-5-30"] = {
        "probs": [round(p, 4) for p in p30],
        "expected": [round(e, 3) for e in e30],
        "min_E": round(min(e30), 3),
        "k": 6, "r": 0, "df": 5,
        "chi2_obs": round(c30, 4), "crit": round(crit30, 4),
        "reject_H": bool(c30 > crit30),
    }

    # BT 31: Normal, n=150
    results["bt-5-31"] = normal_gof(
        [74.5, 84.5, 94.5, 104.5, 114.5, 124.5],
        [10, 20, 35, 40, 25, 20],
        [79.5, 89.5, 99.5, 109.5, 119.5],
        0.05,
    )

    # BT 32: Poisson, n=200, alpha=0.05
    x32 = [0, 1, 2, 3, 4, 5, 6]
    n32 = [20, 45, 50, 40, 25, 15, 5]
    lam32 = sum(xi * ni for xi, ni in zip(x32, n32)) / 200.0
    p32 = [float(stats.poisson.pmf(k, lam32)) for k in range(6)]
    p32.append(1.0 - sum(p32))
    e32 = [200 * p for p in p32]
    assert min(e32) >= 5.0
    c32 = sum((ni - ei) ** 2 / ei for ni, ei in zip(n32, e32))
    crit32 = float(stats.chi2.ppf(0.95, 5))
    results["bt-5-32"] = {
        "lambda": round(lam32, 4),
        "probs": [round(p, 4) for p in p32],
        "expected": [round(e, 3) for e in e32],
        "min_E": round(min(e32), 3),
        "k": 7, "r": 1, "df": 5,
        "chi2_obs": round(c32, 4), "crit": round(crit32, 4),
        "reject_H": bool(c32 > crit32),
    }

    # === 5.6: So sánh hai tổng thể ===
    # BT 33: n1=10, x=58.2, s1=3.1; n2=12, y=55.6, s2=2.5; alpha=0.05, 2-sided
    sp2_33 = (9 * 3.1 ** 2 + 11 * 2.5 ** 2) / 20.0
    sp33 = math.sqrt(sp2_33)
    t33 = (58.2 - 55.6) / (sp33 * math.sqrt(1 / 10 + 1 / 12))
    crit33 = float(stats.t.ppf(0.975, 20))
    results["bt-5-33"] = {
        "df": 20, "sp2": round(sp2_33, 4), "sp": round(sp33, 4),
        "t_obs": round(t33, 4), "crit": round(crit33, 4),
        "reject_H": bool(abs(t33) > crit33),
    }

    # BT 35: n1=20, x=52.4, s1=4.2; n2=25, y=49.8, s2=3.9; equal var; alpha=0.05; K: mu1 > mu2
    sp2_35 = (19 * 4.2 ** 2 + 24 * 3.9 ** 2) / 43.0
    sp35 = math.sqrt(sp2_35)
    t35 = (52.4 - 49.8) / (sp35 * math.sqrt(1 / 20 + 1 / 25))
    crit35 = float(stats.t.ppf(0.95, 43))
    results["bt-5-35"] = {
        "df": 43, "sp2": round(sp2_35, 4), "sp": round(sp35, 4),
        "t_obs": round(t35, 4), "crit": round(crit35, 4),
        "reject_H": bool(t35 > crit35),
    }

    # BT 37: 50 đạm (n1=7) vs 100 đạm (n2=11), alpha=0.05, K: mu1 < mu2
    x37 = np.array([47.2, 43.1, 35.7, 47.0, 45.7, 42.6, 42.3], dtype=float)
    y37 = np.array([47.9, 48.9, 43.5, 53.1, 50.8, 46.1, 41.1, 43.0, 41.0, 48.5, 47.7], dtype=float)
    s1_37 = float(x37.std(ddof=1))
    s2_37 = float(y37.std(ddof=1))
    sp2_37 = (6 * s1_37 ** 2 + 10 * s2_37 ** 2) / 16.0
    sp37 = math.sqrt(sp2_37)
    t37 = (float(x37.mean()) - float(y37.mean())) / (sp37 * math.sqrt(1 / 7 + 1 / 11))
    crit37 = -float(stats.t.ppf(0.95, 16))
    results["bt-5-37"] = {
        "n1": 7, "xbar": round(float(x37.mean()), 4), "s1": round(s1_37, 4),
        "n2": 11, "ybar": round(float(y37.mean()), 4), "s2": round(s2_37, 4),
        "df": 16, "sp2": round(sp2_37, 4), "sp": round(sp37, 4),
        "t_obs": round(t37, 4), "crit": round(crit37, 4),
        "reject_H": bool(t37 < crit37),
    }

    # BT 38: A (n1=15, x=18.5, s1=4.1), B (n2=20, y=16.2, s2=3.8); equal var; alpha=0.05; K: mu1 > mu2
    sp2_38 = (14 * 4.1 ** 2 + 19 * 3.8 ** 2) / 33.0
    sp38 = math.sqrt(sp2_38)
    t38 = (18.5 - 16.2) / (sp38 * math.sqrt(1 / 15 + 1 / 20))
    crit38 = float(stats.t.ppf(0.95, 33))
    results["bt-5-38"] = {
        "df": 33, "sp2": round(sp2_38, 4), "sp": round(sp38, 4),
        "t_obs": round(t38, 4), "crit": round(crit38, 4),
        "reject_H": bool(t38 > crit38),
    }

    # BT 39: I (n1=10, x=12.3, s1=0.6), II (n2=12, y=12.6, s2=0.4); unequal var (Welch); alpha=0.01; 2-sided
    v1_39 = (0.6 ** 2) / 10.0
    v2_39 = (0.4 ** 2) / 12.0
    nu39 = (v1_39 + v2_39) ** 2 / ((v1_39 ** 2) / 9.0 + (v2_39 ** 2) / 11.0)
    df39 = int(round(nu39))
    t39 = (12.3 - 12.6) / math.sqrt(v1_39 + v2_39)
    crit39 = float(stats.t.ppf(0.995, df39))
    results["bt-5-39"] = {
        "v1": round(v1_39, 5), "v2": round(v2_39, 5),
        "nu_exact": round(nu39, 4), "df": df39,
        "t_obs": round(t39, 4), "crit": round(crit39, 4),
        "reject_H": bool(abs(t39) > crit39),
    }

    # BT 40: 11A (n1=30, x=6.8, s1=1.1), 11B (n2=28, y=7.4, s2=0.9); equal var; alpha=0.05; K: mu1 < mu2
    sp2_40 = (29 * 1.1 ** 2 + 27 * 0.9 ** 2) / 56.0
    sp40 = math.sqrt(sp2_40)
    t40 = (6.8 - 7.4) / (sp40 * math.sqrt(1 / 30 + 1 / 28))
    crit40 = -float(stats.t.ppf(0.95, 56))
    results["bt-5-40"] = {
        "df": 56, "sp2": round(sp2_40, 4), "sp": round(sp40, 4),
        "t_obs": round(t40, 4), "crit": round(crit40, 4),
        "reject_H": bool(t40 < crit40),
    }

    assert len(results) == 28
    return results


if __name__ == "__main__":
    data = verify_all()
    print(json.dumps(data, ensure_ascii=False, indent=2))
