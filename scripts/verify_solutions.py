#!/usr/bin/env python3
"""Tính toán và kiểm chứng toàn bộ đáp số cho 70 bài tập chọn lọc của 6 chương."""

from __future__ import annotations

import json
import math
import sys
from fractions import Fraction
from math import comb
from pathlib import Path
from scipy import stats


def verify_ch1() -> dict:
    res = {}

    # BT 1: 2 xúc xắc
    res["1.1"] = {
        "a": str(Fraction(6, 36)),
        "b": str(Fraction(5, 36)),
    }

    # BT 3: 6 trắng, 4 đỏ, 2 đen -> lấy 6
    res["1.3"] = {
        "p": str(Fraction(comb(6, 3) * comb(4, 2) * comb(2, 1), comb(12, 6))),
        "p_float": round(comb(6, 3) * comb(4, 2) * comb(2, 1) / comb(12, 6), 6),
    }

    # BT 9: 10 tầng (tầng 2..10 hay 1..10? Đọc đề: "khách sạn 10 tầng xuất phát từ tầng 1 với 5 khách" -> có 9 tầng đích từ tầng 2 đến 10!)
    # Ta tính cả 9 tầng (từ tầng 2..10) và 10 tầng để đối chiếu rõ ràng!
    # Theo ngữ cảnh chuẩn sách VN: thang máy ở tầng 1 lên 10 tầng -> khách có thể ra ở 9 tầng (tầng 2..10).
    res["1.9_9floors"] = {
        "omega": 9**5,
        "a": round(1 / 9**5, 8),
        "b": round(9 / 9**5, 6),
        "c": round(math.perm(9, 5) / 9**5, 6),
        "d": round(comb(5, 2) * 9 * math.perm(8, 3) / 9**5, 6),
    }
    res["1.9_10floors"] = {
        "omega": 10**5,
        "a": 1 / 10**5,
        "b": 10 / 10**5,
        "c": math.perm(10, 5) / 10**5,
        "d": comb(5, 2) * 10 * math.perm(9, 3) / 10**5,
    }

    # BT 17: 3 giai đoạn độc lập p1=0.2, p2=0.15, p3=0.10
    p1, p2, p3 = 0.2, 0.15, 0.10
    q1, q2, q3 = 1 - p1, 1 - p2, 1 - p3
    p_0 = q1 * q2 * q3
    p_1 = p1 * q2 * q3 + q1 * p2 * q3 + q1 * q2 * p3
    p_2 = p1 * p2 * q3 + p1 * q2 * p3 + q1 * p2 * p3
    p_3 = p1 * p2 * p3
    res["1.17"] = {
        "a_at_least_1": round(1 - p_0, 6),
        "b_at_least_2": round(p_2 + p_3, 6),
        "c_all_3": round(p_3, 6),
        "d_none": round(p_0, 6),
        "e_at_most_1": round(p_0 + p_1, 6),
    }
    assert abs((p_0 + p_1 + p_2 + p_3) - 1.0) < 1e-12

    # BT 25: 10 câu, 4 lựa chọn (p=0.25), đúng +3, sai -1
    # Điểm S = 3k - (10-k) = 4k - 10
    # a) S = 18 => 4k - 10 = 18 => k = 7
    # b) S < 0 => 4k - 10 < 0 => k <= 2 (k in {0,1,2})
    res["1.25"] = {
        "a_k7": round(stats.binom.pmf(7, 10, 0.25), 6),
        "b_k_le_2": round(stats.binom.cdf(2, 10, 0.25), 6),
    }

    # BT 30: 10 hộp: 4 loại I (3T,5Đ -> Đ=5/8, T=3/8), 3 loại II (4T,6Đ -> Đ=6/10, T=4/10), 3 loại III (2T,5Đ -> Đ=5/7, T=2/7)
    p_do = Fraction(4, 10) * Fraction(5, 8) + Fraction(3, 10) * Fraction(6, 10) + Fraction(3, 10) * Fraction(5, 7)
    p_trang = 1 - p_do
    p_II_given_T = (Fraction(3, 10) * Fraction(4, 10)) / p_trang
    res["1.30"] = {
        "a_do": f"{p_do} ≈ {float(p_do):.6f}",
        "b_II_given_T": f"{p_II_given_T} ≈ {float(p_II_given_T):.6f}",
    }

    # BT 35: D=0.015, +|D=0.98, +|D'=0.05
    p_pos = 0.015 * 0.98 + 0.985 * 0.05
    p_D_pos = (0.015 * 0.98) / p_pos
    p_est = (0.06 - 0.05) / (0.98 - 0.05)
    res["1.35"] = {
        "a_pos": round(p_pos, 6),
        "b_D_pos": round(p_D_pos, 6),
        "b_notD_pos": round(1 - p_D_pos, 6),
        "c_p_est": round(p_est, 6),
    }

    # BT 37: 3 khu rừng đều 1/3, p=[0.5, 0.6, 0.7], n=4, k=1
    pb = [comb(4, 1) * p * (1 - p) ** 3 for p in (0.5, 0.6, 0.7)]
    total_b = sum(pb) / 3
    res["1.37"] = {
        "P(B|Ai)": [round(x, 6) for x in pb],
        "P(B)": round(total_b, 6),
        "P(A2|B)": round((pb[1] / 3) / total_b, 6),
    }

    # BT 38: n=60, p=0.92
    # k0: np - q <= k0 <= np + p -> 60*0.92 - 0.08 = 55.12 <= k0 <= 56.12 -> k0 = 56
    res["1.38"] = {
        "a_all60": round(0.92**60, 6),
        "b_miss2_hit58": round(stats.binom.pmf(58, 60, 0.92), 6),
        "c_miss_ge1": round(1 - 0.92**60, 6),
        "d_k0": 56,
        "d_pk0": round(stats.binom.pmf(56, 60, 0.92), 6),
    }

    # BT 40: p=0.3, 1 - 0.7^n >= 0.8 => 0.7^n <= 0.2 => n >= 4.512... => n = 5
    res["1.40"] = {
        "ratio": round(math.log(0.2) / math.log(0.7), 6),
        "n_min": math.ceil(math.log(0.2) / math.log(0.7)),
    }

    # BT 45: cha-con
    res["1.45"] = {
        "a": round(0.30 / 0.40, 6),
        "b": round(0.15 / 0.60, 6),
    }

    # BT 47: bê sinh đôi
    res["1.47"] = {
        "P(DD)": 0.39,
        "P(1st_D)": 0.515,
        "P(2nd_D|1st_D)": round(0.39 / 0.515, 6),
    }

    # BT 48: HT I nối tiếp 2 bóng, HT II song song 2 bóng, p(hỏng)=0.15
    # HT I hỏng khi có ít nhất 1 bóng hỏng: 1 - 0.85^2
    # HT II không hỏng khi có ít nhất 1 bóng tốt (= không hỏng cả 2): 1 - 0.15^2
    pI_hong = 1 - 0.85**2
    pII_khong_hong = 1 - 0.15**2
    pII_hong = 0.15**2
    res["1.48"] = {
        "a_I_hong": round(pI_hong, 6),
        "b_II_tot": round(pII_khong_hong, 6),
        "c_ca2_hong": round(pI_hong * pII_hong, 6),
        "d_chi_I_hong": round(pI_hong * pII_khong_hong, 6),
    }

    # BT 53: Tỷ lệ đạt chuẩn = 0.8. P(nhận tốt | tốt) = 0.9; P(loại | hỏng) = 0.95 => P(nhận tốt | hỏng) = 0.05
    # Tỷ lệ đạt tiêu chuẩn sau khi qua kiểm tra = P(Tốt | Công nhận tốt)
    p_tot_va_congnhan = 0.8 * 0.9
    p_hong_va_congnhan = 0.2 * 0.05
    p_congnhan = p_tot_va_congnhan + p_hong_va_congnhan
    res["1.53"] = {
        "P(cong_nhan_tot)": round(p_congnhan, 6),
        "P(tot|cong_nhan_tot)": round(p_tot_va_congnhan / p_congnhan, 6),
    }
    return res


