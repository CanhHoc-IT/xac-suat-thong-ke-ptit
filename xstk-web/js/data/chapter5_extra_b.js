window.XSTK_EXTRA_EXERCISES = window.XSTK_EXTRA_EXERCISES || [];

(function () {
  const R = String.raw;

  window.XSTK_EXTRA_EXERCISES.push(
    {
      chapterId: 5,
      problemTypeId: "5.6",
      exercise: {
        id: "bt-5-41",
        source: "Bài tập 41 – Chương 5 (tr. 360)",
        title: "So sánh năng suất trung bình hai khu vực (mẫu nhỏ)",
        statement: R`Trong hai khu vực sản xuất, năng suất được ghi lại như sau:<br>- Khu vực $1$: $\overline{x} = 42{,}5$, $s_1 = 3{,}0$, $n_1 = 10$.<br>- Khu vực $2$: $\overline{y} = 44{,}1$, $s_2 = 2{,}8$, $n_2 = 9$.<br>Giả sử các mẫu độc lập và có phân phối chuẩn. Với mức ý nghĩa $\alpha = 0{,}05$, hãy kiểm định giả thuyết rằng năng suất trung bình của hai khu vực là như nhau.`,
        hint: R`Hai mẫu nhỏ ($n_1 = 10 < 30$, $n_2 = 9 < 30$) và độ lệch chuẩn mẫu $s_1 = 3{,}0$, $s_2 = 2{,}8$ xấp xỉ nhau $\implies$ dùng kiểm định Student với phương sai gộp $s_p^2$ và bậc tự do $\nu = n_1 + n_2 - 2 = 17$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
            body: R`Gọi $\mu_1, \mu_2$ lần lượt là năng suất trung bình của khu vực $1$ và khu vực $2$. Đặt cặp giả thuyết kiểm định hai phía:
$$\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases} \qquad (\alpha = 0{,}05).$$
Do $n_1, n_2 < 30$ và $s_1 \approx s_2$ (giả thiết $\sigma_1^2 = \sigma_2^2$), ta dùng thống kê Student:
$$t = \frac{\overline{x} - \overline{y}}{s_p \sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} \sim t(n_1 + n_2 - 2), \qquad s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}.$$`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Bậc tự do $\nu = 10 + 9 - 2 = 17$. Tra Bảng 4 (đuôi phải) với $\alpha/2 = 0{,}025$:
$$t(17;\ 0{,}025) = 2{,}110.$$
Miền bác bỏ: $W = \{|t| > 2{,}110\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`Tính phương sai gộp và độ lệch chuẩn gộp:
$$s_p^2 = \frac{9 \cdot 3{,}0^2 + 8 \cdot 2{,}8^2}{17} = \frac{81 + 62{,}72}{17} = \frac{143{,}72}{17} \approx 8{,}4541 \implies s_p \approx 2{,}9076.$$
Giá trị thống kê quan sát:
$$t_{\text{qs}} = \frac{42{,}5 - 44{,}1}{2{,}9076 \sqrt{\dfrac{1}{10} + \dfrac{1}{9}}} = \frac{-1{,}6}{2{,}9076 \cdot 0{,}4595} \approx -1{,}1977.$$
(Ghi chú: nếu dùng kiểm định Welch khi $\sigma_1 \neq \sigma_2$ thì $\nu \approx 17$, $t_{\text{qs}} \approx -1{,}2023$, cho cùng kết quả.)<br>Vì $|t_{\text{qs}}| = 1{,}1977 \le 2{,}110$ ($t_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. Với mức ý nghĩa $5\%$, năng suất trung bình của hai khu vực có thể xem là như nhau.`
          }
        ],
        finalAnswer: R`$t_{\text{qs}} \approx -1{,}1977$, $|t_{\text{qs}}| \le 2{,}110 \implies$ Chấp nhận $H$ (năng suất trung bình hai khu vực như nhau).`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.2",
      exercise: {
        id: "bt-5-42",
        source: "Bài tập 42 – Chương 5 (tr. 368)",
        title: "Kiểm định tỷ lệ sản phẩm loại A sau cải tiến (1 phía phải)",
        statement: R`Một máy sản xuất tự động ban đầu có tỷ lệ sản phẩm loại A là $45\%$. Sau khi áp dụng phương pháp sản xuất mới, lấy ngẫu nhiên $n = 400$ sản phẩm để kiểm tra thì thấy có $215$ sản phẩm loại A. Với mức ý nghĩa $\alpha = 5\%$, hãy kết luận xem phương pháp mới có thực sự làm <b>tăng</b> tỷ lệ sản phẩm loại A hay không.`,
        hint: R`Từ khóa "làm tăng tỷ lệ" $\implies$ kiểm định một phía phải $K: p > 0{,}45$. Kiểm tra $np_0 = 180 \ge 5$ và $n(1-p_0) = 220 \ge 5$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
            body: R`Đặt cặp giả thuyết kiểm định một phía phải ($\alpha = 0{,}05$):
$$\begin{cases} H: p = 0{,}45 \\ K: p > 0{,}45 \end{cases}$$
Kiểm tra điều kiện xấp xỉ chuẩn: $np_0 = 400 \cdot 0{,}45 = 180 \ge 5$, $n(1 - p_0) = 400 \cdot 0{,}55 = 220 \ge 5$ (thỏa mãn).<br>Thống kê kiểm định:
$$t = \frac{f - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n}}} \sim N(0, 1).$$`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Tra Bảng 3 với kiểm định phía phải mức $\alpha = 0{,}05$: $u_{0{,}05} = 1{,}645$.<br>Miền bác bỏ: $W = \{t > 1{,}645\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`Tỷ lệ mẫu: $f = \dfrac{215}{400} = 0{,}5375$.
$$t_{\text{qs}} = \frac{0{,}5375 - 0{,}45}{\sqrt{\dfrac{0{,}45 \cdot 0{,}55}{400}}} = \frac{0{,}0875}{0{,}024875} \approx 3{,}5176.$$
Vì $t_{\text{qs}} = 3{,}5176 > 1{,}645$ ($t_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. Với mức ý nghĩa $5\%$, phương pháp sản xuất mới thực sự làm tăng tỷ lệ sản phẩm loại A.`
          }
        ],
        finalAnswer: R`$t_{\text{qs}} \approx 3{,}5176 > 1{,}645 \implies$ Bác bỏ $H$, phương pháp mới thực sự làm tăng tỷ lệ sản phẩm loại A.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.1",
      exercise: {
        id: "bt-5-43",
        source: "Bài tập 43 – Chương 5 (tr. 368)",
        title: "Kiểm định trọng lượng gà xuất chuồng (n = 25, Student)",
        statement: R`Trọng lượng trung bình khi xuất chuồng ở một trại chăn nuôi gà công nghiệp năm trước là $2{,}8\text{ kg/con}$. Năm nay sử dụng thức ăn mới, cân thử $n = 25$ con thu được $\overline{x} = 3{,}2\text{ kg}$, $s^2 = 0{,}25$.<br>a) Với $\alpha = 5\%$, loại thức ăn mới có thực sự làm <b>tăng</b> trọng lượng trung bình hay không?<br>b) Nếu trại báo cáo trọng lượng trung bình khi xuất chuồng là $3{,}3\text{ kg/con}$ thì kết luận này có được chấp nhận không ($\alpha = 5\%$)?`,
        hint: R`Mẫu nhỏ $n = 25 < 30$, chưa biết $\sigma$ (giả sử trọng lượng phân phối chuẩn) $\implies$ dùng Student $t(24)$ với $s = \sqrt{0{,}25} = 0{,}5$. Câu (a) kiểm định 1 phía phải; câu (b) kiểm định 2 phía với $\mu_0' = 3{,}3$.`,
        solutionSteps: [
          {
            title: "Câu a) Kiểm định thức ăn mới có làm tăng trọng lượng",
            body: R`<b>Bước 1:</b> Đặt $\begin{cases} H: \mu = 2{,}8 \\ K: \mu > 2{,}8 \end{cases}$ (1 phía phải, $\alpha = 0{,}05$). Thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim t(24)$, với $s = \sqrt{0{,}25} = 0{,}5$.<br><b>Bước 2:</b> Tra Bảng 4: $t(24;\ 0{,}05) = 1{,}711 \implies W = \{t > 1{,}711\}$.<br><b>Bước 3:</b>
$$t_{\text{qs}} = \frac{3{,}2 - 2{,}8}{0{,}5 / \sqrt{25}} = \frac{0{,}4}{0{,}1} = 4{,}0.$$
Vì $t_{\text{qs}} = 4{,}0 > 1{,}711$ nên <b>bác bỏ $H$, chấp nhận $K$</b>: thức ăn mới thực sự làm tăng trọng lượng trung bình.`
          },
          {
            title: "Câu b) Kiểm định báo cáo μ₀' = 3,3 kg/con",
            body: R`<b>Bước 1:</b> Đặt $\begin{cases} H: \mu = 3{,}3 \\ K: \mu \neq 3{,}3 \end{cases}$ (2 phía, $\alpha = 0{,}05$). Dùng thống kê $t = \dfrac{\overline{x} - 3{,}3}{s/\sqrt{n}} \sim t(24)$.<br><b>Bước 2:</b> Tra Bảng 4 với $\alpha/2 = 0{,}025$: $t(24;\ 0{,}025) = 2{,}064 \implies W = \{|t| > 2{,}064\}$.<br><b>Bước 3:</b>
$$t_{\text{qs}} = \frac{3{,}2 - 3{,}3}{0{,}5 / \sqrt{25}} = \frac{-0{,}1}{0{,}1} = -1{,}0.$$
Vì $|t_{\text{qs}}| = 1{,}0 \le 2{,}064$ nên <b>chấp nhận $H$</b>: báo cáo trọng lượng trung bình $3{,}3\text{ kg/con}$ có thể chấp nhận được ở mức ý nghĩa $5\%$.`
          }
        ],
        finalAnswer: R`a) $t_{\text{qs}} = 4{,}0 > 1{,}711 \implies$ Có làm tăng trọng lượng; b) $t_{\text{qs}} = -1{,}0$, $|t_{\text{qs}}| \le 2{,}064 \implies$ Chấp nhận báo cáo $3{,}3\text{ kg/con}$.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.2",
      exercise: {
        id: "bt-5-44",
        source: "Bài tập 44 – Chương 5 (tr. 368)",
        title: "Kiểm định tỷ lệ phế phẩm sau biện pháp kỹ thuật mới",
        statement: R`Tỷ lệ phế phẩm của một nhà máy trước đây là $5\%$. Sau khi áp dụng biện pháp kỹ thuật mới, kiểm tra ngẫu nhiên $n = 800$ sản phẩm thấy có $24$ phế phẩm.<br>a) Với $\alpha = 5\%$, biện pháp mới có thực sự làm <b>giảm</b> tỷ lệ phế phẩm không?<br>b) Nếu nhà máy báo cáo tỷ lệ phế phẩm đã giảm xuống chỉ còn $2\%$, kết luận này có được chấp nhận không ($\alpha = 5\%$)?`,
        hint: R`Tỷ lệ mẫu $f = 24/800 = 0{,}03$. Câu (a) kiểm định phía trái với $p_0 = 0{,}05$; câu (b) kiểm định 2 phía với $p_0' = 0{,}02$.`,
        solutionSteps: [
          {
            title: "Câu a) Kiểm định tỷ lệ phế phẩm có giảm không (p₀ = 0,05)",
            body: R`<b>Bước 1:</b> Đặt $\begin{cases} H: p = 0{,}05 \\ K: p < 0{,}05 \end{cases}$ (1 phía trái, $\alpha = 0{,}05$). Kiểm tra $np_0 = 40 \ge 5$, $n(1-p_0) = 760 \ge 5$. Thống kê $t = \dfrac{f - p_0}{\sqrt{p_0(1-p_0)/n}} \sim N(0,1)$.<br><b>Bước 2:</b> Tra Bảng 3: $-u_{0{,}05} = -1{,}645 \implies W = \{t < -1{,}645\}$.<br><b>Bước 3:</b> Với $f = \dfrac{24}{800} = 0{,}03$:
$$t_{\text{qs}} = \frac{0{,}03 - 0{,}05}{\sqrt{\dfrac{0{,}05 \cdot 0{,}95}{800}}} = \frac{-0{,}02}{0{,}007706} \approx -2{,}5955.$$
Vì $t_{\text{qs}} = -2{,}5955 < -1{,}645$ nên <b>bác bỏ $H$, chấp nhận $K$</b>: biện pháp mới thực sự làm giảm tỷ lệ phế phẩm.`
          },
          {
            title: "Câu b) Kiểm định báo cáo tỷ lệ phế phẩm còn 2% (p₀' = 0,02)",
            body: R`<b>Bước 1:</b> Đặt $\begin{cases} H: p = 0{,}02 \\ K: p \neq 0{,}02 \end{cases}$ (2 phía, $\alpha = 0{,}05$). Kiểm tra $np_0' = 16 \ge 5$, $n(1-p_0') = 784 \ge 5$.<br><b>Bước 2:</b> Tra Bảng 3: $u_{0{,}025} = 1{,}96 \implies W = \{|t| > 1{,}96\}$.<br><b>Bước 3:</b>
$$t_{\text{qs}} = \frac{0{,}03 - 0{,}02}{\sqrt{\dfrac{0{,}02 \cdot 0{,}98}{800}}} = \frac{0{,}01}{0{,}004950} \approx 2{,}0203.$$
Vì $|t_{\text{qs}}| = 2{,}0203 > 1{,}96$ ($t_{\text{qs}} \in W$) nên <b>bác bỏ $H$</b>: báo cáo tỷ lệ phế phẩm giảm xuống còn $2\%$ không được chấp nhận ở mức ý nghĩa $5\%$.`
          }
        ],
        finalAnswer: R`a) $t_{\text{qs}} \approx -2{,}5955 < -1{,}645 \implies$ Có giảm tỷ lệ phế phẩm; b) $t_{\text{qs}} \approx 2{,}0203 > 1{,}96 \implies$ Bác bỏ báo cáo $2\%$.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.1",
      exercise: {
        id: "bt-5-45",
        source: "Bài tập 45 – Chương 5 (tr. 368)",
        title: "Kiểm định nghi ngờ trọng lượng sản phẩm giảm sút (n = 25)",
        statement: R`Trọng lượng của một loại sản phẩm có phân phối chuẩn với trung bình $\mu = 500\text{ g}$. Nghi ngờ trọng lượng có xu hướng giảm sút, cân thử $n = 25$ sản phẩm thu được:<br><table class="data-table center"><tr><th>Trọng lượng (g)</th><td>480</td><td>485</td><td>490</td><td>495</td><td>500</td><td>510</td></tr><tr><th>Số sản phẩm ($n_i$)</th><td>2</td><td>3</td><td>8</td><td>5</td><td>3</td><td>4</td></tr></table>Với mức ý nghĩa $\alpha = 5\%$, hãy kết luận xem điều nghi ngờ trên có đúng không.`,
        hint: R`Tính $\overline{x}$ và $s$ từ bảng tần số ($n = 25 < 30$); kiểm định phía trái $K: \mu < 500$ bằng Student $t(24)$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và tính đặc trưng mẫu",
            body: R`Đặt $\begin{cases} H: \mu = 500 \\ K: \mu < 500 \end{cases}$ (1 phía trái, $\alpha = 0{,}05$).<br>Từ bảng tần số với $n = 25$:
$$\overline{x} = \frac{480(2)+485(3)+490(8)+495(5)+500(3)+510(4)}{25} = \frac{12\,350}{25} = 494{,}0\text{ g}.$$
$$s^2 = \frac{1}{24}\sum_{i=1}^6 n_i(x_i - 494)^2 = \frac{1\,900}{24} \approx 79{,}1667 \implies s \approx 8{,}8976\text{ g}.$$
Do $X \sim N(\mu, \sigma^2)$ chưa biết $\sigma$ và $n = 25 < 30$, dùng thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim t(24)$.`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Tra Bảng 4 với bậc tự do $\nu = 24$, kiểm định phía trái $\alpha = 0{,}05$: $t(24;\ 0{,}05) = 1{,}711$.<br>Miền bác bỏ: $W = \{t < -1{,}711\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$t_{\text{qs}} = \frac{494{,}0 - 500}{8{,}8976 / \sqrt{25}} = \frac{-6}{1{,}7795} \approx -3{,}3717.$$
Vì $t_{\text{qs}} = -3{,}3717 < -1{,}711$ ($t_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. Với mức ý nghĩa $5\%$, nghi ngờ trọng lượng sản phẩm có xu hướng giảm sút là đúng.`
          }
        ],
        finalAnswer: R`$\overline{x} = 494{,}0$, $s \approx 8{,}8976$; $t_{\text{qs}} \approx -3{,}3717 < -1{,}711 \implies$ Bác bỏ $H$, trọng lượng thực sự giảm sút.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.3",
      exercise: {
        id: "bt-5-46",
        source: "Bài tập 46 – Chương 5 (tr. 369)",
        title: "Kiểm định phương sai trọng lượng sản phẩm (α = 2%)",
        statement: R`Nếu máy hoạt động bình thường thì trọng lượng sản phẩm có phân phối chuẩn với phương sai $\sigma_0^2 = 25$. Nghi ngờ máy hoạt động không bình thường, cân thử $n = 20$ sản phẩm và tính được phương sai mẫu $s^2 = 27{,}5$. Với mức ý nghĩa $\alpha = 2\%$, hãy kết luận xem máy có đang hoạt động bình thường hay không.`,
        hint: R`Chưa biết $\mu$ nên dùng thống kê $\chi^2 = \frac{(n-1)s^2}{\sigma_0^2} \sim \chi^2(19)$. Với $\alpha = 0{,}02$ (2 phía), tra Bảng 5 tại $0{,}99$ và $0{,}01$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
            body: R`Đặt cặp giả thuyết kiểm định hai phía ($\alpha = 0{,}02$):
$$\begin{cases} H: \sigma^2 = 25 \\ K: \sigma^2 \neq 25 \end{cases}$$
Do chưa biết $\mu$ và tổng thể phân phối chuẩn, thống kê kiểm định là:
$$\chi^2 = \frac{(n - 1)s^2}{\sigma_0^2} \sim \chi^2(n - 1) = \chi^2(19).$$`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Với $\nu = 19$ và $\alpha/2 = 0{,}01$, $1 - \alpha/2 = 0{,}99$, tra Bảng 5 (đuôi phải):
$$\chi^2(19;\ 0{,}99) = 7{,}6327, \qquad \chi^2(19;\ 0{,}01) = 36{,}1909.$$
Miền bác bỏ: $W = \{\chi^2 < 7{,}6327 \text{ hoặc } \chi^2 > 36{,}1909\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$\chi^2_{\text{qs}} = \frac{(20 - 1) \cdot 27{,}5}{25} = \frac{19 \cdot 27{,}5}{25} = 20{,}9.$$
Vì $7{,}6327 \le 20{,}9 \le 36{,}1909$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. Với mức ý nghĩa $2\%$, có thể kết luận máy vẫn đang hoạt động bình thường.`
          }
        ],
        finalAnswer: R`$\chi^2_{\text{qs}} = 20{,}9 \in [7{,}6327;\ 36{,}1909] \implies$ Chấp nhận $H$ (máy hoạt động bình thường).`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.1",
      exercise: {
        id: "bt-5-47",
        source: "Bài tập 47 – Chương 5 (tr. 369)",
        title: "Kiểm định định mức và độ biến động tiêu thụ điện (n = 100)",
        statement: R`Trước đây định mức tiêu dùng điện cho một hộ gia đình là $\mu_0 = 140\text{ KW/tháng}$. Theo dõi $n = 100$ hộ thu được bảng số liệu:<br><table class="data-table center"><tr><th>Lượng điện tiêu thụ $X$</th><td>100–120</td><td>120–140</td><td>140–160</td><td>160–180</td><td>180–220</td></tr><tr><th>Số hộ $n_i$</th><td>14</td><td>25</td><td>30</td><td>20</td><td>11</td></tr></table>a) Theo bạn, có cần thay đổi định mức tiêu thụ điện không? Kiểm định với $\alpha = 5\%$.<br>b) Nếu trước đây độ lệch chuẩn của $X$ là $\sigma_0 = 20\text{ KW/tháng}$, hiện nay mức độ biến động đó có thay đổi (tăng hay giảm) không? Kết luận với $\alpha = 5\%$.`,
        hint: R`Chú ý khoảng cuối $180\text{–}220$ có trung điểm $x_5 = 200$ (bề rộng $40$, không phải $20$!). Câu (b) bình phương $\sigma_0 = 20 \implies \sigma_0^2 = 400$, dùng $\chi^2(99)$.`,
        solutionSteps: [
          {
            title: "Tính đặc trưng mẫu từ bảng số liệu",
            body: R`Các trung điểm lần lượt là $110,\ 130,\ 150,\ 170,\ 200$ ($n = 100$):
$$\overline{x} = \frac{110(14)+130(25)+150(30)+170(20)+200(11)}{100} = \frac{14\,890}{100} = 148{,}9\text{ KW/tháng}.$$
$$s^2 = \frac{1}{99}\sum_{i=1}^5 n_i(x_i - 148{,}9)^2 = \frac{67\,779}{99} \approx 684{,}6364 \implies s \approx 26{,}1656\text{ KW/tháng}.$$`
          },
          {
            title: "Câu a) Kiểm định định mức tiêu thụ điện μ₀ = 140",
            body: R`<b>Bước 1:</b> Đặt $\begin{cases} H: \mu = 140 \\ K: \mu \neq 140 \end{cases}$ (2 phía, $\alpha = 0{,}05$). Vì $n = 100 \ge 30$, dùng thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim N(0,1)$.<br><b>Bước 2:</b> Tra Bảng 3: $u_{0{,}025} = 1{,}96 \implies W = \{|t| > 1{,}96\}$.<br><b>Bước 3:</b>
$$t_{\text{qs}} = \frac{148{,}9 - 140}{26{,}1656 / \sqrt{100}} = \frac{8{,}9}{2{,}6166} \approx 3{,}4014.$$
Vì $|t_{\text{qs}}| = 3{,}4014 > 1{,}96$ nên <b>bác bỏ $H$, chấp nhận $K$</b>: mức tiêu thụ điện trung bình hiện nay đã tăng lên khác $140\text{ KW/tháng}$, nên <b>cần thay đổi định mức</b>.`
          },
          {
            title: "Câu b) Kiểm định mức độ biến động σ₀ = 20 (σ₀² = 400)",
            body: R`<b>Bước 1:</b> Đặt $\begin{cases} H: \sigma^2 = 400 \\ K: \sigma^2 \neq 400 \end{cases}$ ($\alpha = 0{,}05$). Thống kê $\chi^2 = \dfrac{(n-1)s^2}{\sigma_0^2} \sim \chi^2(99)$.<br><b>Bước 2:</b> Với bậc tự do $\nu = 99$, giá trị tới hạn chính xác là $\chi^2(99;\ 0{,}975) \approx 73{,}3611$ và $\chi^2(99;\ 0{,}025) \approx 128{,}4220$ (theo xấp xỉ chuẩn $\frac{1}{2}(\pm u_{\alpha/2} + \sqrt{2\nu-1})^2 \approx [72{,}91;\ 127{,}93]$).<br>Miền bác bỏ $W = \{\chi^2 < 73{,}3611 \text{ hoặc } \chi^2 > 128{,}4220\}$.<br><b>Bước 3:</b>
$$\chi^2_{\text{qs}} = \frac{99 \cdot 684{,}6364}{400} = \frac{67\,779}{400} = 169{,}4475.$$
Vì $\chi^2_{\text{qs}} = 169{,}4475 > 128{,}4220$ nên <b>bác bỏ $H$</b>: mức độ biến động lượng điện tiêu thụ hiện nay đã <b>tăng lên</b> đáng kể.`
          }
        ],
        finalAnswer: R`a) $t_{\text{qs}} \approx 3{,}4014 > 1{,}96 \implies$ Cần thay đổi định mức; b) $\chi^2_{\text{qs}} \approx 169{,}4475 > 128{,}4220 \implies$ Độ biến động đã tăng lên.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.1",
      exercise: {
        id: "bt-5-48",
        source: "Bài tập 48 – Chương 5 (tr. 369–370)",
        title: "Bài toán tổng hợp về hàm lượng dầu trong trái cây (n = 225)",
        statement: R`Hàm lượng dầu trung bình trong một loại trái cây lúc đầu là $5\%$. Sau khi bón phân N, kiểm tra một số trái thu được bảng sau:<br><table class="data-table center"><tr><th>Hàm lượng dầu (%)</th><td>1–5</td><td>5–9</td><td>9–13</td><td>13–17</td><td>17–21</td><td>21–25</td><td>25–29</td><td>29–33</td><td>33–37</td></tr><tr><th>Số trái ($n_i$)</th><td>51</td><td>47</td><td>39</td><td>36</td><td>32</td><td>8</td><td>7</td><td>3</td><td>2</td></tr></table>a) Kiểm định xem phân N có làm thay đổi hàm lượng dầu trung bình không ($\alpha = 1\%$).<br>b) Ước lượng hàm lượng dầu trung bình sau khi chăm bón với độ tin cậy $99{,}73\%$.<br>c) Muốn ước lượng hàm lượng dầu trung bình với độ chính xác $0{,}8\%$ thì độ tin cậy đạt được là bao nhiêu?<br>d) Những trái có hàm lượng từ $21\%$ trở lên gọi là loại A. Ước lượng tỷ lệ loại A với độ tin cậy $95\%$.<br>e) Có thể xem phương sai hàm lượng dầu là $500$ được không với $\alpha = 5\%$ (giả thiết phân phối chuẩn)?`,
        hint: R`Tổng cỡ mẫu $n = 225$ ($\sqrt{n} = 15$), tính $\overline{x} = 11{,}5333$, $s^2 = 53$. Độ tin cậy $99{,}73\%$ ứng với $u = 3$.`,
        solutionSteps: [
          {
            title: "Tính đặc trưng mẫu (n = 225)",
            body: R`Trung điểm các khoảng là $3, 7, 11, 15, 19, 23, 27, 31, 35$. Với $n = 225$:
$$\overline{x} = \frac{3(51)+7(47)+11(39)+15(36)+19(32)+23(8)+27(7)+31(3)+35(2)}{225} = \frac{2\,595}{225} \approx 11{,}5333\%.$$
$$s^2 = \frac{1}{224}\sum_{i=1}^9 n_i(x_i - \overline{x})^2 = \frac{11\,872}{224} = 53 \implies s = \sqrt{53} \approx 7{,}2801\%.$$`
          },
          {
            title: "Câu a) Kiểm định μ₀ = 5% (3 bước, α = 1%)",
            body: R`<b>Bước 1:</b> Đặt $\begin{cases} H: \mu = 5 \\ K: \mu \neq 5 \end{cases}$ (2 phía). Thống kê $t = \dfrac{\overline{x} - 5}{s/\sqrt{225}} \sim N(0,1)$.<br><b>Bước 2:</b> Tra Bảng 3 với $\alpha = 0{,}01 \implies u_{0{,}005} = 2{,}58$, $W = \{|t| > 2{,}58\}$.<br><b>Bước 3:</b>
$$t_{\text{qs}} = \frac{11{,}5333 - 5}{7{,}2801 / 15} = \frac{6{,}5333}{0{,}4853} \approx 13{,}4613.$$
Vì $|t_{\text{qs}}| = 13{,}4613 > 2{,}58$ nên <b>bác bỏ $H$</b>: phân N thực sự làm thay đổi (tăng) hàm lượng dầu trung bình.`
          },
          {
            title: "Câu b, c, d) Khoảng tin cậy μ, độ tin cậy và tỷ lệ loại A",
            body: R`<b>b) KTC $99{,}73\%$ cho $\mu$:</b> Có $2\Phi(u) - 1 = 0{,}9973 \implies \Phi(u) = 0{,}99865 \implies u = 3{,}00$.
