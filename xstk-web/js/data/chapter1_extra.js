window.XSTK_EXTRA_EXERCISES = window.XSTK_EXTRA_EXERCISES || [];

(function () {
  const R = String.raw;

  window.XSTK_EXTRA_EXERCISES.push(
    // ==================== DẠNG 1.1: GIẢI TÍCH TỔ HỢP & XÁC SUẤT CỔ ĐIỂN ====================
    {
      chapterId: 1,
      problemTypeId: "1.1",
      exercise: {
        id: "bt-1-2",
        source: "Bài tập 2 – Chương 1 (tr. 42)",
        title: "Chọn 6 khách thuê phòng đơn (Nam & Nữ)",
        statement: R`Một khách sạn có $6$ phòng đơn. Có $10$ khách đến thuê phòng, trong đó có $6$ nam và $4$ nữ. Người quản lý chọn ngẫu nhiên $6$ người. Tính xác suất để:<br>a) Cả $6$ người đều là nam.<br>b) Có $4$ nam và $2$ nữ.<br>c) Có ít nhất $2$ nữ.`,
        hint: R`Không gian mẫu có $|\Omega| = C_{10}^6 = 210$. Với câu c), dùng biến cố đối: ít hơn $2$ nữ ($0$ nữ hoặc $1$ nữ), hoặc cộng trực tiếp các trường hợp $2, 3, 4$ nữ.`,
        solutionSteps: [
          {
            title: "Bước 1: Không gian mẫu",
            body: R`Chọn ngẫu nhiên $6$ người trong $10$ người không phân biệt thứ tự nên số phần tử không gian mẫu là:
$$|\Omega| = C_{10}^6 = 210.$$`
          },
          {
            title: "Bước 2: Câu a) Cả 6 người đều là nam",
            body: R`Gọi $A$ là biến cố chọn được $6$ nam ($0$ nữ): $|A| = C_6^6 \cdot C_4^0 = 1$.
$$P(A) = \frac{1}{210} \approx 0{,}0048.$$`
          },
          {
            title: "Bước 3: Câu b) Có 4 nam và 2 nữ",
            body: R`Gọi $B$ là biến cố chọn được $4$ nam và $2$ nữ: $|B| = C_6^4 \cdot C_4^2 = 15 \cdot 6 = 90$.
$$P(B) = \frac{90}{210} = \frac{3}{7} \approx 0{,}4286.$$`
          },
          {
            title: "Bước 4: Câu c) Có ít nhất 2 nữ",
            body: R`Gọi $C$ là biến cố có ít nhất $2$ nữ. Biến cố đối $\overline{C}$ là có $0$ nữ hoặc $1$ nữ:
$$|\overline{C}| = C_6^6 C_4^0 + C_6^5 C_4^1 = 1 + 6 \cdot 4 = 25.$$
Suy ra $|C| = 210 - 25 = 185$, và:
$$P(C) = 1 - \frac{25}{210} = \frac{185}{210} = \frac{37}{42} \approx 0{,}8810.$$`
          }
        ],
        finalAnswer: R`a) $\dfrac{1}{210} \approx 0{,}0048$; &nbsp; b) $\dfrac{3}{7} \approx 0{,}4286$; &nbsp; c) $\dfrac{37}{42} \approx 0{,}8810$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.1",
      exercise: {
        id: "bt-1-4",
        source: "Bài tập 4 – Chương 1 (tr. 42)",
        title: "Chọn 10 tấm thẻ từ 30 tấm thẻ đánh số 1–30",
        statement: R`Có $30$ tấm thẻ đánh số từ $1$ đến $30$. Chọn ngẫu nhiên ra $10$ tấm thẻ. Tính xác suất để:<br>a) Tất cả $10$ tấm thẻ đều mang số chẵn.<br>b) Có đúng $5$ số chia hết cho $3$.<br>c) Có $5$ tấm thẻ mang số lẻ, $5$ tấm thẻ mang số chẵn trong đó chỉ có $1$ số chia hết cho $10$.`,
        hint: R`Phân loại tập $\{1,\dots,30\}$: $15$ số chẵn, $15$ số lẻ; $10$ số chia hết cho $3$; $3$ số chia hết cho $10$ (là $\{10,20,30\}$, đều chẵn) và $12$ số chẵn không chia hết cho $10$.`,
        solutionSteps: [
          {
            title: "Bước 1: Không gian mẫu & Phân loại các tập số",
            body: R`Chọn $10$ thẻ từ $30$ thẻ: $|\Omega| = C_{30}^{10} = 30\,045\,015$.<br>Trong các số từ $1$ đến $30$:<br>- Có $15$ số chẵn và $15$ số lẻ.<br>- Có $10$ số chia hết cho $3$ ($\{3, 6, \dots, 30\}$) và $20$ số không chia hết cho $3$.<br>- Có $3$ số chia hết cho $10$ ($\{10, 20, 30\}$, đều là số chẵn) và $15 - 3 = 12$ số chẵn không chia hết cho $10$.`
          },
          {
            title: "Bước 2: Câu a) Tất cả 10 tấm đều chẵn",
            body: R`Chọn $10$ số chẵn trong $15$ số chẵn có $|A| = C_{15}^{10} = 3\,003$ cách:
$$P(A) = \frac{C_{15}^{10}}{C_{30}^{10}} = \frac{3\,003}{30\,045\,015} = \frac{1}{10\,005} \approx 0{,}00009995.$$`
          },
          {
            title: "Bước 3: Câu b) Có đúng 5 số chia hết cho 3",
            body: R`Chọn $5$ số từ $10$ số chia hết cho $3$ và $5$ số từ $20$ số không chia hết cho $3$:
$$|B| = C_{10}^5 \cdot C_{20}^5 = 252 \cdot 15\,504 = 3\,907\,008.$$
$$P(B) = \frac{3\,907\,008}{30\,045\,015} = \frac{62\,016}{476\,905} \approx 0{,}1300.$$`
          },
          {
            title: "Bước 4: Câu c) 5 lẻ, 5 chẵn (đúng 1 số chia hết cho 10)",
            body: R`Chọn $5$ số lẻ ($C_{15}^5 = 3\,003$), $1$ số chia hết cho $10$ ($C_3^1 = 3$), và $4$ số chẵn không chia hết cho $10$ ($C_{12}^4 = 495$):
$$|C| = C_{15}^5 \cdot C_3^1 \cdot C_{12}^4 = 3\,003 \cdot 3 \cdot 495 = 4\,459\,455.$$
$$P(C) = \frac{4\,459\,455}{30\,045\,015} = \frac{99}{667} \approx 0{,}1484.$$`
          }
        ],
        finalAnswer: R`a) $\dfrac{1}{10\,005} \approx 1{,}00\cdot 10^{-4}$; &nbsp; b) $\dfrac{62\,016}{476\,905} \approx 0{,}1300$; &nbsp; c) $\dfrac{99}{667} \approx 0{,}1484$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.1",
      exercise: {
        id: "bt-1-5",
        source: "Bài tập 5 – Chương 1 (tr. 42)",
        title: "Tích hai số trên hai tấm thẻ là số chẵn",
        statement: R`Một hòm có $9$ tấm thẻ đánh số từ $1$ đến $9$. Chọn ngẫu nhiên ra $2$ tấm thẻ. Tính xác suất để tích của hai số trên tấm thẻ là một số chẵn.`,
        hint: R`Tích $2$ số là số chẵn $\Leftrightarrow$ có ít nhất $1$ số chẵn $\Leftrightarrow$ biến cố đối của "cả $2$ số đều lẻ".`,
        solutionSteps: [
          {
            title: "Bước 1: Không gian mẫu",
            body: R`Chọn $2$ thẻ từ $9$ thẻ có $|\Omega| = C_9^2 = 36$. Trong $\{1,\dots,9\}$ có $5$ số lẻ ($\{1,3,5,7,9\}$) và $4$ số chẵn ($\{2,4,6,8\}$).`
          },
          {
            title: "Bước 2: Dùng biến cố đối",
            body: R`Gọi $A$ là biến cố tích hai số là số chẵn. Khi đó $\overline{A}$ là biến cố tích hai số là số lẻ, tức cả $2$ thẻ đều mang số lẻ: $|\overline{A}| = C_5^2 = 10$.
$$P(A) = 1 - P(\overline{A}) = 1 - \frac{10}{36} = \frac{26}{36} = \frac{13}{18} \approx 0{,}7222.$$`
          }
        ],
        finalAnswer: R`$P(A) = \dfrac{13}{18} \approx 0{,}7222$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.1",
      exercise: {
        id: "bt-1-6",
        source: "Bài tập 6 – Chương 1 (tr. 42)",
        title: "Lấy mẫu 20 sản phẩm từ lô 100 sản phẩm",
        statement: R`Một lô hàng gồm $100$ sản phẩm, trong đó có $10$ phế phẩm. Lấy ngẫu nhiên ra $20$ sản phẩm. Tìm xác suất để trong $20$ sản phẩm lấy ra:<br>a) Có $5$ phế phẩm.<br>b) Bị cả $10$ phế phẩm.<br>c) Có đúng $5$ chính phẩm.`,
        hint: R`Lô có $10$ phế phẩm và $90$ chính phẩm. Chú ý câu c): muốn có đúng $5$ chính phẩm trong $20$ sản phẩm lấy ra thì phải có $15$ phế phẩm — điều này có xảy ra được không?`,
        solutionSteps: [
          {
            title: "Bước 1: Không gian mẫu",
            body: R`Lô hàng có $10$ phế phẩm và $90$ chính phẩm. Số cách chọn $20$ sản phẩm bất kỳ là $|\Omega| = C_{100}^{20}$.`
          },
          {
            title: "Bước 2: Câu a) Có 5 phế phẩm & Câu b) Bị cả 10 phế phẩm",
            body: R`a) Có $5$ phế phẩm và $15$ chính phẩm:
$$P(A) = \frac{C_{10}^5 \cdot C_{90}^{15}}{C_{100}^{20}} \approx 0{,}021531.$$
b) Có cả $10$ phế phẩm và $10$ chính phẩm:
$$P(B) = \frac{C_{10}^{10} \cdot C_{90}^{10}}{C_{100}^{20}} = \frac{C_{90}^{10}}{C_{100}^{20}} \approx 1{,}0673 \cdot 10^{-8}.$$`
          },
          {
            title: "Bước 3: Câu c) Có đúng 5 chính phẩm",
            body: R`Để $20$ sản phẩm lấy ra có đúng $5$ chính phẩm thì phải có $20 - 5 = 15$ phế phẩm. Tuy nhiên cả lô chỉ có tất cả $10$ phế phẩm (nên số chính phẩm lấy ra ít nhất là $20 - 10 = 10 > 5$). Do đó đây là biến cố không thể:
$$P(C) = 0.$$`
          }
        ],
        finalAnswer: R`a) $\dfrac{C_{10}^5 C_{90}^{15}}{C_{100}^{20}} \approx 0{,}0215$; &nbsp; b) $\dfrac{C_{90}^{10}}{C_{100}^{20}} \approx 1{,}07\cdot 10^{-8}$; &nbsp; c) $P(C) = 0$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.1",
      exercise: {
        id: "bt-1-7",
        source: "Bài tập 7 – Chương 1 (tr. 42)",
        title: "Chọn nhóm 10 sinh viên có 4 nữ từ 70 sinh viên",
        statement: R`Lớp học môn xác suất gồm $70$ sinh viên trong đó có $25$ nữ. Chọn ngẫu nhiên ra một nhóm gồm $10$ sinh viên. Tìm xác suất để trong nhóm chọn ra có $4$ sinh viên nữ.`,
        hint: R`Lớp có $25$ nữ và $45$ nam. Chọn $4$ nữ từ $25$ nữ và $6$ nam từ $45$ nam.`,
        solutionSteps: [
          {
            title: "Bước 1: Không gian mẫu và kết quả thuận lợi",
            body: R`Lớp có $25$ nữ và $70 - 25 = 45$ nam.<br>- Số cách chọn $10$ sinh viên bất kỳ: $|\Omega| = C_{70}^{10}$.<br>- Số cách chọn $4$ nữ và $6$ nam: $|A| = C_{25}^4 \cdot C_{45}^6$.`
          },
          {
            title: "Bước 2: Tính xác suất",
            body: R`$$P(A) = \frac{C_{25}^4 \cdot C_{45}^6}{C_{70}^{10}} = \frac{12\,650 \cdot 8\,145\,060}{396\,704\,524\,216} \approx 0{,}259727.$$`
          }
        ],
        finalAnswer: R`$P(A) = \dfrac{C_{25}^4 C_{45}^6}{C_{70}^{10}} \approx 0{,}2597$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.1",
      exercise: {
        id: "bt-1-8",
        source: "Bài tập 8 – Chương 1 (tr. 42)",
        title: "12 hành khách lên ngẫu nhiên 3 toa tàu",
        statement: R`Đoàn tàu điện gồm $3$ toa tiến vào một sân ga, ở đó đang có $12$ hành khách chờ lên tàu. Giả sử các hành khách lên tàu một cách ngẫu nhiên và độc lập với nhau và mỗi toa còn ít nhất $12$ chỗ trống. Tìm khả năng xảy ra các tình huống sau:<br>a) Toa I có $4$ người, toa II có $5$ người, $5$ người còn lại là toa III <em>(lưu ý đề gốc in nhầm $4+5+5=14 > 12$; xem giải thích trường hợp hợp lý $4, 5, 3$)</em>.<br>b) Mỗi toa có $4$ người.<br>c) Hai hành khách $A$ và $B$ cùng lên một toa.`,
        hint: R`Mỗi người trong $12$ hành khách có $3$ lựa chọn toa nên $|\Omega| = 3^{12}$. Số cách phân chia $12$ người vào $3$ toa với sĩ số $(k_1, k_2, k_3)$ là $\dfrac{12!}{k_1!k_2!k_3!}$.`,
        solutionSteps: [
          {
            title: "Bước 1: Không gian mẫu",
            body: R`Mỗi hành khách trong $12$ người chọn ngẫu nhiên $1$ trong $3$ toa (mỗi toa đều đủ chỗ cho cả $12$ người), nên:
$$|\Omega| = 3^{12} = 531\,441.$$`
          },
          {
            title: "Bước 2: Câu a) Lưu ý lỗi đánh máy đề gốc & Giải trường hợp hợp lý",
            body: R`<em>Nhận xét lỗi đề gốc:</em> Sách in "Toa I có $4$ người, toa II có $5$ người, $5$ người còn lại là toa III" nhưng tổng $4+5+5 = 14 \gt 12$ hành khách. Nếu giữ nguyên đúng số liệu $(4,5,5)$ cho $12$ khách thì biến cố bất khả thi ($P = 0$).<br>Nếu hiểu theo ý "còn lại" thì toa III có $12 - 4 - 5 = 3$ người (cấu hình $4, 5, 3$). Khi đó số cách phân bổ là:
