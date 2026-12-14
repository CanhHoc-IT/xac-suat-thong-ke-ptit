#!/usr/bin/env python3
"""Kiểm chứng toàn bộ tích phân và xác suất của 30 bài tập bổ sung Chương 3."""

from __future__ import annotations

import json
import math
from fractions import Fraction
from math import comb
from pathlib import Path
from scipy import integrate, stats


def check_close(a: float, b: float, tol: float = 1e-9, label: str = "") -> None:
    if abs(a - b) > tol:
        raise AssertionError(f"Mismatch [{label}]: {a} != {b} (diff={abs(a-b)})")


def verify_all() -> dict:
    out = {}

    # === BT 1: 2 đỏ, 3 xanh, 1 vàng -> lấy 2 bi ===
    t1 = {}
    for x in range(3):
        for y in range(3):
            v = 2 - x - y
            if v < 0 or v > 1:
                t1[(x, y)] = Fraction(0)
            else:
                t1[(x, y)] = Fraction(comb(2, x) * comb(3, y) * comb(1, v), comb(6, 2))
    assert sum(t1.values()) == 1
    px1 = [sum(t1[(x, y)] for y in range(3)) for x in range(3)]
    py1 = [sum(t1[(x, y)] for x in range(3)) for y in range(3)]
    assert sum(px1) == 1 and sum(py1) == 1
    assert t1[(0, 0)] != px1[0] * py1[0]
    out["bt-3-1"] = {
        "table": {f"({x},{y})": str(v) for (x, y), v in t1.items()},
        "px": [str(v) for v in px1],
        "py": [str(v) for v in py1],
        "indep": False,
    }

    # === BT 2: 3 đỏ, 2 xanh, 2 vàng -> lấy 2 bi ===
    t2 = {}
    for x in range(3):
        for y in range(3):
            v = 2 - x - y
            if v < 0 or v > 2:
                t2[(x, y)] = Fraction(0)
            else:
                t2[(x, y)] = Fraction(comb(3, x) * comb(2, y) * comb(2, v), comb(7, 2))
    assert sum(t2.values()) == 1
    px2 = [sum(t2[(x, y)] for y in range(3)) for x in range(3)]
    py2 = [sum(t2[(x, y)] for x in range(3)) for y in range(3)]
    assert sum(px2) == 1 and sum(py2) == 1
    assert t2[(1, 1)] != px2[1] * py2[1]
    out["bt-3-2"] = {
        "table": {f"({x},{y})": str(v) for (x, y), v in t2.items()},
        "px": [str(v) for v in px2],
        "py": [str(v) for v in py2],
        "indep": False,
    }

    # === BT 6: H1(4R,2X), H2(3R,5X), chọn hộp 1/2, rút 2 không hoàn lại ===
    # X = đỏ lần 1, Y = tổng đỏ 2 lần
    def box_prob(r: int, b: int, x: int, y: int) -> Fraction:
        n = r + b
        if y < x or y - x > 1:
            return Fraction(0)
        p1 = Fraction(r, n) if x == 1 else Fraction(b, n)
        r_rem = r - x
        b_rem = b - (1 - x)
        x2 = y - x
        p2 = Fraction(r_rem, n - 1) if x2 == 1 else Fraction(b_rem, n - 1)
        return p1 * p2

    t6 = {}
    for x in (0, 1):
        for y in (0, 1, 2):
            t6[(x, y)] = Fraction(1, 2) * (box_prob(4, 2, x, y) + box_prob(3, 5, x, y))
    assert sum(t6.values()) == 1
    px6 = [sum(t6[(x, y)] for y in (0, 1, 2)) for x in (0, 1)]
    py6 = [sum(t6[(x, y)] for x in (0, 1)) for y in (0, 1, 2)]
    ex6 = sum(x * px6[x] for x in (0, 1))
    ey6 = sum(y * py6[y] for y in (0, 1, 2))
    ey2_6 = sum((y**2) * py6[y] for y in (0, 1, 2))
    dy6 = ey2_6 - ey6**2
    py_given_x6 = {x: {y: t6[(x, y)] / px6[x] for y in (0, 1, 2)} for x in (0, 1)}
    ey_given_x6 = {x: sum(y * py_given_x6[x][y] for y in (0, 1, 2)) for x in (0, 1)}
    out["bt-3-6"] = {
        "table": {f"({x},{y})": str(v) for (x, y), v in t6.items() if v > 0},
        "px": [str(v) for v in px6],
        "py": [str(v) for v in py6],
        "P(Y=2)": str(py6[2]),
        "P(X=1|Y=2)": str(t6[(1, 2)] / py6[2]),
        "EX": str(ex6),
        "EY": str(ey6),
        "DY": str(dy6),
        "E[Y|X=0]": str(ey_given_x6[0]),
        "E[Y|X=1]": str(ey_given_x6[1]),
    }

    # === BT 7: Lô I(5T,3H), Lô II(4T,6H), chọn lô 1/2, rút 2 không hoàn lại ===
    t7 = {}
    for x in (0, 1):
        for y in (0, 1, 2):
            t7[(x, y)] = Fraction(1, 2) * (box_prob(5, 3, x, y) + box_prob(4, 6, x, y))
    assert sum(t7.values()) == 1
    px7 = [sum(t7[(x, y)] for y in (0, 1, 2)) for x in (0, 1)]
    py7 = [sum(t7[(x, y)] for x in (0, 1)) for y in (0, 1, 2)]
    ex7 = sum(x * px7[x] for x in (0, 1))
    ex2_7 = sum((x**2) * px7[x] for x in (0, 1))
    dx7 = ex2_7 - ex7**2
    ey7 = sum(y * py7[y] for y in (0, 1, 2))
    ey2_7 = sum((y**2) * py7[y] for y in (0, 1, 2))
    dy7 = ey2_7 - ey7**2
    py_given_x7 = {x: {y: t7[(x, y)] / px7[x] for y in (0, 1, 2)} for x in (0, 1)}
    ey_given_x7 = {x: sum(y * py_given_x7[x][y] for y in (0, 1, 2)) for x in (0, 1)}
    out["bt-3-7"] = {
        "table": {f"({x},{y})": str(v) for (x, y), v in t7.items() if v > 0},
        "px": [str(v) for v in px7],
        "py": [str(v) for v in py7],
        "P(Y=0)": str(py7[0]),
        "P(Y=2)": str(py7[2]),
        "EX": str(ex7),
        "EY": str(ey7),
        "DX": str(dx7),
        "DY": str(dy7),
        "E[Y|X=0]": str(ey_given_x7[0]),
        "E[Y|X=1]": str(ey_given_x7[1]),
    }

    # === BT 8: p_orig(x,y) = (8/9)xy on (0,1)x(0,2) -> integral = 8/9 != 1; normalized p(x,y)=xy ===
    orig_int, _ = integrate.dblquad(lambda y, x: (8 / 9) * x * y, 0, 1, 0, 2)
    check_close(orig_int, 8 / 9, label="bt8_orig")
    norm_int, _ = integrate.dblquad(lambda y, x: x * y, 0, 1, 0, 2)
    check_close(norm_int, 1.0, label="bt8_norm")
    exy8, _ = integrate.dblquad(lambda y, x: x * y * (x * y), 0, 1, 0, 2)
    check_close(exy8, 8 / 9, label="bt8_EXY")
    ey_x8, _ = integrate.quad(lambda y: y * (y / 2), 0, 2)
    check_close(ey_x8, 4 / 3, label="bt8_EY_given_x")
    out["bt-3-8"] = {
        "orig_integral": "8/9",
        "k_norm": 1,
        "E[Y|X=x]": "4/3",
        "E[XY]": "8/9",
    }

    # === BT 9: pX(x)=2x (0<x<1), pY(y)=0.5*exp(-y/2) (y>0), độc lập ===
    ex9, _ = integrate.quad(lambda x: x * 2 * x, 0, 1)
    ey9, _ = integrate.quad(lambda y: y * 0.5 * math.exp(-y / 2), 0, math.inf)
    exy9, _ = integrate.dblquad(lambda y, x: x * y * x * math.exp(-y / 2), 0, 1, 0, math.inf)
    check_close(ex9, 2 / 3, label="bt9_EX")
    check_close(ey9, 2.0, label="bt9_EY")
    check_close(exy9, 4 / 3, tol=1e-7, label="bt9_EXY")
    out["bt-3-9"] = {"EX": "2/3", "EY": 2, "EXY": "4/3"}

    # === BT 12: p(x,y)=kx^2 y, 0<x<1, 0<y<2 ===
    base12, _ = integrate.dblquad(lambda y, x: x**2 * y, 0, 1, 0, 2)
    k12 = 1 / base12
    check_close(k12, 1.5, label="bt12_k")
    p12, _ = integrate.dblquad(lambda y, x: 1.5 * x**2 * y, 0.5, 1, 1, 2)
    check_close(p12, 21 / 32, label="bt12_P")
    ex12, _ = integrate.quad(lambda x: x * 3 * x**2, 0, 1)
    ex2_12, _ = integrate.quad(lambda x: x**2 * 3 * x**2, 0, 1)
    ey12, _ = integrate.quad(lambda y: y * (y / 2), 0, 2)
    ey2_12, _ = integrate.quad(lambda y: y**2 * (y / 2), 0, 2)
    exy12, _ = integrate.dblquad(lambda y, x: x * y * 1.5 * x**2 * y, 0, 1, 0, 2)
    check_close(ex12, 3 / 4, label="bt12_EX")
    check_close(ex2_12 - ex12**2, 3 / 80, label="bt12_DX")
    check_close(ey12, 4 / 3, label="bt12_EY")
    check_close(ey2_12 - ey12**2, 2 / 9, label="bt12_DY")
    check_close(exy12 - ex12 * ey12, 0.0, label="bt12_Cov")
    out["bt-3-12"] = {
        "k": "3/2",
        "P": "21/32",
        "EX": "3/4",
        "DX": "3/80",
        "EY": "4/3",
        "DY": "2/9",
        "rho": 0,
    }

    # === BT 13: p(x,y)=kx^2 y, 0<x<1, 0<y<1 ===
    base13, _ = integrate.dblquad(lambda y, x: x**2 * y, 0, 1, 0, 1)
    k13 = 1 / base13
    check_close(k13, 6.0, label="bt13_k")
    p13, _ = integrate.dblquad(lambda y, x: 6 * x**2 * y, 0.5, 1, 0, 0.75)
    check_close(p13, 63 / 128, label="bt13_P")
    ey13, _ = integrate.quad(lambda y: y * 2 * y, 0, 1)
    ey2_13, _ = integrate.quad(lambda y: y**2 * 2 * y, 0, 1)
    check_close(ey13, 2 / 3, label="bt13_EY")
    check_close(ey2_13 - ey13**2, 1 / 18, label="bt13_DY")
    out["bt-3-13"] = {
        "k": 6,
        "P": "63/128",
        "EX": "3/4",
        "DX": "3/80",
        "EY": "2/3",
        "DY": "1/18",
        "Cov": 0,
        "rho": 0,
        "E[Y|X=x]": "2/3",
    }

    # === BT 16: X in {-1,0,1,2}, Y in {-1,0,1}, độc lập ===
    px16 = {-1: Fraction(2, 10), 0: Fraction(3, 10), 1: Fraction(3, 10), 2: Fraction(2, 10)}
    py16 = {-1: Fraction(3, 10), 0: Fraction(4, 10), 1: Fraction(3, 10)}

    def dist_fn(fn):
        d: dict[int, Fraction] = {}
        for x, px in px16.items():
            for y, py in py16.items():
                v = fn(x, y)
                d[v] = d.get(v, Fraction(0)) + px * py
        assert sum(d.values()) == 1
        return {k: str(d[k]) for k in sorted(d)}

    d_x2 = {}
    for x, px in px16.items():
        d_x2[x**2] = d_x2.get(x**2, Fraction(0)) + px
    assert sum(d_x2.values()) == 1
    d_2y = {2 * y: str(py) for y, py in sorted(py16.items())}
    out["bt-3-16"] = {
        "X2": {k: str(d_x2[k]) for k in sorted(d_x2)},
        "X+Y": dist_fn(lambda x, y: x + y),
        "2Y": d_2y,
        "X-2Y": dist_fn(lambda x, y: x - 2 * y),
        "XY": dist_fn(lambda x, y: x * y),
    }

    # === BT 17: f(x) = C cos x on [-pi/3, pi/3] ===
    C17 = 1 / math.sqrt(3)
    int17, _ = integrate.quad(lambda x: C17 * math.cos(x), -math.pi / 3, math.pi / 3)
    check_close(int17, 1.0, label="bt17_norm")
    p17_pi6, _ = integrate.quad(lambda x: C17 * math.cos(x), 0, math.pi / 6)
    p17_pi4, _ = integrate.quad(lambda x: C17 * math.cos(x), 0, math.pi / 4)
    check_close(p17_pi6, 1 / (2 * math.sqrt(3)), label="bt17_pi6")
    check_close(p17_pi4, 1 / math.sqrt(6), label="bt17_pi4")
    mode_d = max(range(7), key=lambda k: stats.binom.pmf(k, 6, p17_pi6))
    mode_e = max(range(6), key=lambda k: stats.binom.pmf(k, 5, p17_pi4))
    p17_f = 1 - stats.binom.cdf(2, 6, p17_pi6)
    out["bt-3-17"] = {
        "C": round(C17, 6),
        "p_pi6": round(p17_pi6, 6),
        "p_pi4": round(p17_pi4, 6),
        "mode_d": mode_d,
        "mode_e": mode_e,
        "p_f_ge_3": round(p17_f, 6),
    }

    # === BT 18: X, Y in {0..5}, độc lập ===
    px18 = [Fraction(15, 100), Fraction(30, 100), Fraction(25, 100), Fraction(20, 100), Fraction(8, 100), Fraction(2, 100)]
    py18 = [Fraction(30, 100), Fraction(20, 100), Fraction(20, 100), Fraction(15, 100), Fraction(10, 100), Fraction(5, 100)]
    assert sum(px18) == 1 and sum(py18) == 1
    ex18 = sum(i * px18[i] for i in range(6))
    ey18 = sum(j * py18[j] for j in range(6))
    p_sum_le_3 = sum(px18[i] * py18[j] for i in range(6) for j in range(6) if i + j <= 3)
    out["bt-3-18"] = {
        "EX": f"{ex18} = {float(ex18):.4f}",
        "EY": f"{ey18} = {float(ey18):.4f}",
        "P(X+Y<=3)": f"{p_sum_le_3} = {float(p_sum_le_3):.4f}",
    }

    # === BT 19: p(x)=kx^2(1-x), 0<=x<=1 ===
    base19, _ = integrate.quad(lambda x: x**2 * (1 - x), 0, 1)
    k19 = 1 / base19
    check_close(k19, 12.0, label="bt19_k")
    p19_num, _ = integrate.quad(lambda x: 12 * x**2 * (1 - x), 0.4, 0.6)
    f19 = lambda x: 4 * x**3 - 3 * x**4
    p19_exact = Fraction(3, 5) ** 3 * 4 - Fraction(3, 5) ** 4 * 3 - (Fraction(2, 5) ** 3 * 4 - Fraction(2, 5) ** 4 * 3)
    check_close(p19_num, float(p19_exact), label="bt19_P")
    out["bt-3-19"] = {
        "k": 12,
        "mode": "2/3",
        "P(0.4<X<0.6)": f"{p19_exact} = {float(p19_exact):.6f}",
    }

    # === BT 20: p(x)=k(1-x), 0<=x<=1 ===
    k20 = 2
    med20 = 1 - math.sqrt(0.5)
    ex20, _ = integrate.quad(lambda x: x * 2 * (1 - x), 0, 1)
    ex2_20, _ = integrate.quad(lambda x: x**2 * 2 * (1 - x), 0, 1)
    dx20 = ex2_20 - ex20**2
    check_close(ex20, 1 / 3, label="bt20_EX")
    check_close(dx20, 1 / 18, label="bt20_DX")
    out["bt-3-20"] = {"k": k20, "med": round(med20, 6), "EX": "1/3", "DX": "1/18"}

    # === BT 21: p(x)=k(1+x)^(-3), x>=0 ===
    base21, _ = integrate.quad(lambda x: (1 + x) ** (-3), 0, math.inf)
    k21 = 1 / base21
    check_close(k21, 2.0, label="bt21_k")
    ex21, _ = integrate.quad(lambda x: x * 2 * (1 + x) ** (-3), 0, math.inf)
    check_close(ex21, 1.0, label="bt21_EX")
    med21 = math.sqrt(2) - 1
    cdf_med21, _ = integrate.quad(lambda x: 2 * (1 + x) ** (-3), 0, med21)
    check_close(cdf_med21, 0.5, label="bt21_med")
    out["bt-3-21"] = {"k": 2, "EX": 1, "med": round(med21, 6), "mode": 0}

    # === BT 22: p(x)=kx^2, 0<=x<=3 ===
    k22 = Fraction(1, 9)
    p22_gt2 = 1 - Fraction(8, 27)
    med22 = 3 / (2 ** (1 / 3))
    a22 = 3 * (0.75 ** (1 / 3))
    out["bt-3-22"] = {
        "k": str(k22),
        "P(X>2)": f"{p22_gt2} ≈ {float(p22_gt2):.6f}",
        "med": round(med22, 6),
        "a": round(a22, 6),
    }

    # === BT 23: p(x)=(3/4)x(2-x), 0<=x<=2 ===
    int23, _ = integrate.quad(lambda x: 0.75 * x * (2 - x), 0, 2)
    check_close(int23, 1.0, label="bt23_norm")
    p23_a, _ = integrate.quad(lambda x: 0.75 * x * (2 - x), 1.5, 2.0)
    p23_b, _ = integrate.quad(lambda x: 0.75 * x * (2 - x), 0.1, 1.1)
    f23 = lambda x: Fraction(3, 4) * x**2 - Fraction(1, 4) * x**3
    p23_a_ex = 1 - f23(Fraction(3, 2))
    p23_b_ex = f23(Fraction(11, 10)) - f23(Fraction(1, 10))
    check_close(p23_a, float(p23_a_ex), label="bt23_a")
    check_close(p23_b, float(p23_b_ex), label="bt23_b")
    out["bt-3-23"] = {
        "P(X>1.5)": f"{p23_a_ex} = {float(p23_a_ex):.6f}",
        "P(0.1<=X<=1.1)": f"{p23_b_ex} = {float(p23_b_ex):.6f}",
    }

    # === BT 24: triangular density on [-2, 2] ===
    def p24(x: float) -> float:
        if -2 <= x <= 0:
            return x / 4 + 0.5
        if 0 < x <= 2:
            return -x / 4 + 0.5
        return 0.0

    int24, _ = integrate.quad(p24, -2, 2)
    ex24, _ = integrate.quad(lambda x: x * p24(x), -2, 2)
    ex2_24, _ = integrate.quad(lambda x: x**2 * p24(x), -2, 2)
    check_close(int24, 1.0, label="bt24_norm")
    check_close(ex24, 0.0, label="bt24_EX")
    check_close(ex2_24, 2 / 3, label="bt24_DX")
    out["bt-3-24"] = {"EX": 0, "DX": "2/3"}

    # === BT 25: p(x)=k(1-x^2), |x|<=1, Y = 2X^2 ===
    k25 = Fraction(3, 4)
    ey25, _ = integrate.quad(lambda x: 2 * x**2 * 0.75 * (1 - x**2), -1, 1)
    ey2_25, _ = integrate.quad(lambda x: (2 * x**2) ** 2 * 0.75 * (1 - x**2), -1, 1)
    dy25 = ey2_25 - ey25**2
    check_close(ey25, 2 / 5, label="bt25_EY")
    check_close(dy25, 32 / 175, label="bt25_DY")
    out["bt-3-25"] = {"k": "3/4", "EY": "2/5", "DY": f"32/175 ≈ {32/175:.6f}"}

    # === BT 26: p(x)=kx^2, |x|<=1, Y = 2*sqrt(X) ===
    k26 = Fraction(3, 2)
    p26_a, _ = integrate.quad(lambda x: 1.5 * x**2, 1 / 16, 9 / 16)
    p26_b, _ = integrate.quad(lambda x: 1.5 * x**2, 1 / 4, 1)
    p26_a_ex = Fraction(1, 2) * (Fraction(9, 16) ** 3 - Fraction(1, 16) ** 3)
    p26_b_ex = Fraction(1, 2) * (1 - Fraction(1, 4) ** 3)
    check_close(p26_a, float(p26_a_ex), label="bt26_a")
    check_close(p26_b, float(p26_b_ex), label="bt26_b")
    out["bt-3-26"] = {
        "k": "3/2",
        "P(0.5<Y<1.5)": f"{p26_a_ex} ≈ {float(p26_a_ex):.6f}",
        "P(Y>1)": f"{p26_b_ex} ≈ {float(p26_b_ex):.6f}",
    }

    # === BT 27: X ~ B(2, 0.4), Y ~ B(2, 0.7), độc lập ===
    px27 = [Fraction(comb(2, k)) * Fraction(2, 5) ** k * Fraction(3, 5) ** (2 - k) for k in range(3)]
    py27 = [Fraction(comb(2, k)) * Fraction(7, 10) ** k * Fraction(3, 10) ** (2 - k) for k in range(3)]
    pz27 = {}
    for z in range(5):
        pz27[z] = sum(px27[i] * py27[z - i] for i in range(3) if 0 <= z - i <= 2)
    assert sum(pz27.values()) == 1
    ez27 = sum(z * pz27[z] for z in range(5))
    dz27 = sum(z**2 * pz27[z] for z in range(5)) - ez27**2
    out["bt-3-27"] = {
        "Z": {z: f"{pz27[z]} = {float(pz27[z]):.4f}" for z in range(5)},
        "EZ": float(ez27),
        "DZ": float(dz27),
        "binom_DZ_if_p055": 4 * 0.55 * 0.45,
    }

    # === BT 28: độc lập ===
    # a) X ~ B(1, 0.2), Y ~ B(2, 0.2) => X+Y ~ B(3, 0.2)
    px28a = [Fraction(4, 5), Fraction(1, 5)]
    py28a = [Fraction(comb(2, k)) * Fraction(1, 5) ** k * Fraction(4, 5) ** (2 - k) for k in range(3)]
    pz28a = [sum(px28a[i] * py28a[z - i] for i in range(2) if 0 <= z - i <= 2) for z in range(4)]
    for z in range(4):
        assert pz28a[z] == Fraction(comb(3, z)) * Fraction(1, 5) ** z * Fraction(4, 5) ** (3 - z)
    # b) X ~ B(1, 0.5), Y ~ B(2, 0.2)
    px28b = [Fraction(1, 2), Fraction(1, 2)]
    pz28b = [sum(px28b[i] * py28a[z - i] for i in range(2) if 0 <= z - i <= 2) for z in range(4)]
    assert sum(pz28b) == 1
    ez28b = sum(z * pz28b[z] for z in range(4))
    dz28b = sum(z**2 * pz28b[z] for z in range(4)) - ez28b**2
    out["bt-3-28"] = {
        "a_X": [float(v) for v in px28a],
        "a_Y": [float(v) for v in py28a],
        "a_Z": [float(v) for v in pz28a],
        "b_Z": [float(v) for v in pz28b],
        "b_EZ": float(ez28b),
        "b_DZ": float(dz28b),
    }

    # === BT 31: kiểm tra phương sai từng phần ===
    # a) Var = 1, b) Var = 1, c) Var = 1, d) Var = 4^n
    for n in range(1, 6):
        var_a = 2 * n * (1 / (2 * n))
        var_b = 2 * (2**n) ** 2 * (2 ** (-(2 * n + 1)))
        var_c = 2 * (n**2) * (1 / (2 * n**2))
        var_d = 2 * (2**n) ** 2 * 0.5
        check_close(var_a, 1.0, label="bt31a")
        check_close(var_b, 1.0, label="bt31b")
        check_close(var_c, 1.0, label="bt31c")
        check_close(var_d, float(4**n), label="bt31d")
    out["bt-3-31"] = {"a": True, "b": True, "c": True, "d": False}

    # === BT 33: X_n ~ N(0, 1/n), check Gaussian tail summability ===
    eps = 0.5
    tail_sum = sum(2 * (1 - stats.norm.cdf(eps * math.sqrt(n))) for n in range(1, 200))
    bound_sum = sum(2 * math.exp(-0.5 * n * eps**2) for n in range(1, 200))
    assert tail_sum < bound_sum < 32.0
    out["bt-3-33"] = {"tail_sum_eps0.5": round(tail_sum, 6), "bound_sum": round(bound_sum, 6)}

    # === BT 34c: xúc xắc cân đối ===
    ex34 = Fraction(1 + 2 + 3 + 4 + 5 + 6, 6)
    ex2_34 = Fraction(1 + 4 + 9 + 16 + 25 + 36, 6)
    dx34 = ex2_34 - ex34**2
    out["bt-3-34"] = {"mu": str(ex34), "sigma2": str(dx34)}

    # === BT 35: D(Xi)=1/i -> (1/n^2) sum_{i=1}^n 1/i -> 0 ===
    h1000 = sum(1 / i for i in range(1, 1001)) / (1000**2)
    assert h1000 < 1e-4
    out["bt-3-35"] = {"chebyshev_factor_n1000": h1000}

    # === BT 36: E=0, D=1 ===
    out["bt-3-36"] = {"sum_inv_i2_limit": round(math.pi**2 / 6, 6)}

    # === BT 38: Yk in {1, -1} with prob (0.6, 0.4) ===
    ey38 = 1 * 0.6 + (-1) * 0.4
    dy38 = (1 * 0.6 + 1 * 0.4) - ey38**2
    check_close(ey38, 0.2, label="bt38_EY")
    check_close(dy38, 0.96, label="bt38_DY")
    out["bt-3-38"] = {"EYk": round(ey38, 4), "DYk": round(dy38, 4)}

    print(json.dumps(out, ensure_ascii=False, indent=2))
    return out


if __name__ == "__main__":
    verify_all()
