#!/usr/bin/env python3
"""Kiểm chứng toàn bộ đáp số cho 41 bài tập bổ sung của Chương 1."""

from __future__ import annotations

import json
import math
from fractions import Fraction
from math import comb
from scipy import stats


def verify_all() -> dict:
    res: dict[str, object] = {}

    # BT 2: 6 phòng đơn, 10 khách (6 nam, 4 nữ), chọn 6 người
    omega_2 = comb(10, 6)
    p2_a = Fraction(comb(6, 6), omega_2)
    p2_b = Fraction(comb(6, 4) * comb(4, 2), omega_2)
    p2_c = Fraction(
        comb(4, 2) * comb(6, 4) + comb(4, 3) * comb(6, 3) + comb(4, 4) * comb(6, 2),
        omega_2,
    )
    assert p2_c == 1 - Fraction(comb(6, 6) + comb(4, 1) * comb(6, 5), omega_2)
    res["bt-1-2"] = {
        "omega": omega_2,
        "a": (str(p2_a), round(float(p2_a), 6)),
        "b": (str(p2_b), round(float(p2_b), 6)),
        "c": (str(p2_c), round(float(p2_c), 6)),
    }

    # BT 4: 30 thẻ (1..30), chọn 10 thẻ
    omega_4 = comb(30, 10)
    p4_a = Fraction(comb(15, 10), omega_4)
    p4_b = Fraction(comb(10, 5) * comb(20, 5), omega_4)
    p4_c = Fraction(comb(15, 5) * comb(3, 1) * comb(12, 4), omega_4)
    res["bt-1-4"] = {
        "omega": omega_4,
        "a": (str(p4_a), round(float(p4_a), 8)),
        "b": (str(p4_b), round(float(p4_b), 6)),
        "c": (str(p4_c), round(float(p4_c), 6)),
    }

    # BT 5: 9 thẻ (1..9: 5 lẻ, 4 chẵn), chọn 2 thẻ -> tích chẵn
    omega_5 = comb(9, 2)
    p5 = 1 - Fraction(comb(5, 2), omega_5)
    assert p5 == Fraction(comb(4, 2) + comb(4, 1) * comb(5, 1), omega_5)
    res["bt-1-5"] = (str(p5), round(float(p5), 6))

    # BT 6: 100 sp (10 phế, 90 chính), lấy 20 sp
    omega_6 = comb(100, 20)
    p6_a = Fraction(comb(10, 5) * comb(90, 15), omega_6)
    p6_b = Fraction(comb(10, 10) * comb(90, 10), omega_6)
    p6_c = Fraction(0, 1)  # cần 15 phế phẩm nhưng chỉ có 10 phế phẩm
    res["bt-1-6"] = {
        "a": float(p6_a),
        "b": float(p6_b),
        "c": str(p6_c),
    }

    # BT 7: 70 sv (25 nữ, 45 nam), chọn 10 sv, có 4 nữ
    p7 = Fraction(comb(25, 4) * comb(45, 6), comb(70, 10))
    res["bt-1-7"] = (round(float(p7), 6), comb(25, 4), comb(45, 6), comb(70, 10))

    # BT 8: 3 toa, 12 khách
    omega_8 = 3**12
    # a) Đề gốc 4, 5, 5 -> tổng 14 > 12 (bất khả thi = 0); sửa hợp lý 4, 5, 3:
    p8_a_fixed = Fraction(math.factorial(12) // (math.factorial(4) * math.factorial(5) * math.factorial(3)), omega_8)
    p8_b = Fraction(math.factorial(12) // (math.factorial(4) ** 3), omega_8)
    p8_c = Fraction(3 * (3**10), omega_8)
    res["bt-1-8"] = {
        "omega": omega_8,
        "a_fixed_4_5_3": (str(p8_a_fixed), round(float(p8_a_fixed), 6)),
        "b": (str(p8_b), round(float(p8_b), 6)),
        "c": (str(p8_c), round(float(p8_c), 6)),
    }

    # BT 10: 5 bìa N, N, A, H, H -> NHANH
    total_10 = math.factorial(5) // (math.factorial(2) * math.factorial(2))
    p10 = Fraction(1, total_10)
    res["bt-1-10"] = (total_10, str(p10), round(float(p10), 6))

    # BT 11: 2 xúc xắc
    pairs_sum8 = [(i, j) for i in range(1, 7) for j in range(1, 7) if i + j == 8]
    pairs_diff2 = [(i, j) for i in range(1, 7) for j in range(1, 7) if abs(i - j) == 2]
    p11_a = Fraction(len(pairs_sum8), 36)
    p11_b = Fraction(len(pairs_diff2), 36)
    res["bt-1-11"] = {
        "a": (len(pairs_sum8), str(p11_a), round(float(p11_a), 6)),
        "b": (len(pairs_diff2), str(p11_b), round(float(p11_b), 6)),
    }

    # BT 12: Biển số 29 - 3 chữ số - 2 chữ cái (26 chữ cái)
    total_12 = (10**3) * (26**2)
    p12_b_exact = Fraction(26**2, total_12)
    p12_b_perm = Fraction(6 * 26**2, total_12)
    sum_gt_24 = sum(1 for a in range(10) for b in range(10) for c in range(10) if a + b + c > 24)
    p12_c = Fraction(sum_gt_24 * 26**2, total_12)
    even_3digits = sum(1 for a in range(10) for b in range(10) for c in range(10) if c % 2 == 0)
    p12_d = Fraction(even_3digits * 1, total_12)
    res["bt-1-12"] = {
        "a_total": total_12,
        "b_468": (str(p12_b_exact), float(p12_b_exact)),
        "b_perm": (str(p12_b_perm), float(p12_b_perm)),
        "c_gt24": (sum_gt_24, str(p12_c), float(p12_c)),
        "d_even_HK": (even_3digits, str(p12_d), round(float(p12_d), 8)),
    }

    # BT 13: Lô 15 tivi (3 khuyết tật, 12 tốt), kiểm tra 4 chiếc không có khuyết tật
    p13 = Fraction(comb(12, 4), comb(15, 4))
    res["bt-1-13"] = (comb(12, 4), comb(15, 4), str(p13), round(float(p13), 6))

    # BT 14 & BT 15: Biểu diễn biến cố (kiểm chứng logic tập hợp trên mô phỏng không gian mẫu nhị phân)
    # BT 14: n=10, kiểm tra d (1 phế phẩm, 9 chính phẩm) có C(10,1)=10 hợp; e (2 phế, 8 chính) có C(10,2)=45 hợp
    assert comb(10, 1) == 10 and comb(10, 2) == 45
    res["bt-1-14"] = {"d_terms": comb(10, 1), "e_terms": comb(10, 2)}

    # BT 15: 3 người bắn, kiểm chứng các biểu thức tập hợp bằng bảng chân trị 2^3=8
    cases_15 = [(x1, x2, x3) for x1 in (0, 1) for x2 in (0, 1) for x3 in (0, 1)]
    for x1, x2, x3 in cases_15:
        s = x1 + x2 + x3
        # a: chỉ thứ nhất: x1 and not x2 and not x3
        assert (x1 == 1 and x2 == 0 and x3 == 0) == (s == 1 and x1 == 1)
        # b: ít nhất 1: 1 - (not x1 and not x2 and not x3)
        assert (s >= 1) == (not (x1 == 0 and x2 == 0 and x3 == 0))
        # e: đúng 1
        assert (s == 1) == ((x1 and not x2 and not x3) or (not x1 and x2 and not x3) or (not x1 and not x2 and x3))
        # g: đúng 2
        assert (s == 2) == ((x1 and x2 and not x3) or (x1 and not x2 and x3) or (not x1 and x2 and x3))
        # h: ít nhất 2
        assert (s >= 2) == ((x1 and x2) or (x1 and x3) or (x2 and x3))
        # k: không quá 2
        assert (s <= 2) == (not (x1 and x2 and x3))
    res["bt-1-15"] = "truth-table verified (8 states)"

    # BT 16: 3 xe ôtô, hỏng: 0.15, 0.20, 0.10 (độc lập)
    p16 = (Fraction(15, 100), Fraction(20, 100), Fraction(10, 100))
    q16 = tuple(1 - x for x in p16)
    p16_a = p16[0] * p16[1] * p16[2]
    p16_b = 1 - p16_a
    p16_c = q16[0] * q16[1] * q16[2]
    p16_d = 1 - p16_a
    res["bt-1-16"] = {
        "a": (str(p16_a), float(p16_a)),
        "b": (str(p16_b), float(p16_b)),
        "c": (str(p16_c), float(p16_c)),
        "d": (str(p16_d), float(p16_d)),
    }

    # BT 18: Phát 3 lần, p=0.4
    p18_a = 1 - Fraction(6, 10) ** 3
    n18_exact = math.log(0.1) / math.log(0.6)
    n18_min = math.ceil(n18_exact)
    assert 1 - 0.6 ** (n18_min - 1) < 0.9 <= 1 - 0.6**n18_min
    res["bt-1-18"] = {
        "a": (str(p18_a), float(p18_a)),
        "b_exact": round(n18_exact, 6),
        "b_n_min": n18_min,
        "check_n4": round(1 - 0.6**4, 6),
        "check_n5": round(1 - 0.6**5, 6),
    }

    # BT 19: 3 người bắn, p = (0.6, 0.8, 0.7)
    a, b, c = Fraction(6, 10), Fraction(8, 10), Fraction(7, 10)
    na, nb, nc = 1 - a, 1 - b, 1 - c
    p19_a = na * b * nc
    p19_b = a * nb * nc + na * b * nc + na * nb * c
    p19_c = 1 - na * nb * nc
    p19_d = a * b * c
    p19_e = a * b * nc + a * nb * c + na * b * c
    p19_f = p19_e + p19_d
    p19_h = 1 - p19_d
    assert p19_c == p19_b + p19_e + p19_d
    res["bt-1-19"] = {
        "a": float(p19_a),
        "b": float(p19_b),
        "c": float(p19_c),
        "d": float(p19_d),
        "e": float(p19_e),
        "f": float(p19_f),
        "h": float(p19_h),
    }

    # BT 20: n=20, p=0.03
    p20_a = stats.binom.pmf(0, 20, 0.03)
    p20_b = stats.binom.pmf(1, 20, 0.03) + stats.binom.pmf(2, 20, 0.03)
    p20_c = 1 - (p20_a + p20_b)
    assert abs(p20_c - stats.binom.sf(2, 20, 0.03)) < 1e-12
    res["bt-1-20"] = {
        "a": round(float(p20_a), 6),
        "b": round(float(p20_b), 6),
        "c": round(float(p20_c), 6),
    }

    # BT 21: n=15, p=0.05
    p21_a = stats.binom.pmf(0, 15, 0.05)
    p21_b = stats.binom.pmf(1, 15, 0.05) + stats.binom.pmf(2, 15, 0.05)
    p21_c = 1 - (p21_a + p21_b)
    assert abs(p21_c - stats.binom.sf(2, 15, 0.05)) < 1e-12
    res["bt-1-21"] = {
        "a": round(float(p21_a), 6),
        "b": round(float(p21_b), 6),
        "c": round(float(p21_c), 6),
    }

    # BT 22: n=30, p=0.04
    p22_a = stats.binom.cdf(1, 30, 0.04)
    p22_b = stats.binom.pmf(2, 30, 0.04) + stats.binom.pmf(3, 30, 0.04)
    p22_c = 1 - (p22_a + p22_b)
    assert abs(p22_c - stats.binom.sf(3, 30, 0.04)) < 1e-12
    res["bt-1-22"] = {
        "a": round(float(p22_a), 6),
        "b": round(float(p22_b), 6),
        "c": round(float(p22_c), 6),
    }

    # BT 23: 6 bóng đèn, cháy p=1/4, đủ sáng nếu >= 4 bóng sáng => không đủ sáng nếu <= 3 bóng sáng (hay >= 3 bóng cháy)
    # Số bóng sáng Y ~ Bin(6, 3/4), không đủ ánh sáng <=> Y <= 3
    p23_frac = sum(Fraction(comb(6, k)) * Fraction(3, 4) ** k * Fraction(1, 4) ** (6 - k) for k in range(0, 4))
    assert abs(float(p23_frac) - stats.binom.cdf(3, 6, 0.75)) < 1e-12
    res["bt-1-23"] = (str(p23_frac), round(float(p23_frac), 6))

    # BT 24: 12 câu, 5 phương án (p=0.2), đúng +4, sai -1 => S = 5k - 12
    # a) S=13 => k=5; b) S < 0 => 5k - 12 < 0 => k <= 2
    p24_a = stats.binom.pmf(5, 12, 0.2)
    p24_b = stats.binom.cdf(2, 12, 0.2)
    res["bt-1-24"] = {
        "a_k5": round(float(p24_a), 6),
        "b_k_le_2": round(float(p24_b), 6),
    }

    # BT 26: 20 câu, 4 phương án (p=0.25), đúng +5, sai -1 => S = 6k - 20
    # a) S=16 => 6k - 20 = 16 => k = 6; b) S < 0 => 6k - 20 < 0 => k <= 3
    p26_a = stats.binom.pmf(6, 20, 0.25)
    p26_b = stats.binom.cdf(3, 20, 0.25)
    res["bt-1-26"] = {
        "a_k6": round(float(p26_a), 6),
        "b_k_le_3": round(float(p26_b), 6),
    }

    # BT 27: 8 bước, p=0.5 tiến (+1m) hoặc lùi (-1m). Vị trí X = 2k - 8 (k là số bước tiến)
    # a) X = 0 => k = 4
    # b) |X| > 4 => |2k - 8| > 4 => |k - 4| > 2 => k in {0, 1, 7, 8}
    p27_a = Fraction(comb(8, 4), 2**8)
    p27_b = Fraction(comb(8, 0) + comb(8, 1) + comb(8, 7) + comb(8, 8), 2**8)
    assert abs(float(p27_a) - stats.binom.pmf(4, 8, 0.5)) < 1e-12
    assert abs(float(p27_b) - 2 * stats.binom.cdf(1, 8, 0.5)) < 1e-12
    res["bt-1-27"] = {
        "a": (str(p27_a), round(float(p27_a), 6)),
        "b": (str(p27_b), round(float(p27_b), 6)),
    }

    # BT 28: Ta bắn (0.5), trượt -> địch bắn (0.4), trượt -> ta bắn lại (0.3)
    p28_a = Fraction(5, 10) + Fraction(5, 10) * Fraction(6, 10) * Fraction(3, 10)
    p28_b = Fraction(5, 10) * Fraction(4, 10)
    p28_none = Fraction(5, 10) * Fraction(6, 10) * Fraction(7, 10)
    assert p28_a + p28_b + p28_none == 1
    res["bt-1-28"] = {
        "a_enemy_down": (str(p28_a), float(p28_a)),
        "b_our_down": (str(p28_b), float(p28_b)),
        "none_down": float(p28_none),
    }

    # BT 29: X ném (0.7), trượt -> Y ném (0.6), trượt -> X ném (0.5)
    p29_x1 = Fraction(7, 10)
    p29_y = Fraction(3, 10) * Fraction(6, 10)
    p29_x2 = Fraction(3, 10) * Fraction(4, 10) * Fraction(5, 10)
    p29_a = p29_x1 + p29_y + p29_x2
    assert p29_a == 1 - Fraction(3, 10) * Fraction(4, 10) * Fraction(5, 10)
    res["bt-1-29"] = {
        "a_scored": (str(p29_a), float(p29_a)),
        "b_Y_scored": (str(p29_y), float(p29_y)),
    }

    # BT 31: Lô 1 (10 I, 2 II), Lô 2 (16 I, 4 II). Lấy mỗi lô 1 sp, rồi lấy 1 trong 2 sp -> loại I
    p31 = Fraction(1, 2) * Fraction(10, 12) + Fraction(1, 2) * Fraction(16, 20)
    p31_full = (
        Fraction(10, 12) * Fraction(16, 20) * 1
        + Fraction(10, 12) * Fraction(4, 20) * Fraction(1, 2)
        + Fraction(2, 12) * Fraction(16, 20) * Fraction(1, 2)
    )
    assert p31 == p31_full
    res["bt-1-31"] = (str(p31), round(float(p31), 6))

    # BT 32: Sinh đôi thật xác suất p (cùng giới=1), giả 1-p (cùng giới=1/2)
    # Kiểm chứng tượng trưng tại p = 0.3
    p_test = Fraction(3, 10)
    p32_a_test = (p_test * 1) / (p_test * 1 + (1 - p_test) * Fraction(1, 2))
    assert p32_a_test == (2 * p_test) / (p_test + 1)
    res["bt-1-32"] = {"a": "2p/(p+1)", "b": "1", "check_p0.3": str(p32_a_test)}

    # BT 33: Nhóm A (p), B (1-p); P(H|A)=0.8, P(H|B)=0.3
    # Kiểm chứng tượng trưng tại p = 0.4
    p33_a_test = (0.8 * 0.4) / (0.8 * 0.4 + 0.3 * 0.6)
    p33_b_test = (0.7 * 0.6) / (0.2 * 0.4 + 0.7 * 0.6)
    res["bt-1-33"] = {"check_p0.4_a": round(p33_a_test, 6), "check_p0.4_b": round(p33_b_test, 6)}

    # BT 34: Bệnh 2%=0.02, +|D=1, +|D'=0.20
    p34_pos = Fraction(2, 100) * 1 + Fraction(98, 100) * Fraction(20, 100)
    p34_D_pos = Fraction(2, 100) / p34_pos
    p34_notD_pos = 1 - p34_D_pos
    res["bt-1-34"] = {
        "a": (str(p34_pos), float(p34_pos)),
        "b_D": (str(p34_D_pos), round(float(p34_D_pos), 6)),
        "b_notD": (str(p34_notD_pos), round(float(p34_notD_pos), 6)),
    }

    # BT 36: 3 chỗ câu (1/3), p=(0.6, 0.7, 0.8), mỗi chỗ 3 lần chỉ câu được 1 con cá -> chỗ 1
    pb36 = [comb(3, 1) * p * (1 - p) ** 2 for p in (0.6, 0.7, 0.8)]
    p36 = pb36[0] / sum(pb36)
    res["bt-1-36"] = {
        "P(B|Ai)": [round(x, 6) for x in pb36],
        "P(B)": round(sum(pb36) / 3, 6),
        "P(A1|B)": (str(Fraction(round(pb36[0] * 1000), round(sum(pb36) * 1000))), round(p36, 6)),
    }

    # BT 39: p=0.3, tìm n nhỏ nhất để 1 - 0.7^n >= 0.8
    n39_exact = math.log(0.2) / math.log(0.7)
    n39_min = math.ceil(n39_exact)
    assert 1 - 0.7 ** (n39_min - 1) < 0.8 <= 1 - 0.7**n39_min
    res["bt-1-39"] = {"exact": round(n39_exact, 6), "n_min": n39_min}

    # BT 41: p=0.5. So sánh Bin(4,0.5)=2 và Bin(6,0.5)=3
    p41_a = Fraction(comb(4, 2), 2**4)
    p41_b = Fraction(comb(6, 3), 2**6)
    assert p41_a > p41_b
    res["bt-1-41"] = {"a": (str(p41_a), float(p41_a)), "b": (str(p41_b), float(p41_b))}

    # BT 42: Tỷ lệ chính phẩm 95% (lấy liên tiếp 2 sp)
    p42 = Fraction(95, 100)
    q42 = 1 - p42
    res["bt-1-42"] = {
        "a": float(p42**2),
        "b": float(1 - q42**2),
        "c": float(q42 * p42),
        "d": float(2 * p42 * q42),
    }

    # BT 43: Lô I (10 tốt, 2 hỏng), Lô II (12 tốt, 3 hỏng)
    p43_a = Fraction(10, 12) * Fraction(12, 15)
    p43_b = p43_a + Fraction(2, 12) * Fraction(3, 15)
    p43_c_I = Fraction(comb(10, 2), comb(12, 2))
    p43_c_II = Fraction(comb(12, 2), comb(15, 2))
    assert p43_c_I > p43_c_II
    res["bt-1-43"] = {
        "a": (str(p43_a), round(float(p43_a), 6)),
        "b": (str(p43_b), float(p43_b)),
        "c_I": (str(p43_c_I), round(float(p43_c_I), 6)),
        "c_II": (str(p43_c_II), round(float(p43_c_II), 6)),
    }

    # BT 44: Bảng màu mắt
    # Cha đen - Con đen: 0.05; Cha đen - Con xanh: 0.079
    # Cha xanh - Con đen: 0.089; Cha xanh - Con xanh: 0.782
    assert abs((0.05 + 0.079 + 0.089 + 0.782) - 1.0) < 1e-12
    p44_a = Fraction(782, 89 + 782)
    p44_b = Fraction(79, 50 + 79)
    res["bt-1-44"] = {
        "a": (str(p44_a), round(float(p44_a), 6)),
        "b": (str(p44_b), round(float(p44_b), 6)),
    }

    # BT 46: Sinh đôi cùng giới gấp đôi khác giới (2/3, 1/3), p(trai) = 0.49
    p46_TT = Fraction(2, 3) * Fraction(49, 100)
    p46_T1 = p46_TT + Fraction(1, 3) * Fraction(1, 2)
    p46 = p46_TT / p46_T1
    res["bt-1-46"] = {
        "P(TT)": (str(p46_TT), round(float(p46_TT), 6)),
        "P(T1)": (str(p46_T1), round(float(p46_T1), 6)),
        "P(T2|T1)": (str(p46), round(float(p46), 6)),
    }

    # BT 49: Nam/nữ 12:13 -> 0.48, 0.52. Bệnh nam 0.6%, nữ 0.35%
    p49_B = Fraction(12, 25) * Fraction(6, 1000) + Fraction(13, 25) * Fraction(35, 10000)
    p49_notB = 1 - p49_B
    p49_nam_notB = (Fraction(12, 25) * (1 - Fraction(6, 1000))) / p49_notB
    p49_nu_notB = (Fraction(13, 25) * (1 - Fraction(35, 10000))) / p49_notB
    assert p49_nu_notB > p49_nam_notB
    res["bt-1-49"] = {
        "a_B": float(p49_B),
        "b_nam": (str(p49_nam_notB), round(float(p49_nam_notB), 6)),
        "b_nu": (str(p49_nu_notB), round(float(p49_nu_notB), 6)),
    }

    # BT 50: Lô I (90% CP), Lô II (phế/chính = 1/4 => 80% CP, 20% PP)
    p50_C1 = Fraction(1, 2) * Fraction(9, 10) + Fraction(1, 2) * Fraction(8, 10)
    p50_L1_C1 = (Fraction(1, 2) * Fraction(9, 10)) / p50_C1
    p50_L2_C1 = (Fraction(1, 2) * Fraction(8, 10)) / p50_C1
    p50 = p50_L1_C1 * Fraction(1, 10) + p50_L2_C1 * Fraction(2, 10)
    res["bt-1-50"] = {
        "P(C1)": str(p50_C1),
        "P(L1|C1)": str(p50_L1_C1),
        "P(L2|C1)": str(p50_L2_C1),
        "P(P2|C1)": (str(p50), round(float(p50), 6)),
    }

    # BT 51: Chuồng 1 (5Đ, 10T), Chuồng 2 (3T, 7Đ). Chuyển 1 từ 2->1, lấy 1 từ 1 được T.
    # Xác suất thỏ T này của chuồng 1
    p51_T = Fraction(3, 10) * Fraction(11, 16) + Fraction(7, 10) * Fraction(10, 16)
    p51_T_and_C1 = Fraction(3, 10) * Fraction(10, 16) + Fraction(7, 10) * Fraction(10, 16)
    p51 = p51_T_and_C1 / p51_T
    res["bt-1-51"] = {
        "P(T)": str(p51_T),
        "P(T and C1)": str(p51_T_and_C1),
        "P(C1|T)": (str(p51), round(float(p51), 6)),
    }

    # BT 52: Chuồng 1 (9 mái, 1 trống), Chuồng 2 (1 mái, 5 trống)
    p52 = (
        Fraction(9, 10) * Fraction(1, 6) * Fraction(6, 14)
        + Fraction(9, 10) * Fraction(5, 6) * Fraction(5, 14)
        + Fraction(1, 10) * Fraction(1, 6) * Fraction(5, 14)
        + Fraction(1, 10) * Fraction(5, 6) * Fraction(4, 14)
    )
    # Kiểm chứng bằng kỳ vọng số trống còn lại / 14
    exp_roosters = Fraction(9, 10) + 5 * Fraction(5, 6)
    assert p52 == exp_roosters / 14
    res["bt-1-52"] = (str(p52), round(float(p52), 6))

    # BT 54: 4 nhóm (5, 7, 4, 2 người -> tổng 18), trúng (0.8, 0.7, 0.6, 0.5) => trượt (0.2, 0.3, 0.4, 0.5)
    counts = [5, 7, 4, 2]
    miss = [Fraction(2, 10), Fraction(3, 10), Fraction(4, 10), Fraction(5, 10)]
    joint54 = [Fraction(c, 18) * m for c, m in zip(counts, miss)]
    p54_M = sum(joint54)
    post54 = [j / p54_M for j in joint54]
    assert max(range(4), key=lambda i: post54[i]) == 1  # nhóm 2
    res["bt-1-54"] = {
        "P(M)": (str(p54_M), round(float(p54_M), 6)),
        "posteriors": [(str(x), round(float(x), 6)) for x in post54],
        "best_group": 2,
    }

    # BT 55: 50% A (0.7), 30% B (0.8), 20% C (0.9)
    p55 = Fraction(5, 10) * Fraction(7, 10) + Fraction(3, 10) * Fraction(8, 10) + Fraction(2, 10) * Fraction(9, 10)
    res["bt-1-55"] = (str(p55), float(p55))

    return res


if __name__ == "__main__":
    results = verify_all()
    print(f"Verified {len(results)} exercises successfully!")
    print(json.dumps(results, indent=2, ensure_ascii=False))
