# 📊 Ôn Tập Xác Suất & Thống Kê (Giáo trình PTIT HCM)

![Chapters](https://img.shields.io/badge/Nội_dung-6_Chương_(26_Mục)-1d4ed8?style=flat-square)
![Formulas](https://img.shields.io/badge/Công_thức-49_Cụm_Công_Thức-0284c7?style=flat-square)
![Exercises](https://img.shields.io/badge/Bài_tập-256%2F256_Có_Lời_Giải-059669?style=flat-square)
![KaTeX](https://img.shields.io/badge/Math-KaTeX_Offline-7c3aed?style=flat-square)
![Verified](https://img.shields.io/badge/Kiểm_chứng-Python_%26_SciPy-d97706?style=flat-square)

Hệ thống tài liệu Markdown và **Website học tập tương tác (Zero-build, chạy 100% offline)** môn **Lý thuyết Xác suất và Thống kê**, biên soạn bám sát giáo trình của **Thầy Nguyễn Văn Hưng** (Học viện Công nghệ Bưu chính Viễn thông – Cơ sở tại TP. Hồ Chí Minh, 2025).

Toàn bộ công thức, ký hiệu quy ước và lời giải cho **256/256 bài tập** (+ 1 ví dụ Định lý giới hạn trung tâm = **257 bài giải**) đều được đối chiếu theo đúng giáo trình, kiểm chứng tính toán bằng Python (`fractions`, `math`, `scipy`) và hiển thị chuẩn đẹp qua **KaTeX**.

---

## ✨ Tính năng nổi bật của Website (`xstk-web/`)

- **📘 Kiến thức trọng tâm & Hệ thống công thức từng mục (`1.1` – `6.2`):**
  - Đủ **26 mục** và **49 cụm công thức** có chú thích biến số, điều kiện áp dụng và cảnh báo bẫy hay sai.
  - Có mục lục nhảy nhanh theo mục và nút **⚡ Chỉ xem bảng Công thức** để ôn cấp tốc.
- **📚 Trang Tổng hợp toàn bộ Công thức (Formula Sheet):**
  - Gom toàn bộ 49 cụm công thức + 4 bảng tóm tắt chọn nhanh vào một trang duy nhất.
  - Hỗ trợ lọc theo chương, lọc từ khóa trực tiếp, chế độ thu gọn để in và nút **🖨️ In / Xuất PDF**.
- **✍️ 256/256 Bài tập chia theo 30 dạng bài:**
  - Gắn nhãn mức độ rõ ràng, nổi bật **17 dạng 🔥 Đặc biệt cần chú ý** kèm dấu hiệu nhận biết, quy trình giải từng bước và các bẫy kinh điển.
  - Mỗi bài đều có nút **💡 Gợi ý nhanh**, **▼ Xem lời giải chi tiết** từng bước, và checkbox **Đã hoàn thành** (tự động lưu tiến độ vào `localStorage`).
- **📐 Tra bảng Phân phối & Máy tính chuẩn tắc $\Phi(z)$:**
  - Nhập $z \in \mathbb{R}$ bất kỳ để tính ngay $\Phi(z) = P(Z \le z)$, $1-\Phi(z)$, $P(|Z| \le |z|)$ và $\phi(z)$.
  - Tích hợp bảng phân vị chuẩn $u_\alpha$, bảng Student $t(n,\alpha)$, bảng Khi bình phương $\chi^2(n,\alpha)$ (có lọc theo bậc tự do $n$) và bảng so sánh 8 phân phối thường gặp.
- **🔍 Tìm kiếm toàn cục (`Ctrl+K`) & 🌙 Dark/Light Mode:**
  - Chạy hoàn toàn bằng HTML/CSS/JS thuần, tích hợp sẵn thư viện KaTeX cục bộ (`xstk-web/vendor/katex/`) nên mở trực tiếp bằng trình duyệt không cần mạng Internet hay bước build.

---

## 📚 Nội dung 6 Chương

| Chương | Tên chương | Số mục | Số dạng bài | Số bài tập đã giải |
| :---: | :--- | :---: | :---: | :---: |
| **1** | Các khái niệm cơ bản về xác suất | 5 (`1.1`–`1.5`) | 5 | `55 / 55` |
| **2** | Biến ngẫu nhiên và hàm phân phối | 3 (`2.1`–`2.3`) | 6 | `55 / 55` |
| **3** | Véc tơ ngẫu nhiên và luật số lớn | 6 (`3.1`–`3.6`) | 5 | `40 / 40` (+ 1 ví dụ CLT) |
| **4** | Lý thuyết chọn mẫu và ước lượng tham số | 3 (`4.1`–`4.3`) | 5 | `28 / 28` |
| **5** | Kiểm định giả thiết thống kê | 7 (`5.1`–`5.7`) | 6 | `69 / 69` |
| **6** | Tương quan và hồi quy tuyến tính | 2 (`6.1`–`6.2`) | 3 | `9 / 9` |
| **Tổng** | **Toàn bộ giáo trình** | **26 mục** | **30 dạng** | **256 / 256 bài (+ 1 ví dụ)** |

---

## 🗂️ Cấu trúc thư mục

```text
.
├── README.md                              # Tài liệu giới thiệu & hướng dẫn sử dụng
├── .gitignore                             # Loại trừ file tạm, file PDF/DOCX nặng & bản quyền
├── TongHop-CongThuc-XSTK.md               # Tổng hợp toàn bộ 49 cụm công thức + bảng tra nhanh
├── GiaiChiTiet-TatCa-BaiTap-XSTK.md       # Giải chi tiết 256/256 bài tập (LaTeX Markdown)
├── xstk-web/                              # Website học tập tương tác (Zero-build)
│   ├── index.html
│   ├── css/styles.css
│   ├── vendor/katex/                      # KaTeX 0.16.11 cục bộ (chạy offline)
│   └── js/
│       ├── app.js                         # Logic giao diện, tìm kiếm, máy tính Phi(z), localStorage
│       └── data/
│           ├── tables.js                  # Phân vị chuẩn, Student, Chi-squared & 8 phân phối
│           ├── chapter1.js .. chapter6.js # Lý thuyết, công thức, sơ đồ chọn & bài tập trọng tâm
│           ├── chapter1_extra.js .. 6     # Lời giải bổ sung để đủ 100% 256/256 bài tập
│           └── merge_extra.js             # Gộp dữ liệu, sắp xếp thứ tự & chuẩn hóa math HTML
└── scripts/                               # Script chuyển đổi, kiểm chứng Python & kiểm toán JS
    ├── convert_pdf_to_md.py               # Chuyển giáo trình PDF sang Markdown
    ├── verify_solutions.py                # Kiểm chứng bằng scipy/fractions (70 bài nền)
    ├── verify_ch1_extra.py .. ch5b        # Kiểm chứng toàn bộ các bài bổ sung Chương 1–5
    └── audit_all_exercises.js             # Kiểm toán 256/256 bài & cân bằng cú pháp LaTeX
```

---

## 🚀 Hướng dẫn sử dụng

### Cách 1: Mở trực tiếp trên trình duyệt (Nhanh nhất — Không cần cài đặt)
Mở file `xstk-web/index.html` trực tiếp bằng Chrome, Edge hoặc Firefox. Website đã đóng gói sẵn KaTeX cục bộ nên hiển thị đầy đủ công thức toán học ngay cả khi không có kết nối mạng.

### Cách 2: Chạy qua máy chủ cục bộ (Local HTTP Server)
Nếu muốn truy cập qua `localhost` (và mở được các link `.md` phụ trợ từ sidebar):

```bash
python -m http.server 8765 -d xstk-web
```

Sau đó mở trình duyệt tại: `http://localhost:8765/`

### Cách 3: Đọc trực tiếp tài liệu Markdown trên GitHub
- Tổng hợp toàn bộ công thức & bảng chọn nhanh: [`TongHop-CongThuc-XSTK.md`](./TongHop-CongThuc-XSTK.md)
- Lời giải chi tiết 256/256 bài tập theo từng dạng: [`GiaiChiTiet-TatCa-BaiTap-XSTK.md`](./GiaiChiTiet-TatCa-BaiTap-XSTK.md)

---

## 🌐 Xuất bản miễn phí lên GitHub Pages

Sau khi đẩy mã nguồn lên GitHub, bạn có thể biến thư mục `xstk-web/` thành một trang web online miễn phí:

1. Vào repository trên GitHub → chọn **Settings** → **Pages**.
2. Ở mục **Build and deployment** → **Source**, chọn **Deploy from a branch**.
3. Chọn nhánh **`main`** (hoặc `master`), thư mục **`/ (root)`**, rồi bấm **Save**.
4. Sau 1–2 phút, trang web học tập của bạn sẽ truy cập được tại:
   ```text
   https://<ten-github-cua-ban>.github.io/<ten-repo>/xstk-web/
   ```

---

## 🧪 Kiểm chứng dữ liệu & Chất lượng

Dự án đi kèm bộ kiểm tra tự động để đảm bảo tính chính xác của số liệu và hiển thị công thức:

```bash
# Kiểm tra toàn vẹn đủ 256/256 bài tập và cân bằng dấu $ / $$
node scripts/audit_all_exercises.js

# Kiểm chứng lại kết quả tính toán bằng Python (yêu cầu Python 3 + scipy)
python scripts/verify_solutions.py
```

---

## 📌 Quy ước ký hiệu & Lưu ý bản quyền

- **Quy ước ký hiệu bám sát giáo trình Thầy Nguyễn Văn Hưng:**
  - Hàm phân phối chuẩn tắc: $\Phi(x) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{x} e^{-t^2/2}\,dt$ (tích phân từ $-\infty$ đến $x$, nên $\Phi(0) = 0{,}5000$).
  - Phân phối mũ $\text{Exp}(\theta)$: $p(x) = \frac{1}{\theta}e^{-x/\theta}$ ($x>0$) nên $E[X] = \theta$, $D[X] = \theta^2$.
  - Phân vị $u_\alpha$, $t(n,\alpha)$, $\chi^2(n,\alpha)$ dùng quy ước đuôi phải $P(X > q_\alpha) = \alpha$.
  - Phương sai mẫu hiệu chỉnh: $s^2 = \frac{1}{n-1}\sum (x_i - \overline{x})^2$; chưa hiệu chỉnh: $\hat{s}^2 = \frac{1}{n}\sum (x_i - \overline{x})^2$.
- **Bản quyền giáo trình:** Nội dung lý thuyết và đề bài được tổng hợp từ giáo trình *Lý thuyết Xác suất và Thống kê* (Thầy Nguyễn Văn Hưng, PTIT HCM, 2025) nhằm mục đích **học tập và ôn thi cá nhân**. File PDF gốc và các tài liệu bài giảng nguyên bản đã được loại trừ trong `.gitignore` để tôn trọng bản quyền tác giả.