$$\varepsilon = 3 \cdot \frac{\sqrt{53}}{15} \approx 1{,}4560\% \implies \mu \in [10{,}0773\%;\ 12{,}9894\%].$$
<b>c) Độ tin cậy khi $\varepsilon = 0{,}8\%$:</b>
$$u = \frac{\varepsilon\sqrt{n}}{s} = \frac{0{,}8 \cdot 15}{\sqrt{53}} \approx 1{,}6483.$$
Tra Bảng 3: $\Phi(1{,}65) \approx 0{,}9504$ (chính xác $0{,}95035$) $\implies$ độ tin cậy $1 - \alpha = 2\Phi(1{,}6483) - 1 \approx 90{,}07\%$.<br><b>d) KTC $95\%$ cho tỷ lệ loại A ($\ge 21\%$):</b> Số trái loại A là $k = 8 + 7 + 3 + 2 = 20 \implies f = \dfrac{20}{225} \approx 0{,}0889$.
$$\varepsilon_p = 1{,}96\sqrt{\frac{0{,}0889(1 - 0{,}0889)}{225}} \approx 0{,}0372 \implies p \in [0{,}0517;\ 0{,}1261]\ (\text{hay } 5{,}17\% \text{ đến } 12{,}61\%).$$`
          },
          {
            title: "Câu e) Kiểm định phương sai σ₀² = 500 (3 bước, α = 5%)",
            body: R`<b>Bước 1:</b> Đặt $\begin{cases} H: \sigma^2 = 500 \\ K: \sigma^2 \neq 500 \end{cases}$ ($\alpha = 0{,}05$). Thống kê $\chi^2 = \dfrac{224\,s^2}{500} \sim \chi^2(224)$.<br><b>Bước 2:</b> Với $\nu = 224$, hai ngưỡng tới hạn là $\chi^2(224;\ 0{,}975) \approx 184{,}4409$ và $\chi^2(224;\ 0{,}025) \approx 267{,}3453$ (xấp xỉ chuẩn cho $[183{,}98;\ 266{,}86]$).<br>Miền bác bỏ $W = \{\chi^2 < 184{,}4409 \text{ hoặc } \chi^2 > 267{,}3453\}$.<br><b>Bước 3:</b>
$$\chi^2_{\text{qs}} = \frac{224 \cdot 53}{500} = 23{,}7440.$$
Vì $23{,}7440 < 184{,}4409$ ($\chi^2_{\text{qs}} \in W$) nên <b>bác bỏ $H$</b>: không thể xem phương sai hàm lượng dầu là $500$ (phương sai thực tế nhỏ hơn rất nhiều).`
          }
        ],
        finalAnswer: R`a) $t_{\text{qs}} \approx 13{,}4613 > 2{,}58 \implies$ Có thay đổi; b) $[10{,}08\%;\ 12{,}99\%]$; c) $\approx 90{,}07\%$; d) $[5{,}17\%;\ 12{,}61\%]$; e) $\chi^2_{\text{qs}} = 23{,}7440 < 184{,}4409 \implies$ Bác bỏ $\sigma^2 = 500$.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.1",
      exercise: {
        id: "bt-5-49",
        source: "Bài tập 49 – Chương 5 (tr. 370)",
        title: "Bài toán tổng hợp về trọng lượng trái cây ở nông trường (n = 361)",
        statement: R`Tại một nông trường, cân thử một số trái cây thu được:<br><table class="data-table center"><tr><th>Trọng lượng (g)</th><td>45–50</td><td>50–55</td><td>55–60</td><td>60–65</td><td>65–70</td><td>70–75</td><td>75–80</td><td>80–85</td><td>85–90</td></tr><tr><th>Số trái ($n_i$)</th><td>2</td><td>11</td><td>25</td><td>74</td><td>187</td><td>43</td><td>16</td><td>2</td><td>1</td></tr></table>a) Ước lượng trọng lượng trung bình của trái cây với độ tin cậy $99\%$.<br>b) Muốn dùng trung bình mẫu này để ước lượng trung bình với độ tin cậy $99\%$ và độ chính xác $0{,}22\text{ g}$, cần thêm ít nhất bao nhiêu trái?<br>c) Những trái nhỏ hơn $60\text{ g}$ là loại 2. Ước lượng tỷ lệ trái loại 2 với độ tin cậy $95\%$.<br>d) Sau đợt kiểm tra, bón thêm phân hóa học làm trọng lượng trung bình đạt $70\text{ g}$. Kiểm định xem loại phân này có làm tăng trọng lượng trung bình không ($\alpha = 1\%$).<br>e) Có tài liệu cho rằng phương sai trọng lượng là $60$. Kiểm định giả thuyết này với $\alpha = 5\%$ (giả sử trọng lượng phân phối chuẩn).`,
        hint: R`Tổng cỡ mẫu $n = 361$ ($\sqrt{n} = 19$). Tính $\overline{x} \approx 66{,}3920\text{ g}$, $s \approx 5{,}4535\text{ g}$.`,
        solutionSteps: [
          {
            title: "Tính đặc trưng mẫu (n = 361)",
            body: R`Trung điểm các khoảng: $47{,}5;\ 52{,}5;\ 57{,}5;\ 62{,}5;\ 67{,}5;\ 72{,}5;\ 77{,}5;\ 82{,}5;\ 87{,}5$. Tổng $n = 361$ ($\sqrt{361} = 19$):
$$\overline{x} = \frac{23\,967{,}5}{361} \approx 66{,}3920\text{ g}, \qquad s^2 = \frac{1}{360}\sum_{i=1}^9 n_i(x_i - \overline{x})^2 \approx 29{,}7411 \implies s \approx 5{,}4535\text{ g}.$$`
          },
          {
            title: "Câu a, b, c) Khoảng tin cậy μ, cỡ mẫu cần thêm và tỷ lệ loại 2",
            body: R`<b>a) KTC $99\%$ cho $\mu$ ($u_{0{,}005} = 2{,}58$):</b>
$$\varepsilon = 2{,}58 \cdot \frac{5{,}4535}{19} \approx 0{,}7405\text{ g} \implies \mu \in [65{,}6514;\ 67{,}1325]\text{ g}.$$
<b>b) Số trái cần thêm ($\varepsilon = 0{,}22\text{ g}$, $99\%$):</b>
$$n_{\text{cần}} \ge \left(\frac{2{,}58 \cdot 5{,}4535}{0{,}22}\right)^2 \approx 4\,090{,}2 \implies n_{\text{cần}} = 4\,091\text{ trái}.$$
Vậy cần cân thêm ít nhất $4\,091 - 361 = 3\,730$ trái.<br><b>c) KTC $95\%$ cho tỷ lệ loại 2 ($< 60\text{ g}$):</b> Số trái loại 2 là $k = 2 + 11 + 25 = 38 \implies f = \dfrac{38}{361} \approx 0{,}1053$.
$$\varepsilon_p = 1{,}96\sqrt{\frac{0{,}1053(1 - 0{,}1053)}{361}} \approx 0{,}0317 \implies p \in [0{,}0736;\ 0{,}1369]\ (\text{hay } 7{,}36\% \text{ đến } 13{,}69\%).$$`
          },
          {
            title: "Câu d) Kiểm định phân bón có làm tăng trọng lượng trung bình (α = 1%)",
            body: R`Mẫu $n = 361$ được lấy <b>trước khi</b> bón phân ($\overline{x} \approx 66{,}3920\text{ g}$); sau khi bón đạt $70\text{ g}$. Để kiểm định phân hóa học có làm tăng trọng lượng không, ta kiểm tra xem trọng lượng trung bình trước khi bón $\mu$ có thực sự nhỏ hơn $70\text{ g}$ hay không:<br><b>Bước 1:</b> Đặt $\begin{cases} H: \mu = 70 \\ K: \mu < 70 \end{cases}$ (1 phía trái, $\alpha = 0{,}01$). Thống kê $t = \dfrac{\overline{x} - 70}{s/\sqrt{361}} \sim N(0,1)$.<br><b>Bước 2:</b> Tra Bảng 3: $-u_{0{,}01} = -2{,}33 \implies W = \{t < -2{,}33\}$.<br><b>Bước 3:</b>
$$t_{\text{qs}} = \frac{66{,}3920 - 70}{5{,}4535 / 19} = \frac{-3{,}6080}{0{,}2870} \approx -12{,}5703.$$
Vì $t_{\text{qs}} = -12{,}5703 < -2{,}33$ nên <b>bác bỏ $H$, chấp nhận $K$</b>: trọng lượng trước bón nhỏ hơn $70\text{ g}$ rõ rệt, tức là loại phân hóa học này thực sự làm tăng trọng lượng trung bình.`
          },
          {
            title: "Câu e) Kiểm định phương sai σ₀² = 60 (3 bước, α = 5%)",
            body: R`<b>Bước 1:</b> Đặt $\begin{cases} H: \sigma^2 = 60 \\ K: \sigma^2 \neq 60 \end{cases}$ ($\alpha = 0{,}05$). Thống kê $\chi^2 = \dfrac{360\,s^2}{60} \sim \chi^2(360)$.<br><b>Bước 2:</b> Với $\nu = 360$, các giá trị tới hạn là $\chi^2(360;\ 0{,}975) \approx 309{,}3278$ và $\chi^2(360;\ 0{,}025) \approx 414{,}4593$ (xấp xỉ chuẩn $[308{,}87;\ 413{,}98]$).<br>Miền bác bỏ $W = \{\chi^2 < 309{,}3278 \text{ hoặc } \chi^2 > 414{,}4593\}$.<br><b>Bước 3:</b>
$$\chi^2_{\text{qs}} = \frac{360 \cdot 29{,}7411}{60} \approx 178{,}4464.$$
Vì $178{,}4464 < 309{,}3278$ ($\chi^2_{\text{qs}} \in W$) nên <b>bác bỏ $H$</b>: không thể chấp nhận phương sai bằng $60$.`
          }
        ],
        finalAnswer: R`a) $[65{,}65;\ 67{,}13]\text{ g}$; b) Thêm $3\,730$ trái; c) $[7{,}36\%;\ 13{,}69\%]$; d) $t_{\text{qs}} \approx -12{,}5703 < -2{,}33 \implies$ Có tăng; e) $\chi^2_{\text{qs}} \approx 178{,}45 < 309{,}33 \implies$ Bác bỏ $\sigma^2 = 60$.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.2",
      exercise: {
        id: "bt-5-50",
        source: "Bài tập 50 – Chương 5 (tr. 370–371)",
        title: "Bảng phân bố 2 chiều về thu nhập và tỷ lệ chi giáo dục (n = 400)",
        statement: R`Khảo sát về thu nhập $Y$ (ngàn đ/tháng) và tỷ lệ thu nhập chi cho giáo dục $X$ ($\%$) ở một số hộ gia đình thu được bảng số liệu:<br><table class="data-table center"><tr><th>$Y \backslash X$</th><th>10–15</th><th>15–20</th><th>20–25</th><th>25–35</th></tr><tr><td><b>200–400</b></td><td>40</td><td>60</td><td></td><td></td></tr><tr><td><b>400–600</b></td><td></td><td>90</td><td>80</td><td></td></tr><tr><td><b>600–800</b></td><td></td><td>30</td><td>50</td><td>20</td></tr><tr><td><b>800–1200</b></td><td></td><td></td><td>20</td><td>10</td></tr></table>a) Ước lượng tỷ lệ chi cho giáo dục trung bình của một hộ với độ tin cậy $95\%$.<br>b) Những hộ có thu nhập trên $800$ ngàn đ/tháng được coi là hộ thu nhập cao. Nếu cho rằng tỷ lệ hộ thu nhập cao là $10\%$, giả thuyết này có chấp nhận được không ($\alpha = 5\%$)?<br>c) Để ước lượng tỷ lệ chi cho giáo dục trung bình với độ chính xác $0{,}5\%$ thì độ tin cậy đạt được là bao nhiêu? Cho biết $\Phi(2{,}338) = 0{,}99$.<br>d) Muốn ước lượng trung bình thu nhập với độ tin cậy $99\%$ và độ chính xác $20$ ngàn đ/tháng thì cần mẫu kích thước bao nhiêu?`,
        hint: R`Cộng biên theo cột cho $X$: $(40,\ 180,\ 150,\ 30)$ và theo hàng cho $Y$: $(100,\ 170,\ 100,\ 30)$, tổng $n = 400$. Chú ý khoảng cuối của $X$ là $25\text{–}35$ (trung điểm $30$) và của $Y$ là $800\text{–}1200$ (trung điểm $1000$).`,
        solutionSteps: [
          {
            title: "Phân phối biên và đặc trưng mẫu của X, Y (n = 400)",
            body: R`Từ bảng 2 chiều, tổng cỡ mẫu $n = 400$:<br>- Biên của $X$ ($\%$ chi giáo dục), trung điểm $12{,}5;\ 17{,}5;\ 22{,}5;\ 30$ với tần số $40,\ 180,\ 150,\ 30$:
$$\overline{x} = \frac{12{,}5(40)+17{,}5(180)+22{,}5(150)+30(30)}{400} = \frac{7\,925}{400} = 19{,}8125\%,$$
$$s_X^2 = \frac{1}{399}\sum n_j(x_j - 19{,}8125)^2 \approx 18{,}2918 \implies s_X \approx 4{,}2769\%.$$
- Biên của $Y$ (thu nhập), trung điểm $300;\ 500;\ 700;\ 1000$ với tần số $100,\ 170,\ 100,\ 30$:
$$\overline{y} = \frac{300(100)+500(170)+700(100)+1000(30)}{400} = 537{,}5\text{ ngàn đ},$$
$$s_Y^2 = \frac{1}{399}\sum m_i(y_i - 537{,}5)^2 \approx 37\,437{,}3434 \implies s_Y \approx 193{,}4873\text{ ngàn đ}.$$`
          },
          {
            title: "Câu a) Ước lượng tỷ lệ chi giáo dục trung bình (95%)",
            body: R`Với $u_{0{,}025} = 1{,}96$ và $n = 400$:
$$\varepsilon_X = 1{,}96 \cdot \frac{4{,}2769}{\sqrt{400}} \approx 0{,}4191\% \implies \mu_X \in [19{,}3934\%;\ 20{,}2316\%].$$`
          },
          {
            title: "Câu b) Kiểm định tỷ lệ hộ thu nhập cao p = 10% (3 bước, α = 5%)",
            body: R`<b>Bước 1:</b> Số hộ thu nhập trên $800$ ngàn đ là $k = 20 + 10 = 30 \implies f = \dfrac{30}{400} = 0{,}075$.<br>Đặt $\begin{cases} H: p = 0{,}10 \\ K: p \neq 0{,}10 \end{cases}$ ($\alpha = 0{,}05$). Kiểm tra $np_0 = 40 \ge 5$, $n(1-p_0) = 360 \ge 5$.<br>Thống kê: $t = \dfrac{f - 0{,}10}{\sqrt{0{,}10 \cdot 0{,}90 / 400}} \sim N(0,1)$.<br><b>Bước 2:</b> Tra Bảng 3: $u_{0{,}025} = 1{,}96 \implies W = \{|t| > 1{,}96\}$.<br><b>Bước 3:</b>
$$t_{\text{qs}} = \frac{0{,}075 - 0{,}10}{\sqrt{\dfrac{0{,}10 \cdot 0{,}90}{400}}} = \frac{-0{,}025}{0{,}015} \approx -1{,}6667.$$
Vì $|t_{\text{qs}}| = 1{,}6667 \le 1{,}96$ nên <b>chấp nhận $H$</b>: giả thuyết tỷ lệ hộ thu nhập cao bằng $10\%$ có thể chấp nhận được ở mức $5\%$.`
          },
          {
            title: "Câu c, d) Độ tin cậy khi ε = 0,5% và cỡ mẫu ước lượng thu nhập",
            body: R`<b>c)</b> Với $\varepsilon = 0{,}5\%$:
$$u = \frac{0{,}5 \cdot \sqrt{400}}{4{,}2769} = \frac{10}{4{,}2769} \approx 2{,}3381.$$
Theo dữ kiện đề cho $\Phi(2{,}338) = 0{,}99$, độ tin cậy đạt được là $1 - \alpha = 2\Phi(u) - 1 = 2(0{,}99) - 1 = 98\%$ (tính chính xác từ Bảng 3 là $98{,}06\%$).<br><b>d)</b> Với độ tin cậy $99\%$ ($u_{0{,}005} = 2{,}58$) và $\varepsilon_Y = 20$:
$$n \ge \left(\frac{2{,}58 \cdot 193{,}4873}{20}\right)^2 \approx (24{,}9599)^2 \approx 622{,}99 \implies n = 623\text{ hộ}.$$`
          }
        ],
        finalAnswer: R`a) $[19{,}39\%;\ 20{,}23\%]$; b) $t_{\text{qs}} \approx -1{,}6667$, $|t_{\text{qs}}| \le 1{,}96 \implies$ Chấp nhận $p = 10\%$; c) $98\%$ (chính xác $98{,}06\%$); d) $n = 623$ hộ.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      exercise: {
        id: "bt-5-51",
        source: "Bài tập 51 – Chương 5 (tr. 371)",
        title: "So sánh tỷ lệ sinh viên nữ ở hai trường Sư phạm (2 phía)",
        statement: R`Điều tra $n_1 = 120$ sinh viên trường Sư phạm Ngoại ngữ thấy có $k_1 = 71$ sinh viên nữ. Điều tra $n_2 = 110$ sinh viên trường Sư phạm Kỹ thuật thấy có $k_2 = 28$ sinh viên nữ. Với mức ý nghĩa $\alpha = 5\%$, hãy kiểm định xem tỷ lệ sinh viên nữ ở hai trường có thể xem là như nhau hay không.`,
        hint: R`So sánh 2 tỷ lệ (2 phía): tính tỷ lệ gộp $f = \frac{71+28}{120+110} = \frac{99}{230}$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
            body: R`Gọi $p_1, p_2$ lần lượt là tỷ lệ sinh viên nữ ở hai trường. Đặt ($\alpha = 0{,}05$):
$$\begin{cases} H: p_1 = p_2 \\ K: p_1 \neq p_2 \end{cases}$$
Tính tần suất mẫu và tần suất gộp:
$$f_1 = \frac{71}{120} \approx 0{,}5917, \qquad f_2 = \frac{28}{110} \approx 0{,}2545, \qquad f = \frac{71 + 28}{120 + 110} = \frac{99}{230} \approx 0{,}4304.$$
Thống kê kiểm định:
$$t = \frac{f_1 - f_2}{\sqrt{f(1 - f)\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}} \sim N(0, 1).$$`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Tra Bảng 3 cho kiểm định 2 phía với $\alpha = 0{,}05$: $u_{0{,}025} = 1{,}96$.<br>Miền bác bỏ: $W = \{|t| > 1{,}96\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$t_{\text{qs}} = \frac{0{,}5917 - 0{,}2545}{\sqrt{0{,}4304(1 - 0{,}4304)\left(\dfrac{1}{120} + \dfrac{1}{110}\right)}} = \frac{0{,}3371}{0{,}0654} \approx 5{,}1580.$$
Vì $|t_{\text{qs}}| = 5{,}1580 > 1{,}96$ ($t_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. Tỷ lệ sinh viên nữ ở hai trường không thể xem là như nhau (trường SP Ngoại ngữ cao hơn rõ rệt).`
          }
        ],
        finalAnswer: R`$t_{\text{qs}} \approx 5{,}1580 > 1{,}96 \implies$ Bác bỏ $H$, tỷ lệ sinh viên nữ ở hai trường khác nhau.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      exercise: {
        id: "bt-5-52",
        source: "Bài tập 52 – Chương 5 (tr. 371)",
        title: "So sánh tỷ lệ sản phẩm hỏng giữa ca ngày và ca đêm",
        statement: R`Kiểm tra $230$ sản phẩm của ca ngày phát hiện $4$ sản phẩm hỏng. Kiểm tra $160$ sản phẩm của ca đêm phát hiện $3$ sản phẩm hỏng. Với mức ý nghĩa $\alpha = 1\%$, hãy kiểm định xem tỷ lệ sản phẩm hỏng có phụ thuộc vào ca sản xuất (ngày hay đêm) hay không.`,
        hint: R`So sánh 2 tỷ lệ (2 phía) ở mức $\alpha = 1\%$ ($u_{0{,}005} = 2{,}58$).`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
            body: R`Gọi $p_1, p_2$ lần lượt là tỷ lệ sản phẩm hỏng ở ca ngày và ca đêm. Tỷ lệ hỏng không phụ thuộc vào ca sản xuất nghĩa là $p_1 = p_2$. Đặt ($\alpha = 0{,}01$):
