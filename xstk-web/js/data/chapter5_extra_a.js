window.XSTK_EXTRA_EXERCISES = window.XSTK_EXTRA_EXERCISES || [];

(function () {
  const R = String.raw;

  window.XSTK_EXTRA_EXERCISES.push(
    // ==================== DẠNG 5.1: KIỂM ĐỊNH TRUNG BÌNH μ (1 MẪU) ====================
    {
      chapterId: 5,
      problemTypeId: "5.1",
      id: "bt-5-3",
      source: "Bài tập 3 – Chương 5 (tr. 320)",
      title: "Kiểm định thể tích chai nước giải khát (n = 50, phía trái)",
      statement: R`Một công ty sản xuất nước giải khát khẳng định rằng trung bình thể tích mỗi chai là $\mu_0 = 330\text{ ml}$. Do nghi ngờ máy rót bị lệch, bộ phận kiểm tra chọn ngẫu nhiên $n = 50$ chai và ghi nhận bảng số liệu:<br><table class="data-table center"><tr><th>Khoảng ($\text{ml}$)</th><td>$320\text{–}325$</td><td>$325\text{–}330$</td><td>$330\text{–}335$</td><td>$335\text{–}340$</td></tr><tr><th>Trung điểm $x_i$</th><td>$322{,}5$</td><td>$327{,}5$</td><td>$332{,}5$</td><td>$337{,}5$</td></tr><tr><th>Tần số $n_i$</th><td>$10$</td><td>$18$</td><td>$15$</td><td>$7$</td></tr></table>Tổng $n = 50$. Hãy kiểm định với mức ý nghĩa $\alpha = 0{,}05$ xem máy rót có đang <b>rót thiếu</b> (tức là trung bình nhỏ hơn $330\text{ ml}$) hay không.`,
      hint: R`Cụm từ "rót thiếu (nhỏ hơn $330\text{ ml}$)" là kiểm định một phía trái $K: \mu < 330$. Với $n = 50 \ge 30$, thống kê $t$ tuân theo chuẩn tắc $N(0, 1)$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Đặt $\begin{cases} H: \mu = 330 \\ K: \mu < 330 \end{cases}$ (kiểm định phía trái, $\alpha = 0{,}05$).<br>Từ bảng tần số ($n = 50$):<br>- Trung bình mẫu: $\overline{x} = \dfrac{10(322{,}5) + 18(327{,}5) + 15(332{,}5) + 7(337{,}5)}{50} = \dfrac{16470}{50} = 329{,}4\text{ ml}$.<br>- Phương sai mẫu: $s^2 = \dfrac{1}{49}\sum n_i(x_i - 329{,}4)^2 \approx 23{,}3571 \implies s \approx 4{,}8329\text{ ml}$.<br>Vì $n = 50 \ge 30$ (chưa biết $\sigma$), chọn thống kê kiểm định $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim N(0, 1)$ khi $H$ đúng.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 3 với $\alpha = 0{,}05$ (1 phía trái): $u_{0{,}05} = 1{,}645$.<br>Miền bác bỏ: $W = \{t < -1{,}645\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$t_{\text{qs}} = \frac{329{,}4 - 330}{4{,}8329/\sqrt{50}} = \frac{-0{,}6}{0{,}6835} \approx -0{,}8779.$$
Vì $t_{\text{qs}} = -0{,}8779 \ge -1{,}645$ ($t_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. Ở mức ý nghĩa $\alpha = 0{,}05$, chưa đủ bằng chứng để kết luận máy rót đang rót thiếu.`
        }
      ],
      finalAnswer: R`$\overline{x} = 329{,}4$, $s \approx 4{,}8329$, $t_{\text{qs}} \approx -0{,}8779 \ge -1{,}645 \implies$ Chấp nhận $H$ (chưa đủ cơ sở kết luận máy rót thiếu).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.1",
      id: "bt-5-5",
      source: "Bài tập 5 – Chương 5 (tr. 323)",
      title: "Kiểm định mức chi tiêu hàng tháng của sinh viên (n = 16, phía phải)",
      statement: R`Một bản nghiên cứu thông báo rằng mức tiền dùng hàng tháng của sinh viên là $\mu_0 = 420$ nghìn đồng. Để kiểm tra, người ta chọn ngẫu nhiên $n = 16$ sinh viên và tìm được trung bình mỗi tháng họ tiêu $\overline{x} = 442$ nghìn đồng với độ lệch tiêu chuẩn mẫu $s = 60$ nghìn đồng. Với mức ý nghĩa $\alpha = 5\%$, nhận định xem kết luận báo cáo có <b>thấp hơn so với sự thật</b> hay không (giả sử chi tiêu có phân phối chuẩn)?`,
      hint: R`Báo cáo ($\mu_0 = 420$) thấp hơn sự thật ($\mu$) nghĩa là $\mu > 420$ (kiểm định phía phải). Do $n = 16 < 30$ và chưa biết $\sigma$, dùng phân phối Student $t(15)$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Báo cáo cho rằng $\mu_0 = 420$ thấp hơn thực tế tương ứng với $\mu > 420$.<br>Đặt $\begin{cases} H: \mu = 420 \\ K: \mu > 420 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).<br>Do $n = 16 < 30$, chưa biết $\sigma$ và giả sử phân phối chuẩn, chọn thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim t(n-1) = t(15)$ khi $H$ đúng.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 4 (Student) với bậc tự do $\nu = 15$ và $\alpha = 0{,}05$: $t(15;\ 0{,}05) = 1{,}753$.<br>Miền bác bỏ: $W = \{t > 1{,}753\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$t_{\text{qs}} = \frac{442 - 420}{60/\sqrt{16}} = \frac{22}{15} \approx 1{,}4667.$$
Vì $t_{\text{qs}} = 1{,}4667 \le 1{,}753$ ($t_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. Với mức ý nghĩa $5\%$, chưa đủ bằng chứng để cho rằng báo cáo $420$ nghìn đồng là thấp hơn so với sự thật.`
        }
      ],
      finalAnswer: R`$t_{\text{qs}} \approx 1{,}4667 \le t(15;\ 0{,}05) = 1{,}753 \implies$ Chấp nhận $H$ (chưa đủ cơ sở nói báo cáo thấp hơn thực tế).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.1",
      id: "bt-5-6",
      source: "Bài tập 6 – Chương 5 (tr. 324)",
      title: "Kiểm định thời gian tan của viên thuốc (n = 25, hai phía)",
      statement: R`Một công ty dược phẩm cho biết trung bình một viên thuốc tan hoàn toàn trong nước sau $\mu_0 = 8$ phút. Thử nghiệm ngẫu nhiên $n = 25$ viên thuốc thu được bảng thời gian tan hết:<br><table class="data-table center"><tr><th>Khoảng (phút)</th><td>$6\text{–}7$</td><td>$7\text{–}8$</td><td>$8\text{–}9$</td><td>$9\text{–}10$</td></tr><tr><th>Trung điểm $x_i$</th><td>$6{,}5$</td><td>$7{,}5$</td><td>$8{,}5$</td><td>$9{,}5$</td></tr><tr><th>Tần số $n_i$</th><td>$4$</td><td>$9$</td><td>$8$</td><td>$4$</td></tr></table>Tổng $n = 25$. Hãy kiểm định xem thông tin trên có chính xác không với mức ý nghĩa $\alpha = 0{,}05$.`,
      hint: R`Kiểm tra "có chính xác không" là bài toán hai phía $K: \mu \neq 8$. Do $n = 25 < 30$ chưa biết $\sigma$, dùng Student $t(24;\ 0{,}025) = 2{,}064$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Đặt $\begin{cases} H: \mu = 8 \\ K: \mu \neq 8 \end{cases}$ (kiểm định 2 phía, $\alpha = 0{,}05$).<br>Từ bảng mẫu ($n = 25$):<br>- Trung bình mẫu: $\overline{x} = \dfrac{4(6{,}5) + 9(7{,}5) + 8(8{,}5) + 4(9{,}5)}{25} = \dfrac{199{,}5}{25} = 7{,}98$ phút.<br>- Độ lệch chuẩn mẫu: $s^2 = \dfrac{1}{24}\sum n_i(x_i - 7{,}98)^2 \approx 0{,}9267 \implies s \approx 0{,}9626$ phút.<br>Vì $n = 25 < 30$ (chưa biết $\sigma$, giả sử phân phối chuẩn), chọn thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim t(24)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 4 với $\nu = 24$ và $\alpha/2 = 0{,}025$: $t(24;\ 0{,}025) = 2{,}064$.<br>Miền bác bỏ: $W = \{|t| > 2{,}064\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$t_{\text{qs}} = \frac{7{,}98 - 8}{0{,}9626/\sqrt{25}} = \frac{-0{,}02}{0{,}1925} \approx -0{,}1039.$$
Vì $|t_{\text{qs}}| = 0{,}1039 \le 2{,}064$ ($t_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. Thông tin công ty đưa ra ($\mu_0 = 8$ phút) là đáng tin cậy ở mức ý nghĩa $5\%$.`
        }
      ],
      finalAnswer: R`$\overline{x} = 7{,}98$, $s \approx 0{,}9626$, $t_{\text{qs}} \approx -0{,}1039$, $|t_{\text{qs}}| \le 2{,}064 \implies$ Chấp nhận $H$ (thông tin $8$ phút chính xác).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.1",
      id: "bt-5-7",
      source: "Bài tập 7 – Chương 5 (tr. 324)",
      title: "Kiểm định trọng lượng gà thịt (n = 15, phía trái)",
      statement: R`Một nông trại cho rằng trọng lượng trung bình của một con gà thịt đạt $\mu_0 = 2{,}5\text{ kg}$. Để kiểm tra xem năm nay gà có bị <b>giảm cân</b> do thời tiết lạnh không, người ta chọn ngẫu nhiên $n = 15$ con gà và thu được bảng:<br><table class="data-table center"><tr><th>Khoảng ($\text{kg}$)</th><td>$2{,}0\text{–}2{,}3$</td><td>$2{,}3\text{–}2{,}6$</td><td>$2{,}6\text{–}2{,}9$</td></tr><tr><th>Trung điểm $x_i$</th><td>$2{,}15$</td><td>$2{,}45$</td><td>$2{,}75$</td></tr><tr><th>Tần số $n_i$</th><td>$5$</td><td>$7$</td><td>$3$</td></tr></table>Tổng $n = 15$. Kiểm định với mức ý nghĩa $\alpha = 0{,}05$.`,
      hint: R`Từ khóa "giảm cân" $\implies$ kiểm định phía trái $K: \mu < 2{,}5$. Mẫu nhỏ $n = 15 < 30 \implies$ tra $t(14;\ 0{,}05) = 1{,}761$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Đặt $\begin{cases} H: \mu = 2{,}5 \\ K: \mu < 2{,}5 \end{cases}$ (kiểm định phía trái, $\alpha = 0{,}05$).<br>Tính từ bảng ($n = 15$):<br>- Trung bình mẫu: $\overline{x} = \dfrac{5(2{,}15) + 7(2{,}45) + 3(2{,}75)}{15} = \dfrac{36{,}15}{15} = 2{,}41\text{ kg}$.<br>- Độ lệch chuẩn mẫu: $s^2 = \dfrac{1}{14}\sum n_i(x_i - 2{,}41)^2 \approx 0{,}04971 \implies s \approx 0{,}2230\text{ kg}$.<br>Vì $n = 15 < 30$ (chưa biết $\sigma$, giả sử phân phối chuẩn), chọn thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim t(14)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 4 với $\nu = 14$ và $\alpha = 0{,}05$: $t(14;\ 0{,}05) = 1{,}761$.<br>Miền bác bỏ phía trái: $W = \{t < -1{,}761\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$t_{\text{qs}} = \frac{2{,}41 - 2{,}5}{0{,}2230/\sqrt{15}} = \frac{-0{,}09}{0{,}05757} \approx -1{,}5633.$$
Vì $t_{\text{qs}} = -1{,}5633 \ge -1{,}761$ ($t_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. Ở mức ý nghĩa $5\%$, chưa đủ bằng chứng khẳng định gà năm nay bị giảm cân so với $2{,}5\text{ kg}$.`
        }
      ],
      finalAnswer: R`$\overline{x} = 2{,}41$, $s \approx 0{,}2230$, $t_{\text{qs}} \approx -1{,}5633 \ge -1{,}761 \implies$ Chấp nhận $H$ (chưa đủ cơ sở kết luận gà giảm cân).`
    },

    // ==================== DẠNG 5.3: KIỂM ĐỊNH PHƯƠNG SAI σ² ====================
    {
      chapterId: 5,
      problemTypeId: "5.3",
      id: "bt-5-11",
      source: "Bài tập 11 – Chương 5 (tr. 334)",
      title: "Kiểm định phương sai lãi suất vay (chưa biết μ, phía phải)",
      statement: R`Một công ty tài chính tuyên bố rằng biến động (phương sai) lãi suất vay của họ không vượt quá $\sigma_0^2 = 0{,}09$. Một nhóm khách hàng lấy mẫu $n = 12$ khoản vay, tính được độ lệch chuẩn mẫu $s = 0{,}35$. Với mức ý nghĩa $\alpha = 0{,}05$, hãy kiểm định xem phương sai thực tế có <b>lớn hơn</b> mức công bố hay không.`,
      hint: R`Chú ý $\sigma_0^2 = 0{,}09$ là phương sai, còn $s = 0{,}35$ là độ lệch chuẩn ($s^2 = 0{,}1225$). Chưa biết $\mu \implies \nu = n - 1 = 11$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Đặt $\begin{cases} H: \sigma^2 = 0{,}09 \\ K: \sigma^2 > 0{,}09 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).<br>Do chưa biết $\mu$ (giả sử lãi suất phân phối chuẩn), chọn thống kê:<br>$$\chi^2 = \frac{(n-1)s^2}{\sigma_0^2} \sim \chi^2(11)\text{ khi } H\text{ đúng}.$$`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 5 với bậc tự do $\nu = 11$ và $\alpha = 0{,}05$ (đuôi phải): $\chi^2(11;\ 0{,}05) = 19{,}6751$.<br>Miền bác bỏ: $W = \{\chi^2 > 19{,}6751\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{(12 - 1)\cdot (0{,}35)^2}{0{,}09} = \frac{11 \cdot 0{,}1225}{0{,}09} = \frac{1{,}3475}{0{,}09} \approx 14{,}9722.$$
Vì $\chi^2_{\text{qs}} = 14{,}9722 \le 19{,}6751$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. Ở mức ý nghĩa $5\%$, chưa đủ bằng chứng cho thấy phương sai lãi suất lớn hơn $0{,}09$.`
        }
      ],
      finalAnswer: R`$\chi^2_{\text{qs}} \approx 14{,}9722 \le 19{,}6751 \implies$ Chấp nhận $H$ (chưa đủ cơ sở nói phương sai vượt $0{,}09$).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.3",
      id: "bt-5-12",
      source: "Bài tập 12 – Chương 5 (tr. 334)",
      title: "Kiểm định phương sai chi tiêu hộ gia đình (chưa biết μ, phía trái)",
      statement: R`Trong một khảo sát về mức chi tiêu hằng tháng của hộ gia đình, năm trước phương sai được ước lượng là $\sigma_0^2 = 400$ ($\text{nghìn đồng}^2$). Sau khi áp dụng chính sách tiết kiệm, chọn ngẫu nhiên $n = 15$ hộ và tính được $s = 17$. Với mức ý nghĩa $\alpha = 0{,}05$, hãy kiểm định xem phương sai chi tiêu có <b>giảm đi</b> so với trước hay không.`,
      hint: R`Kiểm định phía trái $K: \sigma^2 < 400$ với $\nu = 14$. Miền bác bỏ dùng đuôi trái $\chi^2(14;\ 1 - \alpha) = \chi^2(14;\ 0{,}95) = 6{,}5706$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Đặt $\begin{cases} H: \sigma^2 = 400 \\ K: \sigma^2 < 400 \end{cases}$ (kiểm định phía trái, $\alpha = 0{,}05$).<br>Do chưa biết $\mu$, chọn thống kê $\chi^2 = \dfrac{(n-1)s^2}{\sigma_0^2} \sim \chi^2(14)$ khi $H$ đúng.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 5 (đuôi phải) với $\nu = 14$ và $1 - \alpha = 0{,}95$: $\chi^2(14;\ 0{,}95) = 6{,}5706$.<br>Miền bác bỏ phía trái: $W = \{\chi^2 < 6{,}5706\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{(15 - 1)\cdot 17^2}{400} = \frac{14 \cdot 289}{400} = \frac{4046}{400} = 10{,}1150.$$
Vì $\chi^2_{\text{qs}} = 10{,}1150 \ge 6{,}5706$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. Chưa đủ cơ sở kết luận phương sai chi tiêu đã giảm ở mức ý nghĩa $5\%$.`
        }
      ],
      finalAnswer: R`$\chi^2_{\text{qs}} = 10{,}1150 \ge 6{,}5706 \implies$ Chấp nhận $H$ (chưa đủ bằng chứng phương sai giảm).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.3",
      id: "bt-5-14",
      source: "Bài tập 14 – Chương 5 (tr. 335)",
      title: "Kiểm định phương sai huyết áp tâm thu (đã biết μ₀ = 120, phía phải)",
      statement: R`Trong nghiên cứu y học, độ dao động huyết áp tâm thu của người trưởng thành bình thường có phương sai $\sigma_0^2 = 100$. Một loại thuốc mới thử nghiệm trên $n = 16$ bệnh nhân, kết quả đo ($\text{mmHg}$) quanh trung bình $\mu_0 = 120$ có phương sai mẫu $s^2 = 160$. Với mức ý nghĩa $\alpha = 0{,}05$, hãy kiểm định xem thuốc có làm <b>tăng độ biến động</b> huyết áp không.`,
      hint: R`Đề đã cho $\mu_0 = 120$ nên theo Mục 5.4.2 dùng $\chi^2 = \dfrac{n s^2}{\sigma_0^2} \sim \chi^2(16)$ (nếu coi $s^2$ là phương sai mẫu hiệu chỉnh với $\nu=15$ cũng cho cùng kết luận).`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Đặt $\begin{cases} H: \sigma^2 = 100 \\ K: \sigma^2 > 100 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).<br>Vì đề bài cho dao động quanh trung bình đã biết $\mu_0 = 120$, áp dụng trường hợp đã biết $\mu_0$ (Mục 5.4.2) với $\sum_{i=1}^{16}(x_i - \mu_0)^2 = n s^2 = 16 \cdot 160 = 2560$:<br>$$\chi^2 = \frac{\sum_{i=1}^n (x_i - \mu_0)^2}{\sigma_0^2} \sim \chi^2(16).$$`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 5 với $\nu = 16$ và $\alpha = 0{,}05$: $\chi^2(16;\ 0{,}05) = 26{,}2962$.<br>Miền bác bỏ: $W = \{\chi^2 > 26{,}2962\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{16 \cdot 160}{100} = 25{,}60.$$
Vì $\chi^2_{\text{qs}} = 25{,}60 \le 26{,}2962$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. (Lưu ý: ngay cả khi hiểu $s^2 = 160$ là phương sai mẫu hiệu chỉnh với $\nu = 15$, ta có $\chi^2_{\text{qs}} = \frac{15 \cdot 160}{100} = 24{,}00 \le \chi^2(15;\ 0{,}05) = 24{,}9958$, vẫn chấp nhận $H$). Vậy ở mức ý nghĩa $5\%$, chưa đủ bằng chứng thuốc làm tăng độ biến động huyết áp.`
        }
      ],
      finalAnswer: R`$\chi^2_{\text{qs}} = 25{,}60 \le 26{,}2962$ ($\nu = 16$) $\implies$ Chấp nhận $H$ (chưa đủ cơ sở kết luận thuốc làm tăng biến động).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.3",
      id: "bt-5-15",
      source: "Bài tập 15 – Chương 5 (tr. 335)",
      title: "Kiểm định phương sai nồng độ bụi PM2.5 (đã biết μ₀ = 41,4, phía trái)",
      statement: R`Một chuyên gia môi trường cho rằng độ dao động nồng độ bụi mịn $\text{PM2.5}$ tại khu công nghiệp có phương sai $\sigma_0^2 = 25$. Sau khi áp dụng hệ thống lọc khí mới, lấy $n = 10$ mẫu đo được: $45;\ 42;\ 38;\ 44;\ 40;\ 43;\ 41;\ 39;\ 42;\ 40$. Giả sử giá trị trung bình $\mu_0 = 41{,}4$. Với $\alpha = 0{,}05$, hãy kiểm định xem phương sai nồng độ bụi đã <b>giảm xuống</b> hay chưa.`,
      hint: R`Đã biết $\mu_0 = 41{,}4 \implies$ dùng $\chi^2 = \dfrac{\sum (x_i - 41{,}4)^2}{25}$ với bậc tự do $n = 10$, kiểm định phía trái.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Đặt $\begin{cases} H: \sigma^2 = 25 \\ K: \sigma^2 < 25 \end{cases}$ (kiểm định phía trái, $\alpha = 0{,}05$).<br>Vì đã biết $\mu_0 = 41{,}4$, chọn thống kê $\chi^2 = \dfrac{\sum_{i=1}^{10}(x_i - 41{,}4)^2}{\sigma_0^2} \sim \chi^2(10)$.<br>Tính tổng bình phương sai lệch:<br>$$\sum_{i=1}^{10}(x_i - 41{,}4)^2 = 3{,}6^2 + 0{,}6^2 + (-3{,}4)^2 + 2{,}6^2 + (-1{,}4)^2 + 1{,}6^2 + (-0{,}4)^2 + (-2{,}4)^2 + 0{,}6^2 + (-1{,}4)^2 = 44{,}4.$$`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 5 với $\nu = 10$ và $1 - \alpha = 0{,}95$: $\chi^2(10;\ 0{,}95) = 3{,}9403$.<br>Miền bác bỏ phía trái: $W = \{\chi^2 < 3{,}9403\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{44{,}4}{25} = 1{,}7760.$$
Vì $\chi^2_{\text{qs}} = 1{,}7760 < 3{,}9403$ ($\chi^2_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. Hệ thống lọc khí mới thực sự làm giảm phương sai nồng độ bụi $\text{PM2.5}$ ở mức ý nghĩa $5\%$.`
        }
      ],
      finalAnswer: R`$\sum (x_i - 41{,}4)^2 = 44{,}4$, $\chi^2_{\text{qs}} = 1{,}7760 < 3{,}9403 \implies$ Bác bỏ $H$ (phương sai nồng độ bụi đã giảm).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.3",
      id: "bt-5-16",
      source: "Bài tập 16 – Chương 5 (tr. 335)",
      title: "Kiểm định độ đồng nhất khối lượng bánh (chưa biết μ, phía phải)",
      statement: R`Trong ngành sản xuất thực phẩm, độ đồng nhất về khối lượng bánh được yêu cầu có phương sai không vượt quá $\sigma_0^2 = 0{,}01\text{ (g}^2\text{)}$. Một kỹ sư lấy mẫu $n = 20$ chiếc bánh, tính được $s = 0{,}12\text{ g}$. Với mức ý nghĩa $\alpha = 0{,}05$, hãy kiểm định xem quá trình sản xuất có cần điều chỉnh do <b>độ biến động quá lớn</b> hay không.`,
      hint: R`Độ biến động quá lớn tương ứng $K: \sigma^2 > 0{,}01$. Chưa biết $\mu \implies \nu = 19$, chú ý bình phương $s = 0{,}12$ thành $s^2 = 0{,}0144$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Đặt $\begin{cases} H: \sigma^2 = 0{,}01 \\ K: \sigma^2 > 0{,}01 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).<br>Do chưa biết $\mu$, chọn thống kê $\chi^2 = \dfrac{(n-1)s^2}{\sigma_0^2} \sim \chi^2(19)$ khi $H$ đúng.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 5 với $\nu = 19$ và $\alpha = 0{,}05$: $\chi^2(19;\ 0{,}05) = 30{,}1435$.<br>Miền bác bỏ: $W = \{\chi^2 > 30{,}1435\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{(20 - 1)\cdot (0{,}12)^2}{0{,}01} = \frac{19 \cdot 0{,}0144}{0{,}01} = 27{,}3600.$$
Vì $\chi^2_{\text{qs}} = 27{,}3600 \le 30{,}1435$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. Với mức ý nghĩa $5\%$, chưa đủ bằng chứng cho rằng độ biến động vượt quá $0{,}01$, chưa cần điều chỉnh dây chuyền.`
        }
      ],
      finalAnswer: R`$\chi^2_{\text{qs}} = 27{,}3600 \le 30{,}1435 \implies$ Chấp nhận $H$ (chưa cần điều chỉnh quá trình sản xuất).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.3",
      id: "bt-5-17",
      source: "Bài tập 17 – Chương 5 (tr. 335)",
      title: "Kiểm định độ dao động nhiệt độ cơ thể (đã biết μ₀ = 37°C, phía phải)",
      statement: R`Một bác sĩ nghiên cứu sự ổn định nhiệt độ cơ thể ở bệnh nhân dùng thuốc A, giả sử trung bình $\mu_0 = 37^\circ\text{C}$. Từ $n = 12$ lần đo, phương sai mẫu thu được là $s^2 = 0{,}09$. Trước đó, ở nhóm không dùng thuốc, phương sai là $\sigma_0^2 = 0{,}04$. Với mức ý nghĩa $\alpha = 0{,}05$, kiểm định xem thuốc A có làm <b>tăng độ dao động</b> nhiệt độ cơ thể hay không.`,
      hint: R`Với $\mu_0 = 37$ đã biết, dùng $\chi^2 = \dfrac{n s^2}{\sigma_0^2} \sim \chi^2(12)$ (và nếu dùng $\nu = 11$ với $(n-1)s^2$ cũng cho cùng kết quả bác bỏ $H$).`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Đặt $\begin{cases} H: \sigma^2 = 0{,}04 \\ K: \sigma^2 > 0{,}04 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).<br>Theo Mục 5.4.2 (đã biết $\mu_0 = 37$), ta có $\sum_{i=1}^{12}(x_i - \mu_0)^2 = n s^2 = 12 \cdot 0{,}09 = 1{,}08$:<br>$$\chi^2 = \frac{\sum_{i=1}^n (x_i - \mu_0)^2}{\sigma_0^2} \sim \chi^2(12).$$`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 5 với $\nu = 12$ và $\alpha = 0{,}05$: $\chi^2(12;\ 0{,}05) = 21{,}0261$.<br>Miền bác bỏ: $W = \{\chi^2 > 21{,}0261\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{12 \cdot 0{,}09}{0{,}04} = \frac{1{,}08}{0{,}04} = 27{,}00.$$
Vì $\chi^2_{\text{qs}} = 27{,}00 > 21{,}0261$ ($\chi^2_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. (Lưu ý: ngay cả khi tính theo mẫu chưa biết $\mu$ với $\nu = 11$, $\chi^2_{\text{qs}} = \frac{11 \cdot 0{,}09}{0{,}04} = 24{,}75 > \chi^2(11;\ 0{,}05) = 19{,}6751$, vẫn bác bỏ $H$). Vậy thuốc A thực sự làm tăng độ dao động nhiệt độ cơ thể.`
        }
      ],
      finalAnswer: R`$\chi^2_{\text{qs}} = 27{,}00 > 21{,}0261$ ($\nu = 12$) $\implies$ Bác bỏ $H$ (thuốc A làm tăng độ dao động nhiệt độ).`
    },

    // ==================== DẠNG 5.4: KIỂM ĐỊNH χ² TÍNH ĐỘC LẬP ====================
    {
      chapterId: 5,
      problemTypeId: "5.4",
      id: "bt-5-19",
      source: "Bài tập 19 – Chương 5 (tr. 340)",
      title: "Giới tính và Thói quen sử dụng thẻ tín dụng (Bảng 2×2)",
      statement: R`Một ngân hàng khảo sát mối quan hệ giữa giới tính ($A$) và thói quen sử dụng thẻ tín dụng ($B$) của $400$ khách hàng:<br><table class="data-table center"><tr><th>$A \backslash B$</th><th>Có sử dụng thẻ tín dụng</th><th>Không sử dụng</th><th>Tổng</th></tr><tr><td><b>Nam</b></td><td>$150$</td><td>$50$</td><td>$200$</td></tr><tr><td><b>Nữ</b></td><td>$100$</td><td>$100$</td><td>$200$</td></tr><tr><td><b>Tổng</b></td><td>$250$</td><td>$150$</td><td>$400$</td></tr></table>Kiểm định giả thuyết: “Giới tính và việc sử dụng thẻ tín dụng độc lập với nhau” với $\alpha = 0{,}05$.`,
      hint: R`Bảng $2\times 2$ có bậc tự do $\nu = (2-1)(2-1) = 1$. Tra Bảng 5: $\chi^2(1;\ 0{,}05) = 3{,}8415$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Đặt $H$: Giới tính ($A$) và việc sử dụng thẻ tín dụng ($B$) độc lập; $K$: $A$ và $B$ không độc lập ($\alpha = 0{,}05$).<br>Tần số kỳ vọng $E_{ij} = \dfrac{n_i m_j}{n}$:<br>- Ô (Nam, Có) và (Nữ, Có): $E_{11} = E_{21} = \dfrac{200 \cdot 250}{400} = 125 \ge 5$.<br>- Ô (Nam, Không) và (Nữ, Không): $E_{12} = E_{22} = \dfrac{200 \cdot 150}{400} = 75 \ge 5$.<br>Thống kê $\chi^2 = \sum_{i,j}\dfrac{(n_{ij}-E_{ij})^2}{E_{ij}} \sim \chi^2\big((2-1)(2-1)\big) = \chi^2(1)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 5 với $\nu = 1$ và $\alpha = 0{,}05$: $\chi^2(1;\ 0{,}05) = 3{,}8415$.<br>Miền bác bỏ: $W = \{\chi^2 > 3{,}8415\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{(150-125)^2}{125} + \frac{(50-75)^2}{75} + \frac{(100-125)^2}{125} + \frac{(100-75)^2}{75} = 5 + \frac{25}{3} + 5 + \frac{25}{3} = \frac{80}{3} \approx 26{,}6667.$$
Vì $\chi^2_{\text{qs}} = 26{,}6667 > 3{,}8415$ ($\chi^2_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. Giới tính và thói quen sử dụng thẻ tín dụng có liên hệ với nhau (tỷ lệ dùng thẻ ở nam $75\%$ cao hơn nữ $50\%$).`
        }
      ],
      finalAnswer: R`$\chi^2_{\text{qs}} \approx 26{,}6667 > 3{,}8415 \implies$ Bác bỏ $H$ (giới tính và sử dụng thẻ tín dụng không độc lập).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.4",
      id: "bt-5-20",
      source: "Bài tập 20 – Chương 5 (tr. 340)",
      title: "Loại cửa hàng và Mức độ hài lòng (Bảng 3×3)",
      statement: R`Một công ty bán lẻ khảo sát $600$ khách hàng về loại cửa hàng ($A$) và mức độ hài lòng ($B$):<br><table class="data-table center"><tr><th>$A \backslash B$</th><th>Rất hài lòng</th><th>Hài lòng</th><th>Không hài lòng</th><th>Tổng</th></tr><tr><td><b>Truyền thống</b></td><td>$80$</td><td>$120$</td><td>$50$</td><td>$250$</td></tr><tr><td><b>Siêu thị</b></td><td>$100$</td><td>$100$</td><td>$50$</td><td>$250$</td></tr><tr><td><b>Trực tuyến</b></td><td>$40$</td><td>$40$</td><td>$20$</td><td>$100$</td></tr><tr><td><b>Tổng</b></td><td>$220$</td><td>$260$</td><td>$120$</td><td>$600$</td></tr></table>Với $\alpha = 0{,}05$, kiểm định xem loại cửa hàng và mức độ hài lòng có độc lập với nhau không.`,
      hint: R`Bảng $3\times 3$ có bậc tự do $\nu = (3-1)(3-1) = 4$. Giá trị tới hạn $\chi^2(4;\ 0{,}05) = 9{,}4877$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Đặt $H$: Loại cửa hàng ($A$) và mức độ hài lòng ($B$) độc lập; $K$: $A$ và $B$ không độc lập ($\alpha = 0{,}05$).<br>Mọi tần số kỳ vọng đều lớn hơn $5$ (nhỏ nhất là $E_{33} = \dfrac{100 \cdot 120}{600} = 20 \ge 5$).<br>Dùng thống kê rút gọn: $\chi^2 = n\left(\sum_{i=1}^3\sum_{j=1}^3 \dfrac{n_{ij}^2}{n_i m_j} - 1\right) \sim \chi^2(4)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 5 với $\nu = (3-1)(3-1) = 4$ và $\alpha = 0{,}05$: $\chi^2(4;\ 0{,}05) = 9{,}4877$.<br>Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\sum_{i,j}\frac{n_{ij}^2}{n_i m_j} = \frac{80^2}{250\cdot 220} + \frac{120^2}{250\cdot 260} + \frac{50^2}{250\cdot 120} + \frac{100^2}{250\cdot 220} + \frac{100^2}{250\cdot 260} + \frac{50^2}{250\cdot 120} + \frac{40^2}{100\cdot 220} + \frac{40^2}{100\cdot 260} + \frac{20^2}{100\cdot 120} \approx 1{,}007832$$
