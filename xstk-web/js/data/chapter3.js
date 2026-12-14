window.XSTK_DATA = window.XSTK_DATA || { chapters: [] };

(function () {
  const R = String.raw;

  window.XSTK_DATA.chapters.push({
    id: 3,
    slug: "chuong-3",
    shortTitle: "Chương 3",
    title: "Véc tơ ngẫu nhiên và luật số lớn",
    pages: "Trang 124–229 (PDF 127–232)",
    examWeight: "Cao — Hay ra bảng 2 chiều rời rạc/tích phân kép & Cov, ρ, Định lý giới hạn",
    overview:
      "Chương 3 mở rộng từ 1 biến sang cặp biến ngẫu nhiên (X, Y) rời rạc và liên tục: phân phối đồng thời, phân phối biên, phân phối có điều kiện, tính độc lập, hiệp phương sai Cov(X,Y), hệ số tương quan ρ(X,Y), kỳ vọng có điều kiện, cùng các dạng hội tụ, Luật số lớn và Định lý giới hạn trung tâm (CLT).",
    keyTakeaways: [
      "Từ bảng hoặc hàm mật độ đồng thời p(x,y), luôn biết rút ra phân phối biên bằng cách cộng theo hàng/cột (rời rạc) hoặc lấy tích phân theo biến còn lại (liên tục).",
      "Kiểm tra độc lập: X, Y độc lập <=> p(x,y) = p_X(x)p_Y(y) tại MỌI điểm (và miền xác định phải là hình chữ nhật, không phải tam giác!).",
      "Cov(X,Y) = E[XY] - E[X]E[Y] và -1 <= ρ(X,Y) <= 1. Chú ý: độc lập => Cov = 0, nhưng Cov = 0 chưa chắc độc lập.",
      "Nhớ thứ tự kéo theo của 4 dạng hội tụ: h.c.c. => theo xác suất => theo phân phối; và L^p => theo xác suất."
    ],
    sections: [
      {
        code: "3.1",
        title: "Khái niệm về véc tơ ngẫu nhiên",
        summary: "Định nghĩa véc-tơ ngẫu nhiên n chiều và phân loại rời rạc, liên tục, hỗn hợp.",
        concepts: [
          "Véc-tơ ngẫu nhiên n chiều X = (X_1, ..., X_n) là ánh xạ đo được từ không gian mẫu vào R^n.",
          "Phân loại: rời rạc (mọi X_i rời rạc), liên tục (mọi X_i liên tục), hỗn hợp (có cả 2 loại)."
        ],
        formulas: [
          {
            name: "Véc-tơ ngẫu nhiên 2 chiều (X, Y)",
            latex: R`$$(X, Y): \Omega \longrightarrow \mathbb{R}^2$$`,
            explain: "Chương 3 tập trung sâu vào cặp (X, Y) để khảo sát mối liên hệ giữa hai đại lượng ngẫu nhiên."
          }
        ]
      },
      {
        code: "3.2",
        title: "Biến ngẫu nhiên rời rạc 2 chiều",
        summary: "Bảng phân phối xác suất đồng thời p_ij, phân phối biên, phân phối có điều kiện và kiểm tra độc lập.",
        concepts: [
          "Bảng phân phối đồng thời p_{ij} = P(X = x_i, Y = y_j) >= 0 và tổng tất cả các ô bằng 1.",
          "Phân phối biên: cộng hàng để lấy phân phối của X, cộng cột để lấy phân phối của Y (tùy cách bố trí hàng/cột).",
          "Phân phối có điều kiện P(Y = y_j | X = x_i) = p_{ij} / p_X(x_i) (khi p_X(x_i) > 0)."
        ],
        formulas: [
          {
            name: "Phân phối biên, Điều kiện & Tính độc lập (Rời rạc)",
            latex: R`$$p_X(x_i) = \sum_j p_{ij}, \qquad p_Y(y_j) = \sum_i p_{ij}, \qquad \sum_i \sum_j p_{ij} = 1$$
$$P(Y = y_j \mid X = x_i) = \frac{p_{ij}}{p_X(x_i)}, \qquad X, Y \text{ độc lập} \iff p_{ij} = p_X(x_i)\,p_Y(y_j)\ \forall i,j$$`,
            explain: "Chỉ cần chỉ ra 1 cặp (i, j) mà p_{ij} != p_X(x_i)p_Y(y_j) (chẳng hạn ô bằng 0 nhưng hai biên khác 0) là đủ kết luận KHÔNG độc lập."
          }
        ]
      },
      {
        code: "3.3",
        title: "Biến ngẫu nhiên liên tục 2 chiều",
        summary: "Hàm mật độ đồng thời p(x,y), tích phân kép tìm hằng số k, mật độ biên p_X(x), p_Y(y) và mật độ có điều kiện.",
        concepts: [
          "Hàm mật độ p(x, y) >= 0 thỏa mãn tích phân kép trên R^2 bằng 1.",
          "Xác suất rơi vào miền D bất kỳ bằng tích phân kép của p(x, y) trên miền D.",
          "Nếu miền xác định D không thể viết dạng tích [a, b] x [c, d] (ví dụ miền tam giác 0 < y < 1-x) thì X và Y KHÔNG BAO GIỜ độc lập!"
        ],
        formulas: [
          {
            name: "Mật độ đồng thời, Mật độ biên & Mật độ có điều kiện",
            latex: R`$$\iint_{\mathbb{R}^2} p(x,y)\,dx\,dy = 1, \qquad P((X,Y)\in D) = \iint_D p(x,y)\,dx\,dy$$
$$p_X(x) = \int_{-\infty}^{+\infty} p(x,y)\,dy, \qquad p_Y(y) = \int_{-\infty}^{+\infty} p(x,y)\,dx$$
$$p(y|x) = \frac{p(x,y)}{p_X(x)}, \qquad X, Y \text{ độc lập} \iff p(x,y) = p_X(x)\,p_Y(y)$$`,
            explain: "Khi tính mật độ biên p_X(x), cận tích phân theo y phải phụ thuộc vào x nếu miền D bị giới hạn bởi đường chéo (như y < 1-x)."
          }
        ]
      },
      {
        code: "3.4",
        title: "Hàm phân phối của véc tơ ngẫu nhiên",
        summary: "Hàm phân phối đồng thời F(x, y), liên hệ đạo hàm hỗn hợp với mật độ và công thức tính xác suất trên hình chữ nhật.",
        concepts: [
          "F(x, y) = P(X <= x, Y <= y) là hàm không giảm theo từng biến, nhận giá trị trong [0, 1].",
          "Từ F(x, y) lấy giới hạn y -> +∞ được F_X(x), lấy đạo hàm bậc hai theo x và y được p(x, y)."
        ],
        formulas: [
          {
            name: "Hàm phân phối đồng thời F(x, y) & Công thức chữ nhật",
            latex: R`$$F(x,y) = P(X \le x, Y \le y) = \int_{-\infty}^x \int_{-\infty}^y p(u,v)\,dv\,du, \qquad p(x,y) = \frac{\partial^2 F(x,y)}{\partial x\,\partial y}$$
$$P(a < X \le b,\ c < Y \le d) = F(b,d) - F(a,d) - F(b,c) + F(a,c)$$`,
            explain: "F_X(x) = lim_{y -> +∞} F(x, y); X và Y độc lập <=> F(x, y) = F_X(x)F_Y(y) mọi (x, y)."
          }
        ]
      },
      {
        code: "3.5",
        title: "Các đặc trưng của véc tơ ngẫu nhiên",
        summary: "Hiệp phương sai Cov(X,Y), hệ số tương quan ρ(X,Y), phương sai tổ hợp tuyến tính và kỳ vọng có điều kiện E[Y|X=x].",
        concepts: [
          "Cov(X, Y) đo xu hướng biến thiên cùng chiều (>0) hay ngược chiều (<0) tuyến tính.",
          "Hệ số tương quan ρ(X, Y) chuẩn hóa Cov về đoạn [-1, 1]; |ρ| = 1 khi và chỉ khi Y = aX + b hầu chắc chắn.",
          "Kỳ vọng có điều kiện E[Y | X = x] là một hàm của x, dùng để dự báo tốt nhất Y khi biết X = x."
        ],
        formulas: [
          {
            name: "Hiệp phương sai & Hệ số tương quan",
            latex: R`$$\text{Cov}(X,Y) = E[(X - E[X])(Y - E[Y])] = E[XY] - E[X]\,E[Y]$$
$$\rho_{XY} = \rho(X,Y) = \frac{\text{Cov}(X,Y)}{\sqrt{D[X]\,D[Y]}}, \qquad -1 \le \rho(X,Y) \le 1$$`,
            explain: "Với E[XY] = ∑∑ x_i y_j p_{ij} (rời rạc) hoặc ∬ xy p(x,y)dxdy (liên tục)."
          },
          {
            name: "Phương sai tổng & Kỳ vọng có điều kiện",
            latex: R`$$D[aX \pm bY] = a^2 D[X] + b^2 D[Y] \pm 2ab\,\text{Cov}(X,Y)$$
$$E[Y \mid X = x] = \begin{cases} \sum_j y_j\,P(Y=y_j \mid X=x) & \text{(rời rạc)} \\ \int_{-\infty}^{+\infty} y\,p(y|x)\,dy & \text{(liên tục)} \end{cases}$$`,
            explain: "Nếu X, Y độc lập thì Cov(X,Y) = 0, ρ(X,Y) = 0 và E[XY] = E[X]E[Y].",
            note: "⚠️ Bẫy: Cov(X,Y) = 0 chỉ chứng tỏ KHÔNG tương quan tuyến tính, chưa đủ suy ra X, Y độc lập!"
          }
        ]
      },
      {
        code: "3.6",
        title: "Luật số lớn và một số định lý giới hạn",
        summary: "4 dạng hội tụ, Bất đẳng thức Chebyshev, Luật yếu/mạnh số lớn và Định lý giới hạn trung tâm (CLT).",
        concepts: [
          "4 dạng hội tụ: Hầu chắc chắn (h.c.c., P(lim X_n = X)=1), Trung bình bậc p (L^p, E|X_n-X|^p -> 0), Theo xác suất (P(|X_n-X|>ε) -> 0), Theo phân phối (F_n(x) -> F(x)).",
          "Luật yếu số lớn (Chebyshev / Khinchin): trung bình mẫu $\\overline{X}_n$ hội tụ theo xác suất về kỳ vọng $\\mu$ khi phương sai bị chặn (hoặc i.i.d.).",
          "Định lý giới hạn trung tâm (Lindeberg–Lévy / CLT): tổng và trung bình của nhiều BNN độc lập có kỳ vọng & phương sai hữu hạn luôn tiệm cận phân phối chuẩn."
        ],
        formulas: [
          {
            name: "Bất đẳng thức Markov & Chebyshev",
            latex: R`$$P(X \ge a) \le \frac{E[X]}{a}\ (X \ge 0,\ a>0), \qquad P(|X - E[X]| \ge \varepsilon) \le \frac{D[X]}{\varepsilon^2}$$`,
            explain: "Điều kiện đủ để dãy độc lập thỏa Luật yếu số lớn: (1/n^2) ∑_{i=1}^n D[X_i] -> 0 khi n -> ∞."
          },
          {
            name: "Tiêu chuẩn Borel–Cantelli cho hội tụ h.c.c.",
            latex: R`$$\sum_{n=1}^{\infty} P(|X_n - X| \ge \varepsilon) < \infty \ \forall \varepsilon > 0 \implies X_n \xrightarrow{\text{h.c.c.}} X$$`,
            explain: "Nếu ∑ P(|X_n - X| >= ε) = +∞ và các X_n độc lập thì X_n KHÔNG hội tụ h.c.c. về X."
          },
          {
            name: "Định lý giới hạn trung tâm (CLT)",
            latex: R`$$\overline{X}_n = \frac{1}{n}\sum_{i=1}^n X_i:\quad \frac{\overline{X}_n - \mu}{\sigma/\sqrt{n}} \xrightarrow{d} N(0,1), \qquad S_n = \sum_{i=1}^n X_i \approx N(n\mu, n\sigma^2)$$`,
            explain: "Đặt nền tảng lý thuyết cho toàn bộ phần Ước lượng và Kiểm định ở Chương 4 & 5."
          }
        ]
      }
    ],
    cheatSheet: {
      title: "Bảng tổng hợp xử lý bài toán Chương 3",
      description: "Lộ trình giải nhanh cho cả véc-tơ 2 chiều rời rạc, liên tục và bài toán hội tụ.",
      columns: ["Dạng câu hỏi", "Công thức cốt lõi", "Kiểm tra nhanh tránh sai"],
      rows: [
        ["Rời rạc 2 chiều (bảng p_{ij})", "Cộng hàng/cột ra biên; $p_{ij} = p_X(x_i)p_Y(y_j)$", "Tổng tất cả ô trong bảng PHẢI đúng bằng $1$"],
        ["Liên tục 2 chiều trên miền D", "$\\iint_D p(x,y)dxdy = 1$; cận tích phân theo biến ngoài", "Nếu miền D có đường chéo ($y<1-x$) $\\implies$ KHÔNG độc lập"],
        ["Cov và Hệ số tương quan ρ", "$\\text{Cov}(X,Y) = E[XY] - E[X]E[Y]$", "Luôn kiểm tra $-1 \\le \\rho \\le 1$"],
        ["Chứng minh hội tụ P vs h.c.c.", "Chebyshev $\\to$ hội tụ P; Borel–Cantelli $\\to$ h.c.c.", "$\\sum 1/n$ phân kỳ (không h.c.c.); $\\sum 1/n^2$ hội tụ (có h.c.c.)"],
        ["Xấp xỉ tổng/trung bình bằng CLT", "$S_n \\approx N(n\\mu, n\\sigma^2)$ hoặc $\\overline{X}_n \\approx N(\\mu, \\sigma^2/n)$", "Nhớ chia cho $\\sqrt{n}$ chứ không phải $n$ ở mẫu số chuẩn hóa"]
      ]
    },
    problemTypes: [
      {
        id: "3.1",
        title: "Dạng 3.1: BNN 2 chiều rời rạc — Bảng đồng thời, Biên, Điều kiện & F(x,y)",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Rất hay ra trong đề thi (chiếm trọn 1 câu 2–3 điểm)",
        recognition: "Lấy mẫu hai loại đối tượng cùng lúc hoặc cho bảng xác suất p_{ij}; hỏi bảng đồng thời, phân phối biên, F(x,y), độc lập và phân phối/kỳ vọng có điều kiện.",
        steps: [
          "Bước 1: Xác định tập giá trị (x_i, y_j) và điều kiện ràng buộc (ví dụ x + y <= 2 nếu chỉ lấy 2 viên bi!).",
          "Bước 2: Tính từng ô p_{ij} và kiểm tra ∑∑ p_{ij} = 1.",
          "Bước 3: Cộng hàng/cột ra phân phối biên p_X(x_i), p_Y(y_j).",
          "Bước 4: Tính phân phối có điều kiện p(y_j | x_i) = p_{ij} / p_X(x_i) rồi tính E[Y | X = x_i]."
        ],
        pitfalls: [
          "⚠️ Chú ý đếm số phần tử khi lấy bi: nếu tổng số bi loại thứ 3 chỉ có 1 hoặc 2, cần kiểm tra C_k^m với m <= k để không bị xác suất âm hoặc vượt 1.",
          "⚠️ Khi lập F(x,y) của bảng rời rạc: phải cộng dồn TẤT CẢ các ô (i', j') có x_{i'} <= x VÀ y_{j'} <= y."
        ],
        exercises: [
          {
            id: "bt-3-3",
            source: "Bài tập 3 – Chương 3 (tr. 132–133, có HDG)",
            title: "Lấy 2 bi 3 màu — Bảng đồng thời & Kiểm tra độc lập",
            statement: R`Một hộp có $3$ bi đỏ, $3$ bi xanh, $2$ bi trắng. Lấy ngẫu nhiên $2$ viên bi, gọi $X$ là số bi đỏ, $Y$ là số bi xanh. Tìm bảng phân phối xác suất $2$ chiều $(X,Y)$, phân phối biên và kiểm tra tính độc lập.`,
            hint: R`Tổng số bi là $8$, lấy $2$ bi nên $X+Y \le 2$ và $C_8^2 = 28$.`,
            solutionSteps: [
              {
                title: "Bước 1: Tính các xác suất đồng thời p(x, y)",
                body: R`Vì chỉ lấy $2$ bi nên $X, Y \in \{0, 1, 2\}$ với $X + Y \le 2$; số bi trắng lấy được là $2 - X - Y$. Với $C_8^2 = 28$:<br>- $P(0,0) = \dfrac{C_2^2}{28} = \dfrac{1}{28}$; &nbsp; $P(0,1) = \dfrac{C_3^1 C_2^1}{28} = \dfrac{6}{28} = \dfrac{3}{14}$; &nbsp; $P(0,2) = \dfrac{C_3^2}{28} = \dfrac{3}{28}$.<br>- $P(1,0) = \dfrac{C_3^1 C_2^1}{28} = \dfrac{3}{14}$; &nbsp; $P(1,1) = \dfrac{C_3^1 C_3^1}{28} = \dfrac{9}{28}$; &nbsp; $P(1,2) = 0$.<br>- $P(2,0) = \dfrac{C_3^2}{28} = \dfrac{3}{28}$; &nbsp; $P(2,1) = P(2,2) = 0$.`
              },
              {
                title: "Bước 2: Bảng phân phối 2 chiều & Phân phối biên",
                body: R`<table class="data-table center"><tr><th>$Y \backslash X$</th><th>0</th><th>1</th><th>2</th><th>$P(Y=y)$</th></tr><tr><td><b>0</b></td><td>1/28</td><td>6/28</td><td>3/28</td><td><b>10/28 = 5/14</b></td></tr><tr><td><b>1</b></td><td>6/28</td><td>9/28</td><td>0</td><td><b>15/28</b></td></tr><tr><td><b>2</b></td><td>3/28</td><td>0</td><td>0</td><td><b>3/28</b></td></tr><tr><td><b>$P(X=x)$</b></td><td><b>10/28</b></td><td><b>15/28</b></td><td><b>3/28</b></td><td><b>Tổng = 1</b></td></tr></table>`
              },
              {
                title: "Bước 3: Kiểm tra độc lập",
                body: R`Xét tại $(X=2, Y=1)$: $P(X=2)P(Y=1) = \dfrac{3}{28}\cdot\dfrac{15}{28} > 0$, trong khi $P(X=2, Y=1) = 0$. Vậy $X$ và $Y$ <b>không độc lập</b>.`
              }
            ],
            finalAnswer: R`Phân phối biên: $P(X=0)=P(Y=0)=\frac{5}{14}$, $P(X=1)=P(Y=1)=\frac{15}{28}$, $P(X=2)=P(Y=2)=\frac{3}{28}$; $X$ và $Y$ không độc lập.`
          },
          {
            id: "bt-3-4",
            source: "Bài tập 4 – Chương 3 (tr. 146)",
            title: "Bảng phân phối đồng thời 3×3 & Hàm phân phối F(x, y)",
            statement: R`Cho hai BNN rời rạc $X, Y$ có bảng phân phối đồng thời $p_{ij} = P(X=i, Y=j)$:<br><table class="data-table center"><tr><th>$i \backslash j$</th><th>$j=0$</th><th>$j=1$</th><th>$j=2$</th></tr><tr><td><b>$i=0$</b></td><td>0,10</td><td>0,05</td><td>0,05</td></tr><tr><td><b>$i=1$</b></td><td>0,15</td><td>0,20</td><td>0,10</td></tr><tr><td><b>$i=2$</b></td><td>0,05</td><td>0,15</td><td>0,15</td></tr></table>a) Viết biểu thức đầy đủ của $F(x,y)$. &nbsp; b) Tìm phân phối biên của $X, Y$.<br>c) Kiểm tra $X, Y$ có độc lập không. &nbsp; d) Tính $P(0 < X \le 2,\ 1 < Y \le 2)$.`,
            hint: R`Với $(X, Y)$ nhận giá trị nguyên $0, 1, 2$, biến cố $\{0 < X \le 2, 1 < Y \le 2\}$ chỉ gồm các cặp $(1,2)$ và $(2,2)$.`,
            solutionSteps: [
              {
                title: "b) Phân phối biên & c) Kiểm tra độc lập",
                body: R`- Biên của $X$: $p_X(0) = 0{,}20$, $p_X(1) = 0{,}45$, $p_X(2) = 0{,}35$ (tổng $= 1$).<br>- Biên của $Y$: $p_Y(0) = 0{,}30$, $p_Y(1) = 0{,}40$, $p_Y(2) = 0{,}30$ (tổng $= 1$).<br>- Kiểm tra độc lập: $p_X(0)p_Y(0) = 0{,}20 \cdot 0{,}30 = 0{,}06 \neq p_{00} = 0{,}10 \implies X$ và $Y$ <b>không độc lập</b>.`
              },
              {
                title: "a) Hàm phân phối đồng thời F(x,y) = P(X <= x, Y <= y)",
                body: R`Chia mặt phẳng thành lưới các miền giá trị tích lũy:<br>- $F(x,y) = 0$ nếu $x < 0$ hoặc $y < 0$.<br>- Với $0 \le x < 1$: $F = 0{,}10$ ($0\le y<1$); $0{,}15$ ($1\le y<2$); $0{,}20$ ($y\ge 2$).<br>- Với $1 \le x < 2$: $F = 0{,}25$ ($0\le y<1$); $0{,}50$ ($1\le y<2$); $0{,}65$ ($y\ge 2$).<br>- Với $x \ge 2$: $F = 0{,}30$ ($0\le y<1$); $0{,}70$ ($1\le y<2$); $1{,}00$ ($y\ge 2$).`
              },
              {
                title: "d) Tính P(0 < X <= 2, 1 < Y <= 2)",
                body: R`Do $X, Y$ nguyên, $0 < X \le 2 \iff X \in \{1, 2\}$ và $1 < Y \le 2 \iff Y = 2$.<br>$$P(0 < X \le 2,\ 1 < Y \le 2) = p_{12} + p_{22} = 0{,}10 + 0{,}15 = 0{,}25.$$`
              }
            ],
            finalAnswer: R`b) $p_X=(0{,}20;\ 0{,}45;\ 0{,}35)$, $p_Y=(0{,}30;\ 0{,}40;\ 0{,}30)$; c) Không độc lập; d) $0{,}25$.`
          },
          {
            id: "bt-3-5",
            source: "Bài tập 5 – Chương 3 (tr. 153 / 195)",
            title: "Phân phối có điều kiện, E(Y|X=1), E(X|Y=1) & E[XY]",
            statement: R`Giả sử $(X, Y)$ có bảng phân phối đồng thời:<br><table class="data-table center"><tr><th>$Y \backslash X$</th><th>0</th><th>1</th><th>2</th></tr><tr><td><b>0</b></td><td>0,1</td><td>0,1</td><td>0,2</td></tr><tr><td><b>1</b></td><td>0,1</td><td>0,3</td><td>0,2</td></tr></table>1. Tìm phân phối có điều kiện $P(Y|X)$.<br>2. Tính $E(Y|X=1)$ và $E(X|Y=1)$. &nbsp; 3. Tính $E[XY]$.`,
            hint: R`Cộng cột để lấy $p_X(0)=0{,}2,\ p_X(1)=0{,}4,\ p_X(2)=0{,}4$; cộng hàng để lấy $p_Y(0)=0{,}4,\ p_Y(1)=0{,}6$.`,
            solutionSteps: [
              {
                title: "1. Phân phối biên & Phân phối có điều kiện P(Y|X)",
                body: R`Biên: $p_X(0)=0{,}2,\ p_X(1)=0{,}4,\ p_X(2)=0{,}4$; $p_Y(0)=0{,}4,\ p_Y(1)=0{,}6$.<br>- Khi $X=0$: $P(Y=0|X=0) = \frac{0{,}1}{0{,}2}=0{,}5$, $P(Y=1|X=0)=0{,}5$.<br>- Khi $X=1$: $P(Y=0|X=1) = \frac{0{,}1}{0{,}4}=0{,}25$, $P(Y=1|X=1)=\frac{0{,}3}{0{,}4}=0{,}75$.<br>- Khi $X=2$: $P(Y=0|X=2) = \frac{0{,}2}{0{,}4}=0{,}5$, $P(Y=1|X=2)=0{,}5$.`
              },
              {
                title: "2. Kỳ vọng có điều kiện & 3. E[XY]",
                body: R`$$E(Y|X=1) = 0\cdot 0{,}25 + 1\cdot 0{,}75 = 0{,}75$$
Với $Y=1$: $P(X=0|Y=1)=\frac{0{,}1}{0{,}6}=\frac{1}{6}$, $P(X=1|Y=1)=\frac{0{,}3}{0{,}6}=\frac{1}{2}$, $P(X=2|Y=1)=\frac{0{,}2}{0{,}6}=\frac{1}{3}$.
$$E(X|Y=1) = 0\cdot\frac{1}{6} + 1\cdot\frac{1}{2} + 2\cdot\frac{1}{3} = \frac{7}{6} \approx 1{,}1667.$$
$$E[XY] = \sum_{x,y} xy\,p(x,y) = 1\cdot 1\cdot 0{,}3 + 2\cdot 1\cdot 0{,}2 = 0{,}3 + 0{,}4 = 0{,}7.$$`
              }
            ],
            finalAnswer: R`$E(Y|X=1) = 0{,}75$; &nbsp; $E(X|Y=1) = \dfrac{7}{6} \approx 1{,}1667$; &nbsp; $E[XY] = 0{,}7$.`
          }
        ]
      },
      {
        id: "3.2",
        title: "Dạng 3.2: BNN 2 chiều liên tục — Tích phân kép, Mật độ biên & Độc lập",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Xuất hiện thường xuyên trong phần phân loại điểm cao",
        recognition: "Cho hàm mật độ p(x,y) trên hình chữ nhật [a,b]x[c,d], góc phần tư x,y>0, hoặc miền tam giác.",
        steps: [
          "Bước 1: Giải ∬_D p(x,y) dx dy = 1 để tìm hằng số k.",
          "Bước 2: Tính mật độ biên p_X(x) = ∫ p(x,y)dy (chú ý cận của y theo x nếu D là tam giác!) và p_Y(y) = ∫ p(x,y)dx.",
          "Bước 3: Kiểm tra p(x,y) == p_X(x)p_Y(y) trên toàn mặt phẳng R^2 để kết luận độc lập.",
          "Bước 4: Tính xác suất trên miền yêu cầu bằng tích phân kép."
        ],
        pitfalls: [
          "⚠️ Sai cận tích phân khi miền D là tam giác (0 < x < 1, 0 < y < 1-x): khi tính p_Y(y) phải lấy cận x chạy từ 0 đến 1-y!",
          "⚠️ Ghi thiếu điều kiện '0 < x < 1' khi viết hàm mật độ biên p_X(x), dễ dẫn đến sai khi kiểm tra độc lập."
        ],
        exercises: [
          {
            id: "bt-3-10",
            source: "Bài tập 10 – Chương 3 (tr. 196)",
            title: "Hàm mật độ p(x,y) = k(x + y) trên hình vuông [0, 1]²",
            statement: R`Cho hàm mật độ xác suất hai chiều $p(x,y) = \begin{cases} k(x+y), & 0 \le x \le 1,\ 0 \le y \le 1 \\ 0, & \text{ngược lại.} \end{cases}$<br>1. Xác định hằng số $k$. &nbsp; 2. Tính $p_X(x)$ và $p_Y(y)$. &nbsp; 3. Xác định $F_X(x), F_Y(y)$.<br>4. Tính $P\!\left(X \le \frac{1}{2},\ Y \ge \frac{1}{2}\right)$. &nbsp; 5. Kiểm tra $X, Y$ có độc lập không.`,
            hint: R`Tích phân trên $[0,1]^2$: $\int_0^1 \int_0^1 (x+y)\,dy\,dx = \frac{1}{2} + \frac{1}{2} = 1$.`,
            solutionSteps: [
              {
                title: "1. Tìm k & 2. Mật độ biên",
                body: R`$$\int_0^1 \int_0^1 k(x+y)\,dy\,dx = k\int_0^1 \left(x + \frac{1}{2}\right)dx = k\left(\frac{1}{2}+\frac{1}{2}\right) = k = 1 \implies k = 1.$$
- Với $0 \le x \le 1$: $p_X(x) = \int_0^1 (x+y)\,dy = x + \dfrac{1}{2}$ (bằng $0$ ngoài $[0,1]$).<br>- Tương tự với $0 \le y \le 1$: $p_Y(y) = y + \dfrac{1}{2}$ (bằng $0$ ngoài $[0,1]$).`
              },
              {
                title: "3. Hàm phân phối biên, 4. Tính xác suất & 5. Độc lập",
                body: R`3. $F_X(x) = \int_0^x (t+\frac{1}{2})dt = \frac{x^2+x}{2}$ với $0\le x\le 1$ ($0$ khi $x<0$, $1$ khi $x>1$); tương tự cho $F_Y(y)$.<br>4. $P(X \le 1/2, Y \ge 1/2) = \int_0^{1/2}\int_{1/2}^1 (x+y)\,dy\,dx = \int_0^{1/2} \left(\frac{x}{2} + \frac{3}{8}\right)dx = \frac{1}{16} + \frac{3}{16} = \frac{1}{4} = 0{,}25$.<br>5. Vì $p_X(x)p_Y(y) = (x+\frac{1}{2})(y+\frac{1}{2}) \neq x + y = p(x,y)$ nên $X, Y$ <b>không độc lập</b>.`
              }
            ],
            finalAnswer: R`$k = 1$; $p_X(x) = x+\frac{1}{2}$, $p_Y(y) = y+\frac{1}{2}$; $P = 0{,}25$; không độc lập.`
          },
          {
            id: "bt-3-11",
            source: "Bài tập 11 – Chương 3 (tr. 196–197)",
            title: "Mật độ hàm mũ 2 chiều ce^{-(x+2y)}",
            statement: R`Một biến ngẫu nhiên hai chiều $(X,Y)$ có hàm mật độ $p(x,y) = \begin{cases} c\,e^{-(x+2y)}, & x > 0,\ y > 0 \\ 0, & \text{ngược lại.} \end{cases}$<br>1. Xác định hằng số $c$. &nbsp; 2. Tính hàm phân phối đồng thời $F(x,y)$.<br>3. Tính $P(1 < X < 3,\ 0 < Y < 2)$. &nbsp; 4. Tính $E[X], E[Y]$. &nbsp; 5. Tính $\text{Cov}(X,Y)$.`,
            hint: R`$e^{-(x+2y)} = e^{-x}\cdot e^{-2y}$ tách biến hoàn toàn trên góc phần tư $x>0, y>0$, suy ra $X, Y$ độc lập!`,
            solutionSteps: [
              {
                title: "1. Tìm hằng số c & 2. Hàm phân phối F(x, y)",
                body: R`$$\int_0^{+\infty}\int_0^{+\infty} c e^{-x} e^{-2y}\,dy\,dx = c\left(\int_0^\infty e^{-x}dx\right)\left(\int_0^\infty e^{-2y}dy\right) = c \cdot 1 \cdot \frac{1}{2} = 1 \implies c = 2.$$
Với $x > 0, y > 0$: $F(x,y) = \int_0^x e^{-u}du \int_0^y 2e^{-2v}dv = (1-e^{-x})(1-e^{-2y})$ (và bằng $0$ nếu $x\le 0$ hoặc $y\le 0$).`
              },
              {
                title: "3. Xác suất, 4. Kỳ vọng & 5. Cov(X,Y)",
                body: R`3. $P(1<X<3, 0<Y<2) = \left(\int_1^3 e^{-x}dx\right)\left(\int_0^2 2e^{-2y}dy\right) = (e^{-1}-e^{-3})(1-e^{-4}) \approx 0{,}3181 \cdot 0{,}9817 \approx 0{,}3123$.<br>4. Vì $p(x,y) = (e^{-x})\cdot(2e^{-2y}) = p_X(x)p_Y(y)$ nên $X \sim \text{Exp}(\theta=1)$, $Y \sim \text{Exp}(\theta=1/2)$ độc lập $\implies E[X] = 1$, $E[Y] = \dfrac{1}{2}$.<br>5. Do $X, Y$ độc lập nên $\text{Cov}(X,Y) = 0$.`
              }
            ],
            finalAnswer: R`$c = 2$; $F(x,y)=(1-e^{-x})(1-e^{-2y})\ (x,y>0)$; $P \approx 0{,}3123$; $E[X]=1$, $E[Y]=\frac{1}{2}$; $\text{Cov}(X,Y)=0$.`
          }
        ]
      },
      {
        id: "3.3",
        title: "Dạng 3.3: Cov(X,Y), Hệ số tương quan ρ(X,Y) & Kỳ vọng có điều kiện",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Dạng tổng hợp quan trọng nhất của Chương 3",
        recognition: "Yêu cầu tính đầy đủ Cov(X,Y), ρ_XY, và E[Y | X = x] hoặc E[X | Y = y] từ hàm mật độ p(x,y).",
        steps: [
          "Bước 1: Tìm k, các mật độ biên p_X(x), p_Y(y) và kiểm tra lại ∫ p_X(x)dx = 1.",
          "Bước 2: Tính E[X], D[X], E[Y], D[Y] từ các mật độ biên.",
          "Bước 3: Tính E[XY] = ∬ xy p(x,y)dxdy -> Cov(X,Y) = E[XY] - E[X]E[Y] -> ρ_XY = Cov(X,Y)/sqrt(D[X]D[Y]).",
          "Bước 4: Lập mật độ có điều kiện p(y|x) = p(x,y)/p_X(x) và lấy tích phân ∫ y p(y|x) dy."
        ],
        pitfalls: [
          "⚠️ Tính sai tích phân E[XY] trên miền tam giác do đặt sai cận y (phải là y từ 0 đến 1-x).",
          "⚠️ Quên biến đổi E[Y | X = x] là một HÀM THEO x (không phải một hằng số, trừ khi X và Y độc lập)."
        ],
        exercises: [
          {
            id: "bt-3-14",
            source: "Bài tập 14 – Chương 3 (tr. 197–198)",
            title: "Mật độ tuyến tính trên tam giác (Cov, ρ, E[Y|X=x])",
            statement: R`Cho véc-tơ ngẫu nhiên $(X,Y)$ có hàm mật độ $p(x,y) = \begin{cases} k(x+y), & 0<x<1,\ 0<y<1-x \\ 0, & \text{ngược lại.} \end{cases}$<br>1. Tìm $k$. &nbsp; 2. Tìm $p_X(x), p_Y(y)$. &nbsp; 3. Tính $P(X < 0{,}5)$ và $P(Y > 0{,}5)$.<br>4. Tính $E[X], E[Y], D(X), D(Y)$. &nbsp; 5. Tính $\text{Cov}(X,Y)$ và $\rho_{XY}$. &nbsp; 6. Tìm $E[Y \mid X = x]$.`,
            hint: R`Hàm mật độ và miền tam giác $x+y<1$ đối xứng hoàn toàn giữa $X$ và $Y$, nên $p_X$ và $p_Y$ có dạng giống hệt nhau!`,
            solutionSteps: [
              {
                title: "1. Tìm k & 2. Mật độ biên",
                body: R`$$\int_0^1 \int_0^{1-x} k(x+y)\,dy\,dx = k\int_0^1 \left[x(1-x)+\frac{(1-x)^2}{2}\right]dx = k\int_0^1 \frac{1-x^2}{2}\,dx = \frac{k}{3} = 1 \implies k = 3.$$
Với $0 < x < 1$: $p_X(x) = \int_0^{1-x} 3(x+y)\,dy = \dfrac{3}{2}(1-x^2)$.<br>Do tính đối xứng $x \leftrightarrow y$, với $0 < y < 1$: $p_Y(y) = \dfrac{3}{2}(1-y^2)$.`
              },
              {
                title: "3. Xác suất & 4. Kỳ vọng, Phương sai",
                body: R`3. $P(X < 0{,}5) = \int_0^{0{,}5} \frac{3}{2}(1-x^2)\,dx = \frac{3}{2}\left(\frac{1}{2}-\frac{1}{24}\right) = \dfrac{11}{16} = 0{,}6875$.<br>Tương tự, $P(Y > 0{,}5) = 1 - P(Y \le 0{,}5) = 1 - \dfrac{11}{16} = \dfrac{5}{16} = 0{,}3125$.<br>4. $E[X] = E[Y] = \int_0^1 \frac{3}{2}(x - x^3)\,dx = \frac{3}{2}\left(\frac{1}{2}-\frac{1}{4}\right) = \dfrac{3}{8}$.<br>$E[X^2] = \int_0^1 \frac{3}{2}(x^2 - x^4)\,dx = \frac{3}{2}\left(\frac{1}{3}-\frac{1}{5}\right) = \dfrac{1}{5} \implies D(X) = D(Y) = \frac{1}{5} - \frac{9}{64} = \dfrac{19}{320}$.`
              },
              {
                title: "5. Cov(X,Y), ρ_XY & 6. E[Y | X = x]",
                body: R`$$E[XY] = 3\int_0^1 \int_0^{1-x} xy(x+y)\,dy\,dx = 3\int_0^1 \left[\frac{x^2(1-x)^2}{2} + \frac{x(1-x)^3}{3}\right]dx = 3\left(\frac{1}{60}+\frac{1}{60}\right) = \frac{1}{10}$$
$$\text{Cov}(X,Y) = \frac{1}{10} - \left(\frac{3}{8}\right)^2 = \frac{1}{10} - \frac{9}{64} = -\frac{13}{320}, \qquad \rho_{XY} = \frac{-13/320}{19/320} = -\frac{13}{19} \approx -0{,}6842.$$
6. Với $0 < x < 1$, mật độ có điều kiện $p(y|x) = \dfrac{3(x+y)}{\frac{3}{2}(1-x^2)} = \dfrac{2(x+y)}{1-x^2}$ ($0 < y < 1-x$):
$$E[Y|X=x] = \int_0^{1-x} y\frac{2(x+y)}{1-x^2}\,dy = \frac{2}{1-x^2}\left[\frac{x(1-x)^2}{2} + \frac{(1-x)^3}{3}\right] = \frac{(1-x)(x+2)}{3(1+x)}.$$`
              }
            ],
            finalAnswer: R`$k=3$; $E[X]=E[Y]=\frac{3}{8}$; $D(X)=D(Y)=\frac{19}{320}$; $\text{Cov}=-\frac{13}{320}$; $\rho_{XY}=-\frac{13}{19}$; $E[Y|X=x]=\frac{(1-x)(x+2)}{3(1+x)}$.`
          },
          {
            id: "bt-3-15",
            source: "Bài tập 15 – Chương 3 (tr. 198)",
            title: "Mật độ bậc hai trên hình chữ nhật (0 < x < 2, 0 < y < 1)",
            statement: R`Cho véc-tơ ngẫu nhiên $(X,Y)$ có hàm mật độ $p(x,y) = \begin{cases} k(2x+y^2), & 0<x<2,\ 0<y<1 \\ 0, & \text{ngược lại.} \end{cases}$<br>1. Xác định $k$. &nbsp; 2. Tìm $p_X(x), p_Y(y)$. &nbsp; 3. Tính $P(0{,}5 < X < 1{,}5,\ Y > 0{,}5)$.<br>4. Tính $E[X], E[Y], D(X), D(Y)$. &nbsp; 5. Tính $\text{Cov}(X,Y), \rho_{XY}$. &nbsp; 6. Tìm $E[X \mid Y = y]$.`,
            hint: R`$\int_0^2 \int_0^1 (2x+y^2)\,dy\,dx = \int_0^2 (2x + \frac{1}{3})\,dx = 4 + \frac{2}{3} = \frac{14}{3}$.`,
            solutionSteps: [
              {
                title: "1. Tìm k & 2. Mật độ biên",
                body: R`$$k = \frac{3}{14}$$
- $p_X(x) = \frac{3}{14}\int_0^1 (2x+y^2)dy = \dfrac{6x+1}{14}$ ($0<x<2$).<br>- $p_Y(y) = \frac{3}{14}\int_0^2 (2x+y^2)dx = \frac{3}{14}(4+2y^2) = \dfrac{6+3y^2}{7}$ ($0<y<1$).`
              },
              {
                title: "3. Xác suất & 4. Đặc trưng",
                body: R`3. $P(0{,}5<X<1{,}5, Y>0{,}5) = \frac{3}{14}\int_{0{,}5}^{1{,}5}\int_{0{,}5}^1 (2x+y^2)dydx = \frac{3}{14}\cdot\frac{31}{24} = \dfrac{31}{112} \approx 0{,}2768$.<br>4. $E[X] = \int_0^2 \frac{6x^2+x}{14}dx = \dfrac{9}{7}$; &nbsp; $E[X^2] = \frac{40}{21} \implies D(X) = \frac{40}{21} - \frac{81}{49} = \dfrac{37}{147}$.<br>$E[Y] = \int_0^1 \frac{6y+3y^3}{7}dy = \dfrac{15}{28}$; &nbsp; $E[Y^2] = \frac{13}{35} \implies D(Y) = \frac{13}{35} - \frac{225}{784} = \dfrac{331}{3920}$.`
              },
              {
                title: "5. Cov, ρ_XY & 6. E[X | Y = y]",
                body: R`$$E[XY] = \frac{3}{14}\int_0^2 \int_0^1 xy(2x+y^2)dydx = \frac{3}{14}\int_0^2 \left(x^2+\frac{x}{4}\right)dx = \frac{19}{28}$$
$$\text{Cov}(X,Y) = \frac{19}{28} - \frac{9}{7}\cdot\frac{15}{28} = -\frac{1}{98}, \qquad \rho_{XY} = \frac{-1/98}{\sqrt{(37/147)(331/3920)}} \approx -0{,}0700.$$
6. $p(x|y) = \dfrac{2x+y^2}{4+2y^2}$ ($0<x<2$), suy ra:
$$E[X|Y=y] = \frac{1}{4+2y^2}\int_0^2 (2x^2+xy^2)\,dx = \frac{\frac{16}{3} + 2y^2}{4 + 2y^2} = \frac{8 + 3y^2}{6 + 3y^2}.$$`
              }
            ],
            finalAnswer: R`$k=\frac{3}{14}$; $P=\frac{31}{112}$; $\text{Cov}=-\frac{1}{98}$; $\rho_{XY}\approx -0{,}0700$; $E[X|Y=y]=\frac{8+3y^2}{6+3y^2}$.`
          }
        ]
      },
      {
        id: "3.4",
        title: "Dạng 3.4: Bất đẳng thức Chebyshev, Hội tụ & Luật yếu số lớn",
        priority: "standard",
        priorityLabel: "Cơ bản",
        frequency: "Thường xuất hiện ở câu hỏi lý thuyết / chứng minh ngắn",
        recognition: "Cho dãy BNN (X_n) và yêu cầu chứng minh hội tụ theo xác suất, kiểm tra hội tụ h.c.c., hoặc áp dụng Luật yếu số lớn.",
        steps: [
          "Bước 1: Chứng minh hội tụ theo xác suất về c: tính trực tiếp P(|X_n - c| >= ε) hoặc chặn bằng Chebyshev D[X_n]/ε^2 -> 0.",
          "Bước 2: Kiểm tra hội tụ h.c.c.: xét tổng chuỗi ∑ P(|X_n - c| >= ε) theo Borel–Cantelli.",
          "Bước 3: Hội tụ theo trung bình bình phương L^2: kiểm tra E[(X_n - X)^2] -> 0."
        ],
        pitfalls: [
          "Hội tụ theo xác suất KHÔNG suy ra hội tụ h.c.c. (ví dụ Bài tập 32: chuỗi ∑ 1/n phân kỳ!)."
        ],
        exercises: [
          {
            id: "bt-3-32",
            source: "Bài tập 32 – Chương 3 (tr. 227)",
            title: "Phân biệt hội tụ theo xác suất và hội tụ hầu chắc chắn",
            statement: R`Cho dãy biến ngẫu nhiên $(X_n)$ độc lập xác định như sau: $X_n = \begin{cases} 1 & \text{với xác suất } \frac{1}{n}, \\ 0 & \text{với xác suất } 1-\frac{1}{n}. \end{cases}$<br>a) Chứng minh rằng $X_n \xrightarrow{P} 0$. &nbsp; b) Dãy $(X_n)$ có hội tụ hầu chắc chắn về $0$ không?`,
            hint: R`Chuỗi $\sum_{n=1}^\infty \frac{1}{n} = +\infty$, áp dụng bổ đề Borel–Cantelli thứ hai (do $X_n$ độc lập).`,
            solutionSteps: [
              {
                title: "a) Chứng minh hội tụ theo xác suất",
                body: R`Với mọi $\varepsilon \in (0, 1)$, ta có:
$$P(|X_n - 0| \ge \varepsilon) = P(X_n = 1) = \frac{1}{n} \xrightarrow{n \to \infty} 0 \implies X_n \xrightarrow{P} 0.$$`
              },
              {
                title: "b) Kiểm tra hội tụ hầu chắc chắn (h.c.c.)",
                body: R`Vì $\sum_{n=1}^{\infty} P(X_n = 1) = \sum_{n=1}^{\infty} \frac{1}{n} = +\infty$ và các biến cố $\{X_n = 1\}$ độc lập nên theo bổ đề Borel–Cantelli thứ hai, với xác suất $1$, biến cố $\{X_n = 1\}$ xảy ra vô hạn lần. Do đó $X_n$ <b>không</b> hội tụ hầu chắc chắn về $0$.`
              }
            ],
            finalAnswer: R`a) $X_n \xrightarrow{P} 0$; &nbsp; b) Không hội tụ hầu chắc chắn.`
          },
          {
            id: "bt-3-39",
            source: "Bài tập 39 – Chương 3 (tr. 228–229)",
            title: "Chứng minh hội tụ h.c.c. và L² khi D(X_n) = 1/n²",
            statement: R`Giả sử $(X_n)$ là dãy các biến ngẫu nhiên sao cho $E(X_n) = 0$ và $D(X_n) = \dfrac{1}{n^2}$.<br>a) Chứng minh rằng $X_n \xrightarrow{\text{h.c.c.}} 0$. &nbsp; b) Dãy $(X_n)$ có hội tụ theo trung bình bình phương không?`,
            hint: R`Dùng Chebyshev chặn $P(|X_n| \ge \varepsilon) \le \frac{1}{n^2 \varepsilon^2}$ rồi dùng $\sum \frac{1}{n^2} < \infty$.`,
            solutionSteps: [
              {
                title: "a) Hội tụ hầu chắc chắn",
                body: R`Với mọi $\varepsilon > 0$, theo bất đẳng thức Chebyshev:
$$P(|X_n - 0| \ge \varepsilon) \le \frac{D(X_n)}{\varepsilon^2} = \frac{1}{n^2 \varepsilon^2}.$$
Suy ra $\sum_{n=1}^\infty P(|X_n| \ge \varepsilon) \le \frac{1}{\varepsilon^2}\sum_{n=1}^\infty \frac{1}{n^2} < \infty$. Theo tiêu chuẩn Borel–Cantelli, $X_n \xrightarrow{\text{h.c.c.}} 0$.`
              },
              {
                title: "b) Hội tụ theo trung bình bình phương (L²)",
                body: R`Ta có $E[(X_n - 0)^2] = D(X_n) + (E[X_n])^2 = \dfrac{1}{n^2} + 0 \xrightarrow{n\to\infty} 0$.<br>Vậy dãy $(X_n)$ <b>có</b> hội tụ về $0$ theo trung bình bình phương ($X_n \xrightarrow{L^2} 0$).`
              }
            ],
            finalAnswer: R`a) $X_n \xrightarrow{\text{h.c.c.}} 0$; &nbsp; b) Có hội tụ theo $L^2$.`
          }
        ]
      },
      {
        id: "3.5",
        title: "Dạng 3.5: Định lý giới hạn trung tâm (CLT) & Ứng dụng cảm biến",
        priority: "important",
        priorityLabel: "Cần chú ý",
        frequency: "Nền tảng giải thích cho ước lượng mẫu ở Chương 4",
        recognition: "Xét tổng $S_n = \\sum X_i$ hoặc trung bình $\\overline{X}_n = \\frac{1}{n}\\sum X_i$ của $n$ biến i.i.d.; yêu cầu tính xác suất xấp xỉ hoặc chứng minh hội tụ về tham số thực.",
        steps: [
          "Bước 1: Tính kỳ vọng $\\mu = E[X_i]$ và phương sai $\\sigma^2 = D[X_i]$.",
          "Bước 2: Áp dụng CLT: $S_n \\approx N(n\\mu, n\\sigma^2)$ hoặc $\\overline{X}_n \\approx N(\\mu, \\sigma^2/n)$.",
          "Bước 3: Chuẩn hóa về $Z \\sim N(0, 1)$ và tra Bảng 3 $\\Phi(z)$."
        ],
        pitfalls: [
          "Nhầm độ lệch chuẩn của $S_n$ là $\\sigma\\sqrt{n}$, còn của $\\overline{X}_n$ là $\\sigma/\\sqrt{n}$."
        ],
        exercises: [
          {
            id: "vd-3-6-17",
            source: "Ví dụ 3.6.17 – Giáo trình (tr. 216)",
            title: "Xấp xỉ CLT cho tổng 12 biến phân phối đều U(0, 1)",
            statement: R`Giả sử $X_1, X_2, \dots, X_{12}$ là các biến ngẫu nhiên độc lập, mỗi biến có phân phối đều trên khoảng $(0, 1)$. Xét tổng $S_{12} = X_1 + X_2 + \dots + X_{12}$. Áp dụng Định lý giới hạn trung tâm để tính gần đúng $P(5 \le S_{12} \le 7)$.`,
            hint: R`Với $X_i \sim U(0,1)$ thì $E[X_i] = 1/2$ và $D[X_i] = 1/12$.`,
            solutionSteps: [
              {
                title: "Bước 1: Tính kỳ vọng và phương sai của S_12",
                body: R`Mỗi $X_i \sim U(0,1)$ có $E[X_i] = \frac{1}{2}$ và $D[X_i] = \frac{1}{12}$.<br>Do đó $E[S_{12}] = 12 \cdot \frac{1}{2} = 6$, và $D[S_{12}] = 12 \cdot \frac{1}{12} = 1 \implies \sigma_{S_{12}} = 1$.`
              },
              {
                title: "Bước 2: Xấp xỉ chuẩn theo CLT",
                body: R`Theo Định lý giới hạn trung tâm, $S_{12} \approx N(6, 1)$:<br>$$P(5 \le S_{12} \le 7) \approx P\!\left(\frac{5-6}{1} \le Z \le \frac{7-6}{1}\right) = \Phi(1) - \Phi(-1) = 2\Phi(1) - 1 \approx 2(0{,}8413) - 1 = 0{,}6826.$$`
              }
            ],
            finalAnswer: R`$P(5 \le S_{12} \le 7) \approx 0{,}6826$.`
          },
          {
            id: "bt-3-40",
            source: "Bài tập 40 – Chương 3 (tr. 229)",
            title: "Cảm biến đo nhiệt độ có nhiễu (Luật yếu số lớn)",
            statement: R`Một cảm biến đo nhiệt độ mỗi giây, thu được giá trị $X_i = \theta + \varepsilon_i$, trong đó $\varepsilon_i$ là nhiễu ngẫu nhiên độc lập có kỳ vọng bằng $0$ và phương sai $\sigma^2$.<br>a) Đặt $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$. Chứng minh rằng $\overline{X}_n \xrightarrow{P} \theta$.<br>b) Giải thích ý nghĩa thực nghiệm của kết quả trên trong việc hiệu chỉnh cảm biến.`,
            hint: R`Tính $E[\overline{X}_n] = \theta$ và $D[\overline{X}_n] = \sigma^2/n$ rồi dùng bất đẳng thức Chebyshev.`,
            solutionSteps: [
              {
                title: "a) Chứng minh hội tụ theo xác suất",
                body: R`Ta có $E[X_i] = \theta + E[\varepsilon_i] = \theta$ và $D[X_i] = D[\varepsilon_i] = \sigma^2$.<br>Do các $X_i$ độc lập nên $E[\overline{X}_n] = \theta$ và $D[\overline{X}_n] = \dfrac{1}{n^2}\sum_{i=1}^n \sigma^2 = \dfrac{\sigma^2}{n}$.<br>Với mọi $\delta > 0$, theo bất đẳng thức Chebyshev:
$$P(|\overline{X}_n - \theta| \ge \delta) \le \frac{D[\overline{X}_n]}{\delta^2} = \frac{\sigma^2}{n\delta^2} \xrightarrow{n \to \infty} 0 \implies \overline{X}_n \xrightarrow{P} \theta.$$`
              },
              {
                title: "b) Ý nghĩa thực nghiệm",
                body: R`Dù mỗi phép đo riêng lẻ luôn bị nhiễu $\varepsilon_i$ làm lệch khỏi nhiệt độ thật $\theta$, nhưng khi lấy trung bình nhiều lần đo liên tiếp ($n$ lớn), phương sai sai số giảm theo $\sigma^2/n$ và trung bình đo $\overline{X}_n$ hội tụ về giá trị thật $\theta$. Đó là cơ sở để lọc nhiễu và hiệu chỉnh cảm biến trong kỹ thuật.`
              }
            ],
            finalAnswer: R`a) $\overline{X}_n \xrightarrow{P} \theta$ nhờ $D[\overline{X}_n] = \sigma^2/n \to 0$; b) Tăng số lần đo $n$ giúp triệt tiêu nhiễu ngẫu nhiên.`
          }
        ]
      }
    ]
  });
})();