$$|A| = C_{12}^4 \cdot C_8^5 \cdot C_3^3 = \frac{12!}{4!\, 5!\, 3!} = 27\,720.$$
$$P(A) = \frac{27\,720}{3^{12}} = \frac{3\,080}{59\,049} \approx 0{,}0522.$$`
          },
          {
            title: "Bước 3: Câu b) Mỗi toa có 4 người",
            body: R`Phân bổ đều $(4, 4, 4)$ người vào $3$ toa:
$$|B| = C_{12}^4 \cdot C_8^4 \cdot C_4^4 = \frac{12!}{(4!)^3} = 34\,650.$$
$$P(B) = \frac{34\,650}{3^{12}} = \frac{3\,850}{59\,049} \approx 0{,}0652.$$`
          },
          {
            title: "Bước 4: Câu c) Hai hành khách A và B cùng lên một toa",
            body: R`Chọn $1$ toa trong $3$ toa cho cả $A$ và $B$ cùng lên ($3$ cách); $10$ hành khách còn lại mỗi người chọn tùy ý $1$ trong $3$ toa ($3^{10}$ cách):
$$|C| = 3 \cdot 3^{10} = 3^{11} \implies P(C) = \frac{3^{11}}{3^{12}} = \frac{1}{3} \approx 0{,}3333.$$`
          }
        ],
        finalAnswer: R`a) Đề gốc $4+5+5=14 > 12$ ($P=0$); với cấu hình hợp lý $(4,5,3)$: $\dfrac{3\,080}{59\,049} \approx 0{,}0522$; &nbsp; b) $\dfrac{3\,850}{59\,049} \approx 0{,}0652$; &nbsp; c) $\dfrac{1}{3} \approx 0{,}3333$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.1",
      exercise: {
        id: "bt-1-10",
        source: "Bài tập 10 – Chương 1 (tr. 43)",
        title: "Xếp ngẫu nhiên 5 tấm bìa thành chữ NHANH",
        statement: R`Một em bé có $5$ tấm bìa với các chữ N, N, A, H, H. Tìm xác suất để em bé khi sắp ngẫu nhiên theo một hàng thu được chữ NHANH.`,
        hint: R`Dùng công thức hoán vị lặp cho $5$ chữ cái gồm $2$ chữ N, $2$ chữ H và $1$ chữ A: $P_5(2,2,1) = \dfrac{5!}{2!\,2!\,1!}$.`,
        solutionSteps: [
          {
            title: "Bước 1: Tính số cách sắp xếp phân biệt",
            body: R`Có $5$ chữ cái gồm $2$ chữ N, $2$ chữ H và $1$ chữ A. Tổng số cách sắp xếp khác nhau (hoán vị lặp) là:
$$|\Omega| = \frac{5!}{2!\, 2!\, 1!} = \frac{120}{4} = 30.$$
(Nếu coi $5$ tấm bìa phân biệt thì $|\Omega| = 5! = 120$, số cách xếp thành chữ NHANH là $2!\cdot 2!\cdot 1! = 4$, kết quả vẫn không đổi.)`
          },
          {
            title: "Bước 2: Tính xác suất",
            body: R`Chỉ có duy nhất $1$ từ "NHANH" nên:
$$P = \frac{1}{30} \approx 0{,}0333.$$`
          }
        ],
        finalAnswer: R`$P = \dfrac{1}{30} \approx 0{,}0333$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.1",
      exercise: {
        id: "bt-1-11",
        source: "Bài tập 11 – Chương 1 (tr. 43)",
        title: "Gieo 2 xúc xắc: tổng bằng 8, hiệu tuyệt đối bằng 2",
        statement: R`Gieo đồng thời $2$ con xúc xắc cân đối và đồng chất. Tìm xác suất sao cho:<br>a) Tổng số nốt ở mặt trên hai con xúc xắc bằng $8$.<br>b) Hiệu số nốt ở mặt trên hai con xúc xắc có giá trị tuyệt đối bằng $2$.`,
        hint: R`Không gian mẫu $|\Omega| = 6^2 = 36$ cặp $(i, j)$ với $1 \le i, j \le 6$. Liệt kê các cặp thỏa $i + j = 8$ và $|i - j| = 2$.`,
        solutionSteps: [
          {
            title: "Bước 1: Không gian mẫu",
            body: R`Gieo $2$ xúc xắc cho một cặp kết quả $(i, j)$ với $i, j \in \{1,2,3,4,5,6\}$, suy ra $|\Omega| = 6 \cdot 6 = 36$.`
          },
          {
            title: "Bước 2: Câu a) Tổng bằng 8 & Câu b) Hiệu trị tuyệt đối bằng 2",
            body: R`a) Gọi $A$ là biến cố $i + j = 8$:
$$A = \{(2,6),(3,5),(4,4),(5,3),(6,2)\} \implies |A| = 5 \implies P(A) = \frac{5}{36} \approx 0{,}1389.$$
b) Gọi $B$ là biến cố $|i - j| = 2$:
$$B = \{(1,3),(3,1),(2,4),(4,2),(3,5),(5,3),(4,6),(6,4)\} \implies |B| = 8 \implies P(B) = \frac{8}{36} = \frac{2}{9} \approx 0{,}2222.$$`
          }
        ],
        finalAnswer: R`a) $\dfrac{5}{36} \approx 0{,}1389$; &nbsp; b) $\dfrac{2}{9} \approx 0{,}2222$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.1",
      exercise: {
        id: "bt-1-12",
        source: "Bài tập 12 – Chương 1 (tr. 43)",
        title: "Đếm và tính xác suất biển đăng ký xe máy 50cm³ Hà Nội",
        statement: R`Biển đăng ký xe máy loại $50\text{cm}^3$ ở Hà Nội gồm $3$ phần: phần đầu là số chỉ vùng Hà Nội (số $29$), phần giữa là $3$ chữ số, phần cuối gồm $2$ chữ cái (xét bảng chữ cái $26$ chữ cái A–Z).<br>a) Tính xem có thể lập được bao nhiêu biển đăng ký xe máy $50\text{cm}^3$ ở Hà Nội.<br>b) Giả sử chọn ra ngẫu nhiên một biển đăng ký. Tìm xác suất để nhận được biển gồm $3$ số $468$.<br>c) Tìm xác suất để nhận được một biển số có tổng $3$ số phần giữa lớn hơn $24$.<br>d) Tìm xác suất nhận được biển số có $3$ số phần giữa thành $1$ số chẵn và phần cuối là HK.`,
        hint: R`Phần giữa có $10^3 = 1000$ cách chọn ($000$ đến $999$), phần cuối có $26^2 = 676$ cách chọn. Câu c) đếm các bộ $(a,b,c)$ sao cho $a+b+c \in \{25, 26, 27\}$.`,
        solutionSteps: [
          {
            title: "Bước 1: Câu a) Tổng số biển đăng ký",
            body: R`Phần đầu cố định là $29$ ($1$ cách). Phần giữa gồm $3$ chữ số từ $0$ đến $9$ có $10^3 = 1\,000$ cách. Phần cuối gồm $2$ chữ cái từ $26$ chữ cái có $26^2 = 676$ cách.<br>Tổng số biển có thể lập:
$$|\Omega| = 1 \cdot 10^3 \cdot 26^2 = 676\,000\text{ biển}.$$`
          },
          {
            title: "Bước 2: Câu b) Biển có 3 số 468",
            body: R`Phần giữa đúng bằng $468$ ($1$ cách), phần cuối $2$ chữ cái bất kỳ ($26^2 = 676$ cách):
$$P(B) = \frac{1 \cdot 26^2}{1\,000 \cdot 26^2} = \frac{1}{1\,000} = 0{,}001.$$
<em>(Ghi chú: nếu hiểu "gồm $3$ chữ số $4, 6, 8$ theo thứ tự bất kỳ" thì có $3! = 6$ hoán vị, xác suất là $\dfrac{6}{1\,000} = 0{,}006$.)</em>`
          },
          {
            title: "Bước 3: Câu c) Tổng 3 chữ số phần giữa lớn hơn 24",
            body: R`Gọi $3$ chữ số là $a, b, c \in \{0,\dots,9\}$. Vì $a+b+c \le 27$, điều kiện $a+b+c \gt 24$ tương đương $a+b+c \in \{25, 26, 27\}$:<br>- Tổng $= 27$: $(9,9,9) \rightarrow 1$ cách.<br>- Tổng $= 26$: hoán vị của $(9,9,8) \rightarrow 3$ cách.<br>- Tổng $= 25$: hoán vị của $(9,9,7)$ ($3$ cách) và $(9,8,8)$ ($3$ cách) $\rightarrow 6$ cách.<br>Tổng cộng có $1 + 3 + 6 = 10$ bộ chữ số. Vậy:
$$P(C) = \frac{10 \cdot 26^2}{1\,000 \cdot 26^2} = \frac{10}{1\,000} = 0{,}01.$$`
          },
          {
            title: "Bước 4: Câu d) Phần giữa là số chẵn và phần cuối là HK",
            body: R`Phần giữa tạo thành số chẵn khi chữ số hàng đơn vị $\in \{0,2,4,6,8\}$ ($5$ cách), hai chữ số đầu tùy ý ($10 \cdot 10$ cách) $\Rightarrow 500$ cách. Phần cuối là HK có $1$ cách.
$$P(D) = \frac{500 \cdot 1}{676\,000} = \frac{1}{1\,352} \approx 0{,}000740.$$
<em>(Lưu ý: nếu tính theo bảng chữ cái tiếng Việt $29$ chữ cái thì $|\Omega| = 841\,000$ và $P(D) = \dfrac{500}{841\,000} = \dfrac{1}{1\,682}$.)</em>`
          }
        ],
        finalAnswer: R`a) $676\,000$ biển; &nbsp; b) $0{,}001$; &nbsp; c) $0{,}01$; &nbsp; d) $\dfrac{1}{1\,352} \approx 0{,}000740$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.1",
      exercise: {
        id: "bt-1-13",
        source: "Bài tập 13 – Chương 1 (tr. 43)",
        title: "Kiểm tra chấp nhận lô 15 tivi (3 chiếc khuyết tật)",
        statement: R`Một người mua buôn lô tivi $15$ chiếc <em>(đề gốc in nhầm "mua buôn $5$ tivi" ở câu đầu, vế sau ghi rõ "lô tivi $15$ chiếc")</em>. Anh ta sẽ đồng ý cho xếp lô tivi $15$ chiếc này lên xe nếu anh ta kiểm tra ngẫu nhiên $4$ chiếc mà không có chiếc nào khuyết tật. Hỏi xác suất để anh ta chấp nhận lô hàng $15$ chiếc này là bao nhiêu nếu trong lô có $3$ chiếc bị khuyết tật?`,
        hint: R`Lô có $15$ chiếc gồm $3$ chiếc khuyết tật và $12$ chiếc tốt. Cần chọn được cả $4$ chiếc kiểm tra đều thuộc $12$ chiếc tốt.`,
        solutionSteps: [
          {
            title: "Bước 1: Không gian mẫu và kết quả thuận lợi",
            body: R`Lô hàng có $15$ tivi, trong đó có $3$ tivi khuyết tật và $12$ tivi tốt.<br>- Chọn $4$ tivi bất kỳ để kiểm tra: $|\Omega| = C_{15}^4 = 1\,365$.<br>- Để chấp nhận lô hàng, cả $4$ chiếc đều phải tốt: $|A| = C_{12}^4 = 495$.`
          },
          {
            title: "Bước 2: Tính xác suất",
            body: R`$$P(A) = \frac{C_{12}^4}{C_{15}^4} = \frac{495}{1\,365} = \frac{33}{91} \approx 0{,}3626.$$`
          }
        ],
        finalAnswer: R`$P(A) = \dfrac{33}{91} \approx 0{,}3626$.`
      }
    },

    // ==================== DẠNG 1.2: QUY TẮC CỘNG, NHÂN & BIẾN CỐ ĐỐI ====================
    {
      chapterId: 1,
      problemTypeId: "1.2",
      exercise: {
        id: "bt-1-14",
        source: "Bài tập 14 – Chương 1 (tr. 43)",
        title: "Biểu diễn biến cố khi kiểm tra lần lượt 10 sản phẩm",
        statement: R`Ta kiểm tra lần lượt $10$ sản phẩm. Mỗi sản phẩm thuộc $1$ trong $2$ loại: chính phẩm hoặc phế phẩm. Ký hiệu $A_k$ là biến cố "sản phẩm kiểm tra thứ $k$ là chính phẩm", với $k = 1, 2, \dots, 10$. Hãy biểu diễn qua các $A_k$ các biến cố sau:<br>a) Cả $10$ sản phẩm đều là chính phẩm.<br>b) Có ít nhất một sản phẩm là phế phẩm.<br>c) Các sản phẩm kiểm tra theo thứ tự chẵn là chính phẩm.<br>d) Có $1$ phế phẩm và $9$ chính phẩm.<br>e) Có $2$ phế phẩm và $8$ chính phẩm (chỉ ra $1$ biến cố đại diện và số các biến cố dạng như thế).`,
        hint: R`Sản phẩm thứ $k$ là phế phẩm là biến cố đối $\overline{A}_k$. "Ít nhất 1" dùng hợp $\cup$ hoặc đối của "cả 10 đều chính phẩm".`,
        solutionSteps: [
          {
            title: "Bước 1: Câu a, b, c",
            body: R`a) Cả $10$ sản phẩm đều là chính phẩm (giao của $10$ biến cố):
$$A = A_1 A_2 \cdots A_{10} = \bigcap_{k=1}^{10} A_k.$$
b) Có ít nhất một sản phẩm là phế phẩm (hợp của $\overline{A}_k$, hoặc đối của câu a):
$$B = \bigcup_{k=1}^{10} \overline{A}_k = \overline{A_1 A_2 \cdots A_{10}}.$$
c) Các sản phẩm ở vị trí chẵn ($k = 2,4,6,8,10$) là chính phẩm (các vị trí lẻ tùy ý):
$$C = A_2 A_4 A_6 A_8 A_{10} = \bigcap_{j=1}^{5} A_{2j}.$$`
          },
          {
            title: "Bước 2: Câu d) Có 1 phế phẩm và 9 chính phẩm",
            body: R`Vị trí phế phẩm có thể ở bất kỳ thứ tự $i \in \{1,\dots,10\}$, các vị trí còn lại là chính phẩm:
