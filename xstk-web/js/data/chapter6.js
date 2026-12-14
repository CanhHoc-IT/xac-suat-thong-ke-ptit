window.XSTK_DATA = window.XSTK_DATA || { chapters: [] };

(function () {
  const R = String.raw;

  window.XSTK_DATA.chapters.push({
    id: 6,
    slug: "chuong-6",
    shortTitle: "Chương 6",
    title: "Tương quan và hồi quy tuyến tính",
    pages: "Trang 377–387 (PDF 380–390)",
    examWeight: "Cao — Rất hay ra câu tổng hợp tính r và lập đường hồi quy (nhất là bảng ghép nhóm 2 chiều)",
    overview:
      "Chương 6 phân tích mối liên hệ tuyến tính giữa hai đại lượng ngẫu nhiên X và Y qua dữ liệu thực nghiệm: tính hệ số tương quan mẫu r, xác định đường hồi quy tuyến tính thực nghiệm ŷ = ax + b bằng phương pháp bình phương tối thiểu, đánh giá mức độ phù hợp R² và dự báo.",
    keyTakeaways: [
      "Luôn kiểm tra -1 <= r <= 1. Nếu |r| càng gần 1, tương quan tuyến tính càng chặt; r > 0 là đồng biến, r < 0 là nghịch biến.",
      "Đường hồi quy thực nghiệm ŷ = ax + b luôn đi qua điểm trung bình (x̄, ȳ), và hệ số góc a cùng dấu với r.",
      "Với dữ liệu nhóm (bảng tần số n_i hoặc bảng chéo 2 chiều n_{ij}), MỌI tổng ∑x, ∑y, ∑x², ∑y², ∑xy đều PHẢI nhân trọng số tần số n_i (hoặc n_{ij}), và cỡ mẫu là n = ∑ n_{ij} (không phải số ô!).",
      "Chú ý bài toán dự báo ngược từ Y sang X: cách chuẩn thống kê là lập hồi quy X theo Y (x̂ = a'y + b'), khác nhẹ với việc giải ngược x = (y - b)/a từ ŷ = ax + b."
    ],
    sections: [
      {
        code: "6.1",
        title: "Tương quan tuyến tính",
        summary: "Hệ số tương quan lý thuyết ρ(X,Y), tính chất của hệ số tương quan và công thức tính hệ số tương quan mẫu r.",
        concepts: [
          "Đo mức độ chặt chẽ của mối quan hệ tuyến tính giữa X và Y.",
          "Nếu X, Y độc lập => ρ(X,Y) = 0; chiều ngược lại nói chung không đúng (trừ phân phối chuẩn 2 chiều).",
          "Phân loại thực hành: |r| >= 0,8 (rất chặt), 0,5 <= |r| < 0,8 (khá chặt/trung bình), |r| < 0,3 (yếu)."
        ],
        formulas: [
          {
            name: "Hệ số tương quan lý thuyết ρ(X,Y) & Hệ số tương quan mẫu r (dữ liệu đơn)",
            latex: R`$$\rho(X,Y) = \frac{E[(X-EX)(Y-EY)]}{\sqrt{D[X]\,D[Y]}} = \frac{E[XY]-EX\cdot EY}{\sqrt{D[X]\,D[Y]}}$$
$$r = \frac{\overline{xy} - \overline{x}\,\overline{y}}{\hat{s}_x\,\hat{s}_y} = \frac{n\sum_{i=1}^n x_i y_i - \left(\sum_{i=1}^n x_i\right)\left(\sum_{i=1}^n y_i\right)}{\sqrt{\left[n\sum_{i=1}^n x_i^2 - \left(\sum_{i=1}^n x_i\right)^2\right]\left[n\sum_{i=1}^n y_i^2 - \left(\sum_{i=1}^n y_i\right)^2\right]}}$$`,
            explain: "Khi bấm máy tính hoặc tính tay bằng công thức 5 tổng, giữ ít nhất 4–6 chữ số có nghĩa ở bước trung gian để không lệch dấu!"
          },
          {
            name: "Hệ số tương quan mẫu cho dữ liệu nhóm (tần số n_{ij})",
            latex: R`$$n = \sum_{i,j} n_{ij},\quad \overline{x} = \frac{1}{n}\sum n_{ij} x_j,\quad \overline{y} = \frac{1}{n}\sum n_{ij} y_i,\quad \overline{xy} = \frac{1}{n}\sum n_{ij} x_j y_i$$
$$\hat{s}_x^2 = \frac{1}{n}\sum n_{ij} x_j^2 - \overline{x}^2,\qquad \hat{s}_y^2 = \frac{1}{n}\sum n_{ij} y_i^2 - \overline{y}^2,\qquad r = \frac{\overline{xy} - \overline{x}\,\overline{y}}{\hat{s}_x\,\hat{s}_y}$$`,
            explain: "Nên tính tổng tần số hàng m_i (cho Y) và tổng tần số cột k_j (cho X) trước để tính x̄, ȳ, ŝ_x², ŝ_y² cực nhanh và kiểm tra lại được tổng n."
          }
        ]
      },
      {
        code: "6.2",
        title: "Hồi quy tuyến tính",
        summary: "Phương pháp bình phương tối thiểu tìm đường thẳng ŷ = ax + b, hệ số xác định R² và dự báo.",
        concepts: [
          "Tiêu chuẩn bình phương tối thiểu: chọn (a, b) để tổng bình phương sai số S = ∑(y_i - a x_i - b)² đạt cực tiểu.",
          "Hệ số góc a cho biết khi X tăng 1 đơn vị thì Y thay đổi trung bình a đơn vị.",
          "Hệ số xác định R² = r² biểu thị tỷ lệ (%) biến thiên của Y được giải thích bởi mô hình tuyến tính theo X."
        ],
        formulas: [
          {
            name: "Đường hồi quy tuyến tính thực nghiệm Y theo X: ŷ = ax + b",
            latex: R`$$a = \frac{\overline{xy} - \overline{x}\,\overline{y}}{\hat{s}_x^2} = \frac{n\sum x_i y_i - \left(\sum x_i\right)\left(\sum y_i\right)}{n\sum x_i^2 - \left(\sum x_i\right)^2} = r\frac{\hat{s}_y}{\hat{s}_x}, \qquad b = \overline{y} - a\,\overline{x}$$`,
            explain: "Với dữ liệu nhóm, thay ∑ bởi ∑ n_i (hoặc ∑ n_{ij}) và n = ∑ n_{ij}."
          },
          {
            name: "Đường hồi quy X theo Y: x̂ = a'y + b' (dự báo ngược)",
            latex: R`$$a' = \frac{\overline{xy} - \overline{x}\,\overline{y}}{\hat{s}_y^2} = \frac{n\sum x_i y_i - \left(\sum x_i\right)\left(\sum y_i\right)}{n\sum y_i^2 - \left(\sum y_i\right)^2}, \qquad b' = \overline{x} - a'\,\overline{y}$$`,
            explain: "Lưu ý $a \\cdot a' = r^2 \\le 1$ nên hai đường hồi quy nói chung khác nhau (chỉ trùng khi $|r| = 1$).",
            note: "⚠️ Bẫy: Khi dự báo giá trị $X$ ứng với một $Y$ đã cho, phương pháp chính xác theo thống kê là dùng hồi quy $X$ theo $Y$ ($a', b'$), không phải đảo phương trình $y = ax + b$ (trừ khi $|r|$ rất gần $1$)."
          },
          {
            name: "Hệ số xác định R² & Mối liên hệ hai đường hồi quy",
            latex: R`$$R^2 = r^2 = \frac{ESS}{TSS} = 1 - \frac{RSS}{TSS} \in [0, 1], \qquad a \cdot a' = r^2$$`,
            explain: "$R^2$ cho biết tỷ lệ phần trăm biến thiên của $Y$ được giải thích bởi mô hình hồi quy tuyến tính theo $X$."
          }
        ]
      }
    ],
    cheatSheet: {
      title: "Quy trình tính nhanh Tương quan & Hồi quy (Chương 6)",
      description: "Bảng kiểm soát 5 tổng trung gian giúp không bao giờ bấm nhầm.",
      columns: ["Loại dữ liệu", "Cách tính 5 tổng", "Kiểm tra nhanh kết quả"],
      rows: [
        ["Dữ liệu đơn $(x_i, y_i)$ ($n$ cặp)", "$\\sum x_i,\\ \\sum y_i,\\ \\sum x_i^2,\\ \\sum y_i^2,\\ \\sum x_i y_i$", "$a$ cùng dấu $r$; $-1 \\le r \\le 1$; $\\hat{y}(\\overline{x}) = \\overline{y}$"],
        ["Dữ liệu nhóm 1 chiều $(x_i, y_i, n_i)$", "Nhân $n_i$ vào từng số hạng, $n = \\sum n_i$", "Tổng trọng số là $n = \\sum n_i$, KHÔNG phải số cột"],
        ["Bảng tương quan 2 chiều $(n_{ij})$", "Tính tổng hàng/cột để ra phân phối biên $X$ và $Y$, rồi tính $\\sum n_{ij} x_j y_i$", "Cộng tất cả tổng hàng và tổng cột phải khớp cùng giá trị $n$"]
      ]
    },
    problemTypes: [
      {
        id: "6.1",
        title: "Dạng 6.1: Tính hệ số tương quan mẫu r (dữ liệu đơn)",
        priority: "important",
        priorityLabel: "Cần chú ý",
        frequency: "Mở đầu cho bài toán hồi quy",
        recognition: "Cho bảng n cặp giá trị (x_i, y_i); yêu cầu tính r và lập đường hồi quy cơ bản.",
        steps: [
          "Bước 1: Lập bảng tính 5 tổng: ∑x, ∑y, ∑x², ∑y², ∑xy (hoặc tính x̄, ȳ, ŝ_x², ŝ_y², xȳ).",
          "Bước 2: Thay vào công thức r và nhận xét chiều/độ chặt tương quan.",
          "Bước 3: Suy ra a và b cho ŷ = ax + b."
        ],
        pitfalls: [
          "Làm tròn x̄, ȳ quá sớm trước khi tính a và b gây sai số tích lũy lớn."
        ],
        exercises: [
          {
            id: "bt-6-3",
            source: "Bài tập 3 – Chương 6 (tr. 385)",
            title: "Điểm Toán và Vật lý của 9 học sinh",
            statement: R`Kiểm tra Toán ($X$) và Vật lý ($Y$) ở $n = 9$ học sinh:<br><table class="data-table center"><tr><th>Toán $X$</th><td>7</td><td>6</td><td>7</td><td>10</td><td>4</td><td>5</td><td>7</td><td>8</td><td>9</td></tr><tr><th>Vật lý $Y$</th><td>6</td><td>7</td><td>7</td><td>9</td><td>5</td><td>3</td><td>8</td><td>9</td><td>7</td></tr></table>1. Tính hệ số tương quan mẫu $r$ giữa $X$ và $Y$.<br>2. Xác định phương trình hồi quy tuyến tính thực nghiệm của $Y$ theo $X$.`,
            hint: R`Tính $5$ tổng với $n = 9$: $\sum x = 63$, $\sum y = 61$.`,
            solutionSteps: [
              {
                title: "1. Tính các tổng trung gian và hệ số tương quan r",
                body: R`Với $n = 9$:<br>$\sum x_i = 63 \implies \overline{x} = 7$; &nbsp; $\sum y_i = 61 \implies \overline{y} = \dfrac{61}{9} \approx 6{,}7778$.<br>$\sum x_i^2 = 469$, &nbsp; $\sum y_i^2 = 443$, &nbsp; $\sum x_i y_i = 449$.<br>- $\hat{s}_x^2 = \dfrac{469}{9} - 7^2 = \dfrac{28}{9} \approx 3{,}1111$; &nbsp; $\hat{s}_y^2 = \dfrac{443}{9} - \left(\dfrac{61}{9}\right)^2 = \dfrac{266}{81} \approx 3{,}2840$.<br>- $\overline{xy} - \overline{x}\,\overline{y} = \dfrac{449}{9} - 7\cdot\dfrac{61}{9} = \dfrac{22}{9} \approx 2{,}4444$.<br>$$r = \frac{22/9}{\sqrt{(28/9)\cdot(266/81)}} = \frac{22}{\sqrt{28\cdot 266/9}} \approx 0{,}7648.$$
Điểm Toán và Vật lý có tương quan thuận khá chặt ($r \approx 0{,}765$).`
              },
              {
                title: "2. Phương trình hồi quy tuyến tính Y theo X",
                body: R`$$a = \frac{22/9}{28/9} = \frac{22}{28} = \frac{11}{14} \approx 0{,}7857$$
$$b = \frac{61}{9} - \frac{11}{14}\cdot 7 = \frac{61}{9} - \frac{11}{2} = \frac{23}{18} \approx 1{,}2778.$$
Phương trình hồi quy: $\hat{y} = 0{,}7857x + 1{,}2778$.`
              }
            ],
            finalAnswer: R`1) $r \approx 0{,}7648$; &nbsp; 2) $\hat{y} = 0{,}7857x + 1{,}2778$.`
          }
        ]
      },
      {
        id: "6.2",
        title: "Dạng 6.2: Lập phương trình hồi quy tuyến tính & Dự báo (thuận và ngược)",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Dạng cốt lõi của Chương 6 trong đề thi cuối kỳ",
        recognition: "Yêu cầu tìm r, phương trình hồi quy ŷ = ax + b, và dự báo Y khi biết X (hoặc dự báo ngược X khi biết Y).",
        steps: [
          "Bước 1: Tính chính xác 5 tổng và r, a, b.",
          "Bước 2: Kiểm tra lại bằng thế x̄ vào phương trình phải ra đúng ȳ.",
          "Bước 3: Dự báo thuận: thay x_0 vào ŷ = ax_0 + b. Dự báo ngược từ Y = y_0 sang X: lập hồi quy x̂ = a'y + b' (hoặc đối chiếu với giải phương trình nếu đề yêu cầu)."
        ],
        pitfalls: [
          "⚠️ Giải ngược x = (y_0 - b)/a từ ŷ = ax + b không tối thiểu hóa sai số theo X! Trong bài toán dự báo ngược (Bài tập 4), nên trình bày chuẩn x̂ = a'y + b'."
        ],
        exercises: [
          {
            id: "bt-6-1",
            source: "Bài tập 1 – Chương 6 (tr. 384, có gợi ý)",
            title: "Lượng thuốc giảm đau và Thời gian tác dụng",
            statement: R`Thí nghiệm về lượng thuốc giảm đau $X$ (mg) và thời gian tác dụng $Y$ (giờ):<br><table class="data-table center"><tr><th>$X$ (mg)</th><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td></tr><tr><th>$Y$ (giờ)</th><td>9</td><td>8</td><td>6</td><td>5</td><td>3</td></tr></table>1. Tính hệ số tương quan mẫu $r$.<br>2. Tìm phương trình hồi quy của $Y$ theo $X$.<br>3. Nếu tiêm $7\text{ mg}$ thuốc, dự đoán thời gian tác dụng.`,
            hint: R`Chú ý quan hệ nghịch biến ($r < 0$, $a < 0$).`,
            solutionSteps: [
              {
                title: "1. Bảng tính tổng & Hệ số tương quan r",
                body: R`Với $n = 5$: $\sum x_i = 30 \implies \overline{x} = 6$; $\sum y_i = 31 \implies \overline{y} = 6{,}2$.<br>$\sum x_i^2 = 220$, $\sum y_i^2 = 215$, $\sum x_i y_i = 156$.<br>$$r = \frac{5(156) - 30\cdot 31}{\sqrt{[5(220)-30^2][5(215)-31^2]}} = \frac{-150}{\sqrt{200 \cdot 114}} \approx -0{,}9934.$$`
              },
              {
                title: "2. Phương trình hồi quy & 3. Dự báo tại X = 7 mg",
                body: R`$$a = \frac{5(156) - 30\cdot 31}{5(220) - 30^2} = \frac{-150}{200} = -0{,}75, \qquad b = 6{,}2 - (-0{,}75)\cdot 6 = 10{,}7.$$
Phương trình hồi quy: $\hat{y} = -0{,}75x + 10{,}7$.<br>Với $X = 7\text{ mg}$: $\hat{y}(7) = -0{,}75(7) + 10{,}7 = 5{,}45$ giờ.`
              }
            ],
            finalAnswer: R`1) $r \approx -0{,}9934$; &nbsp; 2) $\hat{y} = -0{,}75x + 10{,}7$; &nbsp; 3) $\approx 5{,}45$ giờ.`
          },
          {
            id: "bt-6-2",
            source: "Bài tập 2 – Chương 6 (tr. 384–385)",
            title: "Nuôi cấy nấm men (Dự báo tại X = 10 giờ)",
            statement: R`Ghi lại số lượng khuẩn lạc $Y$ (nghìn) sau $X$ giờ nuôi cấy:<br><table class="data-table center"><tr><th>$X$ (giờ)</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr><tr><th>$Y$ (nghìn)</th><td>28</td><td>31</td><td>35</td><td>40</td><td>47</td><td>53</td><td>59</td><td>65</td><td>72</td></tr></table>1. Tính $r$. &nbsp; 2. Tìm phương trình hồi quy của $Y$ theo $X$. &nbsp; 3. Dự báo số khuẩn lạc sau $X = 10$ giờ.`,
            hint: R`Với $n = 9$: $\sum x_i = 36$, $\sum y_i = 430$, $\sum x_i^2 = 204$, $\sum x_i y_i = 2059$.`,
            solutionSteps: [
              {
                title: "1. Hệ số tương quan r",
                body: R`$\overline{x} = \dfrac{36}{9} = 4$, $\overline{y} = \dfrac{430}{9} \approx 47{,}7778$; $\sum x_i^2 = 204$, $\sum y_i^2 = 22\,478$, $\sum x_i y_i = 2\,059$.<br>$$r = \frac{9(2059) - 36\cdot 430}{\sqrt{[9(204)-36^2][9(22478)-430^2]}} = \frac{3051}{\sqrt{540 \cdot 17402}} \approx 0{,}9953.$$`
              },
              {
                title: "2. Hồi quy Y theo X & 3. Dự báo tại X = 10",
                body: R`$$a = \frac{3051}{540} = 5{,}65, \qquad b = \frac{430}{9} - 5{,}65\cdot 4 \approx 25{,}1778.$$
Phương trình: $\hat{y} = 5{,}65x + 25{,}1778$.<br>Tại $X = 10$ giờ: $\hat{y}(10) = 5{,}65(10) + 25{,}1778 \approx 81{,}68$ (nghìn khuẩn lạc).`
              }
            ],
            finalAnswer: R`1) $r \approx 0{,}9953$; &nbsp; 2) $\hat{y} = 5{,}65x + 25{,}1778$; &nbsp; 3) $\approx 81{,}68$ nghìn khuẩn lạc.`
          },
          {
            id: "bt-6-4",
            source: "Bài tập 4 – Chương 6 (tr. 385)",
            title: "Giá trị nông sản và Đầu tư giao thông (Dự báo ngược từ Y sang X)",
            statement: R`Thống kê trong $6$ năm về tổng giá trị hàng nông sản ($X$, tỉ đồng) và đầu tư xây dựng đường giao thông ($Y$, tỉ đồng):<br><table class="data-table center"><tr><th>$X$ (tỉ đồng)</th><td>60</td><td>45</td><td>75</td><td>90</td><td>80</td><td>70</td></tr><tr><th>$Y$ (tỉ đồng)</th><td>7</td><td>5</td><td>8</td><td>11</td><td>9</td><td>10</td></tr></table>1. Tính $r$. &nbsp; 2. Tìm phương trình hồi quy của $Y$ theo $X$.<br>3. Nếu đầu tư đường là $Y = 8{,}6$ tỉ đồng, hãy dự đoán tổng giá trị nông sản $X$ bằng mô hình hồi quy phù hợp.`,
            hint: R`Dự báo ngược từ $Y$ sang $X$ dùng đường hồi quy tuyến tính của $X$ theo $Y$: $\hat{x} = a'y + b'$.`,
            solutionSteps: [
              {
                title: "1. Tính các tổng & r",
                body: R`Với $n = 6$: $\sum x_i = 420 \implies \overline{x} = 70$; $\sum y_i = 50 \implies \overline{y} = \dfrac{25}{3} \approx 8{,}3333$.<br>$\sum x_i^2 = 30\,650$, $\sum y_i^2 = 440$, $\sum x_i y_i = 3\,655$.<br>$$r = \frac{6(3655)-420\cdot 50}{\sqrt{[6(30650)-420^2][6(440)-50^2]}} = \frac{930}{\sqrt{7500 \cdot 140}} \approx 0{,}9076.$$`
              },
              {
                title: "2. Phương trình hồi quy Y theo X",
                body: R`$$a = \frac{930}{7500} = 0{,}124, \qquad b = \frac{25}{3} - 0{,}124\cdot 70 \approx -0{,}3467.$$
Vậy $\hat{y} = 0{,}124x - 0{,}3467$.`
              },
              {
                title: "3. Dự báo ngược từ Y = 8,6 sang X (Hồi quy X theo Y)",
                body: R`Để dự báo $X$ khi biết $Y$, ta lập phương trình hồi quy của $X$ theo $Y$ ($\hat{x} = a'y + b'$):<br>$$a' = \frac{6(3655)-420\cdot 50}{6(440)-50^2} = \frac{930}{140} = \frac{93}{14} \approx 6{,}6429, \qquad b' = 70 - \frac{93}{14}\cdot\frac{25}{3} \approx 14{,}6429.$$
Thay $Y = 8{,}6$: $\hat{x} = 6{,}6429(8{,}6) + 14{,}6429 \approx 71{,}77$ tỉ đồng.<br><em>(Ghi chú đối chiếu: nếu giải ngược $8{,}6 = 0{,}124x - 0{,}3467$ cho $x \approx 72{,}15$ tỉ đồng; nhưng chuẩn thống kê là dùng hồi quy $X$ theo $Y$.)</em>`
              }
            ],
            finalAnswer: R`1) $r \approx 0{,}9076$; &nbsp; 2) $\hat{y} = 0{,}124x - 0{,}3467$; &nbsp; 3) $\hat{x} \approx 71{,}77$ tỉ đồng.`
          }
        ]
      },
      {
        id: "6.3",
        title: "Dạng 6.3: Tương quan & Hồi quy trên bảng dữ liệu ghép nhóm có tần số",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Dạng phân loại cực mạnh (rất dễ tính nhầm tổng n_{ij})",
        recognition: "Cho bảng tần số nhóm 1 chiều (x_i, y_i, n_i) hoặc bảng tương quan 2 chiều chứa tần số n_{ij} ở từng ô.",
        steps: [
          "Bước 1: Cộng tần số từng hàng và từng cột để tìm tổng mẫu n = ∑ n_{ij} và các phân phối biên của X, Y.",
          "Bước 2: Tính ∑ n_{ij} x_j, ∑ n_{ij} x_j² (theo cột của X) và ∑ n_{ij} y_i, ∑ n_{ij} y_i² (theo hàng của Y).",
          "Bước 3: Tính tổng tích chéo ∑ n_{ij} x_j y_i (nên tính theo từng hàng i: y_i * ∑_j n_{ij} x_j rồi cộng lại cho đỡ nhầm!).",
          "Bước 4: Tính r, a, b tương tự dữ liệu đơn."
        ],
        pitfalls: [
          "⚠️ Bẫy 1: Nhầm n là số ô (16) hay số cột (6) thay vì tổng tần số n = ∑ n_{ij} (100 hoặc 83)!",
          "⚠️ Bẫy 2: Tính sai ∑ n_{ij} x_j y_i do nhân nhầm hàng và cột — mẹo tính theo từng hàng y_i (∑ n_{ij} x_j) vừa nhanh vừa dễ kiểm tra."
        ],
        exercises: [
          {
            id: "bt-6-6",
            source: "Bài tập 6 – Chương 6 (tr. 386)",
            title: "Dữ liệu nhóm 1 chiều có tần số n_i",
            statement: R`Cho dữ liệu nhóm (mỗi cặp $(x_i, y_i)$ xuất hiện $n_i$ lần):<br><table class="data-table center"><tr><th>$x_i$</th><td>17</td><td>14</td><td>12</td><td>15</td><td>12</td><td>20</td></tr><tr><th>$y_i$</th><td>31</td><td>33</td><td>25</td><td>29</td><td>27</td><td>40</td></tr><tr><th>$n_i$</th><td>2</td><td>4</td><td>10</td><td>3</td><td>5</td><td>6</td></tr></table>1. Tính hệ số tương quan mẫu $r$ dựa trên dữ liệu nhóm.<br>2. Xác định phương trình hồi quy tuyến tính thực nghiệm của $Y$ theo $X$.`,
            hint: R`Tổng mẫu $n = 2+4+10+3+5+6 = 30$.`,
            solutionSteps: [
              {
                title: "1. Tính các tổng có trọng số n_i và hệ số tương quan r",
                body: R`Tổng cỡ mẫu $n = \sum n_i = 30$.<br>- $\sum n_i x_i = 435 \implies \overline{x} = \dfrac{435}{30} = 14{,}5$; &nbsp; $\sum n_i y_i = 906 \implies \overline{y} = \dfrac{906}{30} = 30{,}2$.<br>- $\sum n_i x_i^2 = 6\,597 \implies \hat{s}_x^2 = \dfrac{6597}{30} - 14{,}5^2 = 9{,}65$.<br>- $\sum n_i y_i^2 = 28\,296 \implies \hat{s}_y^2 = \dfrac{28296}{30} - 30{,}2^2 = 31{,}16$.<br>- $\sum n_i x_i y_i = 13\,627 \implies \overline{xy} - \overline{x}\,\overline{y} = \dfrac{13627}{30} - 14{,}5\cdot 30{,}2 \approx 16{,}3333$.<br>$$r = \frac{16{,}3333}{\sqrt{9{,}65 \cdot 31{,}16}} \approx 0{,}9419.$$`
              },
              {
                title: "2. Phương trình hồi quy Y theo X",
                body: R`$$a = \frac{16{,}3333}{9{,}65} \approx 1{,}6926, \qquad b = 30{,}2 - 1{,}6926 \cdot 14{,}5 \approx 5{,}6577.$$
Phương trình hồi quy: $\hat{y} = 1{,}6926x + 5{,}6577$.`
              }
            ],
            finalAnswer: R`1) $r \approx 0{,}9419$; &nbsp; 2) $\hat{y} = 1{,}6926x + 5{,}6577$.`
          },
          {
            id: "bt-6-7",
            source: "Bài tập 7 – Chương 6 (tr. 386)",
            title: "Bảng tương quan 2 chiều 4×4 (Đầu vào X – Đầu ra Y)",
            statement: R`Cho bảng số liệu nhóm ($X$ là mức đầu vào, $Y$ là mức đầu ra; các ô là tần số $n_{ij}$):<br><table class="data-table center"><tr><th>$Y \backslash X$</th><th>20</th><th>25</th><th>30</th><th>35</th></tr><tr><td><b>400</b></td><td>12</td><td>5</td><td>1</td><td>1</td></tr><tr><td><b>420</b></td><td>6</td><td>18</td><td>3</td><td>2</td></tr><tr><td><b>450</b></td><td>2</td><td>0</td><td>10</td><td>9</td></tr><tr><td><b>490</b></td><td>0</td><td>1</td><td>10</td><td>20</td></tr></table>1. Tính $r$. &nbsp; 2. Tìm phương trình hồi quy tuyến tính của $Y$ theo $X$.`,
            hint: R`Cộng hàng/cột ra $n = 100$: tần số biên của $X$ là $(20, 24, 24, 32)$, của $Y$ là $(19, 29, 21, 31)$.`,
            solutionSteps: [
              {
                title: "Bước 1: Cộng phân phối biên & Tính x̄, ȳ, ŝ_x², ŝ_y²",
                body: R`Tổng cỡ mẫu $n = 100$.<br>- Biên $X$ ($20, 25, 30, 35$ với tần số $20, 24, 24, 32$): $\sum x = 2\,840 \implies \overline{x} = 28{,}4$; $\sum x^2 = 83\,800 \implies \hat{s}_x^2 = 838 - 28{,}4^2 = 31{,}44$.<br>- Biên $Y$ ($400, 420, 450, 490$ với tần số $19, 29, 21, 31$): $\sum y = 44\,420 \implies \overline{y} = 444{,}2$; $\sum y^2 = 19\,851\,200 \implies \hat{s}_y^2 = 198\,512 - 444{,}2^2 = 1\,198{,}36$.`
              },
              {
                title: "Bước 2: Tính tổng tích chéo, r & Phương trình hồi quy",
                body: R`Tính $\sum n_{ij} x_j y_i$ theo từng hàng:<br>- Hàng $Y=400$: $400(12\cdot 20 + 5\cdot 25 + 1\cdot 30 + 1\cdot 35) = 400\cdot 430 = 172\,000$.<br>- Hàng $Y=420$: $420(6\cdot 20 + 18\cdot 25 + 3\cdot 30 + 2\cdot 35) = 420\cdot 730 = 306\,600$.<br>- Hàng $Y=450$: $450(2\cdot 20 + 0 + 10\cdot 30 + 9\cdot 35) = 450\cdot 655 = 294\,750$.<br>- Hàng $Y=490$: $490(0 + 1\cdot 25 + 10\cdot 30 + 20\cdot 35) = 490\cdot 1025 = 502\,250$.<br>Tổng $\sum n_{ij} x_j y_i = 1\,275\,600 \implies \overline{xy} - \overline{x}\,\overline{y} = 12\,756 - 28{,}4\cdot 444{,}2 = 140{,}72$.<br>$$r = \frac{140{,}72}{\sqrt{31{,}44 \cdot 1\,198{,}36}} \approx 0{,}7250$$
$$a = \frac{140{,}72}{31{,}44} \approx 4{,}4758, \qquad b = 444{,}2 - 4{,}4758\cdot 28{,}4 \approx 317{,}0865.$$`
              }
            ],
            finalAnswer: R`1) $r \approx 0{,}7250$; &nbsp; 2) $\hat{y} = 4{,}4758x + 317{,}0865$.`
          },
          {
            id: "bt-6-8",
            source: "Bài tập 8 – Chương 6 (tr. 386–387)",
            title: "Bảng tương quan 2 chiều 4×4 (Lượng phân bón X – Năng suất Y)",
            statement: R`Cho bảng số liệu nhóm ($X$: lượng phân bón, $Y$: năng suất thu hoạch; các ô là tần số $n_{ij}$):<br><table class="data-table center"><tr><th>$Y \backslash X$</th><th>40</th><th>50</th><th>60</th><th>70</th></tr><tr><td><b>2,8</b></td><td>8</td><td>4</td><td>2</td><td>0</td></tr><tr><td><b>3,0</b></td><td>5</td><td>10</td><td>6</td><td>3</td></tr><tr><td><b>3,4</b></td><td>1</td><td>6</td><td>10</td><td>6</td></tr><tr><td><b>3,8</b></td><td>0</td><td>2</td><td>8</td><td>12</td></tr></table>1. Tính hệ số tương quan mẫu $r$. &nbsp; 2. Xác định phương trình hồi quy tuyến tính của $Y$ theo $X$.`,
            hint: R`Tổng mẫu $n = 14 + 24 + 23 + 22 = 83$.`,
            solutionSteps: [
              {
                title: "Bước 1: Phân phối biên & Đặc trưng mẫu",
                body: R`Tổng cỡ mẫu $n = 83$.<br>- Biên $X$ ($40, 50, 60, 70$ với tần số $14, 22, 26, 21$): $\sum x = 4\,690 \implies \overline{x} \approx 56{,}5060$; $\sum x^2 = 273\,900 \implies \hat{s}_x^2 \approx 107{,}0692$.<br>- Biên $Y$ ($2{,}8;\ 3{,}0;\ 3{,}4;\ 3{,}8$ với tần số $14, 24, 23, 22$): $\sum y = 273{,}0 \implies \overline{y} \approx 3{,}2892$; $\sum y^2 = 909{,}32 \implies \hat{s}_y^2 \approx 0{,}1371$.`
              },
              {
                title: "Bước 2: Tính r và Phương trình hồi quy",
                body: R`Tổng tích chéo $\sum n_{ij} x_j y_i = 15\,622{,}0 \implies \overline{xy} - \overline{x}\,\overline{y} \approx 2{,}3597$.<br>$$r = \frac{2{,}359704}{\sqrt{107{,}069241 \cdot 0{,}137111}} \approx 0{,}6159$$
$$a = \frac{2{,}359704}{107{,}069241} \approx 0{,}02204, \qquad b = 3{,}289157 - 0{,}022039 \cdot 56{,}506024 \approx 2{,}0438.$$`
              }
            ],
            finalAnswer: R`1) $r \approx 0{,}6159$; &nbsp; 2) $\hat{y} = 0{,}02204x + 2{,}0438$.`
          }
        ]
      }
    ]
  });
})();