def verify_ch2() -> dict:
    res = {}
    # BT 1: đồng xu 3 lần -> B(3, 0.5)
    res["2.1"] = {
        "probs": [comb(3, k) / 8 for k in range(4)],
        "P(1<=X<=2)": 6 / 8,
        "EX": 1.5,
        "EX2": 3.0,
        "VarX": 0.75,
        "Mod": [1, 2],
        "Med": 1.5,
    }
    # BT 2: 5 đỏ, 3 xanh, 2 vàng -> lấy 2 -> H(10, 5, 2)
    p2 = [Fraction(comb(5, k) * comb(5, 2 - k), comb(10, 2)) for k in range(3)]
    ex2 = sum(k * p for k, p in enumerate(p2))
    ex2_sq = sum(k * k * p for k, p in enumerate(p2))
    res["2.2"] = {
        "probs": [str(p) for p in p2],
        "P(X>=1)": str(1 - p2[0]),
        "EX": str(ex2),
        "EX2": str(ex2_sq),
        "VarX": str(ex2_sq - ex2**2),
    }
    # BT 4: p(x)=kx on [0,2] => int 0..2 kx dx = 2k = 1 => k = 1/2
    res["2.4"] = {
        "k": 0.5,
        "P(0.5<=X<=1.5)": 0.25 * (1.5**2 - 0.5**2),
        "EX": 4 / 3,
        "EX2": 2.0,
        "VarX": 2.0 - (4 / 3) ** 2,
        "Mod": 2,
        "Med": math.sqrt(2),
    }
    # BT 6: p(x)=kx on [0,1], k(2-x) on (1,2] => k = 1
    res["2.6"] = {
        "k": 1.0,
        "P(0.5<=X<=1.5)": 0.75,
        "EX": 1.0,
        "EX2": 7 / 6,
        "VarX": 1 / 6,
        "Mod": 1.0,
        "Med": 1.0,
    }
    # BT 7: B(12, 0.1)
    res["2.7"] = {
        "a_k3": round(stats.binom.pmf(3, 12, 0.1), 6),
        "b_le2": round(stats.binom.cdf(2, 12, 0.1), 6),
        "c_ge1": round(1 - stats.binom.pmf(0, 12, 0.1), 6),
    }
    # BT 11: Poisson lam=2 / month
    res["2.11"] = {
        "a_k0": round(stats.poisson.pmf(0, 2), 6),
        "b_k2": round(stats.poisson.pmf(2, 2), 6),
        "c_3months_k5": round(stats.poisson.pmf(5, 6), 6),
    }
    # BT 13: H(20, 5, 4)
    res["2.13"] = {
        "a_k2": str(Fraction(comb(5, 2) * comb(15, 2), comb(20, 4))),
        "b_ge1": str(1 - Fraction(comb(15, 4), comb(20, 4))),
        "EX": 4 * 5 / 20,
        "VarX": round(4 * (5 / 20) * (15 / 20) * (16 / 19), 6),
    }
    # BT 18: N(170, 25) -> sigma=5
    res["2.18"] = {
        "a_le175": round(stats.norm.cdf(1), 6),
        "b_165_180": round(stats.norm.cdf(2) - stats.norm.cdf(-1), 6),
        "c_x0": round(170 + 5 * stats.norm.ppf(0.9), 4),
    }
    # BT 20: N(10, 1.44) -> sigma=1.2
    res["2.20"] = {
        "a_gt12": round(1 - stats.norm.cdf((12 - 10) / 1.2), 6),
        "b_lt8": round(stats.norm.cdf((8 - 10) / 1.2), 6),
        "c_t0": round(10 + 1.2 * stats.norm.ppf(0.05), 4),
    }
    # BT 21: U[0, 10]
    res["2.21"] = {
        "P(2<X<7)": 0.5,
        "EX": 5.0,
        "DX": round(100 / 12, 6),
    }
    # BT 25: Exp(theta=4)
    res["2.25"] = {
        "a_le2": round(1 - math.exp(-2 / 4), 6),
        "b_gt5": round(math.exp(-5 / 4), 6),
        "c_t": round(-4 * math.log(0.1), 6),
    }
    # BT 33: B(120, 0.7) -> mu=84, var=25.2, sd=sqrt(25.2)
    mu, sd = 84.0, math.sqrt(25.2)
    res["2.33"] = {
        "mu": mu,
        "sd": round(sd, 6),
        "a_ge90_plain": round(1 - stats.norm.cdf((90 - mu) / sd), 6),
        "a_ge90_cc": round(1 - stats.norm.cdf((89.5 - mu) / sd), 6),
        "b_le80_plain": round(stats.norm.cdf((80 - mu) / sd), 6),
        "b_le80_cc": round(stats.norm.cdf((80.5 - mu) / sd), 6),
        "c_85_100_plain": round(stats.norm.cdf((100 - mu) / sd) - stats.norm.cdf((85 - mu) / sd), 6),
        "c_85_100_cc": round(stats.norm.cdf((100.5 - mu) / sd) - stats.norm.cdf((84.5 - mu) / sd), 6),
        "exact_binom": {
            "a": round(1 - stats.binom.cdf(89, 120, 0.7), 6),
            "b": round(stats.binom.cdf(80, 120, 0.7), 6),
            "c": round(stats.binom.cdf(100, 120, 0.7) - stats.binom.cdf(84, 120, 0.7), 6),
        },
    }
    # BT 51: p(x)=kx^2 on [0,3] -> k*27/3 = 1 -> k = 1/9
    res["2.51"] = {
        "k": "1/9",
        "b_gt2": str(1 - Fraction(8, 27)),
        "c_med": round(3 / (2 ** (1 / 3)), 6),
        "d_a": round(3 * (0.75 ** (1 / 3)), 6),
    }
    # BT 54: p(x)=k(1-x^2) on [-1,1] -> k = 3/4, Y = 2X^2
    # E[Y] = 2 E[X^2] = 2 * (3/4)*2*(1/3 - 1/5) = 2 * (1/5) = 2/5
    # E[Y^2] = 4 E[X^4] = 4 * (3/4)*2*(1/5 - 1/7) = 6 * (2/35) = 12/35
    # D[Y] = 12/35 - 4/25 = (60 - 28)/175 = 32/175
    res["2.54"] = {
        "k": "3/4",
        "EX2": "1/5",
        "EY": "2/5",
        "EY2": "12/35",
        "DY": "32/175",
    }
    # BT 55: p(x)=kx^2 on [-1,1] -> k*2/3 = 1 -> k = 3/2
    # Y = 2*sqrt(X) (defined for X >= 0)
    # a) 1/2 < 2*sqrt(X) < 3/2 <=> 1/4 < sqrt(X) < 3/4 <=> 1/16 < X < 9/16
    # int_{1/16}^{9/16} (3/2)x^2 dx = (1/2) * ((9/16)^3 - (1/16)^3) = (729 - 1) / (2 * 4096) = 728/8192 = 91/1024
    # b) Y > 1 <=> 2*sqrt(X) > 1 <=> X > 1/4 -> int_{1/4}^1 (3/2)x^2 dx = (1/2)*(1 - 1/64) = 63/128
    res["2.55"] = {
        "k": "3/2",
        "a": str(Fraction(1, 2) * (Fraction(9, 16) ** 3 - Fraction(1, 16) ** 3)),
        "b": str(Fraction(1, 2) * (1 - Fraction(1, 4) ** 3)),
    }
    return res


