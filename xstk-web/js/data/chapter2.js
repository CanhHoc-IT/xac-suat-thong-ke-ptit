window.XSTK_DATA = window.XSTK_DATA || { chapters: [] };

(function () {
  const R = String.raw;

  window.XSTK_DATA.chapters.push({
    id: 2,
    slug: "chuong-2",
    shortTitle: "Chương 2",
    title: "Biến ngẫu nhiên và hàm phân phối",
    pages: "Trang 56–123 (PDF 59–126)",
    examWeight: "Cực kỳ quan trọng — Chiếm ~25–30% điểm phần Xác suất",
    overview:
      "Chương 2 chuyển từ biến cố sang biến ngẫu nhiên (BNN) rời rạc và liên tục: thiết lập bảng phân phối xác suất, hàm mật độ p(x), hàm phân phối tích lũy F(x), tính các đặc trưng (kỳ vọng, phương sai, mốt, trung vị) và làm chủ 8 phân phối xác suất kinh điển.",
    keyTakeaways: [
      "Luôn kiểm tra điều kiện chuẩn hóa: tổng xác suất = 1 (rời rạc) hoặc tích phân p(x) trên R = 1 (liên tục).",
      "Phân biệt P(X <= x) = F(x) (tích phân từ -∞ đến x) và tính chất không điểm của BNN liên tục: P(X = a) = 0.",
      "Thành thạo hàm của BNN Y = g(X): dùng E[g(X)] = ∫ g(x)p(x)dx thay vì phải tìm lại hàm mật độ của Y.",
      "Cẩn thận quy ước giáo trình: Hàm phân phối chuẩn tắc Φ(x) tích phân từ -∞ đến x; Phân phối mũ Exp(θ) có kỳ vọng θ (tức λ = 1/θ)."
    ],
    sections: [
      {
        code: "2.1",
        title: "Khái niệm biến ngẫu nhiên và hàm phân phối",
        summary: "Phân loại BNN rời rạc & liên tục, bảng phân phối, hàm mật độ p(x) và hàm phân phối F(x).",
        concepts: [
          "BNN rời rạc: tập giá trị hữu hạn hoặc đếm được; mô tả bằng bảng phân phối P(X = x_i) = p_i >= 0, tổng p_i = 1.",
          "BNN liên tục: tập giá trị lấp đầy một hoặc nhiều khoảng trên R; mô tả bằng hàm mật độ p(x) >= 0 với tích phân trên R bằng 1.",
          "Hàm phân phối F(x) = P(X <= x) là hàm không giảm, 0 <= F(x) <= 1, giới hạn ở -∞ bằng 0, ở +∞ bằng 1."
        ],
        formulas: [
          {
            name: "Hàm phân phối F(x) & Liên hệ với hàm mật độ p(x)",
            latex: R`$$F(x) = P(X \le x) = \begin{cases} \sum_{x_i \le x} p_i & \text{(rời rạc)} \\ \int_{-\infty}^{x} p(t)\,dt & \text{(liên tục)} \end{cases}$$
$$p(x) = F'(x) \quad \text{(tại các điểm } F \text{ khả vi)}, \qquad \int_{-\infty}^{+\infty} p(x)\,dx = 1$$`,
            explain: "Với BNN liên tục: P(a <= X <= b) = P(a < X < b) = F(b) - F(a) = ∫_a^b p(x)dx."
          }
        ]
      },
      {
        code: "2.2",
        title: "Các đặc trưng của biến ngẫu nhiên",
        summary: "Kỳ vọng (trung bình), phương sai, độ lệch chuẩn, mốt (Mod) và trung vị (Med).",
        concepts: [
          "Kỳ vọng E[X]: giá trị trung bình theo xác suất (trọng tâm phân phối).",
          "Phương sai D[X] = Var(X) = E[(X - E[X])^2]: đo mức độ phân tán quanh kỳ vọng; độ lệch chuẩn σ = sqrt(D[X]).",
          "Mốt x_mod: giá trị có xác suất lớn nhất (rời rạc) hoặc điểm cực đại của hàm mật độ p(x) (liên tục).",
          "Trung vị m(X): điểm chia phân phối thành 2 nửa 50%–50%, với BNN liên tục giải F(m) = 0,5."
        ],
        formulas: [
          {
            name: "Kỳ vọng E[X] và Kỳ vọng hàm g(X)",
            latex: R`$$E[X] = \begin{cases} \sum_i x_i p_i & \text{(rời rạc)} \\ \int_{-\infty}^{+\infty} x\,p(x)\,dx & \text{(liên tục)} \end{cases}, \qquad E[g(X)] = \begin{cases} \sum_i g(x_i)p_i \\ \int_{-\infty}^{+\infty} g(x)p(x)\,dx \end{cases}$$`,
            explain: "Tính chất tuyến tính: E[aX + b] = aE[X] + b (luôn đúng kể cả khi không độc lập)."
          },
          {
            name: "Phương sai D[X] & Tính chất",
            latex: R`$$D[X] = E[X^2] - (E[X])^2, \qquad \sigma_X = \sqrt{D[X]}$$
$$D[aX + b] = a^2 D[X], \qquad D[X \pm Y] = D[X] + D[Y] \ \text{(khi } X, Y \text{ độc lập)}$$`,
            explain: "Công thức $E[X^2] - (E[X])^2$ giúp tính phương sai nhanh và ít sai số nhất.",
            note: "⚠️ Bẫy: Cộng hay trừ hai BNN độc lập thì phương sai ĐỀU CỘNG: $D[X - Y] = D[X] + D[Y]$ (không phải trừ!)."
          },
          {
            name: "Mốt (Mod) & Trung vị (Med)",
            latex: R`$$x_{\text{mod}} = \arg\max_x p(x) \quad (\text{hoặc } P(X=x_i))$$
$$F(m) = P(X \le m) = 0{,}5 \quad (\text{biến liên tục})$$`,
            explain: "Với biến liên tục trên miền đóng $[a, b]$, $x_{\\text{mod}}$ có thể rơi vào điểm cực trị trong khoảng hoặc ngay tại hai đầu mút $a, b$."
          }
        ]
      },
      {
        code: "2.3",
        title: "Một số phân phối thường gặp (2.3.1 – 2.3.9)",
        summary: "8 quy luật phân phối xác suất quan trọng nhất kèm phép tính gần đúng phân phối nhị thức.",
        concepts: [
          "Nhóm rời rạc: Nhị thức B(n,p), Poisson P(λ), Siêu bội H(N,M,n).",
          "Nhóm liên tục cơ bản: Chuẩn N(μ, σ^2), Đều U[a,b], Mũ Exp(θ).",
          "Nhóm thống kê nền tảng: Khi bình phương χ^2(n) và Student t(n).",
          "Xấp xỉ phân phối nhị thức B(n,p): khi n lớn, p rất nhỏ (np <= 5..10) dùng Poisson P(λ=np); khi np >= 5 và nq >= 5 dùng Chuẩn N(np, npq) theo Định lý Moivre–Laplace."
        ],
        formulas: [
          {
            name: "2.3.1 – 2.3.3: Nhị thức, Poisson, Siêu bội",
            latex: R`$$B(n,p):\ P(X=k)=C_n^k p^k q^{n-k},\quad E[X]=np,\quad D[X]=npq$$
$$P(\lambda):\ P(X=k)=\frac{e^{-\lambda}\lambda^k}{k!},\quad E[X]=\lambda,\quad D[X]=\lambda,\quad \text{Mod}=\lfloor\lambda\rfloor$$
$$H(N,M,n):\quad P(X=k)=\frac{C_M^k C_{N-M}^{n-k}}{C_N^n}$$
$$E[X]=n\frac{M}{N},\qquad D[X]=n\frac{M}{N}\left(1-\frac{M}{N}\right)\frac{N-n}{N-1}$$`,
            explain: "Khi tổng thể N rất lớn so với mẫu n (n/N <= 0,05), siêu bội xấp xỉ tốt bằng nhị thức B(n, M/N)."
          },
          {
            name: "2.3.4: Phân phối chuẩn N(μ, σ²) & Quy tắc 3σ",
            latex: R`$$Z = \frac{X-\mu}{\sigma} \sim N(0,1), \qquad \Phi(x) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{x} e^{-t^2/2}\,dt$$
$$P(a \le X \le b) = \Phi\!\left(\frac{b-\mu}{\sigma}\right) - \Phi\!\left(\frac{a-\mu}{\sigma}\right), \qquad \Phi(-x) = 1 - \Phi(x)$$
$$P(|X-\mu| \le k\sigma) \approx \begin{cases} 0{,}6827 & (k=1) \\ 0{,}9545 & (k=2) \\ 0{,}9973 & (k=3) \end{cases}$$`,
            explain: "Quy tắc $3\\sigma$: hầu như toàn bộ ($99{,}73\\%$) giá trị của biến chuẩn nằm trong đoạn $[\\mu-3\\sigma, \\mu+3\\sigma]$.",
            note: "⚠️ Chú ý ký hiệu: Bảng 3 trong giáo trình (tr. 390) là tích phân từ $-\\infty$ đến $x$ nên $\\Phi(0) = 0{,}5000$ (không phải hàm Laplace $\\varphi_0$ từ $0$ đến $x$)."
          },
          {
            name: "2.3.5 – 2.3.6: Phân phối đều U[a,b] & Phân phối mũ Exp(θ)",
            latex: R`$$U[a,b]:\ p(x)=\frac{1}{b-a}\ (a\le x\le b),\quad E[X]=\frac{a+b}{2},\quad D[X]=\frac{(b-a)^2}{12}$$
$$\text{Exp}(\theta):\ p(x)=\frac{1}{\theta}e^{-x/\theta}\ (x>0),\quad F(x)=1-e^{-x/\theta},\quad E[X]=\theta,\quad D[X]=\theta^2$$`,
            explain: "Phân phối mũ có tính chất không nhớ: P(X > s + t | X > s) = P(X > t) = e^{-t/θ}.",
            note: "⚠️ Cảnh báo quy ước: Giáo trình dùng tham số tỷ lệ ngược θ (kỳ vọng = θ), khác với một số tài liệu dùng λ = 1/θ."
          },
          {
            name: "2.3.7 – 2.3.9: χ²(n), Student t(n) & Xấp xỉ Nhị thức (Poisson / Moivre–Laplace)",
            latex: R`$$\chi^2(n):\ E[Y]=n,\quad D[Y]=2n$$
$$t(n):\ E[T]=0\ (n>1),\quad D[T]=\frac{n}{n-2}\ (n>2)$$
$$\text{Poisson (}n\text{ lớn, }p\text{ nhỏ): } P_n(k) \approx \frac{e^{-\lambda}\lambda^k}{k!}\ (\lambda = np)$$
$$\text{Moivre–Laplace (}np, nq \ge 5\text{): } P(k_1 \le X \le k_2) \approx \Phi\!\left(\frac{k_2 - np}{\sqrt{npq}}\right) - \Phi\!\left(\frac{k_1 - np}{\sqrt{npq}}\right)$$`,
            explain: "Có thể hiệu chỉnh liên tục $\\pm 0{,}5$ ở $k_1 - 0{,}5$ và $k_2 + 0{,}5$ trong Moivre–Laplace để kết quả sát phân phối nhị thức hơn khi $n$ vừa phải."
          }
        ]
      }
    ],
    cheatSheet: {
      title: "Sơ đồ chọn mô hình phân phối Chương 2",
      description: "Đối chiếu nhanh bản chất bài toán để chọn đúng phân phối trong 5 giây.",
      columns: ["Bản chất bài toán", "Phân phối chuẩn xác", "Kỳ vọng / Phương sai"],
      rows: [
        ["Đếm số lần thành công trong n lần độc lập (hoặc lấy có hoàn lại)", "$B(n, p)$", "$np$ / $np(1-p)$"],
        ["Đếm số sự kiện xảy ra trong 1 đơn vị thời gian/diện tích/trang", "$P(\\lambda)$", "$\\lambda$ / $\\lambda$"],
        ["Lấy mẫu KHÔNG hoàn lại n phần tử từ lô N phần tử có M phế phẩm", "$H(N, M, n)$", "$n\\frac{M}{N}$ / $n\\frac{M}{N}(1-\\frac{M}{N})\\frac{N-n}{N-1}$"],
        ["Thời gian chờ / tuổi thọ thiết bị không lão hóa", "$\\text{Exp}(\\theta)$ (theo sách)", "$\\theta$ / $\\theta^2$"],
        ["Đại lượng đo lường tự nhiên (chiều cao, khối lượng, sai số)", "$N(\\mu, \\sigma^2)$", "$\\mu$ / $\\sigma^2$"],
        ["BNN liên tục cho hàm mật độ p(x) chứa tham số k", "Giải $\\int p(x)dx = 1$", "Tính tích phân $\\int x p(x)dx$"]
      ]
    },
    problemTypes: [
      {
        id: "2.1",
        title: "Dạng 2.1: BNN rời rạc — Bảng phân phối, F(x) & Đặc trưng",
        priority: "standard",
        priorityLabel: "Cơ bản",
        frequency: "Thường gặp ở câu 1 đề thi tự luận",
        recognition: "Gọi X là số lượng đối tượng rời rạc; yêu cầu lập bảng phân phối, tìm F(x), tính E[X], D[X], Mod, Med.",
        steps: [
          "Bước 1: Xác định tập giá trị có thể của X (x_1 < x_2 < ... < x_m).",
          "Bước 2: Tính xác suất p_i = P(X = x_i) và kiểm tra ∑ p_i = 1.",
          "Bước 3: Viết F(x) dạng hàm bậc thang trên từng khoảng (-∞, x_1), [x_1, x_2), ..., [x_m, +∞).",
          "Bước 4: Tính E[X] = ∑ x_i p_i, E[X^2] = ∑ x_i^2 p_i, D[X] = E[X^2] - (E[X])^2."
        ],
        pitfalls: [
          "Quên kiểm tra tổng xác suất ∑ p_i = 1 (dễ sót trường hợp).",
          "Nhầm dấu < và <= trong hàm bậc thang F(x) = P(X <= x) tại các điểm nhảy x_i."
        ],
        exercises: [
          {
            id: "bt-2-1",
            source: "Bài tập 1 – Chương 2 (tr. 78)",
            title: "Tung đồng xu 3 lần độc lập",
            statement: R`Một đồng xu chuẩn được tung $3$ lần độc lập. Gọi $X$ là số lần xuất hiện mặt ngửa.<br>1. Lập bảng phân phối xác suất của $X$. &nbsp; 2. Tìm hàm phân phối $F(x)$ của $X$.<br>3. Tính $P(1 \le X \le 2)$. &nbsp; 4. Tính $E[X]$, $E[X^2]$ và $\text{Var}(X)$. &nbsp; 5. Tìm Mốt ($x_{\text{mod}}$) và Trung vị ($m(X)$).`,
            hint: R`$X \sim B(3; 0{,}5)$, nhận các giá trị $0, 1, 2, 3$.`,
            solutionSteps: [
              {
                title: "1. Bảng phân phối xác suất",
                body: R`Vì $X \sim B(3; 0{,}5)$ nên $P(X=k) = C_3^k (0{,}5)^3 = \dfrac{C_3^k}{8}$:<br><table class="data-table center"><tr><th>$X$</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>$P$</th><td>$1/8 = 0{,}125$</td><td>$3/8 = 0{,}375$</td><td>$3/8 = 0{,}375$</td><td>$1/8 = 0{,}125$</td></tr></table>Kiểm tra: $0{,}125 + 0{,}375 + 0{,}375 + 0{,}125 = 1$.`
              },
              {
                title: "2. Hàm phân phối F(x) = P(X <= x) & 3. Tính P(1 <= X <= 2)",
                body: R`$$F(x) = \begin{cases} 0 & x < 0 \\ 0{,}125 & 0 \le x < 1 \\ 0{,}500 & 1 \le x < 2 \\ 0{,}875 & 2 \le x < 3 \\ 1 & x \ge 3 \end{cases}$$
$$P(1 \le X \le 2) = P(X=1) + P(X=2) = 0{,}375 + 0{,}375 = 0{,}75.$$`
              },
              {
                title: "4. Các đặc trưng & 5. Mod, Trung vị",
                body: R`$$E[X] = 0\cdot 0{,}125 + 1\cdot 0{,}375 + 2\cdot 0{,}375 + 3\cdot 0{,}125 = 1{,}5$$
$$E[X^2] = 0^2\cdot 0{,}125 + 1^2\cdot 0{,}375 + 2^2\cdot 0{,}375 + 3^2\cdot 0{,}125 = 3$$
$$\text{Var}(X) = E[X^2] - (E[X])^2 = 3 - 1{,}5^2 = 0{,}75.$$
- $x_{\text{mod}} \in \{1, 2\}$ (cùng đạt $p_{\max} = 0{,}375$).<br>- Tại $x=1$: $F(1) = 0{,}5$; mọi $m \in [1, 2]$ thỏa $P(X \le m) \ge 0{,}5$ và $P(X \ge m) \ge 0{,}5$, lấy trung điểm $m(X) = 1{,}5$.`
              }
            ],
            finalAnswer: R`$E[X] = 1{,}5$, $E[X^2] = 3$, $\text{Var}(X) = 0{,}75$, $P(1\le X\le 2) = 0{,}75$, $\text{Mod} = \{1, 2\}$, $\text{Med} = 1{,}5$.`
          },
          {
            id: "bt-2-2",
            source: "Bài tập 2 – Chương 2 (tr. 78)",
            title: "Lấy bóng không hoàn lại & Lập bảng phân phối",
            statement: R`Một hộp chứa $5$ bóng đỏ, $3$ bóng xanh và $2$ bóng vàng. Lấy ngẫu nhiên đồng thời $2$ bóng từ hộp. Gọi $X$ là số bóng đỏ lấy ra.<br>1. Lập bảng phân phối xác suất của $X$. &nbsp; 2. Tìm $F(x)$. &nbsp; 3. Tính $P(X \ge 1)$.<br>4. Tính $E[X]$, $E[X^2]$ và $\text{Var}(X)$. &nbsp; 5. Tìm Mốt và Trung vị của $X$.`,
            hint: R`Tổng số bóng là $10$ ($5$ đỏ, $5$ không đỏ). $X \in \{0, 1, 2\}$ tuân theo phân phối siêu bội $H(10, 5, 2)$.`,
            solutionSteps: [
              {
                title: "1. Bảng phân phối xác suất",
                body: R`Tổng có $C_{10}^2 = 45$ cách lấy $2$ bóng. Số bóng không đỏ là $3+2=5$.<br>- $P(X=0) = \dfrac{C_5^0 C_5^2}{45} = \dfrac{10}{45} = \dfrac{2}{9}$.<br>- $P(X=1) = \dfrac{C_5^1 C_5^1}{45} = \dfrac{25}{45} = \dfrac{5}{9}$.<br>- $P(X=2) = \dfrac{C_5^2 C_5^0}{45} = \dfrac{10}{45} = \dfrac{2}{9}$.`
              },
              {
                title: "2. Hàm phân phối & 3. P(X >= 1)",
                body: R`$$F(x) = \begin{cases} 0 & x < 0 \\ 2/9 & 0 \le x < 1 \\ 7/9 & 1 \le x < 2 \\ 1 & x \ge 2 \end{cases}, \qquad P(X \ge 1) = 1 - P(X=0) = 1 - \frac{2}{9} = \frac{7}{9}.$$`
              },
              {
                title: "4. Kỳ vọng, Phương sai & 5. Mod, Med",
                body: R`$$E[X] = 0\cdot\frac{2}{9} + 1\cdot\frac{5}{9} + 2\cdot\frac{2}{9} = 1, \qquad E[X^2] = 0 + 1\cdot\frac{5}{9} + 4\cdot\frac{2}{9} = \frac{13}{9}$$
$$\text{Var}(X) = \frac{13}{9} - 1^2 = \frac{4}{9} \approx 0{,}4444.$$
- $x_{\text{mod}} = 1$ (vì $p_1 = 5/9$ lớn nhất).<br>- $F(1) = 7/9 > 0{,}5$ và $F(1^-) = 2/9 < 0{,}5 \implies m(X) = 1$.`
              }
            ],
            finalAnswer: R`$P(X\ge 1) = \dfrac{7}{9}$; $E[X] = 1$; $E[X^2] = \dfrac{13}{9}$; $\text{Var}(X) = \dfrac{4}{9}$; $\text{Mod} = \text{Med} = 1$.`
          }
        ]
      },
      {
        id: "2.2",
        title: "Dạng 2.2: BNN liên tục — Tìm hằng số k, F(x), Mod, Med & Đặc trưng",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Xuất hiện đều đặn trong mọi kỳ thi giữa kỳ / cuối kỳ",
        recognition: "Cho hàm mật độ p(x) có chứa tham số k (dạng đơn thức, bậc hai, hoặc định nghĩa từng mảnh).",
        steps: [
          "Bước 1: Dùng điều kiện ∫_{-∞}^{+∞} p(x)dx = 1 để tìm hằng số k (và kiểm tra p(x) >= 0).",
          "Bước 2: Tính F(x) = ∫_{-∞}^x p(t)dt; với hàm nhiều mảnh phải cộng dồn tích phân các mảnh trước!",
          "Bước 3: Tìm Mod bằng cách tìm cực đại của p(x) trên miền xác định; tìm Med bằng cách giải F(m) = 0,5.",
          "Bước 4: Tính E[X] = ∫ x p(x)dx, E[X^2] = ∫ x^2 p(x)dx, Var(X) = E[X^2] - (E[X])^2."
        ],
        pitfalls: [
          "⚠️ Khi tìm F(x) ở mảnh thứ 2 (ví dụ 1 < x <= 2), sinh viên rất hay QUÊN cộng thêm phần tích phân trên mảnh 1 [0, 1] dẫn đến F(2) != 1!",
          "⚠️ Cẩn thận tìm Mod trên miền đóng [a, b]: điểm cực đại có thể rơi vào đầu mút b (ví dụ p(x)=kx trên [0, 2] đạt Mod = 2) chứ không phải nghiệm đạo hàm p'(x)=0!"
        ],
        exercises: [
          {
            id: "bt-2-4",
            source: "Bài tập 4 – Chương 2 (tr. 79)",
            title: "Hàm mật độ bậc nhất trên [0, 2]",
            statement: R`Cho biến ngẫu nhiên liên tục $X$ có hàm mật độ $p(x) = \begin{cases} kx, & 0 \le x \le 2 \\ 0, & \text{ngược lại.} \end{cases}$<br>1. Xác định $k$. &nbsp; 2. Tìm $F(x)$. &nbsp; 3. Tính $P(0{,}5 \le X \le 1{,}5)$.<br>4. Tính $E[X], E[X^2], \text{Var}(X)$. &nbsp; 5. Tìm Mốt và Trung vị $m(X)$.`,
            hint: R`$\int_0^2 kx\,dx = 2k = 1 \implies k = 1/2$. Lưu ý $p(x)$ tăng ngặt trên $[0, 2]$ nên Mốt nằm ở biên phải.`,
            solutionSteps: [
              {
                title: "1. Tìm hằng số k & 2. Hàm phân phối F(x)",
                body: R`$$\int_0^2 kx\,dx = k\left[\frac{x^2}{2}\right]_0^2 = 2k = 1 \implies k = \frac{1}{2}.$$
Với $0 \le x \le 2$: $F(x) = \int_0^x \frac{t}{2}\,dt = \dfrac{x^2}{4}$. Vậy:
$$F(x) = \begin{cases} 0, & x < 0 \\ \frac{x^2}{4}, & 0 \le x \le 2 \\ 1, & x > 2. \end{cases}$$`
              },
              {
                title: "3. Tính xác suất & 4. Kỳ vọng, Phương sai",
                body: R`$$P(0{,}5 \le X \le 1{,}5) = F(1{,}5) - F(0{,}5) = \frac{2{,}25 - 0{,}25}{4} = 0{,}5.$$
$$E[X] = \int_0^2 \frac{x^2}{2}\,dx = \left[\frac{x^3}{6}\right]_0^2 = \frac{4}{3}, \qquad E[X^2] = \int_0^2 \frac{x^3}{2}\,dx = \left[\frac{x^4}{8}\right]_0^2 = 2$$
$$\text{Var}(X) = 2 - \left(\frac{4}{3}\right)^2 = \frac{2}{9} \approx 0{,}2222.$$`
              },
              {
                title: "5. Mốt và Trung vị",
                body: R`- Vì $p(x) = \frac{x}{2}$ đồng biến trên $[0, 2]$, đạt GTLN tại $x = 2 \implies x_{\text{mod}} = 2$.<br>- Trung vị: $F(m) = \dfrac{m^2}{4} = 0{,}5 \implies m^2 = 2 \implies m(X) = \sqrt{2} \approx 1{,}4142$ (vì $m \in [0, 2]$).`
              }
            ],
            finalAnswer: R`$k = \dfrac{1}{2}$; $P = 0{,}5$; $E[X] = \dfrac{4}{3}$; $\text{Var}(X) = \dfrac{2}{9}$; $\text{Mod} = 2$; $\text{Med} = \sqrt{2} \approx 1{,}4142$.`
          },
          {
            id: "bt-2-6",
            source: "Bài tập 6 – Chương 2 (tr. 80)",
            title: "Hàm mật độ dạng mảnh tam giác",
            statement: R`Cho BNN liên tục $X$ có hàm mật độ $p(x) = \begin{cases} kx, & 0 \le x \le 1 \\ k(2-x), & 1 < x \le 2 \\ 0, & \text{ngược lại.} \end{cases}$<br>1. Xác định $k$. &nbsp; 2. Tìm $F(x)$. &nbsp; 3. Tính $P(0{,}5 \le X \le 1{,}5)$. &nbsp; 4. Tính $E[X], E[X^2], \text{Var}(X)$. &nbsp; 5. Tìm Mốt và Trung vị.`,
            hint: R`Hàm mật độ đối xứng qua $x = 1$ (tam giác cân đáy $[0,2]$, chiều cao $k$), suy ra ngay $E[X]=\text{Mod}=\text{Med}=1$ sau khi kiểm tra $k=1$.`,
            solutionSteps: [
              {
                title: "1. Tìm hằng số k",
                body: R`$$\int_0^1 kx\,dx + \int_1^2 k(2-x)\,dx = \frac{k}{2} + \frac{k}{2} = k = 1 \implies k = 1.$$`
              },
              {
                title: "2. Hàm phân phối F(x) (cẩn thận cộng dồn ở mảnh 2)",
                body: R`- Với $0 \le x \le 1$: $F(x) = \int_0^x t\,dt = \dfrac{x^2}{2}$.<br>- Với $1 < x \le 2$: $F(x) = F(1) + \int_1^x (2-t)\,dt = \dfrac{1}{2} + \left[2t - \frac{t^2}{2}\right]_1^x = 2x - \dfrac{x^2}{2} - 1 = 1 - \dfrac{(2-x)^2}{2}$.<br>Vậy $F(x) = 0$ ($x<0$), $\frac{x^2}{2}$ ($0\le x\le 1$), $1-\frac{(2-x)^2}{2}$ ($1<x\le 2$), $1$ ($x>2$).`
              },
              {
                title: "3. Tính xác suất, 4. Đặc trưng & 5. Mod, Med",
                body: R`$$P(0{,}5 \le X \le 1{,}5) = F(1{,}5) - F(0{,}5) = \left(1 - \frac{0{,}5^2}{2}\right) - \frac{0{,}5^2}{2} = 0{,}875 - 0{,}125 = 0{,}75.$$
$$E[X] = \int_0^1 x^2\,dx + \int_1^2 x(2-x)\,dx = \frac{1}{3} + \frac{2}{3} = 1$$
$$E[X^2] = \int_0^1 x^3\,dx + \int_1^2 x^2(2-x)\,dx = \frac{1}{4} + \left[\frac{2x^3}{3} - \frac{x^4}{4}\right]_1^2 = \frac{1}{4} + \frac{11}{12} = \frac{7}{6}$$
$$\text{Var}(X) = \frac{7}{6} - 1^2 = \frac{1}{6} \approx 0{,}1667.$$
Do $p(x)$ đạt cực đại tại $x=1$ và đối xứng quanh $x=1$ nên $x_{\text{mod}} = 1$, $m(X) = 1$.`
              }
            ],
            finalAnswer: R`$k = 1$; $P(0{,}5\le X\le 1{,}5) = 0{,}75$; $E[X]=1$; $\text{Var}(X)=\dfrac{1}{6}$; $\text{Mod}=\text{Med}=1$.`
          },
          {
            id: "bt-2-51",
            source: "Bài tập 51 – Chương 2 (tr. 122–123)",
            title: "Hàm mật độ bậc hai & Tìm phân vị a",
            statement: R`Cho BNN $X$ có hàm mật độ $p(x) = \begin{cases} kx^2, & 0 \le x \le 3 \\ 0, & \text{ngược lại.} \end{cases}$<br>a) Tìm hằng số $k$. &nbsp; b) Tính $P(X > 2)$. &nbsp; c) Tính trung vị (median) của $X$. &nbsp; d) Tìm $a$ sao cho $P(X < a) = \dfrac{3}{4}$.`,
            hint: R`Hàm phân phối trên $[0, 3]$ là $F(x) = \dfrac{x^3}{27}$.`,
            solutionSteps: [
              {
                title: "a) Tìm k & hàm phân phối F(x)",
                body: R`$$\int_0^3 kx^2\,dx = k\left[\frac{x^3}{3}\right]_0^3 = 9k = 1 \implies k = \frac{1}{9}.$$
Với $0 \le x \le 3$: $F(x) = \int_0^x \frac{t^2}{9}\,dt = \dfrac{x^3}{27}$.`
              },
              {
                title: "b) P(X > 2), c) Trung vị & d) Tìm a",
                body: R`b) $P(X > 2) = 1 - F(2) = 1 - \dfrac{8}{27} = \dfrac{19}{27} \approx 0{,}7037$.<br>c) Trung vị: $\dfrac{m^3}{27} = \dfrac{1}{2} \implies m = \dfrac{3}{\sqrt[3]{2}} \approx 2{,}3811$.<br>d) $P(X < a) = F(a) = \dfrac{a^3}{27} = \dfrac{3}{4} \implies a = 3\sqrt[3]{0{,}75} \approx 2{,}7257$.`
              }
            ],
            finalAnswer: R`a) $k=\dfrac{1}{9}$; b) $\dfrac{19}{27}$; c) $\text{Med} \approx 2{,}3811$; d) $a \approx 2{,}7257$.`
          }
        ]
      },
      {
        id: "2.3",
        title: "Dạng 2.3: Hàm của biến ngẫu nhiên Y = g(X)",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Dạng phân loại điểm 8–10 trong đề thi cuối kỳ",
        recognition: "Cho $p(x)$ của $X$, xét BNN mới $Y = 2X^2$, $Y = 2\\sqrt{X}$, ... và yêu cầu tính $E[Y], D[Y]$ hoặc $P(a < Y < b)$.",
        steps: [
          "Bước 1: Tìm hằng số k của p(x) trước (nếu chưa biết).",
          "Bước 2: Để tính E[Y] và D[Y], dùng thẳng E[g(X)] = ∫ g(x)p(x)dx và E[g(X)^2] = ∫ [g(x)]^2 p(x)dx (rất nhanh, không cần tìm p_Y(y)!).",
          "Bước 3: Để tính P(a < Y < b), giải bất phương trình a < g(x) < b theo x giao với miền xác định của p(x) và miền xác định của hàm g(x)."
        ],
        pitfalls: [
          "⚠️ Bẫy hàm chẵn Y = X^2: khi giải c < X^2 < d phải lấy CẢ HAI NHÁNH (-sqrt(d), -sqrt(c)) ∪ (sqrt(c), sqrt(d)).",
          "⚠️ Bẫy căn bậc hai Y = 2*sqrt(X): chỉ xác định khi X >= 0! Phải giao điều kiện của Y với miền X >= 0."
        ],
        exercises: [
          {
            id: "bt-2-54",
            source: "Bài tập 54 – Chương 2 (tr. 123)",
            title: "Tính E(Y), D(Y) với Y = 2X²",
            statement: R`Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} k(1-x^2), & |x| \le 1 \\ 0, & \text{ngược lại.} \end{cases}$<br>Tìm $k$ và tính kỳ vọng, phương sai của biến ngẫu nhiên $Y = 2X^2$.`,
            hint: R`Không cần tìm hàm mật độ của $Y$! Tính trực tiếp $E[Y] = 2E[X^2]$ và $E[Y^2] = 4E[X^4]$.`,
            solutionSteps: [
              {
                title: "Bước 1: Tìm hằng số k",
                body: R`$$\int_{-1}^{1} k(1-x^2)\,dx = 2k\int_0^1 (1-x^2)\,dx = 2k\left(1 - \frac{1}{3}\right) = \frac{4k}{3} = 1 \implies k = \frac{3}{4}.$$`
              },
              {
                title: "Bước 2: Tính E[Y] = 2E[X²] và E[Y²] = 4E[X⁴]",
                body: R`Vì hàm dưới dấu tích phân chẵn trên $[-1, 1]$:<br>$$E[X^2] = \int_{-1}^{1} x^2 \cdot \frac{3}{4}(1-x^2)\,dx = \frac{3}{2}\int_0^1 (x^2 - x^4)\,dx = \frac{3}{2}\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{1}{5}$$
$$\implies E[Y] = 2E[X^2] = \frac{2}{5} = 0{,}4.$$
$$E[X^4] = \frac{3}{2}\int_0^1 (x^4 - x^6)\,dx = \frac{3}{2}\left(\frac{1}{5} - \frac{1}{7}\right) = \frac{3}{35}$$
$$\implies E[Y^2] = 4E[X^4] = \frac{12}{35}.$$`
              },
              {
                title: "Bước 3: Phương sai D[Y]",
                body: R`$$D[Y] = E[Y^2] - (E[Y])^2 = \frac{12}{35} - \left(\frac{2}{5}\right)^2 = \frac{12}{35} - \frac{4}{25} = \frac{60 - 28}{175} = \frac{32}{175} \approx 0{,}1829.$$`
              }
            ],
            finalAnswer: R`$k = \dfrac{3}{4}$; &nbsp; $E[Y] = \dfrac{2}{5}$; &nbsp; $D[Y] = \dfrac{32}{175} \approx 0{,}1829$.`
          },
          {
            id: "bt-2-55",
            source: "Bài tập 55 – Chương 2 (tr. 123)",
            title: "Tính xác suất của Y = 2√X",
            statement: R`Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} kx^2, & |x| \le 1 \\ 0, & \text{ngược lại} \end{cases}$ trong đó $k$ là hằng số. Xét biến ngẫu nhiên $Y = 2\sqrt{X}$. Hãy tính:<br>a) $P\!\left(\dfrac{1}{2} < Y < \dfrac{3}{2}\right)$. &nbsp; b) $P(Y > 1)$.`,
            hint: R`Tìm $k = 3/2$ trên $[-1, 1]$. Khi giải $\frac{1}{2} < 2\sqrt{X} < \frac{3}{2}$ thì $X$ tự động nằm trong $(1/16, 9/16) \subset [0, 1]$.`,
            solutionSteps: [
              {
                title: "Bước 1: Tìm hằng số k",
                body: R`$$\int_{-1}^{1} kx^2\,dx = \frac{2k}{3} = 1 \implies k = \frac{3}{2}.$$
<em>Lưu ý miền xác định:</em> Biểu thức $Y = 2\sqrt{X}$ có nghĩa thực khi $X \ge 0$ (các biến cố $Y \in (1/2, 3/2)$ và $Y > 1$ đều kéo theo $X > 0$).`
              },
              {
                title: "Bước 2: Câu a) P(1/2 < Y < 3/2)",
                body: R`$$\frac{1}{2} < 2\sqrt{X} < \frac{3}{2} \iff \frac{1}{4} < \sqrt{X} < \frac{3}{4} \iff \frac{1}{16} < X < \frac{9}{16}$$
$$P\!\left(\frac{1}{2} < Y < \frac{3}{2}\right) = \int_{1/16}^{9/16} \frac{3}{2}x^2\,dx = \left[\frac{x^3}{2}\right]_{1/16}^{9/16} = \frac{1}{2}\left(\frac{729}{4096} - \frac{1}{4096}\right) = \frac{728}{8192} = \frac{91}{1024} \approx 0{,}0889.$$`
              },
              {
                title: "Bước 3: Câu b) P(Y > 1)",
                body: R`$$2\sqrt{X} > 1 \iff \sqrt{X} > \frac{1}{2} \iff X > \frac{1}{4}$$
Giao với miền $|x| \le 1$ được $\frac{1}{4} < X \le 1$:
$$P(Y > 1) = \int_{1/4}^{1} \frac{3}{2}x^2\,dx = \left[\frac{x^3}{2}\right]_{1/4}^{1} = \frac{1}{2}\left(1 - \frac{1}{64}\right) = \frac{63}{128} \approx 0{,}4922.$$`
              }
            ],
            finalAnswer: R`$k = \dfrac{3}{2}$; &nbsp; a) $\dfrac{91}{1024} \approx 0{,}0889$; &nbsp; b) $\dfrac{63}{128} \approx 0{,}4922$.`
          }
        ]
      },
      {
        id: "2.4",
        title: "Dạng 2.4: Phân phối rời rạc đặc biệt (Nhị thức, Poisson, Siêu bội)",
        priority: "important",
        priorityLabel: "Cần chú ý",
        frequency: "Rất phổ biến trong cả lý thuyết và bài toán thực tế",
        recognition: "Đề cập trực tiếp đến quy luật Nhị thức, Poisson (tốc độ trung bình trên đơn vị thời gian), hoặc lấy mẫu không hoàn lại (Siêu bội).",
        steps: [
          "Bước 1: Nhận diện đúng phân phối (có hoàn lại/độc lập -> Nhị thức; đếm sự kiện trên khoảng thời gian/không gian -> Poisson; lấy đồng thời không hoàn lại từ lô hữu hạn -> Siêu bội).",
          "Bước 2: Với Poisson, chú ý ĐỔI THAM SỐ λ theo khoảng thời gian mới (nếu 1 tháng λ=2 thì 3 tháng λ'=6).",
          "Bước 3: Áp dụng đúng công thức xác suất, biến cố đối cho 'ít nhất 1' và công thức E[X], D[X]."
        ],
        pitfalls: [
          "Quên nhân tham số λ của phân phối Poisson khi thời gian/không gian tăng lên k lần.",
          "Nhầm công thức phương sai Siêu bội với Nhị thức (thiếu hệ số hiệu chỉnh tổng thể hữu hạn (N-n)/(N-1))."
        ],
        exercises: [
          {
            id: "bt-2-7",
            source: "Bài tập 7 – Chương 2 (tr. 81)",
            title: "Sản phẩm đạt chuẩn (Nhị thức B(12; 0,1))",
            statement: R`Một nhà máy sản xuất bóng đèn có xác suất một bóng bị hỏng là $p = 0{,}1$. Chọn ngẫu nhiên độc lập $n = 12$ bóng. Tính xác suất để:<br>a) Có đúng $3$ bóng bị hỏng. &nbsp; b) Có không quá $2$ bóng bị hỏng. &nbsp; c) Có ít nhất $1$ bóng bị hỏng.`,
            hint: R`$X \sim B(12; 0{,}1)$. Dùng phần bù $P(X \ge 1) = 1 - P(X=0)$.`,
            solutionSteps: [
              {
                title: "Bước 1: Mô hình hóa",
                body: R`Gọi $X$ là số bóng hỏng trong $12$ bóng chọn ra, $X \sim B(12; 0{,}1)$ với $P(X=k) = C_{12}^k (0{,}1)^k (0{,}9)^{12-k}$.`
              },
              {
                title: "Bước 2: Tính toán từng câu",
                body: R`a) $P(X=3) = C_{12}^3 (0{,}1)^3 (0{,}9)^9 = 220 \cdot 0{,}001 \cdot 0{,}9^9 \approx 0{,}085233$.<br>b) $P(X \le 2) = P(X=0) + P(X=1) + P(X=2) = 0{,}9^{12} + 12\cdot 0{,}1\cdot 0{,}9^{11} + 66\cdot 0{,}01\cdot 0{,}9^{10} \approx 0{,}28243 + 0{,}37657 + 0{,}23013 = 0{,}88913$.<br>c) $P(X \ge 1) = 1 - P(X=0) = 1 - 0{,}9^{12} \approx 1 - 0{,}28243 = 0{,}71757$.`
              }
            ],
            finalAnswer: R`a) $\approx 0{,}0852$; &nbsp; b) $\approx 0{,}8891$; &nbsp; c) $\approx 0{,}7176$.`
          },
          {
            id: "bt-2-11",
            source: "Bài tập 11 – Chương 2 (tr. 84)",
            title: "Tai nạn lao động (Poisson & Quy đổi khoảng thời gian)",
            statement: R`Một công trường trung bình xảy ra $2$ vụ tai nạn mỗi tháng. Giả sử số vụ tai nạn tuân theo phân phối Poisson.<br>a) Tính xác suất trong một tháng không xảy ra vụ tai nạn nào.<br>b) Tính xác suất trong một tháng xảy ra đúng $2$ vụ tai nạn.<br>c) Tính xác suất trong $3$ tháng liên tiếp xảy ra tổng cộng $5$ vụ tai nạn.`,
            hint: R`Câu a, b dùng $\lambda = 2$. Câu c xét $3$ tháng liên tiếp nên tham số mới là $\lambda_3 = 3 \times 2 = 6$.`,
            solutionSteps: [
              {
                title: "Bước 1: Câu a và b (trong 1 tháng, λ = 2)",
                body: R`Gọi $X \sim P(2)$ là số vụ tai nạn trong $1$ tháng:<br>a) $P(X=0) = \dfrac{e^{-2} 2^0}{0!} = e^{-2} \approx 0{,}135335$.<br>b) $P(X=2) = \dfrac{e^{-2} 2^2}{2!} = 2e^{-2} \approx 0{,}270671$.`
              },
              {
                title: "Bước 2: Câu c (trong 3 tháng liên tiếp)",
                body: R`Tổng số vụ tai nạn trong $3$ tháng liên tiếp là $Y \sim P(\lambda_3 = 3\cdot 2 = 6)$:
$$P(Y = 5) = \frac{e^{-6} 6^5}{5!} = \frac{7776\,e^{-6}}{120} = 64{,}8\,e^{-6} \approx 0{,}160623.$$`
              }
            ],
            finalAnswer: R`a) $\approx 0{,}1353$; &nbsp; b) $\approx 0{,}2707$; &nbsp; c) $\approx 0{,}1606$.`
          },
          {
            id: "bt-2-13",
            source: "Bài tập 13 – Chương 2 (tr. 91)",
            title: "Chọn phế phẩm từ lô hàng (Phân phối Siêu bội)",
            statement: R`Một lô hàng có $20$ sản phẩm, trong đó có $5$ sản phẩm bị lỗi. Chọn ngẫu nhiên $4$ sản phẩm từ lô hàng.<br>a) Tính xác suất có đúng $2$ sản phẩm lỗi.<br>b) Tính xác suất có ít nhất $1$ sản phẩm lỗi.<br>c) Tính kỳ vọng và phương sai của số sản phẩm lỗi trong $4$ sản phẩm chọn được.`,
            hint: R`Xét $X \sim H(N=20, M=5, n=4)$.`,
            solutionSteps: [
              {
                title: "Bước 1: Xác suất câu a và b",
                body: R`Ta có $X \sim H(20, 5, 4)$ với $C_{20}^4 = 4845$.<br>a) $P(X=2) = \dfrac{C_5^2 C_{15}^2}{C_{20}^4} = \dfrac{10 \cdot 105}{4845} = \dfrac{70}{323} \approx 0{,}216718$.<br>b) $P(X \ge 1) = 1 - P(X=0) = 1 - \dfrac{C_{15}^4}{C_{20}^4} = 1 - \dfrac{1365}{4845} = \dfrac{232}{323} \approx 0{,}718266$.`
              },
              {
                title: "Bước 2: Kỳ vọng & Phương sai siêu bội",
                body: R`$$E[X] = n\frac{M}{N} = 4\cdot\frac{5}{20} = 1$$
$$D[X] = n\frac{M}{N}\left(1-\frac{M}{N}\right)\frac{N-n}{N-1} = 4\cdot\frac{1}{4}\cdot\frac{3}{4}\cdot\frac{20-4}{20-1} = \frac{12}{19} \approx 0{,}631579.$$`
              }
            ],
            finalAnswer: R`a) $\dfrac{70}{323} \approx 0{,}2167$; b) $\dfrac{232}{323} \approx 0{,}7183$; c) $E[X]=1$, $D[X]=\dfrac{12}{19}\approx 0{,}6316$.`
          }
        ]
      },
      {
        id: "2.5",
        title: "Dạng 2.5: Phân phối chuẩn N(μ, σ²) — Chuẩn hóa & Bài toán ngược",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Chắc chắn có trong đề thi (vừa là dạng riêng vừa là nền tảng Chương 4–5)",
        recognition: "Cho biến ngẫu nhiên tuân theo phân phối chuẩn N(μ, σ^2); hỏi xác suất rơi vào khoảng/vượt ngưỡng, hoặc tìm ngưỡng x_0 biết trước xác suất/tỷ lệ phần trăm.",
        steps: [
          "Bước 1: Đọc đúng tham số: số thứ 2 trong N(μ, σ^2) là PHƯƠNG SAI σ^2 -> phải lấy căn bậc hai để được độ lệch chuẩn σ!",
          "Bước 2: Chuẩn hóa Z = (X - μ)/σ ~ N(0, 1).",
          "Bước 3: Đưa xác suất về hàm Φ(z) theo Bảng 3 (nhớ Φ(-z) = 1 - Φ(z)).",
          "Bước 4 (Bài toán ngược): Từ Φ(z0) = p (hay 1-p) tra ngược ra z0 (hoặc dùng đối xứng với đuôi trái), rồi suy ra x0 = μ + z0 * σ."
        ],
        pitfalls: [
          "⚠️ Bẫy KINH ĐIỂN: Nhầm σ^2 với σ! Ví dụ X ~ N(170, 25) thì σ = 5 (không phải 25); T ~ N(10, 1.44) thì σ = 1,2.",
          "⚠️ Bẫy bài toán ngược đuôi trái ('5% pin chạy dưới t0 giờ'): P(T < t0) = 0,05 => Φ((t0-10)/1,2) = 0,05 => z0 = -1,645 (mang dấu ÂM!)."
        ],
        exercises: [
          {
            id: "bt-2-18",
            source: "Bài tập 18 – Chương 2 (tr. 96)",
            title: "Chiều cao nam sinh viên N(170, 25)",
            statement: R`Chiều cao của nam sinh viên (cm) tuân theo phân phối chuẩn $X \sim N(170, 25)$.<br>a) Tính $P(X \le 175)$. &nbsp; b) Tính $P(165 < X < 180)$. &nbsp; c) Tìm $x_0$ sao cho $P(X \le x_0) = 0{,}9$.`,
            hint: R`Phương sai $\sigma^2 = 25 \implies \sigma = 5\text{ cm}$. Chuẩn hóa $Z = (X-170)/5$.`,
            solutionSteps: [
              {
                title: "Bước 1: Chuẩn hóa & Câu a, b",
                body: R`Ta có $\mu = 170$, $\sigma = \sqrt{25} = 5$. Đặt $Z = \dfrac{X-170}{5} \sim N(0,1)$.<br>a) $P(X \le 175) = P\!\left(Z \le \dfrac{175-170}{5}\right) = \Phi(1) \approx 0{,}8413$.<br>b) $P(165 < X < 180) = \Phi(2) - \Phi(-1) = \Phi(2) - (1 - \Phi(1)) \approx 0{,}9772 - (1 - 0{,}8413) = 0{,}8185$.`
              },
              {
                title: "Bước 2: Câu c) Bài toán ngược",
                body: R`$$P(X \le x_0) = \Phi\!\left(\frac{x_0 - 170}{5}\right) = 0{,}9$$
Tra ngược Bảng 3 tìm $\Phi(z_0) = 0{,}9000 \implies z_0 \approx 1{,}2816$ (lấy $1{,}28$).<br>Suy ra $x_0 \approx 170 + 5 \cdot 1{,}2816 \approx 176{,}41\text{ cm}$ (nếu dùng $z_0=1{,}28$ được $176{,}40\text{ cm}$).`
              }
            ],
            finalAnswer: R`a) $\approx 0{,}8413$; &nbsp; b) $\approx 0{,}8185$; &nbsp; c) $x_0 \approx 176{,}41\text{ cm}$.`
          },
          {
            id: "bt-2-20",
            source: "Bài tập 20 – Chương 2 (tr. 96)",
            title: "Thời gian chạy của pin N(10; 1,44) & Ngưỡng 5% thấp nhất",
            statement: R`Thời gian (giờ) làm việc liên tục của một loại pin có phân phối chuẩn $T \sim N(10;\ 1{,}44)$.<br>a) Tính xác suất pin chạy được hơn $12$ giờ.<br>b) Tính xác suất pin chạy dưới $8$ giờ.<br>c) Tìm giá trị $t_0$ sao cho chỉ có $5\%$ pin có thời gian chạy dưới $t_0$ giờ.`,
            hint: R`$\sigma = \sqrt{1{,}44} = 1{,}2$ giờ. Câu c) giải $\Phi((t_0-10)/1{,}2) = 0{,}05 \implies (t_0-10)/1{,}2 = -1{,}645$.`,
            solutionSteps: [
              {
                title: "Bước 1: Câu a và b",
                body: R`Ta có $\mu = 10$, $\sigma = \sqrt{1{,}44} = 1{,}2$.<br>a) $P(T > 12) = 1 - \Phi\!\left(\dfrac{12-10}{1{,}2}\right) = 1 - \Phi(1{,}67) \approx 1 - 0{,}9525 = 0{,}0475$ (chính xác $0{,}0478$).<br>b) $P(T < 8) = \Phi\!\left(\dfrac{8-10}{1{,}2}\right) = \Phi(-1{,}67) = 1 - \Phi(1{,}67) \approx 0{,}0475$ (chính xác $0{,}0478$).`
              },
              {
                title: "Bước 2: Câu c) Bài toán ngược đuôi trái",
                body: R`$$P(T < t_0) = \Phi\!\left(\frac{t_0 - 10}{1{,}2}\right) = 0{,}05 \iff \Phi\!\left(\frac{10 - t_0}{1{,}2}\right) = 0{,}95$$
Tra ngược được $\dfrac{10 - t_0}{1{,}2} \approx 1{,}645 \implies t_0 \approx 10 - 1{,}2 \cdot 1{,}645 = 8{,}026\text{ giờ}$.`
              }
            ],
            finalAnswer: R`a) $\approx 0{,}0478$; &nbsp; b) $\approx 0{,}0478$; &nbsp; c) $t_0 \approx 8{,}026\text{ giờ}$.`
          }
        ]
      },
      {
        id: "2.6",
        title: "Dạng 2.6: Phân phối Đều, Mũ & Xấp xỉ Chuẩn cho Nhị thức",
        priority: "important",
        priorityLabel: "Cần chú ý",
        frequency: "Thường xuyên xuất hiện ở các bài tập ứng dụng",
        recognition: "Cho U[a,b], Exp(θ), hoặc dãy Bernoulli với n lớn (n >= 50..100) yêu cầu xấp xỉ chuẩn.",
        steps: [
          "Bước 1 (Đều U[a,b]): dùng trực tiếp tỷ lệ độ dài P(c<X<d) = (d-c)/(b-a).",
          "Bước 2 (Mũ Exp(θ)): kiểm tra kỹ quy ước sách F(x) = 1 - e^{-x/θ} và P(X > x) = e^{-x/θ}.",
          "Bước 3 (Moivre–Laplace): với X ~ B(n,p), tính μ = np, σ = sqrt(npq), chuẩn hóa sang Φ((k-μ)/σ) (có thể dùng hiệu chỉnh liên tục ±0,5 để tăng độ chính xác)."
        ],
        pitfalls: [
          "⚠️ Với Exp(θ) theo giáo trình Thầy Hưng, E[X] = θ nên số mũ là -x/θ (không phải -θx!).",
          "⚠️ Khi dùng Moivre–Laplace cho biến rời rạc X: nhớ phân biệt không hiệu chỉnh liên tục (theo đúng công thức sách tr. 114) và có hiệu chỉnh liên tục (±0,5)."
        ],
        exercises: [
          {
            id: "bt-2-21",
            source: "Bài tập 21 – Chương 2 (tr. 100)",
            title: "Phân phối đều U[0, 10]",
            statement: R`Cho biến ngẫu nhiên $X \sim U[0, 10]$.<br>a) Viết công thức hàm mật độ $p(x)$ và hàm phân phối $F(x)$.<br>b) Tính $P(2 < X < 7)$. &nbsp; c) Tính kỳ vọng $E[X]$ và phương sai $D[X]$.`,
            hint: R`Với $a=0, b=10$, $p(x) = 1/10$ trên $[0, 10]$.`,
            solutionSteps: [
              {
                title: "a) Hàm mật độ và hàm phân phối",
                body: R`$$p(x) = \begin{cases} \frac{1}{10}, & 0 \le x \le 10 \\ 0, & \text{ngược lại,} \end{cases} \qquad F(x) = \begin{cases} 0, & x \le 0 \\ \frac{x}{10}, & 0 < x \le 10 \\ 1, & x > 10. \end{cases}$$`
              },
              {
                title: "b) Xác suất & c) Đặc trưng",
                body: R`b) $P(2 < X < 7) = \dfrac{7 - 2}{10 - 0} = \dfrac{5}{10} = 0{,}5$.<br>c) $E[X] = \dfrac{0+10}{2} = 5$, &nbsp; $D[X] = \dfrac{(10-0)^2}{12} = \dfrac{100}{12} = \dfrac{25}{3} \approx 8{,}3333$.`
              }
            ],
            finalAnswer: R`b) $0{,}5$; &nbsp; c) $E[X] = 5$, $D[X] = \dfrac{25}{3} \approx 8{,}3333$.`
          },
          {
            id: "bt-2-25",
            source: "Bài tập 25 – Chương 2 (tr. 104)",
            title: "Thời gian chờ phục vụ Exp(θ = 4)",
            statement: R`Thời gian chờ của khách tại một quầy phục vụ (phút) là biến ngẫu nhiên $X \sim \text{Exp}(\theta = 4)$.<br>a) Tính $P(X \le 2)$. &nbsp; b) Tính $P(X > 5)$. &nbsp; c) Xác định $t$ sao cho $P(X \le t) = 0{,}9$.`,
            hint: R`Theo quy ước giáo trình (tr. 101), $F(x) = 1 - e^{-x/\theta}$ với $\theta = 4$.`,
            solutionSteps: [
              {
                title: "Bước 1: Áp dụng hàm phân phối mũ",
                body: R`Với $\theta = 4$: $F(x) = 1 - e^{-x/4}$ ($x > 0$), và $P(X > x) = e^{-x/4}$.<br>a) $P(X \le 2) = 1 - e^{-2/4} = 1 - e^{-0{,}5} \approx 0{,}3935$.<br>b) $P(X > 5) = e^{-5/4} = e^{-1{,}25} \approx 0{,}2865$.`
              },
              {
                title: "Bước 2: Câu c) Tìm phân vị t",
                body: R`$$1 - e^{-t/4} = 0{,}9 \iff e^{-t/4} = 0{,}1 \iff -\frac{t}{4} = \ln(0{,}1) \implies t = 4\ln 10 \approx 9{,}2103\text{ phút}.$$`
              }
            ],
            finalAnswer: R`a) $\approx 0{,}3935$; &nbsp; b) $\approx 0{,}2865$; &nbsp; c) $t = 4\ln 10 \approx 9{,}21\text{ phút}$.`
          },
          {
            id: "bt-2-33",
            source: "Bài tập 33 – Chương 2 (tr. 116)",
            title: "Xấp xỉ chuẩn cho 120 phép thử Bernoulli",
            statement: R`Xác suất một biến cố $A$ xảy ra là $0{,}7$. Thực hiện $120$ phép thử độc lập.<br>a) Tính xác suất số lần xảy ra $A \ge 90$. &nbsp; b) Tính xác suất số lần xảy ra $A \le 80$.<br>c) Tính xác suất số lần xảy ra $A$ trong khoảng $85$ đến $100$.`,
            hint: R`Xấp xỉ $B(120;\ 0{,}7)$ bằng $N(\mu = np,\ \sigma^2 = npq)$. Lưu ý đối chiếu cả cách không hiệu chỉnh liên tục (theo công thức sách) và có hiệu chỉnh liên tục $\pm 0{,}5$.`,
            solutionSteps: [
              {
                title: "Bước 1: Tham số xấp xỉ chuẩn",
                body: R`Gọi $X \sim B(120;\ 0{,}7)$. Vì $np = 84 \ge 5$ và $nq = 36 \ge 5$ nên xấp xỉ $X \approx N(\mu, \sigma^2)$ với:
$$\mu = np = 120\cdot 0{,}7 = 84, \qquad \sigma = \sqrt{npq} = \sqrt{120\cdot 0{,}7\cdot 0{,}3} = \sqrt{25{,}2} \approx 5{,}0200.$$`
              },
              {
                title: "Bước 2: Theo công thức Moivre–Laplace chuẩn (không hiệu chỉnh liên tục)",
                body: R`a) $P(X \ge 90) \approx 1 - \Phi\!\left(\dfrac{90 - 84}{5{,}02}\right) = 1 - \Phi(1{,}195) \approx 1 - 0{,}8840 = 0{,}1160$.<br>b) $P(X \le 80) \approx \Phi\!\left(\dfrac{80 - 84}{5{,}02}\right) = \Phi(-0{,}797) = 1 - \Phi(0{,}80) \approx 0{,}2128$.<br>c) $P(85 \le X \le 100) \approx \Phi\!\left(\dfrac{100-84}{5{,}02}\right) - \Phi\!\left(\dfrac{85-84}{5{,}02}\right) = \Phi(3{,}19) - \Phi(0{,}20) \approx 0{,}9993 - 0{,}5790 = 0{,}4203$.`
              },
              {
                title: "Mở rộng: Nếu dùng hiệu chỉnh liên tục ±0,5 (sát giá trị nhị thức chính xác)",
                body: R`a) $1-\Phi\left(\frac{89{,}5-84}{5{,}02}\right) \approx 0{,}1366$ (nhị thức đúng: $0{,}1359$).<br>b) $\Phi\left(\frac{80{,}5-84}{5{,}02}\right) \approx 0{,}2428$ (nhị thức đúng: $0{,}2408$).<br>c) $\Phi\left(\frac{100{,}5-84}{5{,}02}\right)-\Phi\left(\frac{84{,}5-84}{5{,}02}\right) \approx 0{,}4598$ (nhị thức đúng: $0{,}4653$).`
              }
            ],
            finalAnswer: R`Theo công thức sách: a) $\approx 0{,}1160$; b) $\approx 0{,}2128$; c) $\approx 0{,}4203$ (nếu hiệu chỉnh $\pm 0{,}5$: $0{,}1366;\ 0{,}2428;\ 0{,}4598$).`
          }
        ]
      }
    ]
  });
})();