$$D = \bigcup_{i=1}^{10} \left(\overline{A}_i \bigcap_{k \ne i} A_k\right) = \overline{A}_1 A_2 \cdots A_{10} \cup A_1 \overline{A}_2 \cdots A_{10} \cup \dots \cup A_1 \cdots A_9 \overline{A}_{10}.$$
Biến cố $D$ là hợp của $C_{10}^1 = 10$ biến cố xung khắc từng đôi.`
          },
          {
            title: "Bước 3: Câu e) Có 2 phế phẩm và 8 chính phẩm",
            body: R`Tổng quát:
$$E = \bigcup_{1 \le i \lt j \le 10} \left(\overline{A}_i \overline{A}_j \bigcap_{k \ne i, j} A_k\right).$$
- Một biến cố đại diện (chẳng hạn $2$ sản phẩm đầu là phế phẩm, $8$ sản phẩm sau là chính phẩm): $\overline{A}_1 \overline{A}_2 A_3 A_4 A_5 A_6 A_7 A_8 A_9 A_{10}$.<br>- Số biến cố xung khắc dạng như thế bằng số cách chọn $2$ vị trí phế phẩm trong $10$ vị trí: $C_{10}^2 = 45$ biến cố.`
          }
        ],
        finalAnswer: R`a) $\bigcap_{k=1}^{10} A_k$; &nbsp; b) $\bigcup_{k=1}^{10}\overline{A}_k$; &nbsp; c) $A_2 A_4 A_6 A_8 A_{10}$; &nbsp; d) Hợp $10$ trường hợp có đúng $1$ dấu $\overline{A}_i$; &nbsp; e) Đại diện $\overline{A}_1\overline{A}_2 A_3\cdots A_{10}$, gồm $C_{10}^2 = 45$ biến cố.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.2",
      exercise: {
        id: "bt-1-15",
        source: "Bài tập 15 – Chương 1 (tr. 43–44)",
        title: "Biểu diễn biến cố 3 người cùng bắn vào bia",
        statement: R`Ba người cùng bắn vào bia, mỗi người bắn $1$ viên. Gọi $A_i$ là biến cố "người thứ $i$ bắn trúng bia" ($i = 1, 2, 3$). Hãy biểu diễn các biến cố sau qua $A_1, A_2, A_3$:<br>a) Chỉ có người thứ nhất bắn trúng. &nbsp; b) Có ít nhất một người bắn trúng. &nbsp; c) Cả $3$ người cùng bắn trúng.<br>d) Người đầu bắn trúng, người thứ $3$ bắn trượt. &nbsp; e) Có đúng $1$ người bắn trúng. &nbsp; g) Có đúng $2$ người bắn trúng.<br>h) Có ít nhất $2$ người bắn trúng. &nbsp; i) Không có ai bắn trúng. &nbsp; k) Có không quá $2$ người bắn trúng.`,
        hint: R`Người thứ $i$ bắn trượt là $\overline{A}_i$. Dùng các phép giao (và), hợp (hoặc), và biến cố đối.`,
        solutionSteps: [
          {
            title: "Bước 1: Các biến cố câu a, b, c, d",
            body: R`a) Chỉ có người thứ nhất trúng (người $2$ và $3$ trượt): $A_1 \overline{A}_2 \overline{A}_3$.<br>b) Có ít nhất $1$ người trúng: $A_1 \cup A_2 \cup A_3 = \overline{\overline{A}_1 \overline{A}_2 \overline{A}_3}$.<br>c) Cả $3$ người cùng trúng: $A_1 A_2 A_3$.<br>d) Người đầu trúng, người thứ $3$ trượt (người thứ $2$ tùy ý): $A_1 \overline{A}_3$.`
          },
          {
            title: "Bước 2: Các biến cố câu e, g, h, i, k",
            body: R`e) Có đúng $1$ người trúng: $A_1 \overline{A}_2 \overline{A}_3 \cup \overline{A}_1 A_2 \overline{A}_3 \cup \overline{A}_1 \overline{A}_2 A_3$.<br>g) Có đúng $2$ người trúng: $A_1 A_2 \overline{A}_3 \cup A_1 \overline{A}_2 A_3 \cup \overline{A}_1 A_2 A_3$.<br>h) Có ít nhất $2$ người trúng: $A_1 A_2 \cup A_1 A_3 \cup A_2 A_3$ (hoặc $A_1 A_2 \overline{A}_3 \cup A_1 \overline{A}_2 A_3 \cup \overline{A}_1 A_2 A_3 \cup A_1 A_2 A_3$).<br>i) Không có ai trúng: $\overline{A}_1 \overline{A}_2 \overline{A}_3 = \overline{A_1 \cup A_2 \cup A_3}$.<br>k) Có không quá $2$ người trúng (đối của cả $3$ cùng trúng): $\overline{A_1 A_2 A_3} = \overline{A}_1 \cup \overline{A}_2 \cup \overline{A}_3$.`
          }
        ],
        finalAnswer: R`a) $A_1\overline{A}_2\overline{A}_3$; b) $A_1 \cup A_2 \cup A_3$; c) $A_1 A_2 A_3$; d) $A_1\overline{A}_3$; e) $A_1\overline{A}_2\overline{A}_3 \cup \overline{A}_1 A_2\overline{A}_3 \cup \overline{A}_1\overline{A}_2 A_3$; g) $A_1 A_2\overline{A}_3 \cup A_1\overline{A}_2 A_3 \cup \overline{A}_1 A_2 A_3$; h) $A_1 A_2 \cup A_1 A_3 \cup A_2 A_3$; i) $\overline{A}_1\overline{A}_2\overline{A}_3$; k) $\overline{A_1 A_2 A_3}$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.2",
      exercise: {
        id: "bt-1-16",
        source: "Bài tập 16 – Chương 1 (tr. 44)",
        title: "Sự cố của 3 chiếc xe ôtô độc lập",
        statement: R`Ở một cơ quan nọ có $3$ chiếc xe ôtô. Khả năng có sự cố của mỗi ôtô tương ứng là $0{,}15$; $0{,}20$ và $0{,}10$ (giả sử độc lập với nhau).<br>a) Tìm khả năng cả $3$ ôtô cùng bị hỏng.<br>b) Tìm khả năng có ít nhất $1$ cái hoạt động được.<br>c) Tìm khả năng cả $3$ ôtô cùng hoạt động được.<br>d) Tìm xác suất có không quá $2$ ôtô bị hỏng.`,
        hint: R`Gọi $A_i$ là biến cố xe $i$ bị hỏng ($P(A_1)=0{,}15$, $P(A_2)=0{,}20$, $P(A_3)=0{,}10$). Chú ý "ít nhất $1$ cái hoạt động được" chính là biến cố đối của "cả $3$ cùng hỏng", và cũng tương đương "không quá $2$ ôtô bị hỏng"!`,
        solutionSteps: [
          {
            title: "Bước 1: Đặt biến cố thành phần",
            body: R`Gọi $A_1, A_2, A_3$ lần lượt là biến cố xe $1, 2, 3$ bị hỏng (độc lập). Ta có:<br>- $P(A_1) = 0{,}15 \Rightarrow P(\overline{A}_1) = 0{,}85$.<br>- $P(A_2) = 0{,}20 \Rightarrow P(\overline{A}_2) = 0{,}80$.<br>- $P(A_3) = 0{,}10 \Rightarrow P(\overline{A}_3) = 0{,}90$.`
          },
          {
            title: "Bước 2: Tính xác suất các câu a, b, c, d",
            body: R`a) Cả $3$ ôtô cùng bị hỏng:
$$P(A_1 A_2 A_3) = 0{,}15 \cdot 0{,}20 \cdot 0{,}10 = 0{,}003.$$
b) Có ít nhất $1$ cái hoạt động được (đối của cả $3$ cùng hỏng):
$$P(\overline{A_1 A_2 A_3}) = 1 - P(A_1 A_2 A_3) = 1 - 0{,}003 = 0{,}997.$$
c) Cả $3$ ôtô cùng hoạt động được:
$$P(\overline{A}_1 \overline{A}_2 \overline{A}_3) = 0{,}85 \cdot 0{,}80 \cdot 0{,}90 = 0{,}612.$$
d) Có không quá $2$ ôtô bị hỏng (đối của cả $3$ ôtô đều bị hỏng):
$$P(\le 2\text{ hỏng}) = 1 - P(A_1 A_2 A_3) = 1 - 0{,}003 = 0{,}997.$$`
          }
        ],
        finalAnswer: R`a) $0{,}003$; &nbsp; b) $0{,}997$; &nbsp; c) $0{,}612$; &nbsp; d) $0{,}997$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.2",
      exercise: {
        id: "bt-1-19",
        source: "Bài tập 19 – Chương 1 (tr. 44)",
        title: "Ba người bắn vào mục tiêu với xác suất khác nhau",
        statement: R`Ba người, mỗi người bắn $1$ viên vào mục tiêu với xác suất trúng của mỗi người tương ứng là $0{,}6$; $0{,}8$ và $0{,}7$ (độc lập). Tìm xác suất:<br>a) Chỉ có anh thứ $2$ bắn trúng. &nbsp; b) Có đúng $1$ người bắn trúng.<br>c) Có ít nhất $1$ người bắn trúng. &nbsp; d) Cả $3$ người cùng bắn trúng.<br>e) Có đúng $2$ người bắn trúng. &nbsp; f) Có ít nhất $2$ người bắn trúng. &nbsp; h) Có không quá $2$ người bắn trúng.`,
        hint: R`Đặt $p_1=0{,}6$, $p_2=0{,}8$, $p_3=0{,}7$ và $q_i = 1-p_i$. Không dùng công thức Bernoulli vì $p_1, p_2, p_3$ khác nhau! Hãy phân tích từng biến cố xung khắc rồi cộng lại.`,
        solutionSteps: [
          {
            title: "Bước 1: Thiết lập các biến cố độc lập",
            body: R`Gọi $A_1, A_2, A_3$ là biến cố người $1, 2, 3$ bắn trúng. Ta có:<br>$p_1 = 0{,}6 \ (q_1 = 0{,}4)$; &nbsp; $p_2 = 0{,}8 \ (q_2 = 0{,}2)$; &nbsp; $p_3 = 0{,}7 \ (q_3 = 0{,}3)$.`
          },
          {
            title: "Bước 2: Câu a, b, c, d",
            body: R`a) Chỉ có anh thứ $2$ bắn trúng:
$$P(\overline{A}_1 A_2 \overline{A}_3) = 0{,}4 \cdot 0{,}8 \cdot 0{,}3 = 0{,}096.$$
b) Có đúng $1$ người bắn trúng ($A_1\overline{A}_2\overline{A}_3 \cup \overline{A}_1 A_2\overline{A}_3 \cup \overline{A}_1\overline{A}_2 A_3$):
$$P(1\text{ trúng}) = 0{,}6\cdot 0{,}2\cdot 0{,}3 + 0{,}096 + 0{,}4\cdot 0{,}2\cdot 0{,}7 = 0{,}036 + 0{,}096 + 0{,}056 = 0{,}188.$$
c) Có ít nhất $1$ người bắn trúng (dùng biến cố đối $0$ người trúng):
$$P(\ge 1\text{ trúng}) = 1 - q_1 q_2 q_3 = 1 - 0{,}4 \cdot 0{,}2 \cdot 0{,}3 = 1 - 0{,}024 = 0{,}976.$$
d) Cả $3$ người cùng bắn trúng:
$$P(A_1 A_2 A_3) = 0{,}6 \cdot 0{,}8 \cdot 0{,}7 = 0{,}336.$$`
          },
          {
            title: "Bước 3: Câu e, f, h",
            body: R`e) Có đúng $2$ người bắn trúng:
$$P(2\text{ trúng}) = 0{,}6\cdot 0{,}8\cdot 0{,}3 + 0{,}6\cdot 0{,}2\cdot 0{,}7 + 0{,}4\cdot 0{,}8\cdot 0{,}7 = 0{,}144 + 0{,}084 + 0{,}224 = 0{,}452.$$
f) Có ít nhất $2$ người bắn trúng:
$$P(\ge 2\text{ trúng}) = P(2\text{ trúng}) + P(3\text{ trúng}) = 0{,}452 + 0{,}336 = 0{,}788.$$
h) Có không quá $2$ người bắn trúng (đối của cả $3$ trúng):
$$P(\le 2\text{ trúng}) = 1 - P(A_1 A_2 A_3) = 1 - 0{,}336 = 0{,}664.$$`
          }
        ],
        finalAnswer: R`a) $0{,}096$; b) $0{,}188$; c) $0{,}976$; d) $0{,}336$; e) $0{,}452$; f) $0{,}788$; h) $0{,}664$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.2",
      exercise: {
        id: "bt-1-42",
        source: "Bài tập 42 – Chương 1 (tr. 52)",
        title: "Lấy liên tiếp 2 sản phẩm từ lô tỷ lệ chính phẩm 95%",
        statement: R`Một lô hàng lớn có tỷ lệ chính phẩm là $95\%$. Lấy liên tiếp (có hoàn lại hoặc từ lô rất lớn) ra $2$ sản phẩm. Tìm xác suất để nhận được:<br>a) Cả $2$ chính phẩm.<br>b) Có ít nhất $1$ chính phẩm.<br>c) Chỉ có cái thứ $2$ là chính phẩm.<br>d) Có đúng $1$ chính phẩm.`,
        hint: R`Mỗi lần lấy có xác suất gặp chính phẩm $p = 0{,}95$, phế phẩm $q = 0{,}05$ (độc lập giữa $2$ lần lấy).`,
        solutionSteps: [
          {
            title: "Bước 1: Đặt biến cố",
            body: R`Gọi $A_1, A_2$ lần lượt là biến cố sản phẩm lấy lần $1, 2$ là chính phẩm. Vì lô hàng lớn (tỷ lệ không đổi), $A_1, A_2$ độc lập với $P(A_1) = P(A_2) = 0{,}95$ và $P(\overline{A}_1) = P(\overline{A}_2) = 0{,}05$.`
          },
          {
            title: "Bước 2: Tính xác suất các câu",
            body: R`a) Cả $2$ chính phẩm: $P(A_1 A_2) = 0{,}95 \cdot 0{,}95 = 0{,}9025$.<br>b) Có ít nhất $1$ chính phẩm: $P(A_1 \cup A_2) = 1 - P(\overline{A}_1 \overline{A}_2) = 1 - 0{,}05^2 = 0{,}9975$.<br>c) Chỉ có cái thứ $2$ là chính phẩm: $P(\overline{A}_1 A_2) = 0{,}05 \cdot 0{,}95 = 0{,}0475$.<br>d) Có đúng $1$ chính phẩm: $P(A_1 \overline{A}_2 \cup \overline{A}_1 A_2) = 0{,}95\cdot 0{,}05 + 0{,}05\cdot 0{,}95 = 0{,}095$.`
          }
        ],
        finalAnswer: R`a) $0{,}9025$; &nbsp; b) $0{,}9975$; &nbsp; c) $0{,}0475$; &nbsp; d) $0{,}095$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.2",
      exercise: {
        id: "bt-1-43",
        source: "Bài tập 43 – Chương 1 (tr. 52)",
        title: "Lấy sản phẩm từ 2 lô hàng (So sánh chọn 2 sản phẩm cùng lô)",
        statement: R`Có $2$ lô hàng cũ. Lô I có $10$ cái tốt, $2$ cái hỏng. Lô II có $12$ cái tốt, $3$ cái hỏng. Từ mỗi lô lấy ngẫu nhiên ra $1$ cái. Tìm xác suất để:<br>a) Nhận được $2$ cái tốt.<br>b) Nhận được $2$ cái cùng chất lượng.<br>c) Nếu lấy từ cùng $1$ lô ra $2$ cái thì nên lấy từ lô nào để được $2$ cái tốt với khả năng cao hơn?`,
        hint: R`Câu a, b dùng tính độc lập giữa hai lô: $P(\text{tốt I}) = 10/12 = 5/6$, $P(\text{tốt II}) = 12/15 = 4/5$. Câu c) so sánh $\dfrac{C_{10}^2}{C_{12}^2}$ với $\dfrac{C_{12}^2}{C_{15}^2}$.`,
        solutionSteps: [
          {
            title: "Bước 1: Câu a) và b) Lấy mỗi lô 1 cái",
            body: R`Gọi $A_1, A_2$ là biến cố lấy được cái tốt ở Lô I, Lô II ($A_1, A_2$ độc lập):<br>- $P(A_1) = \dfrac{10}{12} = \dfrac{5}{6} \Rightarrow P(\overline{A}_1) = \dfrac{1}{6}$.<br>- $P(A_2) = \dfrac{12}{15} = \dfrac{4}{5} \Rightarrow P(\overline{A}_2) = \dfrac{1}{5}$.<br>a) Hai cái tốt: $P(A_1 A_2) = \dfrac{5}{6}\cdot\dfrac{4}{5} = \dfrac{2}{3} \approx 0{,}6667$.<br>b) Hai cái cùng chất lượng (cùng tốt hoặc cùng hỏng):
$$P(A_1 A_2 \cup \overline{A}_1 \overline{A}_2) = \frac{5}{6}\cdot\frac{4}{5} + \frac{1}{6}\cdot\frac{1}{5} = \frac{20 + 1}{30} = \frac{7}{10} = 0{,}7.$$`
          },
          {
            title: "Bước 2: Câu c) So sánh lấy 2 cái từ cùng 1 lô",
            body: R`- Nếu lấy $2$ cái từ Lô I: $P_I = \dfrac{C_{10}^2}{C_{12}^2} = \dfrac{45}{66} = \dfrac{15}{22} \approx 0{,}6818$.<br>- Nếu lấy $2$ cái từ Lô II: $P_{II} = \dfrac{C_{12}^2}{C_{15}^2} = \dfrac{66}{105} = \dfrac{22}{35} \approx 0{,}6286$.<br>Vì $\dfrac{15}{22} \gt \dfrac{22}{35}$ nên lấy từ **Lô I** cho khả năng được $2$ cái tốt cao hơn.`
          }
        ],
        finalAnswer: R`a) $\dfrac{2}{3} \approx 0{,}6667$; &nbsp; b) $0{,}7$; &nbsp; c) Nên lấy từ **Lô I** ($\dfrac{15}{22} \approx 0{,}6818 \gt \dfrac{22}{35} \approx 0{,}6286$).`
      }
    },

    // ==================== DẠNG 1.3: XÁC SUẤT CÓ ĐIỀU KIỆN & CÔNG THỨC NHÂN ====================
    {
      chapterId: 1,
      problemTypeId: "1.3",
      exercise: {
        id: "bt-1-28",
        source: "Bài tập 28 – Chương 1 (tr. 46)",
        title: "Trận không chiến tuần tự giữa máy bay ta và địch",
        statement: R`Một trận không chiến giữa máy bay ta và địch. Máy bay ta bắn trước với xác suất trúng là $0{,}5$. Nếu bị trượt, máy bay địch bắn trả lại với xác suất trúng là $0{,}4$. Nếu không bị trúng đạn, máy bay ta lại bắn lại với xác suất trúng là $0{,}3$. Tìm xác suất:<br>a) Để máy bay địch rơi trong cuộc không chiến trên.<br>b) Để máy bay ta bị rơi trong cuộc không chiến trên.`,
        hint: R`Vẽ sơ đồ nhánh theo trình tự thời gian và áp dụng công thức nhân xác suất có điều kiện qua từng lượt bắn.`,
        solutionSteps: [
          {
            title: "Bước 1: Đặt biến cố theo trình tự bắn",
            body: R`Gọi $A_1$: ta bắn lượt $1$ trúng ($P(A_1) = 0{,}5$);<br>$B$: địch bắn trúng sau khi ta trượt ở lượt $1$ ($P(B|\overline{A}_1) = 0{,}4$);<br>$A_2$: ta bắn lượt $2$ trúng sau khi cả $2$ lượt đầu trượt ($P(A_2|\overline{A}_1 \overline{B}) = 0{,}3$).`
          },
          {
            title: "Bước 2: Câu a) Máy bay địch rơi",
            body: R`Địch rơi ở lượt $1$ ($A_1$) hoặc ở lượt $3$ ($\overline{A}_1 \overline{B} A_2$, hai biến cố xung khắc):
$$P(\text{địch rơi}) = P(A_1) + P(\overline{A}_1)\, P(\overline{B}|\overline{A}_1)\, P(A_2|\overline{A}_1\overline{B})$$
$$= 0{,}5 + 0{,}5 \cdot (1-0{,}4) \cdot 0{,}3 = 0{,}5 + 0{,}09 = 0{,}59.$$`
          },
          {
            title: "Bước 3: Câu b) Máy bay ta bị rơi",
            body: R`Ta bị rơi khi ta bắn trượt lượt $1$ và địch bắn trúng lượt trả đũa ($\overline{A}_1 B$):
$$P(\text{ta rơi}) = P(\overline{A}_1)\, P(B|\overline{A}_1) = 0{,}5 \cdot 0{,}4 = 0{,}2.$$`
          }
        ],
        finalAnswer: R`a) $0{,}59$; &nbsp; b) $0{,}2$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.3",
      exercise: {
        id: "bt-1-29",
        source: "Bài tập 29 – Chương 1 (tr. 46–47)",
        title: "Ném phạt bóng rổ luân phiên giữa X và Y",
        statement: R`Một trận đấu bóng rổ luân phiên ném phạt giữa hai cầu thủ $X$ và $Y$. Cầu thủ $X$ ném trước với xác suất ghi điểm là $0{,}7$. Nếu $X$ ném trượt, $Y$ sẽ ném với xác suất ghi điểm là $0{,}6$. Nếu cả hai cùng trượt ở lượt đầu, $X$ lại ném tiếp với xác suất ghi điểm là $0{,}5$. Hãy tính xác suất:<br>a) Quả bóng được ghi điểm trong loạt ném này.<br>b) Người ghi điểm là cầu thủ $Y$.`,
        hint: R`Áp dụng công thức nhân theo các nhánh $X_1$, $\overline{X}_1 Y$, $\overline{X}_1 \overline{Y} X_2$, hoặc dùng biến cố đối cho câu a) (cả $3$ lần đều trượt).`,
        solutionSteps: [
          {
            title: "Bước 1: Đặt biến cố theo lượt ném",
            body: R`Gọi $X_1$: $X$ ghi điểm lần $1$ ($P(X_1)=0{,}7$);<br>$Y_1$: $Y$ ghi điểm sau khi $X$ trượt ($P(Y_1|\overline{X}_1)=0{,}6$);<br>$X_2$: $X$ ghi điểm lần $2$ sau khi cả $2$ lượt đầu trượt ($P(X_2|\overline{X}_1\overline{Y}_1)=0{,}5$).`
          },
          {
            title: "Bước 2: Câu a) Bóng được ghi điểm & Câu b) Người ghi điểm là Y",
            body: R`b) Người ghi điểm là $Y$ tương ứng biến cố $\overline{X}_1 Y_1$:
$$P(Y\text{ ghi điểm}) = P(\overline{X}_1)\, P(Y_1|\overline{X}_1) = (1 - 0{,}7)\cdot 0{,}6 = 0{,}3 \cdot 0{,}6 = 0{,}18.$$
a) Bóng được ghi điểm khi không bị trượt cả $3$ lần:
$$P(\text{ghi điểm}) = 1 - P(\overline{X}_1\overline{Y}_1\overline{X}_2) = 1 - 0{,}3 \cdot 0{,}4 \cdot 0{,}5 = 1 - 0{,}06 = 0{,}94.$$
(Kiểm tra cộng các nhánh: $0{,}7 + 0{,}18 + 0{,}3\cdot 0{,}4\cdot 0{,}5 = 0{,}7 + 0{,}18 + 0{,}06 = 0{,}94$.)`
          }
        ],
        finalAnswer: R`a) $0{,}94$; &nbsp; b) $0{,}18$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.3",
      exercise: {
        id: "bt-1-44",
        source: "Bài tập 44 – Chương 1 (tr. 52)",
        title: "Xác suất màu mắt của cha và con",
        statement: R`Tỷ lệ cha mắt đen, con mắt đen là $0{,}05$; cha mắt đen, con mắt xanh là $0{,}079$; cha mắt xanh, con mắt đen là $0{,}089$; cha mắt xanh, con mắt xanh là $0{,}782$.<br>a) Tìm khả năng con mắt xanh biết rằng cha mắt xanh.<br>b) Tìm khả năng con mắt không đen biết rằng cha mắt đen.`,
        hint: R`Tính xác suất biên $P(\text{Cha mắt xanh})$ và $P(\text{Cha mắt đen})$, sau đó dùng công thức xác suất có điều kiện $P(A|B) = \dfrac{P(AB)}{P(B)}$.`,
        solutionSteps: [
          {
            title: "Bước 1: Tính xác suất biên của cha",
            body: R`Gọi $F_Đ, F_X$ là cha mắt đen, mắt xanh; $C_Đ, C_X$ là con mắt đen, mắt xanh.<br>- $P(F_X) = P(F_X C_Đ) + P(F_X C_X) = 0{,}089 + 0{,}782 = 0{,}871$.<br>- $P(F_Đ) = P(F_Đ C_Đ) + P(F_Đ C_X) = 0{,}05 + 0{,}079 = 0{,}129$.<br><em>(Kiểm tra: $0{,}871 + 0{,}129 = 1$.)</em>`
          },
          {
            title: "Bước 2: Tính xác suất có điều kiện",
            body: R`a) Con mắt xanh biết cha mắt xanh:
$$P(C_X | F_X) = \frac{P(F_X C_X)}{P(F_X)} = \frac{0{,}782}{0{,}871} = \frac{782}{871} \approx 0{,}8978.$$
b) Con mắt không đen (tức mắt xanh $C_X$) biết cha mắt đen:
$$P(C_X | F_Đ) = \frac{P(F_Đ C_X)}{P(F_Đ)} = \frac{0{,}079}{0{,}129} = \frac{79}{129} \approx 0{,}6124.$$`
          }
        ],
        finalAnswer: R`a) $\dfrac{782}{871} \approx 0{,}8978$; &nbsp; b) $\dfrac{79}{129} \approx 0{,}6124$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.3",
      exercise: {
        id: "bt-1-46",
        source: "Bài tập 46 – Chương 1 (tr. 53)",
        title: "Cặp trẻ sinh đôi cùng giới và khác giới",
        statement: R`Trẻ sinh đôi cùng giới gấp đôi trẻ sinh đôi khác giới. Xác suất sinh đôi khác giới trong các trường hợp là như nhau. Tìm xác suất để đứa thứ $2$ là trai với điều kiện đứa thứ nhất trong cặp sinh đôi là trai. Biết rằng khả năng sinh con trai trong mỗi lần sinh là $0{,}49$.`,
        hint: R`Tương tự Bài tập 47: Gọi $G_1$ là cặp cùng giới ($P(G_1)=2/3$), $G_2$ là cặp khác giới ($P(G_2)=1/3$). Tính $P(T_1 T_2)$ và $P(T_1)$ rồi chia theo $P(T_2|T_1) = \dfrac{P(T_1 T_2)}{P(T_1)}$.`,
        solutionSteps: [
          {
            title: "Bước 1: Phân hoạch cùng giới và khác giới",
            body: R`Gọi $G_1$ là cặp sinh đôi cùng giới, $G_2$ là cặp sinh đôi khác giới. Vì $P(G_1) = 2P(G_2)$ và $P(G_1)+P(G_2)=1$ nên:
$$P(G_1) = \frac{2}{3}, \qquad P(G_2) = \frac{1}{3}.$$
Gọi $T_1, T_2$ là biến cố đứa thứ nhất, thứ hai là trai ($p = 0{,}49$).`
          },
          {
            title: "Bước 2: Tính P(T1 T2) và P(T1)",
            body: R`- Cả hai đứa đều là trai ($T_1 T_2$) chỉ xảy ra ở cặp cùng giới:
$$P(T_1 T_2) = P(G_1)\cdot p = \frac{2}{3}\cdot 0{,}49 = \frac{49}{150} \approx 0{,}3267.$$
- Ở cặp khác giới (Trai–Gái hoặc Gái–Trai có xác suất như nhau bằng $1/2$), xác suất đứa thứ nhất là trai là:
$$P(G_2 \cap T_1) = P(G_2)\cdot \frac{1}{2} = \frac{1}{3}\cdot\frac{1}{2} = \frac{1}{6}.$$
Suy ra xác suất đứa thứ nhất là trai:
$$P(T_1) = P(T_1 T_2) + P(G_2 \cap T_1) = \frac{49}{150} + \frac{1}{6} = \frac{49 + 25}{150} = \frac{74}{150} = \frac{37}{75} \approx 0{,}4933.$$`
          },
          {
            title: "Bước 3: Áp dụng công thức xác suất có điều kiện",
            body: R`$$P(T_2 | T_1) = \frac{P(T_1 T_2)}{P(T_1)} = \frac{49/150}{74/150} = \frac{49}{74} \approx 0{,}6622.$$`
          }
        ],
        finalAnswer: R`$P(T_2 | T_1) = \dfrac{49}{74} \approx 0{,}6622$ ($66{,}22\%$).`
      }
    },

    // ==================== DẠNG 1.4: XÁC SUẤT ĐẦY ĐỦ & CÔNG THỨC BAYES ====================
    {
      chapterId: 1,
      problemTypeId: "1.4",
      exercise: {
        id: "bt-1-31",
        source: "Bài tập 31 – Chương 1 (tr. 47)",
        title: "Lấy sản phẩm qua 2 bước từ 2 lô hàng",
        statement: R`Có $2$ lô sản phẩm. Lô $1$ có $10$ sản phẩm loại I và $2$ sản phẩm loại II. Lô $2$ có $16$ sản phẩm loại I và $4$ sản phẩm loại II. Từ mỗi lô ta lấy ngẫu nhiên ra $1$ sản phẩm. Sau đó trong $2$ sản phẩm thu được ta lại lấy hú họa ra $1$ sản phẩm. Tìm xác suất để sản phẩm lấy ra sau cùng là sản phẩm loại I.`,
        hint: R`Có thể lập hệ đầy đủ gồm $4$ trạng thái của cặp sản phẩm rút ra ở bước $1$, hoặc dùng hệ đầy đủ chọn ngẫu nhiên sản phẩm của Lô $1$ hay Lô $2$ với xác suất $1/2$.`,
        solutionSteps: [
          {
            title: "Bước 1: Xác suất lấy loại I từ mỗi lô",
            body: R`- Lô $1$ có $12$ sản phẩm ($10$ loại I, $2$ loại II): $p_1 = \dfrac{10}{12} = \dfrac{5}{6}$, $q_1 = \dfrac{1}{6}$.<br>- Lô $2$ có $20$ sản phẩm ($16$ loại I, $4$ loại II): $p_2 = \dfrac{16}{20} = \dfrac{4}{5}$, $q_2 = \dfrac{1}{5}$.`
          },
          {
            title: "Bước 2: Áp dụng công thức xác suất đầy đủ",
            body: R`Gọi $A$ là biến cố sản phẩm lấy sau cùng là loại I. Xét $4$ trường hợp đầy đủ của cặp sản phẩm rút ra ở bước $1$:<br>- $H_1$ (cả hai đều loại I): $P(H_1) = \dfrac{5}{6}\cdot\dfrac{4}{5} = \dfrac{20}{30}$, $P(A|H_1) = 1$.<br>- $H_2$ (I từ Lô $1$, II từ Lô $2$): $P(H_2) = \dfrac{5}{6}\cdot\dfrac{1}{5} = \dfrac{5}{30}$, $P(A|H_2) = \dfrac{1}{2}$.<br>- $H_3$ (II từ Lô $1$, I từ Lô $2$): $P(H_3) = \dfrac{1}{6}\cdot\dfrac{4}{5} = \dfrac{4}{30}$, $P(A|H_3) = \dfrac{1}{2}$.<br>- $H_4$ (cả hai đều loại II): $P(H_4) = \dfrac{1}{6}\cdot\dfrac{1}{5} = \dfrac{1}{30}$, $P(A|H_4) = 0$.<br>Vậy:
$$P(A) = \frac{20}{30}\cdot 1 + \frac{5}{30}\cdot\frac{1}{2} + \frac{4}{30}\cdot\frac{1}{2} + 0 = \frac{24{,}5}{30} = \frac{49}{60} \approx 0{,}8167.$$
<em>(Cách nhanh: Chọn ngẫu nhiên $1$ trong $2$ sản phẩm đồng nghĩa chọn sản phẩm từ Lô $1$ hoặc Lô $2$ với xác suất $\frac{1}{2}$, nên $P(A) = \frac{1}{2}\cdot\frac{5}{6} + \frac{1}{2}\cdot\frac{4}{5} = \frac{49}{60}$.)</em>`
          }
        ],
        finalAnswer: R`$P(A) = \dfrac{49}{60} \approx 0{,}8167$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.4",
      exercise: {
        id: "bt-1-32",
        source: "Bài tập 32 – Chương 1 (tr. 47)",
        title: "Sinh đôi thật và giả sinh đôi (Công thức Bayes dạng tham số)",
        statement: R`Ta biết rằng các trẻ sinh đôi có thể là sinh đôi thật (do $1$ trứng sinh ra), trong trường hợp đó chúng cùng giới; hoặc giả sinh đôi (do $2$ trứng sinh ra), trong trường hợp đó xác suất để chúng cùng giới là $\dfrac{1}{2}$. Giả thiết rằng đã biết xác suất $p$ để trong một họ có $2$ trẻ sinh đôi là sinh đôi thật ($0 \lt p \lt 1$).<br>a) Tìm xác suất để hai trẻ sinh đôi là sinh đôi thật biết rằng chúng cùng giới.<br>b) Tìm xác suất để hai trẻ sinh đôi là giả sinh đôi biết rằng chúng khác giới.`,
        hint: R`Hệ đầy đủ gồm $T$ (sinh đôi thật, $P(T)=p$) và $G$ (giả sinh đôi, $P(G)=1-p$). Gọi $C$ là cùng giới: $P(C|T) = 1$, $P(C|G) = 1/2$.`,
        solutionSteps: [
          {
            title: "Bước 1: Lập hệ đầy đủ",
            body: R`Gọi $T$ là biến cố cặp sinh đôi thật ($P(T) = p$), $G = \overline{T}$ là biến cố cặp giả sinh đôi ($P(G) = 1 - p$).<br>Gọi $C$ là biến cố hai trẻ cùng giới ($\overline{C}$ là khác giới). Theo đề:<br>- $P(C|T) = 1 \implies P(\overline{C}|T) = 0$.<br>- $P(C|G) = \dfrac{1}{2} \implies P(\overline{C}|G) = \dfrac{1}{2}$.`
          },
          {
            title: "Bước 2: Câu a) Sinh đôi thật biết cùng giới",
            body: R`Áp dụng công thức Bayes:
$$P(T|C) = \frac{P(T)\, P(C|T)}{P(T)\, P(C|T) + P(G)\, P(C|G)} = \frac{p \cdot 1}{p \cdot 1 + (1-p)\cdot \frac{1}{2}} = \frac{2p}{p + 1}.$$`
          },
          {
            title: "Bước 3: Câu b) Giả sinh đôi biết khác giới",
            body: R`Vì sinh đôi thật luôn cùng giới ($P(\overline{C}|T) = 0$) nên hễ khác giới thì chắc chắn là giả sinh đôi:
$$P(G|\overline{C}) = \frac{(1-p)\cdot \frac{1}{2}}{p\cdot 0 + (1-p)\cdot \frac{1}{2}} = 1.$$`
          }
        ],
        finalAnswer: R`a) $P(T|C) = \dfrac{2p}{p+1}$; &nbsp; b) $P(G|\overline{C}) = 1$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.4",
      exercise: {
        id: "bt-1-33",
        source: "Bài tập 33 – Chương 1 (tr. 47–48, có HDG)",
        title: "Phân loại bệnh nhân hô hấp (Viêm phổi & Hen suyễn)",
        statement: R`Một phòng khám phân loại bệnh nhân mắc bệnh về hô hấp thành hai nhóm: nhóm $A$ là bệnh nhân bị viêm phổi, nhóm $B$ là bệnh nhân bị hen suyễn. Giả sử xác suất một bệnh nhân bất kỳ thuộc nhóm $A$ là $p$. Khi xét một bệnh nhân bất kỳ: nếu thuộc nhóm $A$, xác suất bị ho kéo dài là $0{,}8$; nếu thuộc nhóm $B$, xác suất bị ho kéo dài là $0{,}3$. Hãy tính:<br>a) Xác suất để bệnh nhân thuộc nhóm $A$ biết rằng người đó bị ho kéo dài.<br>b) Xác suất để bệnh nhân thuộc nhóm $B$ biết rằng người đó không bị ho kéo dài.`,
        hint: R`Áp dụng công thức Bayes cho hệ đầy đủ $\{A, B\}$ với $P(A) = p$, $P(B) = 1-p$, và biến cố $H$: bị ho kéo dài.`,
        solutionSteps: [
          {
            title: "Bước 1: Đặt biến cố và thông số",
            body: R`Gọi $A$: bệnh nhân viêm phổi ($P(A)=p$), $B$: hen suyễn ($P(B)=1-p$), $H$: bị ho kéo dài ($\overline{H}$: không bị ho kéo dài).<br>Ta có $P(H|A) = 0{,}8 \Rightarrow P(\overline{H}|A) = 0{,}2$; và $P(H|B) = 0{,}3 \Rightarrow P(\overline{H}|B) = 0{,}7$.`
          },
          {
            title: "Bước 2: Câu a) Thuộc nhóm A biết bị ho kéo dài",
            body: R`$$P(A|H) = \frac{P(A)\, P(H|A)}{P(A)\, P(H|A) + P(B)\, P(H|B)} = \frac{0{,}8p}{0{,}8p + 0{,}3(1-p)} = \frac{8p}{5p + 3}.$$`
          },
          {
            title: "Bước 3: Câu b) Thuộc nhóm B biết không bị ho kéo dài",
            body: R`$$P(B|\overline{H}) = \frac{P(B)\, P(\overline{H}|B)}{P(A)\, P(\overline{H}|A) + P(B)\, P(\overline{H}|B)} = \frac{0{,}7(1-p)}{0{,}2p + 0{,}7(1-p)} = \frac{7(1-p)}{7 - 5p}.$$`
          }
        ],
        finalAnswer: R`a) $P(A|H) = \dfrac{0{,}8p}{0{,}8p + 0{,}3(1-p)} = \dfrac{8p}{5p+3}$; &nbsp; b) $P(B|\overline{H}) = \dfrac{0{,}7(1-p)}{0{,}2p + 0{,}7(1-p)} = \dfrac{7(1-p)}{7-5p}$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.4",
      exercise: {
        id: "bt-1-34",
        source: "Bài tập 34 – Chương 1 (tr. 48)",
        title: "Phản ứng chẩn đoán bệnh với tỷ lệ dương tính giả 20%",
        statement: R`Biết rằng tỷ lệ người mắc bệnh nào đó ở địa phương nào đó là $2\%$. Người ta sử dụng một phản ứng mà nếu người bị bệnh thì phản ứng luôn dương tính, nếu không bị bệnh thì phản ứng có thể dương tính với xác suất $0{,}20$.<br>a) Tìm xác suất phản ứng dương tính.<br>b) Tìm xác suất bị bệnh, không bị bệnh trong nhóm người có phản ứng dương tính.<br>c) Qua phương pháp thử này ta có thể ước lượng tỷ lệ mắc bệnh như thế nào?`,
        hint: R`Gọi $D$ là bị bệnh ($P(D)=0{,}02$), $P(+|D)=1$, $P(+|\overline{D})=0{,}20$. Câu c) tương tự Bài tập 35c): liên hệ tỷ lệ dương tính quan sát $r$ với tỷ lệ mắc bệnh thực $p$ qua $r = p\cdot 1 + (1-p)\cdot 0{,}20$.`,
        solutionSteps: [
          {
            title: "Bước 1: Câu a) Xác suất phản ứng dương tính",
            body: R`Gọi $D$ là người bị bệnh ($P(D)=0{,}02$), $\overline{D}$ là không bị bệnh ($P(\overline{D})=0{,}98$), $+$ là phản ứng dương tính. Ta có $P(+|D) = 1$, $P(+|\overline{D}) = 0{,}20$.
$$P(+) = P(D)P(+|D) + P(\overline{D})P(+|\overline{D}) = 0{,}02 \cdot 1 + 0{,}98 \cdot 0{,}20 = 0{,}02 + 0{,}196 = 0{,}216.$$`
          },
          {
            title: "Bước 2: Câu b) Công thức Bayes cho nhóm dương tính",
            body: R`$$P(D|+) = \frac{0{,}02 \cdot 1}{0{,}216} = \frac{5}{54} \approx 0{,}0926 \ (9{,}26\%).$$
$$P(\overline{D}|+) = 1 - \frac{5}{54} = \frac{49}{54} \approx 0{,}9074 \ (90{,}74\%).$$`
          },
          {
            title: "Bước 3: Câu c) Ước lượng tỷ lệ mắc bệnh qua phương pháp thử",
            body: R`Gọi $r$ là tỷ lệ dương tính quan sát được trên một quần thể bất kỳ có tỷ lệ mắc bệnh $p$. Theo công thức xác suất đầy đủ:
$$r = p \cdot 1 + (1-p) \cdot 0{,}20 = 0{,}20 + 0{,}80p \implies \hat{p} = \frac{r - 0{,}20}{0{,}80} \quad (r \ge 0{,}20).$$
Với kết quả ở câu a) ($r = 0{,}216$), ta thu lại được $\hat{p} = \dfrac{0{,}216 - 0{,}20}{0{,}80} = 0{,}02 = 2\%$.<br><em>Nhận xét thực tế:</em> Vì tỷ lệ dương tính giả khá cao ($20\%$) nên một cá nhân có phản ứng dương tính chỉ có $9{,}26\%$ khả năng thật sự mắc bệnh; phương pháp này chỉ phù hợp sàng lọc sơ bộ hoặc ước lượng tỷ lệ bệnh cộng đồng qua công thức hiệu chỉnh $\hat{p} = \dfrac{r - 0{,}20}{0{,}80}$.`
          }
        ],
        finalAnswer: R`a) $0{,}216$ ($21{,}6\%$); &nbsp; b) $P(D|+) = \dfrac{5}{54} \approx 9{,}26\%$, $P(\overline{D}|+) = \dfrac{49}{54} \approx 90{,}74\%$; &nbsp; c) Công thức ước lượng $\hat{p} = \dfrac{r - 0{,}20}{0{,}80}$ (với $r = 0{,}216$ cho $2\%$).`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.4",
      exercise: {
        id: "bt-1-36",
        source: "Bài tập 36 – Chương 1 (tr. 50)",
        title: "Câu cá ở 3 địa điểm (Kết hợp Nhị thức + Bayes)",
        statement: R`Một người có $3$ chỗ ưa thích như nhau để câu cá. Xác suất câu được cá ở những chỗ đó tương ứng là $0{,}6$; $0{,}7$ và $0{,}8$. Biết rằng ở một chỗ đã chọn, người đó thử câu $3$ lần và chỉ câu được $1$ con cá. Tìm xác suất để cá câu được ở chỗ thứ nhất.`,
        hint: R`Hệ đầy đủ $A_1, A_2, A_3$ có $P(A_i) = 1/3$. Xác suất câu $3$ lần được đúng $1$ con tại chỗ thứ $i$ là $P(B|A_i) = C_3^1 p_i (1-p_i)^2$.`,
        solutionSteps: [
          {
            title: "Bước 1: Tính P(B|Ai) theo công thức Bernoulli",
            body: R`Gọi $A_1, A_2, A_3$ là biến cố chọn chỗ câu thứ $1, 2, 3$ với $P(A_1)=P(A_2)=P(A_3)=\dfrac{1}{3}$.<br>Gọi $B$ là biến cố câu $3$ lần được đúng $1$ con cá: $P(B|A_i) = C_3^1 p_i (1-p_i)^2$.<br>- $P(B|A_1) = 3 \cdot 0{,}6 \cdot 0{,}4^2 = 0{,}288$.<br>- $P(B|A_2) = 3 \cdot 0{,}7 \cdot 0{,}3^2 = 0{,}189$.<br>- $P(B|A_3) = 3 \cdot 0{,}8 \cdot 0{,}2^2 = 0{,}096$.`
          },
          {
            title: "Bước 2: Áp dụng xác suất đầy đủ & Bayes",
            body: R`$$P(B) = \frac{1}{3}(0{,}288 + 0{,}189 + 0{,}096) = \frac{0{,}573}{3} = 0{,}191.$$
$$P(A_1|B) = \frac{\frac{1}{3}\cdot 0{,}288}{\frac{0{,}573}{3}} = \frac{0{,}288}{0{,}573} = \frac{96}{191} \approx 0{,}5026.$$`
          }
        ],
        finalAnswer: R`$P(A_1|B) = \dfrac{96}{191} \approx 0{,}5026$ ($50{,}26\%$).`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.4",
      exercise: {
        id: "bt-1-49",
        source: "Bài tập 49 – Chương 1 (tr. 54)",
        title: "Bệnh bạch tạng trong làng (Tỷ lệ nam/nữ 12:13)",
        statement: R`Trong một làng tỷ lệ nam/nữ là $12:13$. Khả năng mắc bệnh bạch tạng ở nam là $0{,}6\%$, ở nữ là $0{,}35\%$.<br>a) Khả năng gặp một người trong làng bị mắc bệnh bạch tạng là bao nhiêu?<br>b) Gặp trong làng một người không mắc bệnh. Khả năng người gặp đó là nữ cao hơn hay là nam cao hơn?`,
        hint: R`Từ tỷ lệ $12:13$ suy ra $P(\text{Nam}) = \dfrac{12}{25} = 0{,}48$, $P(\text{Nữ}) = \dfrac{13}{25} = 0{,}52$. Câu b) tính $P(\text{Nam}|\overline{B})$ và $P(\text{Nữ}|\overline{B})$ theo Bayes.`,
        solutionSteps: [
          {
            title: "Bước 1: Câu a) Áp dụng công thức xác suất đầy đủ",
            body: R`Gọi $A_1, A_2$ là biến cố gặp người nam, người nữ: $P(A_1) = \dfrac{12}{12+13} = 0{,}48$, $P(A_2) = \dfrac{13}{25} = 0{,}52$.<br>Gọi $B$ là biến cố người đó mắc bệnh bạch tạng: $P(B|A_1) = 0{,}006$, $P(B|A_2) = 0{,}0035$.
$$P(B) = 0{,}48 \cdot 0{,}006 + 0{,}52 \cdot 0{,}0035 = 0{,}00288 + 0{,}00182 = 0{,}0047 \ (0{,}47\%).$$`
          },
          {
            title: "Bước 2: Câu b) Công thức Bayes cho người không mắc bệnh",
            body: R`Xác suất không mắc bệnh là $P(\overline{B}) = 1 - 0{,}0047 = 0{,}9953$.<br>- $P(A_1|\overline{B}) = \dfrac{0{,}48 \cdot (1 - 0{,}006)}{0{,}9953} = \dfrac{0{,}47712}{0{,}9953} = \dfrac{23\,856}{49\,765} \approx 0{,}4794$.<br>- $P(A_2|\overline{B}) = \dfrac{0{,}52 \cdot (1 - 0{,}0035)}{0{,}9953} = \dfrac{0{,}51818}{0{,}9953} = \dfrac{25\,909}{49\,765} \approx 0{,}5206$.<br>Vậy khả năng người đó là **nữ** cao hơn.`
          }
        ],
        finalAnswer: R`a) $0{,}0047$ ($0{,}47\%$); &nbsp; b) Khả năng là **nữ** cao hơn ($0{,}5206 \gt 0{,}4794$).`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.4",
      exercise: {
        id: "bt-1-50",
        source: "Bài tập 50 – Chương 1 (tr. 54)",
        title: "Rút 2 lần có hoàn lại từ lô hàng chưa biết (Bayes cập nhật)",
        statement: R`Có $2$ lô sản phẩm. Lô I gồm $90\%$ chính phẩm. Lô II có tỷ lệ phế phẩm/chính phẩm là $1/4$. Lấy ngẫu nhiên ra một lô rồi từ đó lấy ngẫu nhiên một sản phẩm thì được chính phẩm. Trả sản phẩm này trở lại lô của nó. Từ lô này ta lại lấy ra một sản phẩm. Tìm xác suất để lấy phải phế phẩm.`,
        hint: R`Lô II có $\text{phế} / \text{chính} = 1/4 \Rightarrow 80\%$ chính phẩm, $20\%$ phế phẩm. Dùng Bayes tính xác suất hậu nghiệm $P(L_1|C_1)$ và $P(L_2|C_1)$ sau lần lấy đầu, rồi dùng xác suất đầy đủ cho lần lấy thứ $2$.`,
        solutionSteps: [
          {
            title: "Bước 1: Xác suất tiên nghiệm và tỷ lệ từng lô",
            body: R`Gọi $L_1, L_2$ là biến cố chọn được Lô I, Lô II với $P(L_1) = P(L_2) = 0{,}5$.<br>- Lô I: $P(C|L_1) = 0{,}9 \Rightarrow P(P|L_1) = 0{,}1$.<br>- Lô II có $\frac{\text{phế}}{\text{chính}} = \frac{1}{4}$ nên $P(C|L_2) = \frac{4}{1+4} = 0{,}8 \Rightarrow P(P|L_2) = 0{,}2$.`
          },
          {
            title: "Bước 2: Cập nhật xác suất chọn lô bằng Bayes sau khi lấy được chính phẩm C1",
            body: R`Xác suất lần đầu lấy được chính phẩm ($C_1$):
$$P(C_1) = 0{,}5 \cdot 0{,}9 + 0{,}5 \cdot 0{,}8 = 0{,}85.$$
Xác suất hậu nghiệm của từng lô khi biết $C_1$ đã xảy ra:
$$P(L_1|C_1) = \frac{0{,}5 \cdot 0{,}9}{0{,}85} = \frac{9}{17}, \qquad P(L_2|C_1) = \frac{0{,}5 \cdot 0{,}8}{0{,}85} = \frac{8}{17}.$$`
          },
          {
            title: "Bước 3: Xác suất lấy phải phế phẩm P2 ở lần thứ hai",
            body: R`Do đã trả sản phẩm lại lô cũ, thành phần lô giữ nguyên. Áp dụng công thức xác suất đầy đủ:
$$P(P_2|C_1) = P(L_1|C_1)\, P(P|L_1) + P(L_2|C_1)\, P(P|L_2) = \frac{9}{17}\cdot 0{,}1 + \frac{8}{17}\cdot 0{,}2 = \frac{2{,}5}{17} = \frac{5}{34} \approx 0{,}1471.$$`
          }
        ],
        finalAnswer: R`$P(P_2|C_1) = \dfrac{5}{34} \approx 0{,}1471$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.4",
      exercise: {
        id: "bt-1-51",
        source: "Bài tập 51 – Chương 1 (tr. 54)",
        title: "Chuyển thỏ giữa hai chuồng & Tìm nguồn gốc thỏ trắng",
        statement: R`Có hai chuồng thỏ. Chuồng thứ nhất có $5$ con thỏ đen và $10$ con thỏ trắng. Chuồng thứ hai có $3$ con thỏ trắng và $7$ con thỏ đen. Từ chuồng thứ hai ta bắt ngẫu nhiên một con thỏ cho vào chuồng thứ nhất, rồi sau đó lại bắt ngẫu nhiên một con thỏ từ chuồng thứ nhất ra thì được một thỏ trắng. Tính xác suất để thỏ trắng này là của chuồng thứ nhất.`,
        hint: R`Gọi $H_1, H_2$ là con thỏ chuyển từ chuồng $2$ sang là trắng ($3/10$) hoặc đen ($7/10$). Chú ý ở nhánh $H_1$, chuồng $1$ có $11$ thỏ trắng nhưng chỉ có $10$ con là của chuồng thứ nhất!`,
        solutionSteps: [
          {
            title: "Bước 1: Xác suất lấy được thỏ trắng ở bước 2",
            body: R`Chuồng $1$ ban đầu có $15$ con ($10$ trắng, $5$ đen); chuồng $2$ có $10$ con ($3$ trắng, $7$ đen).<br>Gọi $H_1, H_2$ là biến cố con chuyển từ chuồng $2$ sang là trắng, đen: $P(H_1) = \dfrac{3}{10}$, $P(H_2) = \dfrac{7}{10}$.<br>Gọi $T$ là biến cố con bắt ra từ chuồng $1$ là thỏ trắng:<br>- Nếu $H_1$: chuồng $1$ có $11$ trắng, $5$ đen $\Rightarrow P(T|H_1) = \dfrac{11}{16}$.<br>- Nếu $H_2$: chuồng $1$ có $10$ trắng, $6$ đen $\Rightarrow P(T|H_2) = \dfrac{10}{16}$.<br>Vậy:
$$P(T) = \frac{3}{10}\cdot\frac{11}{16} + \frac{7}{10}\cdot\frac{10}{16} = \frac{33 + 70}{160} = \frac{103}{160}.$$`
          },
          {
            title: "Bước 2: Xác suất thỏ trắng bắt ra thuộc chuồng thứ nhất",
            body: R`Gọi $C_1$ là biến cố con thỏ bắt ra vốn của chuồng thứ nhất. Sau khi chuyển thêm $1$ con, chuồng $1$ luôn có đúng $10$ con thỏ trắng gốc chuồng $1$ trong tổng số $16$ con, nên:
$$P(T \cap C_1) = \frac{3}{10}\cdot\frac{10}{16} + \frac{7}{10}\cdot\frac{10}{16} = \frac{10}{16} = \frac{100}{160}.$$
Suy ra:
$$P(C_1 | T) = \frac{P(T \cap C_1)}{P(T)} = \frac{100/160}{103/160} = \frac{100}{103} \approx 0{,}9709.$$`
          }
        ],
        finalAnswer: R`$P(C_1|T) = \dfrac{100}{103} \approx 0{,}9709$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.4",
      exercise: {
        id: "bt-1-52",
        source: "Bài tập 52 – Chương 1 (tr. 54–55)",
        title: "Dồn gà từ 2 chuồng sang chuồng thứ 3",
        statement: R`Một chuồng gà có $9$ con mái và $1$ con trống, chuồng gà kia có $1$ con mái và $5$ con trống. Từ mỗi chuồng ta bắt ngẫu nhiên ra $1$ con để làm thịt. Các con gà còn lại được dồn vào một chuồng thứ $3$. Từ chuồng thứ $3$ này lại bắt ngẫu nhiên $1$ con gà. Tính xác suất để bắt được con gà trống.`,
        hint: R`Lập hệ đầy đủ gồm $4$ khả năng khi bắt $1$ con từ chuồng $1$ và $1$ con từ chuồng $2$: (Mái, Mái), (Mái, Trống), (Trống, Mái), (Trống, Trống). Chuồng $3$ luôn có $(10-1)+(6-1) = 14$ con.`,
        solutionSteps: [
          {
            title: "Bước 1: Lập hệ đầy đủ 4 trạng thái bắt gà làm thịt",
            body: R`Chuồng $1$ có $10$ con ($9$ mái, $1$ trống); chuồng $2$ có $6$ con ($1$ mái, $5$ trống). Sau khi bắt mỗi chuồng $1$ con, chuồng $3$ có $9 + 5 = 14$ con.<br>Xét $4$ biến cố xung khắc đầy đủ khi bắt từ chuồng $1$ và $2$:<br>- $H_{MM}$ (1 mái, 1 mái): $P(H_{MM}) = \dfrac{9}{10}\cdot\dfrac{1}{6} = \dfrac{9}{60}$, chuồng $3$ còn $1+5=6$ trống.<br>- $H_{MT}$ (1 mái, 1 trống): $P(H_{MT}) = \dfrac{9}{10}\cdot\dfrac{5}{6} = \dfrac{45}{60}$, chuồng $3$ còn $1+4=5$ trống.<br>- $H_{TM}$ (1 trống, 1 mái): $P(H_{TM}) = \dfrac{1}{10}\cdot\dfrac{1}{6} = \dfrac{1}{60}$, chuồng $3$ còn $0+5=5$ trống.<br>- $H_{TT}$ (1 trống, 1 trống): $P(H_{TT}) = \dfrac{1}{10}\cdot\dfrac{5}{6} = \dfrac{5}{60}$, chuồng $3$ còn $0+4=4$ trống.`
          },
          {
            title: "Bước 2: Áp dụng công thức xác suất đầy đủ",
            body: R`Gọi $A$ là biến cố bắt được gà trống từ chuồng $3$:
$$P(A) = \frac{9}{60}\cdot\frac{6}{14} + \frac{45}{60}\cdot\frac{5}{14} + \frac{1}{60}\cdot\frac{5}{14} + \frac{5}{60}\cdot\frac{4}{14} = \frac{54 + 225 + 5 + 20}{840} = \frac{304}{840} = \frac{38}{105} \approx 0{,}3619.$$`
          }
        ],
        finalAnswer: R`$P(A) = \dfrac{38}{105} \approx 0{,}3619$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.4",
      exercise: {
        id: "bt-1-54",
        source: "Bài tập 54 – Chương 1 (tr. 55)",
        title: "Xác định nhóm xạ thủ có khả năng cao nhất khi bắn trượt",
        statement: R`Có $4$ nhóm xạ thủ tập bắn. Nhóm thứ nhất có $5$ người, nhóm thứ hai có $7$ người, nhóm thứ $3$ có $4$ người và nhóm thứ $4$ có $2$ người. Xác suất bắn trúng đích của mỗi người trong $4$ nhóm theo thứ tự là $0{,}8$; $0{,}7$; $0{,}6$; $0{,}5$. Chọn ngẫu nhiên một xạ thủ và xạ thủ này bắn trượt. Hãy xác định xem xạ thủ này có khả năng thuộc nhóm nào nhất <em>(đề gốc in nhầm "nhóm này nhất")</em>.`,
        hint: R`Tổng số xạ thủ là $5+7+4+2 = 18$, suy ra $P(H_i) = n_i/18$. Xác suất bắn trượt ở mỗi nhóm là $1 - p_i$. Tính và so sánh $P(H_i|M)$ bằng công thức Bayes (thực chất chỉ cần so sánh tử số $P(H_i)P(M|H_i)$).`,
        solutionSteps: [
          {
            title: "Bước 1: Xác suất tiên nghiệm và xác suất trượt từng nhóm",
            body: R`Tổng số xạ thủ là $5 + 7 + 4 + 2 = 18$. Gọi $H_1, H_2, H_3, H_4$ là biến cố xạ thủ được chọn thuộc nhóm $1, 2, 3, 4$; $M$ là biến cố bắn trượt:<br>- $P(H_1) = \dfrac{5}{18}$, &nbsp; $P(M|H_1) = 1 - 0{,}8 = 0{,}2$.<br>- $P(H_2) = \dfrac{7}{18}$, &nbsp; $P(M|H_2) = 1 - 0{,}7 = 0{,}3$.<br>- $P(H_3) = \dfrac{4}{18}$, &nbsp; $P(M|H_3) = 1 - 0{,}6 = 0{,}4$.<br>- $P(H_4) = \dfrac{2}{18}$, &nbsp; $P(M|H_4) = 1 - 0{,}5 = 0{,}5$.`
          },
          {
            title: "Bước 2: Xác suất đầy đủ P(M) và xác suất Bayes",
            body: R`$$P(M) = \frac{5\cdot 0{,}2 + 7\cdot 0{,}3 + 4\cdot 0{,}4 + 2\cdot 0{,}5}{18} = \frac{1{,}0 + 2{,}1 + 1{,}6 + 1{,}0}{18} = \frac{5{,}7}{18} = \frac{19}{60} \approx 0{,}3167.$$
Áp dụng công thức Bayes cho từng nhóm:<br>- $P(H_1|M) = \dfrac{1{,}0}{5{,}7} = \dfrac{10}{57} \approx 0{,}1754$.<br>- $P(H_2|M) = \dfrac{2{,}1}{5{,}7} = \dfrac{7}{19} \approx 0{,}3684$.<br>- $P(H_3|M) = \dfrac{1{,}6}{5{,}7} = \dfrac{16}{57} \approx 0{,}2807$.<br>- $P(H_4|M) = \dfrac{1{,}0}{5{,}7} = \dfrac{10}{57} \approx 0{,}1754$.`
          }
        ],
        finalAnswer: R`Xạ thủ có khả năng thuộc **nhóm thứ hai** nhất với xác suất $P(H_2|M) = \dfrac{7}{19} \approx 36{,}84\%$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.4",
      exercise: {
        id: "bt-1-55",
        source: "Bài tập 55 – Chương 1 (tr. 55)",
        title: "Tỷ lệ bệnh nhân được chữa khỏi bệnh trong bệnh viện",
        statement: R`Trong số bệnh nhân ở một bệnh viện có $50\%$ điều trị bệnh $A$; $30\%$ điều trị bệnh $B$ và $20\%$ điều trị bệnh $C$. Xác suất để điều trị khỏi các bệnh $A$, $B$ và $C$ trong bệnh viện này tương ứng là $0{,}7$; $0{,}8$; $0{,}9$. Hãy tính tỷ lệ bệnh nhân đã được chữa khỏi bệnh.`,
        hint: R`Hệ đầy đủ $\{A, B, C\}$ với $0{,}5; 0{,}3; 0{,}2$. Dùng công thức xác suất đầy đủ.`,
        solutionSteps: [
          {
            title: "Bước 1: Lập hệ đầy đủ và áp dụng công thức xác suất đầy đủ",
            body: R`Gọi $A, B, C$ là biến cố bệnh nhân điều trị bệnh $A, B, C$ ($P(A)=0{,}5$, $P(B)=0{,}3$, $P(C)=0{,}2$).<br>Gọi $K$ là biến cố bệnh nhân được chữa khỏi bệnh với $P(K|A)=0{,}7$, $P(K|B)=0{,}8$, $P(K|C)=0{,}9$.<br>Áp dụng công thức xác suất đầy đủ:
$$P(K) = 0{,}5 \cdot 0{,}7 + 0{,}3 \cdot 0{,}8 + 0{,}2 \cdot 0{,}9 = 0{,}35 + 0{,}24 + 0{,}18 = 0{,}77.$$`
          }
        ],
        finalAnswer: R`Tỷ lệ bệnh nhân được chữa khỏi bệnh là $0{,}77$ ($77\%$).`
      }
    },

    // ==================== DẠNG 1.5: DÃY PHÉP THỬ BERNOULLI & TÌM k0, n TỐI THIỂU ====================
    {
      chapterId: 1,
      problemTypeId: "1.5",
      exercise: {
        id: "bt-1-18",
        source: "Bài tập 18 – Chương 1 (tr. 44)",
        title: "Phát tín hiệu lặp lại & Tìm số lần phát tối thiểu",
        statement: R`Tín hiệu thông tin được phát $3$ lần độc lập với xác suất thu được ở mỗi lần là $0{,}4$.<br>a) Tìm xác suất để nguồn thu nhận được thông tin đó.<br>b) Nếu muốn xác suất thu được thông tin lên tới ít nhất $0{,}9$ thì phải phát bao nhiêu lần?`,
        hint: R`Nguồn thu nhận được thông tin $\Leftrightarrow$ thu được ít nhất $1$ lần. Dùng biến cố đối $1 - (1-0{,}4)^n$.`,
        solutionSteps: [
          {
            title: "Bước 1: Câu a) Phát 3 lần",
            body: R`Áp dụng mô hình Bernoulli với $p = 0{,}4$, $q = 1 - 0{,}4 = 0{,}6$, $n = 3$.<br>Nguồn thu nhận được thông tin khi thu được ít nhất $1$ lần trong $3$ lần phát:
$$P(\text{thu được}) = 1 - P(\text{trượt cả } 3\text{ lần}) = 1 - 0{,}6^3 = 1 - 0{,}216 = 0{,}784.$$`
          },
          {
            title: "Bước 2: Câu b) Tìm số lần phát tối thiểu n",
            body: R`Yêu cầu $1 - 0{,}6^n \ge 0{,}9 \iff 0{,}6^n \le 0{,}1$. Lấy $\ln$ hai vế (đổi chiều vì $\ln(0{,}6) \lt 0$):
$$n \ge \frac{\ln(0{,}1)}{\ln(0{,}6)} \approx \frac{-2{,}30259}{-0{,}51083} \approx 4{,}5076.$$
Vì $n$ nguyên dương nên chọn $n_{\min} = \lceil 4{,}5076 \rceil = 5$ lần.<br><em>(Kiểm tra: $1 - 0{,}6^4 = 0{,}8704 \lt 0{,}9$; $1 - 0{,}6^5 = 0{,}92224 \ge 0{,}9$.)</em>`
          }
        ],
        finalAnswer: R`a) $0{,}784$; &nbsp; b) Phải phát ít nhất $n = 5$ lần.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.5",
      exercise: {
        id: "bt-1-20",
        source: "Bài tập 20 – Chương 1 (tr. 44–45)",
        title: "Phân loại sọt cam từ mẫu 20 quả (tỷ lệ hỏng 3%)",
        statement: R`Một sọt cam rất lớn được phân loại theo cách sau: Chọn ngẫu nhiên $20$ quả cam làm mẫu đại diện. Nếu mẫu không có quả cam hỏng nào thì sọt cam được xếp loại $1$. Nếu mẫu có $1$ hoặc $2$ quả hỏng thì sọt cam được xếp loại $2$. Trong trường hợp còn lại (có từ $3$ quả hỏng trở lên) thì sọt cam được xếp loại $3$. Giả sử tỷ lệ cam hỏng của sọt cam là $3\%$. Hãy tính xác suất để:<br>a) Sọt cam được xếp loại $1$. &nbsp; b) Sọt cam được xếp loại $2$. &nbsp; c) Sọt cam được xếp loại $3$.`,
        hint: R`Sọt cam rất lớn nên số quả hỏng $k$ trong $20$ quả tuân theo lược đồ Bernoulli với $n = 20$, $p = 0{,}03$, $q = 0{,}97$. Câu c) dùng $1 - P(\text{Loại 1}) - P(\text{Loại 2})$.`,
        solutionSteps: [
          {
            title: "Bước 1: Thiết lập lược đồ Bernoulli",
            body: R`Do sọt cam rất lớn, chọn $20$ quả xem như $n = 20$ phép thử độc lập với xác suất gặp quả hỏng $p = 0{,}03$, $q = 0{,}97$. Xác suất có $k$ quả hỏng là $P_{20}(k) = C_{20}^k (0{,}03)^k (0{,}97)^{20-k}$.`
          },
          {
            title: "Bước 2: Tính xác suất các loại 1, 2, 3",
            body: R`a) Xếp loại $1$ ($k = 0$):
$$P_{20}(0) = (0{,}97)^{20} \approx 0{,}543794.$$
b) Xếp loại $2$ ($k = 1$ hoặc $k = 2$):
$$P_{20}(1) = C_{20}^1 (0{,}03)(0{,}97)^{19} = 20\cdot 0{,}03\cdot (0{,}97)^{19} \approx 0{,}336368,$$
$$P_{20}(2) = C_{20}^2 (0{,}03)^2(0{,}97)^{18} = 190\cdot 0{,}0009\cdot (0{,}97)^{18} \approx 0{,}098830.$$
$$\implies P(\text{Loại 2}) = P_{20}(1) + P_{20}(2) \approx 0{,}435197.$$
c) Xếp loại $3$ ($k \ge 3$):
$$P(\text{Loại 3}) = 1 - P(\text{Loại 1}) - P(\text{Loại 2}) \approx 1 - 0{,}543794 - 0{,}435197 = 0{,}021008.$$`
          }
        ],
        finalAnswer: R`a) $\approx 0{,}5438$; &nbsp; b) $\approx 0{,}4352$; &nbsp; c) $\approx 0{,}0210$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.5",
      exercise: {
        id: "bt-1-21",
        source: "Bài tập 21 – Chương 1 (tr. 45)",
        title: "Phân loại lô bóng đèn từ mẫu 15 bóng (tỷ lệ hỏng 5%)",
        statement: R`Một lô bóng đèn rất lớn được phân loại như sau: Chọn ngẫu nhiên $15$ bóng đèn làm mẫu kiểm tra. Nếu không có bóng nào bị hỏng, lô được xếp loại $A$; nếu có $1$ hoặc $2$ bóng bị hỏng, lô được xếp loại $B$; nếu có từ $3$ bóng hỏng trở lên, lô được xếp loại $C$. Giả sử tỷ lệ bóng đèn hỏng trong lô là $5\%$. Hãy tính xác suất để lô bóng đèn được xếp loại:<br>a) Loại $A$. &nbsp; b) Loại $B$. &nbsp; c) Loại $C$.`,
        hint: R`Áp dụng lược đồ Bernoulli với $n = 15$, $p = 0{,}05$, $q = 0{,}95$.`,
        solutionSteps: [
          {
            title: "Bước 1: Thiết lập lược đồ Bernoulli",
            body: R`Số bóng hỏng trong $15$ bóng tuân theo công thức Bernoulli với $n = 15$, $p = 0{,}05$, $q = 0{,}95$: $P_{15}(k) = C_{15}^k (0{,}05)^k (0{,}95)^{15-k}$.`
          },
          {
            title: "Bước 2: Tính xác suất các loại A, B, C",
            body: R`a) Loại $A$ ($k = 0$):
$$P_{15}(0) = (0{,}95)^{15} \approx 0{,}463291.$$
b) Loại $B$ ($k \in \{1, 2\}$):
$$P_{15}(1) = 15\cdot 0{,}05\cdot (0{,}95)^{14} \approx 0{,}365756, \qquad P_{15}(2) = 105\cdot (0{,}05)^2(0{,}95)^{13} \approx 0{,}134752.$$
$$\implies P(\text{Loại B}) = 0{,}365756 + 0{,}134752 \approx 0{,}500509.$$
c) Loại $C$ ($k \ge 3$):
$$P(\text{Loại C}) = 1 - P(\text{Loại A}) - P(\text{Loại B}) \approx 1 - 0{,}463291 - 0{,}500509 = 0{,}036200.$$`
          }
        ],
        finalAnswer: R`a) $\approx 0{,}4633$; &nbsp; b) $\approx 0{,}5005$; &nbsp; c) $\approx 0{,}0362$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.5",
      exercise: {
        id: "bt-1-22",
        source: "Bài tập 22 – Chương 1 (tr. 45)",
        title: "Kiểm tra tạp chất kiện gạo từ 30 nắm (tỷ lệ 4%)",
        statement: R`Một kiện gạo rất lớn được lấy mẫu để kiểm tra tạp chất. Chọn ngẫu nhiên $30$ nắm gạo từ kiện: nếu số nắm gạo chứa tạp chất là $0$ hoặc $1$, kiện xếp loại $1$; nếu là $2$ hoặc $3$, kiện xếp loại $2$; nếu từ $4$ trở lên, kiện xếp loại $3$. Giả sử tỷ lệ nắm gạo chứa tạp chất là $4\%$. Hãy tính xác suất để kiện gạo được xếp loại:<br>a) Loại $1$. &nbsp; b) Loại $2$. &nbsp; c) Loại $3$.`,
        hint: R`Áp dụng lược đồ Bernoulli với $n = 30$, $p = 0{,}04$, $q = 0{,}96$.`,
        solutionSteps: [
          {
            title: "Bước 1: Thiết lập lược đồ Bernoulli",
            body: R`Số nắm chứa tạp chất trong $30$ nắm tuân theo công thức Bernoulli với $n = 30$, $p = 0{,}04$, $q = 0{,}96$: $P_{30}(k) = C_{30}^k (0{,}04)^k (0{,}96)^{30-k}$.`
          },
          {
            title: "Bước 2: Tính xác suất các loại 1, 2, 3",
            body: R`a) Loại $1$ ($k \in \{0, 1\}$):