def verify_ch3() -> dict:
    res = {}
    # BT 3: 3Đ, 3X, 2T, lấy 2 bi
    t = {}
    for x in range(3):
        for y in range(3):
            z = 2 - x - y
            if z < 0 or z > 2:
                t[(x, y)] = Fraction(0)
            else:
                t[(x, y)] = Fraction(comb(3, x) * comb(3, y) * comb(2, z), comb(8, 2))
    assert sum(t.values()) == 1
    res["3.3"] = {f"({x},{y})": str(v) for (x, y), v in t.items() if v > 0}

    # BT 4: bảng 3x3
    p4 = [
        [0.10, 0.05, 0.05],
        [0.15, 0.20, 0.10],
        [0.05, 0.15, 0.15],
    ]
    px4 = [round(sum(row), 4) for row in p4]
    py4 = [round(sum(p4[i][j] for i in range(3)), 4) for j in range(3)]
    res["3.4"] = {
        "px": px4,
        "py": py4,
        "P(0<X<=2, 1<Y<=2)": round(p4[1][2] + p4[2][2], 4),
    }

    # BT 5: Y in {0,1}, X in {0,1,2}
    # Y=0: [0.1, 0.1, 0.2], Y=1: [0.1, 0.3, 0.2]
    px5 = [0.2, 0.4, 0.4]
    py5 = [0.4, 0.6]
    ey_x1 = (0 * 0.1 + 1 * 0.3) / 0.4
    ex_y1 = (0 * 0.1 + 1 * 0.3 + 2 * 0.2) / 0.6
    exy5 = 1 * 1 * 0.3 + 2 * 1 * 0.2
    res["3.5"] = {
        "px": px5,
        "py": py5,
        "E(Y|X=1)": round(ey_x1, 6),
        "E(X|Y=1)": str(Fraction(7, 6)),
        "E[XY]": round(exy5, 6),
    }

    # BT 8: p(x,y)=8/9 xy on 0<x<1, 0<y<2
    # pX(x)=16/9 x? Wait: int_0^2 (8/9)xy dy = (8/9)x * [y^2/2]_0^2 = (16/9)x -> int_0^1 = 8/9?!
    # CHECK! int_0^1 int_0^2 (8/9)xy dy dx = (8/9) * (1/2) * (4/2) = 8/9 != 1! Wait check BT 8!
    res["3.8_check_integral"] = (8 / 9) * (1 / 2) * 2

    # BT 10: p(x,y)=k(x+y) on [0,1]^2 => k*(1/2 + 1/2) = 1 => k=1
    res["3.10"] = {
        "k": 1,
        "P(X<=0.5, Y>=0.5)": str(Fraction(1, 2) * Fraction(1, 2) * (Fraction(1, 4) + Fraction(3, 4)) / 1),  # let's compute exact: int_0^{0.5} int_{0.5}^1 (x+y) dy dx
    }
    # exact int_0^{1/2} (x*1/2 + 3/8) dx = 1/2 * 1/8 + 3/16 = 1/16 + 3/16 = 4/16 = 1/4
    res["3.10"]["P(X<=0.5, Y>=0.5)"] = "1/4 = 0.25"

    # BT 14: p(x,y)=k(x+y) on 0<x<1, 0<y<1-x
    # int_0^1 int_0^{1-x} (x+y) dy dx = int_0^1 [x(1-x) + (1-x)^2/2] dx = 1/6 + 1/6 = 1/3 => k = 3
    # EX = EY = int_0^1 int_0^{1-x} 3x(x+y) dy dx = 3 * int_0^1 [x^2(1-x) + x(1-x)^2/2] dx = 3*(1/12 + 1/24) = 3*(3/24) = 3/8
    # EX2 = 3 * int_0^1 [x^3(1-x) + x^2(1-x)^2/2] dx = 3*(1/20 + 1/60) = 3*(4/60) = 1/5
    # DX = 1/5 - 9/64 = (64 - 45)/320 = 19/320
    # EXY = 3 * int_0^1 int_0^{1-x} xy(x+y) dy dx = 3 * int_0^1 [x^2(1-x)^2/2 + x(1-x)^3/3] dx = 3*(1/60 + 1/60) = 1/10
    # Cov = 1/10 - (3/8)^2 = 1/10 - 9/64 = (32 - 45)/320 = -13/320
    # rho = -13/19
    res["3.14"] = {
        "k": 3,
        "P(X<0.5)": str(Fraction(1, 2) + Fraction(3, 16)),  # let's compute exact int_0^{0.5} (1 - x^2)*3/2 dx
        "EX": "3/8",
        "DX": "19/320",
        "Cov": "-13/320",
        "rho": "-13/19",
    }
    # Check pX(x) = 3 * [x(1-x) + (1-x)^2/2] = (3/2)(1-x)(2x+1-x) = (3/2)(1-x^2)
    # P(X < 0.5) = int_0^{1/2} (3/2)(1-x^2) dx = (3/2)*(1/2 - 1/24) = (3/2)*(11/24) = 11/16
    res["3.14"]["P(X<0.5)"] = str(Fraction(3, 2) * (Fraction(1, 2) - Fraction(1, 24)))

    # BT 15: p(x,y)=k(2x+y^2) on 0<x<2, 0<y<1
    # int_0^2 int_0^1 (2x+y^2) dy dx = int_0^2 (2x + 1/3) dx = 4 + 2/3 = 14/3 => k = 3/14
    k15 = Fraction(3, 14)
    # pX(x) = (3/14)(2x + 1/3) = (6x+1)/14, 0<x<2
    # pY(y) = (3/14)(4 + 2y^2) = (6 + 3y^2)/7, 0<y<1
    # EX = int_0^2 x(6x+1)/14 dx = (1/14)*(2*8 + 2) = 18/14 = 9/7
    # EX2 = int_0^2 x^2(6x+1)/14 dx = (1/14)*(3*16/2 + 8/3) = (1/14)*(24 + 8/3) = (80/3)/14 = 40/21
    # DX = 40/21 - 81/49 = (280 - 243)/147 = 37/147
    # EY = int_0^1 y(6+3y^2)/7 dy = (1/7)*(3 + 3/4) = 15/28
    # EY2 = int_0^1 y^2(6+3y^2)/7 dy = (1/7)*(2 + 3/5) = 13/35
    # DY = 13/35 - 225/784 -> wait 784 = 16*49, 35=5*7 -> lcm = 5*16*49 = 3920 -> (13*112 - 225*5)/3920 = (1456 - 1125)/3920 = 331/3920
    # EXY = (3/14) * int_0^2 int_0^1 xy(2x+y^2) dy dx = (3/14) * int_0^2 (x^2 + x/4) dx = (3/14)*(8/3 + 1/2) = (3/14)*(19/6) = 19/28
    # Cov = 19/28 - (9/7)*(15/28) = (19*7 - 135)/196 = (133 - 135)/196 = -2/196 = -1/98
    ex15 = Fraction(9, 7)
    dx15 = Fraction(40, 21) - ex15**2
    ey15 = Fraction(15, 28)
    dy15 = Fraction(13, 35) - ey15**2
    exy15 = Fraction(19, 28)
    cov15 = exy15 - ex15 * ey15
    rho15 = float(cov15) / math.sqrt(float(dx15 * dy15))
    # P(0.5 < X < 1.5, Y > 0.5) = (3/14) * int_{0.5}^{1.5} int_{0.5}^1 (2x + y^2) dy dx
    # inner = 2x*(1/2) + (1 - 1/8)/3 = x + 7/24
    # outer = int_{1/2}^{3/2} (x + 7/24) dx = (9/8 - 1/8) + 7/24 = 1 + 7/24 = 31/24
    p15 = k15 * Fraction(31, 24)
    res["3.15"] = {
        "k": str(k15),
        "P": str(p15),
        "EX": str(ex15),
        "DX": str(dx15),
        "EY": str(ey15),
        "DY": str(dy15),
        "Cov": str(cov15),
        "rho": round(rho15, 6),
    }

    # BT 38: Y_k in {1, -1} with p=0.6, 0.4
    res["3.38"] = {
        "EY": 0.6 - 0.4,
        "DY": 1 - 0.2**2,
    }
    return res