$$\chi^2_{\text{qs}} = 600\,(1{,}007832 - 1) \approx 4{,}6993.$$
Vì $\chi^2_{\text{qs}} = 4{,}6993 \le 9{,}4877$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: loại cửa hàng và mức độ hài lòng độc lập với nhau ở mức $5\%$.`
        }
      ],
      finalAnswer: R`$\chi^2_{\text{qs}} \approx 4{,}6993 \le 9{,}4877 \implies$ Chấp nhận $H$ (loại cửa hàng và mức độ hài lòng độc lập).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.4",
      id: "bt-5-22",
      source: "Bài tập 22 – Chương 5 (tr. 341)",
      title: "Nhóm tuổi và Mức độ phản ứng phụ vaccine (Bảng 3×4, gộp cột E < 5)",
      statement: R`Khảo sát mối quan hệ giữa nhóm tuổi ($A$) và mức độ phản ứng phụ sau tiêm vaccine ($B$) trên $600$ người:<br><table class="data-table center"><tr><th>$A \backslash B$</th><th>Không phản ứng</th><th>Nhẹ</th><th>Trung bình</th><th>Nặng</th><th>Tổng</th></tr><tr><td><b>$18\text{–}30$ tuổi</b></td><td>$100$</td><td>$120$</td><td>$30$</td><td>$10$</td><td>$260$</td></tr><tr><td><b>$31\text{–}50$ tuổi</b></td><td>$90$</td><td>$110$</td><td>$30$</td><td>$10$</td><td>$240$</td></tr><tr><td><b>Trên $50$ tuổi</b></td><td>$50$</td><td>$30$</td><td>$15$</td><td>$5$</td><td>$100$</td></tr><tr><td><b>Tổng</b></td><td>$240$</td><td>$260$</td><td>$75$</td><td>$25$</td><td>$600$</td></tr></table>Với $\alpha = 5\%$, kiểm định xem mức độ phản ứng phụ có phụ thuộc vào nhóm tuổi hay không.`,
      hint: R`Kiểm tra tần số kỳ vọng: ô (Trên $50$ tuổi, Nặng) có $E_{34} = \dfrac{100 \cdot 25}{600} \approx 4{,}167 < 5$. Nên gộp cột "Trung bình" và "Nặng" thành cột "Trung bình–Nặng" để được bảng $3\times 3$ ($\nu = 4$).`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, kiểm tra điều kiện E ≥ 5 và thống kê kiểm định",
          body: R`Đặt $H$: Mức độ phản ứng phụ độc lập với nhóm tuổi; $K$: Có phụ thuộc ($\alpha = 0{,}05$).<br>Kiểm tra tần số kỳ vọng: ô (Trên $50$, Nặng) có $E_{34} = \dfrac{100 \cdot 25}{600} \approx 4{,}167 < 5$. Ta gộp hai cột kề nhau "Trung bình" và "Nặng" thành cột "Trung bình–Nặng" (tổng cột mới là $75 + 25 = 100$; các hàng lần lượt là $40,\ 40,\ 20$).<br>Sau khi gộp thành bảng $3\times 3$, mọi $E_{ij} \ge \dfrac{100 \cdot 100}{600} \approx 16{,}667 > 5$.<br>Thống kê kiểm định $\chi^2 = n\left(\sum_{i=1}^3\sum_{j=1}^3 \dfrac{n_{ij}^2}{n_i m_j} - 1\right) \sim \chi^2\big((3-1)(3-1)\big) = \chi^2(4)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 5 với $\nu = 4$ và $\alpha = 0{,}05$: $\chi^2(4;\ 0{,}05) = 9{,}4877$.<br>Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\sum_{i,j}\frac{n_{ij}^2}{n_i m_j} = \frac{100^2}{260\cdot 240} + \frac{120^2}{260\cdot 260} + \frac{40^2}{260\cdot 100} + \frac{90^2}{240\cdot 240} + \frac{110^2}{240\cdot 260} + \frac{40^2}{240\cdot 100} + \frac{50^2}{100\cdot 240} + \frac{30^2}{100\cdot 260} + \frac{20^2}{100\cdot 100} \approx 1{,}014797$$
$$\chi^2_{\text{qs}} = 600\,(1{,}014797 - 1) \approx 8{,}8780.$$
(Ghi chú: nếu giữ nguyên bảng $3\times 4$, giá trị $\chi^2_{\text{qs}}$ vẫn bằng $8{,}8780 \le \chi^2(6;\ 0{,}05) = 12{,}5916$).<br>Vì $\chi^2_{\text{qs}} = 8{,}8780 \le 9{,}4877$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: mức độ phản ứng phụ không phụ thuộc vào nhóm tuổi ở mức ý nghĩa $5\%$.`
        }
      ],
      finalAnswer: R`Sau gộp cột (Trung bình + Nặng), $\chi^2_{\text{qs}} \approx 8{,}8780 \le 9{,}4877$ ($\nu = 4$) $\implies$ Chấp nhận $H$ (độc lập).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.4",
      id: "bt-5-23",
      source: "Bài tập 23 – Chương 5 (tr. 341)",
      title: "Năng suất công nhân và Phân xưởng sản xuất (Bảng 3×3, 2 ý)",
      statement: R`Kết quả khảo sát $600$ công nhân về năng suất ($X$) và phân xưởng sản xuất ($Y$):<br><table class="data-table center"><tr><th>$X \backslash Y$</th><th>Phân xưởng $1$</th><th>Phân xưởng $2$</th><th>Phân xưởng $3$</th><th>Tổng</th></tr><tr><td><b>Cao</b></td><td>$90$</td><td>$70$</td><td>$40$</td><td>$200$</td></tr><tr><td><b>Trung bình</b></td><td>$80$</td><td>$90$</td><td>$80$</td><td>$250$</td></tr><tr><td><b>Thấp</b></td><td>$30$</td><td>$70$</td><td>$50$</td><td>$150$</td></tr><tr><td><b>Tổng</b></td><td>$200$</td><td>$230$</td><td>$170$</td><td>$600$</td></tr></table>a) Với $\alpha = 5\%$, kiểm định xem năng suất công nhân có phụ thuộc vào phân xưởng không.<br>b) Nếu có sự phụ thuộc, hãy chỉ ra phân xưởng nào có tỷ lệ năng suất cao nổi bật nhất.`,
      hint: R`Câu a): bảng $3\times 3 \implies \nu = 4$, $\chi^2(4;\ 0{,}05) = 9{,}4877$. Câu b): tính tỷ lệ năng suất Cao trong từng phân xưởng $n_{1j}/m_j$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`a) Đặt $H$: Năng suất công nhân ($X$) độc lập với phân xưởng ($Y$); $K$: $X$ phụ thuộc vào $Y$ ($\alpha = 0{,}05$).<br>Mọi tần số kỳ vọng đều lớn hơn $5$ (nhỏ nhất $E_{33} = \dfrac{150 \cdot 170}{600} = 42{,}5 \ge 5$).<br>Thống kê kiểm định $\chi^2 = n\left(\sum_{i=1}^3\sum_{j=1}^3 \dfrac{n_{ij}^2}{n_i m_j} - 1\right) \sim \chi^2(4)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 5 với $\nu = (3-1)(3-1) = 4$ và $\alpha = 0{,}05$: $\chi^2(4;\ 0{,}05) = 9{,}4877$.<br>Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát, kết luận và trả lời câu b)",
          body: R`$$\sum_{i,j}\frac{n_{ij}^2}{n_i m_j} = \frac{90^2}{200\cdot 200} + \frac{70^2}{200\cdot 230} + \frac{40^2}{200\cdot 170} + \frac{80^2}{250\cdot 200} + \frac{90^2}{250\cdot 230} + \frac{80^2}{250\cdot 170} + \frac{30^2}{150\cdot 200} + \frac{70^2}{150\cdot 230} + \frac{50^2}{150\cdot 170} \approx 1{,}045607$$