$$\begin{cases} H: p_1 = p_2 \\ K: p_1 \neq p_2 \end{cases}$$
Tính các tần suất:
$$f_1 = \frac{4}{230} \approx 0{,}0174, \qquad f_2 = \frac{3}{160} = 0{,}01875, \qquad f = \frac{4 + 3}{230 + 160} = \frac{7}{390} \approx 0{,}0179.$$
Thống kê kiểm định: $t = \dfrac{f_1 - f_2}{\sqrt{f(1 - f)\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}}$.`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Tra Bảng 3 cho kiểm định 2 phía với $\alpha = 0{,}01$: $u_{0{,}005} = 2{,}58$.<br>Miền bác bỏ: $W = \{|t| > 2{,}58\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$t_{\text{qs}} = \frac{0{,}01739 - 0{,}01875}{\sqrt{0{,}01795 \cdot 0{,}98205 \left(\dfrac{1}{230} + \dfrac{1}{160}\right)}} = \frac{-0{,}00136}{0{,}01367} \approx -0{,}0994.$$
(Lưu ý: vì số phế phẩm ít nên kỳ vọng ô hỏng hơi nhỏ; kiểm định chính xác Fisher cũng cho $p\text{-value} = 1{,}000 > 0{,}01$.)<br>Vì $|t_{\text{qs}}| = 0{,}0994 \le 2{,}58$ ($t_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: chưa có bằng chứng cho thấy tỷ lệ sản phẩm hỏng phụ thuộc vào ca sản xuất.`
          }
        ],
        finalAnswer: R`$t_{\text{qs}} \approx -0{,}0994$, $|t_{\text{qs}}| \le 2{,}58 \implies$ Chấp nhận $H$ (tỷ lệ hỏng không phụ thuộc ca sản xuất).`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      exercise: {
        id: "bt-5-53",
        source: "Bài tập 53 – Chương 5 (tr. 371–372)",
        title: "So sánh trọng lượng trái cây ở hai nông trường (mẫu lớn)",
        statement: R`Tại nông trường I, cân thử $n_1 = 100$ trái cây thu được:<br><table class="data-table center"><tr><th>Trọng lượng (g)</th><td>35–55</td><td>55–75</td><td>75–95</td><td>95–115</td><td>115–135</td><td>135–155</td><td>155–175</td></tr><tr><th>Số trái ($n_{1i}$)</th><td>3</td><td>10</td><td>25</td><td>35</td><td>20</td><td>6</td><td>1</td></tr></table>Tại nông trường II, cân thử $n_2 = 361$ trái cây thu được:<br><table class="data-table center"><tr><th>Trọng lượng (g)</th><td>45–50</td><td>50–55</td><td>55–60</td><td>60–65</td><td>65–70</td><td>70–75</td><td>75–80</td><td>80–85</td><td>85–90</td></tr><tr><th>Số trái ($n_{2i}$)</th><td>2</td><td>11</td><td>25</td><td>74</td><td>187</td><td>43</td><td>16</td><td>2</td><td>1</td></tr></table>Với mức ý nghĩa $\alpha = 1\%$, kiểm định xem trọng lượng trung bình của trái cây ở hai nông trường có thể xem là bằng nhau hay không.`,
        hint: R`Hai mẫu lớn ($n_1 = 100 \ge 30$, $n_2 = 361 \ge 30$) $\implies$ tính $\overline{x}_1, s_1^2$ và $\overline{x}_2, s_2^2$ từ hai bảng rồi dùng thống kê chuẩn tắc $N(0,1)$.`,
        solutionSteps: [
          {
            title: "Bước 1: Đặc trưng hai mẫu, giả thuyết và thống kê",
            body: R`Tính từ bảng số liệu:<br>- Nông trường I ($n_1 = 100$, trung điểm $45, 65, 85, 105, 125, 145, 165$):
$$\overline{x}_1 = \frac{10\,120}{100} = 101{,}2\text{ g}, \qquad s_1^2 = 571{,}2727 \implies s_1 \approx 23{,}9013\text{ g}.$$
- Nông trường II ($n_2 = 361$, trung điểm $47{,}5;\ 52{,}5;\ \dots;\ 87{,}5$):
$$\overline{x}_2 = \frac{23\,967{,}5}{361} \approx 66{,}3920\text{ g}, \qquad s_2^2 \approx 29{,}7411 \implies s_2 \approx 5{,}4535\text{ g}.$$
Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases}$ ($\alpha = 0{,}01$). Do $n_1, n_2 \ge 30$, dùng thống kê $t = \dfrac{\overline{x}_1 - \overline{x}_2}{\sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}} \sim N(0, 1)$.`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Tra Bảng 3 cho kiểm định 2 phía với $\alpha = 0{,}01$: $u_{0{,}005} = 2{,}58$.<br>Miền bác bỏ: $W = \{|t| > 2{,}58\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$t_{\text{qs}} = \frac{101{,}2 - 66{,}3920}{\sqrt{\dfrac{571{,}2727}{100} + \dfrac{29{,}7411}{361}}} = \frac{34{,}8080}{\sqrt{5{,}7127 + 0{,}0824}} = \frac{34{,}8080}{2{,}4073} \approx 14{,}4593.$$
Vì $|t_{\text{qs}}| = 14{,}4593 > 2{,}58$ ($t_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>: trọng lượng trung bình của trái cây ở hai nông trường khác nhau rất rõ rệt.`
          }
        ],
        finalAnswer: R`$\overline{x}_1 = 101{,}2$, $\overline{x}_2 \approx 66{,}3920$; $t_{\text{qs}} \approx 14{,}4593 > 2{,}58 \implies$ Bác bỏ $H$ (không bằng nhau).`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      exercise: {
        id: "bt-5-54",
        source: "Bài tập 54 – Chương 5 (tr. 372)",
        title: "So sánh đường kính trục máy từ hai máy tiện (mẫu nhỏ)",
        statement: R`Đo đường kính (mm) của $20$ trục máy do máy tiện thứ nhất sản xuất thu được:<br>$250,\ 249,\ 251,\ 253,\ 248,\ 250,\ 250,\ 252,\ 257,\ 245,\ 247,\ 249,\ 249,\ 250,\ 280,\ 250,\ 247,\ 253,\ 256,\ 248$.<br>Giả sử đường kính các trục máy có phân phối chuẩn. Đối với máy tiện thứ hai, đo $22$ trục máy và tính được $\overline{y} = 249{,}8$, $s_2^2 = 56{,}2$. Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem đường kính trung bình của hai máy có giống nhau không.`,
        hint: R`Từ $20$ số liệu của máy 1 tính $\overline{x} = 251{,}7$ và $s_1^2 \approx 52{,}8526$ (gần với $s_2^2 = 56{,}2$) $\implies$ dùng Student với phương sai gộp và bậc tự do $\nu = 20 + 22 - 2 = 40$.`,
        solutionSteps: [
          {
            title: "Bước 1: Tính đặc trưng máy 1, đặt giả thuyết và thống kê",
            body: R`Từ $n_1 = 20$ số liệu của máy tiện thứ nhất:
$$\sum_{i=1}^{20} x_i = 5\,034 \implies \overline{x} = \frac{5\,034}{20} = 251{,}7\text{ mm},$$
$$s_1^2 = \frac{1}{19}\sum_{i=1}^{20}(x_i - 251{,}7)^2 = \frac{1\,004{,}2}{19} \approx 52{,}8526 \implies s_1 \approx 7{,}2700\text{ mm}.$$
Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases}$ (2 phía, $\alpha = 0{,}05$).<br>Do $n_1 = 20, n_2 = 22$ và $s_1^2 \approx 52{,}85$ rất gần $s_2^2 = 56{,}2$ (giả thiết $\sigma_1^2 = \sigma_2^2$), dùng thống kê Student với phương sai gộp $s_p^2$ và $\nu = 20 + 22 - 2 = 40$.`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Tra Bảng 4 với $\nu = 40$, $\alpha/2 = 0{,}025$: $t(40;\ 0{,}025) = 2{,}021$.<br>Miền bác bỏ: $W = \{|t| > 2{,}021\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$s_p^2 = \frac{19 \cdot 52{,}8526 + 21 \cdot 56{,}2}{40} = \frac{1\,004{,}2 + 1\,180{,}2}{40} = \frac{2\,184{,}4}{40} = 54{,}61 \implies s_p \approx 7{,}3899.$$
$$t_{\text{qs}} = \frac{251{,}7 - 249{,}8}{7{,}3899\sqrt{\dfrac{1}{20} + \dfrac{1}{22}}} = \frac{1{,}9}{7{,}3899 \cdot 0{,}3090} \approx 0{,}8322.$$
(Nếu dùng Welch: $\nu \approx 40$, $t_{\text{qs}} \approx 0{,}8334$, kết quả như nhau.)<br>Vì $|t_{\text{qs}}| = 0{,}8322 \le 2{,}021$ ($t_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: đường kính trung bình của trục máy do hai máy sản xuất có thể xem là giống nhau.`
          }
        ],
        finalAnswer: R`$\overline{x} = 251{,}7$, $s_1^2 \approx 52{,}8526$; $t_{\text{qs}} \approx 0{,}8322 \le 2{,}021 \implies$ Chấp nhận $H$.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      exercise: {
        id: "bt-5-55",
        source: "Bài tập 55 – Chương 5 (tr. 372)",
        title: "So sánh trọng lượng hai giống vịt (mẫu lớn, α = 10%)",
        statement: R`Hai giống vịt được nuôi trong $4$ tháng. Lấy mẫu $n_1 = 50$ ở giống thứ nhất thu được $\overline{x}_1 = 1{,}9\text{ kg}$ và $s_1^2 = 1$. Lấy mẫu $n_2 = 80$ ở giống thứ hai thu được $\overline{x}_2 = 2{,}0\text{ kg}$ và $s_2^2 = 0{,}8$. Với mức ý nghĩa $\alpha = 10\%$, kiểm định xem hai giống vịt này có cùng trọng lượng trung bình hay không.`,
        hint: R`Hai mẫu lớn ($n_1 = 50 \ge 30$, $n_2 = 80 \ge 30$), kiểm định 2 phía ở $\alpha = 10\% \implies u_{0{,}05} = 1{,}645$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
            body: R`Đặt cặp giả thuyết kiểm định hai phía ($\alpha = 0{,}10$):
$$\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases}$$
Do $n_1 = 50 \ge 30$ và $n_2 = 80 \ge 30$, dùng thống kê chuẩn tắc:
$$t = \frac{\overline{x}_1 - \overline{x}_2}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}} \sim N(0, 1).$$`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Tra Bảng 3 với $\alpha/2 = 0{,}05$: $u_{0{,}05} = 1{,}645$.<br>Miền bác bỏ: $W = \{|t| > 1{,}645\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$t_{\text{qs}} = \frac{1{,}9 - 2{,}0}{\sqrt{\dfrac{1}{50} + \dfrac{0{,}8}{80}}} = \frac{-0{,}1}{\sqrt{0{,}02 + 0{,}01}} = \frac{-0{,}1}{\sqrt{0{,}03}} \approx -0{,}5774.$$
Vì $|t_{\text{qs}}| = 0{,}5774 \le 1{,}645$ ($t_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. Ở mức ý nghĩa $10\%$, hai giống vịt có thể xem là có cùng trọng lượng trung bình.`
          }
        ],
        finalAnswer: R`$t_{\text{qs}} \approx -0{,}5774$, $|t_{\text{qs}}| \le 1{,}645 \implies$ Chấp nhận $H$ (hai giống vịt có cùng trọng lượng trung bình).`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      exercise: {
        id: "bt-5-56",
        source: "Bài tập 56 – Chương 5 (tr. 372)",
        title: "So sánh doanh số đại lý có và không có khuyến mãi (σ₁ = σ₂)",
        statement: R`Chọn ngẫu nhiên $20$ đại lý có áp dụng khuyến mãi thu được số lượng bán trung bình mỗi ngày là $\overline{x}_1 = 140$ sản phẩm, độ lệch chuẩn mẫu $s_1 = 12$. Tại $22$ đại lý không khuyến mãi thu được $\overline{x}_2 = 120$ và $s_2 = 10$. Giả sử lượng hàng bán ra có phân phối chuẩn và hai mẫu có phương sai bằng nhau. Với mức ý nghĩa $\alpha = 5\%$, hãy kiểm định xem khuyến mãi có làm <b>tăng</b> số lượng hàng bán ra hay không.`,
        hint: R`Mẫu nhỏ, phương sai bằng nhau $\implies$ dùng Student $t(20+22-2) = t(40)$ với phương sai gộp $s_p^2$, kiểm định 1 phía phải $K: \mu_1 > \mu_2$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
            body: R`Gọi $\mu_1, \mu_2$ lần lượt là lượng bán trung bình ở nhóm có và không có khuyến mãi. Đặt kiểm định phía phải ($\alpha = 0{,}05$):
$$\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 > \mu_2 \end{cases}$$
Do $\sigma_1^2 = \sigma_2^2$, dùng thống kê Student $t = \dfrac{\overline{x}_1 - \overline{x}_2}{s_p\sqrt{\frac{1}{n_1} + \frac{1}{n_2}}} \sim t(n_1 + n_2 - 2) = t(40)$.`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Tra Bảng 4 với $\nu = 40$, phía phải $\alpha = 0{,}05$: $t(40;\ 0{,}05) = 1{,}684$.<br>Miền bác bỏ: $W = \{t > 1{,}684\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$s_p^2 = \frac{19 \cdot 12^2 + 21 \cdot 10^2}{40} = \frac{2\,736 + 2\,100}{40} = 120{,}9 \implies s_p \approx 10{,}9955.$$
$$t_{\text{qs}} = \frac{140 - 120}{10{,}9955 \sqrt{\dfrac{1}{20} + \dfrac{1}{22}}} = \frac{20}{10{,}9955 \cdot 0{,}3090} \approx 5{,}8873.$$
Vì $t_{\text{qs}} = 5{,}8873 > 1{,}684$ ($t_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. Hình thức khuyến mãi thực sự làm tăng số lượng hàng bán ra.`
          }
        ],
        finalAnswer: R`$s_p^2 = 120{,}9$, $t_{\text{qs}} \approx 5{,}8873 > 1{,}684 \implies$ Bác bỏ $H$, khuyến mãi làm tăng doanh số.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      exercise: {
        id: "bt-5-57",
        source: "Bài tập 57 – Chương 5 (tr. 372–373)",
        title: "So sánh lượng hàng bán giữa bao bì cũ và bao bì mới (α = 1%)",
        statement: R`Một công ty kiểm tra hiệu quả của việc thay đổi kiểu đóng gói sản phẩm với hai mẫu độc lập:<br>- Mẫu $1$: $n_1 = 35$ đại lý bán gói cũ có $\overline{x}_1 = 560$ (gói/tháng), $s_1 = 20$.<br>- Mẫu $2$: $n_2 = 35$ đại lý bán gói mới có $\overline{x}_2 = 580$ (gói/tháng), $s_2 = 30$.<br>Với mức ý nghĩa $\alpha = 1\%$, đánh giá xem việc thay đổi kiểu đóng gói có thực sự làm <b>tăng</b> số lượng hàng bán ra hay không.`,
        hint: R`Gói mới tăng doanh số $\iff \mu_2 > \mu_1 \iff \mu_1 < \mu_2$. Với $t = \overline{x}_1 - \overline{x}_2$ đây là kiểm định 1 phía trái ($-u_{0{,}01} = -2{,}33$).`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
            body: R`Gọi $\mu_1, \mu_2$ lần lượt là lượng bán trung bình của gói cũ và gói mới. Đặt ($\alpha = 0{,}01$):
$$\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 < \mu_2 \end{cases}$$
Vì $n_1 = n_2 = 35 \ge 30$, dùng thống kê $t = \dfrac{\overline{x}_1 - \overline{x}_2}{\sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}} \sim N(0, 1)$.`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Tra Bảng 3 cho kiểm định phía trái với $\alpha = 0{,}01$: $-u_{0{,}01} = -2{,}33$.<br>Miền bác bỏ: $W = \{t < -2{,}33\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$t_{\text{qs}} = \frac{560 - 580}{\sqrt{\dfrac{20^2}{35} + \dfrac{30^2}{35}}} = \frac{-20}{\sqrt{\dfrac{1\,300}{35}}} = \frac{-20}{6{,}0945} \approx -3{,}2817.$$
Vì $t_{\text{qs}} = -3{,}2817 < -2{,}33$ ($t_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. Việc thay đổi kiểu đóng gói thực sự làm tăng lượng hàng bán ra.`
          }
        ],
        finalAnswer: R`$t_{\text{qs}} \approx -3{,}2817 < -2{,}33 \implies$ Bác bỏ $H$, đóng gói mới làm tăng doanh số.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      exercise: {
        id: "bt-5-59",
        source: "Bài tập 59 – Chương 5 (tr. 373)",
        title: "So sánh tỷ lệ hộ sử dụng vốn hiệu quả ở hai huyện (1 phía phải)",
        statement: R`Lấy số liệu thực tế từ các hộ gia đình vay vốn của Ngân hàng Nông nghiệp tại hai huyện:<br>- Huyện A: $n_1 = 2000$ hộ vay, có $k_1 = 1692$ hộ sử dụng vốn hiệu quả.<br>- Huyện B: $n_2 = 1000$ hộ vay, có $k_2 = 810$ hộ sử dụng vốn hiệu quả.<br>Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem tỷ lệ hộ sử dụng vốn hiệu quả ở huyện A có <b>cao hơn</b> huyện B hay không.`,
        hint: R`Kiểm định phía phải $K: p_1 > p_2$ với $u_{0{,}05} = 1{,}645$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
            body: R`Gọi $p_1, p_2$ lần lượt là tỷ lệ sử dụng vốn hiệu quả ở huyện A và huyện B. Đặt ($\alpha = 0{,}05$):
$$\begin{cases} H: p_1 = p_2 \\ K: p_1 > p_2 \end{cases}$$
Tính tần suất mẫu và tần suất gộp:
$$f_1 = \frac{1\,692}{2\,000} = 0{,}846, \qquad f_2 = \frac{810}{1\,000} = 0{,}810, \qquad f = \frac{1\,692 + 810}{2\,000 + 1\,000} = \frac{2\,502}{3\,000} = 0{,}834.$$
Thống kê $t = \dfrac{f_1 - f_2}{\sqrt{f(1-f)\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}} \sim N(0, 1)$.`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Tra Bảng 3 cho kiểm định phía phải mức $\alpha = 0{,}05$: $u_{0{,}05} = 1{,}645$.<br>Miền bác bỏ: $W = \{t > 1{,}645\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$t_{\text{qs}} = \frac{0{,}846 - 0{,}810}{\sqrt{0{,}834 \cdot 0{,}166 \left(\dfrac{1}{2\,000} + \dfrac{1}{1\,000}\right)}} = \frac{0{,}036}{0{,}01441} \approx 2{,}4982.$$
Vì $t_{\text{qs}} = 2{,}4982 > 1{,}645$ ($t_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. Tỷ lệ hộ sử dụng vốn hiệu quả ở huyện A cao hơn huyện B.`
          }
        ],
        finalAnswer: R`$t_{\text{qs}} \approx 2{,}4982 > 1{,}645 \implies$ Bác bỏ $H$, tỷ lệ ở huyện A cao hơn huyện B.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      exercise: {
        id: "bt-5-60",
        source: "Bài tập 60 – Chương 5 (tr. 373)",
        title: "So sánh tỷ lệ phế phẩm giữa hai dây chuyền (α = 0,08)",
        statement: R`Kiểm tra ngẫu nhiên hai dây chuyền sản xuất:<br>- Dây chuyền $1$: $n_1 = 200$ sản phẩm, có $k_1 = 15$ phế phẩm.<br>- Dây chuyền $2$: $n_2 = 300$ sản phẩm, có $k_2 = 21$ phế phẩm.<br>Kiểm định xem dây chuyền nào làm việc tốt hơn (tức có tỷ lệ phế phẩm thấp hơn) với mức ý nghĩa $\alpha = 0{,}08$.`,
        hint: R`Ta có $f_1 = 0{,}075 > f_2 = 0{,}070$, nên kiểm định phía phải $K: p_1 > p_2$ (dây chuyền 2 tốt hơn). Tra Bảng 3 tìm $u_{0{,}08}$ sao cho $\Phi(u) = 0{,}92 \implies u_{0{,}08} \approx 1{,}4051$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
            body: R`Tính tần suất phế phẩm mẫu:
$$f_1 = \frac{15}{200} = 0{,}075, \qquad f_2 = \frac{21}{300} = 0{,}070, \qquad f = \frac{15 + 21}{200 + 300} = \frac{36}{500} = 0{,}072.$$
Vì $f_1 > f_2$, ta kiểm định xem dây chuyền $2$ có tỷ lệ phế phẩm thấp hơn không ($\alpha = 0{,}08$):
$$\begin{cases} H: p_1 = p_2 \\ K: p_1 > p_2 \end{cases}$$
Thống kê $t = \dfrac{f_1 - f_2}{\sqrt{f(1-f)\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}} \sim N(0, 1)$.`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Với $\alpha = 0{,}08$, tra Bảng 3 tại $\Phi(u) = 1 - 0{,}08 = 0{,}92$ (ta có $\Phi(1{,}40) = 0{,}9192$, $\Phi(1{,}41) = 0{,}9207$): $u_{0{,}08} \approx 1{,}4051$.<br>Miền bác bỏ: $W = \{t > 1{,}4051\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$t_{\text{qs}} = \frac{0{,}075 - 0{,}070}{\sqrt{0{,}072 \cdot 0{,}928 \left(\dfrac{1}{200} + \dfrac{1}{300}\right)}} = \frac{0{,}005}{0{,}02359} \approx 0{,}2119.$$
Vì $t_{\text{qs}} = 0{,}2119 \le 1{,}4051$ ($t_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. Chưa đủ cơ sở kết luận dây chuyền nào làm việc tốt hơn; chất lượng hai dây chuyền có thể xem là như nhau.`
          }
        ],
        finalAnswer: R`$t_{\text{qs}} \approx 0{,}2119 \le 1{,}4051 \implies$ Chấp nhận $H$ (hai dây chuyền có chất lượng như nhau).`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      exercise: {
        id: "bt-5-61",
        source: "Bài tập 61 – Chương 5 (tr. 373)",
        title: "So sánh tỷ lệ nảy mầm giữa hai phương pháp gieo hạt",
        statement: R`Có hai phương pháp gieo hạt cho cùng một loại giống:<br>- Phương pháp A: gieo $n_1 = 125$ hạt, có $k_1 = 90$ hạt nảy mầm.<br>- Phương pháp B: gieo $n_2 = 100$ hạt, có $k_2 = 85$ hạt nảy mầm.<br>Kiểm định sơ bộ xem phương pháp gieo nào cho tỷ lệ nảy mầm cao hơn với mức ý nghĩa $\alpha = 0{,}05$.`,
        hint: R`Vì $f_A = 0{,}72 < f_B = 0{,}85$, kiểm định một phía trái $K: p_A < p_B$ (phương pháp B tốt hơn) với ngưỡng $-u_{0{,}05} = -1{,}645$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
            body: R`Tính tần suất mẫu và tần suất gộp:
$$f_A = \frac{90}{125} = 0{,}72, \qquad f_B = \frac{85}{100} = 0{,}85, \qquad f = \frac{90 + 85}{125 + 100} = \frac{175}{225} = \frac{7}{9} \approx 0{,}7778.$$
Vì $f_A < f_B$, ta kiểm định xem phương pháp B có tỷ lệ nảy mầm cao hơn không ($\alpha = 0{,}05$):
$$\begin{cases} H: p_A = p_B \\ K: p_A < p_B \end{cases}$$
Thống kê $t = \dfrac{f_A - f_B}{\sqrt{f(1-f)\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}} \sim N(0, 1)$.`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Tra Bảng 3 cho kiểm định phía trái với $\alpha = 0{,}05$: $-u_{0{,}05} = -1{,}645$.<br>Miền bác bỏ: $W = \{t < -1{,}645\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$t_{\text{qs}} = \frac{0{,}72 - 0{,}85}{\sqrt{0{,}7778 \cdot 0{,}2222 \left(\dfrac{1}{125} + \dfrac{1}{100}\right)}} = \frac{-0{,}13}{0{,}05578} \approx -2{,}3307.$$
Vì $t_{\text{qs}} = -2{,}3307 < -1{,}645$ ($t_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. Với mức ý nghĩa $5\%$, phương pháp gieo B cho tỷ lệ nảy mầm cao hơn phương pháp A.`
          }
        ],
        finalAnswer: R`$t_{\text{qs}} \approx -2{,}3307 < -1{,}645 \implies$ Bác bỏ $H$, phương pháp B cho tỷ lệ nảy mầm cao hơn.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      exercise: {
        id: "bt-5-62",
        source: "Bài tập 62 – Chương 5 (tr. 373–374)",
        title: "Kiểm định tỷ lệ nam/nữ và tỷ lệ bệnh phổi ở công nhân ngành than",
        statement: R`Kiểm tra ngẫu nhiên $1000$ công nhân ngành than, gồm $550$ công nhân nam và $450$ công nhân nữ. Ghi nhận số người mắc bệnh phổi:<br>- Nam: $30$ người mắc bệnh phổi.<br>- Nữ: $24$ người mắc bệnh phổi.<br>Với mức ý nghĩa $\alpha = 5\%$, hãy kiểm định:<br>1. Tỉ lệ công nhân nam và nữ trong ngành than có như nhau hay không?<br>2. Tỉ lệ công nhân mắc bệnh phổi ở nam có cao hơn ở nữ hay không?`,
        hint: R`Ý (1) kiểm định 1 tỷ lệ nam $H: p_{\text{nam}} = 0{,}5$ vs $K: p_{\text{nam}} \neq 0{,}5$ (2 phía); Ý (2) so sánh 2 tỷ lệ $H: p_1 = p_2$ vs $K: p_1 > p_2$ (1 phía phải).`,
        solutionSteps: [
          {
            title: "Ý 1) Kiểm định tỉ lệ công nhân nam và nữ có như nhau (p₀ = 0,5)",
            body: R`Tỉ lệ nam và nữ bằng nhau tương đương với $p_{\text{nam}} = 0{,}5$.<br><b>Bước 1:</b> Đặt $\begin{cases} H: p_{\text{nam}} = 0{,}5 \\ K: p_{\text{nam}} \neq 0{,}5 \end{cases}$ ($\alpha = 0{,}05$). Với $n = 1000$, $f = \dfrac{550}{1000} = 0{,}55$. Thống kê $t = \dfrac{f - 0{,}5}{\sqrt{0{,}5\cdot 0{,}5 / n}} \sim N(0,1)$.<br><b>Bước 2:</b> $u_{0{,}025} = 1{,}96 \implies W = \{|t| > 1{,}96\}$.<br><b>Bước 3:</b>
$$t_{\text{qs}} = \frac{0{,}55 - 0{,}5}{\sqrt{\dfrac{0{,}5 \cdot 0{,}5}{1\,000}}} = \frac{0{,}05}{0{,}01581} \approx 3{,}1623.$$
Vì $|t_{\text{qs}}| = 3{,}1623 > 1{,}96$ nên <b>bác bỏ $H$</b>: tỉ lệ công nhân nam và nữ trong ngành than không như nhau (nam nhiều hơn).`
          },
          {
            title: "Ý 2) So sánh tỉ lệ bệnh phổi ở nam (p₁) và nữ (p₂)",
            body: R`<b>Bước 1:</b> Đặt $\begin{cases} H: p_1 = p_2 \\ K: p_1 > p_2 \end{cases}$ (1 phía phải, $\alpha = 0{,}05$).<br>Có $f_1 = \dfrac{30}{550} \approx 0{,}0545$, $f_2 = \dfrac{24}{450} \approx 0{,}0533$, $f = \dfrac{30+24}{1000} = 0{,}054$. Thống kê $t = \dfrac{f_1 - f_2}{\sqrt{f(1-f)(\frac{1}{550}+\frac{1}{450})}}$.<br><b>Bước 2:</b> $u_{0{,}05} = 1{,}645 \implies W = \{t > 1{,}645\}$.<br><b>Bước 3:</b>
$$t_{\text{qs}} = \frac{0{,}05455 - 0{,}05333}{\sqrt{0{,}054 \cdot 0{,}946 \left(\dfrac{1}{550} + \dfrac{1}{450}\right)}} = \frac{0{,}00121}{0{,}01437} \approx 0{,}0844.$$
Vì $t_{\text{qs}} = 0{,}0844 \le 1{,}645$ nên <b>chấp nhận $H$</b>: chưa đủ cơ sở cho rằng tỉ lệ mắc bệnh phổi ở nam cao hơn ở nữ.`
          }
        ],
        finalAnswer: R`1) $t_{\text{qs}} \approx 3{,}1623 > 1{,}96 \implies$ Tỉ lệ nam và nữ không như nhau; 2) $t_{\text{qs}} \approx 0{,}0844 \le 1{,}645 \implies$ Chưa đủ cơ sở cho rằng nam mắc bệnh phổi cao hơn nữ.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.4",
      exercise: {
        id: "bt-5-63",
        source: "Bài tập 63 – Chương 5 (tr. 374)",
        title: "Kiểm định χ² chất lượng sản phẩm và ca làm việc (Bảng 2×3)",
        statement: R`Tại một nhà máy làm việc theo $3$ ca (sáng, chiều, tối), chọn ngẫu nhiên một số sản phẩm để kiểm tra chất lượng thu được bảng:<br><table class="data-table center"><tr><th>Chất lượng $\backslash$ Ca</th><th>Sáng</th><th>Chiều</th><th>Tối</th></tr><tr><td><b>Chính phẩm</b></td><td>84</td><td>64</td><td>70</td></tr><tr><td><b>Phế phẩm</b></td><td>2</td><td>8</td><td>2</td></tr></table>Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem chất lượng sản phẩm có phụ thuộc vào ca làm việc hay không.`,
        hint: R`Bảng $2 \times 3$ có bậc tự do $(2-1)(3-1) = 2$, $\chi^2(2;\ 0{,}05) = 5{,}9915$. Chú ý kiểm tra điều kiện tần số kỳ vọng $E_{ij} \ge 5$ ở hàng Phế phẩm.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và kiểm tra điều kiện Eᵢⱼ",
            body: R`Đặt $H$: Chất lượng sản phẩm và ca làm việc độc lập; $K$: Không độc lập (phụ thuộc nhau).<br>Tổng hàng: Chính phẩm $218$, Phế phẩm $12$. Tổng cột: Sáng $86$, Chiều $72$, Tối $72$. Tổng mẫu $n = 230$.<br>Tần số kỳ vọng $E_{ij} = \dfrac{n_i m_j}{n}$:<br>- Hàng Chính phẩm: $81{,}5130;\ 68{,}2435;\ 68{,}2435$ (đều $\ge 5$).<br>- Hàng Phế phẩm: $E_{21} = \dfrac{12\cdot 86}{230} \approx 4{,}4870 < 5$, $E_{22} = \dfrac{12\cdot 72}{230} \approx 3{,}7565 < 5$, $E_{23} \approx 3{,}7565 < 5$.<br>Thống kê $\chi^2 = \sum_{i=1}^2 \sum_{j=1}^3 \dfrac{(n_{ij} - E_{ij})^2}{E_{ij}} \sim \chi^2((2-1)(3-1)) = \chi^2(2)$.`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Bậc tự do $\nu = (2-1)(3-1) = 2$. Tra Bảng 5 với $\alpha = 0{,}05$: $\chi^2(2;\ 0{,}05) = 5{,}9915$.<br>Miền bác bỏ: $W = \{\chi^2 > 5{,}9915\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$\chi^2_{\text{qs}} = \frac{(84-81{,}513)^2}{81{,}513} + \frac{(64-68{,}2435)^2}{68{,}2435} + \frac{(70-68{,}2435)^2}{68{,}2435} + \frac{(2-4{,}487)^2}{4{,}487} + \frac{(8-3{,}7565)^2}{3{,}7565} + \frac{(2-3{,}7565)^2}{3{,}7565}$$
$$= 0{,}0759 + 0{,}2639 + 0{,}0452 + 1{,}3785 + 4{,}7936 + 0{,}8213 \approx 7{,}3783.$$
(Ghi chú kiểm chứng: do hàng Phế phẩm có $E_{2j} < 5$, nếu gộp Sáng + Tối thành bảng $2 \times 2$ được $\chi^2 = 7{,}3621 > 3{,}8415$, và kiểm định chính xác Fisher cho $p\text{-value} \approx 0{,}025 < 0{,}05$.)<br>Vì $\chi^2_{\text{qs}} = 7{,}3783 > 5{,}9915$ nên <b>bác bỏ $H$, chấp nhận $K$</b>: chất lượng sản phẩm phụ thuộc vào ca làm việc (ca chiều có tỷ lệ phế phẩm $8/72 \approx 11{,}1\%$ cao hơn hẳn).`
          }
        ],
        finalAnswer: R`$\chi^2_{\text{qs}} \approx 7{,}3783 > 5{,}9915 \implies$ Bác bỏ $H$, chất lượng sản phẩm phụ thuộc vào ca làm việc (lưu ý $E_{2j} < 5$, kiểm định chính xác cũng bác bỏ $H$).`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.4",
      exercise: {
        id: "bt-5-64",
        source: "Bài tập 64 – Chương 5 (tr. 374)",
        title: "Kiểm định χ² chất lượng sản phẩm và 4 phân xưởng (Bảng 4×3)",
        statement: R`Một nhà máy có $4$ phân xưởng I, II, III, IV. Kiểm tra ngẫu nhiên $1000$ sản phẩm theo $3$ mức chất lượng (Loại A, B, C) thu được:<br><table class="data-table center"><tr><th>Phân xưởng $\backslash$ Chất lượng</th><th>Loại A</th><th>Loại B</th><th>Loại C</th></tr><tr><td><b>I</b></td><td>105</td><td>90</td><td>25</td></tr><tr><td><b>II</b></td><td>135</td><td>102</td><td>13</td></tr><tr><td><b>III</b></td><td>124</td><td>100</td><td>6</td></tr><tr><td><b>IV</b></td><td>146</td><td>138</td><td>16</td></tr></table>Với mức ý nghĩa $\alpha = 1\%$, kiểm định xem chất lượng sản phẩm có phụ thuộc vào phân xưởng sản xuất hay không.`,
        hint: R`Bảng $4 \times 3$ có bậc tự do $(4-1)(3-1) = 6$, $\chi^2(6;\ 0{,}01) = 16{,}8119$. Mọi $E_{ij} \ge 13{,}2 > 5$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và kiểm tra điều kiện Eᵢⱼ",
            body: R`Đặt $H$: Chất lượng sản phẩm và phân xưởng độc lập; $K$: Không độc lập (phụ thuộc nhau).<br>Tổng hàng: $n_1 = 220,\ n_2 = 250,\ n_3 = 230,\ n_4 = 300$. Tổng cột: $m_1 = 510,\ m_2 = 430,\ m_3 = 60$. Tổng $n = 1000$.<br>Tần số kỳ vọng nhỏ nhất là $E_{13} = \dfrac{220 \cdot 60}{1000} = 13{,}2 \ge 5$, nên điều kiện $E_{ij} \ge 5$ thỏa mãn ở mọi ô.<br>Thống kê $\chi^2 = n\left(\sum_{i=1}^4 \sum_{j=1}^3 \dfrac{n_{ij}^2}{n_i m_j} - 1\right) \sim \chi^2((4-1)(3-1)) = \chi^2(6)$.`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Bậc tự do $\nu = (4-1)(3-1) = 6$. Tra Bảng 5 với $\alpha = 0{,}01$: $\chi^2(6;\ 0{,}01) = 16{,}8119$.<br>Miền bác bỏ: $W = \{\chi^2 > 16{,}8119\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`Tính các tần số kỳ vọng $E_{ij}$ và đóng góp $\dfrac{(n_{ij}-E_{ij})^2}{E_{ij}}$:<br>- Phân xưởng I ($E = 112{,}2;\ 94{,}6;\ 13{,}2$): $0{,}4620 + 0{,}2237 + 10{,}5485 = 11{,}2342$.<br>- Phân xưởng II ($E = 127{,}5;\ 107{,}5;\ 15{,}0$): $0{,}4412 + 0{,}2814 + 0{,}2667 = 0{,}9892$.<br>- Phân xưởng III ($E = 117{,}3;\ 98{,}9;\ 13{,}8$): $0{,}3827 + 0{,}0122 + 4{,}4087 = 4{,}8036$.<br>- Phân xưởng IV ($E = 153{,}0;\ 129{,}0;\ 18{,}0$): $0{,}3203 + 0{,}6279 + 0{,}2222 = 1{,}1704$.<br>Tổng cộng:
$$\chi^2_{\text{qs}} = 11{,}2342 + 0{,}9892 + 4{,}8036 + 1{,}1704 \approx 18{,}1974.$$
Vì $\chi^2_{\text{qs}} = 18{,}1974 > 16{,}8119$ ($\chi^2_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>: chất lượng sản phẩm phụ thuộc vào phân xưởng sản xuất.`
          }
        ],
        finalAnswer: R`$\chi^2_{\text{qs}} \approx 18{,}1974 > 16{,}8119 \implies$ Bác bỏ $H$, chất lượng sản phẩm phụ thuộc vào phân xưởng.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.4",
      exercise: {
        id: "bt-5-65",
        source: "Bài tập 65 – Chương 5 (tr. 374–375)",
        title: "Kiểm định χ² mối liên hệ giữa uống cà phê và mất ngủ (Bảng 2×2)",
        statement: R`Điều tra $168$ người về việc dùng cà phê và tình trạng mất ngủ thu được bảng:<br><table class="data-table center"><tr><th>Hành động $\backslash$ Trạng thái</th><th>Mất ngủ</th><th>Không mất ngủ</th></tr><tr><td><b>Dùng cà phê</b></td><td>30</td><td>48</td></tr><tr><td><b>Không dùng cà phê</b></td><td>15</td><td>75</td></tr></table>Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem tình trạng mất ngủ có phụ thuộc vào việc dùng cà phê hay không.`,
        hint: R`Bảng $2 \times 2$ có bậc tự do $(2-1)(2-1) = 1$, $\chi^2(1;\ 0{,}05) = 3{,}8415$. Tất cả $E_{ij} \ge 20{,}89 > 5$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và kiểm tra điều kiện Eᵢⱼ",
            body: R`Đặt $H$: Dùng cà phê và tình trạng mất ngủ độc lập; $K$: Không độc lập (có ảnh hưởng).<br>Tổng hàng: $n_1 = 78,\ n_2 = 90$. Tổng cột: $m_1 = 45,\ m_2 = 123$. Tổng $n = 168$.<br>Tần số kỳ vọng $E_{ij}$:<br>- Dùng cà phê: $E_{11} = \dfrac{78 \cdot 45}{168} \approx 20{,}8929$, $E_{12} = \dfrac{78 \cdot 123}{168} \approx 57{,}1071$.<br>- Không dùng: $E_{21} = \dfrac{90 \cdot 45}{168} \approx 24{,}1071$, $E_{22} = \dfrac{90 \cdot 123}{168} \approx 65{,}8929$.<br>Mọi $E_{ij} \ge 20{,}89 > 5$. Thống kê $\chi^2 \sim \chi^2(1)$.`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Bậc tự do $\nu = (2-1)(2-1) = 1$. Tra Bảng 5 với $\alpha = 0{,}05$: $\chi^2(1;\ 0{,}05) = 3{,}8415$.<br>Miền bác bỏ: $W = \{\chi^2 > 3{,}8415\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$\chi^2_{\text{qs}} = \frac{(30 - 20{,}8929)^2}{20{,}8929} + \frac{(48 - 57{,}1071)^2}{57{,}1071} + \frac{(15 - 24{,}1071)^2}{24{,}1071} + \frac{(75 - 65{,}8929)^2}{65{,}8929}$$
$$= 3{,}9697 + 1{,}4523 + 3{,}4404 + 1{,}2587 \approx 10{,}1213.$$
Vì $\chi^2_{\text{qs}} = 10{,}1213 > 3{,}8415$ ($\chi^2_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>: việc dùng cà phê có ảnh hưởng đến tình trạng mất ngủ.`
          }
        ],
        finalAnswer: R`$\chi^2_{\text{qs}} \approx 10{,}1213 > 3{,}8415 \implies$ Bác bỏ $H$, dùng cà phê ảnh hưởng đến mất ngủ.`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.4",
      exercise: {
        id: "bt-5-66",
        source: "Bài tập 66 – Chương 5 (tr. 375)",
        title: "Kiểm định χ² tính đồng nhất chất lượng 3 nhà máy (Bảng 3×4)",
        statement: R`Kiểm tra chất lượng sản phẩm do ba nhà máy A, B, C cùng sản xuất hàng xuất khẩu thu được bảng:<br><table class="data-table center"><tr><th>Nhà máy $\backslash$ Chất lượng</th><th>Tốt</th><th>Đạt</th><th>Phải sửa</th><th>Thứ phẩm</th></tr><tr><td><b>A</b></td><td>40</td><td>125</td><td>18</td><td>17</td></tr><tr><td><b>B</b></td><td>29</td><td>91</td><td>14</td><td>16</td></tr><tr><td><b>C</b></td><td>31</td><td>84</td><td>18</td><td>17</td></tr></table>Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem chất lượng sản phẩm của ba nhà máy có như nhau hay không.`,
        hint: R`Bảng $3 \times 4$ có bậc tự do $(3-1)(4-1) = 6$, $\chi^2(6;\ 0{,}05) = 12{,}5916$. Các tần số kỳ vọng đều là số nguyên đẹp $\ge 15$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, đối thuyết và tính tần số kỳ vọng Eᵢⱼ",
            body: R`Đặt $H$: Chất lượng sản phẩm của ba nhà máy như nhau (đồng nhất); $K$: Không như nhau.<br>Tổng hàng: $n_A = 200,\ n_B = 150,\ n_C = 150$. Tổng cột: $100,\ 300,\ 50,\ 50$. Tổng $n = 500$.<br>Tần số kỳ vọng $E_{ij} = \dfrac{n_i m_j}{500}$:<br>- Nhà máy A: $40,\ 120,\ 20,\ 20$.<br>- Nhà máy B: $30,\ 90,\ 15,\ 15$.<br>- Nhà máy C: $30,\ 90,\ 15,\ 15$.<br>Mọi $E_{ij} \ge 15 > 5$. Thống kê $\chi^2 \sim \chi^2((3-1)(4-1)) = \chi^2(6)$.`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Bậc tự do $\nu = (3-1)(4-1) = 6$. Tra Bảng 5 với $\alpha = 0{,}05$: $\chi^2(6;\ 0{,}05) = 12{,}5916$.<br>Miền bác bỏ: $W = \{\chi^2 > 12{,}5916\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$\chi^2_{\text{qs}} = \left(\frac{0^2}{40} + \frac{5^2}{120} + \frac{(-2)^2}{20} + \frac{(-3)^2}{20}\right) + \left(\frac{(-1)^2}{30} + \frac{1^2}{90} + \frac{(-1)^2}{15} + \frac{1^2}{15}\right) + \left(\frac{1^2}{30} + \frac{(-6)^2}{90} + \frac{3^2}{15} + \frac{2^2}{15}\right)$$
$$= 0{,}8583 + 0{,}1778 + 1{,}3000 \approx 2{,}3361.$$
Vì $\chi^2_{\text{qs}} = 2{,}3361 \le 12{,}5916$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: chất lượng sản phẩm của ba nhà máy có thể xem là như nhau.`
          }
        ],
        finalAnswer: R`$\chi^2_{\text{qs}} \approx 2{,}3361 \le 12{,}5916 \implies$ Chấp nhận $H$ (chất lượng ba nhà máy như nhau).`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.5",
      exercise: {
        id: "bt-5-67",
        source: "Bài tập 67 – Chương 5 (tr. 375)",
        title: "Kiểm định χ² năng suất lúa tuân theo phân phối chuẩn",
        statement: R`Kết quả năng suất lúa thử nghiệm trên $100$ lô đất được ghi nhận:<br><table class="data-table center"><tr><th>Năng suất ($x_i$, tấn/ha)</th><td>8–9</td><td>9–10</td><td>10–11</td><td>11–12</td><td>12–13</td><td>13–14</td><td>14–15</td></tr><tr><th>Số lô đất ($n_i$)</th><td>8</td><td>15</td><td>21</td><td>23</td><td>16</td><td>9</td><td>8</td></tr></table>Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem năng suất lúa $X$ có tuân theo phân phối chuẩn hay không.`,
        hint: R`Ước lượng $r = 2$ tham số $(\overline{x}, s)$ từ bảng mẫu ($n = 100$), tính $p_i = \Phi\left(\frac{b_i - \overline{x}}{s}\right) - \Phi\left(\frac{a_i - \overline{x}}{s}\right)$ (hai đầu mở $(-\infty; 9]$ và $(14; +\infty)$), kiểm tra $E_i \ge 5$, bậc tự do $k - 2 - 1 = 4$.`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, ước lượng tham số và tần số kỳ vọng",
            body: R`Đặt $H$: $X \sim N(\mu, \sigma^2)$; $K$: $X$ không có phân phối chuẩn ($\alpha = 0{,}05$).<br>Từ các trung điểm $8{,}5;\ 9{,}5;\ \dots;\ 14{,}5$ ($n = 100$):
$$\overline{x} = 11{,}33, \qquad s^2 = \frac{1}{99}\sum_{i=1}^7 n_i(x_i - 11{,}33)^2 \approx 2{,}7688 \implies s \approx 1{,}6640.$$
Ước lượng $r = 2$ tham số ($\mu \approx 11{,}33$, $\sigma \approx 1{,}6640$). Tính $p_i = P(a_i < X \le b_i)$ với hai đầu mở $(-\infty; 9]$ và $(14; +\infty)$ theo Bảng 3, và $E_i = 100\,p_i$:<br>- $(-\infty; 9]$: $p_1 = \Phi(-1{,}4002) = 0{,}0807 \implies E_1 = 8{,}0717$.<br>- $(9; 10]$: $p_2 = 0{,}1313 \implies E_2 = 13{,}1343$.<br>- $(10; 11]$: $p_3 = 0{,}2093 \implies E_3 = 20{,}9337$.<br>- $(11; 12]$: $p_4 = 0{,}2350 \implies E_4 = 23{,}5001$.<br>- $(12; 13]$: $p_5 = 0{,}1858 \implies E_5 = 18{,}5822$.<br>- $(13; 14]$: $p_6 = 0{,}1035 \implies E_6 = 10{,}3489$.<br>- $(14; +\infty)$: $p_7 = 0{,}0543 \implies E_7 = 5{,}4291$.<br>Mọi $E_i \ge 5{,}4291 > 5$ nên không cần gộp nhóm ($k = 7$).`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Bậc tự do $\nu = k - r - 1 = 7 - 2 - 1 = 4$. Tra Bảng 5 với $\alpha = 0{,}05$: $\chi^2(4;\ 0{,}05) = 9{,}4877$.<br>Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$\chi^2_{\text{qs}} = \sum_{i=1}^7 \frac{(n_i - E_i)^2}{E_i} = \frac{(8-8{,}0717)^2}{8{,}0717} + \frac{(15-13{,}1343)^2}{13{,}1343} + \dots + \frac{(8-5{,}4291)^2}{5{,}4291}$$
$$= 0{,}0006 + 0{,}2650 + 0{,}0002 + 0{,}0106 + 0{,}3589 + 0{,}1756 + 1{,}2174 \approx 2{,}0286.$$
Vì $\chi^2_{\text{qs}} = 2{,}0286 \le 9{,}4877$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: năng suất lúa có thể coi là tuân theo phân phối chuẩn.`
          }
        ],
        finalAnswer: R`$\overline{x} = 11{,}33$, $s \approx 1{,}6640$; $\chi^2_{\text{qs}} \approx 2{,}0286 \le 9{,}4877 \implies$ Chấp nhận $H$ (tuân theo phân phối chuẩn).`
      }
    },
    {
      chapterId: 5,
      problemTypeId: "5.5",
      exercise: {
        id: "bt-5-68",
        source: "Bài tập 68 – Chương 5 (tr. 375)",
        title: "Kiểm định χ² phân phối nhị thức B(10; 0,3) (có gộp nhóm)",
        statement: R`Quan sát một đối tượng trong $100$ ngày, gọi $X$ là số lần xuất hiện trong một ngày:<br><table class="data-table center"><tr><th>Số lần/ngày ($x_i$)</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr><tr><th>Số ngày ($n_i$)</th><td>3</td><td>12</td><td>19</td><td>29</td><td>21</td><td>6</td><td>9</td><td>0</td><td>0</td><td>1</td><td>0</td></tr></table>Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem $X$ có tuân theo phân phối nhị thức $B(10;\ 0{,}3)$ hay không.`,
        hint: R`Tham số $n=10,\ p=0{,}3$ đã cho sẵn nên $r = 0$. Kiểm tra $E_i = 100\,P(X=i)$: cần gộp $\{0,1\}$ và gộp $\{5,6,7,8,9,10\}$ (vì nếu chỉ gộp $\{6,\dots,10\}$ thì $E_{\ge 6} \approx 4{,}735 < 5$!).`,
        solutionSteps: [
          {
            title: "Bước 1: Giả thuyết, xác suất lý thuyết và gộp nhóm (Eᵢ ≥ 5)",
            body: R`Đặt $H$: $X \sim B(10;\ 0{,}3)$; $K$: $X$ không tuân theo $B(10;\ 0{,}3)$ ($\alpha = 0{,}05$). Không có tham số phải ước lượng ($r = 0$).<br>Tính $p_i = C_{10}^i (0{,}3)^i (0{,}7)^{10-i}$ và $E_i = 100\,p_i$:<br>$E_0 = 2{,}8248;\ E_1 = 12{,}1061;\ E_2 = 23{,}3474;\ E_3 = 26{,}6828;\ E_4 = 20{,}0121;\ E_5 = 10{,}2919;\ E_6 = 3{,}6757;\ E_7 = 0{,}9002;\ E_8 = 0{,}1447;\ E_9 = 0{,}0138;\ E_{10} = 0{,}0006$.<br>Vì $E_0 < 5$ và $E_{\ge 6} = 4{,}7349 < 5$, ta phải gộp $\{0, 1\}$ và gộp $\{5, 6, 7, 8, 9, 10\}$ thành nhóm $\ge 5$ để mọi $E_i \ge 5$ ($k = 5$ nhóm):<br><table class="data-table center"><tr><th>Nhóm</th><td>$\le 1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$\ge 5$</td></tr><tr><th>$n_i$</th><td>15</td><td>19</td><td>29</td><td>21</td><td>16</td></tr><tr><th>$E_i$</th><td>14,9308</td><td>23,3474</td><td>26,6828</td><td>20,0121</td><td>15,0268</td></tr></table>`
          },
          {
            title: "Bước 2: Miền bác bỏ W",
            body: R`Số nhóm sau gộp $k = 5$, $r = 0 \implies$ bậc tự do $\nu = 5 - 0 - 1 = 4$.<br>Tra Bảng 5 với $\alpha = 0{,}05$: $\chi^2(4;\ 0{,}05) = 9{,}4877$. Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.`
          },
          {
            title: "Bước 3: Tính giá trị quan sát và kết luận",
            body: R`$$\chi^2_{\text{qs}} = \frac{(15-14{,}9308)^2}{14{,}9308} + \frac{(19-23{,}3474)^2}{23{,}3474} + \frac{(29-26{,}6828)^2}{26{,}6828} + \frac{(21-20{,}0121)^2}{20{,}0121} + \frac{(16-15{,}0268)^2}{15{,}0268}$$
$$= 0{,}0003 + 0{,}8095 + 0{,}2012 + 0{,}0488 + 0{,}0630 \approx 1{,}1229.$$
Vì $\chi^2_{\text{qs}} = 1{,}1229 \le 9{,}4877$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: $X$ phù hợp với phân phối nhị thức $B(10;\ 0{,}3)$.`
          }
        ],
        finalAnswer: R`Sau gộp còn $k = 5$ nhóm ($\nu = 4$): $\chi^2_{\text{qs}} \approx 1{,}1229 \le 9{,}4877 \implies$ Chấp nhận $H$ ($X \sim B(10;\ 0{,}3)$).`
      }
    }
  );
})();