def verify_ch4() -> dict:
    res = {}
    # BT 9: n=500, k=200, N=20000
    f9 = 200 / 500
    eps9 = 1.96 * math.sqrt(f9 * (1 - f9) / 500)
    # b) eps = 0.04 => u = 0.04 / sqrt(0.4*0.6/500)
    u9b = 0.04 / math.sqrt(f9 * (1 - f9) / 500)
    res["4.9"] = {
        "f": f9,
        "eps_95": round(eps9, 6),
        "CI_p": (round(f9 - eps9, 4), round(f9 + eps9, 4)),
        "CI_N": (round(20000 * (f9 - eps9)), round(20000 * (f9 + eps9))),
        "u_b": round(u9b, 4),
        "conf_b": round(2 * 0.9664 - 1, 4),
    }

    # BT 10: n=6, mu=5.0, x=[4.95, 5.10, 4.85, 5.05, 4.90, 5.00]
    x10 = [4.95, 5.10, 4.85, 5.05, 4.90, 5.00]
    ss10 = sum((x - 5.0) ** 2 for x in x10)
    c_low = stats.chi2.ppf(0.025, 6)
    c_high = stats.chi2.ppf(0.975, 6)
    res["4.10"] = {
        "ss": round(ss10, 6),
        "chi2_0.975_upper": round(c_high, 4),
        "chi2_0.025_lower": round(c_low, 4),
        "CI_var": (round(ss10 / c_high, 6), round(ss10 / c_low, 6)),
        "CI_sd": (round(math.sqrt(ss10 / c_high), 6), round(math.sqrt(ss10 / c_low), 6)),
    }

    # BT 12: chiều cao 150 sv
    mids12 = [1.52, 1.56, 1.60, 1.64, 1.68, 1.72]
    n12 = [20, 36, 42, 28, 16, 8]
    N12 = sum(n12)
    xbar12 = sum(m * c for m, c in zip(mids12, n12)) / N12
    s2_12 = sum(c * (m - xbar12) ** 2 for m, c in zip(mids12, n12)) / (N12 - 1)
    s_12 = math.sqrt(s2_12)
    t_12 = stats.t.ppf(0.975, N12 - 1)
    u_12 = stats.norm.ppf(0.975)
    eps12_i = t_12 * s_12 / math.sqrt(N12)
    eps12_ii = u_12 * math.sqrt(0.002 / N12)
    res["4.12"] = {
        "N": N12,
        "xbar": round(xbar12, 6),
        "s2": round(s2_12, 6),
        "s": round(s_12, 6),
        "t_val": round(t_12, 4),
        "CI_i": (round(xbar12 - eps12_i, 5), round(xbar12 + eps12_i, 5)),
        "CI_ii": (round(xbar12 - eps12_ii, 5), round(xbar12 + eps12_ii, 5)),
    }

    # BT 13: sigma=1.5, n=60, xbar=10.2, 99% -> u_{0.005} = 2.5758 (or 2.58), u_{0.01} = 2.3263 (or 2.33)
    u99_2 = 2.58
    u99_1 = 2.33
    eps13 = u99_2 * 1.5 / math.sqrt(60)
    n_req_13 = math.ceil((u99_2 * 1.5 / 0.4) ** 2)
    res["4.13"] = {
        "CI_99": (round(10.2 - eps13, 4), round(10.2 + eps13, 4)),
        "lower_bound_99": round(10.2 - u99_1 * 1.5 / math.sqrt(60), 4),
        "n_total": n_req_13,
        "n_extra": n_req_13 - 60,
    }

    # BT 14: N=15000, n=120, k=18
    f14 = 18 / 120
    eps14 = 1.96 * math.sqrt(f14 * (1 - f14) / 120)
    res["4.14"] = {
        "f": f14,
        "eps": round(eps14, 6),
        "CI_p": (round(f14 - eps14, 4), round(f14 + eps14, 4)),
        "CI_count": (round(15000 * (f14 - eps14)), round(15000 * (f14 + eps14))),
    }

    # BT 17: Thu nhập 260 nhân viên
    mids17 = [10, 14, 18, 22, 26, 30, 34, 38]
    n17 = [8, 14, 30, 50, 70, 40, 28, 20]
    N17 = sum(n17)
    xbar17 = sum(m * c for m, c in zip(mids17, n17)) / N17
    s2_17 = sum(c * (m - xbar17) ** 2 for m, c in zip(mids17, n17)) / (N17 - 1)
    s_17 = math.sqrt(s2_17)
    eps17_a = 1.96 * s_17 / math.sqrt(N17)
    k17 = 40 + 28 + 20
    f17 = k17 / N17
    eps17_b = 2.58 * math.sqrt(f17 * (1 - f17) / N17)
    eps17_c = 2.58 * s_17 / math.sqrt(N17)
    res["4.17"] = {
        "N": N17,
        "xbar": round(xbar17, 4),
        "s2": round(s2_17, 4),
        "s": round(s_17, 4),
        "CI_mu_95": (round(xbar17 - eps17_a, 4), round(xbar17 + eps17_a, 4)),
        "f_high": round(f17, 4),
        "CI_p_99": (round(f17 - eps17_b, 4), round(f17 + eps17_b, 4)),
        "eps_99_mu": round(eps17_c, 4),
    }

    # BT 19: Doanh thu 130 ngày
    mids19 = [45, 55, 65, 75, 85, 95, 105, 120]
    n19 = [6, 12, 22, 30, 28, 18, 10, 4]
    N19 = sum(n19)
    xbar19 = sum(m * c for m, c in zip(mids19, n19)) / N19
    s2_19 = sum(c * (m - xbar19) ** 2 for m, c in zip(mids19, n19)) / (N19 - 1)
    s_19 = math.sqrt(s2_19)
    eps19_a = 1.96 * s_19 / math.sqrt(N19)
    eps19_b = 2.33 * s_19 / math.sqrt(N19)
    n_19c = math.ceil((1.96 * s_19 / 2.5) ** 2)
    k19 = 18 + 10 + 4
    f19 = k19 / N19
    eps19_d = 1.96 * math.sqrt(f19 * (1 - f19) / N19)
    eps19_e = 2.33 * math.sqrt(f19 * (1 - f19) / N19)
    n_19e = math.ceil((1.96 / 0.04) ** 2 * f19 * (1 - f19))
    ss19_mu77 = sum(c * (m - 77) ** 2 for m, c in zip(mids19, n19))
    ss19_xbar = (N19 - 1) * s2_19
    c_130_lo, c_130_hi = stats.chi2.ppf(0.025, 130), stats.chi2.ppf(0.975, 130)
    c_129_lo, c_129_hi = stats.chi2.ppf(0.025, 129), stats.chi2.ppf(0.975, 129)
    res["4.19"] = {
        "N": N19,
        "xbar": round(xbar19, 4),
        "s2": round(s2_19, 4),
        "s": round(s_19, 4),
        "CI_mu_95": (round(xbar19 - eps19_a, 4), round(xbar19 + eps19_a, 4)),
        "one_sided_99_upper": round(xbar19 + eps19_b, 4),
        "one_sided_99_lower": round(xbar19 - eps19_b, 4),
        "n_c": n_19c,
        "f_hot": round(f19, 4),
        "CI_p_95": (round(f19 - eps19_d, 4), round(f19 + eps19_d, 4)),
        "p_upper_99": round(f19 + eps19_e, 4),
        "n_e": n_19e,
        "ss_mu77": ss19_mu77,
        "var_hat_mu77": round(ss19_mu77 / 130, 4),
        "CI_var_i": (round(ss19_mu77 / c_130_hi, 4), round(ss19_mu77 / c_130_lo, 4)),
        "CI_var_ii": (round(ss19_xbar / c_129_hi, 4), round(ss19_xbar / c_129_lo, 4)),
    }
    return res