$$P_{30}(0) = (0{,}96)^{30} \approx 0{,}293858, \qquad P_{30}(1) = 30\cdot 0{,}04\cdot (0{,}96)^{29} \approx 0{,}367322.$$
$$\implies P(\text{Loại 1}) = 0{,}293858 + 0{,}367322 \approx 0{,}661180.$$
b) Loại $2$ ($k \in \{2, 3\}$):
$$P_{30}(2) = C_{30}^2(0{,}04)^2(0{,}96)^{28} \approx 0{,}221924, \qquad P_{30}(3) = C_{30}^3(0{,}04)^3(0{,}96)^{27} \approx 0{,}086304.$$
$$\implies P(\text{Loại 2}) = 0{,}221924 + 0{,}086304 \approx 0{,}308227.$$
c) Loại $3$ ($k \ge 4$):
$$P(\text{Loại 3}) = 1 - P(\text{Loại 1}) - P(\text{Loại 2}) \approx 1 - 0{,}661180 - 0{,}308227 = 0{,}030593.$$`
          }
        ],
        finalAnswer: R`a) $\approx 0{,}6612$; &nbsp; b) $\approx 0{,}3082$; &nbsp; c) $\approx 0{,}0306$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.5",
      exercise: {
        id: "bt-1-23",
        source: "Bài tập 23 – Chương 1 (tr. 45)",
        title: "6 bóng đèn lớp học không đủ ánh sáng",
        statement: R`Trong một lớp học có $6$ bóng đèn, mỗi bóng có xác suất bị cháy là $\dfrac{1}{4}$. Lớp học đủ ánh sáng nếu có ít nhất $4$ bóng đèn sáng. Tính xác suất để lớp học không đủ ánh sáng.`,
        hint: R`Đủ ánh sáng $\Leftrightarrow$ có $\ge 4$ bóng sáng ($\le 2$ bóng cháy). Vậy không đủ ánh sáng $\Leftrightarrow$ có từ $3$ bóng cháy trở lên ($k \in \{3, 4, 5, 6\}$).`,
        solutionSteps: [
          {
            title: "Bước 1: Quy đổi điều kiện sang số bóng cháy",
            body: R`Mỗi bóng đèn là $1$ phép thử Bernoulli với $n = 6$, xác suất bị cháy là $p = \dfrac{1}{4}$, xác suất sáng là $q = \dfrac{3}{4}$.<br>Lớp học không đủ ánh sáng khi số bóng sáng ít hơn $4$, tức số bóng bị cháy $k \ge 3$ ($k \in \{3, 4, 5, 6\}$).`
          },
          {
            title: "Bước 2: Áp dụng công thức Bernoulli",
            body: R`$$P(k \ge 3) = \sum_{k=3}^{6} C_6^k \left(\frac{1}{4}\right)^k \left(\frac{3}{4}\right)^{6-k}$$
$$= C_6^3\frac{3^3}{4^6} + C_6^4\frac{3^2}{4^6} + C_6^5\frac{3}{4^6} + C_6^6\frac{1}{4^6} = \frac{20\cdot 27 + 15\cdot 9 + 6\cdot 3 + 1}{4096} = \frac{540 + 135 + 18 + 1}{4096} = \frac{694}{4096} = \frac{347}{2048} \approx 0{,}1694.$$`
          }
        ],
        finalAnswer: R`$P = \dfrac{347}{2048} \approx 0{,}1694$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.5",
      exercise: {
        id: "bt-1-24",
        source: "Bài tập 24 – Chương 1 (tr. 46)",
        title: "Bài thi trắc nghiệm 12 câu (5 lựa chọn, +4 / -1)",
        statement: R`Một bài thi trắc nghiệm gồm $12$ câu hỏi, mỗi câu hỏi cho $5$ câu trả lời, trong đó chỉ có $1$ câu đúng. Giả sử mỗi câu trả lời đúng được $4$ điểm, và mỗi câu trả lời sai bị trừ đi $1$ điểm. Một học sinh làm bài bằng cách chọn hú họa một câu trả lời cho mỗi câu. Tính xác suất để:<br>a) Anh ta được $13$ điểm.<br>b) Anh ta bị điểm âm.`,
        hint: R`Lược đồ Bernoulli với $n = 12$, $p = \dfrac{1}{5} = 0{,}2$, $q = 0{,}8$. Gọi $k$ là số câu đúng thì điểm số là $S = 4k - (12 - k) = 5k - 12$.`,
        solutionSteps: [
          {
            title: "Bước 1: Thiết lập công thức điểm và lược đồ Bernoulli",
            body: R`Mỗi câu là $1$ phép thử Bernoulli với $n = 12$, $p = 0{,}2$, $q = 0{,}8$.<br>Nếu trả lời đúng $k$ câu thì sai $12 - k$ câu, tổng điểm là:
$$S = 4k - (12 - k) = 5k - 12.$$`
          },
          {
            title: "Bước 2: Câu a) Đạt đúng 13 điểm",
            body: R`$$5k - 12 = 13 \iff k = 5.$$
$$P_{12}(5) = C_{12}^5 (0{,}2)^5 (0{,}8)^7 = 792 \cdot 0{,}2^5 \cdot 0{,}8^7 \approx 0{,}053150.$$`
          },
          {
            title: "Bước 3: Câu b) Bị điểm âm",
            body: R`$$5k - 12 \lt 0 \iff k \lt 2{,}4 \iff k \in \{0, 1, 2\}.$$
$$P(S \lt 0) = \sum_{k=0}^{2} C_{12}^k (0{,}2)^k (0{,}8)^{12-k} = (0{,}8)^{12} + 12(0{,}2)(0{,}8)^{11} + 66(0{,}2)^2(0{,}8)^{10}$$
$$\approx 0{,}068719 + 0{,}206158 + 0{,}283468 \approx 0{,}558346.$$`
          }
        ],
        finalAnswer: R`a) $\approx 0{,}0532$; &nbsp; b) $\approx 0{,}5583$ ($55{,}83\%$).`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.5",
      exercise: {
        id: "bt-1-26",
        source: "Bài tập 26 – Chương 1 (tr. 46)",
        title: "Bài thi trắc nghiệm 20 câu (4 lựa chọn, +5 / -1)",
        statement: R`Một bài thi trắc nghiệm gồm $20$ câu hỏi, mỗi câu có $4$ lựa chọn và chỉ có $1$ lựa chọn đúng. Quy tắc chấm: mỗi câu trả lời đúng được cộng $5$ điểm, mỗi câu trả lời sai bị trừ $1$ điểm. Một học sinh làm bài bằng cách chọn ngẫu nhiên một đáp án cho mỗi câu. Hãy tính xác suất để:<br>a) Anh ta đạt đúng $16$ điểm.<br>b) Anh ta bị điểm âm.`,
        hint: R`Lược đồ Bernoulli với $n = 20$, $p = 0{,}25$, $q = 0{,}75$. Tổng điểm $S = 5k - (20 - k) = 6k - 20$.`,
        solutionSteps: [
          {
            title: "Bước 1: Thiết lập công thức điểm",
            body: R`Mỗi câu là $1$ phép thử Bernoulli với $n = 20$, $p = 0{,}25$, $q = 0{,}75$.<br>Nếu đúng $k$ câu thì sai $20 - k$ câu, điểm số là $S = 5k - (20 - k) = 6k - 20$.`
          },
          {
            title: "Bước 2: Câu a) Đạt đúng 16 điểm",
            body: R`$$6k - 20 = 16 \iff k = 6.$$
