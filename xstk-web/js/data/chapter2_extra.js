window.XSTK_EXTRA_EXERCISES = window.XSTK_EXTRA_EXERCISES || [];

(function () {
  const R = String.raw;

  window.XSTK_EXTRA_EXERCISES.push(
    {
      chapterId: 2,
      problemTypeId: "2.1",
      id: "bt-2-3",
      source: "Bài tập 3 – Chương 2 (tr. 79)",
      title: "Tung xúc xắc 3 lần độc lập",
      statement: R`Một con xúc xắc chuẩn được tung $3$ lần độc lập. Gọi $X$ là số lần xuất hiện mặt số $6$.<br>1. Lập bảng phân phối xác suất của $X$.<br>2. Tìm hàm phân phối $F(x)$.<br>3. Tính $P(X \le 1)$.<br>4. Tính $E[X]$, $E[X^2]$ và $\text{Var}(X)$.<br>5. Xác định Mốt và Trung vị của $X$.<br>6. Mô tả đồ thị hàm phân phối $F(x)$.`,
      hint: R`Mỗi lần tung là một phép thử Bernoulli với xác suất ra mặt $6$ là $p = \dfrac{1}{6}$, nên $X \sim B\!\left(3;\ \dfrac{1}{6}\right)$ nhận các giá trị $0, 1, 2, 3$.`,
      solutionSteps: [
        {
          title: "1. Bảng phân phối xác suất của X",
          body: R`Vì $X \sim B\!\left(3;\ \dfrac{1}{6}\right)$ nên $P(X = k) = C_3^k \left(\dfrac{1}{6}\right)^k \left(\dfrac{5}{6}\right)^{3-k}$ với $k \in \{0, 1, 2, 3\}$:<br>- $P(X=0) = C_3^0 \left(\dfrac{5}{6}\right)^3 = \dfrac{125}{216} \approx 0{,}5787$.<br>- $P(X=1) = C_3^1 \cdot \dfrac{1}{6} \cdot \left(\dfrac{5}{6}\right)^2 = \dfrac{75}{216} = \dfrac{25}{72} \approx 0{,}3472$.<br>- $P(X=2) = C_3^2 \cdot \left(\dfrac{1}{6}\right)^2 \cdot \dfrac{5}{6} = \dfrac{15}{216} = \dfrac{5}{72} \approx 0{,}0694$.<br>- $P(X=3) = C_3^3 \left(\dfrac{1}{6}\right)^3 = \dfrac{1}{216} \approx 0{,}0046$.<br><table class="data-table center"><tr><th>$X$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td></tr><tr><th>$P$</th><td>$125/216$</td><td>$25/72$</td><td>$5/72$</td><td>$1/216$</td></tr></table>Kiểm tra tổng: $\dfrac{125 + 75 + 15 + 1}{216} = 1$.`
        },
        {
          title: "2. Hàm phân phối F(x) và 3. Tính P(X <= 1)",
          body: R`$$F(x) = P(X \le x) = \begin{cases} 0, & x < 0 \\ \frac{125}{216}, & 0 \le x < 1 \\ \frac{200}{216} = \frac{25}{27}, & 1 \le x < 2 \\ \frac{215}{216}, & 2 \le x < 3 \\ 1, & x \ge 3. \end{cases}$$
$$P(X \le 1) = F(1) = P(X=0) + P(X=1) = \frac{125}{216} + \frac{75}{216} = \frac{25}{27} \approx 0{,}9259.$$`
        },
        {
          title: "4. Kỳ vọng, phương sai và 5. Mốt, Trung vị",
          body: R`$$E[X] = 0\cdot\frac{125}{216} + 1\cdot\frac{75}{216} + 2\cdot\frac{15}{216} + 3\cdot\frac{1}{216} = \frac{108}{216} = \frac{1}{2} = 0{,}5.$$
$$E[X^2] = 0^2\cdot\frac{125}{216} + 1^2\cdot\frac{75}{216} + 2^2\cdot\frac{15}{216} + 3^2\cdot\frac{1}{216} = \frac{144}{216} = \frac{2}{3} \approx 0{,}6667.$$
$$\text{Var}(X) = E[X^2] - (E[X])^2 = \frac{2}{3} - \left(\frac{1}{2}\right)^2 = \frac{5}{12} \approx 0{,}4167.$$
- $x_{\text{mod}} = 0$ (vì $P(X=0) = \dfrac{125}{216}$ lớn nhất).<br>- Vì $F(0^-) = 0 < 0{,}5$ và $F(0) = \dfrac{125}{216} > 0{,}5$ nên trung vị $m(X) = 0$.<br>6. Đồ thị $F(x)$ là hàm bậc thang liên tục phải, có các bước nhảy tại $x = 0, 1, 2, 3$ với độ cao lần lượt là $\dfrac{125}{216}, \dfrac{75}{216}, \dfrac{15}{216}, \dfrac{1}{216}$.`
        }
      ],
      finalAnswer: R`$P(X\le 1) = \dfrac{25}{27} \approx 0{,}9259$; $E[X] = \dfrac{1}{2}$; $E[X^2] = \dfrac{2}{3}$; $\text{Var}(X) = \dfrac{5}{12}$; $\text{Mod} = \text{Med} = 0$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.2",
      id: "bt-2-5",
      source: "Bài tập 5 – Chương 2 (tr. 79)",
      title: "Hàm mật độ bậc hai trên [-1, 1]",
      statement: R`Cho biến ngẫu nhiên liên tục $X$ có hàm mật độ $p(x) = \begin{cases} k(2 - x^2), & -1 \le x \le 1 \\ 0, & \text{ngược lại.} \end{cases}$<br>1. Xác định hằng số $k$.<br>2. Tìm hàm phân phối $F(x)$.<br>3. Tính $P(-0{,}5 \le X \le 0{,}5)$.<br>4. Tính $E[X]$, $E[X^2]$ và $\text{Var}(X)$.<br>5. Xác định Mốt và Trung vị của $X$.<br>6. Mô tả đồ thị $p(x)$ và miền diện tích ứng với $P(-0{,}5 \le X \le 0{,}5)$.`,
      hint: R`Tận dụng tính chẵn của $p(x)$ trên $[-1, 1]$: $\int_{-1}^1 p(x)\,dx = 2\int_0^1 p(x)\,dx = 1$, và $E[X] = 0$, $\text{Med} = 0$.`,
      solutionSteps: [
        {
          title: "1. Tìm hằng số k và 2. Hàm phân phối F(x)",
          body: R`Vì $2 - x^2 > 0$ trên $[-1, 1]$ nên cần $k > 0$ và:
$$\int_{-1}^{1} k(2 - x^2)\,dx = 2k\int_0^1 (2 - x^2)\,dx = 2k\left[2x - \frac{x^3}{3}\right]_0^1 = \frac{10k}{3} = 1 \implies k = \frac{3}{10}.$$
Với $-1 \le x \le 1$:
$$F(x) = \int_{-1}^{x} \frac{3}{10}(2 - t^2)\,dt = \frac{3}{10}\left[2t - \frac{t^3}{3}\right]_{-1}^{x} = \frac{3}{10}\left(2x - \frac{x^3}{3} + \frac{5}{3}\right) = \frac{1}{2} + \frac{3}{5}x - \frac{1}{10}x^3.$$
Vậy:
$$F(x) = \begin{cases} 0, & x < -1 \\ \frac{1}{2} + \frac{3}{5}x - \frac{1}{10}x^3, & -1 \le x \le 1 \\ 1, & x > 1. \end{cases}$$`
        },
        {
          title: "3. Tính P(-0,5 <= X <= 0,5) và 4. Đặc trưng E[X], E[X²], Var(X)",
          body: R`$$P(-0{,}5 \le X \le 0{,}5) = F(0{,}5) - F(-0{,}5) = 2\int_0^{0{,}5} \frac{3}{10}(2 - x^2)\,dx = \frac{3}{5}\left(1 - \frac{1}{24}\right) = \frac{23}{40} = 0{,}575.$$
- Vì $x\,p(x)$ là hàm lẻ trên $[-1, 1]$ nên $E[X] = \int_{-1}^{1} x\,p(x)\,dx = 0$.<br>- Mômen cấp 2 và phương sai:
$$E[X^2] = 2\int_0^1 x^2 \cdot \frac{3}{10}(2 - x^2)\,dx = \frac{3}{5}\left[\frac{2x^3}{3} - \frac{x^5}{5}\right]_0^1 = \frac{3}{5}\left(\frac{2}{3} - \frac{1}{5}\right) = \frac{7}{25} = 0{,}28.$$
$$\text{Var}(X) = E[X^2] - (E[X])^2 = \frac{7}{25} - 0 = \frac{7}{25} = 0{,}28.$$`
        },
        {
          title: "5. Mốt, Trung vị và 6. Mô tả đồ thị",
          body: R`- Trên $[-1, 1]$, $p(x) = \dfrac{3}{10}(2 - x^2)$ đạt cực đại duy nhất tại $x = 0$ với $p(0) = 0{,}6 \implies x_{\text{mod}} = 0$.<br>- Vì $F(0) = \dfrac{1}{2}$ nên trung vị $m(X) = 0$.<br>6. Đồ thị $p(x)$ là một cung parabol úp ngược đối xứng qua trục tung trên $[-1, 1]$, đỉnh tại $(0;\ 0{,}6)$ và hai đầu mút tại $(\pm 1;\ 0{,}3)$; miền xác suất $P(-0{,}5 \le X \le 0{,}5)$ là phần diện tích dưới đường cong giữa $x = -0{,}5$ và $x = 0{,}5$.`
        }
      ],
      finalAnswer: R`$k = \dfrac{3}{10}$; $P(-0{,}5 \le X \le 0{,}5) = \dfrac{23}{40} = 0{,}575$; $E[X]=0$; $E[X^2]=\text{Var}(X)=\dfrac{7}{25}=0{,}28$; $\text{Mod}=\text{Med}=0$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.4",
      id: "bt-2-8",
      source: "Bài tập 8 – Chương 2 (tr. 81)",
      title: "Trắc nghiệm nhiều lựa chọn B(15; 0,25)",
      statement: R`Một bài kiểm tra trắc nghiệm có $15$ câu hỏi, mỗi câu có $4$ đáp án và chỉ có $1$ đáp án đúng. Một sinh viên chọn ngẫu nhiên mỗi câu (xác suất đúng một câu là $p = 0{,}25$).<br>a) Tính xác suất sinh viên trả lời đúng đúng $5$ câu.<br>b) Tính xác suất sinh viên trả lời đúng ít hơn $3$ câu.<br>c) Tính xác suất sinh viên trả lời đúng ít nhất $10$ câu.`,
      hint: R`Gọi $X$ là số câu trả lời đúng, $X \sim B(15;\ 0{,}25)$. Lưu ý "ít hơn $3$ câu" là $X \le 2$, còn "ít nhất $10$ câu" là $X \ge 10$.`,
      solutionSteps: [
        {
          title: "Bước 1: Mô hình hóa phân phối Nhị thức",
          body: R`Gọi $X$ là số câu trả lời đúng trong $15$ câu. Vì các câu chọn độc lập với $p = 0{,}25$ và $q = 0{,}75$, ta có $X \sim B(15;\ 0{,}25)$:
$$P(X = k) = C_{15}^k (0{,}25)^k (0{,}75)^{15-k}, \quad k = 0, 1, \dots, 15.$$`
        },
        {
          title: "Bước 2: Tính xác suất các câu a, b, c",
          body: R`a) Đúng đúng $5$ câu:
$$P(X = 5) = C_{15}^5 (0{,}25)^5 (0{,}75)^{10} = 3003 \cdot (0{,}25)^5 (0{,}75)^{10} \approx 0{,}165146.$$
b) Đúng ít hơn $3$ câu ($X < 3 \iff X \in \{0, 1, 2\}$):
$$P(X < 3) = \sum_{k=0}^{2} C_{15}^k (0{,}25)^k (0{,}75)^{15-k} \approx 0{,}013363 + 0{,}066817 + 0{,}155907 = 0{,}236088.$$
c) Đúng ít nhất $10$ câu ($X \ge 10$):
$$P(X \ge 10) = \sum_{k=10}^{15} C_{15}^k (0{,}25)^k (0{,}75)^{15-k} \approx 0{,}000670 + 0{,}000112 + \dots \approx 0{,}000795.$$`
        }
      ],
      finalAnswer: R`a) $\approx 0{,}1651$; b) $\approx 0{,}2361$; c) $\approx 0{,}000795$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.4",
      id: "bt-2-9",
      source: "Bài tập 9 – Chương 2 (tr. 82)",
      title: "Thẻ nhớ lỗi B(20; 0,05)",
      statement: R`Một lô hàng có $50$ thẻ nhớ, trong đó mỗi thẻ có xác suất bị lỗi là $p = 0{,}05$, các thẻ được kiểm tra độc lập. Chọn ngẫu nhiên $20$ thẻ để kiểm tra.<br>a) Tính xác suất không có thẻ nhớ nào bị lỗi.<br>b) Tính xác suất có đúng $1$ thẻ nhớ bị lỗi.<br>c) Tính xác suất có từ $2$ đến $4$ thẻ nhớ bị lỗi.`,
      hint: R`Mỗi thẻ có xác suất bị lỗi độc lập $p = 0{,}05$, nên số thẻ lỗi $X$ trong $n = 20$ thẻ kiểm tra tuân theo $B(20;\ 0{,}05)$.`,
      solutionSteps: [
        {
          title: "Bước 1: Xác định mô hình X ~ B(20; 0,05)",
          body: R`Gọi $X$ là số thẻ nhớ bị lỗi trong $20$ thẻ kiểm tra. Vì mỗi thẻ có xác suất lỗi độc lập $p = 0{,}05$ ($q = 0{,}95$), ta có $X \sim B(20;\ 0{,}05)$:
$$P(X = k) = C_{20}^k (0{,}05)^k (0{,}95)^{20-k}, \quad k = 0, 1, \dots, 20.$$`
        },
        {
          title: "Bước 2: Tính toán từng câu",
          body: R`a) Không có thẻ nào bị lỗi:
$$P(X = 0) = (0{,}95)^{20} \approx 0{,}358486.$$
b) Đúng $1$ thẻ bị lỗi:
$$P(X = 1) = C_{20}^1 (0{,}05)^1 (0{,}95)^{19} = (0{,}95)^{19} \approx 0{,}377354.$$
c) Từ $2$ đến $4$ thẻ bị lỗi ($2 \le X \le 4$):
$$P(2 \le X \le 4) = P(X=2) + P(X=3) + P(X=4)$$
$$= C_{20}^2(0{,}05)^2(0{,}95)^{18} + C_{20}^3(0{,}05)^3(0{,}95)^{17} + C_{20}^4(0{,}05)^4(0{,}95)^{16}$$
$$\approx 0{,}188677 + 0{,}059582 + 0{,}013328 = 0{,}261587.$$`
        }
      ],
      finalAnswer: R`a) $\approx 0{,}3585$; b) $\approx 0{,}3774$; c) $\approx 0{,}2616$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.4",
      id: "bt-2-10",
      source: "Bài tập 10 – Chương 2 (tr. 84)",
      title: "Số cuộc gọi điện thoại Poisson P(4)",
      statement: R`Một tổng đài điện thoại nhận trung bình $4$ cuộc gọi mỗi phút. Giả sử số cuộc gọi đến tuân theo phân phối Poisson.<br>a) Tính xác suất trong $1$ phút nhận được đúng $3$ cuộc gọi.<br>b) Tính xác suất trong $1$ phút nhận được không quá $2$ cuộc gọi.<br>c) Tính xác suất trong $1$ phút nhận được ít nhất $5$ cuộc gọi.`,
      hint: R`$X \sim P(\lambda = 4)$ với $P(X=k) = \dfrac{e^{-4} 4^k}{k!}$. Dùng biến cố đối cho câu c: $P(X \ge 5) = 1 - P(X \le 4)$.`,
      solutionSteps: [
        {
          title: "Bước 1: Thiết lập phân phối Poisson P(4)",
          body: R`Gọi $X$ là số cuộc gọi đến tổng đài trong $1$ phút, $X \sim P(4)$ với $P(X = k) = \dfrac{e^{-4} 4^k}{k!}$.`
        },
        {
          title: "Bước 2: Tính câu a, b, c",
          body: R`a) Đúng $3$ cuộc gọi:
$$P(X = 3) = \frac{e^{-4} \cdot 4^3}{3!} = \frac{32}{3}e^{-4} \approx 0{,}195367.$$
b) Không quá $2$ cuộc gọi ($X \le 2$):
$$P(X \le 2) = e^{-4}\left(1 + \frac{4}{1!} + \frac{16}{2!}\right) = 13e^{-4} \approx 0{,}238103.$$
c) Ít nhất $5$ cuộc gọi ($X \ge 5$):
$$P(X \ge 5) = 1 - P(X \le 4) = 1 - e^{-4}\left(1 + 4 + 8 + \frac{32}{3} + \frac{32}{3}\right) = 1 - \frac{103}{3}e^{-4} \approx 0{,}371163.$$`
        }
      ],
      finalAnswer: R`a) $\approx 0{,}1954$; b) $\approx 0{,}2381$; c) $\approx 0{,}3712$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.4",
      id: "bt-2-12",
      source: "Bài tập 12 – Chương 2 (tr. 85)",
      title: "Số lỗi in ấn Poisson và Quy đổi 10 trang",
      statement: R`Một phần mềm xử lý văn bản có trung bình $0{,}5$ lỗi chính tả trên mỗi trang in. Giả sử số lỗi chính tả trên mỗi trang tuân theo phân phối Poisson.<br>a) Tính xác suất một trang in không có lỗi chính tả.<br>b) Tính xác suất một trang in có đúng $2$ lỗi chính tả.<br>c) Tính xác suất trong $10$ trang in có tổng cộng $3$ lỗi chính tả.`,
      hint: R`Câu a, b dùng $\lambda = 0{,}5$. Câu c xét $10$ trang in nên tham số mới là $\lambda_{10} = 10 \times 0{,}5 = 5$.`,
      solutionSteps: [
        {
          title: "Bước 1: Câu a và b (trên 1 trang in, λ = 0,5)",
          body: R`Gọi $X \sim P(0{,}5)$ là số lỗi trên $1$ trang in:<br>a) $P(X = 0) = \dfrac{e^{-0{,}5} (0{,}5)^0}{0!} = e^{-0{,}5} \approx 0{,}606531$.<br>b) $P(X = 2) = \dfrac{e^{-0{,}5} (0{,}5)^2}{2!} = \dfrac{1}{8}e^{-0{,}5} \approx 0{,}075816$.`
        },
        {
          title: "Bước 2: Câu c (trên 10 trang in)",
          body: R`Gọi $Y$ là tổng số lỗi trên $10$ trang in. Theo tính chất cộng của phân phối Poisson, $Y \sim P(\lambda_{10} = 10 \cdot 0{,}5 = 5)$:
$$P(Y = 3) = \frac{e^{-5} \cdot 5^3}{3!} = \frac{125}{6}e^{-5} \approx 0{,}140374.$$`
        }
      ],
      finalAnswer: R`a) $\approx 0{,}6065$; b) $\approx 0{,}0758$; c) $\approx 0{,}1404$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.4",
      id: "bt-2-14",
      source: "Bài tập 14 – Chương 2 (tr. 91)",
      title: "Chọn thẻ bài màu từ hộp H(15, 6, 5)",
      statement: R`Trong hộp có $15$ thẻ bài gồm $6$ thẻ màu đỏ và $9$ thẻ màu xanh. Lấy ngẫu nhiên $5$ thẻ.<br>a) Tính xác suất để chọn được $3$ thẻ đỏ.<br>b) Tính xác suất để chọn được nhiều hơn $2$ thẻ đỏ.<br>c) Tính xác suất để số thẻ đỏ không vượt quá $1$.`,
      hint: R`Lấy đồng thời không hoàn lại $5$ thẻ từ $15$ thẻ nên số thẻ đỏ $X \sim H(N=15,\ M=6,\ n=5)$.`,
      solutionSteps: [
        {
          title: "Bước 1: Mô hình Siêu bội H(15, 6, 5)",
          body: R`Gọi $X$ là số thẻ đỏ lấy được. Ta có $X \sim H(15,\ 6,\ 5)$ với $C_{15}^5 = 3003$ và:
$$P(X = k) = \frac{C_6^k C_9^{5-k}}{C_{15}^5}, \quad k = 0, 1, 2, 3, 4, 5.$$`
        },
        {
          title: "Bước 2: Tính xác suất các câu a, b, c",
          body: R`a) $P(X = 3) = \dfrac{C_6^3 C_9^2}{3003} = \dfrac{20 \cdot 36}{3003} = \dfrac{720}{3003} = \dfrac{240}{1001} \approx 0{,}239760$.<br>b) Nhiều hơn $2$ thẻ đỏ ($X > 2 \iff X \in \{3, 4, 5\}$):
$$P(X > 2) = \frac{C_6^3 C_9^2 + C_6^4 C_9^1 + C_6^5 C_9^0}{3003} = \frac{720 + 135 + 6}{3003} = \frac{861}{3003} = \frac{41}{143} \approx 0{,}286713.$$
c) Không vượt quá $1$ thẻ đỏ ($X \le 1 \iff X \in \{0, 1\}$):
$$P(X \le 1) = \frac{C_6^0 C_9^5 + C_6^1 C_9^4}{3003} = \frac{126 + 756}{3003} = \frac{882}{3003} = \frac{42}{143} \approx 0{,}293706.$$`
        }
      ],
      finalAnswer: R`a) $\dfrac{240}{1001} \approx 0{,}2398$; b) $\dfrac{41}{143} \approx 0{,}2867$; c) $\dfrac{42}{143} \approx 0{,}2937$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.4",
      id: "bt-2-15",
      source: "Bài tập 15 – Chương 2 (tr. 92)",
      title: "Kiểm tra linh kiện điện tử H(50, 8, 6)",
      statement: R`Một công ty sản xuất $50$ linh kiện điện tử, trong đó có $8$ linh kiện bị lỗi. Chọn ngẫu nhiên $6$ linh kiện để kiểm tra.<br>a) Tính xác suất để tất cả các linh kiện chọn được đều tốt.<br>b) Tính xác suất để có đúng $2$ linh kiện lỗi trong mẫu kiểm tra.<br>c) Tính xác suất để có ít nhất $1$ linh kiện lỗi.`,
      hint: R`Gọi $X$ là số linh kiện lỗi trong mẫu $6$ linh kiện, $X \sim H(50,\ 8,\ 6)$. Câu c dùng phần bù $1 - P(X=0)$.`,
      solutionSteps: [
        {
          title: "Bước 1: Thiết lập công thức Siêu bội",
          body: R`Trong $50$ linh kiện có $8$ linh kiện lỗi và $42$ linh kiện tốt. Số cách chọn $6$ linh kiện là $C_{50}^6 = 15\,890\,700$.<br>Gọi $X \sim H(50,\ 8,\ 6)$ là số linh kiện lỗi trong mẫu.`
        },
        {
          title: "Bước 2: Tính câu a, b, c",
          body: R`a) Tất cả $6$ linh kiện đều tốt ($X = 0$):
$$P(X = 0) = \frac{C_8^0 C_{42}^6}{C_{50}^6} = \frac{5\,245\,786}{15\,890\,700} = \frac{374\,699}{1\,135\,050} \approx 0{,}330117.$$
b) Đúng $2$ linh kiện lỗi ($X = 2$):
$$P(X = 2) = \frac{C_8^2 C_{42}^4}{C_{50}^6} = \frac{28 \cdot 111\,930}{15\,890\,700} = \frac{1066}{5405} \approx 0{,}197225.$$
c) Có ít nhất $1$ linh kiện lỗi ($X \ge 1$):
$$P(X \ge 1) = 1 - P(X = 0) = \frac{760\,351}{1\,135\,050} \approx 0{,}669883.$$`
        }
      ],
      finalAnswer: R`a) $\approx 0{,}3301$; b) $\approx 0{,}1972$; c) $\approx 0{,}6699$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.5",
      id: "bt-2-16",
      source: "Bài tập 16 – Chương 2 (tr. 95)",
      title: "Xác suất chuẩn tắc N(0, 1) cơ bản",
      statement: R`Cho biến ngẫu nhiên chuẩn tắc $Z \sim N(0, 1)$.<br>a) Tính $P(Z \le 1{,}2)$.<br>b) Tính $P(Z > 0{,}8)$.<br>c) Tính $P(-1 < Z < 1)$.`,
      hint: R`Tra trực tiếp Bảng 3 hàm $\Phi(z) = P(Z \le z)$ và dùng tính chất đối xứng $\Phi(-z) = 1 - \Phi(z)$.`,
      solutionSteps: [
        {
          title: "Tra Bảng 3 và tính từng xác suất",
          body: R`Từ bảng phân phối chuẩn tắc (Bảng 3): $\Phi(1{,}2) \approx 0{,}8849$, $\Phi(0{,}8) \approx 0{,}7881$, $\Phi(1) \approx 0{,}8413$.<br>a) $P(Z \le 1{,}2) = \Phi(1{,}2) \approx 0{,}8849$.<br>b) $P(Z > 0{,}8) = 1 - \Phi(0{,}8) \approx 1 - 0{,}7881 = 0{,}2119$.<br>c) $P(-1 < Z < 1) = \Phi(1) - \Phi(-1) = 2\Phi(1) - 1 \approx 2(0{,}8413) - 1 = 0{,}6827$.`
        }
      ],
      finalAnswer: R`a) $\approx 0{,}8849$; b) $\approx 0{,}2119$; c) $\approx 0{,}6827$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.5",
      id: "bt-2-17",
      source: "Bài tập 17 – Chương 2 (tr. 96)",
      title: "Khoảng xác suất và phân vị chuẩn tắc",
      statement: R`Cho $Z \sim N(0, 1)$.<br>a) Tính $P(|Z| \le 1{,}96)$.<br>b) Tìm $z_0$ sao cho $P(Z \le z_0) = 0{,}975$.<br>c) Tính $P(Z < -2{,}33)$.`,
      hint: R`Nhớ rằng $P(|Z| \le c) = 2\Phi(c) - 1$ và $\Phi(-z) = 1 - \Phi(z)$.`,
      solutionSteps: [
        {
          title: "Tính xác suất và tra ngược bảng chuẩn tắc",
          body: R`Từ Bảng 3: $\Phi(1{,}96) \approx 0{,}9750$, $\Phi(2{,}33) \approx 0{,}9901$.<br>a) $P(|Z| \le 1{,}96) = P(-1{,}96 \le Z \le 1{,}96) = 2\Phi(1{,}96) - 1 \approx 2(0{,}9750) - 1 = 0{,}9500$.<br>b) $P(Z \le z_0) = \Phi(z_0) = 0{,}975 \implies z_0 \approx 1{,}96$.<br>c) $P(Z < -2{,}33) = \Phi(-2{,}33) = 1 - \Phi(2{,}33) \approx 1 - 0{,}9901 = 0{,}0099$.`
        }
      ],
      finalAnswer: R`a) $\approx 0{,}9500$; b) $z_0 \approx 1{,}96$; c) $\approx 0{,}0099$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.5",
      id: "bt-2-19",
      source: "Bài tập 19 – Chương 2 (tr. 96)",
      title: "Khối lượng sản phẩm N(500, 16) và khoảng tin cậy 95%",
      statement: R`Khối lượng của các gói sản phẩm đóng hộp có phân phối chuẩn $X \sim N(500,\ 16)$ (đơn vị gram).<br>a) Tính xác suất một gói có khối lượng từ $496\text{ g}$ đến $504\text{ g}$.<br>b) Tính xác suất một gói có khối lượng lớn hơn $508\text{ g}$.<br>c) Tìm khoảng $[a, b]$ sao cho $P(a \le X \le b) = 0{,}95$ và $a, b$ đối xứng qua trung bình.`,
      hint: R`Phương sai $\sigma^2 = 16 \implies \sigma = 4\text{ g}$. Với khoảng đối xứng $[500 - c,\ 500 + c]$, đưa về $P(|Z| \le c/4) = 0{,}95$.`,
      solutionSteps: [
        {
          title: "Bước 1: Chuẩn hóa và tính câu a, b",
          body: R`Ta có $\mu = 500$, $\sigma = \sqrt{16} = 4$. Đặt $Z = \dfrac{X - 500}{4} \sim N(0, 1)$.<br>a) $P(496 \le X \le 504) = \Phi\!\left(\dfrac{504 - 500}{4}\right) - \Phi\!\left(\dfrac{496 - 500}{4}\right) = \Phi(1) - \Phi(-1) = 2\Phi(1) - 1 \approx 0{,}6827$.<br>b) $P(X > 508) = 1 - \Phi\!\left(\dfrac{508 - 500}{4}\right) = 1 - \Phi(2) \approx 1 - 0{,}9772 = 0{,}0228$ (chính xác $0{,}02275$).`
        },
        {
          title: "Bước 2: Câu c) Tìm khoảng đối xứng [a, b]",
          body: R`Vì $a, b$ đối xứng qua $\mu = 500$, viết $a = 500 - c$, $b = 500 + c$ ($c > 0$). Ta có:
$$P(500 - c \le X \le 500 + c) = P\!\left(|Z| \le \frac{c}{4}\right) = 2\Phi\!\left(\frac{c}{4}\right) - 1 = 0{,}95 \implies \Phi\!\left(\frac{c}{4}\right) = 0{,}975.$$
Tra bảng chuẩn tắc được $\dfrac{c}{4} \approx 1{,}9600 \implies c \approx 7{,}84\text{ g}$.<br>Vậy $[a, b] \approx [492{,}16;\ 507{,}84]\text{ g}$.`
        }
      ],
      finalAnswer: R`a) $\approx 0{,}6827$; b) $\approx 0{,}0228$; c) $[492{,}16;\ 507{,}84]\text{ g}$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.6",
      id: "bt-2-22",
      source: "Bài tập 22 – Chương 2 (tr. 101)",
      title: "Phân phối đều U[-5, 3] và tìm phân vị 75%",
      statement: R`Cho biến ngẫu nhiên $X \sim U[-5,\ 3]$.<br>a) Tìm $F(x)$ và mô tả đồ thị của $F(x)$.<br>b) Tính $P(X \le 0)$ và $P(-2 \le X \le 2)$.<br>c) Tìm $x_0$ sao cho $P(X \le x_0) = 0{,}75$.`,
      hint: R`Độ dài khoảng là $b - a = 3 - (-5) = 8$. Trên $(-5, 3]$, $F(x) = \dfrac{x + 5}{8}$.`,
      solutionSteps: [
        {
          title: "a) Hàm phân phối F(x) và đồ thị",
          body: R`Với $a = -5$, $b = 3$, $b - a = 8$:
$$F(x) = \begin{cases} 0, & x \le -5 \\ \frac{x + 5}{8}, & -5 < x \le 3 \\ 1, & x > 3. \end{cases}$$
Đồ thị $F(x)$ bằng $0$ với $x \le -5$, tăng tuyến tính từ $(-5, 0)$ lên $(3, 1)$, và bằng $1$ với $x > 3$.`
        },
        {
          title: "b) Tính xác suất và c) Tìm x₀",
          body: R`b) $P(X \le 0) = F(0) = \dfrac{0 + 5}{8} = \dfrac{5}{8} = 0{,}625$.<br>$P(-2 \le X \le 2) = \dfrac{2 - (-2)}{8} = \dfrac{4}{8} = 0{,}5$.<br>c) $P(X \le x_0) = F(x_0) = 0{,}75 \implies \dfrac{x_0 + 5}{8} = 0{,}75 \implies x_0 + 5 = 6 \implies x_0 = 1$.`
        }
      ],
      finalAnswer: R`b) $P(X \le 0) = \dfrac{5}{8}$, $P(-2 \le X \le 2) = \dfrac{1}{2}$; c) $x_0 = 1$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.6",
      id: "bt-2-23",
      source: "Bài tập 23 – Chương 2 (tr. 101)",
      title: "Thời gian chạy máy tính U[4, 10]",
      statement: R`Thời gian (giờ) một máy tính chạy trước khi cần khởi động lại là biến ngẫu nhiên $X \sim U[4,\ 10]$.<br>a) Viết hàm mật độ và hàm phân phối của $X$.<br>b) Xác suất để máy chạy liên tục quá $8$ giờ là bao nhiêu?<br>c) Tính $E[X]$ và $D[X]$.<br>d) Tìm khoảng thời gian $[c, d]$ sao cho xác suất hoạt động trong khoảng này bằng $0{,}5$ và $c$ nhỏ nhất có thể.`,
      hint: R`Câu d: Để $P(c \le X \le d) = 0{,}5$ với $[c, d] \subset [4, 10]$, cần $\dfrac{d - c}{6} = 0{,}5 \implies d - c = 3$. Muốn $c$ nhỏ nhất thì chọn ngay đầu mút trái $c = 4$.`,
      solutionSteps: [
        {
          title: "a) Hàm mật độ và hàm phân phối",
          body: R`Với $a = 4$, $b = 10$, độ dài $b - a = 6$:
$$p(x) = \begin{cases} \frac{1}{6}, & 4 \le x \le 10 \\ 0, & \text{ngược lại,} \end{cases} \qquad F(x) = \begin{cases} 0, & x \le 4 \\ \frac{x - 4}{6}, & 4 < x \le 10 \\ 1, & x > 10. \end{cases}$$`
        },
        {
          title: "b) P(X > 8), c) E[X], D[X] và d) Khoảng [c, d]",
          body: R`b) $P(X > 8) = \dfrac{10 - 8}{10 - 4} = \dfrac{2}{6} = \dfrac{1}{3} \approx 0{,}3333$.<br>c) $E[X] = \dfrac{4 + 10}{2} = 7$ (giờ), $D[X] = \dfrac{(10 - 4)^2}{12} = \dfrac{36}{12} = 3$.<br>d) Ta cần $[c, d] \subset [4, 10]$ sao cho $P(c \le X \le d) = \dfrac{d - c}{6} = 0{,}5 \iff d - c = 3$. Vì $c \ge 4$, giá trị nhỏ nhất của $c$ là $c = 4$, suy ra $d = 7$. Khoảng cần tìm là $[4,\ 7]$.`
        }
      ],
      finalAnswer: R`b) $\dfrac{1}{3}$; c) $E[X] = 7$, $D[X] = 3$; d) $[4,\ 7]$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.6",
      id: "bt-2-24",
      source: "Bài tập 24 – Chương 2 (tr. 104)",
      title: "Tuổi thọ máy bơm nước Exp(θ = 5)",
      statement: R`Một máy bơm nước có tuổi thọ (năm) là biến ngẫu nhiên $X \sim \text{Exp}(\theta = 5)$.<br>a) Tính $P(X > 3)$.<br>b) Tính $P(2 < X < 6)$.<br>c) Tính kỳ vọng $E[X]$ và phương sai $D[X]$.`,
      hint: R`Theo quy ước giáo trình: $F(x) = 1 - e^{-x/\theta}$ với $\theta = 5$, suy ra $P(X > x) = e^{-x/5}$ ($x > 0$).`,
      solutionSteps: [
        {
          title: "Áp dụng công thức phân phối mũ Exp(θ = 5)",
          body: R`Với $\theta = 5$: $F(x) = 1 - e^{-x/5}$ ($x > 0$).<br>a) $P(X > 3) = 1 - F(3) = e^{-3/5} = e^{-0{,}6} \approx 0{,}548812$.<br>b) $P(2 < X < 6) = F(6) - F(2) = e^{-2/5} - e^{-6/5} = e^{-0{,}4} - e^{-1{,}2} \approx 0{,}670320 - 0{,}301194 = 0{,}369126$.<br>c) $E[X] = \theta = 5$ (năm), $D[X] = \theta^2 = 25$.`
        }
      ],
      finalAnswer: R`a) $\approx 0{,}5488$; b) $\approx 0{,}3691$; c) $E[X] = 5$, $D[X] = 25$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.6",
      id: "bt-2-26",
      source: "Bài tập 26 – Chương 2 (tr. 104)",
      title: "Thiết bị điện tử Exp(θ = 10)",
      statement: R`Thời gian làm việc liên tục của một thiết bị điện tử (giờ) tuân theo phân phối mũ $X \sim \text{Exp}(\theta = 10)$.<br>a) Tính xác suất thiết bị hoạt động ít nhất $8$ giờ.<br>b) Tính xác suất thiết bị hoạt động từ $4$ đến $12$ giờ.<br>c) Tính kỳ vọng $E[X]$ và phương sai $D[X]$.`,
      hint: R`Với $\theta = 10$: $P(X \ge x) = e^{-x/10}$ và $E[X] = 10$, $D[X] = 100$.`,
      solutionSteps: [
        {
          title: "Tính xác suất và các số đặc trưng",
          body: R`Với $\theta = 10$, $F(x) = 1 - e^{-x/10}$ ($x > 0$).<br>a) $P(X \ge 8) = e^{-8/10} = e^{-0{,}8} \approx 0{,}449329$.<br>b) $P(4 \le X \le 12) = F(12) - F(4) = e^{-0{,}4} - e^{-1{,}2} \approx 0{,}670320 - 0{,}301194 = 0{,}369126$.<br>c) $E[X] = \theta = 10$ (giờ), $D[X] = \theta^2 = 100$.`
        }
      ],
      finalAnswer: R`a) $\approx 0{,}4493$; b) $\approx 0{,}3691$; c) $E[X] = 10$, $D[X] = 100$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.6",
      id: "bt-2-27",
      source: "Bài tập 27 – Chương 2 (tr. 108)",
      title: "Phân phối Khi bình phương χ²(5)",
      statement: R`Giả sử $Y \sim \chi^2_5$.<br>a) Viết hàm mật độ $f_Y(y)$.<br>b) Tính $P(Y > 6)$.<br>c) Tính $E[Y]$ và $D[Y]$.`,
      hint: R`Với $n = 5$: $f_Y(y) = \dfrac{1}{2^{5/2}\Gamma(5/2)} y^{3/2} e^{-y/2}$ ($y > 0$), và $\Gamma(5/2) = \dfrac{3}{4}\sqrt{\pi}$.`,
      solutionSteps: [
        {
          title: "a) Hàm mật độ, b) Xác suất và c) Đặc trưng",
          body: R`a) Thay $n = 5$ vào công thức mật độ $\chi^2_n$: vì $\Gamma(5/2) = \frac{3}{2}\cdot\frac{1}{2}\Gamma(1/2) = \frac{3\sqrt{\pi}}{4}$ nên $2^{5/2}\Gamma(5/2) = 4\sqrt{2}\cdot\frac{3\sqrt{\pi}}{4} = 3\sqrt{2\pi}$:
$$f_Y(y) = \begin{cases} \dfrac{1}{3\sqrt{2\pi}} y^{3/2} e^{-y/2}, & y > 0 \\ 0, & y \le 0. \end{cases}$$
b) $P(Y > 6) = 1 - F_Y(6) = \int_6^{+\infty} f_Y(y)\,dy \approx 0{,}306219$ (trong Bảng 5: nằm giữa $P(Y > 4{,}3515) = 0{,}50$ và $P(Y > 9{,}2364) = 0{,}10$).<br>c) $E[Y] = n = 5$, $D[Y] = 2n = 10$.`
        }
      ],
      finalAnswer: R`a) $f_Y(y) = \dfrac{1}{3\sqrt{2\pi}} y^{3/2}e^{-y/2}$ ($y>0$); b) $\approx 0{,}3062$; c) $E[Y]=5$, $D[Y]=10$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.6",
      id: "bt-2-28",
      source: "Bài tập 28 – Chương 2 (tr. 108)",
      title: "Kiểm định phương sai mẫu với χ²(7)",
      statement: R`Một nhà sản xuất nói rằng phương sai chiều dài của sản phẩm là $\sigma^2 = 2\text{ cm}^2$. Lấy ngẫu nhiên $n = 8$ sản phẩm. Tổng bình phương chuẩn hóa là $Y = \dfrac{\sum_{i=1}^{8} (X_i - \bar{X})^2}{\sigma^2}$.<br>a) Xác định phân phối của $Y$.<br>b) Tính xác suất $P(Y > 10)$.<br>c) Tính kỳ vọng và phương sai của $Y$.`,
      hint: R`Khi mẫu kích thước $n$ lấy từ tổng thể chuẩn, tổng bình phương độ lệch so với trung bình mẫu $\bar{X}$ chia cho $\sigma^2$ tuân theo $\chi^2_{n-1}$ (mất $1$ bậc tự do do ước lượng $\mu$ bằng $\bar{X}$).`,
      solutionSteps: [
        {
          title: "Xác định bậc tự do và tính các đại lượng",
          body: R`a) Với $n = 8$ quan sát, vì thay $\mu$ bởi $\bar{X}$ nên $Y = \dfrac{\sum_{i=1}^8 (X_i - \bar{X})^2}{\sigma^2} \sim \chi^2_{n-1} = \chi^2_7$.<br>b) $P(Y > 10) = 1 - F_{\chi^2_7}(10) \approx 0{,}188573$ (tra Bảng 5 hàng $n=7$: giá trị $10$ nằm giữa $6{,}3458$ ứng với $\alpha=0{,}50$ và $12{,}0170$ ứng với $\alpha=0{,}10$).<br>c) $E[Y] = 7$, $D[Y] = 2 \cdot 7 = 14$.`
        }
      ],
      finalAnswer: R`a) $Y \sim \chi^2_7$; b) $\approx 0{,}1886$; c) $E[Y] = 7$, $D[Y] = 14$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.6",
      id: "bt-2-29",
      source: "Bài tập 29 – Chương 2 (tr. 109)",
      title: "Hàm tích phân và phân vị 95% của χ²(10)",
      statement: R`Giả sử $Y \sim \chi^2_{10}$ là tổng bình phương của $10$ biến ngẫu nhiên chuẩn $N(0, 1)$ độc lập.<br>a) Viết công thức hàm phân phối $F_Y(y)$ dưới dạng tích phân.<br>b) Tính xác suất $P(8 < Y < 15)$.<br>c) Tìm giá trị $y_0$ sao cho $P(Y \le y_0) = 0{,}95$.`,
      hint: R`Với $n = 10$: $2^5 \Gamma(5) = 32 \cdot 4! = 768$. Câu c) $P(Y \le y_0) = 0{,}95 \iff P(Y > y_0) = 0{,}05$, tra Bảng 5 ở $n = 10, \alpha = 0{,}05$.`,
      solutionSteps: [
        {
          title: "a) Hàm phân phối dạng tích phân",
          body: R`Với $n = 10$, ta có $2^{10/2}\Gamma(10/2) = 2^5 \cdot 4! = 32 \cdot 24 = 768$. Do đó:
$$F_Y(y) = \begin{cases} 0, & y \le 0 \\ \displaystyle\int_0^y \frac{1}{768} t^4 e^{-t/2}\,dt, & y > 0. \end{cases}$$`
        },
        {
          title: "b) Xác suất P(8 < Y < 15) và c) Phân vị y₀",
          body: R`b) $P(8 < Y < 15) = F_Y(15) - F_Y(8) \approx 0{,}867938 - 0{,}371163 = 0{,}496775$.<br>c) $P(Y \le y_0) = 0{,}95 \iff P(Y > y_0) = 0{,}05$. Tra Bảng 5 tại $n = 10$, $\alpha = 0{,}05$:
$$y_0 = \chi^2_{0{,}05}(10) \approx 18{,}3070.$$`
        }
      ],
      finalAnswer: R`b) $\approx 0{,}4968$; c) $y_0 \approx 18{,}3070$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.6",
      id: "bt-2-30",
      source: "Bài tập 30 – Chương 2 (tr. 111)",
      title: "Phân phối Student t(4)",
      statement: R`Giả sử $T \sim t(4)$.<br>a) Viết hàm mật độ $f_T(t)$.<br>b) Tính $P(T > 1{,}5)$.<br>c) Tính $E[T]$ và $D[T]$.`,
      hint: R`Với $n = 4$: $\Gamma(5/2) = \dfrac{3\sqrt{\pi}}{4}$, $\Gamma(2) = 1$. Công thức phương sai Student là $\dfrac{n}{n-2}$ ($n > 2$).`,
      solutionSteps: [
        {
          title: "a) Hàm mật độ, b) Xác suất và c) Đặc trưng",
          body: R`a) Thay $n = 4$ vào công thức mật độ $t(n)$:
$$f_T(t) = \frac{\Gamma(5/2)}{\sqrt{4\pi}\,\Gamma(2)}\left(1 + \frac{t^2}{4}\right)^{-5/2} = \frac{\frac{3\sqrt{\pi}}{4}}{2\sqrt{\pi}\cdot 1}\left(1 + \frac{t^2}{4}\right)^{-5/2} = \frac{3}{8}\left(1 + \frac{t^2}{4}\right)^{-5/2}, \quad t \in \mathbb{R}.$$
b) $P(T > 1{,}5) = 1 - F_T(1{,}5) \approx 0{,}104000$ (gần giá trị bảng $t(4;\ 0{,}10) = 1{,}533$).<br>c) Vì $n = 4 > 2$: $E[T] = 0$, $D[T] = \dfrac{4}{4 - 2} = 2$.`
        }
      ],
      finalAnswer: R`a) $f_T(t) = \dfrac{3}{8}\left(1+\dfrac{t^2}{4}\right)^{-5/2}$; b) $\approx 0{,}1040$; c) $E[T] = 0$, $D[T] = 2$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.6",
      id: "bt-2-31",
      source: "Bài tập 31 – Chương 2 (tr. 111)",
      title: "Xác suất trong khoảng và phân vị của t(6)",
      statement: R`Giả sử $T \sim t(6)$.<br>a) Viết công thức hàm phân phối $F_T(t)$ dưới dạng tích phân.<br>b) Tính xác suất $P(-1 < T < 2)$.<br>c) Tìm giá trị $t_0$ sao cho $P(T \le t_0) = 0{,}975$.`,
      hint: R`Với $n = 6$: $\Gamma(7/2) = \dfrac{15\sqrt{\pi}}{8}$, $\Gamma(3) = 2$. Câu c) $P(T \le t_0) = 0{,}975 \iff P(T > t_0) = 0{,}025$.`,
      solutionSteps: [
        {
          title: "a) Hàm phân phối dạng tích phân",
          body: R`Với $n = 6$, hệ số chuẩn hóa của $f_T(u)$ là $\dfrac{\Gamma(7/2)}{\sqrt{6\pi}\,\Gamma(3)} = \dfrac{\frac{15\sqrt{\pi}}{8}}{2\sqrt{6\pi}} = \dfrac{15}{16\sqrt{6}}$:
$$F_T(t) = \int_{-\infty}^{t} \frac{15}{16\sqrt{6}} \left(1 + \frac{u^2}{6}\right)^{-7/2}\,du.$$`
        },
        {
          title: "b) Xác suất P(-1 < T < 2) và c) Phân vị t₀",
          body: R`b) $P(-1 < T < 2) = F_T(2) - F_T(-1) \approx 0{,}953787 - 0{,}177959 = 0{,}775828$.<br>c) $P(T \le t_0) = 0{,}975 \iff P(T > t_0) = 0{,}025$. Tra Bảng 4 ở hàng $n = 6$, cột $\alpha = 0{,}025$:
$$t_0 = t(6;\ 0{,}025) \approx 2{,}4469 \quad (\text{bảng tra: } 2{,}447).$$`
        }
      ],
      finalAnswer: R`b) $\approx 0{,}7758$; c) $t_0 \approx 2{,}447$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.6",
      id: "bt-2-32",
      source: "Bài tập 32 – Chương 2 (tr. 111)",
      title: "Kiểm định trung bình mẫu với Student t(9)",
      statement: R`Một mẫu ngẫu nhiên gồm $n = 10$ quan sát có trung bình $\bar{X}$ và phương sai mẫu $S^2$. Biết dân số chuẩn $N(\mu, \sigma^2)$ nhưng $\sigma^2$ chưa biết. Biến ngẫu nhiên $T = \dfrac{\bar{X} - \mu_0}{S/\sqrt{n}}$ có phân phối t-Student với $n - 1 = 9$ bậc tự do.<br>a) Xác định phân phối của $T$.<br>b) Tính xác suất $P(T > 2)$.<br>c) Tìm giá trị $t_\alpha$ sao cho $P(T > t_\alpha) = 0{,}05$.`,
      hint: R`Với $n = 10$, bậc tự do là $n - 1 = 9$. Tra Bảng 4 hàng $9$, cột $\alpha = 0{,}05$.`,
      solutionSteps: [
        {
          title: "Xác định phân phối, xác suất và giá trị tới hạn",
          body: R`a) $T$ có phân phối Student với $n - 1 = 9$ bậc tự do, ký hiệu $T \sim t(9)$.<br>b) $P(T > 2) = 1 - F_{t(9)}(2) \approx 0{,}038276$ (trong Bảng 4 hàng $9$: $2$ nằm giữa $t(9;\ 0{,}05) = 1{,}833$ và $t(9;\ 0{,}025) = 2{,}262$).<br>c) Tra Bảng 4 hàng $9$, cột $\alpha = 0{,}05$: $P(T > t_\alpha) = 0{,}05 \implies t_\alpha = t(9;\ 0{,}05) \approx 1{,}8331$ (bảng tra: $1{,}833$).`
        }
      ],
      finalAnswer: R`a) $T \sim t(9)$; b) $\approx 0{,}0383$; c) $t_\alpha \approx 1{,}833$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.5",
      id: "bt-2-34",
      source: "Bài tập 34 – Chương 2 (tr. 118)",
      title: "Chiều cao học sinh lớp 10 và tiền thưởng trung bình",
      statement: R`Chiều cao trung bình của học sinh lớp $10$ là $165\text{ cm}$, độ lệch chuẩn $7\text{ cm}$ (phân phối chuẩn). Học sinh đạt chuẩn thể lực nếu cao ít nhất $155\text{ cm}$. Một lớp có $30$ học sinh.<br>a) Tính tỷ lệ học sinh đạt chuẩn.<br>b) Nếu học sinh đạt chuẩn được thưởng $50.000\text{ đồng}$, ngược lại bị trừ $10.000\text{ đồng}$, tính tiền thưởng trung bình cho lớp.`,
      hint: R`Gọi $X \sim N(165;\ 7^2)$, chuẩn hóa $Z = \dfrac{X - 165}{7}$. Gọi $Y$ là tiền thưởng mỗi học sinh rồi nhân $30$.`,
      solutionSteps: [
        {
          title: "a) Tỷ lệ học sinh đạt chuẩn (X >= 155)",
          body: R`Gọi $X$ là chiều cao của học sinh (cm), $X \sim N(165;\ 7^2)$. Tỷ lệ đạt chuẩn là:
$$p = P(X \ge 155) = P\!\left(Z \ge \frac{155 - 165}{7}\right) = P\!\left(Z \ge -\frac{10}{7}\right) = \Phi\!\left(\frac{10}{7}\right) \approx \Phi(1{,}4286).$$
- Tính chính xác: $p \approx 0{,}923436$ ($92{,}34\%$).<br>- Nếu làm tròn $10/7 \approx 1{,}43$ theo Bảng 3: $\Phi(1{,}43) = 0{,}9236$ ($92{,}36\%$).`
        },
        {
          title: "b) Tiền thưởng trung bình cho 1 học sinh và cho cả lớp",
          body: R`Gọi $Y$ (đồng) là tiền thưởng của một học sinh: $Y = 50.000$ với xác suất $p$, và $Y = -10.000$ với xác suất $1 - p$.<br>Tiền thưởng trung bình cho $1$ học sinh:
$$E[Y] = 50.000p - 10.000(1 - p) = 60.000p - 10.000.$$
- Với $p \approx 0{,}923436$: $E[Y] \approx 45.406{,}18\text{ đồng} \implies$ cả lớp $30$ học sinh: $30 E[Y] \approx 1.362.185\text{ đồng}$.<br>- Nếu dùng $p = 0{,}9236$ (tra bảng $\Phi(1{,}43)$): $E[Y] = 45.416\text{ đồng} \implies$ cả lớp: $30 \cdot 45.416 = 1.362.480\text{ đồng}$.`
        }
      ],
      finalAnswer: R`a) $\approx 92{,}34\%$ (tra bảng $92{,}36\%$); b) $\approx 1.362.185\text{ đồng}$ (theo bảng: $1.362.480\text{ đồng}$).`
    },
    {
      chapterId: 2,
      problemTypeId: "2.5",
      id: "bt-2-35",
      source: "Bài tập 35 – Chương 2 (tr. 118)",
      title: "Lợi nhuận hàng tháng của dự án N(120, 30²)",
      statement: R`Một dự án có lợi nhuận trung bình hàng tháng là $120\text{ triệu đồng}$, độ lệch chuẩn $30\text{ triệu đồng}$, phân phối chuẩn.<br>a) Tính xác suất lợi nhuận vượt quá $150\text{ triệu đồng}$.<br>b) Tính xác suất lợi nhuận từ $100$ đến $160\text{ triệu đồng}$.`,
      hint: R`Đặt $X \sim N(120;\ 30^2)$ và chuẩn hóa $Z = \dfrac{X - 120}{30} \sim N(0, 1)$.`,
      solutionSteps: [
        {
          title: "Chuẩn hóa và tính xác suất",
          body: R`Gọi $X$ (triệu đồng) là lợi nhuận hàng tháng, $X \sim N(120;\ 30^2)$.<br>a) Lợi nhuận vượt quá $150\text{ triệu đồng}$:
$$P(X > 150) = 1 - \Phi\!\left(\frac{150 - 120}{30}\right) = 1 - \Phi(1) \approx 1 - 0{,}841345 = 0{,}158655.$$
b) Lợi nhuận từ $100$ đến $160\text{ triệu đồng}$:
$$P(100 \le X \le 160) = \Phi\!\left(\frac{160 - 120}{30}\right) - \Phi\!\left(\frac{100 - 120}{30}\right) = \Phi\!\left(\frac{4}{3}\right) - \Phi\!\left(-\frac{2}{3}\right).$$
- Tính chính xác: $\Phi(1{,}3333) - (1 - \Phi(0{,}6667)) \approx 0{,}908789 - 0{,}252493 = 0{,}656296$.<br>- Nếu làm tròn theo Bảng 3 ($z_1 \approx 1{,}33$, $z_2 \approx -0{,}67$): $\Phi(1{,}33) + \Phi(0{,}67) - 1 \approx 0{,}9082 + 0{,}7486 - 1 = 0{,}6568$.`
        }
      ],
      finalAnswer: R`a) $\approx 0{,}1587$; b) $\approx 0{,}6563$ (tra bảng làm tròn: $0{,}6568$).`
    },
    {
      chapterId: 2,
      problemTypeId: "2.6",
      id: "bt-2-36",
      source: "Bài tập 36 – Chương 2 (tr. 118)",
      title: "Kiểm tra tờ khai thuế (Siêu bội và Xấp xỉ Chuẩn)",
      statement: R`Tỷ lệ tờ khai sai là $0{,}25$. Chọn ngẫu nhiên $8$ tờ khai từ $100$ tờ.<br>a) Tính xác suất có hơn $2$ tờ sai trong mẫu, phải kiểm tra lại toàn bộ.<br>b) Nếu chọn $20$ tờ từ $400$ tờ, tìm số tờ sai tối thiểu để xác suất kiểm tra lại toàn bộ là $0{,}3$.`,
      hint: R`Tham khảo Ví dụ 2.3.22 (tr. 115–116): xấp xỉ siêu bội $H(N, M, n)$ bằng nhị thức $B(n, 0{,}25)$ rồi sang chuẩn $N(np, npq)$. Lưu ý ở câu a với $n = 8$ khá nhỏ, nên đối chiếu cả giá trị chính xác của siêu bội / nhị thức.`,
      solutionSteps: [
        {
          title: "a) Chọn 8 tờ từ 100 tờ (có hơn 2 tờ sai)",
          body: R`Gọi $X$ là số tờ khai sai trong $8$ tờ chọn từ $100$ tờ ($25$ tờ sai). Mô hình đúng là $X \sim H(100,\ 25,\ 8)$, xấp xỉ tốt bằng nhị thức $B(8;\ 0{,}25)$:<br>- Theo siêu bội chính xác: $P(X > 2) = 1 - P(X \le 2) \approx 0{,}318066$.<br>- Theo nhị thức $B(8;\ 0{,}25)$: $P(X > 2) = 1 - \sum_{k=0}^2 C_8^k (0{,}25)^k (0{,}75)^{8-k} \approx 1 - 0{,}678543 = 0{,}321457$.<br>- Nếu dùng tiếp xấp xỉ chuẩn $N(\mu = 2,\ \sigma^2 = 1{,}5)$ ($\sigma = \sqrt{1{,}5} \approx 1{,}2247$) với hiệu chỉnh liên tục ($X > 2 \iff X \ge 3 \approx X_{\text{chuẩn}} \ge 2{,}5$):