def verify_ch5() -> dict:
    res = {}
    # BT 1: mu0=1000, n=40, mids=[940,980,1020,1060], ni=[6,14,12,8]
    x1 = [940, 980, 1020, 1060]
    n1 = [6, 14, 12, 8]
    N1 = sum(n1)
    xb1 = sum(a * b for a, b in zip(x1, n1)) / N1
    s1 = math.sqrt(sum(b * (a - xb1) ** 2 for a, b in zip(x1, n1)) / (N1 - 1))
    t1 = (xb1 - 1000) / (s1 / math.sqrt(N1))
    res["5.1"] = {"xbar": xb1, "s": round(s1, 4), "t": round(t1, 4), "u_crit": 1.96, "reject_H": abs(t1) > 1.96}

    # BT 2: mu0=50, n=36, mids=[46.5,49.5,52.5,55.5], ni=[5,9,13,9], phía phải
    x2 = [46.5, 49.5, 52.5, 55.5]
    n2 = [5, 9, 13, 9]
    N2 = sum(n2)
    xb2 = sum(a * b for a, b in zip(x2, n2)) / N2
    s2 = math.sqrt(sum(b * (a - xb2) ** 2 for a, b in zip(x2, n2)) / (N2 - 1))
    t2 = (xb2 - 50) / (s2 / math.sqrt(N2))
    res["5.2"] = {"xbar": round(xb2, 4), "s": round(s2, 4), "t": round(t2, 4), "u_crit": 1.645, "reject_H": t2 > 1.645}

    # BT 4: mu0=21.5, n=6, [19, 18, 22, 20, 16, 25]
    d4 = [19, 18, 22, 20, 16, 25]
    xb4 = sum(d4) / 6
    s4 = math.sqrt(sum((x - xb4) ** 2 for x in d4) / 5)
    t4 = (xb4 - 21.5) / (s4 / math.sqrt(6))
    t4_crit = stats.t.ppf(0.975, 5)
    res["5.4"] = {"xbar": xb4, "s": round(s4, 4), "t": round(t4, 4), "t_crit": round(t4_crit, 4), "reject_H": abs(t4) > t4_crit}

    # BT 8: p0=0.5, n=43, k=18, alpha=0.05 (2 phía)
    f8 = 18 / 43
    t8 = (f8 - 0.5) / math.sqrt(0.5 * 0.5 / 43)
    res["5.8"] = {"f": round(f8, 4), "t": round(t8, 4), "reject_H": abs(t8) > 1.96}

    # BT 9: p0=0.45, n=200, k=80, "có quá so với thực tế không" => K: p < 0.45
    f9 = 80 / 200
    t9 = (f9 - 0.45) / math.sqrt(0.45 * 0.55 / 200)
    res["5.9"] = {"f": f9, "t": round(t9, 4), "crit_1side": -1.645, "reject_H": t9 < -1.645}

    # BT 10: sigma0^2=0.04, n=10, s=0.25 -> s^2=0.0625, alpha=0.05 (2 phía)
    chi10 = (10 - 1) * (0.25**2) / 0.04
    res["5.10"] = {
        "chi2": round(chi10, 4),
        "chi2_low": round(stats.chi2.ppf(0.025, 9), 4),
        "chi2_high": round(stats.chi2.ppf(0.975, 9), 4),
        "reject_H": chi10 < stats.chi2.ppf(0.025, 9) or chi10 > stats.chi2.ppf(0.975, 9),
    }

    # BT 13: mu0=50, sigma0^2=0.25, n=14
    d13 = [50.1, 49.9, 49.8, 50.3, 50.2, 49.7, 50.0, 50.4, 49.9, 50.1, 50.2, 49.8, 49.9, 50.1]
    ss13 = sum((x - 50) ** 2 for x in d13)
    chi13 = ss13 / 0.25
    res["5.13"] = {
        "n": len(d13),
        "ss_mu0": round(ss13, 4),
        "chi2": round(chi13, 4),
        "chi2_low": round(stats.chi2.ppf(0.025, 14), 4),
        "chi2_high": round(stats.chi2.ppf(0.975, 14), 4),
        "reject_H": chi13 < stats.chi2.ppf(0.025, 14) or chi13 > stats.chi2.ppf(0.975, 14),
    }

    # BT 18: Bảng 3x3 học vấn vs thu nhập
    obs18 = [[40, 30, 10], [25, 45, 30], [15, 50, 55]]
    chi18, p18, dof18, exp18 = stats.chi2_contingency(obs18, correction=False)
    res["5.18"] = {
        "chi2": round(chi18, 4),
        "dof": dof18,
        "chi2_crit": round(stats.chi2.ppf(0.95, dof18), 4),
        "reject_H": chi18 > stats.chi2.ppf(0.95, dof18),
    }

    # BT 21: Bảng 2x2 giới tính vs bệnh tim
    obs21 = [[90, 110], [50, 150]]
    chi21, p21, dof21, exp21 = stats.chi2_contingency(obs21, correction=False)
    res["5.21"] = {
        "chi2": round(chi21, 4),
        "dof": dof21,
        "chi2_crit": round(stats.chi2.ppf(0.95, dof21), 4),
        "reject_H": chi21 > stats.chi2.ppf(0.95, dof21),
    }

    # BT 25: Poisson tai nạn 120 tháng: xi=[0,1,2,3,4,5,>=6], ni=[5,15,28,32,20,12,8]
    # Note: for >=6, if we estimate lambda using 6 for >=6:
    lam25_est = sum(k * c for k, c in zip([0, 1, 2, 3, 4, 5, 6], [5, 15, 28, 32, 20, 12, 8])) / 120
    probs25 = [stats.poisson.pmf(k, lam25_est) for k in range(6)]
    probs25.append(1 - sum(probs25))
    exp25 = [120 * p for p in probs25]
    obs25 = [5, 15, 28, 32, 20, 12, 8]
    # Check if E_0 = 120*e^-3 = 5.97 >= 5! Let's check exact values!
    chi25 = sum((o - e) ** 2 / e for o, e in zip(obs25, exp25))
    dof25 = 7 - 1 - 1  # k - 1 - r (estimated 1 param lambda)
    res["5.25"] = {
        "lam_est": round(lam25_est, 4),
        "exp": [round(e, 3) for e in exp25],
        "chi2": round(chi25, 4),
        "dof": dof25,
        "chi2_crit": round(stats.chi2.ppf(0.95, dof25), 4),
        "reject_H": chi25 > stats.chi2.ppf(0.95, dof25),
    }

    # BT 34: n1=30, x=78, s1=10; n2=35, y=83, s2=9; alpha=0.01, kiểm định PP2 tăng điểm => mu2 > mu1 => mu1 - mu2 < 0
    t34 = (78 - 83) / math.sqrt(100 / 30 + 81 / 35)
    res["5.34"] = {"t": round(t34, 4), "crit": -2.33, "reject_H": t34 < -2.33}

    # BT 36: n1=16, x=124, s1=8; n2=25, y=120, s2=7; sigma1 != sigma2 (Welch), alpha=0.05
    v1, v2 = 64 / 16, 49 / 25
    t36 = (124 - 120) / math.sqrt(v1 + v2)
    df36 = (v1 + v2) ** 2 / ((v1**2) / 15 + (v2**2) / 24)
    res["5.36"] = {
        "t": round(t36, 4),
        "df_welch": round(df36, 2),
        "t_crit_df29": round(stats.t.ppf(0.975, round(df36)), 4),
        "reject_H": abs(t36) > stats.t.ppf(0.975, round(df36)),
    }

    # BT 58: 150/200 vs 210/300, alpha=0.05
    f1_58, f2_58 = 150 / 200, 210 / 300
    f_pool = (150 + 210) / 500
    t58 = (f1_58 - f2_58) / math.sqrt(f_pool * (1 - f_pool) * (1 / 200 + 1 / 300))
    res["5.58"] = {"f1": f1_58, "f2": f2_58, "f_pool": f_pool, "t": round(t58, 4), "reject_H": abs(t58) > 1.96}

    # BT 69: gạo 90%, 6%, 4%, n=1000, obs=[880, 60, 60]
    exp69 = [900, 60, 40]
    obs69 = [880, 60, 60]
    chi69 = sum((o - e) ** 2 / e for o, e in zip(obs69, exp69))
    res["5.69"] = {
        "chi2": round(chi69, 4),
        "dof": 2,
        "chi2_crit": round(stats.chi2.ppf(0.95, 2), 4),
        "reject_H": chi69 > stats.chi2.ppf(0.95, 2),
    }
    return res


