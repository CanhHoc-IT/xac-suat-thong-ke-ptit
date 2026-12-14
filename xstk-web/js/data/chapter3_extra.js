window.XSTK_EXTRA_EXERCISES = window.XSTK_EXTRA_EXERCISES || [];

(function () {
  const R = String.raw;

  window.XSTK_EXTRA_EXERCISES.push(
    // ==================== DẠNG 3.1 ====================
    {
      chapterId: 3,
      problemTypeId: "3.1",
      exercise: {
        id: "bt-3-1",
        source: "Bài tập 1 – Chương 3 (tr. 130–131)",
        title: "Lấy 2 bi từ hộp (2 đỏ, 3 xanh, 1 vàng) — Bảng 2 chiều & Biên",
        statement: R`Một hộp có $2$ bi đỏ, $3$ bi xanh, $1$ bi vàng. Lấy ngẫu nhiên $2$ viên bi, gọi $X$ là số bi đỏ, $Y$ là số bi xanh lấy ra. Tìm bảng phân phối xác suất $2$ chiều $(X, Y)$, phân phối biên và kiểm tra tính độc lập.`,
        hint: R`Hộp có tổng $6$ bi nhưng chỉ có $1$ bi vàng nên không thể lấy được $2$ bi vàng ($P(X=0, Y=0)=0$). Số cách chọn $2$ bi là $C_6^2 = 15$.`,
        solutionSteps: [
          {
            title: "Bước 1: Xác định tập giá trị và tính các xác suất đồng thời",
            body: R`Do chỉ lấy $2$ viên bi nên $X, Y \in \{0, 1, 2\}$ thỏa $X + Y \le 2$; số bi vàng lấy được là $2 - X - Y \in \{0, 1\}$ (vì hộp chỉ có đúng $1$ bi vàng). Tổng số kết cục có thể: $C_6^2 = 15$.<br>- $P(X=0, Y=0) = P(\text{2 bi vàng}) = 0$ (vì chỉ có $1$ bi vàng).<br>- $P(X=0, Y=1) = \dfrac{C_3^1 C_1^1}{15} = \dfrac{3}{15} = \dfrac{1}{5} = 0{,}2$.<br>- $P(X=0, Y=2) = \dfrac{C_3^2}{15} = \dfrac{3}{15} = \dfrac{1}{5} = 0{,}2$.<br>- $P(X=1, Y=0) = \dfrac{C_2^1 C_1^1}{15} = \dfrac{2}{15} \approx 0{,}1333$.<br>- $P(X=1, Y=1) = \dfrac{C_2^1 C_3^1}{15} = \dfrac{6}{15} = \dfrac{2}{5} = 0{,}4$.<br>- $P(X=2, Y=0) = \dfrac{C_2^2}{15} = \dfrac{1}{15} \approx 0{,}0667$.<br>- Các cặp còn lại $(1,2),\ (2,1),\ (2,2)$ có xác suất bằng $0$ vì $X + Y > 2$.`
          },
          {
            title: "Bước 2: Bảng phân phối 2 chiều & Phân phối biên",
            body: R`<table class="data-table center"><tr><th>$Y \backslash X$</th><th>$0$</th><th>$1$</th><th>$2$</th><th>$P(Y=y)$</th></tr><tr><td><b>$0$</b></td><td>$0$</td><td>$2/15$</td><td>$1/15$</td><td><b>$3/15 = 1/5$</b></td></tr><tr><td><b>$1$</b></td><td>$3/15$</td><td>$6/15$</td><td>$0$</td><td><b>$9/15 = 3/5$</b></td></tr><tr><td><b>$2$</b></td><td>$3/15$</td><td>$0$</td><td>$0$</td><td><b>$3/15 = 1/5$</b></td></tr><tr><td><b>$P(X=x)$</b></td><td><b>$6/15 = 2/5$</b></td><td><b>$8/15$</b></td><td><b>$1/15$</b></td><td><b>Tổng $= 1$</b></td></tr></table>
<em>Lưu ý về đề/gợi ý gốc:</em> Phần gợi ý trong giáo trình (tr. 130–131) in nhầm $P(0,0) = C_1^2/C_6^2 = 0{,}1667$ (không thể chọn $2$ bi vàng từ $1$ bi vàng), nhầm $P(0,1), P(0,2), P(1,0), P(1,1)$ và cho $P(2,0)=0$, khiến tổng hai phân phối biên bị vượt quá $1$ ($0{,}8 + 0{,}5 + 0 = 1{,}3$). Bảng trên là bảng đã giải lại chính xác.`
          },
          {
            title: "Bước 3: Kiểm tra tính độc lập",
            body: R`Tại $(X=0, Y=0)$, ta có $P(X=0)\,P(Y=0) = \dfrac{2}{5}\cdot\dfrac{1}{5} = \dfrac{2}{25} = 0{,}08 \neq 0 = P(X=0, Y=0)$.<br>Vậy $X$ và $Y$ <b>không độc lập</b>.`
          }
        ],
        finalAnswer: R`$p_X = \left(\dfrac{2}{5},\ \dfrac{8}{15},\ \dfrac{1}{15}\right)$, $p_Y = \left(\dfrac{1}{5},\ \dfrac{3}{5},\ \dfrac{1}{5}\right)$; $X$ và $Y$ không độc lập.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.1",
      exercise: {
        id: "bt-3-2",
        source: "Bài tập 2 – Chương 3 (tr. 131–132)",
        title: "Lấy 2 bi từ hộp (3 đỏ, 2 xanh, 2 vàng) — Bảng 2 chiều & Biên",
        statement: R`Một hộp có $3$ bi đỏ, $2$ bi xanh, $2$ bi vàng. Lấy ngẫu nhiên $2$ viên bi, gọi $X$ là số bi đỏ, $Y$ là số bi xanh. Tìm bảng phân phối $2$ chiều, phân phối biên và kiểm tra độc lập.`,
        hint: R`Hộp có tổng $7$ bi với đúng $2$ bi vàng, nên $C_7^2 = 21$ và $P(X=0, Y=0) = \dfrac{C_2^2}{C_7^2} = \dfrac{1}{21}$.`,
        solutionSteps: [
          {
            title: "Bước 1: Tính các xác suất đồng thời p(x, y)",
            body: R`Tổng số cách chọn $2$ bi trong $7$ bi là $C_7^2 = 21$. Với $X, Y \in \{0, 1, 2\}$ và $X + Y \le 2$, số bi vàng lấy được là $2 - X - Y$:<br>- $P(X=0, Y=0) = \dfrac{C_2^2}{21} = \dfrac{1}{21} \approx 0{,}0476$.<br>- $P(X=0, Y=1) = \dfrac{C_2^1 C_2^1}{21} = \dfrac{4}{21} \approx 0{,}1905$.<br>- $P(X=0, Y=2) = \dfrac{C_2^2}{21} = \dfrac{1}{21} \approx 0{,}0476$.<br>- $P(X=1, Y=0) = \dfrac{C_3^1 C_2^1}{21} = \dfrac{6}{21} = \dfrac{2}{7} \approx 0{,}2857$.<br>- $P(X=1, Y=1) = \dfrac{C_3^1 C_2^1}{21} = \dfrac{6}{21} = \dfrac{2}{7} \approx 0{,}2857$.<br>- $P(X=2, Y=0) = \dfrac{C_3^2}{21} = \dfrac{3}{21} = \dfrac{1}{7} \approx 0{,}1429$.<br>- $P(1,2) = P(2,1) = P(2,2) = 0$.`
          },
          {
            title: "Bước 2: Bảng phân phối 2 chiều & Phân phối biên",
            body: R`<table class="data-table center"><tr><th>$Y \backslash X$</th><th>$0$</th><th>$1$</th><th>$2$</th><th>$P(Y=y)$</th></tr><tr><td><b>$0$</b></td><td>$1/21$</td><td>$6/21$</td><td>$3/21$</td><td><b>$10/21$</b></td></tr><tr><td><b>$1$</b></td><td>$4/21$</td><td>$6/21$</td><td>$0$</td><td><b>$10/21$</b></td></tr><tr><td><b>$2$</b></td><td>$1/21$</td><td>$0$</td><td>$0$</td><td><b>$1/21$</b></td></tr><tr><td><b>$P(X=x)$</b></td><td><b>$6/21 = 2/7$</b></td><td><b>$12/21 = 4/7$</b></td><td><b>$3/21 = 1/7$</b></td><td><b>Tổng $= 1$</b></td></tr></table>
<em>Lưu ý về đề/gợi ý gốc:</em> Giáo trình (tr. 131–132) in nhầm $P(0,0) = C_4^2/C_7^2 = 6/21 \approx 0{,}2857$ (đếm nhầm có $4$ bi vàng thay vì $2$ bi vàng), làm tổng tất cả các ô và tổng mỗi phân phối biên lên tới $26/21 \approx 1{,}2381 > 1$. Kết quả trên đã được sửa lại chuẩn xác.`
          },
          {
            title: "Bước 3: Kiểm tra độc lập",
            body: R`Tại $(X=1, Y=1)$: $P(X=1)\,P(Y=1) = \dfrac{4}{7}\cdot\dfrac{10}{21} = \dfrac{40}{147} \approx 0{,}2721 \neq \dfrac{6}{21} \approx 0{,}2857 = P(X=1, Y=1)$ (hoặc $P(2,1)=0 \neq \frac{1}{7}\cdot\frac{10}{21}$). Vậy $X$ và $Y$ <b>không độc lập</b>.`
          }
        ],
        finalAnswer: R`$p_X = \left(\dfrac{2}{7},\ \dfrac{4}{7},\ \dfrac{1}{7}\right)$, $p_Y = \left(\dfrac{10}{21},\ \dfrac{10}{21},\ \dfrac{1}{21}\right)$; $X$ và $Y$ không độc lập.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.1",
      exercise: {
        id: "bt-3-6",
        source: "Bài tập 6 – Chương 3 (tr. 195)",
        title: "Chọn ngẫu nhiên 1 hộp từ 2 hộp và rút 2 bóng không hoàn lại",
        statement: R`Một hộp thứ nhất chứa $4$ bóng đỏ ($R$) và $2$ bóng xanh ($X$). Một hộp thứ hai chứa $3$ bóng đỏ ($R$) và $5$ bóng xanh ($X$). Ta chọn ngẫu nhiên một hộp và sau đó rút $2$ quả bóng không hoàn lại từ hộp đã chọn. Gọi $X$ là số bóng đỏ lấy được ở lần rút đầu tiên, $Y$ là tổng số bóng đỏ lấy được sau cả hai lần rút.<br>1. Lập bảng phân phối đồng thời $p_{ij} = P(X=i, Y=j)$.<br>2. Tìm phân phối biên $p_X(x),\ p_Y(y)$.<br>3. Tính $P(Y=2)$ và $P(X=1 \mid Y=2)$.<br>4. Tính $E(Y),\ E(X)$ và $D(Y)$.<br>5. Tìm phân phối điều kiện $P(Y=j \mid X=i)$ và tính $E[Y \mid X=i]$ với mọi giá trị khả dĩ của $i$.`,
        hint: R`Áp dụng công thức xác suất toàn phần với $P(H_1)=P(H_2)=\dfrac{1}{2}$. Chú ý $X \in \{0,1\}$, $Y \in \{0,1,2\}$ và $X \le Y \le X+1$.`,
        solutionSteps: [
          {
            title: "1. Tính p_{ij} theo công thức xác suất toàn phần",
            body: R`Gọi $H_1, H_2$ là biến cố chọn hộp $1$ và hộp $2$ ($P(H_1)=P(H_2)=\dfrac{1}{2}$). Hộp $1$ có $4R, 2X$ ($6$ bóng); hộp $2$ có $3R, 5X$ ($8$ bóng). Các cặp $(i, j)$ khả dĩ là $(0,0), (0,1), (1,1), (1,2)$:<br>- $p_{00} = \dfrac{1}{2}\!\left(\dfrac{2}{6}\cdot\dfrac{1}{5} + \dfrac{5}{8}\cdot\dfrac{4}{7}\right) = \dfrac{1}{2}\!\left(\dfrac{1}{15} + \dfrac{5}{14}\right) = \dfrac{89}{420} \approx 0{,}2119$.<br>- $p_{01} = \dfrac{1}{2}\!\left(\dfrac{2}{6}\cdot\dfrac{4}{5} + \dfrac{5}{8}\cdot\dfrac{3}{7}\right) = \dfrac{1}{2}\!\left(\dfrac{4}{15} + \dfrac{15}{56}\right) = \dfrac{449}{1680} \approx 0{,}2673$.<br>- $p_{11} = \dfrac{1}{2}\!\left(\dfrac{4}{6}\cdot\dfrac{2}{5} + \dfrac{3}{8}\cdot\dfrac{5}{7}\right) = \dfrac{1}{2}\!\left(\dfrac{4}{15} + \dfrac{15}{56}\right) = \dfrac{449}{1680} \approx 0{,}2673$.<br>- $p_{12} = \dfrac{1}{2}\!\left(\dfrac{4}{6}\cdot\dfrac{3}{5} + \dfrac{3}{8}\cdot\dfrac{2}{7}\right) = \dfrac{1}{2}\!\left(\dfrac{2}{5} + \dfrac{3}{28}\right) = \dfrac{71}{280} \approx 0{,}2536$.<br>- $p_{02} = p_{10} = 0$.`
          },
          {
            title: "2. Bảng phân phối đồng thời & Phân phối biên",
            body: R`<table class="data-table center"><tr><th>$Y \backslash X$</th><th>$0$</th><th>$1$</th><th>$P(Y=y)$</th></tr><tr><td><b>$0$</b></td><td>$89/420$</td><td>$0$</td><td><b>$89/420$</b></td></tr><tr><td><b>$1$</b></td><td>$449/1680$</td><td>$449/1680$</td><td><b>$449/840$</b></td></tr><tr><td><b>$2$</b></td><td>$0$</td><td>$71/280$</td><td><b>$71/280$</b></td></tr><tr><td><b>$P(X=x)$</b></td><td><b>$23/48$</b></td><td><b>$25/48$</b></td><td><b>Tổng $= 1$</b></td></tr></table>
Kiểm tra: $p_X(0) = \dfrac{89}{420} + \dfrac{449}{1680} = \dfrac{805}{1680} = \dfrac{23}{48}$, $p_X(1) = \dfrac{449}{1680} + \dfrac{71}{280} = \dfrac{875}{1680} = \dfrac{25}{48}$.`
          },
          {
            title: "3. Xác suất & 4. Các đặc trưng E(X), E(Y), D(Y)",
            body: R`3. $P(Y=2) = \dfrac{71}{280} \approx 0{,}2536$; &nbsp; $P(X=1 \mid Y=2) = \dfrac{p_{12}}{P(Y=2)} = \dfrac{71/280}{71/280} = 1$ (vì muốn tổng đỏ bằng $2$ thì lần đầu bắt buộc phải là bóng đỏ).<br>4. $E(X) = 0\cdot\dfrac{23}{48} + 1\cdot\dfrac{25}{48} = \dfrac{25}{48} \approx 0{,}5208$.<br>$E(Y) = 0 + 1\cdot\dfrac{449}{840} + 2\cdot\dfrac{71}{280} = \dfrac{875}{840} = \dfrac{25}{24} \approx 1{,}0417$ (chú ý $E(Y) = 2E(X)$ do rút không hoàn lại có xác suất biên hai lần rút bằng nhau!).<br>$E(Y^2) = 1^2\cdot\dfrac{449}{840} + 2^2\cdot\dfrac{71}{280} = \dfrac{449 + 852}{840} = \dfrac{1301}{840} \implies D(Y) = \dfrac{1301}{840} - \left(\dfrac{25}{24}\right)^2 = \dfrac{9349}{20160} \approx 0{,}4637$.`
          },
          {
            title: "5. Phân phối điều kiện P(Y=j | X=i) và E[Y | X=i]",
            body: R`- Khi $X = 0$ ($p_X(0) = \dfrac{23}{48} = \dfrac{805}{1680}$):<br>
$P(Y=0 \mid X=0) = \dfrac{356}{805} \approx 0{,}4422$, &nbsp; $P(Y=1 \mid X=0) = \dfrac{449}{805} \approx 0{,}5578$, &nbsp; $P(Y=2 \mid X=0) = 0$.<br>
$\implies E[Y \mid X=0] = \dfrac{449}{805} \approx 0{,}5578$.<br>- Khi $X = 1$ ($p_X(1) = \dfrac{25}{48} = \dfrac{875}{1680}$):<br>
$P(Y=0 \mid X=1) = 0$, &nbsp; $P(Y=1 \mid X=1) = \dfrac{449}{875} \approx 0{,}5131$, &nbsp; $P(Y=2 \mid X=1) = \dfrac{426}{875} \approx 0{,}4869$.<br>
$\implies E[Y \mid X=1] = 1\cdot\dfrac{449}{875} + 2\cdot\dfrac{426}{875} = \dfrac{1301}{875} \approx 1{,}4869$.`
          }
        ],
        finalAnswer: R`$P(Y=2)=\frac{71}{280}$, $P(X=1|Y=2)=1$; $E(X)=\frac{25}{48}$, $E(Y)=\frac{25}{24}$, $D(Y)=\frac{9349}{20160}$; $E[Y|X=0]=\frac{449}{805}$, $E[Y|X=1]=\frac{1301}{875}$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.1",
      exercise: {
        id: "bt-3-7",
        source: "Bài tập 7 – Chương 3 (tr. 195)",
        title: "Chọn ngẫu nhiên 1 lô sản phẩm và lấy 2 sản phẩm không hoàn lại",
        statement: R`Có hai lô sản phẩm: Lô I gồm $5$ sản phẩm tốt ($T$) và $3$ sản phẩm hỏng ($H$); Lô II gồm $4$ sản phẩm tốt ($T$) và $6$ sản phẩm hỏng ($H$). Chọn ngẫu nhiên $1$ lô và lấy $2$ sản phẩm không hoàn lại từ lô đó. Gọi $X$ là số sản phẩm tốt chọn được ở lần rút đầu tiên, $Y$ là tổng số sản phẩm tốt chọn được sau cả hai lần rút.<br>1. Lập bảng phân phối đồng thời $p_{ij} = P(X=i, Y=j)$.<br>2. Tìm phân phối biên $p_X(x),\ p_Y(y)$.<br>3. Tính $P(Y=0)$ và $P(Y=2)$.<br>4. Tính $E(X),\ E(Y),\ D(X),\ D(Y)$.<br>5. Tìm phân phối điều kiện $P(Y=j \mid X=i)$ và kỳ vọng điều kiện $E[Y \mid X=i]$.`,
        hint: R`Lô I có $8$ sản phẩm ($5T, 3H$), Lô II có $10$ sản phẩm ($4T, 6H$), xác suất chọn mỗi lô là $\dfrac{1}{2}$.`,
        solutionSteps: [
          {
            title: "1. Tính các xác suất đồng thời p_{ij}",
            body: R`- $p_{00} = \dfrac{1}{2}\!\left(\dfrac{3}{8}\cdot\dfrac{2}{7} + \dfrac{6}{10}\cdot\dfrac{5}{9}\right) = \dfrac{1}{2}\!\left(\dfrac{3}{28} + \dfrac{1}{3}\right) = \dfrac{37}{168} \approx 0{,}2202$.<br>- $p_{01} = \dfrac{1}{2}\!\left(\dfrac{3}{8}\cdot\dfrac{5}{7} + \dfrac{6}{10}\cdot\dfrac{4}{9}\right) = \dfrac{1}{2}\!\left(\dfrac{15}{56} + \dfrac{4}{15}\right) = \dfrac{449}{1680} \approx 0{,}2673$.<br>- $p_{11} = \dfrac{1}{2}\!\left(\dfrac{5}{8}\cdot\dfrac{3}{7} + \dfrac{4}{10}\cdot\dfrac{6}{9}\right) = \dfrac{1}{2}\!\left(\dfrac{15}{56} + \dfrac{4}{15}\right) = \dfrac{449}{1680} \approx 0{,}2673$.<br>- $p_{12} = \dfrac{1}{2}\!\left(\dfrac{5}{8}\cdot\dfrac{4}{7} + \dfrac{4}{10}\cdot\dfrac{3}{9}\right) = \dfrac{1}{2}\!\left(\dfrac{5}{14} + \dfrac{2}{15}\right) = \dfrac{103}{420} \approx 0{,}2452$.<br>- $p_{02} = p_{10} = 0$.`
          },
          {
            title: "2. Bảng đồng thời, Phân phối biên & 3. P(Y=0), P(Y=2)",
            body: R`<table class="data-table center"><tr><th>$Y \backslash X$</th><th>$0$</th><th>$1$</th><th>$P(Y=y)$</th></tr><tr><td><b>$0$</b></td><td>$37/168$</td><td>$0$</td><td><b>$37/168$</b></td></tr><tr><td><b>$1$</b></td><td>$449/1680$</td><td>$449/1680$</td><td><b>$449/840$</b></td></tr><tr><td><b>$2$</b></td><td>$0$</td><td>$103/420$</td><td><b>$103/420$</b></td></tr><tr><td><b>$P(X=x)$</b></td><td><b>$39/80$</b></td><td><b>$41/80$</b></td><td><b>Tổng $= 1$</b></td></tr></table>
3. $P(Y=0) = \dfrac{37}{168} \approx 0{,}2202$; &nbsp; $P(Y=2) = \dfrac{103}{420} \approx 0{,}2452$.`
          },
          {
            title: "4. Kỳ vọng & Phương sai của X, Y",
            body: R`- $E(X) = \dfrac{41}{80} = 0{,}5125$; &nbsp; $D(X) = E(X)(1-E(X)) = \dfrac{41}{80}\cdot\dfrac{39}{80} = \dfrac{1599}{6400} \approx 0{,}2498$.<br>- $E(Y) = 1\cdot\dfrac{449}{840} + 2\cdot\dfrac{103}{420} = \dfrac{41}{40} = 1{,}025$.<br>- $E(Y^2) = \dfrac{449}{840} + 4\cdot\dfrac{103}{420} = \dfrac{1273}{840} \implies D(Y) = \dfrac{1273}{840} - \left(\dfrac{41}{40}\right)^2 = \dfrac{15619}{33600} \approx 0{,}4649$.`
          },
          {
            title: "5. Phân phối điều kiện P(Y=j | X=i) và E[Y | X=i]",
            body: R`- Khi $X=0$ ($p_X(0) = \dfrac{39}{80} = \dfrac{819}{1680}$):<br>
$P(Y=0 \mid X=0) = \dfrac{370}{819} \approx 0{,}4518$, &nbsp; $P(Y=1 \mid X=0) = \dfrac{449}{819} \approx 0{,}5482$, &nbsp; $P(Y=2 \mid X=0) = 0$.<br>
$\implies E[Y \mid X=0] = \dfrac{449}{819} \approx 0{,}5482$.<br>- Khi $X=1$ ($p_X(1) = \dfrac{41}{80} = \dfrac{861}{1680}$):<br>
$P(Y=0 \mid X=1) = 0$, &nbsp; $P(Y=1 \mid X=1) = \dfrac{449}{861} \approx 0{,}5215$, &nbsp; $P(Y=2 \mid X=1) = \dfrac{412}{861} \approx 0{,}4785$.<br>
$\implies E[Y \mid X=1] = \dfrac{449 + 2\cdot 412}{861} = \dfrac{1273}{861} \approx 1{,}4785$.`
          }
        ],
        finalAnswer: R`$P(Y=0)=\frac{37}{168}$, $P(Y=2)=\frac{103}{420}$; $E(X)=\frac{41}{80}$, $E(Y)=\frac{41}{40}$, $D(X)=\frac{1599}{6400}$, $D(Y)=\frac{15619}{33600}$; $E[Y|X=0]=\frac{449}{819}$, $E[Y|X=1]=\frac{1273}{861}$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.1",
      exercise: {
        id: "bt-3-16",
        source: "Bài tập 16 – Chương 3 (tr. 224)",
        title: "Phân phối của X², X + Y, 2Y, X − 2Y và XY (X, Y độc lập)",
        statement: R`Cho hai biến ngẫu nhiên $X$ và $Y$ độc lập với các phân phối xác suất như sau:<br><table class="data-table center"><tr><th>$X$</th><td>$-1$</td><td>$0$</td><td>$1$</td><td>$2$</td></tr><tr><th>$P$</th><td>$0{,}2$</td><td>$0{,}3$</td><td>$0{,}3$</td><td>$0{,}2$</td></tr></table><table class="data-table center"><tr><th>$Y$</th><td>$-1$</td><td>$0$</td><td>$1$</td></tr><tr><th>$P$</th><td>$0{,}3$</td><td>$0{,}4$</td><td>$0{,}3$</td></tr></table>Lập bảng phân phối xác suất của $X^2$, $X+Y$, $2Y$, $X-2Y$ và $XY$.`,
        hint: R`Vì $X, Y$ độc lập nên $P(X=x, Y=y) = P(X=x)\,P(Y=y)$. Với từng hàm $Z=g(X,Y)$, cộng xác suất các cặp $(x,y)$ cho cùng một giá trị $z$.`,
        solutionSteps: [
          {
            title: "Bước 1: Phân phối của X² và 2Y",
            body: R`- Với $X^2 \in \{0, 1, 4\}$: $P(X^2=0) = P(X=0) = 0{,}3$; $P(X^2=1) = P(X=-1)+P(X=1) = 0{,}2+0{,}3 = 0{,}5$; $P(X^2=4) = P(X=2) = 0{,}2$.<br><table class="data-table center"><tr><th>$X^2$</th><td>$0$</td><td>$1$</td><td>$4$</td></tr><tr><th>$P$</th><td>$0{,}3$</td><td>$0{,}5$</td><td>$0{,}2$</td></tr></table>- Với $2Y \in \{-2, 0, 2\}$:<br><table class="data-table center"><tr><th>$2Y$</th><td>$-2$</td><td>$0$</td><td>$2$</td></tr><tr><th>$P$</th><td>$0{,}3$</td><td>$0{,}4$</td><td>$0{,}3$</td></tr></table>`
          },
          {
            title: "Bước 2: Phân phối của X + Y và XY",
            body: R`Nhân bảng $p(x,y) = p_X(x)p_Y(y)$ rồi gộp các giá trị trùng:<br>- Với $X+Y \in \{-2, -1, 0, 1, 2, 3\}$:<br>
$P(-2) = 0{,}2\cdot 0{,}3 = 0{,}06$; $P(-1) = 0{,}2\cdot 0{,}4 + 0{,}3\cdot 0{,}3 = 0{,}17$; $P(0) = 0{,}2\cdot 0{,}3 + 0{,}3\cdot 0{,}4 + 0{,}3\cdot 0{,}3 = 0{,}27$;<br>
$P(1) = 0{,}3\cdot 0{,}3 + 0{,}3\cdot 0{,}4 + 0{,}2\cdot 0{,}3 = 0{,}27$; $P(2) = 0{,}3\cdot 0{,}3 + 0{,}2\cdot 0{,}4 = 0{,}17$; $P(3) = 0{,}2\cdot 0{,}3 = 0{,}06$.<br><table class="data-table center"><tr><th>$X+Y$</th><td>$-2$</td><td>$-1$</td><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td></tr><tr><th>$P$</th><td>$0{,}06$</td><td>$0{,}17$</td><td>$0{,}27$</td><td>$0{,}27$</td><td>$0{,}17$</td><td>$0{,}06$</td></tr></table>
- Với $XY \in \{-2, -1, 0, 1, 2\}$:<br>
$P(0) = P(X=0) + P(Y=0) - P(X=0, Y=0) = 0{,}3 + 0{,}4 - 0{,}12 = 0{,}58$; $P(-2) = 0{,}2\cdot 0{,}3 = 0{,}06$; $P(2) = 0{,}2\cdot 0{,}3 = 0{,}06$;<br>
$P(-1) = 0{,}2\cdot 0{,}3 + 0{,}3\cdot 0{,}3 = 0{,}15$; $P(1) = 0{,}2\cdot 0{,}3 + 0{,}3\cdot 0{,}3 = 0{,}15$.<br><table class="data-table center"><tr><th>$XY$</th><td>$-2$</td><td>$-1$</td><td>$0$</td><td>$1$</td><td>$2$</td></tr><tr><th>$P$</th><td>$0{,}06$</td><td>$0{,}15$</td><td>$0{,}58$</td><td>$0{,}15$</td><td>$0{,}06$</td></tr></table>`
          },
          {
            title: "Bước 3: Phân phối của X − 2Y",
            body: R`Do $-2Y \in \{-2, 0, 2\}$ với xác suất tương ứng $(0{,}3;\ 0{,}4;\ 0{,}3)$, các giá trị của $X - 2Y$ thuộc $\{-3, -2, -1, 0, 1, 2, 3, 4\}$:<br>
$P(-3) = 0{,}2\cdot 0{,}3 = 0{,}06$; $P(-2) = 0{,}3\cdot 0{,}3 = 0{,}09$; $P(-1) = 0{,}3\cdot 0{,}3 + 0{,}2\cdot 0{,}4 = 0{,}17$; $P(0) = 0{,}2\cdot 0{,}3 + 0{,}3\cdot 0{,}4 = 0{,}18$;<br>
$P(1) = 0{,}3\cdot 0{,}4 + 0{,}2\cdot 0{,}3 = 0{,}18$; $P(2) = 0{,}2\cdot 0{,}4 + 0{,}3\cdot 0{,}3 = 0{,}17$; $P(3) = 0{,}3\cdot 0{,}3 = 0{,}09$; $P(4) = 0{,}2\cdot 0{,}3 = 0{,}06$.<br><table class="data-table center"><tr><th>$X-2Y$</th><td>$-3$</td><td>$-2$</td><td>$-1$</td><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td></tr><tr><th>$P$</th><td>$0{,}06$</td><td>$0{,}09$</td><td>$0{,}17$</td><td>$0{,}18$</td><td>$0{,}18$</td><td>$0{,}17$</td><td>$0{,}09$</td><td>$0{,}06$</td></tr></table>`
          }
        ],
        finalAnswer: R`Cả $5$ bảng phân phối đều có tổng xác suất bằng $1$ như trình bày ở các bước trên.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.1",
      exercise: {
        id: "bt-3-18",
        source: "Bài tập 18 – Chương 3 (tr. 224–225)",
        title: "Tính E(X), E(Y) và P(X + Y ≤ 3) với X, Y độc lập",
        statement: R`Cho hai biến ngẫu nhiên $X$ và $Y$ có phân phối xác suất như sau:<br><table class="data-table center"><tr><th>$X$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td></tr><tr><th>$P$</th><td>$0{,}15$</td><td>$0{,}30$</td><td>$0{,}25$</td><td>$0{,}20$</td><td>$0{,}08$</td><td>$0{,}02$</td></tr></table><table class="data-table center"><tr><th>$Y$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td></tr><tr><th>$P$</th><td>$0{,}30$</td><td>$0{,}20$</td><td>$0{,}20$</td><td>$0{,}15$</td><td>$0{,}10$</td><td>$0{,}05$</td></tr></table>a) Tính $E(X)$ và $E(Y)$.<br>b) Tính $P(X+Y \le 3)$ biết rằng $X$ và $Y$ độc lập.`,
        hint: R`Dùng $P(X+Y \le 3) = \sum_{i=0}^{3} P(X=i)\,P(Y \le 3-i)$.`,
        solutionSteps: [
          {
            title: "a) Tính E(X) và E(Y)",
            body: R`$$E(X) = 0\cdot 0{,}15 + 1\cdot 0{,}30 + 2\cdot 0{,}25 + 3\cdot 0{,}20 + 4\cdot 0{,}08 + 5\cdot 0{,}02 = 1{,}82.$$
$$E(Y) = 0\cdot 0{,}30 + 1\cdot 0{,}20 + 2\cdot 0{,}20 + 3\cdot 0{,}15 + 4\cdot 0{,}10 + 5\cdot 0{,}05 = 1{,}70.$$`
          },
          {
            title: "b) Tính P(X + Y ≤ 3)",
            body: R`Do $X, Y \ge 0$ và độc lập:<br>
- $P(Y \le 3) = 0{,}30 + 0{,}20 + 0{,}20 + 0{,}15 = 0{,}85$.<br>
- $P(Y \le 2) = 0{,}30 + 0{,}20 + 0{,}20 = 0{,}70$.<br>
- $P(Y \le 1) = 0{,}30 + 0{,}20 = 0{,}50$.<br>
- $P(Y \le 0) = 0{,}30$.<br>
Suy ra:
$$P(X+Y \le 3) = \sum_{i=0}^3 P(X=i)\,P(Y \le 3-i) = 0{,}15(0{,}85) + 0{,}30(0{,}70) + 0{,}25(0{,}50) + 0{,}20(0{,}30)$$
$$= 0{,}1275 + 0{,}2100 + 0{,}1250 + 0{,}0600 = 0{,}5225 = \frac{209}{400}.$$`
          }
        ],
        finalAnswer: R`a) $E(X) = 1{,}82$, $E(Y) = 1{,}70$; &nbsp; b) $P(X+Y \le 3) = 0{,}5225 = \dfrac{209}{400}$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.1",
      exercise: {
        id: "bt-3-27",
        source: "Bài tập 27 – Chương 3 (tr. 226)",
        title: "Tổng hai phân phối nhị thức khác tham số p",
        statement: R`Giả sử $X \sim B(2;\ 0{,}4)$, $Y \sim B(2;\ 0{,}7)$ và $X, Y$ độc lập.<br>a) Tìm phân phối xác suất của $X + Y$.<br>b) Chứng minh rằng $X + Y$ không có phân phối nhị thức.`,
        hint: R`Nếu $Z = X+Y \sim B(4, p)$ thì phải có $E[Z] = 4p$ và $D[Z] = 4p(1-p)$; hãy đối chiếu $D[Z] = D[X] + D[Y]$!`,
        solutionSteps: [
          {
            title: "a) Phân phối xác suất của Z = X + Y",
            body: R`Phân phối của $X \sim B(2; 0{,}4)$: $P(X=0)=0{,}36$, $P(X=1)=0{,}48$, $P(X=2)=0{,}16$.<br>
Phân phối của $Y \sim B(2; 0{,}7)$: $P(Y=0)=0{,}09$, $P(Y=1)=0{,}42$, $P(Y=2)=0{,}49$.<br>
Do $X, Y$ độc lập, với $Z = X+Y \in \{0, 1, 2, 3, 4\}$:<br>
- $P(Z=0) = 0{,}36\cdot 0{,}09 = 0{,}0324$.<br>
- $P(Z=1) = 0{,}36\cdot 0{,}42 + 0{,}48\cdot 0{,}09 = 0{,}1512 + 0{,}0432 = 0{,}1944$.<br>
- $P(Z=2) = 0{,}36\cdot 0{,}49 + 0{,}48\cdot 0{,}42 + 0{,}16\cdot 0{,}09 = 0{,}1764 + 0{,}2016 + 0{,}0144 = 0{,}3924$.<br>
- $P(Z=3) = 0{,}48\cdot 0{,}49 + 0{,}16\cdot 0{,}42 = 0{,}2352 + 0{,}0672 = 0{,}3024$.<br>
- $P(Z=4) = 0{,}16\cdot 0{,}49 = 0{,}0784$.<br>
<table class="data-table center"><tr><th>$Z=X+Y$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td></tr><tr><th>$P$</th><td>$0{,}0324$</td><td>$0{,}1944$</td><td>$0{,}3924$</td><td>$0{,}3024$</td><td>$0{,}0784$</td></tr></table>`
          },
          {
            title: "b) Chứng minh X + Y không có phân phối nhị thức",
            body: R`Giả sử phản chứng $Z \sim B(n, p)$. Vì $Z$ nhận các giá trị nguyên từ $0$ đến $4$ nên bắt buộc $n = 4$.<br>
Khi đó $E[Z] = 4p$. Mặt khác $E[Z] = E[X] + E[Y] = 2(0{,}4) + 2(0{,}7) = 2{,}2 \implies p = \dfrac{2{,}2}{4} = 0{,}55$.<br>
Nếu $Z \sim B(4; 0{,}55)$ thì phương sai phải bằng $4p(1-p) = 4(0{,}55)(0{,}45) = 0{,}99$.<br>
Tuy nhiên, do $X, Y$ độc lập nên phương sai thực của $Z$ là:
$$D[Z] = D[X] + D[Y] = 2(0{,}4)(0{,}6) + 2(0{,}7)(0{,}3) = 0{,}48 + 0{,}42 = 0{,}90 \neq 0{,}99.$$
(Ngoài ra $P(Z=0) = 0{,}0324 \neq (1-0{,}55)^4 = 0{,}0410$). Vậy $X+Y$ <b>không</b> có phân phối nhị thức.`
          }
        ],
        finalAnswer: R`a) $P(Z=0..4) = (0{,}0324;\ 0{,}1944;\ 0{,}3924;\ 0{,}3024;\ 0{,}0784)$; &nbsp; b) Không là nhị thức vì $D[Z]=0{,}90 \neq 0{,}99$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.1",
      exercise: {
        id: "bt-3-28",
        source: "Bài tập 28 – Chương 3 (tr. 226–227)",
        title: "Tổng hai biến nhị thức độc lập (cùng p và khác p)",
        statement: R`Cho $X$ và $Y$ là hai biến ngẫu nhiên độc lập.<br>a) Giả sử $X \sim B(1;\ 0{,}2)$, $Y \sim B(2;\ 0{,}2)$. Lập bảng phân phối xác suất của $X$, $Y$ và $X+Y$.<br>b) Giả sử $X \sim B(1;\ 0{,}5)$, $Y \sim B(2;\ 0{,}2)$. Hãy lập bảng phân phối xác suất của $X+Y$ và cho biết $X+Y$ có phân phối nhị thức hay không.`,
        hint: R`Tổng hai biến nhị thức độc lập $B(n_1, p_1) + B(n_2, p_2)$ chỉ là nhị thức $B(n_1+n_2, p)$ khi $p_1 = p_2 = p$.`,
        solutionSteps: [
          {
            title: "a) Trường hợp p₁ = p₂ = 0,2",
            body: R`- Phân phối của $X \sim B(1; 0{,}2)$: $P(X=0)=0{,}8$, $P(X=1)=0{,}2$.<br>
- Phân phối của $Y \sim B(2; 0{,}2)$: $P(Y=0)=0{,}64$, $P(Y=1)=0{,}32$, $P(Y=2)=0{,}04$.<br>
- Phân phối của $Z = X+Y \in \{0, 1, 2, 3\}$:<br>
$P(Z=0) = 0{,}8\cdot 0{,}64 = 0{,}512$;<br>
$P(Z=1) = 0{,}8\cdot 0{,}32 + 0{,}2\cdot 0{,}64 = 0{,}256 + 0{,}128 = 0{,}384$;<br>
$P(Z=2) = 0{,}8\cdot 0{,}04 + 0{,}2\cdot 0{,}32 = 0{,}032 + 0{,}064 = 0{,}096$;<br>
$P(Z=3) = 0{,}2\cdot 0{,}04 = 0{,}008$.<br>
<table class="data-table center"><tr><th>$X+Y$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td></tr><tr><th>$P$</th><td>$0{,}512$</td><td>$0{,}384$</td><td>$0{,}096$</td><td>$0{,}008$</td></tr></table>
(Đúng bằng $B(3; 0{,}2)$.)`
          },
          {
            title: "b) Trường hợp p₁ = 0,5 và p₂ = 0,2",
            body: R`Với $P(X=0)=P(X=1)=0{,}5$ và $Y \sim B(2; 0{,}2)$:<br>
- $P(Z=0) = 0{,}5\cdot 0{,}64 = 0{,}32$;<br>
- $P(Z=1) = 0{,}5\cdot 0{,}32 + 0{,}5\cdot 0{,}64 = 0{,}48$;<br>
- $P(Z=2) = 0{,}5\cdot 0{,}04 + 0{,}5\cdot 0{,}32 = 0{,}18$;<br>
- $P(Z=3) = 0{,}5\cdot 0{,}04 = 0{,}02$.<br>
<table class="data-table center"><tr><th>$X+Y$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td></tr><tr><th>$P$</th><td>$0{,}32$</td><td>$0{,}48$</td><td>$0{,}18$</td><td>$0{,}02$</td></tr></table>
Kiểm tra nhị thức: Nếu $Z \sim B(3, p)$ thì $3p = E[X]+E[Y] = 0{,}5 + 0{,}4 = 0{,}9 \implies p = 0{,}3$, khi đó phải có $D[Z] = 3(0{,}3)(0{,}7) = 0{,}63$. Nhưng thực tế $D[Z] = D[X]+D[Y] = 0{,}25 + 0{,}32 = 0{,}57 \neq 0{,}63$ (và $P(Z=0)=0{,}32 \neq 0{,}7^3=0{,}343$). Vậy $X+Y$ <b>không</b> có phân phối nhị thức.`
          }
        ],
        finalAnswer: R`a) $X+Y \sim B(3; 0{,}2)$ với $P=(0{,}512;\ 0{,}384;\ 0{,}096;\ 0{,}008)$; &nbsp; b) $P=(0{,}32;\ 0{,}48;\ 0{,}18;\ 0{,}02)$, không là phân phối nhị thức.`
      }
    },

    // ==================== DẠNG 3.2 ====================
    {
      chapterId: 3,
      problemTypeId: "3.2",
      exercise: {
        id: "bt-3-17",
        source: "Bài tập 17 – Chương 3 (tr. 224)",
        title: "Hàm mật độ f(x) = C cos x trên [-π/3, π/3] & Kết hợp Nhị thức",
        statement: R`Giả sử biến ngẫu nhiên $X$ biểu diễn góc lệch của một vật nhỏ dao động quanh vị trí cân bằng, với giá trị nằm trong khoảng $\left[-\dfrac{\pi}{3},\ \dfrac{\pi}{3}\right]$. Hàm mật độ xác suất của $X$ cho bởi $f(x) = C\cos x,\ x \in \left[-\dfrac{\pi}{3},\ \dfrac{\pi}{3}\right]$ (và bằng $0$ ngoài đoạn đó).<br>a) Xác định hằng số chuẩn hóa $C$.<br>b) Viết biểu thức của hàm phân phối tích lũy (CDF) $F(x)$ của $X$.<br>c) Tính xác suất $P\!\left(0 \le X \le \dfrac{\pi}{6}\right)$ và $P\!\left(0 \le X \le \dfrac{\pi}{4}\right)$.<br>d) Quan sát $X$ trong $6$ lần độc lập, gọi $Y$ là số lần $X \in \left[0,\ \dfrac{\pi}{6}\right]$. Tìm quy luật phân phối và giá trị có khả năng xảy ra nhiều nhất (mode) của $Y$.<br>e) Quan sát $X$ trong $5$ lần độc lập, gọi $Y$ là số lần $X \in \left[0,\ \dfrac{\pi}{4}\right]$. Tìm quy luật phân phối và mode của $Y$.<br>f) (Mở rộng) Tính xác suất để có ít nhất $3$ lần $X \in \left[0,\ \dfrac{\pi}{6}\right]$ trong $6$ lần quan sát.`,
        hint: R`Tích phân $\int_{-\pi/3}^{\pi/3} C\cos x\,dx = 2C\sin(\pi/3) = C\sqrt{3} = 1$. Với biến nhị thức $B(n,p)$, mode $k_0$ thỏa $np - q \le k_0 \le np + p$.`,
        solutionSteps: [
          {
            title: "a) Hằng số C & b) Hàm phân phối F(x)",
            body: R`a) $\displaystyle \int_{-\pi/3}^{\pi/3} C\cos x\,dx = C\left[\sin x\right]_{-\pi/3}^{\pi/3} = C\sqrt{3} = 1 \implies C = \dfrac{1}{\sqrt{3}} \approx 0{,}5774$.<br>
