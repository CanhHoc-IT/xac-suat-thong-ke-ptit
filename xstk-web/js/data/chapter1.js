window.XSTK_DATA = window.XSTK_DATA || { chapters: [] };

(function () {
  const R = String.raw;

  window.XSTK_DATA.chapters.push({
    id: 1,
    slug: "chuong-1",
    shortTitle: "Chương 1",
    title: "Các khái niệm cơ bản về xác suất",
    pages: "Trang 3–55 (PDF 6–58)",
    examWeight: "Rất cao — Nền tảng bắt buộc & luôn có câu Bayes / Bernoulli",
    overview:
      "Chương 1 xây dựng nền tảng cho toàn bộ môn học: từ đếm tổ hợp, mô tả phép thử và biến cố, định nghĩa xác suất cổ điển–thống kê–tiên đề, đến các công thức cốt lõi (cộng, nhân, xác suất có điều kiện, công thức xác suất đầy đủ, công thức Bayes) và dãy phép thử Bernoulli.",
    keyTakeaways: [
      "Phân biệt rõ chỉnh hợp (có thứ tự) với tổ hợp (không thứ tự), quy tắc cộng (chia trường hợp rời nhau) với quy tắc nhân (chia giai đoạn liên tiếp).",
      "Thành thạo biến đổi biến cố đối và công thức De Morgan khi gặp từ khóa 'ít nhất 1', 'không quá k'.",
      "Công thức xác suất đầy đủ & Bayes là dạng thi kinh điển — luôn vẽ sơ đồ cây phân hoạch đầy đủ trước khi thay số.",
      "Dãy phép thử Bernoulli: thuộc lòng điều kiện độc lập, p không đổi, công thức tìm số lần có khả năng nhất k0 và tìm n tối thiểu bằng logarit."
    ],
    sections: [
      {
        code: "1.1",
        title: "Bổ túc về giải tích tổ hợp",
        summary: "Các quy tắc đếm cơ bản và 4 cấu hình tổ hợp cốt lõi để tính số phần tử không gian mẫu và số kết quả thuận lợi.",
        concepts: [
          "Nguyên lý cộng: công việc chia thành k phương án loại trừ nhau; Nguyên lý nhân: công việc gồm k bước liên tiếp.",
          "Hoán vị $P_n$: sắp xếp $n$ phần tử khác nhau vào $n$ vị trí (có thứ tự).",
          "Chỉnh hợp $A_n^k$ vs Tổ hợp $C_n^k$: cùng chọn $k$ từ $n$ phần tử không hoàn lại; chỉnh hợp có xét thứ tự, tổ hợp không xét thứ tự.",
          "Chỉnh hợp lặp $\\overline{A}_n^k = n^k$: chọn $k$ lần có hoàn lại, có thứ tự (ví dụ xếp $k$ khách vào $n$ tầng/toa)."
        ],
        formulas: [
          {
            name: "Nguyên lý cộng & Nguyên lý nhân",
            latex: R`$$N_{\text{cộng}} = n_1 + n_2 + \dots + n_k, \qquad N_{\text{nhân}} = n_1 \cdot n_2 \cdots n_k$$`,
            explain: "Cộng khi chỉ chọn 1 trong các cách; Nhân khi phải thực hiện tuần tự tất cả các bước."
          },
          {
            name: "Hoán vị & Hoán vị lặp",
            latex: R`$$P_n = n!, \qquad P_n(n_1, n_2, \dots, n_m) = \frac{n!}{n_1!\, n_2! \cdots n_m!}$$`,
            explain: "Hoán vị lặp dùng khi có các phần tử giống nhau (ví dụ sắp chữ cái của từ NHANH)."
          },
          {
            name: "Chỉnh hợp, Chỉnh hợp lặp & Tổ hợp",
            latex: R`$$A_n^k = \frac{n!}{(n-k)!}, \qquad \overline{A}_n^k = n^k, \qquad C_n^k = \binom{n}{k} = \frac{n!}{k!(n-k)!}$$`,
            explain: "Chú ý quy ước $0! = 1$, $C_n^0 = C_n^n = 1$."
          }
        ]
      },
      {
        code: "1.2",
        title: "Phép thử ngẫu nhiên và biến cố",
        summary: "Không gian mẫu, phân loại biến cố và các phép toán tập hợp trên biến cố.",
        concepts: [
          "Phép thử ngẫu nhiên $G$: có thể lặp lại trong điều kiện như nhau nhưng không đoán trước kết quả. Tập hợp mọi kết quả sơ cấp gọi là không gian mẫu $\\Omega$.",
          "Biến cố chắc chắn $\\Omega$, biến cố không thể $\\varnothing$, biến cố đối $\\overline{A} = \\Omega \\setminus A$.",
          "A và B xung khắc nếu $A \\cap B = \\varnothing$ (không thể đồng thời xảy ra). Hệ biến cố $\\{A_1, \\dots, A_n\\}$ là hệ đầy đủ nếu đôi một xung khắc và $\\bigcup_{i=1}^n A_i = \\Omega$."
        ],
        formulas: [
          {
            name: "Các phép toán biến cố & Luật De Morgan",
            latex: R`$$A \cup B \text{ (hợp: ít nhất 1 xảy ra)}, \quad AB = A \cap B \text{ (tích: cùng xảy ra)}$$
$$\overline{A \cup B} = \overline{A} \cap \overline{B}, \qquad \overline{A \cap B} = \overline{A} \cup \overline{B}$$`,
            explain: "Biến cố đối của 'có ít nhất 1 biến cố xảy ra' là 'không có biến cố nào xảy ra'."
          }
        ]
      },
      {
        code: "1.3",
        title: "Các định nghĩa về xác suất",
        summary: "Định nghĩa cổ điển (đồng khả năng), định nghĩa thống kê (tần suất), hệ tiên đề Kolmogorov và các tính chất cơ bản.",
        concepts: [
          "Xác suất cổ điển: áp dụng khi $\\Omega$ hữu hạn và các kết cục sơ cấp đồng khả năng.",
          "Xác suất thống kê: tần suất $f_n(A) = m/n$ hội tụ về $P(A)$ khi $n$ rất lớn.",
          "Hệ tiên đề Kolmogorov: $P(A) \\ge 0$, $P(\\Omega) = 1$, cộng tính đếm được với các biến cố xung khắc từng đôi."
        ],
        formulas: [
          {
            name: "Xác suất cổ điển",
            latex: R`$$P(A) = \frac{|A|}{|\Omega|} = \frac{\text{số kết quả thuận lợi cho } A}{\text{tổng số kết quả đồng khả năng}}$$`,
            explain: "Điều kiện tiên quyết: mọi phần tử của $\\Omega$ phải có xác suất xuất hiện bằng nhau."
          },
          {
            name: "Các tính chất cơ bản của xác suất",
            latex: R`$$0 \le P(A) \le 1, \qquad P(\overline{A}) = 1 - P(A), \qquad P(A \setminus B) = P(A) - P(AB)$$
$$A \subset B \Rightarrow P(A) \le P(B), \qquad P(A \cup B) = P(A) + P(B) - P(AB)$$`,
            explain: "Khi $A$ và $B$ xung khắc ($AB = \\varnothing$) thì $P(A \\cup B) = P(A) + P(B)$."
          }
        ]
      },
      {
        code: "1.4",
        title: "Các công thức xác suất",
        summary: "Trọng tâm của Chương 1: Xác suất có điều kiện, công thức nhân, tính độc lập, công thức xác suất đầy đủ và công thức Bayes.",
        concepts: [
          "Xác suất có điều kiện P(A|B) thu hẹp không gian mẫu về B.",
          "Hai biến cố A, B độc lập khi việc xảy ra biến cố này không làm thay đổi xác suất của biến cố kia.",
          "Phân biệt độc lập ($P(AB) = P(A)P(B)$) và xung khắc ($AB = \\varnothing$) — nếu $P(A), P(B) > 0$ thì xung khắc sẽ KHÔNG độc lập!"
        ],
        formulas: [
          {
            name: "Xác suất có điều kiện & Công thức nhân",
            latex: R`$$P(A|B) = \frac{P(AB)}{P(B)} \quad (P(B)>0)$$
$$P(AB) = P(B)P(A|B) = P(A)P(B|A)$$
$$P(A_1A_2\cdots A_n) = P(A_1)P(A_2|A_1)\cdots P(A_n|A_1\cdots A_{n-1})$$`,
            explain: "Nếu A, B độc lập thì P(A|B) = P(A) và P(AB) = P(A)P(B)."
          },
          {
            name: "Công thức cộng mở rộng cho 3 biến cố",
            latex: R`$$\begin{aligned} P(A \cup B \cup C) &= P(A) + P(B) + P(C) \\ &\quad - P(AB) - P(BC) - P(CA) + P(ABC) \end{aligned}$$`,
            explain: "Khi $n$ biến cố độc lập, tính 'ít nhất 1 xảy ra' nhanh nhất qua biến cố đối: $1 - \\prod_{i=1}^n (1 - P(A_i))$."
          },
          {
            name: "Công thức xác suất đầy đủ & Công thức Bayes",
            latex: R`$$P(B) = \sum_{i=1}^{n} P(A_i)\, P(B|A_i)$$
$$P(A_k|B) = \frac{P(A_k)\,P(B|A_k)}{P(B)} = \frac{P(A_k)\,P(B|A_k)}{\sum_{i=1}^n P(A_i)\,P(B|A_i)}$$`,
            explain: "Với $\\{A_1, \\dots, A_n\\}$ là hệ biến cố đầy đủ (xung khắc từng đôi, tổng xác suất = 1).",
            note: "⚠️ Bẫy: P(A_k|B) là xác suất hậu nghiệm (sau khi đã biết kết quả B), hoàn toàn khác với P(B|A_k)!"
          }
        ]
      },
      {
        code: "1.5",
        title: "Dãy phép thử Bernoulli và công thức nhị thức",
        summary: "Mô hình n phép thử độc lập cùng xác suất thành công p, công thức tìm số lần thành công tin chắc nhất.",
        concepts: [
          "Lược đồ Bernoulli: thực hiện $n$ phép thử độc lập; mỗi lần chỉ có 2 kết quả ($A$ xảy ra với xác suất $p$, $\\overline{A}$ với $q = 1-p$), $p$ không đổi qua mọi lần thử.",
          "Số lần biến cố A xuất hiện có khả năng nhất (mode k_0) nằm trong đoạn [np - q, np + p]."
        ],
        formulas: [
          {
            name: "Công thức Bernoulli (Nhị thức)",
            latex: R`$$P_n(k) = C_n^k\, p^k\, (1-p)^{n-k} = C_n^k\, p^k\, q^{n-k}, \qquad k = 0, 1, \dots, n$$`,
            explain: "Xác suất để trong n phép thử độc lập biến cố A xuất hiện đúng k lần."
          },
          {
            name: "Số lần xuất hiện có khả năng nhất k0",
            latex: R`$$np - q \le k_0 \le np + p \qquad (q = 1 - p)$$`,
            explain: "Nếu hai đầu mút là số nguyên thì có 2 giá trị $k_0$; nếu không nguyên thì có duy nhất 1 số nguyên $k_0$ trong đoạn đó."
          },
          {
            name: "Bài toán ngược: Tìm số phép thử tối thiểu n",
            latex: R`$$P(\text{ít nhất } 1 \text{ lần thành công}) = 1 - (1-p)^n \ge \alpha \iff n \ge \left\lceil \frac{\ln(1-\alpha)}{\ln(1-p)} \right\rceil$$`,
            explain: "Vì $\\ln(1-p) < 0$ nên khi chia hai vế bắt buộc phải đổi chiều bất đẳng thức, sau đó làm tròn lên số nguyên gần nhất."
          }
        ]
      }
    ],
    cheatSheet: {
      title: "Bảng nhận diện nhanh công thức Chương 1",
      description: "Đọc từ khóa trong đề bài để chọn đúng mô hình tính xác suất.",
      columns: ["Từ khóa / Bối cảnh đề bài", "Công thức sử dụng", "Bẫy hay gặp"],
      rows: [
        [
          "Chọn đồng thời k vật từ N vật; xếp chữ/người",
          "$P(A) = |A|/|\Omega|$ với $C_n^k, A_n^k, P_n$",
          "Nhầm chỉnh hợp và tổ hợp; quên chia cho hoán vị phần tử giống nhau"
        ],
        [
          "Nhiều giai đoạn / nhiều người độc lập; 'ít nhất 1'",
          "$P(\\text{ít nhất 1}) = 1 - \\prod (1 - p_i)$",
          "Cộng thẳng xác suất các thành phần mà quên rằng chúng không xung khắc"
        ],
        [
          "Chia nguồn (lô hàng, khu rừng, bệnh/không bệnh) → chọn mẫu → hỏi ngược nguồn gốc",
          "Sơ đồ cây + Xác suất đầy đủ + Công thức Bayes",
          "Đảo nhầm $P(B|A_i)$ thành $P(A_i|B)$; quên kiểm tra $\\sum P(A_i)=1$"
        ],
        [
          "Lặp lại n lần độc lập, xác suất mỗi lần bằng p",
          "Công thức Bernoulli $C_n^k p^k q^{n-k}$; tìm $n$ tối thiểu dùng $1-q^n \\ge \\alpha$",
          "Quên đổi chiều bất đẳng thức khi chia cho $\\ln(q) < 0$ để tìm $n$"
        ]
      ]
    },
    problemTypes: [
      {
        id: "1.1",
        title: "Dạng 1.1: Giải tích tổ hợp & Xác suất cổ điển",
        priority: "standard",
        priorityLabel: "Cơ bản",
        frequency: "Hay gặp (câu mở đầu đề thi)",
        recognition: "Đề bài cho tập hợp hữu hạn (hộp bi, bộ bài, xúc xắc, thang máy, chia nhóm) và yêu cầu chọn ngẫu nhiên, các kết cục đồng khả năng.",
        steps: [
          "Bước 1: Xác định phép thử là chọn có thứ tự hay không thứ tự, có hoàn lại hay không hoàn lại để tính đúng $|\\Omega|$.",
          "Bước 2: Mô tả biến cố $A$ và đếm $|A|$ (có thể chia trường hợp hoặc dùng biến cố đối).",
          "Bước 3: Tính $P(A) = |A| / |\\Omega|$ và rút gọn phân số."
        ],
        pitfalls: [
          "Bài thang máy khách sạn 10 tầng xuất phát từ tầng 1: có 9 tầng đích (tầng 2 đến 10), không tính tầng 1 (hoặc phải nêu rõ quy ước).",
          "Chọn 'cùng lúc' dùng tổ hợp C_n^k, chọn 'lần lượt có xét thứ tự' dùng chỉnh hợp A_n^k hoặc quy tắc nhân."
        ],
        exercises: [
          {
            id: "bt-1-1",
            source: "Bài tập 1 – Chương 1 (tr. 42)",
            title: "Gieo đồng thời hai con xúc xắc",
            statement: R`Gieo đồng thời hai con xúc xắc cân đối đồng chất. Tính xác suất để:<br>a) Tổng số nốt xuất hiện trên hai con là $7$.<br>b) Tổng số nốt xuất hiện trên hai con là $8$.`,
            hint: R`Không gian mẫu có $|\Omega| = 6 \times 6 = 36$ cặp $(i, j)$ với $1 \le i, j \le 6$. Liệt kê các cặp có tổng bằng $7$ và $8$.`,
            solutionSteps: [
              {
                title: "Bước 1: Không gian mẫu",
                body: R`Mỗi lần gieo hai con xúc xắc cho một cặp có thứ tự $(i, j)$ với $i, j \in \{1,2,3,4,5,6\}$, suy ra $|\Omega| = 6 \cdot 6 = 36$.`
              },
              {
                title: "Bước 2: Câu a) Tổng bằng 7",
                body: R`Gọi $A$ là biến cố tổng số nốt bằng $7$: $A = \{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\}$, có $|A| = 6$. Vậy $P(A) = \dfrac{6}{36} = \dfrac{1}{6}$.`
              },
              {
                title: "Bước 3: Câu b) Tổng bằng 8",
                body: R`Gọi $B$ là biến cố tổng số nốt bằng $8$: $B = \{(2,6),(3,5),(4,4),(5,3),(6,2)\}$, có $|B| = 5$. Vậy $P(B) = \dfrac{5}{36}$.`
              }
            ],
            finalAnswer: R`a) $P(A) = \dfrac{1}{6} \approx 0{,}1667$; &nbsp; b) $P(B) = \dfrac{5}{36} \approx 0{,}1389$.`
          },
          {
            id: "bt-1-3",
            source: "Bài tập 3 – Chương 1 (tr. 42)",
            title: "Chọn quả cầu đủ 3 màu",
            statement: R`Một chiếc hộp đựng $6$ quả cầu trắng, $4$ cầu đỏ và $2$ quả cầu đen. Chọn ngẫu nhiên $6$ quả cầu. Tìm xác suất để chọn được $3$ quả trắng, $2$ quả đỏ và $1$ quả đen.`,
            hint: R`Tổng số cầu là $12$. Dùng tổ hợp $C_{12}^6$ cho không gian mẫu và quy tắc nhân cho từng màu.`,
            solutionSteps: [
              {
                title: "Bước 1: Số phần tử không gian mẫu",
                body: R`Hộp có $6+4+2 = 12$ quả cầu. Chọn ngẫu nhiên $6$ quả không phân biệt thứ tự nên $|\Omega| = C_{12}^6 = 924$.`
              },
              {
                title: "Bước 2: Số kết quả thuận lợi",
                body: R`Chọn $3$ trắng từ $6$ trắng ($C_6^3 = 20$), $2$ đỏ từ $4$ đỏ ($C_4^2 = 6$), $1$ đen từ $2$ đen ($C_2^1 = 2$). Suy ra $|A| = C_6^3 \cdot C_4^2 \cdot C_2^1 = 20 \cdot 6 \cdot 2 = 240$.`
              },
              {
                title: "Bước 3: Tính xác suất",
                body: R`$$P(A) = \frac{240}{924} = \frac{20}{77} \approx 0{,}2597.$$`
              }
            ],
            finalAnswer: R`$P(A) = \dfrac{20}{77} \approx 0{,}2597$.`
          },
          {
            id: "bt-1-9",
            source: "Bài tập 9 – Chương 1 (tr. 42–43)",
            title: "Thang máy khách sạn 10 tầng",
            statement: R`Thang máy của một khách sạn $10$ tầng xuất phát từ tầng $1$ với $5$ khách. Coi như mọi người chọn tầng một cách ngẫu nhiên và độc lập. Tìm khả năng xảy ra các tình huống sau:<br>a) Tất cả cùng ra ở tầng $5$.<br>b) Tất cả cùng ra ở một tầng.<br>c) Mỗi người ra ở một tầng khác nhau.<br>d) Hai người cùng ra một tầng, $3$ người kia ra $3$ tầng khác nhau (tức $5$ người ra $4$ tầng khác nhau).`,
            hint: R`Thang máy xuất phát từ tầng $1$ lên $10$ tầng nên mỗi khách có $9$ tầng để ra (từ tầng $2$ đến tầng $10$), do đó $|\Omega| = 9^5$.`,
            solutionSteps: [
              {
                title: "Bước 1: Không gian mẫu",
                body: R`Khách sạn có $10$ tầng và xuất phát từ tầng $1$, nên mỗi người trong $5$ khách có $9$ lựa chọn tầng ra (từ tầng $2$ đến tầng $10$). Vậy $|\Omega| = 9^5 = 59\,049$. <em>(Ghi chú: nếu quy ước khách có thể ra ở cả $10$ tầng thì thay $9$ bởi $10$.)</em>`
              },
              {
                title: "Bước 2: Câu a) và b)",
                body: R`a) Tất cả cùng ra tầng $5$ chỉ có $1$ cách: $P(A) = \dfrac{1}{9^5} \approx 1{,}694\cdot 10^{-5}$.<br>b) Chọn $1$ trong $9$ tầng để cả $5$ người cùng ra có $9$ cách: $P(B) = \dfrac{9}{9^5} = \dfrac{1}{9^4} \approx 0{,}000152$.`
              },
              {
                title: "Bước 3: Câu c) và d)",
                body: R`c) Mỗi người ra $1$ tầng khác nhau là chỉnh hợp không lặp $A_9^5 = 9\cdot 8\cdot 7\cdot 6\cdot 5 = 15\,120$: $P(C) = \dfrac{A_9^5}{9^5} \approx 0{,}2561$.<br>d) Chọn $2$ trong $5$ người ra cùng tầng ($C_5^2 = 10$), chọn $1$ trong $9$ tầng cho cặp này ($9$ cách), chọn lần lượt $3$ tầng khác nhau trong $8$ tầng còn lại cho $3$ người kia ($A_8^3 = 336$). Suy ra $|D| = C_5^2 \cdot 9 \cdot A_8^3 = 30\,240 \Rightarrow P(D) = \dfrac{30\,240}{59\,049} \approx 0{,}5121$.`
              }
            ],
            finalAnswer: R`Với $9$ tầng đích: a) $\dfrac{1}{59\,049}$; b) $\dfrac{1}{6\,561}$; c) $\approx 0{,}2561$; d) $\approx 0{,}5121$.`
          }
        ]
      },
      {
        id: "1.2",
        title: "Dạng 1.2: Quy tắc cộng, nhân & Biến cố đối (Hệ thống độc lập)",
        priority: "important",
        priorityLabel: "Cần chú ý",
        frequency: "Thường xuyên trong đề kiểm tra giữa kỳ",
        recognition: "Cho xác suất xảy ra/hỏng của từng thiết bị, công đoạn, người bắn độc lập; hoặc hệ thống mắc nối tiếp / song song.",
        steps: [
          "Bước 1: Gọi tên biến cố thành phần A_i và xác định tính độc lập.",
          "Bước 2: Với mạch nối tiếp: hệ thống hoạt động khi TẤT CẢ thành phần hoạt động. Với mạch song song: hệ thống hoạt động khi ÍT NHẤT 1 thành phần hoạt động (dùng biến cố đối).",
          "Bước 3: Các câu hỏi 'đúng k', 'ít nhất k', 'không quá k' tách thành các trường hợp xung khắc hoặc dùng phần bù."
        ],
        pitfalls: [
          "Nhầm giữa 'mạch nối tiếp hỏng' (chỉ cần 1 bóng hỏng) và 'mạch song song hỏng' (cả 2 bóng đều hỏng).",
          "Áp dụng nhầm công thức $P(A \\cup B) = P(A)+P(B)$ cho biến cố độc lập nhưng KHÔNG xung khắc."
        ],
        exercises: [
          {
            id: "bt-1-17",
            source: "Bài tập 17 – Chương 1 (tr. 44)",
            title: "Chi tiết gia công qua 3 giai đoạn độc lập",
            statement: R`Một chi tiết được gia công qua $3$ giai đoạn nối tiếp với nhau và chất lượng chi tiết chỉ được kiểm tra sau khi gia công xong. Xác suất gây ra khuyết tật ở các công đoạn tương ứng là $0{,}2$; $0{,}15$; $0{,}10$ (độc lập). Tìm xác suất để sau khi gia công chi tiết:<br>a) Có khuyết tật. &nbsp; b) Bị ít nhất $2$ khuyết tật. &nbsp; c) Bị cả $3$ khuyết tật.<br>d) Không bị khuyết tật nào. &nbsp; e) Bị không quá $1$ khuyết tật.`,
            hint: R`Gọi $A_i$ là biến cố giai đoạn $i$ gây khuyết tật ($i=1,2,3$). Tính $P(\text{0 khuyết tật})$ trước rồi suy ra câu a) bằng biến cố đối.`,
            solutionSteps: [
              {
                title: "Bước 1: Đặt biến cố và tính xác suất từng số khuyết tật",
                body: R`Gọi $A_1, A_2, A_3$ là biến cố có khuyết tật ở công đoạn 1, 2, 3 với $p_1=0{,}2$, $p_2=0{,}15$, $p_3=0{,}10$; và $q_1=0{,}8$, $q_2=0{,}85$, $q_3=0{,}90$.`
              },
              {
                title: "Bước 2: Câu d) Không bị khuyết tật nào & Câu a) Có khuyết tật",
                body: R`d) $P(0\text{ KT}) = P(\overline{A}_1\overline{A}_2\overline{A}_3) = 0{,}8 \cdot 0{,}85 \cdot 0{,}90 = 0{,}612$.<br>a) $P(\text{có KT}) = 1 - P(0\text{ KT}) = 1 - 0{,}612 = 0{,}388$.`
              },
              {
                title: "Bước 3: Câu c) Cả 3 khuyết tật, b) Ít nhất 2 KT & e) Không quá 1 KT",
                body: R`c) $P(3\text{ KT}) = 0{,}2 \cdot 0{,}15 \cdot 0{,}10 = 0{,}003$.<br>Tính $P(2\text{ KT}) = 0{,}2\cdot 0{,}15\cdot 0{,}9 + 0{,}2\cdot 0{,}85\cdot 0{,}1 + 0{,}8\cdot 0{,}15\cdot 0{,}1 = 0{,}027 + 0{,}017 + 0{,}012 = 0{,}056$.<br>b) $P(\ge 2\text{ KT}) = P(2\text{ KT}) + P(3\text{ KT}) = 0{,}056 + 0{,}003 = 0{,}059$.<br>e) $P(\le 1\text{ KT}) = 1 - P(\ge 2\text{ KT}) = 1 - 0{,}059 = 0{,}941$.`
              }
            ],
            finalAnswer: R`a) $0{,}388$; &nbsp; b) $0{,}059$; &nbsp; c) $0{,}003$; &nbsp; d) $0{,}612$; &nbsp; e) $0{,}941$.`
          },
          {
            id: "bt-1-48",
            source: "Bài tập 48 – Chương 1 (tr. 54)",
            title: "Hai hệ thống bóng đèn nối tiếp và song song",
            statement: R`Trên một bảng quảng cáo người ta mắc $2$ hệ thống bóng đèn. Hệ thống I gồm $2$ bóng mắc nối tiếp. Hệ thống II gồm $2$ bóng mắc song song. Khả năng bị hỏng của mỗi bóng đèn sau $6$ giờ thắp sáng liên tục là $15\%$ và việc hỏng của các bóng coi như độc lập. Tìm xác suất:<br>a) Hệ thống I bị hỏng. &nbsp; b) Hệ thống II không bị hỏng.<br>c) Cả $2$ hệ thống bị hỏng. &nbsp; d) Chỉ có hệ thống I bị hỏng.`,
            hint: R`Hệ thống nối tiếp hoạt động $\Leftrightarrow$ cả $2$ bóng đều tốt ($0{,}85^2$). Hệ thống song song hỏng $\Leftrightarrow$ cả $2$ bóng đều hỏng ($0{,}15^2$).`,
            solutionSteps: [
              {
                title: "Bước 1: Xác suất hỏng của từng hệ thống",
                body: R`Gọi $H_1, H_2$ là biến cố hệ thống I, II bị hỏng (hai biến cố này độc lập vì dùng các bóng riêng).<br>- Hệ thống I (nối tiếp) không hỏng khi cả $2$ bóng tốt: $P(\overline{H}_1) = 0{,}85^2 = 0{,}7225 \Rightarrow P(H_1) = 1 - 0{,}7225 = 0{,}2775$.<br>- Hệ thống II (song song) bị hỏng khi cả $2$ bóng đều hỏng: $P(H_2) = 0{,}15^2 = 0{,}0225 \Rightarrow P(\overline{H}_2) = 1 - 0{,}0225 = 0{,}9775$.`
              },
              {
                title: "Bước 2: Kết hợp hai hệ thống độc lập",
                body: R`a) $P(H_1) = 0{,}2775$.<br>b) $P(\overline{H}_2) = 0{,}9775$.<br>c) $P(H_1 H_2) = P(H_1)P(H_2) = 0{,}2775 \cdot 0{,}0225 \approx 0{,}006244$.<br>d) $P(H_1 \overline{H}_2) = P(H_1)P(\overline{H}_2) = 0{,}2775 \cdot 0{,}9775 \approx 0{,}271256$.`
              }
            ],
            finalAnswer: R`a) $0{,}2775$; &nbsp; b) $0{,}9775$; &nbsp; c) $\approx 0{,}006244$; &nbsp; d) $\approx 0{,}271256$.`
          }
        ]
      },
      {
        id: "1.3",
        title: "Dạng 1.3: Xác suất có điều kiện & Công thức nhân",
        priority: "standard",
        priorityLabel: "Cơ bản",
        frequency: "Thường gặp trong bài bảng xác suất hoặc câu hỏi có 'biết rằng'",
        recognition: "Đề bài cho bảng phân bố đồng thời hoặc có điều kiện cho trước ('biết rằng...', 'với điều kiện...').",
        steps: [
          "Bước 1: Xác định biến cố điều kiện B và biến cố cần tính A.",
          "Bước 2: Tính xác suất giao P(AB) và xác suất điều kiện P(B) (tổng theo hàng/cột hoặc qua phân hoạch).",
          "Bước 3: Áp dụng P(A|B) = P(AB) / P(B)."
        ],
        pitfalls: [
          "Nhầm chiều P(A|B) với P(B|A).",
          "Quên tính P(B) bằng tổng các trường hợp có thể của B."
        ],
        exercises: [
          {
            id: "bt-1-45",
            source: "Bài tập 45 – Chương 1 (tr. 52–53, có HDG)",
            title: "Phân bố màu tóc của cha và con",
            statement: R`Giả sử phân bố về màu tóc của cha và con trong một quần thể được cho bởi bảng:<br><table class="data-table center"><tr><th>Cha / Con</th><th>Con: nâu</th><th>Con: vàng</th></tr><tr><td><b>Cha: nâu</b></td><td>0,45</td><td>0,15</td></tr><tr><td><b>Cha: vàng</b></td><td>0,10</td><td>0,30</td></tr></table>Hỏi:<br>a) Tìm xác suất con có tóc vàng biết rằng cha có tóc vàng.<br>b) Tìm xác suất con không có tóc nâu biết rằng cha có tóc nâu.`,
            hint: R`Tính tổng xác suất theo hàng để có $P(\text{Cha vàng})$ và $P(\text{Cha nâu})$, sau đó chia $P(AB)/P(B)$.`,
            solutionSteps: [
              {
                title: "Bước 1: Tính xác suất biên của cha",
                body: R`Gọi $F_n, F_v$ là cha tóc nâu/vàng; $C_n, C_v$ là con tóc nâu/vàng.<br>$P(F_n) = 0{,}45 + 0{,}15 = 0{,}60$; &nbsp; $P(F_v) = 0{,}10 + 0{,}30 = 0{,}40$.`
              },
              {
                title: "Bước 2: Tính xác suất có điều kiện",
                body: R`a) $P(C_v|F_v) = \dfrac{P(F_v C_v)}{P(F_v)} = \dfrac{0{,}30}{0{,}40} = 0{,}75$.<br>b) 'Con không tóc nâu' là $C_v$: $P(C_v|F_n) = \dfrac{P(F_n C_v)}{P(F_n)} = \dfrac{0{,}15}{0{,}60} = 0{,}25$.`
              }
            ],
            finalAnswer: R`a) $0{,}75$; &nbsp; b) $0{,}25$.`
          },
          {
            id: "bt-1-47",
            source: "Bài tập 47 – Chương 1 (tr. 53–54, có HDG)",
            title: "Cặp bê sinh đôi cùng giống và khác giống",
            statement: R`Trong một trại chăn nuôi, số cặp bê sinh đôi cùng giống (cùng đực hoặc cùng cái) nhiều gấp $3$ lần số cặp bê khác giống (một đực, một cái). Khả năng sinh bê đực trong mỗi lần sinh là $0{,}52$. Tìm xác suất để con bê thứ hai là đực, với điều kiện con bê thứ nhất trong cặp sinh đôi là đực.`,
            hint: R`Gọi $G_1$ là cùng giống ($P(G_1)=3/4$), $G_2$ là khác giống ($P(G_2)=1/4$). Áp dụng công thức xác suất có điều kiện.`,
            solutionSteps: [
              {
                title: "Bước 1: Xác suất các loại cặp sinh đôi",
                body: R`Do cặp cùng giống gấp $3$ lần cặp khác giống: $P(G_1) = \dfrac{3}{4}$, $P(G_2) = \dfrac{1}{4}$.`
              },
              {
                title: "Bước 2: Tính xác suất cả hai đực và bê thứ nhất đực",
                body: R`- Cả hai đều đực (DD) chỉ xảy ra ở cặp cùng giống: $P(DD) = P(G_1)\cdot 0{,}52 = \dfrac{3}{4}\cdot 0{,}52 = 0{,}39$.<br>- Với cặp khác giống (ĐC hoặc CĐ, đồng khả năng $1/2$), xác suất bê thứ nhất đực là $P(G_2)\cdot \dfrac{1}{2} = \dfrac{1}{4}\cdot \dfrac{1}{2} = 0{,}125$.<br>Suy ra $P(\text{bê 1 đực}) = 0{,}39 + 0{,}125 = 0{,}515$.`
              },
              {
                title: "Bước 3: Kết quả",
                body: R`$$P(\text{bê 2 đực} \mid \text{bê 1 đực}) = \frac{0{,}39}{0{,}515} \approx 0{,}7573.$$`
              }
            ],
            finalAnswer: R`$P \approx 0{,}7573$ (khoảng $75{,}73\%$).`
          }
        ]
      },
      {
        id: "1.4",
        title: "Dạng 1.4: Công thức Xác suất đầy đủ & Công thức Bayes",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Xuất hiện gần như 100% trong các đề thi cuối kỳ",
        recognition: "Quy trình 2 bước: (1) Chọn ngẫu nhiên nguồn/nhóm/trạng thái bệnh A_i; (2) Thực hiện phép thử cho ra kết quả B. Hỏi P(B) (đầy đủ) hoặc biết B đã xảy ra, hỏi P(A_k|B) (Bayes), hoặc ước lượng tỷ lệ thực từ tỷ lệ dương tính.",
        steps: [
          "Bước 1: Lập hệ biến cố đầy đủ {A_1, ..., A_n} với tổng xác suất = 1.",
          "Bước 2: Xác định xác suất có điều kiện P(B|A_i) ở từng nhánh (cẩn thận nếu nhánh đó lại dùng nhị thức hoặc tổ hợp!).",
          "Bước 3: Tính $P(B) = \\sum P(A_i)P(B|A_i)$ (Xác suất đầy đủ).",
          "Bước 4: Tính P(A_k|B) = P(A_k)P(B|A_k) / P(B) (Công thức Bayes)."
        ],
        pitfalls: [
          "⚠️ Bẫy 1: Nhầm P(tỷ lệ đạt chuẩn sau khi qua kiểm tra) là P(B) — thực chất phải tính P(Tốt | Được công nhận tốt) bằng công thức Bayes (xem Bài tập 53)!",
          "⚠️ Bẫy 2: Kết hợp Bayes với phân phối Nhị thức ở tầng 2 (như Bài tập 37: bắn 4 phát trúng 1 con) — quên nhân hệ số tổ hợp C_4^1.",
          "⚠️ Bẫy 3: Quên tính âm tính giả / dương tính giả 1 - P(+|D') khi đề bài cho xác suất 'loại bỏ đúng sản phẩm hỏng'."
        ],
        exercises: [
          {
            id: "bt-1-30",
            source: "Bài tập 30 – Chương 1 (tr. 47)",
            title: "Rút bi từ 3 loại hộp (Đầy đủ + Bayes chuẩn)",
            statement: R`Ta có $10$ hộp bi gồm: $4$ hộp loại I (mỗi hộp $3$ trắng, $5$ đỏ), $3$ hộp loại II (mỗi hộp $4$ trắng, $6$ đỏ) và $3$ hộp loại III (mỗi hộp $2$ trắng, $5$ đỏ).<br>a) Rút hú họa một hộp và từ đó lấy ngẫu nhiên $1$ bi. Tìm xác suất được bi đỏ.<br>b) Rút hú họa một hộp và lấy ngẫu nhiên $1$ bi thì được bi trắng. Tìm xác suất viên bi đó rút ra từ hộp loại II.`,
            hint: R`Hệ đầy đủ $A_1, A_2, A_3$ là chọn hộp loại I, II, III với xác suất $0{,}4; 0{,}3; 0{,}3$.`,
            solutionSteps: [
              {
                title: "Bước 1: Lập hệ đầy đủ",
                body: R`Gọi $A_1, A_2, A_3$ là biến cố chọn hộp loại I, II, III: $P(A_1) = 0{,}4$, $P(A_2) = 0{,}3$, $P(A_3) = 0{,}3$.<br>Gọi $D$ là biến cố lấy được bi đỏ, $T = \overline{D}$ là bi trắng.`
              },
              {
                title: "Bước 2: Câu a) Áp dụng công thức xác suất đầy đủ",
                body: R`$$P(D) = P(A_1)P(D|A_1) + P(A_2)P(D|A_2) + P(A_3)P(D|A_3)$$
$$P(D) = \frac{4}{10}\cdot\frac{5}{8} + \frac{3}{10}\cdot\frac{6}{10} + \frac{3}{10}\cdot\frac{5}{7} = \frac{1}{4} + \frac{9}{50} + \frac{3}{14} = \frac{451}{700} \approx 0{,}6443.$$`
              },
              {
                title: "Bước 3: Câu b) Áp dụng công thức Bayes cho bi trắng",
                body: R`Ta có $P(T) = 1 - P(D) = \dfrac{249}{700}$, và $P(T|A_2) = \dfrac{4}{10} = \dfrac{2}{5}$. Suy ra:
$$P(A_2|T) = \frac{P(A_2)P(T|A_2)}{P(T)} = \frac{\frac{3}{10}\cdot\frac{4}{10}}{\frac{249}{700}} = \frac{84}{249} = \frac{28}{83} \approx 0{,}3373.$$`
              }
            ],
            finalAnswer: R`a) $P(D) = \dfrac{451}{700} \approx 0{,}6443$; &nbsp; b) $P(A_2|T) = \dfrac{28}{83} \approx 0{,}3373$.`
          },
          {
            id: "bt-1-35",
            source: "Bài tập 35 – Chương 1 (tr. 48–50, có HDG)",
            title: "Xét nghiệm sàng lọc bệnh & Ước lượng tỷ lệ thực",
            statement: R`Biết tỷ lệ người mắc một bệnh ở địa phương là $1{,}5\%$. Dùng một xét nghiệm: nếu bị bệnh thì dương tính với xác suất $0{,}98$; nếu không bệnh thì dương tính giả với xác suất $0{,}05$.<br>a) Tìm xác suất một người xét nghiệm cho kết quả dương tính.<br>b) Tìm xác suất người đó bị bệnh và không bị bệnh trong nhóm dương tính.<br>c) Nếu trong chương trình sàng lọc rộng, tỷ lệ dương tính quan sát được là $6\%$, hãy ước lượng tỷ lệ mắc bệnh thực sự trong cộng đồng.`,
            hint: R`Câu c) đặt tỷ lệ mắc bệnh thực cần tìm là $p$, giải phương trình xác suất đầy đủ $P(+) = 0{,}06$.`,
            solutionSteps: [
              {
                title: "Bước 1: Câu a) Xác suất dương tính",
                body: R`Gọi $D$ là bị bệnh ($P(D)=0{,}015$), $\overline{D}$ là không bệnh ($P(\overline{D})=0{,}985$).<br>$$P(+) = 0{,}015 \cdot 0{,}98 + 0{,}985 \cdot 0{,}05 = 0{,}0147 + 0{,}04925 = 0{,}06395.$$`
              },
              {
                title: "Bước 2: Câu b) Công thức Bayes",
                body: R`$$P(D|+) = \frac{0{,}0147}{0{,}06395} \approx 0{,}229867 \ (22{,}99\%)$$
$$P(\overline{D}|+) = 1 - P(D|+) \approx 0{,}770133 \ (77{,}01\%)$$
<em>Ý nghĩa thực tế:</em> Dù xét nghiệm nhạy $98\%$, nhưng vì bệnh hiếm nên phần lớn ca dương tính vẫn là dương tính giả!`
              },
              {
                title: "Bước 3: Câu c) Bài toán ngược ước lượng tỷ lệ mắc bệnh",
                body: R`Đặt tỷ lệ mắc bệnh thực là $p$:
$$0{,}06 = p \cdot 0{,}98 + (1-p)\cdot 0{,}05 = 0{,}05 + 0{,}93p \implies p = \frac{0{,}01}{0{,}93} \approx 0{,}010753 \ (1{,}08\%).$$`
              }
            ],
            finalAnswer: R`a) $0{,}06395$; &nbsp; b) $P(D|+) \approx 22{,}99\%$, $P(\overline{D}|+) \approx 77{,}01\%$; &nbsp; c) $p \approx 1{,}08\%$.`
          },
          {
            id: "bt-1-37",
            source: "Bài tập 37 – Chương 1 (tr. 50, có HDG)",
            title: "Thợ săn 3 khu rừng (Kết hợp Nhị thức + Bayes)",
            statement: R`Một người thợ săn chọn ngẫu nhiên một trong ba khu rừng để đi săn với xác suất như nhau. Xác suất bắn trúng con thú ở ba khu rừng đó lần lượt là $0{,}5$; $0{,}6$ và $0{,}7$. Biết rằng người thợ săn bắn $4$ phát đạn và chỉ bắn trúng đúng $1$ con thú. Tính xác suất để phát bắn trúng đó xảy ra ở khu rừng thứ hai.`,
            hint: R`Tại khu rừng thứ $i$, xác suất bắn $4$ phát trúng $1$ theo công thức Bernoulli là $P(B|A_i) = C_4^1 p_i (1-p_i)^3$.`,
            solutionSteps: [
              {
                title: "Bước 1: Tính P(B|Ai) bằng công thức Bernoulli",
                body: R`Gọi $A_1, A_2, A_3$ là chọn khu rừng $1, 2, 3$ với $P(A_i) = \dfrac{1}{3}$.<br>Gọi $B$ là bắn $4$ phát trúng đúng $1$: $P(B|A_i) = C_4^1 p_i (1-p_i)^3$.<br>- $P(B|A_1) = 4 \cdot 0{,}5 \cdot 0{,}5^3 = 0{,}25$.<br>- $P(B|A_2) = 4 \cdot 0{,}6 \cdot 0{,}4^3 = 0{,}1536$.<br>- $P(B|A_3) = 4 \cdot 0{,}7 \cdot 0{,}3^3 = 0{,}0756$.`
              },
              {
                title: "Bước 2: Xác suất đầy đủ & Bayes",
                body: R`$$P(B) = \frac{1}{3}(0{,}25 + 0{,}1536 + 0{,}0756) = \frac{0{,}4792}{3} \approx 0{,}159733$$
$$P(A_2|B) = \frac{\frac{1}{3}\cdot 0{,}1536}{\frac{0{,}4792}{3}} = \frac{0{,}1536}{0{,}4792} \approx 0{,}320534.$$`
              }
            ],
            finalAnswer: R`$P(A_2|B) \approx 0{,}3205$ (khoảng $32{,}05\%$).`
          },
          {
            id: "bt-1-53",
            source: "Bài tập 53 – Chương 1 (tr. 55)",
            title: "Tỷ lệ bóng đèn đạt chuẩn sau khâu kiểm tra chất lượng",
            statement: R`Một nhà máy sản xuất bóng đèn có tỷ lệ bóng đèn đạt tiêu chuẩn là $80\%$. Trước khi xuất xưởng, mỗi bóng đèn đều qua kiểm tra chất lượng. Vì kiểm tra không hoàn hảo, một bóng đèn tốt có xác suất $0{,}9$ được công nhận là tốt, và một bóng đèn hỏng có xác suất $0{,}95$ bị loại bỏ. Hãy tính tỷ lệ đạt tiêu chuẩn sau khi qua khâu kiểm tra chất lượng sản phẩm.`,
            hint: R`'Sau khi qua khâu kiểm tra' nghĩa là chỉ xét những bóng ĐƯỢC CÔNG NHẬN LÀ TỐT (xuất xưởng). Cần dùng Bayes để tính $P(\text{Tốt} \mid \text{Công nhận tốt})$.`,
            solutionSteps: [
              {
                title: "Bước 1: Phân tích điều kiện bài toán",
                body: R`Gọi $T$ là bóng đạt chuẩn ($P(T)=0{,}80$), $\overline{T}$ là bóng hỏng ($P(\overline{T})=0{,}20$).<br>Gọi $C$ là biến cố bóng được công nhận tốt (cho xuất xưởng).<br>- $P(C|T) = 0{,}90$.<br>- Bóng hỏng bị loại bỏ với xác suất $0{,}95 \implies$ được công nhận nhầm là tốt với xác suất $P(C|\overline{T}) = 1 - 0{,}95 = 0{,}05$.`
              },
              {
                title: "Bước 2: Áp dụng xác suất đầy đủ & Bayes",
                body: R`Tỷ lệ bóng được xuất xưởng: $P(C) = 0{,}80 \cdot 0{,}90 + 0{,}20 \cdot 0{,}05 = 0{,}72 + 0{,}01 = 0{,}73$.<br>Tỷ lệ bóng thật sự đạt chuẩn trong số được xuất xưởng:
$$P(T|C) = \frac{0{,}80 \cdot 0{,}90}{0{,}73} = \frac{0{,}72}{0{,}73} \approx 0{,}986301 \ (98{,}63\%).$$`
              }
            ],
            finalAnswer: R`Tỷ lệ đạt chuẩn sau kiểm tra là $\dfrac{72}{73} \approx 98{,}63\%$.`
          }
        ]
      },
      {
        id: "1.5",
        title: "Dạng 1.5: Dãy phép thử Bernoulli & Tìm k0, n tối thiểu",
        priority: "critical",
        priorityLabel: "🔥 Đặc biệt cần chú ý",
        frequency: "Rất hay ra trong bài toán trắc nghiệm, bắn bia, lấy mẫu lớn",
        recognition: "Thực hiện n lần lặp độc lập với xác suất p không đổi; hỏi xác suất trúng k lần, tìm số lần có khả năng nhất k_0, hoặc tìm n nhỏ nhất sao cho P(ít nhất 1) >= alpha.",
        steps: [
          "Bước 1: Kiểm tra 2 điều kiện: các lần thử độc lập và xác suất thành công p không đổi.",
          "Bước 2: Quy đổi điểm số / điều kiện bài toán về số lần thành công k.",
          "Bước 3: Tính P_n(k) = C_n^k p^k (1-p)^{n-k}, hoặc dùng np-q <= k_0 <= np+p, hoặc giải bất phương trình logarit 1 - (1-p)^n >= alpha."
        ],
        pitfalls: [
          "⚠️ Khi giải (1-p)^n <= 1 - alpha bằng logarit, vì ln(1-p) < 0 nên PHẢI ĐỔI CHIỀU bất đẳng thức: n >= ln(1-alpha)/ln(1-p), rồi làm tròn LÊN (ceil).",
          "⚠️ Trong bài thi trắc nghiệm cộng điểm đúng / trừ điểm sai, luôn lập phương trình tổng điểm S = a*k - b*(n-k) để tìm đúng k."
        ],
        exercises: [
          {
            id: "bt-1-25",
            source: "Bài tập 25 – Chương 1 (tr. 46)",
            title: "Bài thi trắc nghiệm chọn ngẫu nhiên",
            statement: R`Một bài thi trắc nghiệm gồm $10$ câu hỏi, mỗi câu có $4$ lựa chọn và chỉ có $1$ lựa chọn đúng. Mỗi câu trả lời đúng được $+3$ điểm, sai bị $-1$ điểm. Một học sinh làm bài bằng cách chọn ngẫu nhiên một đáp án cho mỗi câu. Tính xác suất để:<br>a) Học sinh đạt đúng $18$ điểm.<br>b) Học sinh bị điểm âm.`,
            hint: R`Gọi $k$ là số câu trả lời đúng ($n=10, p=1/4=0{,}25$). Tổng điểm là $3k - (10-k) = 4k - 10$.`,
            solutionSteps: [
              {
                title: "Bước 1: Thiết lập lược đồ Bernoulli & công thức điểm",
                body: R`Mỗi câu là $1$ phép thử Bernoulli với $p = 0{,}25$, $q = 0{,}75$, $n = 10$.<br>Nếu trả lời đúng $k$ câu thì sai $10-k$ câu, điểm số là: $S = 3k - (10-k) = 4k - 10$.`
              },
              {
                title: "Bước 2: Câu a) Đạt đúng 18 điểm",
                body: R`$$4k - 10 = 18 \iff k = 7$$
$$P_{10}(7) = C_{10}^7 (0{,}25)^7 (0{,}75)^3 = 120 \cdot 0{,}25^7 \cdot 0{,}75^3 \approx 0{,}003090.$$`
              },
              {
                title: "Bước 3: Câu b) Bị điểm âm",
                body: R`$$4k - 10 < 0 \iff k < 2{,}5 \iff k \in \{0, 1, 2\}$$
$$P(S < 0) = \sum_{k=0}^{2} C_{10}^k (0{,}25)^k (0{,}75)^{10-k} = 0{,}75^{10} + 10\cdot 0{,}25\cdot 0{,}75^9 + 45\cdot 0{,}25^2\cdot 0{,}75^8$$
$$P(S < 0) \approx 0{,}056314 + 0{,}187712 + 0{,}281568 \approx 0{,}525593.$$`
              }
            ],
            finalAnswer: R`a) $\approx 0{,}00309$; &nbsp; b) $\approx 0{,}525593$ ($52{,}56\%$).`
          },
          {
            id: "bt-1-38",
            source: "Bài tập 38 – Chương 1 (tr. 51)",
            title: "Xạ thủ bắn 60 viên & Số viên trúng có khả năng nhất",
            statement: R`Trong một cuộc thi bắn quốc tế, mỗi xạ thủ bắn $60$ viên bi vào bia. Xạ thủ bắn trúng tâm với xác suất $0{,}92$. Tìm xác suất để:<br>a) Trúng tâm cả $60$ viên.<br>b) Bị trượt ngoài tâm $2$ viên.<br>c) Bị trượt ngoài tâm ít nhất $1$ viên.<br>d) Tìm số viên trúng tâm có khả năng nhất và tính xác suất tương ứng.`,
            hint: R`Trượt $2$ viên trong $60$ viên nghĩa là trúng $58$ viên. Câu d) dùng $np - q \le k_0 \le np + p$.`,
            solutionSteps: [
              {
                title: "Bước 1: Câu a, b, c",
                body: R`Áp dụng lược đồ Bernoulli với $n=60, p=0{,}92, q=0{,}08$:<br>a) $P_{60}(60) = (0{,}92)^{60} \approx 0{,}006718$.<br>b) Trượt $2$ viên $\Leftrightarrow$ trúng $58$ viên: $P_{60}(58) = C_{60}^{58}(0{,}92)^{58}(0{,}08)^2 = 1770\cdot 0{,}92^{58}\cdot 0{,}0064 \approx 0{,}089918$.<br>c) Trượt ít nhất $1$ viên $= 1 - P(\text{trúng cả 60}) = 1 - 0{,}92^{60} \approx 0{,}993282$.`
              },
              {
                title: "Bước 2: Câu d) Số viên trúng tâm có khả năng nhất k0",
                body: R`Ta có $np - q = 60\cdot 0{,}92 - 0{,}08 = 55{,}12$ và $np + p = 55{,}2 + 0{,}92 = 56{,}12$.<br>Vì $55{,}12 \le k_0 \le 56{,}12$ nên $k_0 = 56$ viên.<br>Xác suất tương ứng: $P_{60}(56) = C_{60}^{56}(0{,}92)^{56}(0{,}08)^4 \approx 0{,}187315$.`
              }
            ],
            finalAnswer: R`a) $\approx 0{,}006718$; b) $\approx 0{,}089918$; c) $\approx 0{,}993282$; d) $k_0 = 56$ viên, $P_{60}(56) \approx 0{,}187315$.`
          },
          {
            id: "bt-1-40",
            source: "Bài tập 40 – Chương 1 (tr. 51, có HDG)",
            title: "Tìm số viên đạn tối thiểu cần bắn",
            statement: R`Một chiến sĩ tự vệ tập bắn súng, xác suất bắn trúng tâm là $0{,}3$ cho mỗi viên đạn, các lần bắn độc lập với nhau. Hỏi chiến sĩ này phải bắn ít nhất bao nhiêu viên để với xác suất không bé hơn $0{,}80$ chiến sĩ bắn trúng tâm ít nhất $1$ viên?`,
            hint: R`Dùng phần bù: $1 - (1-0{,}3)^n \ge 0{,}80 \iff 0{,}7^n \le 0{,}20$.`,
            solutionSteps: [
              {
                title: "Bước 1: Lập bất phương trình",
                body: R`Gọi $n$ là số viên đạn cần bắn. Ta có:
$$P(\text{trúng ít nhất 1}) = 1 - P(\text{trượt cả } n\text{ viên}) = 1 - 0{,}7^n \ge 0{,}80 \iff 0{,}7^n \le 0{,}20.$$`
              },
              {
                title: "Bước 2: Giải bằng logarit tự nhiên",
                body: R`Lấy $\ln$ hai vế (lưu ý $\ln(0{,}7) < 0$ nên đổi chiều):
$$n \ge \frac{\ln(0{,}20)}{\ln(0{,}7)} \approx \frac{-1{,}60944}{-0{,}35667} \approx 4{,}5123.$$
Vì $n$ nguyên dương nên chọn $n_{\min} = \lceil 4{,}5123 \rceil = 5$ viên.`
              }
            ],
            finalAnswer: R`Cần bắn ít nhất $n = 5$ viên.`
          }
        ]
      }
    ]
  });
})();