$$P_{20}(6) = C_{20}^6 (0{,}25)^6 (0{,}75)^{14} = 38\,760 \cdot (0{,}25)^6 (0{,}75)^{14} \approx 0{,}168609.$$`
          },
          {
            title: "Bước 3: Câu b) Bị điểm âm",
            body: R`$$6k - 20 \lt 0 \iff k \lt \frac{10}{3} \approx 3{,}33 \iff k \in \{0, 1, 2, 3\}.$$
$$P(S \lt 0) = \sum_{k=0}^{3} C_{20}^k (0{,}25)^k (0{,}75)^{20-k} \approx 0{,}003171 + 0{,}021141 + 0{,}066948 + 0{,}133896 \approx 0{,}225156.$$`
          }
        ],
        finalAnswer: R`a) $\approx 0{,}1686$; &nbsp; b) $\approx 0{,}2252$ ($22{,}52\%$).`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.5",
      exercise: {
        id: "bt-1-27",
        source: "Bài tập 27 – Chương 1 (tr. 46)",
        title: "Bước đi ngẫu nhiên 8 bước của người say rượu",
        statement: R`Một người say rượu bước $8$ bước. Mỗi bước anh ta bước tiến lên phía trước $1$ mét hoặc lùi lại phía sau $1$ mét với xác suất như nhau. Tính xác suất để sau $8$ bước:<br>a) Anh ta trở lại điểm xuất phát.<br>b) Anh ta cách điểm xuất phát hơn $4\text{m}$.`,
        hint: R`Gọi $k$ là số bước tiến ($n = 8$, $p = 0{,}5$). Tọa độ sau $8$ bước là $X = k - (8 - k) = 2k - 8$.`,
        solutionSteps: [
          {
            title: "Bước 1: Mô hình Bernoulli và công thức tọa độ",
            body: R`Gọi $k$ là số bước tiến trong $n = 8$ bước ($p = q = 0{,}5$). Khi đó số bước lùi là $8 - k$, nên vị trí sau $8$ bước là:
$$X = k - (8 - k) = 2k - 8.$$`
          },
          {
            title: "Bước 2: Câu a) Trở lại điểm xuất phát",
            body: R`Trở lại điểm xuất phát khi $X = 0 \iff 2k - 8 = 0 \iff k = 4$:
$$P_8(4) = C_8^4 (0{,}5)^8 = \frac{70}{256} = \frac{35}{128} \approx 0{,}2734.$$`
          },
          {
            title: "Bước 3: Câu b) Cách điểm xuất phát hơn 4m",
            body: R`Khoảng cách đến điểm xuất phát là $|X| \gt 4 \iff |2k - 8| \gt 4 \iff |k - 4| \gt 2 \iff k \in \{0, 1, 7, 8\}$.<br>Do đó:
$$P(|X| \gt 4) = \frac{C_8^0 + C_8^1 + C_8^7 + C_8^8}{2^8} = \frac{1 + 8 + 8 + 1}{256} = \frac{18}{256} = \frac{9}{128} \approx 0{,}0703.$$`
          }
        ],
        finalAnswer: R`a) $\dfrac{35}{128} \approx 0{,}2734$; &nbsp; b) $\dfrac{9}{128} \approx 0{,}0703$.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.5",
      exercise: {
        id: "bt-1-39",
        source: "Bài tập 39 – Chương 1 (tr. 51)",
        title: "Số viên đạn tối thiểu để xác suất trúng ít nhất 1 viên ≥ 0,80",
        statement: R`Một chiến sĩ tự vệ tập bắn súng, xác suất để chiến sĩ này bắn trúng tâm là $0{,}3$. Hỏi chiến sĩ này phải bắn ít nhất bao nhiêu viên để với xác suất không bé hơn $0{,}80$ chiến sĩ này bắn trúng tâm ít nhất $1$ viên?`,
        hint: R`Dùng phần bù: $1 - (1 - 0{,}3)^n \ge 0{,}80 \iff 0{,}7^n \le 0{,}20$.`,
        solutionSteps: [
          {
            title: "Bước 1: Lập bất phương trình",
            body: R`Gọi $n$ là số viên đạn cần bắn ($n \in \mathbb{N}^*$). Với xác suất trúng mỗi lần $p = 0{,}3$, $q = 0{,}7$:
$$P(\text{trúng ít nhất 1}) = 1 - P(\text{trượt cả } n\text{ viên}) = 1 - 0{,}7^n \ge 0{,}80 \iff 0{,}7^n \le 0{,}20.$$`
          },
          {
            title: "Bước 2: Giải bằng logarit tự nhiên",
            body: R`Lấy $\ln$ hai vế (đổi chiều bất đẳng thức vì $\ln(0{,}7) \lt 0$):
$$n \ge \frac{\ln(0{,}20)}{\ln(0{,}7)} \approx \frac{-1{,}60944}{-0{,}35667} \approx 4{,}5123.$$
Vì $n$ nguyên dương nên chọn $n_{\min} = \lceil 4{,}5123 \rceil = 5$ viên.`
          }
        ],
        finalAnswer: R`Cần bắn ít nhất $n = 5$ viên.`
      }
    },
    {
      chapterId: 1,
      problemTypeId: "1.5",
      exercise: {
        id: "bt-1-41",
        source: "Bài tập 41 – Chương 1 (tr. 52)",
        title: "So sánh khả năng thắng 2/4 ván và thắng 3/6 ván",
        statement: R`Hai đấu thủ chơi cờ ngang tài ngang sức thi đấu với nhau (xác suất thắng mỗi ván là $0{,}5$, các ván độc lập). Hỏi rằng khả năng nào cao hơn giữa $2$ khả năng:<br>a) Thắng $2$ ván trong $4$ ván.<br>b) Thắng $3$ ván trong $6$ ván.`,
        hint: R`Áp dụng công thức Bernoulli với $p = q = 0{,}5$: tính $P_4(2)$ và $P_6(3)$ rồi so sánh.`,
        solutionSteps: [
          {
            title: "Bước 1: Tính xác suất hai trường hợp theo công thức Bernoulli",
            body: R`Do hai đấu thủ ngang tài ngang sức nên xác suất thắng mỗi ván là $p = 0{,}5$ ($q = 0{,}5$).<br>a) Thắng $2$ ván trong $4$ ván:
$$P_4(2) = C_4^2 (0{,}5)^2 (0{,}5)^2 = \frac{6}{16} = \frac{3}{8} = 0{,}375.$$
b) Thắng $3$ ván trong $6$ ván:
$$P_6(3) = C_6^3 (0{,}5)^3 (0{,}5)^3 = \frac{20}{64} = \frac{5}{16} = 0{,}3125.$$`
          },
          {
            title: "Bước 2: So sánh kết quả",
            body: R`Vì $\dfrac{3}{8} = 0{,}375 \gt \dfrac{5}{16} = 0{,}3125$ nên khả năng **a) thắng $2$ ván trong $4$ ván** cao hơn.`
          }
        ],
        finalAnswer: R`Khả năng **a) thắng $2$ ván trong $4$ ván** cao hơn ($0{,}375 \gt 0{,}3125$).`
      }
    }
  );
})();