b) Với $x \in \left[-\dfrac{\pi}{3},\ \dfrac{\pi}{3}\right]$:
$$F(x) = \int_{-\pi/3}^{x} \frac{\cos t}{\sqrt{3}}\,dt = \frac{\sin x - \sin(-\pi/3)}{\sqrt{3}} = \frac{\sin x}{\sqrt{3}} + \frac{1}{2}.$$
Vậy $F(x) = \begin{cases} 0, & x < -\dfrac{\pi}{3}, \\ \dfrac{\sin x}{\sqrt{3}} + \dfrac{1}{2}, & -\dfrac{\pi}{3} \le x \le \dfrac{\pi}{3}, \\ 1, & x > \dfrac{\pi}{3}. \end{cases}$`
          },
          {
            title: "c) Các xác suất trên [0, π/6] và [0, π/4]",
            body: R`$$p_1 = P\!\left(0 \le X \le \frac{\pi}{6}\right) = F\!\left(\frac{\pi}{6}\right) - F(0) = \frac{\sin(\pi/6)}{\sqrt{3}} = \frac{1}{2\sqrt{3}} \approx 0{,}2887.$$
$$p_2 = P\!\left(0 \le X \le \frac{\pi}{4}\right) = F\!\left(\frac{\pi}{4}\right) - F(0) = \frac{\sin(\pi/4)}{\sqrt{3}} = \frac{\sqrt{2}}{2\sqrt{3}} = \frac{1}{\sqrt{6}} \approx 0{,}4082.$$`
          },
          {
            title: "d), e) Quy luật nhị thức & f) Xác suất ít nhất 3 lần",
            body: R`d) $Y \sim B(n=6,\ p_1 = \frac{1}{2\sqrt{3}} \approx 0{,}2887)$. Tìm mode $k_0$:
$$6p_1 - (1-p_1) = 7p_1 - 1 \approx 1{,}0207 \le k_0 \le 7p_1 \approx 2{,}0207 \implies \text{Mod}(Y) = 2.$$
e) $Y \sim B(n=5,\ p_2 = \frac{1}{\sqrt{6}} \approx 0{,}4082)$. Tìm mode $k_0$:
$$5p_2 - (1-p_2) = 6p_2 - 1 \approx 1{,}4495 \le k_0 \le 6p_2 \approx 2{,}4495 \implies \text{Mod}(Y) = 2.$$
f) Với $Y \sim B(6, p_1)$:
$$P(Y \ge 3) = 1 - \sum_{k=0}^{2} C_6^k p_1^k (1-p_1)^{6-k} \approx 1 - (0{,}1296 + 0{,}3157 + 0{,}3204) = 0{,}2343\text{ (tính chính xác: } 0{,}2350\text{)}.$$`
          }
        ],
        finalAnswer: R`a) $C=\frac{1}{\sqrt{3}}$; c) $p_1=\frac{1}{2\sqrt{3}}$, $p_2=\frac{1}{\sqrt{6}}$; d) $B(6, p_1)$, mode $=2$; e) $B(5, p_2)$, mode $=2$; f) $P(Y \ge 3) \approx 0{,}2350$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.2",
      exercise: {
        id: "bt-3-19",
        source: "Bài tập 19 – Chương 3 (tr. 225)",
        title: "Hàm mật độ Beta p(x) = kx²(1 − x) trên [0, 1]",
        statement: R`Cho biến ngẫu nhiên liên tục $X$ có hàm mật độ $p(x) = \begin{cases} kx^2(1-x), & 0 \le x \le 1, \\ 0, & \text{ngược lại.} \end{cases}$<br>a) Tìm hằng số $k$. &nbsp; b) Tìm mode của $X$. &nbsp; c) Tính $P(0{,}4 < X < 0{,}6)$.`,
        hint: R`Tích phân $\int_0^1 (x^2 - x^3)\,dx = \dfrac{1}{3} - \dfrac{1}{4} = \dfrac{1}{12}$.`,
        solutionSteps: [
          {
            title: "a) Tìm hằng số k & b) Tìm mode",
            body: R`a) $\displaystyle \int_0^1 kx^2(1-x)\,dx = k\left[\frac{x^3}{3} - \frac{x^4}{4}\right]_0^1 = \frac{k}{12} = 1 \implies k = 12$.<br>
b) Trên $[0, 1]$, $p(x) = 12(x^2 - x^3)$ có $p'(x) = 12(2x - 3x^2) = 12x(2 - 3x) = 0 \implies x = \dfrac{2}{3}$ (điểm cực đại vì $p'(x) > 0$ trên $(0, 2/3)$ và $p'(x) < 0$ trên $(2/3, 1)$). Vậy $\text{Mod}(X) = \dfrac{2}{3} \approx 0{,}6667$.`
          },
          {
            title: "c) Tính P(0,4 < X < 0,6)",
            body: R`$$P(0{,}4 < X < 0{,}6) = \int_{0{,}4}^{0{,}6} 12(x^2 - x^3)\,dx = \left[4x^3 - 3x^4\right]_{2/5}^{3/5}$$
$$= \left(4\cdot\frac{27}{125} - 3\cdot\frac{81}{625}\right) - \left(4\cdot\frac{8}{125} - 3\cdot\frac{16}{625}\right) = \frac{297 - 112}{625} = \frac{185}{625} = \frac{37}{125} = 0{,}296.$$`
          }
        ],
        finalAnswer: R`a) $k = 12$; &nbsp; b) $\text{Mod}(X) = \dfrac{2}{3}$; &nbsp; c) $P(0{,}4 < X < 0{,}6) = \dfrac{37}{125} = 0{,}296$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.2",
      exercise: {
        id: "bt-3-20",
        source: "Bài tập 20 – Chương 3 (tr. 225)",
        title: "Hàm mật độ bậc nhất p(x) = k(1 − x) trên [0, 1]",
        statement: R`Cho hàm mật độ $p(x) = \begin{cases} k(1-x), & 0 \le x \le 1, \\ 0, & \text{ngược lại.} \end{cases}$<br>Tìm $k$, trung vị (median) $m(X)$ và phương sai $D(X)$.`,
        hint: R`Giải $\int_0^m 2(1-x)\,dx = \dfrac{1}{2}$ (lấy nghiệm $m \in [0,1]$) và dùng $D(X) = E[X^2] - (E[X])^2$.`,
        solutionSteps: [
          {
            title: "Bước 1: Tìm hằng số k & Trung vị m(X)",
            body: R`$$\int_0^1 k(1-x)\,dx = k\left[-\frac{(1-x)^2}{2}\right]_0^1 = \frac{k}{2} = 1 \implies k = 2.$$
Với $0 \le x \le 1$, hàm phân phối là $F(x) = \int_0^x 2(1-t)\,dt = 2x - x^2 = 1 - (1-x)^2$.<br>
Giải $F(m) = \dfrac{1}{2} \iff (1-m)^2 = \dfrac{1}{2} \iff 1 - m = \dfrac{1}{\sqrt{2}}$ (do $0 \le m \le 1$) $\implies m(X) = 1 - \dfrac{\sqrt{2}}{2} \approx 0{,}2929$.`
          },
          {
            title: "Bước 2: Tính E(X) và phương sai D(X)",
            body: R`$$E(X) = \int_0^1 x\cdot 2(1-x)\,dx = 2\left(\frac{1}{2} - \frac{1}{3}\right) = \frac{1}{3}.$$
$$E(X^2) = \int_0^1 x^2\cdot 2(1-x)\,dx = 2\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{1}{6}.$$
$$D(X) = \frac{1}{6} - \left(\frac{1}{3}\right)^2 = \frac{1}{6} - \frac{1}{9} = \frac{1}{18} \approx 0{,}0556.$$`
          }
        ],
        finalAnswer: R`$k = 2$; &nbsp; $m(X) = 1 - \dfrac{\sqrt{2}}{2} \approx 0{,}2929$; &nbsp; $D(X) = \dfrac{1}{18}$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.2",
      exercise: {
        id: "bt-3-21",
        source: "Bài tập 21 – Chương 3 (tr. 225)",
        title: "Hàm mật độ phân bố đuôi dài p(x) = k(1 + x)⁻³ trên [0, +∞)",
        statement: R`Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} k(1+x)^{-3}, & x \ge 0, \\ 0, & x < 0. \end{cases}$<br>a) Tìm $k$. &nbsp; b) Tìm $E(X)$. &nbsp; c) Tìm median và mode của $X$.`,
        hint: R`Đặt $u = 1+x$ khi tính $\int_0^{+\infty} x(1+x)^{-3}\,dx$. Hàm $p(x)$ đơn điệu giảm trên $[0, +\infty)$ nên đạt cực đại tại biên $x=0$.`,
        solutionSteps: [
          {
            title: "a) Tìm k & b) Tính E(X)",
            body: R`a) $\displaystyle \int_0^{+\infty} k(1+x)^{-3}\,dx = k\left[-\frac{(1+x)^{-2}}{2}\right]_0^{+\infty} = \frac{k}{2} = 1 \implies k = 2$.<br>
b) Đặt $u = 1+x \implies x = u-1,\ dx = du$:
$$E(X) = \int_0^{+\infty} 2x(1+x)^{-3}\,dx = 2\int_1^{+\infty} (u^{-2} - u^{-3})\,du = 2\left[-u^{-1} + \frac{u^{-2}}{2}\right]_1^{+\infty} = 2\left(1 - \frac{1}{2}\right) = 1.$$`
          },
          {
            title: "c) Tìm median và mode của X",
            body: R`- Với $x \ge 0$: $F(x) = \int_0^x 2(1+t)^{-3}\,dt = 1 - (1+x)^{-2}$.<br>
Giải $F(m) = \dfrac{1}{2} \iff (1+m)^{-2} = \dfrac{1}{2} \iff 1+m = \sqrt{2} \implies \text{Med}(X) = \sqrt{2} - 1 \approx 0{,}4142$.<br>
- Vì $p(x) = \dfrac{2}{(1+x)^3}$ giảm ngặt trên $[0, +\infty)$ nên đạt giá trị lớn nhất $p(0)=2$ tại $x=0 \implies \text{Mod}(X) = 0$.`
          }
        ],
        finalAnswer: R`a) $k = 2$; &nbsp; b) $E(X) = 1$; &nbsp; c) $\text{Med}(X) = \sqrt{2} - 1 \approx 0{,}4142$, $\text{Mod}(X) = 0$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.2",
      exercise: {
        id: "bt-3-22",
        source: "Bài tập 22 – Chương 3 (tr. 225)",
        title: "Hàm mật độ p(x) = kx² trên [0, 3] & Phân vị mức 3/4",
        statement: R`Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} kx^2, & 0 \le x \le 3, \\ 0, & \text{ngược lại.} \end{cases}$<br>a) Tìm hằng số $k$. &nbsp; b) Tính $P(X > 2)$. &nbsp; c) Tính median của $X$. &nbsp; d) Tìm $a$ sao cho $P(X < a) = \dfrac{3}{4}$.`,
        hint: R`Hàm phân phối trên $[0, 3]$ là $F(x) = \dfrac{x^3}{27}$.`,
        solutionSteps: [
          {
            title: "a) Tìm k & Hàm phân phối F(x)",
            body: R`$$\int_0^3 kx^2\,dx = k\left[\frac{x^3}{3}\right]_0^3 = 9k = 1 \implies k = \frac{1}{9}.$$
