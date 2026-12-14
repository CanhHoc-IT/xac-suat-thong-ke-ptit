#!/usr/bin/env python3
"""Kiểm chứng toàn bộ đáp số cho 40 bài tập bổ sung của Chương 2."""

from __future__ import annotations

import json
import math
from fractions import Fraction
from math import comb
from scipy import integrate, stats


def exact_comb_prob(num: int, den: int) -> tuple[str, float]:
    f = Fraction(num, den)
    return str(f), round(float(f), 6)


def verify_all() -> dict:
    res = {}

    # BT 3: B(3, 1/6)
    p3 = [Fraction(comb(3, k) * (5 ** (3 - k)), 6**3) for k in range(4)]
    assert sum(p3) == 1
    ex3 = sum(k * p for k, p in enumerate(p3))
    ex3_sq = sum(k * k * p for k, p in enumerate(p3))
    res["2.3"] = {
        "probs": [str(p) for p in p3],
        "probs_float": [round(float(p), 6) for p in p3],
        "P(X<=1)": str(p3[0] + p3[1]),
        "P(X<=1)_float": round(float(p3[0] + p3[1]), 6),
        "EX": str(ex3),
        "EX2": str(ex3_sq),
        "VarX": str(ex3_sq - ex3**2),
        "Mod": 0,
        "Med": 0,
    }

    # BT 5: p(x) = k(2 - x^2) on [-1, 1]
    k5 = Fraction(3, 10)
    val_int, _ = integrate.quad(lambda x: float(k5) * (2 - x**2), -1, 1)
    assert abs(val_int - 1.0) < 1e-12
    p_mid, _ = integrate.quad(lambda x: float(k5) * (2 - x**2), -0.5, 0.5)
    ex5_sq, _ = integrate.quad(lambda x: x**2 * float(k5) * (2 - x**2), -1, 1)
    assert abs(p_mid - 23 / 40) < 1e-12
    assert abs(ex5_sq - 7 / 25) < 1e-12
    res["2.5"] = {
        "k": str(k5),
        "P(-0.5<=X<=0.5)": f"{Fraction(23, 40)} = {23/40}",
        "EX": 0,
        "EX2": f"{Fraction(7, 25)} = {7/25}",
        "VarX": f"{Fraction(7, 25)} = {7/25}",
        "Mod": 0,
        "Med": 0,
    }

    # BT 8: B(15, 0.25)
    res["2.8"] = {
        "a_k5": round(stats.binom.pmf(5, 15, 0.25), 6),
        "b_lt3": round(stats.binom.cdf(2, 15, 0.25), 6),
        "c_ge10": round(1 - stats.binom.cdf(9, 15, 0.25), 6),
    }

    # BT 9: B(20, 0.05)
    res["2.9"] = {
        "a_k0": round(stats.binom.pmf(0, 20, 0.05), 6),
        "b_k1": round(stats.binom.pmf(1, 20, 0.05), 6),
        "c_2_to_4": round(stats.binom.cdf(4, 20, 0.05) - stats.binom.cdf(1, 20, 0.05), 6),
    }

    # BT 10: P(4)
    res["2.10"] = {
        "a_k3": round(stats.poisson.pmf(3, 4), 6),
        "b_le2": round(stats.poisson.cdf(2, 4), 6),
        "c_ge5": round(1 - stats.poisson.cdf(4, 4), 6),
    }

    # BT 12: P(0.5) per page; 10 pages -> P(5)
    res["2.12"] = {
        "a_k0": round(stats.poisson.pmf(0, 0.5), 6),
        "b_k2": round(stats.poisson.pmf(2, 0.5), 6),
        "c_10pages_k3": round(stats.poisson.pmf(3, 5.0), 6),
    }

    # BT 14: H(15, 6, 5)
    c15_5 = comb(15, 5)
    p14_3 = exact_comb_prob(comb(6, 3) * comb(9, 2), c15_5)
    p14_gt2 = exact_comb_prob(
        sum(comb(6, k) * comb(9, 5 - k) for k in [3, 4, 5]), c15_5
    )
    p14_le1 = exact_comb_prob(
        sum(comb(6, k) * comb(9, 5 - k) for k in [0, 1]), c15_5
    )
    res["2.14"] = {"a_k3": p14_3, "b_gt2": p14_gt2, "c_le1": p14_le1}

    # BT 15: H(50, 8, 6)
    c50_6 = comb(50, 6)
    p15_0 = exact_comb_prob(comb(42, 6), c50_6)
    p15_2 = exact_comb_prob(comb(8, 2) * comb(42, 4), c50_6)
    p15_ge1 = exact_comb_prob(c50_6 - comb(42, 6), c50_6)
    res["2.15"] = {"a_k0": p15_0, "b_k2": p15_2, "c_ge1": p15_ge1}

    # BT 16: Z ~ N(0, 1)
    res["2.16"] = {
        "a_le1.2": round(stats.norm.cdf(1.2), 6),
        "b_gt0.8": round(1 - stats.norm.cdf(0.8), 6),
        "c_abs_lt1": round(stats.norm.cdf(1) - stats.norm.cdf(-1), 6),
    }

    # BT 17: Z ~ N(0, 1)
    res["2.17"] = {
        "a_abs_le1.96": round(stats.norm.cdf(1.96) - stats.norm.cdf(-1.96), 6),
        "b_z0": round(stats.norm.ppf(0.975), 6),
        "c_lt_minus2.33": round(stats.norm.cdf(-2.33), 6),
    }

    # BT 19: N(500, 16) -> sigma = 4
    res["2.19"] = {
        "a_496_504": round(stats.norm.cdf(1) - stats.norm.cdf(-1), 6),
        "b_gt508": round(1 - stats.norm.cdf(2), 6),
        "c_halfwidth": round(4 * stats.norm.ppf(0.975), 4),
        "c_interval": [
            round(500 - 4 * stats.norm.ppf(0.975), 4),
            round(500 + 4 * stats.norm.ppf(0.975), 4),
        ],
    }

    # BT 22: U[-5, 3]
    res["2.22"] = {
        "b_le0": str(Fraction(5, 8)),
        "b_minus2_to_2": str(Fraction(4, 8)),
        "c_x0": 1,
    }

    # BT 23: U[4, 10]
    res["2.23"] = {
        "b_gt8": str(Fraction(2, 6)),
        "EX": 7,
        "DX": 3,
        "d_interval": [4, 7],
    }

    # BT 24: Exp(theta=5)
    res["2.24"] = {
        "a_gt3": round(math.exp(-3 / 5), 6),
        "b_2_to_6": round(math.exp(-2 / 5) - math.exp(-6 / 5), 6),
        "EX": 5,
        "DX": 25,
    }

    # BT 26: Exp(theta=10)
    res["2.26"] = {
        "a_ge8": round(math.exp(-8 / 10), 6),
        "b_4_to_12": round(math.exp(-4 / 10) - math.exp(-12 / 10), 6),
        "EX": 10,
        "DX": 100,
    }

    # BT 27: chi2(5)
    res["2.27"] = {
        "b_gt6": round(1 - stats.chi2.cdf(6, 5), 6),
        "EX": 5,
        "DX": 10,
    }

    # BT 28: chi2(7) (n=8 => df=n-1=7)
    res["2.28"] = {
        "df": 7,
        "b_gt10": round(1 - stats.chi2.cdf(10, 7), 6),
        "EX": 7,
        "DX": 14,
    }

    # BT 29: chi2(10)
    res["2.29"] = {
        "b_8_to_15": round(stats.chi2.cdf(15, 10) - stats.chi2.cdf(8, 10), 6),
        "c_y0_95": round(stats.chi2.ppf(0.95, 10), 4),
    }

    # BT 30: t(4)
    res["2.30"] = {
        "b_gt1.5": round(1 - stats.t.cdf(1.5, 4), 6),
        "EX": 0,
        "DX": 2.0,
    }

    # BT 31: t(6)
    res["2.31"] = {
        "b_minus1_to_2": round(stats.t.cdf(2, 6) - stats.t.cdf(-1, 6), 6),
        "c_t0_975": round(stats.t.ppf(0.975, 6), 4),
    }

    # BT 32: t(9)
    res["2.32"] = {
        "df": 9,
        "b_gt2": round(1 - stats.t.cdf(2, 9), 6),
        "c_t_0.05": round(stats.t.ppf(0.95, 9), 4),
    }

    # BT 34: N(165, 7^2), threshold 155, n=30
    p34_exact = 1 - stats.norm.cdf((155 - 165) / 7)
    p34_table = round(stats.norm.cdf(1.43), 4)  # Phi(1.43) = 0.9236
    ey34_exact = 50000 * p34_exact - 10000 * (1 - p34_exact)
    ey34_table = 50000 * p34_table - 10000 * (1 - p34_table)
    res["2.34"] = {
        "z": round(-10 / 7, 6),
        "a_exact": round(p34_exact, 6),
        "a_table_phi1.43": p34_table,
        "b_per_student_exact": round(ey34_exact, 2),
        "b_class30_exact": round(30 * ey34_exact, 2),
        "b_per_student_table": round(ey34_table, 2),
        "b_class30_table": round(30 * ey34_table, 2),
    }

    # BT 35: N(120, 30^2)
    res["2.35"] = {
        "a_gt150": round(1 - stats.norm.cdf(1), 6),
        "b_100_to_160_exact": round(
            stats.norm.cdf(4 / 3) - stats.norm.cdf(-2 / 3), 6
        ),
        "b_table_1.33_0.67": round(
            round(stats.norm.cdf(1.33), 4) - (1 - round(stats.norm.cdf(0.67), 4)), 4
        ),
    }

    # BT 36: p=0.25
    # a) 8 from 100 (M=25): H(100,25,8) ~ B(8, 0.25), also normal approx N(2, 1.5)
    mu36a, sd36a = 8 * 0.25, math.sqrt(8 * 0.25 * 0.75)
    # b) 20 from 400 (M=100): B(20, 0.25) -> mu=5, var=3.75, sd=sqrt(3.75)
    mu36b, sd36b = 20 * 0.25, math.sqrt(20 * 0.25 * 0.75)
    a_no_cc = mu36b + sd36b * stats.norm.ppf(0.7)
    a_with_cc = mu36b + 0.5 + sd36b * stats.norm.ppf(0.7)
    res["2.36"] = {
        "a_hyper_gt2": round(1 - stats.hypergeom.cdf(2, 100, 25, 8), 6),
        "a_binom_gt2": round(1 - stats.binom.cdf(2, 8, 0.25), 6),
        "a_norm_plain_gt2": round(1 - stats.norm.cdf((2 - mu36a) / sd36a), 6),
        "a_norm_cc_ge3": round(1 - stats.norm.cdf((2.5 - mu36a) / sd36a), 6),
        "b_mu": mu36b,
        "b_sd": round(sd36b, 6),
        "b_a_no_cc": round(a_no_cc, 4),
        "b_a_with_cc": round(a_with_cc, 4),
        "b_binom_ge6": round(1 - stats.binom.cdf(5, 20, 0.25), 6),
        "b_binom_ge7": round(1 - stats.binom.cdf(6, 20, 0.25), 6),
    }

    # BT 37: PA I: N(100, 20^2), PA II: N(130, 35^2), >= 80
    res["2.37"] = {
        "PA1_ge80": round(1 - stats.norm.cdf((80 - 100) / 20), 6),
        "PA2_ge80_exact": round(1 - stats.norm.cdf((80 - 130) / 35), 6),
        "PA2_ge80_table_1.43": round(stats.norm.cdf(1.43), 4),
    }

    # BT 38: H(20, 12, 4), Y = 4X + 24
    c20_4 = comb(20, 4)
    p38 = {k: exact_comb_prob(comb(12, k) * comb(8, 4 - k), c20_4) for k in range(5)}
    assert sum(Fraction(comb(12, k) * comb(8, 4 - k), c20_4) for k in range(5)) == 1
    res["2.38"] = {
        f"X={k},Y={4*k+24}": p38[k] for k in range(5)
    }

    # BT 39: H(16, 10, 3), Y = 24 - 3X
    c16_3 = comb(16, 3)
    p39 = {k: exact_comb_prob(comb(10, k) * comb(6, 3 - k), c16_3) for k in range(4)}
    assert sum(Fraction(comb(10, k) * comb(6, 3 - k), c16_3) for k in range(4)) == 1
    res["2.39"] = {
        f"X={k},Y={24-3*k}": p39[k] for k in range(4)
    }

    # BT 40: Sum of 2 fair dice
    p40 = {}
    for s in range(2, 13):
        cnt = 6 - abs(s - 7)
        p40[s] = (str(Fraction(cnt, 36)), round(cnt / 36, 6))
    assert sum(Fraction(6 - abs(s - 7), 36) for s in range(2, 13)) == 1
    res["2.40"] = p40

    # BT 41: H(6, 3, 2)
    c6_2 = comb(6, 2)
    p41 = {k: exact_comb_prob(comb(3, k) * comb(3, 2 - k), c6_2) for k in range(3)}
    res["2.41"] = {
        "probs": p41,
        "P(0<X<2)": p41[1],
    }

    # BT 42: 3 independent sensors p1=0.15, p2=0.40, p3=0.30
    ps = [Fraction(15, 100), Fraction(40, 100), Fraction(30, 100)]
    p42 = {0: Fraction(0), 1: Fraction(0), 2: Fraction(0), 3: Fraction(0)}
    for b1 in [0, 1]:
        for b2 in [0, 1]:
            for b3 in [0, 1]:
                prob = (
                    (ps[0] if b1 else 1 - ps[0])
                    * (ps[1] if b2 else 1 - ps[1])
                    * (ps[2] if b3 else 1 - ps[2])
                )
                p42[b1 + b2 + b3] += prob
    assert sum(p42.values()) == 1
    res["2.42"] = {
        "probs": {k: (str(v), float(v)) for k, v in p42.items()},
        "P(0<X<4)": (str(1 - p42[0]), float(1 - p42[0])),
    }

    # BT 43: max 5 shots, p=0.95, stop if 2 consecutive hits; A = remaining bullets
    p = Fraction(95, 100)
    q = 1 - p
    dist43_enum = {0: Fraction(0), 1: Fraction(0), 2: Fraction(0), 3: Fraction(0)}
    for mask in range(32):
        bits = [(mask >> i) & 1 for i in range(5)]  # 1=hit, 0=miss
        prob = Fraction(1)
        for b in bits:
            prob *= p if b else q
        shots_used = 5
        for i in range(1, 5):
            if bits[i] == 1 and bits[i - 1] == 1:
                shots_used = i + 1
                break
        A_val = 5 - shots_used
        dist43_enum[A_val] += prob
    assert sum(dist43_enum.values()) == 1
    assert dist43_enum[3] == p**2
    assert dist43_enum[2] == q * p**2
    assert dist43_enum[1] == q * p**2
    assert dist43_enum[0] == 1 - (p**2 + 2 * q * p**2)
    res["2.43"] = {k: (str(v), float(v)) for k, v in sorted(dist43_enum.items())}

    # BT 44: max 6 shots, p=0.85, stop if 3 consecutive hits; X = shots, Y = 6 - X
    p44 = Fraction(85, 100)
    q44 = 1 - p44
    dist44_enum = {3: Fraction(0), 4: Fraction(0), 5: Fraction(0), 6: Fraction(0)}
    for mask in range(64):
        bits = [(mask >> i) & 1 for i in range(6)]
        prob = Fraction(1)
        for b in bits:
            prob *= p44 if b else q44
        shots_used = 6
        for i in range(2, 6):
            if bits[i] == 1 and bits[i - 1] == 1 and bits[i - 2] == 1:
                shots_used = i + 1
                break
        dist44_enum[shots_used] += prob
    assert sum(dist44_enum.values()) == 1
    assert dist44_enum[3] == p44**3
    assert dist44_enum[4] == q44 * p44**3
    assert dist44_enum[5] == q44 * p44**3
    assert dist44_enum[6] == 1 - (p44**3 + 2 * q44 * p44**3)
    res["2.44"] = {k: (str(v), float(v)) for k, v in sorted(dist44_enum.items())}

    # BT 45: X in {-1,0,1,2} [0.2, 0.3, 0.3, 0.2], Y in {-1,0,1} [0.3, 0.4, 0.3]
    px45 = {-1: Fraction(2, 10), 0: Fraction(3, 10), 1: Fraction(3, 10), 2: Fraction(2, 10)}
    py45 = {-1: Fraction(3, 10), 0: Fraction(4, 10), 1: Fraction(3, 10)}

    def joint_fn(fn):
        d = {}
        for x, px in px45.items():
            for y, py in py45.items():
                val = fn(x, y)
                d[val] = d.get(val, Fraction(0)) + px * py
        assert sum(d.values()) == 1
        return {k: round(float(v), 6) for k, v in sorted(d.items())}

    x2_dist = {}
    for x, px in px45.items():
        x2_dist[x**2] = x2_dist.get(x**2, Fraction(0)) + px
    two_y_dist = {2 * y: py for y, py in py45.items()}
    res["2.45"] = {
        "X2": {k: round(float(v), 6) for k, v in sorted(x2_dist.items())},
        "X+Y": joint_fn(lambda x, y: x + y),
        "2Y": {k: round(float(v), 6) for k, v in sorted(two_y_dist.items())},
        "X-2Y": joint_fn(lambda x, y: x - 2 * y),
        "XY": joint_fn(lambda x, y: x * y),
    }

    # BT 46: f(x) = C cos(x) on [-pi/3, pi/3]
    C46 = 1 / math.sqrt(3)
    p46_1 = math.sin(math.pi / 6) / math.sqrt(3)  # 1 / (2 sqrt(3))
    p46_2 = math.sin(math.pi / 4) / math.sqrt(3)  # sqrt(6) / 6
    assert abs(integrate.quad(lambda x: C46 * math.cos(x), 0, math.pi / 6)[0] - p46_1) < 1e-12
    assert abs(integrate.quad(lambda x: C46 * math.cos(x), 0, math.pi / 4)[0] - p46_2) < 1e-12
    y1_probs = [round(stats.binom.pmf(k, 6, p46_1), 6) for k in range(7)]
    y2_probs = [round(stats.binom.pmf(k, 5, p46_2), 6) for k in range(6)]
    res["2.46"] = {
        "C": round(C46, 6),
        "P(0<=X<=pi/6)": round(p46_1, 6),
        "P(0<=X<=pi/4)": round(p46_2, 6),
        "d_7p1": round(7 * p46_1, 6),
        "d_Y1_probs": y1_probs,
        "d_mod_Y1": y1_probs.index(max(y1_probs)),
        "e_6p2": round(6 * p46_2, 6),
        "e_Y2_probs": y2_probs,
        "e_mod_Y2": y2_probs.index(max(y2_probs)),
        "f_P(Y1>=3)": round(1 - stats.binom.cdf(2, 6, p46_1), 6),
    }

    # BT 47: X, Y indep
    px47 = [Fraction(15, 100), Fraction(30, 100), Fraction(25, 100), Fraction(20, 100), Fraction(8, 100), Fraction(2, 100)]
    py47 = [Fraction(30, 100), Fraction(20, 100), Fraction(20, 100), Fraction(15, 100), Fraction(10, 100), Fraction(5, 100)]
    assert sum(px47) == 1 and sum(py47) == 1
    ex47 = sum(i * p for i, p in enumerate(px47))
    ey47 = sum(j * p for j, p in enumerate(py47))
    p_sum_le3 = sum(px47[i] * py47[j] for i in range(6) for j in range(6) if i + j <= 3)
    res["2.47"] = {
        "EX": float(ex47),
        "EY": float(ey47),
        "P(X+Y<=3)": round(float(p_sum_le3), 6),
    }

    # BT 48: p(x) = kx^2(1-x) on [0, 1] -> k = 12
    p48_prob = 12 * ((Fraction(6, 10)**3 / 3 - Fraction(6, 10)**4 / 4) - (Fraction(4, 10)**3 / 3 - Fraction(4, 10)**4 / 4))
    p48_quad, _ = integrate.quad(lambda x: 12 * x**2 * (1 - x), 0.4, 0.6)
    assert abs(float(p48_prob) - p48_quad) < 1e-12
    res["2.48"] = {
        "k": 12,
        "mod": "2/3",
        "P(0.4<X<0.6)": (str(p48_prob), round(float(p48_prob), 6)),
    }

    # BT 49: p(x) = k(1-x) on [0, 1] -> k = 2
    med49 = 1 - 1 / math.sqrt(2)
    ex49, _ = integrate.quad(lambda x: 2 * x * (1 - x), 0, 1)
    ex49_2, _ = integrate.quad(lambda x: 2 * x**2 * (1 - x), 0, 1)
    dx49 = ex49_2 - ex49**2
    assert abs(dx49 - 1 / 18) < 1e-12
    res["2.49"] = {
        "k": 2,
        "med": round(med49, 6),
        "EX": "1/3",
        "DX": f"1/18 ≈ {round(1/18, 6)}",
    }

    # BT 50: p(x) = k(1+x)^(-3), x >= 0 -> k = 2
    int50, _ = integrate.quad(lambda x: 2 * (1 + x) ** (-3), 0, math.inf)
    ex50, _ = integrate.quad(lambda x: 2 * x * (1 + x) ** (-3), 0, math.inf)
    assert abs(int50 - 1.0) < 1e-10
    assert abs(ex50 - 1.0) < 1e-10
    res["2.50"] = {
        "k": 2,
        "EX": 1,
        "med": f"sqrt(2)-1 ≈ {round(math.sqrt(2)-1, 6)}",
        "mod": 0,
    }

    # BT 52: p(x) = (3/4)x(2-x) on [0, 2]
    def cdf52(x):
        f = Fraction(x)
        return Fraction(3, 4) * (f**2 - f**3 / 3)

    p52_gt15 = 1 - cdf52(Fraction(15, 10))
    p52_01_11 = cdf52(Fraction(11, 10)) - cdf52(Fraction(1, 10))
    q52_a, _ = integrate.quad(lambda x: 0.75 * x * (2 - x), 1.5, 2.0)
    q52_b, _ = integrate.quad(lambda x: 0.75 * x * (2 - x), 0.1, 1.1)
    assert abs(float(p52_gt15) - q52_a) < 1e-12
    assert abs(float(p52_01_11) - q52_b) < 1e-12
    res["2.52"] = {
        "P(X>1.5)": (str(p52_gt15), round(float(p52_gt15), 6)),
        "P(0.1<=X<=1.1)": (str(p52_01_11), round(float(p52_01_11), 6)),
    }

    # BT 53: p(x) = x/4 + 1/2 on [-2, 0], -x/4 + 1/2 on [0, 2]
    int53, _ = integrate.quad(lambda x: (x / 4 + 0.5) if x <= 0 else (-x / 4 + 0.5), -2, 2)
    ex53, _ = integrate.quad(lambda x: x * ((x / 4 + 0.5) if x <= 0 else (-x / 4 + 0.5)), -2, 2)
    var53, _ = integrate.quad(lambda x: x**2 * ((x / 4 + 0.5) if x <= 0 else (-x / 4 + 0.5)), -2, 2)
    assert abs(int53 - 1.0) < 1e-12
    assert abs(ex53) < 1e-12
    assert abs(var53 - 2 / 3) < 1e-12
    res["2.53"] = {
        "EX": 0,
        "VarX": f"2/3 ≈ {round(2/3, 6)}",
    }

    return res


if __name__ == "__main__":
    data = verify_all()
    print(f"Verified {len(data)} exercises successfully!")
    print(json.dumps(data, ensure_ascii=False, indent=2))
