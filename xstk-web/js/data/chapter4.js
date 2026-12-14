window.XSTK_DATA = window.XSTK_DATA || { chapters: [] };

(function () {
  const R = String.raw;

  window.XSTK_DATA.chapters.push({
    id: 4,
    slug: "chuong-4",
    shortTitle: "Chương 4",
    title: "Lý thuyết chọn mẫu và ước lượng tham số",
    pages: "Trang 230–307 (PDF 233–310)",
    examWeight: "Cực kỳ quan trọng — Luôn có câu Ước lượng khoảng (KTC) & Cỡ mẫu",
    overview:
      "Chương 4 chuyển từ xác suất sang suy diễn thống kê: cách thu thập mẫu, tính các đặc trưng mẫu (x̄, ŝ², s², f), lý thuyết ước lượng điểm (không chệch, vững, hiệu quả, MLE) và bài toán trọng tâm là ước lượng khoảng tin cậy (hai phía & một phía) cho kỳ vọng μ, tỷ lệ p và phương sai σ².",
    keyTakeaways: [
      "Phân biệt rành mạch phương sai mẫu chưa hiệu chỉnh ŝ² (chia cho n) và phương sai mẫu có hiệu chỉnh s² (chia cho n-1, là ước lượng không chệch của σ²).",
      "Với KTC cho kỳ vọng μ: luôn kiểm tra (1) σ đã biết chưa? (2) n >= 30 hay n < 30? để chọn đúng phân vị chuẩn u hay Student t(n-1).",
      "Phân biệt KTC hai phía (dùng α/2) với KTC một phía (dùng α, chỉ có một đầu hữu hạn và một đầu ±∞).",
      "Cẩn thận ký hiệu phân vị χ² khi tính KTC cho phương sai σ²: luôn chia cho giá trị χ² LỚN hơn ở cận dưới và χ² NHỎ hơn ở cận trên!"
    ],
    sections: [
      {
        code: "4.1",
        title: "Mẫu ngẫu nhiên và đặc trưng mẫu",
        summary: "Khái niệm mẫu ngẫu nhiên i.i.d., bảng tần số, dữ liệu ghép nhóm và các thống kê mẫu cốt lõi.",
        concepts: [
          "Mẫu ngẫu nhiên kích thước n là bộ (X_1, ..., X_n) độc lập và có cùng phân phối với biến X của tổng thể.",
          "Với mẫu ghép nhóm (khoảng [a_i, b_i) với tần số n_i): dùng trung điểm x'_i = (a_i + b_i)/2 làm giá trị đại diện.",
          "Tỷ lệ mẫu f = k / n là tần suất xuất hiện dấu hiệu cần nghiên cứu trong mẫu."
        ],
        formulas: [
          {
            name: "Trung bình mẫu & Tỷ lệ mẫu",
            latex: R`$$\overline{x} = \frac{1}{n}\sum_{i=1}^n x_i = \frac{1}{n}\sum_{i=1}^k n_i x_i, \qquad f = \frac{k}{n}$$`,
            explain: "Khi mẫu ngẫu nhiên: E[X̄] = μ, D[X̄] = σ²/n; E[f] = p, D[f] = p(1-p)/n."
          },
          {
            name: "Phương sai mẫu chưa hiệu chỉnh ŝ² & có hiệu chỉnh s²",
            latex: R`$$\hat{s}^2 = \frac{1}{n}\sum_{i=1}^k n_i(x_i - \overline{x})^2 = \overline{x^2} - (\overline{x})^2$$
$$s^2 = \frac{1}{n-1}\sum_{i=1}^k n_i(x_i - \overline{x})^2 = \frac{n}{n-1}\hat{s}^2, \qquad s = \sqrt{s^2}$$`,
            explain: "s² là ước lượng không chệch của σ² (E[S²] = σ²), còn ŝ² là ước lượng chệch vì E[ŝ²] = ((n-1)/n)σ².",
            note: "⚠️ Máy tính Casio/Vinacal: nút σ_x cho ŝ (chia n), nút s_x cho s (chia n-1). Trong ước lượng & kiểm định luôn dùng s (chia n-1)!"
          }
        ]
      },
      {
        code: "4.2",
        title: "Ước lượng điểm",
        summary: "Ba tiêu chuẩn đánh giá ước lượng (không chệch, vững, hiệu quả) và Phương pháp hợp lý cực đại (MLE).",
        concepts: [
          "Ước lượng không chệch: E[θ̂] = θ (trung bình của ước lượng trúng đúng tham số thật).",
          "Ước lượng vững: θ̂_n hội tụ theo xác suất về θ khi n -> ∞ (thường chứng minh bằng E[θ̂_n] -> θ và D[θ̂_n] -> 0 theo Chebyshev).",
          "Ước lượng hiệu quả: trong các ước lượng không chệch, ước lượng có phương sai D[θ̂] nhỏ nhất (đạt cận dưới Cramér–Rao)."
        ],
        formulas: [
          {
            name: "Tiêu chuẩn ước lượng điểm & Phương pháp Hợp lý cực đại (MLE)",
            latex: R`$$\text{Không chệch: } E[\hat{\theta}] = \theta \qquad\big|\qquad \text{Vững: } \lim_{n\to\infty} P(|\hat{\theta}_n - \theta| \ge \varepsilon) = 0$$
$$L(\theta) = \prod_{i=1}^n f(x_i; \theta), \qquad \ell(\theta) = \ln L(\theta), \qquad \text{Giải } \ell'(\theta) = 0 \implies \hat{\theta}_{\text{MLE}}$$`,
            explain: "Các ước lượng MLE chuẩn: μ̂ = X̄, σ̂²_MLE = (1/n)∑(X_i - X̄)², p̂ = k/n."
          }
        ]
      },
      {
        code: "4.3",
        title: "Ước lượng khoảng (Khoảng tin cậy)",
        summary: "Trọng tâm thi cử Chương 4: Xây dựng khoảng tin cậy (KTC) hai phía và một phía cho μ, p và σ², kèm bài toán tìm kích thước mẫu n.",
        concepts: [
          "Độ tin cậy 1 - α (thường 95% => α = 0,05; 99% => α = 0,01).",
          "Bán kính sai số (độ chính xác ε) là nửa độ dài của KTC hai phía: (x̄ - ε, x̄ + ε).",
          "KTC một phía giữ nguyên độ tin cậy 1 - α nhưng dồn toàn bộ xác suất α về một đuôi nên dùng phân vị u_α hoặc t(n-1, α) thay vì α/2."
        ],
        formulas: [
          {
            name: "4.3.1: KTC cho kỳ vọng μ (3 trường hợp)",
            latex: R`$$\text{TH1 (biết }\sigma\text{) hoặc TH2 (chưa biết }\sigma,\ n\ge 30\text{):}\quad \varepsilon = u_{\alpha/2}\frac{\sigma\ (\text{hay } s)}{\sqrt{n}},\quad \mu \in (\overline{x} - \varepsilon,\ \overline{x} + \varepsilon)$$
$$\text{TH3 (chưa biết }\sigma,\ n < 30,\ X\sim N\text{):}\quad \varepsilon = t(n-1,\ \alpha/2)\frac{s}{\sqrt{n}},\quad \mu \in (\overline{x} - \varepsilon,\ \overline{x} + \varepsilon)$$
$$\text{Một phía } (1-\alpha):\quad \left(-\infty,\ \overline{x} + z_{\alpha}\frac{\sigma}{\sqrt{n}}\right) \ \text{hoặc}\ \left(\overline{x} - z_{\alpha}\frac{\sigma}{\sqrt{n}},\ +\infty\right)$$`,
            explain: "Với TH3 một phía thay z_α bằng t(n-1, α). Kích thước mẫu cần thiết: n >= (u_{α/2} σ / ε_0)²."
          },
          {
            name: "4.3.2: KTC cho tỷ lệ p & Cỡ mẫu tối thiểu",
            latex: R`$$\varepsilon = u_{\alpha/2}\sqrt{\frac{f(1-f)}{n}}, \qquad p \in (f - \varepsilon,\ f + \varepsilon) \quad (\text{khi } nf \ge 5,\ n(1-f)\ge 5)$$
$$\text{Cỡ mẫu khi biết } f:\ n \ge \left(\frac{u_{\alpha/2}}{\varepsilon_0}\right)^2 f(1-f) \qquad \big|\qquad \text{Chưa biết } f:\ n \ge \frac{u_{\alpha/2}^2}{4\varepsilon_0^2}$$`,
            explain: "Một phía (1-α): dùng u_α thay cho u_{α/2}, ví dụ giới hạn trên (0, f + u_α sqrt(f(1-f)/n))."
          },
          {
            name: "4.3.3: KTC cho phương sai σ² & độ lệch chuẩn σ (khi X ~ N)",
            latex: R`$$\text{Chưa biết }\mu:\quad \sigma^2 \in \left(\frac{(n-1)s^2}{\chi^2_{\text{trên}}},\ \frac{(n-1)s^2}{\chi^2_{\text{dưới}}}\right), \qquad \chi^2_{\text{trên}} = \chi^2(n-1,\ \alpha/2) > \chi^2_{\text{dưới}} = \chi^2(n-1,\ 1-\alpha/2)$$
$$\text{Đã biết }\mu:\quad \sigma^2 \in \left(\frac{\sum_{i=1}^n (x_i-\mu)^2}{\chi^2(n,\ \alpha/2)},\ \frac{\sum_{i=1}^n (x_i-\mu)^2}{\chi^2(n,\ 1-\alpha/2)}\right)$$`,
            explain: "Lấy căn bậc hai hai đầu mút để được KTC cho độ lệch chuẩn σ.",
            note: "⚠️ Cảnh báo bẫy ký hiệu ở trang 290 sách gốc: Bảng 5 (tr. 392) dùng đuôi phải P(X > χ²(ν,α))=α nên χ²(ν, α/2) > χ²(ν, 1-α/2). Trong khi trang 290 lại ghi mẫu cận dưới là χ²_ν(1-α/2) (theo kiểu đuôi trái). Hãy nhớ quy tắc bất biến: Cận dưới luôn chia cho giá trị χ² LỚN, cận trên chia cho giá trị χ² NHỎ!"
          }
        ]
      }
    ],
    cheatSheet: {
      title: "Bảng quyết định nhanh Ước lượng khoảng (Chương 4)",
      description: "Chọn chính xác công thức & phân vị chỉ qua 3 câu hỏi kiểm tra.",
      columns: ["Tham số cần ước lượng", "Điều kiện mẫu", "Phân vị & Công thức sai số ε"],
      rows: [
        ["Trung bình μ", "Biết σ (mọi n)", "$u_{\\alpha/2} \\cdot \\dfrac{\\sigma}{\\sqrt{n}}$"],
        ["Trung bình μ", "Chưa biết σ, $n \\ge 30$", "$u_{\\alpha/2} \\cdot \\dfrac{s}{\\sqrt{n}}$ (hoặc $t(n-1, \\alpha/2)$ khi n vừa)"],
        ["Trung bình μ", "Chưa biết σ, $n < 30$, $X \\sim N$", "$t(n-1,\\ \\alpha/2) \\cdot \\dfrac{s}{\\sqrt{n}}$"],
        ["Tỷ lệ p", "$nf \\ge 5,\\ n(1-f) \\ge 5$", "$u_{\\alpha/2}\\sqrt{\\dfrac{f(1-f)}{n}}$"],
        ["Phương sai σ² (biết μ)", "$X \\sim N(\\mu, \\sigma^2)$, bậc tự do $n$", "$\\left(\\dfrac{\\sum(x_i-\\mu)^2}{\\chi^2_{\\text{lớn}}(n)},\ \\dfrac{\\sum(x_i-\\mu)^2}{\\chi^2_{\\text{nhỏ}}(n)}\\right)$"],
        ["Phương sai σ² (chưa biết μ)", "$X \\sim N(\\mu, \\sigma^2)$, bậc tự do $n-1$", "$\\left(\\dfrac{(n-1)s^2}{\\chi^2_{\\text{lớn}}(n-1)},\ \\dfrac{(n-1)s^2}{\\chi^2_{\\text{nhỏ}}(n-1)}\\right)$"]
      ]
    },
    problemTypes: [
      {
        id: "4.1",
        title: "Dạng 4.1: Tính đặc trưng mẫu từ bảng tần số & ghép nhóm",
        priority: "standard",
        priorityLabel: "Cơ bản",
        frequency: "Bước 1 bắt buộc trong mọi bài thống kê số liệu",
        recognition: "Cho bảng tần số rời rạc hoặc bảng khoảng ghép nhóm [a_i, b_i); yêu cầu tính x̄, ŝ², s².",
        steps: [
          "Bước 1: Với bảng khoảng, tính trung điểm x'_i = (a_i + b_i)/2 của từng lớp.",
          "Bước 2: Tính tổng n = ∑ n_i, ∑ n_i x_i và ∑ n_i x_i².",
          "Bước 3: Tính x̄ = (∑ n_i x_i)/n, sau đó tính s² = [∑ n_i x_i² - n (x̄)²] / (n - 1)."
        ],
        pitfalls: [
          "Lớp cuối có độ rộng khác các lớp trước (ví dụ 110–130 trong khi các lớp kia rộng 10) -> phải tính trung điểm từng lớp cẩn thận (120 chứ không phải 115!).",
          "Chia cho n thay vì n-1 khi tính phương sai mẫu có hiệu chỉnh s²."
        ],
        exercises: [
          {
            id: "bt-4-12",
            source: "Bài tập 12 – Chương 4 (tr. 293)",
            title: "Bảng ghép nhóm chiều cao 150 sinh viên & KTC 95%",
            statement: R`Đo chiều cao (m) của $150$ sinh viên, thu được bảng:<br><table class="data-table center"><tr><th>Chiều cao $x_i$ (m)</th><td>1,50–1,54</td><td>1,54–1,58</td><td>1,58–1,62</td><td>1,62–1,66</td><td>1,66–1,70</td><td>1,70–1,74</td></tr><tr><th>Số sinh viên $n_i$</th><td>20</td><td>36</td><td>42</td><td>28</td><td>16</td><td>8</td></tr></table>a) Tính trung bình mẫu $\overline{x}$ và phương sai mẫu hiệu chỉnh $s^2$.<br>b) Xây dựng KTC $95\%$ cho chiều cao trung bình trong 2 trường hợp: (i) $\sigma^2$ chưa biết (dùng $t$); (ii) $\sigma^2 = 0{,}002$ đã biết.`,
            hint: R`Trung điểm các lớp là $1{,}52;\ 1{,}56;\ 1{,}60;\ 1{,}64;\ 1{,}68;\ 1{,}72$.`,
            solutionSteps: [
              {
                title: "a) Tính trung bình mẫu x̄ và phương sai hiệu chỉnh s²",
                body: R`Dùng trung điểm $x'_i \in \{1{,}52;\ 1{,}56;\ 1{,}60;\ 1{,}64;\ 1{,}68;\ 1{,}72\}$ với $n = 150$:<br>- $\sum n_i x'_i = 20(1{,}52)+36(1{,}56)+42(1{,}60)+28(1{,}64)+16(1{,}68)+8(1{,}72) = 240{,}32$.<br>- $\overline{x} = \dfrac{240{,}32}{150} \approx 1{,}60213\text{ m}$.<br>- $\sum n_i (x'_i - \overline{x})^2 \approx 0{,}447317 \implies s^2 = \dfrac{0{,}447317}{149} \approx 0{,}003002 \implies s \approx 0{,}05479\text{ m}$.`
              },
              {
                title: "b) KTC 95% trong hai trường hợp",
                body: R`(i) Chưa biết $\sigma^2$, dùng $t(149;\ 0{,}025) \approx 1{,}976$:
$$\varepsilon_1 = 1{,}976 \cdot \frac{0{,}05479}{\sqrt{150}} \approx 0{,}00884 \implies \mu \in (1{,}5933;\ 1{,}6110)\text{ m}.$$
(ii) Đã biết $\sigma^2 = 0{,}002$, dùng $u_{0{,}025} = 1{,}96$:
$$\varepsilon_2 = 1{,}96 \cdot \sqrt{\frac{0{,}002}{150}} \approx 0{,}00716 \implies \mu \in (1{,}5950;\ 1{,}6093)\text{ m}.$$`
              }
            ],
            finalAnswer: R`a) $\overline{x} \approx 1{,}6021\text{ m}$, $s^2 \approx 0{,}003002$; b)(i) $(1{,}5933;\ 1{,}6110)$; (ii) $(1{,}5950;\ 1{,}6093)$.`
          },
          {
            id: "bt-4-17",
            source: "Bài tập 17 – Chương 4 (tr. 295)",
            title: "Khảo sát thu nhập 260 nhân viên (Trung bình & Tỷ lệ thu nhập cao)",
            statement: R`Khảo sát thu nhập (triệu đồng/tháng) của $n = 260$ nhân viên:<br><table class="data-table center"><tr><th>Lớp</th><td>8–12</td><td>12–16</td><td>16–20</td><td>20–24</td><td>24–28</td><td>28–32</td><td>32–36</td><td>36–40</td></tr><tr><th>$n_i$</th><td>8</td><td>14</td><td>30</td><td>50</td><td>70</td><td>40</td><td>28</td><td>20</td></tr></table>a) Ước lượng thu nhập trung bình và tìm KTC $95\%$.<br>b) Nhân viên có thu nhập $\ge 28$ triệu là thu nhập cao. Tìm KTC $99\%$ cho tỷ lệ nhân viên thu nhập cao.<br>c) Với mẫu trên, nếu muốn KTC cho trung bình ở mức $99\%$ thì độ chính xác (bán kính sai số) bằng bao nhiêu?`,
            hint: R`Trung điểm lần lượt là $10, 14, 18, 22, 26, 30, 34, 38$. Số người thu nhập $\ge 28$ triệu là $40+28+20=88$.`,
            solutionSteps: [
              {
                title: "a) Đặc trưng mẫu & KTC 95% cho μ",
                body: R`Ta tính được $\sum n_i x'_i = 6648 \implies \overline{x} = \dfrac{6648}{260} \approx 25{,}5692$ triệu.<br>$s^2 \approx 46{,}5164 \implies s \approx 6{,}8203$ triệu.<br>Vì $n = 260 \ge 30$, với $1-\alpha = 0{,}95 \implies u_{0{,}025} = 1{,}96$:
$$\varepsilon_{95} = 1{,}96\cdot\frac{6{,}8203}{\sqrt{260}} \approx 0{,}8290 \implies \mu \in (24{,}7402;\ 26{,}3983)\text{ triệu/tháng}.$$`
              },
              {
                title: "b) KTC 99% cho tỷ lệ thu nhập cao & c) Sai số 99% cho μ",
                body: R`b) Số người có thu nhập $\ge 28$ triệu là $k = 40+28+20 = 88 \implies f = \dfrac{88}{260} \approx 0{,}3385$.<br>Với $99\% \implies u_{0{,}005} = 2{,}58$:
$$\varepsilon_p = 2{,}58\sqrt{\frac{0{,}3385(1-0{,}3385)}{260}} \approx 0{,}0757 \implies p \in (0{,}2628;\ 0{,}4142).$$
c) Độ chính xác cho $\mu$ ở mức $99\%$: $\varepsilon_{99} = 2{,}58\cdot\dfrac{6{,}8203}{\sqrt{260}} \approx 1{,}0913$ triệu.`
              }
            ],
            finalAnswer: R`a) $\overline{x}\approx 25{,}569$, $s\approx 6{,}820$, KTC $95\%$: $(24{,}740;\ 26{,}398)$; b) $f\approx 0{,}3385$, KTC $99\%$: $(0{,}2627;\ 0{,}4142)$; c) $\varepsilon_{99}\approx 1{,}0913$.`
          }
        ]
      },
      {
        id: "4.2",
        title: "Dạng 4.2: Ước lượng điểm (Không chệch, Vững, Hiệu quả & MLE)",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Câu hỏi lý thuyết – chứng minh quen thuộc trong đề thi",
        recognition: "Cho một hoặc hai thống kê θ̂_1, θ̂_2; yêu cầu kiểm tra tính không chệch, tính vững (qua Chebyshev), so sánh hiệu quả, hoặc tìm ước lượng hợp lý cực đại (MLE).",
        steps: [
          "Bước 1 (Không chệch): Tính E[θ̂] bằng tính chất tuyến tính của kỳ vọng và so sánh với θ.",
          "Bước 2 (Vững): Tính D[θ̂_n] = (hệ số)^2 D[X_i]; nếu θ̂ không chệch và lim_{n->∞} D[θ̂_n] = 0 thì vững (theo BĐT Chebyshev).",
          "Bước 3 (MLE): Viết hàm hợp lý L(θ) = ∏ f(x_i; θ), lấy log thành l(θ), giải l'(θ) = 0."
        ],
        pitfalls: [
          "⚠️ Khi tính D[∑ a_i X_i], hệ số đưa ra ngoài PHẢI BÌNH PHƯƠNG: ∑ a_i² D[X_i]!",
          "⚠️ Nhớ công thức tổng bình phương số tự nhiên 1² + 2² + ... + n² = n(n+1)(2n+1)/6 khi kiểm tra ước lượng trọng số i/n²!"
        ],
        exercises: [
          {
            id: "bt-4-1",
            source: "Bài tập 1 – Chương 4 (tr. 250, có gợi ý)",
            title: "Chứng minh phương sai mẫu T chưa hiệu chỉnh bị chệch",
            statement: R`Cho mẫu ngẫu nhiên $X_1, \dots, X_n$ từ $N(\mu, \sigma^2)$. Xét thống kê $T = \dfrac{1}{n}\sum_{i=1}^n (X_i - \overline{X})^2$.<br>1. Chứng minh rằng $E[T] = \dfrac{n-1}{n}\sigma^2$.<br>2. Từ đó tìm một ước lượng không chệch của $\sigma^2$ dựa trên $T$.`,
            hint: R`Dùng hằng đẳng thức $\sum_{i=1}^n (X_i - \overline{X})^2 = \sum_{i=1}^n (X_i - \mu)^2 - n(\overline{X} - \mu)^2$.`,
            solutionSteps: [
              {
                title: "1. Tính E[T]",
                body: R`Ta biến đổi tổng bình phương:<br>$$\sum_{i=1}^n (X_i - \overline{X})^2 = \sum_{i=1}^n \big[(X_i - \mu) - (\overline{X} - \mu)\big]^2 = \sum_{i=1}^n (X_i - \mu)^2 - n(\overline{X} - \mu)^2.$$
Lấy kỳ vọng hai vế (vì $E[(X_i-\mu)^2] = \sigma^2$ và $E[(\overline{X}-\mu)^2] = D[\overline{X}] = \sigma^2/n$):
$$E\!\left[\sum_{i=1}^n (X_i - \overline{X})^2\right] = n\sigma^2 - n\cdot\frac{\sigma^2}{n} = (n-1)\sigma^2 \implies E[T] = \frac{n-1}{n}\sigma^2.$$`
              },
              {
                title: "2. Suy ra ước lượng không chệch",
                body: R`Nhân $T$ với $\dfrac{n}{n-1}$, ta được $S^2 = \dfrac{n}{n-1}T = \dfrac{1}{n-1}\sum_{i=1}^n (X_i - \overline{X})^2$.<br>Khi đó $E[S^2] = \dfrac{n}{n-1}\cdot\dfrac{n-1}{n}\sigma^2 = \sigma^2$, nên $S^2$ là ước lượng không chệch của $\sigma^2$.`
              }
            ],
            finalAnswer: R`1) $E[T] = \dfrac{n-1}{n}\sigma^2$; &nbsp; 2) $S^2 = \dfrac{n}{n-1}T = \dfrac{1}{n-1}\sum (X_i - \overline{X})^2$.`
          },
          {
            id: "bt-4-3",
            source: "Bài tập 3 – Chương 4 (tr. 255, có gợi ý)",
            title: "So sánh ước lượng trung bình đều μ̂₁ và ước lượng trọng số μ̂₂",
            statement: R`Cho $X_1, \dots, X_n$ là mẫu ngẫu nhiên i.i.d. với $E[X_i]=\mu$, $D[X_i]=\sigma^2<\infty$. Xét hai thống kê:<br>$$\hat{\mu}_1 = \frac{1}{n}\sum_{i=1}^n X_i, \qquad \hat{\mu}_2 = \frac{1}{n^2}\sum_{i=1}^n i\,X_i.$$<br>1. Chứng minh $\hat{\mu}_1$ là ước lượng vững của $\mu$. &nbsp; 2. Kiểm tra xem $\hat{\mu}_2$ có phải là ước lượng vững của $\mu$ không.`,
            hint: R`Chú ý $E[\hat{\mu}_2] = \frac{n(n+1)}{2n^2}\mu \to \frac{\mu}{2} \neq \mu$!`,
            solutionSteps: [
              {
                title: "1. Kiểm tra tính vững của μ̂₁",
                body: R`Ta có $E[\hat{\mu}_1] = \dfrac{1}{n}\sum_{i=1}^n \mu = \mu$ (không chệch) và $D[\hat{\mu}_1] = \dfrac{1}{n^2}\sum_{i=1}^n \sigma^2 = \dfrac{\sigma^2}{n}$.<br>Theo bất đẳng thức Chebyshev, với mọi $\varepsilon > 0$:
$$P(|\hat{\mu}_1 - \mu| \ge \varepsilon) \le \frac{D[\hat{\mu}_1]}{\varepsilon^2} = \frac{\sigma^2}{n\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Vậy $\hat{\mu}_1 \xrightarrow{P} \mu$, tức $\hat{\mu}_1$ là ước lượng <b>vững</b> của $\mu$.`
              },
              {
                title: "2. Kiểm tra μ̂₂",
                body: R`Tính kỳ vọng: $E[\hat{\mu}_2] = \dfrac{1}{n^2}\sum_{i=1}^n i\mu = \dfrac{n(n+1)}{2n^2}\mu = \dfrac{n+1}{2n}\mu \xrightarrow{n\to\infty} \dfrac{\mu}{2}$.<br>Tính phương sai: $D[\hat{\mu}_2] = \dfrac{1}{n^4}\sum_{i=1}^n i^2\sigma^2 = \dfrac{n(n+1)(2n+1)}{6n^4}\sigma^2 \xrightarrow{n\to\infty} 0$.<br>Theo Chebyshev quanh $E[\hat{\mu}_2]$, ta suy ra $\hat{\mu}_2 \xrightarrow{P} \dfrac{\mu}{2} \neq \mu$ (khi $\mu \neq 0$).<br>Vậy $\hat{\mu}_2$ <b>vừa chệch vừa không vững</b> cho $\mu$ (chỉ vô tình đúng nếu $\mu = 0$).`
              }
            ],
            finalAnswer: R`1) $\hat{\mu}_1$ không chệch và vững; &nbsp; 2) $\hat{\mu}_2 \xrightarrow{P} \mu/2$ nên KHÔNG phải ước lượng vững của $\mu$ (trừ khi $\mu=0$).`
          },
          {
            id: "bt-4-7",
            source: "Bài tập 7 – Chương 4 (tr. 265, có gợi ý)",
            title: "Tìm ước lượng hợp lý cực đại (MLE) cho phân phối Bernoulli(p)",
            statement: R`Giả sử $X_1, \dots, X_n$ là mẫu i.i.d. từ $\text{Bernoulli}(p)$.<br>1. Tìm ước lượng hợp lý cực đại (MLE) của $p$.<br>2. Kiểm tra tính không chệch của MLE và tính phương sai của nó.<br>3. Chứng minh tính xấp xỉ chuẩn $\hat{p} \xrightarrow{d} N\!\left(p,\ \dfrac{p(1-p)}{n}\right)$.`,
            hint: R`Hàm hợp lý $L(p) = p^{\sum x_i}(1-p)^{n-\sum x_i}$, lấy $\ln L(p)$ rồi đạo hàm theo $p$.`,
            solutionSteps: [
              {
                title: "1. Tìm MLE p̂",
                body: R`Hàm hợp lý: $L(p) = \prod_{i=1}^n p^{x_i}(1-p)^{1-x_i} = p^k (1-p)^{n-k}$ với $k = \sum_{i=1}^n x_i$.<br>Log-hợp lý: $\ell(p) = k\ln p + (n-k)\ln(1-p)$.<br>Giải $\ell'(p) = \dfrac{k}{p} - \dfrac{n-k}{1-p} = 0 \iff k(1-p) = (n-k)p \iff \hat{p} = \dfrac{k}{n} = \overline{X}$ (kiểm tra $\ell''(\hat{p}) < 0$ nên là cực đại).`
              },
              {
                title: "2. Không chệch, Phương sai & 3. Xấp xỉ chuẩn",
                body: R`2. Vì $E[X_i]=p$ và $D[X_i]=p(1-p)$ nên $E[\hat{p}] = E[\overline{X}] = p$ (không chệch) và $D[\hat{p}] = \dfrac{p(1-p)}{n}$.<br>3. Áp dụng Định lý giới hạn trung tâm cho dãy i.i.d. $X_i$: $\dfrac{\hat{p} - p}{\sqrt{p(1-p)/n}} \xrightarrow{d} N(0,1)$, nên $\hat{p}$ xấp xỉ $N\!\left(p, \dfrac{p(1-p)}{n}\right)$ khi $n$ lớn.`
              }
            ],
            finalAnswer: R`1) $\hat{p}_{\text{MLE}} = \overline{X} = \dfrac{1}{n}\sum X_i$; &nbsp; 2) Không chệch, $D[\hat{p}] = \dfrac{p(1-p)}{n}$.`
          }
        ]
      },
      {
        id: "4.3",
        title: "Dạng 4.3: Khoảng tin cậy cho kỳ vọng μ (Hai phía, Một phía & Cỡ mẫu)",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Gần như 100% có trong mọi đề thi cuối kỳ",
        recognition: "Yêu cầu tìm khoảng tin cậy (hai phía hoặc tối đa/tối thiểu) cho giá trị trung bình μ, hoặc tìm kích thước mẫu cần thiết để đạt độ chính xác ε_0.",
        steps: [
          "Bước 1: Kiểm tra σ đã biết hay chưa và cỡ mẫu n lớn (>= 30) hay nhỏ (< 30) để chọn u hay t(n-1).",
          "Bước 2: Kiểm tra dạng hai phía (dùng α/2) hay một phía (dùng α!).",
          "Bước 3: Tính ε và kết luận rõ ràng theo đơn vị bài toán.",
          "Bước 4 (Tìm cỡ mẫu): Giải bất phương trình ε <= ε_0 -> n >= (z * σ / ε_0)² và luôn LÀM TRÒN LÊN."
        ],
        pitfalls: [
          "⚠️ Bẫy 'kiểm tra thêm bao nhiêu chai nữa' (Bài tập 13c): tính tổng cỡ mẫu cần thiết n_tổng rồi PHẢI TRỪ ĐI số mẫu n đã lấy ban đầu (n_thêm = n_tổng - n_cũ)!",
          "⚠️ Bẫy KTC một phía: ở độ tin cậy 99% một phía, tra u_{0,01} = 2,33 (KHÔNG phải u_{0,005} = 2,58!)."
        ],
        exercises: [
          {
            id: "bt-4-13",
            source: "Bài tập 13 – Chương 4 (tr. 293–294)",
            title: "Hàm lượng đường nước giải khát (KTC 2 phía, 1 phía & Số mẫu cần thêm)",
            statement: R`Một công ty muốn ước lượng hàm lượng đường (gam) trong mỗi chai nước giải khát. Biết độ lệch chuẩn dân số $\sigma = 1{,}5\text{ g}$. Mẫu ngẫu nhiên $n = 60$ chai có trung bình mẫu $\overline{x} = 10{,}2\text{ g}$.<br>a) Với độ tin cậy $99\%$, tìm khoảng tin cậy cho hàm lượng đường trung bình.<br>b) Cũng với độ tin cậy $99\%$, ước lượng giới hạn dưới (hàm lượng trung bình tối thiểu).<br>c) Nếu muốn ước lượng với độ chính xác $0{,}4\text{ g}$ ở mức tin cậy $99\%$, cần kiểm tra <b>thêm</b> bao nhiêu chai nữa?`,
            hint: R`Chú ý độ tin cậy $99\%$: hai phía dùng $u_{0{,}005} = 2{,}58$, một phía dùng $u_{0{,}01} = 2{,}33$. Câu c) hỏi 'thêm bao nhiêu chai'!`,
            solutionSteps: [
              {
                title: "a) KTC hai phía 99% & b) KTC một phía giới hạn dưới 99%",
                body: R`a) Với $\sigma = 1{,}5$, $n=60$, $1-\alpha = 0{,}99 \implies u_{0{,}005} = 2{,}58$ (chính xác $2{,}5758$):
$$\varepsilon = 2{,}58 \cdot \frac{1{,}5}{\sqrt{60}} \approx 0{,}4996 \implies \mu \in (9{,}7004;\ 10{,}6996)\text{ g}.$$
b) Giới hạn dưới một phía mức $99\%$ dùng $u_{0{,}01} = 2{,}33$:
$$\mu > \overline{x} - u_{0{,}01}\frac{\sigma}{\sqrt{n}} = 10{,}2 - 2{,}33\cdot\frac{1{,}5}{\sqrt{60}} \approx 10{,}2 - 0{,}4512 = 9{,}7488\text{ g}.$$`
              },
              {
                title: "c) Số chai cần kiểm tra thêm",
                body: R`Để bán kính sai số $\varepsilon \le 0{,}4$ ở độ tin cậy $99\%$ hai phía ($u_{0{,}005} = 2{,}58$):
$$n \ge \left(\frac{u_{0{,}005}\cdot\sigma}{\varepsilon_0}\right)^2 = \left(\frac{2{,}58 \cdot 1{,}5}{0{,}4}\right)^2 = (9{,}675)^2 \approx 93{,}61 \implies n_{\text{tổng}} = 94\text{ chai}.$$
Đã kiểm tra $60$ chai nên cần kiểm tra thêm: $94 - 60 = 34$ chai nữa.`
              }
            ],
            finalAnswer: R`a) $(9{,}7004;\ 10{,}6996)\text{ g}$; &nbsp; b) $\mu > 9{,}7488\text{ g}$; &nbsp; c) Cần kiểm tra thêm $34$ chai.`
          },
          {
            id: "bt-4-19",
            source: "Bài tập 19 – Chương 4 (tr. 296–297)",
            title: "Bài toán tổng hợp đầy đủ: Doanh thu 130 ngày (μ, p, cỡ mẫu & σ²)",
            statement: R`Thống kê doanh thu hằng ngày (triệu đồng/ngày) của một cửa hàng trong $n = 130$ ngày:<br><table class="data-table center"><tr><th>Doanh thu</th><td>40–50</td><td>50–60</td><td>60–70</td><td>70–80</td><td>80–90</td><td>90–100</td><td>100–110</td><td>110–130</td></tr><tr><th>Số ngày $n_i$</th><td>6</td><td>12</td><td>22</td><td>30</td><td>28</td><td>18</td><td>10</td><td>4</td></tr></table>a) Ước lượng doanh thu trung bình và KTC $95\%$ hai phía.<br>b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ mức $99\%$.<br>c) Muốn độ chính xác không quá $2{,}5$ triệu ở độ tin cậy $95\%$, tính cỡ mẫu cần thiết.<br>d) Ngày có doanh thu $\ge 90$ triệu là 'ngày bán chạy'. Tìm KTC $95\%$ cho tỷ lệ ngày bán chạy.<br>e) Tìm KTC một phía (trên/thấp hơn) $99\%$ cho tỷ lệ bán chạy, và cỡ mẫu tối thiểu nếu sai số $\le 0{,}04$ (95%).<br>f) Tìm KTC $95\%$ cho phương sai $\sigma^2$ khi (i) biết $\mu = 77$, (ii) chưa biết $\mu$.`,
            hint: R`Chú ý lớp cuối $110$–$130$ có trung điểm $120$ (không phải $115$!). Số ngày bán chạy ($\ge 90$) là $18+10+4=32$.`,
            solutionSteps: [
              {
                title: "a, b, c) Thống kê mẫu & KTC cho trung bình μ",
                body: R`Trung điểm các lớp: $45, 55, 65, 75, 85, 95, 105, 120$. Với $n = 130$:<br>$\overline{x} = \dfrac{10\,230}{130} \approx 78{,}6923$ triệu; &nbsp; $s^2 = \dfrac{37\,727{,}69}{129} \approx 292{,}4627 \implies s \approx 17{,}1015$ triệu.<br>- <b>a) KTC 95% hai phía ($u_{0{,}025}=1{,}96$):</b> $\varepsilon = 1{,}96\cdot\dfrac{17{,}1015}{\sqrt{130}} \approx 2{,}9399 \implies \mu \in (75{,}7524;\ 81{,}6322)$.<br>- <b>b) KTC 99% một phía ($u_{0{,}01}=2{,}33$):</b> sai số $2{,}33\cdot\dfrac{17{,}1015}{\sqrt{130}} \approx 3{,}4949$.<br>  + Chặn trên (bên trái): $(-\infty;\ 82{,}1872)$; &nbsp; + Chặn dưới (bên phải): $(75{,}1974;\ +\infty)$.<br>- <b>c) Cỡ mẫu ($\varepsilon_0 = 2{,}5$, 95%):</b> $n \ge \left(\dfrac{1{,}96\cdot 17{,}1015}{2{,}5}\right)^2 \approx 179{,}76 \implies n = 180$ ngày.`
              },
              {
                title: "d, e) KTC & Cỡ mẫu cho tỷ lệ ngày bán chạy p",
                body: R`Số ngày bán chạy ($\ge 90$): $k = 18+10+4 = 32 \implies f = \dfrac{32}{130} \approx 0{,}2462$.<br>- <b>d) KTC 95% hai phía:</b> $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}2462(1-0{,}2462)}{130}} \approx 0{,}0741 \implies p \in (0{,}1721;\ 0{,}3202)$.<br>- <b>e) KTC 99% cận trên ($u_{0{,}01}=2{,}33$):</b> $p < 0{,}2462 + 2{,}33\sqrt{\dfrac{0{,}2462\cdot 0{,}7538}{130}} \approx 0{,}3342$.<br>  Cỡ mẫu để sai số tỷ lệ $\le 0{,}04$ (95%): $n \ge \left(\dfrac{1{,}96}{0{,}04}\right)^2 0{,}2462(1-0{,}2462) \approx 445{,}65 \implies n = 446$ ngày.`
              },
              {
                title: "f) KTC 95% cho phương sai σ² (dùng bảng χ²)",
                body: R`- <b>(i) Biết $\mu = 77$:</b> $\sum n_i(x'_i - 77)^2 = 38\,100$, bậc tự do $\nu = 130$.<br>Tra phân vị $\chi^2$: $\chi^2_{\text{trên}}(130; 0{,}025) \approx 163{,}453$, $\chi^2_{\text{dưới}}(130; 0{,}975) \approx 100{,}331$.<br>KTC $95\%$: $\sigma^2 \in \left(\dfrac{38\,100}{163{,}453};\ \dfrac{38\,100}{100{,}331}\right) \approx (233{,}09;\ 379{,}74)$.<br>- <b>(ii) Chưa biết $\mu$:</b> $(n-1)s^2 = 37\,727{,}69$, bậc tự do $\nu = 129$.<br>Tra $\chi^2_{\text{trên}}(129; 0{,}025) \approx 162{,}331$, $\chi^2_{\text{dưới}}(129; 0{,}975) \approx 99{,}453$.<br>KTC $95\%$: $\sigma^2 \in (232{,}41;\ 379{,}35)$.`
              }
            ],
            finalAnswer: R`a) $(75{,}75;\ 81{,}63)$; b) $(-\infty;\ 82{,}19)$ & $(75{,}20;\ +\infty)$; c) $180$; d) $(0{,}1721;\ 0{,}3202)$; e) $p<0{,}3342$, $n=446$; f) $(233{,}09;\ 379{,}74)$ và $(232{,}41;\ 379{,}35)$.`
          }
        ]
      },
      {
        id: "4.4",
        title: "Dạng 4.4: Khoảng tin cậy cho tỷ lệ p & Ước lượng tổng thể N",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Xuất hiện liên tục trong bài toán thị trường, chất lượng lô hàng",
        recognition: "Cho mẫu kích thước n có k phần tử mang dấu hiệu A; yêu cầu ước lượng khoảng cho tỷ lệ p hoặc suy ngược ra số lượng phần tử N*p trong tổng thể quy mô N, hoặc tính độ tin cậy khi biết trước sai số ε.",
        steps: [
          "Bước 1: Tính tỷ lệ mẫu f = k / n và kiểm tra nf >= 5, n(1-f) >= 5.",
          "Bước 2: Nếu hỏi tỷ lệ p: (f - u_{α/2} sqrt(f(1-f)/n), f + u_{α/2} sqrt(f(1-f)/n)).",
          "Bước 3: Nếu hỏi số lượng trong tổng thể N: nhân hai đầu mút KTC của p với N.",
          "Bước 4: Nếu cho trước sai số ε và hỏi độ tin cậy: tính u_{α/2} = ε / sqrt(f(1-f)/n), rồi tính 1 - α = 2Φ(u_{α/2}) - 1."
        ],
        pitfalls: [
          "⚠️ Bài toán ngược tìm độ tin cậy (Bài tập 9b): sau khi tra Φ(u) xong, độ tin cậy là 2Φ(u) - 1 chứ KHÔNG phải Φ(u)!"
        ],
        exercises: [
          {
            id: "bt-4-9",
            source: "Bài tập 9 – Chương 4 (tr. 286)",
            title: "Phỏng vấn 500 hộ gia đình (KTC & Bài toán ngược tìm độ tin cậy)",
            statement: R`Người ta phỏng vấn $n = 500$ hộ gia đình trong một thành phố có tổng số hộ $N = 20\,000$ và thấy $k = 200$ hộ có nhu cầu về mặt hàng này.<br>a) Ước lượng tỷ lệ và số hộ gia đình có nhu cầu với độ tin cậy $95\%$.<br>b) Nếu muốn ước lượng tỷ lệ với độ chính xác $\varepsilon = 4\%$, độ tin cậy đạt được là bao nhiêu phần trăm? (Cho $\Phi(1{,}83) = 0{,}9664$.)`,
            hint: R`Câu b) giải $u_{\alpha/2} = \dfrac{0{,}04}{\sqrt{0{,}4\cdot 0{,}6 / 500}} \approx 1{,}8257 \approx 1{,}83$, sau đó tính $1-\alpha = 2\Phi(1{,}83)-1$.`,
            solutionSteps: [
              {
                title: "a) KTC 95% cho tỷ lệ và số hộ có nhu cầu",
                body: R`Tỷ lệ mẫu $f = \dfrac{200}{500} = 0{,}4$. Với $1-\alpha=0{,}95 \implies u_{0{,}025} = 1{,}96$:
$$\varepsilon = 1{,}96\sqrt{\frac{0{,}4\cdot 0{,}6}{500}} \approx 0{,}04294.$$
- KTC $95\%$ cho tỷ lệ $p$: $(0{,}4 - 0{,}04294;\ 0{,}4 + 0{,}04294) = (0{,}3571;\ 0{,}4429)$ hay $(35{,}71\%;\ 44{,}29\%)$.<br>- KTC $95\%$ cho số hộ có nhu cầu ($N=20\,000$): $(20\,000\cdot 0{,}35706;\ 20\,000\cdot 0{,}44294) \approx (7\,141;\ 8\,859)$ hộ.`
              },
              {
                title: "b) Tìm độ tin cậy khi biết sai số ε = 0,04",
                body: R`$$u_{\alpha/2} = \frac{\varepsilon}{\sqrt{f(1-f)/n}} = \frac{0{,}04}{\sqrt{0{,}4\cdot 0{,}6/500}} \approx 1{,}8257 \approx 1{,}83$$
Suy ra độ tin cậy: $1 - \alpha = 2\Phi(1{,}83) - 1 = 2(0{,}9664) - 1 = 0{,}9328 = 93{,}28\%$.`
              }
            ],
            finalAnswer: R`a) $p \in (35{,}71\%;\ 44{,}29\%)$, số hộ $\in (7\,141;\ 8\,859)$; &nbsp; b) Độ tin cậy $\approx 93{,}28\%$.`
          },
          {
            id: "bt-4-14",
            source: "Bài tập 14 – Chương 4 (tr. 294)",
            title: "Ước lượng số sản phẩm lỗi trong kho 15.000 linh kiện",
            statement: R`Một xưởng sản xuất linh kiện điện tử gồm $N = 15\,000$ sản phẩm. Kiểm tra ngẫu nhiên $n = 120$ sản phẩm thì phát hiện $18$ sản phẩm bị lỗi. Với độ tin cậy $95\%$:<br>a) Ước lượng khoảng cho tỷ lệ $p$ sản phẩm bị lỗi trong toàn xưởng.<br>b) Tìm khoảng tin cậy cho số lượng sản phẩm bị lỗi trong toàn kho hàng.`,
            hint: R`Tỷ lệ lỗi mẫu $f = 18/120 = 0{,}15$.`,
            solutionSteps: [
              {
                title: "a) KTC cho tỷ lệ p",
                body: R`Ta có $f = \dfrac{18}{120} = 0{,}15$, $u_{0{,}025} = 1{,}96$:
$$\varepsilon = 1{,}96\sqrt{\frac{0{,}15 \cdot 0{,}85}{120}} \approx 0{,}06389 \implies p \in (0{,}0861;\ 0{,}2139) \ (8{,}61\% \text{ đến } 21{,}39\%).$$`
              },
              {
                title: "b) KTC cho số lượng sản phẩm lỗi",
                body: R`Nhân khoảng trên với $N = 15\,000$:
$$15\,000 \cdot 0{,}08611 \approx 1\,292, \qquad 15\,000 \cdot 0{,}21389 \approx 3\,208.$$
Số sản phẩm lỗi ước tính nằm trong khoảng từ $1\,292$ đến $3\,208$ sản phẩm.`
              }
            ],
            finalAnswer: R`a) $p \in (8{,}61\%;\ 21{,}39\%)$; &nbsp; b) Số sản phẩm lỗi $\in (1\,292;\ 3\,208)$.`
          }
        ]
      },
      {
        id: "4.5",
        title: "Dạng 4.5: Khoảng tin cậy cho phương sai σ² & độ lệch chuẩn σ",
        priority: "important",
        priorityLabel: "Cần chú ý",
        frequency: "Hay xuất hiện để phân biệt giữa trường hợp biết μ và chưa biết μ",
        recognition: "Giả sử mẫu từ phân phối chuẩn N(μ, σ²), yêu cầu ước lượng khoảng cho độ đồng đều / phương sai σ² hoặc độ lệch chuẩn σ.",
        steps: [
          "Bước 1: Xác định μ đã biết (bậc tự do ν = n, dùng ∑(x_i - μ)²) hay chưa biết (bậc tự do ν = n-1, dùng (n-1)s²).",
          "Bước 2: Tra hai phân vị χ²(ν, α/2) (giá trị LỚN) và χ²(ν, 1-α/2) (giá trị NHỎ) từ Bảng 5.",
          "Bước 3: Cận dưới chia cho giá trị χ² LỚN; cận trên chia cho giá trị χ² NHỎ.",
          "Bước 4: Lấy căn bậc hai hai đầu mút nếu đề hỏi độ lệch chuẩn σ."
        ],
        pitfalls: [
          "⚠️ Bẫy nhầm ký hiệu trang 290 vs Bảng 5: Luôn kiểm tra χ²_dưới < χ²_trên trước khi chia để cận dưới < cận trên!",
          "⚠️ Nhầm bậc tự do n với n-1 khi đã biết μ."
        ],
        exercises: [
          {
            id: "bt-4-10",
            source: "Bài tập 10 – Chương 4 (tr. 292–293, có gợi ý)",
            title: "KTC 95% cho phương sai & độ lệch chuẩn (trường hợp biết μ)",
            statement: R`Một loại dây cáp điện có đường kính chuẩn thiết kế là $\mu = 5{,}0\text{ mm}$. Kỹ thuật viên đo ngẫu nhiên $n = 6$ sợi dây và ghi nhận (mm): $4{,}95;\ 5{,}10;\ 4{,}85;\ 5{,}05;\ 4{,}90;\ 5{,}00$.<br>1. Tính $\sum_{i=1}^6 (x_i - \mu)^2$.<br>2. Dựng KTC $95\%$ cho phương sai $\sigma^2$ của đường kính dây (giả sử phân phối chuẩn).<br>3. Tính khoảng tin cậy $95\%$ cho độ lệch chuẩn $\sigma$.`,
            hint: R`Vì đã biết $\mu = 5{,}0$ nên bậc tự do là $\nu = n = 6$. Tra Bảng 5 được $\chi^2(6;\ 0{,}025) \approx 14{,}4494$ và $\chi^2(6;\ 0{,}975) \approx 1{,}2373$.`,
            solutionSteps: [
              {
                title: "1. Tính tổng bình phương sai lệch quanh μ",
                body: R`$$\sum_{i=1}^6 (x_i - 5{,}0)^2 = (-0{,}05)^2 + 0{,}10^2 + (-0{,}15)^2 + 0{,}05^2 + (-0{,}10)^2 + 0^2$$
$$= 0{,}0025 + 0{,}0100 + 0{,}0225 + 0{,}0025 + 0{,}0100 + 0 = 0{,}0475.$$`
              },
              {
                title: "2. KTC 95% cho phương sai σ² & 3. cho độ lệch chuẩn σ",
                body: R`Với $\nu = n = 6$, $\alpha = 0{,}05$, hai phân vị $\chi^2$ là $\chi^2_{\text{lớn}} = 14{,}4494$ và $\chi^2_{\text{nhỏ}} = 1{,}2373$.<br>- KTC $95\%$ cho $\sigma^2$:
$$\left(\frac{0{,}0475}{14{,}4494};\ \frac{0{,}0475}{1{,}2373}\right) \approx (0{,}003287;\ 0{,}038390).$$
- KTC $95\%$ cho $\sigma$ (lấy căn bậc hai):
$$\left(\sqrt{0{,}003287};\ \sqrt{0{,}038390}\right) \approx (0{,}0573;\ 0{,}1959)\text{ mm}.$$`
              }
            ],
            finalAnswer: R`1) $0{,}0475$; &nbsp; 2) $\sigma^2 \in (0{,}00329;\ 0{,}03839)$; &nbsp; 3) $\sigma \in (0{,}0573;\ 0{,}1959)\text{ mm}$.`
          }
        ]
      }
    ]
  });
})();