$$P(X \ge 3) \approx 1 - \Phi\!\left(\frac{2{,}5 - 2}{\sqrt{1{,}5}}\right) \approx 1 - \Phi(0{,}4082) \approx 0{,}3415.$$
(Không hiệu chỉnh liên tục tại $2$ cho $0{,}5000$ do $n=8$ nhỏ, $np = 2 < 5$, nên dùng kết quả nhị thức $0{,}3215$ hoặc siêu bội $0{,}3181$.)`
        },
        {
          title: "b) Chọn 20 tờ từ 400 tờ — Tìm số tờ sai tối thiểu a",
          body: R`Gọi $Y \sim H(400,\ 100,\ 20) \approx B(20;\ 0{,}25)$. Xấp xỉ chuẩn với $\mu = 20\cdot 0{,}25 = 5$, $\sigma = \sqrt{20\cdot 0{,}25\cdot 0{,}75} = \sqrt{3{,}75} \approx 1{,}9365$.<br>Gọi $a$ là số tờ sai tối thiểu để kiểm tra lại toàn bộ ($Y \ge a$). Theo công thức sách (không hiệu chỉnh liên tục):
$$P(Y \ge a) \approx 1 - \Phi\!\left(\frac{a - 5}{1{,}9365}\right) = 0{,}3 \implies \Phi\!\left(\frac{a - 5}{1{,}9365}\right) = 0{,}7.$$
Tra Bảng 3: $\Phi(0{,}5244) \approx 0{,}7 \implies \dfrac{a - 5}{1{,}9365} \approx 0{,}5244 \implies a \approx 5 + 1{,}0155 = 6{,}02 \implies a = 6$.<br>(Đối chiếu nhị thức chính xác: $P(Y \ge 6) \approx 0{,}3828$, $P(Y \ge 7) \approx 0{,}2142$; nếu có hiệu chỉnh liên tục $a - 0{,}5 \approx 6{,}02 \implies a \approx 6{,}52$, chọn $6$ hoặc $7$ tùy yêu cầu bảo thủ.)`
        }
      ],
      finalAnswer: R`a) Siêu bội: $\approx 0{,}3181$, Nhị thức: $\approx 0{,}3215$ (chuẩn có hiệu chỉnh: $\approx 0{,}3415$); b) $a = 6$ tờ khai sai.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.5",
      id: "bt-2-37",
      source: "Bài tập 37 – Chương 2 (tr. 118)",
      title: "Lựa chọn phương án đầu tư tối ưu theo xác suất",
      statement: R`Một ngân hàng có hai phương án đầu tư với lợi nhuận trung bình và độ lệch chuẩn như sau (triệu đồng/tháng):<br>Phương án I: $\mu = 100,\ \sigma = 20$; Phương án II: $\mu = 130,\ \sigma = 35$.<br>Để phát triển liên doanh, lợi nhuận tối thiểu phải đạt $80\text{ triệu đồng/tháng}$.<br>a) Tính xác suất mỗi phương án đạt tối thiểu.<br>b) Dựa vào xác suất, chọn phương án tối ưu.`,
      hint: R`Gọi $X_1 \sim N(100;\ 20^2)$ và $X_2 \sim N(130;\ 35^2)$, tính $P(X_1 \ge 80)$ và $P(X_2 \ge 80)$ rồi so sánh.`,
      solutionSteps: [
        {
          title: "a) Xác suất đạt ngưỡng tối thiểu 80 triệu của từng phương án",
          body: R`- Phương án I ($X_1 \sim N(100;\ 20^2)$):
$$P(X_1 \ge 80) = 1 - \Phi\!\left(\frac{80 - 100}{20}\right) = 1 - \Phi(-1) = \Phi(1) \approx 0{,}841345\ (84{,}13\%).$$
- Phương án II ($X_2 \sim N(130;\ 35^2)$):
$$P(X_2 \ge 80) = 1 - \Phi\!\left(\frac{80 - 130}{35}\right) = 1 - \Phi\!\left(-\frac{10}{7}\right) = \Phi\!\left(\frac{10}{7}\right) \approx \Phi(1{,}4286) \approx 0{,}923436\ (92{,}34\%).$$
(Nếu làm tròn $10/7 \approx 1{,}43$ theo Bảng 3: $\Phi(1{,}43) = 0{,}9236$.)`
        },
        {
          title: "b) So sánh và kết luận",
          body: R`Vì $P(X_2 \ge 80) \approx 92{,}34\% > P(X_1 \ge 80) \approx 84{,}13\%$, nên chọn **Phương án II** để có xác suất đạt lợi nhuận tối thiểu cao hơn.`
        }
      ],
      finalAnswer: R`a) Phương án I: $\approx 0{,}8413$, Phương án II: $\approx 0{,}9234$; b) Chọn **Phương án II**.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.3",
      id: "bt-2-38",
      source: "Bài tập 38 – Chương 2 (tr. 119)",
      title: "Rút bi không hoàn lại và hàm điểm thưởng Y = 4X + 24",
      statement: R`Một hộp chứa $12$ viên bi màu đỏ và $8$ viên bi màu xanh. Chọn ngẫu nhiên ra $4$ viên bi (không hoàn lại).<br>a) Gọi $X$ là số viên bi đỏ được chọn. Hãy xác định phân phối xác suất của $X$.<br>b) Giả sử mỗi viên bi đỏ tương ứng $10$ điểm thưởng và mỗi viên bi xanh tương ứng $6$ điểm thưởng. Gọi $Y$ là tổng số điểm thưởng nhận được từ $4$ viên bi rút ra. Hãy xác định phân phối xác suất của $Y$.`,
      hint: R`Câu a: $X \sim H(20,\ 12,\ 4)$. Câu b: Vì tổng số bi rút ra là $4$ nên số bi xanh là $4 - X$, suy ra $Y = 10X + 6(4 - X) = 4X + 24$.`,
      solutionSteps: [
        {
          title: "a) Phân phối xác suất của X ~ H(20, 12, 4)",
          body: R`Tổng số cách chọn $4$ viên bi từ $20$ viên là $C_{20}^4 = 4845$. Số bi đỏ $X \in \{0, 1, 2, 3, 4\}$ tuân theo phân phối siêu bội $P(X = k) = \dfrac{C_{12}^k C_8^{4-k}}{4845}$:<br>- $P(X=0) = \dfrac{1 \cdot 70}{4845} = \dfrac{14}{969} \approx 0{,}0144$.<br>- $P(X=1) = \dfrac{12 \cdot 56}{4845} = \dfrac{224}{1615} \approx 0{,}1387$.<br>- $P(X=2) = \dfrac{66 \cdot 28}{4845} = \dfrac{616}{1615} \approx 0{,}3814$.<br>- $P(X=3) = \dfrac{220 \cdot 8}{4845} = \dfrac{352}{969} \approx 0{,}3633$.<br>- $P(X=4) = \dfrac{495 \cdot 1}{4845} = \dfrac{33}{323} \approx 0{,}1022$.`
        },
        {
          title: "b) Phân phối xác suất của Y = 4X + 24",
          body: R`Vì số bi xanh rút ra là $4 - X$, tổng số điểm thưởng là:
$$Y = 10X + 6(4 - X) = 4X + 24.$$
Ánh xạ $X \mapsto 4X + 24$ là song ánh, nên $P(Y = 4k + 24) = P(X = k)$:<br><table class="data-table center"><tr><th>$X$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td></tr><tr><th>$Y$</th><td>$24$</td><td>$28$</td><td>$32$</td><td>$36$</td><td>$40$</td></tr><tr><th>$P$</th><td>$14/969$</td><td>$224/1615$</td><td>$616/1615$</td><td>$352/969$</td><td>$33/323$</td></tr></table>`
        }
      ],
      finalAnswer: R`$Y = 4X + 24$ nhận các giá trị $24, 28, 32, 36, 40$ với xác suất tương ứng $\dfrac{14}{969},\ \dfrac{224}{1615},\ \dfrac{616}{1615},\ \dfrac{352}{969},\ \dfrac{33}{323}$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.3",
      id: "bt-2-39",
      source: "Bài tập 39 – Chương 2 (tr. 119)",
      title: "Rút thẻ đỏ xanh và hàm điểm Y = 24 - 3X",
      statement: R`Một túi chứa $10$ tấm thẻ đỏ và $6$ tấm thẻ xanh. Chọn ngẫu nhiên ra $3$ tấm thẻ.<br>a) Gọi $X$ là số thẻ đỏ. Tìm phân phối xác suất của $X$.<br>b) Giả sử rút mỗi tấm thẻ đỏ được $5$ điểm và mỗi tấm thẻ xanh được $8$ điểm. Gọi $Y$ là số điểm tổng cộng trên $3$ thẻ rút ra. Tìm phân phối xác suất của $Y$.`,
      hint: R`$X \sim H(16,\ 10,\ 3)$ và $Y = 5X + 8(3 - X) = 24 - 3X$ (lưu ý sắp xếp giá trị của $Y$ tăng dần từ $15$ đến $24$).`,
      solutionSteps: [
        {
          title: "a) Phân phối xác suất của X ~ H(16, 10, 3)",
          body: R`Tổng số cách chọn $3$ thẻ từ $16$ thẻ là $C_{16}^3 = 560$. Ta có $P(X = k) = \dfrac{C_{10}^k C_6^{3-k}}{560}$ với $k \in \{0, 1, 2, 3\}$:<br>- $P(X=0) = \dfrac{1 \cdot 20}{560} = \dfrac{1}{28} \approx 0{,}0357$.<br>- $P(X=1) = \dfrac{10 \cdot 15}{560} = \dfrac{15}{56} \approx 0{,}2679$.<br>- $P(X=2) = \dfrac{45 \cdot 6}{560} = \dfrac{27}{56} \approx 0{,}4821$.<br>- $P(X=3) = \dfrac{120 \cdot 1}{560} = \dfrac{3}{14} \approx 0{,}2143$.`
        },
        {
          title: "b) Phân phối xác suất của Y = 24 - 3X",
          body: R`Số thẻ xanh là $3 - X$, nên tổng điểm trên $3$ thẻ là:
$$Y = 5X + 8(3 - X) = 24 - 3X.$$
Sắp xếp các giá trị của $Y$ theo thứ tự tăng dần (tương ứng $X = 3, 2, 1, 0$):<br><table class="data-table center"><tr><th>$Y$</th><td>$15$</td><td>$18$</td><td>$21$</td><td>$24$</td></tr><tr><th>$P$</th><td>$3/14$</td><td>$27/56$</td><td>$15/56$</td><td>$1/28$</td></tr></table>`
        }
      ],
      finalAnswer: R`$Y = 24 - 3X$ nhận các giá trị $15, 18, 21, 24$ với xác suất lần lượt $\dfrac{3}{14},\ \dfrac{27}{56},\ \dfrac{15}{56},\ \dfrac{1}{28}$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.1",
      id: "bt-2-40",
      source: "Bài tập 40 – Chương 2 (tr. 119)",
      title: "Tổng số chấm hai con xúc xắc công bằng",
      statement: R`Hai con xúc xắc công bằng (mỗi con có $6$ mặt đánh số từ $1$ đến $6$) được gieo đồng thời. Gọi $Y$ là tổng số chấm xuất hiện ở mặt trên của hai con xúc xắc.<br>a) Hãy lập bảng phân phối xác suất của biến ngẫu nhiên $Y$.<br>b) Viết hàm phân phối (hàm tích lũy) $F_Y(y)$ của $Y$.`,
      hint: R`Không gian mẫu có $36$ cặp $(i, j)$ đồng khả năng. Tổng $Y = i + j$ nhận các giá trị từ $2$ đến $12$ với số cặp thuận lợi tăng dần $1, 2, \dots, 6$ rồi giảm dần $5, \dots, 1$.`,
      solutionSteps: [
        {
          title: "a) Bảng phân phối xác suất của Y",
          body: R`Không gian mẫu gồm $6 \times 6 = 36$ kết quả đồng khả năng. Với $k \in \{2, 3, \dots, 12\}$, số cặp $(i, j)$ có $i + j = k$ bằng $6 - |k - 7|$:<br><table class="data-table center"><tr><th>$Y$</th><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td><td>$11$</td><td>$12$</td></tr><tr><th>$P$</th><td>$1/36$</td><td>$2/36$</td><td>$3/36$</td><td>$4/36$</td><td>$5/36$</td><td>$6/36$</td><td>$5/36$</td><td>$4/36$</td><td>$3/36$</td><td>$2/36$</td><td>$1/36$</td></tr></table>Rút gọn các phân số: $\frac{1}{36}, \frac{1}{18}, \frac{1}{12}, \frac{1}{9}, \frac{5}{36}, \frac{1}{6}, \frac{5}{36}, \frac{1}{9}, \frac{1}{12}, \frac{1}{18}, \frac{1}{36}$ (tổng bằng $1$).`
        },
        {
          title: "b) Hàm phân phối tích lũy F_Y(y)",
          body: R`Cộng dồn các xác suất từ trái sang phải:
$$F_Y(y) = P(Y \le y) = \begin{cases} 0, & y < 2 \\ 1/36, & 2 \le y < 3 \\ 3/36 = 1/12, & 3 \le y < 4 \\ 6/36 = 1/6, & 4 \le y < 5 \\ 10/36 = 5/18, & 5 \le y < 6 \\ 15/36 = 5/12, & 6 \le y < 7 \\ 21/36 = 7/12, & 7 \le y < 8 \\ 26/36 = 13/18, & 8 \le y < 9 \\ 30/36 = 5/6, & 9 \le y < 10 \\ 33/36 = 11/12, & 10 \le y < 11 \\ 35/36, & 11 \le y < 12 \\ 1, & y \ge 12. \end{cases}$$`
        }
      ],
      finalAnswer: R`$Y \in \{2, \dots, 12\}$ với $P(Y=k) = \dfrac{6 - |k-7|}{36}$; $F_Y(y)$ là hàm bậc thang tăng từ $0$ lên $1$ qua $11$ bước nhảy.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.1",
      id: "bt-2-41",
      source: "Bài tập 41 – Chương 2 (tr. 119)",
      title: "Chọn kẹo không hoàn lại và tính P(0 < X < 2) theo 2 cách",
      statement: R`Một hộp nhỏ chứa $6$ viên kẹo trong đó có $3$ viên kẹo màu đỏ và $3$ viên kẹo màu xanh. Chọn ngẫu nhiên $2$ viên kẹo (không hoàn lại).<br>a) Gọi $X$ là số viên kẹo đỏ được chọn. Hãy lập bảng phân phối xác suất của $X$.<br>b) Viết hàm phân phối (hàm tích lũy) $F_X(x)$ của $X$.<br>c) Tính $P(0 < X < 2)$ theo hai cách: (i) tính trực tiếp từ bảng xác suất; (ii) tính thông qua hàm phân phối $F_X(x)$.`,
      hint: R`Với BNN rời rạc, $P(0 < X < 2) = P(X=1)$ (không lấy hai đầu mút $0$ và $2$). Qua hàm phân phối: $P(a < X < b) = F_X(b^-) - F_X(a)$.`,
      solutionSteps: [
        {
          title: "a) Bảng phân phối xác suất và b) Hàm phân phối F_X(x)",
          body: R`Tổng số cách chọn $2$ viên kẹo từ $6$ viên là $C_6^2 = 15$. Ta có $X \sim H(6,\ 3,\ 2)$:<br>- $P(X=0) = \dfrac{C_3^0 C_3^2}{15} = \dfrac{3}{15} = \dfrac{1}{5} = 0{,}2$.<br>- $P(X=1) = \dfrac{C_3^1 C_3^1}{15} = \dfrac{9}{15} = \dfrac{3}{5} = 0{,}6$.<br>- $P(X=2) = \dfrac{C_3^2 C_3^0}{15} = \dfrac{3}{15} = \dfrac{1}{5} = 0{,}2$.<br><table class="data-table center"><tr><th>$X$</th><td>$0$</td><td>$1$</td><td>$2$</td></tr><tr><th>$P$</th><td>$0{,}2$</td><td>$0{,}6$</td><td>$0{,}2$</td></tr></table>
Hàm phân phối tích lũy:
$$F_X(x) = \begin{cases} 0, & x < 0 \\ 0{,}2, & 0 \le x < 1 \\ 0{,}8, & 1 \le x < 2 \\ 1, & x \ge 2. \end{cases}$$`
        },
        {
          title: "c) Tính P(0 < X < 2) theo 2 cách",
          body: R`- **Cách (i) Tính trực tiếp từ bảng xác suất:** Vì $X \in \{0, 1, 2\}$, biến cố $0 < X < 2$ chỉ xảy ra khi $X = 1$, nên:
$$P(0 < X < 2) = P(X = 1) = \frac{3}{5} = 0{,}6.$$
- **Cách (ii) Tính qua hàm phân phối $F_X(x)$:** Áp dụng công thức $P(a < X < b) = F_X(b^-) - F_X(a)$ với $F_X(2^-) = \lim_{x \to 2^-} F_X(x) = 0{,}8$ và $F_X(0) = 0{,}2$:
$$P(0 < X < 2) = F_X(2^-) - F_X(0) = 0{,}8 - 0{,}2 = 0{,}6.$$`
        }
      ],
      finalAnswer: R`Bảng $X \in \{0,1,2\}$ với $P=(0{,}2;\ 0{,}6;\ 0{,}2)$; cả hai cách đều cho $P(0 < X < 2) = \dfrac{3}{5} = 0{,}6$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.1",
      id: "bt-2-42",
      source: "Bài tập 42 – Chương 2 (tr. 119–120)",
      title: "Số cảm biến hỏng trong hệ thống 3 cảm biến độc lập",
      statement: R`Một hệ thống gồm $3$ cảm biến hoạt động độc lập. Trong khoảng thời gian $t$, xác suất mỗi cảm biến bị hỏng lần lượt là $p_1 = 0{,}15$, $p_2 = 0{,}40$, $p_3 = 0{,}30$. Gọi $X$ là số cảm biến bị hỏng trong khoảng $t$.<br>a) Tìm phân phối xác suất của $X$.<br>b) Viết biểu thức hàm phân phối (hàm tích lũy) $F_X(x)$ của $X$.<br>c) Tính $P(0 < X < 4)$ bằng hai cách: (i) tính trực tiếp từ bảng phân phối; (ii) tính qua hàm phân phối.`,
      hint: R`Vì $p_1, p_2, p_3$ khác nhau nên $X$ không theo phân phối Nhị thức! Phải tính trực tiếp từng trường hợp tổ hợp $3$ cảm biến độc lập với $q_1=0{,}85,\ q_2=0{,}60,\ q_3=0{,}70$.`,
      solutionSteps: [
        {
          title: "a) Bảng phân phối xác suất của X",
          body: R`Đặt $q_1 = 0{,}85$, $q_2 = 0{,}60$, $q_3 = 0{,}70$. Do các cảm biến độc lập:<br>- $P(X=0) = q_1 q_2 q_3 = 0{,}85 \cdot 0{,}60 \cdot 0{,}70 = 0{,}357$.<br>- $P(X=1) = p_1 q_2 q_3 + q_1 p_2 q_3 + q_1 q_2 p_3 = 0{,}15\cdot 0{,}60\cdot 0{,}70 + 0{,}85\cdot 0{,}40\cdot 0{,}70 + 0{,}85\cdot 0{,}60\cdot 0{,}30 = 0{,}063 + 0{,}238 + 0{,}153 = 0{,}454$.<br>- $P(X=2) = p_1 p_2 q_3 + p_1 q_2 p_3 + q_1 p_2 p_3 = 0{,}15\cdot 0{,}40\cdot 0{,}70 + 0{,}15\cdot 0{,}60\cdot 0{,}30 + 0{,}85\cdot 0{,}40\cdot 0{,}30 = 0{,}042 + 0{,}027 + 0{,}102 = 0{,}171$.<br>- $P(X=3) = p_1 p_2 p_3 = 0{,}15 \cdot 0{,}40 \cdot 0{,}30 = 0{,}018$.<br><table class="data-table center"><tr><th>$X$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td></tr><tr><th>$P$</th><td>$0{,}357$</td><td>$0{,}454$</td><td>$0{,}171$</td><td>$0{,}018$</td></tr></table>Kiểm tra: $0{,}357 + 0{,}454 + 0{,}171 + 0{,}018 = 1$.`
        },
        {
          title: "b) Hàm phân phối F_X(x) và c) Tính P(0 < X < 4) theo 2 cách",
          body: R`b) Hàm phân phối:
$$F_X(x) = \begin{cases} 0, & x < 0 \\ 0{,}357, & 0 \le x < 1 \\ 0{,}811, & 1 \le x < 2 \\ 0{,}982, & 2 \le x < 3 \\ 1, & x \ge 3. \end{cases}$$
c) Tính $P(0 < X < 4)$:<br>- **Cách (i) Trực tiếp:** $0 < X < 4 \iff X \in \{1, 2, 3\}$, do đó $P(0 < X < 4) = 0{,}454 + 0{,}171 + 0{,}018 = 0{,}643$.<br>- **Cách (ii) Qua hàm phân phối:** $P(0 < X < 4) = F_X(4^-) - F_X(0) = 1 - 0{,}357 = 0{,}643$.`
        }
      ],
      finalAnswer: R`$P(X=0,1,2,3) = (0{,}357;\ 0{,}454;\ 0{,}171;\ 0{,}018)$; $P(0 < X < 4) = 0{,}643$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.1",
      id: "bt-2-43",
      source: "Bài tập 43 – Chương 2 (tr. 120)",
      title: "Xạ thủ thử 5 viên đạn — Dừng khi 2 viên liên tiếp trúng tâm",
      statement: R`Một xạ thủ có tối đa $5$ viên đạn để thử súng. Mỗi lần bắn độc lập với xác suất trúng tâm bằng $p = 0{,}95$. Quy tắc: nếu xuất hiện $2$ viên liên tiếp trúng tâm thì xạ thủ dừng bắn (không dùng các viên còn lại). Gọi $A$ là số viên đạn còn thừa (không bắn tới).<br>a) Lập bảng phân phối xác suất của $A$.<br>b) Viết biểu thức hàm phân phối $F_A(a) = P(A \le a)$ của $A$.`,
      hint: R`Gọi $X \in \{2, 3, 4, 5\}$ là số viên đã bắn, khi đó $A = 5 - X \in \{0, 1, 2, 3\}$. Cẩn thận trường hợp $X = 4$ ($A = 1$): viên $1$ có thể trúng hoặc trượt miễn sao viên $2$ trượt và viên $3, 4$ cùng trúng!`,
      solutionSteps: [
        {
          title: "a) Phân tích các trường hợp và lập bảng phân phối của A",
          body: R`Đặt $p = 0{,}95$, $q = 1 - p = 0{,}05$. Ký hiệu $T$ là trúng, $H$ là trượt. Số viên còn thừa $A \in \{0, 1, 2, 3\}$ tương ứng với số viên đã bắn $X = 5 - A$:<br>- $A = 3$ (bắn $2$ viên, mẫu $TT$):
$$P(A = 3) = p^2 = 0{,}95^2 = 0{,}9025.$$
- $A = 2$ (bắn $3$ viên, mẫu $HTT$):
$$P(A = 2) = q p^2 = 0{,}05 \cdot 0{,}95^2 = 0{,}045125.$$
- $A = 1$ (bắn $4$ viên, dừng ở viên $4$ nên viên $2$ phải trượt, viên $3, 4$ trúng; viên $1$ tùy ý $T$ hoặc $H$):
$$P(A = 1) = (p + q) q p^2 = q p^2 = 0{,}045125.$$
- $A = 0$ (bắn hết $5$ viên — không dừng ở viên $2, 3, 4$):
$$P(A = 0) = 1 - [P(A=3) + P(A=2) + P(A=1)] = 1 - (0{,}9025 + 0{,}045125 + 0{,}045125) = 0{,}00725.$$
<table class="data-table center"><tr><th>$A$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td></tr><tr><th>$P$</th><td>$0{,}00725$</td><td>$0{,}045125$</td><td>$0{,}045125$</td><td>$0{,}9025$</td></tr></table>`
        },
        {
          title: "b) Hàm phân phối F_A(a)",
          body: R`$$F_A(a) = P(A \le a) = \begin{cases} 0, & a < 0 \\ 0{,}00725, & 0 \le a < 1 \\ 0{,}052375, & 1 \le a < 2 \\ 0{,}0975, & 2 \le a < 3 \\ 1, & a \ge 3. \end{cases}$$`
        }
      ],
      finalAnswer: R`$A \in \{0, 1, 2, 3\}$ với $P(A=0)=0{,}00725$, $P(A=1)=P(A=2)=0{,}045125$, $P(A=3)=0{,}9025$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.1",
      id: "bt-2-44",
      source: "Bài tập 44 – Chương 2 (tr. 120)",
      title: "Xạ thủ thử 6 viên đạn — Dừng khi 3 viên liên tiếp trúng vòng 10",
      statement: R`Một xạ thủ đem theo $6$ viên đạn để thử súng trước ngày thi. Mỗi lần bắn là một phép thử Bernoulli độc lập với xác suất trúng vòng $10$ là $p = 0{,}85$. Quy tắc: nếu có $3$ viên liên tiếp trúng vòng $10$ thì anh ta dừng (không bắn nữa). Gọi $X$ là số viên đạn đã bắn và $Y$ là số viên đạn còn lại (chưa bắn) trong hộp.<br>a) Lập bảng phân phối xác suất của $X$.<br>b) Viết biểu thức hàm phân phối $F_X(x) = P(X \le x)$.<br>c) Tìm phân phối của $Y$.`,
      hint: R`Tương tự BT 43 nhưng cần $3$ viên liên tiếp trúng. $X \in \{3, 4, 5, 6\}$ và $Y = 6 - X \in \{0, 1, 2, 3\}$.`,
      solutionSteps: [
        {
          title: "a) Bảng phân phối xác suất của X",
          body: R`Đặt $p = 0{,}85$, $q = 1 - p = 0{,}15$. Ta có $X \in \{3, 4, 5, 6\}$:<br>- $P(X=3) = p^3 = 0{,}85^3 = 0{,}614125$.<br>- $P(X=4) = qp^3 = 0{,}15 \cdot 0{,}85^3 = 0{,}09211875$ (trượt viên $1$, trúng $2,3,4$).<br>- $P(X=5) = (p+q)qp^3 = qp^3 = 0{,}09211875$ (trượt viên $2$, trúng $3,4,5$, viên $1$ tùy ý).<br>- $P(X=6) = 1 - [P(X=3)+P(X=4)+P(X=5)] = 1 - (0{,}614125 + 2\cdot 0{,}09211875) = 0{,}2016375$.<br><table class="data-table center"><tr><th>$X$</th><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td></tr><tr><th>$P$</th><td>$0{,}614125$</td><td>$0{,}09211875$</td><td>$0{,}09211875$</td><td>$0{,}2016375$</td></tr></table>`
        },
        {
          title: "b) Hàm phân phối F_X(x) và c) Phân phối của Y = 6 - X",
          body: R`b) Hàm phân phối của $X$:
$$F_X(x) = \begin{cases} 0, & x < 3 \\ 0{,}614125, & 3 \le x < 4 \\ 0{,}70624375, & 4 \le x < 5 \\ 0{,}7983625, & 5 \le x < 6 \\ 1, & x \ge 6. \end{cases}$$
c) Số viên đạn còn lại là $Y = 6 - X \in \{0, 1, 2, 3\}$ với $P(Y = y) = P(X = 6 - y)$:<br><table class="data-table center"><tr><th>$Y$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td></tr><tr><th>$P$</th><td>$0{,}2016375$</td><td>$0{,}09211875$</td><td>$0{,}09211875$</td><td>$0{,}614125$</td></tr></table>`
        }
      ],
      finalAnswer: R`$P(X=3,4,5,6) = (0{,}614125;\ 0{,}092119;\ 0{,}092119;\ 0{,}201638)$; $Y = 6 - X$ có bảng đảo ngược tương ứng.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.3",
      id: "bt-2-45",
      source: "Bài tập 45 – Chương 2 (tr. 121)",
      title: "Hàm của hai BNN độc lập: X², X+Y, 2Y, X-2Y, XY",
      statement: R`Cho hai biến ngẫu nhiên $X$ và $Y$ độc lập với phân phối xác suất như sau:<br><table class="data-table center"><tr><th>$X$</th><td>$-1$</td><td>$0$</td><td>$1$</td><td>$2$</td></tr><tr><th>$P$</th><td>$0{,}2$</td><td>$0{,}3$</td><td>$0{,}3$</td><td>$0{,}2$</td></tr></table><table class="data-table center"><tr><th>$Y$</th><td>$-1$</td><td>$0$</td><td>$1$</td></tr><tr><th>$P$</th><td>$0{,}3$</td><td>$0{,}4$</td><td>$0{,}3$</td></tr></table>Lập bảng phân phối xác suất của $X^2$, $X + Y$, $2Y$, $X - 2Y$ và $XY$.`,
      hint: R`Với các hàm của riêng $X$ hoặc riêng $Y$ ($X^2, 2Y$), gộp các giá trị trùng nhau (như $(-1)^2 = 1^2 = 1$). Với hàm hai biến ($X+Y, X-2Y, XY$), lập bảng phân phối đồng thời $P(X=x, Y=y) = P(X=x)P(Y=y)$ (12 ô) rồi cộng xác suất theo từng giá trị kết quả.`,
      solutionSteps: [
        {
          title: "1. Phân phối của X² và 2Y",
          body: R`- Với $X^2 \in \{0, 1, 4\}$:<br>  $P(X^2 = 0) = P(X=0) = 0{,}3$;<br>  $P(X^2 = 1) = P(X=-1) + P(X=1) = 0{,}2 + 0{,}3 = 0{,}5$;<br>  $P(X^2 = 4) = P(X=2) = 0{,}2$.<br><table class="data-table center"><tr><th>$X^2$</th><td>$0$</td><td>$1$</td><td>$4$</td></tr><tr><th>$P$</th><td>$0{,}3$</td><td>$0{,}5$</td><td>$0{,}2$</td></tr></table>
- Với $2Y \in \{-2, 0, 2\}$:<br><table class="data-table center"><tr><th>$2Y$</th><td>$-2$</td><td>$0$</td><td>$2$</td></tr><tr><th>$P$</th><td>$0{,}3$</td><td>$0{,}4$</td><td>$0{,}3$</td></tr></table>`
        },
        {
          title: "2. Bảng đồng thời (X, Y) và phân phối của X + Y",
          body: R`Do $X, Y$ độc lập nên $P(X=x, Y=y) = P(X=x)P(Y=y)$:<br><table class="data-table center"><tr><th>$X \backslash Y$</th><th>$-1$ ($0{,}3$)</th><th>$0$ ($0{,}4$)</th><th>$1$ ($0{,}3$)</th></tr><tr><th>$-1$ ($0{,}2$)</th><td>$0{,}06$</td><td>$0{,}08$</td><td>$0{,}06$</td></tr><tr><th>$0$ ($0{,}3$)</th><td>$0{,}09$</td><td>$0{,}12$</td><td>$0{,}09$</td></tr><tr><th>$1$ ($0{,}3$)</th><td>$0{,}09$</td><td>$0{,}12$</td><td>$0{,}09$</td></tr><tr><th>$2$ ($0{,}2$)</th><td>$0{,}06$</td><td>$0{,}08$</td><td>$0{,}06$</td></tr></table>
Gom các ô có cùng tổng $X + Y \in \{-2, -1, 0, 1, 2, 3\}$:<br>- $P(X+Y=-2) = 0{,}06$;<br>- $P(X+Y=-1) = 0{,}08 + 0{,}09 = 0{,}17$;<br>- $P(X+Y=0) = 0{,}06 + 0{,}12 + 0{,}09 = 0{,}27$;<br>- $P(X+Y=1) = 0{,}09 + 0{,}12 + 0{,}06 = 0{,}27$;<br>- $P(X+Y=2) = 0{,}09 + 0{,}08 = 0{,}17$;<br>- $P(X+Y=3) = 0{,}06$.<br><table class="data-table center"><tr><th>$X+Y$</th><td>$-2$</td><td>$-1$</td><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td></tr><tr><th>$P$</th><td>$0{,}06$</td><td>$0{,}17$</td><td>$0{,}27$</td><td>$0{,}27$</td><td>$0{,}17$</td><td>$0{,}06$</td></tr></table>`
        },
        {
          title: "3. Phân phối của X - 2Y và XY",
          body: R`- Với $X - 2Y \in \{-3, -2, -1, 0, 1, 2, 3, 4\}$ (cộng xác suất từ $12$ ô):<br>  $P(-3)=0{,}06$ (từ $(-1,1)$); $P(-2)=0{,}09$ (từ $(0,1)$); $P(-1)=0{,}08+0{,}09=0{,}17$; $P(0)=0{,}12+0{,}06=0{,}18$; $P(1)=0{,}06+0{,}12=0{,}18$; $P(2)=0{,}09+0{,}08=0{,}17$; $P(3)=0{,}09$; $P(4)=0{,}06$.<br><table class="data-table center"><tr><th>$X-2Y$</th><td>$-3$</td><td>$-2$</td><td>$-1$</td><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td></tr><tr><th>$P$</th><td>$0{,}06$</td><td>$0{,}09$</td><td>$0{,}17$</td><td>$0{,}18$</td><td>$0{,}18$</td><td>$0{,}17$</td><td>$0{,}09$</td><td>$0{,}06$</td></tr></table>
- Với $XY \in \{-2, -1, 0, 1, 2\}$:<br>  $P(XY=-2)=0{,}06$ (từ $(2,-1)$);<br>  $P(XY=-1)=0{,}06+0{,}09=0{,}15$ (từ $(-1,1),(1,-1)$);<br>  $P(XY=0)=0{,}30 + 0{,}40 - 0{,}12 = 0{,}58$ (khi $X=0$ hoặc $Y=0$);<br>  $P(XY=1)=0{,}06+0{,}09=0{,}15$ (từ $(-1,-1),(1,1)$);<br>  $P(XY=2)=0{,}06$ (từ $(2,1)$).<br><table class="data-table center"><tr><th>$XY$</th><td>$-2$</td><td>$-1$</td><td>$0$</td><td>$1$</td><td>$2$</td></tr><tr><th>$P$</th><td>$0{,}06$</td><td>$0{,}15$</td><td>$0{,}58$</td><td>$0{,}15$</td><td>$0{,}06$</td></tr></table>`
        }
      ],
      finalAnswer: R`Đã lập đủ 5 bảng phân phối chuẩn hóa (tổng xác suất mỗi bảng đều bằng $1$).`
    },
    {
      chapterId: 2,
      problemTypeId: "2.2",
      id: "bt-2-46",
      source: "Bài tập 46 – Chương 2 (tr. 121–122)",
      title: "Hàm mật độ f(x) = C cos(x) kết hợp phân phối Nhị thức",
      statement: R`Giả sử biến ngẫu nhiên $X$ biểu diễn góc lệch của một vật nhỏ dao động quanh vị trí cân bằng, với giá trị nằm trong khoảng $\left[-\dfrac{\pi}{3},\ \dfrac{\pi}{3}\right]$. Hàm mật độ xác suất của $X$ cho bởi $f(x) = C\cos x$ trên $\left[-\dfrac{\pi}{3},\ \dfrac{\pi}{3}\right]$ (bằng $0$ ngoài đoạn đó).<br>a) Xác định hằng số chuẩn hóa $C$.<br>b) Viết biểu thức hàm phân phối tích lũy $F(x)$ của $X$.<br>c) Tính $P(0 \le X \le \pi/6)$ và $P(0 \le X \le \pi/4)$.<br>d) Quan sát $X$ trong $6$ lần độc lập, gọi $Y_1$ là số lần $X \in [0,\ \pi/6]$. Tìm quy luật phân phối và giá trị có khả năng xảy ra nhiều nhất (Mốt) của $Y_1$.<br>e) Quan sát $X$ trong $5$ lần độc lập, gọi $Y_2$ là số lần $X \in [0,\ \pi/4]$. Tìm quy luật phân phối và giá trị có khả năng xảy ra nhiều nhất của $Y_2$.<br>f) (Mở rộng) Tính xác suất có ít nhất $3$ lần $X$ nằm trong $[0,\ \pi/6]$ (trong $6$ lần quan sát ở câu d).`,
      hint: R`Tìm $C$ từ $\int_{-\pi/3}^{\pi/3} C\cos x\,dx = 1$. Với $Y \sim B(n, p)$, giá trị có khả năng xảy ra nhiều nhất $k_0$ thỏa $(n+1)p - 1 \le k_0 \le (n+1)p$.`,
      solutionSteps: [
        {
          title: "a) Hằng số C, b) Hàm phân phối F(x) và c) Xác suất",
          body: R`a) $\displaystyle\int_{-\pi/3}^{\pi/3} C\cos x\,dx = C[\sin x]_{-\pi/3}^{\pi/3} = 2C\sin\frac{\pi}{3} = C\sqrt{3} = 1 \implies C = \frac{1}{\sqrt{3}} \approx 0{,}5774$.<br>b) Với $x \in \left[-\dfrac{\pi}{3},\ \dfrac{\pi}{3}\right]$: $F(x) = \displaystyle\int_{-\pi/3}^{x} \frac{\cos t}{\sqrt{3}}\,dt = \frac{1}{\sqrt{3}}\left(\sin x + \frac{\sqrt{3}}{2}\right) = \frac{1}{2} + \frac{\sin x}{\sqrt{3}}$. Vậy:
$$F(x) = \begin{cases} 0, & x < -\frac{\pi}{3} \\ \frac{1}{2} + \frac{\sin x}{\sqrt{3}}, & -\frac{\pi}{3} \le x \le \frac{\pi}{3} \\ 1, & x > \frac{\pi}{3}. \end{cases}$$
c) $p_1 = P(0 \le X \le \pi/6) = F(\pi/6) - F(0) = \dfrac{\sin(\pi/6)}{\sqrt{3}} = \dfrac{1}{2\sqrt{3}} \approx 0{,}288675$.<br>$p_2 = P(0 \le X \le \pi/4) = F(\pi/4) - F(0) = \dfrac{\sin(\pi/4)}{\sqrt{3}} = \dfrac{\sqrt{6}}{6} \approx 0{,}408248$.`
        },
        {
          title: "d), e) Quy luật Nhị thức và Mốt của Y₁, Y₂",
          body: R`d) $Y_1 \sim B\left(6,\ p_1 = \dfrac{1}{2\sqrt{3}}\right)$. Ta có $(n+1)p_1 = 7 \cdot 0{,}288675 \approx 2{,}0207$, suy ra $1{,}0207 \le k_0 \le 2{,}0207 \implies \text{Mod}(Y_1) = 2$ (với $P(Y_1=2) \approx 0{,}3200 > P(Y_1=1) \approx 0{,}3154$).<br>e) $Y_2 \sim B\left(5,\ p_2 = \dfrac{\sqrt{6}}{6}\right)$. Ta có $(n+1)p_2 = 6 \cdot 0{,}408248 = \sqrt{6} \approx 2{,}4495$, suy ra $1{,}4495 \le k_0 \le 2{,}4495 \implies \text{Mod}(Y_2) = 2$ (với $P(Y_2=2) \approx 0{,}3454$).`
        },
        {
          title: "f) Xác suất ít nhất 3 lần X thuộc [0, π/6] trong 6 lần",
          body: R`$$P(Y_1 \ge 3) = 1 - [P(Y_1=0) + P(Y_1=1) + P(Y_1=2)]$$
$$\approx 1 - (0{,}129541 + 0{,}315428 + 0{,}320024) = 1 - 0{,}764993 = 0{,}235007.$$`
        }
      ],
      finalAnswer: R`a) $C = \dfrac{1}{\sqrt{3}}$; c) $p_1 = \dfrac{1}{2\sqrt{3}} \approx 0{,}2887$, $p_2 = \dfrac{\sqrt{6}}{6} \approx 0{,}4082$; d) $Y_1 \sim B(6, p_1)$, $\text{Mod}=2$; e) $Y_2 \sim B(5, p_2)$, $\text{Mod}=2$; f) $\approx 0{,}2350$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.3",
      id: "bt-2-47",
      source: "Bài tập 47 – Chương 2 (tr. 122)",
      title: "Kỳ vọng và xác suất tổng X + Y <= 3 của hai BNN độc lập",
      statement: R`Cho hai biến ngẫu nhiên $X$ và $Y$ có phân phối xác suất như sau:<br><table class="data-table center"><tr><th>$X$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td></tr><tr><th>$P$</th><td>$0{,}15$</td><td>$0{,}30$</td><td>$0{,}25$</td><td>$0{,}20$</td><td>$0{,}08$</td><td>$0{,}02$</td></tr></table><table class="data-table center"><tr><th>$Y$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td></tr><tr><th>$P$</th><td>$0{,}30$</td><td>$0{,}20$</td><td>$0{,}20$</td><td>$0{,}15$</td><td>$0{,}10$</td><td>$0{,}05$</td></tr></table>a) Tính $E(X)$ và $E(Y)$.<br>b) Tính $P(X + Y \le 3)$ biết rằng $X$ và $Y$ độc lập.`,
      hint: R`Do $X$ và $Y$ độc lập, khai triển $P(X + Y \le 3) = \sum_{i=0}^{3} P(X = i)\,P(Y \le 3 - i)$.`,
      solutionSteps: [
        {
          title: "a) Tính kỳ vọng E(X) và E(Y)",
          body: R`$$E(X) = 0(0{,}15) + 1(0{,}30) + 2(0{,}25) + 3(0{,}20) + 4(0{,}08) + 5(0{,}02) = 0 + 0{,}30 + 0{,}50 + 0{,}60 + 0{,}32 + 0{,}10 = 1{,}82.$$
