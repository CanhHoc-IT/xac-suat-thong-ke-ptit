window.XSTK_DATA = window.XSTK_DATA || { chapters: [] };

(function () {
  const R = String.raw;

  window.XSTK_DATA.chapters.push({
    id: 5,
    slug: "chuong-5",
    shortTitle: "Chương 5",
    title: "Kiểm định giả thiết thống kê",
    pages: "Trang 308–376 (PDF 311–379)",
    examWeight: "Cực kỳ quan trọng — Luôn chiếm 1–2 câu lớn trong đề thi cuối kỳ",
    overview:
      "Chương 5 giải quyết bài toán kiểm chứng một nhận định về tổng thể dựa trên dữ liệu mẫu với mức ý nghĩa α: từ kiểm định trung bình μ, tỷ lệ p, phương sai σ², kiểm định χ² về tính độc lập và luật phân phối, đến bài toán so sánh hai tổng thể (hai trung bình & hai tỷ lệ).",
    keyTakeaways: [
      "Mọi bài toán kiểm định đều thực hiện theo 3 bước chuẩn: (1) Đặt cặp giả thuyết H và đối thuyết K, chọn thống kê kiểm định; (2) Xác định miền bác bỏ W theo α và loại đối thuyết (2 phía / phải / trái); (3) Tính giá trị quan sát và kết luận.",
      "Dấu '=' luôn nằm ở giả thuyết H (H_0); từ khóa 'có khác không' -> kiểm định 2 phía; 'có tăng/cao hơn' -> phía phải; 'có giảm/thấp hơn/quá cao so với thực tế' -> xác định đúng chiều đối thuyết K.",
      "Ở kiểm định χ² độc lập và χ² phù hợp: luôn kiểm tra tần số kỳ vọng E_i >= 5 (nếu nhỏ hơn 5 phải gộp ô/nhóm trước khi tính).",
      "Khi so sánh 2 trung bình mẫu nhỏ (n_1, n_2 < 30), chú ý phân biệt trường hợp σ_1 = σ_2 (dùng phương sai gộp s² và bậc tự do n_1 + n_2 - 2) với σ_1 != σ_2 (Welch)."
    ],
    sections: [
      {
        code: "5.1",
        title: "Đặt vấn đề",
        summary: "Khái niệm giả thuyết H, đối thuyết K, sai lầm loại I, sai lầm loại II và quy trình kiểm định 3 bước.",
        concepts: [
          "Giả thuyết gốc H (hay H_0): trạng thái chuẩn/không thay đổi; Đối thuyết K (hay H_1): điều cần chứng minh hoặc nghi ngờ thay đổi.",
          "Sai lầm loại I: bác bỏ H khi H đúng, xác suất bằng mức ý nghĩa α = P(bác bỏ H | H đúng). Sai lầm loại II: chấp nhận H khi H sai (xác suất β).",
          "Miền bác bỏ W: tập giá trị của thống kê kiểm định khiến ta bác bỏ H (chấp nhận K)."
        ],
        formulas: [
          {
            name: "Quy tắc ra quyết định chung",
            latex: R`$$T_{\text{qs}} \in W \implies \text{Bác bỏ } H\ (\text{chấp nhận } K); \qquad T_{\text{qs}} \notin W \implies \text{Chưa đủ cơ sở bác bỏ } H\ (\text{chấp nhận } H)$$`,
            explain: "Giá trị tới hạn tra theo α (kiểm định 1 phía) hoặc α/2 (kiểm định 2 phía)."
          }
        ]
      },
      {
        code: "5.2",
        title: "Kiểm định về giá trị trung bình",
        summary: "Kiểm định H: μ = μ_0 trong đủ 3 trường hợp: biết σ², chưa biết σ² với n >= 30, và chưa biết σ với n < 30.",
        concepts: [
          "Cả 3 trường hợp đều kiểm tra giả thuyết H: μ = μ_0 chống lại K: μ != μ_0 (2 phía), μ > μ_0 (phía phải), hoặc μ < μ_0 (phía trái).",
          "TH1 (biết σ) & TH2 (chưa biết σ, n >= 30) dùng thống kê chuẩn tắc N(0, 1); TH3 (n < 30, X ~ N) dùng thống kê Student t(n-1)."
        ],
        formulas: [
          {
            name: "Thống kê kiểm định trung bình μ",
            latex: R`$$\text{TH1 (biết }\sigma\text{) và TH2 (}n \ge 30\text{):}\quad t = \frac{\overline{x} - \mu_0}{\sigma\ (\text{hay } s)/\sqrt{n}} \sim N(0, 1)$$
$$\text{TH3 (chưa biết }\sigma,\ n < 30,\ X\sim N\text{):}\quad t = \frac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim t(n-1)$$`,
            explain: "Miền bác bỏ: |t| > u_{α/2} (2 phía), t > u_α (phía phải), t < -u_α (phía trái); với TH3 thay u bằng t(n-1, α/2) hoặc t(n-1, α)."
          }
        ]
      },
      {
        code: "5.3",
        title: "Kiểm định tỉ lệ",
        summary: "Kiểm định H: p = p_0 bằng xấp xỉ chuẩn (khi np_0 >= 5 và n(1-p_0) >= 5) và kiểm định nhị thức chính xác.",
        concepts: [
          "Điều kiện xấp xỉ chuẩn: np_0 >= 5 và n(1 - p_0) >= 5.",
          "Khác với khoảng tin cậy dùng f(1-f) ở mẫu số, khi kiểm định tỷ lệ PHẢI dùng p_0(1-p_0) vì ta đang giả sử H: p = p_0 đúng!"
        ],
        formulas: [
          {
            name: "Thống kê kiểm định tỷ lệ p (xấp xỉ chuẩn)",
            latex: R`$$t = \frac{f - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n}}} \sim N(0, 1) \qquad \left(f = \frac{k}{n}\right)$$`,
            explain: "Miền bác bỏ: $|t| > u_{\\alpha/2}$ ($K: p \\neq p_0$); $t > u_\\alpha$ ($K: p > p_0$); $t < -u_\\alpha$ ($K: p < p_0$).",
            note: "⚠️ Bẫy rất hay gặp: Thay $f(1-f)$ thay cho $p_0(1-p_0)$ ở mẫu số! Khi kiểm định 1 tỷ lệ, mẫu số luôn dùng $p_0$."
          },
          {
            name: "5.3.5: Kiểm định nhị thức chính xác (khi np₀ < 5 hoặc n(1-p₀) < 5)",
            latex: R`$$X \sim B(n, p_0),\quad p\text{-value} = \begin{cases} 2\min[P(X \le k),\, P(X \ge k)] & (K: p \neq p_0) \\ P(X \ge k) & (K: p > p_0) \\ P(X \le k) & (K: p < p_0) \end{cases}$$`,
            explain: "Nếu $p\\text{-value} \\le \\alpha$ thì bác bỏ $H$; ngược lại chưa đủ cơ sở bác bỏ $H$."
          }
        ]
      },
      {
        code: "5.4",
        title: "Kiểm định phương sai",
        summary: "Kiểm định H: σ² = σ_0² cho biến chuẩn N(μ, σ²) trong 2 trường hợp chưa biết μ và đã biết μ.",
        concepts: [
          "Giả thiết nền bắt buộc: tổng thể X phải tuân theo phân phối chuẩn N(μ, σ²).",
          "Chưa biết μ dùng bậc tự do n - 1 và thống kê (n-1)s² / σ_0²; Đã biết μ = μ_0 dùng bậc tự do n và ∑(x_i - μ_0)² / σ_0²."
        ],
        formulas: [
          {
            name: "Kiểm định phương sai σ² (chưa biết μ & đã biết μ = μ_0)",
            latex: R`$$\text{Chưa biết }\mu:\quad \chi^2 = \frac{(n-1)s^2}{\sigma_0^2} \sim \chi^2(n-1) \qquad\big|\qquad \text{Đã biết }\mu_0:\quad \chi^2 = \frac{\sum_{i=1}^n (x_i - \mu_0)^2}{\sigma_0^2} \sim \chi^2(n)$$`,
            explain: "Theo Bảng 5 (đuôi phải P(X > χ²(ν,α))=α): bác bỏ 2 phía khi χ² < χ²(ν, 1-α/2) hoặc χ² > χ²(ν, α/2); phía phải khi χ² > χ²(ν, α); phía trái khi χ² < χ²(ν, 1-α)."
          }
        ]
      },
      {
        code: "5.5",
        title: "Kiểm định giả thiết về tính độc lập",
        summary: "Kiểm định χ² cho bảng ngẫu nhiên r × k xem hai dấu hiệu định tính A và B có độc lập hay có liên hệ.",
        concepts: [
          "H: A và B độc lập; K: A và B không độc lập (có phụ thuộc/liên hệ).",
          "Bảng quan sát gồm r hàng (n_i = tổng hàng i) và k cột (m_j = tổng cột j), tổng toàn mẫu là n."
        ],
        formulas: [
          {
            name: "Thống kê kiểm định χ² về tính độc lập",
            latex: R`$$\chi^2 = \sum_{i=1}^r \sum_{j=1}^k \frac{(n_{ij} - E_{ij})^2}{E_{ij}} = n\left(\sum_{j=1}^k \sum_{i=1}^r \frac{n_{ij}^2}{n_i m_j} - 1\right) \sim \chi^2\big((r-1)(k-1)\big)$$
$$E_{ij} = \frac{n_i\, m_j}{n}, \qquad \text{Bác bỏ } H \text{ khi } \chi^2 > \chi^2\big((r-1)(k-1),\ \alpha\big)$$`,
            explain: "Công thức rút gọn của giáo trình rất tiện bấm máy tính; chú ý các tần số lý thuyết E_{ij} >= 5."
          }
        ]
      },
      {
        code: "5.6",
        title: "Kiểm định giả thiết về luật phân phối",
        summary: "Kiểm định χ² độ phù hợp (Goodness-of-fit) xem mẫu có tuân theo phân phối lý thuyết (tỷ lệ cho trước, Poisson, Chuẩn, Đều) hay không.",
        concepts: [
          "Chia miền giá trị thành k nhóm với tần số thực tế n_i và tần số lý thuyết E_i = n p_i.",
          "Bậc tự do là k - r - 1, trong đó r là số tham số của phân phối lý thuyết phải ước lượng từ mẫu (nếu mọi tỷ lệ p_i đã cho sẵn thì r = 0)."
        ],
        formulas: [
          {
            name: "Thống kê χ² độ phù hợp",
            latex: R`$$\chi^2 = \sum_{i=1}^k \frac{(n_i - n p_i)^2}{n p_i} \sim \chi^2(k - r - 1), \qquad \text{Bác bỏ } H \text{ khi } \chi^2 > \chi^2(k-r-1,\ \alpha)$$`,
            explain: "Nếu có nhóm có E_i = np_i < 5 thì phải gộp nhóm kề nhau trước khi tính k và χ²."
          }
        ]
      },
      {
        code: "5.7",
        title: "Bài toán so sánh hai tổng thể",
        summary: "So sánh hai giá trị trung bình (3 trường hợp + Welch) và so sánh hai tỷ lệ tổng thể.",
        concepts: [
          "So sánh 2 trung bình độc lập H: μ_1 = μ_2; kiểm định 2 phía hoặc 1 phía.",
          "So sánh 2 tỷ lệ H: p_1 = p_2 dùng tỷ lệ gộp chung f = (k_1 + k_2)/(n_1 + n_2) dưới giả thiết H đúng."
        ],
        formulas: [
          {
            name: "5.7.1: So sánh hai trung bình μ_1, μ_2",
            latex: R`$$\text{Biết }\sigma_1, \sigma_2\text{ hoặc } n_1,n_2 \ge 30:\quad t = \frac{\overline{x} - \overline{y}}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}} \sim N(0, 1)$$
$$n_1, n_2 < 30,\ \sigma_1 = \sigma_2:\quad t = \frac{\overline{x} - \overline{y}}{s\sqrt{\dfrac{1}{n_1}+\dfrac{1}{n_2}}} \sim t(n_1+n_2-2),\quad s^2 = \frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}$$
$$\text{Nếu }\sigma_1 \neq \sigma_2\text{ (Welch):}\quad t = \frac{\overline{x}-\overline{y}}{\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}} \sim t(\nu),\quad \nu \approx \frac{(s_1^2/n_1 + s_2^2/n_2)^2}{\frac{(s_1^2/n_1)^2}{n_1-1} + \frac{(s_2^2/n_2)^2}{n_2-1}}$$`,
            explain: "Chú ý ký hiệu nhất quán x̄ - ȳ tương ứng μ_1 - μ_2 khi xét chiều đối thuyết phía phải/trái!"
          },
          {
            name: "5.7.2: So sánh hai tỷ lệ p_1, p_2",
            latex: R`$$t = \frac{f_1 - f_2}{\sqrt{f(1-f)\left(\dfrac{1}{n_1}+\dfrac{1}{n_2}\right)}} \sim N(0, 1), \qquad f_1 = \frac{k_1}{n_1},\ f_2 = \frac{k_2}{n_2},\ f = \frac{k_1 + k_2}{n_1 + n_2}$$`,
            explain: "Khi H: p_1 = p_2 đúng, ước lượng tốt nhất cho tỷ lệ chung là tần suất gộp f = (k_1+k_2)/(n_1+n_2)."
          }
        ]
      }
    ],
    cheatSheet: {
      title: "Bảng tổng hợp 6 bài toán Kiểm định (Chương 5)",
      description: "Tra nhanh công thức thống kê, phân phối chuẩn và miền bác bỏ cho mọi dạng kiểm định.",
      columns: ["Loại kiểm định", "Thống kê kiểm định", "Bậc tự do / Phân phối", "Miền bác bỏ H"],
      rows: [
        ["Trung bình $\\mu$ (biết $\\sigma$ hoặc $n\\ge 30$)", "$t = \\dfrac{\\overline{x}-\\mu_0}{s/\\sqrt{n}}$", "$N(0, 1)$", "$|t|>u_{\\alpha/2}$ / $t>u_\\alpha$ / $t<-u_\\alpha$"],
        ["Trung bình $\\mu$ ($n<30$, chưa biết $\\sigma$)", "$t = \\dfrac{\\overline{x}-\\mu_0}{s/\\sqrt{n}}$", "$t(n-1)$", "$|t|>t(n-1,\\alpha/2)$ / $t>t(n-1,\\alpha)$ / $t<-t(n-1,\\alpha)$"],
        ["Tỷ lệ $p$ (1 mẫu)", "$t = \\dfrac{f-p_0}{\\sqrt{p_0(1-p_0)/n}}$", "$N(0, 1)$", "$|t|>u_{\\alpha/2}$ / $t>u_\\alpha$ / $t<-u_\\alpha$"],
        ["Phương sai $\\sigma^2$ (chưa biết $\\mu$)", "$\\chi^2 = \\dfrac{(n-1)s^2}{\\sigma_0^2}$", "$\\chi^2(n-1)$", "Ngoài $[\\chi^2_{1-\\alpha/2}, \\chi^2_{\\alpha/2}]$ (2 phía)"],
        ["Tính độc lập (bảng $r\\times k$)", "$\\chi^2 = n\\left(\\sum \\dfrac{n_{ij}^2}{n_i m_j} - 1\\right)$", "$\\chi^2((r-1)(k-1))$", "$\\chi^2 > \\chi^2((r-1)(k-1), \\alpha)$"],
        ["Luật phân phối ($k$ nhóm, $r$ tham số)", "$\\chi^2 = \\sum \\dfrac{(n_i - np_i)^2}{np_i}$", "$\\chi^2(k-r-1)$", "$\\chi^2 > \\chi^2(k-r-1, \\alpha)$"],
        ["So sánh 2 trung bình ($n_1,n_2\\ge 30$)", "$t = \\dfrac{\\overline{x}-\\overline{y}}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}$", "$N(0, 1)$", "$|t|>u_{\\alpha/2}$ / $t>u_\\alpha$ / $t<-u_\\alpha$"],
        ["So sánh 2 tỷ lệ $p_1, p_2$", "$t = \\dfrac{f_1-f_2}{\\sqrt{f(1-f)(1/n_1+1/n_2)}}$", "$N(0, 1)$", "$|t|>u_{\\alpha/2}$ / $t>u_\\alpha$ / $t<-u_\\alpha$"]
      ]
    },
    problemTypes: [
      {
        id: "5.1",
        title: "Dạng 5.1: Kiểm định giá trị trung bình μ (1 mẫu)",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Xuất hiện hầu hết trong các đề thi thống kê",
        recognition: "Cho bảng/dãy số liệu hoặc x̄, s; yêu cầu kiểm định tuyên bố về trung bình μ_0 (có đúng không, có tăng/giảm không).",
        steps: [
          "Bước 1: Đọc kỹ câu hỏi để đặt đúng đối thuyết K: hai phía (!=), phía phải (>), hay phía trái (<).",
          "Bước 2: Tính x̄, s (nếu chưa cho) và chọn thống kê chuẩn N(0,1) (n >= 30 hoặc biết σ) hoặc Student t(n-1) (n < 30, chưa biết σ).",
          "Bước 3: Xác định miền bác bỏ W theo mức ý nghĩa α.",
          "Bước 4: So sánh t_qs với giá trị tới hạn và kết luận theo đúng ngữ cảnh bài toán."
        ],
        pitfalls: [
          "⚠️ Đặt nhầm đối thuyết 2 phía thành 1 phía (hoặc ngược lại): từ khóa 'tăng lên' -> K: μ > μ_0 (1 phía phải); 'có chính xác không / có bị lệch không' -> K: μ != μ_0 (2 phía).",
          "⚠️ Với mẫu nhỏ n < 30 chưa biết σ, quên dùng phân vị Student t(n-1, α/2) mà lại dùng 1,96!"
        ],
        exercises: [
          {
            id: "bt-5-1",
            source: "Bài tập 1 – Chương 5 (tr. 319)",
            title: "Kiểm định tuổi thọ bóng đèn (n = 40, hai phía)",
            statement: R`Một nhà máy sản xuất bóng đèn tuyên bố tuổi thọ trung bình là $\mu_0 = 1000$ giờ. Lấy mẫu ngẫu nhiên $n = 40$ bóng đèn, thu được bảng:<br><table class="data-table center"><tr><th>Khoảng (giờ)</th><td>920–960</td><td>960–1000</td><td>1000–1040</td><td>1040–1080</td></tr><tr><th>Trung điểm $x_i$</th><td>940</td><td>980</td><td>1020</td><td>1060</td></tr><tr><th>Tần số $n_i$</th><td>6</td><td>14</td><td>12</td><td>8</td></tr></table>Kiểm định xem tuyên bố của nhà máy có chính xác không với $\alpha = 0{,}05$.`,
            hint: R`Đây là kiểm định 2 phía ($K: \mu \neq 1000$) với $n = 40 \ge 30$.`,
            solutionSteps: [
              {
                title: "Bước 1: Giả thuyết & Đặc trưng mẫu",
                body: R`Đặt $\begin{cases} H: \mu = 1000 \\ K: \mu \neq 1000 \end{cases}$ (kiểm định 2 phía, $\alpha = 0{,}05$).<br>Từ bảng tần số ($n=40$): $\overline{x} = \dfrac{6(940)+14(980)+12(1020)+8(1060)}{40} = 1002$ giờ; &nbsp; $s \approx 39{,}4319$ giờ.`
              },
              {
                title: "Bước 2: Thống kê kiểm định & Miền bác bỏ",
                body: R`Vì $n = 40 \ge 30$, chọn thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim N(0,1)$.<br>Miền bác bỏ $W = \{|t| > u_{0{,}025} = 1{,}96\}$.`
              },
              {
                title: "Bước 3: Tính giá trị quan sát & Kết luận",
                body: R`$$t_{\text{qs}} = \frac{1002 - 1000}{39{,}4319/\sqrt{40}} \approx 0{,}3208.$$
Vì $|t_{\text{qs}}| = 0{,}3208 \le 1{,}96$ ($t_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. Ở mức ý nghĩa $5\%$, tuyên bố của nhà máy là đáng tin cậy.`
              }
            ],
            finalAnswer: R`$t_{\text{qs}} \approx 0{,}3208$, $|t_{\text{qs}}| \le 1{,}96 \implies$ Chấp nhận $H$ (tuyên bố $1000$ giờ đáng tin cậy).`
          },
          {
            id: "bt-5-2",
            source: "Bài tập 2 – Chương 5 (tr. 319–320)",
            title: "Kiểm định cường độ nén xi măng (n = 36, phía phải)",
            statement: R`Công ty xi măng cho rằng cường độ nén trung bình đạt $\mu_0 = 50\text{ MPa}$. Để đánh giá xem quy trình mới có giúp <b>tăng</b> cường độ trung bình hay không, lấy mẫu $n = 36$:<br><table class="data-table center"><tr><th>Khoảng (MPa)</th><td>45–48</td><td>48–51</td><td>51–54</td><td>54–57</td></tr><tr><th>Trung điểm $x_i$</th><td>46,5</td><td>49,5</td><td>52,5</td><td>55,5</td></tr><tr><th>Tần số $n_i$</th><td>5</td><td>9</td><td>13</td><td>9</td></tr></table>Kiểm định với mức ý nghĩa $\alpha = 0{,}05$.`,
            hint: R`Từ khóa 'tăng cường độ trung bình' $\implies$ kiểm định phía phải $K: \mu > 50$, dùng $u_{0{,}05} = 1{,}645$ (hoặc $1{,}65$).`,
            solutionSteps: [
              {
                title: "Bước 1: Giả thuyết & Đặc trưng mẫu",
                body: R`Đặt $\begin{cases} H: \mu = 50 \\ K: \mu > 50 \end{cases}$ (phía phải, $\alpha = 0{,}05$).<br>Tính từ bảng ($n=36$): $\overline{x} \approx 51{,}6667\text{ MPa}$, $s \approx 3{,}0095\text{ MPa}$.`
              },
              {
                title: "Bước 2 & 3: Thống kê, Miền bác bỏ & Kết luận",
                body: R`Miền bác bỏ $W = \{t > u_{0{,}05} = 1{,}645\}$.<br>$$t_{\text{qs}} = \frac{51{,}6667 - 50}{3{,}0095/\sqrt{36}} \approx 3{,}3228.$$
Vì $t_{\text{qs}} = 3{,}3228 > 1{,}645$ nên <b>bác bỏ $H$, chấp nhận $K$</b>. Quy trình mới thực sự làm tăng cường độ nén trung bình.`
              }
            ],
            finalAnswer: R`$t_{\text{qs}} \approx 3{,}3228 > 1{,}645 \implies$ Bác bỏ $H$, quy trình mới có làm tăng cường độ trung bình.`
          },
          {
            id: "bt-5-4",
            source: "Bài tập 4 – Chương 5 (tr. 323)",
            title: "Kiểm định tuổi thọ pin với mẫu nhỏ (n = 6, Student)",
            statement: R`Công ty pin tuyên bố tuổi thọ trung bình $21{,}5$ giờ. Kiểm tra $n = 6$ chiếc pin thu được số liệu: $19,\ 18,\ 22,\ 20,\ 16,\ 25$ (giờ). Kết quả này có xác nhận quảng cáo của công ty là đúng không với $\alpha = 0{,}05$?`,
            hint: R`Mẫu nhỏ $n = 6 < 30$ chưa biết $\sigma \implies$ dùng phân phối Student $t(5;\ 0{,}025) = 2{,}571$.`,
            solutionSteps: [
              {
                title: "Bước 1: Đặt giả thuyết & Tính x̄, s",
                body: R`Đặt $\begin{cases} H: \mu = 21{,}5 \\ K: \mu \neq 21{,}5 \end{cases}$ (2 phía, $\alpha = 0{,}05$).<br>Từ $6$ số liệu: $\overline{x} = \dfrac{19+18+22+20+16+25}{6} = 20{,}0$ giờ.<br>$s^2 = \dfrac{(-1)^2+(-2)^2+2^2+0^2+(-4)^2+5^2}{5} = \dfrac{50}{5} = 10 \implies s = \sqrt{10} \approx 3{,}1623$.`
              },
              {
                title: "Bước 2 & 3: Kiểm định t(5)",
                body: R`Thống kê $t = \dfrac{\overline{x}-\mu_0}{s/\sqrt{n}} \sim t(5)$. Tra Bảng 4: $t(5;\ 0{,}025) = 2{,}571$.<br>Miền bác bỏ $W = \{|t| > 2{,}571\}$.<br>$$t_{\text{qs}} = \frac{20{,}0 - 21{,}5}{\sqrt{10}/\sqrt{6}} \approx -1{,}1619.$$
Vì $|t_{\text{qs}}| = 1{,}1619 \le 2{,}571$ nên <b>chấp nhận $H$</b>: chưa đủ bằng chứng bác bỏ quảng cáo $21{,}5$ giờ.`
              }
            ],
            finalAnswer: R`$t_{\text{qs}} \approx -1{,}1619$, $|t_{\text{qs}}| \le 2{,}571 \implies$ Chấp nhận $H$ (quảng cáo có thể chấp nhận ở mức $\alpha=5\%$).`
          }
        ]
      },
      {
        id: "5.2",
        title: "Dạng 5.2: Kiểm định tỷ lệ p (1 mẫu)",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Rất hay ra trong bài toán điều tra dư luận, tỷ lệ phế phẩm",
        recognition: "Kiểm định tỷ lệ thực tế p có bằng p_0 (hoặc lớn hơn / nhỏ hơn p_0) dựa trên k/n phần tử mẫu.",
        steps: [
          "Bước 1: Tính f = k/n, kiểm tra np_0 >= 5 và n(1-p_0) >= 5.",
          "Bước 2: Đặt H: p = p_0 và đúng đối thuyết K.",
          "Bước 3: Tính t = (f - p_0) / sqrt(p_0(1-p_0)/n) và so sánh với u_{α/2} hoặc ±u_α."
        ],
        pitfalls: [
          "⚠️ Mẫu số của t là sqrt(p_0(1-p_0)/n) dùng p_0, KHÔNG dùng f!"
        ],
        exercises: [
          {
            id: "bt-5-8",
            source: "Bài tập 8 – Chương 5 (tr. 327)",
            title: "Kiểm định tỷ lệ sinh con trai (2 phía)",
            statement: R`Giả sử xác suất sinh con trai là $p_0 = \dfrac{1}{2}$. Quan sát $10$ gia đình có $43$ người con, trong đó có $18$ người con trai. Với mức ý nghĩa $\alpha = 5\%$, hỏi có sự lệch quy luật hay không?`,
            hint: R`Đây là kiểm định 2 phía $K: p \neq 0{,}5$ với $n = 43$, $f = 18/43$.`,
            solutionSteps: [
              {
                title: "Bước 1 & 2: Đặt giả thuyết & Kiểm tra điều kiện",
                body: R`Đặt $\begin{cases} H: p = 0{,}5 \\ K: p \neq 0{,}5 \end{cases}$ ($\alpha = 0{,}05 \implies u_{0{,}025} = 1{,}96$).<br>Kiểm tra $np_0 = 21{,}5 \ge 5$, $n(1-p_0) = 21{,}5 \ge 5$ (đạt). Tỷ lệ mẫu $f = \dfrac{18}{43} \approx 0{,}4186$.`
              },
              {
                title: "Bước 3: Thống kê & Kết luận",
                body: R`$$t_{\text{qs}} = \frac{\frac{18}{43} - 0{,}5}{\sqrt{\frac{0{,}5 \cdot 0{,}5}{43}}} \approx -1{,}0675.$$
Vì $|t_{\text{qs}}| = 1{,}0675 \le 1{,}96$ nên <b>chấp nhận $H$</b>: chưa thấy sự lệch quy luật với mức ý nghĩa $5\%$.`
              }
            ],
            finalAnswer: R`$t_{\text{qs}} \approx -1{,}0675$, $|t_{\text{qs}}| \le 1{,}96 \implies$ Không có sự lệch quy luật.`
          },
          {
            id: "bt-5-9",
            source: "Bài tập 9 – Chương 5 (tr. 327)",
            title: "Kiểm tra tuyên bố tỷ lệ cử tri ủng hộ (1 phía trái)",
            statement: R`Một Đảng chính trị tuyên bố có $45\%$ cử tri bỏ phiếu ủng hộ ông A. Thăm dò $n = 200$ cử tri thấy $80$ cử tri ủng hộ ông A. Với $\alpha = 5\%$, hãy kiểm tra xem dự đoán trên có <b>quá</b> so với thực tế không?`,
            hint: R`'Dự đoán $45\%$ có quá (cao hơn) so với thực tế không?' nghĩa là nghi ngờ tỷ lệ thực $p < 0{,}45$ (kiểm định phía trái).`,
            solutionSteps: [
              {
                title: "Bước 1 & 2: Đặt giả thuyết & Miền bác bỏ",
                body: R`Đặt $\begin{cases} H: p = 0{,}45 \\ K: p < 0{,}45 \end{cases}$ (phía trái, $\alpha = 0{,}05 \implies -u_{0{,}05} = -1{,}645$).<br>Miền bác bỏ $W = \{t < -1{,}645\}$.`
              },
              {
                title: "Bước 3: Thống kê & Kết luận",
                body: R`Tỷ lệ mẫu $f = \dfrac{80}{200} = 0{,}40$.
$$t_{\text{qs}} = \frac{0{,}40 - 0{,}45}{\sqrt{\frac{0{,}45 \cdot 0{,}55}{200}}} = \frac{-0{,}05}{0{,}035178} \approx -1{,}4213.$$
Vì $t_{\text{qs}} = -1{,}4213 \ge -1{,}645$ ($t_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: chưa đủ cơ sở cho rằng dự đoán $45\%$ là quá cao so với thực tế.`
              }
            ],
            finalAnswer: R`$t_{\text{qs}} \approx -1{,}4213 \ge -1{,}645 \implies$ Chấp nhận $H$ (dự đoán $45\%$ chưa thể coi là quá cao).`
          }
        ]
      },
      {
        id: "5.3",
        title: "Dạng 5.3: Kiểm định phương sai σ²",
        priority: "important",
        priorityLabel: "Cần chú ý",
        frequency: "Hay kiểm tra độ đồng đều / ổn định chất lượng",
        recognition: "Kiểm định phương sai σ² = σ_0²; phân biệt đã cho sẵn μ_0 hay chưa biết μ.",
        steps: [
          "Bước 1: Kiểm tra đề cho phương sai σ_0² hay độ lệch chuẩn σ_0 (nếu cho độ lệch chuẩn phải bình phương lên!).",
          "Bước 2: Chọn thống kê χ² = (n-1)s²/σ_0² (bậc n-1, chưa biết μ) hoặc ∑(x_i - μ_0)²/σ_0² (bậc n, đã biết μ_0).",
          "Bước 3: Tra Bảng 5 theo đúng bậc tự do và đối thuyết 2 phía / 1 phía."
        ],
        pitfalls: [
          "⚠️ Đề cho độ lệch chuẩn mẫu s = 0,25 nhưng lại quên bình phương s² = 0,0625 khi thay vào công thức (Bài tập 10)."
        ],
        exercises: [
          {
            id: "bt-5-10",
            source: "Bài tập 10 – Chương 5 (tr. 333)",
            title: "Kiểm định phương sai lợi nhuận (chưa biết μ)",
            statement: R`Một nhà kinh tế cho rằng phương sai (độ biến động) tỷ suất lợi nhuận các doanh nghiệp ngành công nghệ bằng $0{,}04$. Lấy mẫu $n = 10$ doanh nghiệp, tính được độ lệch chuẩn mẫu $s = 0{,}25$. Với $\alpha = 0{,}05$, hãy kiểm định xem phương sai thực tế có khác giá trị công bố không.`,
            hint: R`Chú ý đề cho $\sigma_0^2 = 0{,}04$ và $s = 0{,}25 \implies s^2 = 0{,}0625$. Bậc tự do $n - 1 = 9$.`,
            solutionSteps: [
              {
                title: "Bước 1 & 2: Giả thuyết & Miền bác bỏ",
                body: R`Đặt $\begin{cases} H: \sigma^2 = 0{,}04 \\ K: \sigma^2 \neq 0{,}04 \end{cases}$ (chưa biết $\mu$, bậc tự do $9$, $\alpha = 0{,}05$).<br>Tra Bảng 5: $\chi^2(9;\ 0{,}975) = 2{,}7004$, $\chi^2(9;\ 0{,}025) = 19{,}0228$.<br>Chấp nhận $H$ khi $2{,}7004 \le \chi^2 \le 19{,}0228$.`
              },
              {
                title: "Bước 3: Tính thống kê & Kết luận",
                body: R`$$\chi^2_{\text{qs}} = \frac{(n-1)s^2}{\sigma_0^2} = \frac{9 \cdot (0{,}25)^2}{0{,}04} = \frac{0{,}5625}{0{,}04} = 14{,}0625.$$
Vì $2{,}7004 \le 14{,}0625 \le 19{,}0228$ nên <b>chấp nhận $H$</b>: chưa đủ cơ sở cho rằng phương sai khác $0{,}04$.`
              }
            ],
            finalAnswer: R`$\chi^2_{\text{qs}} = 14{,}0625 \in [2{,}7004;\ 19{,}0228] \implies$ Chấp nhận $H$.`
          },
          {
            id: "bt-5-13",
            source: "Bài tập 13 – Chương 5 (tr. 334)",
            title: "Kiểm định phương sai kích thước linh kiện (đã biết μ₀ = 50 mm)",
            statement: R`Một nhà máy cho rằng kích thước sản phẩm dao động quanh $\mu_0 = 50\text{ mm}$ với phương sai $\sigma_0^2 = 0{,}25$. Lấy mẫu $n = 14$ sản phẩm, đo được: $50{,}1;\ 49{,}9;\ 49{,}8;\ 50{,}3;\ 50{,}2;\ 49{,}7;\ 50{,}0;\ 50{,}4;\ 49{,}9;\ 50{,}1;\ 50{,}2;\ 49{,}8;\ 49{,}9;\ 50{,}1$. Với $\alpha = 0{,}05$, kiểm định xem phương sai thực tế có khác công bố không.`,
            hint: R`Đã biết $\mu_0 = 50$ nên dùng $\chi^2 = \sum (x_i - 50)^2 / 0{,}25$ với bậc tự do $n = 14$.`,
            solutionSteps: [
              {
                title: "Bước 1 & 2: Tổng bình phương sai lệch & Miền bác bỏ",
                body: R`Đặt $\begin{cases} H: \sigma^2 = 0{,}25 \\ K: \sigma^2 \neq 0{,}25 \end{cases}$ ($\mu_0 = 50$ đã biết, bậc tự do $n = 14$).<br>Tính $\sum_{i=1}^{14}(x_i - 50)^2 = 0{,}1^2+(-0{,}1)^2+\dots+0{,}1^2 = 0{,}56$.<br>Tra Bảng 5 với $\nu = 14$: $\chi^2(14;\ 0{,}975) = 5{,}6287$, $\chi^2(14;\ 0{,}025) = 26{,}1189$.`
              },
              {
                title: "Bước 3: Tính thống kê & Kết luận",
                body: R`$$\chi^2_{\text{qs}} = \frac{0{,}56}{0{,}25} = 2{,}24.$$
Vì $\chi^2_{\text{qs}} = 2{,}24 < 5{,}6287$ nên <b>bác bỏ $H$, chấp nhận $K$</b>: phương sai thực tế khác (nhỏ hơn rõ rệt so với) $0{,}25$.`
              }
            ],
            finalAnswer: R`$\chi^2_{\text{qs}} = 2{,}24 < 5{,}6287 \implies$ Bác bỏ $H$, phương sai thực tế khác $0{,}25$.`
          }
        ]
      },
      {
        id: "5.4",
        title: "Dạng 5.4: Kiểm định χ² về tính độc lập",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Gần như chắc chắn có trong đề thi cuối kỳ",
        recognition: "Cho bảng chéo r hàng × k cột đếm số người/sản phẩm theo 2 tiêu chí định tính; hỏi 2 tiêu chí có độc lập / liên hệ / phụ thuộc nhau không.",
        steps: [
          "Bước 1: Đặt H: Hai tiêu chí độc lập; K: Hai tiêu chí không độc lập (có liên hệ).",
          "Bước 2: Tính tổng các hàng n_i, tổng các cột m_j và tổng mẫu n.",
          "Bước 3: Tính χ² = n(∑∑ n_{ij}² / (n_i m_j) - 1) (hoặc ∑(n_{ij} - E_{ij})² / E_{ij} với E_{ij} = n_i m_j / n).",
          "Bước 4: So sánh với χ²((r-1)(k-1), α): nếu lớn hơn thì bác bỏ H."
        ],
        pitfalls: [
          "⚠️ Đếm nhầm bậc tự do (r-1)(k-1) do tính cả hàng 'Tổng' và cột 'Tổng' vào r, k!",
          "⚠️ Trong công thức rút gọn χ² = n(∑ n_{ij}²/(n_i m_j) - 1), quên trừ 1 hoặc quên nhân n ở ngoài ngoặc."
        ],
        exercises: [
          {
            id: "bt-5-18",
            source: "Bài tập 18 – Chương 5 (tr. 339)",
            title: "Trình độ học vấn và Mức thu nhập (Bảng 3×3)",
            statement: R`Điều tra $300$ nhân viên về trình độ học vấn ($A$) và mức thu nhập ($B$):<br><table class="data-table center"><tr><th>$A \backslash B$</th><th>Dưới 10 triệu</th><th>10–20 triệu</th><th>Trên 20 triệu</th><th>Tổng</th></tr><tr><td><b>Trung cấp</b></td><td>40</td><td>30</td><td>10</td><td>80</td></tr><tr><td><b>Cao đẳng</b></td><td>25</td><td>45</td><td>30</td><td>100</td></tr><tr><td><b>Đại học</b></td><td>15</td><td>50</td><td>55</td><td>120</td></tr><tr><td><b>Tổng</b></td><td>80</td><td>125</td><td>95</td><td>300</td></tr></table>Với $\alpha = 5\%$, kiểm định xem trình độ học vấn và mức thu nhập có độc lập với nhau không.`,
            hint: R`Bảng $3\times 3$ nên bậc tự do là $(3-1)(3-1) = 4$. Tra Bảng 5 được $\chi^2(4;\ 0{,}05) = 9{,}4877$.`,
            solutionSteps: [
              {
                title: "Bước 1 & 2: Giả thuyết & Giá trị tới hạn",
                body: R`Đặt $H$: Trình độ học vấn và thu nhập độc lập; $K$: Không độc lập.<br>Bậc tự do $\nu = (3-1)(3-1) = 4$. Với $\alpha = 0{,}05 \implies \chi^2(4;\ 0{,}05) = 9{,}4877$.`
              },
              {
                title: "Bước 3: Tính thống kê χ²",
                body: R`Áp dụng công thức giáo trình:
$$\sum_{i,j} \frac{n_{ij}^2}{n_i m_j} = \frac{40^2}{80\cdot 80} + \frac{30^2}{80\cdot 125} + \frac{10^2}{80\cdot 95} + \frac{25^2}{100\cdot 80} + \frac{45^2}{100\cdot 125} + \frac{30^2}{100\cdot 95} + \frac{15^2}{120\cdot 80} + \frac{50^2}{120\cdot 125} + \frac{55^2}{120\cdot 95} \approx 1{,}14347$$
$$\chi^2_{\text{qs}} = 300\,(1{,}143475 - 1) \approx 43{,}0424.$$
Vì $\chi^2_{\text{qs}} = 43{,}0424 > 9{,}4877$ nên <b>bác bỏ $H$, chấp nhận $K$</b>: trình độ học vấn và thu nhập có mối liên hệ chặt chẽ.`
              }
            ],
            finalAnswer: R`$\chi^2_{\text{qs}} \approx 43{,}0424 > 9{,}4877 \implies$ Bác bỏ $H$, học vấn và thu nhập phụ thuộc nhau.`
          },
          {
            id: "bt-5-21",
            source: "Bài tập 21 – Chương 5 (tr. 340)",
            title: "Giới tính và Tình trạng bệnh tim (Bảng 2×2)",
            statement: R`Dữ liệu thu thập trên $400$ người về giới tính ($A$) và bệnh tim ($B$):<br><table class="data-table center"><tr><th>$A \backslash B$</th><th>Mắc bệnh tim</th><th>Không mắc</th><th>Tổng</th></tr><tr><td><b>Nam</b></td><td>90</td><td>110</td><td>200</td></tr><tr><td><b>Nữ</b></td><td>50</td><td>150</td><td>200</td></tr><tr><td><b>Tổng</b></td><td>140</td><td>260</td><td>400</td></tr></table>Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem giới tính và bệnh tim có độc lập không.`,
            hint: R`Bảng $2\times 2$ có bậc tự do $(2-1)(2-1) = 1$, $\chi^2(1;\ 0{,}05) = 3{,}8415$.`,
            solutionSteps: [
              {
                title: "Bước 1 & 2: Giả thuyết & Miền bác bỏ",
                body: R`Đặt $H$: Giới tính và bệnh tim độc lập; $K$: Không độc lập.<br>Bậc tự do $\nu = (2-1)(2-1) = 1$, $\chi^2(1;\ 0{,}05) = 3{,}8415$.`
              },
              {
                title: "Bước 3: Tính χ²",
                body: R`Tần số kỳ vọng: Nam/Nữ mắc bệnh đều là $\dfrac{200\cdot 140}{400} = 70$; Nam/Nữ không mắc là $\dfrac{200\cdot 260}{400} = 130$.<br>$$\chi^2_{\text{qs}} = \frac{(90-70)^2}{70} + \frac{(110-130)^2}{130} + \frac{(50-70)^2}{70} + \frac{(150-130)^2}{130} = \frac{800}{70} + \frac{800}{130} \approx 17{,}5824.$$
Vì $17{,}5824 > 3{,}8415$ nên <b>bác bỏ $H$</b>: giới tính và tình trạng mắc bệnh tim có liên hệ với nhau.`
              }
            ],
            finalAnswer: R`$\chi^2_{\text{qs}} \approx 17{,}5824 > 3{,}8415 \implies$ Bác bỏ $H$ (có mối liên hệ giữa giới tính và bệnh tim).`
          }
        ]
      },
      {
        id: "5.5",
        title: "Dạng 5.5: Kiểm định χ² về luật phân phối (Goodness-of-fit)",
        priority: "important",
        priorityLabel: "Cần chú ý",
        frequency: "Hay gặp ở dạng tỷ lệ chuẩn hoặc phân phối Poisson/Chuẩn",
        recognition: "Kiểm định mẫu số liệu có tuân theo tỷ lệ lý thuyết cho trước hoặc quy luật Poisson / Chuẩn / Đều không.",
        steps: [
          "Bước 1: Tính xác suất lý thuyết p_i cho từng nhóm (nếu chưa có tham số thì ước lượng từ mẫu, ví dụ λ̂ = x̄ cho Poisson, đếm số tham số đã ước lượng r).",
          "Bước 2: Tính E_i = n p_i; gộp nhóm nếu có E_i < 5 (số nhóm sau gộp là k).",
          "Bước 3: Tính χ² = ∑ (n_i - E_i)² / E_i và so sánh với χ²(k - r - 1, α)."
        ],
        pitfalls: [
          "⚠️ Quên trừ r (số tham số phải ước lượng từ mẫu) trong bậc tự do k - r - 1! Với tỷ lệ cho trước r = 0; với Poisson ước lượng λ thì r = 1; với Chuẩn ước lượng (μ, σ) thì r = 2.",
          "⚠️ Ở nhóm cuối '>= 6' của phân phối Poisson, $p_{\\ge 6} = 1 - \\sum_{i=0}^5 p_i$ (để tổng $p_i$ đúng bằng $1$!)."
        ],
        exercises: [
          {
            id: "bt-5-25",
            source: "Bài tập 25 – Chương 5 (tr. 345)",
            title: "Kiểm định số vụ tai nạn tuân theo phân phối Poisson",
            statement: R`Ghi nhận số vụ tai nạn xe hơi hàng tháng trong $n = 120$ tháng:<br><table class="data-table center"><tr><th>Số vụ $x_i$</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>$\ge 6$</td></tr><tr><th>Số tháng $n_i$</th><td>5</td><td>15</td><td>28</td><td>32</td><td>20</td><td>12</td><td>8</td></tr></table>Kiểm tra xem số vụ tai nạn có tuân theo phân phối Poisson không với $\alpha = 5\%$.`,
            hint: R`Ước lượng $\hat{\lambda} = \overline{x}$ từ bảng mẫu (lấy đại diện $6$ cho nhóm $\ge 6$) $\implies r = 1$ tham số ước lượng, bậc tự do $7 - 1 - 1 = 5$.`,
            solutionSteps: [
              {
                title: "Bước 1: Ước lượng λ̂ và tính xác suất lý thuyết",
                body: R`Đặt $H$: Số vụ tai nạn tuân theo phân phối Poisson; $K$: Không tuân theo.<br>Ước lượng tham số: $\hat{\lambda} = \overline{x} = \dfrac{0(5)+1(15)+2(28)+3(32)+4(20)+5(12)+6(8)}{120} = \dfrac{355}{120} \approx 2{,}9583$.<br>Tính $p_i = \dfrac{e^{-\hat{\lambda}}\hat{\lambda}^i}{i!}$ và $E_i = 120\,p_i$ (với $p_{\ge 6} = 1 - \sum_{i=0}^5 p_i$):<br>- $E_0 = 6{,}229;\ E_1 = 18{,}426;\ E_2 = 27{,}256;\ E_3 = 26{,}877;\ E_4 = 19{,}878;\ E_5 = 11{,}761;\ E_{\ge 6} = 9{,}573$.<br>Mọi $E_i \ge 6{,}229 > 5$ nên giữ nguyên $k = 7$ nhóm.`
              },
              {
                title: "Bước 2 & 3: Tính χ² và kết luận",
                body: R`Bậc tự do $\nu = k - r - 1 = 7 - 1 - 1 = 5$. Tra Bảng 5: $\chi^2(5;\ 0{,}05) = 11{,}0705$.<br>$$\chi^2_{\text{qs}} = \sum_{i=1}^7 \frac{(n_i - E_i)^2}{E_i} = \frac{(5-6{,}229)^2}{6{,}229} + \frac{(15-18{,}426)^2}{18{,}426} + \dots + \frac{(8-9{,}573)^2}{9{,}573} \approx 2{,}1403.$$
Vì $\chi^2_{\text{qs}} = 2{,}1403 \le 11{,}0705$ nên <b>chấp nhận $H$</b>: số vụ tai nạn phù hợp với phân phối Poisson.`
              }
            ],
            finalAnswer: R`$\hat{\lambda} \approx 2{,}9583$; $\chi^2_{\text{qs}} \approx 2{,}1403 \le 11{,}0705 \implies$ Chấp nhận $H$ (phù hợp phân phối Poisson).`
          },
          {
            id: "bt-5-69",
            source: "Bài tập 69 – Chương 5 (tr. 375–376)",
            title: "Kiểm định tỷ lệ gạo xuất khẩu 90% – 6% – 4%",
            statement: R`Theo tiêu chuẩn gạo xuất khẩu, tỷ lệ quy định là: Hạt nguyên $90\%$, Hạt vỡ $6\%$, Hạt tấm $4\%$. Kiểm tra $1000$ hạt gạo của một lô hàng thu được: $880$ hạt nguyên, $60$ hạt vỡ, $60$ hạt tấm. Với $\alpha = 5\%$, kiểm định xem lô gạo có tuân theo tỷ lệ chuẩn không.`,
            hint: R`Các tỷ lệ $p_1=0{,}90,\ p_2=0{,}06,\ p_3=0{,}04$ đã cho sẵn nên $r = 0$, bậc tự do $3 - 0 - 1 = 2$.`,
            solutionSteps: [
              {
                title: "Bước 1 & 2: Tần số kỳ vọng & Miền bác bỏ",
                body: R`Đặt $H$: Lô gạo tuân theo tỷ lệ $0{,}90 : 0{,}06 : 0{,}04$; $K$: Không tuân theo.<br>Tần số kỳ vọng ($n=1000$): $E_1 = 900$, $E_2 = 60$, $E_3 = 40$.<br>Bậc tự do $\nu = 3 - 0 - 1 = 2 \implies \chi^2(2;\ 0{,}05) = 5{,}9915$.`
              },
              {
                title: "Bước 3: Tính χ² và Kết luận",
                body: R`$$\chi^2_{\text{qs}} = \frac{(880 - 900)^2}{900} + \frac{(60 - 60)^2}{60} + \frac{(60 - 40)^2}{40} = \frac{400}{900} + 0 + \frac{400}{40} = 0{,}4444 + 10 = 10{,}4444.$$
Vì $10{,}4444 > 5{,}9915$ nên <b>bác bỏ $H$</b>: lô gạo không đạt tỷ lệ chuẩn xuất khẩu.`
              }
            ],
            finalAnswer: R`$\chi^2_{\text{qs}} \approx 10{,}4444 > 5{,}9915 \implies$ Bác bỏ $H$ (không tuân theo tỷ lệ chuẩn).`
          }
        ]
      },
      {
        id: "5.6",
        title: "Dạng 5.6: Bài toán so sánh 2 tổng thể (2 trung bình & 2 tỷ lệ)",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Rất hay ra trong phần kiểm định nâng cao của đề thi",
        recognition: "Có 2 mẫu độc lập từ 2 nhóm/nhà máy/phương pháp; hỏi điểm trung bình hoặc tỷ lệ của hai nhóm có khác nhau / nhóm nào cao hơn không.",
        steps: [
          "Bước 1: Đặt H: μ_1 = μ_2 (hoặc p_1 = p_2) và xác định đúng chiều đối thuyết K (phải kiểm tra thứ tự mẫu 1 trừ mẫu 2!).",
          "Bước 2: Với so sánh 2 trung bình: kiểm tra n_1, n_2 >= 30 (dùng chuẩn tắc) hay mẫu nhỏ (dùng Student gộp nếu σ_1=σ_2, hoặc Welch nếu σ_1 != σ_2).",
          "Bước 3: Với so sánh 2 tỷ lệ: bắt buộc tính tỷ lệ gộp f = (k_1+k_2)/(n_1+n_2) trước khi tính t."
        ],
        pitfalls: [
          "⚠️ Đảo dấu đối thuyết khi đặt nhóm 1 và nhóm 2: ví dụ hỏi 'phương pháp 2 có tăng điểm không' tức là μ_2 > μ_1 <=> μ_1 - μ_2 < 0 (phía TRÁI cho thống kê x̄ - ȳ!).",
          "⚠️ So sánh 2 tỷ lệ nhưng lại dùng f_1(1-f_1)/n_1 + f_2(1-f_2)/n_2 thay vì f(1-f)(1/n_1 + 1/n_2)."
        ],
        exercises: [
          {
            id: "bt-5-34",
            source: "Bài tập 34 – Chương 5 (tr. 358)",
            title: "So sánh 2 phương pháp luyện tiếng Anh (mẫu lớn, 1 phía)",
            statement: R`Nhóm 1 ($n_1 = 30$) có điểm trung bình $\overline{x} = 78$, $s_1 = 10$. Nhóm 2 ($n_2 = 35$) có $\overline{y} = 83$, $s_2 = 9$. Với mức ý nghĩa $\alpha = 1\%$, kiểm định xem phương pháp $2$ có giúp tăng điểm trung bình không.`,
            hint: R`Phương pháp 2 tăng điểm $\iff \mu_2 > \mu_1 \iff \mu_1 < \mu_2$. Với thống kê $t = \overline{x}-\overline{y}$ thì đây là kiểm định phía trái ($t < -u_{0{,}01} = -2{,}33$).`,
            solutionSteps: [
              {
                title: "Bước 1 & 2: Giả thuyết & Miền bác bỏ",
                body: R`Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 < \mu_2 \end{cases}$ ($\alpha = 0{,}01$). Do $n_1, n_2 \ge 30$, dùng $t \sim N(0,1)$.<br>Miền bác bỏ $W = \{t < -u_{0{,}01} = -2{,}33\}$.`
              },
              {
                title: "Bước 3: Tính toán & Kết luận",
                body: R`$$t_{\text{qs}} = \frac{78 - 83}{\sqrt{\frac{10^2}{30} + \frac{9^2}{35}}} = \frac{-5}{\sqrt{3{,}3333 + 2{,}3143}} = \frac{-5}{2{,}3765} \approx -2{,}1040.$$
Vì $t_{\text{qs}} = -2{,}1040 \ge -2{,}33$ nên <b>chấp nhận $H$</b>: ở mức ý nghĩa $1\%$, chưa đủ cơ sở kết luận phương pháp $2$ tăng điểm trung bình.`
              }
            ],
            finalAnswer: R`$t_{\text{qs}} \approx -2{,}1040 \ge -2{,}33 \implies$ Chấp nhận $H$ ở mức $\alpha = 1\%$.`
          },
          {
            id: "bt-5-36",
            source: "Bài tập 36 – Chương 5 (tr. 359)",
            title: "So sánh tuổi thọ pin 2 nhà máy (mẫu nhỏ, σ₁ ≠ σ₂ — Welch)",
            statement: R`Mẫu $16$ viên pin nhà máy A có $\overline{x} = 124$ giờ, $s_1 = 8$. Mẫu $25$ viên pin nhà máy B có $\overline{y} = 120$ giờ, $s_2 = 7$. Giả sử phương sai hai tổng thể không bằng nhau. Với $\alpha = 0{,}05$, kiểm định xem hai nhà máy có cùng chất lượng không.`,
            hint: R`Kiểm định Welch 2 phía: tính bậc tự do xấp xỉ $\nu \approx 29$ rồi tra $t(29;\ 0{,}025) = 2{,}045$.`,
            solutionSteps: [
              {
                title: "Bước 1: Giả thuyết & Bậc tự do Welch",
                body: R`Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases}$ ($\alpha = 0{,}05$).<br>Tính $v_1 = \dfrac{s_1^2}{n_1} = \dfrac{64}{16} = 4$, $v_2 = \dfrac{s_2^2}{n_2} = \dfrac{49}{25} = 1{,}96$.<br>Bậc tự do Welch: $\nu = \dfrac{(4 + 1{,}96)^2}{\frac{4^2}{15} + \frac{1{,}96^2}{24}} = \dfrac{35{,}5216}{1{,}0667 + 0{,}1601} \approx 28{,}96 \approx 29$.<br>Tra Bảng 4: $t(29;\ 0{,}025) = 2{,}045$.`
              },
              {
                title: "Bước 2: Thống kê & Kết luận",
                body: R`$$t_{\text{qs}} = \frac{124 - 120}{\sqrt{4 + 1{,}96}} = \frac{4}{\sqrt{5{,}96}} \approx 1{,}6385.$$
Vì $|t_{\text{qs}}| = 1{,}6385 \le 2{,}045$ nên <b>chấp nhận $H$</b>: hai nhà máy có chất lượng (tuổi thọ trung bình) như nhau ở mức $5\%$.`
              }
            ],
            finalAnswer: R`$t_{\text{qs}} \approx 1{,}6385 \le 2{,}045$ ($\nu\approx 29$) $\implies$ Chấp nhận $H$.`
          },
          {
            id: "bt-5-58",
            source: "Bài tập 58 – Chương 5 (tr. 369)",
            title: "So sánh hai tỷ lệ nảy mầm (2 phía)",
            statement: R`Gieo $200$ hạt giống loại I có $150$ hạt nảy mầm; gieo $300$ hạt giống loại II có $210$ hạt nảy mầm. Với $\alpha = 0{,}05$, kiểm định xem tỷ lệ nảy mầm của hai giống cây có như nhau không.`,
            hint: R`Tính tỷ lệ gộp $f = \frac{150+210}{200+300} = 0{,}72$.`,
            solutionSteps: [
              {
                title: "Bước 1 & 2: Giả thuyết & Tỷ lệ gộp",
                body: R`Đặt $\begin{cases} H: p_1 = p_2 \\ K: p_1 \neq p_2 \end{cases}$ ($\alpha = 0{,}05 \implies u_{0{,}025} = 1{,}96$).<br>Ta có $f_1 = \dfrac{150}{200} = 0{,}75$, $f_2 = \dfrac{210}{300} = 0{,}70$, tỷ lệ gộp $f = \dfrac{150+210}{200+300} = \dfrac{360}{500} = 0{,}72$.`
              },
              {
                title: "Bước 3: Tính t & Kết luận",
                body: R`$$t_{\text{qs}} = \frac{0{,}75 - 0{,}70}{\sqrt{0{,}72 \cdot 0{,}28\left(\frac{1}{200}+\frac{1}{300}\right)}} = \frac{0{,}05}{\sqrt{0{,}2016 \cdot \frac{5}{600}}} = \frac{0{,}05}{0{,}040988} \approx 1{,}2199.$$
Vì $|t_{\text{qs}}| = 1{,}2199 \le 1{,}96$ nên <b>chấp nhận $H$</b>: tỷ lệ nảy mầm của hai giống cây không khác biệt có ý nghĩa thống kê.`
              }
            ],
            finalAnswer: R`$t_{\text{qs}} \approx 1{,}2199 \le 1{,}96 \implies$ Chấp nhận $H$ (tỷ lệ nảy mầm như nhau).`
          }
        ]
      }
    ]
  });
})();