Với $0 \le x \le 3$: $F(x) = \int_0^x \dfrac{t^2}{9}\,dt = \dfrac{x^3}{27}$.`
          },
          {
            title: "b) P(X > 2), c) Median & d) Tìm phân vị a",
            body: R`b) $P(X > 2) = 1 - F(2) = 1 - \dfrac{8}{27} = \dfrac{19}{27} \approx 0{,}7037$.<br>
c) Trung vị $m$: $\dfrac{m^3}{27} = \dfrac{1}{2} \implies m = \dfrac{3}{\sqrt[3]{2}} \approx 2{,}3811$.<br>
d) $P(X < a) = F(a) = \dfrac{a^3}{27} = \dfrac{3}{4} \implies a = 3\sqrt[3]{\dfrac{3}{4}} \approx 2{,}7257$.`
          }
        ],
        finalAnswer: R`a) $k = \dfrac{1}{9}$; &nbsp; b) $\dfrac{19}{27} \approx 0{,}7037$; &nbsp; c) $\text{Med} \approx 2{,}3811$; &nbsp; d) $a \approx 2{,}7257$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.2",
      exercise: {
        id: "bt-3-23",
        source: "Bài tập 23 – Chương 3 (tr. 226)",
        title: "Hàm mật độ Parabol p(x) = (3/4)x(2 − x) trên [0, 2]",
        statement: R`Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} \dfrac{3}{4}x(2-x), & 0 \le x \le 2, \\ 0, & \text{ngược lại.} \end{cases}$<br>a) Mô tả và vẽ đồ thị của $p(x)$.<br>b) Tính $P(X > 1{,}5)$ và $P(0{,}1 \le X \le 1{,}1)$.`,
        hint: R`Nguyên hàm của $\dfrac{3}{4}(2x - x^2)$ là $F(x) = \dfrac{3}{4}x^2 - \dfrac{1}{4}x^3$ trên $[0, 2]$.`,
        solutionSteps: [
          {
            title: "a) Khảo sát và vẽ đồ thị hàm mật độ p(x)",
            body: R`Trên đoạn $[0, 2]$, $p(x) = -\dfrac{3}{4}x^2 + \dfrac{3}{2}x$ là một cung parabol có bề lõm quay xuống, đi qua hai đầu mút $(0, 0)$ và $(2, 0)$, nhận đường thẳng $x = 1$ làm trục đối xứng và đạt đỉnh cực đại tại $\left(1,\ \dfrac{3}{4}\right)$. Ngoài đoạn $[0, 2]$, đồ thị trùng với trục hoành ($p(x)=0$).<br>
Bảng giá trị đặc trưng để dựng đồ thị:<br>
<table class="data-table center"><tr><th>$x$</th><td>$<0$</td><td>$0$</td><td>$0{,}5$</td><td>$1$</td><td>$1{,}5$</td><td>$2$</td><td>$>2$</td></tr><tr><th>$p(x)$</th><td>$0$</td><td>$0$</td><td>$9/16 = 0{,}5625$</td><td>$3/4 = 0{,}75$</td><td>$9/16 = 0{,}5625$</td><td>$0$</td><td>$0$</td></tr></table>`
          },
          {
            title: "b) Tính P(X > 1,5) và P(0,1 ≤ X ≤ 1,1)",
            body: R`Hàm phân phối trên $[0, 2]$ là $F(x) = \int_0^x \dfrac{3}{4}(2t-t^2)\,dt = \dfrac{3}{4}x^2 - \dfrac{1}{4}x^3$.<br>
- $P(X > 1{,}5) = 1 - F(1{,}5) = 1 - \left[\dfrac{3}{4}\left(\dfrac{3}{2}\right)^2 - \dfrac{1}{4}\left(\dfrac{3}{2}\right)^3\right] = 1 - \dfrac{27}{32} = \dfrac{5}{32} = 0{,}15625$.<br>
- $P(0{,}1 \le X \le 1{,}1) = F(1{,}1) - F(0{,}1) = \left(\dfrac{3}{4}(1{,}21) - \dfrac{1}{4}(1{,}331)\right) - \left(\dfrac{3}{4}(0{,}01) - \dfrac{1}{4}(0{,}001)\right) = 0{,}57475 - 0{,}00725 = 0{,}5675 = \dfrac{227}{400}$.`
          }
        ],
        finalAnswer: R`a) Cung parabol đối xứng qua $x=1$, đỉnh $(1;\ 0{,}75)$, bằng $0$ ngoài $[0,2]$; &nbsp; b) $P(X>1{,}5) = \dfrac{5}{32} = 0{,}15625$, $P(0{,}1 \le X \le 1{,}1) = \dfrac{227}{400} = 0{,}5675$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.2",
      exercise: {
        id: "bt-3-24",
        source: "Bài tập 24 – Chương 3 (tr. 226)",
        title: "Hàm mật độ tam giác cân trên [−2, 2] — E(X) & D(X)",
        statement: R`Cho biến ngẫu nhiên $X$ có hàm mật độ:<br>$$p(x) = \begin{cases} \dfrac{x}{4} + \dfrac{1}{2}, & -2 \le x \le 0, \\ -\dfrac{x}{4} + \dfrac{1}{2}, & 0 \le x \le 2, \\ 0, & \text{ngược lại.} \end{cases}$$<br>Tính kỳ vọng và phương sai của $X$.`,
        hint: R`Hàm mật độ $p(x)$ chẵn đối xứng qua $x=0$ trên $[-2, 2]$ nên $E(X)=0$ và $E(X^2) = 2\int_0^2 x^2 p(x)\,dx$.`,
        solutionSteps: [
          {
            title: "Bước 1: Tính kỳ vọng E(X) nhờ tính đối xứng",
            body: R`Kiểm tra tính chẵn: với $x \in [0, 2]$ thì $-x \in [-2, 0]$ và $p(-x) = \dfrac{-x}{4} + \dfrac{1}{2} = p(x)$.<br>
Do $x\,p(x)$ là hàm lẻ trên $[-2, 2]$ nên:
$$E(X) = \int_{-2}^{2} x\,p(x)\,dx = 0.$$`
          },
          {
            title: "Bước 2: Tính phương sai D(X)",
            body: R`Vì $x^2 p(x)$ là hàm chẵn trên $[-2, 2]$:
$$D(X) = E(X^2) - 0^2 = 2\int_0^2 x^2\left(-\frac{x}{4} + \frac{1}{2}\right)dx = 2\left[-\frac{x^4}{16} + \frac{x^3}{6}\right]_0^2 = 2\left(-1 + \frac{4}{3}\right) = \frac{2}{3} \approx 0{,}6667.$$`
          }
        ],
        finalAnswer: R`$E(X) = 0$; &nbsp; $D(X) = \dfrac{2}{3} \approx 0{,}6667$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.2",
      exercise: {
        id: "bt-3-26",
        source: "Bài tập 26 – Chương 3 (tr. 226)",
        title: "Biến đổi căn thức Y = 2√X từ mật độ p(x) = kx²",
        statement: R`Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} kx^2, & |x| \le 1, \\ 0, & \text{ngược lại,} \end{cases}$ trong đó $k$ là hằng số. Xét biến ngẫu nhiên $Y = 2\sqrt{X}$. Hãy tính:<br>a) $P\!\left(\dfrac{1}{2} < Y < \dfrac{3}{2}\right)$. &nbsp; b) $P(Y > 1)$.`,
        hint: R`Tìm $k = \dfrac{3}{2}$ trên $[-1, 1]$. Điều kiện $Y = 2\sqrt{X}$ có nghĩa thực yêu cầu $X \ge 0$, và cả hai bất phương trình đều quy về khoảng con trong $(0, 1]$.`,
        solutionSteps: [
          {
            title: "Bước 1: Tìm hằng số chuẩn hóa k",
            body: R`$$\int_{-1}^{1} kx^2\,dx = k\left[\frac{x^3}{3}\right]_{-1}^{1} = \frac{2k}{3} = 1 \implies k = \frac{3}{2}.$$
<em>Lưu ý:</em> $Y = 2\sqrt{X}$ chỉ xác định thực khi $X \ge 0$ (cả hai biến cố ở câu a và b đều nằm hoàn toàn trong miền $X > 0$).`
          },
          {
            title: "Bước 2: Tính P(1/2 < Y < 3/2) và P(Y > 1)",
            body: R`a) $\dfrac{1}{2} < 2\sqrt{X} < \dfrac{3}{2} \iff \dfrac{1}{4} < \sqrt{X} < \dfrac{3}{4} \iff \dfrac{1}{16} < X < \dfrac{9}{16}$:
$$P\!\left(\frac{1}{2} < Y < \frac{3}{2}\right) = \int_{1/16}^{9/16} \frac{3}{2}x^2\,dx = \left[\frac{x^3}{2}\right]_{1/16}^{9/16} = \frac{1}{2}\left(\frac{729 - 1}{4096}\right) = \frac{728}{8192} = \frac{91}{1024} \approx 0{,}0889.$$
b) $2\sqrt{X} > 1 \iff X > \dfrac{1}{4}$; giao với $|x| \le 1$ được $\dfrac{1}{4} < X \le 1$:
$$P(Y > 1) = \int_{1/4}^{1} \frac{3}{2}x^2\,dx = \left[\frac{x^3}{2}\right]_{1/4}^{1} = \frac{1}{2}\left(1 - \frac{1}{64}\right) = \frac{63}{128} \approx 0{,}4922.$$`
          }
        ],
        finalAnswer: R`$k = \dfrac{3}{2}$; &nbsp; a) $\dfrac{91}{1024} \approx 0{,}0889$; &nbsp; b) $\dfrac{63}{128} \approx 0{,}4922$.`
      }
    },

    // ==================== DẠNG 3.3 ====================
    {
      chapterId: 3,
      problemTypeId: "3.3",
      exercise: {
        id: "bt-3-8",
        source: "Bài tập 8 – Chương 3 (tr. 196)",
        title: "Mật độ p(x, y) = xy trên (0,1)×(0,2) — Biên, Điều kiện & E[XY]",
        statement: R`Giả sử $(X, Y)$ có hàm mật độ theo đề gốc: $p(x,y) = \begin{cases} \dfrac{8}{9}xy, & 0 < x < 1,\ 0 < y < 2, \\ 0, & \text{ngược lại.} \end{cases}$<br>1. Tìm $p_X(x),\ p_Y(y)$. &nbsp; 2. Tìm $p(y \mid x)$. &nbsp; 3. Tính $E(Y \mid X=x)$ và $E[XY]$.`,
        hint: R`Kiểm tra tích phân kép trên $(0,1)\times(0,2)$ thấy $\iint \frac{8}{9}xy\,dx\,dy = \frac{8}{9} \neq 1$, nên hằng số chuẩn hóa đúng phải là $k=1$ ($p(x,y)=xy$).`,
        solutionSteps: [
          {
            title: "Lưu ý chuẩn hóa hàm mật độ & 1. Mật độ biên",
            body: R`<em>Lưu ý về đề gốc:</em> Trên miền $D = (0,1)\times(0,2)$, $\displaystyle \int_0^1 \int_0^2 \dfrac{8}{9}xy\,dy\,dx = \dfrac{8}{9}\left[\dfrac{x^2}{2}\right]_0^1 \left[\dfrac{y^2}{2}\right]_0^2 = \dfrac{8}{9}\cdot\dfrac{1}{2}\cdot 2 = \dfrac{8}{9} \neq 1$. Do đó hệ số $\dfrac{8}{9}$ trong giáo trình bị in lỗi; hàm mật độ chuẩn hóa đúng trên $D$ phải là $p(x,y) = xy$ (tức $k=1$). Dưới đây trình bày lời giải theo hàm chuẩn hóa đúng $p(x,y)=xy$ (và đối chiếu kết quả nếu giữ hệ số $\dfrac{8}{9}$).<br><br>
1. Với $p(x,y) = xy$ ($0<x<1,\ 0<y<2$):<br>
- $p_X(x) = \displaystyle \int_0^2 xy\,dy = x\left[\frac{y^2}{2}\right]_0^2 = 2x$ với $0 < x < 1$ (bằng $0$ ngược lại).<br>
- $p_Y(y) = \displaystyle \int_0^1 xy\,dx = y\left[\frac{x^2}{2}\right]_0^1 = \frac{y}{2}$ với $0 < y < 2$ (bằng $0$ ngược lại).<br>
<em>(Đối chiếu nếu dùng trực tiếp hệ số $\frac{8}{9}$: $p_X^{\text{gốc}}(x) = \frac{16}{9}x$, $p_Y^{\text{gốc}}(y) = \frac{4}{9}y$, tích phân của chúng chỉ bằng $\frac{8}{9}$.)</em>`
          },
          {
            title: "2. Mật độ có điều kiện p(y | x) & 3. E(Y | X=x), E[XY]",
            body: R`2. Với $0 < x < 1,\ 0 < y < 2$:
$$p(y \mid x) = \frac{p(x,y)}{p_X(x)} = \frac{xy}{2x} = \frac{y}{2} = p_Y(y)$$
(cũng bằng $\frac{(8/9)xy}{(16/9)x} = \frac{y}{2}$ nếu tính theo công thức đề gốc vì hằng số triệt tiêu; $X$ và $Y$ độc lập).<br>
3. Với $0 < x < 1$:
$$E(Y \mid X=x) = \int_0^2 y\cdot\frac{y}{2}\,dy = \left[\frac{y^3}{6}\right]_0^2 = \frac{4}{3}.$$
$$E[XY] = \int_0^1 \int_0^2 x^2 y^2\,dy\,dx = \left(\int_0^1 x^2\,dx\right)\left(\int_0^2 y^2\,dy\right) = \frac{1}{3}\cdot\frac{8}{3} = \frac{8}{9} \approx 0{,}8889.$$
<em>(Đối chiếu: nếu nhân trực tiếp hệ số $\frac{8}{9}$ của đề gốc vào tích phân $E[XY]$ sẽ ra $\frac{8}{9}\cdot\frac{8}{9} = \frac{64}{81}$.)</em>`
          }
        ],
        finalAnswer: R`Chuẩn hóa $k=1$: $p_X(x)=2x\ (0<x<1)$, $p_Y(y)=\frac{y}{2}\ (0<y<2)$, $p(y|x)=\frac{y}{2}$, $E(Y|X=x)=\frac{4}{3}$, $E[XY]=\frac{8}{9}$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.3",
      exercise: {
        id: "bt-3-9",
        source: "Bài tập 9 – Chương 3 (tr. 196)",
        title: "Hai biến độc lập — Từ mật độ biên tìm p(x,y), E(XY) & Kỳ vọng điều kiện",
        statement: R`Giả sử hai biến $X, Y$ độc lập với:<br>$$p_X(x) = \begin{cases} 2x, & 0 < x < 1, \\ 0, & \text{ngược lại,} \end{cases} \qquad p_Y(y) = \begin{cases} \dfrac{1}{2}e^{-y/2}, & y > 0, \\ 0, & \text{ngược lại.} \end{cases}$$<br>1. Tìm mật độ đồng thời $p(x, y)$. &nbsp; 2. Tìm $E(XY)$. &nbsp; 3. Tính $E(X \mid Y=y)$ và $E(Y \mid X=x)$.`,
        hint: R`Do $X, Y$ độc lập nên $p(x,y) = p_X(x)\,p_Y(y)$, $E(XY) = E(X)\,E(Y)$, $E(X \mid Y=y) = E(X)$ và $E(Y \mid X=x) = E(Y)$.`,
        solutionSteps: [
          {
            title: "1. Mật độ đồng thời p(x, y)",
            body: R`Vì $X$ và $Y$ độc lập nên:
$$p(x,y) = p_X(x)\,p_Y(y) = \begin{cases} 2x \cdot \dfrac{1}{2}e^{-y/2} = x e^{-y/2}, & 0 < x < 1,\ y > 0, \\ 0, & \text{ngược lại.} \end{cases}$$`
          },
          {
            title: "2. Tính E(XY) & 3. Kỳ vọng có điều kiện",
            body: R`Tính kỳ vọng từng biến:<br>
- $E(X) = \displaystyle \int_0^1 x\cdot 2x\,dx = \left[\frac{2x^3}{3}\right]_0^1 = \frac{2}{3}$.<br>
- $Y \sim \text{Exp}\!\left(\theta = \frac{1}{2}\right) \implies E(Y) = \displaystyle \int_0^{+\infty} y\cdot\frac{1}{2}e^{-y/2}\,dy = 2$ (tích phân từng phần đặt $u=y,\ dv=\frac{1}{2}e^{-y/2}dy$).<br>
2. Do $X, Y$ độc lập: $E(XY) = E(X)\,E(Y) = \dfrac{2}{3}\cdot 2 = \dfrac{4}{3}$.<br>
3. Do $X, Y$ độc lập, phân phối điều kiện trùng với phân phối biên:<br>
- Với $y > 0$: $E(X \mid Y=y) = E(X) = \dfrac{2}{3}$.<br>
- Với $0 < x < 1$: $E(Y \mid X=x) = E(Y) = 2$.`
          }
        ],
        finalAnswer: R`1) $p(x,y) = x e^{-y/2}\ (0<x<1,\ y>0)$; &nbsp; 2) $E(XY)=\dfrac{4}{3}$; &nbsp; 3) $E(X|Y=y)=\dfrac{2}{3}$, $E(Y|X=x)=2$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.3",
      exercise: {
        id: "bt-3-12",
        source: "Bài tập 12 – Chương 3 (tr. 197)",
        title: "Mật độ tách biến p(x,y) = kx²y trên (0,1)×(0,2) & Hệ số ρ",
        statement: R`Giả sử hàm mật độ của $(X, Y)$ cho bởi $p(x,y) = \begin{cases} kx^2 y, & 0 < x < 1,\ 0 < y < 2, \\ 0, & \text{ngược lại.} \end{cases}$<br>1. Tìm hằng số $k$. &nbsp; 2. Tính $p_X(x)$ và $p_Y(y)$. &nbsp; 3. Tính $P\!\left(\dfrac{1}{2} < X < 1,\ 1 < Y < 2\right)$.<br>4. Tính $E[X],\ E[Y]$ và $D(X),\ D(Y)$. &nbsp; 5. Tìm hệ số tương quan $\rho_{XY}$.`,
        hint: R`Hàm mật độ tách biến $kx^2 y$ trên miền chữ nhật $(0,1)\times(0,2)$ nên $X, Y$ độc lập và $\rho_{XY} = 0$.`,
        solutionSteps: [
          {
            title: "1. Tìm k & 2. Mật độ biên",
            body: R`$$\int_0^1 \int_0^2 kx^2 y\,dy\,dx = k\left(\int_0^1 x^2\,dx\right)\left(\int_0^2 y\,dy\right) = k\cdot\frac{1}{3}\cdot 2 = \frac{2k}{3} = 1 \implies k = \frac{3}{2}.$$
- Với $0 < x < 1$: $p_X(x) = \displaystyle \int_0^2 \frac{3}{2}x^2 y\,dy = 3x^2$ (bằng $0$ ngược lại).<br>
- Với $0 < y < 2$: $p_Y(y) = \displaystyle \int_0^1 \frac{3}{2}x^2 y\,dx = \frac{y}{2}$ (bằng $0$ ngược lại).`
          },
          {
            title: "3. Tính xác suất & 4. Kỳ vọng, Phương sai",
            body: R`3. $P\!\left(\dfrac{1}{2} < X < 1,\ 1 < Y < 2\right) = \left(\displaystyle\int_{1/2}^1 3x^2\,dx\right)\left(\displaystyle\int_1^2 \frac{y}{2}\,dy\right) = \left(1 - \frac{1}{8}\right)\left(\frac{4-1}{4}\right) = \frac{7}{8}\cdot\frac{3}{4} = \frac{21}{32} = 0{,}65625$.<br>
4. Với $X$: $E[X] = \int_0^1 3x^3\,dx = \dfrac{3}{4}$; &nbsp; $E[X^2] = \int_0^1 3x^4\,dx = \dfrac{3}{5} \implies D(X) = \dfrac{3}{5} - \dfrac{9}{16} = \dfrac{3}{80} = 0{,}0375$.<br>
Với $Y$: $E[Y] = \int_0^2 \dfrac{y^2}{2}\,dy = \dfrac{4}{3}$; &nbsp; $E[Y^2] = \int_0^2 \dfrac{y^3}{2}\,dy = 2 \implies D(Y) = 2 - \dfrac{16}{9} = \dfrac{2}{9} \approx 0{,}2222$.`
          },
          {
            title: "5. Hệ số tương quan ρ_XY",
            body: R`Do $p(x,y) = \dfrac{3}{2}x^2 y = (3x^2)\!\left(\dfrac{y}{2}\right) = p_X(x)\,p_Y(y)$ với mọi $(x,y) \in \mathbb{R}^2$ nên $X$ và $Y$ độc lập.<br>
Suy ra $\text{Cov}(X,Y) = 0 \implies \rho_{XY} = 0$.`
          }
        ],
        finalAnswer: R`1) $k=\frac{3}{2}$; 2) $p_X=3x^2$, $p_Y=\frac{y}{2}$; 3) $\frac{21}{32}$; 4) $E[X]=\frac{3}{4}$, $E[Y]=\frac{4}{3}$, $D(X)=\frac{3}{80}$, $D(Y)=\frac{2}{9}$; 5) $\rho_{XY}=0$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.3",
      exercise: {
        id: "bt-3-13",
        source: "Bài tập 13 – Chương 3 (tr. 197)",
        title: "Mật độ dạng tích trên hình vuông (0,1)² — Cov, ρ & E[Y | X=x]",
        statement: R`Cho véc-tơ ngẫu nhiên $(X, Y)$ có hàm mật độ $p(x,y) = \begin{cases} kx^2 y, & 0 < x < 1,\ 0 < y < 1, \\ 0, & \text{ngược lại.} \end{cases}$<br>1. Xác định $k$. &nbsp; 2. Tìm $p_X(x)$ và $p_Y(y)$. &nbsp; 3. Tính $P\!\left(X > \dfrac{1}{2},\ Y < \dfrac{3}{4}\right)$.<br>4. Tính $E[X], E[Y], D(X), D(Y)$. &nbsp; 5. Tính $\text{Cov}(X,Y)$ và $\rho_{XY}$. &nbsp; 6. Tìm $E[Y \mid X=x]$.`,
        hint: R`Tương tự BT12 nhưng miền xác định là hình vuông $(0,1)^2$; $X$ và $Y$ vẫn độc lập hoàn toàn.`,
        solutionSteps: [
          {
            title: "1. Tìm k & 2. Mật độ biên",
            body: R`$$\int_0^1 \int_0^1 kx^2 y\,dy\,dx = k\left(\frac{1}{3}\right)\left(\frac{1}{2}\right) = \frac{k}{6} = 1 \implies k = 6.$$
- $p_X(x) = \int_0^1 6x^2 y\,dy = 3x^2$ ($0 < x < 1$, bằng $0$ ngược lại).<br>
- $p_Y(y) = \int_0^1 6x^2 y\,dx = 2y$ ($0 < y < 1$, bằng $0$ ngược lại).`
          },
          {
            title: "3. Xác suất & 4. Đặc trưng",
            body: R`3. $P\!\left(X > \dfrac{1}{2},\ Y < \dfrac{3}{4}\right) = \left(\displaystyle\int_{1/2}^1 3x^2\,dx\right)\left(\displaystyle\int_0^{3/4} 2y\,dy\right) = \left(1 - \frac{1}{8}\right)\!\left(\frac{3}{4}\right)^2 = \frac{7}{8}\cdot\frac{9}{16} = \frac{63}{128} \approx 0{,}4922$.<br>
4. $E[X] = \int_0^1 3x^3\,dx = \dfrac{3}{4}$, $E[X^2] = \dfrac{3}{5} \implies D(X) = \dfrac{3}{5} - \dfrac{9}{16} = \dfrac{3}{80}$.<br>
$E[Y] = \int_0^1 2y^2\,dy = \dfrac{2}{3}$, $E[Y^2] = \int_0^1 2y^3\,dy = \dfrac{1}{2} \implies D(Y) = \dfrac{1}{2} - \dfrac{4}{9} = \dfrac{1}{18}$.`
          },
          {
            title: "5. Cov(X,Y), ρ_XY & 6. E[Y | X=x]",
            body: R`5. Vì $p(x,y) = 6x^2 y = (3x^2)(2y) = p_X(x)\,p_Y(y)$ với mọi $(x,y)$ nên $X, Y$ độc lập $\implies \text{Cov}(X,Y) = 0$ và $\rho_{XY} = 0$.<br>
6. Với $0 < x < 1$: $p(y \mid x) = \dfrac{6x^2 y}{3x^2} = 2y$ ($0 < y < 1$), suy ra:
$$E[Y \mid X=x] = \int_0^1 y\cdot 2y\,dy = \frac{2}{3}.$$`
          }
        ],
        finalAnswer: R`1) $k=6$; 3) $\frac{63}{128}$; 4) $E[X]=\frac{3}{4}$, $E[Y]=\frac{2}{3}$, $D(X)=\frac{3}{80}$, $D(Y)=\frac{1}{18}$; 5) $\text{Cov}=0$, $\rho_{XY}=0$; 6) $E[Y|X=x]=\frac{2}{3}$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.3",
      exercise: {
        id: "bt-3-25",
        source: "Bài tập 25 – Chương 3 (tr. 226)",
        title: "Kỳ vọng và phương sai của hàm Y = 2X²",
        statement: R`Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} k(1-x^2), & |x| \le 1, \\ 0, & \text{ngược lại.} \end{cases}$<br>Tìm $k$ và tính kỳ vọng, phương sai của biến ngẫu nhiên $Y = 2X^2$.`,
        hint: R`Không cần tìm hàm mật độ của $Y$; dùng thẳng $E[Y] = 2E[X^2]$ và $E[Y^2] = 4E[X^4]$.`,
        solutionSteps: [
          {
            title: "Bước 1: Tìm hằng số k",
            body: R`$$\int_{-1}^{1} k(1-x^2)\,dx = 2k\int_0^1 (1-x^2)\,dx = 2k\left(1 - \frac{1}{3}\right) = \frac{4k}{3} = 1 \implies k = \frac{3}{4}.$$`
          },
          {
            title: "Bước 2: Tính E(Y) và D(Y)",
            body: R`Vì hàm mật độ chẵn trên $[-1, 1]$:<br>
$$E[X^2] = \int_{-1}^{1} x^2 \cdot \frac{3}{4}(1-x^2)\,dx = \frac{3}{2}\int_0^1 (x^2 - x^4)\,dx = \frac{3}{2}\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{1}{5} \implies E[Y] = 2E[X^2] = \frac{2}{5} = 0{,}4.$$
$$E[X^4] = \frac{3}{2}\int_0^1 (x^4 - x^6)\,dx = \frac{3}{2}\left(\frac{1}{5} - \frac{1}{7}\right) = \frac{3}{35} \implies E[Y^2] = 4E[X^4] = \frac{12}{35}.$$
$$D(Y) = E[Y^2] - (E[Y])^2 = \frac{12}{35} - \frac{4}{25} = \frac{60 - 28}{175} = \frac{32}{175} \approx 0{,}1829.$$`
          }
        ],
        finalAnswer: R`$k = \dfrac{3}{4}$; &nbsp; $E(Y) = \dfrac{2}{5} = 0{,}4$; &nbsp; $D(Y) = \dfrac{32}{175} \approx 0{,}1829$.`
      }
    },

    // ==================== DẠNG 3.4 ====================
    {
      chapterId: 3,
      problemTypeId: "3.4",
      exercise: {
        id: "bt-3-29",
        source: "Bài tập 29 – Chương 3 (tr. 227)",
        title: "Chứng minh tính chất cộng của hội tụ hầu chắc chắn",
        statement: R`Giả sử $X_n \xrightarrow{\text{h.c.c.}} X$ và $Y_n \xrightarrow{\text{h.c.c.}} Y$. Chứng minh rằng $X_n + Y_n \xrightarrow{\text{h.c.c.}} X + Y$ khi $n \to \infty$.`,
        hint: R`Xét hai biến cố có xác suất bằng $1$: $A = \{\lim X_n = X\}$ và $B = \{\lim Y_n = Y\}$, sau đó chứng minh $P(A \cap B) = 1$.`,
        solutionSteps: [
          {
            title: "Bước 1: Xác định các biến cố hội tụ điểm",
            body: R`Đặt $A = \{\omega \in \Omega : \lim_{n\to\infty} X_n(\omega) = X(\omega)\}$ và $B = \{\omega \in \Omega : \lim_{n\to\infty} Y_n(\omega) = Y(\omega)\}$.<br>
Theo giả thiết $X_n \xrightarrow{\text{h.c.c.}} X$ và $Y_n \xrightarrow{\text{h.c.c.}} Y$, ta có $P(A) = 1$ và $P(B) = 1$, suy ra $P(A^c) = 0$ và $P(B^c) = 0$.`
          },
          {
            title: "Bước 2: Xét giao A ∩ B và kết luận",
            body: R`Với mọi $\omega \in A \cap B$, cả hai dãy số thực $X_n(\omega) \to X(\omega)$ và $Y_n(\omega) \to Y(\omega)$ đều hội tụ, nên theo tính chất giới hạn dãy số thực:
$$\lim_{n\to\infty} \big(X_n(\omega) + Y_n(\omega)\big) = X(\omega) + Y(\omega).$$
Do đó $A \cap B \subseteq C := \left\{\omega \in \Omega : \lim_{n\to\infty} (X_n(\omega)+Y_n(\omega)) = X(\omega)+Y(\omega)\right\}$.<br>
Mặt khác: $P\big((A \cap B)^c\big) = P(A^c \cup B^c) \le P(A^c) + P(B^c) = 0 \implies P(A \cap B) = 1$.<br>
Suy ra $1 = P(A \cap B) \le P(C) \le 1 \implies P(C) = 1$, tức là $X_n + Y_n \xrightarrow{\text{h.c.c.}} X + Y$.`
          }
        ],
        finalAnswer: R`Vì $P(A \cap B) = 1$ và trên $A \cap B$ có $\lim(X_n+Y_n) = X+Y$, suy ra $X_n + Y_n \xrightarrow{\text{h.c.c.}} X + Y$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.4",
      exercise: {
        id: "bt-3-30",
        source: "Bài tập 30 – Chương 3 (tr. 227)",
        title: "Chứng minh tính tuyến tính của hội tụ theo xác suất",
        statement: R`Giả sử $X_n \xrightarrow{P} X$ và $Y_n \xrightarrow{P} Y$. Chứng minh rằng $aX_n + bY_n \xrightarrow{P} aX + bY$ khi $n \to \infty$, với mọi $a, b \in \mathbb{R}$.`,
        hint: R`Dùng bất đẳng thức tam giác $|(aX_n+bY_n)-(aX+bY)| \le |a||X_n-X| + |b||Y_n-Y|$ và tách ngưỡng $\dfrac{\varepsilon}{2}$.`,
        solutionSteps: [
          {
            title: "Bước 1: Đánh giá bất đẳng thức xác suất",
            body: R`Với $a = b = 0$, kết luận hiển nhiên vì $0 \xrightarrow{P} 0$. Xét $a, b \in \mathbb{R}$ bất kỳ và $\varepsilon > 0$ cho trước.<br>
Theo bất đẳng thức tam giác:
$$|(aX_n + bY_n) - (aX + bY)| = |a(X_n - X) + b(Y_n - Y)| \le |a|\,|X_n - X| + |b|\,|Y_n - Y|.$$
Nếu $|a|\,|X_n - X| + |b|\,|Y_n - Y| \ge \varepsilon$ thì ít nhất một trong hai số hạng phải $\ge \dfrac{\varepsilon}{2}$. Do đó:
$$P\big(|(aX_n + bY_n) - (aX + bY)| \ge \varepsilon\big) \le P\!\left(|a|\,|X_n - X| \ge \frac{\varepsilon}{2}\right) + P\!\left(|b|\,|Y_n - Y| \ge \frac{\varepsilon}{2}\right).$$`
          },
          {
            title: "Bước 2: Lấy giới hạn khi n → ∞",
            body: R`- Nếu $a = 0$ thì $P(|a||X_n-X| \ge \varepsilon/2) = 0$; nếu $a \neq 0$ thì $P\!\left(|X_n - X| \ge \dfrac{\varepsilon}{2|a|}\right) \xrightarrow{n\to\infty} 0$ (do $X_n \xrightarrow{P} X$).<br>
- Tương tự, $P\!\left(|b|\,|Y_n - Y| \ge \dfrac{\varepsilon}{2}\right) \xrightarrow{n\to\infty} 0$ (do $Y_n \xrightarrow{P} Y$).<br>
Suy ra $\lim_{n\to\infty} P\big(|(aX_n + bY_n) - (aX + bY)| \ge \varepsilon\big) = 0$ với mọi $\varepsilon > 0$, tức là $aX_n + bY_n \xrightarrow{P} aX + bY$.`
          }
        ],
        finalAnswer: R`$aX_n + bY_n \xrightarrow{P} aX + bY$ với mọi $a, b \in \mathbb{R}$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.4",
      exercise: {
        id: "bt-3-31",
        source: "Bài tập 31 – Chương 3 (tr. 227)",
        title: "Kiểm tra điều kiện tuân theo Luật yếu số lớn (4 trường hợp)",
        statement: R`Giả sử $\{X_n,\ n \ge 1\}$ là dãy các biến ngẫu nhiên độc lập. Trong mỗi trường hợp sau, hãy xét xem dãy $\{X_n\}$ có tuân theo <b>luật yếu số lớn</b> hay không:<br>a) $P(X_n = \sqrt{n}) = P(X_n = -\sqrt{n}) = \dfrac{1}{2n}$, &nbsp; $P(X_n = 0) = 1 - \dfrac{1}{n}$ ($n \ge 1$).<br>b) $P(X_n = 2^n) = P(X_n = -2^n) = 2^{-(2n+1)}$, &nbsp; $P(X_n = 0) = 1 - 2^{-2n}$ ($n \ge 1$).<br>c) $P(X_n = n) = P(X_n = -n) = \dfrac{1}{2n^2}$, &nbsp; $P(X_n = 0) = 1 - \dfrac{1}{n^2}$ ($n \ge 1$).<br>d) $P(X_n = 2^n) = P(X_n = -2^n) = \dfrac{1}{2}$ ($n \ge 1$).`,
        hint: R`Dùng điều kiện đủ Chebyshev: $\dfrac{1}{n^2}\sum_{i=1}^n D(X_i) \to 0$. Ở câu d), hãy đánh giá trực tiếp xác suất của $|S_n| = |\sum_{k=1}^n X_k| \ge 2^n$.`,
        solutionSteps: [
          {
            title: "Các câu a), b), c) — Áp dụng tiêu chuẩn Chebyshev",
            body: R`Trong cả 3 câu a), b), c), phân phối của $X_n$ đối xứng quanh $0$ nên $E(X_n) = 0$ với mọi $n \ge 1$:<br>
- <b>a)</b> $D(X_n) = E(X_n^2) = (\sqrt{n})^2\cdot\dfrac{1}{2n} + (-\sqrt{n})^2\cdot\dfrac{1}{2n} = 1$.<br>
- <b>b)</b> $D(X_n) = (2^n)^2\cdot 2^{-(2n+1)} + (-2^n)^2\cdot 2^{-(2n+1)} = 2^{2n}\cdot 2^{-2n} = 1$.<br>
- <b>c)</b> $D(X_n) = n^2\cdot\dfrac{1}{2n^2} + (-n)^2\cdot\dfrac{1}{2n^2} = 1$.<br>
Do đó trong cả ba trường hợp a), b), c):
$$\frac{1}{n^2}\sum_{k=1}^n D(X_k) = \frac{n}{n^2} = \frac{1}{n} \xrightarrow{n\to\infty} 0.$$
Theo định lý Chebyshev, $\overline{X}_n = \dfrac{1}{n}\sum_{k=1}^n X_k \xrightarrow{P} 0$, nên cả ba dãy <b>đều tuân theo</b> luật yếu số lớn.`
          },
          {
            title: "Câu d) — Chứng minh không tuân theo luật yếu số lớn",
            body: R`Ở câu d), $E(X_n) = 0$ nhưng $D(X_n) = (2^n)^2\cdot\frac{1}{2} + (-2^n)^2\cdot\frac{1}{2} = 4^n$ tăng quá nhanh. Đặt $S_n = \sum_{k=1}^n X_k = S_{n-1} + X_n$ và $\overline{X}_n = \dfrac{S_n}{n}$.<br>
Do $X_n$ độc lập với $S_{n-1}$ và $P(X_n = +2^n) = P(X_n = -2^n) = \dfrac{1}{2}$:<br>
- Nếu $S_{n-1} \ge 0$ và $X_n = 2^n$ thì $|S_n| = S_{n-1} + 2^n \ge 2^n$.<br>
- Nếu $S_{n-1} < 0$ và $X_n = -2^n$ thì $|S_n| = |S_{n-1}| + 2^n > 2^n$.<br>
Vì vậy:
$$P(|S_n| \ge 2^n) \ge P(S_{n-1} \ge 0)\cdot\frac{1}{2} + P(S_{n-1} < 0)\cdot\frac{1}{2} = \frac{1}{2}.$$
Với $\varepsilon = 1$, với mọi $n \ge 1$ (có $\dfrac{2^n}{n} \ge 1$):
$$P(|\overline{X}_n - 0| \ge 1) = P(|S_n| \ge n) \ge P(|S_n| \ge 2^n) \ge \frac{1}{2} \not\to 0.$$
Vậy dãy ở câu d) <b>không</b> tuân theo luật yếu số lớn.`
          }
        ],
        finalAnswer: R`a), b), c) <b>Có</b> tuân theo luật yếu số lớn; &nbsp; d) <b>Không</b> tuân theo luật yếu số lớn.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.4",
      exercise: {
        id: "bt-3-33",
        source: "Bài tập 33 – Chương 3 (tr. 227)",
        title: "Dãy phân phối chuẩn X_n ~ N(0, 1/n) — Hội tụ P và h.c.c.",
        statement: R`Cho dãy biến ngẫu nhiên $X_n$ có phân phối chuẩn $X_n \sim N\!\left(0,\ \dfrac{1}{n}\right)$.<br>a) Chứng minh rằng $X_n \xrightarrow{P} 0$.<br>b) Dãy $(X_n)$ có hội tụ hầu chắc chắn hay không? Giải thích.`,
        hint: R`Câu a) dùng Chebyshev. Câu b) chú ý không được dùng chặn lỏng $\frac{1}{n\varepsilon^2}$ rồi kết luận phân kỳ; phải xét trực tiếp đuôi phân phối chuẩn $P(|X_n| \ge \varepsilon) \le 2e^{-n\varepsilon^2/2}$!`,
        solutionSteps: [
          {
            title: "a) Chứng minh X_n hội tụ theo xác suất về 0",
            body: R`Ta có $E(X_n) = 0$ và $D(X_n) = \dfrac{1}{n}$. Với mọi $\varepsilon > 0$, theo bất đẳng thức Chebyshev:
$$P(|X_n - 0| \ge \varepsilon) \le \frac{D(X_n)}{\varepsilon^2} = \frac{1}{n\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Vậy $X_n \xrightarrow{P} 0$.`
          },
          {
            title: "b) Kiểm tra hội tụ hầu chắc chắn (h.c.c.)",
            body: R`Chuẩn hóa $Z_n = \sqrt{n}\,X_n \sim N(0, 1)$. Với mọi $\varepsilon > 0$:
$$P(|X_n| \ge \varepsilon) = P(|Z_n| \ge \varepsilon\sqrt{n}) = 2\big(1 - \Phi(\varepsilon\sqrt{n})\big).$$
Áp dụng bất đẳng thức đuôi chuẩn (Chernoff bound: $P(Z \ge t) \le e^{-t^2/2}$ với $t \ge 0$), ta có:
$$P(|X_n| \ge \varepsilon) \le 2\exp\!\left(-\frac{n\varepsilon^2}{2}\right).$$
Do $r = e^{-\varepsilon^2/2} \in (0, 1)$ nên chuỗi cấp số nhân hội tụ:
$$\sum_{n=1}^{\infty} P(|X_n| \ge \varepsilon) \le 2\sum_{n=1}^{\infty} \left(e^{-\varepsilon^2/2}\right)^n = \frac{2e^{-\varepsilon^2/2}}{1 - e^{-\varepsilon^2/2}} < \infty \quad \forall \varepsilon > 0.$$
Theo bổ đề Borel–Cantelli thứ nhất (không đòi hỏi tính độc lập của các $X_n$), ta kết luận <b>có</b> $X_n \xrightarrow{\text{h.c.c.}} 0$.`
          }
        ],
        finalAnswer: R`a) $X_n \xrightarrow{P} 0$; &nbsp; b) <b>Có</b> hội tụ hầu chắc chắn về $0$ (nhờ đuôi chuẩn giảm theo $e^{-n\varepsilon^2/2}$ khả tổng).`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.4",
      exercise: {
        id: "bt-3-34",
        source: "Bài tập 34 – Chương 3 (tr. 228)",
        title: "Phát biểu Luật yếu, Luật mạnh số lớn & Minh họa gieo xúc xắc",
        statement: R`Cho dãy biến ngẫu nhiên $X_n$ độc lập, có cùng kỳ vọng $E(X_n) = \mu$ và phương sai $D(X_n) = \sigma^2 < \infty$. Đặt $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$ (trong đề ký hiệu là $X_n$).<br>a) Phát biểu luật yếu số lớn dưới dạng hội tụ theo xác suất cho $\overline{X}_n$.<br>b) Phát biểu luật mạnh số lớn tương ứng.<br>c) Với $X_i$ là điểm số thu được khi gieo một con xúc xắc cân đối, hãy minh họa luật yếu số lớn.`,
        hint: R`Với xúc xắc cân đối $6$ mặt $\{1,2,3,4,5,6\}$, tính $\mu = 3{,}5$ và $\sigma^2 = \dfrac{35}{12}$, sau đó chặn $P(|\overline{X}_n - 3{,}5| \ge \varepsilon)$ bằng Chebyshev.`,
        solutionSteps: [
          {
            title: "a) Luật yếu số lớn & b) Luật mạnh số lớn",
            body: R`a) <b>Luật yếu số lớn (Chebyshev):</b> Với mọi $\varepsilon > 0$, trung bình mẫu $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$ hội tụ theo xác suất về $\mu$:
$$\lim_{n\to\infty} P\!\left(\left|\overline{X}_n - \mu\right| \ge \varepsilon\right) = 0 \quad \Longleftrightarrow \quad \overline{X}_n \xrightarrow{P} \mu.$$
(Chứng minh nhanh: $E(\overline{X}_n) = \mu$, $D(\overline{X}_n) = \dfrac{\sigma^2}{n} \implies P(|\overline{X}_n - \mu| \ge \varepsilon) \le \dfrac{\sigma^2}{n\varepsilon^2} \to 0$.)<br>
b) <b>Luật mạnh số lớn (Kolmogorov):</b> Nếu $(X_i)$ độc lập, cùng phân phối với $E|X_1| < \infty$ (hoặc ở đây $D(X_i) = \sigma^2 < \infty$ nên $\sum \frac{D(X_i)}{i^2} < \infty$) thì $\overline{X}_n$ hội tụ hầu chắc chắn về $\mu$:
$$P\!\left(\lim_{n\to\infty} \overline{X}_n = \mu\right) = 1 \quad \Longleftrightarrow \quad \overline{X}_n \xrightarrow{\text{h.c.c.}} \mu.$$`
          },
          {
            title: "c) Minh họa với phép gieo xúc xắc cân đối",
            body: R`Mỗi $X_i \in \{1, 2, 3, 4, 5, 6\}$ với xác suất $\dfrac{1}{6}$ có:
$$\mu = E(X_i) = \frac{1+2+3+4+5+6}{6} = \frac{7}{2} = 3{,}5,$$
$$E(X_i^2) = \frac{1+4+9+16+25+36}{6} = \frac{91}{6} \implies \sigma^2 = D(X_i) = \frac{91}{6} - \frac{49}{4} = \frac{35}{12} \approx 2{,}9167.$$
Khi gieo $n$ lần độc lập, theo bất đẳng thức Chebyshev với $\varepsilon = 0{,}1$:
$$P\!\left(\left|\overline{X}_n - 3{,}5\right| < 0{,}1\right) \ge 1 - \frac{35}{12\,n\,(0{,}1)^2} = 1 - \frac{3500}{12n}.$$
Chẳng hạn, khi $n = 10\,000$, xác suất để điểm trung bình rơi vào $(3{,}4;\ 3{,}6)$ ít nhất là $1 - \frac{3500}{120\,000} \approx 0{,}9708$; khi $n \to \infty$, trung bình điểm $\overline{X}_n \xrightarrow{P} 3{,}5$.`
          }
        ],
        finalAnswer: R`a) $\overline{X}_n \xrightarrow{P} \mu$; &nbsp; b) $\overline{X}_n \xrightarrow{\text{h.c.c.}} \mu$; &nbsp; c) Với xúc xắc cân đối, $\mu = 3{,}5$, $\sigma^2 = \frac{35}{12}$ và $\overline{X}_n \xrightarrow{P} 3{,}5$.`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.4",
      exercise: {
        id: "bt-3-35",
        source: "Bài tập 35 – Chương 3 (tr. 228)",
        title: "Kiểm tra Luật yếu số lớn khi D(X_i) = 1/i",
        statement: R`Giả sử $X_1, X_2, \dots$ là các biến ngẫu nhiên độc lập, $E(X_i) = 0$ và $D(X_i) = \dfrac{1}{i}$. Hỏi dãy $(X_n)$ có tuân theo luật yếu số lớn hay không?`,
        hint: R`Kiểm tra $\dfrac{1}{n^2}\sum_{i=1}^n D(X_i) = \dfrac{1}{n^2}\sum_{i=1}^n \dfrac{1}{i} \to 0$ rồi dùng bất đẳng thức Chebyshev cho $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$.`,
        solutionSteps: [
          {
            title: "Bước 1: Tính kỳ vọng và phương sai của trung bình mẫu",
            body: R`Đặt $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$. Vì $E(X_i) = 0$ và các $X_i$ độc lập:<br>