def linreg_weighted(xs, ys, ws):
    N = sum(ws)
    sx = sum(w * x for w, x in zip(ws, xs))
    sy = sum(w * y for w, y in zip(ws, ys))
    sxx = sum(w * x * x for w, x in zip(ws, xs))
    syy = sum(w * y * y for w, y in zip(ws, ys))
    sxy = sum(w * x * y for w, x, y in zip(ws, xs, ys))
    xb = sx / N
    yb = sy / N
    varx = sxx / N - xb**2
    vary = syy / N - yb**2
    cov = sxy / N - xb * yb
    r = cov / math.sqrt(varx * vary)
    a = cov / varx
    b = yb - a * xb
    return {
        "N": N,
        "sx": round(sx, 6),
        "sy": round(sy, 6),
        "sxx": round(sxx, 6),
        "syy": round(syy, 6),
        "sxy": round(sxy, 6),
        "xbar": round(xb, 6),
        "ybar": round(yb, 6),
        "varx_hat": round(varx, 6),
        "vary_hat": round(vary, 6),
        "cov": round(cov, 6),
        "r": round(r, 6),
        "R2": round(r**2, 6),
        "a": round(a, 6),
        "b": round(b, 6),
    }


def verify_ch6() -> dict:
    res = {}
    # BT 1
    r1 = linreg_weighted([2, 4, 6, 8, 10], [9, 8, 6, 5, 3], [1] * 5)
    r1["pred_7"] = round(r1["a"] * 7 + r1["b"], 4)
    res["6.1"] = r1

    # BT 2
    r2 = linreg_weighted([0, 1, 2, 3, 4, 5, 6, 7, 8], [28, 31, 35, 40, 47, 53, 59, 65, 72], [1] * 9)
    r2["pred_10"] = round(r2["a"] * 10 + r2["b"], 4)
    res["6.2"] = r2

    # BT 3
    res["6.3"] = linreg_weighted([7, 6, 7, 10, 4, 5, 7, 8, 9], [6, 7, 7, 9, 5, 3, 8, 9, 7], [1] * 9)

    # BT 4
    r4 = linreg_weighted([60, 45, 75, 90, 80, 70], [7, 5, 8, 11, 9, 10], [1] * 6)
    # Dự đoán ngược từ Y = 8.6 sang X:
    # Cách 1: giải từ y_hat = a x + b -> x = (8.6 - b)/a
    # Cách 2 (chuẩn thống kê): hồi quy X theo Y: x_hat = a' y + b'
    r4_rev = linreg_weighted([7, 5, 8, 11, 9, 10], [60, 45, 75, 90, 80, 70], [1] * 6)
    r4["x_from_y_eq"] = round((8.6 - r4["b"]) / r4["a"], 4)
    r4["reg_X_on_Y"] = {"a_prime": r4_rev["a"], "b_prime": r4_rev["b"], "x_pred": round(r4_rev["a"] * 8.6 + r4_rev["b"], 4)}
    res["6.4"] = r4

    # BT 6
    res["6.6"] = linreg_weighted([17, 14, 12, 15, 12, 20], [31, 33, 25, 29, 27, 40], [2, 4, 10, 3, 5, 6])

    # BT 7: Bảng 4x4
    x7_cols = [20, 25, 30, 35]
    y7_rows = [400, 420, 450, 490]
    m7 = [
        [12, 5, 1, 1],
        [6, 18, 3, 2],
        [2, 0, 10, 9],
        [0, 1, 10, 20],
    ]
    xs7, ys7, ws7 = [], [], []
    for i, y in enumerate(y7_rows):
        for j, x in enumerate(x7_cols):
            if m7[i][j] > 0:
                xs7.append(x)
                ys7.append(y)
                ws7.append(m7[i][j])
    res["6.7"] = linreg_weighted(xs7, ys7, ws7)

    # BT 8: Bảng 4x4
    x8_cols = [40, 50, 60, 70]
    y8_rows = [2.8, 3.0, 3.4, 3.8]
    m8 = [
        [8, 4, 2, 0],
        [5, 10, 6, 3],
        [1, 6, 10, 6],
        [0, 2, 8, 12],
    ]
    xs8, ys8, ws8 = [], [], []
    for i, y in enumerate(y8_rows):
        for j, x in enumerate(x8_cols):
            if m8[i][j] > 0:
                xs8.append(x)
                ys8.append(y)
                ws8.append(m8[i][j])
    res["6.8"] = linreg_weighted(xs8, ys8, ws8)
    return res


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    all_res = {
        "ch1": verify_ch1(),
        "ch2": verify_ch2(),
        "ch3": verify_ch3(),
        "ch4": verify_ch4(),
        "ch5": verify_ch5(),
        "ch6": verify_ch6(),
    }
    out_file = Path(r"C:\Users\PC\.gemini\antigravity\brain\34b04f33-70f0-4d1e-af92-207d8561874b\scratch\verified_solutions.json")
    s = json.dumps(all_res, ensure_ascii=False, indent=2, default=lambda x: bool(x) if type(x).__name__ == "bool_" else float(x))
    out_file.write_text(s, encoding="utf-8")
    print(s)