$$\chi^2_{\text{qs}} = 600\,(1{,}045607 - 1) \approx 27{,}3639.$$
Vì $\chi^2_{\text{qs}} = 27{,}3639 > 9{,}4877$ ($\chi^2_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>: năng suất phụ thuộc chặt chẽ vào phân xưởng.<br>b) Tỷ lệ công nhân có năng suất <b>Cao</b> ở từng phân xưởng:<br>- Phân xưởng $1$: $\dfrac{90}{200} = 45{,}00\%$;<br>- Phân xưởng $2$: $\dfrac{70}{230} \approx 30{,}43\%$;<br>- Phân xưởng $3$: $\dfrac{40}{170} \approx 23{,}53\%$.<br>Vậy <b>Phân xưởng $1$</b> có tỷ lệ năng suất cao nổi bật nhất ($45\%$, cao hơn mức chung $200/600 = 33{,}33\%$).`
        }
      ],
      finalAnswer: R`a) $\chi^2_{\text{qs}} \approx 27{,}3639 > 9{,}4877 \implies$ Có phụ thuộc; b) Phân xưởng $1$ nổi bật nhất với $45\%$ năng suất cao.`
    },
    {
      chapterId: 5,
      problemTypeId: "5.4",
      id: "bt-5-24",
      source: "Bài tập 24 – Chương 5 (tr. 342)",
      title: "Tình trạng bệnh nhân và Phương pháp điều trị (Bảng 3×3, 2 ý)",
      statement: R`Dữ liệu từ $400$ bệnh nhân về tình trạng sau điều trị ($X$) và phương pháp điều trị ($Y$):<br><table class="data-table center"><tr><th>$X \backslash Y$</th><th>Phương pháp $1$</th><th>Phương pháp $2$</th><th>Phương pháp $3$</th><th>Tổng</th></tr><tr><td><b>Khỏi hoàn toàn</b></td><td>$80$</td><td>$70$</td><td>$50$</td><td>$200$</td></tr><tr><td><b>Cải thiện</b></td><td>$40$</td><td>$70$</td><td>$40$</td><td>$150$</td></tr><tr><td><b>Không thay đổi</b></td><td>$20$</td><td>$10$</td><td>$20$</td><td>$50$</td></tr><tr><td><b>Tổng</b></td><td>$140$</td><td>$150$</td><td>$110$</td><td>$400$</td></tr></table>a) Với $\alpha = 0{,}05$, kiểm định xem tình trạng bệnh nhân có phụ thuộc vào phương pháp điều trị không.<br>b) Nếu có sự phụ thuộc, phân tích xem phương pháp nào mang lại hiệu quả điều trị tốt nhất.`,
      hint: R`Câu a): $\nu = 4$, $\chi^2(4;\ 0{,}05) = 9{,}4877$. Câu b): so sánh cả tỷ lệ "Khỏi hoàn toàn", tỷ lệ "Khỏi + Cải thiện" và tỷ lệ "Không thay đổi" của $3$ phương pháp.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`a) Đặt $H$: Tình trạng bệnh nhân ($X$) độc lập với phương pháp điều trị ($Y$); $K$: Có phụ thuộc ($\alpha = 0{,}05$).<br>Mọi tần số kỳ vọng đều lớn hơn $5$ (nhỏ nhất $E_{33} = \dfrac{50 \cdot 110}{400} = 13{,}75 \ge 5$).<br>Thống kê kiểm định $\chi^2 = n\left(\sum_{i=1}^3\sum_{j=1}^3 \dfrac{n_{ij}^2}{n_i m_j} - 1\right) \sim \chi^2(4)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 5 với $\nu = 4$ và $\alpha = 0{,}05$: $\chi^2(4;\ 0{,}05) = 9{,}4877$.<br>Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát, kết luận và phân tích câu b)",
          body: R`$$\sum_{i,j}\frac{n_{ij}^2}{n_i m_j} = \frac{80^2}{200\cdot 140} + \frac{70^2}{200\cdot 150} + \frac{50^2}{200\cdot 110} + \frac{40^2}{150\cdot 140} + \frac{70^2}{150\cdot 150} + \frac{40^2}{150\cdot 110} + \frac{20^2}{50\cdot 140} + \frac{10^2}{50\cdot 150} + \frac{20^2}{50\cdot 110} \approx 1{,}039683$$
