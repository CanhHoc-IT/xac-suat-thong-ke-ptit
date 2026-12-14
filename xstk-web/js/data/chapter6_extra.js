window.XSTK_EXTRA_EXERCISES = window.XSTK_EXTRA_EXERCISES || [];

(function () {
  const R = String.raw;

  window.XSTK_EXTRA_EXERCISES.push(
    {
      chapterId: 6,
      problemTypeId: "6.2",
      exercise: {
        id: "bt-6-5",
        source: "Bài tập 5 – Chương 6 (tr. 385–386)",
        title: "Chi phí chăm sóc khách hàng và Doanh thu (6 tháng)",
        statement: R`Bảng số liệu thu được của một công ty về chi phí dành cho hoạt động chăm sóc khách hàng $X$ và doanh thu $Y$ trong $6$ tháng (đơn vị: triệu đồng):<br><table class="data-table center"><tr><th>$X$ (Chăm sóc KH, triệu)</th><td>8</td><td>9</td><td>7</td><td>10</td><td>9</td><td>11</td></tr><tr><th>$Y$ (Doanh thu, triệu)</th><td>600</td><td>700</td><td>500</td><td>900</td><td>800</td><td>1100</td></tr></table>1. Tính hệ số tương quan mẫu $r$ giữa $X$ và $Y$.<br>2. Xác định phương trình hồi quy tuyến tính thực nghiệm của $Y$ theo $X$.<br>3. Nếu chi phí chăm sóc khách hàng của một tháng là $X = 10{,}5$ triệu đồng, hãy dự đoán doanh thu $Y$ của tháng đó.`,
        hint: R`Với $n = 6$, tính $\sum x_i = 54$, $\sum y_i = 4600$, $\sum x_i^2 = 496$, $\sum y_i^2 = 3\,760\,000$, $\sum x_i y_i = 42\,900$.`,
        solutionSteps: [
          {
            title: "Bước 1: Tính các tổng và đặc trưng mẫu",
            body: R`Với $n = 6$:
$$\sum_{i=1}^6 x_i = 54 \implies \overline{x} = 9, \qquad \sum_{i=1}^6 y_i = 4\,600 \implies \overline{y} = \frac{2300}{3} \approx 766{,}6667.$$
$$\sum_{i=1}^6 x_i^2 = 496 \implies \hat{s}_x^2 = \frac{496}{6} - 9^2 = \frac{5}{3} \approx 1{,}6667.$$
$$\sum_{i=1}^6 y_i^2 = 3\,760\,000 \implies \hat{s}_y^2 = \frac{3\,760\,000}{6} - \left(\frac{2300}{3}\right)^2 = \frac{350\,000}{9} \approx 38\,888{,}8889.$$
$$\sum_{i=1}^6 x_i y_i = 42\,900 \implies \overline{xy} - \overline{x}\,\overline{y} = \frac{42\,900}{6} - 9\cdot\frac{2300}{3} = 7\,150 - 6\,900 = 250.$$`
          },
          {
            title: "Bước 2: Hệ số tương quan mẫu r & Phương trình hồi quy",
            body: R`$$r = \frac{250}{\sqrt{\frac{5}{3}\cdot\frac{350\,000}{9}}} = \frac{250}{\sqrt{64\,814{,}8148}} \approx 0{,}9820.$$
Hệ số hồi quy:
$$a = \frac{250}{5/3} = 150, \qquad b = \frac{2300}{3} - 150\cdot 9 = -\frac{1750}{3} \approx -583{,}3333.$$
Phương trình hồi quy tuyến tính của $Y$ theo $X$: $\hat{y} = 150x - 583{,}3333$.`
          },
          {
            title: "Bước 3: Dự báo tại X = 10,5 triệu đồng",
            body: R`$$\hat{y}(10{,}5) = 150\cdot 10{,}5 - \frac{1750}{3} = 1575 - 583{,}3333 = \frac{2975}{3} \approx 991{,}67\text{ triệu đồng}.$$`
          }
        ],
        finalAnswer: R`1) $r \approx 0{,}9820$; &nbsp; 2) $\hat{y} = 150x - 583{,}3333$; &nbsp; 3) $\hat{y}(10{,}5) \approx 991{,}67$ triệu đồng.`
      }
    },
    {
      chapterId: 6,
      problemTypeId: "6.3",
      exercise: {
        id: "bt-6-9",
        source: "Bài tập 9 – Chương 6 (tr. 387)",
        title: "Bảng tương quan 2 chiều 4×4 (Chi quảng cáo X – Doanh thu Y)",
        statement: R`Cho bảng số liệu nhóm ($X$ là mức chi quảng cáo hằng tháng, $Y$ là doanh thu thu được; các ô chứa tần suất xuất hiện $n_{ij}$):<br><table class="data-table center"><tr><th>$Y \backslash X$</th><th>50</th><th>60</th><th>70</th><th>80</th></tr><tr><td><b>400</b></td><td>6</td><td>4</td><td>2</td><td>0</td></tr><tr><td><b>450</b></td><td>5</td><td>8</td><td>7</td><td>3</td></tr><tr><td><b>500</b></td><td>2</td><td>7</td><td>9</td><td>5</td></tr><tr><td><b>550</b></td><td>0</td><td>1</td><td>8</td><td>10</td></tr></table>1. Tính hệ số tương quan mẫu $r$ giữa $X$ và $Y$ dựa trên dữ liệu nhóm.<br>2. Xác định phương trình hồi quy tuyến tính thực nghiệm của $Y$ theo $X$.`,
        hint: R`Cộng tổng tần số theo hàng và cột được tổng cỡ mẫu $n = 77$: tần số biên của $X$ là $(13,\ 20,\ 26,\ 18)$, của $Y$ là $(12,\ 23,\ 23,\ 19)$.`,
        solutionSteps: [
          {
            title: "Bước 1: Phân phối biên & Các tổng có trọng số",
            body: R`Tổng số quan sát: $n = \sum n_{ij} = 12 + 23 + 23 + 19 = 77$.<br>- Biên của $X$ ($50, 60, 70, 80$ với tần số $13, 20, 26, 18$):
$$\sum n_{ij}x_j = 5\,110 \implies \overline{x} = \frac{5\,110}{77} \approx 66{,}3636, \qquad \sum n_{ij}x_j^2 = 347\,100 \implies \hat{s}_x^2 = \frac{347\,100}{77} - \overline{x}^2 \approx 103{,}6600.$$
- Biên của $Y$ ($400, 450, 500, 550$ với tần số $12, 23, 23, 19$):
$$\sum n_{ij}y_i = 37\,100 \implies \overline{y} = \frac{37\,100}{77} \approx 481{,}8182, \qquad \sum n_{ij}y_i^2 = 18\,075\,000 \implies \hat{s}_y^2 = \frac{18\,075\,000}{77} - \overline{y}^2 \approx 2\,591{,}4994.$$`
          },
          {
            title: "Bước 2: Tổng tích chéo & Hệ số tương quan r",
            body: R`Tính $\sum n_{ij} x_j y_i$ theo từng hàng:<br>- Hàng $Y=400$: $400(6\cdot 50 + 4\cdot 60 + 2\cdot 70) = 400\cdot 680 = 272\,000$.<br>- Hàng $Y=450$: $450(5\cdot 50 + 8\cdot 60 + 7\cdot 70 + 3\cdot 80) = 450\cdot 1\,460 = 657\,000$.<br>- Hàng $Y=500$: $500(2\cdot 50 + 7\cdot 60 + 9\cdot 70 + 5\cdot 80) = 500\cdot 1\,550 = 775\,000$.<br>- Hàng $Y=550$: $550(1\cdot 60 + 8\cdot 70 + 10\cdot 80) = 550\cdot 1\,420 = 781\,000$.<br>Tổng $\sum n_{ij} x_j y_i = 2\,485\,000 \implies \overline{xy} - \overline{x}\,\overline{y} = \dfrac{2\,485\,000}{77} - 66{,}3636\cdot 481{,}8182 \approx 297{,}5207$.<br>$$r = \frac{297{,}5207}{\sqrt{103{,}6600 \cdot 2\,591{,}4994}} \approx 0{,}5740.$$`
          },
          {
            title: "Bước 3: Phương trình hồi quy tuyến tính Y theo X",
            body: R`$$a = \frac{297{,}5207}{103{,}6600} \approx 2{,}8702, \qquad b = 481{,}8182 - 2{,}87016 \cdot 66{,}3636 \approx 291{,}3440.$$
Vậy đường hồi quy thực nghiệm là $\hat{y} = 2{,}8702x + 291{,}3440$.`
          }
        ],
        finalAnswer: R`1) $r \approx 0{,}5740$; &nbsp; 2) $\hat{y} = 2{,}8702x + 291{,}3440$.`
      }
    }
  );
})();