$$E(\overline{X}_n) = 0, \qquad D(\overline{X}_n) = \frac{1}{n^2}\sum_{i=1}^n D(X_i) = \frac{1}{n^2}\sum_{i=1}^n \frac{1}{i}.$$
Vì $\dfrac{1}{i} \le 1$ với mọi $i \ge 1$ (hoặc $\sum_{i=1}^n \frac{1}{i} \le 1 + \ln n$), ta có:
$$D(\overline{X}_n) \le \frac{1}{n^2}\cdot n = \frac{1}{n} \xrightarrow{n\to\infty} 0.$$`
          },
          {
            title: "Bước 2: Áp dụng bất đẳng thức Chebyshev",
            body: R`Với mọi $\varepsilon > 0$, theo bất đẳng thức Chebyshev:
$$P\big(|\overline{X}_n - 0| \ge \varepsilon\big) \le \frac{D(\overline{X}_n)}{\varepsilon^2} \le \frac{1}{n\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Vậy $\overline{X}_n \xrightarrow{P} 0$, tức là dãy $(X_n)$ <b>có tuân theo</b> luật yếu số lớn.`
          }
        ],
        finalAnswer: R`<b>Có</b> tuân theo luật yếu số lớn ($\overline{X}_n \xrightarrow{P} 0$).`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.4",
      exercise: {
        id: "bt-3-36",
        source: "Bài tập 36 – Chương 3 (tr. 228)",
        title: "Hội tụ theo xác suất và hầu chắc chắn của trung bình mẫu S_n",
        statement: R`Cho dãy $(X_n)$ độc lập, $E(X_i) = 0,\ D(X_i) = 1$ với mọi $i$. Xét dãy $S_n = \dfrac{1}{n}\sum_{i=1}^n X_i$.<br>a) Dãy $(S_n)$ có hội tụ theo xác suất không?<br>b) Nếu thêm điều kiện $E|X_i|^3 < \infty$, $(S_n)$ có hội tụ hầu chắc chắn không?`,
        hint: R`Câu a) dùng Chebyshev. Câu b) kiểm tra tiêu chuẩn Kolmogorov cho các biến độc lập: $\sum_{i=1}^\infty \dfrac{D(X_i)}{i^2} < \infty$.`,
        solutionSteps: [
          {
            title: "a) Kiểm tra hội tụ theo xác suất",
            body: R`Ta có $E(S_n) = 0$ và do các $X_i$ độc lập:
$$D(S_n) = \frac{1}{n^2}\sum_{i=1}^n D(X_i) = \frac{n}{n^2} = \frac{1}{n}.$$
Với mọi $\varepsilon > 0$, theo bất đẳng thức Chebyshev:
$$P(|S_n - 0| \ge \varepsilon) \le \frac{D(S_n)}{\varepsilon^2} = \frac{1}{n\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Vậy $S_n \xrightarrow{P} 0$ (dãy $(S_n)$ <b>có</b> hội tụ theo xác suất về $0$).`
          },
          {
            title: "b) Kiểm tra hội tụ hầu chắc chắn",
            body: R`Vì $(X_i)$ độc lập, $E(X_i) = 0$ và phương sai thỏa mãn điều kiện Kolmogorov:
$$\sum_{i=1}^{\infty} \frac{D(X_i)}{i^2} = \sum_{i=1}^{\infty} \frac{1}{i^2} = \frac{\pi^2}{6} < \infty,$$
nên theo Định lý Luật mạnh số lớn của Kolmogorov (dạng tổng quát cho biến độc lập), ta luôn có $S_n \xrightarrow{\text{h.c.c.}} 0$.<br>
<em>Nhận xét thêm:</em> Điều kiện $E|X_i|^3 < \infty$ (nếu bị chặn đều $\sup_i E|X_i|^3 = M < \infty$) còn cho phép đánh giá trực tiếp $E|S_n|^3 = O(n^{-3/2})$ qua bất đẳng thức Marcinkiewicz–Zygmund rồi suy ra $P(|S_n|\ge \varepsilon) \le \frac{E|S_n|^3}{\varepsilon^3} = O(n^{-3/2})$ khả tổng theo Borel–Cantelli. Vậy trong mọi trường hợp, $(S_n)$ <b>có</b> hội tụ hầu chắc chắn về $0$.`
          }
        ],
        finalAnswer: R`a) <b>Có</b> ($S_n \xrightarrow{P} 0$); &nbsp; b) <b>Có</b> ($S_n \xrightarrow{\text{h.c.c.}} 0$).`
      }
    },
    {
      chapterId: 3,
      problemTypeId: "3.4",
      exercise: {
        id: "bt-3-37",
        source: "Bài tập 37 – Chương 3 (tr. 228)",
        title: "Luật yếu số lớn Bernoulli — Cơ sở lý thuyết của tần suất thực nghiệm",
        statement: R`Cho $X_1, X_2, \dots$ là các biến ngẫu nhiên độc lập có cùng phân phối $\text{Bernoulli}(p)$, với $0 < p < 1$. Đặt $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$ (trong đề ký hiệu là $X_n$).<br>a) Chứng minh rằng $\overline{X}_n \xrightarrow{P} p$.<br>b) Dựa vào kết quả trên, giải thích ý nghĩa thực tế của luật yếu số lớn.`,
        hint: R`Với $X_i \sim \text{Bernoulli}(p)$, ta có $E(X_i) = p$ và $D(X_i) = p(1-p)$.`,
        solutionSteps: [
          {
            title: "a) Chứng minh bằng bất đẳng thức Chebyshev",
            body: R`Mỗi $X_i \sim \text{Bernoulli}(p)$ có $E(X_i) = p$ và $D(X_i) = p(1-p)$.<br>
Do các $X_i$ độc lập:
$$E(\overline{X}_n) = \frac{1}{n}\sum_{i=1}^n p = p, \qquad D(\overline{X}_n) = \frac{1}{n^2}\sum_{i=1}^n p(1-p) = \frac{p(1-p)}{n}.$$
Với mọi $\varepsilon > 0$, theo bất đẳng thức Chebyshev:
$$P\big(|\overline{X}_n - p| \ge \varepsilon\big) \le \frac{D(\overline{X}_n)}{\varepsilon^2} = \frac{p(1-p)}{n\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Suy ra $\overline{X}_n \xrightarrow{P} p$ (Định lý Bernoulli).`
          },
          {
            title: "b) Ý nghĩa thực tế của luật yếu số lớn",
            body: R`Ở đây $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$ chính là <b>tần suất thực nghiệm</b> $f_n$ xuất hiện biến cố trong $n$ phép thử độc lập. Kết quả $\overline{X}_n \xrightarrow{P} p$ khẳng định rằng khi lặp lại phép thử đủ nhiều lần ($n$ lớn), tần suất thực nghiệm ổn định và tập trung sát quanh xác suất lý thuyết $p$ với xác suất gần bằng $1$. Đây là cơ sở toán học để dùng tần suất mẫu ước lượng xác suất chưa biết trong thực tế (tung đồng xu, khảo sát ý kiến, kiểm tra tỷ lệ phế phẩm...).`
          }
        ],
        finalAnswer: R`a) $\overline{X}_n \xrightarrow{P} p$ do $D(\overline{X}_n) = \frac{p(1-p)}{n} \to 0$; &nbsp; b) Giải thích tính ổn định của tần suất thực nghiệm quanh xác suất $p$ khi $n$ lớn.`
      }
    },

    // ==================== DẠNG 3.5 ====================
    {
      chapterId: 3,
      problemTypeId: "3.5",
      exercise: {
        id: "bt-3-38",
        source: "Bài tập 38 – Chương 3 (tr. 228)",
        title: "Trung bình mẫu của biến đối xứng lệch Y_k ∈ {−1, 1} — Luật số lớn & CLT",
        statement: R`Cho dãy $X_n$ xác định bởi $X_n = \dfrac{1}{n}\sum_{k=1}^n Y_k$, trong đó $Y_k$ độc lập và có cùng phân phối với $P(Y_k = 1) = 0{,}6$, $P(Y_k = -1) = 0{,}4$.<br>a) Tính $E(Y_k)$ và $D(Y_k)$.<br>b) Chứng minh rằng $X_n \xrightarrow{P} E(Y_k)$.<br>c) Dự đoán xem $X_n$ có hội tụ hầu chắc chắn không?`,
        hint: R`Tính $\mu = E(Y_k) = 0{,}2$, $\sigma^2 = D(Y_k) = 0{,}96$. Dùng Chebyshev cho câu b), dùng Luật mạnh số lớn Kolmogorov cho câu c) và liên hệ CLT cho phân phối tiệm cận của $X_n$.`,
        solutionSteps: [
          {
            title: "a) Tính E(Y_k) và D(Y_k)",
            body: R`$$E(Y_k) = 1\cdot 0{,}6 + (-1)\cdot 0{,}4 = 0{,}6 - 0{,}4 = 0{,}2.$$
$$E(Y_k^2) = 1^2\cdot 0{,}6 + (-1)^2\cdot 0{,}4 = 1 \implies D(Y_k) = E(Y_k^2) - \big(E(Y_k)\big)^2 = 1 - (0{,}2)^2 = 0{,}96.$$`
          },
          {
            title: "b) Chứng minh X_n hội tụ theo xác suất về E(Y_k)",
            body: R`Vì $Y_1, \dots, Y_n$ độc lập cùng phân phối nên:
$$E(X_n) = 0{,}2, \qquad D(X_n) = \frac{1}{n^2}\sum_{k=1}^n D(Y_k) = \frac{0{,}96}{n}.$$
Với mọi $\varepsilon > 0$, theo bất đẳng thức Chebyshev:
$$P\big(|X_n - 0{,}2| \ge \varepsilon\big) \le \frac{D(X_n)}{\varepsilon^2} = \frac{0{,}96}{n\varepsilon^2} \xrightarrow{n\to\infty} 0 \implies X_n \xrightarrow{P} E(Y_k) = 0{,}2.$$`
          },
          {
            title: "c) Hội tụ hầu chắc chắn & Liên hệ Định lý giới hạn trung tâm (CLT)",
            body: R`- Vì các $Y_k$ độc lập, cùng phân phối (i.i.d.) và $E|Y_k| = 1 < \infty$, theo <b>Luật mạnh số lớn của Kolmogorov</b>, dãy $X_n$ <b>có</b> hội tụ hầu chắc chắn về kỳ vọng: $X_n \xrightarrow{\text{h.c.c.}} 0{,}2$.<br>
- <em>Mở rộng theo CLT:</em> Do $D(Y_k) = 0{,}96 \in (0, \infty)$, với $n$ lớn ta còn có xấp xỉ phân phối chuẩn $\dfrac{X_n - 0{,}2}{\sqrt{0{,}96/n}} \xrightarrow{d} N(0, 1)$, tức $X_n \approx N\!\left(0{,}2;\ \dfrac{0{,}96}{n}\right)$.`
          }
        ],
        finalAnswer: R`a) $E(Y_k) = 0{,}2$, $D(Y_k) = 0{,}96$; &nbsp; b) $X_n \xrightarrow{P} 0{,}2$; &nbsp; c) <b>Có</b> hội tụ hầu chắc chắn về $0{,}2$ (theo Kolmogorov SLLN).`
      }
    }
  );
})();