$$\chi^2_{\text{qs}} = 400\,(1{,}039683 - 1) \approx 15{,}8730.$$
Vì $\chi^2_{\text{qs}} = 15{,}8730 > 9{,}4877$ ($\chi^2_{\text{qs}} \in W$) nên <b>bác bỏ $H$</b>: tình trạng bệnh nhân có phụ thuộc vào phương pháp điều trị.<br>b) So sánh hiệu quả từng phương pháp:<br>- <b>Phương pháp 1</b>: tỷ lệ khỏi hoàn toàn cao nhất $\dfrac{80}{140} \approx 57{,}14\%$; tổng đáp ứng (khỏi + cải thiện) $\dfrac{120}{140} \approx 85{,}71\%$; không đổi $14{,}29\%$.<br>- <b>Phương pháp 2</b>: khỏi hoàn toàn $\dfrac{70}{150} \approx 46{,}67\%$; tổng đáp ứng cao nhất $\dfrac{140}{150} \approx 93{,}33\%$ (tỷ lệ không đổi thấp nhất chỉ $6{,}67\%$).<br>- <b>Phương pháp 3</b>: khỏi hoàn toàn $\dfrac{50}{110} \approx 45{,}45\%$; tổng đáp ứng $81{,}82\%$; không đổi $18{,}18\%$.<br>Như vậy, <b>Phương pháp 1</b> tốt nhất về tỷ lệ khỏi dứt điểm ($57{,}14\%$), còn <b>Phương pháp 2</b> tốt nhất về tỷ lệ có cải thiện/đáp ứng chung ($93{,}33\%$).`
        }
      ],
      finalAnswer: R`a) $\chi^2_{\text{qs}} \approx 15{,}8730 > 9{,}4877 \implies$ Có phụ thuộc; b) PP1 cao nhất về khỏi hoàn toàn ($57{,}14\%$), PP2 cao nhất về đáp ứng chung ($93{,}33\%$).`
    },

    // ==================== DẠNG 5.5: KIỂM ĐỊNH χ² LUẬT PHÂN PHỐI ====================
    {
      chapterId: 5,
      problemTypeId: "5.5",
      id: "bt-5-26",
      source: "Bài tập 26 – Chương 5 (tr. 348)",
      title: "Kiểm định nhịp tim bệnh nhân tuân theo phân phối chuẩn",
      statement: R`Đo nhịp tim (lần/phút) của $n = 100$ bệnh nhân trưởng thành thu được bảng tần suất:<br><table class="data-table center"><tr><th>Khoảng nhịp tim $X_i$</th><td>$60\text{–}69$</td><td>$70\text{–}79$</td><td>$80\text{–}89$</td><td>$90\text{–}99$</td><td>$100\text{–}109$</td></tr><tr><th>Số bệnh nhân $n_i$</th><td>$8$</td><td>$20$</td><td>$35$</td><td>$25$</td><td>$12$</td></tr></table>Kiểm tra xem nhịp tim của bệnh nhân có phân phối chuẩn hay không với mức ý nghĩa $\alpha = 5\%$.`,
      hint: R`Hiệu chỉnh biên liên tục ($59{,}5;\ 69{,}5;\ 79{,}5;\ 89{,}5;\ 99{,}5;\ 109{,}5$) với trung điểm $64{,}5;\ 74{,}5;\ 84{,}5;\ 94{,}5;\ 104{,}5$, ước lượng $r = 2$ tham số $(\mu, \sigma)$ nên bậc tự do $\nu = 5 - 2 - 1 = 2$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, ước lượng tham số và kiểm tra điều kiện E ≥ 5",
          body: R`Đặt $H$: Nhịp tim $X \sim N(\mu, \sigma^2)$; $K$: $X$ không có phân phối chuẩn ($\alpha = 0{,}05$).<br>Với các khoảng rời rạc, lấy trung điểm $x_i \in \{64{,}5;\ 74{,}5;\ 84{,}5;\ 94{,}5;\ 104{,}5\}$ và biên liên tục tại $69{,}5;\ 79{,}5;\ 89{,}5;\ 99{,}5$ (mở rộng hai đầu về $-\infty$ và $+\infty$ để $\sum p_i = 1$).<br>Ước lượng $r = 2$ tham số từ mẫu ($n = 100$):<br>- $\hat{\mu} = \overline{x} = \dfrac{8(64{,}5)+20(74{,}5)+35(84{,}5)+25(94{,}5)+12(104{,}5)}{100} = 85{,}8$.<br>- $\hat{\sigma} = s = \sqrt{\dfrac{1}{99}\sum n_i(x_i - 85{,}8)^2} \approx 11{,}1604$.<br>Tính $p_i = \Phi\left(\dfrac{b_i - \overline{x}}{s}\right) - \Phi\left(\dfrac{a_i - \overline{x}}{s}\right)$ và $E_i = 100\,p_i$:<br>- $(-\infty;\ 69{,}5]$: $p_1 \approx 0{,}0721 \implies E_1 \approx 7{,}207$;<br>- $(69{,}5;\ 79{,}5]$: $p_2 \approx 0{,}2141 \implies E_2 \approx 21{,}413$;<br>- $(79{,}5;\ 89{,}5]$: $p_3 \approx 0{,}3437 \implies E_3 \approx 34{,}367$;<br>- $(89{,}5;\ 99{,}5]$: $p_4 \approx 0{,}2603 \implies E_4 \approx 26{,}031$;<br>- $(99{,}5;\ +\infty)$: $p_5 \approx 0{,}1098 \implies E_5 \approx 10{,}981$.<br>Mọi $E_i \ge 7{,}207 > 5$ nên không cần gộp nhóm, giữ nguyên $k = 5$. Thống kê $\chi^2 = \sum_{i=1}^5 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Bậc tự do $\nu = k - r - 1 = 5 - 2 - 1 = 2$. Tra Bảng 5: $\chi^2(2;\ 0{,}05) = 5{,}9915$.<br>Miền bác bỏ: $W = \{\chi^2 > 5{,}9915\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{(8 - 7{,}207)^2}{7{,}207} + \frac{(20 - 21{,}413)^2}{21{,}413} + \frac{(35 - 34{,}367)^2}{34{,}367} + \frac{(25 - 26{,}031)^2}{26{,}031} + \frac{(12 - 10{,}981)^2}{10{,}981} \approx 0{,}3276.$$
Vì $\chi^2_{\text{qs}} = 0{,}3276 \le 5{,}9915$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: nhịp tim của bệnh nhân phù hợp với phân phối chuẩn ở mức ý nghĩa $5\%$.`
        }
      ],
      finalAnswer: R`$\overline{x} = 85{,}8$, $s \approx 11{,}1604$, $\chi^2_{\text{qs}} \approx 0{,}3276 \le 5{,}9915$ ($\nu = 2$) $\implies$ Chấp nhận $H$ (phù hợp phân phối chuẩn).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.5",
      id: "bt-5-27",
      source: "Bài tập 27 – Chương 5 (tr. 348)",
      title: "Kiểm định số linh kiện lỗi theo phân phối nhị thức B(50; 0,1) (gộp nhóm E₀ < 5)",
      statement: R`Một công ty kiểm tra số linh kiện lỗi trong từng lô $50$ sản phẩm trên tổng số $n = 200$ lô:<br><table class="data-table center"><tr><th>Số linh kiện lỗi $x_i$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$\ge 5$</td></tr><tr><th>Số lô $n_i$</th><td>$60$</td><td>$70$</td><td>$40$</td><td>$15$</td><td>$10$</td><td>$5$</td></tr></table>Kiểm tra xem số lượng linh kiện lỗi trong các lô có tuân theo phân phối nhị thức với xác suất lỗi $p = 0{,}1$ hay không, mức ý nghĩa $\alpha = 1\%$.`,
      hint: R`Tham số $p = 0{,}1$ đã cho sẵn nên $r = 0$. Kiểm tra $E_0 = 200 \cdot C_{50}^0 (0{,}1)^0(0{,}9)^{50} \approx 1{,}031 < 5 \implies$ PHẢI gộp nhóm $0$ và $1$ thành nhóm $\le 1$ ($k = 5$, $\nu = 4$).`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, tính Eᵢ và gộp nhóm có Eᵢ < 5",
          body: R`Đặt $H$: Số linh kiện lỗi trong mỗi lô $X \sim B(50;\ 0{,}1)$; $K$: $X$ không tuân theo $B(50;\ 0{,}1)$ ($\alpha = 0{,}01$).<br>Vì $p = 0{,}1$ đã cho trước nên số tham số ước lượng $r = 0$.<br>Tính xác suất lý thuyết $p_i = C_{50}^i (0{,}1)^i (0{,}9)^{50-i}$ và $E_i = 200\,p_i$:<br>- $x=0$: $p_0 \approx 0{,}0052 \implies E_0 \approx 1{,}031 < 5$;<br>- $x=1$: $p_1 \approx 0{,}0286 \implies E_1 \approx 5{,}726$;<br>- $x=2$: $p_2 \approx 0{,}0779 \implies E_2 \approx 15{,}589$;<br>- $x=3$: $p_3 \approx 0{,}1386 \implies E_3 \approx 27{,}713$;<br>- $x=4$: $p_4 \approx 0{,}1809 \implies E_4 \approx 36{,}181$;<br>- $x \ge 5$: $p_{\ge 5} = 1 - \sum_{i=0}^4 p_i \approx 0{,}5688 \implies E_{\ge 5} \approx 113{,}760$.<br>Do $E_0 = 1{,}031 < 5$, ta <b>gộp nhóm $0$ và $1$</b> thành nhóm $x \le 1$: $n_{\le 1} = 60 + 70 = 130$, $E_{\le 1} = 1{,}031 + 5{,}726 = 6{,}757 \ge 5$.<br>Sau khi gộp còn $k = 5$ nhóm ($\le 1;\ 2;\ 3;\ 4;\ \ge 5$), mọi $E_i \ge 6{,}757 \ge 5$. Thống kê $\chi^2 = \sum_{i=1}^5 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Bậc tự do $\nu = k - r - 1 = 5 - 0 - 1 = 4$. Tra Bảng 5 với $\alpha = 0{,}01$: $\chi^2(4;\ 0{,}01) = 13{,}2767$.<br>Miền bác bỏ: $W = \{\chi^2 > 13{,}2767\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{(130 - 6{,}757)^2}{6{,}757} + \frac{(40 - 15{,}589)^2}{15{,}589} + \frac{(15 - 27{,}713)^2}{27{,}713} + \frac{(10 - 36{,}181)^2}{36{,}181} + \frac{(5 - 113{,}760)^2}{113{,}760} \approx 2414{,}7881.$$
Vì $\chi^2_{\text{qs}} \approx 2414{,}7881 \gg 13{,}2767$ ($\chi^2_{\text{qs}} \in W$) nên <b>bác bỏ $H$</b>. Số linh kiện lỗi không tuân theo $B(50;\ 0{,}1)$ ở mức ý nghĩa $1\%$ (thực tế trung bình lỗi chỉ khoảng $1{,}25$/lô, thấp hơn hẳn $np = 5$).`
        }
      ],
      finalAnswer: R`Sau gộp nhóm ($\le 1$), $k = 5$, $\nu = 4$, $\chi^2_{\text{qs}} \approx 2414{,}79 > 13{,}2767 \implies$ Bác bỏ $H$.`
    },
    {
      chapterId: 5,
      problemTypeId: "5.5",
      id: "bt-5-28",
      source: "Bài tập 28 – Chương 5 (tr. 348)",
      title: "Kiểm định số khách đến nhà hàng theo phân phối Poisson (gộp hai đầu E < 5)",
      statement: R`Một nhà hàng ghi nhận số khách hàng đến mỗi ngày trong $n = 60$ ngày:<br><table class="data-table center"><tr><th>Số khách $x_i$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$\ge 6$</td></tr><tr><th>Số ngày $n_i$</th><td>$2$</td><td>$8$</td><td>$15$</td><td>$20$</td><td>$10$</td><td>$3$</td><td>$2$</td></tr></table>Kiểm tra xem số khách hàng ngày có tuân theo phân phối Poisson hay không với mức ý nghĩa $\alpha = 5\%$.`,
      hint: R`Ước lượng $\hat{\lambda} = \overline{x} = 2{,}75$ ($r = 1$). Kiểm tra $E_0 \approx 3{,}836 < 5$ và $E_{\ge 6} \approx 3{,}650 < 5 \implies$ gộp $(0,1)$ thành $\le 1$ và $(5,\ge 6)$ thành $\ge 5$ để còn $k = 5$ nhóm ($\nu = 5 - 1 - 1 = 3$).`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, ước lượng λ̂ và gộp nhóm có Eᵢ < 5",
          body: R`Đặt $H$: Số khách hàng ngày $X \sim P(\lambda)$; $K$: $X$ không tuân theo phân phối Poisson ($\alpha = 0{,}05$).<br>Ước lượng $r = 1$ tham số (lấy đại diện $6$ cho nhóm $\ge 6$):<br>$$\hat{\lambda} = \overline{x} = \frac{0(2) + 1(8) + 2(15) + 3(20) + 4(10) + 5(3) + 6(2)}{60} = \frac{165}{60} = 2{,}75.$$
Tính $p_i = \dfrac{e^{-2{,}75}(2{,}75)^i}{i!}$ và $E_i = 60\,p_i$ (với $p_{\ge 6} = 1 - \sum_{i=0}^5 p_i$):<br>- $E_0 \approx 3{,}836 < 5$; $E_1 \approx 10{,}548$; $E_2 \approx 14{,}504$; $E_3 \approx 13{,}295$; $E_4 \approx 9{,}140$; $E_5 \approx 5{,}027$; $E_{\ge 6} \approx 3{,}650 < 5$.<br>Do $E_0 < 5$ và $E_{\ge 6} < 5$, ta <b>gộp hai đầu</b>:<br>- Nhóm $\le 1$: $n_{\le 1} = 2 + 8 = 10$, $E_{\le 1} = 3{,}836 + 10{,}548 = 14{,}384 \ge 5$;<br>- Nhóm $\ge 5$: $n_{\ge 5} = 3 + 2 = 5$, $E_{\ge 5} = 5{,}027 + 3{,}650 = 8{,}677 \ge 5$.<br>Sau khi gộp có $k = 5$ nhóm ($\le 1;\ 2;\ 3;\ 4;\ \ge 5$), mọi $E_i \ge 8{,}677 \ge 5$. Thống kê $\chi^2 = \sum_{i=1}^5 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Bậc tự do $\nu = k - r - 1 = 5 - 1 - 1 = 3$. Tra Bảng 5: $\chi^2(3;\ 0{,}05) = 7{,}8147$.<br>Miền bác bỏ: $W = \{\chi^2 > 7{,}8147\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{(10 - 14{,}384)^2}{14{,}384} + \frac{(15 - 14{,}504)^2}{14{,}504} + \frac{(20 - 13{,}295)^2}{13{,}295} + \frac{(10 - 9{,}140)^2}{9{,}140} + \frac{(5 - 8{,}677)^2}{8{,}677} \approx 6{,}3738.$$
Vì $\chi^2_{\text{qs}} = 6{,}3738 \le 7{,}8147$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: số khách hàng đến nhà hàng mỗi ngày phù hợp với phân phối Poisson $P(2{,}75)$ ở mức ý nghĩa $5\%$.`
        }
      ],
      finalAnswer: R`$\hat{\lambda} = 2{,}75$; sau gộp hai đầu ($\le 1$ và $\ge 5$), $k = 5$, $\nu = 3$, $\chi^2_{\text{qs}} \approx 6{,}3738 \le 7{,}8147 \implies$ Chấp nhận $H$.`
    },
    {
      chapterId: 5,
      problemTypeId: "5.5",
      id: "bt-5-29",
      source: "Bài tập 29 – Chương 5 (tr. 349)",
      title: "Kiểm định chiều cao cây bông 1 năm tuổi theo phân phối chuẩn",
      statement: R`Đo chiều cao ($\text{cm}$) của $n = 80$ cây bông tại tuổi $1$ năm:<br><table class="data-table center"><tr><th>Khoảng $X_i$ ($\text{cm}$)</th><td>$50\text{–}59$</td><td>$60\text{–}69$</td><td>$70\text{–}79$</td><td>$80\text{–}89$</td><td>$90\text{–}99$</td><td>$100\text{–}109$</td><td>$110\text{–}119$</td></tr><tr><th>Số cây $n_i$</th><td>$5$</td><td>$12$</td><td>$15$</td><td>$18$</td><td>$14$</td><td>$8$</td><td>$8$</td></tr></table>Kiểm tra giả thiết rằng chiều cao cây bông có phân phối chuẩn với mức ý nghĩa $\alpha = 5\%$.`,
      hint: R`Ước lượng $r = 2$ tham số $\overline{x} = 84{,}5$, $s \approx 16{,}9138$. Tất cả $7$ nhóm đều có $E_i \ge 5{,}575 > 5$, bậc tự do $\nu = 7 - 2 - 1 = 4$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, ước lượng tham số và kiểm tra điều kiện E ≥ 5",
          body: R`Đặt $H$: Chiều cao cây bông $X \sim N(\mu, \sigma^2)$; $K$: $X$ không có phân phối chuẩn ($\alpha = 0{,}05$).<br>Lấy trung điểm các lớp $x_i \in \{54{,}5;\ 64{,}5;\ 74{,}5;\ 84{,}5;\ 94{,}5;\ 104{,}5;\ 114{,}5\}$ và biên liên tục tại $59{,}5;\ 69{,}5;\ 79{,}5;\ 89{,}5;\ 99{,}5;\ 109{,}5$ (mở rộng hai đầu về $\pm\infty$).<br>Ước lượng $r = 2$ tham số ($n = 80$): $\hat{\mu} = \overline{x} = 84{,}5\text{ cm}$, $\hat{\sigma} = s \approx 16{,}9138\text{ cm}$.<br>Tính xác suất $p_i$ và tần số kỳ vọng $E_i = 80\,p_i$:<br>- $(-\infty;\ 59{,}5]$: $p_1 \approx 0{,}0697 \implies E_1 \approx 5{,}575$;<br>- $(59{,}5;\ 69{,}5]$: $p_2 \approx 0{,}1179 \implies E_2 \approx 9{,}431$;<br>- $(69{,}5;\ 79{,}5]$: $p_3 \approx 0{,}1962 \implies E_3 \approx 15{,}695$;<br>- $(79{,}5;\ 89{,}5]$: $p_4 \approx 0{,}2325 \implies E_4 \approx 18{,}598$;<br>- $(89{,}5;\ 99{,}5]$: $p_5 \approx 0{,}1962 \implies E_5 \approx 15{,}695$;<br>- $(99{,}5;\ 109{,}5]$: $p_6 \approx 0{,}1179 \implies E_6 \approx 9{,}431$;<br>- $(109{,}5;\ +\infty)$: $p_7 \approx 0{,}0697 \implies E_7 \approx 5{,}575$.<br>Mọi $E_i \ge 5{,}575 > 5$ nên giữ nguyên $k = 7$ nhóm. Thống kê $\chi^2 = \sum_{i=1}^7 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Bậc tự do $\nu = 7 - 2 - 1 = 4$. Tra Bảng 5: $\chi^2(4;\ 0{,}05) = 9{,}4877$.<br>Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{(5 - 5{,}575)^2}{5{,}575} + \frac{(12 - 9{,}431)^2}{9{,}431} + \frac{(15 - 15{,}695)^2}{15{,}695} + \frac{(18 - 18{,}598)^2}{18{,}598} + \frac{(14 - 15{,}695)^2}{15{,}695} + \frac{(8 - 9{,}431)^2}{9{,}431} + \frac{(8 - 5{,}575)^2}{5{,}575} \approx 2{,}2636.$$
Vì $\chi^2_{\text{qs}} = 2{,}2636 \le 9{,}4877$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: chiều cao của cây bông có thể coi là tuân theo phân phối chuẩn ở mức $5\%$.`
        }
      ],
      finalAnswer: R`$\overline{x} = 84{,}5$, $s \approx 16{,}9138$, $\chi^2_{\text{qs}} \approx 2{,}2636 \le 9{,}4877$ ($\nu = 4$) $\implies$ Chấp nhận $H$ (phù hợp phân phối chuẩn).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.5",
      id: "bt-5-30",
      source: "Bài tập 30 – Chương 5 (tr. 349)",
      title: "Kiểm định số viên thuốc lỗi theo phân phối nhị thức B(50; 0,05)",
      statement: R`Một công ty sản xuất thuốc theo dõi số viên thuốc lỗi trong các hộp $50$ viên trên $n = 100$ hộp:<br><table class="data-table center"><tr><th>Số viên lỗi $x_i$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$\ge 5$</td></tr><tr><th>Số hộp $n_i$</th><td>$40$</td><td>$35$</td><td>$15$</td><td>$6$</td><td>$3$</td><td>$1$</td></tr></table>Kiểm tra xem số viên lỗi trong hộp có tuân theo phân phối nhị thức với xác suất lỗi $p = 0{,}05$ hay không, mức ý nghĩa $\alpha = 1\%$.`,
      hint: R`Tham số $p = 0{,}05$ đã cho ($r = 0$). Kiểm tra tất cả $E_i \ge 7{,}694 > 5$, nên giữ nguyên $k = 6$ nhóm, $\nu = 5$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, tính xác suất lý thuyết và kiểm tra E ≥ 5",
          body: R`Đặt $H$: Số viên thuốc lỗi trong hộp $X \sim B(50;\ 0{,}05)$; $K$: $X$ không tuân theo $B(50;\ 0{,}05)$ ($\alpha = 0{,}01$).<br>Do $p = 0{,}05$ đã cho sẵn nên $r = 0$. Tính $p_i = C_{50}^i (0{,}05)^i (0{,}95)^{50-i}$ và $E_i = 100\,p_i$:<br>- $x=0$: $p_0 \approx 0{,}0769 \implies E_0 \approx 7{,}694$;<br>- $x=1$: $p_1 \approx 0{,}2025 \implies E_1 \approx 20{,}249$;<br>- $x=2$: $p_2 \approx 0{,}2611 \implies E_2 \approx 26{,}110$;<br>- $x=3$: $p_3 \approx 0{,}2199 \implies E_3 \approx 21{,}987$;<br>- $x=4$: $p_4 \approx 0{,}1360 \implies E_4 \approx 13{,}598$;<br>- $x \ge 5$: $p_{\ge 5} = 1 - \sum_{i=0}^4 p_i \approx 0{,}1036 \implies E_{\ge 5} \approx 10{,}362$.<br>Mọi tần số lý thuyết $E_i \ge 7{,}694 > 5$ nên không cần gộp nhóm ($k = 6$). Thống kê $\chi^2 = \sum_{i=1}^6 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Bậc tự do $\nu = 6 - 0 - 1 = 5$. Tra Bảng 5 với $\alpha = 0{,}01$: $\chi^2(5;\ 0{,}01) = 15{,}0863$.<br>Miền bác bỏ: $W = \{\chi^2 > 15{,}0863\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{(40 - 7{,}694)^2}{7{,}694} + \frac{(35 - 20{,}249)^2}{20{,}249} + \frac{(15 - 26{,}110)^2}{26{,}110} + \frac{(6 - 21{,}987)^2}{21{,}987} + \frac{(3 - 13{,}598)^2}{13{,}598} + \frac{(1 - 10{,}362)^2}{10{,}362} \approx 179{,}4516.$$
Vì $\chi^2_{\text{qs}} \approx 179{,}4516 > 15{,}0863$ ($\chi^2_{\text{qs}} \in W$) nên <b>bác bỏ $H$</b>. Số viên lỗi trong hộp không tuân theo phân phối nhị thức $B(50;\ 0{,}05)$ ở mức ý nghĩa $1\%$ (tỷ lệ lỗi thực tế thấp hơn $5\%$).`
        }
      ],
      finalAnswer: R`$\min E_i \approx 7{,}694 \ge 5$, $\nu = 5$, $\chi^2_{\text{qs}} \approx 179{,}4516 > 15{,}0863 \implies$ Bác bỏ $H$.`
    },
    {
      chapterId: 5,
      problemTypeId: "5.5",
      id: "bt-5-31",
      source: "Bài tập 31 – Chương 5 (tr. 349)",
      title: "Kiểm định nồng độ đường huyết theo phân phối chuẩn",
      statement: R`Một phòng xét nghiệm đo nồng độ đường huyết ($\text{mg/dL}$) của $n = 150$ bệnh nhân:<br><table class="data-table center"><tr><th>Khoảng $X_i$ ($\text{mg/dL}$)</th><td>$70\text{–}79$</td><td>$80\text{–}89$</td><td>$90\text{–}99$</td><td>$100\text{–}109$</td><td>$110\text{–}119$</td><td>$120\text{–}129$</td></tr><tr><th>Số bệnh nhân $n_i$</th><td>$10$</td><td>$20$</td><td>$35$</td><td>$40$</td><td>$25$</td><td>$20$</td></tr></table>Kiểm tra giả thiết nồng độ đường huyết có phân phối chuẩn với mức ý nghĩa $\alpha = 5\%$.`,
      hint: R`Ước lượng $\overline{x} \approx 101{,}8333$, $s \approx 14{,}1737$ ($r = 2$). Cả $6$ nhóm đều có $E_i \ge 8{,}632 > 5$, nên $\nu = 6 - 2 - 1 = 3$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, ước lượng tham số và kiểm tra điều kiện E ≥ 5",
          body: R`Đặt $H$: Nồng độ đường huyết $X \sim N(\mu, \sigma^2)$; $K$: $X$ không có phân phối chuẩn ($\alpha = 0{,}05$).<br>Lấy trung điểm $x_i \in \{74{,}5;\ 84{,}5;\ 94{,}5;\ 104{,}5;\ 114{,}5;\ 124{,}5\}$ và biên liên tục tại $79{,}5;\ 89{,}5;\ 99{,}5;\ 109{,}5;\ 119{,}5$ (mở rộng hai đầu về $\pm\infty$).<br>Ước lượng $r = 2$ tham số ($n = 150$): $\hat{\mu} = \overline{x} \approx 101{,}8333$, $\hat{\sigma} = s \approx 14{,}1737$.<br>Tính xác suất $p_i$ và tần số kỳ vọng $E_i = 150\,p_i$:<br>- $(-\infty;\ 79{,}5]$: $p_1 \approx 0{,}0575 \implies E_1 \approx 8{,}632$;<br>- $(79{,}5;\ 89{,}5]$: $p_2 \approx 0{,}1346 \implies E_2 \approx 20{,}184$;<br>- $(89{,}5;\ 99{,}5]$: $p_3 \approx 0{,}2425 \implies E_3 \approx 36{,}377$;<br>- $(99{,}5;\ 109{,}5]$: $p_4 \approx 0{,}2711 \implies E_4 \approx 40{,}664$;<br>- $(109{,}5;\ 119{,}5]$: $p_5 \approx 0{,}1880 \implies E_5 \approx 28{,}198$;<br>- $(119{,}5;\ +\infty)$: $p_6 \approx 0{,}1063 \implies E_6 \approx 15{,}945$.<br>Mọi $E_i \ge 8{,}632 > 5$, giữ nguyên $k = 6$ nhóm. Thống kê $\chi^2 = \sum_{i=1}^6 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Bậc tự do $\nu = 6 - 2 - 1 = 3$. Tra Bảng 5: $\chi^2(3;\ 0{,}05) = 7{,}8147$.<br>Miền bác bỏ: $W = \{\chi^2 > 7{,}8147\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{(10 - 8{,}632)^2}{8{,}632} + \frac{(20 - 20{,}184)^2}{20{,}184} + \frac{(35 - 36{,}377)^2}{36{,}377} + \frac{(40 - 40{,}664)^2}{40{,}664} + \frac{(25 - 28{,}198)^2}{28{,}198} + \frac{(20 - 15{,}945)^2}{15{,}945} \approx 1{,}6750.$$
Vì $\chi^2_{\text{qs}} = 1{,}6750 \le 7{,}8147$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: nồng độ đường huyết của bệnh nhân tuân theo phân phối chuẩn ở mức ý nghĩa $5\%$.`
        }
      ],
      finalAnswer: R`$\overline{x} \approx 101{,}8333$, $s \approx 14{,}1737$, $\chi^2_{\text{qs}} \approx 1{,}6750 \le 7{,}8147$ ($\nu = 3$) $\implies$ Chấp nhận $H$ (phù hợp phân phối chuẩn).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.5",
      id: "bt-5-32",
      source: "Bài tập 32 – Chương 5 (tr. 349)",
      title: "Kiểm định số lần rút tiền ATM theo phân phối Poisson",
      statement: R`Một ngân hàng theo dõi số lần khách hàng rút tiền ATM trong một tuần qua $n = 200$ tuần:<br><table class="data-table center"><tr><th>Số lần rút $x_i$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$\ge 6$</td></tr><tr><th>Số tuần $n_i$</th><td>$20$</td><td>$45$</td><td>$50$</td><td>$40$</td><td>$25$</td><td>$15$</td><td>$5$</td></tr></table>Kiểm tra xem số lần rút tiền có tuân theo phân phối Poisson với mức ý nghĩa $\alpha = 5\%$.`,
      hint: R`Ước lượng $\hat{\lambda} = \overline{x} = 2{,}35$ ($r = 1$). Tất cả $E_i \ge 6{,}549 > 5$ nên giữ nguyên $k = 7$ nhóm, bậc tự do $\nu = 7 - 1 - 1 = 5$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, ước lượng λ̂ và kiểm tra điều kiện E ≥ 5",
          body: R`Đặt $H$: Số lần rút tiền ATM $X \sim P(\lambda)$; $K$: $X$ không tuân theo phân phối Poisson ($\alpha = 0{,}05$).<br>Ước lượng $r = 1$ tham số (lấy đại diện $6$ cho nhóm $\ge 6$, tổng $n = 200$):<br>$$\hat{\lambda} = \overline{x} = \frac{0(20)+1(45)+2(50)+3(40)+4(25)+5(15)+6(5)}{200} = \frac{470}{200} = 2{,}35.$$
Tính $p_i = \dfrac{e^{-2{,}35}(2{,}35)^i}{i!}$ và $E_i = 200\,p_i$ (với $p_{\ge 6} = 1 - \sum_{i=0}^5 p_i$):<br>- $x=0$: $E_0 \approx 19{,}074$; $x=1$: $E_1 \approx 44{,}824$; $x=2$: $E_2 \approx 52{,}668$;<br>- $x=3$: $E_3 \approx 41{,}256$; $x=4$: $E_4 \approx 24{,}238$; $x=5$: $E_5 \approx 11{,}392$; $x \ge 6$: $E_{\ge 6} \approx 6{,}549$.<br>Mọi $E_i \ge 6{,}549 > 5$ nên không cần gộp nhóm ($k = 7$). Thống kê $\chi^2 = \sum_{i=1}^7 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Bậc tự do $\nu = 7 - 1 - 1 = 5$. Tra Bảng 5: $\chi^2(5;\ 0{,}05) = 11{,}0705$.<br>Miền bác bỏ: $W = \{\chi^2 > 11{,}0705\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$\chi^2_{\text{qs}} = \frac{(20-19{,}074)^2}{19{,}074} + \frac{(45-44{,}824)^2}{44{,}824} + \frac{(50-52{,}668)^2}{52{,}668} + \frac{(40-41{,}256)^2}{41{,}256} + \frac{(25-24{,}238)^2}{24{,}238} + \frac{(15-11{,}392)^2}{11{,}392} + \frac{(5-6{,}549)^2}{6{,}549} \approx 1{,}7520.$$
Vì $\chi^2_{\text{qs}} = 1{,}7520 \le 11{,}0705$ ($\chi^2_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: số lần rút tiền ATM trong tuần phù hợp rất tốt với phân phối Poisson $P(2{,}35)$.`
        }
      ],
      finalAnswer: R`$\hat{\lambda} = 2{,}35$, $\min E_i \approx 6{,}549 \ge 5$, $\chi^2_{\text{qs}} \approx 1{,}7520 \le 11{,}0705$ ($\nu = 5$) $\implies$ Chấp nhận $H$.`
    },

    // ==================== DẠNG 5.6: SO SÁNH HAI TỔNG THỂ ====================
    {
      chapterId: 5,
      problemTypeId: "5.6",
      id: "bt-5-33",
      source: "Bài tập 33 – Chương 5 (tr. 359)",
      title: "So sánh năng suất hai giống lúa (mẫu nhỏ, hai phía)",
      statement: R`Giống lúa A gieo trên $n_1 = 10$ thửa ruộng có năng suất trung bình $\overline{x} = 58{,}2\text{ tạ/ha}$, độ lệch chuẩn $s_1 = 3{,}1$. Giống lúa B gieo trên $n_2 = 12$ thửa ruộng có năng suất trung bình $\overline{y} = 55{,}6\text{ tạ/ha}$, độ lệch chuẩn $s_2 = 2{,}5$. Giả sử năng suất có phân phối chuẩn (hai tổng thể có phương sai bằng nhau). Với $\alpha = 5\%$, kiểm định xem năng suất trung bình của hai giống có khác nhau không.`,
      hint: R`Mẫu nhỏ $n_1=10, n_2=12 < 30$, dùng phương sai gộp $s_p^2$ và thống kê Student $t(20)$ với $t(20;\ 0{,}025) = 2{,}086$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases}$ (kiểm định 2 phía, $\alpha = 0{,}05$).<br>Với $\sigma_1^2 = \sigma_2^2$ chưa biết, tính phương sai gộp:<br>$$s_p^2 = \frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2} = \frac{9\cdot (3{,}1)^2 + 11\cdot (2{,}5)^2}{10+12-2} = \frac{86{,}49 + 68{,}75}{20} = 7{,}7620 \implies s_p \approx 2{,}7860.$$
Chọn thống kê kiểm định $t = \dfrac{\overline{x} - \overline{y}}{s_p\sqrt{\frac{1}{n_1}+\frac{1}{n_2}}} \sim t(20)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 4 với $\nu = 20$ và $\alpha/2 = 0{,}025$: $t(20;\ 0{,}025) = 2{,}086$.<br>Miền bác bỏ: $W = \{|t| > 2{,}086\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$t_{\text{qs}} = \frac{58{,}2 - 55{,}6}{2{,}7860\sqrt{\frac{1}{10} + \frac{1}{12}}} = \frac{2{,}6}{2{,}7860 \cdot 0{,}4282} \approx 2{,}1795.$$
Vì $|t_{\text{qs}}| = 2{,}1795 > 2{,}086$ ($t_{\text{qs}} \in W$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. (Ghi chú: nếu dùng Welch với $\nu \approx 17$, $t_{\text{qs}} \approx 2{,}1359 > t(17;\ 0{,}025) \approx 2{,}110$, cho cùng kết luận). Vậy ở mức $5\%$, năng suất trung bình hai giống lúa khác nhau có ý nghĩa thống kê.`
        }
      ],
      finalAnswer: R`$s_p \approx 2{,}7860$, $t_{\text{qs}} \approx 2{,}1795 > 2{,}086$ ($\nu = 20$) $\implies$ Bác bỏ $H$ (năng suất hai giống khác nhau).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      id: "bt-5-35",
      source: "Bài tập 35 – Chương 5 (tr. 360)",
      title: "So sánh chi phí hai quy trình sản xuất (σ₁ = σ₂, 1 phía)",
      statement: R`Một công ty thay đổi quy trình sản xuất nhằm <b>giảm chi phí</b>. Mẫu $n_1 = 20$ sản phẩm theo quy trình cũ có chi phí trung bình $\overline{x} = 52{,}4$ nghìn đồng, $s_1 = 4{,}2$. Mẫu $n_2 = 25$ sản phẩm theo quy trình mới có $\overline{y} = 49{,}8$ nghìn đồng, $s_2 = 3{,}9$. Giả sử các tổng thể có phương sai bằng nhau. Với $\alpha = 5\%$, kiểm định xem quy trình mới có làm giảm chi phí trung bình không.`,
      hint: R`Quy trình mới giảm chi phí $\iff \mu_2 < \mu_1 \iff \mu_1 > \mu_2$ (kiểm định phía phải cho $\overline{x} - \overline{y}$). Bậc tự do gộp $\nu = 20 + 25 - 2 = 43$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Gọi $\mu_1,\ \mu_2$ lần lượt là chi phí trung bình của quy trình cũ và mới. Quy trình mới giảm chi phí tương ứng $\mu_1 > \mu_2$.<br>Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 > \mu_2 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).<br>Tính phương sai gộp ($\nu = 20 + 25 - 2 = 43$):<br>$$s_p^2 = \frac{19\cdot (4{,}2)^2 + 24\cdot (3{,}9)^2}{43} = \frac{335{,}16 + 365{,}04}{43} \approx 16{,}2837 \implies s_p \approx 4{,}0353.$$
Thống kê kiểm định $t = \dfrac{\overline{x} - \overline{y}}{s_p\sqrt{\frac{1}{20}+\frac{1}{25}}} \sim t(43)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Với $\nu = 43$ và $\alpha = 0{,}05$, giá trị tới hạn $t(43;\ 0{,}05) \approx 1{,}6811$ (tra Bảng 4 mốc gần nhất $\nu = 40$ cho $1{,}684$).<br>Miền bác bỏ: $W = \{t > 1{,}6811\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$t_{\text{qs}} = \frac{52{,}4 - 49{,}8}{4{,}0353\sqrt{\frac{1}{20}+\frac{1}{25}}} = \frac{2{,}6}{4{,}0353 \cdot 0{,}3} \approx 2{,}1477.$$
Vì $t_{\text{qs}} = 2{,}1477 > 1{,}6811$ (và $> 1{,}684$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. Quy trình mới thực sự làm giảm chi phí trung bình ở mức ý nghĩa $5\%$.`
        }
      ],
      finalAnswer: R`$s_p \approx 4{,}0353$, $t_{\text{qs}} \approx 2{,}1477 > 1{,}6811$ ($\nu = 43$) $\implies$ Bác bỏ $H$ (quy trình mới giúp giảm chi phí).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      id: "bt-5-37",
      source: "Bài tập 37 – Chương 5 (tr. 360)",
      title: "So sánh năng suất lúa bón 50 và 100 đơn vị đạm (số liệu thô, 1 phía)",
      statement: R`Ghi lại năng suất lúa ($\text{tạ/ha}$) của hai nhóm ruộng được bón $50$ và $100$ đơn vị đạm:<br>- Bón $50$ đơn vị ($n_1 = 7$): $47{,}2;\ 43{,}1;\ 35{,}7;\ 47{,}0;\ 45{,}7;\ 42{,}6;\ 42{,}3$.<br>- Bón $100$ đơn vị ($n_2 = 11$): $47{,}9;\ 48{,}9;\ 43{,}5;\ 53{,}1;\ 50{,}8;\ 46{,}1;\ 41{,}1;\ 43{,}0;\ 41{,}0;\ 48{,}5;\ 47{,}7$.<br>Với $\alpha = 5\%$, kiểm định xem bón $100$ đơn vị đạm có cho năng suất cao hơn bón $50$ đơn vị không.`,
      hint: R`Gọi $\mu_1$ là bón $50$ đạm, $\mu_2$ là bón $100$ đạm $\implies K: \mu_1 < \mu_2$ (phía trái). Vì $s_1 \approx 3{,}9563$ và $s_2 \approx 3{,}9501$ gần bằng nhau, dùng phương sai gộp $\nu = 16$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đặc trưng mẫu và thống kê kiểm định",
          body: R`Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 < \mu_2 \end{cases}$ (kiểm định phía trái, $\alpha = 0{,}05$), với $\mu_1,\ \mu_2$ lần lượt là năng suất trung bình khi bón $50$ và $100$ đơn vị đạm.<br>Tính từ hai mẫu:<br>- Nhóm $50$ đạm ($n_1 = 7$): $\overline{x} \approx 43{,}3714$, $s_1 \approx 3{,}9563$.<br>- Nhóm $100$ đạm ($n_2 = 11$): $\overline{y} \approx 46{,}5091$, $s_2 \approx 3{,}9501$.<br>Do $s_1 \approx s_2$, giả sử phương sai bằng nhau và tính phương sai gộp ($\nu = 7 + 11 - 2 = 16$):<br>$$s_p^2 = \frac{6\cdot (3{,}9563)^2 + 10\cdot (3{,}9501)^2}{16} \approx 15{,}6215 \implies s_p \approx 3{,}9524.$$
Thống kê kiểm định $t = \dfrac{\overline{x} - \overline{y}}{s_p\sqrt{\frac{1}{7}+\frac{1}{11}}} \sim t(16)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 4 với $\nu = 16$ và $\alpha = 0{,}05$: $t(16;\ 0{,}05) = 1{,}746$.<br>Miền bác bỏ phía trái: $W = \{t < -1{,}746\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$t_{\text{qs}} = \frac{43{,}3714 - 46{,}5091}{3{,}9524\sqrt{\frac{1}{7}+\frac{1}{11}}} = \frac{-3{,}1377}{1{,}9110} \approx -1{,}6419.$$
Vì $t_{\text{qs}} = -1{,}6419 \ge -1{,}746$ ($t_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>. Với mức ý nghĩa $5\%$, chưa đủ cơ sở kết luận bón $100$ đơn vị đạm cho năng suất cao hơn bón $50$ đơn vị.`
        }
      ],
      finalAnswer: R`$\overline{x} \approx 43{,}3714$, $\overline{y} \approx 46{,}5091$, $t_{\text{qs}} \approx -1{,}6419 \ge -1{,}746$ ($\nu = 16$) $\implies$ Chấp nhận $H$.`
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      id: "bt-5-38",
      source: "Bài tập 38 – Chương 5 (tr. 360)",
      title: "So sánh thời gian giảm đau của hai loại thuốc A và B (σ₁ = σ₂, 1 phía)",
      statement: R`Hai loại thuốc giảm đau A và B được thử nghiệm trên hai nhóm bệnh nhân. Nhóm dùng A ($n_1 = 15$) có thời gian giảm đau trung bình $\overline{x} = 18{,}5$ phút, $s_1 = 4{,}1$. Nhóm dùng B ($n_2 = 20$) có $\overline{y} = 16{,}2$ phút, $s_2 = 3{,}8$. Giả sử hai tổng thể có phương sai bằng nhau. Với $\alpha = 0{,}05$, kiểm định xem thuốc B có <b>tác dụng nhanh hơn</b> A không.`,
      hint: R`Thuốc B tác dụng nhanh hơn $\iff$ thời gian giảm đau của B nhỏ hơn A ($\mu_2 < \mu_1 \iff \mu_1 > \mu_2$, kiểm định phía phải cho $\overline{x} - \overline{y}$). Bậc tự do $\nu = 33$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Thuốc B nhanh hơn nghĩa là thời gian giảm đau trung bình $\mu_2 < \mu_1 \iff \mu_1 > \mu_2$.<br>Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 > \mu_2 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).<br>Tính phương sai gộp ($\nu = 15 + 20 - 2 = 33$):<br>$$s_p^2 = \frac{14\cdot (4{,}1)^2 + 19\cdot (3{,}8)^2}{33} = \frac{235{,}34 + 274{,}36}{33} \approx 15{,}4455 \implies s_p \approx 3{,}9301.$$
Thống kê kiểm định $t = \dfrac{\overline{x} - \overline{y}}{s_p\sqrt{\frac{1}{15}+\frac{1}{20}}} \sim t(33)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Với $\nu = 33$ và $\alpha = 0{,}05$, giá trị tới hạn chính xác là $t(33;\ 0{,}05) \approx 1{,}6924$ (tra Bảng 4 mốc $\nu = 30$ gần nhất là $1{,}697$).<br>Miền bác bỏ: $W = \{t > 1{,}6924\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$t_{\text{qs}} = \frac{18{,}5 - 16{,}2}{3{,}9301\sqrt{\frac{1}{15}+\frac{1}{20}}} = \frac{2{,}3}{1{,}3424} \approx 1{,}7134.$$
Vì $t_{\text{qs}} = 1{,}7134 > 1{,}6924$ (và $> 1{,}697$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. Ở mức ý nghĩa $5\%$, thuốc B thực sự có tác dụng giảm đau nhanh hơn thuốc A.`
        }
      ],
      finalAnswer: R`$s_p \approx 3{,}9301$, $t_{\text{qs}} \approx 1{,}7134 > 1{,}6924$ ($\nu = 33$) $\implies$ Bác bỏ $H$ (thuốc B nhanh hơn thuốc A).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      id: "bt-5-39",
      source: "Bài tập 39 – Chương 5 (tr. 360)",
      title: "So sánh kích thước linh kiện hai dây chuyền (σ₁ ≠ σ₂ — Welch, α = 1%)",
      statement: R`Lấy ngẫu nhiên $n_1 = 10$ sản phẩm ở dây chuyền I có $\overline{x} = 12{,}3$, $s_1 = 0{,}6$. Lấy $n_2 = 12$ sản phẩm ở dây chuyền II có $\overline{y} = 12{,}6$, $s_2 = 0{,}4$. Giả sử hai tổng thể có phương sai <b>không bằng nhau</b>. Với $\alpha = 1\%$, kiểm định xem có sự khác biệt đáng kể giữa hai dây chuyền hay không.`,
      hint: R`Phương sai không bằng nhau với mẫu nhỏ $\implies$ kiểm định Welch 2 phía: tính bậc tự do xấp xỉ $\nu \approx 15{,}20 \approx 15$, tra $t(15;\ 0{,}005) = 2{,}947$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và bậc tự do Welch",
          body: R`Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases}$ (kiểm định 2 phía, $\alpha = 0{,}01$).<br>Vì $\sigma_1^2 \neq \sigma_2^2$, dùng thống kê Welch:<br>$$t = \frac{\overline{x} - \overline{y}}{\sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}} \sim t(\nu).$$
Tính $v_1 = \dfrac{0{,}6^2}{10} = 0{,}036$, $v_2 = \dfrac{0{,}4^2}{12} \approx 0{,}01333$.<br>Bậc tự do Welch:<br>$$\nu = \frac{(0{,}036 + 0{,}01333)^2}{\frac{0{,}036^2}{9} + \frac{0{,}01333^2}{11}} = \frac{0{,}0024338}{0{,}000144 + 0{,}00001616} \approx 15{,}1958 \approx 15.$$`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Tra Bảng 4 với $\nu = 15$ và $\alpha/2 = 0{,}005$: $t(15;\ 0{,}005) = 2{,}947$.<br>Miền bác bỏ: $W = \{|t| > 2{,}947\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$t_{\text{qs}} = \frac{12{,}3 - 12{,}6}{\sqrt{0{,}036 + 0{,}01333}} = \frac{-0{,}3}{\sqrt{0{,}04933}} \approx -1{,}3507.$$
Vì $|t_{\text{qs}}| = 1{,}3507 \le 2{,}947$ ($t_{\text{qs}} \notin W$) nên <b>chấp nhận $H$</b>: chưa có sự khác biệt đáng kể giữa hai dây chuyền ở mức ý nghĩa $1\%$.`
        }
      ],
      finalAnswer: R`$\nu \approx 15$, $t_{\text{qs}} \approx -1{,}3507$, $|t_{\text{qs}}| \le 2{,}947 \implies$ Chấp nhận $H$ (chưa có khác biệt đáng kể).`
    },
    {
      chapterId: 5,
      problemTypeId: "5.6",
      id: "bt-5-40",
      source: "Bài tập 40 – Chương 5 (tr. 360)",
      title: "So sánh hai phương pháp dạy Toán lớp 11A và 11B (σ₁ = σ₂, 1 phía)",
      statement: R`Hai phương pháp dạy Toán khác nhau áp dụng cho hai lớp: Lớp 11A (PP 1) có $\overline{x} = 6{,}8$, $s_1 = 1{,}1$, $n_1 = 30$; Lớp 11B (PP 2) có $\overline{y} = 7{,}4$, $s_2 = 0{,}9$, $n_2 = 28$. Giả sử hai tổng thể có phương sai bằng nhau. Với $\alpha = 0{,}05$, kiểm định xem phương pháp $2$ có hiệu quả hơn phương pháp $1$ không.`,
      hint: R`Phương pháp $2$ hiệu quả hơn $\iff \mu_2 > \mu_1 \iff \mu_1 < \mu_2$ (kiểm định phía trái cho $\overline{x} - \overline{y}$). Vì $n_2 = 28 < 30$ và $\sigma_1 = \sigma_2$, dùng Student gộp $\nu = 56$.`,
      solutionSteps: [
        {
          title: "Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định",
          body: R`Gọi $\mu_1,\ \mu_2$ là điểm trung bình của PP 1 (11A) và PP 2 (11B). Phương pháp $2$ hiệu quả hơn ứng với $\mu_1 < \mu_2$.<br>Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 < \mu_2 \end{cases}$ (kiểm định phía trái, $\alpha = 0{,}05$).<br>Vì $n_2 = 28 < 30$ và $\sigma_1 = \sigma_2$, tính phương sai gộp ($\nu = 30 + 28 - 2 = 56$):<br>$$s_p^2 = \frac{29\cdot (1{,}1)^2 + 27\cdot (0{,}9)^2}{56} = \frac{35{,}09 + 21{,}87}{56} \approx 1{,}0171 \implies s_p \approx 1{,}0085.$$
Thống kê kiểm định $t = \dfrac{\overline{x} - \overline{y}}{s_p\sqrt{\frac{1}{30}+\frac{1}{28}}} \sim t(56)$.`
        },
        {
          title: "Bước 2: Miền bác bỏ W",
          body: R`Với $\nu = 56$ và $\alpha = 0{,}05$, giá trị tới hạn $t(56;\ 0{,}05) \approx 1{,}6725$ (tra Bảng 4 mốc $\nu = 60$ gần nhất là $1{,}671$).<br>Miền bác bỏ phía trái: $W = \{t < -1{,}6725\}$.`
        },
        {
          title: "Bước 3: Tính giá trị quan sát và kết luận",
          body: R`$$t_{\text{qs}} = \frac{6{,}8 - 7{,}4}{1{,}0085\sqrt{\frac{1}{30}+\frac{1}{28}}} = \frac{-0{,}6}{0{,}2650} \approx -2{,}2640.$$
Vì $t_{\text{qs}} = -2{,}2640 < -1{,}6725$ (và $< -1{,}671$) nên <b>bác bỏ $H$, chấp nhận $K$</b>. Ở mức ý nghĩa $5\%$, phương pháp dạy Toán $2$ thực sự hiệu quả hơn phương pháp $1$.`
        }
      ],
      finalAnswer: R`$s_p \approx 1{,}0085$, $t_{\text{qs}} \approx -2{,}2640 < -1{,}6725$ ($\nu = 56$) $\implies$ Bác bỏ $H$ (phương pháp 2 hiệu quả hơn).`
    }
  );
})();