$$E(Y) = 0(0{,}30) + 1(0{,}20) + 2(0{,}20) + 3(0{,}15) + 4(0{,}10) + 5(0{,}05) = 0 + 0{,}20 + 0{,}40 + 0{,}45 + 0{,}40 + 0{,}25 = 1{,}70.$$`
        },
        {
          title: "b) Tính P(X + Y <= 3) bằng tính độc lập",
          body: R`Vì $X, Y \ge 0$ nên $X + Y \le 3$ chỉ xét với $X \in \{0, 1, 2, 3\}$:
$$P(X + Y \le 3) = \sum_{i=0}^{3} P(X = i)\,P(Y \le 3 - i)$$
- $i=0$: $P(X=0)\,P(Y \le 3) = 0{,}15 \cdot (0{,}30 + 0{,}20 + 0{,}20 + 0{,}15) = 0{,}15 \cdot 0{,}85 = 0{,}1275$.<br>- $i=1$: $P(X=1)\,P(Y \le 2) = 0{,}30 \cdot (0{,}30 + 0{,}20 + 0{,}20) = 0{,}30 \cdot 0{,}70 = 0{,}2100$.<br>- $i=2$: $P(X=2)\,P(Y \le 1) = 0{,}25 \cdot (0{,}30 + 0{,}20) = 0{,}25 \cdot 0{,}50 = 0{,}1250$.<br>- $i=3$: $P(X=3)\,P(Y = 0) = 0{,}20 \cdot 0{,}30 = 0{,}0600$.<br>Cộng lại: $P(X + Y \le 3) = 0{,}1275 + 0{,}2100 + 0{,}1250 + 0{,}0600 = 0{,}5225$.`
        }
      ],
      finalAnswer: R`a) $E(X) = 1{,}82$, $E(Y) = 1{,}70$; b) $P(X + Y \le 3) = 0{,}5225$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.2",
      id: "bt-2-48",
      source: "Bài tập 48 – Chương 2 (tr. 122)",
      title: "Hàm mật độ Beta p(x) = kx²(1 - x) trên [0, 1]",
      statement: R`Cho biến ngẫu nhiên liên tục $X$ có hàm mật độ $p(x) = \begin{cases} kx^2(1 - x), & 0 \le x \le 1 \\ 0, & \text{ngược lại.} \end{cases}$<br>a) Tìm hằng số $k$.<br>b) Tìm mode của $X$.<br>c) Tính $P(0{,}4 < X < 0{,}6)$.`,
      hint: R`Khai triển $x^2(1-x) = x^2 - x^3$ để lấy nguyên hàm dễ dàng. Để tìm mode trên $[0, 1]$, giải $p'(x) = 0$.`,
      solutionSteps: [
        {
          title: "a) Tìm hằng số k và b) Tìm mode",
          body: R`a) Điều kiện chuẩn hóa:
$$\int_0^1 k(x^2 - x^3)\,dx = k\left[\frac{x^3}{3} - \frac{x^4}{4}\right]_0^1 = k\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{k}{12} = 1 \implies k = 12.$$
b) Xét đạo hàm $p(x) = 12(x^2 - x^3)$ trên $[0, 1]$:
$$p'(x) = 12(2x - 3x^2) = 12x(2 - 3x) = 0 \implies x = 0 \text{ hoặc } x = \frac{2}{3}.$$
Vì $p'(x) > 0$ trên $(0,\ 2/3)$ và $p'(x) < 0$ trên $(2/3,\ 1)$, nên $p(x)$ đạt cực đại tại $x_{\text{mod}} = \dfrac{2}{3}$.`
        },
        {
          title: "c) Tính P(0,4 < X < 0,6)",
          body: R`$$P(0{,}4 < X < 0{,}6) = 12\int_{0{,}4}^{0{,}6} (x^2 - x^3)\,dx = 12\left[\frac{x^3}{3} - \frac{x^4}{4}\right]_{0{,}4}^{0{,}6} = \left[4x^3 - 3x^4\right]_{0{,}4}^{0{,}6}$$
$$= (4\cdot 0{,}216 - 3\cdot 0{,}1296) - (4\cdot 0{,}064 - 3\cdot 0{,}0256) = 0{,}4752 - 0{,}1792 = 0{,}296 = \frac{37}{125}.$$`
        }
      ],
      finalAnswer: R`a) $k = 12$; b) $\text{Mod} = \dfrac{2}{3}$; c) $P(0{,}4 < X < 0{,}6) = \dfrac{37}{125} = 0{,}296$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.2",
      id: "bt-2-49",
      source: "Bài tập 49 – Chương 2 (tr. 122)",
      title: "Hàm mật độ p(x) = k(1 - x) trên [0, 1]",
      statement: R`Cho hàm mật độ $p(x) = \begin{cases} k(1 - x), & 0 \le x \le 1 \\ 0, & \text{ngược lại.} \end{cases}$<br>Tìm $k$, trung vị (median) $m(X)$ và phương sai $D(X)$.`,
      hint: R`Tìm $F(x) = 1 - (1-x)^2$ trên $[0, 1]$ rồi giải $F(m) = 0{,}5$ với $m \in [0, 1]$.`,
      solutionSteps: [
        {
          title: "1. Tìm hằng số k và trung vị m(X)",
          body: R`$$\int_0^1 k(1 - x)\,dx = k\left[-\frac{(1 - x)^2}{2}\right]_0^1 = \frac{k}{2} = 1 \implies k = 2.$$
Với $0 \le x \le 1$, hàm phân phối là $F(x) = \int_0^x 2(1 - t)\,dt = 1 - (1 - x)^2$.<br>Giải phương trình trung vị $F(m) = 0{,}5$:
$$1 - (1 - m)^2 = \frac{1}{2} \iff (1 - m)^2 = \frac{1}{2} \implies 1 - m = \frac{1}{\sqrt{2}} \implies m(X) = 1 - \frac{1}{\sqrt{2}} \approx 0{,}2929\ (\text{vì } m \in [0, 1]).$$`
        },
        {
          title: "2. Tính kỳ vọng E[X] và phương sai D(X)",
          body: R`$$E[X] = \int_0^1 2x(1 - x)\,dx = 2\left(\frac{1}{2} - \frac{1}{3}\right) = \frac{1}{3}.$$
$$E[X^2] = \int_0^1 2x^2(1 - x)\,dx = 2\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{1}{6}.$$
$$D(X) = E[X^2] - (E[X])^2 = \frac{1}{6} - \left(\frac{1}{3}\right)^2 = \frac{1}{18} \approx 0{,}0556.$$`
        }
      ],
      finalAnswer: R`$k = 2$; $m(X) = 1 - \dfrac{1}{\sqrt{2}} \approx 0{,}2929$; $D(X) = \dfrac{1}{18} \approx 0{,}0556$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.2",
      id: "bt-2-50",
      source: "Bài tập 50 – Chương 2 (tr. 122)",
      title: "Hàm mật độ suy rộng p(x) = k(1 + x)⁻³ trên [0, +∞)",
      statement: R`Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} k(1 + x)^{-3}, & x \ge 0 \\ 0, & x < 0. \end{cases}$<br>a) Tìm $k$.<br>b) Tìm $E(X)$.<br>c) Tìm trung vị (median) và mode của $X$.`,
      hint: R`Đặt $u = 1 + x$ để tính các tích phân suy rộng $\int_0^{+\infty} (1+x)^{-3}\,dx$ và $\int_0^{+\infty} x(1+x)^{-3}\,dx$. Lưu ý $p(x)$ nghịch biến trên $[0, +\infty)$.`,
      solutionSteps: [
        {
          title: "a) Tìm k và b) Tính E(X)",
          body: R`a) Tích phân suy rộng trên $[0, +\infty)$:
$$\int_0^{+\infty} k(1 + x)^{-3}\,dx = k\left[-\frac{(1 + x)^{-2}}{2}\right]_0^{+\infty} = \frac{k}{2} = 1 \implies k = 2.$$
b) Tính kỳ vọng (đặt $u = 1 + x \implies x = u - 1$):
$$E(X) = \int_0^{+\infty} 2x(1 + x)^{-3}\,dx = 2\int_1^{+\infty} (u^{-2} - u^{-3})\,du = 2\left[-u^{-1} + \frac{1}{2}u^{-2}\right]_1^{+\infty} = 2\left(1 - \frac{1}{2}\right) = 1.$$`
        },
        {
          title: "c) Tìm median và mode",
          body: R`- Với $x \ge 0$: $F(x) = \int_0^x 2(1 + t)^{-3}\,dt = 1 - (1 + x)^{-2}$.<br>Trung vị $m$ thỏa $F(m) = 0{,}5 \iff (1 + m)^{-2} = \dfrac{1}{2} \iff 1 + m = \sqrt{2} \implies m = \sqrt{2} - 1 \approx 0{,}4142$ (do $m \ge 0$).<br>- Mode: vì $p(x) = \dfrac{2}{(1+x)^3}$ giảm ngặt trên $[0, +\infty)$ nên đạt cực đại tại biên trái $x = 0$ ($p(0) = 2$), suy ra $\text{Mod} = 0$.`
        }
      ],
      finalAnswer: R`a) $k = 2$; b) $E(X) = 1$; c) $\text{Med} = \sqrt{2} - 1 \approx 0{,}4142$, $\text{Mod} = 0$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.2",
      id: "bt-2-52",
      source: "Bài tập 52 – Chương 2 (tr. 123)",
      title: "Hàm mật độ parabol p(x) = (3/4)x(2 - x) trên [0, 2]",
      statement: R`Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} \frac{3}{4}x(2 - x), & 0 \le x \le 2 \\ 0, & \text{ngược lại.} \end{cases}$<br>a) Vẽ (mô tả) đồ thị của $p(x)$.<br>b) Tính $P(X > 1{,}5)$ và $P(0{,}1 \le X \le 1{,}1)$.`,
      hint: R`Tìm hàm phân phối $F(x) = \dfrac{3}{4}\left(x^2 - \dfrac{x^3}{3}\right)$ trên $[0, 2]$ để tính nhanh hai xác suất ở câu b.`,
      solutionSteps: [
        {
          title: "a) Mô tả đồ thị hàm mật độ p(x)",
          body: R`Trên $[0, 2]$, $p(x) = -\dfrac{3}{4}x^2 + \dfrac{3}{2}x$ là một cung parabol úp ngược (bề lõm quay xuống):<br>- Cắt trục hoành tại hai điểm $(0;\ 0)$ và $(2;\ 0)$; ngoài $[0, 2]$ thì $p(x) = 0$.<br>- Đối xứng qua $x = 1$, đạt đỉnh cực đại tại $\left(1;\ \dfrac{3}{4}\right)$.`
        },
        {
          title: "b) Tính P(X > 1,5) và P(0,1 <= X <= 1,1)",
          body: R`Với $0 \le x \le 2$, ta có hàm phân phối:
$$F(x) = \int_0^x \frac{3}{4}(2t - t^2)\,dt = \frac{3}{4}x^2 - \frac{1}{4}x^3.$$
- $P(X > 1{,}5) = 1 - F(1{,}5) = 1 - \left(\frac{3}{4}\cdot\frac{9}{4} - \frac{1}{4}\cdot\frac{27}{8}\right) = 1 - \frac{27}{32} = \frac{5}{32} = 0{,}15625$.<br>- $P(0{,}1 \le X \le 1{,}1) = F(1{,}1) - F(0{,}1)$:<br>  $F(1{,}1) = 0{,}75(1{,}21) - 0{,}25(1{,}331) = 0{,}9075 - 0{,}33275 = 0{,}57475$;<br>  $F(0{,}1) = 0{,}75(0{,}01) - 0{,}25(0{,}001) = 0{,}00725$.<br>  Suy ra $P(0{,}1 \le X \le 1{,}1) = 0{,}57475 - 0{,}00725 = 0{,}5675 = \dfrac{227}{400}$.`
        }
      ],
      finalAnswer: R`b) $P(X > 1{,}5) = \dfrac{5}{32} = 0{,}15625$; $P(0{,}1 \le X \le 1{,}1) = \dfrac{227}{400} = 0{,}5675$.`
    },
    {
      chapterId: 2,
      problemTypeId: "2.2",
      id: "bt-2-53",
      source: "Bài tập 53 – Chương 2 (tr. 123)",
      title: "Hàm mật độ tam giác cân trên [-2, 2] — Kỳ vọng và Phương sai",
      statement: R`Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} \frac{x}{4} + \frac{1}{2}, & -2 \le x \le 0 \\ -\frac{x}{4} + \frac{1}{2}, & 0 < x \le 2 \\ 0, & \text{ngược lại.} \end{cases}$<br>Tính kỳ vọng và phương sai của $X$.`,
      hint: R`$p(x)$ là hàm chẵn trên $[-2, 2]$ (tam giác cân đáy $[-2, 2]$, đỉnh $(0;\ 1/2)$) nên $E[X] = 0$ và $\text{Var}(X) = E[X^2] = 2\int_0^2 x^2 p(x)\,dx$.`,
      solutionSteps: [
        {
          title: "1. Tính kỳ vọng E[X] nhờ tính đối xứng",
          body: R`Kiểm tra: $p(-x) = p(x)$ với mọi $x \in \mathbb{R}$, nên $p(x)$ đối xứng qua $x = 0$ (đồ thị tạo thành tam giác cân có đáy $[-2, 2]$ và diện tích $\frac{1}{2}\cdot 4 \cdot \frac{1}{2} = 1$). Do đó $x\,p(x)$ là hàm lẻ trên $[-2, 2]$:
$$E[X] = \int_{-2}^{2} x\,p(x)\,dx = 0.$$`
        },
        {
          title: "2. Tính phương sai Var(X) = E[X²]",
          body: R`Vì $x^2 p(x)$ là hàm chẵn trên $[-2, 2]$:
$$\text{Var}(X) = E[X^2] = 2\int_0^2 x^2\left(-\frac{x}{4} + \frac{1}{2}\right)dx = 2\left[-\frac{x^4}{16} + \frac{x^3}{6}\right]_0^2 = 2\left(-1 + \frac{8}{6}\right) = \frac{2}{3} \approx 0{,}6667.$$`
        }
      ],
      finalAnswer: R`$E[X] = 0$; $\text{Var}(X) = \dfrac{2}{3} \approx 0{,}6667$.`
    }
  );
})();
