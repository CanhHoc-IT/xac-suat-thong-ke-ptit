# GIẢI CHI TIẾT TOÀN BỘ BÀI TẬP XÁC SUẤT & THỐNG KÊ (256/256 BÀI)

> **Nguồn giáo trình:** *Lý thuyết Xác suất và Thống kê* — Thầy **Nguyễn Văn Hưng** (PTIT HCM, 2025)  
> **Phạm vi:** Đầy đủ **256 bài tập** cuối chương/mục (Ch1: 55, Ch2: 55, Ch3: 40 + 1 ví dụ CLT, Ch4: 28, Ch5: 69, Ch6: 9 — tổng 257 mục bài giải) chia theo **30 dạng bài**, toàn bộ đã kiểm chứng tính toán bằng Python và chuẩn hóa ký hiệu LaTeX.

## Mục lục nhanh
- [Chương 1. Các khái niệm cơ bản về xác suất](#chương-1-các-khái-niệm-cơ-bản-về-xác-suất) (5 dạng bài, 55 bài)
- [Chương 2. Biến ngẫu nhiên và hàm phân phối](#chương-2-biến-ngẫu-nhiên-và-hàm-phân-phối) (6 dạng bài, 55 bài)
- [Chương 3. Véc tơ ngẫu nhiên và luật số lớn](#chương-3-véc-tơ-ngẫu-nhiên-và-luật-số-lớn) (5 dạng bài, 41 bài)
- [Chương 4. Lý thuyết chọn mẫu và ước lượng tham số](#chương-4-lý-thuyết-chọn-mẫu-và-ước-lượng-tham-số) (5 dạng bài, 28 bài)
- [Chương 5. Kiểm định giả thiết thống kê](#chương-5-kiểm-định-giả-thiết-thống-kê) (6 dạng bài, 69 bài)
- [Chương 6. Tương quan và hồi quy tuyến tính](#chương-6-tương-quan-và-hồi-quy-tuyến-tính) (3 dạng bài, 9 bài)

---

## Chương 1. Các khái niệm cơ bản về xác suất
*Phạm vi giáo trình: Trang 3–55 (PDF 6–58)*

### Dạng 1.1: Giải tích tổ hợp & Xác suất cổ điển (📘 Cơ bản)

- **Dấu hiệu nhận biết:** Đề bài cho tập hợp hữu hạn (hộp bi, bộ bài, xúc xắc, thang máy, chia nhóm) và yêu cầu chọn ngẫu nhiên, các kết cục đồng khả năng.
- **Lưu ý bẫy hay sai:** Bài thang máy khách sạn 10 tầng xuất phát từ tầng 1: có 9 tầng đích (tầng 2 đến 10), không tính tầng 1 (hoặc phải nêu rõ quy ước). | Chọn 'cùng lúc' dùng tổ hợp C_n^k, chọn 'lần lượt có xét thứ tự' dùng chỉnh hợp A_n^k hoặc quy tắc nhân.

#### Bài tập 1 – Chương 1 (tr. 42) — Gieo đồng thời hai con xúc xắc

**Đề bài:**

Gieo đồng thời hai con xúc xắc cân đối đồng chất. Tính xác suất để:  
a) Tổng số nốt xuất hiện trên hai con là $7$.  
b) Tổng số nốt xuất hiện trên hai con là $8$.

> **Gợi ý:** Không gian mẫu có $|\Omega| = 6 \times 6 = 36$ cặp $(i, j)$ với $1 \le i, j \le 6$. Liệt kê các cặp có tổng bằng $7$ và $8$.

**Lời giải chi tiết:**

- **Bước 1: Không gian mẫu:**

Mỗi lần gieo hai con xúc xắc cho một cặp có thứ tự $(i, j)$ với $i, j \in \{1,2,3,4,5,6\}$, suy ra $|\Omega| = 6 \cdot 6 = 36$.

- **Bước 2: Câu a) Tổng bằng 7:**

Gọi $A$ là biến cố tổng số nốt bằng $7$: $A = \{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\}$, có $|A| = 6$. Vậy $P(A) = \dfrac{6}{36} = \dfrac{1}{6}$.

- **Bước 3: Câu b) Tổng bằng 8:**

Gọi $B$ là biến cố tổng số nốt bằng $8$: $B = \{(2,6),(3,5),(4,4),(5,3),(6,2)\}$, có $|B| = 5$. Vậy $P(B) = \dfrac{5}{36}$.

**Đáp số:** a) $P(A) = \dfrac{1}{6} \approx 0{,}1667$;   b) $P(B) = \dfrac{5}{36} \approx 0{,}1389$.

#### Bài tập 2 – Chương 1 (tr. 42) — Chọn 6 khách thuê phòng đơn (Nam & Nữ)

**Đề bài:**

Một khách sạn có $6$ phòng đơn. Có $10$ khách đến thuê phòng, trong đó có $6$ nam và $4$ nữ. Người quản lý chọn ngẫu nhiên $6$ người. Tính xác suất để:  
a) Cả $6$ người đều là nam.  
b) Có $4$ nam và $2$ nữ.  
c) Có ít nhất $2$ nữ.

> **Gợi ý:** Không gian mẫu có $|\Omega| = C_{10}^6 = 210$. Với câu c), dùng biến cố đối: ít hơn $2$ nữ ($0$ nữ hoặc $1$ nữ), hoặc cộng trực tiếp các trường hợp $2, 3, 4$ nữ.

**Lời giải chi tiết:**

- **Bước 1: Không gian mẫu:**

Chọn ngẫu nhiên $6$ người trong $10$ người không phân biệt thứ tự nên số phần tử không gian mẫu là:
$$|\Omega| = C_{10}^6 = 210.$$

- **Bước 2: Câu a) Cả 6 người đều là nam:**

Gọi $A$ là biến cố chọn được $6$ nam ($0$ nữ): $|A| = C_6^6 \cdot C_4^0 = 1$.
$$P(A) = \frac{1}{210} \approx 0{,}0048.$$

- **Bước 3: Câu b) Có 4 nam và 2 nữ:**

Gọi $B$ là biến cố chọn được $4$ nam và $2$ nữ: $|B| = C_6^4 \cdot C_4^2 = 15 \cdot 6 = 90$.
$$P(B) = \frac{90}{210} = \frac{3}{7} \approx 0{,}4286.$$

- **Bước 4: Câu c) Có ít nhất 2 nữ:**

Gọi $C$ là biến cố có ít nhất $2$ nữ. Biến cố đối $\overline{C}$ là có $0$ nữ hoặc $1$ nữ:
$$|\overline{C}| = C_6^6 C_4^0 + C_6^5 C_4^1 = 1 + 6 \cdot 4 = 25.$$
Suy ra $|C| = 210 - 25 = 185$, và:
$$P(C) = 1 - \frac{25}{210} = \frac{185}{210} = \frac{37}{42} \approx 0{,}8810.$$

**Đáp số:** a) $\dfrac{1}{210} \approx 0{,}0048$;   b) $\dfrac{3}{7} \approx 0{,}4286$;   c) $\dfrac{37}{42} \approx 0{,}8810$.

#### Bài tập 3 – Chương 1 (tr. 42) — Chọn quả cầu đủ 3 màu

**Đề bài:**

Một chiếc hộp đựng $6$ quả cầu trắng, $4$ cầu đỏ và $2$ quả cầu đen. Chọn ngẫu nhiên $6$ quả cầu. Tìm xác suất để chọn được $3$ quả trắng, $2$ quả đỏ và $1$ quả đen.

> **Gợi ý:** Tổng số cầu là $12$. Dùng tổ hợp $C_{12}^6$ cho không gian mẫu và quy tắc nhân cho từng màu.

**Lời giải chi tiết:**

- **Bước 1: Số phần tử không gian mẫu:**

Hộp có $6+4+2 = 12$ quả cầu. Chọn ngẫu nhiên $6$ quả không phân biệt thứ tự nên $|\Omega| = C_{12}^6 = 924$.

- **Bước 2: Số kết quả thuận lợi:**

Chọn $3$ trắng từ $6$ trắng ($C_6^3 = 20$), $2$ đỏ từ $4$ đỏ ($C_4^2 = 6$), $1$ đen từ $2$ đen ($C_2^1 = 2$). Suy ra $|A| = C_6^3 \cdot C_4^2 \cdot C_2^1 = 20 \cdot 6 \cdot 2 = 240$.

- **Bước 3: Tính xác suất:**

$$P(A) = \frac{240}{924} = \frac{20}{77} \approx 0{,}2597.$$

**Đáp số:** $P(A) = \dfrac{20}{77} \approx 0{,}2597$.

#### Bài tập 4 – Chương 1 (tr. 42) — Chọn 10 tấm thẻ từ 30 tấm thẻ đánh số 1–30

**Đề bài:**

Có $30$ tấm thẻ đánh số từ $1$ đến $30$. Chọn ngẫu nhiên ra $10$ tấm thẻ. Tính xác suất để:  
a) Tất cả $10$ tấm thẻ đều mang số chẵn.  
b) Có đúng $5$ số chia hết cho $3$.  
c) Có $5$ tấm thẻ mang số lẻ, $5$ tấm thẻ mang số chẵn trong đó chỉ có $1$ số chia hết cho $10$.

> **Gợi ý:** Phân loại tập $\{1,\dots,30\}$: $15$ số chẵn, $15$ số lẻ; $10$ số chia hết cho $3$; $3$ số chia hết cho $10$ (là $\{10,20,30\}$, đều chẵn) và $12$ số chẵn không chia hết cho $10$.

**Lời giải chi tiết:**

- **Bước 1: Không gian mẫu & Phân loại các tập số:**

Chọn $10$ thẻ từ $30$ thẻ: $|\Omega| = C_{30}^{10} = 30\,045\,015$.  
Trong các số từ $1$ đến $30$:  
- Có $15$ số chẵn và $15$ số lẻ.  
- Có $10$ số chia hết cho $3$ ($\{3, 6, \dots, 30\}$) và $20$ số không chia hết cho $3$.  
- Có $3$ số chia hết cho $10$ ($\{10, 20, 30\}$, đều là số chẵn) và $15 - 3 = 12$ số chẵn không chia hết cho $10$.

- **Bước 2: Câu a) Tất cả 10 tấm đều chẵn:**

Chọn $10$ số chẵn trong $15$ số chẵn có $|A| = C_{15}^{10} = 3\,003$ cách:
$$P(A) = \frac{C_{15}^{10}}{C_{30}^{10}} = \frac{3\,003}{30\,045\,015} = \frac{1}{10\,005} \approx 0{,}00009995.$$

- **Bước 3: Câu b) Có đúng 5 số chia hết cho 3:**

Chọn $5$ số từ $10$ số chia hết cho $3$ và $5$ số từ $20$ số không chia hết cho $3$:
$$|B| = C_{10}^5 \cdot C_{20}^5 = 252 \cdot 15\,504 = 3\,907\,008.$$
$$P(B) = \frac{3\,907\,008}{30\,045\,015} = \frac{62\,016}{476\,905} \approx 0{,}1300.$$

- **Bước 4: Câu c) 5 lẻ, 5 chẵn (đúng 1 số chia hết cho 10):**

Chọn $5$ số lẻ ($C_{15}^5 = 3\,003$), $1$ số chia hết cho $10$ ($C_3^1 = 3$), và $4$ số chẵn không chia hết cho $10$ ($C_{12}^4 = 495$):
$$|C| = C_{15}^5 \cdot C_3^1 \cdot C_{12}^4 = 3\,003 \cdot 3 \cdot 495 = 4\,459\,455.$$
$$P(C) = \frac{4\,459\,455}{30\,045\,015} = \frac{99}{667} \approx 0{,}1484.$$

**Đáp số:** a) $\dfrac{1}{10\,005} \approx 1{,}00\cdot 10^{-4}$;   b) $\dfrac{62\,016}{476\,905} \approx 0{,}1300$;   c) $\dfrac{99}{667} \approx 0{,}1484$.

#### Bài tập 5 – Chương 1 (tr. 42) — Tích hai số trên hai tấm thẻ là số chẵn

**Đề bài:**

Một hòm có $9$ tấm thẻ đánh số từ $1$ đến $9$. Chọn ngẫu nhiên ra $2$ tấm thẻ. Tính xác suất để tích của hai số trên tấm thẻ là một số chẵn.

> **Gợi ý:** Tích $2$ số là số chẵn $\Leftrightarrow$ có ít nhất $1$ số chẵn $\Leftrightarrow$ biến cố đối của "cả $2$ số đều lẻ".

**Lời giải chi tiết:**

- **Bước 1: Không gian mẫu:**

Chọn $2$ thẻ từ $9$ thẻ có $|\Omega| = C_9^2 = 36$. Trong $\{1,\dots,9\}$ có $5$ số lẻ ($\{1,3,5,7,9\}$) và $4$ số chẵn ($\{2,4,6,8\}$).

- **Bước 2: Dùng biến cố đối:**

Gọi $A$ là biến cố tích hai số là số chẵn. Khi đó $\overline{A}$ là biến cố tích hai số là số lẻ, tức cả $2$ thẻ đều mang số lẻ: $|\overline{A}| = C_5^2 = 10$.
$$P(A) = 1 - P(\overline{A}) = 1 - \frac{10}{36} = \frac{26}{36} = \frac{13}{18} \approx 0{,}7222.$$

**Đáp số:** $P(A) = \dfrac{13}{18} \approx 0{,}7222$.

#### Bài tập 6 – Chương 1 (tr. 42) — Lấy mẫu 20 sản phẩm từ lô 100 sản phẩm

**Đề bài:**

Một lô hàng gồm $100$ sản phẩm, trong đó có $10$ phế phẩm. Lấy ngẫu nhiên ra $20$ sản phẩm. Tìm xác suất để trong $20$ sản phẩm lấy ra:  
a) Có $5$ phế phẩm.  
b) Bị cả $10$ phế phẩm.  
c) Có đúng $5$ chính phẩm.

> **Gợi ý:** Lô có $10$ phế phẩm và $90$ chính phẩm. Chú ý câu c): muốn có đúng $5$ chính phẩm trong $20$ sản phẩm lấy ra thì phải có $15$ phế phẩm — điều này có xảy ra được không?

**Lời giải chi tiết:**

- **Bước 1: Không gian mẫu:**

Lô hàng có $10$ phế phẩm và $90$ chính phẩm. Số cách chọn $20$ sản phẩm bất kỳ là $|\Omega| = C_{100}^{20}$.

- **Bước 2: Câu a) Có 5 phế phẩm & Câu b) Bị cả 10 phế phẩm:**

a) Có $5$ phế phẩm và $15$ chính phẩm:
$$P(A) = \frac{C_{10}^5 \cdot C_{90}^{15}}{C_{100}^{20}} \approx 0{,}021531.$$
b) Có cả $10$ phế phẩm và $10$ chính phẩm:
$$P(B) = \frac{C_{10}^{10} \cdot C_{90}^{10}}{C_{100}^{20}} = \frac{C_{90}^{10}}{C_{100}^{20}} \approx 1{,}0673 \cdot 10^{-8}.$$

- **Bước 3: Câu c) Có đúng 5 chính phẩm:**

Để $20$ sản phẩm lấy ra có đúng $5$ chính phẩm thì phải có $20 - 5 = 15$ phế phẩm. Tuy nhiên cả lô chỉ có tất cả $10$ phế phẩm (nên số chính phẩm lấy ra ít nhất là $20 - 10 = 10 > 5$). Do đó đây là biến cố không thể:
$$P(C) = 0.$$

**Đáp số:** a) $\dfrac{C_{10}^5 C_{90}^{15}}{C_{100}^{20}} \approx 0{,}0215$;   b) $\dfrac{C_{90}^{10}}{C_{100}^{20}} \approx 1{,}07\cdot 10^{-8}$;   c) $P(C) = 0$.

#### Bài tập 7 – Chương 1 (tr. 42) — Chọn nhóm 10 sinh viên có 4 nữ từ 70 sinh viên

**Đề bài:**

Lớp học môn xác suất gồm $70$ sinh viên trong đó có $25$ nữ. Chọn ngẫu nhiên ra một nhóm gồm $10$ sinh viên. Tìm xác suất để trong nhóm chọn ra có $4$ sinh viên nữ.

> **Gợi ý:** Lớp có $25$ nữ và $45$ nam. Chọn $4$ nữ từ $25$ nữ và $6$ nam từ $45$ nam.

**Lời giải chi tiết:**

- **Bước 1: Không gian mẫu và kết quả thuận lợi:**

Lớp có $25$ nữ và $70 - 25 = 45$ nam.  
- Số cách chọn $10$ sinh viên bất kỳ: $|\Omega| = C_{70}^{10}$.  
- Số cách chọn $4$ nữ và $6$ nam: $|A| = C_{25}^4 \cdot C_{45}^6$.

- **Bước 2: Tính xác suất:**

$$P(A) = \frac{C_{25}^4 \cdot C_{45}^6}{C_{70}^{10}} = \frac{12\,650 \cdot 8\,145\,060}{396\,704\,524\,216} \approx 0{,}259727.$$

**Đáp số:** $P(A) = \dfrac{C_{25}^4 C_{45}^6}{C_{70}^{10}} \approx 0{,}2597$.

#### Bài tập 8 – Chương 1 (tr. 42) — 12 hành khách lên ngẫu nhiên 3 toa tàu

**Đề bài:**

Đoàn tàu điện gồm $3$ toa tiến vào một sân ga, ở đó đang có $12$ hành khách chờ lên tàu. Giả sử các hành khách lên tàu một cách ngẫu nhiên và độc lập với nhau và mỗi toa còn ít nhất $12$ chỗ trống. Tìm khả năng xảy ra các tình huống sau:  
a) Toa I có $4$ người, toa II có $5$ người, $5$ người còn lại là toa III *(lưu ý đề gốc in nhầm $4+5+5=14 > 12$; xem giải thích trường hợp hợp lý $4, 5, 3$)*.  
b) Mỗi toa có $4$ người.  
c) Hai hành khách $A$ và $B$ cùng lên một toa.

> **Gợi ý:** Mỗi người trong $12$ hành khách có $3$ lựa chọn toa nên $|\Omega| = 3^{12}$. Số cách phân chia $12$ người vào $3$ toa với sĩ số $(k_1, k_2, k_3)$ là $\dfrac{12!}{k_1!k_2!k_3!}$.

**Lời giải chi tiết:**

- **Bước 1: Không gian mẫu:**

Mỗi hành khách trong $12$ người chọn ngẫu nhiên $1$ trong $3$ toa (mỗi toa đều đủ chỗ cho cả $12$ người), nên:
$$|\Omega| = 3^{12} = 531\,441.$$

- **Bước 2: Câu a) Lưu ý lỗi đánh máy đề gốc & Giải trường hợp hợp lý:**

*Nhận xét lỗi đề gốc:* Sách in "Toa I có $4$ người, toa II có $5$ người, $5$ người còn lại là toa III" nhưng tổng $4+5+5 = 14 \gt 12$ hành khách. Nếu giữ nguyên đúng số liệu $(4,5,5)$ cho $12$ khách thì biến cố bất khả thi ($P = 0$).  
Nếu hiểu theo ý "còn lại" thì toa III có $12 - 4 - 5 = 3$ người (cấu hình $4, 5, 3$). Khi đó số cách phân bổ là:
$$|A| = C_{12}^4 \cdot C_8^5 \cdot C_3^3 = \frac{12!}{4!\, 5!\, 3!} = 27\,720.$$
$$P(A) = \frac{27\,720}{3^{12}} = \frac{3\,080}{59\,049} \approx 0{,}0522.$$

- **Bước 3: Câu b) Mỗi toa có 4 người:**

Phân bổ đều $(4, 4, 4)$ người vào $3$ toa:
$$|B| = C_{12}^4 \cdot C_8^4 \cdot C_4^4 = \frac{12!}{(4!)^3} = 34\,650.$$
$$P(B) = \frac{34\,650}{3^{12}} = \frac{3\,850}{59\,049} \approx 0{,}0652.$$

- **Bước 4: Câu c) Hai hành khách A và B cùng lên một toa:**

Chọn $1$ toa trong $3$ toa cho cả $A$ và $B$ cùng lên ($3$ cách); $10$ hành khách còn lại mỗi người chọn tùy ý $1$ trong $3$ toa ($3^{10}$ cách):
$$|C| = 3 \cdot 3^{10} = 3^{11} \implies P(C) = \frac{3^{11}}{3^{12}} = \frac{1}{3} \approx 0{,}3333.$$

**Đáp số:** a) Đề gốc $4+5+5=14 > 12$ ($P=0$); với cấu hình hợp lý $(4,5,3)$: $\dfrac{3\,080}{59\,049} \approx 0{,}0522$;   b) $\dfrac{3\,850}{59\,049} \approx 0{,}0652$;   c) $\dfrac{1}{3} \approx 0{,}3333$.

#### Bài tập 9 – Chương 1 (tr. 42–43) — Thang máy khách sạn 10 tầng

**Đề bài:**

Thang máy của một khách sạn $10$ tầng xuất phát từ tầng $1$ với $5$ khách. Coi như mọi người chọn tầng một cách ngẫu nhiên và độc lập. Tìm khả năng xảy ra các tình huống sau:  
a) Tất cả cùng ra ở tầng $5$.  
b) Tất cả cùng ra ở một tầng.  
c) Mỗi người ra ở một tầng khác nhau.  
d) Hai người cùng ra một tầng, $3$ người kia ra $3$ tầng khác nhau (tức $5$ người ra $4$ tầng khác nhau).

> **Gợi ý:** Thang máy xuất phát từ tầng $1$ lên $10$ tầng nên mỗi khách có $9$ tầng để ra (từ tầng $2$ đến tầng $10$), do đó $|\Omega| = 9^5$.

**Lời giải chi tiết:**

- **Bước 1: Không gian mẫu:**

Khách sạn có $10$ tầng và xuất phát từ tầng $1$, nên mỗi người trong $5$ khách có $9$ lựa chọn tầng ra (từ tầng $2$ đến tầng $10$). Vậy $|\Omega| = 9^5 = 59\,049$. *(Ghi chú: nếu quy ước khách có thể ra ở cả $10$ tầng thì thay $9$ bởi $10$.)*

- **Bước 2: Câu a) và b):**

a) Tất cả cùng ra tầng $5$ chỉ có $1$ cách: $P(A) = \dfrac{1}{9^5} \approx 1{,}694\cdot 10^{-5}$.  
b) Chọn $1$ trong $9$ tầng để cả $5$ người cùng ra có $9$ cách: $P(B) = \dfrac{9}{9^5} = \dfrac{1}{9^4} \approx 0{,}000152$.

- **Bước 3: Câu c) và d):**

c) Mỗi người ra $1$ tầng khác nhau là chỉnh hợp không lặp $A_9^5 = 9\cdot 8\cdot 7\cdot 6\cdot 5 = 15\,120$: $P(C) = \dfrac{A_9^5}{9^5} \approx 0{,}2561$.  
d) Chọn $2$ trong $5$ người ra cùng tầng ($C_5^2 = 10$), chọn $1$ trong $9$ tầng cho cặp này ($9$ cách), chọn lần lượt $3$ tầng khác nhau trong $8$ tầng còn lại cho $3$ người kia ($A_8^3 = 336$). Suy ra $|D| = C_5^2 \cdot 9 \cdot A_8^3 = 30\,240 \Rightarrow P(D) = \dfrac{30\,240}{59\,049} \approx 0{,}5121$.

**Đáp số:** Với $9$ tầng đích: a) $\dfrac{1}{59\,049}$; b) $\dfrac{1}{6\,561}$; c) $\approx 0{,}2561$; d) $\approx 0{,}5121$.

#### Bài tập 10 – Chương 1 (tr. 43) — Xếp ngẫu nhiên 5 tấm bìa thành chữ NHANH

**Đề bài:**

Một em bé có $5$ tấm bìa với các chữ N, N, A, H, H. Tìm xác suất để em bé khi sắp ngẫu nhiên theo một hàng thu được chữ NHANH.

> **Gợi ý:** Dùng công thức hoán vị lặp cho $5$ chữ cái gồm $2$ chữ N, $2$ chữ H và $1$ chữ A: $P_5(2,2,1) = \dfrac{5!}{2!\,2!\,1!}$.

**Lời giải chi tiết:**

- **Bước 1: Tính số cách sắp xếp phân biệt:**

Có $5$ chữ cái gồm $2$ chữ N, $2$ chữ H và $1$ chữ A. Tổng số cách sắp xếp khác nhau (hoán vị lặp) là:
$$|\Omega| = \frac{5!}{2!\, 2!\, 1!} = \frac{120}{4} = 30.$$
(Nếu coi $5$ tấm bìa phân biệt thì $|\Omega| = 5! = 120$, số cách xếp thành chữ NHANH là $2!\cdot 2!\cdot 1! = 4$, kết quả vẫn không đổi.)

- **Bước 2: Tính xác suất:**

Chỉ có duy nhất $1$ từ "NHANH" nên:
$$P = \frac{1}{30} \approx 0{,}0333.$$

**Đáp số:** $P = \dfrac{1}{30} \approx 0{,}0333$.

#### Bài tập 11 – Chương 1 (tr. 43) — Gieo 2 xúc xắc: tổng bằng 8, hiệu tuyệt đối bằng 2

**Đề bài:**

Gieo đồng thời $2$ con xúc xắc cân đối và đồng chất. Tìm xác suất sao cho:  
a) Tổng số nốt ở mặt trên hai con xúc xắc bằng $8$.  
b) Hiệu số nốt ở mặt trên hai con xúc xắc có giá trị tuyệt đối bằng $2$.

> **Gợi ý:** Không gian mẫu $|\Omega| = 6^2 = 36$ cặp $(i, j)$ với $1 \le i, j \le 6$. Liệt kê các cặp thỏa $i + j = 8$ và $|i - j| = 2$.

**Lời giải chi tiết:**

- **Bước 1: Không gian mẫu:**

Gieo $2$ xúc xắc cho một cặp kết quả $(i, j)$ với $i, j \in \{1,2,3,4,5,6\}$, suy ra $|\Omega| = 6 \cdot 6 = 36$.

- **Bước 2: Câu a) Tổng bằng 8 & Câu b) Hiệu trị tuyệt đối bằng 2:**

a) Gọi $A$ là biến cố $i + j = 8$:
$$A = \{(2,6),(3,5),(4,4),(5,3),(6,2)\} \implies |A| = 5 \implies P(A) = \frac{5}{36} \approx 0{,}1389.$$
b) Gọi $B$ là biến cố $|i - j| = 2$:
$$B = \{(1,3),(3,1),(2,4),(4,2),(3,5),(5,3),(4,6),(6,4)\} \implies |B| = 8 \implies P(B) = \frac{8}{36} = \frac{2}{9} \approx 0{,}2222.$$

**Đáp số:** a) $\dfrac{5}{36} \approx 0{,}1389$;   b) $\dfrac{2}{9} \approx 0{,}2222$.

#### Bài tập 12 – Chương 1 (tr. 43) — Đếm và tính xác suất biển đăng ký xe máy 50cm³ Hà Nội

**Đề bài:**

Biển đăng ký xe máy loại $50\text{cm}^3$ ở Hà Nội gồm $3$ phần: phần đầu là số chỉ vùng Hà Nội (số $29$), phần giữa là $3$ chữ số, phần cuối gồm $2$ chữ cái (xét bảng chữ cái $26$ chữ cái A–Z).  
a) Tính xem có thể lập được bao nhiêu biển đăng ký xe máy $50\text{cm}^3$ ở Hà Nội.  
b) Giả sử chọn ra ngẫu nhiên một biển đăng ký. Tìm xác suất để nhận được biển gồm $3$ số $468$.  
c) Tìm xác suất để nhận được một biển số có tổng $3$ số phần giữa lớn hơn $24$.  
d) Tìm xác suất nhận được biển số có $3$ số phần giữa thành $1$ số chẵn và phần cuối là HK.

> **Gợi ý:** Phần giữa có $10^3 = 1000$ cách chọn ($000$ đến $999$), phần cuối có $26^2 = 676$ cách chọn. Câu c) đếm các bộ $(a,b,c)$ sao cho $a+b+c \in \{25, 26, 27\}$.

**Lời giải chi tiết:**

- **Bước 1: Câu a) Tổng số biển đăng ký:**

Phần đầu cố định là $29$ ($1$ cách). Phần giữa gồm $3$ chữ số từ $0$ đến $9$ có $10^3 = 1\,000$ cách. Phần cuối gồm $2$ chữ cái từ $26$ chữ cái có $26^2 = 676$ cách.  
Tổng số biển có thể lập:
$$|\Omega| = 1 \cdot 10^3 \cdot 26^2 = 676\,000\text{ biển}.$$

- **Bước 2: Câu b) Biển có 3 số 468:**

Phần giữa đúng bằng $468$ ($1$ cách), phần cuối $2$ chữ cái bất kỳ ($26^2 = 676$ cách):
$$P(B) = \frac{1 \cdot 26^2}{1\,000 \cdot 26^2} = \frac{1}{1\,000} = 0{,}001.$$
*(Ghi chú: nếu hiểu "gồm $3$ chữ số $4, 6, 8$ theo thứ tự bất kỳ" thì có $3! = 6$ hoán vị, xác suất là $\dfrac{6}{1\,000} = 0{,}006$.)*

- **Bước 3: Câu c) Tổng 3 chữ số phần giữa lớn hơn 24:**

Gọi $3$ chữ số là $a, b, c \in \{0,\dots,9\}$. Vì $a+b+c \le 27$, điều kiện $a+b+c \gt 24$ tương đương $a+b+c \in \{25, 26, 27\}$:  
- Tổng $= 27$: $(9,9,9) \rightarrow 1$ cách.  
- Tổng $= 26$: hoán vị của $(9,9,8) \rightarrow 3$ cách.  
- Tổng $= 25$: hoán vị của $(9,9,7)$ ($3$ cách) và $(9,8,8)$ ($3$ cách) $\rightarrow 6$ cách.  
Tổng cộng có $1 + 3 + 6 = 10$ bộ chữ số. Vậy:
$$P(C) = \frac{10 \cdot 26^2}{1\,000 \cdot 26^2} = \frac{10}{1\,000} = 0{,}01.$$

- **Bước 4: Câu d) Phần giữa là số chẵn và phần cuối là HK:**

Phần giữa tạo thành số chẵn khi chữ số hàng đơn vị $\in \{0,2,4,6,8\}$ ($5$ cách), hai chữ số đầu tùy ý ($10 \cdot 10$ cách) $\Rightarrow 500$ cách. Phần cuối là HK có $1$ cách.
$$P(D) = \frac{500 \cdot 1}{676\,000} = \frac{1}{1\,352} \approx 0{,}000740.$$
*(Lưu ý: nếu tính theo bảng chữ cái tiếng Việt $29$ chữ cái thì $|\Omega| = 841\,000$ và $P(D) = \dfrac{500}{841\,000} = \dfrac{1}{1\,682}$.)*

**Đáp số:** a) $676\,000$ biển;   b) $0{,}001$;   c) $0{,}01$;   d) $\dfrac{1}{1\,352} \approx 0{,}000740$.

#### Bài tập 13 – Chương 1 (tr. 43) — Kiểm tra chấp nhận lô 15 tivi (3 chiếc khuyết tật)

**Đề bài:**

Một người mua buôn lô tivi $15$ chiếc *(đề gốc in nhầm "mua buôn $5$ tivi" ở câu đầu, vế sau ghi rõ "lô tivi $15$ chiếc")*. Anh ta sẽ đồng ý cho xếp lô tivi $15$ chiếc này lên xe nếu anh ta kiểm tra ngẫu nhiên $4$ chiếc mà không có chiếc nào khuyết tật. Hỏi xác suất để anh ta chấp nhận lô hàng $15$ chiếc này là bao nhiêu nếu trong lô có $3$ chiếc bị khuyết tật?

> **Gợi ý:** Lô có $15$ chiếc gồm $3$ chiếc khuyết tật và $12$ chiếc tốt. Cần chọn được cả $4$ chiếc kiểm tra đều thuộc $12$ chiếc tốt.

**Lời giải chi tiết:**

- **Bước 1: Không gian mẫu và kết quả thuận lợi:**

Lô hàng có $15$ tivi, trong đó có $3$ tivi khuyết tật và $12$ tivi tốt.  
- Chọn $4$ tivi bất kỳ để kiểm tra: $|\Omega| = C_{15}^4 = 1\,365$.  
- Để chấp nhận lô hàng, cả $4$ chiếc đều phải tốt: $|A| = C_{12}^4 = 495$.

- **Bước 2: Tính xác suất:**

$$P(A) = \frac{C_{12}^4}{C_{15}^4} = \frac{495}{1\,365} = \frac{33}{91} \approx 0{,}3626.$$

**Đáp số:** $P(A) = \dfrac{33}{91} \approx 0{,}3626$.

### Dạng 1.2: Quy tắc cộng, nhân & Biến cố đối (Hệ thống độc lập) (⭐ Cần chú ý)

- **Dấu hiệu nhận biết:** Cho xác suất xảy ra/hỏng của từng thiết bị, công đoạn, người bắn độc lập; hoặc hệ thống mắc nối tiếp / song song.
- **Lưu ý bẫy hay sai:** Nhầm giữa 'mạch nối tiếp hỏng' (chỉ cần 1 bóng hỏng) và 'mạch song song hỏng' (cả 2 bóng đều hỏng). | Áp dụng nhầm công thức $P(A \cup B) = P(A)+P(B)$ cho biến cố độc lập nhưng KHÔNG xung khắc.

#### Bài tập 14 – Chương 1 (tr. 43) — Biểu diễn biến cố khi kiểm tra lần lượt 10 sản phẩm

**Đề bài:**

Ta kiểm tra lần lượt $10$ sản phẩm. Mỗi sản phẩm thuộc $1$ trong $2$ loại: chính phẩm hoặc phế phẩm. Ký hiệu $A_k$ là biến cố "sản phẩm kiểm tra thứ $k$ là chính phẩm", với $k = 1, 2, \dots, 10$. Hãy biểu diễn qua các $A_k$ các biến cố sau:  
a) Cả $10$ sản phẩm đều là chính phẩm.  
b) Có ít nhất một sản phẩm là phế phẩm.  
c) Các sản phẩm kiểm tra theo thứ tự chẵn là chính phẩm.  
d) Có $1$ phế phẩm và $9$ chính phẩm.  
e) Có $2$ phế phẩm và $8$ chính phẩm (chỉ ra $1$ biến cố đại diện và số các biến cố dạng như thế).

> **Gợi ý:** Sản phẩm thứ $k$ là phế phẩm là biến cố đối $\overline{A}_k$. "Ít nhất 1" dùng hợp $\cup$ hoặc đối của "cả 10 đều chính phẩm".

**Lời giải chi tiết:**

- **Bước 1: Câu a, b, c:**

a) Cả $10$ sản phẩm đều là chính phẩm (giao của $10$ biến cố):
$$A = A_1 A_2 \cdots A_{10} = \bigcap_{k=1}^{10} A_k.$$
b) Có ít nhất một sản phẩm là phế phẩm (hợp của $\overline{A}_k$, hoặc đối của câu a):
$$B = \bigcup_{k=1}^{10} \overline{A}_k = \overline{A_1 A_2 \cdots A_{10}}.$$
c) Các sản phẩm ở vị trí chẵn ($k = 2,4,6,8,10$) là chính phẩm (các vị trí lẻ tùy ý):
$$C = A_2 A_4 A_6 A_8 A_{10} = \bigcap_{j=1}^{5} A_{2j}.$$

- **Bước 2: Câu d) Có 1 phế phẩm và 9 chính phẩm:**

Vị trí phế phẩm có thể ở bất kỳ thứ tự $i \in \{1,\dots,10\}$, các vị trí còn lại là chính phẩm:
$$D = \bigcup_{i=1}^{10} \left(\overline{A}_i \bigcap_{k \ne i} A_k\right) = \overline{A}_1 A_2 \cdots A_{10} \cup A_1 \overline{A}_2 \cdots A_{10} \cup \dots \cup A_1 \cdots A_9 \overline{A}_{10}.$$
Biến cố $D$ là hợp của $C_{10}^1 = 10$ biến cố xung khắc từng đôi.

- **Bước 3: Câu e) Có 2 phế phẩm và 8 chính phẩm:**

Tổng quát:
$$E = \bigcup_{1 \le i \lt j \le 10} \left(\overline{A}_i \overline{A}_j \bigcap_{k \ne i, j} A_k\right).$$
- Một biến cố đại diện (chẳng hạn $2$ sản phẩm đầu là phế phẩm, $8$ sản phẩm sau là chính phẩm): $\overline{A}_1 \overline{A}_2 A_3 A_4 A_5 A_6 A_7 A_8 A_9 A_{10}$.  
- Số biến cố xung khắc dạng như thế bằng số cách chọn $2$ vị trí phế phẩm trong $10$ vị trí: $C_{10}^2 = 45$ biến cố.

**Đáp số:** a) $\bigcap_{k=1}^{10} A_k$;   b) $\bigcup_{k=1}^{10}\overline{A}_k$;   c) $A_2 A_4 A_6 A_8 A_{10}$;   d) Hợp $10$ trường hợp có đúng $1$ dấu $\overline{A}_i$;   e) Đại diện $\overline{A}_1\overline{A}_2 A_3\cdots A_{10}$, gồm $C_{10}^2 = 45$ biến cố.

#### Bài tập 15 – Chương 1 (tr. 43–44) — Biểu diễn biến cố 3 người cùng bắn vào bia

**Đề bài:**

Ba người cùng bắn vào bia, mỗi người bắn $1$ viên. Gọi $A_i$ là biến cố "người thứ $i$ bắn trúng bia" ($i = 1, 2, 3$). Hãy biểu diễn các biến cố sau qua $A_1, A_2, A_3$:  
a) Chỉ có người thứ nhất bắn trúng.   b) Có ít nhất một người bắn trúng.   c) Cả $3$ người cùng bắn trúng.  
d) Người đầu bắn trúng, người thứ $3$ bắn trượt.   e) Có đúng $1$ người bắn trúng.   g) Có đúng $2$ người bắn trúng.  
h) Có ít nhất $2$ người bắn trúng.   i) Không có ai bắn trúng.   k) Có không quá $2$ người bắn trúng.

> **Gợi ý:** Người thứ $i$ bắn trượt là $\overline{A}_i$. Dùng các phép giao (và), hợp (hoặc), và biến cố đối.

**Lời giải chi tiết:**

- **Bước 1: Các biến cố câu a, b, c, d:**

a) Chỉ có người thứ nhất trúng (người $2$ và $3$ trượt): $A_1 \overline{A}_2 \overline{A}_3$.  
b) Có ít nhất $1$ người trúng: $A_1 \cup A_2 \cup A_3 = \overline{\overline{A}_1 \overline{A}_2 \overline{A}_3}$.  
c) Cả $3$ người cùng trúng: $A_1 A_2 A_3$.  
d) Người đầu trúng, người thứ $3$ trượt (người thứ $2$ tùy ý): $A_1 \overline{A}_3$.

- **Bước 2: Các biến cố câu e, g, h, i, k:**

e) Có đúng $1$ người trúng: $A_1 \overline{A}_2 \overline{A}_3 \cup \overline{A}_1 A_2 \overline{A}_3 \cup \overline{A}_1 \overline{A}_2 A_3$.  
g) Có đúng $2$ người trúng: $A_1 A_2 \overline{A}_3 \cup A_1 \overline{A}_2 A_3 \cup \overline{A}_1 A_2 A_3$.  
h) Có ít nhất $2$ người trúng: $A_1 A_2 \cup A_1 A_3 \cup A_2 A_3$ (hoặc $A_1 A_2 \overline{A}_3 \cup A_1 \overline{A}_2 A_3 \cup \overline{A}_1 A_2 A_3 \cup A_1 A_2 A_3$).  
i) Không có ai trúng: $\overline{A}_1 \overline{A}_2 \overline{A}_3 = \overline{A_1 \cup A_2 \cup A_3}$.  
k) Có không quá $2$ người trúng (đối của cả $3$ cùng trúng): $\overline{A_1 A_2 A_3} = \overline{A}_1 \cup \overline{A}_2 \cup \overline{A}_3$.

**Đáp số:** a) $A_1\overline{A}_2\overline{A}_3$; b) $A_1 \cup A_2 \cup A_3$; c) $A_1 A_2 A_3$; d) $A_1\overline{A}_3$; e) $A_1\overline{A}_2\overline{A}_3 \cup \overline{A}_1 A_2\overline{A}_3 \cup \overline{A}_1\overline{A}_2 A_3$; g) $A_1 A_2\overline{A}_3 \cup A_1\overline{A}_2 A_3 \cup \overline{A}_1 A_2 A_3$; h) $A_1 A_2 \cup A_1 A_3 \cup A_2 A_3$; i) $\overline{A}_1\overline{A}_2\overline{A}_3$; k) $\overline{A_1 A_2 A_3}$.

#### Bài tập 16 – Chương 1 (tr. 44) — Sự cố của 3 chiếc xe ôtô độc lập

**Đề bài:**

Ở một cơ quan nọ có $3$ chiếc xe ôtô. Khả năng có sự cố của mỗi ôtô tương ứng là $0{,}15$; $0{,}20$ và $0{,}10$ (giả sử độc lập với nhau).  
a) Tìm khả năng cả $3$ ôtô cùng bị hỏng.  
b) Tìm khả năng có ít nhất $1$ cái hoạt động được.  
c) Tìm khả năng cả $3$ ôtô cùng hoạt động được.  
d) Tìm xác suất có không quá $2$ ôtô bị hỏng.

> **Gợi ý:** Gọi $A_i$ là biến cố xe $i$ bị hỏng ($P(A_1)=0{,}15$, $P(A_2)=0{,}20$, $P(A_3)=0{,}10$). Chú ý "ít nhất $1$ cái hoạt động được" chính là biến cố đối của "cả $3$ cùng hỏng", và cũng tương đương "không quá $2$ ôtô bị hỏng"!

**Lời giải chi tiết:**

- **Bước 1: Đặt biến cố thành phần:**

Gọi $A_1, A_2, A_3$ lần lượt là biến cố xe $1, 2, 3$ bị hỏng (độc lập). Ta có:  
- $P(A_1) = 0{,}15 \Rightarrow P(\overline{A}_1) = 0{,}85$.  
- $P(A_2) = 0{,}20 \Rightarrow P(\overline{A}_2) = 0{,}80$.  
- $P(A_3) = 0{,}10 \Rightarrow P(\overline{A}_3) = 0{,}90$.

- **Bước 2: Tính xác suất các câu a, b, c, d:**

a) Cả $3$ ôtô cùng bị hỏng:
$$P(A_1 A_2 A_3) = 0{,}15 \cdot 0{,}20 \cdot 0{,}10 = 0{,}003.$$
b) Có ít nhất $1$ cái hoạt động được (đối của cả $3$ cùng hỏng):
$$P(\overline{A_1 A_2 A_3}) = 1 - P(A_1 A_2 A_3) = 1 - 0{,}003 = 0{,}997.$$
c) Cả $3$ ôtô cùng hoạt động được:
$$P(\overline{A}_1 \overline{A}_2 \overline{A}_3) = 0{,}85 \cdot 0{,}80 \cdot 0{,}90 = 0{,}612.$$
d) Có không quá $2$ ôtô bị hỏng (đối của cả $3$ ôtô đều bị hỏng):
$$P(\le 2\text{ hỏng}) = 1 - P(A_1 A_2 A_3) = 1 - 0{,}003 = 0{,}997.$$

**Đáp số:** a) $0{,}003$;   b) $0{,}997$;   c) $0{,}612$;   d) $0{,}997$.

#### Bài tập 17 – Chương 1 (tr. 44) — Chi tiết gia công qua 3 giai đoạn độc lập

**Đề bài:**

Một chi tiết được gia công qua $3$ giai đoạn nối tiếp với nhau và chất lượng chi tiết chỉ được kiểm tra sau khi gia công xong. Xác suất gây ra khuyết tật ở các công đoạn tương ứng là $0{,}2$; $0{,}15$; $0{,}10$ (độc lập). Tìm xác suất để sau khi gia công chi tiết:  
a) Có khuyết tật.   b) Bị ít nhất $2$ khuyết tật.   c) Bị cả $3$ khuyết tật.  
d) Không bị khuyết tật nào.   e) Bị không quá $1$ khuyết tật.

> **Gợi ý:** Gọi $A_i$ là biến cố giai đoạn $i$ gây khuyết tật ($i=1,2,3$). Tính $P(\text{0 khuyết tật})$ trước rồi suy ra câu a) bằng biến cố đối.

**Lời giải chi tiết:**

- **Bước 1: Đặt biến cố và tính xác suất từng số khuyết tật:**

Gọi $A_1, A_2, A_3$ là biến cố có khuyết tật ở công đoạn 1, 2, 3 với $p_1=0{,}2$, $p_2=0{,}15$, $p_3=0{,}10$; và $q_1=0{,}8$, $q_2=0{,}85$, $q_3=0{,}90$.

- **Bước 2: Câu d) Không bị khuyết tật nào & Câu a) Có khuyết tật:**

d) $P(0\text{ KT}) = P(\overline{A}_1\overline{A}_2\overline{A}_3) = 0{,}8 \cdot 0{,}85 \cdot 0{,}90 = 0{,}612$.  
a) $P(\text{có KT}) = 1 - P(0\text{ KT}) = 1 - 0{,}612 = 0{,}388$.

- **Bước 3: Câu c) Cả 3 khuyết tật, b) Ít nhất 2 KT & e) Không quá 1 KT:**

c) $P(3\text{ KT}) = 0{,}2 \cdot 0{,}15 \cdot 0{,}10 = 0{,}003$.  
Tính $P(2\text{ KT}) = 0{,}2\cdot 0{,}15\cdot 0{,}9 + 0{,}2\cdot 0{,}85\cdot 0{,}1 + 0{,}8\cdot 0{,}15\cdot 0{,}1 = 0{,}027 + 0{,}017 + 0{,}012 = 0{,}056$.  
b) $P(\ge 2\text{ KT}) = P(2\text{ KT}) + P(3\text{ KT}) = 0{,}056 + 0{,}003 = 0{,}059$.  
e) $P(\le 1\text{ KT}) = 1 - P(\ge 2\text{ KT}) = 1 - 0{,}059 = 0{,}941$.

**Đáp số:** a) $0{,}388$;   b) $0{,}059$;   c) $0{,}003$;   d) $0{,}612$;   e) $0{,}941$.

#### Bài tập 19 – Chương 1 (tr. 44) — Ba người bắn vào mục tiêu với xác suất khác nhau

**Đề bài:**

Ba người, mỗi người bắn $1$ viên vào mục tiêu với xác suất trúng của mỗi người tương ứng là $0{,}6$; $0{,}8$ và $0{,}7$ (độc lập). Tìm xác suất:  
a) Chỉ có anh thứ $2$ bắn trúng.   b) Có đúng $1$ người bắn trúng.  
c) Có ít nhất $1$ người bắn trúng.   d) Cả $3$ người cùng bắn trúng.  
e) Có đúng $2$ người bắn trúng.   f) Có ít nhất $2$ người bắn trúng.   h) Có không quá $2$ người bắn trúng.

> **Gợi ý:** Đặt $p_1=0{,}6$, $p_2=0{,}8$, $p_3=0{,}7$ và $q_i = 1-p_i$. Không dùng công thức Bernoulli vì $p_1, p_2, p_3$ khác nhau! Hãy phân tích từng biến cố xung khắc rồi cộng lại.

**Lời giải chi tiết:**

- **Bước 1: Thiết lập các biến cố độc lập:**

Gọi $A_1, A_2, A_3$ là biến cố người $1, 2, 3$ bắn trúng. Ta có:  
$p_1 = 0{,}6 \ (q_1 = 0{,}4)$;   $p_2 = 0{,}8 \ (q_2 = 0{,}2)$;   $p_3 = 0{,}7 \ (q_3 = 0{,}3)$.

- **Bước 2: Câu a, b, c, d:**

a) Chỉ có anh thứ $2$ bắn trúng:
$$P(\overline{A}_1 A_2 \overline{A}_3) = 0{,}4 \cdot 0{,}8 \cdot 0{,}3 = 0{,}096.$$
b) Có đúng $1$ người bắn trúng ($A_1\overline{A}_2\overline{A}_3 \cup \overline{A}_1 A_2\overline{A}_3 \cup \overline{A}_1\overline{A}_2 A_3$):
$$P(1\text{ trúng}) = 0{,}6\cdot 0{,}2\cdot 0{,}3 + 0{,}096 + 0{,}4\cdot 0{,}2\cdot 0{,}7 = 0{,}036 + 0{,}096 + 0{,}056 = 0{,}188.$$
c) Có ít nhất $1$ người bắn trúng (dùng biến cố đối $0$ người trúng):
$$P(\ge 1\text{ trúng}) = 1 - q_1 q_2 q_3 = 1 - 0{,}4 \cdot 0{,}2 \cdot 0{,}3 = 1 - 0{,}024 = 0{,}976.$$
d) Cả $3$ người cùng bắn trúng:
$$P(A_1 A_2 A_3) = 0{,}6 \cdot 0{,}8 \cdot 0{,}7 = 0{,}336.$$

- **Bước 3: Câu e, f, h:**

e) Có đúng $2$ người bắn trúng:
$$P(2\text{ trúng}) = 0{,}6\cdot 0{,}8\cdot 0{,}3 + 0{,}6\cdot 0{,}2\cdot 0{,}7 + 0{,}4\cdot 0{,}8\cdot 0{,}7 = 0{,}144 + 0{,}084 + 0{,}224 = 0{,}452.$$
f) Có ít nhất $2$ người bắn trúng:
$$P(\ge 2\text{ trúng}) = P(2\text{ trúng}) + P(3\text{ trúng}) = 0{,}452 + 0{,}336 = 0{,}788.$$
h) Có không quá $2$ người bắn trúng (đối của cả $3$ trúng):
$$P(\le 2\text{ trúng}) = 1 - P(A_1 A_2 A_3) = 1 - 0{,}336 = 0{,}664.$$

**Đáp số:** a) $0{,}096$; b) $0{,}188$; c) $0{,}976$; d) $0{,}336$; e) $0{,}452$; f) $0{,}788$; h) $0{,}664$.

#### Bài tập 42 – Chương 1 (tr. 52) — Lấy liên tiếp 2 sản phẩm từ lô tỷ lệ chính phẩm 95%

**Đề bài:**

Một lô hàng lớn có tỷ lệ chính phẩm là $95\%$. Lấy liên tiếp (có hoàn lại hoặc từ lô rất lớn) ra $2$ sản phẩm. Tìm xác suất để nhận được:  
a) Cả $2$ chính phẩm.  
b) Có ít nhất $1$ chính phẩm.  
c) Chỉ có cái thứ $2$ là chính phẩm.  
d) Có đúng $1$ chính phẩm.

> **Gợi ý:** Mỗi lần lấy có xác suất gặp chính phẩm $p = 0{,}95$, phế phẩm $q = 0{,}05$ (độc lập giữa $2$ lần lấy).

**Lời giải chi tiết:**

- **Bước 1: Đặt biến cố:**

Gọi $A_1, A_2$ lần lượt là biến cố sản phẩm lấy lần $1, 2$ là chính phẩm. Vì lô hàng lớn (tỷ lệ không đổi), $A_1, A_2$ độc lập với $P(A_1) = P(A_2) = 0{,}95$ và $P(\overline{A}_1) = P(\overline{A}_2) = 0{,}05$.

- **Bước 2: Tính xác suất các câu:**

a) Cả $2$ chính phẩm: $P(A_1 A_2) = 0{,}95 \cdot 0{,}95 = 0{,}9025$.  
b) Có ít nhất $1$ chính phẩm: $P(A_1 \cup A_2) = 1 - P(\overline{A}_1 \overline{A}_2) = 1 - 0{,}05^2 = 0{,}9975$.  
c) Chỉ có cái thứ $2$ là chính phẩm: $P(\overline{A}_1 A_2) = 0{,}05 \cdot 0{,}95 = 0{,}0475$.  
d) Có đúng $1$ chính phẩm: $P(A_1 \overline{A}_2 \cup \overline{A}_1 A_2) = 0{,}95\cdot 0{,}05 + 0{,}05\cdot 0{,}95 = 0{,}095$.

**Đáp số:** a) $0{,}9025$;   b) $0{,}9975$;   c) $0{,}0475$;   d) $0{,}095$.

#### Bài tập 43 – Chương 1 (tr. 52) — Lấy sản phẩm từ 2 lô hàng (So sánh chọn 2 sản phẩm cùng lô)

**Đề bài:**

Có $2$ lô hàng cũ. Lô I có $10$ cái tốt, $2$ cái hỏng. Lô II có $12$ cái tốt, $3$ cái hỏng. Từ mỗi lô lấy ngẫu nhiên ra $1$ cái. Tìm xác suất để:  
a) Nhận được $2$ cái tốt.  
b) Nhận được $2$ cái cùng chất lượng.  
c) Nếu lấy từ cùng $1$ lô ra $2$ cái thì nên lấy từ lô nào để được $2$ cái tốt với khả năng cao hơn?

> **Gợi ý:** Câu a, b dùng tính độc lập giữa hai lô: $P(\text{tốt I}) = 10/12 = 5/6$, $P(\text{tốt II}) = 12/15 = 4/5$. Câu c) so sánh $\dfrac{C_{10}^2}{C_{12}^2}$ với $\dfrac{C_{12}^2}{C_{15}^2}$.

**Lời giải chi tiết:**

- **Bước 1: Câu a) và b) Lấy mỗi lô 1 cái:**

Gọi $A_1, A_2$ là biến cố lấy được cái tốt ở Lô I, Lô II ($A_1, A_2$ độc lập):  
- $P(A_1) = \dfrac{10}{12} = \dfrac{5}{6} \Rightarrow P(\overline{A}_1) = \dfrac{1}{6}$.  
- $P(A_2) = \dfrac{12}{15} = \dfrac{4}{5} \Rightarrow P(\overline{A}_2) = \dfrac{1}{5}$.  
a) Hai cái tốt: $P(A_1 A_2) = \dfrac{5}{6}\cdot\dfrac{4}{5} = \dfrac{2}{3} \approx 0{,}6667$.  
b) Hai cái cùng chất lượng (cùng tốt hoặc cùng hỏng):
$$P(A_1 A_2 \cup \overline{A}_1 \overline{A}_2) = \frac{5}{6}\cdot\frac{4}{5} + \frac{1}{6}\cdot\frac{1}{5} = \frac{20 + 1}{30} = \frac{7}{10} = 0{,}7.$$

- **Bước 2: Câu c) So sánh lấy 2 cái từ cùng 1 lô:**

- Nếu lấy $2$ cái từ Lô I: $P_I = \dfrac{C_{10}^2}{C_{12}^2} = \dfrac{45}{66} = \dfrac{15}{22} \approx 0{,}6818$.  
- Nếu lấy $2$ cái từ Lô II: $P_{II} = \dfrac{C_{12}^2}{C_{15}^2} = \dfrac{66}{105} = \dfrac{22}{35} \approx 0{,}6286$.  
Vì $\dfrac{15}{22} \gt \dfrac{22}{35}$ nên lấy từ **Lô I** cho khả năng được $2$ cái tốt cao hơn.

**Đáp số:** a) $\dfrac{2}{3} \approx 0{,}6667$;   b) $0{,}7$;   c) Nên lấy từ **Lô I** ($\dfrac{15}{22} \approx 0{,}6818 \gt \dfrac{22}{35} \approx 0{,}6286$).

#### Bài tập 48 – Chương 1 (tr. 54) — Hai hệ thống bóng đèn nối tiếp và song song

**Đề bài:**

Trên một bảng quảng cáo người ta mắc $2$ hệ thống bóng đèn. Hệ thống I gồm $2$ bóng mắc nối tiếp. Hệ thống II gồm $2$ bóng mắc song song. Khả năng bị hỏng của mỗi bóng đèn sau $6$ giờ thắp sáng liên tục là $15\%$ và việc hỏng của các bóng coi như độc lập. Tìm xác suất:  
a) Hệ thống I bị hỏng.   b) Hệ thống II không bị hỏng.  
c) Cả $2$ hệ thống bị hỏng.   d) Chỉ có hệ thống I bị hỏng.

> **Gợi ý:** Hệ thống nối tiếp hoạt động $\Leftrightarrow$ cả $2$ bóng đều tốt ($0{,}85^2$). Hệ thống song song hỏng $\Leftrightarrow$ cả $2$ bóng đều hỏng ($0{,}15^2$).

**Lời giải chi tiết:**

- **Bước 1: Xác suất hỏng của từng hệ thống:**

Gọi $H_1, H_2$ là biến cố hệ thống I, II bị hỏng (hai biến cố này độc lập vì dùng các bóng riêng).  
- Hệ thống I (nối tiếp) không hỏng khi cả $2$ bóng tốt: $P(\overline{H}_1) = 0{,}85^2 = 0{,}7225 \Rightarrow P(H_1) = 1 - 0{,}7225 = 0{,}2775$.  
- Hệ thống II (song song) bị hỏng khi cả $2$ bóng đều hỏng: $P(H_2) = 0{,}15^2 = 0{,}0225 \Rightarrow P(\overline{H}_2) = 1 - 0{,}0225 = 0{,}9775$.

- **Bước 2: Kết hợp hai hệ thống độc lập:**

a) $P(H_1) = 0{,}2775$.  
b) $P(\overline{H}_2) = 0{,}9775$.  
c) $P(H_1 H_2) = P(H_1)P(H_2) = 0{,}2775 \cdot 0{,}0225 \approx 0{,}006244$.  
d) $P(H_1 \overline{H}_2) = P(H_1)P(\overline{H}_2) = 0{,}2775 \cdot 0{,}9775 \approx 0{,}271256$.

**Đáp số:** a) $0{,}2775$;   b) $0{,}9775$;   c) $\approx 0{,}006244$;   d) $\approx 0{,}271256$.

### Dạng 1.3: Xác suất có điều kiện & Công thức nhân (📘 Cơ bản)

- **Dấu hiệu nhận biết:** Đề bài cho bảng phân bố đồng thời hoặc có điều kiện cho trước ('biết rằng...', 'với điều kiện...').
- **Lưu ý bẫy hay sai:** Nhầm chiều P(A|B) với P(B|A). | Quên tính P(B) bằng tổng các trường hợp có thể của B.

#### Bài tập 28 – Chương 1 (tr. 46) — Trận không chiến tuần tự giữa máy bay ta và địch

**Đề bài:**

Một trận không chiến giữa máy bay ta và địch. Máy bay ta bắn trước với xác suất trúng là $0{,}5$. Nếu bị trượt, máy bay địch bắn trả lại với xác suất trúng là $0{,}4$. Nếu không bị trúng đạn, máy bay ta lại bắn lại với xác suất trúng là $0{,}3$. Tìm xác suất:  
a) Để máy bay địch rơi trong cuộc không chiến trên.  
b) Để máy bay ta bị rơi trong cuộc không chiến trên.

> **Gợi ý:** Vẽ sơ đồ nhánh theo trình tự thời gian và áp dụng công thức nhân xác suất có điều kiện qua từng lượt bắn.

**Lời giải chi tiết:**

- **Bước 1: Đặt biến cố theo trình tự bắn:**

Gọi $A_1$: ta bắn lượt $1$ trúng ($P(A_1) = 0{,}5$);  
$B$: địch bắn trúng sau khi ta trượt ở lượt $1$ ($P(B|\overline{A}_1) = 0{,}4$);  
$A_2$: ta bắn lượt $2$ trúng sau khi cả $2$ lượt đầu trượt ($P(A_2|\overline{A}_1 \overline{B}) = 0{,}3$).

- **Bước 2: Câu a) Máy bay địch rơi:**

Địch rơi ở lượt $1$ ($A_1$) hoặc ở lượt $3$ ($\overline{A}_1 \overline{B} A_2$, hai biến cố xung khắc):
$$P(\text{địch rơi}) = P(A_1) + P(\overline{A}_1)\, P(\overline{B}|\overline{A}_1)\, P(A_2|\overline{A}_1\overline{B})$$
$$= 0{,}5 + 0{,}5 \cdot (1-0{,}4) \cdot 0{,}3 = 0{,}5 + 0{,}09 = 0{,}59.$$

- **Bước 3: Câu b) Máy bay ta bị rơi:**

Ta bị rơi khi ta bắn trượt lượt $1$ và địch bắn trúng lượt trả đũa ($\overline{A}_1 B$):
$$P(\text{ta rơi}) = P(\overline{A}_1)\, P(B|\overline{A}_1) = 0{,}5 \cdot 0{,}4 = 0{,}2.$$

**Đáp số:** a) $0{,}59$;   b) $0{,}2$.

#### Bài tập 29 – Chương 1 (tr. 46–47) — Ném phạt bóng rổ luân phiên giữa X và Y

**Đề bài:**

Một trận đấu bóng rổ luân phiên ném phạt giữa hai cầu thủ $X$ và $Y$. Cầu thủ $X$ ném trước với xác suất ghi điểm là $0{,}7$. Nếu $X$ ném trượt, $Y$ sẽ ném với xác suất ghi điểm là $0{,}6$. Nếu cả hai cùng trượt ở lượt đầu, $X$ lại ném tiếp với xác suất ghi điểm là $0{,}5$. Hãy tính xác suất:  
a) Quả bóng được ghi điểm trong loạt ném này.  
b) Người ghi điểm là cầu thủ $Y$.

> **Gợi ý:** Áp dụng công thức nhân theo các nhánh $X_1$, $\overline{X}_1 Y$, $\overline{X}_1 \overline{Y} X_2$, hoặc dùng biến cố đối cho câu a) (cả $3$ lần đều trượt).

**Lời giải chi tiết:**

- **Bước 1: Đặt biến cố theo lượt ném:**

Gọi $X_1$: $X$ ghi điểm lần $1$ ($P(X_1)=0{,}7$);  
$Y_1$: $Y$ ghi điểm sau khi $X$ trượt ($P(Y_1|\overline{X}_1)=0{,}6$);  
$X_2$: $X$ ghi điểm lần $2$ sau khi cả $2$ lượt đầu trượt ($P(X_2|\overline{X}_1\overline{Y}_1)=0{,}5$).

- **Bước 2: Câu a) Bóng được ghi điểm & Câu b) Người ghi điểm là Y:**

b) Người ghi điểm là $Y$ tương ứng biến cố $\overline{X}_1 Y_1$:
$$P(Y\text{ ghi điểm}) = P(\overline{X}_1)\, P(Y_1|\overline{X}_1) = (1 - 0{,}7)\cdot 0{,}6 = 0{,}3 \cdot 0{,}6 = 0{,}18.$$
a) Bóng được ghi điểm khi không bị trượt cả $3$ lần:
$$P(\text{ghi điểm}) = 1 - P(\overline{X}_1\overline{Y}_1\overline{X}_2) = 1 - 0{,}3 \cdot 0{,}4 \cdot 0{,}5 = 1 - 0{,}06 = 0{,}94.$$
(Kiểm tra cộng các nhánh: $0{,}7 + 0{,}18 + 0{,}3\cdot 0{,}4\cdot 0{,}5 = 0{,}7 + 0{,}18 + 0{,}06 = 0{,}94$.)

**Đáp số:** a) $0{,}94$;   b) $0{,}18$.

#### Bài tập 44 – Chương 1 (tr. 52) — Xác suất màu mắt của cha và con

**Đề bài:**

Tỷ lệ cha mắt đen, con mắt đen là $0{,}05$; cha mắt đen, con mắt xanh là $0{,}079$; cha mắt xanh, con mắt đen là $0{,}089$; cha mắt xanh, con mắt xanh là $0{,}782$.  
a) Tìm khả năng con mắt xanh biết rằng cha mắt xanh.  
b) Tìm khả năng con mắt không đen biết rằng cha mắt đen.

> **Gợi ý:** Tính xác suất biên $P(\text{Cha mắt xanh})$ và $P(\text{Cha mắt đen})$, sau đó dùng công thức xác suất có điều kiện $P(A|B) = \dfrac{P(AB)}{P(B)}$.

**Lời giải chi tiết:**

- **Bước 1: Tính xác suất biên của cha:**

Gọi $F_Đ, F_X$ là cha mắt đen, mắt xanh; $C_Đ, C_X$ là con mắt đen, mắt xanh.  
- $P(F_X) = P(F_X C_Đ) + P(F_X C_X) = 0{,}089 + 0{,}782 = 0{,}871$.  
- $P(F_Đ) = P(F_Đ C_Đ) + P(F_Đ C_X) = 0{,}05 + 0{,}079 = 0{,}129$.  
*(Kiểm tra: $0{,}871 + 0{,}129 = 1$.)*

- **Bước 2: Tính xác suất có điều kiện:**

a) Con mắt xanh biết cha mắt xanh:
$$P(C_X | F_X) = \frac{P(F_X C_X)}{P(F_X)} = \frac{0{,}782}{0{,}871} = \frac{782}{871} \approx 0{,}8978.$$
b) Con mắt không đen (tức mắt xanh $C_X$) biết cha mắt đen:
$$P(C_X | F_Đ) = \frac{P(F_Đ C_X)}{P(F_Đ)} = \frac{0{,}079}{0{,}129} = \frac{79}{129} \approx 0{,}6124.$$

**Đáp số:** a) $\dfrac{782}{871} \approx 0{,}8978$;   b) $\dfrac{79}{129} \approx 0{,}6124$.

#### Bài tập 45 – Chương 1 (tr. 52–53, có HDG) — Phân bố màu tóc của cha và con

**Đề bài:**

Giả sử phân bố về màu tóc của cha và con trong một quần thể được cho bởi bảng:  

| Cha / Con | Con: nâu | Con: vàng |
| --- | --- | --- |
| **Cha: nâu** | 0,45 | 0,15 |
| **Cha: vàng** | 0,10 | 0,30 |

Hỏi:  
a) Tìm xác suất con có tóc vàng biết rằng cha có tóc vàng.  
b) Tìm xác suất con không có tóc nâu biết rằng cha có tóc nâu.

> **Gợi ý:** Tính tổng xác suất theo hàng để có $P(\text{Cha vàng})$ và $P(\text{Cha nâu})$, sau đó chia $P(AB)/P(B)$.

**Lời giải chi tiết:**

- **Bước 1: Tính xác suất biên của cha:**

Gọi $F_n, F_v$ là cha tóc nâu/vàng; $C_n, C_v$ là con tóc nâu/vàng.  
$P(F_n) = 0{,}45 + 0{,}15 = 0{,}60$;   $P(F_v) = 0{,}10 + 0{,}30 = 0{,}40$.

- **Bước 2: Tính xác suất có điều kiện:**

a) $P(C_v|F_v) = \dfrac{P(F_v C_v)}{P(F_v)} = \dfrac{0{,}30}{0{,}40} = 0{,}75$.  
b) 'Con không tóc nâu' là $C_v$: $P(C_v|F_n) = \dfrac{P(F_n C_v)}{P(F_n)} = \dfrac{0{,}15}{0{,}60} = 0{,}25$.

**Đáp số:** a) $0{,}75$;   b) $0{,}25$.

#### Bài tập 46 – Chương 1 (tr. 53) — Cặp trẻ sinh đôi cùng giới và khác giới

**Đề bài:**

Trẻ sinh đôi cùng giới gấp đôi trẻ sinh đôi khác giới. Xác suất sinh đôi khác giới trong các trường hợp là như nhau. Tìm xác suất để đứa thứ $2$ là trai với điều kiện đứa thứ nhất trong cặp sinh đôi là trai. Biết rằng khả năng sinh con trai trong mỗi lần sinh là $0{,}49$.

> **Gợi ý:** Tương tự Bài tập 47: Gọi $G_1$ là cặp cùng giới ($P(G_1)=2/3$), $G_2$ là cặp khác giới ($P(G_2)=1/3$). Tính $P(T_1 T_2)$ và $P(T_1)$ rồi chia theo $P(T_2|T_1) = \dfrac{P(T_1 T_2)}{P(T_1)}$.

**Lời giải chi tiết:**

- **Bước 1: Phân hoạch cùng giới và khác giới:**

Gọi $G_1$ là cặp sinh đôi cùng giới, $G_2$ là cặp sinh đôi khác giới. Vì $P(G_1) = 2P(G_2)$ và $P(G_1)+P(G_2)=1$ nên:
$$P(G_1) = \frac{2}{3}, \qquad P(G_2) = \frac{1}{3}.$$
Gọi $T_1, T_2$ là biến cố đứa thứ nhất, thứ hai là trai ($p = 0{,}49$).

- **Bước 2: Tính P(T1 T2) và P(T1):**

- Cả hai đứa đều là trai ($T_1 T_2$) chỉ xảy ra ở cặp cùng giới:
$$P(T_1 T_2) = P(G_1)\cdot p = \frac{2}{3}\cdot 0{,}49 = \frac{49}{150} \approx 0{,}3267.$$
- Ở cặp khác giới (Trai–Gái hoặc Gái–Trai có xác suất như nhau bằng $1/2$), xác suất đứa thứ nhất là trai là:
$$P(G_2 \cap T_1) = P(G_2)\cdot \frac{1}{2} = \frac{1}{3}\cdot\frac{1}{2} = \frac{1}{6}.$$
Suy ra xác suất đứa thứ nhất là trai:
$$P(T_1) = P(T_1 T_2) + P(G_2 \cap T_1) = \frac{49}{150} + \frac{1}{6} = \frac{49 + 25}{150} = \frac{74}{150} = \frac{37}{75} \approx 0{,}4933.$$

- **Bước 3: Áp dụng công thức xác suất có điều kiện:**

$$P(T_2 | T_1) = \frac{P(T_1 T_2)}{P(T_1)} = \frac{49/150}{74/150} = \frac{49}{74} \approx 0{,}6622.$$

**Đáp số:** $P(T_2 | T_1) = \dfrac{49}{74} \approx 0{,}6622$ ($66{,}22\%$).

#### Bài tập 47 – Chương 1 (tr. 53–54, có HDG) — Cặp bê sinh đôi cùng giống và khác giống

**Đề bài:**

Trong một trại chăn nuôi, số cặp bê sinh đôi cùng giống (cùng đực hoặc cùng cái) nhiều gấp $3$ lần số cặp bê khác giống (một đực, một cái). Khả năng sinh bê đực trong mỗi lần sinh là $0{,}52$. Tìm xác suất để con bê thứ hai là đực, với điều kiện con bê thứ nhất trong cặp sinh đôi là đực.

> **Gợi ý:** Gọi $G_1$ là cùng giống ($P(G_1)=3/4$), $G_2$ là khác giống ($P(G_2)=1/4$). Áp dụng công thức xác suất có điều kiện.

**Lời giải chi tiết:**

- **Bước 1: Xác suất các loại cặp sinh đôi:**

Do cặp cùng giống gấp $3$ lần cặp khác giống: $P(G_1) = \dfrac{3}{4}$, $P(G_2) = \dfrac{1}{4}$.

- **Bước 2: Tính xác suất cả hai đực và bê thứ nhất đực:**

- Cả hai đều đực (DD) chỉ xảy ra ở cặp cùng giống: $P(DD) = P(G_1)\cdot 0{,}52 = \dfrac{3}{4}\cdot 0{,}52 = 0{,}39$.  
- Với cặp khác giống (ĐC hoặc CĐ, đồng khả năng $1/2$), xác suất bê thứ nhất đực là $P(G_2)\cdot \dfrac{1}{2} = \dfrac{1}{4}\cdot \dfrac{1}{2} = 0{,}125$.  
Suy ra $P(\text{bê 1 đực}) = 0{,}39 + 0{,}125 = 0{,}515$.

- **Bước 3: Kết quả:**

$$P(\text{bê 2 đực} \mid \text{bê 1 đực}) = \frac{0{,}39}{0{,}515} \approx 0{,}7573.$$

**Đáp số:** $P \approx 0{,}7573$ (khoảng $75{,}73\%$).

### Dạng 1.4: Công thức Xác suất đầy đủ & Công thức Bayes (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Quy trình 2 bước: (1) Chọn ngẫu nhiên nguồn/nhóm/trạng thái bệnh A_i; (2) Thực hiện phép thử cho ra kết quả B. Hỏi P(B) (đầy đủ) hoặc biết B đã xảy ra, hỏi P(A_k|B) (Bayes), hoặc ước lượng tỷ lệ thực từ tỷ lệ dương tính.
- **Lưu ý bẫy hay sai:** ⚠️ Bẫy 1: Nhầm P(tỷ lệ đạt chuẩn sau khi qua kiểm tra) là P(B) — thực chất phải tính P(Tốt | Được công nhận tốt) bằng công thức Bayes (xem Bài tập 53)! | ⚠️ Bẫy 2: Kết hợp Bayes với phân phối Nhị thức ở tầng 2 (như Bài tập 37: bắn 4 phát trúng 1 con) — quên nhân hệ số tổ hợp C_4^1. | ⚠️ Bẫy 3: Quên tính âm tính giả / dương tính giả 1 - P(+|D') khi đề bài cho xác suất 'loại bỏ đúng sản phẩm hỏng'.

#### Bài tập 30 – Chương 1 (tr. 47) — Rút bi từ 3 loại hộp (Đầy đủ + Bayes chuẩn)

**Đề bài:**

Ta có $10$ hộp bi gồm: $4$ hộp loại I (mỗi hộp $3$ trắng, $5$ đỏ), $3$ hộp loại II (mỗi hộp $4$ trắng, $6$ đỏ) và $3$ hộp loại III (mỗi hộp $2$ trắng, $5$ đỏ).  
a) Rút hú họa một hộp và từ đó lấy ngẫu nhiên $1$ bi. Tìm xác suất được bi đỏ.  
b) Rút hú họa một hộp và lấy ngẫu nhiên $1$ bi thì được bi trắng. Tìm xác suất viên bi đó rút ra từ hộp loại II.

> **Gợi ý:** Hệ đầy đủ $A_1, A_2, A_3$ là chọn hộp loại I, II, III với xác suất $0{,}4; 0{,}3; 0{,}3$.

**Lời giải chi tiết:**

- **Bước 1: Lập hệ đầy đủ:**

Gọi $A_1, A_2, A_3$ là biến cố chọn hộp loại I, II, III: $P(A_1) = 0{,}4$, $P(A_2) = 0{,}3$, $P(A_3) = 0{,}3$.  
Gọi $D$ là biến cố lấy được bi đỏ, $T = \overline{D}$ là bi trắng.

- **Bước 2: Câu a) Áp dụng công thức xác suất đầy đủ:**

$$P(D) = P(A_1)P(D|A_1) + P(A_2)P(D|A_2) + P(A_3)P(D|A_3)$$
$$P(D) = \frac{4}{10}\cdot\frac{5}{8} + \frac{3}{10}\cdot\frac{6}{10} + \frac{3}{10}\cdot\frac{5}{7} = \frac{1}{4} + \frac{9}{50} + \frac{3}{14} = \frac{451}{700} \approx 0{,}6443.$$

- **Bước 3: Câu b) Áp dụng công thức Bayes cho bi trắng:**

Ta có $P(T) = 1 - P(D) = \dfrac{249}{700}$, và $P(T|A_2) = \dfrac{4}{10} = \dfrac{2}{5}$. Suy ra:
$$P(A_2|T) = \frac{P(A_2)P(T|A_2)}{P(T)} = \frac{\frac{3}{10}\cdot\frac{4}{10}}{\frac{249}{700}} = \frac{84}{249} = \frac{28}{83} \approx 0{,}3373.$$

**Đáp số:** a) $P(D) = \dfrac{451}{700} \approx 0{,}6443$;   b) $P(A_2|T) = \dfrac{28}{83} \approx 0{,}3373$.

#### Bài tập 31 – Chương 1 (tr. 47) — Lấy sản phẩm qua 2 bước từ 2 lô hàng

**Đề bài:**

Có $2$ lô sản phẩm. Lô $1$ có $10$ sản phẩm loại I và $2$ sản phẩm loại II. Lô $2$ có $16$ sản phẩm loại I và $4$ sản phẩm loại II. Từ mỗi lô ta lấy ngẫu nhiên ra $1$ sản phẩm. Sau đó trong $2$ sản phẩm thu được ta lại lấy hú họa ra $1$ sản phẩm. Tìm xác suất để sản phẩm lấy ra sau cùng là sản phẩm loại I.

> **Gợi ý:** Có thể lập hệ đầy đủ gồm $4$ trạng thái của cặp sản phẩm rút ra ở bước $1$, hoặc dùng hệ đầy đủ chọn ngẫu nhiên sản phẩm của Lô $1$ hay Lô $2$ với xác suất $1/2$.

**Lời giải chi tiết:**

- **Bước 1: Xác suất lấy loại I từ mỗi lô:**

- Lô $1$ có $12$ sản phẩm ($10$ loại I, $2$ loại II): $p_1 = \dfrac{10}{12} = \dfrac{5}{6}$, $q_1 = \dfrac{1}{6}$.  
- Lô $2$ có $20$ sản phẩm ($16$ loại I, $4$ loại II): $p_2 = \dfrac{16}{20} = \dfrac{4}{5}$, $q_2 = \dfrac{1}{5}$.

- **Bước 2: Áp dụng công thức xác suất đầy đủ:**

Gọi $A$ là biến cố sản phẩm lấy sau cùng là loại I. Xét $4$ trường hợp đầy đủ của cặp sản phẩm rút ra ở bước $1$:  
- $H_1$ (cả hai đều loại I): $P(H_1) = \dfrac{5}{6}\cdot\dfrac{4}{5} = \dfrac{20}{30}$, $P(A|H_1) = 1$.  
- $H_2$ (I từ Lô $1$, II từ Lô $2$): $P(H_2) = \dfrac{5}{6}\cdot\dfrac{1}{5} = \dfrac{5}{30}$, $P(A|H_2) = \dfrac{1}{2}$.  
- $H_3$ (II từ Lô $1$, I từ Lô $2$): $P(H_3) = \dfrac{1}{6}\cdot\dfrac{4}{5} = \dfrac{4}{30}$, $P(A|H_3) = \dfrac{1}{2}$.  
- $H_4$ (cả hai đều loại II): $P(H_4) = \dfrac{1}{6}\cdot\dfrac{1}{5} = \dfrac{1}{30}$, $P(A|H_4) = 0$.  
Vậy:
$$P(A) = \frac{20}{30}\cdot 1 + \frac{5}{30}\cdot\frac{1}{2} + \frac{4}{30}\cdot\frac{1}{2} + 0 = \frac{24{,}5}{30} = \frac{49}{60} \approx 0{,}8167.$$
*(Cách nhanh: Chọn ngẫu nhiên $1$ trong $2$ sản phẩm đồng nghĩa chọn sản phẩm từ Lô $1$ hoặc Lô $2$ với xác suất $\frac{1}{2}$, nên $P(A) = \frac{1}{2}\cdot\frac{5}{6} + \frac{1}{2}\cdot\frac{4}{5} = \frac{49}{60}$.)*

**Đáp số:** $P(A) = \dfrac{49}{60} \approx 0{,}8167$.

#### Bài tập 32 – Chương 1 (tr. 47) — Sinh đôi thật và giả sinh đôi (Công thức Bayes dạng tham số)

**Đề bài:**

Ta biết rằng các trẻ sinh đôi có thể là sinh đôi thật (do $1$ trứng sinh ra), trong trường hợp đó chúng cùng giới; hoặc giả sinh đôi (do $2$ trứng sinh ra), trong trường hợp đó xác suất để chúng cùng giới là $\dfrac{1}{2}$. Giả thiết rằng đã biết xác suất $p$ để trong một họ có $2$ trẻ sinh đôi là sinh đôi thật ($0 \lt p \lt 1$).  
a) Tìm xác suất để hai trẻ sinh đôi là sinh đôi thật biết rằng chúng cùng giới.  
b) Tìm xác suất để hai trẻ sinh đôi là giả sinh đôi biết rằng chúng khác giới.

> **Gợi ý:** Hệ đầy đủ gồm $T$ (sinh đôi thật, $P(T)=p$) và $G$ (giả sinh đôi, $P(G)=1-p$). Gọi $C$ là cùng giới: $P(C|T) = 1$, $P(C|G) = 1/2$.

**Lời giải chi tiết:**

- **Bước 1: Lập hệ đầy đủ:**

Gọi $T$ là biến cố cặp sinh đôi thật ($P(T) = p$), $G = \overline{T}$ là biến cố cặp giả sinh đôi ($P(G) = 1 - p$).  
Gọi $C$ là biến cố hai trẻ cùng giới ($\overline{C}$ là khác giới). Theo đề:  
- $P(C|T) = 1 \implies P(\overline{C}|T) = 0$.  
- $P(C|G) = \dfrac{1}{2} \implies P(\overline{C}|G) = \dfrac{1}{2}$.

- **Bước 2: Câu a) Sinh đôi thật biết cùng giới:**

Áp dụng công thức Bayes:
$$P(T|C) = \frac{P(T)\, P(C|T)}{P(T)\, P(C|T) + P(G)\, P(C|G)} = \frac{p \cdot 1}{p \cdot 1 + (1-p)\cdot \frac{1}{2}} = \frac{2p}{p + 1}.$$

- **Bước 3: Câu b) Giả sinh đôi biết khác giới:**

Vì sinh đôi thật luôn cùng giới ($P(\overline{C}|T) = 0$) nên hễ khác giới thì chắc chắn là giả sinh đôi:
$$P(G|\overline{C}) = \frac{(1-p)\cdot \frac{1}{2}}{p\cdot 0 + (1-p)\cdot \frac{1}{2}} = 1.$$

**Đáp số:** a) $P(T|C) = \dfrac{2p}{p+1}$;   b) $P(G|\overline{C}) = 1$.

#### Bài tập 33 – Chương 1 (tr. 47–48, có HDG) — Phân loại bệnh nhân hô hấp (Viêm phổi & Hen suyễn)

**Đề bài:**

Một phòng khám phân loại bệnh nhân mắc bệnh về hô hấp thành hai nhóm: nhóm $A$ là bệnh nhân bị viêm phổi, nhóm $B$ là bệnh nhân bị hen suyễn. Giả sử xác suất một bệnh nhân bất kỳ thuộc nhóm $A$ là $p$. Khi xét một bệnh nhân bất kỳ: nếu thuộc nhóm $A$, xác suất bị ho kéo dài là $0{,}8$; nếu thuộc nhóm $B$, xác suất bị ho kéo dài là $0{,}3$. Hãy tính:  
a) Xác suất để bệnh nhân thuộc nhóm $A$ biết rằng người đó bị ho kéo dài.  
b) Xác suất để bệnh nhân thuộc nhóm $B$ biết rằng người đó không bị ho kéo dài.

> **Gợi ý:** Áp dụng công thức Bayes cho hệ đầy đủ $\{A, B\}$ với $P(A) = p$, $P(B) = 1-p$, và biến cố $H$: bị ho kéo dài.

**Lời giải chi tiết:**

- **Bước 1: Đặt biến cố và thông số:**

Gọi $A$: bệnh nhân viêm phổi ($P(A)=p$), $B$: hen suyễn ($P(B)=1-p$), $H$: bị ho kéo dài ($\overline{H}$: không bị ho kéo dài).  
Ta có $P(H|A) = 0{,}8 \Rightarrow P(\overline{H}|A) = 0{,}2$; và $P(H|B) = 0{,}3 \Rightarrow P(\overline{H}|B) = 0{,}7$.

- **Bước 2: Câu a) Thuộc nhóm A biết bị ho kéo dài:**

$$P(A|H) = \frac{P(A)\, P(H|A)}{P(A)\, P(H|A) + P(B)\, P(H|B)} = \frac{0{,}8p}{0{,}8p + 0{,}3(1-p)} = \frac{8p}{5p + 3}.$$

- **Bước 3: Câu b) Thuộc nhóm B biết không bị ho kéo dài:**

$$P(B|\overline{H}) = \frac{P(B)\, P(\overline{H}|B)}{P(A)\, P(\overline{H}|A) + P(B)\, P(\overline{H}|B)} = \frac{0{,}7(1-p)}{0{,}2p + 0{,}7(1-p)} = \frac{7(1-p)}{7 - 5p}.$$

**Đáp số:** a) $P(A|H) = \dfrac{0{,}8p}{0{,}8p + 0{,}3(1-p)} = \dfrac{8p}{5p+3}$;   b) $P(B|\overline{H}) = \dfrac{0{,}7(1-p)}{0{,}2p + 0{,}7(1-p)} = \dfrac{7(1-p)}{7-5p}$.

#### Bài tập 34 – Chương 1 (tr. 48) — Phản ứng chẩn đoán bệnh với tỷ lệ dương tính giả 20%

**Đề bài:**

Biết rằng tỷ lệ người mắc bệnh nào đó ở địa phương nào đó là $2\%$. Người ta sử dụng một phản ứng mà nếu người bị bệnh thì phản ứng luôn dương tính, nếu không bị bệnh thì phản ứng có thể dương tính với xác suất $0{,}20$.  
a) Tìm xác suất phản ứng dương tính.  
b) Tìm xác suất bị bệnh, không bị bệnh trong nhóm người có phản ứng dương tính.  
c) Qua phương pháp thử này ta có thể ước lượng tỷ lệ mắc bệnh như thế nào?

> **Gợi ý:** Gọi $D$ là bị bệnh ($P(D)=0{,}02$), $P(+|D)=1$, $P(+|\overline{D})=0{,}20$. Câu c) tương tự Bài tập 35c): liên hệ tỷ lệ dương tính quan sát $r$ với tỷ lệ mắc bệnh thực $p$ qua $r = p\cdot 1 + (1-p)\cdot 0{,}20$.

**Lời giải chi tiết:**

- **Bước 1: Câu a) Xác suất phản ứng dương tính:**

Gọi $D$ là người bị bệnh ($P(D)=0{,}02$), $\overline{D}$ là không bị bệnh ($P(\overline{D})=0{,}98$), $+$ là phản ứng dương tính. Ta có $P(+|D) = 1$, $P(+|\overline{D}) = 0{,}20$.
$$P(+) = P(D)P(+|D) + P(\overline{D})P(+|\overline{D}) = 0{,}02 \cdot 1 + 0{,}98 \cdot 0{,}20 = 0{,}02 + 0{,}196 = 0{,}216.$$

- **Bước 2: Câu b) Công thức Bayes cho nhóm dương tính:**

$$P(D|+) = \frac{0{,}02 \cdot 1}{0{,}216} = \frac{5}{54} \approx 0{,}0926 \ (9{,}26\%).$$
$$P(\overline{D}|+) = 1 - \frac{5}{54} = \frac{49}{54} \approx 0{,}9074 \ (90{,}74\%).$$

- **Bước 3: Câu c) Ước lượng tỷ lệ mắc bệnh qua phương pháp thử:**

Gọi $r$ là tỷ lệ dương tính quan sát được trên một quần thể bất kỳ có tỷ lệ mắc bệnh $p$. Theo công thức xác suất đầy đủ:
$$r = p \cdot 1 + (1-p) \cdot 0{,}20 = 0{,}20 + 0{,}80p \implies \hat{p} = \frac{r - 0{,}20}{0{,}80} \quad (r \ge 0{,}20).$$
Với kết quả ở câu a) ($r = 0{,}216$), ta thu lại được $\hat{p} = \dfrac{0{,}216 - 0{,}20}{0{,}80} = 0{,}02 = 2\%$.  
*Nhận xét thực tế:* Vì tỷ lệ dương tính giả khá cao ($20\%$) nên một cá nhân có phản ứng dương tính chỉ có $9{,}26\%$ khả năng thật sự mắc bệnh; phương pháp này chỉ phù hợp sàng lọc sơ bộ hoặc ước lượng tỷ lệ bệnh cộng đồng qua công thức hiệu chỉnh $\hat{p} = \dfrac{r - 0{,}20}{0{,}80}$.

**Đáp số:** a) $0{,}216$ ($21{,}6\%$);   b) $P(D|+) = \dfrac{5}{54} \approx 9{,}26\%$, $P(\overline{D}|+) = \dfrac{49}{54} \approx 90{,}74\%$;   c) Công thức ước lượng $\hat{p} = \dfrac{r - 0{,}20}{0{,}80}$ (với $r = 0{,}216$ cho $2\%$).

#### Bài tập 35 – Chương 1 (tr. 48–50, có HDG) — Xét nghiệm sàng lọc bệnh & Ước lượng tỷ lệ thực

**Đề bài:**

Biết tỷ lệ người mắc một bệnh ở địa phương là $1{,}5\%$. Dùng một xét nghiệm: nếu bị bệnh thì dương tính với xác suất $0{,}98$; nếu không bệnh thì dương tính giả với xác suất $0{,}05$.  
a) Tìm xác suất một người xét nghiệm cho kết quả dương tính.  
b) Tìm xác suất người đó bị bệnh và không bị bệnh trong nhóm dương tính.  
c) Nếu trong chương trình sàng lọc rộng, tỷ lệ dương tính quan sát được là $6\%$, hãy ước lượng tỷ lệ mắc bệnh thực sự trong cộng đồng.

> **Gợi ý:** Câu c) đặt tỷ lệ mắc bệnh thực cần tìm là $p$, giải phương trình xác suất đầy đủ $P(+) = 0{,}06$.

**Lời giải chi tiết:**

- **Bước 1: Câu a) Xác suất dương tính:**

Gọi $D$ là bị bệnh ($P(D)=0{,}015$), $\overline{D}$ là không bệnh ($P(\overline{D})=0{,}985$).  
$$P(+) = 0{,}015 \cdot 0{,}98 + 0{,}985 \cdot 0{,}05 = 0{,}0147 + 0{,}04925 = 0{,}06395.$$

- **Bước 2: Câu b) Công thức Bayes:**

$$P(D|+) = \frac{0{,}0147}{0{,}06395} \approx 0{,}229867 \ (22{,}99\%)$$
$$P(\overline{D}|+) = 1 - P(D|+) \approx 0{,}770133 \ (77{,}01\%)$$
*Ý nghĩa thực tế:* Dù xét nghiệm nhạy $98\%$, nhưng vì bệnh hiếm nên phần lớn ca dương tính vẫn là dương tính giả!

- **Bước 3: Câu c) Bài toán ngược ước lượng tỷ lệ mắc bệnh:**

Đặt tỷ lệ mắc bệnh thực là $p$:
$$0{,}06 = p \cdot 0{,}98 + (1-p)\cdot 0{,}05 = 0{,}05 + 0{,}93p \implies p = \frac{0{,}01}{0{,}93} \approx 0{,}010753 \ (1{,}08\%).$$

**Đáp số:** a) $0{,}06395$;   b) $P(D|+) \approx 22{,}99\%$, $P(\overline{D}|+) \approx 77{,}01\%$;   c) $p \approx 1{,}08\%$.

#### Bài tập 36 – Chương 1 (tr. 50) — Câu cá ở 3 địa điểm (Kết hợp Nhị thức + Bayes)

**Đề bài:**

Một người có $3$ chỗ ưa thích như nhau để câu cá. Xác suất câu được cá ở những chỗ đó tương ứng là $0{,}6$; $0{,}7$ và $0{,}8$. Biết rằng ở một chỗ đã chọn, người đó thử câu $3$ lần và chỉ câu được $1$ con cá. Tìm xác suất để cá câu được ở chỗ thứ nhất.

> **Gợi ý:** Hệ đầy đủ $A_1, A_2, A_3$ có $P(A_i) = 1/3$. Xác suất câu $3$ lần được đúng $1$ con tại chỗ thứ $i$ là $P(B|A_i) = C_3^1 p_i (1-p_i)^2$.

**Lời giải chi tiết:**

- **Bước 1: Tính P(B|Ai) theo công thức Bernoulli:**

Gọi $A_1, A_2, A_3$ là biến cố chọn chỗ câu thứ $1, 2, 3$ với $P(A_1)=P(A_2)=P(A_3)=\dfrac{1}{3}$.  
Gọi $B$ là biến cố câu $3$ lần được đúng $1$ con cá: $P(B|A_i) = C_3^1 p_i (1-p_i)^2$.  
- $P(B|A_1) = 3 \cdot 0{,}6 \cdot 0{,}4^2 = 0{,}288$.  
- $P(B|A_2) = 3 \cdot 0{,}7 \cdot 0{,}3^2 = 0{,}189$.  
- $P(B|A_3) = 3 \cdot 0{,}8 \cdot 0{,}2^2 = 0{,}096$.

- **Bước 2: Áp dụng xác suất đầy đủ & Bayes:**

$$P(B) = \frac{1}{3}(0{,}288 + 0{,}189 + 0{,}096) = \frac{0{,}573}{3} = 0{,}191.$$
$$P(A_1|B) = \frac{\frac{1}{3}\cdot 0{,}288}{\frac{0{,}573}{3}} = \frac{0{,}288}{0{,}573} = \frac{96}{191} \approx 0{,}5026.$$

**Đáp số:** $P(A_1|B) = \dfrac{96}{191} \approx 0{,}5026$ ($50{,}26\%$).

#### Bài tập 37 – Chương 1 (tr. 50, có HDG) — Thợ săn 3 khu rừng (Kết hợp Nhị thức + Bayes)

**Đề bài:**

Một người thợ săn chọn ngẫu nhiên một trong ba khu rừng để đi săn với xác suất như nhau. Xác suất bắn trúng con thú ở ba khu rừng đó lần lượt là $0{,}5$; $0{,}6$ và $0{,}7$. Biết rằng người thợ săn bắn $4$ phát đạn và chỉ bắn trúng đúng $1$ con thú. Tính xác suất để phát bắn trúng đó xảy ra ở khu rừng thứ hai.

> **Gợi ý:** Tại khu rừng thứ $i$, xác suất bắn $4$ phát trúng $1$ theo công thức Bernoulli là $P(B|A_i) = C_4^1 p_i (1-p_i)^3$.

**Lời giải chi tiết:**

- **Bước 1: Tính P(B|Ai) bằng công thức Bernoulli:**

Gọi $A_1, A_2, A_3$ là chọn khu rừng $1, 2, 3$ với $P(A_i) = \dfrac{1}{3}$.  
Gọi $B$ là bắn $4$ phát trúng đúng $1$: $P(B|A_i) = C_4^1 p_i (1-p_i)^3$.  
- $P(B|A_1) = 4 \cdot 0{,}5 \cdot 0{,}5^3 = 0{,}25$.  
- $P(B|A_2) = 4 \cdot 0{,}6 \cdot 0{,}4^3 = 0{,}1536$.  
- $P(B|A_3) = 4 \cdot 0{,}7 \cdot 0{,}3^3 = 0{,}0756$.

- **Bước 2: Xác suất đầy đủ & Bayes:**

$$P(B) = \frac{1}{3}(0{,}25 + 0{,}1536 + 0{,}0756) = \frac{0{,}4792}{3} \approx 0{,}159733$$
$$P(A_2|B) = \frac{\frac{1}{3}\cdot 0{,}1536}{\frac{0{,}4792}{3}} = \frac{0{,}1536}{0{,}4792} \approx 0{,}320534.$$

**Đáp số:** $P(A_2|B) \approx 0{,}3205$ (khoảng $32{,}05\%$).

#### Bài tập 49 – Chương 1 (tr. 54) — Bệnh bạch tạng trong làng (Tỷ lệ nam/nữ 12:13)

**Đề bài:**

Trong một làng tỷ lệ nam/nữ là $12:13$. Khả năng mắc bệnh bạch tạng ở nam là $0{,}6\%$, ở nữ là $0{,}35\%$.  
a) Khả năng gặp một người trong làng bị mắc bệnh bạch tạng là bao nhiêu?  
b) Gặp trong làng một người không mắc bệnh. Khả năng người gặp đó là nữ cao hơn hay là nam cao hơn?

> **Gợi ý:** Từ tỷ lệ $12:13$ suy ra $P(\text{Nam}) = \dfrac{12}{25} = 0{,}48$, $P(\text{Nữ}) = \dfrac{13}{25} = 0{,}52$. Câu b) tính $P(\text{Nam}|\overline{B})$ và $P(\text{Nữ}|\overline{B})$ theo Bayes.

**Lời giải chi tiết:**

- **Bước 1: Câu a) Áp dụng công thức xác suất đầy đủ:**

Gọi $A_1, A_2$ là biến cố gặp người nam, người nữ: $P(A_1) = \dfrac{12}{12+13} = 0{,}48$, $P(A_2) = \dfrac{13}{25} = 0{,}52$.  
Gọi $B$ là biến cố người đó mắc bệnh bạch tạng: $P(B|A_1) = 0{,}006$, $P(B|A_2) = 0{,}0035$.
$$P(B) = 0{,}48 \cdot 0{,}006 + 0{,}52 \cdot 0{,}0035 = 0{,}00288 + 0{,}00182 = 0{,}0047 \ (0{,}47\%).$$

- **Bước 2: Câu b) Công thức Bayes cho người không mắc bệnh:**

Xác suất không mắc bệnh là $P(\overline{B}) = 1 - 0{,}0047 = 0{,}9953$.  
- $P(A_1|\overline{B}) = \dfrac{0{,}48 \cdot (1 - 0{,}006)}{0{,}9953} = \dfrac{0{,}47712}{0{,}9953} = \dfrac{23\,856}{49\,765} \approx 0{,}4794$.  
- $P(A_2|\overline{B}) = \dfrac{0{,}52 \cdot (1 - 0{,}0035)}{0{,}9953} = \dfrac{0{,}51818}{0{,}9953} = \dfrac{25\,909}{49\,765} \approx 0{,}5206$.  
Vậy khả năng người đó là **nữ** cao hơn.

**Đáp số:** a) $0{,}0047$ ($0{,}47\%$);   b) Khả năng là **nữ** cao hơn ($0{,}5206 \gt 0{,}4794$).

#### Bài tập 50 – Chương 1 (tr. 54) — Rút 2 lần có hoàn lại từ lô hàng chưa biết (Bayes cập nhật)

**Đề bài:**

Có $2$ lô sản phẩm. Lô I gồm $90\%$ chính phẩm. Lô II có tỷ lệ phế phẩm/chính phẩm là $1/4$. Lấy ngẫu nhiên ra một lô rồi từ đó lấy ngẫu nhiên một sản phẩm thì được chính phẩm. Trả sản phẩm này trở lại lô của nó. Từ lô này ta lại lấy ra một sản phẩm. Tìm xác suất để lấy phải phế phẩm.

> **Gợi ý:** Lô II có $\text{phế} / \text{chính} = 1/4 \Rightarrow 80\%$ chính phẩm, $20\%$ phế phẩm. Dùng Bayes tính xác suất hậu nghiệm $P(L_1|C_1)$ và $P(L_2|C_1)$ sau lần lấy đầu, rồi dùng xác suất đầy đủ cho lần lấy thứ $2$.

**Lời giải chi tiết:**

- **Bước 1: Xác suất tiên nghiệm và tỷ lệ từng lô:**

Gọi $L_1, L_2$ là biến cố chọn được Lô I, Lô II với $P(L_1) = P(L_2) = 0{,}5$.  
- Lô I: $P(C|L_1) = 0{,}9 \Rightarrow P(P|L_1) = 0{,}1$.  
- Lô II có $\frac{\text{phế}}{\text{chính}} = \frac{1}{4}$ nên $P(C|L_2) = \frac{4}{1+4} = 0{,}8 \Rightarrow P(P|L_2) = 0{,}2$.

- **Bước 2: Cập nhật xác suất chọn lô bằng Bayes sau khi lấy được chính phẩm C1:**

Xác suất lần đầu lấy được chính phẩm ($C_1$):
$$P(C_1) = 0{,}5 \cdot 0{,}9 + 0{,}5 \cdot 0{,}8 = 0{,}85.$$
Xác suất hậu nghiệm của từng lô khi biết $C_1$ đã xảy ra:
$$P(L_1|C_1) = \frac{0{,}5 \cdot 0{,}9}{0{,}85} = \frac{9}{17}, \qquad P(L_2|C_1) = \frac{0{,}5 \cdot 0{,}8}{0{,}85} = \frac{8}{17}.$$

- **Bước 3: Xác suất lấy phải phế phẩm P2 ở lần thứ hai:**

Do đã trả sản phẩm lại lô cũ, thành phần lô giữ nguyên. Áp dụng công thức xác suất đầy đủ:
$$P(P_2|C_1) = P(L_1|C_1)\, P(P|L_1) + P(L_2|C_1)\, P(P|L_2) = \frac{9}{17}\cdot 0{,}1 + \frac{8}{17}\cdot 0{,}2 = \frac{2{,}5}{17} = \frac{5}{34} \approx 0{,}1471.$$

**Đáp số:** $P(P_2|C_1) = \dfrac{5}{34} \approx 0{,}1471$.

#### Bài tập 51 – Chương 1 (tr. 54) — Chuyển thỏ giữa hai chuồng & Tìm nguồn gốc thỏ trắng

**Đề bài:**

Có hai chuồng thỏ. Chuồng thứ nhất có $5$ con thỏ đen và $10$ con thỏ trắng. Chuồng thứ hai có $3$ con thỏ trắng và $7$ con thỏ đen. Từ chuồng thứ hai ta bắt ngẫu nhiên một con thỏ cho vào chuồng thứ nhất, rồi sau đó lại bắt ngẫu nhiên một con thỏ từ chuồng thứ nhất ra thì được một thỏ trắng. Tính xác suất để thỏ trắng này là của chuồng thứ nhất.

> **Gợi ý:** Gọi $H_1, H_2$ là con thỏ chuyển từ chuồng $2$ sang là trắng ($3/10$) hoặc đen ($7/10$). Chú ý ở nhánh $H_1$, chuồng $1$ có $11$ thỏ trắng nhưng chỉ có $10$ con là của chuồng thứ nhất!

**Lời giải chi tiết:**

- **Bước 1: Xác suất lấy được thỏ trắng ở bước 2:**

Chuồng $1$ ban đầu có $15$ con ($10$ trắng, $5$ đen); chuồng $2$ có $10$ con ($3$ trắng, $7$ đen).  
Gọi $H_1, H_2$ là biến cố con chuyển từ chuồng $2$ sang là trắng, đen: $P(H_1) = \dfrac{3}{10}$, $P(H_2) = \dfrac{7}{10}$.  
Gọi $T$ là biến cố con bắt ra từ chuồng $1$ là thỏ trắng:  
- Nếu $H_1$: chuồng $1$ có $11$ trắng, $5$ đen $\Rightarrow P(T|H_1) = \dfrac{11}{16}$.  
- Nếu $H_2$: chuồng $1$ có $10$ trắng, $6$ đen $\Rightarrow P(T|H_2) = \dfrac{10}{16}$.  
Vậy:
$$P(T) = \frac{3}{10}\cdot\frac{11}{16} + \frac{7}{10}\cdot\frac{10}{16} = \frac{33 + 70}{160} = \frac{103}{160}.$$

- **Bước 2: Xác suất thỏ trắng bắt ra thuộc chuồng thứ nhất:**

Gọi $C_1$ là biến cố con thỏ bắt ra vốn của chuồng thứ nhất. Sau khi chuyển thêm $1$ con, chuồng $1$ luôn có đúng $10$ con thỏ trắng gốc chuồng $1$ trong tổng số $16$ con, nên:
$$P(T \cap C_1) = \frac{3}{10}\cdot\frac{10}{16} + \frac{7}{10}\cdot\frac{10}{16} = \frac{10}{16} = \frac{100}{160}.$$
Suy ra:
$$P(C_1 | T) = \frac{P(T \cap C_1)}{P(T)} = \frac{100/160}{103/160} = \frac{100}{103} \approx 0{,}9709.$$

**Đáp số:** $P(C_1|T) = \dfrac{100}{103} \approx 0{,}9709$.

#### Bài tập 52 – Chương 1 (tr. 54–55) — Dồn gà từ 2 chuồng sang chuồng thứ 3

**Đề bài:**

Một chuồng gà có $9$ con mái và $1$ con trống, chuồng gà kia có $1$ con mái và $5$ con trống. Từ mỗi chuồng ta bắt ngẫu nhiên ra $1$ con để làm thịt. Các con gà còn lại được dồn vào một chuồng thứ $3$. Từ chuồng thứ $3$ này lại bắt ngẫu nhiên $1$ con gà. Tính xác suất để bắt được con gà trống.

> **Gợi ý:** Lập hệ đầy đủ gồm $4$ khả năng khi bắt $1$ con từ chuồng $1$ và $1$ con từ chuồng $2$: (Mái, Mái), (Mái, Trống), (Trống, Mái), (Trống, Trống). Chuồng $3$ luôn có $(10-1)+(6-1) = 14$ con.

**Lời giải chi tiết:**

- **Bước 1: Lập hệ đầy đủ 4 trạng thái bắt gà làm thịt:**

Chuồng $1$ có $10$ con ($9$ mái, $1$ trống); chuồng $2$ có $6$ con ($1$ mái, $5$ trống). Sau khi bắt mỗi chuồng $1$ con, chuồng $3$ có $9 + 5 = 14$ con.  
Xét $4$ biến cố xung khắc đầy đủ khi bắt từ chuồng $1$ và $2$:  
- $H_{MM}$ (1 mái, 1 mái): $P(H_{MM}) = \dfrac{9}{10}\cdot\dfrac{1}{6} = \dfrac{9}{60}$, chuồng $3$ còn $1+5=6$ trống.  
- $H_{MT}$ (1 mái, 1 trống): $P(H_{MT}) = \dfrac{9}{10}\cdot\dfrac{5}{6} = \dfrac{45}{60}$, chuồng $3$ còn $1+4=5$ trống.  
- $H_{TM}$ (1 trống, 1 mái): $P(H_{TM}) = \dfrac{1}{10}\cdot\dfrac{1}{6} = \dfrac{1}{60}$, chuồng $3$ còn $0+5=5$ trống.  
- $H_{TT}$ (1 trống, 1 trống): $P(H_{TT}) = \dfrac{1}{10}\cdot\dfrac{5}{6} = \dfrac{5}{60}$, chuồng $3$ còn $0+4=4$ trống.

- **Bước 2: Áp dụng công thức xác suất đầy đủ:**

Gọi $A$ là biến cố bắt được gà trống từ chuồng $3$:
$$P(A) = \frac{9}{60}\cdot\frac{6}{14} + \frac{45}{60}\cdot\frac{5}{14} + \frac{1}{60}\cdot\frac{5}{14} + \frac{5}{60}\cdot\frac{4}{14} = \frac{54 + 225 + 5 + 20}{840} = \frac{304}{840} = \frac{38}{105} \approx 0{,}3619.$$

**Đáp số:** $P(A) = \dfrac{38}{105} \approx 0{,}3619$.

#### Bài tập 53 – Chương 1 (tr. 55) — Tỷ lệ bóng đèn đạt chuẩn sau khâu kiểm tra chất lượng

**Đề bài:**

Một nhà máy sản xuất bóng đèn có tỷ lệ bóng đèn đạt tiêu chuẩn là $80\%$. Trước khi xuất xưởng, mỗi bóng đèn đều qua kiểm tra chất lượng. Vì kiểm tra không hoàn hảo, một bóng đèn tốt có xác suất $0{,}9$ được công nhận là tốt, và một bóng đèn hỏng có xác suất $0{,}95$ bị loại bỏ. Hãy tính tỷ lệ đạt tiêu chuẩn sau khi qua khâu kiểm tra chất lượng sản phẩm.

> **Gợi ý:** 'Sau khi qua khâu kiểm tra' nghĩa là chỉ xét những bóng ĐƯỢC CÔNG NHẬN LÀ TỐT (xuất xưởng). Cần dùng Bayes để tính $P(\text{Tốt} \mid \text{Công nhận tốt})$.

**Lời giải chi tiết:**

- **Bước 1: Phân tích điều kiện bài toán:**

Gọi $T$ là bóng đạt chuẩn ($P(T)=0{,}80$), $\overline{T}$ là bóng hỏng ($P(\overline{T})=0{,}20$).  
Gọi $C$ là biến cố bóng được công nhận tốt (cho xuất xưởng).  
- $P(C|T) = 0{,}90$.  
- Bóng hỏng bị loại bỏ với xác suất $0{,}95 \implies$ được công nhận nhầm là tốt với xác suất $P(C|\overline{T}) = 1 - 0{,}95 = 0{,}05$.

- **Bước 2: Áp dụng xác suất đầy đủ & Bayes:**

Tỷ lệ bóng được xuất xưởng: $P(C) = 0{,}80 \cdot 0{,}90 + 0{,}20 \cdot 0{,}05 = 0{,}72 + 0{,}01 = 0{,}73$.  
Tỷ lệ bóng thật sự đạt chuẩn trong số được xuất xưởng:
$$P(T|C) = \frac{0{,}80 \cdot 0{,}90}{0{,}73} = \frac{0{,}72}{0{,}73} \approx 0{,}986301 \ (98{,}63\%).$$

**Đáp số:** Tỷ lệ đạt chuẩn sau kiểm tra là $\dfrac{72}{73} \approx 98{,}63\%$.

#### Bài tập 54 – Chương 1 (tr. 55) — Xác định nhóm xạ thủ có khả năng cao nhất khi bắn trượt

**Đề bài:**

Có $4$ nhóm xạ thủ tập bắn. Nhóm thứ nhất có $5$ người, nhóm thứ hai có $7$ người, nhóm thứ $3$ có $4$ người và nhóm thứ $4$ có $2$ người. Xác suất bắn trúng đích của mỗi người trong $4$ nhóm theo thứ tự là $0{,}8$; $0{,}7$; $0{,}6$; $0{,}5$. Chọn ngẫu nhiên một xạ thủ và xạ thủ này bắn trượt. Hãy xác định xem xạ thủ này có khả năng thuộc nhóm nào nhất *(đề gốc in nhầm "nhóm này nhất")*.

> **Gợi ý:** Tổng số xạ thủ là $5+7+4+2 = 18$, suy ra $P(H_i) = n_i/18$. Xác suất bắn trượt ở mỗi nhóm là $1 - p_i$. Tính và so sánh $P(H_i|M)$ bằng công thức Bayes (thực chất chỉ cần so sánh tử số $P(H_i)P(M|H_i)$).

**Lời giải chi tiết:**

- **Bước 1: Xác suất tiên nghiệm và xác suất trượt từng nhóm:**

Tổng số xạ thủ là $5 + 7 + 4 + 2 = 18$. Gọi $H_1, H_2, H_3, H_4$ là biến cố xạ thủ được chọn thuộc nhóm $1, 2, 3, 4$; $M$ là biến cố bắn trượt:  
- $P(H_1) = \dfrac{5}{18}$,   $P(M|H_1) = 1 - 0{,}8 = 0{,}2$.  
- $P(H_2) = \dfrac{7}{18}$,   $P(M|H_2) = 1 - 0{,}7 = 0{,}3$.  
- $P(H_3) = \dfrac{4}{18}$,   $P(M|H_3) = 1 - 0{,}6 = 0{,}4$.  
- $P(H_4) = \dfrac{2}{18}$,   $P(M|H_4) = 1 - 0{,}5 = 0{,}5$.

- **Bước 2: Xác suất đầy đủ P(M) và xác suất Bayes:**

$$P(M) = \frac{5\cdot 0{,}2 + 7\cdot 0{,}3 + 4\cdot 0{,}4 + 2\cdot 0{,}5}{18} = \frac{1{,}0 + 2{,}1 + 1{,}6 + 1{,}0}{18} = \frac{5{,}7}{18} = \frac{19}{60} \approx 0{,}3167.$$
Áp dụng công thức Bayes cho từng nhóm:  
- $P(H_1|M) = \dfrac{1{,}0}{5{,}7} = \dfrac{10}{57} \approx 0{,}1754$.  
- $P(H_2|M) = \dfrac{2{,}1}{5{,}7} = \dfrac{7}{19} \approx 0{,}3684$.  
- $P(H_3|M) = \dfrac{1{,}6}{5{,}7} = \dfrac{16}{57} \approx 0{,}2807$.  
- $P(H_4|M) = \dfrac{1{,}0}{5{,}7} = \dfrac{10}{57} \approx 0{,}1754$.

**Đáp số:** Xạ thủ có khả năng thuộc **nhóm thứ hai** nhất với xác suất $P(H_2|M) = \dfrac{7}{19} \approx 36{,}84\%$.

#### Bài tập 55 – Chương 1 (tr. 55) — Tỷ lệ bệnh nhân được chữa khỏi bệnh trong bệnh viện

**Đề bài:**

Trong số bệnh nhân ở một bệnh viện có $50\%$ điều trị bệnh $A$; $30\%$ điều trị bệnh $B$ và $20\%$ điều trị bệnh $C$. Xác suất để điều trị khỏi các bệnh $A$, $B$ và $C$ trong bệnh viện này tương ứng là $0{,}7$; $0{,}8$; $0{,}9$. Hãy tính tỷ lệ bệnh nhân đã được chữa khỏi bệnh.

> **Gợi ý:** Hệ đầy đủ $\{A, B, C\}$ với $0{,}5; 0{,}3; 0{,}2$. Dùng công thức xác suất đầy đủ.

**Lời giải chi tiết:**

- **Bước 1: Lập hệ đầy đủ và áp dụng công thức xác suất đầy đủ:**

Gọi $A, B, C$ là biến cố bệnh nhân điều trị bệnh $A, B, C$ ($P(A)=0{,}5$, $P(B)=0{,}3$, $P(C)=0{,}2$).  
Gọi $K$ là biến cố bệnh nhân được chữa khỏi bệnh với $P(K|A)=0{,}7$, $P(K|B)=0{,}8$, $P(K|C)=0{,}9$.  
Áp dụng công thức xác suất đầy đủ:
$$P(K) = 0{,}5 \cdot 0{,}7 + 0{,}3 \cdot 0{,}8 + 0{,}2 \cdot 0{,}9 = 0{,}35 + 0{,}24 + 0{,}18 = 0{,}77.$$

**Đáp số:** Tỷ lệ bệnh nhân được chữa khỏi bệnh là $0{,}77$ ($77\%$).

### Dạng 1.5: Dãy phép thử Bernoulli & Tìm k0, n tối thiểu (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Thực hiện n lần lặp độc lập với xác suất p không đổi; hỏi xác suất trúng k lần, tìm số lần có khả năng nhất k_0, hoặc tìm n nhỏ nhất sao cho P(ít nhất 1) >= alpha.
- **Lưu ý bẫy hay sai:** ⚠️ Khi giải (1-p)^n <= 1 - alpha bằng logarit, vì ln(1-p) < 0 nên PHẢI ĐỔI CHIỀU bất đẳng thức: n >= ln(1-alpha)/ln(1-p), rồi làm tròn LÊN (ceil). | ⚠️ Trong bài thi trắc nghiệm cộng điểm đúng / trừ điểm sai, luôn lập phương trình tổng điểm S = a*k - b*(n-k) để tìm đúng k.

#### Bài tập 18 – Chương 1 (tr. 44) — Phát tín hiệu lặp lại & Tìm số lần phát tối thiểu

**Đề bài:**

Tín hiệu thông tin được phát $3$ lần độc lập với xác suất thu được ở mỗi lần là $0{,}4$.  
a) Tìm xác suất để nguồn thu nhận được thông tin đó.  
b) Nếu muốn xác suất thu được thông tin lên tới ít nhất $0{,}9$ thì phải phát bao nhiêu lần?

> **Gợi ý:** Nguồn thu nhận được thông tin $\Leftrightarrow$ thu được ít nhất $1$ lần. Dùng biến cố đối $1 - (1-0{,}4)^n$.

**Lời giải chi tiết:**

- **Bước 1: Câu a) Phát 3 lần:**

Áp dụng mô hình Bernoulli với $p = 0{,}4$, $q = 1 - 0{,}4 = 0{,}6$, $n = 3$.  
Nguồn thu nhận được thông tin khi thu được ít nhất $1$ lần trong $3$ lần phát:
$$P(\text{thu được}) = 1 - P(\text{trượt cả } 3\text{ lần}) = 1 - 0{,}6^3 = 1 - 0{,}216 = 0{,}784.$$

- **Bước 2: Câu b) Tìm số lần phát tối thiểu n:**

Yêu cầu $1 - 0{,}6^n \ge 0{,}9 \iff 0{,}6^n \le 0{,}1$. Lấy $\ln$ hai vế (đổi chiều vì $\ln(0{,}6) \lt 0$):
$$n \ge \frac{\ln(0{,}1)}{\ln(0{,}6)} \approx \frac{-2{,}30259}{-0{,}51083} \approx 4{,}5076.$$
Vì $n$ nguyên dương nên chọn $n_{\min} = \lceil 4{,}5076 \rceil = 5$ lần.  
*(Kiểm tra: $1 - 0{,}6^4 = 0{,}8704 \lt 0{,}9$; $1 - 0{,}6^5 = 0{,}92224 \ge 0{,}9$.)*

**Đáp số:** a) $0{,}784$;   b) Phải phát ít nhất $n = 5$ lần.

#### Bài tập 20 – Chương 1 (tr. 44–45) — Phân loại sọt cam từ mẫu 20 quả (tỷ lệ hỏng 3%)

**Đề bài:**

Một sọt cam rất lớn được phân loại theo cách sau: Chọn ngẫu nhiên $20$ quả cam làm mẫu đại diện. Nếu mẫu không có quả cam hỏng nào thì sọt cam được xếp loại $1$. Nếu mẫu có $1$ hoặc $2$ quả hỏng thì sọt cam được xếp loại $2$. Trong trường hợp còn lại (có từ $3$ quả hỏng trở lên) thì sọt cam được xếp loại $3$. Giả sử tỷ lệ cam hỏng của sọt cam là $3\%$. Hãy tính xác suất để:  
a) Sọt cam được xếp loại $1$.   b) Sọt cam được xếp loại $2$.   c) Sọt cam được xếp loại $3$.

> **Gợi ý:** Sọt cam rất lớn nên số quả hỏng $k$ trong $20$ quả tuân theo lược đồ Bernoulli với $n = 20$, $p = 0{,}03$, $q = 0{,}97$. Câu c) dùng $1 - P(\text{Loại 1}) - P(\text{Loại 2})$.

**Lời giải chi tiết:**

- **Bước 1: Thiết lập lược đồ Bernoulli:**

Do sọt cam rất lớn, chọn $20$ quả xem như $n = 20$ phép thử độc lập với xác suất gặp quả hỏng $p = 0{,}03$, $q = 0{,}97$. Xác suất có $k$ quả hỏng là $P_{20}(k) = C_{20}^k (0{,}03)^k (0{,}97)^{20-k}$.

- **Bước 2: Tính xác suất các loại 1, 2, 3:**

a) Xếp loại $1$ ($k = 0$):
$$P_{20}(0) = (0{,}97)^{20} \approx 0{,}543794.$$
b) Xếp loại $2$ ($k = 1$ hoặc $k = 2$):
$$P_{20}(1) = C_{20}^1 (0{,}03)(0{,}97)^{19} = 20\cdot 0{,}03\cdot (0{,}97)^{19} \approx 0{,}336368,$$
$$P_{20}(2) = C_{20}^2 (0{,}03)^2(0{,}97)^{18} = 190\cdot 0{,}0009\cdot (0{,}97)^{18} \approx 0{,}098830.$$
$$\implies P(\text{Loại 2}) = P_{20}(1) + P_{20}(2) \approx 0{,}435197.$$
c) Xếp loại $3$ ($k \ge 3$):
$$P(\text{Loại 3}) = 1 - P(\text{Loại 1}) - P(\text{Loại 2}) \approx 1 - 0{,}543794 - 0{,}435197 = 0{,}021008.$$

**Đáp số:** a) $\approx 0{,}5438$;   b) $\approx 0{,}4352$;   c) $\approx 0{,}0210$.

#### Bài tập 21 – Chương 1 (tr. 45) — Phân loại lô bóng đèn từ mẫu 15 bóng (tỷ lệ hỏng 5%)

**Đề bài:**

Một lô bóng đèn rất lớn được phân loại như sau: Chọn ngẫu nhiên $15$ bóng đèn làm mẫu kiểm tra. Nếu không có bóng nào bị hỏng, lô được xếp loại $A$; nếu có $1$ hoặc $2$ bóng bị hỏng, lô được xếp loại $B$; nếu có từ $3$ bóng hỏng trở lên, lô được xếp loại $C$. Giả sử tỷ lệ bóng đèn hỏng trong lô là $5\%$. Hãy tính xác suất để lô bóng đèn được xếp loại:  
a) Loại $A$.   b) Loại $B$.   c) Loại $C$.

> **Gợi ý:** Áp dụng lược đồ Bernoulli với $n = 15$, $p = 0{,}05$, $q = 0{,}95$.

**Lời giải chi tiết:**

- **Bước 1: Thiết lập lược đồ Bernoulli:**

Số bóng hỏng trong $15$ bóng tuân theo công thức Bernoulli với $n = 15$, $p = 0{,}05$, $q = 0{,}95$: $P_{15}(k) = C_{15}^k (0{,}05)^k (0{,}95)^{15-k}$.

- **Bước 2: Tính xác suất các loại A, B, C:**

a) Loại $A$ ($k = 0$):
$$P_{15}(0) = (0{,}95)^{15} \approx 0{,}463291.$$
b) Loại $B$ ($k \in \{1, 2\}$):
$$P_{15}(1) = 15\cdot 0{,}05\cdot (0{,}95)^{14} \approx 0{,}365756, \qquad P_{15}(2) = 105\cdot (0{,}05)^2(0{,}95)^{13} \approx 0{,}134752.$$
$$\implies P(\text{Loại B}) = 0{,}365756 + 0{,}134752 \approx 0{,}500509.$$
c) Loại $C$ ($k \ge 3$):
$$P(\text{Loại C}) = 1 - P(\text{Loại A}) - P(\text{Loại B}) \approx 1 - 0{,}463291 - 0{,}500509 = 0{,}036200.$$

**Đáp số:** a) $\approx 0{,}4633$;   b) $\approx 0{,}5005$;   c) $\approx 0{,}0362$.

#### Bài tập 22 – Chương 1 (tr. 45) — Kiểm tra tạp chất kiện gạo từ 30 nắm (tỷ lệ 4%)

**Đề bài:**

Một kiện gạo rất lớn được lấy mẫu để kiểm tra tạp chất. Chọn ngẫu nhiên $30$ nắm gạo từ kiện: nếu số nắm gạo chứa tạp chất là $0$ hoặc $1$, kiện xếp loại $1$; nếu là $2$ hoặc $3$, kiện xếp loại $2$; nếu từ $4$ trở lên, kiện xếp loại $3$. Giả sử tỷ lệ nắm gạo chứa tạp chất là $4\%$. Hãy tính xác suất để kiện gạo được xếp loại:  
a) Loại $1$.   b) Loại $2$.   c) Loại $3$.

> **Gợi ý:** Áp dụng lược đồ Bernoulli với $n = 30$, $p = 0{,}04$, $q = 0{,}96$.

**Lời giải chi tiết:**

- **Bước 1: Thiết lập lược đồ Bernoulli:**

Số nắm chứa tạp chất trong $30$ nắm tuân theo công thức Bernoulli với $n = 30$, $p = 0{,}04$, $q = 0{,}96$: $P_{30}(k) = C_{30}^k (0{,}04)^k (0{,}96)^{30-k}$.

- **Bước 2: Tính xác suất các loại 1, 2, 3:**

a) Loại $1$ ($k \in \{0, 1\}$):
$$P_{30}(0) = (0{,}96)^{30} \approx 0{,}293858, \qquad P_{30}(1) = 30\cdot 0{,}04\cdot (0{,}96)^{29} \approx 0{,}367322.$$
$$\implies P(\text{Loại 1}) = 0{,}293858 + 0{,}367322 \approx 0{,}661180.$$
b) Loại $2$ ($k \in \{2, 3\}$):
$$P_{30}(2) = C_{30}^2(0{,}04)^2(0{,}96)^{28} \approx 0{,}221924, \qquad P_{30}(3) = C_{30}^3(0{,}04)^3(0{,}96)^{27} \approx 0{,}086304.$$
$$\implies P(\text{Loại 2}) = 0{,}221924 + 0{,}086304 \approx 0{,}308227.$$
c) Loại $3$ ($k \ge 4$):
$$P(\text{Loại 3}) = 1 - P(\text{Loại 1}) - P(\text{Loại 2}) \approx 1 - 0{,}661180 - 0{,}308227 = 0{,}030593.$$

**Đáp số:** a) $\approx 0{,}6612$;   b) $\approx 0{,}3082$;   c) $\approx 0{,}0306$.

#### Bài tập 23 – Chương 1 (tr. 45) — 6 bóng đèn lớp học không đủ ánh sáng

**Đề bài:**

Trong một lớp học có $6$ bóng đèn, mỗi bóng có xác suất bị cháy là $\dfrac{1}{4}$. Lớp học đủ ánh sáng nếu có ít nhất $4$ bóng đèn sáng. Tính xác suất để lớp học không đủ ánh sáng.

> **Gợi ý:** Đủ ánh sáng $\Leftrightarrow$ có $\ge 4$ bóng sáng ($\le 2$ bóng cháy). Vậy không đủ ánh sáng $\Leftrightarrow$ có từ $3$ bóng cháy trở lên ($k \in \{3, 4, 5, 6\}$).

**Lời giải chi tiết:**

- **Bước 1: Quy đổi điều kiện sang số bóng cháy:**

Mỗi bóng đèn là $1$ phép thử Bernoulli với $n = 6$, xác suất bị cháy là $p = \dfrac{1}{4}$, xác suất sáng là $q = \dfrac{3}{4}$.  
Lớp học không đủ ánh sáng khi số bóng sáng ít hơn $4$, tức số bóng bị cháy $k \ge 3$ ($k \in \{3, 4, 5, 6\}$).

- **Bước 2: Áp dụng công thức Bernoulli:**

$$P(k \ge 3) = \sum_{k=3}^{6} C_6^k \left(\frac{1}{4}\right)^k \left(\frac{3}{4}\right)^{6-k}$$
$$= C_6^3\frac{3^3}{4^6} + C_6^4\frac{3^2}{4^6} + C_6^5\frac{3}{4^6} + C_6^6\frac{1}{4^6} = \frac{20\cdot 27 + 15\cdot 9 + 6\cdot 3 + 1}{4096} = \frac{540 + 135 + 18 + 1}{4096} = \frac{694}{4096} = \frac{347}{2048} \approx 0{,}1694.$$

**Đáp số:** $P = \dfrac{347}{2048} \approx 0{,}1694$.

#### Bài tập 24 – Chương 1 (tr. 46) — Bài thi trắc nghiệm 12 câu (5 lựa chọn, +4 / -1)

**Đề bài:**

Một bài thi trắc nghiệm gồm $12$ câu hỏi, mỗi câu hỏi cho $5$ câu trả lời, trong đó chỉ có $1$ câu đúng. Giả sử mỗi câu trả lời đúng được $4$ điểm, và mỗi câu trả lời sai bị trừ đi $1$ điểm. Một học sinh làm bài bằng cách chọn hú họa một câu trả lời cho mỗi câu. Tính xác suất để:  
a) Anh ta được $13$ điểm.  
b) Anh ta bị điểm âm.

> **Gợi ý:** Lược đồ Bernoulli với $n = 12$, $p = \dfrac{1}{5} = 0{,}2$, $q = 0{,}8$. Gọi $k$ là số câu đúng thì điểm số là $S = 4k - (12 - k) = 5k - 12$.

**Lời giải chi tiết:**

- **Bước 1: Thiết lập công thức điểm và lược đồ Bernoulli:**

Mỗi câu là $1$ phép thử Bernoulli với $n = 12$, $p = 0{,}2$, $q = 0{,}8$.  
Nếu trả lời đúng $k$ câu thì sai $12 - k$ câu, tổng điểm là:
$$S = 4k - (12 - k) = 5k - 12.$$

- **Bước 2: Câu a) Đạt đúng 13 điểm:**

$$5k - 12 = 13 \iff k = 5.$$
$$P_{12}(5) = C_{12}^5 (0{,}2)^5 (0{,}8)^7 = 792 \cdot 0{,}2^5 \cdot 0{,}8^7 \approx 0{,}053150.$$

- **Bước 3: Câu b) Bị điểm âm:**

$$5k - 12 \lt 0 \iff k \lt 2{,}4 \iff k \in \{0, 1, 2\}.$$
$$P(S \lt 0) = \sum_{k=0}^{2} C_{12}^k (0{,}2)^k (0{,}8)^{12-k} = (0{,}8)^{12} + 12(0{,}2)(0{,}8)^{11} + 66(0{,}2)^2(0{,}8)^{10}$$
$$\approx 0{,}068719 + 0{,}206158 + 0{,}283468 \approx 0{,}558346.$$

**Đáp số:** a) $\approx 0{,}0532$;   b) $\approx 0{,}5583$ ($55{,}83\%$).

#### Bài tập 25 – Chương 1 (tr. 46) — Bài thi trắc nghiệm chọn ngẫu nhiên

**Đề bài:**

Một bài thi trắc nghiệm gồm $10$ câu hỏi, mỗi câu có $4$ lựa chọn và chỉ có $1$ lựa chọn đúng. Mỗi câu trả lời đúng được $+3$ điểm, sai bị $-1$ điểm. Một học sinh làm bài bằng cách chọn ngẫu nhiên một đáp án cho mỗi câu. Tính xác suất để:  
a) Học sinh đạt đúng $18$ điểm.  
b) Học sinh bị điểm âm.

> **Gợi ý:** Gọi $k$ là số câu trả lời đúng ($n=10, p=1/4=0{,}25$). Tổng điểm là $3k - (10-k) = 4k - 10$.

**Lời giải chi tiết:**

- **Bước 1: Thiết lập lược đồ Bernoulli & công thức điểm:**

Mỗi câu là $1$ phép thử Bernoulli với $p = 0{,}25$, $q = 0{,}75$, $n = 10$.  
Nếu trả lời đúng $k$ câu thì sai $10-k$ câu, điểm số là: $S = 3k - (10-k) = 4k - 10$.

- **Bước 2: Câu a) Đạt đúng 18 điểm:**

$$4k - 10 = 18 \iff k = 7$$
$$P_{10}(7) = C_{10}^7 (0{,}25)^7 (0{,}75)^3 = 120 \cdot 0{,}25^7 \cdot 0{,}75^3 \approx 0{,}003090.$$

- **Bước 3: Câu b) Bị điểm âm:**

$$4k - 10 < 0 \iff k < 2{,}5 \iff k \in \{0, 1, 2\}$$
$$P(S < 0) = \sum_{k=0}^{2} C_{10}^k (0{,}25)^k (0{,}75)^{10-k} = 0{,}75^{10} + 10\cdot 0{,}25\cdot 0{,}75^9 + 45\cdot 0{,}25^2\cdot 0{,}75^8$$
$$P(S < 0) \approx 0{,}056314 + 0{,}187712 + 0{,}281568 \approx 0{,}525593.$$

**Đáp số:** a) $\approx 0{,}00309$;   b) $\approx 0{,}525593$ ($52{,}56\%$).

#### Bài tập 26 – Chương 1 (tr. 46) — Bài thi trắc nghiệm 20 câu (4 lựa chọn, +5 / -1)

**Đề bài:**

Một bài thi trắc nghiệm gồm $20$ câu hỏi, mỗi câu có $4$ lựa chọn và chỉ có $1$ lựa chọn đúng. Quy tắc chấm: mỗi câu trả lời đúng được cộng $5$ điểm, mỗi câu trả lời sai bị trừ $1$ điểm. Một học sinh làm bài bằng cách chọn ngẫu nhiên một đáp án cho mỗi câu. Hãy tính xác suất để:  
a) Anh ta đạt đúng $16$ điểm.  
b) Anh ta bị điểm âm.

> **Gợi ý:** Lược đồ Bernoulli với $n = 20$, $p = 0{,}25$, $q = 0{,}75$. Tổng điểm $S = 5k - (20 - k) = 6k - 20$.

**Lời giải chi tiết:**

- **Bước 1: Thiết lập công thức điểm:**

Mỗi câu là $1$ phép thử Bernoulli với $n = 20$, $p = 0{,}25$, $q = 0{,}75$.  
Nếu đúng $k$ câu thì sai $20 - k$ câu, điểm số là $S = 5k - (20 - k) = 6k - 20$.

- **Bước 2: Câu a) Đạt đúng 16 điểm:**

$$6k - 20 = 16 \iff k = 6.$$
$$P_{20}(6) = C_{20}^6 (0{,}25)^6 (0{,}75)^{14} = 38\,760 \cdot (0{,}25)^6 (0{,}75)^{14} \approx 0{,}168609.$$

- **Bước 3: Câu b) Bị điểm âm:**

$$6k - 20 \lt 0 \iff k \lt \frac{10}{3} \approx 3{,}33 \iff k \in \{0, 1, 2, 3\}.$$
$$P(S \lt 0) = \sum_{k=0}^{3} C_{20}^k (0{,}25)^k (0{,}75)^{20-k} \approx 0{,}003171 + 0{,}021141 + 0{,}066948 + 0{,}133896 \approx 0{,}225156.$$

**Đáp số:** a) $\approx 0{,}1686$;   b) $\approx 0{,}2252$ ($22{,}52\%$).

#### Bài tập 27 – Chương 1 (tr. 46) — Bước đi ngẫu nhiên 8 bước của người say rượu

**Đề bài:**

Một người say rượu bước $8$ bước. Mỗi bước anh ta bước tiến lên phía trước $1$ mét hoặc lùi lại phía sau $1$ mét với xác suất như nhau. Tính xác suất để sau $8$ bước:  
a) Anh ta trở lại điểm xuất phát.  
b) Anh ta cách điểm xuất phát hơn $4\text{m}$.

> **Gợi ý:** Gọi $k$ là số bước tiến ($n = 8$, $p = 0{,}5$). Tọa độ sau $8$ bước là $X = k - (8 - k) = 2k - 8$.

**Lời giải chi tiết:**

- **Bước 1: Mô hình Bernoulli và công thức tọa độ:**

Gọi $k$ là số bước tiến trong $n = 8$ bước ($p = q = 0{,}5$). Khi đó số bước lùi là $8 - k$, nên vị trí sau $8$ bước là:
$$X = k - (8 - k) = 2k - 8.$$

- **Bước 2: Câu a) Trở lại điểm xuất phát:**

Trở lại điểm xuất phát khi $X = 0 \iff 2k - 8 = 0 \iff k = 4$:
$$P_8(4) = C_8^4 (0{,}5)^8 = \frac{70}{256} = \frac{35}{128} \approx 0{,}2734.$$

- **Bước 3: Câu b) Cách điểm xuất phát hơn 4m:**

Khoảng cách đến điểm xuất phát là $|X| \gt 4 \iff |2k - 8| \gt 4 \iff |k - 4| \gt 2 \iff k \in \{0, 1, 7, 8\}$.  
Do đó:
$$P(|X| \gt 4) = \frac{C_8^0 + C_8^1 + C_8^7 + C_8^8}{2^8} = \frac{1 + 8 + 8 + 1}{256} = \frac{18}{256} = \frac{9}{128} \approx 0{,}0703.$$

**Đáp số:** a) $\dfrac{35}{128} \approx 0{,}2734$;   b) $\dfrac{9}{128} \approx 0{,}0703$.

#### Bài tập 38 – Chương 1 (tr. 51) — Xạ thủ bắn 60 viên & Số viên trúng có khả năng nhất

**Đề bài:**

Trong một cuộc thi bắn quốc tế, mỗi xạ thủ bắn $60$ viên bi vào bia. Xạ thủ bắn trúng tâm với xác suất $0{,}92$. Tìm xác suất để:  
a) Trúng tâm cả $60$ viên.  
b) Bị trượt ngoài tâm $2$ viên.  
c) Bị trượt ngoài tâm ít nhất $1$ viên.  
d) Tìm số viên trúng tâm có khả năng nhất và tính xác suất tương ứng.

> **Gợi ý:** Trượt $2$ viên trong $60$ viên nghĩa là trúng $58$ viên. Câu d) dùng $np - q \le k_0 \le np + p$.

**Lời giải chi tiết:**

- **Bước 1: Câu a, b, c:**

Áp dụng lược đồ Bernoulli với $n=60, p=0{,}92, q=0{,}08$:  
a) $P_{60}(60) = (0{,}92)^{60} \approx 0{,}006718$.  
b) Trượt $2$ viên $\Leftrightarrow$ trúng $58$ viên: $P_{60}(58) = C_{60}^{58}(0{,}92)^{58}(0{,}08)^2 = 1770\cdot 0{,}92^{58}\cdot 0{,}0064 \approx 0{,}089918$.  
c) Trượt ít nhất $1$ viên $= 1 - P(\text{trúng cả 60}) = 1 - 0{,}92^{60} \approx 0{,}993282$.

- **Bước 2: Câu d) Số viên trúng tâm có khả năng nhất k0:**

Ta có $np - q = 60\cdot 0{,}92 - 0{,}08 = 55{,}12$ và $np + p = 55{,}2 + 0{,}92 = 56{,}12$.  
Vì $55{,}12 \le k_0 \le 56{,}12$ nên $k_0 = 56$ viên.  
Xác suất tương ứng: $P_{60}(56) = C_{60}^{56}(0{,}92)^{56}(0{,}08)^4 \approx 0{,}187315$.

**Đáp số:** a) $\approx 0{,}006718$; b) $\approx 0{,}089918$; c) $\approx 0{,}993282$; d) $k_0 = 56$ viên, $P_{60}(56) \approx 0{,}187315$.

#### Bài tập 39 – Chương 1 (tr. 51) — Số viên đạn tối thiểu để xác suất trúng ít nhất 1 viên ≥ 0,80

**Đề bài:**

Một chiến sĩ tự vệ tập bắn súng, xác suất để chiến sĩ này bắn trúng tâm là $0{,}3$. Hỏi chiến sĩ này phải bắn ít nhất bao nhiêu viên để với xác suất không bé hơn $0{,}80$ chiến sĩ này bắn trúng tâm ít nhất $1$ viên?

> **Gợi ý:** Dùng phần bù: $1 - (1 - 0{,}3)^n \ge 0{,}80 \iff 0{,}7^n \le 0{,}20$.

**Lời giải chi tiết:**

- **Bước 1: Lập bất phương trình:**

Gọi $n$ là số viên đạn cần bắn ($n \in \mathbb{N}^*$). Với xác suất trúng mỗi lần $p = 0{,}3$, $q = 0{,}7$:
$$P(\text{trúng ít nhất 1}) = 1 - P(\text{trượt cả } n\text{ viên}) = 1 - 0{,}7^n \ge 0{,}80 \iff 0{,}7^n \le 0{,}20.$$

- **Bước 2: Giải bằng logarit tự nhiên:**

Lấy $\ln$ hai vế (đổi chiều bất đẳng thức vì $\ln(0{,}7) \lt 0$):
$$n \ge \frac{\ln(0{,}20)}{\ln(0{,}7)} \approx \frac{-1{,}60944}{-0{,}35667} \approx 4{,}5123.$$
Vì $n$ nguyên dương nên chọn $n_{\min} = \lceil 4{,}5123 \rceil = 5$ viên.

**Đáp số:** Cần bắn ít nhất $n = 5$ viên.

#### Bài tập 40 – Chương 1 (tr. 51, có HDG) — Tìm số viên đạn tối thiểu cần bắn

**Đề bài:**

Một chiến sĩ tự vệ tập bắn súng, xác suất bắn trúng tâm là $0{,}3$ cho mỗi viên đạn, các lần bắn độc lập với nhau. Hỏi chiến sĩ này phải bắn ít nhất bao nhiêu viên để với xác suất không bé hơn $0{,}80$ chiến sĩ bắn trúng tâm ít nhất $1$ viên?

> **Gợi ý:** Dùng phần bù: $1 - (1-0{,}3)^n \ge 0{,}80 \iff 0{,}7^n \le 0{,}20$.

**Lời giải chi tiết:**

- **Bước 1: Lập bất phương trình:**

Gọi $n$ là số viên đạn cần bắn. Ta có:
$$P(\text{trúng ít nhất 1}) = 1 - P(\text{trượt cả } n\text{ viên}) = 1 - 0{,}7^n \ge 0{,}80 \iff 0{,}7^n \le 0{,}20.$$

- **Bước 2: Giải bằng logarit tự nhiên:**

Lấy $\ln$ hai vế (lưu ý $\ln(0{,}7) < 0$ nên đổi chiều):
$$n \ge \frac{\ln(0{,}20)}{\ln(0{,}7)} \approx \frac{-1{,}60944}{-0{,}35667} \approx 4{,}5123.$$
Vì $n$ nguyên dương nên chọn $n_{\min} = \lceil 4{,}5123 \rceil = 5$ viên.

**Đáp số:** Cần bắn ít nhất $n = 5$ viên.

#### Bài tập 41 – Chương 1 (tr. 52) — So sánh khả năng thắng 2/4 ván và thắng 3/6 ván

**Đề bài:**

Hai đấu thủ chơi cờ ngang tài ngang sức thi đấu với nhau (xác suất thắng mỗi ván là $0{,}5$, các ván độc lập). Hỏi rằng khả năng nào cao hơn giữa $2$ khả năng:  
a) Thắng $2$ ván trong $4$ ván.  
b) Thắng $3$ ván trong $6$ ván.

> **Gợi ý:** Áp dụng công thức Bernoulli với $p = q = 0{,}5$: tính $P_4(2)$ và $P_6(3)$ rồi so sánh.

**Lời giải chi tiết:**

- **Bước 1: Tính xác suất hai trường hợp theo công thức Bernoulli:**

Do hai đấu thủ ngang tài ngang sức nên xác suất thắng mỗi ván là $p = 0{,}5$ ($q = 0{,}5$).  
a) Thắng $2$ ván trong $4$ ván:
$$P_4(2) = C_4^2 (0{,}5)^2 (0{,}5)^2 = \frac{6}{16} = \frac{3}{8} = 0{,}375.$$
b) Thắng $3$ ván trong $6$ ván:
$$P_6(3) = C_6^3 (0{,}5)^3 (0{,}5)^3 = \frac{20}{64} = \frac{5}{16} = 0{,}3125.$$

- **Bước 2: So sánh kết quả:**

Vì $\dfrac{3}{8} = 0{,}375 \gt \dfrac{5}{16} = 0{,}3125$ nên khả năng **a) thắng $2$ ván trong $4$ ván** cao hơn.

**Đáp số:** Khả năng **a) thắng $2$ ván trong $4$ ván** cao hơn ($0{,}375 \gt 0{,}3125$).

---

## Chương 2. Biến ngẫu nhiên và hàm phân phối
*Phạm vi giáo trình: Trang 56–123 (PDF 59–126)*

### Dạng 2.1: BNN rời rạc — Bảng phân phối, F(x) & Đặc trưng (📘 Cơ bản)

- **Dấu hiệu nhận biết:** Gọi X là số lượng đối tượng rời rạc; yêu cầu lập bảng phân phối, tìm F(x), tính E[X], D[X], Mod, Med.
- **Lưu ý bẫy hay sai:** Quên kiểm tra tổng xác suất ∑ p_i = 1 (dễ sót trường hợp). | Nhầm dấu < và <= trong hàm bậc thang F(x) = P(X <= x) tại các điểm nhảy x_i.

#### Bài tập 1 – Chương 2 (tr. 78) — Tung đồng xu 3 lần độc lập

**Đề bài:**

Một đồng xu chuẩn được tung $3$ lần độc lập. Gọi $X$ là số lần xuất hiện mặt ngửa.  
1. Lập bảng phân phối xác suất của $X$.   2. Tìm hàm phân phối $F(x)$ của $X$.  
3. Tính $P(1 \le X \le 2)$.   4. Tính $E[X]$, $E[X^2]$ và $\text{Var}(X)$.   5. Tìm Mốt ($x_{\text{mod}}$) và Trung vị ($m(X)$).

> **Gợi ý:** $X \sim B(3; 0{,}5)$, nhận các giá trị $0, 1, 2, 3$.

**Lời giải chi tiết:**

- **1. Bảng phân phối xác suất:**

Vì $X \sim B(3; 0{,}5)$ nên $P(X=k) = C_3^k (0{,}5)^3 = \dfrac{C_3^k}{8}$:  

| $X$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| $P$ | $1/8 = 0{,}125$ | $3/8 = 0{,}375$ | $3/8 = 0{,}375$ | $1/8 = 0{,}125$ |

Kiểm tra: $0{,}125 + 0{,}375 + 0{,}375 + 0{,}125 = 1$.

- **2. Hàm phân phối F(x) = P(X <= x) & 3. Tính P(1 <= X <= 2):**

$$F(x) = \begin{cases} 0 & x < 0 \\ 0{,}125 & 0 \le x < 1 \\ 0{,}500 & 1 \le x < 2 \\ 0{,}875 & 2 \le x < 3 \\ 1 & x \ge 3 \end{cases}$$
$$P(1 \le X \le 2) = P(X=1) + P(X=2) = 0{,}375 + 0{,}375 = 0{,}75.$$

- **4. Các đặc trưng & 5. Mod, Trung vị:**

$$E[X] = 0\cdot 0{,}125 + 1\cdot 0{,}375 + 2\cdot 0{,}375 + 3\cdot 0{,}125 = 1{,}5$$
$$E[X^2] = 0^2\cdot 0{,}125 + 1^2\cdot 0{,}375 + 2^2\cdot 0{,}375 + 3^2\cdot 0{,}125 = 3$$
$$\text{Var}(X) = E[X^2] - (E[X])^2 = 3 - 1{,}5^2 = 0{,}75.$$
- $x_{\text{mod}} \in \{1, 2\}$ (cùng đạt $p_{\max} = 0{,}375$).  
- Tại $x=1$: $F(1) = 0{,}5$; mọi $m \in [1, 2]$ thỏa $P(X \le m) \ge 0{,}5$ và $P(X \ge m) \ge 0{,}5$, lấy trung điểm $m(X) = 1{,}5$.

**Đáp số:** $E[X] = 1{,}5$, $E[X^2] = 3$, $\text{Var}(X) = 0{,}75$, $P(1\le X\le 2) = 0{,}75$, $\text{Mod} = \{1, 2\}$, $\text{Med} = 1{,}5$.

#### Bài tập 2 – Chương 2 (tr. 78) — Lấy bóng không hoàn lại & Lập bảng phân phối

**Đề bài:**

Một hộp chứa $5$ bóng đỏ, $3$ bóng xanh và $2$ bóng vàng. Lấy ngẫu nhiên đồng thời $2$ bóng từ hộp. Gọi $X$ là số bóng đỏ lấy ra.  
1. Lập bảng phân phối xác suất của $X$.   2. Tìm $F(x)$.   3. Tính $P(X \ge 1)$.  
4. Tính $E[X]$, $E[X^2]$ và $\text{Var}(X)$.   5. Tìm Mốt và Trung vị của $X$.

> **Gợi ý:** Tổng số bóng là $10$ ($5$ đỏ, $5$ không đỏ). $X \in \{0, 1, 2\}$ tuân theo phân phối siêu bội $H(10, 5, 2)$.

**Lời giải chi tiết:**

- **1. Bảng phân phối xác suất:**

Tổng có $C_{10}^2 = 45$ cách lấy $2$ bóng. Số bóng không đỏ là $3+2=5$.  
- $P(X=0) = \dfrac{C_5^0 C_5^2}{45} = \dfrac{10}{45} = \dfrac{2}{9}$.  
- $P(X=1) = \dfrac{C_5^1 C_5^1}{45} = \dfrac{25}{45} = \dfrac{5}{9}$.  
- $P(X=2) = \dfrac{C_5^2 C_5^0}{45} = \dfrac{10}{45} = \dfrac{2}{9}$.

- **2. Hàm phân phối & 3. P(X >= 1):**

$$F(x) = \begin{cases} 0 & x < 0 \\ 2/9 & 0 \le x < 1 \\ 7/9 & 1 \le x < 2 \\ 1 & x \ge 2 \end{cases}, \qquad P(X \ge 1) = 1 - P(X=0) = 1 - \frac{2}{9} = \frac{7}{9}.$$

- **4. Kỳ vọng, Phương sai & 5. Mod, Med:**

$$E[X] = 0\cdot\frac{2}{9} + 1\cdot\frac{5}{9} + 2\cdot\frac{2}{9} = 1, \qquad E[X^2] = 0 + 1\cdot\frac{5}{9} + 4\cdot\frac{2}{9} = \frac{13}{9}$$
$$\text{Var}(X) = \frac{13}{9} - 1^2 = \frac{4}{9} \approx 0{,}4444.$$
- $x_{\text{mod}} = 1$ (vì $p_1 = 5/9$ lớn nhất).  
- $F(1) = 7/9 > 0{,}5$ và $F(1^-) = 2/9 < 0{,}5 \implies m(X) = 1$.

**Đáp số:** $P(X\ge 1) = \dfrac{7}{9}$; $E[X] = 1$; $E[X^2] = \dfrac{13}{9}$; $\text{Var}(X) = \dfrac{4}{9}$; $\text{Mod} = \text{Med} = 1$.

#### Bài tập 3 – Chương 2 (tr. 79) — Tung xúc xắc 3 lần độc lập

**Đề bài:**

Một con xúc xắc chuẩn được tung $3$ lần độc lập. Gọi $X$ là số lần xuất hiện mặt số $6$.  
1. Lập bảng phân phối xác suất của $X$.  
2. Tìm hàm phân phối $F(x)$.  
3. Tính $P(X \le 1)$.  
4. Tính $E[X]$, $E[X^2]$ và $\text{Var}(X)$.  
5. Xác định Mốt và Trung vị của $X$.  
6. Mô tả đồ thị hàm phân phối $F(x)$.

> **Gợi ý:** Mỗi lần tung là một phép thử Bernoulli với xác suất ra mặt $6$ là $p = \dfrac{1}{6}$, nên $X \sim B\!\left(3;\ \dfrac{1}{6}\right)$ nhận các giá trị $0, 1, 2, 3$.

**Lời giải chi tiết:**

- **1. Bảng phân phối xác suất của X:**

Vì $X \sim B\!\left(3;\ \dfrac{1}{6}\right)$ nên $P(X = k) = C_3^k \left(\dfrac{1}{6}\right)^k \left(\dfrac{5}{6}\right)^{3-k}$ với $k \in \{0, 1, 2, 3\}$:  
- $P(X=0) = C_3^0 \left(\dfrac{5}{6}\right)^3 = \dfrac{125}{216} \approx 0{,}5787$.  
- $P(X=1) = C_3^1 \cdot \dfrac{1}{6} \cdot \left(\dfrac{5}{6}\right)^2 = \dfrac{75}{216} = \dfrac{25}{72} \approx 0{,}3472$.  
- $P(X=2) = C_3^2 \cdot \left(\dfrac{1}{6}\right)^2 \cdot \dfrac{5}{6} = \dfrac{15}{216} = \dfrac{5}{72} \approx 0{,}0694$.  
- $P(X=3) = C_3^3 \left(\dfrac{1}{6}\right)^3 = \dfrac{1}{216} \approx 0{,}0046$.  

| $X$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $P$ | $125/216$ | $25/72$ | $5/72$ | $1/216$ |

Kiểm tra tổng: $\dfrac{125 + 75 + 15 + 1}{216} = 1$.

- **2. Hàm phân phối F(x) và 3. Tính P(X <= 1):**

$$F(x) = P(X \le x) = \begin{cases} 0, & x < 0 \\ \frac{125}{216}, & 0 \le x < 1 \\ \frac{200}{216} = \frac{25}{27}, & 1 \le x < 2 \\ \frac{215}{216}, & 2 \le x < 3 \\ 1, & x \ge 3. \end{cases}$$
$$P(X \le 1) = F(1) = P(X=0) + P(X=1) = \frac{125}{216} + \frac{75}{216} = \frac{25}{27} \approx 0{,}9259.$$

- **4. Kỳ vọng, phương sai và 5. Mốt, Trung vị:**

$$E[X] = 0\cdot\frac{125}{216} + 1\cdot\frac{75}{216} + 2\cdot\frac{15}{216} + 3\cdot\frac{1}{216} = \frac{108}{216} = \frac{1}{2} = 0{,}5.$$
$$E[X^2] = 0^2\cdot\frac{125}{216} + 1^2\cdot\frac{75}{216} + 2^2\cdot\frac{15}{216} + 3^2\cdot\frac{1}{216} = \frac{144}{216} = \frac{2}{3} \approx 0{,}6667.$$
$$\text{Var}(X) = E[X^2] - (E[X])^2 = \frac{2}{3} - \left(\frac{1}{2}\right)^2 = \frac{5}{12} \approx 0{,}4167.$$
- $x_{\text{mod}} = 0$ (vì $P(X=0) = \dfrac{125}{216}$ lớn nhất).  
- Vì $F(0^-) = 0 < 0{,}5$ và $F(0) = \dfrac{125}{216} > 0{,}5$ nên trung vị $m(X) = 0$.  
6. Đồ thị $F(x)$ là hàm bậc thang liên tục phải, có các bước nhảy tại $x = 0, 1, 2, 3$ với độ cao lần lượt là $\dfrac{125}{216}, \dfrac{75}{216}, \dfrac{15}{216}, \dfrac{1}{216}$.

**Đáp số:** $P(X\le 1) = \dfrac{25}{27} \approx 0{,}9259$; $E[X] = \dfrac{1}{2}$; $E[X^2] = \dfrac{2}{3}$; $\text{Var}(X) = \dfrac{5}{12}$; $\text{Mod} = \text{Med} = 0$.

#### Bài tập 40 – Chương 2 (tr. 119) — Tổng số chấm hai con xúc xắc công bằng

**Đề bài:**

Hai con xúc xắc công bằng (mỗi con có $6$ mặt đánh số từ $1$ đến $6$) được gieo đồng thời. Gọi $Y$ là tổng số chấm xuất hiện ở mặt trên của hai con xúc xắc.  
a) Hãy lập bảng phân phối xác suất của biến ngẫu nhiên $Y$.  
b) Viết hàm phân phối (hàm tích lũy) $F_Y(y)$ của $Y$.

> **Gợi ý:** Không gian mẫu có $36$ cặp $(i, j)$ đồng khả năng. Tổng $Y = i + j$ nhận các giá trị từ $2$ đến $12$ với số cặp thuận lợi tăng dần $1, 2, \dots, 6$ rồi giảm dần $5, \dots, 1$.

**Lời giải chi tiết:**

- **a) Bảng phân phối xác suất của Y:**

Không gian mẫu gồm $6 \times 6 = 36$ kết quả đồng khả năng. Với $k \in \{2, 3, \dots, 12\}$, số cặp $(i, j)$ có $i + j = k$ bằng $6 - |k - 7|$:  

| $Y$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $P$ | $1/36$ | $2/36$ | $3/36$ | $4/36$ | $5/36$ | $6/36$ | $5/36$ | $4/36$ | $3/36$ | $2/36$ | $1/36$ |

Rút gọn các phân số: $\frac{1}{36}, \frac{1}{18}, \frac{1}{12}, \frac{1}{9}, \frac{5}{36}, \frac{1}{6}, \frac{5}{36}, \frac{1}{9}, \frac{1}{12}, \frac{1}{18}, \frac{1}{36}$ (tổng bằng $1$).

- **b) Hàm phân phối tích lũy F_Y(y):**

Cộng dồn các xác suất từ trái sang phải:
$$F_Y(y) = P(Y \le y) = \begin{cases} 0, & y < 2 \\ 1/36, & 2 \le y < 3 \\ 3/36 = 1/12, & 3 \le y < 4 \\ 6/36 = 1/6, & 4 \le y < 5 \\ 10/36 = 5/18, & 5 \le y < 6 \\ 15/36 = 5/12, & 6 \le y < 7 \\ 21/36 = 7/12, & 7 \le y < 8 \\ 26/36 = 13/18, & 8 \le y < 9 \\ 30/36 = 5/6, & 9 \le y < 10 \\ 33/36 = 11/12, & 10 \le y < 11 \\ 35/36, & 11 \le y < 12 \\ 1, & y \ge 12. \end{cases}$$

**Đáp số:** $Y \in \{2, \dots, 12\}$ với $P(Y=k) = \dfrac{6 - |k-7|}{36}$; $F_Y(y)$ là hàm bậc thang tăng từ $0$ lên $1$ qua $11$ bước nhảy.

#### Bài tập 41 – Chương 2 (tr. 119) — Chọn kẹo không hoàn lại và tính P(0 < X < 2) theo 2 cách

**Đề bài:**

Một hộp nhỏ chứa $6$ viên kẹo trong đó có $3$ viên kẹo màu đỏ và $3$ viên kẹo màu xanh. Chọn ngẫu nhiên $2$ viên kẹo (không hoàn lại).  
a) Gọi $X$ là số viên kẹo đỏ được chọn. Hãy lập bảng phân phối xác suất của $X$.  
b) Viết hàm phân phối (hàm tích lũy) $F_X(x)$ của $X$.  
c) Tính $P(0 < X < 2)$ theo hai cách: (i) tính trực tiếp từ bảng xác suất; (ii) tính thông qua hàm phân phối $F_X(x)$.

> **Gợi ý:** Với BNN rời rạc, $P(0 < X < 2) = P(X=1)$ (không lấy hai đầu mút $0$ và $2$). Qua hàm phân phối: $P(a < X < b) = F_X(b^-) - F_X(a)$.

**Lời giải chi tiết:**

- **a) Bảng phân phối xác suất và b) Hàm phân phối F_X(x):**

Tổng số cách chọn $2$ viên kẹo từ $6$ viên là $C_6^2 = 15$. Ta có $X \sim H(6,\ 3,\ 2)$:  
- $P(X=0) = \dfrac{C_3^0 C_3^2}{15} = \dfrac{3}{15} = \dfrac{1}{5} = 0{,}2$.  
- $P(X=1) = \dfrac{C_3^1 C_3^1}{15} = \dfrac{9}{15} = \dfrac{3}{5} = 0{,}6$.  
- $P(X=2) = \dfrac{C_3^2 C_3^0}{15} = \dfrac{3}{15} = \dfrac{1}{5} = 0{,}2$.  

| $X$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- |
| $P$ | $0{,}2$ | $0{,}6$ | $0{,}2$ |

Hàm phân phối tích lũy:
$$F_X(x) = \begin{cases} 0, & x < 0 \\ 0{,}2, & 0 \le x < 1 \\ 0{,}8, & 1 \le x < 2 \\ 1, & x \ge 2. \end{cases}$$

- **c) Tính P(0 < X < 2) theo 2 cách:**

- **Cách (i) Tính trực tiếp từ bảng xác suất:** Vì $X \in \{0, 1, 2\}$, biến cố $0 < X < 2$ chỉ xảy ra khi $X = 1$, nên:
$$P(0 < X < 2) = P(X = 1) = \frac{3}{5} = 0{,}6.$$
- **Cách (ii) Tính qua hàm phân phối $F_X(x)$:** Áp dụng công thức $P(a < X < b) = F_X(b^-) - F_X(a)$ với $F_X(2^-) = \lim_{x \to 2^-} F_X(x) = 0{,}8$ và $F_X(0) = 0{,}2$:
$$P(0 < X < 2) = F_X(2^-) - F_X(0) = 0{,}8 - 0{,}2 = 0{,}6.$$

**Đáp số:** Bảng $X \in \{0,1,2\}$ với $P=(0{,}2;\ 0{,}6;\ 0{,}2)$; cả hai cách đều cho $P(0 < X < 2) = \dfrac{3}{5} = 0{,}6$.

#### Bài tập 42 – Chương 2 (tr. 119–120) — Số cảm biến hỏng trong hệ thống 3 cảm biến độc lập

**Đề bài:**

Một hệ thống gồm $3$ cảm biến hoạt động độc lập. Trong khoảng thời gian $t$, xác suất mỗi cảm biến bị hỏng lần lượt là $p_1 = 0{,}15$, $p_2 = 0{,}40$, $p_3 = 0{,}30$. Gọi $X$ là số cảm biến bị hỏng trong khoảng $t$.  
a) Tìm phân phối xác suất của $X$.  
b) Viết biểu thức hàm phân phối (hàm tích lũy) $F_X(x)$ của $X$.  
c) Tính $P(0 < X < 4)$ bằng hai cách: (i) tính trực tiếp từ bảng phân phối; (ii) tính qua hàm phân phối.

> **Gợi ý:** Vì $p_1, p_2, p_3$ khác nhau nên $X$ không theo phân phối Nhị thức! Phải tính trực tiếp từng trường hợp tổ hợp $3$ cảm biến độc lập với $q_1=0{,}85,\ q_2=0{,}60,\ q_3=0{,}70$.

**Lời giải chi tiết:**

- **a) Bảng phân phối xác suất của X:**

Đặt $q_1 = 0{,}85$, $q_2 = 0{,}60$, $q_3 = 0{,}70$. Do các cảm biến độc lập:  
- $P(X=0) = q_1 q_2 q_3 = 0{,}85 \cdot 0{,}60 \cdot 0{,}70 = 0{,}357$.  
- $P(X=1) = p_1 q_2 q_3 + q_1 p_2 q_3 + q_1 q_2 p_3 = 0{,}15\cdot 0{,}60\cdot 0{,}70 + 0{,}85\cdot 0{,}40\cdot 0{,}70 + 0{,}85\cdot 0{,}60\cdot 0{,}30 = 0{,}063 + 0{,}238 + 0{,}153 = 0{,}454$.  
- $P(X=2) = p_1 p_2 q_3 + p_1 q_2 p_3 + q_1 p_2 p_3 = 0{,}15\cdot 0{,}40\cdot 0{,}70 + 0{,}15\cdot 0{,}60\cdot 0{,}30 + 0{,}85\cdot 0{,}40\cdot 0{,}30 = 0{,}042 + 0{,}027 + 0{,}102 = 0{,}171$.  
- $P(X=3) = p_1 p_2 p_3 = 0{,}15 \cdot 0{,}40 \cdot 0{,}30 = 0{,}018$.  

| $X$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $P$ | $0{,}357$ | $0{,}454$ | $0{,}171$ | $0{,}018$ |

Kiểm tra: $0{,}357 + 0{,}454 + 0{,}171 + 0{,}018 = 1$.

- **b) Hàm phân phối F_X(x) và c) Tính P(0 < X < 4) theo 2 cách:**

b) Hàm phân phối:
$$F_X(x) = \begin{cases} 0, & x < 0 \\ 0{,}357, & 0 \le x < 1 \\ 0{,}811, & 1 \le x < 2 \\ 0{,}982, & 2 \le x < 3 \\ 1, & x \ge 3. \end{cases}$$
c) Tính $P(0 < X < 4)$:  
- **Cách (i) Trực tiếp:** $0 < X < 4 \iff X \in \{1, 2, 3\}$, do đó $P(0 < X < 4) = 0{,}454 + 0{,}171 + 0{,}018 = 0{,}643$.  
- **Cách (ii) Qua hàm phân phối:** $P(0 < X < 4) = F_X(4^-) - F_X(0) = 1 - 0{,}357 = 0{,}643$.

**Đáp số:** $P(X=0,1,2,3) = (0{,}357;\ 0{,}454;\ 0{,}171;\ 0{,}018)$; $P(0 < X < 4) = 0{,}643$.

#### Bài tập 43 – Chương 2 (tr. 120) — Xạ thủ thử 5 viên đạn — Dừng khi 2 viên liên tiếp trúng tâm

**Đề bài:**

Một xạ thủ có tối đa $5$ viên đạn để thử súng. Mỗi lần bắn độc lập với xác suất trúng tâm bằng $p = 0{,}95$. Quy tắc: nếu xuất hiện $2$ viên liên tiếp trúng tâm thì xạ thủ dừng bắn (không dùng các viên còn lại). Gọi $A$ là số viên đạn còn thừa (không bắn tới).  
a) Lập bảng phân phối xác suất của $A$.  
b) Viết biểu thức hàm phân phối $F_A(a) = P(A \le a)$ của $A$.

> **Gợi ý:** Gọi $X \in \{2, 3, 4, 5\}$ là số viên đã bắn, khi đó $A = 5 - X \in \{0, 1, 2, 3\}$. Cẩn thận trường hợp $X = 4$ ($A = 1$): viên $1$ có thể trúng hoặc trượt miễn sao viên $2$ trượt và viên $3, 4$ cùng trúng!

**Lời giải chi tiết:**

- **a) Phân tích các trường hợp và lập bảng phân phối của A:**

Đặt $p = 0{,}95$, $q = 1 - p = 0{,}05$. Ký hiệu $T$ là trúng, $H$ là trượt. Số viên còn thừa $A \in \{0, 1, 2, 3\}$ tương ứng với số viên đã bắn $X = 5 - A$:  
- $A = 3$ (bắn $2$ viên, mẫu $TT$):
$$P(A = 3) = p^2 = 0{,}95^2 = 0{,}9025.$$
- $A = 2$ (bắn $3$ viên, mẫu $HTT$):
$$P(A = 2) = q p^2 = 0{,}05 \cdot 0{,}95^2 = 0{,}045125.$$
- $A = 1$ (bắn $4$ viên, dừng ở viên $4$ nên viên $2$ phải trượt, viên $3, 4$ trúng; viên $1$ tùy ý $T$ hoặc $H$):
$$P(A = 1) = (p + q) q p^2 = q p^2 = 0{,}045125.$$
- $A = 0$ (bắn hết $5$ viên — không dừng ở viên $2, 3, 4$):
$$P(A = 0) = 1 - [P(A=3) + P(A=2) + P(A=1)] = 1 - (0{,}9025 + 0{,}045125 + 0{,}045125) = 0{,}00725.$$

| $A$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $P$ | $0{,}00725$ | $0{,}045125$ | $0{,}045125$ | $0{,}9025$ |

- **b) Hàm phân phối F_A(a):**

$$F_A(a) = P(A \le a) = \begin{cases} 0, & a < 0 \\ 0{,}00725, & 0 \le a < 1 \\ 0{,}052375, & 1 \le a < 2 \\ 0{,}0975, & 2 \le a < 3 \\ 1, & a \ge 3. \end{cases}$$

**Đáp số:** $A \in \{0, 1, 2, 3\}$ với $P(A=0)=0{,}00725$, $P(A=1)=P(A=2)=0{,}045125$, $P(A=3)=0{,}9025$.

#### Bài tập 44 – Chương 2 (tr. 120) — Xạ thủ thử 6 viên đạn — Dừng khi 3 viên liên tiếp trúng vòng 10

**Đề bài:**

Một xạ thủ đem theo $6$ viên đạn để thử súng trước ngày thi. Mỗi lần bắn là một phép thử Bernoulli độc lập với xác suất trúng vòng $10$ là $p = 0{,}85$. Quy tắc: nếu có $3$ viên liên tiếp trúng vòng $10$ thì anh ta dừng (không bắn nữa). Gọi $X$ là số viên đạn đã bắn và $Y$ là số viên đạn còn lại (chưa bắn) trong hộp.  
a) Lập bảng phân phối xác suất của $X$.  
b) Viết biểu thức hàm phân phối $F_X(x) = P(X \le x)$.  
c) Tìm phân phối của $Y$.

> **Gợi ý:** Tương tự BT 43 nhưng cần $3$ viên liên tiếp trúng. $X \in \{3, 4, 5, 6\}$ và $Y = 6 - X \in \{0, 1, 2, 3\}$.

**Lời giải chi tiết:**

- **a) Bảng phân phối xác suất của X:**

Đặt $p = 0{,}85$, $q = 1 - p = 0{,}15$. Ta có $X \in \{3, 4, 5, 6\}$:  
- $P(X=3) = p^3 = 0{,}85^3 = 0{,}614125$.  
- $P(X=4) = qp^3 = 0{,}15 \cdot 0{,}85^3 = 0{,}09211875$ (trượt viên $1$, trúng $2,3,4$).  
- $P(X=5) = (p+q)qp^3 = qp^3 = 0{,}09211875$ (trượt viên $2$, trúng $3,4,5$, viên $1$ tùy ý).  
- $P(X=6) = 1 - [P(X=3)+P(X=4)+P(X=5)] = 1 - (0{,}614125 + 2\cdot 0{,}09211875) = 0{,}2016375$.  

| $X$ | $3$ | $4$ | $5$ | $6$ |
| --- | --- | --- | --- | --- |
| $P$ | $0{,}614125$ | $0{,}09211875$ | $0{,}09211875$ | $0{,}2016375$ |

- **b) Hàm phân phối F_X(x) và c) Phân phối của Y = 6 - X:**

b) Hàm phân phối của $X$:
$$F_X(x) = \begin{cases} 0, & x < 3 \\ 0{,}614125, & 3 \le x < 4 \\ 0{,}70624375, & 4 \le x < 5 \\ 0{,}7983625, & 5 \le x < 6 \\ 1, & x \ge 6. \end{cases}$$
c) Số viên đạn còn lại là $Y = 6 - X \in \{0, 1, 2, 3\}$ với $P(Y = y) = P(X = 6 - y)$:  

| $Y$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $P$ | $0{,}2016375$ | $0{,}09211875$ | $0{,}09211875$ | $0{,}614125$ |

**Đáp số:** $P(X=3,4,5,6) = (0{,}614125;\ 0{,}092119;\ 0{,}092119;\ 0{,}201638)$; $Y = 6 - X$ có bảng đảo ngược tương ứng.

### Dạng 2.2: BNN liên tục — Tìm hằng số k, F(x), Mod, Med & Đặc trưng (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Cho hàm mật độ p(x) có chứa tham số k (dạng đơn thức, bậc hai, hoặc định nghĩa từng mảnh).
- **Lưu ý bẫy hay sai:** ⚠️ Khi tìm F(x) ở mảnh thứ 2 (ví dụ 1 < x <= 2), sinh viên rất hay QUÊN cộng thêm phần tích phân trên mảnh 1 [0, 1] dẫn đến F(2) != 1! | ⚠️ Cẩn thận tìm Mod trên miền đóng [a, b]: điểm cực đại có thể rơi vào đầu mút b (ví dụ p(x)=kx trên [0, 2] đạt Mod = 2) chứ không phải nghiệm đạo hàm p'(x)=0!

#### Bài tập 4 – Chương 2 (tr. 79) — Hàm mật độ bậc nhất trên [0, 2]

**Đề bài:**

Cho biến ngẫu nhiên liên tục $X$ có hàm mật độ $p(x) = \begin{cases} kx, & 0 \le x \le 2 \\ 0, & \text{ngược lại.} \end{cases}$  
1. Xác định $k$.   2. Tìm $F(x)$.   3. Tính $P(0{,}5 \le X \le 1{,}5)$.  
4. Tính $E[X], E[X^2], \text{Var}(X)$.   5. Tìm Mốt và Trung vị $m(X)$.

> **Gợi ý:** $\int_0^2 kx\,dx = 2k = 1 \implies k = 1/2$. Lưu ý $p(x)$ tăng ngặt trên $[0, 2]$ nên Mốt nằm ở biên phải.

**Lời giải chi tiết:**

- **1. Tìm hằng số k & 2. Hàm phân phối F(x):**

$$\int_0^2 kx\,dx = k\left[\frac{x^2}{2}\right]_0^2 = 2k = 1 \implies k = \frac{1}{2}.$$
Với $0 \le x \le 2$: $F(x) = \int_0^x \frac{t}{2}\,dt = \dfrac{x^2}{4}$. Vậy:
$$F(x) = \begin{cases} 0, & x < 0 \\ \frac{x^2}{4}, & 0 \le x \le 2 \\ 1, & x > 2. \end{cases}$$

- **3. Tính xác suất & 4. Kỳ vọng, Phương sai:**

$$P(0{,}5 \le X \le 1{,}5) = F(1{,}5) - F(0{,}5) = \frac{2{,}25 - 0{,}25}{4} = 0{,}5.$$
$$E[X] = \int_0^2 \frac{x^2}{2}\,dx = \left[\frac{x^3}{6}\right]_0^2 = \frac{4}{3}, \qquad E[X^2] = \int_0^2 \frac{x^3}{2}\,dx = \left[\frac{x^4}{8}\right]_0^2 = 2$$
$$\text{Var}(X) = 2 - \left(\frac{4}{3}\right)^2 = \frac{2}{9} \approx 0{,}2222.$$

- **5. Mốt và Trung vị:**

- Vì $p(x) = \frac{x}{2}$ đồng biến trên $[0, 2]$, đạt GTLN tại $x = 2 \implies x_{\text{mod}} = 2$.  
- Trung vị: $F(m) = \dfrac{m^2}{4} = 0{,}5 \implies m^2 = 2 \implies m(X) = \sqrt{2} \approx 1{,}4142$ (vì $m \in [0, 2]$).

**Đáp số:** $k = \dfrac{1}{2}$; $P = 0{,}5$; $E[X] = \dfrac{4}{3}$; $\text{Var}(X) = \dfrac{2}{9}$; $\text{Mod} = 2$; $\text{Med} = \sqrt{2} \approx 1{,}4142$.

#### Bài tập 5 – Chương 2 (tr. 79) — Hàm mật độ bậc hai trên [-1, 1]

**Đề bài:**

Cho biến ngẫu nhiên liên tục $X$ có hàm mật độ $p(x) = \begin{cases} k(2 - x^2), & -1 \le x \le 1 \\ 0, & \text{ngược lại.} \end{cases}$  
1. Xác định hằng số $k$.  
2. Tìm hàm phân phối $F(x)$.  
3. Tính $P(-0{,}5 \le X \le 0{,}5)$.  
4. Tính $E[X]$, $E[X^2]$ và $\text{Var}(X)$.  
5. Xác định Mốt và Trung vị của $X$.  
6. Mô tả đồ thị $p(x)$ và miền diện tích ứng với $P(-0{,}5 \le X \le 0{,}5)$.

> **Gợi ý:** Tận dụng tính chẵn của $p(x)$ trên $[-1, 1]$: $\int_{-1}^1 p(x)\,dx = 2\int_0^1 p(x)\,dx = 1$, và $E[X] = 0$, $\text{Med} = 0$.

**Lời giải chi tiết:**

- **1. Tìm hằng số k và 2. Hàm phân phối F(x):**

Vì $2 - x^2 > 0$ trên $[-1, 1]$ nên cần $k > 0$ và:
$$\int_{-1}^{1} k(2 - x^2)\,dx = 2k\int_0^1 (2 - x^2)\,dx = 2k\left[2x - \frac{x^3}{3}\right]_0^1 = \frac{10k}{3} = 1 \implies k = \frac{3}{10}.$$
Với $-1 \le x \le 1$:
$$F(x) = \int_{-1}^{x} \frac{3}{10}(2 - t^2)\,dt = \frac{3}{10}\left[2t - \frac{t^3}{3}\right]_{-1}^{x} = \frac{3}{10}\left(2x - \frac{x^3}{3} + \frac{5}{3}\right) = \frac{1}{2} + \frac{3}{5}x - \frac{1}{10}x^3.$$
Vậy:
$$F(x) = \begin{cases} 0, & x < -1 \\ \frac{1}{2} + \frac{3}{5}x - \frac{1}{10}x^3, & -1 \le x \le 1 \\ 1, & x > 1. \end{cases}$$

- **3. Tính P(-0,5 <= X <= 0,5) và 4. Đặc trưng E[X], E[X²], Var(X):**

$$P(-0{,}5 \le X \le 0{,}5) = F(0{,}5) - F(-0{,}5) = 2\int_0^{0{,}5} \frac{3}{10}(2 - x^2)\,dx = \frac{3}{5}\left(1 - \frac{1}{24}\right) = \frac{23}{40} = 0{,}575.$$
- Vì $x\,p(x)$ là hàm lẻ trên $[-1, 1]$ nên $E[X] = \int_{-1}^{1} x\,p(x)\,dx = 0$.  
- Mômen cấp 2 và phương sai:
$$E[X^2] = 2\int_0^1 x^2 \cdot \frac{3}{10}(2 - x^2)\,dx = \frac{3}{5}\left[\frac{2x^3}{3} - \frac{x^5}{5}\right]_0^1 = \frac{3}{5}\left(\frac{2}{3} - \frac{1}{5}\right) = \frac{7}{25} = 0{,}28.$$
$$\text{Var}(X) = E[X^2] - (E[X])^2 = \frac{7}{25} - 0 = \frac{7}{25} = 0{,}28.$$

- **5. Mốt, Trung vị và 6. Mô tả đồ thị:**

- Trên $[-1, 1]$, $p(x) = \dfrac{3}{10}(2 - x^2)$ đạt cực đại duy nhất tại $x = 0$ với $p(0) = 0{,}6 \implies x_{\text{mod}} = 0$.  
- Vì $F(0) = \dfrac{1}{2}$ nên trung vị $m(X) = 0$.  
6. Đồ thị $p(x)$ là một cung parabol úp ngược đối xứng qua trục tung trên $[-1, 1]$, đỉnh tại $(0;\ 0{,}6)$ và hai đầu mút tại $(\pm 1;\ 0{,}3)$; miền xác suất $P(-0{,}5 \le X \le 0{,}5)$ là phần diện tích dưới đường cong giữa $x = -0{,}5$ và $x = 0{,}5$.

**Đáp số:** $k = \dfrac{3}{10}$; $P(-0{,}5 \le X \le 0{,}5) = \dfrac{23}{40} = 0{,}575$; $E[X]=0$; $E[X^2]=\text{Var}(X)=\dfrac{7}{25}=0{,}28$; $\text{Mod}=\text{Med}=0$.

#### Bài tập 6 – Chương 2 (tr. 80) — Hàm mật độ dạng mảnh tam giác

**Đề bài:**

Cho BNN liên tục $X$ có hàm mật độ $p(x) = \begin{cases} kx, & 0 \le x \le 1 \\ k(2-x), & 1 < x \le 2 \\ 0, & \text{ngược lại.} \end{cases}$  
1. Xác định $k$.   2. Tìm $F(x)$.   3. Tính $P(0{,}5 \le X \le 1{,}5)$.   4. Tính $E[X], E[X^2], \text{Var}(X)$.   5. Tìm Mốt và Trung vị.

> **Gợi ý:** Hàm mật độ đối xứng qua $x = 1$ (tam giác cân đáy $[0,2]$, chiều cao $k$), suy ra ngay $E[X]=\text{Mod}=\text{Med}=1$ sau khi kiểm tra $k=1$.

**Lời giải chi tiết:**

- **1. Tìm hằng số k:**

$$\int_0^1 kx\,dx + \int_1^2 k(2-x)\,dx = \frac{k}{2} + \frac{k}{2} = k = 1 \implies k = 1.$$

- **2. Hàm phân phối F(x) (cẩn thận cộng dồn ở mảnh 2):**

- Với $0 \le x \le 1$: $F(x) = \int_0^x t\,dt = \dfrac{x^2}{2}$.  
- Với $1 < x \le 2$: $F(x) = F(1) + \int_1^x (2-t)\,dt = \dfrac{1}{2} + \left[2t - \frac{t^2}{2}\right]_1^x = 2x - \dfrac{x^2}{2} - 1 = 1 - \dfrac{(2-x)^2}{2}$.  
Vậy $F(x) = 0$ ($x<0$), $\frac{x^2}{2}$ ($0\le x\le 1$), $1-\frac{(2-x)^2}{2}$ ($1<x\le 2$), $1$ ($x>2$).

- **3. Tính xác suất, 4. Đặc trưng & 5. Mod, Med:**

$$P(0{,}5 \le X \le 1{,}5) = F(1{,}5) - F(0{,}5) = \left(1 - \frac{0{,}5^2}{2}\right) - \frac{0{,}5^2}{2} = 0{,}875 - 0{,}125 = 0{,}75.$$
$$E[X] = \int_0^1 x^2\,dx + \int_1^2 x(2-x)\,dx = \frac{1}{3} + \frac{2}{3} = 1$$
$$E[X^2] = \int_0^1 x^3\,dx + \int_1^2 x^2(2-x)\,dx = \frac{1}{4} + \left[\frac{2x^3}{3} - \frac{x^4}{4}\right]_1^2 = \frac{1}{4} + \frac{11}{12} = \frac{7}{6}$$
$$\text{Var}(X) = \frac{7}{6} - 1^2 = \frac{1}{6} \approx 0{,}1667.$$
Do $p(x)$ đạt cực đại tại $x=1$ và đối xứng quanh $x=1$ nên $x_{\text{mod}} = 1$, $m(X) = 1$.

**Đáp số:** $k = 1$; $P(0{,}5\le X\le 1{,}5) = 0{,}75$; $E[X]=1$; $\text{Var}(X)=\dfrac{1}{6}$; $\text{Mod}=\text{Med}=1$.

#### Bài tập 46 – Chương 2 (tr. 121–122) — Hàm mật độ f(x) = C cos(x) kết hợp phân phối Nhị thức

**Đề bài:**

Giả sử biến ngẫu nhiên $X$ biểu diễn góc lệch của một vật nhỏ dao động quanh vị trí cân bằng, với giá trị nằm trong khoảng $\left[-\dfrac{\pi}{3},\ \dfrac{\pi}{3}\right]$. Hàm mật độ xác suất của $X$ cho bởi $f(x) = C\cos x$ trên $\left[-\dfrac{\pi}{3},\ \dfrac{\pi}{3}\right]$ (bằng $0$ ngoài đoạn đó).  
a) Xác định hằng số chuẩn hóa $C$.  
b) Viết biểu thức hàm phân phối tích lũy $F(x)$ của $X$.  
c) Tính $P(0 \le X \le \pi/6)$ và $P(0 \le X \le \pi/4)$.  
d) Quan sát $X$ trong $6$ lần độc lập, gọi $Y_1$ là số lần $X \in [0,\ \pi/6]$. Tìm quy luật phân phối và giá trị có khả năng xảy ra nhiều nhất (Mốt) của $Y_1$.  
e) Quan sát $X$ trong $5$ lần độc lập, gọi $Y_2$ là số lần $X \in [0,\ \pi/4]$. Tìm quy luật phân phối và giá trị có khả năng xảy ra nhiều nhất của $Y_2$.  
f) (Mở rộng) Tính xác suất có ít nhất $3$ lần $X$ nằm trong $[0,\ \pi/6]$ (trong $6$ lần quan sát ở câu d).

> **Gợi ý:** Tìm $C$ từ $\int_{-\pi/3}^{\pi/3} C\cos x\,dx = 1$. Với $Y \sim B(n, p)$, giá trị có khả năng xảy ra nhiều nhất $k_0$ thỏa $(n+1)p - 1 \le k_0 \le (n+1)p$.

**Lời giải chi tiết:**

- **a) Hằng số C, b) Hàm phân phối F(x) và c) Xác suất:**

a) $\displaystyle\int_{-\pi/3}^{\pi/3} C\cos x\,dx = C[\sin x]_{-\pi/3}^{\pi/3} = 2C\sin\frac{\pi}{3} = C\sqrt{3} = 1 \implies C = \frac{1}{\sqrt{3}} \approx 0{,}5774$.  
b) Với $x \in \left[-\dfrac{\pi}{3},\ \dfrac{\pi}{3}\right]$: $F(x) = \displaystyle\int_{-\pi/3}^{x} \frac{\cos t}{\sqrt{3}}\,dt = \frac{1}{\sqrt{3}}\left(\sin x + \frac{\sqrt{3}}{2}\right) = \frac{1}{2} + \frac{\sin x}{\sqrt{3}}$. Vậy:
$$F(x) = \begin{cases} 0, & x < -\frac{\pi}{3} \\ \frac{1}{2} + \frac{\sin x}{\sqrt{3}}, & -\frac{\pi}{3} \le x \le \frac{\pi}{3} \\ 1, & x > \frac{\pi}{3}. \end{cases}$$
c) $p_1 = P(0 \le X \le \pi/6) = F(\pi/6) - F(0) = \dfrac{\sin(\pi/6)}{\sqrt{3}} = \dfrac{1}{2\sqrt{3}} \approx 0{,}288675$.  
$p_2 = P(0 \le X \le \pi/4) = F(\pi/4) - F(0) = \dfrac{\sin(\pi/4)}{\sqrt{3}} = \dfrac{\sqrt{6}}{6} \approx 0{,}408248$.

- **d), e) Quy luật Nhị thức và Mốt của Y₁, Y₂:**

d) $Y_1 \sim B\left(6,\ p_1 = \dfrac{1}{2\sqrt{3}}\right)$. Ta có $(n+1)p_1 = 7 \cdot 0{,}288675 \approx 2{,}0207$, suy ra $1{,}0207 \le k_0 \le 2{,}0207 \implies \text{Mod}(Y_1) = 2$ (với $P(Y_1=2) \approx 0{,}3200 > P(Y_1=1) \approx 0{,}3154$).  
e) $Y_2 \sim B\left(5,\ p_2 = \dfrac{\sqrt{6}}{6}\right)$. Ta có $(n+1)p_2 = 6 \cdot 0{,}408248 = \sqrt{6} \approx 2{,}4495$, suy ra $1{,}4495 \le k_0 \le 2{,}4495 \implies \text{Mod}(Y_2) = 2$ (với $P(Y_2=2) \approx 0{,}3454$).

- **f) Xác suất ít nhất 3 lần X thuộc [0, π/6] trong 6 lần:**

$$P(Y_1 \ge 3) = 1 - [P(Y_1=0) + P(Y_1=1) + P(Y_1=2)]$$
$$\approx 1 - (0{,}129541 + 0{,}315428 + 0{,}320024) = 1 - 0{,}764993 = 0{,}235007.$$

**Đáp số:** a) $C = \dfrac{1}{\sqrt{3}}$; c) $p_1 = \dfrac{1}{2\sqrt{3}} \approx 0{,}2887$, $p_2 = \dfrac{\sqrt{6}}{6} \approx 0{,}4082$; d) $Y_1 \sim B(6, p_1)$, $\text{Mod}=2$; e) $Y_2 \sim B(5, p_2)$, $\text{Mod}=2$; f) $\approx 0{,}2350$.

#### Bài tập 48 – Chương 2 (tr. 122) — Hàm mật độ Beta p(x) = kx²(1 - x) trên [0, 1]

**Đề bài:**

Cho biến ngẫu nhiên liên tục $X$ có hàm mật độ $p(x) = \begin{cases} kx^2(1 - x), & 0 \le x \le 1 \\ 0, & \text{ngược lại.} \end{cases}$  
a) Tìm hằng số $k$.  
b) Tìm mode của $X$.  
c) Tính $P(0{,}4 < X < 0{,}6)$.

> **Gợi ý:** Khai triển $x^2(1-x) = x^2 - x^3$ để lấy nguyên hàm dễ dàng. Để tìm mode trên $[0, 1]$, giải $p'(x) = 0$.

**Lời giải chi tiết:**

- **a) Tìm hằng số k và b) Tìm mode:**

a) Điều kiện chuẩn hóa:
$$\int_0^1 k(x^2 - x^3)\,dx = k\left[\frac{x^3}{3} - \frac{x^4}{4}\right]_0^1 = k\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{k}{12} = 1 \implies k = 12.$$
b) Xét đạo hàm $p(x) = 12(x^2 - x^3)$ trên $[0, 1]$:
$$p'(x) = 12(2x - 3x^2) = 12x(2 - 3x) = 0 \implies x = 0 \text{ hoặc } x = \frac{2}{3}.$$
Vì $p'(x) > 0$ trên $(0,\ 2/3)$ và $p'(x) < 0$ trên $(2/3,\ 1)$, nên $p(x)$ đạt cực đại tại $x_{\text{mod}} = \dfrac{2}{3}$.

- **c) Tính P(0,4 < X < 0,6):**

$$P(0{,}4 < X < 0{,}6) = 12\int_{0{,}4}^{0{,}6} (x^2 - x^3)\,dx = 12\left[\frac{x^3}{3} - \frac{x^4}{4}\right]_{0{,}4}^{0{,}6} = \left[4x^3 - 3x^4\right]_{0{,}4}^{0{,}6}$$
$$= (4\cdot 0{,}216 - 3\cdot 0{,}1296) - (4\cdot 0{,}064 - 3\cdot 0{,}0256) = 0{,}4752 - 0{,}1792 = 0{,}296 = \frac{37}{125}.$$

**Đáp số:** a) $k = 12$; b) $\text{Mod} = \dfrac{2}{3}$; c) $P(0{,}4 < X < 0{,}6) = \dfrac{37}{125} = 0{,}296$.

#### Bài tập 49 – Chương 2 (tr. 122) — Hàm mật độ p(x) = k(1 - x) trên [0, 1]

**Đề bài:**

Cho hàm mật độ $p(x) = \begin{cases} k(1 - x), & 0 \le x \le 1 \\ 0, & \text{ngược lại.} \end{cases}$  
Tìm $k$, trung vị (median) $m(X)$ và phương sai $D(X)$.

> **Gợi ý:** Tìm $F(x) = 1 - (1-x)^2$ trên $[0, 1]$ rồi giải $F(m) = 0{,}5$ với $m \in [0, 1]$.

**Lời giải chi tiết:**

- **1. Tìm hằng số k và trung vị m(X):**

$$\int_0^1 k(1 - x)\,dx = k\left[-\frac{(1 - x)^2}{2}\right]_0^1 = \frac{k}{2} = 1 \implies k = 2.$$
Với $0 \le x \le 1$, hàm phân phối là $F(x) = \int_0^x 2(1 - t)\,dt = 1 - (1 - x)^2$.  
Giải phương trình trung vị $F(m) = 0{,}5$:
$$1 - (1 - m)^2 = \frac{1}{2} \iff (1 - m)^2 = \frac{1}{2} \implies 1 - m = \frac{1}{\sqrt{2}} \implies m(X) = 1 - \frac{1}{\sqrt{2}} \approx 0{,}2929\ (\text{vì } m \in [0, 1]).$$

- **2. Tính kỳ vọng E[X] và phương sai D(X):**

$$E[X] = \int_0^1 2x(1 - x)\,dx = 2\left(\frac{1}{2} - \frac{1}{3}\right) = \frac{1}{3}.$$
$$E[X^2] = \int_0^1 2x^2(1 - x)\,dx = 2\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{1}{6}.$$
$$D(X) = E[X^2] - (E[X])^2 = \frac{1}{6} - \left(\frac{1}{3}\right)^2 = \frac{1}{18} \approx 0{,}0556.$$

**Đáp số:** $k = 2$; $m(X) = 1 - \dfrac{1}{\sqrt{2}} \approx 0{,}2929$; $D(X) = \dfrac{1}{18} \approx 0{,}0556$.

#### Bài tập 50 – Chương 2 (tr. 122) — Hàm mật độ suy rộng p(x) = k(1 + x)⁻³ trên [0, +∞)

**Đề bài:**

Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} k(1 + x)^{-3}, & x \ge 0 \\ 0, & x < 0. \end{cases}$  
a) Tìm $k$.  
b) Tìm $E(X)$.  
c) Tìm trung vị (median) và mode của $X$.

> **Gợi ý:** Đặt $u = 1 + x$ để tính các tích phân suy rộng $\int_0^{+\infty} (1+x)^{-3}\,dx$ và $\int_0^{+\infty} x(1+x)^{-3}\,dx$. Lưu ý $p(x)$ nghịch biến trên $[0, +\infty)$.

**Lời giải chi tiết:**

- **a) Tìm k và b) Tính E(X):**

a) Tích phân suy rộng trên $[0, +\infty)$:
$$\int_0^{+\infty} k(1 + x)^{-3}\,dx = k\left[-\frac{(1 + x)^{-2}}{2}\right]_0^{+\infty} = \frac{k}{2} = 1 \implies k = 2.$$
b) Tính kỳ vọng (đặt $u = 1 + x \implies x = u - 1$):
$$E(X) = \int_0^{+\infty} 2x(1 + x)^{-3}\,dx = 2\int_1^{+\infty} (u^{-2} - u^{-3})\,du = 2\left[-u^{-1} + \frac{1}{2}u^{-2}\right]_1^{+\infty} = 2\left(1 - \frac{1}{2}\right) = 1.$$

- **c) Tìm median và mode:**

- Với $x \ge 0$: $F(x) = \int_0^x 2(1 + t)^{-3}\,dt = 1 - (1 + x)^{-2}$.  
Trung vị $m$ thỏa $F(m) = 0{,}5 \iff (1 + m)^{-2} = \dfrac{1}{2} \iff 1 + m = \sqrt{2} \implies m = \sqrt{2} - 1 \approx 0{,}4142$ (do $m \ge 0$).  
- Mode: vì $p(x) = \dfrac{2}{(1+x)^3}$ giảm ngặt trên $[0, +\infty)$ nên đạt cực đại tại biên trái $x = 0$ ($p(0) = 2$), suy ra $\text{Mod} = 0$.

**Đáp số:** a) $k = 2$; b) $E(X) = 1$; c) $\text{Med} = \sqrt{2} - 1 \approx 0{,}4142$, $\text{Mod} = 0$.

#### Bài tập 51 – Chương 2 (tr. 122–123) — Hàm mật độ bậc hai & Tìm phân vị a

**Đề bài:**

Cho BNN $X$ có hàm mật độ $p(x) = \begin{cases} kx^2, & 0 \le x \le 3 \\ 0, & \text{ngược lại.} \end{cases}$  
a) Tìm hằng số $k$.   b) Tính $P(X > 2)$.   c) Tính trung vị (median) của $X$.   d) Tìm $a$ sao cho $P(X < a) = \dfrac{3}{4}$.

> **Gợi ý:** Hàm phân phối trên $[0, 3]$ là $F(x) = \dfrac{x^3}{27}$.

**Lời giải chi tiết:**

- **a) Tìm k & hàm phân phối F(x):**

$$\int_0^3 kx^2\,dx = k\left[\frac{x^3}{3}\right]_0^3 = 9k = 1 \implies k = \frac{1}{9}.$$
Với $0 \le x \le 3$: $F(x) = \int_0^x \frac{t^2}{9}\,dt = \dfrac{x^3}{27}$.

- **b) P(X > 2), c) Trung vị & d) Tìm a:**

b) $P(X > 2) = 1 - F(2) = 1 - \dfrac{8}{27} = \dfrac{19}{27} \approx 0{,}7037$.  
c) Trung vị: $\dfrac{m^3}{27} = \dfrac{1}{2} \implies m = \dfrac{3}{\sqrt[3]{2}} \approx 2{,}3811$.  
d) $P(X < a) = F(a) = \dfrac{a^3}{27} = \dfrac{3}{4} \implies a = 3\sqrt[3]{0{,}75} \approx 2{,}7257$.

**Đáp số:** a) $k=\dfrac{1}{9}$; b) $\dfrac{19}{27}$; c) $\text{Med} \approx 2{,}3811$; d) $a \approx 2{,}7257$.

#### Bài tập 52 – Chương 2 (tr. 123) — Hàm mật độ parabol p(x) = (3/4)x(2 - x) trên [0, 2]

**Đề bài:**

Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} \frac{3}{4}x(2 - x), & 0 \le x \le 2 \\ 0, & \text{ngược lại.} \end{cases}$  
a) Vẽ (mô tả) đồ thị của $p(x)$.  
b) Tính $P(X > 1{,}5)$ và $P(0{,}1 \le X \le 1{,}1)$.

> **Gợi ý:** Tìm hàm phân phối $F(x) = \dfrac{3}{4}\left(x^2 - \dfrac{x^3}{3}\right)$ trên $[0, 2]$ để tính nhanh hai xác suất ở câu b.

**Lời giải chi tiết:**

- **a) Mô tả đồ thị hàm mật độ p(x):**

Trên $[0, 2]$, $p(x) = -\dfrac{3}{4}x^2 + \dfrac{3}{2}x$ là một cung parabol úp ngược (bề lõm quay xuống):  
- Cắt trục hoành tại hai điểm $(0;\ 0)$ và $(2;\ 0)$; ngoài $[0, 2]$ thì $p(x) = 0$.  
- Đối xứng qua $x = 1$, đạt đỉnh cực đại tại $\left(1;\ \dfrac{3}{4}\right)$.

- **b) Tính P(X > 1,5) và P(0,1 <= X <= 1,1):**

Với $0 \le x \le 2$, ta có hàm phân phối:
$$F(x) = \int_0^x \frac{3}{4}(2t - t^2)\,dt = \frac{3}{4}x^2 - \frac{1}{4}x^3.$$
- $P(X > 1{,}5) = 1 - F(1{,}5) = 1 - \left(\frac{3}{4}\cdot\frac{9}{4} - \frac{1}{4}\cdot\frac{27}{8}\right) = 1 - \frac{27}{32} = \frac{5}{32} = 0{,}15625$.  
- $P(0{,}1 \le X \le 1{,}1) = F(1{,}1) - F(0{,}1)$:  
  $F(1{,}1) = 0{,}75(1{,}21) - 0{,}25(1{,}331) = 0{,}9075 - 0{,}33275 = 0{,}57475$;  
  $F(0{,}1) = 0{,}75(0{,}01) - 0{,}25(0{,}001) = 0{,}00725$.  
  Suy ra $P(0{,}1 \le X \le 1{,}1) = 0{,}57475 - 0{,}00725 = 0{,}5675 = \dfrac{227}{400}$.

**Đáp số:** b) $P(X > 1{,}5) = \dfrac{5}{32} = 0{,}15625$; $P(0{,}1 \le X \le 1{,}1) = \dfrac{227}{400} = 0{,}5675$.

#### Bài tập 53 – Chương 2 (tr. 123) — Hàm mật độ tam giác cân trên [-2, 2] — Kỳ vọng và Phương sai

**Đề bài:**

Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} \frac{x}{4} + \frac{1}{2}, & -2 \le x \le 0 \\ -\frac{x}{4} + \frac{1}{2}, & 0 < x \le 2 \\ 0, & \text{ngược lại.} \end{cases}$  
Tính kỳ vọng và phương sai của $X$.

> **Gợi ý:** $p(x)$ là hàm chẵn trên $[-2, 2]$ (tam giác cân đáy $[-2, 2]$, đỉnh $(0;\ 1/2)$) nên $E[X] = 0$ và $\text{Var}(X) = E[X^2] = 2\int_0^2 x^2 p(x)\,dx$.

**Lời giải chi tiết:**

- **1. Tính kỳ vọng E[X] nhờ tính đối xứng:**

Kiểm tra: $p(-x) = p(x)$ với mọi $x \in \mathbb{R}$, nên $p(x)$ đối xứng qua $x = 0$ (đồ thị tạo thành tam giác cân có đáy $[-2, 2]$ và diện tích $\frac{1}{2}\cdot 4 \cdot \frac{1}{2} = 1$). Do đó $x\,p(x)$ là hàm lẻ trên $[-2, 2]$:
$$E[X] = \int_{-2}^{2} x\,p(x)\,dx = 0.$$

- **2. Tính phương sai Var(X) = E[X²]:**

Vì $x^2 p(x)$ là hàm chẵn trên $[-2, 2]$:
$$\text{Var}(X) = E[X^2] = 2\int_0^2 x^2\left(-\frac{x}{4} + \frac{1}{2}\right)dx = 2\left[-\frac{x^4}{16} + \frac{x^3}{6}\right]_0^2 = 2\left(-1 + \frac{8}{6}\right) = \frac{2}{3} \approx 0{,}6667.$$

**Đáp số:** $E[X] = 0$; $\text{Var}(X) = \dfrac{2}{3} \approx 0{,}6667$.

### Dạng 2.3: Hàm của biến ngẫu nhiên Y = g(X) (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Cho $p(x)$ của $X$, xét BNN mới $Y = 2X^2$, $Y = 2\sqrt{X}$, ... và yêu cầu tính $E[Y], D[Y]$ hoặc $P(a < Y < b)$.
- **Lưu ý bẫy hay sai:** ⚠️ Bẫy hàm chẵn Y = X^2: khi giải c < X^2 < d phải lấy CẢ HAI NHÁNH (-sqrt(d), -sqrt(c)) ∪ (sqrt(c), sqrt(d)). | ⚠️ Bẫy căn bậc hai Y = 2*sqrt(X): chỉ xác định khi X >= 0! Phải giao điều kiện của Y với miền X >= 0.

#### Bài tập 38 – Chương 2 (tr. 119) — Rút bi không hoàn lại và hàm điểm thưởng Y = 4X + 24

**Đề bài:**

Một hộp chứa $12$ viên bi màu đỏ và $8$ viên bi màu xanh. Chọn ngẫu nhiên ra $4$ viên bi (không hoàn lại).  
a) Gọi $X$ là số viên bi đỏ được chọn. Hãy xác định phân phối xác suất của $X$.  
b) Giả sử mỗi viên bi đỏ tương ứng $10$ điểm thưởng và mỗi viên bi xanh tương ứng $6$ điểm thưởng. Gọi $Y$ là tổng số điểm thưởng nhận được từ $4$ viên bi rút ra. Hãy xác định phân phối xác suất của $Y$.

> **Gợi ý:** Câu a: $X \sim H(20,\ 12,\ 4)$. Câu b: Vì tổng số bi rút ra là $4$ nên số bi xanh là $4 - X$, suy ra $Y = 10X + 6(4 - X) = 4X + 24$.

**Lời giải chi tiết:**

- **a) Phân phối xác suất của X ~ H(20, 12, 4):**

Tổng số cách chọn $4$ viên bi từ $20$ viên là $C_{20}^4 = 4845$. Số bi đỏ $X \in \{0, 1, 2, 3, 4\}$ tuân theo phân phối siêu bội $P(X = k) = \dfrac{C_{12}^k C_8^{4-k}}{4845}$:  
- $P(X=0) = \dfrac{1 \cdot 70}{4845} = \dfrac{14}{969} \approx 0{,}0144$.  
- $P(X=1) = \dfrac{12 \cdot 56}{4845} = \dfrac{224}{1615} \approx 0{,}1387$.  
- $P(X=2) = \dfrac{66 \cdot 28}{4845} = \dfrac{616}{1615} \approx 0{,}3814$.  
- $P(X=3) = \dfrac{220 \cdot 8}{4845} = \dfrac{352}{969} \approx 0{,}3633$.  
- $P(X=4) = \dfrac{495 \cdot 1}{4845} = \dfrac{33}{323} \approx 0{,}1022$.

- **b) Phân phối xác suất của Y = 4X + 24:**

Vì số bi xanh rút ra là $4 - X$, tổng số điểm thưởng là:
$$Y = 10X + 6(4 - X) = 4X + 24.$$
Ánh xạ $X \mapsto 4X + 24$ là song ánh, nên $P(Y = 4k + 24) = P(X = k)$:  

| $X$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| $Y$ | $24$ | $28$ | $32$ | $36$ | $40$ |
| $P$ | $14/969$ | $224/1615$ | $616/1615$ | $352/969$ | $33/323$ |

**Đáp số:** $Y = 4X + 24$ nhận các giá trị $24, 28, 32, 36, 40$ với xác suất tương ứng $\dfrac{14}{969},\ \dfrac{224}{1615},\ \dfrac{616}{1615},\ \dfrac{352}{969},\ \dfrac{33}{323}$.

#### Bài tập 39 – Chương 2 (tr. 119) — Rút thẻ đỏ xanh và hàm điểm Y = 24 - 3X

**Đề bài:**

Một túi chứa $10$ tấm thẻ đỏ và $6$ tấm thẻ xanh. Chọn ngẫu nhiên ra $3$ tấm thẻ.  
a) Gọi $X$ là số thẻ đỏ. Tìm phân phối xác suất của $X$.  
b) Giả sử rút mỗi tấm thẻ đỏ được $5$ điểm và mỗi tấm thẻ xanh được $8$ điểm. Gọi $Y$ là số điểm tổng cộng trên $3$ thẻ rút ra. Tìm phân phối xác suất của $Y$.

> **Gợi ý:** $X \sim H(16,\ 10,\ 3)$ và $Y = 5X + 8(3 - X) = 24 - 3X$ (lưu ý sắp xếp giá trị của $Y$ tăng dần từ $15$ đến $24$).

**Lời giải chi tiết:**

- **a) Phân phối xác suất của X ~ H(16, 10, 3):**

Tổng số cách chọn $3$ thẻ từ $16$ thẻ là $C_{16}^3 = 560$. Ta có $P(X = k) = \dfrac{C_{10}^k C_6^{3-k}}{560}$ với $k \in \{0, 1, 2, 3\}$:  
- $P(X=0) = \dfrac{1 \cdot 20}{560} = \dfrac{1}{28} \approx 0{,}0357$.  
- $P(X=1) = \dfrac{10 \cdot 15}{560} = \dfrac{15}{56} \approx 0{,}2679$.  
- $P(X=2) = \dfrac{45 \cdot 6}{560} = \dfrac{27}{56} \approx 0{,}4821$.  
- $P(X=3) = \dfrac{120 \cdot 1}{560} = \dfrac{3}{14} \approx 0{,}2143$.

- **b) Phân phối xác suất của Y = 24 - 3X:**

Số thẻ xanh là $3 - X$, nên tổng điểm trên $3$ thẻ là:
$$Y = 5X + 8(3 - X) = 24 - 3X.$$
Sắp xếp các giá trị của $Y$ theo thứ tự tăng dần (tương ứng $X = 3, 2, 1, 0$):  

| $Y$ | $15$ | $18$ | $21$ | $24$ |
| --- | --- | --- | --- | --- |
| $P$ | $3/14$ | $27/56$ | $15/56$ | $1/28$ |

**Đáp số:** $Y = 24 - 3X$ nhận các giá trị $15, 18, 21, 24$ với xác suất lần lượt $\dfrac{3}{14},\ \dfrac{27}{56},\ \dfrac{15}{56},\ \dfrac{1}{28}$.

#### Bài tập 45 – Chương 2 (tr. 121) — Hàm của hai BNN độc lập: X², X+Y, 2Y, X-2Y, XY

**Đề bài:**

Cho hai biến ngẫu nhiên $X$ và $Y$ độc lập với phân phối xác suất như sau:  

| $X$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- |
| $P$ | $0{,}2$ | $0{,}3$ | $0{,}3$ | $0{,}2$ |

| $Y$ | $-1$ | $0$ | $1$ |
| --- | --- | --- | --- |
| $P$ | $0{,}3$ | $0{,}4$ | $0{,}3$ |

Lập bảng phân phối xác suất của $X^2$, $X + Y$, $2Y$, $X - 2Y$ và $XY$.

> **Gợi ý:** Với các hàm của riêng $X$ hoặc riêng $Y$ ($X^2, 2Y$), gộp các giá trị trùng nhau (như $(-1)^2 = 1^2 = 1$). Với hàm hai biến ($X+Y, X-2Y, XY$), lập bảng phân phối đồng thời $P(X=x, Y=y) = P(X=x)P(Y=y)$ (12 ô) rồi cộng xác suất theo từng giá trị kết quả.

**Lời giải chi tiết:**

- **1. Phân phối của X² và 2Y:**

- Với $X^2 \in \{0, 1, 4\}$:  
  $P(X^2 = 0) = P(X=0) = 0{,}3$;  
  $P(X^2 = 1) = P(X=-1) + P(X=1) = 0{,}2 + 0{,}3 = 0{,}5$;  
  $P(X^2 = 4) = P(X=2) = 0{,}2$.  

| $X^2$ | $0$ | $1$ | $4$ |
| --- | --- | --- | --- |
| $P$ | $0{,}3$ | $0{,}5$ | $0{,}2$ |

- Với $2Y \in \{-2, 0, 2\}$:  

| $2Y$ | $-2$ | $0$ | $2$ |
| --- | --- | --- | --- |
| $P$ | $0{,}3$ | $0{,}4$ | $0{,}3$ |

- **2. Bảng đồng thời (X, Y) và phân phối của X + Y:**

Do $X, Y$ độc lập nên $P(X=x, Y=y) = P(X=x)P(Y=y)$:  

| $X \backslash Y$ | $-1$ ($0{,}3$) | $0$ ($0{,}4$) | $1$ ($0{,}3$) |
| --- | --- | --- | --- |
| $-1$ ($0{,}2$) | $0{,}06$ | $0{,}08$ | $0{,}06$ |
| $0$ ($0{,}3$) | $0{,}09$ | $0{,}12$ | $0{,}09$ |
| $1$ ($0{,}3$) | $0{,}09$ | $0{,}12$ | $0{,}09$ |
| $2$ ($0{,}2$) | $0{,}06$ | $0{,}08$ | $0{,}06$ |

Gom các ô có cùng tổng $X + Y \in \{-2, -1, 0, 1, 2, 3\}$:  
- $P(X+Y=-2) = 0{,}06$;  
- $P(X+Y=-1) = 0{,}08 + 0{,}09 = 0{,}17$;  
- $P(X+Y=0) = 0{,}06 + 0{,}12 + 0{,}09 = 0{,}27$;  
- $P(X+Y=1) = 0{,}09 + 0{,}12 + 0{,}06 = 0{,}27$;  
- $P(X+Y=2) = 0{,}09 + 0{,}08 = 0{,}17$;  
- $P(X+Y=3) = 0{,}06$.  

| $X+Y$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- | --- | --- |
| $P$ | $0{,}06$ | $0{,}17$ | $0{,}27$ | $0{,}27$ | $0{,}17$ | $0{,}06$ |

- **3. Phân phối của X - 2Y và XY:**

- Với $X - 2Y \in \{-3, -2, -1, 0, 1, 2, 3, 4\}$ (cộng xác suất từ $12$ ô):  
  $P(-3)=0{,}06$ (từ $(-1,1)$); $P(-2)=0{,}09$ (từ $(0,1)$); $P(-1)=0{,}08+0{,}09=0{,}17$; $P(0)=0{,}12+0{,}06=0{,}18$; $P(1)=0{,}06+0{,}12=0{,}18$; $P(2)=0{,}09+0{,}08=0{,}17$; $P(3)=0{,}09$; $P(4)=0{,}06$.  

| $X-2Y$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $P$ | $0{,}06$ | $0{,}09$ | $0{,}17$ | $0{,}18$ | $0{,}18$ | $0{,}17$ | $0{,}09$ | $0{,}06$ |

- Với $XY \in \{-2, -1, 0, 1, 2\}$:  
  $P(XY=-2)=0{,}06$ (từ $(2,-1)$);  
  $P(XY=-1)=0{,}06+0{,}09=0{,}15$ (từ $(-1,1),(1,-1)$);  
  $P(XY=0)=0{,}30 + 0{,}40 - 0{,}12 = 0{,}58$ (khi $X=0$ hoặc $Y=0$);  
  $P(XY=1)=0{,}06+0{,}09=0{,}15$ (từ $(-1,-1),(1,1)$);  
  $P(XY=2)=0{,}06$ (từ $(2,1)$).  

| $XY$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| $P$ | $0{,}06$ | $0{,}15$ | $0{,}58$ | $0{,}15$ | $0{,}06$ |

**Đáp số:** Đã lập đủ 5 bảng phân phối chuẩn hóa (tổng xác suất mỗi bảng đều bằng $1$).

#### Bài tập 47 – Chương 2 (tr. 122) — Kỳ vọng và xác suất tổng X + Y <= 3 của hai BNN độc lập

**Đề bài:**

Cho hai biến ngẫu nhiên $X$ và $Y$ có phân phối xác suất như sau:  

| $X$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| --- | --- | --- | --- | --- | --- | --- |
| $P$ | $0{,}15$ | $0{,}30$ | $0{,}25$ | $0{,}20$ | $0{,}08$ | $0{,}02$ |

| $Y$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| --- | --- | --- | --- | --- | --- | --- |
| $P$ | $0{,}30$ | $0{,}20$ | $0{,}20$ | $0{,}15$ | $0{,}10$ | $0{,}05$ |

a) Tính $E(X)$ và $E(Y)$.  
b) Tính $P(X + Y \le 3)$ biết rằng $X$ và $Y$ độc lập.

> **Gợi ý:** Do $X$ và $Y$ độc lập, khai triển $P(X + Y \le 3) = \sum_{i=0}^{3} P(X = i)\,P(Y \le 3 - i)$.

**Lời giải chi tiết:**

- **a) Tính kỳ vọng E(X) và E(Y):**

$$E(X) = 0(0{,}15) + 1(0{,}30) + 2(0{,}25) + 3(0{,}20) + 4(0{,}08) + 5(0{,}02) = 0 + 0{,}30 + 0{,}50 + 0{,}60 + 0{,}32 + 0{,}10 = 1{,}82.$$
$$E(Y) = 0(0{,}30) + 1(0{,}20) + 2(0{,}20) + 3(0{,}15) + 4(0{,}10) + 5(0{,}05) = 0 + 0{,}20 + 0{,}40 + 0{,}45 + 0{,}40 + 0{,}25 = 1{,}70.$$

- **b) Tính P(X + Y <= 3) bằng tính độc lập:**

Vì $X, Y \ge 0$ nên $X + Y \le 3$ chỉ xét với $X \in \{0, 1, 2, 3\}$:
$$P(X + Y \le 3) = \sum_{i=0}^{3} P(X = i)\,P(Y \le 3 - i)$$
- $i=0$: $P(X=0)\,P(Y \le 3) = 0{,}15 \cdot (0{,}30 + 0{,}20 + 0{,}20 + 0{,}15) = 0{,}15 \cdot 0{,}85 = 0{,}1275$.  
- $i=1$: $P(X=1)\,P(Y \le 2) = 0{,}30 \cdot (0{,}30 + 0{,}20 + 0{,}20) = 0{,}30 \cdot 0{,}70 = 0{,}2100$.  
- $i=2$: $P(X=2)\,P(Y \le 1) = 0{,}25 \cdot (0{,}30 + 0{,}20) = 0{,}25 \cdot 0{,}50 = 0{,}1250$.  
- $i=3$: $P(X=3)\,P(Y = 0) = 0{,}20 \cdot 0{,}30 = 0{,}0600$.  
Cộng lại: $P(X + Y \le 3) = 0{,}1275 + 0{,}2100 + 0{,}1250 + 0{,}0600 = 0{,}5225$.

**Đáp số:** a) $E(X) = 1{,}82$, $E(Y) = 1{,}70$; b) $P(X + Y \le 3) = 0{,}5225$.

#### Bài tập 54 – Chương 2 (tr. 123) — Tính E(Y), D(Y) với Y = 2X²

**Đề bài:**

Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} k(1-x^2), & |x| \le 1 \\ 0, & \text{ngược lại.} \end{cases}$  
Tìm $k$ và tính kỳ vọng, phương sai của biến ngẫu nhiên $Y = 2X^2$.

> **Gợi ý:** Không cần tìm hàm mật độ của $Y$! Tính trực tiếp $E[Y] = 2E[X^2]$ và $E[Y^2] = 4E[X^4]$.

**Lời giải chi tiết:**

- **Bước 1: Tìm hằng số k:**

$$\int_{-1}^{1} k(1-x^2)\,dx = 2k\int_0^1 (1-x^2)\,dx = 2k\left(1 - \frac{1}{3}\right) = \frac{4k}{3} = 1 \implies k = \frac{3}{4}.$$

- **Bước 2: Tính E[Y] = 2E[X²] và E[Y²] = 4E[X⁴]:**

Vì hàm dưới dấu tích phân chẵn trên $[-1, 1]$:  
$$E[X^2] = \int_{-1}^{1} x^2 \cdot \frac{3}{4}(1-x^2)\,dx = \frac{3}{2}\int_0^1 (x^2 - x^4)\,dx = \frac{3}{2}\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{1}{5}$$
$$\implies E[Y] = 2E[X^2] = \frac{2}{5} = 0{,}4.$$
$$E[X^4] = \frac{3}{2}\int_0^1 (x^4 - x^6)\,dx = \frac{3}{2}\left(\frac{1}{5} - \frac{1}{7}\right) = \frac{3}{35}$$
$$\implies E[Y^2] = 4E[X^4] = \frac{12}{35}.$$

- **Bước 3: Phương sai D[Y]:**

$$D[Y] = E[Y^2] - (E[Y])^2 = \frac{12}{35} - \left(\frac{2}{5}\right)^2 = \frac{12}{35} - \frac{4}{25} = \frac{60 - 28}{175} = \frac{32}{175} \approx 0{,}1829.$$

**Đáp số:** $k = \dfrac{3}{4}$;   $E[Y] = \dfrac{2}{5}$;   $D[Y] = \dfrac{32}{175} \approx 0{,}1829$.

#### Bài tập 55 – Chương 2 (tr. 123) — Tính xác suất của Y = 2√X

**Đề bài:**

Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} kx^2, & |x| \le 1 \\ 0, & \text{ngược lại} \end{cases}$ trong đó $k$ là hằng số. Xét biến ngẫu nhiên $Y = 2\sqrt{X}$. Hãy tính:  
a) $P\!\left(\dfrac{1}{2} < Y < \dfrac{3}{2}\right)$.   b) $P(Y > 1)$.

> **Gợi ý:** Tìm $k = 3/2$ trên $[-1, 1]$. Khi giải $\frac{1}{2} < 2\sqrt{X} < \frac{3}{2}$ thì $X$ tự động nằm trong $(1/16, 9/16) \subset [0, 1]$.

**Lời giải chi tiết:**

- **Bước 1: Tìm hằng số k:**

$$\int_{-1}^{1} kx^2\,dx = \frac{2k}{3} = 1 \implies k = \frac{3}{2}.$$
*Lưu ý miền xác định:* Biểu thức $Y = 2\sqrt{X}$ có nghĩa thực khi $X \ge 0$ (các biến cố $Y \in (1/2, 3/2)$ và $Y > 1$ đều kéo theo $X > 0$).

- **Bước 2: Câu a) P(1/2 < Y < 3/2):**

$$\frac{1}{2} < 2\sqrt{X} < \frac{3}{2} \iff \frac{1}{4} < \sqrt{X} < \frac{3}{4} \iff \frac{1}{16} < X < \frac{9}{16}$$
$$P\!\left(\frac{1}{2} < Y < \frac{3}{2}\right) = \int_{1/16}^{9/16} \frac{3}{2}x^2\,dx = \left[\frac{x^3}{2}\right]_{1/16}^{9/16} = \frac{1}{2}\left(\frac{729}{4096} - \frac{1}{4096}\right) = \frac{728}{8192} = \frac{91}{1024} \approx 0{,}0889.$$

- **Bước 3: Câu b) P(Y > 1):**

$$2\sqrt{X} > 1 \iff \sqrt{X} > \frac{1}{2} \iff X > \frac{1}{4}$$
Giao với miền $|x| \le 1$ được $\frac{1}{4} < X \le 1$:
$$P(Y > 1) = \int_{1/4}^{1} \frac{3}{2}x^2\,dx = \left[\frac{x^3}{2}\right]_{1/4}^{1} = \frac{1}{2}\left(1 - \frac{1}{64}\right) = \frac{63}{128} \approx 0{,}4922.$$

**Đáp số:** $k = \dfrac{3}{2}$;   a) $\dfrac{91}{1024} \approx 0{,}0889$;   b) $\dfrac{63}{128} \approx 0{,}4922$.

### Dạng 2.4: Phân phối rời rạc đặc biệt (Nhị thức, Poisson, Siêu bội) (⭐ Cần chú ý)

- **Dấu hiệu nhận biết:** Đề cập trực tiếp đến quy luật Nhị thức, Poisson (tốc độ trung bình trên đơn vị thời gian), hoặc lấy mẫu không hoàn lại (Siêu bội).
- **Lưu ý bẫy hay sai:** Quên nhân tham số λ của phân phối Poisson khi thời gian/không gian tăng lên k lần. | Nhầm công thức phương sai Siêu bội với Nhị thức (thiếu hệ số hiệu chỉnh tổng thể hữu hạn (N-n)/(N-1)).

#### Bài tập 7 – Chương 2 (tr. 81) — Sản phẩm đạt chuẩn (Nhị thức B(12; 0,1))

**Đề bài:**

Một nhà máy sản xuất bóng đèn có xác suất một bóng bị hỏng là $p = 0{,}1$. Chọn ngẫu nhiên độc lập $n = 12$ bóng. Tính xác suất để:  
a) Có đúng $3$ bóng bị hỏng.   b) Có không quá $2$ bóng bị hỏng.   c) Có ít nhất $1$ bóng bị hỏng.

> **Gợi ý:** $X \sim B(12; 0{,}1)$. Dùng phần bù $P(X \ge 1) = 1 - P(X=0)$.

**Lời giải chi tiết:**

- **Bước 1: Mô hình hóa:**

Gọi $X$ là số bóng hỏng trong $12$ bóng chọn ra, $X \sim B(12; 0{,}1)$ với $P(X=k) = C_{12}^k (0{,}1)^k (0{,}9)^{12-k}$.

- **Bước 2: Tính toán từng câu:**

a) $P(X=3) = C_{12}^3 (0{,}1)^3 (0{,}9)^9 = 220 \cdot 0{,}001 \cdot 0{,}9^9 \approx 0{,}085233$.  
b) $P(X \le 2) = P(X=0) + P(X=1) + P(X=2) = 0{,}9^{12} + 12\cdot 0{,}1\cdot 0{,}9^{11} + 66\cdot 0{,}01\cdot 0{,}9^{10} \approx 0{,}28243 + 0{,}37657 + 0{,}23013 = 0{,}88913$.  
c) $P(X \ge 1) = 1 - P(X=0) = 1 - 0{,}9^{12} \approx 1 - 0{,}28243 = 0{,}71757$.

**Đáp số:** a) $\approx 0{,}0852$;   b) $\approx 0{,}8891$;   c) $\approx 0{,}7176$.

#### Bài tập 8 – Chương 2 (tr. 81) — Trắc nghiệm nhiều lựa chọn B(15; 0,25)

**Đề bài:**

Một bài kiểm tra trắc nghiệm có $15$ câu hỏi, mỗi câu có $4$ đáp án và chỉ có $1$ đáp án đúng. Một sinh viên chọn ngẫu nhiên mỗi câu (xác suất đúng một câu là $p = 0{,}25$).  
a) Tính xác suất sinh viên trả lời đúng đúng $5$ câu.  
b) Tính xác suất sinh viên trả lời đúng ít hơn $3$ câu.  
c) Tính xác suất sinh viên trả lời đúng ít nhất $10$ câu.

> **Gợi ý:** Gọi $X$ là số câu trả lời đúng, $X \sim B(15;\ 0{,}25)$. Lưu ý "ít hơn $3$ câu" là $X \le 2$, còn "ít nhất $10$ câu" là $X \ge 10$.

**Lời giải chi tiết:**

- **Bước 1: Mô hình hóa phân phối Nhị thức:**

Gọi $X$ là số câu trả lời đúng trong $15$ câu. Vì các câu chọn độc lập với $p = 0{,}25$ và $q = 0{,}75$, ta có $X \sim B(15;\ 0{,}25)$:
$$P(X = k) = C_{15}^k (0{,}25)^k (0{,}75)^{15-k}, \quad k = 0, 1, \dots, 15.$$

- **Bước 2: Tính xác suất các câu a, b, c:**

a) Đúng đúng $5$ câu:
$$P(X = 5) = C_{15}^5 (0{,}25)^5 (0{,}75)^{10} = 3003 \cdot (0{,}25)^5 (0{,}75)^{10} \approx 0{,}165146.$$
b) Đúng ít hơn $3$ câu ($X < 3 \iff X \in \{0, 1, 2\}$):
$$P(X < 3) = \sum_{k=0}^{2} C_{15}^k (0{,}25)^k (0{,}75)^{15-k} \approx 0{,}013363 + 0{,}066817 + 0{,}155907 = 0{,}236088.$$
c) Đúng ít nhất $10$ câu ($X \ge 10$):
$$P(X \ge 10) = \sum_{k=10}^{15} C_{15}^k (0{,}25)^k (0{,}75)^{15-k} \approx 0{,}000670 + 0{,}000112 + \dots \approx 0{,}000795.$$

**Đáp số:** a) $\approx 0{,}1651$; b) $\approx 0{,}2361$; c) $\approx 0{,}000795$.

#### Bài tập 9 – Chương 2 (tr. 82) — Thẻ nhớ lỗi B(20; 0,05)

**Đề bài:**

Một lô hàng có $50$ thẻ nhớ, trong đó mỗi thẻ có xác suất bị lỗi là $p = 0{,}05$, các thẻ được kiểm tra độc lập. Chọn ngẫu nhiên $20$ thẻ để kiểm tra.  
a) Tính xác suất không có thẻ nhớ nào bị lỗi.  
b) Tính xác suất có đúng $1$ thẻ nhớ bị lỗi.  
c) Tính xác suất có từ $2$ đến $4$ thẻ nhớ bị lỗi.

> **Gợi ý:** Mỗi thẻ có xác suất bị lỗi độc lập $p = 0{,}05$, nên số thẻ lỗi $X$ trong $n = 20$ thẻ kiểm tra tuân theo $B(20;\ 0{,}05)$.

**Lời giải chi tiết:**

- **Bước 1: Xác định mô hình X ~ B(20; 0,05):**

Gọi $X$ là số thẻ nhớ bị lỗi trong $20$ thẻ kiểm tra. Vì mỗi thẻ có xác suất lỗi độc lập $p = 0{,}05$ ($q = 0{,}95$), ta có $X \sim B(20;\ 0{,}05)$:
$$P(X = k) = C_{20}^k (0{,}05)^k (0{,}95)^{20-k}, \quad k = 0, 1, \dots, 20.$$

- **Bước 2: Tính toán từng câu:**

a) Không có thẻ nào bị lỗi:
$$P(X = 0) = (0{,}95)^{20} \approx 0{,}358486.$$
b) Đúng $1$ thẻ bị lỗi:
$$P(X = 1) = C_{20}^1 (0{,}05)^1 (0{,}95)^{19} = (0{,}95)^{19} \approx 0{,}377354.$$
c) Từ $2$ đến $4$ thẻ bị lỗi ($2 \le X \le 4$):
$$P(2 \le X \le 4) = P(X=2) + P(X=3) + P(X=4)$$
$$= C_{20}^2(0{,}05)^2(0{,}95)^{18} + C_{20}^3(0{,}05)^3(0{,}95)^{17} + C_{20}^4(0{,}05)^4(0{,}95)^{16}$$
$$\approx 0{,}188677 + 0{,}059582 + 0{,}013328 = 0{,}261587.$$

**Đáp số:** a) $\approx 0{,}3585$; b) $\approx 0{,}3774$; c) $\approx 0{,}2616$.

#### Bài tập 10 – Chương 2 (tr. 84) — Số cuộc gọi điện thoại Poisson P(4)

**Đề bài:**

Một tổng đài điện thoại nhận trung bình $4$ cuộc gọi mỗi phút. Giả sử số cuộc gọi đến tuân theo phân phối Poisson.  
a) Tính xác suất trong $1$ phút nhận được đúng $3$ cuộc gọi.  
b) Tính xác suất trong $1$ phút nhận được không quá $2$ cuộc gọi.  
c) Tính xác suất trong $1$ phút nhận được ít nhất $5$ cuộc gọi.

> **Gợi ý:** $X \sim P(\lambda = 4)$ với $P(X=k) = \dfrac{e^{-4} 4^k}{k!}$. Dùng biến cố đối cho câu c: $P(X \ge 5) = 1 - P(X \le 4)$.

**Lời giải chi tiết:**

- **Bước 1: Thiết lập phân phối Poisson P(4):**

Gọi $X$ là số cuộc gọi đến tổng đài trong $1$ phút, $X \sim P(4)$ với $P(X = k) = \dfrac{e^{-4} 4^k}{k!}$.

- **Bước 2: Tính câu a, b, c:**

a) Đúng $3$ cuộc gọi:
$$P(X = 3) = \frac{e^{-4} \cdot 4^3}{3!} = \frac{32}{3}e^{-4} \approx 0{,}195367.$$
b) Không quá $2$ cuộc gọi ($X \le 2$):
$$P(X \le 2) = e^{-4}\left(1 + \frac{4}{1!} + \frac{16}{2!}\right) = 13e^{-4} \approx 0{,}238103.$$
c) Ít nhất $5$ cuộc gọi ($X \ge 5$):
$$P(X \ge 5) = 1 - P(X \le 4) = 1 - e^{-4}\left(1 + 4 + 8 + \frac{32}{3} + \frac{32}{3}\right) = 1 - \frac{103}{3}e^{-4} \approx 0{,}371163.$$

**Đáp số:** a) $\approx 0{,}1954$; b) $\approx 0{,}2381$; c) $\approx 0{,}3712$.

#### Bài tập 11 – Chương 2 (tr. 84) — Tai nạn lao động (Poisson & Quy đổi khoảng thời gian)

**Đề bài:**

Một công trường trung bình xảy ra $2$ vụ tai nạn mỗi tháng. Giả sử số vụ tai nạn tuân theo phân phối Poisson.  
a) Tính xác suất trong một tháng không xảy ra vụ tai nạn nào.  
b) Tính xác suất trong một tháng xảy ra đúng $2$ vụ tai nạn.  
c) Tính xác suất trong $3$ tháng liên tiếp xảy ra tổng cộng $5$ vụ tai nạn.

> **Gợi ý:** Câu a, b dùng $\lambda = 2$. Câu c xét $3$ tháng liên tiếp nên tham số mới là $\lambda_3 = 3 \times 2 = 6$.

**Lời giải chi tiết:**

- **Bước 1: Câu a và b (trong 1 tháng, λ = 2):**

Gọi $X \sim P(2)$ là số vụ tai nạn trong $1$ tháng:  
a) $P(X=0) = \dfrac{e^{-2} 2^0}{0!} = e^{-2} \approx 0{,}135335$.  
b) $P(X=2) = \dfrac{e^{-2} 2^2}{2!} = 2e^{-2} \approx 0{,}270671$.

- **Bước 2: Câu c (trong 3 tháng liên tiếp):**

Tổng số vụ tai nạn trong $3$ tháng liên tiếp là $Y \sim P(\lambda_3 = 3\cdot 2 = 6)$:
$$P(Y = 5) = \frac{e^{-6} 6^5}{5!} = \frac{7776\,e^{-6}}{120} = 64{,}8\,e^{-6} \approx 0{,}160623.$$

**Đáp số:** a) $\approx 0{,}1353$;   b) $\approx 0{,}2707$;   c) $\approx 0{,}1606$.

#### Bài tập 12 – Chương 2 (tr. 85) — Số lỗi in ấn Poisson và Quy đổi 10 trang

**Đề bài:**

Một phần mềm xử lý văn bản có trung bình $0{,}5$ lỗi chính tả trên mỗi trang in. Giả sử số lỗi chính tả trên mỗi trang tuân theo phân phối Poisson.  
a) Tính xác suất một trang in không có lỗi chính tả.  
b) Tính xác suất một trang in có đúng $2$ lỗi chính tả.  
c) Tính xác suất trong $10$ trang in có tổng cộng $3$ lỗi chính tả.

> **Gợi ý:** Câu a, b dùng $\lambda = 0{,}5$. Câu c xét $10$ trang in nên tham số mới là $\lambda_{10} = 10 \times 0{,}5 = 5$.

**Lời giải chi tiết:**

- **Bước 1: Câu a và b (trên 1 trang in, λ = 0,5):**

Gọi $X \sim P(0{,}5)$ là số lỗi trên $1$ trang in:  
a) $P(X = 0) = \dfrac{e^{-0{,}5} (0{,}5)^0}{0!} = e^{-0{,}5} \approx 0{,}606531$.  
b) $P(X = 2) = \dfrac{e^{-0{,}5} (0{,}5)^2}{2!} = \dfrac{1}{8}e^{-0{,}5} \approx 0{,}075816$.

- **Bước 2: Câu c (trên 10 trang in):**

Gọi $Y$ là tổng số lỗi trên $10$ trang in. Theo tính chất cộng của phân phối Poisson, $Y \sim P(\lambda_{10} = 10 \cdot 0{,}5 = 5)$:
$$P(Y = 3) = \frac{e^{-5} \cdot 5^3}{3!} = \frac{125}{6}e^{-5} \approx 0{,}140374.$$

**Đáp số:** a) $\approx 0{,}6065$; b) $\approx 0{,}0758$; c) $\approx 0{,}1404$.

#### Bài tập 13 – Chương 2 (tr. 91) — Chọn phế phẩm từ lô hàng (Phân phối Siêu bội)

**Đề bài:**

Một lô hàng có $20$ sản phẩm, trong đó có $5$ sản phẩm bị lỗi. Chọn ngẫu nhiên $4$ sản phẩm từ lô hàng.  
a) Tính xác suất có đúng $2$ sản phẩm lỗi.  
b) Tính xác suất có ít nhất $1$ sản phẩm lỗi.  
c) Tính kỳ vọng và phương sai của số sản phẩm lỗi trong $4$ sản phẩm chọn được.

> **Gợi ý:** Xét $X \sim H(N=20, M=5, n=4)$.

**Lời giải chi tiết:**

- **Bước 1: Xác suất câu a và b:**

Ta có $X \sim H(20, 5, 4)$ với $C_{20}^4 = 4845$.  
a) $P(X=2) = \dfrac{C_5^2 C_{15}^2}{C_{20}^4} = \dfrac{10 \cdot 105}{4845} = \dfrac{70}{323} \approx 0{,}216718$.  
b) $P(X \ge 1) = 1 - P(X=0) = 1 - \dfrac{C_{15}^4}{C_{20}^4} = 1 - \dfrac{1365}{4845} = \dfrac{232}{323} \approx 0{,}718266$.

- **Bước 2: Kỳ vọng & Phương sai siêu bội:**

$$E[X] = n\frac{M}{N} = 4\cdot\frac{5}{20} = 1$$
$$D[X] = n\frac{M}{N}\left(1-\frac{M}{N}\right)\frac{N-n}{N-1} = 4\cdot\frac{1}{4}\cdot\frac{3}{4}\cdot\frac{20-4}{20-1} = \frac{12}{19} \approx 0{,}631579.$$

**Đáp số:** a) $\dfrac{70}{323} \approx 0{,}2167$; b) $\dfrac{232}{323} \approx 0{,}7183$; c) $E[X]=1$, $D[X]=\dfrac{12}{19}\approx 0{,}6316$.

#### Bài tập 14 – Chương 2 (tr. 91) — Chọn thẻ bài màu từ hộp H(15, 6, 5)

**Đề bài:**

Trong hộp có $15$ thẻ bài gồm $6$ thẻ màu đỏ và $9$ thẻ màu xanh. Lấy ngẫu nhiên $5$ thẻ.  
a) Tính xác suất để chọn được $3$ thẻ đỏ.  
b) Tính xác suất để chọn được nhiều hơn $2$ thẻ đỏ.  
c) Tính xác suất để số thẻ đỏ không vượt quá $1$.

> **Gợi ý:** Lấy đồng thời không hoàn lại $5$ thẻ từ $15$ thẻ nên số thẻ đỏ $X \sim H(N=15,\ M=6,\ n=5)$.

**Lời giải chi tiết:**

- **Bước 1: Mô hình Siêu bội H(15, 6, 5):**

Gọi $X$ là số thẻ đỏ lấy được. Ta có $X \sim H(15,\ 6,\ 5)$ với $C_{15}^5 = 3003$ và:
$$P(X = k) = \frac{C_6^k C_9^{5-k}}{C_{15}^5}, \quad k = 0, 1, 2, 3, 4, 5.$$

- **Bước 2: Tính xác suất các câu a, b, c:**

a) $P(X = 3) = \dfrac{C_6^3 C_9^2}{3003} = \dfrac{20 \cdot 36}{3003} = \dfrac{720}{3003} = \dfrac{240}{1001} \approx 0{,}239760$.  
b) Nhiều hơn $2$ thẻ đỏ ($X > 2 \iff X \in \{3, 4, 5\}$):
$$P(X > 2) = \frac{C_6^3 C_9^2 + C_6^4 C_9^1 + C_6^5 C_9^0}{3003} = \frac{720 + 135 + 6}{3003} = \frac{861}{3003} = \frac{41}{143} \approx 0{,}286713.$$
c) Không vượt quá $1$ thẻ đỏ ($X \le 1 \iff X \in \{0, 1\}$):
$$P(X \le 1) = \frac{C_6^0 C_9^5 + C_6^1 C_9^4}{3003} = \frac{126 + 756}{3003} = \frac{882}{3003} = \frac{42}{143} \approx 0{,}293706.$$

**Đáp số:** a) $\dfrac{240}{1001} \approx 0{,}2398$; b) $\dfrac{41}{143} \approx 0{,}2867$; c) $\dfrac{42}{143} \approx 0{,}2937$.

#### Bài tập 15 – Chương 2 (tr. 92) — Kiểm tra linh kiện điện tử H(50, 8, 6)

**Đề bài:**

Một công ty sản xuất $50$ linh kiện điện tử, trong đó có $8$ linh kiện bị lỗi. Chọn ngẫu nhiên $6$ linh kiện để kiểm tra.  
a) Tính xác suất để tất cả các linh kiện chọn được đều tốt.  
b) Tính xác suất để có đúng $2$ linh kiện lỗi trong mẫu kiểm tra.  
c) Tính xác suất để có ít nhất $1$ linh kiện lỗi.

> **Gợi ý:** Gọi $X$ là số linh kiện lỗi trong mẫu $6$ linh kiện, $X \sim H(50,\ 8,\ 6)$. Câu c dùng phần bù $1 - P(X=0)$.

**Lời giải chi tiết:**

- **Bước 1: Thiết lập công thức Siêu bội:**

Trong $50$ linh kiện có $8$ linh kiện lỗi và $42$ linh kiện tốt. Số cách chọn $6$ linh kiện là $C_{50}^6 = 15\,890\,700$.  
Gọi $X \sim H(50,\ 8,\ 6)$ là số linh kiện lỗi trong mẫu.

- **Bước 2: Tính câu a, b, c:**

a) Tất cả $6$ linh kiện đều tốt ($X = 0$):
$$P(X = 0) = \frac{C_8^0 C_{42}^6}{C_{50}^6} = \frac{5\,245\,786}{15\,890\,700} = \frac{374\,699}{1\,135\,050} \approx 0{,}330117.$$
b) Đúng $2$ linh kiện lỗi ($X = 2$):
$$P(X = 2) = \frac{C_8^2 C_{42}^4}{C_{50}^6} = \frac{28 \cdot 111\,930}{15\,890\,700} = \frac{1066}{5405} \approx 0{,}197225.$$
c) Có ít nhất $1$ linh kiện lỗi ($X \ge 1$):
$$P(X \ge 1) = 1 - P(X = 0) = \frac{760\,351}{1\,135\,050} \approx 0{,}669883.$$

**Đáp số:** a) $\approx 0{,}3301$; b) $\approx 0{,}1972$; c) $\approx 0{,}6699$.

### Dạng 2.5: Phân phối chuẩn N(μ, σ²) — Chuẩn hóa & Bài toán ngược (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Cho biến ngẫu nhiên tuân theo phân phối chuẩn N(μ, σ^2); hỏi xác suất rơi vào khoảng/vượt ngưỡng, hoặc tìm ngưỡng x_0 biết trước xác suất/tỷ lệ phần trăm.
- **Lưu ý bẫy hay sai:** ⚠️ Bẫy KINH ĐIỂN: Nhầm σ^2 với σ! Ví dụ X ~ N(170, 25) thì σ = 5 (không phải 25); T ~ N(10, 1.44) thì σ = 1,2. | ⚠️ Bẫy bài toán ngược đuôi trái ('5% pin chạy dưới t0 giờ'): P(T < t0) = 0,05 => Φ((t0-10)/1,2) = 0,05 => z0 = -1,645 (mang dấu ÂM!).

#### Bài tập 16 – Chương 2 (tr. 95) — Xác suất chuẩn tắc N(0, 1) cơ bản

**Đề bài:**

Cho biến ngẫu nhiên chuẩn tắc $Z \sim N(0, 1)$.  
a) Tính $P(Z \le 1{,}2)$.  
b) Tính $P(Z > 0{,}8)$.  
c) Tính $P(-1 < Z < 1)$.

> **Gợi ý:** Tra trực tiếp Bảng 3 hàm $\Phi(z) = P(Z \le z)$ và dùng tính chất đối xứng $\Phi(-z) = 1 - \Phi(z)$.

**Lời giải chi tiết:**

- **Tra Bảng 3 và tính từng xác suất:**

Từ bảng phân phối chuẩn tắc (Bảng 3): $\Phi(1{,}2) \approx 0{,}8849$, $\Phi(0{,}8) \approx 0{,}7881$, $\Phi(1) \approx 0{,}8413$.  
a) $P(Z \le 1{,}2) = \Phi(1{,}2) \approx 0{,}8849$.  
b) $P(Z > 0{,}8) = 1 - \Phi(0{,}8) \approx 1 - 0{,}7881 = 0{,}2119$.  
c) $P(-1 < Z < 1) = \Phi(1) - \Phi(-1) = 2\Phi(1) - 1 \approx 2(0{,}8413) - 1 = 0{,}6827$.

**Đáp số:** a) $\approx 0{,}8849$; b) $\approx 0{,}2119$; c) $\approx 0{,}6827$.

#### Bài tập 17 – Chương 2 (tr. 96) — Khoảng xác suất và phân vị chuẩn tắc

**Đề bài:**

Cho $Z \sim N(0, 1)$.  
a) Tính $P(|Z| \le 1{,}96)$.  
b) Tìm $z_0$ sao cho $P(Z \le z_0) = 0{,}975$.  
c) Tính $P(Z < -2{,}33)$.

> **Gợi ý:** Nhớ rằng $P(|Z| \le c) = 2\Phi(c) - 1$ và $\Phi(-z) = 1 - \Phi(z)$.

**Lời giải chi tiết:**

- **Tính xác suất và tra ngược bảng chuẩn tắc:**

Từ Bảng 3: $\Phi(1{,}96) \approx 0{,}9750$, $\Phi(2{,}33) \approx 0{,}9901$.  
a) $P(|Z| \le 1{,}96) = P(-1{,}96 \le Z \le 1{,}96) = 2\Phi(1{,}96) - 1 \approx 2(0{,}9750) - 1 = 0{,}9500$.  
b) $P(Z \le z_0) = \Phi(z_0) = 0{,}975 \implies z_0 \approx 1{,}96$.  
c) $P(Z < -2{,}33) = \Phi(-2{,}33) = 1 - \Phi(2{,}33) \approx 1 - 0{,}9901 = 0{,}0099$.

**Đáp số:** a) $\approx 0{,}9500$; b) $z_0 \approx 1{,}96$; c) $\approx 0{,}0099$.

#### Bài tập 18 – Chương 2 (tr. 96) — Chiều cao nam sinh viên N(170, 25)

**Đề bài:**

Chiều cao của nam sinh viên (cm) tuân theo phân phối chuẩn $X \sim N(170, 25)$.  
a) Tính $P(X \le 175)$.   b) Tính $P(165 < X < 180)$.   c) Tìm $x_0$ sao cho $P(X \le x_0) = 0{,}9$.

> **Gợi ý:** Phương sai $\sigma^2 = 25 \implies \sigma = 5\text{ cm}$. Chuẩn hóa $Z = (X-170)/5$.

**Lời giải chi tiết:**

- **Bước 1: Chuẩn hóa & Câu a, b:**

Ta có $\mu = 170$, $\sigma = \sqrt{25} = 5$. Đặt $Z = \dfrac{X-170}{5} \sim N(0,1)$.  
a) $P(X \le 175) = P\!\left(Z \le \dfrac{175-170}{5}\right) = \Phi(1) \approx 0{,}8413$.  
b) $P(165 < X < 180) = \Phi(2) - \Phi(-1) = \Phi(2) - (1 - \Phi(1)) \approx 0{,}9772 - (1 - 0{,}8413) = 0{,}8185$.

- **Bước 2: Câu c) Bài toán ngược:**

$$P(X \le x_0) = \Phi\!\left(\frac{x_0 - 170}{5}\right) = 0{,}9$$
Tra ngược Bảng 3 tìm $\Phi(z_0) = 0{,}9000 \implies z_0 \approx 1{,}2816$ (lấy $1{,}28$).  
Suy ra $x_0 \approx 170 + 5 \cdot 1{,}2816 \approx 176{,}41\text{ cm}$ (nếu dùng $z_0=1{,}28$ được $176{,}40\text{ cm}$).

**Đáp số:** a) $\approx 0{,}8413$;   b) $\approx 0{,}8185$;   c) $x_0 \approx 176{,}41\text{ cm}$.

#### Bài tập 19 – Chương 2 (tr. 96) — Khối lượng sản phẩm N(500, 16) và khoảng tin cậy 95%

**Đề bài:**

Khối lượng của các gói sản phẩm đóng hộp có phân phối chuẩn $X \sim N(500,\ 16)$ (đơn vị gram).  
a) Tính xác suất một gói có khối lượng từ $496\text{ g}$ đến $504\text{ g}$.  
b) Tính xác suất một gói có khối lượng lớn hơn $508\text{ g}$.  
c) Tìm khoảng $[a, b]$ sao cho $P(a \le X \le b) = 0{,}95$ và $a, b$ đối xứng qua trung bình.

> **Gợi ý:** Phương sai $\sigma^2 = 16 \implies \sigma = 4\text{ g}$. Với khoảng đối xứng $[500 - c,\ 500 + c]$, đưa về $P(|Z| \le c/4) = 0{,}95$.

**Lời giải chi tiết:**

- **Bước 1: Chuẩn hóa và tính câu a, b:**

Ta có $\mu = 500$, $\sigma = \sqrt{16} = 4$. Đặt $Z = \dfrac{X - 500}{4} \sim N(0, 1)$.  
a) $P(496 \le X \le 504) = \Phi\!\left(\dfrac{504 - 500}{4}\right) - \Phi\!\left(\dfrac{496 - 500}{4}\right) = \Phi(1) - \Phi(-1) = 2\Phi(1) - 1 \approx 0{,}6827$.  
b) $P(X > 508) = 1 - \Phi\!\left(\dfrac{508 - 500}{4}\right) = 1 - \Phi(2) \approx 1 - 0{,}9772 = 0{,}0228$ (chính xác $0{,}02275$).

- **Bước 2: Câu c) Tìm khoảng đối xứng [a, b]:**

Vì $a, b$ đối xứng qua $\mu = 500$, viết $a = 500 - c$, $b = 500 + c$ ($c > 0$). Ta có:
$$P(500 - c \le X \le 500 + c) = P\!\left(|Z| \le \frac{c}{4}\right) = 2\Phi\!\left(\frac{c}{4}\right) - 1 = 0{,}95 \implies \Phi\!\left(\frac{c}{4}\right) = 0{,}975.$$
Tra bảng chuẩn tắc được $\dfrac{c}{4} \approx 1{,}9600 \implies c \approx 7{,}84\text{ g}$.  
Vậy $[a, b] \approx [492{,}16;\ 507{,}84]\text{ g}$.

**Đáp số:** a) $\approx 0{,}6827$; b) $\approx 0{,}0228$; c) $[492{,}16;\ 507{,}84]\text{ g}$.

#### Bài tập 20 – Chương 2 (tr. 96) — Thời gian chạy của pin N(10; 1,44) & Ngưỡng 5% thấp nhất

**Đề bài:**

Thời gian (giờ) làm việc liên tục của một loại pin có phân phối chuẩn $T \sim N(10;\ 1{,}44)$.  
a) Tính xác suất pin chạy được hơn $12$ giờ.  
b) Tính xác suất pin chạy dưới $8$ giờ.  
c) Tìm giá trị $t_0$ sao cho chỉ có $5\%$ pin có thời gian chạy dưới $t_0$ giờ.

> **Gợi ý:** $\sigma = \sqrt{1{,}44} = 1{,}2$ giờ. Câu c) giải $\Phi((t_0-10)/1{,}2) = 0{,}05 \implies (t_0-10)/1{,}2 = -1{,}645$.

**Lời giải chi tiết:**

- **Bước 1: Câu a và b:**

Ta có $\mu = 10$, $\sigma = \sqrt{1{,}44} = 1{,}2$.  
a) $P(T > 12) = 1 - \Phi\!\left(\dfrac{12-10}{1{,}2}\right) = 1 - \Phi(1{,}67) \approx 1 - 0{,}9525 = 0{,}0475$ (chính xác $0{,}0478$).  
b) $P(T < 8) = \Phi\!\left(\dfrac{8-10}{1{,}2}\right) = \Phi(-1{,}67) = 1 - \Phi(1{,}67) \approx 0{,}0475$ (chính xác $0{,}0478$).

- **Bước 2: Câu c) Bài toán ngược đuôi trái:**

$$P(T < t_0) = \Phi\!\left(\frac{t_0 - 10}{1{,}2}\right) = 0{,}05 \iff \Phi\!\left(\frac{10 - t_0}{1{,}2}\right) = 0{,}95$$
Tra ngược được $\dfrac{10 - t_0}{1{,}2} \approx 1{,}645 \implies t_0 \approx 10 - 1{,}2 \cdot 1{,}645 = 8{,}026\text{ giờ}$.

**Đáp số:** a) $\approx 0{,}0478$;   b) $\approx 0{,}0478$;   c) $t_0 \approx 8{,}026\text{ giờ}$.

#### Bài tập 34 – Chương 2 (tr. 118) — Chiều cao học sinh lớp 10 và tiền thưởng trung bình

**Đề bài:**

Chiều cao trung bình của học sinh lớp $10$ là $165\text{ cm}$, độ lệch chuẩn $7\text{ cm}$ (phân phối chuẩn). Học sinh đạt chuẩn thể lực nếu cao ít nhất $155\text{ cm}$. Một lớp có $30$ học sinh.  
a) Tính tỷ lệ học sinh đạt chuẩn.  
b) Nếu học sinh đạt chuẩn được thưởng $50.000\text{ đồng}$, ngược lại bị trừ $10.000\text{ đồng}$, tính tiền thưởng trung bình cho lớp.

> **Gợi ý:** Gọi $X \sim N(165;\ 7^2)$, chuẩn hóa $Z = \dfrac{X - 165}{7}$. Gọi $Y$ là tiền thưởng mỗi học sinh rồi nhân $30$.

**Lời giải chi tiết:**

- **a) Tỷ lệ học sinh đạt chuẩn (X >= 155):**

Gọi $X$ là chiều cao của học sinh (cm), $X \sim N(165;\ 7^2)$. Tỷ lệ đạt chuẩn là:
$$p = P(X \ge 155) = P\!\left(Z \ge \frac{155 - 165}{7}\right) = P\!\left(Z \ge -\frac{10}{7}\right) = \Phi\!\left(\frac{10}{7}\right) \approx \Phi(1{,}4286).$$
- Tính chính xác: $p \approx 0{,}923436$ ($92{,}34\%$).  
- Nếu làm tròn $10/7 \approx 1{,}43$ theo Bảng 3: $\Phi(1{,}43) = 0{,}9236$ ($92{,}36\%$).

- **b) Tiền thưởng trung bình cho 1 học sinh và cho cả lớp:**

Gọi $Y$ (đồng) là tiền thưởng của một học sinh: $Y = 50.000$ với xác suất $p$, và $Y = -10.000$ với xác suất $1 - p$.  
Tiền thưởng trung bình cho $1$ học sinh:
$$E[Y] = 50.000p - 10.000(1 - p) = 60.000p - 10.000.$$
- Với $p \approx 0{,}923436$: $E[Y] \approx 45.406{,}18\text{ đồng} \implies$ cả lớp $30$ học sinh: $30 E[Y] \approx 1.362.185\text{ đồng}$.  
- Nếu dùng $p = 0{,}9236$ (tra bảng $\Phi(1{,}43)$): $E[Y] = 45.416\text{ đồng} \implies$ cả lớp: $30 \cdot 45.416 = 1.362.480\text{ đồng}$.

**Đáp số:** a) $\approx 92{,}34\%$ (tra bảng $92{,}36\%$); b) $\approx 1.362.185\text{ đồng}$ (theo bảng: $1.362.480\text{ đồng}$).

#### Bài tập 35 – Chương 2 (tr. 118) — Lợi nhuận hàng tháng của dự án N(120, 30²)

**Đề bài:**

Một dự án có lợi nhuận trung bình hàng tháng là $120\text{ triệu đồng}$, độ lệch chuẩn $30\text{ triệu đồng}$, phân phối chuẩn.  
a) Tính xác suất lợi nhuận vượt quá $150\text{ triệu đồng}$.  
b) Tính xác suất lợi nhuận từ $100$ đến $160\text{ triệu đồng}$.

> **Gợi ý:** Đặt $X \sim N(120;\ 30^2)$ và chuẩn hóa $Z = \dfrac{X - 120}{30} \sim N(0, 1)$.

**Lời giải chi tiết:**

- **Chuẩn hóa và tính xác suất:**

Gọi $X$ (triệu đồng) là lợi nhuận hàng tháng, $X \sim N(120;\ 30^2)$.  
a) Lợi nhuận vượt quá $150\text{ triệu đồng}$:
$$P(X > 150) = 1 - \Phi\!\left(\frac{150 - 120}{30}\right) = 1 - \Phi(1) \approx 1 - 0{,}841345 = 0{,}158655.$$
b) Lợi nhuận từ $100$ đến $160\text{ triệu đồng}$:
$$P(100 \le X \le 160) = \Phi\!\left(\frac{160 - 120}{30}\right) - \Phi\!\left(\frac{100 - 120}{30}\right) = \Phi\!\left(\frac{4}{3}\right) - \Phi\!\left(-\frac{2}{3}\right).$$
- Tính chính xác: $\Phi(1{,}3333) - (1 - \Phi(0{,}6667)) \approx 0{,}908789 - 0{,}252493 = 0{,}656296$.  
- Nếu làm tròn theo Bảng 3 ($z_1 \approx 1{,}33$, $z_2 \approx -0{,}67$): $\Phi(1{,}33) + \Phi(0{,}67) - 1 \approx 0{,}9082 + 0{,}7486 - 1 = 0{,}6568$.

**Đáp số:** a) $\approx 0{,}1587$; b) $\approx 0{,}6563$ (tra bảng làm tròn: $0{,}6568$).

#### Bài tập 37 – Chương 2 (tr. 118) — Lựa chọn phương án đầu tư tối ưu theo xác suất

**Đề bài:**

Một ngân hàng có hai phương án đầu tư với lợi nhuận trung bình và độ lệch chuẩn như sau (triệu đồng/tháng):  
Phương án I: $\mu = 100,\ \sigma = 20$; Phương án II: $\mu = 130,\ \sigma = 35$.  
Để phát triển liên doanh, lợi nhuận tối thiểu phải đạt $80\text{ triệu đồng/tháng}$.  
a) Tính xác suất mỗi phương án đạt tối thiểu.  
b) Dựa vào xác suất, chọn phương án tối ưu.

> **Gợi ý:** Gọi $X_1 \sim N(100;\ 20^2)$ và $X_2 \sim N(130;\ 35^2)$, tính $P(X_1 \ge 80)$ và $P(X_2 \ge 80)$ rồi so sánh.

**Lời giải chi tiết:**

- **a) Xác suất đạt ngưỡng tối thiểu 80 triệu của từng phương án:**

- Phương án I ($X_1 \sim N(100;\ 20^2)$):
$$P(X_1 \ge 80) = 1 - \Phi\!\left(\frac{80 - 100}{20}\right) = 1 - \Phi(-1) = \Phi(1) \approx 0{,}841345\ (84{,}13\%).$$
- Phương án II ($X_2 \sim N(130;\ 35^2)$):
$$P(X_2 \ge 80) = 1 - \Phi\!\left(\frac{80 - 130}{35}\right) = 1 - \Phi\!\left(-\frac{10}{7}\right) = \Phi\!\left(\frac{10}{7}\right) \approx \Phi(1{,}4286) \approx 0{,}923436\ (92{,}34\%).$$
(Nếu làm tròn $10/7 \approx 1{,}43$ theo Bảng 3: $\Phi(1{,}43) = 0{,}9236$.)

- **b) So sánh và kết luận:**

Vì $P(X_2 \ge 80) \approx 92{,}34\% > P(X_1 \ge 80) \approx 84{,}13\%$, nên chọn **Phương án II** để có xác suất đạt lợi nhuận tối thiểu cao hơn.

**Đáp số:** a) Phương án I: $\approx 0{,}8413$, Phương án II: $\approx 0{,}9234$; b) Chọn **Phương án II**.

### Dạng 2.6: Phân phối Đều, Mũ & Xấp xỉ Chuẩn cho Nhị thức (⭐ Cần chú ý)

- **Dấu hiệu nhận biết:** Cho U[a,b], Exp(θ), hoặc dãy Bernoulli với n lớn (n >= 50..100) yêu cầu xấp xỉ chuẩn.
- **Lưu ý bẫy hay sai:** ⚠️ Với Exp(θ) theo giáo trình Thầy Hưng, E[X] = θ nên số mũ là -x/θ (không phải -θx!). | ⚠️ Khi dùng Moivre–Laplace cho biến rời rạc X: nhớ phân biệt không hiệu chỉnh liên tục (theo đúng công thức sách tr. 114) và có hiệu chỉnh liên tục (±0,5).

#### Bài tập 21 – Chương 2 (tr. 100) — Phân phối đều U[0, 10]

**Đề bài:**

Cho biến ngẫu nhiên $X \sim U[0, 10]$.  
a) Viết công thức hàm mật độ $p(x)$ và hàm phân phối $F(x)$.  
b) Tính $P(2 < X < 7)$.   c) Tính kỳ vọng $E[X]$ và phương sai $D[X]$.

> **Gợi ý:** Với $a=0, b=10$, $p(x) = 1/10$ trên $[0, 10]$.

**Lời giải chi tiết:**

- **a) Hàm mật độ và hàm phân phối:**

$$p(x) = \begin{cases} \frac{1}{10}, & 0 \le x \le 10 \\ 0, & \text{ngược lại,} \end{cases} \qquad F(x) = \begin{cases} 0, & x \le 0 \\ \frac{x}{10}, & 0 < x \le 10 \\ 1, & x > 10. \end{cases}$$

- **b) Xác suất & c) Đặc trưng:**

b) $P(2 < X < 7) = \dfrac{7 - 2}{10 - 0} = \dfrac{5}{10} = 0{,}5$.  
c) $E[X] = \dfrac{0+10}{2} = 5$,   $D[X] = \dfrac{(10-0)^2}{12} = \dfrac{100}{12} = \dfrac{25}{3} \approx 8{,}3333$.

**Đáp số:** b) $0{,}5$;   c) $E[X] = 5$, $D[X] = \dfrac{25}{3} \approx 8{,}3333$.

#### Bài tập 22 – Chương 2 (tr. 101) — Phân phối đều U[-5, 3] và tìm phân vị 75%

**Đề bài:**

Cho biến ngẫu nhiên $X \sim U[-5,\ 3]$.  
a) Tìm $F(x)$ và mô tả đồ thị của $F(x)$.  
b) Tính $P(X \le 0)$ và $P(-2 \le X \le 2)$.  
c) Tìm $x_0$ sao cho $P(X \le x_0) = 0{,}75$.

> **Gợi ý:** Độ dài khoảng là $b - a = 3 - (-5) = 8$. Trên $(-5, 3]$, $F(x) = \dfrac{x + 5}{8}$.

**Lời giải chi tiết:**

- **a) Hàm phân phối F(x) và đồ thị:**

Với $a = -5$, $b = 3$, $b - a = 8$:
$$F(x) = \begin{cases} 0, & x \le -5 \\ \frac{x + 5}{8}, & -5 < x \le 3 \\ 1, & x > 3. \end{cases}$$
Đồ thị $F(x)$ bằng $0$ với $x \le -5$, tăng tuyến tính từ $(-5, 0)$ lên $(3, 1)$, và bằng $1$ với $x > 3$.

- **b) Tính xác suất và c) Tìm x₀:**

b) $P(X \le 0) = F(0) = \dfrac{0 + 5}{8} = \dfrac{5}{8} = 0{,}625$.  
$P(-2 \le X \le 2) = \dfrac{2 - (-2)}{8} = \dfrac{4}{8} = 0{,}5$.  
c) $P(X \le x_0) = F(x_0) = 0{,}75 \implies \dfrac{x_0 + 5}{8} = 0{,}75 \implies x_0 + 5 = 6 \implies x_0 = 1$.

**Đáp số:** b) $P(X \le 0) = \dfrac{5}{8}$, $P(-2 \le X \le 2) = \dfrac{1}{2}$; c) $x_0 = 1$.

#### Bài tập 23 – Chương 2 (tr. 101) — Thời gian chạy máy tính U[4, 10]

**Đề bài:**

Thời gian (giờ) một máy tính chạy trước khi cần khởi động lại là biến ngẫu nhiên $X \sim U[4,\ 10]$.  
a) Viết hàm mật độ và hàm phân phối của $X$.  
b) Xác suất để máy chạy liên tục quá $8$ giờ là bao nhiêu?  
c) Tính $E[X]$ và $D[X]$.  
d) Tìm khoảng thời gian $[c, d]$ sao cho xác suất hoạt động trong khoảng này bằng $0{,}5$ và $c$ nhỏ nhất có thể.

> **Gợi ý:** Câu d: Để $P(c \le X \le d) = 0{,}5$ với $[c, d] \subset [4, 10]$, cần $\dfrac{d - c}{6} = 0{,}5 \implies d - c = 3$. Muốn $c$ nhỏ nhất thì chọn ngay đầu mút trái $c = 4$.

**Lời giải chi tiết:**

- **a) Hàm mật độ và hàm phân phối:**

Với $a = 4$, $b = 10$, độ dài $b - a = 6$:
$$p(x) = \begin{cases} \frac{1}{6}, & 4 \le x \le 10 \\ 0, & \text{ngược lại,} \end{cases} \qquad F(x) = \begin{cases} 0, & x \le 4 \\ \frac{x - 4}{6}, & 4 < x \le 10 \\ 1, & x > 10. \end{cases}$$

- **b) P(X > 8), c) E[X], D[X] và d) Khoảng [c, d]:**

b) $P(X > 8) = \dfrac{10 - 8}{10 - 4} = \dfrac{2}{6} = \dfrac{1}{3} \approx 0{,}3333$.  
c) $E[X] = \dfrac{4 + 10}{2} = 7$ (giờ), $D[X] = \dfrac{(10 - 4)^2}{12} = \dfrac{36}{12} = 3$.  
d) Ta cần $[c, d] \subset [4, 10]$ sao cho $P(c \le X \le d) = \dfrac{d - c}{6} = 0{,}5 \iff d - c = 3$. Vì $c \ge 4$, giá trị nhỏ nhất của $c$ là $c = 4$, suy ra $d = 7$. Khoảng cần tìm là $[4,\ 7]$.

**Đáp số:** b) $\dfrac{1}{3}$; c) $E[X] = 7$, $D[X] = 3$; d) $[4,\ 7]$.

#### Bài tập 24 – Chương 2 (tr. 104) — Tuổi thọ máy bơm nước Exp(θ = 5)

**Đề bài:**

Một máy bơm nước có tuổi thọ (năm) là biến ngẫu nhiên $X \sim \text{Exp}(\theta = 5)$.  
a) Tính $P(X > 3)$.  
b) Tính $P(2 < X < 6)$.  
c) Tính kỳ vọng $E[X]$ và phương sai $D[X]$.

> **Gợi ý:** Theo quy ước giáo trình: $F(x) = 1 - e^{-x/\theta}$ với $\theta = 5$, suy ra $P(X > x) = e^{-x/5}$ ($x > 0$).

**Lời giải chi tiết:**

- **Áp dụng công thức phân phối mũ Exp(θ = 5):**

Với $\theta = 5$: $F(x) = 1 - e^{-x/5}$ ($x > 0$).  
a) $P(X > 3) = 1 - F(3) = e^{-3/5} = e^{-0{,}6} \approx 0{,}548812$.  
b) $P(2 < X < 6) = F(6) - F(2) = e^{-2/5} - e^{-6/5} = e^{-0{,}4} - e^{-1{,}2} \approx 0{,}670320 - 0{,}301194 = 0{,}369126$.  
c) $E[X] = \theta = 5$ (năm), $D[X] = \theta^2 = 25$.

**Đáp số:** a) $\approx 0{,}5488$; b) $\approx 0{,}3691$; c) $E[X] = 5$, $D[X] = 25$.

#### Bài tập 25 – Chương 2 (tr. 104) — Thời gian chờ phục vụ Exp(θ = 4)

**Đề bài:**

Thời gian chờ của khách tại một quầy phục vụ (phút) là biến ngẫu nhiên $X \sim \text{Exp}(\theta = 4)$.  
a) Tính $P(X \le 2)$.   b) Tính $P(X > 5)$.   c) Xác định $t$ sao cho $P(X \le t) = 0{,}9$.

> **Gợi ý:** Theo quy ước giáo trình (tr. 101), $F(x) = 1 - e^{-x/\theta}$ với $\theta = 4$.

**Lời giải chi tiết:**

- **Bước 1: Áp dụng hàm phân phối mũ:**

Với $\theta = 4$: $F(x) = 1 - e^{-x/4}$ ($x > 0$), và $P(X > x) = e^{-x/4}$.  
a) $P(X \le 2) = 1 - e^{-2/4} = 1 - e^{-0{,}5} \approx 0{,}3935$.  
b) $P(X > 5) = e^{-5/4} = e^{-1{,}25} \approx 0{,}2865$.

- **Bước 2: Câu c) Tìm phân vị t:**

$$1 - e^{-t/4} = 0{,}9 \iff e^{-t/4} = 0{,}1 \iff -\frac{t}{4} = \ln(0{,}1) \implies t = 4\ln 10 \approx 9{,}2103\text{ phút}.$$

**Đáp số:** a) $\approx 0{,}3935$;   b) $\approx 0{,}2865$;   c) $t = 4\ln 10 \approx 9{,}21\text{ phút}$.

#### Bài tập 26 – Chương 2 (tr. 104) — Thiết bị điện tử Exp(θ = 10)

**Đề bài:**

Thời gian làm việc liên tục của một thiết bị điện tử (giờ) tuân theo phân phối mũ $X \sim \text{Exp}(\theta = 10)$.  
a) Tính xác suất thiết bị hoạt động ít nhất $8$ giờ.  
b) Tính xác suất thiết bị hoạt động từ $4$ đến $12$ giờ.  
c) Tính kỳ vọng $E[X]$ và phương sai $D[X]$.

> **Gợi ý:** Với $\theta = 10$: $P(X \ge x) = e^{-x/10}$ và $E[X] = 10$, $D[X] = 100$.

**Lời giải chi tiết:**

- **Tính xác suất và các số đặc trưng:**

Với $\theta = 10$, $F(x) = 1 - e^{-x/10}$ ($x > 0$).  
a) $P(X \ge 8) = e^{-8/10} = e^{-0{,}8} \approx 0{,}449329$.  
b) $P(4 \le X \le 12) = F(12) - F(4) = e^{-0{,}4} - e^{-1{,}2} \approx 0{,}670320 - 0{,}301194 = 0{,}369126$.  
c) $E[X] = \theta = 10$ (giờ), $D[X] = \theta^2 = 100$.

**Đáp số:** a) $\approx 0{,}4493$; b) $\approx 0{,}3691$; c) $E[X] = 10$, $D[X] = 100$.

#### Bài tập 27 – Chương 2 (tr. 108) — Phân phối Khi bình phương χ²(5)

**Đề bài:**

Giả sử $Y \sim \chi^2_5$.  
a) Viết hàm mật độ $f_Y(y)$.  
b) Tính $P(Y > 6)$.  
c) Tính $E[Y]$ và $D[Y]$.

> **Gợi ý:** Với $n = 5$: $f_Y(y) = \dfrac{1}{2^{5/2}\Gamma(5/2)} y^{3/2} e^{-y/2}$ ($y > 0$), và $\Gamma(5/2) = \dfrac{3}{4}\sqrt{\pi}$.

**Lời giải chi tiết:**

- **a) Hàm mật độ, b) Xác suất và c) Đặc trưng:**

a) Thay $n = 5$ vào công thức mật độ $\chi^2_n$: vì $\Gamma(5/2) = \frac{3}{2}\cdot\frac{1}{2}\Gamma(1/2) = \frac{3\sqrt{\pi}}{4}$ nên $2^{5/2}\Gamma(5/2) = 4\sqrt{2}\cdot\frac{3\sqrt{\pi}}{4} = 3\sqrt{2\pi}$:
$$f_Y(y) = \begin{cases} \dfrac{1}{3\sqrt{2\pi}} y^{3/2} e^{-y/2}, & y > 0 \\ 0, & y \le 0. \end{cases}$$
b) $P(Y > 6) = 1 - F_Y(6) = \int_6^{+\infty} f_Y(y)\,dy \approx 0{,}306219$ (trong Bảng 5: nằm giữa $P(Y > 4{,}3515) = 0{,}50$ và $P(Y > 9{,}2364) = 0{,}10$).  
c) $E[Y] = n = 5$, $D[Y] = 2n = 10$.

**Đáp số:** a) $f_Y(y) = \dfrac{1}{3\sqrt{2\pi}} y^{3/2}e^{-y/2}$ ($y>0$); b) $\approx 0{,}3062$; c) $E[Y]=5$, $D[Y]=10$.

#### Bài tập 28 – Chương 2 (tr. 108) — Kiểm định phương sai mẫu với χ²(7)

**Đề bài:**

Một nhà sản xuất nói rằng phương sai chiều dài của sản phẩm là $\sigma^2 = 2\text{ cm}^2$. Lấy ngẫu nhiên $n = 8$ sản phẩm. Tổng bình phương chuẩn hóa là $Y = \dfrac{\sum_{i=1}^{8} (X_i - \bar{X})^2}{\sigma^2}$.  
a) Xác định phân phối của $Y$.  
b) Tính xác suất $P(Y > 10)$.  
c) Tính kỳ vọng và phương sai của $Y$.

> **Gợi ý:** Khi mẫu kích thước $n$ lấy từ tổng thể chuẩn, tổng bình phương độ lệch so với trung bình mẫu $\bar{X}$ chia cho $\sigma^2$ tuân theo $\chi^2_{n-1}$ (mất $1$ bậc tự do do ước lượng $\mu$ bằng $\bar{X}$).

**Lời giải chi tiết:**

- **Xác định bậc tự do và tính các đại lượng:**

a) Với $n = 8$ quan sát, vì thay $\mu$ bởi $\bar{X}$ nên $Y = \dfrac{\sum_{i=1}^8 (X_i - \bar{X})^2}{\sigma^2} \sim \chi^2_{n-1} = \chi^2_7$.  
b) $P(Y > 10) = 1 - F_{\chi^2_7}(10) \approx 0{,}188573$ (tra Bảng 5 hàng $n=7$: giá trị $10$ nằm giữa $6{,}3458$ ứng với $\alpha=0{,}50$ và $12{,}0170$ ứng với $\alpha=0{,}10$).  
c) $E[Y] = 7$, $D[Y] = 2 \cdot 7 = 14$.

**Đáp số:** a) $Y \sim \chi^2_7$; b) $\approx 0{,}1886$; c) $E[Y] = 7$, $D[Y] = 14$.

#### Bài tập 29 – Chương 2 (tr. 109) — Hàm tích phân và phân vị 95% của χ²(10)

**Đề bài:**

Giả sử $Y \sim \chi^2_{10}$ là tổng bình phương của $10$ biến ngẫu nhiên chuẩn $N(0, 1)$ độc lập.  
a) Viết công thức hàm phân phối $F_Y(y)$ dưới dạng tích phân.  
b) Tính xác suất $P(8 < Y < 15)$.  
c) Tìm giá trị $y_0$ sao cho $P(Y \le y_0) = 0{,}95$.

> **Gợi ý:** Với $n = 10$: $2^5 \Gamma(5) = 32 \cdot 4! = 768$. Câu c) $P(Y \le y_0) = 0{,}95 \iff P(Y > y_0) = 0{,}05$, tra Bảng 5 ở $n = 10, \alpha = 0{,}05$.

**Lời giải chi tiết:**

- **a) Hàm phân phối dạng tích phân:**

Với $n = 10$, ta có $2^{10/2}\Gamma(10/2) = 2^5 \cdot 4! = 32 \cdot 24 = 768$. Do đó:
$$F_Y(y) = \begin{cases} 0, & y \le 0 \\ \displaystyle\int_0^y \frac{1}{768} t^4 e^{-t/2}\,dt, & y > 0. \end{cases}$$

- **b) Xác suất P(8 < Y < 15) và c) Phân vị y₀:**

b) $P(8 < Y < 15) = F_Y(15) - F_Y(8) \approx 0{,}867938 - 0{,}371163 = 0{,}496775$.  
c) $P(Y \le y_0) = 0{,}95 \iff P(Y > y_0) = 0{,}05$. Tra Bảng 5 tại $n = 10$, $\alpha = 0{,}05$:
$$y_0 = \chi^2_{0{,}05}(10) \approx 18{,}3070.$$

**Đáp số:** b) $\approx 0{,}4968$; c) $y_0 \approx 18{,}3070$.

#### Bài tập 30 – Chương 2 (tr. 111) — Phân phối Student t(4)

**Đề bài:**

Giả sử $T \sim t(4)$.  
a) Viết hàm mật độ $f_T(t)$.  
b) Tính $P(T > 1{,}5)$.  
c) Tính $E[T]$ và $D[T]$.

> **Gợi ý:** Với $n = 4$: $\Gamma(5/2) = \dfrac{3\sqrt{\pi}}{4}$, $\Gamma(2) = 1$. Công thức phương sai Student là $\dfrac{n}{n-2}$ ($n > 2$).

**Lời giải chi tiết:**

- **a) Hàm mật độ, b) Xác suất và c) Đặc trưng:**

a) Thay $n = 4$ vào công thức mật độ $t(n)$:
$$f_T(t) = \frac{\Gamma(5/2)}{\sqrt{4\pi}\,\Gamma(2)}\left(1 + \frac{t^2}{4}\right)^{-5/2} = \frac{\frac{3\sqrt{\pi}}{4}}{2\sqrt{\pi}\cdot 1}\left(1 + \frac{t^2}{4}\right)^{-5/2} = \frac{3}{8}\left(1 + \frac{t^2}{4}\right)^{-5/2}, \quad t \in \mathbb{R}.$$
b) $P(T > 1{,}5) = 1 - F_T(1{,}5) \approx 0{,}104000$ (gần giá trị bảng $t(4;\ 0{,}10) = 1{,}533$).  
c) Vì $n = 4 > 2$: $E[T] = 0$, $D[T] = \dfrac{4}{4 - 2} = 2$.

**Đáp số:** a) $f_T(t) = \dfrac{3}{8}\left(1+\dfrac{t^2}{4}\right)^{-5/2}$; b) $\approx 0{,}1040$; c) $E[T] = 0$, $D[T] = 2$.

#### Bài tập 31 – Chương 2 (tr. 111) — Xác suất trong khoảng và phân vị của t(6)

**Đề bài:**

Giả sử $T \sim t(6)$.  
a) Viết công thức hàm phân phối $F_T(t)$ dưới dạng tích phân.  
b) Tính xác suất $P(-1 < T < 2)$.  
c) Tìm giá trị $t_0$ sao cho $P(T \le t_0) = 0{,}975$.

> **Gợi ý:** Với $n = 6$: $\Gamma(7/2) = \dfrac{15\sqrt{\pi}}{8}$, $\Gamma(3) = 2$. Câu c) $P(T \le t_0) = 0{,}975 \iff P(T > t_0) = 0{,}025$.

**Lời giải chi tiết:**

- **a) Hàm phân phối dạng tích phân:**

Với $n = 6$, hệ số chuẩn hóa của $f_T(u)$ là $\dfrac{\Gamma(7/2)}{\sqrt{6\pi}\,\Gamma(3)} = \dfrac{\frac{15\sqrt{\pi}}{8}}{2\sqrt{6\pi}} = \dfrac{15}{16\sqrt{6}}$:
$$F_T(t) = \int_{-\infty}^{t} \frac{15}{16\sqrt{6}} \left(1 + \frac{u^2}{6}\right)^{-7/2}\,du.$$

- **b) Xác suất P(-1 < T < 2) và c) Phân vị t₀:**

b) $P(-1 < T < 2) = F_T(2) - F_T(-1) \approx 0{,}953787 - 0{,}177959 = 0{,}775828$.  
c) $P(T \le t_0) = 0{,}975 \iff P(T > t_0) = 0{,}025$. Tra Bảng 4 ở hàng $n = 6$, cột $\alpha = 0{,}025$:
$$t_0 = t(6;\ 0{,}025) \approx 2{,}4469 \quad (\text{bảng tra: } 2{,}447).$$

**Đáp số:** b) $\approx 0{,}7758$; c) $t_0 \approx 2{,}447$.

#### Bài tập 32 – Chương 2 (tr. 111) — Kiểm định trung bình mẫu với Student t(9)

**Đề bài:**

Một mẫu ngẫu nhiên gồm $n = 10$ quan sát có trung bình $\bar{X}$ và phương sai mẫu $S^2$. Biết dân số chuẩn $N(\mu, \sigma^2)$ nhưng $\sigma^2$ chưa biết. Biến ngẫu nhiên $T = \dfrac{\bar{X} - \mu_0}{S/\sqrt{n}}$ có phân phối t-Student với $n - 1 = 9$ bậc tự do.  
a) Xác định phân phối của $T$.  
b) Tính xác suất $P(T > 2)$.  
c) Tìm giá trị $t_\alpha$ sao cho $P(T > t_\alpha) = 0{,}05$.

> **Gợi ý:** Với $n = 10$, bậc tự do là $n - 1 = 9$. Tra Bảng 4 hàng $9$, cột $\alpha = 0{,}05$.

**Lời giải chi tiết:**

- **Xác định phân phối, xác suất và giá trị tới hạn:**

a) $T$ có phân phối Student với $n - 1 = 9$ bậc tự do, ký hiệu $T \sim t(9)$.  
b) $P(T > 2) = 1 - F_{t(9)}(2) \approx 0{,}038276$ (trong Bảng 4 hàng $9$: $2$ nằm giữa $t(9;\ 0{,}05) = 1{,}833$ và $t(9;\ 0{,}025) = 2{,}262$).  
c) Tra Bảng 4 hàng $9$, cột $\alpha = 0{,}05$: $P(T > t_\alpha) = 0{,}05 \implies t_\alpha = t(9;\ 0{,}05) \approx 1{,}8331$ (bảng tra: $1{,}833$).

**Đáp số:** a) $T \sim t(9)$; b) $\approx 0{,}0383$; c) $t_\alpha \approx 1{,}833$.

#### Bài tập 33 – Chương 2 (tr. 116) — Xấp xỉ chuẩn cho 120 phép thử Bernoulli

**Đề bài:**

Xác suất một biến cố $A$ xảy ra là $0{,}7$. Thực hiện $120$ phép thử độc lập.  
a) Tính xác suất số lần xảy ra $A \ge 90$.   b) Tính xác suất số lần xảy ra $A \le 80$.  
c) Tính xác suất số lần xảy ra $A$ trong khoảng $85$ đến $100$.

> **Gợi ý:** Xấp xỉ $B(120;\ 0{,}7)$ bằng $N(\mu = np,\ \sigma^2 = npq)$. Lưu ý đối chiếu cả cách không hiệu chỉnh liên tục (theo công thức sách) và có hiệu chỉnh liên tục $\pm 0{,}5$.

**Lời giải chi tiết:**

- **Bước 1: Tham số xấp xỉ chuẩn:**

Gọi $X \sim B(120;\ 0{,}7)$. Vì $np = 84 \ge 5$ và $nq = 36 \ge 5$ nên xấp xỉ $X \approx N(\mu, \sigma^2)$ với:
$$\mu = np = 120\cdot 0{,}7 = 84, \qquad \sigma = \sqrt{npq} = \sqrt{120\cdot 0{,}7\cdot 0{,}3} = \sqrt{25{,}2} \approx 5{,}0200.$$

- **Bước 2: Theo công thức Moivre–Laplace chuẩn (không hiệu chỉnh liên tục):**

a) $P(X \ge 90) \approx 1 - \Phi\!\left(\dfrac{90 - 84}{5{,}02}\right) = 1 - \Phi(1{,}195) \approx 1 - 0{,}8840 = 0{,}1160$.  
b) $P(X \le 80) \approx \Phi\!\left(\dfrac{80 - 84}{5{,}02}\right) = \Phi(-0{,}797) = 1 - \Phi(0{,}80) \approx 0{,}2128$.  
c) $P(85 \le X \le 100) \approx \Phi\!\left(\dfrac{100-84}{5{,}02}\right) - \Phi\!\left(\dfrac{85-84}{5{,}02}\right) = \Phi(3{,}19) - \Phi(0{,}20) \approx 0{,}9993 - 0{,}5790 = 0{,}4203$.

- **Mở rộng: Nếu dùng hiệu chỉnh liên tục ±0,5 (sát giá trị nhị thức chính xác):**

a) $1-\Phi\left(\frac{89{,}5-84}{5{,}02}\right) \approx 0{,}1366$ (nhị thức đúng: $0{,}1359$).  
b) $\Phi\left(\frac{80{,}5-84}{5{,}02}\right) \approx 0{,}2428$ (nhị thức đúng: $0{,}2408$).  
c) $\Phi\left(\frac{100{,}5-84}{5{,}02}\right)-\Phi\left(\frac{84{,}5-84}{5{,}02}\right) \approx 0{,}4598$ (nhị thức đúng: $0{,}4653$).

**Đáp số:** Theo công thức sách: a) $\approx 0{,}1160$; b) $\approx 0{,}2128$; c) $\approx 0{,}4203$ (nếu hiệu chỉnh $\pm 0{,}5$: $0{,}1366;\ 0{,}2428;\ 0{,}4598$).

#### Bài tập 36 – Chương 2 (tr. 118) — Kiểm tra tờ khai thuế (Siêu bội và Xấp xỉ Chuẩn)

**Đề bài:**

Tỷ lệ tờ khai sai là $0{,}25$. Chọn ngẫu nhiên $8$ tờ khai từ $100$ tờ.  
a) Tính xác suất có hơn $2$ tờ sai trong mẫu, phải kiểm tra lại toàn bộ.  
b) Nếu chọn $20$ tờ từ $400$ tờ, tìm số tờ sai tối thiểu để xác suất kiểm tra lại toàn bộ là $0{,}3$.

> **Gợi ý:** Tham khảo Ví dụ 2.3.22 (tr. 115–116): xấp xỉ siêu bội $H(N, M, n)$ bằng nhị thức $B(n, 0{,}25)$ rồi sang chuẩn $N(np, npq)$. Lưu ý ở câu a với $n = 8$ khá nhỏ, nên đối chiếu cả giá trị chính xác của siêu bội / nhị thức.

**Lời giải chi tiết:**

- **a) Chọn 8 tờ từ 100 tờ (có hơn 2 tờ sai):**

Gọi $X$ là số tờ khai sai trong $8$ tờ chọn từ $100$ tờ ($25$ tờ sai). Mô hình đúng là $X \sim H(100,\ 25,\ 8)$, xấp xỉ tốt bằng nhị thức $B(8;\ 0{,}25)$:  
- Theo siêu bội chính xác: $P(X > 2) = 1 - P(X \le 2) \approx 0{,}318066$.  
- Theo nhị thức $B(8;\ 0{,}25)$: $P(X > 2) = 1 - \sum_{k=0}^2 C_8^k (0{,}25)^k (0{,}75)^{8-k} \approx 1 - 0{,}678543 = 0{,}321457$.  
- Nếu dùng tiếp xấp xỉ chuẩn $N(\mu = 2,\ \sigma^2 = 1{,}5)$ ($\sigma = \sqrt{1{,}5} \approx 1{,}2247$) với hiệu chỉnh liên tục ($X > 2 \iff X \ge 3 \approx X_{\text{chuẩn}} \ge 2{,}5$):
$$P(X \ge 3) \approx 1 - \Phi\!\left(\frac{2{,}5 - 2}{\sqrt{1{,}5}}\right) \approx 1 - \Phi(0{,}4082) \approx 0{,}3415.$$
(Không hiệu chỉnh liên tục tại $2$ cho $0{,}5000$ do $n=8$ nhỏ, $np = 2 < 5$, nên dùng kết quả nhị thức $0{,}3215$ hoặc siêu bội $0{,}3181$.)

- **b) Chọn 20 tờ từ 400 tờ — Tìm số tờ sai tối thiểu a:**

Gọi $Y \sim H(400,\ 100,\ 20) \approx B(20;\ 0{,}25)$. Xấp xỉ chuẩn với $\mu = 20\cdot 0{,}25 = 5$, $\sigma = \sqrt{20\cdot 0{,}25\cdot 0{,}75} = \sqrt{3{,}75} \approx 1{,}9365$.  
Gọi $a$ là số tờ sai tối thiểu để kiểm tra lại toàn bộ ($Y \ge a$). Theo công thức sách (không hiệu chỉnh liên tục):
$$P(Y \ge a) \approx 1 - \Phi\!\left(\frac{a - 5}{1{,}9365}\right) = 0{,}3 \implies \Phi\!\left(\frac{a - 5}{1{,}9365}\right) = 0{,}7.$$
Tra Bảng 3: $\Phi(0{,}5244) \approx 0{,}7 \implies \dfrac{a - 5}{1{,}9365} \approx 0{,}5244 \implies a \approx 5 + 1{,}0155 = 6{,}02 \implies a = 6$.  
(Đối chiếu nhị thức chính xác: $P(Y \ge 6) \approx 0{,}3828$, $P(Y \ge 7) \approx 0{,}2142$; nếu có hiệu chỉnh liên tục $a - 0{,}5 \approx 6{,}02 \implies a \approx 6{,}52$, chọn $6$ hoặc $7$ tùy yêu cầu bảo thủ.)

**Đáp số:** a) Siêu bội: $\approx 0{,}3181$, Nhị thức: $\approx 0{,}3215$ (chuẩn có hiệu chỉnh: $\approx 0{,}3415$); b) $a = 6$ tờ khai sai.

---

## Chương 3. Véc tơ ngẫu nhiên và luật số lớn
*Phạm vi giáo trình: Trang 124–229 (PDF 127–232)*

### Dạng 3.1: BNN 2 chiều rời rạc — Bảng đồng thời, Biên, Điều kiện & F(x,y) (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Lấy mẫu hai loại đối tượng cùng lúc hoặc cho bảng xác suất p_{ij}; hỏi bảng đồng thời, phân phối biên, F(x,y), độc lập và phân phối/kỳ vọng có điều kiện.
- **Lưu ý bẫy hay sai:** ⚠️ Chú ý đếm số phần tử khi lấy bi: nếu tổng số bi loại thứ 3 chỉ có 1 hoặc 2, cần kiểm tra C_k^m với m <= k để không bị xác suất âm hoặc vượt 1. | ⚠️ Khi lập F(x,y) của bảng rời rạc: phải cộng dồn TẤT CẢ các ô (i', j') có x_{i'} <= x VÀ y_{j'} <= y.

#### Bài tập 1 – Chương 3 (tr. 130–131) — Lấy 2 bi từ hộp (2 đỏ, 3 xanh, 1 vàng) — Bảng 2 chiều & Biên

**Đề bài:**

Một hộp có $2$ bi đỏ, $3$ bi xanh, $1$ bi vàng. Lấy ngẫu nhiên $2$ viên bi, gọi $X$ là số bi đỏ, $Y$ là số bi xanh lấy ra. Tìm bảng phân phối xác suất $2$ chiều $(X, Y)$, phân phối biên và kiểm tra tính độc lập.

> **Gợi ý:** Hộp có tổng $6$ bi nhưng chỉ có $1$ bi vàng nên không thể lấy được $2$ bi vàng ($P(X=0, Y=0)=0$). Số cách chọn $2$ bi là $C_6^2 = 15$.

**Lời giải chi tiết:**

- **Bước 1: Xác định tập giá trị và tính các xác suất đồng thời:**

Do chỉ lấy $2$ viên bi nên $X, Y \in \{0, 1, 2\}$ thỏa $X + Y \le 2$; số bi vàng lấy được là $2 - X - Y \in \{0, 1\}$ (vì hộp chỉ có đúng $1$ bi vàng). Tổng số kết cục có thể: $C_6^2 = 15$.  
- $P(X=0, Y=0) = P(\text{2 bi vàng}) = 0$ (vì chỉ có $1$ bi vàng).  
- $P(X=0, Y=1) = \dfrac{C_3^1 C_1^1}{15} = \dfrac{3}{15} = \dfrac{1}{5} = 0{,}2$.  
- $P(X=0, Y=2) = \dfrac{C_3^2}{15} = \dfrac{3}{15} = \dfrac{1}{5} = 0{,}2$.  
- $P(X=1, Y=0) = \dfrac{C_2^1 C_1^1}{15} = \dfrac{2}{15} \approx 0{,}1333$.  
- $P(X=1, Y=1) = \dfrac{C_2^1 C_3^1}{15} = \dfrac{6}{15} = \dfrac{2}{5} = 0{,}4$.  
- $P(X=2, Y=0) = \dfrac{C_2^2}{15} = \dfrac{1}{15} \approx 0{,}0667$.  
- Các cặp còn lại $(1,2),\ (2,1),\ (2,2)$ có xác suất bằng $0$ vì $X + Y > 2$.

- **Bước 2: Bảng phân phối 2 chiều & Phân phối biên:**

| $Y \backslash X$ | $0$ | $1$ | $2$ | $P(Y=y)$ |
| --- | --- | --- | --- | --- |
| **$0$** | $0$ | $2/15$ | $1/15$ | **$3/15 = 1/5$** |
| **$1$** | $3/15$ | $6/15$ | $0$ | **$9/15 = 3/5$** |
| **$2$** | $3/15$ | $0$ | $0$ | **$3/15 = 1/5$** |
| **$P(X=x)$** | **$6/15 = 2/5$** | **$8/15$** | **$1/15$** | **Tổng $= 1$** |

*Lưu ý về đề/gợi ý gốc:* Phần gợi ý trong giáo trình (tr. 130–131) in nhầm $P(0,0) = C_1^2/C_6^2 = 0{,}1667$ (không thể chọn $2$ bi vàng từ $1$ bi vàng), nhầm $P(0,1), P(0,2), P(1,0), P(1,1)$ và cho $P(2,0)=0$, khiến tổng hai phân phối biên bị vượt quá $1$ ($0{,}8 + 0{,}5 + 0 = 1{,}3$). Bảng trên là bảng đã giải lại chính xác.

- **Bước 3: Kiểm tra tính độc lập:**

Tại $(X=0, Y=0)$, ta có $P(X=0)\,P(Y=0) = \dfrac{2}{5}\cdot\dfrac{1}{5} = \dfrac{2}{25} = 0{,}08 \neq 0 = P(X=0, Y=0)$.  
Vậy $X$ và $Y$ **không độc lập**.

**Đáp số:** $p_X = \left(\dfrac{2}{5},\ \dfrac{8}{15},\ \dfrac{1}{15}\right)$, $p_Y = \left(\dfrac{1}{5},\ \dfrac{3}{5},\ \dfrac{1}{5}\right)$; $X$ và $Y$ không độc lập.

#### Bài tập 2 – Chương 3 (tr. 131–132) — Lấy 2 bi từ hộp (3 đỏ, 2 xanh, 2 vàng) — Bảng 2 chiều & Biên

**Đề bài:**

Một hộp có $3$ bi đỏ, $2$ bi xanh, $2$ bi vàng. Lấy ngẫu nhiên $2$ viên bi, gọi $X$ là số bi đỏ, $Y$ là số bi xanh. Tìm bảng phân phối $2$ chiều, phân phối biên và kiểm tra độc lập.

> **Gợi ý:** Hộp có tổng $7$ bi với đúng $2$ bi vàng, nên $C_7^2 = 21$ và $P(X=0, Y=0) = \dfrac{C_2^2}{C_7^2} = \dfrac{1}{21}$.

**Lời giải chi tiết:**

- **Bước 1: Tính các xác suất đồng thời p(x, y):**

Tổng số cách chọn $2$ bi trong $7$ bi là $C_7^2 = 21$. Với $X, Y \in \{0, 1, 2\}$ và $X + Y \le 2$, số bi vàng lấy được là $2 - X - Y$:  
- $P(X=0, Y=0) = \dfrac{C_2^2}{21} = \dfrac{1}{21} \approx 0{,}0476$.  
- $P(X=0, Y=1) = \dfrac{C_2^1 C_2^1}{21} = \dfrac{4}{21} \approx 0{,}1905$.  
- $P(X=0, Y=2) = \dfrac{C_2^2}{21} = \dfrac{1}{21} \approx 0{,}0476$.  
- $P(X=1, Y=0) = \dfrac{C_3^1 C_2^1}{21} = \dfrac{6}{21} = \dfrac{2}{7} \approx 0{,}2857$.  
- $P(X=1, Y=1) = \dfrac{C_3^1 C_2^1}{21} = \dfrac{6}{21} = \dfrac{2}{7} \approx 0{,}2857$.  
- $P(X=2, Y=0) = \dfrac{C_3^2}{21} = \dfrac{3}{21} = \dfrac{1}{7} \approx 0{,}1429$.  
- $P(1,2) = P(2,1) = P(2,2) = 0$.

- **Bước 2: Bảng phân phối 2 chiều & Phân phối biên:**

| $Y \backslash X$ | $0$ | $1$ | $2$ | $P(Y=y)$ |
| --- | --- | --- | --- | --- |
| **$0$** | $1/21$ | $6/21$ | $3/21$ | **$10/21$** |
| **$1$** | $4/21$ | $6/21$ | $0$ | **$10/21$** |
| **$2$** | $1/21$ | $0$ | $0$ | **$1/21$** |
| **$P(X=x)$** | **$6/21 = 2/7$** | **$12/21 = 4/7$** | **$3/21 = 1/7$** | **Tổng $= 1$** |

*Lưu ý về đề/gợi ý gốc:* Giáo trình (tr. 131–132) in nhầm $P(0,0) = C_4^2/C_7^2 = 6/21 \approx 0{,}2857$ (đếm nhầm có $4$ bi vàng thay vì $2$ bi vàng), làm tổng tất cả các ô và tổng mỗi phân phối biên lên tới $26/21 \approx 1{,}2381 > 1$. Kết quả trên đã được sửa lại chuẩn xác.

- **Bước 3: Kiểm tra độc lập:**

Tại $(X=1, Y=1)$: $P(X=1)\,P(Y=1) = \dfrac{4}{7}\cdot\dfrac{10}{21} = \dfrac{40}{147} \approx 0{,}2721 \neq \dfrac{6}{21} \approx 0{,}2857 = P(X=1, Y=1)$ (hoặc $P(2,1)=0 \neq \frac{1}{7}\cdot\frac{10}{21}$). Vậy $X$ và $Y$ **không độc lập**.

**Đáp số:** $p_X = \left(\dfrac{2}{7},\ \dfrac{4}{7},\ \dfrac{1}{7}\right)$, $p_Y = \left(\dfrac{10}{21},\ \dfrac{10}{21},\ \dfrac{1}{21}\right)$; $X$ và $Y$ không độc lập.

#### Bài tập 3 – Chương 3 (tr. 132–133, có HDG) — Lấy 2 bi 3 màu — Bảng đồng thời & Kiểm tra độc lập

**Đề bài:**

Một hộp có $3$ bi đỏ, $3$ bi xanh, $2$ bi trắng. Lấy ngẫu nhiên $2$ viên bi, gọi $X$ là số bi đỏ, $Y$ là số bi xanh. Tìm bảng phân phối xác suất $2$ chiều $(X,Y)$, phân phối biên và kiểm tra tính độc lập.

> **Gợi ý:** Tổng số bi là $8$, lấy $2$ bi nên $X+Y \le 2$ và $C_8^2 = 28$.

**Lời giải chi tiết:**

- **Bước 1: Tính các xác suất đồng thời p(x, y):**

Vì chỉ lấy $2$ bi nên $X, Y \in \{0, 1, 2\}$ với $X + Y \le 2$; số bi trắng lấy được là $2 - X - Y$. Với $C_8^2 = 28$:  
- $P(0,0) = \dfrac{C_2^2}{28} = \dfrac{1}{28}$;   $P(0,1) = \dfrac{C_3^1 C_2^1}{28} = \dfrac{6}{28} = \dfrac{3}{14}$;   $P(0,2) = \dfrac{C_3^2}{28} = \dfrac{3}{28}$.  
- $P(1,0) = \dfrac{C_3^1 C_2^1}{28} = \dfrac{3}{14}$;   $P(1,1) = \dfrac{C_3^1 C_3^1}{28} = \dfrac{9}{28}$;   $P(1,2) = 0$.  
- $P(2,0) = \dfrac{C_3^2}{28} = \dfrac{3}{28}$;   $P(2,1) = P(2,2) = 0$.

- **Bước 2: Bảng phân phối 2 chiều & Phân phối biên:**

| $Y \backslash X$ | 0 | 1 | 2 | $P(Y=y)$ |
| --- | --- | --- | --- | --- |
| **0** | 1/28 | 6/28 | 3/28 | **10/28 = 5/14** |
| **1** | 6/28 | 9/28 | 0 | **15/28** |
| **2** | 3/28 | 0 | 0 | **3/28** |
| **$P(X=x)$** | **10/28** | **15/28** | **3/28** | **Tổng = 1** |

- **Bước 3: Kiểm tra độc lập:**

Xét tại $(X=2, Y=1)$: $P(X=2)P(Y=1) = \dfrac{3}{28}\cdot\dfrac{15}{28} > 0$, trong khi $P(X=2, Y=1) = 0$. Vậy $X$ và $Y$ **không độc lập**.

**Đáp số:** Phân phối biên: $P(X=0)=P(Y=0)=\frac{5}{14}$, $P(X=1)=P(Y=1)=\frac{15}{28}$, $P(X=2)=P(Y=2)=\frac{3}{28}$; $X$ và $Y$ không độc lập.

#### Bài tập 4 – Chương 3 (tr. 146) — Bảng phân phối đồng thời 3×3 & Hàm phân phối F(x, y)

**Đề bài:**

Cho hai BNN rời rạc $X, Y$ có bảng phân phối đồng thời $p_{ij} = P(X=i, Y=j)$:  

| $i \backslash j$ | $j=0$ | $j=1$ | $j=2$ |
| --- | --- | --- | --- |
| **$i=0$** | 0,10 | 0,05 | 0,05 |
| **$i=1$** | 0,15 | 0,20 | 0,10 |
| **$i=2$** | 0,05 | 0,15 | 0,15 |

a) Viết biểu thức đầy đủ của $F(x,y)$.   b) Tìm phân phối biên của $X, Y$.  
c) Kiểm tra $X, Y$ có độc lập không.   d) Tính $P(0 < X \le 2,\ 1 < Y \le 2)$.

> **Gợi ý:** Với $(X, Y)$ nhận giá trị nguyên $0, 1, 2$, biến cố $\{0 < X \le 2, 1 < Y \le 2\}$ chỉ gồm các cặp $(1,2)$ và $(2,2)$.

**Lời giải chi tiết:**

- **b) Phân phối biên & c) Kiểm tra độc lập:**

- Biên của $X$: $p_X(0) = 0{,}20$, $p_X(1) = 0{,}45$, $p_X(2) = 0{,}35$ (tổng $= 1$).  
- Biên của $Y$: $p_Y(0) = 0{,}30$, $p_Y(1) = 0{,}40$, $p_Y(2) = 0{,}30$ (tổng $= 1$).  
- Kiểm tra độc lập: $p_X(0)p_Y(0) = 0{,}20 \cdot 0{,}30 = 0{,}06 \neq p_{00} = 0{,}10 \implies X$ và $Y$ **không độc lập**.

- **a) Hàm phân phối đồng thời F(x,y) = P(X <= x, Y <= y):**

Chia mặt phẳng thành lưới các miền giá trị tích lũy:  
- $F(x,y) = 0$ nếu $x < 0$ hoặc $y < 0$.  
- Với $0 \le x < 1$: $F = 0{,}10$ ($0\le y<1$); $0{,}15$ ($1\le y<2$); $0{,}20$ ($y\ge 2$).  
- Với $1 \le x < 2$: $F = 0{,}25$ ($0\le y<1$); $0{,}50$ ($1\le y<2$); $0{,}65$ ($y\ge 2$).  
- Với $x \ge 2$: $F = 0{,}30$ ($0\le y<1$); $0{,}70$ ($1\le y<2$); $1{,}00$ ($y\ge 2$).

- **d) Tính P(0 < X <= 2, 1 < Y <= 2):**

Do $X, Y$ nguyên, $0 < X \le 2 \iff X \in \{1, 2\}$ và $1 < Y \le 2 \iff Y = 2$.  
$$P(0 < X \le 2,\ 1 < Y \le 2) = p_{12} + p_{22} = 0{,}10 + 0{,}15 = 0{,}25.$$

**Đáp số:** b) $p_X=(0{,}20;\ 0{,}45;\ 0{,}35)$, $p_Y=(0{,}30;\ 0{,}40;\ 0{,}30)$; c) Không độc lập; d) $0{,}25$.

#### Bài tập 5 – Chương 3 (tr. 153 / 195) — Phân phối có điều kiện, E(Y|X=1), E(X|Y=1) & E[XY]

**Đề bài:**

Giả sử $(X, Y)$ có bảng phân phối đồng thời:  

| $Y \backslash X$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| **0** | 0,1 | 0,1 | 0,2 |
| **1** | 0,1 | 0,3 | 0,2 |

1. Tìm phân phối có điều kiện $P(Y|X)$.  
2. Tính $E(Y|X=1)$ và $E(X|Y=1)$.   3. Tính $E[XY]$.

> **Gợi ý:** Cộng cột để lấy $p_X(0)=0{,}2,\ p_X(1)=0{,}4,\ p_X(2)=0{,}4$; cộng hàng để lấy $p_Y(0)=0{,}4,\ p_Y(1)=0{,}6$.

**Lời giải chi tiết:**

- **1. Phân phối biên & Phân phối có điều kiện P(Y|X):**

Biên: $p_X(0)=0{,}2,\ p_X(1)=0{,}4,\ p_X(2)=0{,}4$; $p_Y(0)=0{,}4,\ p_Y(1)=0{,}6$.  
- Khi $X=0$: $P(Y=0|X=0) = \frac{0{,}1}{0{,}2}=0{,}5$, $P(Y=1|X=0)=0{,}5$.  
- Khi $X=1$: $P(Y=0|X=1) = \frac{0{,}1}{0{,}4}=0{,}25$, $P(Y=1|X=1)=\frac{0{,}3}{0{,}4}=0{,}75$.  
- Khi $X=2$: $P(Y=0|X=2) = \frac{0{,}2}{0{,}4}=0{,}5$, $P(Y=1|X=2)=0{,}5$.

- **2. Kỳ vọng có điều kiện & 3. E[XY]:**

$$E(Y|X=1) = 0\cdot 0{,}25 + 1\cdot 0{,}75 = 0{,}75$$
Với $Y=1$: $P(X=0|Y=1)=\frac{0{,}1}{0{,}6}=\frac{1}{6}$, $P(X=1|Y=1)=\frac{0{,}3}{0{,}6}=\frac{1}{2}$, $P(X=2|Y=1)=\frac{0{,}2}{0{,}6}=\frac{1}{3}$.
$$E(X|Y=1) = 0\cdot\frac{1}{6} + 1\cdot\frac{1}{2} + 2\cdot\frac{1}{3} = \frac{7}{6} \approx 1{,}1667.$$
$$E[XY] = \sum_{x,y} xy\,p(x,y) = 1\cdot 1\cdot 0{,}3 + 2\cdot 1\cdot 0{,}2 = 0{,}3 + 0{,}4 = 0{,}7.$$

**Đáp số:** $E(Y|X=1) = 0{,}75$;   $E(X|Y=1) = \dfrac{7}{6} \approx 1{,}1667$;   $E[XY] = 0{,}7$.

#### Bài tập 6 – Chương 3 (tr. 195) — Chọn ngẫu nhiên 1 hộp từ 2 hộp và rút 2 bóng không hoàn lại

**Đề bài:**

Một hộp thứ nhất chứa $4$ bóng đỏ ($R$) và $2$ bóng xanh ($X$). Một hộp thứ hai chứa $3$ bóng đỏ ($R$) và $5$ bóng xanh ($X$). Ta chọn ngẫu nhiên một hộp và sau đó rút $2$ quả bóng không hoàn lại từ hộp đã chọn. Gọi $X$ là số bóng đỏ lấy được ở lần rút đầu tiên, $Y$ là tổng số bóng đỏ lấy được sau cả hai lần rút.  
1. Lập bảng phân phối đồng thời $p_{ij} = P(X=i, Y=j)$.  
2. Tìm phân phối biên $p_X(x),\ p_Y(y)$.  
3. Tính $P(Y=2)$ và $P(X=1 \mid Y=2)$.  
4. Tính $E(Y),\ E(X)$ và $D(Y)$.  
5. Tìm phân phối điều kiện $P(Y=j \mid X=i)$ và tính $E[Y \mid X=i]$ với mọi giá trị khả dĩ của $i$.

> **Gợi ý:** Áp dụng công thức xác suất toàn phần với $P(H_1)=P(H_2)=\dfrac{1}{2}$. Chú ý $X \in \{0,1\}$, $Y \in \{0,1,2\}$ và $X \le Y \le X+1$.

**Lời giải chi tiết:**

- **1. Tính p_{ij} theo công thức xác suất toàn phần:**

Gọi $H_1, H_2$ là biến cố chọn hộp $1$ và hộp $2$ ($P(H_1)=P(H_2)=\dfrac{1}{2}$). Hộp $1$ có $4R, 2X$ ($6$ bóng); hộp $2$ có $3R, 5X$ ($8$ bóng). Các cặp $(i, j)$ khả dĩ là $(0,0), (0,1), (1,1), (1,2)$:  
- $p_{00} = \dfrac{1}{2}\!\left(\dfrac{2}{6}\cdot\dfrac{1}{5} + \dfrac{5}{8}\cdot\dfrac{4}{7}\right) = \dfrac{1}{2}\!\left(\dfrac{1}{15} + \dfrac{5}{14}\right) = \dfrac{89}{420} \approx 0{,}2119$.  
- $p_{01} = \dfrac{1}{2}\!\left(\dfrac{2}{6}\cdot\dfrac{4}{5} + \dfrac{5}{8}\cdot\dfrac{3}{7}\right) = \dfrac{1}{2}\!\left(\dfrac{4}{15} + \dfrac{15}{56}\right) = \dfrac{449}{1680} \approx 0{,}2673$.  
- $p_{11} = \dfrac{1}{2}\!\left(\dfrac{4}{6}\cdot\dfrac{2}{5} + \dfrac{3}{8}\cdot\dfrac{5}{7}\right) = \dfrac{1}{2}\!\left(\dfrac{4}{15} + \dfrac{15}{56}\right) = \dfrac{449}{1680} \approx 0{,}2673$.  
- $p_{12} = \dfrac{1}{2}\!\left(\dfrac{4}{6}\cdot\dfrac{3}{5} + \dfrac{3}{8}\cdot\dfrac{2}{7}\right) = \dfrac{1}{2}\!\left(\dfrac{2}{5} + \dfrac{3}{28}\right) = \dfrac{71}{280} \approx 0{,}2536$.  
- $p_{02} = p_{10} = 0$.

- **2. Bảng phân phối đồng thời & Phân phối biên:**

| $Y \backslash X$ | $0$ | $1$ | $P(Y=y)$ |
| --- | --- | --- | --- |
| **$0$** | $89/420$ | $0$ | **$89/420$** |
| **$1$** | $449/1680$ | $449/1680$ | **$449/840$** |
| **$2$** | $0$ | $71/280$ | **$71/280$** |
| **$P(X=x)$** | **$23/48$** | **$25/48$** | **Tổng $= 1$** |

Kiểm tra: $p_X(0) = \dfrac{89}{420} + \dfrac{449}{1680} = \dfrac{805}{1680} = \dfrac{23}{48}$, $p_X(1) = \dfrac{449}{1680} + \dfrac{71}{280} = \dfrac{875}{1680} = \dfrac{25}{48}$.

- **3. Xác suất & 4. Các đặc trưng E(X), E(Y), D(Y):**

3. $P(Y=2) = \dfrac{71}{280} \approx 0{,}2536$;   $P(X=1 \mid Y=2) = \dfrac{p_{12}}{P(Y=2)} = \dfrac{71/280}{71/280} = 1$ (vì muốn tổng đỏ bằng $2$ thì lần đầu bắt buộc phải là bóng đỏ).  
4. $E(X) = 0\cdot\dfrac{23}{48} + 1\cdot\dfrac{25}{48} = \dfrac{25}{48} \approx 0{,}5208$.  
$E(Y) = 0 + 1\cdot\dfrac{449}{840} + 2\cdot\dfrac{71}{280} = \dfrac{875}{840} = \dfrac{25}{24} \approx 1{,}0417$ (chú ý $E(Y) = 2E(X)$ do rút không hoàn lại có xác suất biên hai lần rút bằng nhau!).  
$E(Y^2) = 1^2\cdot\dfrac{449}{840} + 2^2\cdot\dfrac{71}{280} = \dfrac{449 + 852}{840} = \dfrac{1301}{840} \implies D(Y) = \dfrac{1301}{840} - \left(\dfrac{25}{24}\right)^2 = \dfrac{9349}{20160} \approx 0{,}4637$.

- **5. Phân phối điều kiện P(Y=j | X=i) và E[Y | X=i]:**

- Khi $X = 0$ ($p_X(0) = \dfrac{23}{48} = \dfrac{805}{1680}$):  

$P(Y=0 \mid X=0) = \dfrac{356}{805} \approx 0{,}4422$,   $P(Y=1 \mid X=0) = \dfrac{449}{805} \approx 0{,}5578$,   $P(Y=2 \mid X=0) = 0$.  

$\implies E[Y \mid X=0] = \dfrac{449}{805} \approx 0{,}5578$.  
- Khi $X = 1$ ($p_X(1) = \dfrac{25}{48} = \dfrac{875}{1680}$):  

$P(Y=0 \mid X=1) = 0$,   $P(Y=1 \mid X=1) = \dfrac{449}{875} \approx 0{,}5131$,   $P(Y=2 \mid X=1) = \dfrac{426}{875} \approx 0{,}4869$.  

$\implies E[Y \mid X=1] = 1\cdot\dfrac{449}{875} + 2\cdot\dfrac{426}{875} = \dfrac{1301}{875} \approx 1{,}4869$.

**Đáp số:** $P(Y=2)=\frac{71}{280}$, $P(X=1|Y=2)=1$; $E(X)=\frac{25}{48}$, $E(Y)=\frac{25}{24}$, $D(Y)=\frac{9349}{20160}$; $E[Y|X=0]=\frac{449}{805}$, $E[Y|X=1]=\frac{1301}{875}$.

#### Bài tập 7 – Chương 3 (tr. 195) — Chọn ngẫu nhiên 1 lô sản phẩm và lấy 2 sản phẩm không hoàn lại

**Đề bài:**

Có hai lô sản phẩm: Lô I gồm $5$ sản phẩm tốt ($T$) và $3$ sản phẩm hỏng ($H$); Lô II gồm $4$ sản phẩm tốt ($T$) và $6$ sản phẩm hỏng ($H$). Chọn ngẫu nhiên $1$ lô và lấy $2$ sản phẩm không hoàn lại từ lô đó. Gọi $X$ là số sản phẩm tốt chọn được ở lần rút đầu tiên, $Y$ là tổng số sản phẩm tốt chọn được sau cả hai lần rút.  
1. Lập bảng phân phối đồng thời $p_{ij} = P(X=i, Y=j)$.  
2. Tìm phân phối biên $p_X(x),\ p_Y(y)$.  
3. Tính $P(Y=0)$ và $P(Y=2)$.  
4. Tính $E(X),\ E(Y),\ D(X),\ D(Y)$.  
5. Tìm phân phối điều kiện $P(Y=j \mid X=i)$ và kỳ vọng điều kiện $E[Y \mid X=i]$.

> **Gợi ý:** Lô I có $8$ sản phẩm ($5T, 3H$), Lô II có $10$ sản phẩm ($4T, 6H$), xác suất chọn mỗi lô là $\dfrac{1}{2}$.

**Lời giải chi tiết:**

- **1. Tính các xác suất đồng thời p_{ij}:**

- $p_{00} = \dfrac{1}{2}\!\left(\dfrac{3}{8}\cdot\dfrac{2}{7} + \dfrac{6}{10}\cdot\dfrac{5}{9}\right) = \dfrac{1}{2}\!\left(\dfrac{3}{28} + \dfrac{1}{3}\right) = \dfrac{37}{168} \approx 0{,}2202$.  
- $p_{01} = \dfrac{1}{2}\!\left(\dfrac{3}{8}\cdot\dfrac{5}{7} + \dfrac{6}{10}\cdot\dfrac{4}{9}\right) = \dfrac{1}{2}\!\left(\dfrac{15}{56} + \dfrac{4}{15}\right) = \dfrac{449}{1680} \approx 0{,}2673$.  
- $p_{11} = \dfrac{1}{2}\!\left(\dfrac{5}{8}\cdot\dfrac{3}{7} + \dfrac{4}{10}\cdot\dfrac{6}{9}\right) = \dfrac{1}{2}\!\left(\dfrac{15}{56} + \dfrac{4}{15}\right) = \dfrac{449}{1680} \approx 0{,}2673$.  
- $p_{12} = \dfrac{1}{2}\!\left(\dfrac{5}{8}\cdot\dfrac{4}{7} + \dfrac{4}{10}\cdot\dfrac{3}{9}\right) = \dfrac{1}{2}\!\left(\dfrac{5}{14} + \dfrac{2}{15}\right) = \dfrac{103}{420} \approx 0{,}2452$.  
- $p_{02} = p_{10} = 0$.

- **2. Bảng đồng thời, Phân phối biên & 3. P(Y=0), P(Y=2):**

| $Y \backslash X$ | $0$ | $1$ | $P(Y=y)$ |
| --- | --- | --- | --- |
| **$0$** | $37/168$ | $0$ | **$37/168$** |
| **$1$** | $449/1680$ | $449/1680$ | **$449/840$** |
| **$2$** | $0$ | $103/420$ | **$103/420$** |
| **$P(X=x)$** | **$39/80$** | **$41/80$** | **Tổng $= 1$** |

3. $P(Y=0) = \dfrac{37}{168} \approx 0{,}2202$;   $P(Y=2) = \dfrac{103}{420} \approx 0{,}2452$.

- **4. Kỳ vọng & Phương sai của X, Y:**

- $E(X) = \dfrac{41}{80} = 0{,}5125$;   $D(X) = E(X)(1-E(X)) = \dfrac{41}{80}\cdot\dfrac{39}{80} = \dfrac{1599}{6400} \approx 0{,}2498$.  
- $E(Y) = 1\cdot\dfrac{449}{840} + 2\cdot\dfrac{103}{420} = \dfrac{41}{40} = 1{,}025$.  
- $E(Y^2) = \dfrac{449}{840} + 4\cdot\dfrac{103}{420} = \dfrac{1273}{840} \implies D(Y) = \dfrac{1273}{840} - \left(\dfrac{41}{40}\right)^2 = \dfrac{15619}{33600} \approx 0{,}4649$.

- **5. Phân phối điều kiện P(Y=j | X=i) và E[Y | X=i]:**

- Khi $X=0$ ($p_X(0) = \dfrac{39}{80} = \dfrac{819}{1680}$):  

$P(Y=0 \mid X=0) = \dfrac{370}{819} \approx 0{,}4518$,   $P(Y=1 \mid X=0) = \dfrac{449}{819} \approx 0{,}5482$,   $P(Y=2 \mid X=0) = 0$.  

$\implies E[Y \mid X=0] = \dfrac{449}{819} \approx 0{,}5482$.  
- Khi $X=1$ ($p_X(1) = \dfrac{41}{80} = \dfrac{861}{1680}$):  

$P(Y=0 \mid X=1) = 0$,   $P(Y=1 \mid X=1) = \dfrac{449}{861} \approx 0{,}5215$,   $P(Y=2 \mid X=1) = \dfrac{412}{861} \approx 0{,}4785$.  

$\implies E[Y \mid X=1] = \dfrac{449 + 2\cdot 412}{861} = \dfrac{1273}{861} \approx 1{,}4785$.

**Đáp số:** $P(Y=0)=\frac{37}{168}$, $P(Y=2)=\frac{103}{420}$; $E(X)=\frac{41}{80}$, $E(Y)=\frac{41}{40}$, $D(X)=\frac{1599}{6400}$, $D(Y)=\frac{15619}{33600}$; $E[Y|X=0]=\frac{449}{819}$, $E[Y|X=1]=\frac{1273}{861}$.

#### Bài tập 16 – Chương 3 (tr. 224) — Phân phối của X², X + Y, 2Y, X − 2Y và XY (X, Y độc lập)

**Đề bài:**

Cho hai biến ngẫu nhiên $X$ và $Y$ độc lập với các phân phối xác suất như sau:  

| $X$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- |
| $P$ | $0{,}2$ | $0{,}3$ | $0{,}3$ | $0{,}2$ |

| $Y$ | $-1$ | $0$ | $1$ |
| --- | --- | --- | --- |
| $P$ | $0{,}3$ | $0{,}4$ | $0{,}3$ |

Lập bảng phân phối xác suất của $X^2$, $X+Y$, $2Y$, $X-2Y$ và $XY$.

> **Gợi ý:** Vì $X, Y$ độc lập nên $P(X=x, Y=y) = P(X=x)\,P(Y=y)$. Với từng hàm $Z=g(X,Y)$, cộng xác suất các cặp $(x,y)$ cho cùng một giá trị $z$.

**Lời giải chi tiết:**

- **Bước 1: Phân phối của X² và 2Y:**

- Với $X^2 \in \{0, 1, 4\}$: $P(X^2=0) = P(X=0) = 0{,}3$; $P(X^2=1) = P(X=-1)+P(X=1) = 0{,}2+0{,}3 = 0{,}5$; $P(X^2=4) = P(X=2) = 0{,}2$.  

| $X^2$ | $0$ | $1$ | $4$ |
| --- | --- | --- | --- |
| $P$ | $0{,}3$ | $0{,}5$ | $0{,}2$ |

- Với $2Y \in \{-2, 0, 2\}$:  

| $2Y$ | $-2$ | $0$ | $2$ |
| --- | --- | --- | --- |
| $P$ | $0{,}3$ | $0{,}4$ | $0{,}3$ |

- **Bước 2: Phân phối của X + Y và XY:**

Nhân bảng $p(x,y) = p_X(x)p_Y(y)$ rồi gộp các giá trị trùng:  
- Với $X+Y \in \{-2, -1, 0, 1, 2, 3\}$:  

$P(-2) = 0{,}2\cdot 0{,}3 = 0{,}06$; $P(-1) = 0{,}2\cdot 0{,}4 + 0{,}3\cdot 0{,}3 = 0{,}17$; $P(0) = 0{,}2\cdot 0{,}3 + 0{,}3\cdot 0{,}4 + 0{,}3\cdot 0{,}3 = 0{,}27$;  

$P(1) = 0{,}3\cdot 0{,}3 + 0{,}3\cdot 0{,}4 + 0{,}2\cdot 0{,}3 = 0{,}27$; $P(2) = 0{,}3\cdot 0{,}3 + 0{,}2\cdot 0{,}4 = 0{,}17$; $P(3) = 0{,}2\cdot 0{,}3 = 0{,}06$.  

| $X+Y$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- | --- | --- |
| $P$ | $0{,}06$ | $0{,}17$ | $0{,}27$ | $0{,}27$ | $0{,}17$ | $0{,}06$ |

- Với $XY \in \{-2, -1, 0, 1, 2\}$:  

$P(0) = P(X=0) + P(Y=0) - P(X=0, Y=0) = 0{,}3 + 0{,}4 - 0{,}12 = 0{,}58$; $P(-2) = 0{,}2\cdot 0{,}3 = 0{,}06$; $P(2) = 0{,}2\cdot 0{,}3 = 0{,}06$;  

$P(-1) = 0{,}2\cdot 0{,}3 + 0{,}3\cdot 0{,}3 = 0{,}15$; $P(1) = 0{,}2\cdot 0{,}3 + 0{,}3\cdot 0{,}3 = 0{,}15$.  

| $XY$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| $P$ | $0{,}06$ | $0{,}15$ | $0{,}58$ | $0{,}15$ | $0{,}06$ |

- **Bước 3: Phân phối của X − 2Y:**

Do $-2Y \in \{-2, 0, 2\}$ với xác suất tương ứng $(0{,}3;\ 0{,}4;\ 0{,}3)$, các giá trị của $X - 2Y$ thuộc $\{-3, -2, -1, 0, 1, 2, 3, 4\}$:  

$P(-3) = 0{,}2\cdot 0{,}3 = 0{,}06$; $P(-2) = 0{,}3\cdot 0{,}3 = 0{,}09$; $P(-1) = 0{,}3\cdot 0{,}3 + 0{,}2\cdot 0{,}4 = 0{,}17$; $P(0) = 0{,}2\cdot 0{,}3 + 0{,}3\cdot 0{,}4 = 0{,}18$;  

$P(1) = 0{,}3\cdot 0{,}4 + 0{,}2\cdot 0{,}3 = 0{,}18$; $P(2) = 0{,}2\cdot 0{,}4 + 0{,}3\cdot 0{,}3 = 0{,}17$; $P(3) = 0{,}3\cdot 0{,}3 = 0{,}09$; $P(4) = 0{,}2\cdot 0{,}3 = 0{,}06$.  

| $X-2Y$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $P$ | $0{,}06$ | $0{,}09$ | $0{,}17$ | $0{,}18$ | $0{,}18$ | $0{,}17$ | $0{,}09$ | $0{,}06$ |

**Đáp số:** Cả $5$ bảng phân phối đều có tổng xác suất bằng $1$ như trình bày ở các bước trên.

#### Bài tập 18 – Chương 3 (tr. 224–225) — Tính E(X), E(Y) và P(X + Y ≤ 3) với X, Y độc lập

**Đề bài:**

Cho hai biến ngẫu nhiên $X$ và $Y$ có phân phối xác suất như sau:  

| $X$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| --- | --- | --- | --- | --- | --- | --- |
| $P$ | $0{,}15$ | $0{,}30$ | $0{,}25$ | $0{,}20$ | $0{,}08$ | $0{,}02$ |

| $Y$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| --- | --- | --- | --- | --- | --- | --- |
| $P$ | $0{,}30$ | $0{,}20$ | $0{,}20$ | $0{,}15$ | $0{,}10$ | $0{,}05$ |

a) Tính $E(X)$ và $E(Y)$.  
b) Tính $P(X+Y \le 3)$ biết rằng $X$ và $Y$ độc lập.

> **Gợi ý:** Dùng $P(X+Y \le 3) = \sum_{i=0}^{3} P(X=i)\,P(Y \le 3-i)$.

**Lời giải chi tiết:**

- **a) Tính E(X) và E(Y):**

$$E(X) = 0\cdot 0{,}15 + 1\cdot 0{,}30 + 2\cdot 0{,}25 + 3\cdot 0{,}20 + 4\cdot 0{,}08 + 5\cdot 0{,}02 = 1{,}82.$$
$$E(Y) = 0\cdot 0{,}30 + 1\cdot 0{,}20 + 2\cdot 0{,}20 + 3\cdot 0{,}15 + 4\cdot 0{,}10 + 5\cdot 0{,}05 = 1{,}70.$$

- **b) Tính P(X + Y ≤ 3):**

Do $X, Y \ge 0$ và độc lập:  

- $P(Y \le 3) = 0{,}30 + 0{,}20 + 0{,}20 + 0{,}15 = 0{,}85$.  

- $P(Y \le 2) = 0{,}30 + 0{,}20 + 0{,}20 = 0{,}70$.  

- $P(Y \le 1) = 0{,}30 + 0{,}20 = 0{,}50$.  

- $P(Y \le 0) = 0{,}30$.  

Suy ra:
$$P(X+Y \le 3) = \sum_{i=0}^3 P(X=i)\,P(Y \le 3-i) = 0{,}15(0{,}85) + 0{,}30(0{,}70) + 0{,}25(0{,}50) + 0{,}20(0{,}30)$$
$$= 0{,}1275 + 0{,}2100 + 0{,}1250 + 0{,}0600 = 0{,}5225 = \frac{209}{400}.$$

**Đáp số:** a) $E(X) = 1{,}82$, $E(Y) = 1{,}70$;   b) $P(X+Y \le 3) = 0{,}5225 = \dfrac{209}{400}$.

#### Bài tập 27 – Chương 3 (tr. 226) — Tổng hai phân phối nhị thức khác tham số p

**Đề bài:**

Giả sử $X \sim B(2;\ 0{,}4)$, $Y \sim B(2;\ 0{,}7)$ và $X, Y$ độc lập.  
a) Tìm phân phối xác suất của $X + Y$.  
b) Chứng minh rằng $X + Y$ không có phân phối nhị thức.

> **Gợi ý:** Nếu $Z = X+Y \sim B(4, p)$ thì phải có $E[Z] = 4p$ và $D[Z] = 4p(1-p)$; hãy đối chiếu $D[Z] = D[X] + D[Y]$!

**Lời giải chi tiết:**

- **a) Phân phối xác suất của Z = X + Y:**

Phân phối của $X \sim B(2; 0{,}4)$: $P(X=0)=0{,}36$, $P(X=1)=0{,}48$, $P(X=2)=0{,}16$.  

Phân phối của $Y \sim B(2; 0{,}7)$: $P(Y=0)=0{,}09$, $P(Y=1)=0{,}42$, $P(Y=2)=0{,}49$.  

Do $X, Y$ độc lập, với $Z = X+Y \in \{0, 1, 2, 3, 4\}$:  

- $P(Z=0) = 0{,}36\cdot 0{,}09 = 0{,}0324$.  

- $P(Z=1) = 0{,}36\cdot 0{,}42 + 0{,}48\cdot 0{,}09 = 0{,}1512 + 0{,}0432 = 0{,}1944$.  

- $P(Z=2) = 0{,}36\cdot 0{,}49 + 0{,}48\cdot 0{,}42 + 0{,}16\cdot 0{,}09 = 0{,}1764 + 0{,}2016 + 0{,}0144 = 0{,}3924$.  

- $P(Z=3) = 0{,}48\cdot 0{,}49 + 0{,}16\cdot 0{,}42 = 0{,}2352 + 0{,}0672 = 0{,}3024$.  

- $P(Z=4) = 0{,}16\cdot 0{,}49 = 0{,}0784$.  

| $Z=X+Y$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| $P$ | $0{,}0324$ | $0{,}1944$ | $0{,}3924$ | $0{,}3024$ | $0{,}0784$ |

- **b) Chứng minh X + Y không có phân phối nhị thức:**

Giả sử phản chứng $Z \sim B(n, p)$. Vì $Z$ nhận các giá trị nguyên từ $0$ đến $4$ nên bắt buộc $n = 4$.  

Khi đó $E[Z] = 4p$. Mặt khác $E[Z] = E[X] + E[Y] = 2(0{,}4) + 2(0{,}7) = 2{,}2 \implies p = \dfrac{2{,}2}{4} = 0{,}55$.  

Nếu $Z \sim B(4; 0{,}55)$ thì phương sai phải bằng $4p(1-p) = 4(0{,}55)(0{,}45) = 0{,}99$.  

Tuy nhiên, do $X, Y$ độc lập nên phương sai thực của $Z$ là:
$$D[Z] = D[X] + D[Y] = 2(0{,}4)(0{,}6) + 2(0{,}7)(0{,}3) = 0{,}48 + 0{,}42 = 0{,}90 \neq 0{,}99.$$
(Ngoài ra $P(Z=0) = 0{,}0324 \neq (1-0{,}55)^4 = 0{,}0410$). Vậy $X+Y$ **không** có phân phối nhị thức.

**Đáp số:** a) $P(Z=0..4) = (0{,}0324;\ 0{,}1944;\ 0{,}3924;\ 0{,}3024;\ 0{,}0784)$;   b) Không là nhị thức vì $D[Z]=0{,}90 \neq 0{,}99$.

#### Bài tập 28 – Chương 3 (tr. 226–227) — Tổng hai biến nhị thức độc lập (cùng p và khác p)

**Đề bài:**

Cho $X$ và $Y$ là hai biến ngẫu nhiên độc lập.  
a) Giả sử $X \sim B(1;\ 0{,}2)$, $Y \sim B(2;\ 0{,}2)$. Lập bảng phân phối xác suất của $X$, $Y$ và $X+Y$.  
b) Giả sử $X \sim B(1;\ 0{,}5)$, $Y \sim B(2;\ 0{,}2)$. Hãy lập bảng phân phối xác suất của $X+Y$ và cho biết $X+Y$ có phân phối nhị thức hay không.

> **Gợi ý:** Tổng hai biến nhị thức độc lập $B(n_1, p_1) + B(n_2, p_2)$ chỉ là nhị thức $B(n_1+n_2, p)$ khi $p_1 = p_2 = p$.

**Lời giải chi tiết:**

- **a) Trường hợp p₁ = p₂ = 0,2:**

- Phân phối của $X \sim B(1; 0{,}2)$: $P(X=0)=0{,}8$, $P(X=1)=0{,}2$.  

- Phân phối của $Y \sim B(2; 0{,}2)$: $P(Y=0)=0{,}64$, $P(Y=1)=0{,}32$, $P(Y=2)=0{,}04$.  

- Phân phối của $Z = X+Y \in \{0, 1, 2, 3\}$:  

$P(Z=0) = 0{,}8\cdot 0{,}64 = 0{,}512$;  

$P(Z=1) = 0{,}8\cdot 0{,}32 + 0{,}2\cdot 0{,}64 = 0{,}256 + 0{,}128 = 0{,}384$;  

$P(Z=2) = 0{,}8\cdot 0{,}04 + 0{,}2\cdot 0{,}32 = 0{,}032 + 0{,}064 = 0{,}096$;  

$P(Z=3) = 0{,}2\cdot 0{,}04 = 0{,}008$.  

| $X+Y$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $P$ | $0{,}512$ | $0{,}384$ | $0{,}096$ | $0{,}008$ |

(Đúng bằng $B(3; 0{,}2)$.)

- **b) Trường hợp p₁ = 0,5 và p₂ = 0,2:**

Với $P(X=0)=P(X=1)=0{,}5$ và $Y \sim B(2; 0{,}2)$:  

- $P(Z=0) = 0{,}5\cdot 0{,}64 = 0{,}32$;  

- $P(Z=1) = 0{,}5\cdot 0{,}32 + 0{,}5\cdot 0{,}64 = 0{,}48$;  

- $P(Z=2) = 0{,}5\cdot 0{,}04 + 0{,}5\cdot 0{,}32 = 0{,}18$;  

- $P(Z=3) = 0{,}5\cdot 0{,}04 = 0{,}02$.  

| $X+Y$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $P$ | $0{,}32$ | $0{,}48$ | $0{,}18$ | $0{,}02$ |

Kiểm tra nhị thức: Nếu $Z \sim B(3, p)$ thì $3p = E[X]+E[Y] = 0{,}5 + 0{,}4 = 0{,}9 \implies p = 0{,}3$, khi đó phải có $D[Z] = 3(0{,}3)(0{,}7) = 0{,}63$. Nhưng thực tế $D[Z] = D[X]+D[Y] = 0{,}25 + 0{,}32 = 0{,}57 \neq 0{,}63$ (và $P(Z=0)=0{,}32 \neq 0{,}7^3=0{,}343$). Vậy $X+Y$ **không** có phân phối nhị thức.

**Đáp số:** a) $X+Y \sim B(3; 0{,}2)$ với $P=(0{,}512;\ 0{,}384;\ 0{,}096;\ 0{,}008)$;   b) $P=(0{,}32;\ 0{,}48;\ 0{,}18;\ 0{,}02)$, không là phân phối nhị thức.

### Dạng 3.2: BNN 2 chiều liên tục — Tích phân kép, Mật độ biên & Độc lập (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Cho hàm mật độ p(x,y) trên hình chữ nhật [a,b]x[c,d], góc phần tư x,y>0, hoặc miền tam giác.
- **Lưu ý bẫy hay sai:** ⚠️ Sai cận tích phân khi miền D là tam giác (0 < x < 1, 0 < y < 1-x): khi tính p_Y(y) phải lấy cận x chạy từ 0 đến 1-y! | ⚠️ Ghi thiếu điều kiện '0 < x < 1' khi viết hàm mật độ biên p_X(x), dễ dẫn đến sai khi kiểm tra độc lập.

#### Bài tập 10 – Chương 3 (tr. 196) — Hàm mật độ p(x,y) = k(x + y) trên hình vuông [0, 1]²

**Đề bài:**

Cho hàm mật độ xác suất hai chiều $p(x,y) = \begin{cases} k(x+y), & 0 \le x \le 1,\ 0 \le y \le 1 \\ 0, & \text{ngược lại.} \end{cases}$  
1. Xác định hằng số $k$.   2. Tính $p_X(x)$ và $p_Y(y)$.   3. Xác định $F_X(x), F_Y(y)$.  
4. Tính $P\!\left(X \le \frac{1}{2},\ Y \ge \frac{1}{2}\right)$.   5. Kiểm tra $X, Y$ có độc lập không.

> **Gợi ý:** Tích phân trên $[0,1]^2$: $\int_0^1 \int_0^1 (x+y)\,dy\,dx = \frac{1}{2} + \frac{1}{2} = 1$.

**Lời giải chi tiết:**

- **1. Tìm k & 2. Mật độ biên:**

$$\int_0^1 \int_0^1 k(x+y)\,dy\,dx = k\int_0^1 \left(x + \frac{1}{2}\right)dx = k\left(\frac{1}{2}+\frac{1}{2}\right) = k = 1 \implies k = 1.$$
- Với $0 \le x \le 1$: $p_X(x) = \int_0^1 (x+y)\,dy = x + \dfrac{1}{2}$ (bằng $0$ ngoài $[0,1]$).  
- Tương tự với $0 \le y \le 1$: $p_Y(y) = y + \dfrac{1}{2}$ (bằng $0$ ngoài $[0,1]$).

- **3. Hàm phân phối biên, 4. Tính xác suất & 5. Độc lập:**

3. $F_X(x) = \int_0^x (t+\frac{1}{2})dt = \frac{x^2+x}{2}$ với $0\le x\le 1$ ($0$ khi $x<0$, $1$ khi $x>1$); tương tự cho $F_Y(y)$.  
4. $P(X \le 1/2, Y \ge 1/2) = \int_0^{1/2}\int_{1/2}^1 (x+y)\,dy\,dx = \int_0^{1/2} \left(\frac{x}{2} + \frac{3}{8}\right)dx = \frac{1}{16} + \frac{3}{16} = \frac{1}{4} = 0{,}25$.  
5. Vì $p_X(x)p_Y(y) = (x+\frac{1}{2})(y+\frac{1}{2}) \neq x + y = p(x,y)$ nên $X, Y$ **không độc lập**.

**Đáp số:** $k = 1$; $p_X(x) = x+\frac{1}{2}$, $p_Y(y) = y+\frac{1}{2}$; $P = 0{,}25$; không độc lập.

#### Bài tập 11 – Chương 3 (tr. 196–197) — Mật độ hàm mũ 2 chiều ce^{-(x+2y)}

**Đề bài:**

Một biến ngẫu nhiên hai chiều $(X,Y)$ có hàm mật độ $p(x,y) = \begin{cases} c\,e^{-(x+2y)}, & x > 0,\ y > 0 \\ 0, & \text{ngược lại.} \end{cases}$  
1. Xác định hằng số $c$.   2. Tính hàm phân phối đồng thời $F(x,y)$.  
3. Tính $P(1 < X < 3,\ 0 < Y < 2)$.   4. Tính $E[X], E[Y]$.   5. Tính $\text{Cov}(X,Y)$.

> **Gợi ý:** $e^{-(x+2y)} = e^{-x}\cdot e^{-2y}$ tách biến hoàn toàn trên góc phần tư $x>0, y>0$, suy ra $X, Y$ độc lập!

**Lời giải chi tiết:**

- **1. Tìm hằng số c & 2. Hàm phân phối F(x, y):**

$$\int_0^{+\infty}\int_0^{+\infty} c e^{-x} e^{-2y}\,dy\,dx = c\left(\int_0^\infty e^{-x}dx\right)\left(\int_0^\infty e^{-2y}dy\right) = c \cdot 1 \cdot \frac{1}{2} = 1 \implies c = 2.$$
Với $x > 0, y > 0$: $F(x,y) = \int_0^x e^{-u}du \int_0^y 2e^{-2v}dv = (1-e^{-x})(1-e^{-2y})$ (và bằng $0$ nếu $x\le 0$ hoặc $y\le 0$).

- **3. Xác suất, 4. Kỳ vọng & 5. Cov(X,Y):**

3. $P(1<X<3, 0<Y<2) = \left(\int_1^3 e^{-x}dx\right)\left(\int_0^2 2e^{-2y}dy\right) = (e^{-1}-e^{-3})(1-e^{-4}) \approx 0{,}3181 \cdot 0{,}9817 \approx 0{,}3123$.  
4. Vì $p(x,y) = (e^{-x})\cdot(2e^{-2y}) = p_X(x)p_Y(y)$ nên $X \sim \text{Exp}(\theta=1)$, $Y \sim \text{Exp}(\theta=1/2)$ độc lập $\implies E[X] = 1$, $E[Y] = \dfrac{1}{2}$.  
5. Do $X, Y$ độc lập nên $\text{Cov}(X,Y) = 0$.

**Đáp số:** $c = 2$; $F(x,y)=(1-e^{-x})(1-e^{-2y})\ (x,y>0)$; $P \approx 0{,}3123$; $E[X]=1$, $E[Y]=\frac{1}{2}$; $\text{Cov}(X,Y)=0$.

#### Bài tập 17 – Chương 3 (tr. 224) — Hàm mật độ f(x) = C cos x trên [-π/3, π/3] & Kết hợp Nhị thức

**Đề bài:**

Giả sử biến ngẫu nhiên $X$ biểu diễn góc lệch của một vật nhỏ dao động quanh vị trí cân bằng, với giá trị nằm trong khoảng $\left[-\dfrac{\pi}{3},\ \dfrac{\pi}{3}\right]$. Hàm mật độ xác suất của $X$ cho bởi $f(x) = C\cos x,\ x \in \left[-\dfrac{\pi}{3},\ \dfrac{\pi}{3}\right]$ (và bằng $0$ ngoài đoạn đó).  
a) Xác định hằng số chuẩn hóa $C$.  
b) Viết biểu thức của hàm phân phối tích lũy (CDF) $F(x)$ của $X$.  
c) Tính xác suất $P\!\left(0 \le X \le \dfrac{\pi}{6}\right)$ và $P\!\left(0 \le X \le \dfrac{\pi}{4}\right)$.  
d) Quan sát $X$ trong $6$ lần độc lập, gọi $Y$ là số lần $X \in \left[0,\ \dfrac{\pi}{6}\right]$. Tìm quy luật phân phối và giá trị có khả năng xảy ra nhiều nhất (mode) của $Y$.  
e) Quan sát $X$ trong $5$ lần độc lập, gọi $Y$ là số lần $X \in \left[0,\ \dfrac{\pi}{4}\right]$. Tìm quy luật phân phối và mode của $Y$.  
f) (Mở rộng) Tính xác suất để có ít nhất $3$ lần $X \in \left[0,\ \dfrac{\pi}{6}\right]$ trong $6$ lần quan sát.

> **Gợi ý:** Tích phân $\int_{-\pi/3}^{\pi/3} C\cos x\,dx = 2C\sin(\pi/3) = C\sqrt{3} = 1$. Với biến nhị thức $B(n,p)$, mode $k_0$ thỏa $np - q \le k_0 \le np + p$.

**Lời giải chi tiết:**

- **a) Hằng số C & b) Hàm phân phối F(x):**

a) $\displaystyle \int_{-\pi/3}^{\pi/3} C\cos x\,dx = C\left[\sin x\right]_{-\pi/3}^{\pi/3} = C\sqrt{3} = 1 \implies C = \dfrac{1}{\sqrt{3}} \approx 0{,}5774$.  

b) Với $x \in \left[-\dfrac{\pi}{3},\ \dfrac{\pi}{3}\right]$:
$$F(x) = \int_{-\pi/3}^{x} \frac{\cos t}{\sqrt{3}}\,dt = \frac{\sin x - \sin(-\pi/3)}{\sqrt{3}} = \frac{\sin x}{\sqrt{3}} + \frac{1}{2}.$$
Vậy $F(x) = \begin{cases} 0, & x < -\dfrac{\pi}{3}, \\ \dfrac{\sin x}{\sqrt{3}} + \dfrac{1}{2}, & -\dfrac{\pi}{3} \le x \le \dfrac{\pi}{3}, \\ 1, & x > \dfrac{\pi}{3}. \end{cases}$

- **c) Các xác suất trên [0, π/6] và [0, π/4]:**

$$p_1 = P\!\left(0 \le X \le \frac{\pi}{6}\right) = F\!\left(\frac{\pi}{6}\right) - F(0) = \frac{\sin(\pi/6)}{\sqrt{3}} = \frac{1}{2\sqrt{3}} \approx 0{,}2887.$$
$$p_2 = P\!\left(0 \le X \le \frac{\pi}{4}\right) = F\!\left(\frac{\pi}{4}\right) - F(0) = \frac{\sin(\pi/4)}{\sqrt{3}} = \frac{\sqrt{2}}{2\sqrt{3}} = \frac{1}{\sqrt{6}} \approx 0{,}4082.$$

- **d), e) Quy luật nhị thức & f) Xác suất ít nhất 3 lần:**

d) $Y \sim B(n=6,\ p_1 = \frac{1}{2\sqrt{3}} \approx 0{,}2887)$. Tìm mode $k_0$:
$$6p_1 - (1-p_1) = 7p_1 - 1 \approx 1{,}0207 \le k_0 \le 7p_1 \approx 2{,}0207 \implies \text{Mod}(Y) = 2.$$
e) $Y \sim B(n=5,\ p_2 = \frac{1}{\sqrt{6}} \approx 0{,}4082)$. Tìm mode $k_0$:
$$5p_2 - (1-p_2) = 6p_2 - 1 \approx 1{,}4495 \le k_0 \le 6p_2 \approx 2{,}4495 \implies \text{Mod}(Y) = 2.$$
f) Với $Y \sim B(6, p_1)$:
$$P(Y \ge 3) = 1 - \sum_{k=0}^{2} C_6^k p_1^k (1-p_1)^{6-k} \approx 1 - (0{,}1296 + 0{,}3157 + 0{,}3204) = 0{,}2343\text{ (tính chính xác: } 0{,}2350\text{)}.$$

**Đáp số:** a) $C=\frac{1}{\sqrt{3}}$; c) $p_1=\frac{1}{2\sqrt{3}}$, $p_2=\frac{1}{\sqrt{6}}$; d) $B(6, p_1)$, mode $=2$; e) $B(5, p_2)$, mode $=2$; f) $P(Y \ge 3) \approx 0{,}2350$.

#### Bài tập 19 – Chương 3 (tr. 225) — Hàm mật độ Beta p(x) = kx²(1 − x) trên [0, 1]

**Đề bài:**

Cho biến ngẫu nhiên liên tục $X$ có hàm mật độ $p(x) = \begin{cases} kx^2(1-x), & 0 \le x \le 1, \\ 0, & \text{ngược lại.} \end{cases}$  
a) Tìm hằng số $k$.   b) Tìm mode của $X$.   c) Tính $P(0{,}4 < X < 0{,}6)$.

> **Gợi ý:** Tích phân $\int_0^1 (x^2 - x^3)\,dx = \dfrac{1}{3} - \dfrac{1}{4} = \dfrac{1}{12}$.

**Lời giải chi tiết:**

- **a) Tìm hằng số k & b) Tìm mode:**

a) $\displaystyle \int_0^1 kx^2(1-x)\,dx = k\left[\frac{x^3}{3} - \frac{x^4}{4}\right]_0^1 = \frac{k}{12} = 1 \implies k = 12$.  

b) Trên $[0, 1]$, $p(x) = 12(x^2 - x^3)$ có $p'(x) = 12(2x - 3x^2) = 12x(2 - 3x) = 0 \implies x = \dfrac{2}{3}$ (điểm cực đại vì $p'(x) > 0$ trên $(0, 2/3)$ và $p'(x) < 0$ trên $(2/3, 1)$). Vậy $\text{Mod}(X) = \dfrac{2}{3} \approx 0{,}6667$.

- **c) Tính P(0,4 < X < 0,6):**

$$P(0{,}4 < X < 0{,}6) = \int_{0{,}4}^{0{,}6} 12(x^2 - x^3)\,dx = \left[4x^3 - 3x^4\right]_{2/5}^{3/5}$$
$$= \left(4\cdot\frac{27}{125} - 3\cdot\frac{81}{625}\right) - \left(4\cdot\frac{8}{125} - 3\cdot\frac{16}{625}\right) = \frac{297 - 112}{625} = \frac{185}{625} = \frac{37}{125} = 0{,}296.$$

**Đáp số:** a) $k = 12$;   b) $\text{Mod}(X) = \dfrac{2}{3}$;   c) $P(0{,}4 < X < 0{,}6) = \dfrac{37}{125} = 0{,}296$.

#### Bài tập 20 – Chương 3 (tr. 225) — Hàm mật độ bậc nhất p(x) = k(1 − x) trên [0, 1]

**Đề bài:**

Cho hàm mật độ $p(x) = \begin{cases} k(1-x), & 0 \le x \le 1, \\ 0, & \text{ngược lại.} \end{cases}$  
Tìm $k$, trung vị (median) $m(X)$ và phương sai $D(X)$.

> **Gợi ý:** Giải $\int_0^m 2(1-x)\,dx = \dfrac{1}{2}$ (lấy nghiệm $m \in [0,1]$) và dùng $D(X) = E[X^2] - (E[X])^2$.

**Lời giải chi tiết:**

- **Bước 1: Tìm hằng số k & Trung vị m(X):**

$$\int_0^1 k(1-x)\,dx = k\left[-\frac{(1-x)^2}{2}\right]_0^1 = \frac{k}{2} = 1 \implies k = 2.$$
Với $0 \le x \le 1$, hàm phân phối là $F(x) = \int_0^x 2(1-t)\,dt = 2x - x^2 = 1 - (1-x)^2$.  

Giải $F(m) = \dfrac{1}{2} \iff (1-m)^2 = \dfrac{1}{2} \iff 1 - m = \dfrac{1}{\sqrt{2}}$ (do $0 \le m \le 1$) $\implies m(X) = 1 - \dfrac{\sqrt{2}}{2} \approx 0{,}2929$.

- **Bước 2: Tính E(X) và phương sai D(X):**

$$E(X) = \int_0^1 x\cdot 2(1-x)\,dx = 2\left(\frac{1}{2} - \frac{1}{3}\right) = \frac{1}{3}.$$
$$E(X^2) = \int_0^1 x^2\cdot 2(1-x)\,dx = 2\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{1}{6}.$$
$$D(X) = \frac{1}{6} - \left(\frac{1}{3}\right)^2 = \frac{1}{6} - \frac{1}{9} = \frac{1}{18} \approx 0{,}0556.$$

**Đáp số:** $k = 2$;   $m(X) = 1 - \dfrac{\sqrt{2}}{2} \approx 0{,}2929$;   $D(X) = \dfrac{1}{18}$.

#### Bài tập 21 – Chương 3 (tr. 225) — Hàm mật độ phân bố đuôi dài p(x) = k(1 + x)⁻³ trên [0, +∞)

**Đề bài:**

Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} k(1+x)^{-3}, & x \ge 0, \\ 0, & x < 0. \end{cases}$  
a) Tìm $k$.   b) Tìm $E(X)$.   c) Tìm median và mode của $X$.

> **Gợi ý:** Đặt $u = 1+x$ khi tính $\int_0^{+\infty} x(1+x)^{-3}\,dx$. Hàm $p(x)$ đơn điệu giảm trên $[0, +\infty)$ nên đạt cực đại tại biên $x=0$.

**Lời giải chi tiết:**

- **a) Tìm k & b) Tính E(X):**

a) $\displaystyle \int_0^{+\infty} k(1+x)^{-3}\,dx = k\left[-\frac{(1+x)^{-2}}{2}\right]_0^{+\infty} = \frac{k}{2} = 1 \implies k = 2$.  

b) Đặt $u = 1+x \implies x = u-1,\ dx = du$:
$$E(X) = \int_0^{+\infty} 2x(1+x)^{-3}\,dx = 2\int_1^{+\infty} (u^{-2} - u^{-3})\,du = 2\left[-u^{-1} + \frac{u^{-2}}{2}\right]_1^{+\infty} = 2\left(1 - \frac{1}{2}\right) = 1.$$

- **c) Tìm median và mode của X:**

- Với $x \ge 0$: $F(x) = \int_0^x 2(1+t)^{-3}\,dt = 1 - (1+x)^{-2}$.  

Giải $F(m) = \dfrac{1}{2} \iff (1+m)^{-2} = \dfrac{1}{2} \iff 1+m = \sqrt{2} \implies \text{Med}(X) = \sqrt{2} - 1 \approx 0{,}4142$.  

- Vì $p(x) = \dfrac{2}{(1+x)^3}$ giảm ngặt trên $[0, +\infty)$ nên đạt giá trị lớn nhất $p(0)=2$ tại $x=0 \implies \text{Mod}(X) = 0$.

**Đáp số:** a) $k = 2$;   b) $E(X) = 1$;   c) $\text{Med}(X) = \sqrt{2} - 1 \approx 0{,}4142$, $\text{Mod}(X) = 0$.

#### Bài tập 22 – Chương 3 (tr. 225) — Hàm mật độ p(x) = kx² trên [0, 3] & Phân vị mức 3/4

**Đề bài:**

Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} kx^2, & 0 \le x \le 3, \\ 0, & \text{ngược lại.} \end{cases}$  
a) Tìm hằng số $k$.   b) Tính $P(X > 2)$.   c) Tính median của $X$.   d) Tìm $a$ sao cho $P(X < a) = \dfrac{3}{4}$.

> **Gợi ý:** Hàm phân phối trên $[0, 3]$ là $F(x) = \dfrac{x^3}{27}$.

**Lời giải chi tiết:**

- **a) Tìm k & Hàm phân phối F(x):**

$$\int_0^3 kx^2\,dx = k\left[\frac{x^3}{3}\right]_0^3 = 9k = 1 \implies k = \frac{1}{9}.$$
Với $0 \le x \le 3$: $F(x) = \int_0^x \dfrac{t^2}{9}\,dt = \dfrac{x^3}{27}$.

- **b) P(X > 2), c) Median & d) Tìm phân vị a:**

b) $P(X > 2) = 1 - F(2) = 1 - \dfrac{8}{27} = \dfrac{19}{27} \approx 0{,}7037$.  

c) Trung vị $m$: $\dfrac{m^3}{27} = \dfrac{1}{2} \implies m = \dfrac{3}{\sqrt[3]{2}} \approx 2{,}3811$.  

d) $P(X < a) = F(a) = \dfrac{a^3}{27} = \dfrac{3}{4} \implies a = 3\sqrt[3]{\dfrac{3}{4}} \approx 2{,}7257$.

**Đáp số:** a) $k = \dfrac{1}{9}$;   b) $\dfrac{19}{27} \approx 0{,}7037$;   c) $\text{Med} \approx 2{,}3811$;   d) $a \approx 2{,}7257$.

#### Bài tập 23 – Chương 3 (tr. 226) — Hàm mật độ Parabol p(x) = (3/4)x(2 − x) trên [0, 2]

**Đề bài:**

Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} \dfrac{3}{4}x(2-x), & 0 \le x \le 2, \\ 0, & \text{ngược lại.} \end{cases}$  
a) Mô tả và vẽ đồ thị của $p(x)$.  
b) Tính $P(X > 1{,}5)$ và $P(0{,}1 \le X \le 1{,}1)$.

> **Gợi ý:** Nguyên hàm của $\dfrac{3}{4}(2x - x^2)$ là $F(x) = \dfrac{3}{4}x^2 - \dfrac{1}{4}x^3$ trên $[0, 2]$.

**Lời giải chi tiết:**

- **a) Khảo sát và vẽ đồ thị hàm mật độ p(x):**

Trên đoạn $[0, 2]$, $p(x) = -\dfrac{3}{4}x^2 + \dfrac{3}{2}x$ là một cung parabol có bề lõm quay xuống, đi qua hai đầu mút $(0, 0)$ và $(2, 0)$, nhận đường thẳng $x = 1$ làm trục đối xứng và đạt đỉnh cực đại tại $\left(1,\ \dfrac{3}{4}\right)$. Ngoài đoạn $[0, 2]$, đồ thị trùng với trục hoành ($p(x)=0$).  

Bảng giá trị đặc trưng để dựng đồ thị:  

| $x$ | $<0$ | $0$ | $0{,}5$ | $1$ | $1{,}5$ | $2$ | $>2$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $p(x)$ | $0$ | $0$ | $9/16 = 0{,}5625$ | $3/4 = 0{,}75$ | $9/16 = 0{,}5625$ | $0$ | $0$ |

- **b) Tính P(X > 1,5) và P(0,1 ≤ X ≤ 1,1):**

Hàm phân phối trên $[0, 2]$ là $F(x) = \int_0^x \dfrac{3}{4}(2t-t^2)\,dt = \dfrac{3}{4}x^2 - \dfrac{1}{4}x^3$.  

- $P(X > 1{,}5) = 1 - F(1{,}5) = 1 - \left[\dfrac{3}{4}\left(\dfrac{3}{2}\right)^2 - \dfrac{1}{4}\left(\dfrac{3}{2}\right)^3\right] = 1 - \dfrac{27}{32} = \dfrac{5}{32} = 0{,}15625$.  

- $P(0{,}1 \le X \le 1{,}1) = F(1{,}1) - F(0{,}1) = \left(\dfrac{3}{4}(1{,}21) - \dfrac{1}{4}(1{,}331)\right) - \left(\dfrac{3}{4}(0{,}01) - \dfrac{1}{4}(0{,}001)\right) = 0{,}57475 - 0{,}00725 = 0{,}5675 = \dfrac{227}{400}$.

**Đáp số:** a) Cung parabol đối xứng qua $x=1$, đỉnh $(1;\ 0{,}75)$, bằng $0$ ngoài $[0,2]$;   b) $P(X>1{,}5) = \dfrac{5}{32} = 0{,}15625$, $P(0{,}1 \le X \le 1{,}1) = \dfrac{227}{400} = 0{,}5675$.

#### Bài tập 24 – Chương 3 (tr. 226) — Hàm mật độ tam giác cân trên [−2, 2] — E(X) & D(X)

**Đề bài:**

Cho biến ngẫu nhiên $X$ có hàm mật độ:  
$$p(x) = \begin{cases} \dfrac{x}{4} + \dfrac{1}{2}, & -2 \le x \le 0, \\ -\dfrac{x}{4} + \dfrac{1}{2}, & 0 \le x \le 2, \\ 0, & \text{ngược lại.} \end{cases}$$  
Tính kỳ vọng và phương sai của $X$.

> **Gợi ý:** Hàm mật độ $p(x)$ chẵn đối xứng qua $x=0$ trên $[-2, 2]$ nên $E(X)=0$ và $E(X^2) = 2\int_0^2 x^2 p(x)\,dx$.

**Lời giải chi tiết:**

- **Bước 1: Tính kỳ vọng E(X) nhờ tính đối xứng:**

Kiểm tra tính chẵn: với $x \in [0, 2]$ thì $-x \in [-2, 0]$ và $p(-x) = \dfrac{-x}{4} + \dfrac{1}{2} = p(x)$.  

Do $x\,p(x)$ là hàm lẻ trên $[-2, 2]$ nên:
$$E(X) = \int_{-2}^{2} x\,p(x)\,dx = 0.$$

- **Bước 2: Tính phương sai D(X):**

Vì $x^2 p(x)$ là hàm chẵn trên $[-2, 2]$:
$$D(X) = E(X^2) - 0^2 = 2\int_0^2 x^2\left(-\frac{x}{4} + \frac{1}{2}\right)dx = 2\left[-\frac{x^4}{16} + \frac{x^3}{6}\right]_0^2 = 2\left(-1 + \frac{4}{3}\right) = \frac{2}{3} \approx 0{,}6667.$$

**Đáp số:** $E(X) = 0$;   $D(X) = \dfrac{2}{3} \approx 0{,}6667$.

#### Bài tập 26 – Chương 3 (tr. 226) — Biến đổi căn thức Y = 2√X từ mật độ p(x) = kx²

**Đề bài:**

Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} kx^2, & |x| \le 1, \\ 0, & \text{ngược lại,} \end{cases}$ trong đó $k$ là hằng số. Xét biến ngẫu nhiên $Y = 2\sqrt{X}$. Hãy tính:  
a) $P\!\left(\dfrac{1}{2} < Y < \dfrac{3}{2}\right)$.   b) $P(Y > 1)$.

> **Gợi ý:** Tìm $k = \dfrac{3}{2}$ trên $[-1, 1]$. Điều kiện $Y = 2\sqrt{X}$ có nghĩa thực yêu cầu $X \ge 0$, và cả hai bất phương trình đều quy về khoảng con trong $(0, 1]$.

**Lời giải chi tiết:**

- **Bước 1: Tìm hằng số chuẩn hóa k:**

$$\int_{-1}^{1} kx^2\,dx = k\left[\frac{x^3}{3}\right]_{-1}^{1} = \frac{2k}{3} = 1 \implies k = \frac{3}{2}.$$
*Lưu ý:* $Y = 2\sqrt{X}$ chỉ xác định thực khi $X \ge 0$ (cả hai biến cố ở câu a và b đều nằm hoàn toàn trong miền $X > 0$).

- **Bước 2: Tính P(1/2 < Y < 3/2) và P(Y > 1):**

a) $\dfrac{1}{2} < 2\sqrt{X} < \dfrac{3}{2} \iff \dfrac{1}{4} < \sqrt{X} < \dfrac{3}{4} \iff \dfrac{1}{16} < X < \dfrac{9}{16}$:
$$P\!\left(\frac{1}{2} < Y < \frac{3}{2}\right) = \int_{1/16}^{9/16} \frac{3}{2}x^2\,dx = \left[\frac{x^3}{2}\right]_{1/16}^{9/16} = \frac{1}{2}\left(\frac{729 - 1}{4096}\right) = \frac{728}{8192} = \frac{91}{1024} \approx 0{,}0889.$$
b) $2\sqrt{X} > 1 \iff X > \dfrac{1}{4}$; giao với $|x| \le 1$ được $\dfrac{1}{4} < X \le 1$:
$$P(Y > 1) = \int_{1/4}^{1} \frac{3}{2}x^2\,dx = \left[\frac{x^3}{2}\right]_{1/4}^{1} = \frac{1}{2}\left(1 - \frac{1}{64}\right) = \frac{63}{128} \approx 0{,}4922.$$

**Đáp số:** $k = \dfrac{3}{2}$;   a) $\dfrac{91}{1024} \approx 0{,}0889$;   b) $\dfrac{63}{128} \approx 0{,}4922$.

### Dạng 3.3: Cov(X,Y), Hệ số tương quan ρ(X,Y) & Kỳ vọng có điều kiện (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Yêu cầu tính đầy đủ Cov(X,Y), ρ_XY, và E[Y | X = x] hoặc E[X | Y = y] từ hàm mật độ p(x,y).
- **Lưu ý bẫy hay sai:** ⚠️ Tính sai tích phân E[XY] trên miền tam giác do đặt sai cận y (phải là y từ 0 đến 1-x). | ⚠️ Quên biến đổi E[Y | X = x] là một HÀM THEO x (không phải một hằng số, trừ khi X và Y độc lập).

#### Bài tập 8 – Chương 3 (tr. 196) — Mật độ p(x, y) = xy trên (0,1)×(0,2) — Biên, Điều kiện & E[XY]

**Đề bài:**

Giả sử $(X, Y)$ có hàm mật độ theo đề gốc: $p(x,y) = \begin{cases} \dfrac{8}{9}xy, & 0 < x < 1,\ 0 < y < 2, \\ 0, & \text{ngược lại.} \end{cases}$  
1. Tìm $p_X(x),\ p_Y(y)$.   2. Tìm $p(y \mid x)$.   3. Tính $E(Y \mid X=x)$ và $E[XY]$.

> **Gợi ý:** Kiểm tra tích phân kép trên $(0,1)\times(0,2)$ thấy $\iint \frac{8}{9}xy\,dx\,dy = \frac{8}{9} \neq 1$, nên hằng số chuẩn hóa đúng phải là $k=1$ ($p(x,y)=xy$).

**Lời giải chi tiết:**

- **Lưu ý chuẩn hóa hàm mật độ & 1. Mật độ biên:**

*Lưu ý về đề gốc:* Trên miền $D = (0,1)\times(0,2)$, $\displaystyle \int_0^1 \int_0^2 \dfrac{8}{9}xy\,dy\,dx = \dfrac{8}{9}\left[\dfrac{x^2}{2}\right]_0^1 \left[\dfrac{y^2}{2}\right]_0^2 = \dfrac{8}{9}\cdot\dfrac{1}{2}\cdot 2 = \dfrac{8}{9} \neq 1$. Do đó hệ số $\dfrac{8}{9}$ trong giáo trình bị in lỗi; hàm mật độ chuẩn hóa đúng trên $D$ phải là $p(x,y) = xy$ (tức $k=1$). Dưới đây trình bày lời giải theo hàm chuẩn hóa đúng $p(x,y)=xy$ (và đối chiếu kết quả nếu giữ hệ số $\dfrac{8}{9}$).  
  

1. Với $p(x,y) = xy$ ($0<x<1,\ 0<y<2$):  

- $p_X(x) = \displaystyle \int_0^2 xy\,dy = x\left[\frac{y^2}{2}\right]_0^2 = 2x$ với $0 < x < 1$ (bằng $0$ ngược lại).  

- $p_Y(y) = \displaystyle \int_0^1 xy\,dx = y\left[\frac{x^2}{2}\right]_0^1 = \frac{y}{2}$ với $0 < y < 2$ (bằng $0$ ngược lại).  

*(Đối chiếu nếu dùng trực tiếp hệ số $\frac{8}{9}$: $p_X^{\text{gốc}}(x) = \frac{16}{9}x$, $p_Y^{\text{gốc}}(y) = \frac{4}{9}y$, tích phân của chúng chỉ bằng $\frac{8}{9}$.)*

- **2. Mật độ có điều kiện p(y | x) & 3. E(Y | X=x), E[XY]:**

2. Với $0 < x < 1,\ 0 < y < 2$:
$$p(y \mid x) = \frac{p(x,y)}{p_X(x)} = \frac{xy}{2x} = \frac{y}{2} = p_Y(y)$$
(cũng bằng $\frac{(8/9)xy}{(16/9)x} = \frac{y}{2}$ nếu tính theo công thức đề gốc vì hằng số triệt tiêu; $X$ và $Y$ độc lập).  

3. Với $0 < x < 1$:
$$E(Y \mid X=x) = \int_0^2 y\cdot\frac{y}{2}\,dy = \left[\frac{y^3}{6}\right]_0^2 = \frac{4}{3}.$$
$$E[XY] = \int_0^1 \int_0^2 x^2 y^2\,dy\,dx = \left(\int_0^1 x^2\,dx\right)\left(\int_0^2 y^2\,dy\right) = \frac{1}{3}\cdot\frac{8}{3} = \frac{8}{9} \approx 0{,}8889.$$
*(Đối chiếu: nếu nhân trực tiếp hệ số $\frac{8}{9}$ của đề gốc vào tích phân $E[XY]$ sẽ ra $\frac{8}{9}\cdot\frac{8}{9} = \frac{64}{81}$.)*

**Đáp số:** Chuẩn hóa $k=1$: $p_X(x)=2x\ (0<x<1)$, $p_Y(y)=\frac{y}{2}\ (0<y<2)$, $p(y|x)=\frac{y}{2}$, $E(Y|X=x)=\frac{4}{3}$, $E[XY]=\frac{8}{9}$.

#### Bài tập 9 – Chương 3 (tr. 196) — Hai biến độc lập — Từ mật độ biên tìm p(x,y), E(XY) & Kỳ vọng điều kiện

**Đề bài:**

Giả sử hai biến $X, Y$ độc lập với:  
$$p_X(x) = \begin{cases} 2x, & 0 < x < 1, \\ 0, & \text{ngược lại,} \end{cases} \qquad p_Y(y) = \begin{cases} \dfrac{1}{2}e^{-y/2}, & y > 0, \\ 0, & \text{ngược lại.} \end{cases}$$  
1. Tìm mật độ đồng thời $p(x, y)$.   2. Tìm $E(XY)$.   3. Tính $E(X \mid Y=y)$ và $E(Y \mid X=x)$.

> **Gợi ý:** Do $X, Y$ độc lập nên $p(x,y) = p_X(x)\,p_Y(y)$, $E(XY) = E(X)\,E(Y)$, $E(X \mid Y=y) = E(X)$ và $E(Y \mid X=x) = E(Y)$.

**Lời giải chi tiết:**

- **1. Mật độ đồng thời p(x, y):**

Vì $X$ và $Y$ độc lập nên:
$$p(x,y) = p_X(x)\,p_Y(y) = \begin{cases} 2x \cdot \dfrac{1}{2}e^{-y/2} = x e^{-y/2}, & 0 < x < 1,\ y > 0, \\ 0, & \text{ngược lại.} \end{cases}$$

- **2. Tính E(XY) & 3. Kỳ vọng có điều kiện:**

Tính kỳ vọng từng biến:  

- $E(X) = \displaystyle \int_0^1 x\cdot 2x\,dx = \left[\frac{2x^3}{3}\right]_0^1 = \frac{2}{3}$.  

- $Y \sim \text{Exp}\!\left(\theta = \frac{1}{2}\right) \implies E(Y) = \displaystyle \int_0^{+\infty} y\cdot\frac{1}{2}e^{-y/2}\,dy = 2$ (tích phân từng phần đặt $u=y,\ dv=\frac{1}{2}e^{-y/2}dy$).  

2. Do $X, Y$ độc lập: $E(XY) = E(X)\,E(Y) = \dfrac{2}{3}\cdot 2 = \dfrac{4}{3}$.  

3. Do $X, Y$ độc lập, phân phối điều kiện trùng với phân phối biên:  

- Với $y > 0$: $E(X \mid Y=y) = E(X) = \dfrac{2}{3}$.  

- Với $0 < x < 1$: $E(Y \mid X=x) = E(Y) = 2$.

**Đáp số:** 1) $p(x,y) = x e^{-y/2}\ (0<x<1,\ y>0)$;   2) $E(XY)=\dfrac{4}{3}$;   3) $E(X|Y=y)=\dfrac{2}{3}$, $E(Y|X=x)=2$.

#### Bài tập 12 – Chương 3 (tr. 197) — Mật độ tách biến p(x,y) = kx²y trên (0,1)×(0,2) & Hệ số ρ

**Đề bài:**

Giả sử hàm mật độ của $(X, Y)$ cho bởi $p(x,y) = \begin{cases} kx^2 y, & 0 < x < 1,\ 0 < y < 2, \\ 0, & \text{ngược lại.} \end{cases}$  
1. Tìm hằng số $k$.   2. Tính $p_X(x)$ và $p_Y(y)$.   3. Tính $P\!\left(\dfrac{1}{2} < X < 1,\ 1 < Y < 2\right)$.  
4. Tính $E[X],\ E[Y]$ và $D(X),\ D(Y)$.   5. Tìm hệ số tương quan $\rho_{XY}$.

> **Gợi ý:** Hàm mật độ tách biến $kx^2 y$ trên miền chữ nhật $(0,1)\times(0,2)$ nên $X, Y$ độc lập và $\rho_{XY} = 0$.

**Lời giải chi tiết:**

- **1. Tìm k & 2. Mật độ biên:**

$$\int_0^1 \int_0^2 kx^2 y\,dy\,dx = k\left(\int_0^1 x^2\,dx\right)\left(\int_0^2 y\,dy\right) = k\cdot\frac{1}{3}\cdot 2 = \frac{2k}{3} = 1 \implies k = \frac{3}{2}.$$
- Với $0 < x < 1$: $p_X(x) = \displaystyle \int_0^2 \frac{3}{2}x^2 y\,dy = 3x^2$ (bằng $0$ ngược lại).  

- Với $0 < y < 2$: $p_Y(y) = \displaystyle \int_0^1 \frac{3}{2}x^2 y\,dx = \frac{y}{2}$ (bằng $0$ ngược lại).

- **3. Tính xác suất & 4. Kỳ vọng, Phương sai:**

3. $P\!\left(\dfrac{1}{2} < X < 1,\ 1 < Y < 2\right) = \left(\displaystyle\int_{1/2}^1 3x^2\,dx\right)\left(\displaystyle\int_1^2 \frac{y}{2}\,dy\right) = \left(1 - \frac{1}{8}\right)\left(\frac{4-1}{4}\right) = \frac{7}{8}\cdot\frac{3}{4} = \frac{21}{32} = 0{,}65625$.  

4. Với $X$: $E[X] = \int_0^1 3x^3\,dx = \dfrac{3}{4}$;   $E[X^2] = \int_0^1 3x^4\,dx = \dfrac{3}{5} \implies D(X) = \dfrac{3}{5} - \dfrac{9}{16} = \dfrac{3}{80} = 0{,}0375$.  

Với $Y$: $E[Y] = \int_0^2 \dfrac{y^2}{2}\,dy = \dfrac{4}{3}$;   $E[Y^2] = \int_0^2 \dfrac{y^3}{2}\,dy = 2 \implies D(Y) = 2 - \dfrac{16}{9} = \dfrac{2}{9} \approx 0{,}2222$.

- **5. Hệ số tương quan ρ_XY:**

Do $p(x,y) = \dfrac{3}{2}x^2 y = (3x^2)\!\left(\dfrac{y}{2}\right) = p_X(x)\,p_Y(y)$ với mọi $(x,y) \in \mathbb{R}^2$ nên $X$ và $Y$ độc lập.  

Suy ra $\text{Cov}(X,Y) = 0 \implies \rho_{XY} = 0$.

**Đáp số:** 1) $k=\frac{3}{2}$; 2) $p_X=3x^2$, $p_Y=\frac{y}{2}$; 3) $\frac{21}{32}$; 4) $E[X]=\frac{3}{4}$, $E[Y]=\frac{4}{3}$, $D(X)=\frac{3}{80}$, $D(Y)=\frac{2}{9}$; 5) $\rho_{XY}=0$.

#### Bài tập 13 – Chương 3 (tr. 197) — Mật độ dạng tích trên hình vuông (0,1)² — Cov, ρ & E[Y | X=x]

**Đề bài:**

Cho véc-tơ ngẫu nhiên $(X, Y)$ có hàm mật độ $p(x,y) = \begin{cases} kx^2 y, & 0 < x < 1,\ 0 < y < 1, \\ 0, & \text{ngược lại.} \end{cases}$  
1. Xác định $k$.   2. Tìm $p_X(x)$ và $p_Y(y)$.   3. Tính $P\!\left(X > \dfrac{1}{2},\ Y < \dfrac{3}{4}\right)$.  
4. Tính $E[X], E[Y], D(X), D(Y)$.   5. Tính $\text{Cov}(X,Y)$ và $\rho_{XY}$.   6. Tìm $E[Y \mid X=x]$.

> **Gợi ý:** Tương tự BT12 nhưng miền xác định là hình vuông $(0,1)^2$; $X$ và $Y$ vẫn độc lập hoàn toàn.

**Lời giải chi tiết:**

- **1. Tìm k & 2. Mật độ biên:**

$$\int_0^1 \int_0^1 kx^2 y\,dy\,dx = k\left(\frac{1}{3}\right)\left(\frac{1}{2}\right) = \frac{k}{6} = 1 \implies k = 6.$$
- $p_X(x) = \int_0^1 6x^2 y\,dy = 3x^2$ ($0 < x < 1$, bằng $0$ ngược lại).  

- $p_Y(y) = \int_0^1 6x^2 y\,dx = 2y$ ($0 < y < 1$, bằng $0$ ngược lại).

- **3. Xác suất & 4. Đặc trưng:**

3. $P\!\left(X > \dfrac{1}{2},\ Y < \dfrac{3}{4}\right) = \left(\displaystyle\int_{1/2}^1 3x^2\,dx\right)\left(\displaystyle\int_0^{3/4} 2y\,dy\right) = \left(1 - \frac{1}{8}\right)\!\left(\frac{3}{4}\right)^2 = \frac{7}{8}\cdot\frac{9}{16} = \frac{63}{128} \approx 0{,}4922$.  

4. $E[X] = \int_0^1 3x^3\,dx = \dfrac{3}{4}$, $E[X^2] = \dfrac{3}{5} \implies D(X) = \dfrac{3}{5} - \dfrac{9}{16} = \dfrac{3}{80}$.  

$E[Y] = \int_0^1 2y^2\,dy = \dfrac{2}{3}$, $E[Y^2] = \int_0^1 2y^3\,dy = \dfrac{1}{2} \implies D(Y) = \dfrac{1}{2} - \dfrac{4}{9} = \dfrac{1}{18}$.

- **5. Cov(X,Y), ρ_XY & 6. E[Y | X=x]:**

5. Vì $p(x,y) = 6x^2 y = (3x^2)(2y) = p_X(x)\,p_Y(y)$ với mọi $(x,y)$ nên $X, Y$ độc lập $\implies \text{Cov}(X,Y) = 0$ và $\rho_{XY} = 0$.  

6. Với $0 < x < 1$: $p(y \mid x) = \dfrac{6x^2 y}{3x^2} = 2y$ ($0 < y < 1$), suy ra:
$$E[Y \mid X=x] = \int_0^1 y\cdot 2y\,dy = \frac{2}{3}.$$

**Đáp số:** 1) $k=6$; 3) $\frac{63}{128}$; 4) $E[X]=\frac{3}{4}$, $E[Y]=\frac{2}{3}$, $D(X)=\frac{3}{80}$, $D(Y)=\frac{1}{18}$; 5) $\text{Cov}=0$, $\rho_{XY}=0$; 6) $E[Y|X=x]=\frac{2}{3}$.

#### Bài tập 14 – Chương 3 (tr. 197–198) — Mật độ tuyến tính trên tam giác (Cov, ρ, E[Y|X=x])

**Đề bài:**

Cho véc-tơ ngẫu nhiên $(X,Y)$ có hàm mật độ $p(x,y) = \begin{cases} k(x+y), & 0<x<1,\ 0<y<1-x \\ 0, & \text{ngược lại.} \end{cases}$  
1. Tìm $k$.   2. Tìm $p_X(x), p_Y(y)$.   3. Tính $P(X < 0{,}5)$ và $P(Y > 0{,}5)$.  
4. Tính $E[X], E[Y], D(X), D(Y)$.   5. Tính $\text{Cov}(X,Y)$ và $\rho_{XY}$.   6. Tìm $E[Y \mid X = x]$.

> **Gợi ý:** Hàm mật độ và miền tam giác $x+y<1$ đối xứng hoàn toàn giữa $X$ và $Y$, nên $p_X$ và $p_Y$ có dạng giống hệt nhau!

**Lời giải chi tiết:**

- **1. Tìm k & 2. Mật độ biên:**

$$\int_0^1 \int_0^{1-x} k(x+y)\,dy\,dx = k\int_0^1 \left[x(1-x)+\frac{(1-x)^2}{2}\right]dx = k\int_0^1 \frac{1-x^2}{2}\,dx = \frac{k}{3} = 1 \implies k = 3.$$
Với $0 < x < 1$: $p_X(x) = \int_0^{1-x} 3(x+y)\,dy = \dfrac{3}{2}(1-x^2)$.  
Do tính đối xứng $x \leftrightarrow y$, với $0 < y < 1$: $p_Y(y) = \dfrac{3}{2}(1-y^2)$.

- **3. Xác suất & 4. Kỳ vọng, Phương sai:**

3. $P(X < 0{,}5) = \int_0^{0{,}5} \frac{3}{2}(1-x^2)\,dx = \frac{3}{2}\left(\frac{1}{2}-\frac{1}{24}\right) = \dfrac{11}{16} = 0{,}6875$.  
Tương tự, $P(Y > 0{,}5) = 1 - P(Y \le 0{,}5) = 1 - \dfrac{11}{16} = \dfrac{5}{16} = 0{,}3125$.  
4. $E[X] = E[Y] = \int_0^1 \frac{3}{2}(x - x^3)\,dx = \frac{3}{2}\left(\frac{1}{2}-\frac{1}{4}\right) = \dfrac{3}{8}$.  
$E[X^2] = \int_0^1 \frac{3}{2}(x^2 - x^4)\,dx = \frac{3}{2}\left(\frac{1}{3}-\frac{1}{5}\right) = \dfrac{1}{5} \implies D(X) = D(Y) = \frac{1}{5} - \frac{9}{64} = \dfrac{19}{320}$.

- **5. Cov(X,Y), ρ_XY & 6. E[Y | X = x]:**

$$E[XY] = 3\int_0^1 \int_0^{1-x} xy(x+y)\,dy\,dx = 3\int_0^1 \left[\frac{x^2(1-x)^2}{2} + \frac{x(1-x)^3}{3}\right]dx = 3\left(\frac{1}{60}+\frac{1}{60}\right) = \frac{1}{10}$$
$$\text{Cov}(X,Y) = \frac{1}{10} - \left(\frac{3}{8}\right)^2 = \frac{1}{10} - \frac{9}{64} = -\frac{13}{320}, \qquad \rho_{XY} = \frac{-13/320}{19/320} = -\frac{13}{19} \approx -0{,}6842.$$
6. Với $0 < x < 1$, mật độ có điều kiện $p(y|x) = \dfrac{3(x+y)}{\frac{3}{2}(1-x^2)} = \dfrac{2(x+y)}{1-x^2}$ ($0 < y < 1-x$):
$$E[Y|X=x] = \int_0^{1-x} y\frac{2(x+y)}{1-x^2}\,dy = \frac{2}{1-x^2}\left[\frac{x(1-x)^2}{2} + \frac{(1-x)^3}{3}\right] = \frac{(1-x)(x+2)}{3(1+x)}.$$

**Đáp số:** $k=3$; $E[X]=E[Y]=\frac{3}{8}$; $D(X)=D(Y)=\frac{19}{320}$; $\text{Cov}=-\frac{13}{320}$; $\rho_{XY}=-\frac{13}{19}$; $E[Y|X=x]=\frac{(1-x)(x+2)}{3(1+x)}$.

#### Bài tập 15 – Chương 3 (tr. 198) — Mật độ bậc hai trên hình chữ nhật (0 < x < 2, 0 < y < 1)

**Đề bài:**

Cho véc-tơ ngẫu nhiên $(X,Y)$ có hàm mật độ $p(x,y) = \begin{cases} k(2x+y^2), & 0<x<2,\ 0<y<1 \\ 0, & \text{ngược lại.} \end{cases}$  
1. Xác định $k$.   2. Tìm $p_X(x), p_Y(y)$.   3. Tính $P(0{,}5 < X < 1{,}5,\ Y > 0{,}5)$.  
4. Tính $E[X], E[Y], D(X), D(Y)$.   5. Tính $\text{Cov}(X,Y), \rho_{XY}$.   6. Tìm $E[X \mid Y = y]$.

> **Gợi ý:** $\int_0^2 \int_0^1 (2x+y^2)\,dy\,dx = \int_0^2 (2x + \frac{1}{3})\,dx = 4 + \frac{2}{3} = \frac{14}{3}$.

**Lời giải chi tiết:**

- **1. Tìm k & 2. Mật độ biên:**

$$k = \frac{3}{14}$$
- $p_X(x) = \frac{3}{14}\int_0^1 (2x+y^2)dy = \dfrac{6x+1}{14}$ ($0<x<2$).  
- $p_Y(y) = \frac{3}{14}\int_0^2 (2x+y^2)dx = \frac{3}{14}(4+2y^2) = \dfrac{6+3y^2}{7}$ ($0<y<1$).

- **3. Xác suất & 4. Đặc trưng:**

3. $P(0{,}5<X<1{,}5, Y>0{,}5) = \frac{3}{14}\int_{0{,}5}^{1{,}5}\int_{0{,}5}^1 (2x+y^2)dydx = \frac{3}{14}\cdot\frac{31}{24} = \dfrac{31}{112} \approx 0{,}2768$.  
4. $E[X] = \int_0^2 \frac{6x^2+x}{14}dx = \dfrac{9}{7}$;   $E[X^2] = \frac{40}{21} \implies D(X) = \frac{40}{21} - \frac{81}{49} = \dfrac{37}{147}$.  
$E[Y] = \int_0^1 \frac{6y+3y^3}{7}dy = \dfrac{15}{28}$;   $E[Y^2] = \frac{13}{35} \implies D(Y) = \frac{13}{35} - \frac{225}{784} = \dfrac{331}{3920}$.

- **5. Cov, ρ_XY & 6. E[X | Y = y]:**

$$E[XY] = \frac{3}{14}\int_0^2 \int_0^1 xy(2x+y^2)dydx = \frac{3}{14}\int_0^2 \left(x^2+\frac{x}{4}\right)dx = \frac{19}{28}$$
$$\text{Cov}(X,Y) = \frac{19}{28} - \frac{9}{7}\cdot\frac{15}{28} = -\frac{1}{98}, \qquad \rho_{XY} = \frac{-1/98}{\sqrt{(37/147)(331/3920)}} \approx -0{,}0700.$$
6. $p(x|y) = \dfrac{2x+y^2}{4+2y^2}$ ($0<x<2$), suy ra:
$$E[X|Y=y] = \frac{1}{4+2y^2}\int_0^2 (2x^2+xy^2)\,dx = \frac{\frac{16}{3} + 2y^2}{4 + 2y^2} = \frac{8 + 3y^2}{6 + 3y^2}.$$

**Đáp số:** $k=\frac{3}{14}$; $P=\frac{31}{112}$; $\text{Cov}=-\frac{1}{98}$; $\rho_{XY}\approx -0{,}0700$; $E[X|Y=y]=\frac{8+3y^2}{6+3y^2}$.

#### Bài tập 25 – Chương 3 (tr. 226) — Kỳ vọng và phương sai của hàm Y = 2X²

**Đề bài:**

Cho biến ngẫu nhiên $X$ có hàm mật độ $p(x) = \begin{cases} k(1-x^2), & |x| \le 1, \\ 0, & \text{ngược lại.} \end{cases}$  
Tìm $k$ và tính kỳ vọng, phương sai của biến ngẫu nhiên $Y = 2X^2$.

> **Gợi ý:** Không cần tìm hàm mật độ của $Y$; dùng thẳng $E[Y] = 2E[X^2]$ và $E[Y^2] = 4E[X^4]$.

**Lời giải chi tiết:**

- **Bước 1: Tìm hằng số k:**

$$\int_{-1}^{1} k(1-x^2)\,dx = 2k\int_0^1 (1-x^2)\,dx = 2k\left(1 - \frac{1}{3}\right) = \frac{4k}{3} = 1 \implies k = \frac{3}{4}.$$

- **Bước 2: Tính E(Y) và D(Y):**

Vì hàm mật độ chẵn trên $[-1, 1]$:  

$$E[X^2] = \int_{-1}^{1} x^2 \cdot \frac{3}{4}(1-x^2)\,dx = \frac{3}{2}\int_0^1 (x^2 - x^4)\,dx = \frac{3}{2}\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{1}{5} \implies E[Y] = 2E[X^2] = \frac{2}{5} = 0{,}4.$$
$$E[X^4] = \frac{3}{2}\int_0^1 (x^4 - x^6)\,dx = \frac{3}{2}\left(\frac{1}{5} - \frac{1}{7}\right) = \frac{3}{35} \implies E[Y^2] = 4E[X^4] = \frac{12}{35}.$$
$$D(Y) = E[Y^2] - (E[Y])^2 = \frac{12}{35} - \frac{4}{25} = \frac{60 - 28}{175} = \frac{32}{175} \approx 0{,}1829.$$

**Đáp số:** $k = \dfrac{3}{4}$;   $E(Y) = \dfrac{2}{5} = 0{,}4$;   $D(Y) = \dfrac{32}{175} \approx 0{,}1829$.

### Dạng 3.4: Bất đẳng thức Chebyshev, Hội tụ & Luật yếu số lớn (📘 Cơ bản)

- **Dấu hiệu nhận biết:** Cho dãy BNN (X_n) và yêu cầu chứng minh hội tụ theo xác suất, kiểm tra hội tụ h.c.c., hoặc áp dụng Luật yếu số lớn.
- **Lưu ý bẫy hay sai:** Hội tụ theo xác suất KHÔNG suy ra hội tụ h.c.c. (ví dụ Bài tập 32: chuỗi ∑ 1/n phân kỳ!).

#### Bài tập 29 – Chương 3 (tr. 227) — Chứng minh tính chất cộng của hội tụ hầu chắc chắn

**Đề bài:**

Giả sử $X_n \xrightarrow{\text{h.c.c.}} X$ và $Y_n \xrightarrow{\text{h.c.c.}} Y$. Chứng minh rằng $X_n + Y_n \xrightarrow{\text{h.c.c.}} X + Y$ khi $n \to \infty$.

> **Gợi ý:** Xét hai biến cố có xác suất bằng $1$: $A = \{\lim X_n = X\}$ và $B = \{\lim Y_n = Y\}$, sau đó chứng minh $P(A \cap B) = 1$.

**Lời giải chi tiết:**

- **Bước 1: Xác định các biến cố hội tụ điểm:**

Đặt $A = \{\omega \in \Omega : \lim_{n\to\infty} X_n(\omega) = X(\omega)\}$ và $B = \{\omega \in \Omega : \lim_{n\to\infty} Y_n(\omega) = Y(\omega)\}$.  

Theo giả thiết $X_n \xrightarrow{\text{h.c.c.}} X$ và $Y_n \xrightarrow{\text{h.c.c.}} Y$, ta có $P(A) = 1$ và $P(B) = 1$, suy ra $P(A^c) = 0$ và $P(B^c) = 0$.

- **Bước 2: Xét giao A ∩ B và kết luận:**

Với mọi $\omega \in A \cap B$, cả hai dãy số thực $X_n(\omega) \to X(\omega)$ và $Y_n(\omega) \to Y(\omega)$ đều hội tụ, nên theo tính chất giới hạn dãy số thực:
$$\lim_{n\to\infty} \big(X_n(\omega) + Y_n(\omega)\big) = X(\omega) + Y(\omega).$$
Do đó $A \cap B \subseteq C := \left\{\omega \in \Omega : \lim_{n\to\infty} (X_n(\omega)+Y_n(\omega)) = X(\omega)+Y(\omega)\right\}$.  

Mặt khác: $P\big((A \cap B)^c\big) = P(A^c \cup B^c) \le P(A^c) + P(B^c) = 0 \implies P(A \cap B) = 1$.  

Suy ra $1 = P(A \cap B) \le P(C) \le 1 \implies P(C) = 1$, tức là $X_n + Y_n \xrightarrow{\text{h.c.c.}} X + Y$.

**Đáp số:** Vì $P(A \cap B) = 1$ và trên $A \cap B$ có $\lim(X_n+Y_n) = X+Y$, suy ra $X_n + Y_n \xrightarrow{\text{h.c.c.}} X + Y$.

#### Bài tập 30 – Chương 3 (tr. 227) — Chứng minh tính tuyến tính của hội tụ theo xác suất

**Đề bài:**

Giả sử $X_n \xrightarrow{P} X$ và $Y_n \xrightarrow{P} Y$. Chứng minh rằng $aX_n + bY_n \xrightarrow{P} aX + bY$ khi $n \to \infty$, với mọi $a, b \in \mathbb{R}$.

> **Gợi ý:** Dùng bất đẳng thức tam giác $|(aX_n+bY_n)-(aX+bY)| \le |a||X_n-X| + |b||Y_n-Y|$ và tách ngưỡng $\dfrac{\varepsilon}{2}$.

**Lời giải chi tiết:**

- **Bước 1: Đánh giá bất đẳng thức xác suất:**

Với $a = b = 0$, kết luận hiển nhiên vì $0 \xrightarrow{P} 0$. Xét $a, b \in \mathbb{R}$ bất kỳ và $\varepsilon > 0$ cho trước.  

Theo bất đẳng thức tam giác:
$$|(aX_n + bY_n) - (aX + bY)| = |a(X_n - X) + b(Y_n - Y)| \le |a|\,|X_n - X| + |b|\,|Y_n - Y|.$$
Nếu $|a|\,|X_n - X| + |b|\,|Y_n - Y| \ge \varepsilon$ thì ít nhất một trong hai số hạng phải $\ge \dfrac{\varepsilon}{2}$. Do đó:
$$P\big(|(aX_n + bY_n) - (aX + bY)| \ge \varepsilon\big) \le P\!\left(|a|\,|X_n - X| \ge \frac{\varepsilon}{2}\right) + P\!\left(|b|\,|Y_n - Y| \ge \frac{\varepsilon}{2}\right).$$

- **Bước 2: Lấy giới hạn khi n → ∞:**

- Nếu $a = 0$ thì $P(|a||X_n-X| \ge \varepsilon/2) = 0$; nếu $a \neq 0$ thì $P\!\left(|X_n - X| \ge \dfrac{\varepsilon}{2|a|}\right) \xrightarrow{n\to\infty} 0$ (do $X_n \xrightarrow{P} X$).  

- Tương tự, $P\!\left(|b|\,|Y_n - Y| \ge \dfrac{\varepsilon}{2}\right) \xrightarrow{n\to\infty} 0$ (do $Y_n \xrightarrow{P} Y$).  

Suy ra $\lim_{n\to\infty} P\big(|(aX_n + bY_n) - (aX + bY)| \ge \varepsilon\big) = 0$ với mọi $\varepsilon > 0$, tức là $aX_n + bY_n \xrightarrow{P} aX + bY$.

**Đáp số:** $aX_n + bY_n \xrightarrow{P} aX + bY$ với mọi $a, b \in \mathbb{R}$.

#### Bài tập 31 – Chương 3 (tr. 227) — Kiểm tra điều kiện tuân theo Luật yếu số lớn (4 trường hợp)

**Đề bài:**

Giả sử $\{X_n,\ n \ge 1\}$ là dãy các biến ngẫu nhiên độc lập. Trong mỗi trường hợp sau, hãy xét xem dãy $\{X_n\}$ có tuân theo **luật yếu số lớn** hay không:  
a) $P(X_n = \sqrt{n}) = P(X_n = -\sqrt{n}) = \dfrac{1}{2n}$,   $P(X_n = 0) = 1 - \dfrac{1}{n}$ ($n \ge 1$).  
b) $P(X_n = 2^n) = P(X_n = -2^n) = 2^{-(2n+1)}$,   $P(X_n = 0) = 1 - 2^{-2n}$ ($n \ge 1$).  
c) $P(X_n = n) = P(X_n = -n) = \dfrac{1}{2n^2}$,   $P(X_n = 0) = 1 - \dfrac{1}{n^2}$ ($n \ge 1$).  
d) $P(X_n = 2^n) = P(X_n = -2^n) = \dfrac{1}{2}$ ($n \ge 1$).

> **Gợi ý:** Dùng điều kiện đủ Chebyshev: $\dfrac{1}{n^2}\sum_{i=1}^n D(X_i) \to 0$. Ở câu d), hãy đánh giá trực tiếp xác suất của $|S_n| = |\sum_{k=1}^n X_k| \ge 2^n$.

**Lời giải chi tiết:**

- **Các câu a), b), c) — Áp dụng tiêu chuẩn Chebyshev:**

Trong cả 3 câu a), b), c), phân phối của $X_n$ đối xứng quanh $0$ nên $E(X_n) = 0$ với mọi $n \ge 1$:  

- **a)** $D(X_n) = E(X_n^2) = (\sqrt{n})^2\cdot\dfrac{1}{2n} + (-\sqrt{n})^2\cdot\dfrac{1}{2n} = 1$.  

- **b)** $D(X_n) = (2^n)^2\cdot 2^{-(2n+1)} + (-2^n)^2\cdot 2^{-(2n+1)} = 2^{2n}\cdot 2^{-2n} = 1$.  

- **c)** $D(X_n) = n^2\cdot\dfrac{1}{2n^2} + (-n)^2\cdot\dfrac{1}{2n^2} = 1$.  

Do đó trong cả ba trường hợp a), b), c):
$$\frac{1}{n^2}\sum_{k=1}^n D(X_k) = \frac{n}{n^2} = \frac{1}{n} \xrightarrow{n\to\infty} 0.$$
Theo định lý Chebyshev, $\overline{X}_n = \dfrac{1}{n}\sum_{k=1}^n X_k \xrightarrow{P} 0$, nên cả ba dãy **đều tuân theo** luật yếu số lớn.

- **Câu d) — Chứng minh không tuân theo luật yếu số lớn:**

Ở câu d), $E(X_n) = 0$ nhưng $D(X_n) = (2^n)^2\cdot\frac{1}{2} + (-2^n)^2\cdot\frac{1}{2} = 4^n$ tăng quá nhanh. Đặt $S_n = \sum_{k=1}^n X_k = S_{n-1} + X_n$ và $\overline{X}_n = \dfrac{S_n}{n}$.  

Do $X_n$ độc lập với $S_{n-1}$ và $P(X_n = +2^n) = P(X_n = -2^n) = \dfrac{1}{2}$:  

- Nếu $S_{n-1} \ge 0$ và $X_n = 2^n$ thì $|S_n| = S_{n-1} + 2^n \ge 2^n$.  

- Nếu $S_{n-1} < 0$ và $X_n = -2^n$ thì $|S_n| = |S_{n-1}| + 2^n > 2^n$.  

Vì vậy:
$$P(|S_n| \ge 2^n) \ge P(S_{n-1} \ge 0)\cdot\frac{1}{2} + P(S_{n-1} < 0)\cdot\frac{1}{2} = \frac{1}{2}.$$
Với $\varepsilon = 1$, với mọi $n \ge 1$ (có $\dfrac{2^n}{n} \ge 1$):
$$P(|\overline{X}_n - 0| \ge 1) = P(|S_n| \ge n) \ge P(|S_n| \ge 2^n) \ge \frac{1}{2} \not\to 0.$$
Vậy dãy ở câu d) **không** tuân theo luật yếu số lớn.

**Đáp số:** a), b), c) **Có** tuân theo luật yếu số lớn;   d) **Không** tuân theo luật yếu số lớn.

#### Bài tập 32 – Chương 3 (tr. 227) — Phân biệt hội tụ theo xác suất và hội tụ hầu chắc chắn

**Đề bài:**

Cho dãy biến ngẫu nhiên $(X_n)$ độc lập xác định như sau: $X_n = \begin{cases} 1 & \text{với xác suất } \frac{1}{n}, \\ 0 & \text{với xác suất } 1-\frac{1}{n}. \end{cases}$  
a) Chứng minh rằng $X_n \xrightarrow{P} 0$.   b) Dãy $(X_n)$ có hội tụ hầu chắc chắn về $0$ không?

> **Gợi ý:** Chuỗi $\sum_{n=1}^\infty \frac{1}{n} = +\infty$, áp dụng bổ đề Borel–Cantelli thứ hai (do $X_n$ độc lập).

**Lời giải chi tiết:**

- **a) Chứng minh hội tụ theo xác suất:**

Với mọi $\varepsilon \in (0, 1)$, ta có:
$$P(|X_n - 0| \ge \varepsilon) = P(X_n = 1) = \frac{1}{n} \xrightarrow{n \to \infty} 0 \implies X_n \xrightarrow{P} 0.$$

- **b) Kiểm tra hội tụ hầu chắc chắn (h.c.c.):**

Vì $\sum_{n=1}^{\infty} P(X_n = 1) = \sum_{n=1}^{\infty} \frac{1}{n} = +\infty$ và các biến cố $\{X_n = 1\}$ độc lập nên theo bổ đề Borel–Cantelli thứ hai, với xác suất $1$, biến cố $\{X_n = 1\}$ xảy ra vô hạn lần. Do đó $X_n$ **không** hội tụ hầu chắc chắn về $0$.

**Đáp số:** a) $X_n \xrightarrow{P} 0$;   b) Không hội tụ hầu chắc chắn.

#### Bài tập 33 – Chương 3 (tr. 227) — Dãy phân phối chuẩn X_n ~ N(0, 1/n) — Hội tụ P và h.c.c.

**Đề bài:**

Cho dãy biến ngẫu nhiên $X_n$ có phân phối chuẩn $X_n \sim N\!\left(0,\ \dfrac{1}{n}\right)$.  
a) Chứng minh rằng $X_n \xrightarrow{P} 0$.  
b) Dãy $(X_n)$ có hội tụ hầu chắc chắn hay không? Giải thích.

> **Gợi ý:** Câu a) dùng Chebyshev. Câu b) chú ý không được dùng chặn lỏng $\frac{1}{n\varepsilon^2}$ rồi kết luận phân kỳ; phải xét trực tiếp đuôi phân phối chuẩn $P(|X_n| \ge \varepsilon) \le 2e^{-n\varepsilon^2/2}$!

**Lời giải chi tiết:**

- **a) Chứng minh X_n hội tụ theo xác suất về 0:**

Ta có $E(X_n) = 0$ và $D(X_n) = \dfrac{1}{n}$. Với mọi $\varepsilon > 0$, theo bất đẳng thức Chebyshev:
$$P(|X_n - 0| \ge \varepsilon) \le \frac{D(X_n)}{\varepsilon^2} = \frac{1}{n\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Vậy $X_n \xrightarrow{P} 0$.

- **b) Kiểm tra hội tụ hầu chắc chắn (h.c.c.):**

Chuẩn hóa $Z_n = \sqrt{n}\,X_n \sim N(0, 1)$. Với mọi $\varepsilon > 0$:
$$P(|X_n| \ge \varepsilon) = P(|Z_n| \ge \varepsilon\sqrt{n}) = 2\big(1 - \Phi(\varepsilon\sqrt{n})\big).$$
Áp dụng bất đẳng thức đuôi chuẩn (Chernoff bound: $P(Z \ge t) \le e^{-t^2/2}$ với $t \ge 0$), ta có:
$$P(|X_n| \ge \varepsilon) \le 2\exp\!\left(-\frac{n\varepsilon^2}{2}\right).$$
Do $r = e^{-\varepsilon^2/2} \in (0, 1)$ nên chuỗi cấp số nhân hội tụ:
$$\sum_{n=1}^{\infty} P(|X_n| \ge \varepsilon) \le 2\sum_{n=1}^{\infty} \left(e^{-\varepsilon^2/2}\right)^n = \frac{2e^{-\varepsilon^2/2}}{1 - e^{-\varepsilon^2/2}} < \infty \quad \forall \varepsilon > 0.$$
Theo bổ đề Borel–Cantelli thứ nhất (không đòi hỏi tính độc lập của các $X_n$), ta kết luận **có** $X_n \xrightarrow{\text{h.c.c.}} 0$.

**Đáp số:** a) $X_n \xrightarrow{P} 0$;   b) **Có** hội tụ hầu chắc chắn về $0$ (nhờ đuôi chuẩn giảm theo $e^{-n\varepsilon^2/2}$ khả tổng).

#### Bài tập 34 – Chương 3 (tr. 228) — Phát biểu Luật yếu, Luật mạnh số lớn & Minh họa gieo xúc xắc

**Đề bài:**

Cho dãy biến ngẫu nhiên $X_n$ độc lập, có cùng kỳ vọng $E(X_n) = \mu$ và phương sai $D(X_n) = \sigma^2 < \infty$. Đặt $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$ (trong đề ký hiệu là $X_n$).  
a) Phát biểu luật yếu số lớn dưới dạng hội tụ theo xác suất cho $\overline{X}_n$.  
b) Phát biểu luật mạnh số lớn tương ứng.  
c) Với $X_i$ là điểm số thu được khi gieo một con xúc xắc cân đối, hãy minh họa luật yếu số lớn.

> **Gợi ý:** Với xúc xắc cân đối $6$ mặt $\{1,2,3,4,5,6\}$, tính $\mu = 3{,}5$ và $\sigma^2 = \dfrac{35}{12}$, sau đó chặn $P(|\overline{X}_n - 3{,}5| \ge \varepsilon)$ bằng Chebyshev.

**Lời giải chi tiết:**

- **a) Luật yếu số lớn & b) Luật mạnh số lớn:**

a) **Luật yếu số lớn (Chebyshev):** Với mọi $\varepsilon > 0$, trung bình mẫu $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$ hội tụ theo xác suất về $\mu$:
$$\lim_{n\to\infty} P\!\left(\left|\overline{X}_n - \mu\right| \ge \varepsilon\right) = 0 \quad \Longleftrightarrow \quad \overline{X}_n \xrightarrow{P} \mu.$$
(Chứng minh nhanh: $E(\overline{X}_n) = \mu$, $D(\overline{X}_n) = \dfrac{\sigma^2}{n} \implies P(|\overline{X}_n - \mu| \ge \varepsilon) \le \dfrac{\sigma^2}{n\varepsilon^2} \to 0$.)  

b) **Luật mạnh số lớn (Kolmogorov):** Nếu $(X_i)$ độc lập, cùng phân phối với $E|X_1| < \infty$ (hoặc ở đây $D(X_i) = \sigma^2 < \infty$ nên $\sum \frac{D(X_i)}{i^2} < \infty$) thì $\overline{X}_n$ hội tụ hầu chắc chắn về $\mu$:
$$P\!\left(\lim_{n\to\infty} \overline{X}_n = \mu\right) = 1 \quad \Longleftrightarrow \quad \overline{X}_n \xrightarrow{\text{h.c.c.}} \mu.$$

- **c) Minh họa với phép gieo xúc xắc cân đối:**

Mỗi $X_i \in \{1, 2, 3, 4, 5, 6\}$ với xác suất $\dfrac{1}{6}$ có:
$$\mu = E(X_i) = \frac{1+2+3+4+5+6}{6} = \frac{7}{2} = 3{,}5,$$
$$E(X_i^2) = \frac{1+4+9+16+25+36}{6} = \frac{91}{6} \implies \sigma^2 = D(X_i) = \frac{91}{6} - \frac{49}{4} = \frac{35}{12} \approx 2{,}9167.$$
Khi gieo $n$ lần độc lập, theo bất đẳng thức Chebyshev với $\varepsilon = 0{,}1$:
$$P\!\left(\left|\overline{X}_n - 3{,}5\right| < 0{,}1\right) \ge 1 - \frac{35}{12\,n\,(0{,}1)^2} = 1 - \frac{3500}{12n}.$$
Chẳng hạn, khi $n = 10\,000$, xác suất để điểm trung bình rơi vào $(3{,}4;\ 3{,}6)$ ít nhất là $1 - \frac{3500}{120\,000} \approx 0{,}9708$; khi $n \to \infty$, trung bình điểm $\overline{X}_n \xrightarrow{P} 3{,}5$.

**Đáp số:** a) $\overline{X}_n \xrightarrow{P} \mu$;   b) $\overline{X}_n \xrightarrow{\text{h.c.c.}} \mu$;   c) Với xúc xắc cân đối, $\mu = 3{,}5$, $\sigma^2 = \frac{35}{12}$ và $\overline{X}_n \xrightarrow{P} 3{,}5$.

#### Bài tập 35 – Chương 3 (tr. 228) — Kiểm tra Luật yếu số lớn khi D(X_i) = 1/i

**Đề bài:**

Giả sử $X_1, X_2, \dots$ là các biến ngẫu nhiên độc lập, $E(X_i) = 0$ và $D(X_i) = \dfrac{1}{i}$. Hỏi dãy $(X_n)$ có tuân theo luật yếu số lớn hay không?

> **Gợi ý:** Kiểm tra $\dfrac{1}{n^2}\sum_{i=1}^n D(X_i) = \dfrac{1}{n^2}\sum_{i=1}^n \dfrac{1}{i} \to 0$ rồi dùng bất đẳng thức Chebyshev cho $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$.

**Lời giải chi tiết:**

- **Bước 1: Tính kỳ vọng và phương sai của trung bình mẫu:**

Đặt $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$. Vì $E(X_i) = 0$ và các $X_i$ độc lập:  

$$E(\overline{X}_n) = 0, \qquad D(\overline{X}_n) = \frac{1}{n^2}\sum_{i=1}^n D(X_i) = \frac{1}{n^2}\sum_{i=1}^n \frac{1}{i}.$$
Vì $\dfrac{1}{i} \le 1$ với mọi $i \ge 1$ (hoặc $\sum_{i=1}^n \frac{1}{i} \le 1 + \ln n$), ta có:
$$D(\overline{X}_n) \le \frac{1}{n^2}\cdot n = \frac{1}{n} \xrightarrow{n\to\infty} 0.$$

- **Bước 2: Áp dụng bất đẳng thức Chebyshev:**

Với mọi $\varepsilon > 0$, theo bất đẳng thức Chebyshev:
$$P\big(|\overline{X}_n - 0| \ge \varepsilon\big) \le \frac{D(\overline{X}_n)}{\varepsilon^2} \le \frac{1}{n\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Vậy $\overline{X}_n \xrightarrow{P} 0$, tức là dãy $(X_n)$ **có tuân theo** luật yếu số lớn.

**Đáp số:** **Có** tuân theo luật yếu số lớn ($\overline{X}_n \xrightarrow{P} 0$).

#### Bài tập 36 – Chương 3 (tr. 228) — Hội tụ theo xác suất và hầu chắc chắn của trung bình mẫu S_n

**Đề bài:**

Cho dãy $(X_n)$ độc lập, $E(X_i) = 0,\ D(X_i) = 1$ với mọi $i$. Xét dãy $S_n = \dfrac{1}{n}\sum_{i=1}^n X_i$.  
a) Dãy $(S_n)$ có hội tụ theo xác suất không?  
b) Nếu thêm điều kiện $E|X_i|^3 < \infty$, $(S_n)$ có hội tụ hầu chắc chắn không?

> **Gợi ý:** Câu a) dùng Chebyshev. Câu b) kiểm tra tiêu chuẩn Kolmogorov cho các biến độc lập: $\sum_{i=1}^\infty \dfrac{D(X_i)}{i^2} < \infty$.

**Lời giải chi tiết:**

- **a) Kiểm tra hội tụ theo xác suất:**

Ta có $E(S_n) = 0$ và do các $X_i$ độc lập:
$$D(S_n) = \frac{1}{n^2}\sum_{i=1}^n D(X_i) = \frac{n}{n^2} = \frac{1}{n}.$$
Với mọi $\varepsilon > 0$, theo bất đẳng thức Chebyshev:
$$P(|S_n - 0| \ge \varepsilon) \le \frac{D(S_n)}{\varepsilon^2} = \frac{1}{n\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Vậy $S_n \xrightarrow{P} 0$ (dãy $(S_n)$ **có** hội tụ theo xác suất về $0$).

- **b) Kiểm tra hội tụ hầu chắc chắn:**

Vì $(X_i)$ độc lập, $E(X_i) = 0$ và phương sai thỏa mãn điều kiện Kolmogorov:
$$\sum_{i=1}^{\infty} \frac{D(X_i)}{i^2} = \sum_{i=1}^{\infty} \frac{1}{i^2} = \frac{\pi^2}{6} < \infty,$$
nên theo Định lý Luật mạnh số lớn của Kolmogorov (dạng tổng quát cho biến độc lập), ta luôn có $S_n \xrightarrow{\text{h.c.c.}} 0$.  

*Nhận xét thêm:* Điều kiện $E|X_i|^3 < \infty$ (nếu bị chặn đều $\sup_i E|X_i|^3 = M < \infty$) còn cho phép đánh giá trực tiếp $E|S_n|^3 = O(n^{-3/2})$ qua bất đẳng thức Marcinkiewicz–Zygmund rồi suy ra $P(|S_n|\ge \varepsilon) \le \frac{E|S_n|^3}{\varepsilon^3} = O(n^{-3/2})$ khả tổng theo Borel–Cantelli. Vậy trong mọi trường hợp, $(S_n)$ **có** hội tụ hầu chắc chắn về $0$.

**Đáp số:** a) **Có** ($S_n \xrightarrow{P} 0$);   b) **Có** ($S_n \xrightarrow{\text{h.c.c.}} 0$).

#### Bài tập 37 – Chương 3 (tr. 228) — Luật yếu số lớn Bernoulli — Cơ sở lý thuyết của tần suất thực nghiệm

**Đề bài:**

Cho $X_1, X_2, \dots$ là các biến ngẫu nhiên độc lập có cùng phân phối $\text{Bernoulli}(p)$, với $0 < p < 1$. Đặt $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$ (trong đề ký hiệu là $X_n$).  
a) Chứng minh rằng $\overline{X}_n \xrightarrow{P} p$.  
b) Dựa vào kết quả trên, giải thích ý nghĩa thực tế của luật yếu số lớn.

> **Gợi ý:** Với $X_i \sim \text{Bernoulli}(p)$, ta có $E(X_i) = p$ và $D(X_i) = p(1-p)$.

**Lời giải chi tiết:**

- **a) Chứng minh bằng bất đẳng thức Chebyshev:**

Mỗi $X_i \sim \text{Bernoulli}(p)$ có $E(X_i) = p$ và $D(X_i) = p(1-p)$.  

Do các $X_i$ độc lập:
$$E(\overline{X}_n) = \frac{1}{n}\sum_{i=1}^n p = p, \qquad D(\overline{X}_n) = \frac{1}{n^2}\sum_{i=1}^n p(1-p) = \frac{p(1-p)}{n}.$$
Với mọi $\varepsilon > 0$, theo bất đẳng thức Chebyshev:
$$P\big(|\overline{X}_n - p| \ge \varepsilon\big) \le \frac{D(\overline{X}_n)}{\varepsilon^2} = \frac{p(1-p)}{n\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Suy ra $\overline{X}_n \xrightarrow{P} p$ (Định lý Bernoulli).

- **b) Ý nghĩa thực tế của luật yếu số lớn:**

Ở đây $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$ chính là **tần suất thực nghiệm** $f_n$ xuất hiện biến cố trong $n$ phép thử độc lập. Kết quả $\overline{X}_n \xrightarrow{P} p$ khẳng định rằng khi lặp lại phép thử đủ nhiều lần ($n$ lớn), tần suất thực nghiệm ổn định và tập trung sát quanh xác suất lý thuyết $p$ với xác suất gần bằng $1$. Đây là cơ sở toán học để dùng tần suất mẫu ước lượng xác suất chưa biết trong thực tế (tung đồng xu, khảo sát ý kiến, kiểm tra tỷ lệ phế phẩm...).

**Đáp số:** a) $\overline{X}_n \xrightarrow{P} p$ do $D(\overline{X}_n) = \frac{p(1-p)}{n} \to 0$;   b) Giải thích tính ổn định của tần suất thực nghiệm quanh xác suất $p$ khi $n$ lớn.

#### Bài tập 39 – Chương 3 (tr. 228–229) — Chứng minh hội tụ h.c.c. và L² khi D(X_n) = 1/n²

**Đề bài:**

Giả sử $(X_n)$ là dãy các biến ngẫu nhiên sao cho $E(X_n) = 0$ và $D(X_n) = \dfrac{1}{n^2}$.  
a) Chứng minh rằng $X_n \xrightarrow{\text{h.c.c.}} 0$.   b) Dãy $(X_n)$ có hội tụ theo trung bình bình phương không?

> **Gợi ý:** Dùng Chebyshev chặn $P(|X_n| \ge \varepsilon) \le \frac{1}{n^2 \varepsilon^2}$ rồi dùng $\sum \frac{1}{n^2} < \infty$.

**Lời giải chi tiết:**

- **a) Hội tụ hầu chắc chắn:**

Với mọi $\varepsilon > 0$, theo bất đẳng thức Chebyshev:
$$P(|X_n - 0| \ge \varepsilon) \le \frac{D(X_n)}{\varepsilon^2} = \frac{1}{n^2 \varepsilon^2}.$$
Suy ra $\sum_{n=1}^\infty P(|X_n| \ge \varepsilon) \le \frac{1}{\varepsilon^2}\sum_{n=1}^\infty \frac{1}{n^2} < \infty$. Theo tiêu chuẩn Borel–Cantelli, $X_n \xrightarrow{\text{h.c.c.}} 0$.

- **b) Hội tụ theo trung bình bình phương (L²):**

Ta có $E[(X_n - 0)^2] = D(X_n) + (E[X_n])^2 = \dfrac{1}{n^2} + 0 \xrightarrow{n\to\infty} 0$.  
Vậy dãy $(X_n)$ **có** hội tụ về $0$ theo trung bình bình phương ($X_n \xrightarrow{L^2} 0$).

**Đáp số:** a) $X_n \xrightarrow{\text{h.c.c.}} 0$;   b) Có hội tụ theo $L^2$.

### Dạng 3.5: Định lý giới hạn trung tâm (CLT) & Ứng dụng cảm biến (⭐ Cần chú ý)

- **Dấu hiệu nhận biết:** Xét tổng $S_n = \sum X_i$ hoặc trung bình $\overline{X}_n = \frac{1}{n}\sum X_i$ của $n$ biến i.i.d.; yêu cầu tính xác suất xấp xỉ hoặc chứng minh hội tụ về tham số thực.
- **Lưu ý bẫy hay sai:** Nhầm độ lệch chuẩn của $S_n$ là $\sigma\sqrt{n}$, còn của $\overline{X}_n$ là $\sigma/\sqrt{n}$.

#### Bài tập 38 – Chương 3 (tr. 228) — Trung bình mẫu của biến đối xứng lệch Y_k ∈ {−1, 1} — Luật số lớn & CLT

**Đề bài:**

Cho dãy $X_n$ xác định bởi $X_n = \dfrac{1}{n}\sum_{k=1}^n Y_k$, trong đó $Y_k$ độc lập và có cùng phân phối với $P(Y_k = 1) = 0{,}6$, $P(Y_k = -1) = 0{,}4$.  
a) Tính $E(Y_k)$ và $D(Y_k)$.  
b) Chứng minh rằng $X_n \xrightarrow{P} E(Y_k)$.  
c) Dự đoán xem $X_n$ có hội tụ hầu chắc chắn không?

> **Gợi ý:** Tính $\mu = E(Y_k) = 0{,}2$, $\sigma^2 = D(Y_k) = 0{,}96$. Dùng Chebyshev cho câu b), dùng Luật mạnh số lớn Kolmogorov cho câu c) và liên hệ CLT cho phân phối tiệm cận của $X_n$.

**Lời giải chi tiết:**

- **a) Tính E(Y_k) và D(Y_k):**

$$E(Y_k) = 1\cdot 0{,}6 + (-1)\cdot 0{,}4 = 0{,}6 - 0{,}4 = 0{,}2.$$
$$E(Y_k^2) = 1^2\cdot 0{,}6 + (-1)^2\cdot 0{,}4 = 1 \implies D(Y_k) = E(Y_k^2) - \big(E(Y_k)\big)^2 = 1 - (0{,}2)^2 = 0{,}96.$$

- **b) Chứng minh X_n hội tụ theo xác suất về E(Y_k):**

Vì $Y_1, \dots, Y_n$ độc lập cùng phân phối nên:
$$E(X_n) = 0{,}2, \qquad D(X_n) = \frac{1}{n^2}\sum_{k=1}^n D(Y_k) = \frac{0{,}96}{n}.$$
Với mọi $\varepsilon > 0$, theo bất đẳng thức Chebyshev:
$$P\big(|X_n - 0{,}2| \ge \varepsilon\big) \le \frac{D(X_n)}{\varepsilon^2} = \frac{0{,}96}{n\varepsilon^2} \xrightarrow{n\to\infty} 0 \implies X_n \xrightarrow{P} E(Y_k) = 0{,}2.$$

- **c) Hội tụ hầu chắc chắn & Liên hệ Định lý giới hạn trung tâm (CLT):**

- Vì các $Y_k$ độc lập, cùng phân phối (i.i.d.) và $E|Y_k| = 1 < \infty$, theo **Luật mạnh số lớn của Kolmogorov**, dãy $X_n$ **có** hội tụ hầu chắc chắn về kỳ vọng: $X_n \xrightarrow{\text{h.c.c.}} 0{,}2$.  

- *Mở rộng theo CLT:* Do $D(Y_k) = 0{,}96 \in (0, \infty)$, với $n$ lớn ta còn có xấp xỉ phân phối chuẩn $\dfrac{X_n - 0{,}2}{\sqrt{0{,}96/n}} \xrightarrow{d} N(0, 1)$, tức $X_n \approx N\!\left(0{,}2;\ \dfrac{0{,}96}{n}\right)$.

**Đáp số:** a) $E(Y_k) = 0{,}2$, $D(Y_k) = 0{,}96$;   b) $X_n \xrightarrow{P} 0{,}2$;   c) **Có** hội tụ hầu chắc chắn về $0{,}2$ (theo Kolmogorov SLLN).

#### Bài tập 40 – Chương 3 (tr. 229) — Cảm biến đo nhiệt độ có nhiễu (Luật yếu số lớn)

**Đề bài:**

Một cảm biến đo nhiệt độ mỗi giây, thu được giá trị $X_i = \theta + \varepsilon_i$, trong đó $\varepsilon_i$ là nhiễu ngẫu nhiên độc lập có kỳ vọng bằng $0$ và phương sai $\sigma^2$.  
a) Đặt $\overline{X}_n = \dfrac{1}{n}\sum_{i=1}^n X_i$. Chứng minh rằng $\overline{X}_n \xrightarrow{P} \theta$.  
b) Giải thích ý nghĩa thực nghiệm của kết quả trên trong việc hiệu chỉnh cảm biến.

> **Gợi ý:** Tính $E[\overline{X}_n] = \theta$ và $D[\overline{X}_n] = \sigma^2/n$ rồi dùng bất đẳng thức Chebyshev.

**Lời giải chi tiết:**

- **a) Chứng minh hội tụ theo xác suất:**

Ta có $E[X_i] = \theta + E[\varepsilon_i] = \theta$ và $D[X_i] = D[\varepsilon_i] = \sigma^2$.  
Do các $X_i$ độc lập nên $E[\overline{X}_n] = \theta$ và $D[\overline{X}_n] = \dfrac{1}{n^2}\sum_{i=1}^n \sigma^2 = \dfrac{\sigma^2}{n}$.  
Với mọi $\delta > 0$, theo bất đẳng thức Chebyshev:
$$P(|\overline{X}_n - \theta| \ge \delta) \le \frac{D[\overline{X}_n]}{\delta^2} = \frac{\sigma^2}{n\delta^2} \xrightarrow{n \to \infty} 0 \implies \overline{X}_n \xrightarrow{P} \theta.$$

- **b) Ý nghĩa thực nghiệm:**

Dù mỗi phép đo riêng lẻ luôn bị nhiễu $\varepsilon_i$ làm lệch khỏi nhiệt độ thật $\theta$, nhưng khi lấy trung bình nhiều lần đo liên tiếp ($n$ lớn), phương sai sai số giảm theo $\sigma^2/n$ và trung bình đo $\overline{X}_n$ hội tụ về giá trị thật $\theta$. Đó là cơ sở để lọc nhiễu và hiệu chỉnh cảm biến trong kỹ thuật.

**Đáp số:** a) $\overline{X}_n \xrightarrow{P} \theta$ nhờ $D[\overline{X}_n] = \sigma^2/n \to 0$; b) Tăng số lần đo $n$ giúp triệt tiêu nhiễu ngẫu nhiên.

#### Ví dụ 3.6.17 – Giáo trình (tr. 216) — Xấp xỉ CLT cho tổng 12 biến phân phối đều U(0, 1)

**Đề bài:**

Giả sử $X_1, X_2, \dots, X_{12}$ là các biến ngẫu nhiên độc lập, mỗi biến có phân phối đều trên khoảng $(0, 1)$. Xét tổng $S_{12} = X_1 + X_2 + \dots + X_{12}$. Áp dụng Định lý giới hạn trung tâm để tính gần đúng $P(5 \le S_{12} \le 7)$.

> **Gợi ý:** Với $X_i \sim U(0,1)$ thì $E[X_i] = 1/2$ và $D[X_i] = 1/12$.

**Lời giải chi tiết:**

- **Bước 1: Tính kỳ vọng và phương sai của S_12:**

Mỗi $X_i \sim U(0,1)$ có $E[X_i] = \frac{1}{2}$ và $D[X_i] = \frac{1}{12}$.  
Do đó $E[S_{12}] = 12 \cdot \frac{1}{2} = 6$, và $D[S_{12}] = 12 \cdot \frac{1}{12} = 1 \implies \sigma_{S_{12}} = 1$.

- **Bước 2: Xấp xỉ chuẩn theo CLT:**

Theo Định lý giới hạn trung tâm, $S_{12} \approx N(6, 1)$:  
$$P(5 \le S_{12} \le 7) \approx P\!\left(\frac{5-6}{1} \le Z \le \frac{7-6}{1}\right) = \Phi(1) - \Phi(-1) = 2\Phi(1) - 1 \approx 2(0{,}8413) - 1 = 0{,}6826.$$

**Đáp số:** $P(5 \le S_{12} \le 7) \approx 0{,}6826$.

---

## Chương 4. Lý thuyết chọn mẫu và ước lượng tham số
*Phạm vi giáo trình: Trang 230–307 (PDF 233–310)*

### Dạng 4.1: Tính đặc trưng mẫu từ bảng tần số & ghép nhóm (📘 Cơ bản)

- **Dấu hiệu nhận biết:** Cho bảng tần số rời rạc hoặc bảng khoảng ghép nhóm [a_i, b_i); yêu cầu tính x̄, ŝ², s².
- **Lưu ý bẫy hay sai:** Lớp cuối có độ rộng khác các lớp trước (ví dụ 110–130 trong khi các lớp kia rộng 10) -> phải tính trung điểm từng lớp cẩn thận (120 chứ không phải 115!). | Chia cho n thay vì n-1 khi tính phương sai mẫu có hiệu chỉnh s².

#### Bài tập 12 – Chương 4 (tr. 293) — Bảng ghép nhóm chiều cao 150 sinh viên & KTC 95%

**Đề bài:**

Đo chiều cao (m) của $150$ sinh viên, thu được bảng:  

| Chiều cao $x_i$ (m) | 1,50–1,54 | 1,54–1,58 | 1,58–1,62 | 1,62–1,66 | 1,66–1,70 | 1,70–1,74 |
| --- | --- | --- | --- | --- | --- | --- |
| Số sinh viên $n_i$ | 20 | 36 | 42 | 28 | 16 | 8 |

a) Tính trung bình mẫu $\overline{x}$ và phương sai mẫu hiệu chỉnh $s^2$.  
b) Xây dựng KTC $95\%$ cho chiều cao trung bình trong 2 trường hợp: (i) $\sigma^2$ chưa biết (dùng $t$); (ii) $\sigma^2 = 0{,}002$ đã biết.

> **Gợi ý:** Trung điểm các lớp là $1{,}52;\ 1{,}56;\ 1{,}60;\ 1{,}64;\ 1{,}68;\ 1{,}72$.

**Lời giải chi tiết:**

- **a) Tính trung bình mẫu x̄ và phương sai hiệu chỉnh s²:**

Dùng trung điểm $x'_i \in \{1{,}52;\ 1{,}56;\ 1{,}60;\ 1{,}64;\ 1{,}68;\ 1{,}72\}$ với $n = 150$:  
- $\sum n_i x'_i = 20(1{,}52)+36(1{,}56)+42(1{,}60)+28(1{,}64)+16(1{,}68)+8(1{,}72) = 240{,}32$.  
- $\overline{x} = \dfrac{240{,}32}{150} \approx 1{,}60213\text{ m}$.  
- $\sum n_i (x'_i - \overline{x})^2 \approx 0{,}447317 \implies s^2 = \dfrac{0{,}447317}{149} \approx 0{,}003002 \implies s \approx 0{,}05479\text{ m}$.

- **b) KTC 95% trong hai trường hợp:**

(i) Chưa biết $\sigma^2$, dùng $t(149;\ 0{,}025) \approx 1{,}976$:
$$\varepsilon_1 = 1{,}976 \cdot \frac{0{,}05479}{\sqrt{150}} \approx 0{,}00884 \implies \mu \in (1{,}5933;\ 1{,}6110)\text{ m}.$$
(ii) Đã biết $\sigma^2 = 0{,}002$, dùng $u_{0{,}025} = 1{,}96$:
$$\varepsilon_2 = 1{,}96 \cdot \sqrt{\frac{0{,}002}{150}} \approx 0{,}00716 \implies \mu \in (1{,}5950;\ 1{,}6093)\text{ m}.$$

**Đáp số:** a) $\overline{x} \approx 1{,}6021\text{ m}$, $s^2 \approx 0{,}003002$; b)(i) $(1{,}5933;\ 1{,}6110)$; (ii) $(1{,}5950;\ 1{,}6093)$.

#### Bài tập 17 – Chương 4 (tr. 295) — Khảo sát thu nhập 260 nhân viên (Trung bình & Tỷ lệ thu nhập cao)

**Đề bài:**

Khảo sát thu nhập (triệu đồng/tháng) của $n = 260$ nhân viên:  

| Lớp | 8–12 | 12–16 | 16–20 | 20–24 | 24–28 | 28–32 | 32–36 | 36–40 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $n_i$ | 8 | 14 | 30 | 50 | 70 | 40 | 28 | 20 |

a) Ước lượng thu nhập trung bình và tìm KTC $95\%$.  
b) Nhân viên có thu nhập $\ge 28$ triệu là thu nhập cao. Tìm KTC $99\%$ cho tỷ lệ nhân viên thu nhập cao.  
c) Với mẫu trên, nếu muốn KTC cho trung bình ở mức $99\%$ thì độ chính xác (bán kính sai số) bằng bao nhiêu?

> **Gợi ý:** Trung điểm lần lượt là $10, 14, 18, 22, 26, 30, 34, 38$. Số người thu nhập $\ge 28$ triệu là $40+28+20=88$.

**Lời giải chi tiết:**

- **a) Đặc trưng mẫu & KTC 95% cho μ:**

Ta tính được $\sum n_i x'_i = 6648 \implies \overline{x} = \dfrac{6648}{260} \approx 25{,}5692$ triệu.  
$s^2 \approx 46{,}5164 \implies s \approx 6{,}8203$ triệu.  
Vì $n = 260 \ge 30$, với $1-\alpha = 0{,}95 \implies u_{0{,}025} = 1{,}96$:
$$\varepsilon_{95} = 1{,}96\cdot\frac{6{,}8203}{\sqrt{260}} \approx 0{,}8290 \implies \mu \in (24{,}7402;\ 26{,}3983)\text{ triệu/tháng}.$$

- **b) KTC 99% cho tỷ lệ thu nhập cao & c) Sai số 99% cho μ:**

b) Số người có thu nhập $\ge 28$ triệu là $k = 40+28+20 = 88 \implies f = \dfrac{88}{260} \approx 0{,}3385$.  
Với $99\% \implies u_{0{,}005} = 2{,}58$:
$$\varepsilon_p = 2{,}58\sqrt{\frac{0{,}3385(1-0{,}3385)}{260}} \approx 0{,}0757 \implies p \in (0{,}2628;\ 0{,}4142).$$
c) Độ chính xác cho $\mu$ ở mức $99\%$: $\varepsilon_{99} = 2{,}58\cdot\dfrac{6{,}8203}{\sqrt{260}} \approx 1{,}0913$ triệu.

**Đáp số:** a) $\overline{x}\approx 25{,}569$, $s\approx 6{,}820$, KTC $95\%$: $(24{,}740;\ 26{,}398)$; b) $f\approx 0{,}3385$, KTC $99\%$: $(0{,}2627;\ 0{,}4142)$; c) $\varepsilon_{99}\approx 1{,}0913$.

### Dạng 4.2: Ước lượng điểm (Không chệch, Vững, Hiệu quả & MLE) (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Cho một hoặc hai thống kê θ̂_1, θ̂_2; yêu cầu kiểm tra tính không chệch, tính vững (qua Chebyshev), so sánh hiệu quả, hoặc tìm ước lượng hợp lý cực đại (MLE).
- **Lưu ý bẫy hay sai:** ⚠️ Khi tính D[∑ a_i X_i], hệ số đưa ra ngoài PHẢI BÌNH PHƯƠNG: ∑ a_i² D[X_i]! | ⚠️ Nhớ công thức tổng bình phương số tự nhiên 1² + 2² + ... + n² = n(n+1)(2n+1)/6 khi kiểm tra ước lượng trọng số i/n²!

#### Bài tập 1 – Chương 4 (tr. 250, có gợi ý) — Chứng minh phương sai mẫu T chưa hiệu chỉnh bị chệch

**Đề bài:**

Cho mẫu ngẫu nhiên $X_1, \dots, X_n$ từ $N(\mu, \sigma^2)$. Xét thống kê $T = \dfrac{1}{n}\sum_{i=1}^n (X_i - \overline{X})^2$.  
1. Chứng minh rằng $E[T] = \dfrac{n-1}{n}\sigma^2$.  
2. Từ đó tìm một ước lượng không chệch của $\sigma^2$ dựa trên $T$.

> **Gợi ý:** Dùng hằng đẳng thức $\sum_{i=1}^n (X_i - \overline{X})^2 = \sum_{i=1}^n (X_i - \mu)^2 - n(\overline{X} - \mu)^2$.

**Lời giải chi tiết:**

- **1. Tính E[T]:**

Ta biến đổi tổng bình phương:  
$$\sum_{i=1}^n (X_i - \overline{X})^2 = \sum_{i=1}^n \big[(X_i - \mu) - (\overline{X} - \mu)\big]^2 = \sum_{i=1}^n (X_i - \mu)^2 - n(\overline{X} - \mu)^2.$$
Lấy kỳ vọng hai vế (vì $E[(X_i-\mu)^2] = \sigma^2$ và $E[(\overline{X}-\mu)^2] = D[\overline{X}] = \sigma^2/n$):
$$E\!\left[\sum_{i=1}^n (X_i - \overline{X})^2\right] = n\sigma^2 - n\cdot\frac{\sigma^2}{n} = (n-1)\sigma^2 \implies E[T] = \frac{n-1}{n}\sigma^2.$$

- **2. Suy ra ước lượng không chệch:**

Nhân $T$ với $\dfrac{n}{n-1}$, ta được $S^2 = \dfrac{n}{n-1}T = \dfrac{1}{n-1}\sum_{i=1}^n (X_i - \overline{X})^2$.  
Khi đó $E[S^2] = \dfrac{n}{n-1}\cdot\dfrac{n-1}{n}\sigma^2 = \sigma^2$, nên $S^2$ là ước lượng không chệch của $\sigma^2$.

**Đáp số:** 1) $E[T] = \dfrac{n-1}{n}\sigma^2$;   2) $S^2 = \dfrac{n}{n-1}T = \dfrac{1}{n-1}\sum (X_i - \overline{X})^2$.

#### Bài tập 2 – Chương 4 (tr. 251, có gợi ý) — Kiểm tra tính không chệch cho hai ước lượng của tham số Rayleigh θ

**Đề bài:**

Giả sử $X$ có hàm mật độ xác suất:  
$$f(x;\theta) = \frac{x}{\theta^2}e^{-x^2/(2\theta^2)}, \qquad x > 0,\ \theta > 0.$$  
Lấy mẫu ngẫu nhiên $X_1, X_2, \dots, X_n$ độc lập từ $X$. Xét hai thống kê:  
$$\hat{\theta}_1 = \frac{1}{n}\sum_{i=1}^n X_i, \qquad \hat{\theta}_2 = \sqrt{\frac{1}{2n}\sum_{i=1}^n X_i^2}.$$  
Hỏi trong hai thống kê trên, thống kê nào là ước lượng không chệch của $\theta$?

> **Gợi ý:** Đây là phân phối $\text{Rayleigh}(\theta)$ có $E[X] = \theta\sqrt{\dfrac{\pi}{2}}$ và $E[X^2] = 2\theta^2$. Lưu ý tính bất đẳng thức Jensen cho hàm lõm chặt $g(y) = \sqrt{y}$.

**Lời giải chi tiết:**

- **1. Tính các mô-men của phân phối Rayleigh(θ):**

Đặt $t = \dfrac{x}{\theta\sqrt{2}} \implies x = \theta\sqrt{2}\,t,\ dx = \theta\sqrt{2}\,dt$:
$$E[X] = \int_0^{+\infty} \frac{x^2}{\theta^2}e^{-x^2/(2\theta^2)}\,dx = \theta\sqrt{2}\int_0^{+\infty} 2t^2 e^{-t^2}\,dt = \theta\sqrt{2}\cdot\frac{\sqrt{\pi}}{2} = \theta\sqrt{\frac{\pi}{2}}.$$
Đặt $u = \dfrac{x^2}{2\theta^2} \implies x^2 = 2\theta^2 u,\ \dfrac{x\,dx}{\theta^2} = du$:
$$E[X^2] = \int_0^{+\infty} 2\theta^2 u e^{-u}\,du = 2\theta^2\,\Gamma(2) = 2\theta^2.$$

- **2. Kiểm tra θ̂₁ và θ̂₂:**

- Với $\hat{\theta}_1 = \overline{X}$:
$$E[\hat{\theta}_1] = \frac{1}{n}\sum_{i=1}^n E[X_i] = \theta\sqrt{\frac{\pi}{2}} \neq \theta \implies \hat{\theta}_1 \text{ bị chệch cho } \theta.$$
(Muốn không chệch, có thể nhân thêm hằng số hiệu chỉnh $c = \sqrt{\dfrac{2}{\pi}}$ để được $c\hat{\theta}_1$.)  
- Với $\hat{\theta}_2$: đặt $Y = \hat{\theta}_2^2 = \dfrac{1}{2n}\sum_{i=1}^n X_i^2$. Ta có:
$$E[Y] = \frac{1}{2n}\sum_{i=1}^n E[X_i^2] = \frac{1}{2n}\cdot n \cdot 2\theta^2 = \theta^2.$$
Vậy $\hat{\theta}_2^2$ là ước lượng không chệch của $\theta^2$. Tuy nhiên $Y$ là biến ngẫu nhiên dương không suy biến ($D[Y] > 0$) và hàm $g(y) = \sqrt{y}$ lõm chặt trên $(0; +\infty)$, nên theo bất đẳng thức Jensen:
$$E[\hat{\theta}_2] = E[\sqrt{Y}] < \sqrt{E[Y]} = \sqrt{\theta^2} = \theta.$$
(Chính xác hơn, $\dfrac{2nY}{\theta^2} \sim \chi^2(2n)$ nên $E[\hat{\theta}_2] = \dfrac{\theta}{\sqrt{n}}\dfrac{\Gamma(n+1/2)}{\Gamma(n)} < \theta$ với mọi $n$ hữu hạn; tuy nhiên $\hat{\theta}_2$ vẫn là ước lượng vững của $\theta$ khi $n\to\infty$.)

**Đáp số:** Cả $\hat{\theta}_1$ ($E[\hat{\theta}_1] = \theta\sqrt{\pi/2} \neq \theta$) và $\hat{\theta}_2$ ($E[\hat{\theta}_2] < \theta$ do BĐT Jensen) đều **không** là ước lượng không chệch của $\theta$ (chỉ có $\hat{\theta}_2^2$ không chệch cho $\theta^2$).

#### Bài tập 3 – Chương 4 (tr. 255, có gợi ý) — So sánh ước lượng trung bình đều μ̂₁ và ước lượng trọng số μ̂₂

**Đề bài:**

Cho $X_1, \dots, X_n$ là mẫu ngẫu nhiên i.i.d. với $E[X_i]=\mu$, $D[X_i]=\sigma^2<\infty$. Xét hai thống kê:  
$$\hat{\mu}_1 = \frac{1}{n}\sum_{i=1}^n X_i, \qquad \hat{\mu}_2 = \frac{1}{n^2}\sum_{i=1}^n i\,X_i.$$  
1. Chứng minh $\hat{\mu}_1$ là ước lượng vững của $\mu$.   2. Kiểm tra xem $\hat{\mu}_2$ có phải là ước lượng vững của $\mu$ không.

> **Gợi ý:** Chú ý $E[\hat{\mu}_2] = \frac{n(n+1)}{2n^2}\mu \to \frac{\mu}{2} \neq \mu$!

**Lời giải chi tiết:**

- **1. Kiểm tra tính vững của μ̂₁:**

Ta có $E[\hat{\mu}_1] = \dfrac{1}{n}\sum_{i=1}^n \mu = \mu$ (không chệch) và $D[\hat{\mu}_1] = \dfrac{1}{n^2}\sum_{i=1}^n \sigma^2 = \dfrac{\sigma^2}{n}$.  
Theo bất đẳng thức Chebyshev, với mọi $\varepsilon > 0$:
$$P(|\hat{\mu}_1 - \mu| \ge \varepsilon) \le \frac{D[\hat{\mu}_1]}{\varepsilon^2} = \frac{\sigma^2}{n\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Vậy $\hat{\mu}_1 \xrightarrow{P} \mu$, tức $\hat{\mu}_1$ là ước lượng **vững** của $\mu$.

- **2. Kiểm tra μ̂₂:**

Tính kỳ vọng: $E[\hat{\mu}_2] = \dfrac{1}{n^2}\sum_{i=1}^n i\mu = \dfrac{n(n+1)}{2n^2}\mu = \dfrac{n+1}{2n}\mu \xrightarrow{n\to\infty} \dfrac{\mu}{2}$.  
Tính phương sai: $D[\hat{\mu}_2] = \dfrac{1}{n^4}\sum_{i=1}^n i^2\sigma^2 = \dfrac{n(n+1)(2n+1)}{6n^4}\sigma^2 \xrightarrow{n\to\infty} 0$.  
Theo Chebyshev quanh $E[\hat{\mu}_2]$, ta suy ra $\hat{\mu}_2 \xrightarrow{P} \dfrac{\mu}{2} \neq \mu$ (khi $\mu \neq 0$).  
Vậy $\hat{\mu}_2$ **vừa chệch vừa không vững** cho $\mu$ (chỉ vô tình đúng nếu $\mu = 0$).

**Đáp số:** 1) $\hat{\mu}_1$ không chệch và vững;   2) $\hat{\mu}_2 \xrightarrow{P} \mu/2$ nên KHÔNG phải ước lượng vững của $\mu$ (trừ khi $\mu=0$).

#### Bài tập 4 – Chương 4 (tr. 256–257, có gợi ý) — So sánh tính vững của trung bình mẫu đầy đủ θ̂₁ và bỏ phần tử đầu θ̂₂

**Đề bài:**

Cho $X$ là biến ngẫu nhiên có hàm mật độ:  
$$f(x;\theta) = \frac{1}{\theta}e^{-x/\theta}, \qquad x > 0,\ \theta > 0.$$  
Lấy mẫu ngẫu nhiên $X_1, X_2, \dots, X_n$ độc lập từ $X$ ($n \ge 2$). Xét hai thống kê:  
$$\hat{\theta}_1 = \overline{X} = \frac{1}{n}\sum_{i=1}^n X_i, \qquad \hat{\theta}_2 = \frac{1}{n-1}\sum_{i=2}^n X_i.$$  
1. Chứng minh $\hat{\theta}_1$ là ước lượng vững của $\theta$.  
2. So sánh tính vững của $\hat{\theta}_1$ và $\hat{\theta}_2$. (Bỏ đi phần tử đầu tiên trong mẫu có ảnh hưởng đến tính vững không?)

> **Gợi ý:** Phân phối mũ $\text{Exp}(\theta)$ có $E[X_i] = \theta$ và $D[X_i] = \theta^2$. Áp dụng bất đẳng thức Chebyshev cho cả hai thống kê.

**Lời giải chi tiết:**

- **1. Chứng minh θ̂₁ là ước lượng vững của θ:**

Do $X_i \sim \text{Exp}(\theta)$ độc lập nên $E[X_i] = \theta$ và $D[X_i] = \theta^2$.  
- Kỳ vọng: $E[\hat{\theta}_1] = \dfrac{1}{n}\sum_{i=1}^n E[X_i] = \theta \implies \hat{\theta}_1$ không chệch.  
- Phương sai: $D[\hat{\theta}_1] = \dfrac{1}{n^2}\sum_{i=1}^n D[X_i] = \dfrac{n\theta^2}{n^2} = \dfrac{\theta^2}{n}$.  
Áp dụng bất đẳng thức Chebyshev, với mọi $\varepsilon > 0$:
$$P(|\hat{\theta}_1 - \theta| \ge \varepsilon) = P(|\hat{\theta}_1 - E[\hat{\theta}_1]| \ge \varepsilon) \le \frac{D[\hat{\theta}_1]}{\varepsilon^2} = \frac{\theta^2}{n\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Vậy $\hat{\theta}_1 \xrightarrow{P} \theta$, tức $\hat{\theta}_1$ là ước lượng **vững** của $\theta$.

- **2. Kiểm tra và so sánh tính vững của θ̂₂:**

- Kỳ vọng: $E[\hat{\theta}_2] = \dfrac{1}{n-1}\sum_{i=2}^n E[X_i] = \dfrac{(n-1)\theta}{n-1} = \theta \implies \hat{\theta}_2$ cũng không chệch.  
- Phương sai: $D[\hat{\theta}_2] = \dfrac{1}{(n-1)^2}\sum_{i=2}^n D[X_i] = \dfrac{(n-1)\theta^2}{(n-1)^2} = \dfrac{\theta^2}{n-1}$.  
Theo bất đẳng thức Chebyshev, với mọi $\varepsilon > 0$:
$$P(|\hat{\theta}_2 - \theta| \ge \varepsilon) \le \frac{D[\hat{\theta}_2]}{\varepsilon^2} = \frac{\theta^2}{(n-1)\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Vậy $\hat{\theta}_2$ **cũng là ước lượng vững** của $\theta$: bỏ đi $1$ phần tử đầu tiên không làm mất tính vững.  
**So sánh:** Với mọi $n \ge 2$, ta có $D[\hat{\theta}_1] = \dfrac{\theta^2}{n} < \dfrac{\theta^2}{n-1} = D[\hat{\theta}_2]$, nên $\hat{\theta}_1$ có phương sai nhỏ hơn (hiệu quả hơn và hội tụ nhanh hơn $\hat{\theta}_2$, dù tỷ số $\dfrac{D[\hat{\theta}_1]}{D[\hat{\theta}_2]} = \dfrac{n-1}{n} \to 1$ khi $n \to \infty$).

**Đáp số:** 1) $\hat{\theta}_1$ không chệch và vững ($D[\hat{\theta}_1] = \dfrac{\theta^2}{n} \to 0$); 2) $\hat{\theta}_2$ vẫn là ước lượng vững ($D[\hat{\theta}_2] = \dfrac{\theta^2}{n-1} \to 0$), bỏ $1$ phần tử không làm mất tính vững nhưng làm phương sai lớn hơn ($\hat{\theta}_1$ hiệu quả hơn $\hat{\theta}_2$).

#### Bài tập 5 – Chương 4 (tr. 260–261, có gợi ý) — Kiểm tra tính hiệu quả (cận Cramér–Rao) cho ước lượng kỳ vọng phân phối mũ

**Đề bài:**

Cho biến ngẫu nhiên $X$ có hàm mật độ:  
$$f(x;\theta) = \frac{1}{\theta}e^{-x/\theta}, \qquad x > 0,\ \theta > 0.$$  
Lấy mẫu ngẫu nhiên $X_1, X_2, \dots, X_n$ độc lập từ $X$. Xét ước lượng $\hat{\theta} = \overline{X} = \dfrac{1}{n}\sum_{i=1}^n X_i$.  
1. Chứng minh rằng $\hat{\theta}$ là ước lượng không chệch của $\theta$.  
2. Tính phương sai $D[\hat{\theta}]$ và lượng thông tin Fisher $J_n(\theta)$.  
3. Kiểm tra xem $\hat{\theta}$ có phải là ước lượng hiệu quả đối với $\theta$ hay không.

> **Gợi ý:** Với $X \sim \text{Exp}(\theta)$, ta có $E[X] = \theta$, $D[X] = \theta^2$ và $\ln f(x;\theta) = -\ln\theta - \dfrac{x}{\theta}$.

**Lời giải chi tiết:**

- **1. Kiểm tra tính không chệch:**

Do $X_1, \dots, X_n$ i.i.d. với $E[X_i] = \theta$:
$$E[\hat{\theta}] = E\!\left[\frac{1}{n}\sum_{i=1}^n X_i\right] = \frac{1}{n}\sum_{i=1}^n E[X_i] = \frac{n\theta}{n} = \theta.$$
Vậy $\hat{\theta}$ là ước lượng không chệch của $\theta$.

- **2. Tính phương sai D[θ̂] và thông tin Fisher J_n(θ):**

- Phương sai của $\hat{\theta}$:
$$D[\hat{\theta}] = \frac{1}{n^2}\sum_{i=1}^n D[X_i] = \frac{n\theta^2}{n^2} = \frac{\theta^2}{n}.$$
- Lượng thông tin Fisher: ta có $\ln f(x;\theta) = -\ln\theta - \dfrac{x}{\theta}$, suy ra:
$$\frac{\partial \ln f(x;\theta)}{\partial \theta} = -\frac{1}{\theta} + \frac{x}{\theta^2} = \frac{x - \theta}{\theta^2}.$$
Thông tin Fisher cho $1$ quan sát:
$$J_1(\theta) = E\!\left[\left(\frac{\partial \ln f(X;\theta)}{\partial \theta}\right)^2\right] = E\!\left[\frac{(X-\theta)^2}{\theta^4}\right] = \frac{D[X]}{\theta^4} = \frac{\theta^2}{\theta^4} = \frac{1}{\theta^2}.$$
Với $n$ quan sát độc lập: $J_n(\theta) = n J_1(\theta) = \dfrac{n}{\theta^2}$.

- **3. Kết luận về tính hiệu quả:**

Cận dưới Cramér–Rao bằng $\dfrac{1}{J_n(\theta)} = \dfrac{\theta^2}{n}$.  
Vì $\hat{\theta}$ là ước lượng không chệch và đạt đúng cận dưới Cramér–Rao:
$$D[\hat{\theta}] = \frac{\theta^2}{n} = \frac{1}{J_n(\theta)},$$
nên $\hat{\theta}$ **là ước lượng hiệu quả** đối với $\theta$.

**Đáp số:** 1) $E[\hat{\theta}] = \theta$ (không chệch); 2) $D[\hat{\theta}] = \dfrac{\theta^2}{n}$, $J_n(\theta) = \dfrac{n}{\theta^2}$; 3) $D[\hat{\theta}] = \dfrac{1}{J_n(\theta)}$ nên $\hat{\theta}$ là ước lượng **hiệu quả**.

#### Bài tập 6 – Chương 4 (tr. 261–262, có gợi ý) — So sánh hiệu quả của T₁ và T₂ khi ước lượng σ² trong N(μ, σ²) với μ đã biết

**Đề bài:**

Cho biến ngẫu nhiên $X \sim N(\mu, \sigma^2)$ với $\mu$ đã biết và $\sigma^2$ chưa biết. Mẫu ngẫu nhiên $X_1, \dots, X_n$ được lấy độc lập từ $X$. Xét hai thống kê:  
$$T_1 = \frac{1}{n}\sum_{i=1}^n (X_i - \mu)^2, \qquad T_2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \overline{X})^2.$$  
1. Chứng minh $T_2$ là ước lượng không chệch của $\sigma^2$.  
2. Tính phương sai $D[T_1]$ và $D[T_2]$.  
3. Tính lượng thông tin Fisher $J_n(\sigma^2)$ cho mô hình chuẩn khi $\mu$ biết.  
4. So sánh $D[T_2]$ với $\dfrac{1}{J_n(\sigma^2)}$. Ước lượng nào hiệu quả hơn?

> **Gợi ý:** Sử dụng $E[(X_i-\mu)^2] = \sigma^2$, $D[(X_i-\mu)^2] = 2\sigma^4$ và $\dfrac{(n-1)T_2}{\sigma^2} \sim \chi^2(n-1)$ có phương sai $2(n-1)$.

**Lời giải chi tiết:**

- **1. Chứng minh T₂ không chệch cho σ²:**

Dùng hằng đẳng thức $\sum_{i=1}^n (X_i - \overline{X})^2 = \sum_{i=1}^n (X_i - \mu)^2 - n(\overline{X} - \mu)^2$.  
Vì $E[(X_i-\mu)^2] = \sigma^2$ và $E[(\overline{X}-\mu)^2] = D[\overline{X}] = \dfrac{\sigma^2}{n}$, ta có:
$$E\!\left[\sum_{i=1}^n (X_i - \overline{X})^2\right] = n\sigma^2 - n\cdot\frac{\sigma^2}{n} = (n-1)\sigma^2 \implies E[T_2] = \sigma^2.$$
(Lưu ý $T_1$ cũng không chệch vì $E[T_1] = \dfrac{1}{n}\cdot n\sigma^2 = \sigma^2$.)

- **2. Tính phương sai D[T₁] và D[T₂]:**

- Vì $\dfrac{X_i-\mu}{\sigma} \sim N(0,1)$ nên $\dfrac{(X_i-\mu)^2}{\sigma^2} \sim \chi^2(1)$ có phương sai bằng $2$, suy ra $D[(X_i-\mu)^2] = 2\sigma^4$. Do các $X_i$ độc lập:
$$D[T_1] = \frac{1}{n^2}\sum_{i=1}^n D[(X_i-\mu)^2] = \frac{n \cdot 2\sigma^4}{n^2} = \frac{2\sigma^4}{n}.$$
- Với $T_2$: theo tính chất mẫu chuẩn, $\dfrac{(n-1)T_2}{\sigma^2} \sim \chi^2(n-1)$ có phương sai $2(n-1)$. Do đó:
$$D\!\left[\frac{(n-1)T_2}{\sigma^2}\right] = \frac{(n-1)^2}{\sigma^4}D[T_2] = 2(n-1) \implies D[T_2] = \frac{2\sigma^4}{n-1}.$$

- **3. Thông tin Fisher J_n(σ²) và 4. So sánh hiệu quả:**

Đặt $\theta = \sigma^2$. Khi $\mu$ đã biết, log-hàm mật độ là $\ln f(x;\theta) = -\dfrac{1}{2}\ln(2\pi\theta) - \dfrac{(x-\mu)^2}{2\theta}$.  
Đạo hàm theo $\theta = \sigma^2$:
$$\frac{\partial \ln f(x;\sigma^2)}{\partial \sigma^2} = -\frac{1}{2\sigma^2} + \frac{(x-\mu)^2}{2\sigma^4} = \frac{(x-\mu)^2 - \sigma^2}{2\sigma^4}.$$
Thông tin Fisher cho $1$ quan sát và $n$ quan sát:
$$J_1(\sigma^2) = E\!\left[\left(\frac{(X-\mu)^2 - \sigma^2}{2\sigma^4}\right)^2\right] = \frac{D[(X-\mu)^2]}{4\sigma^8} = \frac{2\sigma^4}{4\sigma^8} = \frac{1}{2\sigma^4} \implies J_n(\sigma^2) = \frac{n}{2\sigma^4}.$$
Suy ra cận dưới Cramér–Rao là $\dfrac{1}{J_n(\sigma^2)} = \dfrac{2\sigma^4}{n}$.  
**So sánh:** $D[T_1] = \dfrac{2\sigma^4}{n} = \dfrac{1}{J_n(\sigma^2)}$, còn $D[T_2] = \dfrac{2\sigma^4}{n-1} > \dfrac{2\sigma^4}{n} = \dfrac{1}{J_n(\sigma^2)}$.  
Vậy khi $\mu$ đã biết, $T_1$ đạt cận Cramér–Rao nên **hiệu quả hơn $T_2$** (do $T_1$ khai thác đúng giá trị $\mu$ đã biết).

**Đáp số:** 1) $E[T_2] = \sigma^2$; 2) $D[T_1] = \dfrac{2\sigma^4}{n}$, $D[T_2] = \dfrac{2\sigma^4}{n-1}$; 3) $J_n(\sigma^2) = \dfrac{n}{2\sigma^4}$; 4) $D[T_2] > \dfrac{1}{J_n(\sigma^2)} = D[T_1]$, nên $T_1$ hiệu quả hơn (đạt cận Cramér–Rao).

#### Bài tập 7 – Chương 4 (tr. 265, có gợi ý) — Tìm ước lượng hợp lý cực đại (MLE) cho phân phối Bernoulli(p)

**Đề bài:**

Giả sử $X_1, \dots, X_n$ là mẫu i.i.d. từ $\text{Bernoulli}(p)$.  
1. Tìm ước lượng hợp lý cực đại (MLE) của $p$.  
2. Kiểm tra tính không chệch của MLE và tính phương sai của nó.  
3. Chứng minh tính xấp xỉ chuẩn $\hat{p} \xrightarrow{d} N\!\left(p,\ \dfrac{p(1-p)}{n}\right)$.

> **Gợi ý:** Hàm hợp lý $L(p) = p^{\sum x_i}(1-p)^{n-\sum x_i}$, lấy $\ln L(p)$ rồi đạo hàm theo $p$.

**Lời giải chi tiết:**

- **1. Tìm MLE p̂:**

Hàm hợp lý: $L(p) = \prod_{i=1}^n p^{x_i}(1-p)^{1-x_i} = p^k (1-p)^{n-k}$ với $k = \sum_{i=1}^n x_i$.  
Log-hợp lý: $\ell(p) = k\ln p + (n-k)\ln(1-p)$.  
Giải $\ell'(p) = \dfrac{k}{p} - \dfrac{n-k}{1-p} = 0 \iff k(1-p) = (n-k)p \iff \hat{p} = \dfrac{k}{n} = \overline{X}$ (kiểm tra $\ell''(\hat{p}) < 0$ nên là cực đại).

- **2. Không chệch, Phương sai & 3. Xấp xỉ chuẩn:**

2. Vì $E[X_i]=p$ và $D[X_i]=p(1-p)$ nên $E[\hat{p}] = E[\overline{X}] = p$ (không chệch) và $D[\hat{p}] = \dfrac{p(1-p)}{n}$.  
3. Áp dụng Định lý giới hạn trung tâm cho dãy i.i.d. $X_i$: $\dfrac{\hat{p} - p}{\sqrt{p(1-p)/n}} \xrightarrow{d} N(0,1)$, nên $\hat{p}$ xấp xỉ $N\!\left(p, \dfrac{p(1-p)}{n}\right)$ khi $n$ lớn.

**Đáp số:** 1) $\hat{p}_{\text{MLE}} = \overline{X} = \dfrac{1}{n}\sum X_i$;   2) Không chệch, $D[\hat{p}] = \dfrac{p(1-p)}{n}$.

#### Bài tập 8 – Chương 4 (tr. 265, có gợi ý) — Tìm MLE, phương sai và tính xấp xỉ chuẩn cho phân phối Bernoulli(p)

**Đề bài:**

Giả sử $X_1, \dots, X_n$ là mẫu i.i.d. (độc lập cùng phân phối) từ phân phối $\text{Bernoulli}(p)$ (hoặc coi $X = \sum_{i=1}^n X_i \sim \text{Bin}(n, p)$).  
1. Tìm ước lượng hợp lý cực đại (MLE) của tham số $p$.  
2. Kiểm tra tính không chệch của MLE và tính phương sai của nó.  
3. Chứng minh tính xấp xỉ chuẩn (asymptotic normality) của MLE: $\hat{p} \xrightarrow{D} N\!\left(p,\ \dfrac{p(1-p)}{n}\right)$.

> **Gợi ý:** Viết hàm hợp lý $L(p) = \prod_{i=1}^n p^{x_i}(1-p)^{1-x_i}$, lấy log thành $\ell(p)$ rồi giải $\ell'(p) = 0$.

**Lời giải chi tiết:**

- **1. Tìm ước lượng hợp lý cực đại (MLE) của p:**

Đặt $k = \sum_{i=1}^n x_i$. Hàm hợp lý của mẫu $X_1, \dots, X_n$ là:
$$L(p) = \prod_{i=1}^n p^{x_i}(1-p)^{1-x_i} = p^k (1-p)^{n-k}, \qquad p \in (0; 1).$$
Lấy logarit tự nhiên: $\ell(p) = \ln L(p) = k\ln p + (n-k)\ln(1-p)$.  
Đạo hàm theo $p$:
$$\ell'(p) = \frac{k}{p} - \frac{n-k}{1-p} = 0 \iff k(1-p) = (n-k)p \iff \hat{p} = \frac{k}{n} = \overline{X}.$$
Ta có $\ell''(p) = -\dfrac{k}{p^2} - \dfrac{n-k}{(1-p)^2} < 0$, nên $\hat{p}_{\text{MLE}} = \overline{X}$ là điểm cực đại duy nhất.

- **2. Tính không chệch và phương sai của p̂:**

Với $X_i \sim \text{Bernoulli}(p)$, ta có $E[X_i] = p$ và $D[X_i] = p(1-p)$.  
- Kỳ vọng: $E[\hat{p}] = \dfrac{1}{n}\sum_{i=1}^n E[X_i] = \dfrac{np}{n} = p \implies \hat{p}$ **không chệch**.  
- Phương sai: $D[\hat{p}] = \dfrac{1}{n^2}\sum_{i=1}^n D[X_i] = \dfrac{np(1-p)}{n^2} = \dfrac{p(1-p)}{n}$.

- **3. Chứng minh tính xấp xỉ chuẩn:**

Áp dụng Định lý giới hạn trung tâm (CLT) cho dãy biến ngẫu nhiên độc lập cùng phân phối $X_1, \dots, X_n$ có kỳ vọng $p$ và phương sai hữu hạn $p(1-p) > 0$:
$$\frac{\hat{p} - p}{\sqrt{p(1-p)/n}} = \frac{\overline{X} - p}{\sqrt{D[X_1]/n}} \xrightarrow{D} N(0, 1) \qquad (n \to \infty).$$
Do đó khi $n$ lớn, $\hat{p}$ có phân phối tiệm cận chuẩn $N\!\left(p,\ \dfrac{p(1-p)}{n}\right)$ (cũng phù hợp với thông tin Fisher $J_n(p) = \dfrac{n}{p(1-p)} \implies \dfrac{1}{J_n(p)} = \dfrac{p(1-p)}{n}$).

**Đáp số:** 1) $\hat{p}_{\text{MLE}} = \overline{X} = \dfrac{1}{n}\sum_{i=1}^n X_i$; 2) Không chệch ($E[\hat{p}] = p$), $D[\hat{p}] = \dfrac{p(1-p)}{n}$; 3) Theo CLT, $\dfrac{\hat{p}-p}{\sqrt{p(1-p)/n}} \xrightarrow{D} N(0,1)$, tức $\hat{p}$ xấp xỉ $N\!\left(p, \dfrac{p(1-p)}{n}\right)$.

### Dạng 4.3: Khoảng tin cậy cho kỳ vọng μ (Hai phía, Một phía & Cỡ mẫu) (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Yêu cầu tìm khoảng tin cậy (hai phía hoặc tối đa/tối thiểu) cho giá trị trung bình μ, hoặc tìm kích thước mẫu cần thiết để đạt độ chính xác ε_0.
- **Lưu ý bẫy hay sai:** ⚠️ Bẫy 'kiểm tra thêm bao nhiêu chai nữa' (Bài tập 13c): tính tổng cỡ mẫu cần thiết n_tổng rồi PHẢI TRỪ ĐI số mẫu n đã lấy ban đầu (n_thêm = n_tổng - n_cũ)! | ⚠️ Bẫy KTC một phía: ở độ tin cậy 99% một phía, tra u_{0,01} = 2,33 (KHÔNG phải u_{0,005} = 2,58!).

#### Bài tập 11 – Chương 4 (tr. 293, có gợi ý) — KTC 95% cho phương sai σ² và độ lệch chuẩn σ (chưa biết μ)

**Đề bài:**

Một nhóm sinh viên đo thời gian (giây) hoàn thành một thao tác máy tính, kết quả:  
$$12{,}1;\ 11{,}9;\ 12{,}4;\ 11{,}8;\ 12{,}0;\ 12{,}3;\ 11{,}7;\ 12{,}2;\ 12{,}0;\ 11{,}9.$$  
1. Tính trung bình mẫu $\overline{x}$ và phương sai mẫu $s^2$.  
2. Dựng khoảng tin cậy $95\%$ cho phương sai $\sigma^2$ (giả sử dữ liệu chuẩn).  
3. Từ đó, xác định khoảng tin cậy $95\%$ cho độ lệch chuẩn $\sigma$.

> **Gợi ý:** Vì $\mu$ chưa biết nên bậc tự do là $\nu = n - 1 = 9$. Tra Bảng 5 được $\chi^2(9;\ 0{,}025) \approx 19{,}0228$ và $\chi^2(9;\ 0{,}975) \approx 2{,}7004$.

**Lời giải chi tiết:**

- **1. Tính trung bình mẫu x̄ và phương sai mẫu hiệu chỉnh s²:**

Với $n = 10$:  
- Tổng mẫu: $\sum_{i=1}^{10} x_i = 12{,}1 + 11{,}9 + 12{,}4 + 11{,}8 + 12{,}0 + 12{,}3 + 11{,}7 + 12{,}2 + 12{,}0 + 11{,}9 = 120{,}3$.  
- Trung bình mẫu: $\overline{x} = \dfrac{120{,}3}{10} = 12{,}03$ giây.  
- Tổng bình phương độ lệch:
$$\sum_{i=1}^{10} (x_i - 12{,}03)^2 = 0{,}07^2 + (-0{,}13)^2 + 0{,}37^2 + (-0{,}23)^2 + (-0{,}03)^2 + 0{,}27^2 + (-0{,}33)^2 + 0{,}17^2 + (-0{,}03)^2 + (-0{,}13)^2 = 0{,}441.$$
- Phương sai mẫu hiệu chỉnh: $s^2 = \dfrac{0{,}441}{10 - 1} = \dfrac{0{,}441}{9} = 0{,}049\text{ giây}^2$ ($s \approx 0{,}2214$ giây).

- **2. KTC 95% cho σ² và 3. KTC 95% cho σ:**

Do $\mu$ chưa biết, $\dfrac{(n-1)s^2}{\sigma^2} \sim \chi^2(9)$. Với $1-\alpha = 0{,}95$, tra Bảng 5 (đuôi phải):
$$\chi^2(9;\ 0{,}025) \approx 19{,}0228 \text{ (giá trị lớn)}, \qquad \chi^2(9;\ 0{,}975) \approx 2{,}7004 \text{ (giá trị nhỏ)}.$$
- KTC $95\%$ cho phương sai $\sigma^2$ (cận dưới chia $\chi^2$ lớn, cận trên chia $\chi^2$ nhỏ):
$$\sigma^2 \in \left(\frac{0{,}441}{19{,}0228};\ \frac{0{,}441}{2{,}7004}\right) \approx (0{,}02318;\ 0{,}16331)\text{ giây}^2.$$
- KTC $95\%$ cho độ lệch chuẩn $\sigma$ (lấy căn bậc hai hai đầu mút):
$$\sigma \in \left(\sqrt{0{,}02318};\ \sqrt{0{,}16331}\right) \approx (0{,}1523;\ 0{,}4041)\text{ giây}.$$

**Đáp số:** 1) $\overline{x} = 12{,}03$, $s^2 = 0{,}049$; 2) $\sigma^2 \in (0{,}02318;\ 0{,}16331)$; 3) $\sigma \in (0{,}1523;\ 0{,}4041)\text{ giây}$.

#### Bài tập 13 – Chương 4 (tr. 293–294) — Hàm lượng đường nước giải khát (KTC 2 phía, 1 phía & Số mẫu cần thêm)

**Đề bài:**

Một công ty muốn ước lượng hàm lượng đường (gam) trong mỗi chai nước giải khát. Biết độ lệch chuẩn dân số $\sigma = 1{,}5\text{ g}$. Mẫu ngẫu nhiên $n = 60$ chai có trung bình mẫu $\overline{x} = 10{,}2\text{ g}$.  
a) Với độ tin cậy $99\%$, tìm khoảng tin cậy cho hàm lượng đường trung bình.  
b) Cũng với độ tin cậy $99\%$, ước lượng giới hạn dưới (hàm lượng trung bình tối thiểu).  
c) Nếu muốn ước lượng với độ chính xác $0{,}4\text{ g}$ ở mức tin cậy $99\%$, cần kiểm tra **thêm** bao nhiêu chai nữa?

> **Gợi ý:** Chú ý độ tin cậy $99\%$: hai phía dùng $u_{0{,}005} = 2{,}58$, một phía dùng $u_{0{,}01} = 2{,}33$. Câu c) hỏi 'thêm bao nhiêu chai'!

**Lời giải chi tiết:**

- **a) KTC hai phía 99% & b) KTC một phía giới hạn dưới 99%:**

a) Với $\sigma = 1{,}5$, $n=60$, $1-\alpha = 0{,}99 \implies u_{0{,}005} = 2{,}58$ (chính xác $2{,}5758$):
$$\varepsilon = 2{,}58 \cdot \frac{1{,}5}{\sqrt{60}} \approx 0{,}4996 \implies \mu \in (9{,}7004;\ 10{,}6996)\text{ g}.$$
b) Giới hạn dưới một phía mức $99\%$ dùng $u_{0{,}01} = 2{,}33$:
$$\mu > \overline{x} - u_{0{,}01}\frac{\sigma}{\sqrt{n}} = 10{,}2 - 2{,}33\cdot\frac{1{,}5}{\sqrt{60}} \approx 10{,}2 - 0{,}4512 = 9{,}7488\text{ g}.$$

- **c) Số chai cần kiểm tra thêm:**

Để bán kính sai số $\varepsilon \le 0{,}4$ ở độ tin cậy $99\%$ hai phía ($u_{0{,}005} = 2{,}58$):
$$n \ge \left(\frac{u_{0{,}005}\cdot\sigma}{\varepsilon_0}\right)^2 = \left(\frac{2{,}58 \cdot 1{,}5}{0{,}4}\right)^2 = (9{,}675)^2 \approx 93{,}61 \implies n_{\text{tổng}} = 94\text{ chai}.$$
Đã kiểm tra $60$ chai nên cần kiểm tra thêm: $94 - 60 = 34$ chai nữa.

**Đáp số:** a) $(9{,}7004;\ 10{,}6996)\text{ g}$;   b) $\mu > 9{,}7488\text{ g}$;   c) Cần kiểm tra thêm $34$ chai.

#### Bài tập 18 – Chương 4 (tr. 295–296, có hướng dẫn) — Ước lượng mức tiêu thụ điện năng trong một năm của 4.000 hộ dân cư

**Đề bài:**

Khảo sát lượng điện tiêu thụ hàng tháng (kWh/tháng) của $n = 400$ hộ gia đình:  

| Mức tiêu thụ (kWh/tháng) | 50–100 | 100–150 | 150–200 | 200–250 | 250–300 | 300–350 | 350–400 | 400–450 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Số hộ $n_i$ | 12 | 40 | 85 | 130 | 75 | 32 | 18 | 8 |

Giả sử khu dân cư có tổng cộng $N = 4\,000$ hộ.  
a) Hãy ước lượng mức tiêu thụ điện trung bình trong một năm (kWh/năm) của toàn khu dân cư với độ tin cậy $95\%$.  
b) Nếu muốn ước lượng mức tiêu thụ điện trung bình của mỗi hộ trong tháng với độ tin cậy $99\%$ và độ chính xác là $480\text{ kWh/tháng}$, thì cần khảo sát thêm bao nhiêu hộ?

> **Gợi ý:** Trung điểm các lớp là $75, 125, 175, 225, 275, 325, 375, 425$. Để đổi sang năm cho toàn khu dân cư: nhân mức tháng với $12$ rồi nhân với $4\,000$ hộ.

**Lời giải chi tiết:**

- **a) Tính đặc trưng mẫu theo tháng và quy đổi ra năm cho toàn khu dân cư:**

Với $n = 400$ và trung điểm $x'_i \in \{75, 125, 175, 225, 275, 325, 375, 425\}$:
$$\sum n_i x'_i = 91\,200 \implies \overline{x} = \frac{91\,200}{400} = 228{,}0\text{ kWh/tháng}.$$
$$\sum n_i (x'_i - \overline{x})^2 = 2\,111\,400 \implies s^2 = \frac{2\,111\,400}{399} \approx 5\,291{,}7293 \implies s \approx 72{,}7443\text{ kWh/tháng}.$$
Vì $n = 400 \ge 30$, với độ tin cậy $95\%$ ($u_{0{,}025} = 1{,}96$):
$$\varepsilon_{\text{tháng}} = 1{,}96 \cdot \frac{72{,}7443}{\sqrt{400}} \approx 7{,}1289\text{ kWh/tháng}.$$
KTC $95\%$ cho mức tiêu thụ trung bình $1$ hộ trong $1$ tháng: $(220{,}8711;\ 235{,}1289)\text{ kWh/tháng}$.  
- Quy đổi sang $1$ năm cho $1$ hộ (nhân $12$): $\mu_{\text{năm, 1 hộ}} \in (2\,650{,}45;\ 2\,821{,}55)\text{ kWh/năm}$ (trung bình điểm $2\,736\text{ kWh/năm}$).  
- Cho toàn khu dân cư $N = 4\,000$ hộ trong $1$ năm (nhân $12 \times 4\,000 = 48\,000$):
$$\text{Tổng điện năng/năm} \in (10\,601\,811;\ 11\,286\,189)\text{ kWh/năm}$$
(tức khoảng $10{,}60$ đến $11{,}29$ triệu kWh/năm; ước lượng điểm $10\,944\,000$ kWh/năm).

- **b) Số hộ cần khảo sát thêm ở độ tin cậy 99%:**

Với độ tin cậy $99\%$ hai phía ($u_{0{,}005} = 2{,}58$) và độ chính xác đề cho $\varepsilon_0 = 480\text{ kWh/tháng}$:
$$n_{\text{cần}} \ge \left(\frac{u_{0{,}005} \cdot s}{\varepsilon_0}\right)^2 = \left(\frac{2{,}58 \times 72{,}7443}{480}\right)^2 \approx (0{,}3910)^2 \approx 0{,}153 \implies n_{\text{cần}} = 1\text{ hộ}.$$
Vì đã khảo sát $400$ hộ ($\gg 1$) nên **không cần khảo sát thêm hộ nào** ($0$ hộ).  
*(Lưu ý tham khảo: nếu đề gốc có lỗi đánh máy và thực chất muốn $\varepsilon_0 = 480\text{ kWh/năm} = 40\text{ kWh/tháng}$ thì $n_{\text{cần}} = 23 \le 400$ vẫn không cần thêm; còn nếu muốn $\varepsilon_0 = 4{,}8\text{ kWh/tháng}$ thì cần $n_{\text{cần}} = 1\,529$, tức phải thêm $1\,129$ hộ.)*

**Đáp số:** a) Trung bình $1$ hộ: $2\,736\text{ kWh/năm}$, KTC $95\%$: $(2\,650{,}45;\ 2\,821{,}55)\text{ kWh/năm}$; toàn khu $4\,000$ hộ: $(10\,601\,811;\ 11\,286\,189)\text{ kWh/năm}$; b) Với $\varepsilon_0 = 480\text{ kWh/tháng}$, $n_{\text{cần}} = 1 < 400$ nên cần thêm $0$ hộ.

#### Bài tập 19 – Chương 4 (tr. 296–297) — Bài toán tổng hợp đầy đủ: Doanh thu 130 ngày (μ, p, cỡ mẫu & σ²)

**Đề bài:**

Thống kê doanh thu hằng ngày (triệu đồng/ngày) của một cửa hàng trong $n = 130$ ngày:  

| Doanh thu | 40–50 | 50–60 | 60–70 | 70–80 | 80–90 | 90–100 | 100–110 | 110–130 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Số ngày $n_i$ | 6 | 12 | 22 | 30 | 28 | 18 | 10 | 4 |

a) Ước lượng doanh thu trung bình và KTC $95\%$ hai phía.  
b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ mức $99\%$.  
c) Muốn độ chính xác không quá $2{,}5$ triệu ở độ tin cậy $95\%$, tính cỡ mẫu cần thiết.  
d) Ngày có doanh thu $\ge 90$ triệu là 'ngày bán chạy'. Tìm KTC $95\%$ cho tỷ lệ ngày bán chạy.  
e) Tìm KTC một phía (trên/thấp hơn) $99\%$ cho tỷ lệ bán chạy, và cỡ mẫu tối thiểu nếu sai số $\le 0{,}04$ (95%).  
f) Tìm KTC $95\%$ cho phương sai $\sigma^2$ khi (i) biết $\mu = 77$, (ii) chưa biết $\mu$.

> **Gợi ý:** Chú ý lớp cuối $110$–$130$ có trung điểm $120$ (không phải $115$!). Số ngày bán chạy ($\ge 90$) là $18+10+4=32$.

**Lời giải chi tiết:**

- **a, b, c) Thống kê mẫu & KTC cho trung bình μ:**

Trung điểm các lớp: $45, 55, 65, 75, 85, 95, 105, 120$. Với $n = 130$:  
$\overline{x} = \dfrac{10\,230}{130} \approx 78{,}6923$ triệu;   $s^2 = \dfrac{37\,727{,}69}{129} \approx 292{,}4627 \implies s \approx 17{,}1015$ triệu.  
- **a) KTC 95% hai phía ($u_{0{,}025}=1{,}96$):** $\varepsilon = 1{,}96\cdot\dfrac{17{,}1015}{\sqrt{130}} \approx 2{,}9399 \implies \mu \in (75{,}7524;\ 81{,}6322)$.  
- **b) KTC 99% một phía ($u_{0{,}01}=2{,}33$):** sai số $2{,}33\cdot\dfrac{17{,}1015}{\sqrt{130}} \approx 3{,}4949$.  
  + Chặn trên (bên trái): $(-\infty;\ 82{,}1872)$;   + Chặn dưới (bên phải): $(75{,}1974;\ +\infty)$.  
- **c) Cỡ mẫu ($\varepsilon_0 = 2{,}5$, 95%):** $n \ge \left(\dfrac{1{,}96\cdot 17{,}1015}{2{,}5}\right)^2 \approx 179{,}76 \implies n = 180$ ngày.

- **d, e) KTC & Cỡ mẫu cho tỷ lệ ngày bán chạy p:**

Số ngày bán chạy ($\ge 90$): $k = 18+10+4 = 32 \implies f = \dfrac{32}{130} \approx 0{,}2462$.  
- **d) KTC 95% hai phía:** $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}2462(1-0{,}2462)}{130}} \approx 0{,}0741 \implies p \in (0{,}1721;\ 0{,}3202)$.  
- **e) KTC 99% cận trên ($u_{0{,}01}=2{,}33$):** $p < 0{,}2462 + 2{,}33\sqrt{\dfrac{0{,}2462\cdot 0{,}7538}{130}} \approx 0{,}3342$.  
  Cỡ mẫu để sai số tỷ lệ $\le 0{,}04$ (95%): $n \ge \left(\dfrac{1{,}96}{0{,}04}\right)^2 0{,}2462(1-0{,}2462) \approx 445{,}65 \implies n = 446$ ngày.

- **f) KTC 95% cho phương sai σ² (dùng bảng χ²):**

- **(i) Biết $\mu = 77$:** $\sum n_i(x'_i - 77)^2 = 38\,100$, bậc tự do $\nu = 130$.  
Tra phân vị $\chi^2$: $\chi^2_{\text{trên}}(130; 0{,}025) \approx 163{,}453$, $\chi^2_{\text{dưới}}(130; 0{,}975) \approx 100{,}331$.  
KTC $95\%$: $\sigma^2 \in \left(\dfrac{38\,100}{163{,}453};\ \dfrac{38\,100}{100{,}331}\right) \approx (233{,}09;\ 379{,}74)$.  
- **(ii) Chưa biết $\mu$:** $(n-1)s^2 = 37\,727{,}69$, bậc tự do $\nu = 129$.  
Tra $\chi^2_{\text{trên}}(129; 0{,}025) \approx 162{,}331$, $\chi^2_{\text{dưới}}(129; 0{,}975) \approx 99{,}453$.  
KTC $95\%$: $\sigma^2 \in (232{,}41;\ 379{,}35)$.

**Đáp số:** a) $(75{,}75;\ 81{,}63)$; b) $(-\infty;\ 82{,}19)$ & $(75{,}20;\ +\infty)$; c) $180$; d) $(0{,}1721;\ 0{,}3202)$; e) $p<0{,}3342$, $n=446$; f) $(233{,}09;\ 379{,}74)$ và $(232{,}41;\ 379{,}35)$.

#### Bài tập 20 – Chương 4 (tr. 297–298) — Doanh thu 130 ngày của cửa hàng tiện lợi (KTC 2 phía, 1 phía, cỡ mẫu và σ²)

**Đề bài:**

Thống kê doanh thu hằng ngày (triệu đồng/ngày) của một cửa hàng tiện lợi trong $n = 130$ ngày:  

| Doanh thu $x_i$ | 40–50 | 50–60 | 60–70 | 70–80 | 80–90 | 90–100 | 100–110 | 110–130 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Số ngày $n_i$ | 6 | 12 | 22 | 30 | 28 | 18 | 10 | 4 |

a) Ước lượng doanh thu trung bình mỗi ngày và tìm KTC $95\%$ hai phía.  
b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ với mức tin cậy $99\%$.  
c) Muốn độ chính xác không quá $2{,}5$ triệu đồng (tin cậy $95\%$), tính kích thước mẫu cần thiết.  
d) Ngày có doanh thu $\ge 90$ triệu là "ngày bán chạy". Tìm KTC đối xứng $95\%$ cho tỷ lệ ngày bán chạy.  
e) Xây dựng KTC một phía (thấp hơn) $99\%$ cho tỷ lệ ngày bán chạy; nếu sai số tỷ lệ $\le 0{,}04$ (tin cậy $95\%$) cần tối thiểu bao nhiêu ngày?  
f) Giả sử doanh thu $X \sim N(\mu, \sigma^2)$. Ước lượng $\sigma^2$ và tìm KTC $95\%$ cho $\sigma^2$ khi: (i) biết $\mu = 77$; (ii) chưa biết $\mu$.

> **Gợi ý:** Chú ý lớp cuối $110$–$130$ có trung điểm $120$. Số ngày bán chạy ($\ge 90$) là $18 + 10 + 4 = 32$.

**Lời giải chi tiết:**

- **a, b, c) Đặc trưng mẫu, KTC và cỡ mẫu cho trung bình μ:**

Trung điểm các lớp: $45, 55, 65, 75, 85, 95, 105, 120$ với $n = 130$:  
$\sum n_i x'_i = 10\,230 \implies \overline{x} = \dfrac{10\,230}{130} \approx 78{,}6923$ triệu đồng.  
$\sum n_i (x'_i - \overline{x})^2 \approx 37\,727{,}6923 \implies s^2 = \dfrac{37\,727{,}6923}{129} \approx 292{,}4627 \implies s \approx 17{,}1015$ triệu đồng.  
- **a) KTC $95\%$ hai phía ($u_{0{,}025} = 1{,}96$):** $\varepsilon = 1{,}96\cdot\dfrac{17{,}1015}{\sqrt{130}} \approx 2{,}9398 \implies \mu \in (75{,}7525;\ 81{,}6321)$ triệu.  
- **b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):** sai số $2{,}33\cdot\dfrac{17{,}1015}{\sqrt{130}} \approx 3{,}4948$.  
  Chặn trên: $(-\infty;\ 82{,}1871)$; Chặn dưới: $(75{,}1975;\ +\infty)$.  
- **c) Cỡ mẫu ($\varepsilon_0 = 2{,}5$, $95\%$):** $n \ge \left(\dfrac{1{,}96 \times 17{,}1015}{2{,}5}\right)^2 \approx 179{,}76 \implies n = 180$ ngày.

- **d, e) KTC và cỡ mẫu cho tỷ lệ ngày bán chạy p:**

Số ngày bán chạy ($\ge 90$ triệu): $k = 18 + 10 + 4 = 32 \implies f = \dfrac{32}{130} \approx 0{,}2462$.  
- **d) KTC $95\%$ đối xứng:** $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}2462(1-0{,}2462)}{130}} \approx 0{,}0741 \implies p \in (0{,}1721;\ 0{,}3202)$.  
- **e) KTC một phía (thấp hơn/chặn trên) $99\%$ ($u_{0{,}01} = 2{,}33$):**  
  $p < 0{,}2462 + 2{,}33\sqrt{\dfrac{0{,}2462\cdot 0{,}7538}{130}} \approx 0{,}3342$, tức khoảng $(0;\ 0{,}3342)$ (nếu hiểu theo cận dưới tối thiểu là $(0{,}1581;\ 1)$).  
  Cỡ mẫu để $\varepsilon_p \le 0{,}04$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}04}\right)^2 0{,}2462(1-0{,}2462) \approx 445{,}65 \implies n = 446$ ngày.

- **f) Ước lượng và KTC 95% cho phương sai σ²:**

- **(i) Biết $\mu = 77$:** $\sum n_i(x'_i - 77)^2 = 38\,100$, ước lượng $\hat{\sigma}^2 = \dfrac{38\,100}{130} \approx 293{,}0769$.  
  Với $\nu = 130$: $\chi^2(130;\ 0{,}025) \approx 163{,}453$ (lớn), $\chi^2(130;\ 0{,}975) \approx 100{,}331$ (nhỏ).  
  KTC $95\%$: $\sigma^2 \in \left(\dfrac{38\,100}{163{,}453};\ \dfrac{38\,100}{100{,}331}\right) \approx (233{,}09;\ 379{,}74)$.  
- **(ii) Chưa biết $\mu$:** $(n-1)s^2 = 37\,727{,}6923$, $\nu = 129$, ước lượng $s^2 \approx 292{,}4627$.  
  Với $\chi^2(129;\ 0{,}025) \approx 162{,}331$, $\chi^2(129;\ 0{,}975) \approx 99{,}453$:
  $$\sigma^2 \in \left(\frac{37\,727{,}6923}{162{,}331};\ \frac{37\,727{,}6923}{99{,}453}\right) \approx (232{,}41;\ 379{,}35).$$

**Đáp số:** a) $\overline{x}\approx 78{,}69$, $(75{,}75;\ 81{,}63)$; b) $(-\infty;\ 82{,}19)$ và $(75{,}20;\ +\infty)$; c) $180$ ngày; d) $f\approx 0{,}2462$, $(0{,}1721;\ 0{,}3202)$; e) $p < 0{,}3342$, $n = 446$ ngày; f) $(233{,}09;\ 379{,}74)$ và $(232{,}41;\ 379{,}35)$.

#### Bài tập 21 – Chương 4 (tr. 298–299) — Chi tiêu khách hàng chuỗi cà phê Hà Nội (nội suy ngưỡng 120 nghìn)

**Đề bài:**

Một chuỗi cà phê tại Hà Nội khảo sát mức chi tiêu mỗi khách hàng (nghìn đồng/lượt) với $n = 160$ khách:  

| Chi tiêu $x_i$ | 30–50 | 50–70 | 70–90 | 90–110 | 110–130 | 130–150 | 150–170 | 170–200 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Số khách $n_i$ | 10 | 18 | 30 | 40 | 25 | 20 | 12 | 5 |

a) Ước lượng mức chi tiêu trung bình và xây dựng KTC $95\%$ hai phía.  
b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ mức $99\%$.  
c) Muốn độ chính xác không quá $4$ nghìn đồng (tin cậy $95\%$), tính kích thước mẫu cần thiết.  
d) Khách chi tiêu từ $120$ nghìn đồng trở lên là "khách hàng chi tiêu cao". Ước lượng tỷ lệ và tìm KTC đối xứng $95\%$ cho tỷ lệ này.  
e) Xây dựng KTC một phía (thấp hơn) $99\%$ cho tỷ lệ khách chi tiêu cao; nếu sai số $\le 0{,}03$ (tin cậy $95\%$) cần tối thiểu bao nhiêu khách?  
f) Giả sử chi tiêu $X \sim N(\mu, \sigma^2)$. Ước lượng $\sigma^2$ và tìm KTC $95\%$ cho $\sigma^2$ khi: (i) biết $\mu = 95$; (ii) chưa biết $\mu$.

> **Gợi ý:** Lớp cuối $170$–$200$ có trung điểm $185$. Ngưỡng $120$ nằm chính giữa lớp $110$–$130$ ($25$ khách), nên dùng nội suy tuyến tính đều: $25 \times \dfrac{130-120}{130-110} = 12{,}5$ khách.

**Lời giải chi tiết:**

- **a, b, c) Đặc trưng mẫu, KTC và cỡ mẫu cho chi tiêu trung bình μ:**

Trung điểm các lớp: $40, 60, 80, 100, 120, 140, 160, 185$ với $n = 160$:  
$\sum n_i x'_i = 16\,525 \implies \overline{x} = \dfrac{16\,525}{160} = 103{,}2813$ nghìn đồng.  
$\sum n_i (x'_i - \overline{x})^2 \approx 196\,402{,}3438 \implies s^2 = \dfrac{196\,402{,}3438}{159} \approx 1\,235{,}2349 \implies s \approx 35{,}1459$ nghìn đồng.  
- **a) KTC $95\%$ hai phía ($u_{0{,}025} = 1{,}96$):** $\varepsilon = 1{,}96\cdot\dfrac{35{,}1459}{\sqrt{160}} \approx 5{,}4459 \implies \mu \in (97{,}8353;\ 108{,}7272)$ nghìn đồng.  
- **b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):** sai số $2{,}33\cdot\dfrac{35{,}1459}{\sqrt{160}} \approx 6{,}4740$.  
  Chặn trên: $(-\infty;\ 109{,}7552)$; Chặn dưới: $(96{,}8073;\ +\infty)$.  
- **c) Cỡ mẫu ($\varepsilon_0 = 4$, $95\%$):** $n \ge \left(\dfrac{1{,}96 \times 35{,}1459}{4}\right)^2 \approx 296{,}58 \implies n = 297$ khách hàng.

- **d, e) Nội suy ngưỡng 120 nghìn, KTC và cỡ mẫu cho tỷ lệ p:**

Vì ngưỡng $120$ nằm giữa lớp $110$–$130$ (có $25$ khách), giả sử phân bố đều trong lớp (nội suy tuyến tính):  
Số khách trong lớp $[110; 130)$ có chi tiêu $\ge 120$ là $25 \cdot \dfrac{130 - 120}{130 - 110} = 12{,}5$ khách.  
Tổng số khách chi tiêu cao ($\ge 120$): $k = 12{,}5 + 20 + 12 + 5 = 49{,}5 \implies f = \dfrac{49{,}5}{160} \approx 0{,}3094$ ($30{,}94\%$).  
- **d) KTC $95\%$ đối xứng:** $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}309375(1-0{,}309375)}{160}} \approx 0{,}0716 \implies p \in (0{,}2378;\ 0{,}3810)$.  
- **e) KTC một phía (thấp hơn/chặn trên) $99\%$ ($u_{0{,}01} = 2{,}33$):**  
  $p < 0{,}309375 + 2{,}33\sqrt{\dfrac{0{,}309375\cdot 0{,}690625}{160}} \approx 0{,}3945$, tức $(0;\ 0{,}3945)$ (nếu xét cận dưới tối thiểu là $(0{,}2242;\ 1)$).  
  Cỡ mẫu để $\varepsilon_p \le 0{,}03$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}03}\right)^2 0{,}309375(1-0{,}309375) \approx 912{,}11 \implies n = 913$ khách hàng.

- **f) KTC 95% cho phương sai σ²:**

- **(i) Biết $\mu = 95$:** $\sum n_i(x'_i - 95)^2 = 207\,375$, ước lượng $\hat{\sigma}^2 = \dfrac{207\,375}{160} \approx 1\,296{,}0938$.  
  Với $\nu = 160$: $\chi^2(160;\ 0{,}025) \approx 196{,}915$, $\chi^2(160;\ 0{,}975) \approx 126{,}870$.  
  KTC $95\%$: $\sigma^2 \in \left(\dfrac{207\,375}{196{,}915};\ \dfrac{207\,375}{126{,}870}\right) \approx (1\,053{,}12;\ 1\,634{,}55)$.  
- **(ii) Chưa biết $\mu$:** $(n-1)s^2 = 196\,402{,}3438$, $\nu = 159$, ước lượng $s^2 \approx 1\,235{,}2349$.  
  Với $\chi^2(159;\ 0{,}025) \approx 195{,}805$, $\chi^2(159;\ 0{,}975) \approx 125{,}980$:
  $$\sigma^2 \in \left(\frac{196\,402{,}3438}{195{,}805};\ \frac{196\,402{,}3438}{125{,}980}\right) \approx (1\,003{,}05;\ 1\,559{,}00).$$

**Đáp số:** a) $\overline{x}\approx 103{,}28$, $(97{,}84;\ 108{,}73)$; b) $(-\infty;\ 109{,}76)$ và $(96{,}81;\ +\infty)$; c) $297$ khách; d) $f\approx 0{,}3094$, $(0{,}2378;\ 0{,}3810)$; e) $p < 0{,}3945$, $n = 913$ khách; f) $(1\,053{,}12;\ 1\,634{,}55)$ và $(1\,003{,}05;\ 1\,559{,}00)$.

#### Bài tập 22 – Chương 4 (tr. 299–300) — Thu nhập 200 hộ gia đình TP. Hà Nội (nội suy ngưỡng 25 triệu)

**Đề bài:**

Khảo sát thu nhập hằng tháng (triệu đồng/tháng) của $n = 200$ hộ gia đình tại một quận trung tâm Hà Nội:  

| Thu nhập $x_i$ | 8–12 | 12–16 | 16–20 | 20–24 | 24–28 | 28–32 | 32–40 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Số hộ $n_i$ | 15 | 28 | 40 | 52 | 35 | 20 | 10 |

a) Ước lượng thu nhập trung bình và xây dựng KTC $95\%$ hai phía.  
b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ mức $99\%$.  
c) Muốn độ chính xác không quá $1$ triệu đồng (tin cậy $95\%$), tính kích thước mẫu cần thiết.  
d) Hộ có thu nhập $\ge 25$ triệu đồng là "hộ khá giả". Ước lượng tỷ lệ hộ khá giả và tìm KTC đối xứng $95\%$.  
e) Xây dựng KTC một phía (thấp hơn) $99\%$ cho tỷ lệ hộ khá giả; nếu sai số $\le 0{,}05$ (tin cậy $95\%$) cần tối thiểu bao nhiêu hộ?  
f) Giả sử thu nhập $X \sim N(\mu, \sigma^2)$. Ước lượng $\sigma^2$ và tìm KTC $95\%$ cho $\sigma^2$ khi: (i) biết $\mu = 20$; (ii) chưa biết $\mu$.

> **Gợi ý:** Lớp cuối $32$–$40$ có trung điểm $36$. Ngưỡng $25$ nằm trong lớp $24$–$28$ ($35$ hộ), nội suy tuyến tính đều cho $\dfrac{28-25}{28-24}\times 35 = 26{,}25$ hộ.

**Lời giải chi tiết:**

- **a, b, c) Đặc trưng mẫu, KTC và cỡ mẫu cho thu nhập trung bình μ:**

Trung điểm các lớp: $10, 14, 18, 22, 26, 30, 36$ với $n = 200$:  
$\sum n_i x'_i = 4\,276 \implies \overline{x} = \dfrac{4\,276}{200} = 21{,}38$ triệu đồng.  
$\sum n_i (x'_i - \overline{x})^2 = 8\,315{,}12 \implies s^2 = \dfrac{8\,315{,}12}{199} \approx 41{,}7845 \implies s \approx 6{,}4641$ triệu đồng.  
- **a) KTC $95\%$ hai phía ($u_{0{,}025} = 1{,}96$):** $\varepsilon = 1{,}96\cdot\dfrac{6{,}4641}{\sqrt{200}} \approx 0{,}8959 \implies \mu \in (20{,}4841;\ 22{,}2759)$ triệu.  
- **b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):** sai số $2{,}33\cdot\dfrac{6{,}4641}{\sqrt{200}} \approx 1{,}0650$.  
  Chặn trên: $(-\infty;\ 22{,}4450)$; Chặn dưới: $(20{,}3150;\ +\infty)$.  
- **c) Cỡ mẫu ($\varepsilon_0 = 1$, $95\%$):** $n \ge \left(\dfrac{1{,}96 \times 6{,}4641}{1}\right)^2 \approx 160{,}52 \implies n = 161$ hộ.

- **d, e) Nội suy ngưỡng 25 triệu, KTC và cỡ mẫu cho tỷ lệ hộ khá giả:**

Ngưỡng $25$ nằm trong lớp $24$–$28$ (có $35$ hộ). Theo nội suy tuyến tính đều, số hộ có thu nhập $\ge 25$ trong lớp này là $35 \cdot \dfrac{28 - 25}{28 - 24} = 26{,}25$ hộ.  
Tổng số hộ khá giả ($\ge 25$): $k = 26{,}25 + 20 + 10 = 56{,}25 \implies f = \dfrac{56{,}25}{200} = 0{,}28125$ ($28{,}13\%$).  
- **d) KTC $95\%$ đối xứng:** $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}28125(1-0{,}28125)}{200}} \approx 0{,}0623 \implies p \in (0{,}2189;\ 0{,}3436)$.  
- **e) KTC một phía (thấp hơn/chặn trên) $99\%$ ($u_{0{,}01} = 2{,}33$):**  
  $p < 0{,}28125 + 2{,}33\sqrt{\dfrac{0{,}28125\cdot 0{,}71875}{200}} \approx 0{,}3553$, tức $(0;\ 0{,}3553)$ (nếu xét cận dưới tối thiểu là $(0{,}2072;\ 1)$).  
  Cỡ mẫu để $\varepsilon_p \le 0{,}05$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}05}\right)^2 0{,}28125(1-0{,}28125) \approx 310{,}63 \implies n = 311$ hộ.

- **f) KTC 95% cho phương sai σ²:**

- **(i) Biết $\mu = 20$:** $\sum n_i(x'_i - 20)^2 = 8\,696$, ước lượng $\hat{\sigma}^2 = \dfrac{8\,696}{200} = 43{,}48$.  
  Với $\nu = 200$: $\chi^2(200;\ 0{,}025) \approx 241{,}058$, $\chi^2(200;\ 0{,}975) \approx 162{,}728$.  
  KTC $95\%$: $\sigma^2 \in \left(\dfrac{8\,696}{241{,}058};\ \dfrac{8\,696}{162{,}728}\right) \approx (36{,}07;\ 53{,}44)$.  
- **(ii) Chưa biết $\mu$:** $(n-1)s^2 = 8\,315{,}12$, $\nu = 199$, ước lượng $s^2 \approx 41{,}7845$.  
  Với $\chi^2(199;\ 0{,}025) \approx 239{,}960$, $\chi^2(199;\ 0{,}975) \approx 161{,}826$:
  $$\sigma^2 \in \left(\frac{8\,315{,}12}{239{,}960};\ \frac{8\,315{,}12}{161{,}826}\right) \approx (34{,}65;\ 51{,}38).$$

**Đáp số:** a) $\overline{x} = 21{,}38$, $(20{,}48;\ 22{,}28)$; b) $(-\infty;\ 22{,}45)$ và $(20{,}32;\ +\infty)$; c) $161$ hộ; d) $f = 0{,}28125$, $(0{,}2189;\ 0{,}3436)$; e) $p < 0{,}3553$, $n = 311$ hộ; f) $(36{,}07;\ 53{,}44)$ và $(34{,}65;\ 51{,}38)$.

#### Bài tập 23 – Chương 4 (tr. 300–301) — Thời gian phục hồi sau phẫu thuật nội soi của 95 bệnh nhân

**Đề bài:**

Thống kê thời gian phục hồi sau phẫu thuật (ngày) của $n = 95$ bệnh nhân:  

| Thời gian $x_i$ | 4–6 | 6–8 | 8–10 | 10–12 | 12–14 | 14–16 | 16–20 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Số bệnh nhân $n_i$ | 6 | 12 | 20 | 25 | 18 | 10 | 4 |

a) Ước lượng thời gian phục hồi trung bình và xây dựng KTC $95\%$ hai phía.  
b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ mức $99\%$.  
c) Muốn độ chính xác không quá $0{,}8$ ngày (tin cậy $95\%$), tính kích thước mẫu tối thiểu.  
d) Bệnh nhân phục hồi dưới $10$ ngày là "phục hồi nhanh". Ước lượng tỷ lệ và tìm KTC đối xứng $95\%$.  
e) Xây dựng KTC một phía (trên) $99\%$ cho tỷ lệ phục hồi nhanh; nếu sai số $\le 0{,}06$ (tin cậy $95\%$) cần ít nhất bao nhiêu bệnh nhân?  
f) Giả sử thời gian phục hồi $X \sim N(\mu, \sigma^2)$. Ước lượng $\sigma^2$ và tìm KTC $95\%$ cho $\sigma^2$ khi: (i) biết $\mu = 10$; (ii) chưa biết $\mu$.

> **Gợi ý:** Lớp cuối $16$–$20$ có trung điểm $18$. Số bệnh nhân phục hồi dưới $10$ ngày là $6 + 12 + 20 = 38$.

**Lời giải chi tiết:**

- **a, b, c) Đặc trưng mẫu, KTC và cỡ mẫu cho trung bình μ:**

Trung điểm các lớp: $5, 7, 9, 11, 13, 15, 18$ với $n = 95$:  
$\sum n_i x'_i = 1\,025 \implies \overline{x} = \dfrac{1\,025}{95} \approx 10{,}7895$ ngày.  
$\sum n_i (x'_i - \overline{x})^2 \approx 911{,}7895 \implies s^2 = \dfrac{911{,}7895}{94} \approx 9{,}6999 \implies s \approx 3{,}1145$ ngày.  
- **a) KTC $95\%$ hai phía ($u_{0{,}025} = 1{,}96$):** $\varepsilon = 1{,}96\cdot\dfrac{3{,}1145}{\sqrt{95}} \approx 0{,}6263 \implies \mu \in (10{,}1632;\ 11{,}4158)$ ngày.  
- **b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):** sai số $2{,}33\cdot\dfrac{3{,}1145}{\sqrt{95}} \approx 0{,}7445$.  
  Chặn trên: $(-\infty;\ 11{,}5340)$; Chặn dưới: $(10{,}0450;\ +\infty)$.  
- **c) Cỡ mẫu ($\varepsilon_0 = 0{,}8$, $95\%$):** $n \ge \left(\dfrac{1{,}96 \times 3{,}1145}{0{,}8}\right)^2 \approx 58{,}22 \implies n = 59$ bệnh nhân.

- **d, e) KTC và cỡ mẫu cho tỷ lệ phục hồi nhanh p:**

Số bệnh nhân phục hồi dưới $10$ ngày: $k = 6 + 12 + 20 = 38 \implies f = \dfrac{38}{95} = 0{,}40$.  
- **d) KTC $95\%$ đối xứng:** $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}40 \cdot 0{,}60}{95}} \approx 0{,}0985 \implies p \in (0{,}3015;\ 0{,}4985)$.  
- **e) KTC một phía (trên) $99\%$ ($u_{0{,}01} = 2{,}33$):**  
  KTC chặn trên (giá trị tối đa): $p < 0{,}40 + 2{,}33\sqrt{\dfrac{0{,}40\cdot 0{,}60}{95}} \approx 0{,}5171$, tức $(0;\ 0{,}5171)$ (nếu hiểu phía trên tức chặn dưới $p > 0{,}2829$ thì khoảng là $(0{,}2829;\ 1)$).  
  Cỡ mẫu để $\varepsilon_p \le 0{,}06$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}06}\right)^2 0{,}40\cdot 0{,}60 \approx 256{,}11 \implies n = 257$ bệnh nhân.

- **f) KTC 95% cho phương sai σ²:**

- **(i) Biết $\mu = 10$:** $\sum n_i(x'_i - 10)^2 = 971$, ước lượng $\hat{\sigma}^2 = \dfrac{971}{95} \approx 10{,}2211$.  
  Với $\nu = 95$: $\chi^2(95;\ 0{,}025) \approx 123{,}858$, $\chi^2(95;\ 0{,}975) \approx 69{,}925$.  
  KTC $95\%$: $\sigma^2 \in \left(\dfrac{971}{123{,}858};\ \dfrac{971}{69{,}925}\right) \approx (7{,}8396;\ 13{,}8863)$.  
- **(ii) Chưa biết $\mu$:** $(n-1)s^2 \approx 911{,}7895$, $\nu = 94$, ước lượng $s^2 \approx 9{,}6999$.  
  Với $\chi^2(94;\ 0{,}025) \approx 122{,}715$, $\chi^2(94;\ 0{,}975) \approx 69{,}068$:
  $$\sigma^2 \in \left(\frac{911{,}7895}{122{,}715};\ \frac{911{,}7895}{69{,}068}\right) \approx (7{,}4301;\ 13{,}2014).$$

**Đáp số:** a) $\overline{x}\approx 10{,}79$, $(10{,}163;\ 11{,}416)$; b) $(-\infty;\ 11{,}534)$ và $(10{,}045;\ +\infty)$; c) $59$; d) $f = 0{,}40$, $(0{,}3015;\ 0{,}4985)$; e) $p < 0{,}5171$, $n = 257$; f) $(7{,}840;\ 13{,}886)$ và $(7{,}430;\ 13{,}201)$.

#### Bài tập 24 – Chương 4 (tr. 301–302) — Thời gian sử dụng ma túy và tỷ lệ nhiễm HIV (n = 180)

**Đề bài:**

Khảo sát tình trạng sức khỏe của $n = 180$ người nghiện ma túy tại một địa phương:  

| Số năm sử dụng $x_i$ | 1–2 | 2–4 | 4–6 | 6–8 | 8–10 | 10–14 |
| --- | --- | --- | --- | --- | --- | --- |
| Số người $n_i$ | 24 | 38 | 46 | 32 | 25 | 15 |

Trong số $180$ người này có $52$ người dương tính với HIV.  
a) Ước lượng thời gian sử dụng trung bình và xây dựng KTC $95\%$ hai phía.  
b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ mức $99\%$.  
c) Muốn độ chính xác không quá $0{,}6$ năm (tin cậy $95\%$), tính kích thước mẫu cần thiết.  
d) Ước lượng tỷ lệ nhiễm HIV và xây dựng KTC đối xứng $95\%$.  
e) Xây dựng KTC một phía (thấp hơn) $99\%$ cho tỷ lệ nhiễm HIV; nếu sai số $\le 0{,}03$ (tin cậy $95\%$) cần tối thiểu bao nhiêu người?  
f) Giả sử $X \sim N(\mu, \sigma^2)$. Ước lượng $\sigma^2$ và tìm KTC $95\%$ cho $\sigma^2$ khi: (i) biết $\mu = 5$; (ii) chưa biết $\mu$.  
g) Thảo luận mối liên hệ giữa thời gian sử dụng ma túy, nguy cơ nhiễm HIV và tác động của cai nghiện sớm.  
h) Đề xuất thiết kế khảo sát tương tự cho người nghiện chơi game.

> **Gợi ý:** Chú ý độ rộng các lớp không đều: lớp $1$–$2$ có trung điểm $1{,}5$; lớp $10$–$14$ có trung điểm $12$.

**Lời giải chi tiết:**

- **a, b, c) Đặc trưng mẫu, KTC và cỡ mẫu cho thời gian sử dụng trung bình μ:**

Trung điểm các lớp: $1{,}5;\ 3;\ 5;\ 7;\ 9;\ 12$ với $n = 180$:  
$\sum n_i x'_i = 1\,009 \implies \overline{x} = \dfrac{1\,009}{180} \approx 5{,}6056$ năm.  
$\sum n_i (x'_i - \overline{x})^2 \approx 1\,642{,}9944 \implies s^2 = \dfrac{1\,642{,}9944}{179} \approx 9{,}1787 \implies s \approx 3{,}0296$ năm.  
- **a) KTC $95\%$ hai phía ($u_{0{,}025} = 1{,}96$):** $\varepsilon = 1{,}96\cdot\dfrac{3{,}0296}{\sqrt{180}} \approx 0{,}4426 \implies \mu \in (5{,}1630;\ 6{,}0482)$ năm.  
- **b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):** sai số $2{,}33\cdot\dfrac{3{,}0296}{\sqrt{180}} \approx 0{,}5262$.  
  Chặn trên: $(-\infty;\ 6{,}1317)$; Chặn dưới: $(5{,}0794;\ +\infty)$.  
- **c) Cỡ mẫu ($\varepsilon_0 = 0{,}6$, $95\%$):** $n \ge \left(\dfrac{1{,}96 \times 3{,}0296}{0{,}6}\right)^2 \approx 97{,}94 \implies n = 98$ người.

- **d, e) KTC và cỡ mẫu cho tỷ lệ nhiễm HIV:**

Tỷ lệ nhiễm HIV mẫu: $f = \dfrac{52}{180} \approx 0{,}2889$ ($28{,}89\%$).  
- **d) KTC $95\%$ đối xứng:** $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}2889(1-0{,}2889)}{180}} \approx 0{,}0662 \implies p \in (0{,}2227;\ 0{,}3551)$.  
- **e) KTC một phía (thấp hơn/chặn trên) $99\%$ ($u_{0{,}01} = 2{,}33$):**  
  $p < 0{,}2889 + 2{,}33\sqrt{\dfrac{0{,}2889\cdot 0{,}7111}{180}} \approx 0{,}3676$, tức $(0;\ 0{,}3676)$ (cận dưới tối thiểu tương ứng là $(0{,}2102;\ 1)$).  
  Cỡ mẫu để $\varepsilon_p \le 0{,}03$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}03}\right)^2 0{,}2889(1-0{,}2889) \approx 876{,}74 \implies n = 877$ người.

- **f) KTC 95% cho phương sai σ² và g, h) Thảo luận – Mở rộng:**

- **f(i) Biết $\mu = 5$:** $\sum n_i(x'_i - 5)^2 = 1\,709$, $\hat{\sigma}^2 = \dfrac{1\,709}{180} \approx 9{,}4944$. Với $\nu = 180$, $\chi^2(180;\ 0{,}025) \approx 219{,}044$, $\chi^2(180;\ 0{,}975) \approx 144{,}741 \implies \sigma^2 \in (7{,}8021;\ 11{,}8073)$.  
- **f(ii) Chưa biết $\mu$:** $(n-1)s^2 \approx 1\,642{,}9944$, $\nu = 179$, $\chi^2(179;\ 0{,}025) \approx 217{,}941$, $\chi^2(179;\ 0{,}975) \approx 143{,}845 \implies \sigma^2 \in (7{,}5387;\ 11{,}4220)$.  
- **g) Thảo luận:** Thời gian nghiện trung bình cao ($5{,}61$ năm) đi kèm tỷ lệ nhiễm HIV rất đáng lo ngại ($28{,}89\%$), phản ánh phơi nhiễm tích lũy tăng theo thời gian. Cai nghiện và can thiệp y tế sớm giúp rút ngắn thời gian tiếp xúc, kéo giảm đáng kể nguy cơ lây nhiễm HIV. Cộng đồng cần phòng ngừa từ sớm, tránh xa ma túy và hỗ trợ người bệnh điều trị thay vì kỳ thị.  
- **h) Thiết kế khảo sát nghiện chơi game:** Chọn ngẫu nhiên $n \ge 150$ người, ghi nhận biến $X$ (số giờ chơi/ngày hoặc số năm nghiện) theo bảng ghép nhóm và biến định tính $Y$ (dấu hiệu suy giảm sức khỏe/rối loạn giấc ngủ), sau đó áp dụng y hệt quy trình tính $\overline{x}, s^2, f$ và các KTC $95\%/99\%$.

**Đáp số:** a) $\overline{x}\approx 5{,}6056$, $(5{,}1630;\ 6{,}0482)$; b) $(-\infty;\ 6{,}1317)$ và $(5{,}0794;\ +\infty)$; c) $98$; d) $f\approx 0{,}2889$, $(0{,}2227;\ 0{,}3551)$; e) $p < 0{,}3676$, $n = 877$; f) $(7{,}802;\ 11{,}807)$ và $(7{,}539;\ 11{,}422)$.

#### Bài tập 25 – Chương 4 (tr. 302–303) — Bảng 2 chiều thời gian nghiện X và chỉ số sức khỏe Y (150 người)

**Đề bài:**

Khảo sát tại Trung tâm cai nghiện tự nguyện TP.HCM ghi nhận hai chỉ tiêu $X$ (số năm sử dụng ma túy) và $Y$ (chỉ số tình trạng sức khỏe):  

| $Y \backslash X$ | 0–2 | 2–4 | 4–6 | 6–8 | 8–10 |
| --- | --- | --- | --- | --- | --- |
| 200–400 | 5 | 10 | 8 | 2 | 0 |
| 400–600 | 8 | 15 | 18 | 6 | 3 |
| 600–800 | 6 | 10 | 22 | 10 | 4 |
| 800–1000 | 1 | 3 | 8 | 6 | 4 |

Đề bài ghi tổng cộng khảo sát $n = 150$ người (lưu ý tổng tần số thực tế trong bảng là $\sum n_{ij} = 149$).  
a) Ước lượng thời gian sử dụng trung bình với độ tin cậy $95\%$ đối xứng.  
b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ mức $99\%$.  
c) Muốn độ chính xác không quá $0{,}6$ năm (tin cậy $95\%$), tính kích thước mẫu cần thiết.  
d) Ước lượng tỷ lệ nhiễm HIV và KTC đối xứng $95\%$ (giả sử trong $150$ người có $54$ người dương tính HIV).  
e) KTC một phía (thấp hơn) $99\%$ cho tỷ lệ nhiễm HIV; nếu sai số $\le 0{,}03$ ($95\%$) cần tối thiểu bao nhiêu người?  
f) Giả sử $X \sim N(\mu, \sigma^2)$. Ước lượng $\sigma^2$ và KTC $95\%$ cho $\sigma^2$ khi: (i) biết $\mu = 5$; (ii) chưa biết $\mu$.  
g) Thảo luận xu hướng $Y$ theo $X$ và ý nghĩa của việc cai nghiện sớm.

> **Gợi ý:** Cộng theo từng cột để lấy phân bố biên của $X$: $n_X = [20, 38, 56, 24, 11]$ (tổng thực tế $149$). Câu d, e dùng đúng giả thiết $54/150 = 0{,}36$ của đề bài.

**Lời giải chi tiết:**

- **a, b, c) Phân bố biên của X, KTC và cỡ mẫu cho μ:**

Cộng tần số theo cột, phân bố biên của $X$ với trung điểm $x'_j \in \{1, 3, 5, 7, 9\}$ là $n_j \in \{20, 38, 56, 24, 11\}$ (tổng $n_{\text{bảng}} = 149$; dùng đúng $149$ để bảo toàn trọng số bảng):  
$\sum n_j x'_j = 681 \implies \overline{x} = \dfrac{681}{149} \approx 4{,}5705$ năm.  
$\sum n_j (x'_j - \overline{x})^2 \approx 716{,}5101 \implies s^2 = \dfrac{716{,}5101}{148} \approx 4{,}8413 \implies s \approx 2{,}2003$ năm.  
- **a) KTC $95\%$ đối xứng ($u_{0{,}025} = 1{,}96$):** $\varepsilon = 1{,}96\cdot\dfrac{2{,}2003}{\sqrt{149}} \approx 0{,}3533 \implies \mu \in (4{,}2172;\ 4{,}9238)$ năm.  
- **b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):** sai số $2{,}33\cdot\dfrac{2{,}2003}{\sqrt{149}} \approx 0{,}4200$.  
  Chặn trên: $(-\infty;\ 4{,}9905)$; Chặn dưới: $(4{,}1505;\ +\infty)$.  
- **c) Cỡ mẫu ($\varepsilon_0 = 0{,}6$, $95\%$):** $n \ge \left(\dfrac{1{,}96 \times 2{,}2003}{0{,}6}\right)^2 \approx 51{,}66 \implies n = 52$ người.

- **d, e) Tỷ lệ nhiễm HIV (54/150) và cỡ mẫu:**

Theo giả thiết trong ngoặc, $k = 54$ trên $n = 150 \implies f = \dfrac{54}{150} = 0{,}36$ ($36\%$).  
- **d) KTC $95\%$ đối xứng:** $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}36 \cdot 0{,}64}{150}} \approx 0{,}0768 \implies p \in (0{,}2832;\ 0{,}4368)$.  
- **e) KTC một phía (thấp hơn/chặn trên) $99\%$ ($u_{0{,}01} = 2{,}33$):**  
  $p < 0{,}36 + 2{,}33\sqrt{\dfrac{0{,}36\cdot 0{,}64}{150}} \approx 0{,}4513$, tức $(0;\ 0{,}4513)$ (cận dưới tối thiểu là $(0{,}2687;\ 1)$).  
  Cỡ mẫu để $\varepsilon_p \le 0{,}03$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}03}\right)^2 0{,}36\cdot 0{,}64 \approx 983{,}45 \implies n = 984$ người.

- **f) KTC 95% cho phương sai σ² và g) Nhận xét thực tế:**

- **f(i) Biết $\mu = 5$:** $\sum n_j(x'_j - 5)^2 = 744$, $\hat{\sigma}^2 = \dfrac{744}{149} \approx 4{,}9933$. Với $\nu = 149$: $\chi^2(149;\ 0{,}025) \approx 184{,}687$, $\chi^2(149;\ 0{,}975) \approx 117{,}098 \implies \sigma^2 \in (4{,}0284;\ 6{,}3537)$.  
- **f(ii) Chưa biết $\mu$:** $(n-1)s^2 \approx 716{,}5101$, $\nu = 148$: $\chi^2(148;\ 0{,}025) \approx 183{,}573$, $\chi^2(148;\ 0{,}975) \approx 116{,}212 \implies \sigma^2 \in (3{,}9031;\ 6{,}1656)$.  
- **g) Thảo luận:** Quan sát bảng 2 chiều, khi thời gian nghiện $X$ tăng dần từ $0$–$2$ sang $6$–$8$ và $8$–$10$ năm, tần số tập trung dịch chuyển rõ rệt về các mức chỉ số $Y$ cao ($600$–$800$ và $800$–$1000$). Tỷ lệ dương tính HIV $36\%$ cho thấy mức độ rủi ro nghiêm trọng của việc nghiện kéo dài và nhấn mạnh lợi ích cấp thiết của việc cai nghiện sớm.

**Đáp số:** a) $\overline{x}\approx 4{,}5705$, $(4{,}2172;\ 4{,}9238)$; b) $(-\infty;\ 4{,}9905)$ và $(4{,}1505;\ +\infty)$; c) $52$; d) $f = 0{,}36$, $(0{,}2832;\ 0{,}4368)$; e) $p < 0{,}4513$, $n = 984$; f) $(4{,}0284;\ 6{,}3537)$ và $(3{,}9031;\ 6{,}1656)$.

#### Bài tập 26 – Chương 4 (tr. 303–304) — Bảng 2 chiều biến động giá X và tỷ suất lợi nhuận Y (HOSE)

**Đề bài:**

Khảo sát mối liên hệ giữa $X$ (mức độ biến động giá, $\%$) và $Y$ (tỷ suất lợi nhuận hằng ngày, $\%$) tại Sở GDCK TP.HCM:  

| $Y \backslash X$ | 0–2 | 2–4 | 4–6 | 6–8 | 8–10 |
| --- | --- | --- | --- | --- | --- |
| −2–0 | 4 | 8 | 5 | 2 | 1 |
| 0–2 | 6 | 10 | 12 | 4 | 2 |
| 2–4 | 3 | 10 | 16 | 5 | 2 |
| 4–6 | 1 | 3 | 6 | 3 | 2 |

Đề bài ghi tổng số ngày $n = 100$ (lưu ý tổng tần số thực tế trong bảng là $\sum n_{ij} = 105$).  
a) Ước lượng mức độ biến động giá trung bình $X$ và KTC $95\%$ đối xứng.  
b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu_X$ mức $99\%$.  
c) Muốn độ chính xác không quá $0{,}4\%$ (tin cậy $95\%$), tính kích thước mẫu cần thiết.  
d) Ngày có $Y \ge 2\%$ là ngày "hiệu quả". Ước lượng tỷ lệ và KTC đối xứng $95\%$ (giả sử trong $100$ ngày có $45$ ngày có lợi nhuận $\ge 2\%$).  
e) KTC một phía (thấp hơn) $99\%$ cho tỷ lệ ngày hiệu quả; nếu sai số $\le 0{,}05$ ($95\%$) cần tối thiểu bao nhiêu ngày?  
f) Giả sử $X \sim N(\mu_X, \sigma_X^2)$. Ước lượng $\sigma_X^2$ và KTC $95\%$ cho $\sigma_X^2$ khi: (i) biết $\mu_X = 4{,}5\%$; (ii) chưa biết $\mu_X$.  
g) Thảo luận ý nghĩa thống kê và kinh tế về mối quan hệ rủi ro – lợi nhuận.

> **Gợi ý:** Phân bố biên của $X$ từ bảng là $n_X = [14, 31, 39, 14, 7]$ (tổng $105$). Câu d, e dùng đúng con số giả sử $45/100 = 0{,}45$ trong ngoặc của đề.

**Lời giải chi tiết:**

- **a, b, c) Phân bố biên của X, KTC và cỡ mẫu cho μ_X:**

Cộng theo cột, phân bố biên của $X$ với trung điểm $x'_j \in \{1, 3, 5, 7, 9\}$ là $n_j \in \{14, 31, 39, 14, 7\}$ (tổng $n_{\text{bảng}} = 105$; dùng $105$ để nhất quán với bảng số liệu):  
$\sum n_j x'_j = 463 \implies \overline{x} = \dfrac{463}{105} \approx 4{,}4095\%$.  
$\sum n_j (x'_j - \overline{x})^2 \approx 479{,}3905 \implies s_X^2 = \dfrac{479{,}3905}{104} \approx 4{,}6095 \implies s_X \approx 2{,}1470\%$.  
- **a) KTC $95\%$ đối xứng ($u_{0{,}025} = 1{,}96$):** $\varepsilon = 1{,}96\cdot\dfrac{2{,}1470}{\sqrt{105}} \approx 0{,}4107 \implies \mu_X \in (3{,}9989;\ 4{,}8202)\%$.  
- **b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):** sai số $2{,}33\cdot\dfrac{2{,}1470}{\sqrt{105}} \approx 0{,}4882$.  
  Chặn trên: $(-\infty;\ 4{,}8977)\%$; Chặn dưới: $(3{,}9213;\ +\infty)\%$.  
- **c) Cỡ mẫu ($\varepsilon_0 = 0{,}4$, $95\%$):** $n \ge \left(\dfrac{1{,}96 \times 2{,}1470}{0{,}4}\right)^2 \approx 110{,}67 \implies n = 111$ ngày.

- **d, e) Tỷ lệ ngày hiệu quả (45/100) và cỡ mẫu:**

Theo giả thiết đề cho, $k = 45$ trong $n = 100$ ngày $\implies f = \dfrac{45}{100} = 0{,}45$.  
- **d) KTC $95\%$ đối xứng:** $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}45 \cdot 0{,}55}{100}} \approx 0{,}0975 \implies p \in (0{,}3525;\ 0{,}5475)$.  
- **e) KTC một phía (thấp hơn/chặn trên) $99\%$ ($u_{0{,}01} = 2{,}33$):**  
  $p < 0{,}45 + 2{,}33\sqrt{\dfrac{0{,}45\cdot 0{,}55}{100}} \approx 0{,}5659$, tức $(0;\ 0{,}5659)$ (cận dưới tối thiểu là $(0{,}3341;\ 1)$).  
  Cỡ mẫu để $\varepsilon_p \le 0{,}05$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}05}\right)^2 0{,}45\cdot 0{,}55 \approx 380{,}32 \implies n = 381$ ngày.

- **f) KTC 95% cho phương sai σ_X² và g) Thảo luận kinh tế:**

- **f(i) Biết $\mu_X = 4{,}5\%$:** $\sum n_j(x'_j - 4{,}5)^2 = 480{,}25$, $\hat{\sigma}_X^2 = \dfrac{480{,}25}{105} \approx 4{,}5738$. Với $\nu = 105$: $\chi^2(105;\ 0{,}025) \approx 135{,}247$, $\chi^2(105;\ 0{,}975) \approx 78{,}536 \implies \sigma_X^2 \in (3{,}5509;\ 6{,}1150)$.  
- **f(ii) Chưa biết $\mu_X$:** $(n-1)s_X^2 \approx 479{,}3905$, $\nu = 104$: $\chi^2(104;\ 0{,}025) \approx 134{,}111$, $\chi^2(104;\ 0{,}975) \approx 77{,}672 \implies \sigma_X^2 \in (3{,}5746;\ 6{,}1720)$.  
- **g) Thảo luận:** Khi biến động $X$ ở mức vừa phải ($4$–$6\%$), tỷ suất sinh lời $Y$ tập trung nhiều ở vùng $0$–$4\%$ nhưng biên độ rủi ro cũng mở rộng cả hai phía khi $X$ tăng. Tỷ lệ ngày hiệu quả ước lượng $45\%$ giúp nhà đầu tư cân nhắc khẩu vị rủi ro, đa dạng hóa danh mục và đặt ngưỡng cắt lỗ thay vì chạy theo biến động ngắn hạn.

**Đáp số:** a) $\overline{x}\approx 4{,}4095\%$, $(3{,}9989;\ 4{,}8202)\%$; b) $(-\infty;\ 4{,}8977)\%$ và $(3{,}9213;\ +\infty)\%$; c) $111$; d) $f = 0{,}45$, $(0{,}3525;\ 0{,}5475)$; e) $p < 0{,}5659$, $n = 381$; f) $(3{,}5509;\ 6{,}1150)$ và $(3{,}5746;\ 6{,}1720)$.

#### Bài tập 27 – Chương 4 (tr. 304–305) — Bảng 2 chiều biên độ giá X và lợi nhuận năm Y của 180 công ty

**Đề bài:**

Phân tích $X$ (biên độ dao động giá trong năm, $\%$) và $Y$ (tỷ suất lợi nhuận năm, $\%$) của các công ty niêm yết:  

| $Y \backslash X$ | 0–5 | 5–10 | 10–15 | 15–20 | 20–25 |
| --- | --- | --- | --- | --- | --- |
| −10–0 | 8 | 10 | 5 | 2 | 0 |
| 0–10 | 10 | 20 | 18 | 6 | 3 |
| 10–20 | 5 | 14 | 22 | 12 | 5 |
| 20–30 | 1 | 3 | 6 | 7 | 3 |

Đề bài ghi khảo sát $n = 180$ công ty (lưu ý tổng tần số thực tế trong bảng là $\sum n_{ij} = 160$).  
a) Ước lượng tỷ suất lợi nhuận trung bình (đối xứng) với độ tin cậy $95\%$.  
b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho trung bình tỷ suất lợi nhuận mức $99\%$.  
c) Muốn ước lượng tỷ suất lợi nhuận trung bình với độ chính xác không quá $1{,}2\%$ ($95\%$), tính kích thước mẫu cần thiết.  
d) Giả sử trong $180$ công ty có $72$ công ty thua lỗ. Ước lượng tỷ lệ và KTC đối xứng $95\%$.  
e) Xây dựng KTC một phía (trên) $99\%$ cho tỷ lệ thua lỗ; nếu sai số $\le 0{,}04$ ($95\%$) cần tối thiểu bao nhiêu công ty?  
f) Giả sử $X \sim N(\mu_X, \sigma_X^2)$. Ước lượng $\sigma_X^2$ và KTC $95\%$ cho $\sigma_X^2$ khi: (i) biết $\mu_X = 12\%$; (ii) chưa biết $\mu_X$.  
g) Thảo luận ý nghĩa kinh tế.

> **Gợi ý:** Cẩn thận biến: câu a, b, c hỏi về lợi nhuận $Y$ (cộng theo hàng: $n_Y = [25, 57, 58, 20]$ với $y' \in \{-5, 5, 15, 25\}$); câu f hỏi về biên độ giá $X$ (cộng theo cột: $n_X = [24, 47, 51, 27, 11]$ với $x' \in \{2{,}5; 7{,}5; 12{,}5; 17{,}5; 22{,}5\}$).

**Lời giải chi tiết:**

- **a, b, c) Đặc trưng mẫu, KTC và cỡ mẫu cho lợi nhuận trung bình μ_Y:**

Cộng theo hàng, phân bố biên của $Y$ với trung điểm $y'_i \in \{-5, 5, 15, 25\}$ là $n_i \in \{25, 57, 58, 20\}$ (tổng bảng $n_{\text{bảng}} = 160$):  
$\sum n_i y'_i = 1\,530 \implies \overline{y} = \dfrac{1\,530}{160} = 9{,}5625\%$.  
$\sum n_i (y'_i - \overline{y})^2 = 12\,969{,}375 \implies s_Y^2 = \dfrac{12\,969{,}375}{159} \approx 81{,}5684 \implies s_Y \approx 9{,}0315\%$.  
- **a) KTC $95\%$ đối xứng ($u_{0{,}025} = 1{,}96$):** $\varepsilon = 1{,}96\cdot\dfrac{9{,}0315}{\sqrt{160}} \approx 1{,}3994 \implies \mu_Y \in (8{,}1631;\ 10{,}9619)\%$.  
- **b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):** sai số $2{,}33\cdot\dfrac{9{,}0315}{\sqrt{160}} \approx 1{,}6636$.  
  Chặn trên: $(-\infty;\ 11{,}2261)\%$; Chặn dưới: $(7{,}8989;\ +\infty)\%$.  
- **c) Cỡ mẫu ($\varepsilon_0 = 1{,}2$, $95\%$):** $n \ge \left(\dfrac{1{,}96 \times 9{,}0315}{1{,}2}\right)^2 \approx 217{,}61 \implies n = 218$ công ty.

- **d, e) Tỷ lệ công ty thua lỗ (72/180) và cỡ mẫu:**

Theo đề bài, $k = 72$ trên $n = 180$ công ty $\implies f = \dfrac{72}{180} = 0{,}40$ ($40\%$).  
- **d) KTC $95\%$ đối xứng:** $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}40 \cdot 0{,}60}{180}} \approx 0{,}0716 \implies p \in (0{,}3284;\ 0{,}4716)$.  
- **e) KTC một phía (trên) $99\%$ ($u_{0{,}01} = 2{,}33$):**  
  Cận trên tối đa: $p < 0{,}40 + 2{,}33\sqrt{\dfrac{0{,}40\cdot 0{,}60}{180}} \approx 0{,}4851$, tức $(0;\ 0{,}4851)$ (cận dưới tối thiểu là $(0{,}3149;\ 1)$).  
  Cỡ mẫu để $\varepsilon_p \le 0{,}04$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}04}\right)^2 0{,}40\cdot 0{,}60 \approx 576{,}24 \implies n = 577$ công ty.

- **f) KTC 95% cho phương sai biên độ giá σ_X² và g) Thảo luận:**

Cộng theo cột, phân bố biên của $X$ với $x'_j \in \{2{,}5; 7{,}5; 12{,}5; 17{,}5; 22{,}5\}$ là $n_j \in \{24, 47, 51, 27, 11\}$ ($n_{\text{bảng}} = 160$, $\overline{x} = 11{,}0625\%$, $s_X^2 \approx 31{,}5684$).  
- **f(i) Biết $\mu_X = 12\%$:** $\sum n_j(x'_j - 12)^2 = 5\,160$, $\hat{\sigma}_X^2 = \dfrac{5\,160}{160} = 32{,}25$. Với $\nu = 160$: $\chi^2(160;\ 0{,}025) \approx 196{,}915$, $\chi^2(160;\ 0{,}975) \approx 126{,}870 \implies \sigma_X^2 \in (26{,}2042;\ 40{,}6715)$.  
- **f(ii) Chưa biết $\mu_X$:** $(n-1)s_X^2 = 5\,019{,}375$, $\nu = 159$: $\chi^2(159;\ 0{,}025) \approx 195{,}805$, $\chi^2(159;\ 0{,}975) \approx 125{,}980 \implies \sigma_X^2 \in (25{,}6345;\ 39{,}8427)$.  
- **g) Thảo luận:** Khi biên độ dao động giá $X$ tăng, lợi nhuận $Y$ có xu hướng dịch chuyển lên vùng cao hơn ($10$–$30\%$) nhưng độ phân tán cũng lớn hơn. Tỷ lệ doanh nghiệp thua lỗ lên tới $40\%$ phản ánh rủi ro thị trường đáng kể, đòi hỏi nhà đầu tư phải đa dạng hóa và quản trị rủi ro danh mục chặt chẽ.

**Đáp số:** a) $\overline{y} = 9{,}5625\%$, $(8{,}1631;\ 10{,}9619)\%$; b) $(-\infty;\ 11{,}2261)\%$ và $(7{,}8989;\ +\infty)\%$; c) $218$; d) $f = 0{,}40$, $(0{,}3284;\ 0{,}4716)$; e) $p < 0{,}4851$, $n = 577$; f) $(26{,}204;\ 40{,}672)$ và $(25{,}635;\ 39{,}843)$.

#### Bài tập 28 – Chương 4 (tr. 305–307) — Bảng 2 chiều tăng trưởng doanh thu X và ROE (Y) của 100 công ty

**Đề bài:**

Khảo sát $X$ (tốc độ tăng trưởng doanh thu, $\%$) và $Y$ (ROE, $\%$) của các công ty niêm yết:  

| $Y \backslash X$ | 0–5 | 5–10 | 10–15 | 15–20 |
| --- | --- | --- | --- | --- |
| −5–0 | 4 | 2 | 0 | 0 |
| 0–5 | 5 | 10 | 8 | 2 |
| 5–10 | 0 | 12 | 16 | 6 |
| 10–15 | 0 | 3 | 8 | 6 |
| 15–20 | 0 | 0 | 2 | 4 |

Đề bài ghi tổng cộng khảo sát $n = 100$ công ty (lưu ý tổng các ô trong bảng thực tế là $\sum n_{ij} = 88$).  
a) Ước lượng trung bình $Y$ của các công ty có $X \in (5; 10)$ với độ tin cậy $95\%$.  
b) Muốn ước lượng trung bình $X$ với độ chính xác không quá $0{,}5\%$, độ tin cậy đạt được là bao nhiêu?  
c) Ước lượng trung bình $Y$ toàn bộ mẫu và xây dựng KTC hai phía $95\%$.  
d) Xây dựng KTC một phía (trên) $99\%$ cho trung bình $Y$ toàn bộ mẫu.  
e) Muốn ước lượng trung bình $Y$ với sai số $\le 1{,}0\%$ ($95\%$), tính kích thước mẫu cần thiết.  
f) Giả sử có $18$ công ty bị thua lỗ ($Y < 0$). Ước lượng tỷ lệ $p$ và tìm KTC đối xứng $95\%$.  
g) Xây dựng KTC một phía (thấp hơn) $99\%$ cho tỷ lệ thua lỗ; nếu sai số $\le 0{,}04$ ($95\%$) cần tối thiểu bao nhiêu công ty?  
h) Giả sử $X \sim N(\mu_X, \sigma_X^2)$. Ước lượng $\sigma_X^2$ và KTC $95\%$ cho $\sigma_X^2$ khi: (i) biết $\mu_X = 10$; (ii) chưa biết $\mu_X$.  
i) Thảo luận xu hướng $Y$ theo $X$, rủi ro đầu tư và giải pháp nâng cao ROE.

> **Gợi ý:** Cột $X \in (5; 10)$ chỉ có $n = 2+10+12+3 = 27 < 30$ nên dùng phân vị Student $t(26;\ 0{,}025) \approx 2{,}0555$. Câu b là bài toán ngược tìm $1-\alpha = 2\Phi(u_{\alpha/2}) - 1$.

**Lời giải chi tiết:**

- **a) KTC 95% cho trung bình Y với điều kiện X ∈ (5; 10) và b) Bài toán ngược cho X:**

- **a) Với $X \in (5; 10)$:** tần số của $Y$ ở cột 2 là $[2, 10, 12, 3, 0]$ ứng với trung điểm $[-2{,}5;\ 2{,}5;\ 7{,}5;\ 12{,}5;\ 17{,}5]$, cỡ mẫu $n_{\text{cột}} = 27$.  
  $\overline{y}_{|(5;10)} = \dfrac{147{,}5}{27} \approx 5{,}4630\%$, $s^2 = \dfrac{412{,}9630}{26} \approx 15{,}8832 \implies s \approx 3{,}9854\%$.  
  Do $n = 27 < 30$, dùng $t(26;\ 0{,}025) \approx 2{,}0555$: $\varepsilon = 2{,}0555\cdot\dfrac{3{,}9854}{\sqrt{27}} \approx 1{,}5765 \implies \mu_{Y|(5;10)} \in (3{,}8864;\ 7{,}0395)\%$.  
  (Nếu dùng xấp xỉ chuẩn $u_{0{,}025}=1{,}96$ thì cho $(3{,}9597;\ 6{,}9663)\%$.)  
- **b) Độ tin cậy cho $\mu_X$ khi $\varepsilon_0 = 0{,}5\%$:** phân bố biên của $X$ là $n_X = [9, 27, 34, 18]$ ($n_{\text{bảng}} = 88$), $\overline{x} \approx 10{,}9659\%$, $s_X \approx 4{,}5711\%$.  
  $$u_{\alpha/2} = \frac{0{,}5}{4{,}5711 / \sqrt{88}} \approx 1{,}0261 \implies 1 - \alpha = 2\Phi(1{,}0261) - 1 \approx 2(0{,}8476) - 1 = 69{,}52\%.$$

- **c, d, e) KTC và cỡ mẫu cho trung bình Y toàn mẫu (n = 88):**

Phân bố biên của $Y$ theo bảng là $n_Y = [6, 25, 34, 17, 6]$ ($n_{\text{bảng}} = 88$):  
$\overline{y} = \dfrac{620}{88} \approx 7{,}0455\%$, $s_Y^2 \approx 25{,}6531 \implies s_Y \approx 5{,}0649\%$.  
- **c) KTC $95\%$ hai phía ($u_{0{,}025} = 1{,}96$):** $\varepsilon = 1{,}96\cdot\dfrac{5{,}0649}{\sqrt{88}} \approx 1{,}0583 \implies \mu_Y \in (5{,}9872;\ 8{,}1037)\%$.  
- **d) KTC một phía (trên) $99\%$ ($u_{0{,}01} = 2{,}33$):** sai số $2{,}33\cdot\dfrac{5{,}0649}{\sqrt{88}} \approx 1{,}2581$.  
  Cận trên: $(-\infty;\ 8{,}3035)\%$ (cận dưới tối thiểu là $(5{,}7874;\ +\infty)\%$ ).  
- **e) Cỡ mẫu ($\varepsilon_0 = 1{,}0$, $95\%$):** $n \ge \left(\dfrac{1{,}96 \times 5{,}0649}{1{,}0}\right)^2 \approx 98{,}55 \implies n = 99$ công ty.

- **f, g) Tỷ lệ thua lỗ (18/100) và h) KTC phương sai σ_X² và i) Thảo luận:**

- **f, g) Theo giả thiết $18$ công ty thua lỗ** trên $n = 100$ công ty (dù bảng chỉ có $4+2=6$ ô âm): $f = \dfrac{18}{100} = 0{,}18$.  
  KTC $95\%$ đối xứng: $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}18\cdot 0{,}82}{100}} \approx 0{,}0753 \implies p \in (0{,}1047;\ 0{,}2553)$.  
  KTC một phía (thấp hơn/chặn trên) $99\%$: $p < 0{,}18 + 2{,}33\sqrt{\dfrac{0{,}18\cdot 0{,}82}{100}} \approx 0{,}2695$, tức $(0;\ 0{,}2695)$ (cận dưới: $(0{,}0905;\ 1)$).  
  Cỡ mẫu để $\varepsilon_p \le 0{,}04$ ($95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}04}\right)^2 0{,}18\cdot 0{,}82 \approx 354{,}39 \implies n = 355$ công ty.  
- **h(i) Biết $\mu_X = 10$ ($\nu = 88$):** $\sum n_j(x'_j - 10)^2 = 1\,900$, $\hat{\sigma}_X^2 = \dfrac{1\,900}{88} \approx 21{,}5909$. Tra $\chi^2(88;\ 0{,}025) \approx 115{,}841$, $\chi^2(88;\ 0{,}975) \approx 63{,}941 \implies \sigma_X^2 \in (16{,}4017;\ 29{,}7149)$.  
- **h(ii) Chưa biết $\mu_X$ ($\nu = 87$):** $(n-1)s_X^2 \approx 1\,817{,}8977$, $\chi^2(87;\ 0{,}025) \approx 114{,}693$, $\chi^2(87;\ 0{,}975) \approx 63{,}089 \implies \sigma_X^2 \in (15{,}8501;\ 28{,}8147)$.  
- **i) Thảo luận:** Doanh thu tăng trưởng cao $X$ kéo ROE ($Y$) tăng rõ rệt (đường chéo chính bảng 2 chiều); tỷ lệ thua lỗ $18\%$ nhắc nhở nhà đầu tư sàng lọc kỹ sức khỏe tài chính; doanh nghiệp cần tối ưu biên lợi nhuận, kiểm soát chi phí vốn và đòn bẩy hợp lý để nâng ROE.

**Đáp số:** a) $(3{,}8864;\ 7{,}0395)\%$; b) $69{,}52\%$; c) $(5{,}9872;\ 8{,}1037)\%$; d) $Y < 8{,}3035\%$; e) $99$; f) $(0{,}1047;\ 0{,}2553)$; g) $p < 0{,}2695$, $n = 355$; h) $(16{,}402;\ 29{,}715)$ và $(15{,}850;\ 28{,}815)$.

### Dạng 4.4: Khoảng tin cậy cho tỷ lệ p & Ước lượng tổng thể N (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Cho mẫu kích thước n có k phần tử mang dấu hiệu A; yêu cầu ước lượng khoảng cho tỷ lệ p hoặc suy ngược ra số lượng phần tử N*p trong tổng thể quy mô N, hoặc tính độ tin cậy khi biết trước sai số ε.
- **Lưu ý bẫy hay sai:** ⚠️ Bài toán ngược tìm độ tin cậy (Bài tập 9b): sau khi tra Φ(u) xong, độ tin cậy là 2Φ(u) - 1 chứ KHÔNG phải Φ(u)!

#### Bài tập 9 – Chương 4 (tr. 286) — Phỏng vấn 500 hộ gia đình (KTC & Bài toán ngược tìm độ tin cậy)

**Đề bài:**

Người ta phỏng vấn $n = 500$ hộ gia đình trong một thành phố có tổng số hộ $N = 20\,000$ và thấy $k = 200$ hộ có nhu cầu về mặt hàng này.  
a) Ước lượng tỷ lệ và số hộ gia đình có nhu cầu với độ tin cậy $95\%$.  
b) Nếu muốn ước lượng tỷ lệ với độ chính xác $\varepsilon = 4\%$, độ tin cậy đạt được là bao nhiêu phần trăm? (Cho $\Phi(1{,}83) = 0{,}9664$.)

> **Gợi ý:** Câu b) giải $u_{\alpha/2} = \dfrac{0{,}04}{\sqrt{0{,}4\cdot 0{,}6 / 500}} \approx 1{,}8257 \approx 1{,}83$, sau đó tính $1-\alpha = 2\Phi(1{,}83)-1$.

**Lời giải chi tiết:**

- **a) KTC 95% cho tỷ lệ và số hộ có nhu cầu:**

Tỷ lệ mẫu $f = \dfrac{200}{500} = 0{,}4$. Với $1-\alpha=0{,}95 \implies u_{0{,}025} = 1{,}96$:
$$\varepsilon = 1{,}96\sqrt{\frac{0{,}4\cdot 0{,}6}{500}} \approx 0{,}04294.$$
- KTC $95\%$ cho tỷ lệ $p$: $(0{,}4 - 0{,}04294;\ 0{,}4 + 0{,}04294) = (0{,}3571;\ 0{,}4429)$ hay $(35{,}71\%;\ 44{,}29\%)$.  
- KTC $95\%$ cho số hộ có nhu cầu ($N=20\,000$): $(20\,000\cdot 0{,}35706;\ 20\,000\cdot 0{,}44294) \approx (7\,141;\ 8\,859)$ hộ.

- **b) Tìm độ tin cậy khi biết sai số ε = 0,04:**

$$u_{\alpha/2} = \frac{\varepsilon}{\sqrt{f(1-f)/n}} = \frac{0{,}04}{\sqrt{0{,}4\cdot 0{,}6/500}} \approx 1{,}8257 \approx 1{,}83$$
Suy ra độ tin cậy: $1 - \alpha = 2\Phi(1{,}83) - 1 = 2(0{,}9664) - 1 = 0{,}9328 = 93{,}28\%$.

**Đáp số:** a) $p \in (35{,}71\%;\ 44{,}29\%)$, số hộ $\in (7\,141;\ 8\,859)$;   b) Độ tin cậy $\approx 93{,}28\%$.

#### Bài tập 14 – Chương 4 (tr. 294) — Ước lượng số sản phẩm lỗi trong kho 15.000 linh kiện

**Đề bài:**

Một xưởng sản xuất linh kiện điện tử gồm $N = 15\,000$ sản phẩm. Kiểm tra ngẫu nhiên $n = 120$ sản phẩm thì phát hiện $18$ sản phẩm bị lỗi. Với độ tin cậy $95\%$:  
a) Ước lượng khoảng cho tỷ lệ $p$ sản phẩm bị lỗi trong toàn xưởng.  
b) Tìm khoảng tin cậy cho số lượng sản phẩm bị lỗi trong toàn kho hàng.

> **Gợi ý:** Tỷ lệ lỗi mẫu $f = 18/120 = 0{,}15$.

**Lời giải chi tiết:**

- **a) KTC cho tỷ lệ p:**

Ta có $f = \dfrac{18}{120} = 0{,}15$, $u_{0{,}025} = 1{,}96$:
$$\varepsilon = 1{,}96\sqrt{\frac{0{,}15 \cdot 0{,}85}{120}} \approx 0{,}06389 \implies p \in (0{,}0861;\ 0{,}2139) \ (8{,}61\% \text{ đến } 21{,}39\%).$$

- **b) KTC cho số lượng sản phẩm lỗi:**

Nhân khoảng trên với $N = 15\,000$:
$$15\,000 \cdot 0{,}08611 \approx 1\,292, \qquad 15\,000 \cdot 0{,}21389 \approx 3\,208.$$
Số sản phẩm lỗi ước tính nằm trong khoảng từ $1\,292$ đến $3\,208$ sản phẩm.

**Đáp số:** a) $p \in (8{,}61\%;\ 21{,}39\%)$;   b) Số sản phẩm lỗi $\in (1\,292;\ 3\,208)$.

#### Bài tập 15 – Chương 4 (tr. 295) — Ước lượng số khách hàng hài lòng tối thiểu (KTC một phía cho tỷ lệ)

**Đề bài:**

Một công ty nghiên cứu thị trường khảo sát mức độ hài lòng của khách hàng về một sản phẩm mới. Trong tổng số $N = 5\,000\,000$ khách hàng, người ta chọn ngẫu nhiên $n = 1\,200$ người để phỏng vấn, trong đó có $864$ người cho biết họ hài lòng với sản phẩm. Với mức độ tin cậy $95\%$, hãy ước lượng **số lượng tối thiểu** khách hàng hài lòng với sản phẩm trong toàn bộ thị trường.

> **Gợi ý:** Yêu cầu "số lượng tối thiểu" là KTC **một phía giới hạn dưới** ở mức $95\%$ ($\alpha = 0{,}05$), dùng phân vị $u_{0{,}05} = 1{,}645$ (chứ không phải $1{,}96$).

**Lời giải chi tiết:**

- **1. Tỷ lệ mẫu và KTC một phía giới hạn dưới cho p:**

Tỷ lệ khách hàng hài lòng trong mẫu:
$$f = \frac{864}{1\,200} = 0{,}72.$$
Kiểm tra điều kiện xấp xỉ chuẩn: $nf = 864 \ge 5$, $n(1-f) = 336 \ge 5$.  
Với độ tin cậy $1 - \alpha = 0{,}95 \implies \alpha = 0{,}05$, tra phân vị một phía $u_{0{,}05} = 1{,}645$ (chính xác $1{,}6449$):
$$p > f - u_{0{,}05}\sqrt{\frac{f(1-f)}{n}} = 0{,}72 - 1{,}645\sqrt{\frac{0{,}72 \cdot 0{,}28}{1\,200}} \approx 0{,}72 - 0{,}02132 = 0{,}69868.$$

- **2. Suy ra số khách hàng hài lòng tối thiểu trong toàn thị trường:**

Nhân giới hạn dưới của tỷ lệ với quy mô thị trường $N = 5\,000\,000$:
$$N \cdot p_{\min} = 5\,000\,000 \times 0{,}698678 \approx 3\,493\,392\text{ khách hàng}$$
(nếu dùng phân vị chính xác $u_{0{,}05} \approx 1{,}64485$ thì ra $3\,493\,401$ khách hàng; nếu làm tròn $p_{\min} \approx 0{,}6987$ thì $3\,493\,500$ khách hàng).

**Đáp số:** Tỷ lệ hài lòng tối thiểu $p > 69{,}87\%$; số khách hàng hài lòng tối thiểu khoảng $3\,493\,392$ người (xấp xỉ $3{,}493$ triệu khách hàng).

#### Bài tập 16 – Chương 4 (tr. 295) — Ước lượng quần thể rùa biển bằng phương pháp Bắt – Đánh dấu – Bắt lại

**Đề bài:**

Để ước lượng số lượng cá thể rùa biển trong một khu bảo tồn, các nhà sinh học đánh dấu $M = 150$ con rùa rồi thả chúng về biển. Vài tuần sau, họ bắt ngẫu nhiên $n = 80$ con rùa và thấy có $m = 24$ con đã được đánh dấu. Với mức độ tin cậy $95\%$:  
a) Hãy ước lượng tổng số rùa biển trong khu bảo tồn.  
b) Nếu muốn sai số ước lượng không vượt quá $\varepsilon = 10$ cá thể ở mức tin cậy $95\%$, cần bắt lại ít nhất bao nhiêu con rùa trong lần thứ hai?

> **Gợi ý:** Đây là mô hình Capture–Recapture (Lincoln–Petersen): tỷ lệ đánh dấu $p = \dfrac{M}{N} \approx f = \dfrac{m}{n} \implies \hat{N} = \dfrac{Mn}{m}$. Lưu ý câu b) khi $N \approx 500$ hữu hạn thì cần dùng hệ số hiệu chỉnh tổng thể hữu hạn $\dfrac{N-n}{N-1}$.

**Lời giải chi tiết:**

- **a) Ước lượng điểm và KTC 95% cho tổng số rùa N:**

Tỷ lệ rùa có đánh dấu trong mẫu bắt lại: $f = \dfrac{m}{n} = \dfrac{24}{80} = 0{,}30$.  
Vì $p = \dfrac{M}{N} \approx f$, ước lượng điểm Lincoln–Petersen cho tổng số rùa biển là:
$$\hat{N} = \frac{M \cdot n}{m} = \frac{150 \times 80}{24} = 500\text{ con}$$
(ước lượng hiệu chỉnh Chapman cho mẫu vừa là $\hat{N}_C = \dfrac{(M+1)(n+1)}{m+1} - 1 = \dfrac{151\cdot 81}{25} - 1 \approx 488$ con).  
Xây dựng KTC $95\%$ ($u_{0{,}025} = 1{,}96$) từ KTC của tỷ lệ $p = \dfrac{M}{N}$:  
Sai số tỷ lệ: $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}30 \cdot 0{,}70}{80}} \approx 0{,}10042 \implies p \in (0{,}19958;\ 0{,}40042)$.  
Vì $N = \dfrac{M}{p}$ nghịch biến theo $p$, KTC $95\%$ cho $N$ là:
$$N \in \left(\frac{150}{0{,}40042};\ \frac{150}{0{,}19958}\right) \approx (374{,}6;\ 751{,}6) \approx (375;\ 752)\text{ con}.$$
(Ghi chú: nếu dùng phương pháp Delta trực tiếp $\text{SE}(\hat{N}) = \sqrt{\dfrac{M^2 n(n-m)}{m^3}} \approx 85{,}39$, KTC đối xứng là $500 \pm 1{,}96\cdot 85{,}39 \approx (333;\ 667)$ con.)

- **b) Số rùa cần bắt lại ở lần 2 để sai số không quá ε = 10 con:**

Theo phương pháp Delta cho $\hat{N} = \dfrac{Mn}{m}$ với phân phối siêu bội (bắt không hoàn lại $n$ cá thể từ tổng thể hữu hạn $\hat{N} \approx 500$, $p \approx f = 0{,}30$):
$$\text{Var}(\hat{N}) \approx \frac{\hat{N}^2(1-f)}{n f} \cdot \frac{\hat{N} - n}{\hat{N} - 1}.$$
Điều kiện sai số $u_{0{,}025}\sqrt{\text{Var}(\hat{N})} \le 10$:
- Nếu bỏ qua hệ số hiệu chỉnh tổng thể hữu hạn $\dfrac{\hat{N}-n}{\hat{N}-1}$: $n \ge \left(\dfrac{1{,}96 \cdot 500}{10}\right)^2 \dfrac{0{,}7}{0{,}3} \approx 22\,410$ con, vượt quá tổng số rùa hiện có ($\approx 500$) nên vô lý về mặt thực tế.  
- Khi áp dụng đúng hệ số hiệu chỉnh tổng thể hữu hạn cho lấy mẫu không hoàn lại:
$$1{,}96\sqrt{\frac{500^2 \cdot (0{,}7/0{,}3)}{n} \cdot \frac{500 - n}{499}} \le 10 \iff \frac{500 - n}{n} \le \frac{100 \cdot 499}{1{,}96^2 \cdot 250\,000 \cdot (7/3)} \approx 0{,}022268.$$
Giải ra $500 \le 1{,}022268\,n \implies n \ge 489{,}11$, suy ra cần bắt lại ít nhất $n = 490$ con (gần như toàn bộ quần thể rùa để đạt sai số $\le 10$ con).

**Đáp số:** a) $\hat{N} = 500$ con, KTC $95\%$: $(375;\ 752)$ con (theo nghịch đảo KTC tỷ lệ); b) Với tổng thể hữu hạn $\hat{N} \approx 500$, cần bắt lại ít nhất $490$ con (nếu dùng công thức mẫu lớn không hiệu chỉnh tổng thể hữu hạn thì ra $22\,410$, không khả thi do $> \hat{N}$).

### Dạng 4.5: Khoảng tin cậy cho phương sai σ² & độ lệch chuẩn σ (⭐ Cần chú ý)

- **Dấu hiệu nhận biết:** Giả sử mẫu từ phân phối chuẩn N(μ, σ²), yêu cầu ước lượng khoảng cho độ đồng đều / phương sai σ² hoặc độ lệch chuẩn σ.
- **Lưu ý bẫy hay sai:** ⚠️ Bẫy nhầm ký hiệu trang 290 vs Bảng 5: Luôn kiểm tra χ²_dưới < χ²_trên trước khi chia để cận dưới < cận trên! | ⚠️ Nhầm bậc tự do n với n-1 khi đã biết μ.

#### Bài tập 10 – Chương 4 (tr. 292–293, có gợi ý) — KTC 95% cho phương sai & độ lệch chuẩn (trường hợp biết μ)

**Đề bài:**

Một loại dây cáp điện có đường kính chuẩn thiết kế là $\mu = 5{,}0\text{ mm}$. Kỹ thuật viên đo ngẫu nhiên $n = 6$ sợi dây và ghi nhận (mm): $4{,}95;\ 5{,}10;\ 4{,}85;\ 5{,}05;\ 4{,}90;\ 5{,}00$.  
1. Tính $\sum_{i=1}^6 (x_i - \mu)^2$.  
2. Dựng KTC $95\%$ cho phương sai $\sigma^2$ của đường kính dây (giả sử phân phối chuẩn).  
3. Tính khoảng tin cậy $95\%$ cho độ lệch chuẩn $\sigma$.

> **Gợi ý:** Vì đã biết $\mu = 5{,}0$ nên bậc tự do là $\nu = n = 6$. Tra Bảng 5 được $\chi^2(6;\ 0{,}025) \approx 14{,}4494$ và $\chi^2(6;\ 0{,}975) \approx 1{,}2373$.

**Lời giải chi tiết:**

- **1. Tính tổng bình phương sai lệch quanh μ:**

$$\sum_{i=1}^6 (x_i - 5{,}0)^2 = (-0{,}05)^2 + 0{,}10^2 + (-0{,}15)^2 + 0{,}05^2 + (-0{,}10)^2 + 0^2$$
$$= 0{,}0025 + 0{,}0100 + 0{,}0225 + 0{,}0025 + 0{,}0100 + 0 = 0{,}0475.$$

- **2. KTC 95% cho phương sai σ² & 3. cho độ lệch chuẩn σ:**

Với $\nu = n = 6$, $\alpha = 0{,}05$, hai phân vị $\chi^2$ là $\chi^2_{\text{lớn}} = 14{,}4494$ và $\chi^2_{\text{nhỏ}} = 1{,}2373$.  
- KTC $95\%$ cho $\sigma^2$:
$$\left(\frac{0{,}0475}{14{,}4494};\ \frac{0{,}0475}{1{,}2373}\right) \approx (0{,}003287;\ 0{,}038390).$$
- KTC $95\%$ cho $\sigma$ (lấy căn bậc hai):
$$\left(\sqrt{0{,}003287};\ \sqrt{0{,}038390}\right) \approx (0{,}0573;\ 0{,}1959)\text{ mm}.$$

**Đáp số:** 1) $0{,}0475$;   2) $\sigma^2 \in (0{,}00329;\ 0{,}03839)$;   3) $\sigma \in (0{,}0573;\ 0{,}1959)\text{ mm}$.

---

## Chương 5. Kiểm định giả thiết thống kê
*Phạm vi giáo trình: Trang 308–376 (PDF 311–379)*

### Dạng 5.1: Kiểm định giá trị trung bình μ (1 mẫu) (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Cho bảng/dãy số liệu hoặc x̄, s; yêu cầu kiểm định tuyên bố về trung bình μ_0 (có đúng không, có tăng/giảm không).
- **Lưu ý bẫy hay sai:** ⚠️ Đặt nhầm đối thuyết 2 phía thành 1 phía (hoặc ngược lại): từ khóa 'tăng lên' -> K: μ > μ_0 (1 phía phải); 'có chính xác không / có bị lệch không' -> K: μ != μ_0 (2 phía). | ⚠️ Với mẫu nhỏ n < 30 chưa biết σ, quên dùng phân vị Student t(n-1, α/2) mà lại dùng 1,96!

#### Bài tập 1 – Chương 5 (tr. 319) — Kiểm định tuổi thọ bóng đèn (n = 40, hai phía)

**Đề bài:**

Một nhà máy sản xuất bóng đèn tuyên bố tuổi thọ trung bình là $\mu_0 = 1000$ giờ. Lấy mẫu ngẫu nhiên $n = 40$ bóng đèn, thu được bảng:  

| Khoảng (giờ) | 920–960 | 960–1000 | 1000–1040 | 1040–1080 |
| --- | --- | --- | --- | --- |
| Trung điểm $x_i$ | 940 | 980 | 1020 | 1060 |
| Tần số $n_i$ | 6 | 14 | 12 | 8 |

Kiểm định xem tuyên bố của nhà máy có chính xác không với $\alpha = 0{,}05$.

> **Gợi ý:** Đây là kiểm định 2 phía ($K: \mu \neq 1000$) với $n = 40 \ge 30$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết & Đặc trưng mẫu:**

Đặt $\begin{cases} H: \mu = 1000 \\ K: \mu \neq 1000 \end{cases}$ (kiểm định 2 phía, $\alpha = 0{,}05$).  
Từ bảng tần số ($n=40$): $\overline{x} = \dfrac{6(940)+14(980)+12(1020)+8(1060)}{40} = 1002$ giờ;   $s \approx 39{,}4319$ giờ.

- **Bước 2: Thống kê kiểm định & Miền bác bỏ:**

Vì $n = 40 \ge 30$, chọn thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim N(0,1)$.  
Miền bác bỏ $W = \{|t| > u_{0{,}025} = 1{,}96\}$.

- **Bước 3: Tính giá trị quan sát & Kết luận:**

$$t_{\text{qs}} = \frac{1002 - 1000}{39{,}4319/\sqrt{40}} \approx 0{,}3208.$$
Vì $|t_{\text{qs}}| = 0{,}3208 \le 1{,}96$ ($t_{\text{qs}} \notin W$) nên **chấp nhận $H$**. Ở mức ý nghĩa $5\%$, tuyên bố của nhà máy là đáng tin cậy.

**Đáp số:** $t_{\text{qs}} \approx 0{,}3208$, $|t_{\text{qs}}| \le 1{,}96 \implies$ Chấp nhận $H$ (tuyên bố $1000$ giờ đáng tin cậy).

#### Bài tập 2 – Chương 5 (tr. 319–320) — Kiểm định cường độ nén xi măng (n = 36, phía phải)

**Đề bài:**

Công ty xi măng cho rằng cường độ nén trung bình đạt $\mu_0 = 50\text{ MPa}$. Để đánh giá xem quy trình mới có giúp **tăng** cường độ trung bình hay không, lấy mẫu $n = 36$:  

| Khoảng (MPa) | 45–48 | 48–51 | 51–54 | 54–57 |
| --- | --- | --- | --- | --- |
| Trung điểm $x_i$ | 46,5 | 49,5 | 52,5 | 55,5 |
| Tần số $n_i$ | 5 | 9 | 13 | 9 |

Kiểm định với mức ý nghĩa $\alpha = 0{,}05$.

> **Gợi ý:** Từ khóa 'tăng cường độ trung bình' $\implies$ kiểm định phía phải $K: \mu > 50$, dùng $u_{0{,}05} = 1{,}645$ (hoặc $1{,}65$).

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết & Đặc trưng mẫu:**

Đặt $\begin{cases} H: \mu = 50 \\ K: \mu > 50 \end{cases}$ (phía phải, $\alpha = 0{,}05$).  
Tính từ bảng ($n=36$): $\overline{x} \approx 51{,}6667\text{ MPa}$, $s \approx 3{,}0095\text{ MPa}$.

- **Bước 2 & 3: Thống kê, Miền bác bỏ & Kết luận:**

Miền bác bỏ $W = \{t > u_{0{,}05} = 1{,}645\}$.  
$$t_{\text{qs}} = \frac{51{,}6667 - 50}{3{,}0095/\sqrt{36}} \approx 3{,}3228.$$
Vì $t_{\text{qs}} = 3{,}3228 > 1{,}645$ nên **bác bỏ $H$, chấp nhận $K$**. Quy trình mới thực sự làm tăng cường độ nén trung bình.

**Đáp số:** $t_{\text{qs}} \approx 3{,}3228 > 1{,}645 \implies$ Bác bỏ $H$, quy trình mới có làm tăng cường độ trung bình.

#### Bài tập 3 – Chương 5 (tr. 320) — Kiểm định thể tích chai nước giải khát (n = 50, phía trái)

**Đề bài:**

Một công ty sản xuất nước giải khát khẳng định rằng trung bình thể tích mỗi chai là $\mu_0 = 330\text{ ml}$. Do nghi ngờ máy rót bị lệch, bộ phận kiểm tra chọn ngẫu nhiên $n = 50$ chai và ghi nhận bảng số liệu:  

| Khoảng ($\text{ml}$) | $320\text{–}325$ | $325\text{–}330$ | $330\text{–}335$ | $335\text{–}340$ |
| --- | --- | --- | --- | --- |
| Trung điểm $x_i$ | $322{,}5$ | $327{,}5$ | $332{,}5$ | $337{,}5$ |
| Tần số $n_i$ | $10$ | $18$ | $15$ | $7$ |

Tổng $n = 50$. Hãy kiểm định với mức ý nghĩa $\alpha = 0{,}05$ xem máy rót có đang **rót thiếu** (tức là trung bình nhỏ hơn $330\text{ ml}$) hay không.

> **Gợi ý:** Cụm từ "rót thiếu (nhỏ hơn $330\text{ ml}$)" là kiểm định một phía trái $K: \mu < 330$. Với $n = 50 \ge 30$, thống kê $t$ tuân theo chuẩn tắc $N(0, 1)$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt $\begin{cases} H: \mu = 330 \\ K: \mu < 330 \end{cases}$ (kiểm định phía trái, $\alpha = 0{,}05$).  
Từ bảng tần số ($n = 50$):  
- Trung bình mẫu: $\overline{x} = \dfrac{10(322{,}5) + 18(327{,}5) + 15(332{,}5) + 7(337{,}5)}{50} = \dfrac{16470}{50} = 329{,}4\text{ ml}$.  
- Phương sai mẫu: $s^2 = \dfrac{1}{49}\sum n_i(x_i - 329{,}4)^2 \approx 23{,}3571 \implies s \approx 4{,}8329\text{ ml}$.  
Vì $n = 50 \ge 30$ (chưa biết $\sigma$), chọn thống kê kiểm định $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim N(0, 1)$ khi $H$ đúng.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 3 với $\alpha = 0{,}05$ (1 phía trái): $u_{0{,}05} = 1{,}645$.  
Miền bác bỏ: $W = \{t < -1{,}645\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{329{,}4 - 330}{4{,}8329/\sqrt{50}} = \frac{-0{,}6}{0{,}6835} \approx -0{,}8779.$$
Vì $t_{\text{qs}} = -0{,}8779 \ge -1{,}645$ ($t_{\text{qs}} \notin W$) nên **chấp nhận $H$**. Ở mức ý nghĩa $\alpha = 0{,}05$, chưa đủ bằng chứng để kết luận máy rót đang rót thiếu.

**Đáp số:** $\overline{x} = 329{,}4$, $s \approx 4{,}8329$, $t_{\text{qs}} \approx -0{,}8779 \ge -1{,}645 \implies$ Chấp nhận $H$ (chưa đủ cơ sở kết luận máy rót thiếu).

#### Bài tập 4 – Chương 5 (tr. 323) — Kiểm định tuổi thọ pin với mẫu nhỏ (n = 6, Student)

**Đề bài:**

Công ty pin tuyên bố tuổi thọ trung bình $21{,}5$ giờ. Kiểm tra $n = 6$ chiếc pin thu được số liệu: $19,\ 18,\ 22,\ 20,\ 16,\ 25$ (giờ). Kết quả này có xác nhận quảng cáo của công ty là đúng không với $\alpha = 0{,}05$?

> **Gợi ý:** Mẫu nhỏ $n = 6 < 30$ chưa biết $\sigma \implies$ dùng phân phối Student $t(5;\ 0{,}025) = 2{,}571$.

**Lời giải chi tiết:**

- **Bước 1: Đặt giả thuyết & Tính x̄, s:**

Đặt $\begin{cases} H: \mu = 21{,}5 \\ K: \mu \neq 21{,}5 \end{cases}$ (2 phía, $\alpha = 0{,}05$).  
Từ $6$ số liệu: $\overline{x} = \dfrac{19+18+22+20+16+25}{6} = 20{,}0$ giờ.  
$s^2 = \dfrac{(-1)^2+(-2)^2+2^2+0^2+(-4)^2+5^2}{5} = \dfrac{50}{5} = 10 \implies s = \sqrt{10} \approx 3{,}1623$.

- **Bước 2 & 3: Kiểm định t(5):**

Thống kê $t = \dfrac{\overline{x}-\mu_0}{s/\sqrt{n}} \sim t(5)$. Tra Bảng 4: $t(5;\ 0{,}025) = 2{,}571$.  
Miền bác bỏ $W = \{|t| > 2{,}571\}$.  
$$t_{\text{qs}} = \frac{20{,}0 - 21{,}5}{\sqrt{10}/\sqrt{6}} \approx -1{,}1619.$$
Vì $|t_{\text{qs}}| = 1{,}1619 \le 2{,}571$ nên **chấp nhận $H$**: chưa đủ bằng chứng bác bỏ quảng cáo $21{,}5$ giờ.

**Đáp số:** $t_{\text{qs}} \approx -1{,}1619$, $|t_{\text{qs}}| \le 2{,}571 \implies$ Chấp nhận $H$ (quảng cáo có thể chấp nhận ở mức $\alpha=5\%$).

#### Bài tập 5 – Chương 5 (tr. 323) — Kiểm định mức chi tiêu hàng tháng của sinh viên (n = 16, phía phải)

**Đề bài:**

Một bản nghiên cứu thông báo rằng mức tiền dùng hàng tháng của sinh viên là $\mu_0 = 420$ nghìn đồng. Để kiểm tra, người ta chọn ngẫu nhiên $n = 16$ sinh viên và tìm được trung bình mỗi tháng họ tiêu $\overline{x} = 442$ nghìn đồng với độ lệch tiêu chuẩn mẫu $s = 60$ nghìn đồng. Với mức ý nghĩa $\alpha = 5\%$, nhận định xem kết luận báo cáo có **thấp hơn so với sự thật** hay không (giả sử chi tiêu có phân phối chuẩn)?

> **Gợi ý:** Báo cáo ($\mu_0 = 420$) thấp hơn sự thật ($\mu$) nghĩa là $\mu > 420$ (kiểm định phía phải). Do $n = 16 < 30$ và chưa biết $\sigma$, dùng phân phối Student $t(15)$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Báo cáo cho rằng $\mu_0 = 420$ thấp hơn thực tế tương ứng với $\mu > 420$.  
Đặt $\begin{cases} H: \mu = 420 \\ K: \mu > 420 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).  
Do $n = 16 < 30$, chưa biết $\sigma$ và giả sử phân phối chuẩn, chọn thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim t(n-1) = t(15)$ khi $H$ đúng.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 4 (Student) với bậc tự do $\nu = 15$ và $\alpha = 0{,}05$: $t(15;\ 0{,}05) = 1{,}753$.  
Miền bác bỏ: $W = \{t > 1{,}753\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{442 - 420}{60/\sqrt{16}} = \frac{22}{15} \approx 1{,}4667.$$
Vì $t_{\text{qs}} = 1{,}4667 \le 1{,}753$ ($t_{\text{qs}} \notin W$) nên **chấp nhận $H$**. Với mức ý nghĩa $5\%$, chưa đủ bằng chứng để cho rằng báo cáo $420$ nghìn đồng là thấp hơn so với sự thật.

**Đáp số:** $t_{\text{qs}} \approx 1{,}4667 \le t(15;\ 0{,}05) = 1{,}753 \implies$ Chấp nhận $H$ (chưa đủ cơ sở nói báo cáo thấp hơn thực tế).

#### Bài tập 6 – Chương 5 (tr. 324) — Kiểm định thời gian tan của viên thuốc (n = 25, hai phía)

**Đề bài:**

Một công ty dược phẩm cho biết trung bình một viên thuốc tan hoàn toàn trong nước sau $\mu_0 = 8$ phút. Thử nghiệm ngẫu nhiên $n = 25$ viên thuốc thu được bảng thời gian tan hết:  

| Khoảng (phút) | $6\text{–}7$ | $7\text{–}8$ | $8\text{–}9$ | $9\text{–}10$ |
| --- | --- | --- | --- | --- |
| Trung điểm $x_i$ | $6{,}5$ | $7{,}5$ | $8{,}5$ | $9{,}5$ |
| Tần số $n_i$ | $4$ | $9$ | $8$ | $4$ |

Tổng $n = 25$. Hãy kiểm định xem thông tin trên có chính xác không với mức ý nghĩa $\alpha = 0{,}05$.

> **Gợi ý:** Kiểm tra "có chính xác không" là bài toán hai phía $K: \mu \neq 8$. Do $n = 25 < 30$ chưa biết $\sigma$, dùng Student $t(24;\ 0{,}025) = 2{,}064$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt $\begin{cases} H: \mu = 8 \\ K: \mu \neq 8 \end{cases}$ (kiểm định 2 phía, $\alpha = 0{,}05$).  
Từ bảng mẫu ($n = 25$):  
- Trung bình mẫu: $\overline{x} = \dfrac{4(6{,}5) + 9(7{,}5) + 8(8{,}5) + 4(9{,}5)}{25} = \dfrac{199{,}5}{25} = 7{,}98$ phút.  
- Độ lệch chuẩn mẫu: $s^2 = \dfrac{1}{24}\sum n_i(x_i - 7{,}98)^2 \approx 0{,}9267 \implies s \approx 0{,}9626$ phút.  
Vì $n = 25 < 30$ (chưa biết $\sigma$, giả sử phân phối chuẩn), chọn thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim t(24)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 4 với $\nu = 24$ và $\alpha/2 = 0{,}025$: $t(24;\ 0{,}025) = 2{,}064$.  
Miền bác bỏ: $W = \{|t| > 2{,}064\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{7{,}98 - 8}{0{,}9626/\sqrt{25}} = \frac{-0{,}02}{0{,}1925} \approx -0{,}1039.$$
Vì $|t_{\text{qs}}| = 0{,}1039 \le 2{,}064$ ($t_{\text{qs}} \notin W$) nên **chấp nhận $H$**. Thông tin công ty đưa ra ($\mu_0 = 8$ phút) là đáng tin cậy ở mức ý nghĩa $5\%$.

**Đáp số:** $\overline{x} = 7{,}98$, $s \approx 0{,}9626$, $t_{\text{qs}} \approx -0{,}1039$, $|t_{\text{qs}}| \le 2{,}064 \implies$ Chấp nhận $H$ (thông tin $8$ phút chính xác).

#### Bài tập 7 – Chương 5 (tr. 324) — Kiểm định trọng lượng gà thịt (n = 15, phía trái)

**Đề bài:**

Một nông trại cho rằng trọng lượng trung bình của một con gà thịt đạt $\mu_0 = 2{,}5\text{ kg}$. Để kiểm tra xem năm nay gà có bị **giảm cân** do thời tiết lạnh không, người ta chọn ngẫu nhiên $n = 15$ con gà và thu được bảng:  

| Khoảng ($\text{kg}$) | $2{,}0\text{–}2{,}3$ | $2{,}3\text{–}2{,}6$ | $2{,}6\text{–}2{,}9$ |
| --- | --- | --- | --- |
| Trung điểm $x_i$ | $2{,}15$ | $2{,}45$ | $2{,}75$ |
| Tần số $n_i$ | $5$ | $7$ | $3$ |

Tổng $n = 15$. Kiểm định với mức ý nghĩa $\alpha = 0{,}05$.

> **Gợi ý:** Từ khóa "giảm cân" $\implies$ kiểm định phía trái $K: \mu < 2{,}5$. Mẫu nhỏ $n = 15 < 30 \implies$ tra $t(14;\ 0{,}05) = 1{,}761$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt $\begin{cases} H: \mu = 2{,}5 \\ K: \mu < 2{,}5 \end{cases}$ (kiểm định phía trái, $\alpha = 0{,}05$).  
Tính từ bảng ($n = 15$):  
- Trung bình mẫu: $\overline{x} = \dfrac{5(2{,}15) + 7(2{,}45) + 3(2{,}75)}{15} = \dfrac{36{,}15}{15} = 2{,}41\text{ kg}$.  
- Độ lệch chuẩn mẫu: $s^2 = \dfrac{1}{14}\sum n_i(x_i - 2{,}41)^2 \approx 0{,}04971 \implies s \approx 0{,}2230\text{ kg}$.  
Vì $n = 15 < 30$ (chưa biết $\sigma$, giả sử phân phối chuẩn), chọn thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim t(14)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 4 với $\nu = 14$ và $\alpha = 0{,}05$: $t(14;\ 0{,}05) = 1{,}761$.  
Miền bác bỏ phía trái: $W = \{t < -1{,}761\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{2{,}41 - 2{,}5}{0{,}2230/\sqrt{15}} = \frac{-0{,}09}{0{,}05757} \approx -1{,}5633.$$
Vì $t_{\text{qs}} = -1{,}5633 \ge -1{,}761$ ($t_{\text{qs}} \notin W$) nên **chấp nhận $H$**. Ở mức ý nghĩa $5\%$, chưa đủ bằng chứng khẳng định gà năm nay bị giảm cân so với $2{,}5\text{ kg}$.

**Đáp số:** $\overline{x} = 2{,}41$, $s \approx 0{,}2230$, $t_{\text{qs}} \approx -1{,}5633 \ge -1{,}761 \implies$ Chấp nhận $H$ (chưa đủ cơ sở kết luận gà giảm cân).

#### Bài tập 43 – Chương 5 (tr. 368) — Kiểm định trọng lượng gà xuất chuồng (n = 25, Student)

**Đề bài:**

Trọng lượng trung bình khi xuất chuồng ở một trại chăn nuôi gà công nghiệp năm trước là $2{,}8\text{ kg/con}$. Năm nay sử dụng thức ăn mới, cân thử $n = 25$ con thu được $\overline{x} = 3{,}2\text{ kg}$, $s^2 = 0{,}25$.  
a) Với $\alpha = 5\%$, loại thức ăn mới có thực sự làm **tăng** trọng lượng trung bình hay không?  
b) Nếu trại báo cáo trọng lượng trung bình khi xuất chuồng là $3{,}3\text{ kg/con}$ thì kết luận này có được chấp nhận không ($\alpha = 5\%$)?

> **Gợi ý:** Mẫu nhỏ $n = 25 < 30$, chưa biết $\sigma$ (giả sử trọng lượng phân phối chuẩn) $\implies$ dùng Student $t(24)$ với $s = \sqrt{0{,}25} = 0{,}5$. Câu (a) kiểm định 1 phía phải; câu (b) kiểm định 2 phía với $\mu_0' = 3{,}3$.

**Lời giải chi tiết:**

- **Câu a) Kiểm định thức ăn mới có làm tăng trọng lượng:**

**Bước 1:** Đặt $\begin{cases} H: \mu = 2{,}8 \\ K: \mu > 2{,}8 \end{cases}$ (1 phía phải, $\alpha = 0{,}05$). Thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim t(24)$, với $s = \sqrt{0{,}25} = 0{,}5$.  
**Bước 2:** Tra Bảng 4: $t(24;\ 0{,}05) = 1{,}711 \implies W = \{t > 1{,}711\}$.  
**Bước 3:**
$$t_{\text{qs}} = \frac{3{,}2 - 2{,}8}{0{,}5 / \sqrt{25}} = \frac{0{,}4}{0{,}1} = 4{,}0.$$
Vì $t_{\text{qs}} = 4{,}0 > 1{,}711$ nên **bác bỏ $H$, chấp nhận $K$**: thức ăn mới thực sự làm tăng trọng lượng trung bình.

- **Câu b) Kiểm định báo cáo μ₀' = 3,3 kg/con:**

**Bước 1:** Đặt $\begin{cases} H: \mu = 3{,}3 \\ K: \mu \neq 3{,}3 \end{cases}$ (2 phía, $\alpha = 0{,}05$). Dùng thống kê $t = \dfrac{\overline{x} - 3{,}3}{s/\sqrt{n}} \sim t(24)$.  
**Bước 2:** Tra Bảng 4 với $\alpha/2 = 0{,}025$: $t(24;\ 0{,}025) = 2{,}064 \implies W = \{|t| > 2{,}064\}$.  
**Bước 3:**
$$t_{\text{qs}} = \frac{3{,}2 - 3{,}3}{0{,}5 / \sqrt{25}} = \frac{-0{,}1}{0{,}1} = -1{,}0.$$
Vì $|t_{\text{qs}}| = 1{,}0 \le 2{,}064$ nên **chấp nhận $H$**: báo cáo trọng lượng trung bình $3{,}3\text{ kg/con}$ có thể chấp nhận được ở mức ý nghĩa $5\%$.

**Đáp số:** a) $t_{\text{qs}} = 4{,}0 > 1{,}711 \implies$ Có làm tăng trọng lượng; b) $t_{\text{qs}} = -1{,}0$, $|t_{\text{qs}}| \le 2{,}064 \implies$ Chấp nhận báo cáo $3{,}3\text{ kg/con}$.

#### Bài tập 45 – Chương 5 (tr. 368) — Kiểm định nghi ngờ trọng lượng sản phẩm giảm sút (n = 25)

**Đề bài:**

Trọng lượng của một loại sản phẩm có phân phối chuẩn với trung bình $\mu = 500\text{ g}$. Nghi ngờ trọng lượng có xu hướng giảm sút, cân thử $n = 25$ sản phẩm thu được:  

| Trọng lượng (g) | 480 | 485 | 490 | 495 | 500 | 510 |
| --- | --- | --- | --- | --- | --- | --- |
| Số sản phẩm ($n_i$) | 2 | 3 | 8 | 5 | 3 | 4 |

Với mức ý nghĩa $\alpha = 5\%$, hãy kết luận xem điều nghi ngờ trên có đúng không.

> **Gợi ý:** Tính $\overline{x}$ và $s$ từ bảng tần số ($n = 25 < 30$); kiểm định phía trái $K: \mu < 500$ bằng Student $t(24)$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và tính đặc trưng mẫu:**

Đặt $\begin{cases} H: \mu = 500 \\ K: \mu < 500 \end{cases}$ (1 phía trái, $\alpha = 0{,}05$).  
Từ bảng tần số với $n = 25$:
$$\overline{x} = \frac{480(2)+485(3)+490(8)+495(5)+500(3)+510(4)}{25} = \frac{12\,350}{25} = 494{,}0\text{ g}.$$
$$s^2 = \frac{1}{24}\sum_{i=1}^6 n_i(x_i - 494)^2 = \frac{1\,900}{24} \approx 79{,}1667 \implies s \approx 8{,}8976\text{ g}.$$
Do $X \sim N(\mu, \sigma^2)$ chưa biết $\sigma$ và $n = 25 < 30$, dùng thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim t(24)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 4 với bậc tự do $\nu = 24$, kiểm định phía trái $\alpha = 0{,}05$: $t(24;\ 0{,}05) = 1{,}711$.  
Miền bác bỏ: $W = \{t < -1{,}711\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{494{,}0 - 500}{8{,}8976 / \sqrt{25}} = \frac{-6}{1{,}7795} \approx -3{,}3717.$$
Vì $t_{\text{qs}} = -3{,}3717 < -1{,}711$ ($t_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**. Với mức ý nghĩa $5\%$, nghi ngờ trọng lượng sản phẩm có xu hướng giảm sút là đúng.

**Đáp số:** $\overline{x} = 494{,}0$, $s \approx 8{,}8976$; $t_{\text{qs}} \approx -3{,}3717 < -1{,}711 \implies$ Bác bỏ $H$, trọng lượng thực sự giảm sút.

#### Bài tập 47 – Chương 5 (tr. 369) — Kiểm định định mức và độ biến động tiêu thụ điện (n = 100)

**Đề bài:**

Trước đây định mức tiêu dùng điện cho một hộ gia đình là $\mu_0 = 140\text{ KW/tháng}$. Theo dõi $n = 100$ hộ thu được bảng số liệu:  

| Lượng điện tiêu thụ $X$ | 100–120 | 120–140 | 140–160 | 160–180 | 180–220 |
| --- | --- | --- | --- | --- | --- |
| Số hộ $n_i$ | 14 | 25 | 30 | 20 | 11 |

a) Theo bạn, có cần thay đổi định mức tiêu thụ điện không? Kiểm định với $\alpha = 5\%$.  
b) Nếu trước đây độ lệch chuẩn của $X$ là $\sigma_0 = 20\text{ KW/tháng}$, hiện nay mức độ biến động đó có thay đổi (tăng hay giảm) không? Kết luận với $\alpha = 5\%$.

> **Gợi ý:** Chú ý khoảng cuối $180\text{–}220$ có trung điểm $x_5 = 200$ (bề rộng $40$, không phải $20$!). Câu (b) bình phương $\sigma_0 = 20 \implies \sigma_0^2 = 400$, dùng $\chi^2(99)$.

**Lời giải chi tiết:**

- **Tính đặc trưng mẫu từ bảng số liệu:**

Các trung điểm lần lượt là $110,\ 130,\ 150,\ 170,\ 200$ ($n = 100$):
$$\overline{x} = \frac{110(14)+130(25)+150(30)+170(20)+200(11)}{100} = \frac{14\,890}{100} = 148{,}9\text{ KW/tháng}.$$
$$s^2 = \frac{1}{99}\sum_{i=1}^5 n_i(x_i - 148{,}9)^2 = \frac{67\,779}{99} \approx 684{,}6364 \implies s \approx 26{,}1656\text{ KW/tháng}.$$

- **Câu a) Kiểm định định mức tiêu thụ điện μ₀ = 140:**

**Bước 1:** Đặt $\begin{cases} H: \mu = 140 \\ K: \mu \neq 140 \end{cases}$ (2 phía, $\alpha = 0{,}05$). Vì $n = 100 \ge 30$, dùng thống kê $t = \dfrac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim N(0,1)$.  
**Bước 2:** Tra Bảng 3: $u_{0{,}025} = 1{,}96 \implies W = \{|t| > 1{,}96\}$.  
**Bước 3:**
$$t_{\text{qs}} = \frac{148{,}9 - 140}{26{,}1656 / \sqrt{100}} = \frac{8{,}9}{2{,}6166} \approx 3{,}4014.$$
Vì $|t_{\text{qs}}| = 3{,}4014 > 1{,}96$ nên **bác bỏ $H$, chấp nhận $K$**: mức tiêu thụ điện trung bình hiện nay đã tăng lên khác $140\text{ KW/tháng}$, nên **cần thay đổi định mức**.

- **Câu b) Kiểm định mức độ biến động σ₀ = 20 (σ₀² = 400):**

**Bước 1:** Đặt $\begin{cases} H: \sigma^2 = 400 \\ K: \sigma^2 \neq 400 \end{cases}$ ($\alpha = 0{,}05$). Thống kê $\chi^2 = \dfrac{(n-1)s^2}{\sigma_0^2} \sim \chi^2(99)$.  
**Bước 2:** Với bậc tự do $\nu = 99$, giá trị tới hạn chính xác là $\chi^2(99;\ 0{,}975) \approx 73{,}3611$ và $\chi^2(99;\ 0{,}025) \approx 128{,}4220$ (theo xấp xỉ chuẩn $\frac{1}{2}(\pm u_{\alpha/2} + \sqrt{2\nu-1})^2 \approx [72{,}91;\ 127{,}93]$).  
Miền bác bỏ $W = \{\chi^2 < 73{,}3611 \text{ hoặc } \chi^2 > 128{,}4220\}$.  
**Bước 3:**
$$\chi^2_{\text{qs}} = \frac{99 \cdot 684{,}6364}{400} = \frac{67\,779}{400} = 169{,}4475.$$
Vì $\chi^2_{\text{qs}} = 169{,}4475 > 128{,}4220$ nên **bác bỏ $H$**: mức độ biến động lượng điện tiêu thụ hiện nay đã **tăng lên** đáng kể.

**Đáp số:** a) $t_{\text{qs}} \approx 3{,}4014 > 1{,}96 \implies$ Cần thay đổi định mức; b) $\chi^2_{\text{qs}} \approx 169{,}4475 > 128{,}4220 \implies$ Độ biến động đã tăng lên.

#### Bài tập 48 – Chương 5 (tr. 369–370) — Bài toán tổng hợp về hàm lượng dầu trong trái cây (n = 225)

**Đề bài:**

Hàm lượng dầu trung bình trong một loại trái cây lúc đầu là $5\%$. Sau khi bón phân N, kiểm tra một số trái thu được bảng sau:  

| Hàm lượng dầu (%) | 1–5 | 5–9 | 9–13 | 13–17 | 17–21 | 21–25 | 25–29 | 29–33 | 33–37 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Số trái ($n_i$) | 51 | 47 | 39 | 36 | 32 | 8 | 7 | 3 | 2 |

a) Kiểm định xem phân N có làm thay đổi hàm lượng dầu trung bình không ($\alpha = 1\%$).  
b) Ước lượng hàm lượng dầu trung bình sau khi chăm bón với độ tin cậy $99{,}73\%$.  
c) Muốn ước lượng hàm lượng dầu trung bình với độ chính xác $0{,}8\%$ thì độ tin cậy đạt được là bao nhiêu?  
d) Những trái có hàm lượng từ $21\%$ trở lên gọi là loại A. Ước lượng tỷ lệ loại A với độ tin cậy $95\%$.  
e) Có thể xem phương sai hàm lượng dầu là $500$ được không với $\alpha = 5\%$ (giả thiết phân phối chuẩn)?

> **Gợi ý:** Tổng cỡ mẫu $n = 225$ ($\sqrt{n} = 15$), tính $\overline{x} = 11{,}5333$, $s^2 = 53$. Độ tin cậy $99{,}73\%$ ứng với $u = 3$.

**Lời giải chi tiết:**

- **Tính đặc trưng mẫu (n = 225):**

Trung điểm các khoảng là $3, 7, 11, 15, 19, 23, 27, 31, 35$. Với $n = 225$:
$$\overline{x} = \frac{3(51)+7(47)+11(39)+15(36)+19(32)+23(8)+27(7)+31(3)+35(2)}{225} = \frac{2\,595}{225} \approx 11{,}5333\%.$$
$$s^2 = \frac{1}{224}\sum_{i=1}^9 n_i(x_i - \overline{x})^2 = \frac{11\,872}{224} = 53 \implies s = \sqrt{53} \approx 7{,}2801\%.$$

- **Câu a) Kiểm định μ₀ = 5% (3 bước, α = 1%):**

**Bước 1:** Đặt $\begin{cases} H: \mu = 5 \\ K: \mu \neq 5 \end{cases}$ (2 phía). Thống kê $t = \dfrac{\overline{x} - 5}{s/\sqrt{225}} \sim N(0,1)$.  
**Bước 2:** Tra Bảng 3 với $\alpha = 0{,}01 \implies u_{0{,}005} = 2{,}58$, $W = \{|t| > 2{,}58\}$.  
**Bước 3:**
$$t_{\text{qs}} = \frac{11{,}5333 - 5}{7{,}2801 / 15} = \frac{6{,}5333}{0{,}4853} \approx 13{,}4613.$$
Vì $|t_{\text{qs}}| = 13{,}4613 > 2{,}58$ nên **bác bỏ $H$**: phân N thực sự làm thay đổi (tăng) hàm lượng dầu trung bình.

- **Câu b, c, d) Khoảng tin cậy μ, độ tin cậy và tỷ lệ loại A:**

**b) KTC $99{,}73\%$ cho $\mu$:** Có $2\Phi(u) - 1 = 0{,}9973 \implies \Phi(u) = 0{,}99865 \implies u = 3{,}00$.
$$\varepsilon = 3 \cdot \frac{\sqrt{53}}{15} \approx 1{,}4560\% \implies \mu \in [10{,}0773\%;\ 12{,}9894\%].$$
**c) Độ tin cậy khi $\varepsilon = 0{,}8\%$:**
$$u = \frac{\varepsilon\sqrt{n}}{s} = \frac{0{,}8 \cdot 15}{\sqrt{53}} \approx 1{,}6483.$$
Tra Bảng 3: $\Phi(1{,}65) \approx 0{,}9504$ (chính xác $0{,}95035$) $\implies$ độ tin cậy $1 - \alpha = 2\Phi(1{,}6483) - 1 \approx 90{,}07\%$.  
**d) KTC $95\%$ cho tỷ lệ loại A ($\ge 21\%$):** Số trái loại A là $k = 8 + 7 + 3 + 2 = 20 \implies f = \dfrac{20}{225} \approx 0{,}0889$.
$$\varepsilon_p = 1{,}96\sqrt{\frac{0{,}0889(1 - 0{,}0889)}{225}} \approx 0{,}0372 \implies p \in [0{,}0517;\ 0{,}1261]\ (\text{hay } 5{,}17\% \text{ đến } 12{,}61\%).$$

- **Câu e) Kiểm định phương sai σ₀² = 500 (3 bước, α = 5%):**

**Bước 1:** Đặt $\begin{cases} H: \sigma^2 = 500 \\ K: \sigma^2 \neq 500 \end{cases}$ ($\alpha = 0{,}05$). Thống kê $\chi^2 = \dfrac{224\,s^2}{500} \sim \chi^2(224)$.  
**Bước 2:** Với $\nu = 224$, hai ngưỡng tới hạn là $\chi^2(224;\ 0{,}975) \approx 184{,}4409$ và $\chi^2(224;\ 0{,}025) \approx 267{,}3453$ (xấp xỉ chuẩn cho $[183{,}98;\ 266{,}86]$).  
Miền bác bỏ $W = \{\chi^2 < 184{,}4409 \text{ hoặc } \chi^2 > 267{,}3453\}$.  
**Bước 3:**
$$\chi^2_{\text{qs}} = \frac{224 \cdot 53}{500} = 23{,}7440.$$
Vì $23{,}7440 < 184{,}4409$ ($\chi^2_{\text{qs}} \in W$) nên **bác bỏ $H$**: không thể xem phương sai hàm lượng dầu là $500$ (phương sai thực tế nhỏ hơn rất nhiều).

**Đáp số:** a) $t_{\text{qs}} \approx 13{,}4613 > 2{,}58 \implies$ Có thay đổi; b) $[10{,}08\%;\ 12{,}99\%]$; c) $\approx 90{,}07\%$; d) $[5{,}17\%;\ 12{,}61\%]$; e) $\chi^2_{\text{qs}} = 23{,}7440 < 184{,}4409 \implies$ Bác bỏ $\sigma^2 = 500$.

#### Bài tập 49 – Chương 5 (tr. 370) — Bài toán tổng hợp về trọng lượng trái cây ở nông trường (n = 361)

**Đề bài:**

Tại một nông trường, cân thử một số trái cây thu được:  

| Trọng lượng (g) | 45–50 | 50–55 | 55–60 | 60–65 | 65–70 | 70–75 | 75–80 | 80–85 | 85–90 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Số trái ($n_i$) | 2 | 11 | 25 | 74 | 187 | 43 | 16 | 2 | 1 |

a) Ước lượng trọng lượng trung bình của trái cây với độ tin cậy $99\%$.  
b) Muốn dùng trung bình mẫu này để ước lượng trung bình với độ tin cậy $99\%$ và độ chính xác $0{,}22\text{ g}$, cần thêm ít nhất bao nhiêu trái?  
c) Những trái nhỏ hơn $60\text{ g}$ là loại 2. Ước lượng tỷ lệ trái loại 2 với độ tin cậy $95\%$.  
d) Sau đợt kiểm tra, bón thêm phân hóa học làm trọng lượng trung bình đạt $70\text{ g}$. Kiểm định xem loại phân này có làm tăng trọng lượng trung bình không ($\alpha = 1\%$).  
e) Có tài liệu cho rằng phương sai trọng lượng là $60$. Kiểm định giả thuyết này với $\alpha = 5\%$ (giả sử trọng lượng phân phối chuẩn).

> **Gợi ý:** Tổng cỡ mẫu $n = 361$ ($\sqrt{n} = 19$). Tính $\overline{x} \approx 66{,}3920\text{ g}$, $s \approx 5{,}4535\text{ g}$.

**Lời giải chi tiết:**

- **Tính đặc trưng mẫu (n = 361):**

Trung điểm các khoảng: $47{,}5;\ 52{,}5;\ 57{,}5;\ 62{,}5;\ 67{,}5;\ 72{,}5;\ 77{,}5;\ 82{,}5;\ 87{,}5$. Tổng $n = 361$ ($\sqrt{361} = 19$):
$$\overline{x} = \frac{23\,967{,}5}{361} \approx 66{,}3920\text{ g}, \qquad s^2 = \frac{1}{360}\sum_{i=1}^9 n_i(x_i - \overline{x})^2 \approx 29{,}7411 \implies s \approx 5{,}4535\text{ g}.$$

- **Câu a, b, c) Khoảng tin cậy μ, cỡ mẫu cần thêm và tỷ lệ loại 2:**

**a) KTC $99\%$ cho $\mu$ ($u_{0{,}005} = 2{,}58$):**
$$\varepsilon = 2{,}58 \cdot \frac{5{,}4535}{19} \approx 0{,}7405\text{ g} \implies \mu \in [65{,}6514;\ 67{,}1325]\text{ g}.$$
**b) Số trái cần thêm ($\varepsilon = 0{,}22\text{ g}$, $99\%$):**
$$n_{\text{cần}} \ge \left(\frac{2{,}58 \cdot 5{,}4535}{0{,}22}\right)^2 \approx 4\,090{,}2 \implies n_{\text{cần}} = 4\,091\text{ trái}.$$
Vậy cần cân thêm ít nhất $4\,091 - 361 = 3\,730$ trái.  
**c) KTC $95\%$ cho tỷ lệ loại 2 ($< 60\text{ g}$):** Số trái loại 2 là $k = 2 + 11 + 25 = 38 \implies f = \dfrac{38}{361} \approx 0{,}1053$.
$$\varepsilon_p = 1{,}96\sqrt{\frac{0{,}1053(1 - 0{,}1053)}{361}} \approx 0{,}0317 \implies p \in [0{,}0736;\ 0{,}1369]\ (\text{hay } 7{,}36\% \text{ đến } 13{,}69\%).$$

- **Câu d) Kiểm định phân bón có làm tăng trọng lượng trung bình (α = 1%):**

Mẫu $n = 361$ được lấy **trước khi** bón phân ($\overline{x} \approx 66{,}3920\text{ g}$); sau khi bón đạt $70\text{ g}$. Để kiểm định phân hóa học có làm tăng trọng lượng không, ta kiểm tra xem trọng lượng trung bình trước khi bón $\mu$ có thực sự nhỏ hơn $70\text{ g}$ hay không:  
**Bước 1:** Đặt $\begin{cases} H: \mu = 70 \\ K: \mu < 70 \end{cases}$ (1 phía trái, $\alpha = 0{,}01$). Thống kê $t = \dfrac{\overline{x} - 70}{s/\sqrt{361}} \sim N(0,1)$.  
**Bước 2:** Tra Bảng 3: $-u_{0{,}01} = -2{,}33 \implies W = \{t < -2{,}33\}$.  
**Bước 3:**
$$t_{\text{qs}} = \frac{66{,}3920 - 70}{5{,}4535 / 19} = \frac{-3{,}6080}{0{,}2870} \approx -12{,}5703.$$
Vì $t_{\text{qs}} = -12{,}5703 < -2{,}33$ nên **bác bỏ $H$, chấp nhận $K$**: trọng lượng trước bón nhỏ hơn $70\text{ g}$ rõ rệt, tức là loại phân hóa học này thực sự làm tăng trọng lượng trung bình.

- **Câu e) Kiểm định phương sai σ₀² = 60 (3 bước, α = 5%):**

**Bước 1:** Đặt $\begin{cases} H: \sigma^2 = 60 \\ K: \sigma^2 \neq 60 \end{cases}$ ($\alpha = 0{,}05$). Thống kê $\chi^2 = \dfrac{360\,s^2}{60} \sim \chi^2(360)$.  
**Bước 2:** Với $\nu = 360$, các giá trị tới hạn là $\chi^2(360;\ 0{,}975) \approx 309{,}3278$ và $\chi^2(360;\ 0{,}025) \approx 414{,}4593$ (xấp xỉ chuẩn $[308{,}87;\ 413{,}98]$).  
Miền bác bỏ $W = \{\chi^2 < 309{,}3278 \text{ hoặc } \chi^2 > 414{,}4593\}$.  
**Bước 3:**
$$\chi^2_{\text{qs}} = \frac{360 \cdot 29{,}7411}{60} \approx 178{,}4464.$$
Vì $178{,}4464 < 309{,}3278$ ($\chi^2_{\text{qs}} \in W$) nên **bác bỏ $H$**: không thể chấp nhận phương sai bằng $60$.

**Đáp số:** a) $[65{,}65;\ 67{,}13]\text{ g}$; b) Thêm $3\,730$ trái; c) $[7{,}36\%;\ 13{,}69\%]$; d) $t_{\text{qs}} \approx -12{,}5703 < -2{,}33 \implies$ Có tăng; e) $\chi^2_{\text{qs}} \approx 178{,}45 < 309{,}33 \implies$ Bác bỏ $\sigma^2 = 60$.

### Dạng 5.2: Kiểm định tỷ lệ p (1 mẫu) (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Kiểm định tỷ lệ thực tế p có bằng p_0 (hoặc lớn hơn / nhỏ hơn p_0) dựa trên k/n phần tử mẫu.
- **Lưu ý bẫy hay sai:** ⚠️ Mẫu số của t là sqrt(p_0(1-p_0)/n) dùng p_0, KHÔNG dùng f!

#### Bài tập 8 – Chương 5 (tr. 327) — Kiểm định tỷ lệ sinh con trai (2 phía)

**Đề bài:**

Giả sử xác suất sinh con trai là $p_0 = \dfrac{1}{2}$. Quan sát $10$ gia đình có $43$ người con, trong đó có $18$ người con trai. Với mức ý nghĩa $\alpha = 5\%$, hỏi có sự lệch quy luật hay không?

> **Gợi ý:** Đây là kiểm định 2 phía $K: p \neq 0{,}5$ với $n = 43$, $f = 18/43$.

**Lời giải chi tiết:**

- **Bước 1 & 2: Đặt giả thuyết & Kiểm tra điều kiện:**

Đặt $\begin{cases} H: p = 0{,}5 \\ K: p \neq 0{,}5 \end{cases}$ ($\alpha = 0{,}05 \implies u_{0{,}025} = 1{,}96$).  
Kiểm tra $np_0 = 21{,}5 \ge 5$, $n(1-p_0) = 21{,}5 \ge 5$ (đạt). Tỷ lệ mẫu $f = \dfrac{18}{43} \approx 0{,}4186$.

- **Bước 3: Thống kê & Kết luận:**

$$t_{\text{qs}} = \frac{\frac{18}{43} - 0{,}5}{\sqrt{\frac{0{,}5 \cdot 0{,}5}{43}}} \approx -1{,}0675.$$
Vì $|t_{\text{qs}}| = 1{,}0675 \le 1{,}96$ nên **chấp nhận $H$**: chưa thấy sự lệch quy luật với mức ý nghĩa $5\%$.

**Đáp số:** $t_{\text{qs}} \approx -1{,}0675$, $|t_{\text{qs}}| \le 1{,}96 \implies$ Không có sự lệch quy luật.

#### Bài tập 9 – Chương 5 (tr. 327) — Kiểm tra tuyên bố tỷ lệ cử tri ủng hộ (1 phía trái)

**Đề bài:**

Một Đảng chính trị tuyên bố có $45\%$ cử tri bỏ phiếu ủng hộ ông A. Thăm dò $n = 200$ cử tri thấy $80$ cử tri ủng hộ ông A. Với $\alpha = 5\%$, hãy kiểm tra xem dự đoán trên có **quá** so với thực tế không?

> **Gợi ý:** 'Dự đoán $45\%$ có quá (cao hơn) so với thực tế không?' nghĩa là nghi ngờ tỷ lệ thực $p < 0{,}45$ (kiểm định phía trái).

**Lời giải chi tiết:**

- **Bước 1 & 2: Đặt giả thuyết & Miền bác bỏ:**

Đặt $\begin{cases} H: p = 0{,}45 \\ K: p < 0{,}45 \end{cases}$ (phía trái, $\alpha = 0{,}05 \implies -u_{0{,}05} = -1{,}645$).  
Miền bác bỏ $W = \{t < -1{,}645\}$.

- **Bước 3: Thống kê & Kết luận:**

Tỷ lệ mẫu $f = \dfrac{80}{200} = 0{,}40$.
$$t_{\text{qs}} = \frac{0{,}40 - 0{,}45}{\sqrt{\frac{0{,}45 \cdot 0{,}55}{200}}} = \frac{-0{,}05}{0{,}035178} \approx -1{,}4213.$$
Vì $t_{\text{qs}} = -1{,}4213 \ge -1{,}645$ ($t_{\text{qs}} \notin W$) nên **chấp nhận $H$**: chưa đủ cơ sở cho rằng dự đoán $45\%$ là quá cao so với thực tế.

**Đáp số:** $t_{\text{qs}} \approx -1{,}4213 \ge -1{,}645 \implies$ Chấp nhận $H$ (dự đoán $45\%$ chưa thể coi là quá cao).

#### Bài tập 42 – Chương 5 (tr. 368) — Kiểm định tỷ lệ sản phẩm loại A sau cải tiến (1 phía phải)

**Đề bài:**

Một máy sản xuất tự động ban đầu có tỷ lệ sản phẩm loại A là $45\%$. Sau khi áp dụng phương pháp sản xuất mới, lấy ngẫu nhiên $n = 400$ sản phẩm để kiểm tra thì thấy có $215$ sản phẩm loại A. Với mức ý nghĩa $\alpha = 5\%$, hãy kết luận xem phương pháp mới có thực sự làm **tăng** tỷ lệ sản phẩm loại A hay không.

> **Gợi ý:** Từ khóa "làm tăng tỷ lệ" $\implies$ kiểm định một phía phải $K: p > 0{,}45$. Kiểm tra $np_0 = 180 \ge 5$ và $n(1-p_0) = 220 \ge 5$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt cặp giả thuyết kiểm định một phía phải ($\alpha = 0{,}05$):
$$\begin{cases} H: p = 0{,}45 \\ K: p > 0{,}45 \end{cases}$$
Kiểm tra điều kiện xấp xỉ chuẩn: $np_0 = 400 \cdot 0{,}45 = 180 \ge 5$, $n(1 - p_0) = 400 \cdot 0{,}55 = 220 \ge 5$ (thỏa mãn).  
Thống kê kiểm định:
$$t = \frac{f - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n}}} \sim N(0, 1).$$

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 3 với kiểm định phía phải mức $\alpha = 0{,}05$: $u_{0{,}05} = 1{,}645$.  
Miền bác bỏ: $W = \{t > 1{,}645\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

Tỷ lệ mẫu: $f = \dfrac{215}{400} = 0{,}5375$.
$$t_{\text{qs}} = \frac{0{,}5375 - 0{,}45}{\sqrt{\dfrac{0{,}45 \cdot 0{,}55}{400}}} = \frac{0{,}0875}{0{,}024875} \approx 3{,}5176.$$
Vì $t_{\text{qs}} = 3{,}5176 > 1{,}645$ ($t_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**. Với mức ý nghĩa $5\%$, phương pháp sản xuất mới thực sự làm tăng tỷ lệ sản phẩm loại A.

**Đáp số:** $t_{\text{qs}} \approx 3{,}5176 > 1{,}645 \implies$ Bác bỏ $H$, phương pháp mới thực sự làm tăng tỷ lệ sản phẩm loại A.

#### Bài tập 44 – Chương 5 (tr. 368) — Kiểm định tỷ lệ phế phẩm sau biện pháp kỹ thuật mới

**Đề bài:**

Tỷ lệ phế phẩm của một nhà máy trước đây là $5\%$. Sau khi áp dụng biện pháp kỹ thuật mới, kiểm tra ngẫu nhiên $n = 800$ sản phẩm thấy có $24$ phế phẩm.  
a) Với $\alpha = 5\%$, biện pháp mới có thực sự làm **giảm** tỷ lệ phế phẩm không?  
b) Nếu nhà máy báo cáo tỷ lệ phế phẩm đã giảm xuống chỉ còn $2\%$, kết luận này có được chấp nhận không ($\alpha = 5\%$)?

> **Gợi ý:** Tỷ lệ mẫu $f = 24/800 = 0{,}03$. Câu (a) kiểm định phía trái với $p_0 = 0{,}05$; câu (b) kiểm định 2 phía với $p_0' = 0{,}02$.

**Lời giải chi tiết:**

- **Câu a) Kiểm định tỷ lệ phế phẩm có giảm không (p₀ = 0,05):**

**Bước 1:** Đặt $\begin{cases} H: p = 0{,}05 \\ K: p < 0{,}05 \end{cases}$ (1 phía trái, $\alpha = 0{,}05$). Kiểm tra $np_0 = 40 \ge 5$, $n(1-p_0) = 760 \ge 5$. Thống kê $t = \dfrac{f - p_0}{\sqrt{p_0(1-p_0)/n}} \sim N(0,1)$.  
**Bước 2:** Tra Bảng 3: $-u_{0{,}05} = -1{,}645 \implies W = \{t < -1{,}645\}$.  
**Bước 3:** Với $f = \dfrac{24}{800} = 0{,}03$:
$$t_{\text{qs}} = \frac{0{,}03 - 0{,}05}{\sqrt{\dfrac{0{,}05 \cdot 0{,}95}{800}}} = \frac{-0{,}02}{0{,}007706} \approx -2{,}5955.$$
Vì $t_{\text{qs}} = -2{,}5955 < -1{,}645$ nên **bác bỏ $H$, chấp nhận $K$**: biện pháp mới thực sự làm giảm tỷ lệ phế phẩm.

- **Câu b) Kiểm định báo cáo tỷ lệ phế phẩm còn 2% (p₀' = 0,02):**

**Bước 1:** Đặt $\begin{cases} H: p = 0{,}02 \\ K: p \neq 0{,}02 \end{cases}$ (2 phía, $\alpha = 0{,}05$). Kiểm tra $np_0' = 16 \ge 5$, $n(1-p_0') = 784 \ge 5$.  
**Bước 2:** Tra Bảng 3: $u_{0{,}025} = 1{,}96 \implies W = \{|t| > 1{,}96\}$.  
**Bước 3:**
$$t_{\text{qs}} = \frac{0{,}03 - 0{,}02}{\sqrt{\dfrac{0{,}02 \cdot 0{,}98}{800}}} = \frac{0{,}01}{0{,}004950} \approx 2{,}0203.$$
Vì $|t_{\text{qs}}| = 2{,}0203 > 1{,}96$ ($t_{\text{qs}} \in W$) nên **bác bỏ $H$**: báo cáo tỷ lệ phế phẩm giảm xuống còn $2\%$ không được chấp nhận ở mức ý nghĩa $5\%$.

**Đáp số:** a) $t_{\text{qs}} \approx -2{,}5955 < -1{,}645 \implies$ Có giảm tỷ lệ phế phẩm; b) $t_{\text{qs}} \approx 2{,}0203 > 1{,}96 \implies$ Bác bỏ báo cáo $2\%$.

#### Bài tập 50 – Chương 5 (tr. 370–371) — Bảng phân bố 2 chiều về thu nhập và tỷ lệ chi giáo dục (n = 400)

**Đề bài:**

Khảo sát về thu nhập $Y$ (ngàn đ/tháng) và tỷ lệ thu nhập chi cho giáo dục $X$ ($\%$) ở một số hộ gia đình thu được bảng số liệu:  

| $Y \backslash X$ | 10–15 | 15–20 | 20–25 | 25–35 |
| --- | --- | --- | --- | --- |
| **200–400** | 40 | 60 |  |  |
| **400–600** |  | 90 | 80 |  |
| **600–800** |  | 30 | 50 | 20 |
| **800–1200** |  |  | 20 | 10 |

a) Ước lượng tỷ lệ chi cho giáo dục trung bình của một hộ với độ tin cậy $95\%$.  
b) Những hộ có thu nhập trên $800$ ngàn đ/tháng được coi là hộ thu nhập cao. Nếu cho rằng tỷ lệ hộ thu nhập cao là $10\%$, giả thuyết này có chấp nhận được không ($\alpha = 5\%$)?  
c) Để ước lượng tỷ lệ chi cho giáo dục trung bình với độ chính xác $0{,}5\%$ thì độ tin cậy đạt được là bao nhiêu? Cho biết $\Phi(2{,}338) = 0{,}99$.  
d) Muốn ước lượng trung bình thu nhập với độ tin cậy $99\%$ và độ chính xác $20$ ngàn đ/tháng thì cần mẫu kích thước bao nhiêu?

> **Gợi ý:** Cộng biên theo cột cho $X$: $(40,\ 180,\ 150,\ 30)$ và theo hàng cho $Y$: $(100,\ 170,\ 100,\ 30)$, tổng $n = 400$. Chú ý khoảng cuối của $X$ là $25\text{–}35$ (trung điểm $30$) và của $Y$ là $800\text{–}1200$ (trung điểm $1000$).

**Lời giải chi tiết:**

- **Phân phối biên và đặc trưng mẫu của X, Y (n = 400):**

Từ bảng 2 chiều, tổng cỡ mẫu $n = 400$:  
- Biên của $X$ ($\%$ chi giáo dục), trung điểm $12{,}5;\ 17{,}5;\ 22{,}5;\ 30$ với tần số $40,\ 180,\ 150,\ 30$:
$$\overline{x} = \frac{12{,}5(40)+17{,}5(180)+22{,}5(150)+30(30)}{400} = \frac{7\,925}{400} = 19{,}8125\%,$$
$$s_X^2 = \frac{1}{399}\sum n_j(x_j - 19{,}8125)^2 \approx 18{,}2918 \implies s_X \approx 4{,}2769\%.$$
- Biên của $Y$ (thu nhập), trung điểm $300;\ 500;\ 700;\ 1000$ với tần số $100,\ 170,\ 100,\ 30$:
$$\overline{y} = \frac{300(100)+500(170)+700(100)+1000(30)}{400} = 537{,}5\text{ ngàn đ},$$
$$s_Y^2 = \frac{1}{399}\sum m_i(y_i - 537{,}5)^2 \approx 37\,437{,}3434 \implies s_Y \approx 193{,}4873\text{ ngàn đ}.$$

- **Câu a) Ước lượng tỷ lệ chi giáo dục trung bình (95%):**

Với $u_{0{,}025} = 1{,}96$ và $n = 400$:
$$\varepsilon_X = 1{,}96 \cdot \frac{4{,}2769}{\sqrt{400}} \approx 0{,}4191\% \implies \mu_X \in [19{,}3934\%;\ 20{,}2316\%].$$

- **Câu b) Kiểm định tỷ lệ hộ thu nhập cao p = 10% (3 bước, α = 5%):**

**Bước 1:** Số hộ thu nhập trên $800$ ngàn đ là $k = 20 + 10 = 30 \implies f = \dfrac{30}{400} = 0{,}075$.  
Đặt $\begin{cases} H: p = 0{,}10 \\ K: p \neq 0{,}10 \end{cases}$ ($\alpha = 0{,}05$). Kiểm tra $np_0 = 40 \ge 5$, $n(1-p_0) = 360 \ge 5$.  
Thống kê: $t = \dfrac{f - 0{,}10}{\sqrt{0{,}10 \cdot 0{,}90 / 400}} \sim N(0,1)$.  
**Bước 2:** Tra Bảng 3: $u_{0{,}025} = 1{,}96 \implies W = \{|t| > 1{,}96\}$.  
**Bước 3:**
$$t_{\text{qs}} = \frac{0{,}075 - 0{,}10}{\sqrt{\dfrac{0{,}10 \cdot 0{,}90}{400}}} = \frac{-0{,}025}{0{,}015} \approx -1{,}6667.$$
Vì $|t_{\text{qs}}| = 1{,}6667 \le 1{,}96$ nên **chấp nhận $H$**: giả thuyết tỷ lệ hộ thu nhập cao bằng $10\%$ có thể chấp nhận được ở mức $5\%$.

- **Câu c, d) Độ tin cậy khi ε = 0,5% và cỡ mẫu ước lượng thu nhập:**

**c)** Với $\varepsilon = 0{,}5\%$:
$$u = \frac{0{,}5 \cdot \sqrt{400}}{4{,}2769} = \frac{10}{4{,}2769} \approx 2{,}3381.$$
Theo dữ kiện đề cho $\Phi(2{,}338) = 0{,}99$, độ tin cậy đạt được là $1 - \alpha = 2\Phi(u) - 1 = 2(0{,}99) - 1 = 98\%$ (tính chính xác từ Bảng 3 là $98{,}06\%$).  
**d)** Với độ tin cậy $99\%$ ($u_{0{,}005} = 2{,}58$) và $\varepsilon_Y = 20$:
$$n \ge \left(\frac{2{,}58 \cdot 193{,}4873}{20}\right)^2 \approx (24{,}9599)^2 \approx 622{,}99 \implies n = 623\text{ hộ}.$$

**Đáp số:** a) $[19{,}39\%;\ 20{,}23\%]$; b) $t_{\text{qs}} \approx -1{,}6667$, $|t_{\text{qs}}| \le 1{,}96 \implies$ Chấp nhận $p = 10\%$; c) $98\%$ (chính xác $98{,}06\%$); d) $n = 623$ hộ.

### Dạng 5.3: Kiểm định phương sai σ² (⭐ Cần chú ý)

- **Dấu hiệu nhận biết:** Kiểm định phương sai σ² = σ_0²; phân biệt đã cho sẵn μ_0 hay chưa biết μ.
- **Lưu ý bẫy hay sai:** ⚠️ Đề cho độ lệch chuẩn mẫu s = 0,25 nhưng lại quên bình phương s² = 0,0625 khi thay vào công thức (Bài tập 10).

#### Bài tập 10 – Chương 5 (tr. 333) — Kiểm định phương sai lợi nhuận (chưa biết μ)

**Đề bài:**

Một nhà kinh tế cho rằng phương sai (độ biến động) tỷ suất lợi nhuận các doanh nghiệp ngành công nghệ bằng $0{,}04$. Lấy mẫu $n = 10$ doanh nghiệp, tính được độ lệch chuẩn mẫu $s = 0{,}25$. Với $\alpha = 0{,}05$, hãy kiểm định xem phương sai thực tế có khác giá trị công bố không.

> **Gợi ý:** Chú ý đề cho $\sigma_0^2 = 0{,}04$ và $s = 0{,}25 \implies s^2 = 0{,}0625$. Bậc tự do $n - 1 = 9$.

**Lời giải chi tiết:**

- **Bước 1 & 2: Giả thuyết & Miền bác bỏ:**

Đặt $\begin{cases} H: \sigma^2 = 0{,}04 \\ K: \sigma^2 \neq 0{,}04 \end{cases}$ (chưa biết $\mu$, bậc tự do $9$, $\alpha = 0{,}05$).  
Tra Bảng 5: $\chi^2(9;\ 0{,}975) = 2{,}7004$, $\chi^2(9;\ 0{,}025) = 19{,}0228$.  
Chấp nhận $H$ khi $2{,}7004 \le \chi^2 \le 19{,}0228$.

- **Bước 3: Tính thống kê & Kết luận:**

$$\chi^2_{\text{qs}} = \frac{(n-1)s^2}{\sigma_0^2} = \frac{9 \cdot (0{,}25)^2}{0{,}04} = \frac{0{,}5625}{0{,}04} = 14{,}0625.$$
Vì $2{,}7004 \le 14{,}0625 \le 19{,}0228$ nên **chấp nhận $H$**: chưa đủ cơ sở cho rằng phương sai khác $0{,}04$.

**Đáp số:** $\chi^2_{\text{qs}} = 14{,}0625 \in [2{,}7004;\ 19{,}0228] \implies$ Chấp nhận $H$.

#### Bài tập 11 – Chương 5 (tr. 334) — Kiểm định phương sai lãi suất vay (chưa biết μ, phía phải)

**Đề bài:**

Một công ty tài chính tuyên bố rằng biến động (phương sai) lãi suất vay của họ không vượt quá $\sigma_0^2 = 0{,}09$. Một nhóm khách hàng lấy mẫu $n = 12$ khoản vay, tính được độ lệch chuẩn mẫu $s = 0{,}35$. Với mức ý nghĩa $\alpha = 0{,}05$, hãy kiểm định xem phương sai thực tế có **lớn hơn** mức công bố hay không.

> **Gợi ý:** Chú ý $\sigma_0^2 = 0{,}09$ là phương sai, còn $s = 0{,}35$ là độ lệch chuẩn ($s^2 = 0{,}1225$). Chưa biết $\mu \implies \nu = n - 1 = 11$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt $\begin{cases} H: \sigma^2 = 0{,}09 \\ K: \sigma^2 > 0{,}09 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).  
Do chưa biết $\mu$ (giả sử lãi suất phân phối chuẩn), chọn thống kê:  
$$\chi^2 = \frac{(n-1)s^2}{\sigma_0^2} \sim \chi^2(11)\text{ khi } H\text{ đúng}.$$

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 5 với bậc tự do $\nu = 11$ và $\alpha = 0{,}05$ (đuôi phải): $\chi^2(11;\ 0{,}05) = 19{,}6751$.  
Miền bác bỏ: $W = \{\chi^2 > 19{,}6751\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(12 - 1)\cdot (0{,}35)^2}{0{,}09} = \frac{11 \cdot 0{,}1225}{0{,}09} = \frac{1{,}3475}{0{,}09} \approx 14{,}9722.$$
Vì $\chi^2_{\text{qs}} = 14{,}9722 \le 19{,}6751$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**. Ở mức ý nghĩa $5\%$, chưa đủ bằng chứng cho thấy phương sai lãi suất lớn hơn $0{,}09$.

**Đáp số:** $\chi^2_{\text{qs}} \approx 14{,}9722 \le 19{,}6751 \implies$ Chấp nhận $H$ (chưa đủ cơ sở nói phương sai vượt $0{,}09$).

#### Bài tập 12 – Chương 5 (tr. 334) — Kiểm định phương sai chi tiêu hộ gia đình (chưa biết μ, phía trái)

**Đề bài:**

Trong một khảo sát về mức chi tiêu hằng tháng của hộ gia đình, năm trước phương sai được ước lượng là $\sigma_0^2 = 400$ ($\text{nghìn đồng}^2$). Sau khi áp dụng chính sách tiết kiệm, chọn ngẫu nhiên $n = 15$ hộ và tính được $s = 17$. Với mức ý nghĩa $\alpha = 0{,}05$, hãy kiểm định xem phương sai chi tiêu có **giảm đi** so với trước hay không.

> **Gợi ý:** Kiểm định phía trái $K: \sigma^2 < 400$ với $\nu = 14$. Miền bác bỏ dùng đuôi trái $\chi^2(14;\ 1 - \alpha) = \chi^2(14;\ 0{,}95) = 6{,}5706$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt $\begin{cases} H: \sigma^2 = 400 \\ K: \sigma^2 < 400 \end{cases}$ (kiểm định phía trái, $\alpha = 0{,}05$).  
Do chưa biết $\mu$, chọn thống kê $\chi^2 = \dfrac{(n-1)s^2}{\sigma_0^2} \sim \chi^2(14)$ khi $H$ đúng.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 5 (đuôi phải) với $\nu = 14$ và $1 - \alpha = 0{,}95$: $\chi^2(14;\ 0{,}95) = 6{,}5706$.  
Miền bác bỏ phía trái: $W = \{\chi^2 < 6{,}5706\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(15 - 1)\cdot 17^2}{400} = \frac{14 \cdot 289}{400} = \frac{4046}{400} = 10{,}1150.$$
Vì $\chi^2_{\text{qs}} = 10{,}1150 \ge 6{,}5706$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**. Chưa đủ cơ sở kết luận phương sai chi tiêu đã giảm ở mức ý nghĩa $5\%$.

**Đáp số:** $\chi^2_{\text{qs}} = 10{,}1150 \ge 6{,}5706 \implies$ Chấp nhận $H$ (chưa đủ bằng chứng phương sai giảm).

#### Bài tập 13 – Chương 5 (tr. 334) — Kiểm định phương sai kích thước linh kiện (đã biết μ₀ = 50 mm)

**Đề bài:**

Một nhà máy cho rằng kích thước sản phẩm dao động quanh $\mu_0 = 50\text{ mm}$ với phương sai $\sigma_0^2 = 0{,}25$. Lấy mẫu $n = 14$ sản phẩm, đo được: $50{,}1;\ 49{,}9;\ 49{,}8;\ 50{,}3;\ 50{,}2;\ 49{,}7;\ 50{,}0;\ 50{,}4;\ 49{,}9;\ 50{,}1;\ 50{,}2;\ 49{,}8;\ 49{,}9;\ 50{,}1$. Với $\alpha = 0{,}05$, kiểm định xem phương sai thực tế có khác công bố không.

> **Gợi ý:** Đã biết $\mu_0 = 50$ nên dùng $\chi^2 = \sum (x_i - 50)^2 / 0{,}25$ với bậc tự do $n = 14$.

**Lời giải chi tiết:**

- **Bước 1 & 2: Tổng bình phương sai lệch & Miền bác bỏ:**

Đặt $\begin{cases} H: \sigma^2 = 0{,}25 \\ K: \sigma^2 \neq 0{,}25 \end{cases}$ ($\mu_0 = 50$ đã biết, bậc tự do $n = 14$).  
Tính $\sum_{i=1}^{14}(x_i - 50)^2 = 0{,}1^2+(-0{,}1)^2+\dots+0{,}1^2 = 0{,}56$.  
Tra Bảng 5 với $\nu = 14$: $\chi^2(14;\ 0{,}975) = 5{,}6287$, $\chi^2(14;\ 0{,}025) = 26{,}1189$.

- **Bước 3: Tính thống kê & Kết luận:**

$$\chi^2_{\text{qs}} = \frac{0{,}56}{0{,}25} = 2{,}24.$$
Vì $\chi^2_{\text{qs}} = 2{,}24 < 5{,}6287$ nên **bác bỏ $H$, chấp nhận $K$**: phương sai thực tế khác (nhỏ hơn rõ rệt so với) $0{,}25$.

**Đáp số:** $\chi^2_{\text{qs}} = 2{,}24 < 5{,}6287 \implies$ Bác bỏ $H$, phương sai thực tế khác $0{,}25$.

#### Bài tập 14 – Chương 5 (tr. 335) — Kiểm định phương sai huyết áp tâm thu (đã biết μ₀ = 120, phía phải)

**Đề bài:**

Trong nghiên cứu y học, độ dao động huyết áp tâm thu của người trưởng thành bình thường có phương sai $\sigma_0^2 = 100$. Một loại thuốc mới thử nghiệm trên $n = 16$ bệnh nhân, kết quả đo ($\text{mmHg}$) quanh trung bình $\mu_0 = 120$ có phương sai mẫu $s^2 = 160$. Với mức ý nghĩa $\alpha = 0{,}05$, hãy kiểm định xem thuốc có làm **tăng độ biến động** huyết áp không.

> **Gợi ý:** Đề đã cho $\mu_0 = 120$ nên theo Mục 5.4.2 dùng $\chi^2 = \dfrac{n s^2}{\sigma_0^2} \sim \chi^2(16)$ (nếu coi $s^2$ là phương sai mẫu hiệu chỉnh với $\nu=15$ cũng cho cùng kết luận).

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt $\begin{cases} H: \sigma^2 = 100 \\ K: \sigma^2 > 100 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).  
Vì đề bài cho dao động quanh trung bình đã biết $\mu_0 = 120$, áp dụng trường hợp đã biết $\mu_0$ (Mục 5.4.2) với $\sum_{i=1}^{16}(x_i - \mu_0)^2 = n s^2 = 16 \cdot 160 = 2560$:  
$$\chi^2 = \frac{\sum_{i=1}^n (x_i - \mu_0)^2}{\sigma_0^2} \sim \chi^2(16).$$

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 5 với $\nu = 16$ và $\alpha = 0{,}05$: $\chi^2(16;\ 0{,}05) = 26{,}2962$.  
Miền bác bỏ: $W = \{\chi^2 > 26{,}2962\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{16 \cdot 160}{100} = 25{,}60.$$
Vì $\chi^2_{\text{qs}} = 25{,}60 \le 26{,}2962$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**. (Lưu ý: ngay cả khi hiểu $s^2 = 160$ là phương sai mẫu hiệu chỉnh với $\nu = 15$, ta có $\chi^2_{\text{qs}} = \frac{15 \cdot 160}{100} = 24{,}00 \le \chi^2(15;\ 0{,}05) = 24{,}9958$, vẫn chấp nhận $H$). Vậy ở mức ý nghĩa $5\%$, chưa đủ bằng chứng thuốc làm tăng độ biến động huyết áp.

**Đáp số:** $\chi^2_{\text{qs}} = 25{,}60 \le 26{,}2962$ ($\nu = 16$) $\implies$ Chấp nhận $H$ (chưa đủ cơ sở kết luận thuốc làm tăng biến động).

#### Bài tập 15 – Chương 5 (tr. 335) — Kiểm định phương sai nồng độ bụi PM2.5 (đã biết μ₀ = 41,4, phía trái)

**Đề bài:**

Một chuyên gia môi trường cho rằng độ dao động nồng độ bụi mịn $\text{PM2.5}$ tại khu công nghiệp có phương sai $\sigma_0^2 = 25$. Sau khi áp dụng hệ thống lọc khí mới, lấy $n = 10$ mẫu đo được: $45;\ 42;\ 38;\ 44;\ 40;\ 43;\ 41;\ 39;\ 42;\ 40$. Giả sử giá trị trung bình $\mu_0 = 41{,}4$. Với $\alpha = 0{,}05$, hãy kiểm định xem phương sai nồng độ bụi đã **giảm xuống** hay chưa.

> **Gợi ý:** Đã biết $\mu_0 = 41{,}4 \implies$ dùng $\chi^2 = \dfrac{\sum (x_i - 41{,}4)^2}{25}$ với bậc tự do $n = 10$, kiểm định phía trái.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt $\begin{cases} H: \sigma^2 = 25 \\ K: \sigma^2 < 25 \end{cases}$ (kiểm định phía trái, $\alpha = 0{,}05$).  
Vì đã biết $\mu_0 = 41{,}4$, chọn thống kê $\chi^2 = \dfrac{\sum_{i=1}^{10}(x_i - 41{,}4)^2}{\sigma_0^2} \sim \chi^2(10)$.  
Tính tổng bình phương sai lệch:  
$$\sum_{i=1}^{10}(x_i - 41{,}4)^2 = 3{,}6^2 + 0{,}6^2 + (-3{,}4)^2 + 2{,}6^2 + (-1{,}4)^2 + 1{,}6^2 + (-0{,}4)^2 + (-2{,}4)^2 + 0{,}6^2 + (-1{,}4)^2 = 44{,}4.$$

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 5 với $\nu = 10$ và $1 - \alpha = 0{,}95$: $\chi^2(10;\ 0{,}95) = 3{,}9403$.  
Miền bác bỏ phía trái: $W = \{\chi^2 < 3{,}9403\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{44{,}4}{25} = 1{,}7760.$$
Vì $\chi^2_{\text{qs}} = 1{,}7760 < 3{,}9403$ ($\chi^2_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**. Hệ thống lọc khí mới thực sự làm giảm phương sai nồng độ bụi $\text{PM2.5}$ ở mức ý nghĩa $5\%$.

**Đáp số:** $\sum (x_i - 41{,}4)^2 = 44{,}4$, $\chi^2_{\text{qs}} = 1{,}7760 < 3{,}9403 \implies$ Bác bỏ $H$ (phương sai nồng độ bụi đã giảm).

#### Bài tập 16 – Chương 5 (tr. 335) — Kiểm định độ đồng nhất khối lượng bánh (chưa biết μ, phía phải)

**Đề bài:**

Trong ngành sản xuất thực phẩm, độ đồng nhất về khối lượng bánh được yêu cầu có phương sai không vượt quá $\sigma_0^2 = 0{,}01\text{ (g}^2\text{)}$. Một kỹ sư lấy mẫu $n = 20$ chiếc bánh, tính được $s = 0{,}12\text{ g}$. Với mức ý nghĩa $\alpha = 0{,}05$, hãy kiểm định xem quá trình sản xuất có cần điều chỉnh do **độ biến động quá lớn** hay không.

> **Gợi ý:** Độ biến động quá lớn tương ứng $K: \sigma^2 > 0{,}01$. Chưa biết $\mu \implies \nu = 19$, chú ý bình phương $s = 0{,}12$ thành $s^2 = 0{,}0144$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt $\begin{cases} H: \sigma^2 = 0{,}01 \\ K: \sigma^2 > 0{,}01 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).  
Do chưa biết $\mu$, chọn thống kê $\chi^2 = \dfrac{(n-1)s^2}{\sigma_0^2} \sim \chi^2(19)$ khi $H$ đúng.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 5 với $\nu = 19$ và $\alpha = 0{,}05$: $\chi^2(19;\ 0{,}05) = 30{,}1435$.  
Miền bác bỏ: $W = \{\chi^2 > 30{,}1435\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(20 - 1)\cdot (0{,}12)^2}{0{,}01} = \frac{19 \cdot 0{,}0144}{0{,}01} = 27{,}3600.$$
Vì $\chi^2_{\text{qs}} = 27{,}3600 \le 30{,}1435$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**. Với mức ý nghĩa $5\%$, chưa đủ bằng chứng cho rằng độ biến động vượt quá $0{,}01$, chưa cần điều chỉnh dây chuyền.

**Đáp số:** $\chi^2_{\text{qs}} = 27{,}3600 \le 30{,}1435 \implies$ Chấp nhận $H$ (chưa cần điều chỉnh quá trình sản xuất).

#### Bài tập 17 – Chương 5 (tr. 335) — Kiểm định độ dao động nhiệt độ cơ thể (đã biết μ₀ = 37°C, phía phải)

**Đề bài:**

Một bác sĩ nghiên cứu sự ổn định nhiệt độ cơ thể ở bệnh nhân dùng thuốc A, giả sử trung bình $\mu_0 = 37^\circ\text{C}$. Từ $n = 12$ lần đo, phương sai mẫu thu được là $s^2 = 0{,}09$. Trước đó, ở nhóm không dùng thuốc, phương sai là $\sigma_0^2 = 0{,}04$. Với mức ý nghĩa $\alpha = 0{,}05$, kiểm định xem thuốc A có làm **tăng độ dao động** nhiệt độ cơ thể hay không.

> **Gợi ý:** Với $\mu_0 = 37$ đã biết, dùng $\chi^2 = \dfrac{n s^2}{\sigma_0^2} \sim \chi^2(12)$ (và nếu dùng $\nu = 11$ với $(n-1)s^2$ cũng cho cùng kết quả bác bỏ $H$).

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt $\begin{cases} H: \sigma^2 = 0{,}04 \\ K: \sigma^2 > 0{,}04 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).  
Theo Mục 5.4.2 (đã biết $\mu_0 = 37$), ta có $\sum_{i=1}^{12}(x_i - \mu_0)^2 = n s^2 = 12 \cdot 0{,}09 = 1{,}08$:  
$$\chi^2 = \frac{\sum_{i=1}^n (x_i - \mu_0)^2}{\sigma_0^2} \sim \chi^2(12).$$

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 5 với $\nu = 12$ và $\alpha = 0{,}05$: $\chi^2(12;\ 0{,}05) = 21{,}0261$.  
Miền bác bỏ: $W = \{\chi^2 > 21{,}0261\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{12 \cdot 0{,}09}{0{,}04} = \frac{1{,}08}{0{,}04} = 27{,}00.$$
Vì $\chi^2_{\text{qs}} = 27{,}00 > 21{,}0261$ ($\chi^2_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**. (Lưu ý: ngay cả khi tính theo mẫu chưa biết $\mu$ với $\nu = 11$, $\chi^2_{\text{qs}} = \frac{11 \cdot 0{,}09}{0{,}04} = 24{,}75 > \chi^2(11;\ 0{,}05) = 19{,}6751$, vẫn bác bỏ $H$). Vậy thuốc A thực sự làm tăng độ dao động nhiệt độ cơ thể.

**Đáp số:** $\chi^2_{\text{qs}} = 27{,}00 > 21{,}0261$ ($\nu = 12$) $\implies$ Bác bỏ $H$ (thuốc A làm tăng độ dao động nhiệt độ).

#### Bài tập 46 – Chương 5 (tr. 369) — Kiểm định phương sai trọng lượng sản phẩm (α = 2%)

**Đề bài:**

Nếu máy hoạt động bình thường thì trọng lượng sản phẩm có phân phối chuẩn với phương sai $\sigma_0^2 = 25$. Nghi ngờ máy hoạt động không bình thường, cân thử $n = 20$ sản phẩm và tính được phương sai mẫu $s^2 = 27{,}5$. Với mức ý nghĩa $\alpha = 2\%$, hãy kết luận xem máy có đang hoạt động bình thường hay không.

> **Gợi ý:** Chưa biết $\mu$ nên dùng thống kê $\chi^2 = \frac{(n-1)s^2}{\sigma_0^2} \sim \chi^2(19)$. Với $\alpha = 0{,}02$ (2 phía), tra Bảng 5 tại $0{,}99$ và $0{,}01$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt cặp giả thuyết kiểm định hai phía ($\alpha = 0{,}02$):
$$\begin{cases} H: \sigma^2 = 25 \\ K: \sigma^2 \neq 25 \end{cases}$$
Do chưa biết $\mu$ và tổng thể phân phối chuẩn, thống kê kiểm định là:
$$\chi^2 = \frac{(n - 1)s^2}{\sigma_0^2} \sim \chi^2(n - 1) = \chi^2(19).$$

- **Bước 2: Miền bác bỏ W:**

Với $\nu = 19$ và $\alpha/2 = 0{,}01$, $1 - \alpha/2 = 0{,}99$, tra Bảng 5 (đuôi phải):
$$\chi^2(19;\ 0{,}99) = 7{,}6327, \qquad \chi^2(19;\ 0{,}01) = 36{,}1909.$$
Miền bác bỏ: $W = \{\chi^2 < 7{,}6327 \text{ hoặc } \chi^2 > 36{,}1909\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(20 - 1) \cdot 27{,}5}{25} = \frac{19 \cdot 27{,}5}{25} = 20{,}9.$$
Vì $7{,}6327 \le 20{,}9 \le 36{,}1909$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**. Với mức ý nghĩa $2\%$, có thể kết luận máy vẫn đang hoạt động bình thường.

**Đáp số:** $\chi^2_{\text{qs}} = 20{,}9 \in [7{,}6327;\ 36{,}1909] \implies$ Chấp nhận $H$ (máy hoạt động bình thường).

### Dạng 5.4: Kiểm định χ² về tính độc lập (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Cho bảng chéo r hàng × k cột đếm số người/sản phẩm theo 2 tiêu chí định tính; hỏi 2 tiêu chí có độc lập / liên hệ / phụ thuộc nhau không.
- **Lưu ý bẫy hay sai:** ⚠️ Đếm nhầm bậc tự do (r-1)(k-1) do tính cả hàng 'Tổng' và cột 'Tổng' vào r, k! | ⚠️ Trong công thức rút gọn χ² = n(∑ n_{ij}²/(n_i m_j) - 1), quên trừ 1 hoặc quên nhân n ở ngoài ngoặc.

#### Bài tập 18 – Chương 5 (tr. 339) — Trình độ học vấn và Mức thu nhập (Bảng 3×3)

**Đề bài:**

Điều tra $300$ nhân viên về trình độ học vấn ($A$) và mức thu nhập ($B$):  

| $A \backslash B$ | Dưới 10 triệu | 10–20 triệu | Trên 20 triệu | Tổng |
| --- | --- | --- | --- | --- |
| **Trung cấp** | 40 | 30 | 10 | 80 |
| **Cao đẳng** | 25 | 45 | 30 | 100 |
| **Đại học** | 15 | 50 | 55 | 120 |
| **Tổng** | 80 | 125 | 95 | 300 |

Với $\alpha = 5\%$, kiểm định xem trình độ học vấn và mức thu nhập có độc lập với nhau không.

> **Gợi ý:** Bảng $3\times 3$ nên bậc tự do là $(3-1)(3-1) = 4$. Tra Bảng 5 được $\chi^2(4;\ 0{,}05) = 9{,}4877$.

**Lời giải chi tiết:**

- **Bước 1 & 2: Giả thuyết & Giá trị tới hạn:**

Đặt $H$: Trình độ học vấn và thu nhập độc lập; $K$: Không độc lập.  
Bậc tự do $\nu = (3-1)(3-1) = 4$. Với $\alpha = 0{,}05 \implies \chi^2(4;\ 0{,}05) = 9{,}4877$.

- **Bước 3: Tính thống kê χ²:**

Áp dụng công thức giáo trình:
$$\sum_{i,j} \frac{n_{ij}^2}{n_i m_j} = \frac{40^2}{80\cdot 80} + \frac{30^2}{80\cdot 125} + \frac{10^2}{80\cdot 95} + \frac{25^2}{100\cdot 80} + \frac{45^2}{100\cdot 125} + \frac{30^2}{100\cdot 95} + \frac{15^2}{120\cdot 80} + \frac{50^2}{120\cdot 125} + \frac{55^2}{120\cdot 95} \approx 1{,}14347$$
$$\chi^2_{\text{qs}} = 300\,(1{,}143475 - 1) \approx 43{,}0424.$$
Vì $\chi^2_{\text{qs}} = 43{,}0424 > 9{,}4877$ nên **bác bỏ $H$, chấp nhận $K$**: trình độ học vấn và thu nhập có mối liên hệ chặt chẽ.

**Đáp số:** $\chi^2_{\text{qs}} \approx 43{,}0424 > 9{,}4877 \implies$ Bác bỏ $H$, học vấn và thu nhập phụ thuộc nhau.

#### Bài tập 19 – Chương 5 (tr. 340) — Giới tính và Thói quen sử dụng thẻ tín dụng (Bảng 2×2)

**Đề bài:**

Một ngân hàng khảo sát mối quan hệ giữa giới tính ($A$) và thói quen sử dụng thẻ tín dụng ($B$) của $400$ khách hàng:  

| $A \backslash B$ | Có sử dụng thẻ tín dụng | Không sử dụng | Tổng |
| --- | --- | --- | --- |
| **Nam** | $150$ | $50$ | $200$ |
| **Nữ** | $100$ | $100$ | $200$ |
| **Tổng** | $250$ | $150$ | $400$ |

Kiểm định giả thuyết: “Giới tính và việc sử dụng thẻ tín dụng độc lập với nhau” với $\alpha = 0{,}05$.

> **Gợi ý:** Bảng $2\times 2$ có bậc tự do $\nu = (2-1)(2-1) = 1$. Tra Bảng 5: $\chi^2(1;\ 0{,}05) = 3{,}8415$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt $H$: Giới tính ($A$) và việc sử dụng thẻ tín dụng ($B$) độc lập; $K$: $A$ và $B$ không độc lập ($\alpha = 0{,}05$).  
Tần số kỳ vọng $E_{ij} = \dfrac{n_i m_j}{n}$:  
- Ô (Nam, Có) và (Nữ, Có): $E_{11} = E_{21} = \dfrac{200 \cdot 250}{400} = 125 \ge 5$.  
- Ô (Nam, Không) và (Nữ, Không): $E_{12} = E_{22} = \dfrac{200 \cdot 150}{400} = 75 \ge 5$.  
Thống kê $\chi^2 = \sum_{i,j}\dfrac{(n_{ij}-E_{ij})^2}{E_{ij}} \sim \chi^2\big((2-1)(2-1)\big) = \chi^2(1)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 5 với $\nu = 1$ và $\alpha = 0{,}05$: $\chi^2(1;\ 0{,}05) = 3{,}8415$.  
Miền bác bỏ: $W = \{\chi^2 > 3{,}8415\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(150-125)^2}{125} + \frac{(50-75)^2}{75} + \frac{(100-125)^2}{125} + \frac{(100-75)^2}{75} = 5 + \frac{25}{3} + 5 + \frac{25}{3} = \frac{80}{3} \approx 26{,}6667.$$
Vì $\chi^2_{\text{qs}} = 26{,}6667 > 3{,}8415$ ($\chi^2_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**. Giới tính và thói quen sử dụng thẻ tín dụng có liên hệ với nhau (tỷ lệ dùng thẻ ở nam $75\%$ cao hơn nữ $50\%$).

**Đáp số:** $\chi^2_{\text{qs}} \approx 26{,}6667 > 3{,}8415 \implies$ Bác bỏ $H$ (giới tính và sử dụng thẻ tín dụng không độc lập).

#### Bài tập 20 – Chương 5 (tr. 340) — Loại cửa hàng và Mức độ hài lòng (Bảng 3×3)

**Đề bài:**

Một công ty bán lẻ khảo sát $600$ khách hàng về loại cửa hàng ($A$) và mức độ hài lòng ($B$):  

| $A \backslash B$ | Rất hài lòng | Hài lòng | Không hài lòng | Tổng |
| --- | --- | --- | --- | --- |
| **Truyền thống** | $80$ | $120$ | $50$ | $250$ |
| **Siêu thị** | $100$ | $100$ | $50$ | $250$ |
| **Trực tuyến** | $40$ | $40$ | $20$ | $100$ |
| **Tổng** | $220$ | $260$ | $120$ | $600$ |

Với $\alpha = 0{,}05$, kiểm định xem loại cửa hàng và mức độ hài lòng có độc lập với nhau không.

> **Gợi ý:** Bảng $3\times 3$ có bậc tự do $\nu = (3-1)(3-1) = 4$. Giá trị tới hạn $\chi^2(4;\ 0{,}05) = 9{,}4877$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt $H$: Loại cửa hàng ($A$) và mức độ hài lòng ($B$) độc lập; $K$: $A$ và $B$ không độc lập ($\alpha = 0{,}05$).  
Mọi tần số kỳ vọng đều lớn hơn $5$ (nhỏ nhất là $E_{33} = \dfrac{100 \cdot 120}{600} = 20 \ge 5$).  
Dùng thống kê rút gọn: $\chi^2 = n\left(\sum_{i=1}^3\sum_{j=1}^3 \dfrac{n_{ij}^2}{n_i m_j} - 1\right) \sim \chi^2(4)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 5 với $\nu = (3-1)(3-1) = 4$ và $\alpha = 0{,}05$: $\chi^2(4;\ 0{,}05) = 9{,}4877$.  
Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\sum_{i,j}\frac{n_{ij}^2}{n_i m_j} = \frac{80^2}{250\cdot 220} + \frac{120^2}{250\cdot 260} + \frac{50^2}{250\cdot 120} + \frac{100^2}{250\cdot 220} + \frac{100^2}{250\cdot 260} + \frac{50^2}{250\cdot 120} + \frac{40^2}{100\cdot 220} + \frac{40^2}{100\cdot 260} + \frac{20^2}{100\cdot 120} \approx 1{,}007832$$
$$\chi^2_{\text{qs}} = 600\,(1{,}007832 - 1) \approx 4{,}6993.$$
Vì $\chi^2_{\text{qs}} = 4{,}6993 \le 9{,}4877$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**: loại cửa hàng và mức độ hài lòng độc lập với nhau ở mức $5\%$.

**Đáp số:** $\chi^2_{\text{qs}} \approx 4{,}6993 \le 9{,}4877 \implies$ Chấp nhận $H$ (loại cửa hàng và mức độ hài lòng độc lập).

#### Bài tập 21 – Chương 5 (tr. 340) — Giới tính và Tình trạng bệnh tim (Bảng 2×2)

**Đề bài:**

Dữ liệu thu thập trên $400$ người về giới tính ($A$) và bệnh tim ($B$):  

| $A \backslash B$ | Mắc bệnh tim | Không mắc | Tổng |
| --- | --- | --- | --- |
| **Nam** | 90 | 110 | 200 |
| **Nữ** | 50 | 150 | 200 |
| **Tổng** | 140 | 260 | 400 |

Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem giới tính và bệnh tim có độc lập không.

> **Gợi ý:** Bảng $2\times 2$ có bậc tự do $(2-1)(2-1) = 1$, $\chi^2(1;\ 0{,}05) = 3{,}8415$.

**Lời giải chi tiết:**

- **Bước 1 & 2: Giả thuyết & Miền bác bỏ:**

Đặt $H$: Giới tính và bệnh tim độc lập; $K$: Không độc lập.  
Bậc tự do $\nu = (2-1)(2-1) = 1$, $\chi^2(1;\ 0{,}05) = 3{,}8415$.

- **Bước 3: Tính χ²:**

Tần số kỳ vọng: Nam/Nữ mắc bệnh đều là $\dfrac{200\cdot 140}{400} = 70$; Nam/Nữ không mắc là $\dfrac{200\cdot 260}{400} = 130$.  
$$\chi^2_{\text{qs}} = \frac{(90-70)^2}{70} + \frac{(110-130)^2}{130} + \frac{(50-70)^2}{70} + \frac{(150-130)^2}{130} = \frac{800}{70} + \frac{800}{130} \approx 17{,}5824.$$
Vì $17{,}5824 > 3{,}8415$ nên **bác bỏ $H$**: giới tính và tình trạng mắc bệnh tim có liên hệ với nhau.

**Đáp số:** $\chi^2_{\text{qs}} \approx 17{,}5824 > 3{,}8415 \implies$ Bác bỏ $H$ (có mối liên hệ giữa giới tính và bệnh tim).

#### Bài tập 22 – Chương 5 (tr. 341) — Nhóm tuổi và Mức độ phản ứng phụ vaccine (Bảng 3×4, gộp cột E < 5)

**Đề bài:**

Khảo sát mối quan hệ giữa nhóm tuổi ($A$) và mức độ phản ứng phụ sau tiêm vaccine ($B$) trên $600$ người:  

| $A \backslash B$ | Không phản ứng | Nhẹ | Trung bình | Nặng | Tổng |
| --- | --- | --- | --- | --- | --- |
| **$18\text{–}30$ tuổi** | $100$ | $120$ | $30$ | $10$ | $260$ |
| **$31\text{–}50$ tuổi** | $90$ | $110$ | $30$ | $10$ | $240$ |
| **Trên $50$ tuổi** | $50$ | $30$ | $15$ | $5$ | $100$ |
| **Tổng** | $240$ | $260$ | $75$ | $25$ | $600$ |

Với $\alpha = 5\%$, kiểm định xem mức độ phản ứng phụ có phụ thuộc vào nhóm tuổi hay không.

> **Gợi ý:** Kiểm tra tần số kỳ vọng: ô (Trên $50$ tuổi, Nặng) có $E_{34} = \dfrac{100 \cdot 25}{600} \approx 4{,}167 < 5$. Nên gộp cột "Trung bình" và "Nặng" thành cột "Trung bình–Nặng" để được bảng $3\times 3$ ($\nu = 4$).

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, kiểm tra điều kiện E ≥ 5 và thống kê kiểm định:**

Đặt $H$: Mức độ phản ứng phụ độc lập với nhóm tuổi; $K$: Có phụ thuộc ($\alpha = 0{,}05$).  
Kiểm tra tần số kỳ vọng: ô (Trên $50$, Nặng) có $E_{34} = \dfrac{100 \cdot 25}{600} \approx 4{,}167 < 5$. Ta gộp hai cột kề nhau "Trung bình" và "Nặng" thành cột "Trung bình–Nặng" (tổng cột mới là $75 + 25 = 100$; các hàng lần lượt là $40,\ 40,\ 20$).  
Sau khi gộp thành bảng $3\times 3$, mọi $E_{ij} \ge \dfrac{100 \cdot 100}{600} \approx 16{,}667 > 5$.  
Thống kê kiểm định $\chi^2 = n\left(\sum_{i=1}^3\sum_{j=1}^3 \dfrac{n_{ij}^2}{n_i m_j} - 1\right) \sim \chi^2\big((3-1)(3-1)\big) = \chi^2(4)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 5 với $\nu = 4$ và $\alpha = 0{,}05$: $\chi^2(4;\ 0{,}05) = 9{,}4877$.  
Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\sum_{i,j}\frac{n_{ij}^2}{n_i m_j} = \frac{100^2}{260\cdot 240} + \frac{120^2}{260\cdot 260} + \frac{40^2}{260\cdot 100} + \frac{90^2}{240\cdot 240} + \frac{110^2}{240\cdot 260} + \frac{40^2}{240\cdot 100} + \frac{50^2}{100\cdot 240} + \frac{30^2}{100\cdot 260} + \frac{20^2}{100\cdot 100} \approx 1{,}014797$$
$$\chi^2_{\text{qs}} = 600\,(1{,}014797 - 1) \approx 8{,}8780.$$
(Ghi chú: nếu giữ nguyên bảng $3\times 4$, giá trị $\chi^2_{\text{qs}}$ vẫn bằng $8{,}8780 \le \chi^2(6;\ 0{,}05) = 12{,}5916$).  
Vì $\chi^2_{\text{qs}} = 8{,}8780 \le 9{,}4877$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**: mức độ phản ứng phụ không phụ thuộc vào nhóm tuổi ở mức ý nghĩa $5\%$.

**Đáp số:** Sau gộp cột (Trung bình + Nặng), $\chi^2_{\text{qs}} \approx 8{,}8780 \le 9{,}4877$ ($\nu = 4$) $\implies$ Chấp nhận $H$ (độc lập).

#### Bài tập 23 – Chương 5 (tr. 341) — Năng suất công nhân và Phân xưởng sản xuất (Bảng 3×3, 2 ý)

**Đề bài:**

Kết quả khảo sát $600$ công nhân về năng suất ($X$) và phân xưởng sản xuất ($Y$):  

| $X \backslash Y$ | Phân xưởng $1$ | Phân xưởng $2$ | Phân xưởng $3$ | Tổng |
| --- | --- | --- | --- | --- |
| **Cao** | $90$ | $70$ | $40$ | $200$ |
| **Trung bình** | $80$ | $90$ | $80$ | $250$ |
| **Thấp** | $30$ | $70$ | $50$ | $150$ |
| **Tổng** | $200$ | $230$ | $170$ | $600$ |

a) Với $\alpha = 5\%$, kiểm định xem năng suất công nhân có phụ thuộc vào phân xưởng không.  
b) Nếu có sự phụ thuộc, hãy chỉ ra phân xưởng nào có tỷ lệ năng suất cao nổi bật nhất.

> **Gợi ý:** Câu a): bảng $3\times 3 \implies \nu = 4$, $\chi^2(4;\ 0{,}05) = 9{,}4877$. Câu b): tính tỷ lệ năng suất Cao trong từng phân xưởng $n_{1j}/m_j$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

a) Đặt $H$: Năng suất công nhân ($X$) độc lập với phân xưởng ($Y$); $K$: $X$ phụ thuộc vào $Y$ ($\alpha = 0{,}05$).  
Mọi tần số kỳ vọng đều lớn hơn $5$ (nhỏ nhất $E_{33} = \dfrac{150 \cdot 170}{600} = 42{,}5 \ge 5$).  
Thống kê kiểm định $\chi^2 = n\left(\sum_{i=1}^3\sum_{j=1}^3 \dfrac{n_{ij}^2}{n_i m_j} - 1\right) \sim \chi^2(4)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 5 với $\nu = (3-1)(3-1) = 4$ và $\alpha = 0{,}05$: $\chi^2(4;\ 0{,}05) = 9{,}4877$.  
Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.

- **Bước 3: Tính giá trị quan sát, kết luận và trả lời câu b):**

$$\sum_{i,j}\frac{n_{ij}^2}{n_i m_j} = \frac{90^2}{200\cdot 200} + \frac{70^2}{200\cdot 230} + \frac{40^2}{200\cdot 170} + \frac{80^2}{250\cdot 200} + \frac{90^2}{250\cdot 230} + \frac{80^2}{250\cdot 170} + \frac{30^2}{150\cdot 200} + \frac{70^2}{150\cdot 230} + \frac{50^2}{150\cdot 170} \approx 1{,}045607$$
$$\chi^2_{\text{qs}} = 600\,(1{,}045607 - 1) \approx 27{,}3639.$$
Vì $\chi^2_{\text{qs}} = 27{,}3639 > 9{,}4877$ ($\chi^2_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**: năng suất phụ thuộc chặt chẽ vào phân xưởng.  
b) Tỷ lệ công nhân có năng suất **Cao** ở từng phân xưởng:  
- Phân xưởng $1$: $\dfrac{90}{200} = 45{,}00\%$;  
- Phân xưởng $2$: $\dfrac{70}{230} \approx 30{,}43\%$;  
- Phân xưởng $3$: $\dfrac{40}{170} \approx 23{,}53\%$.  
Vậy **Phân xưởng $1$** có tỷ lệ năng suất cao nổi bật nhất ($45\%$, cao hơn mức chung $200/600 = 33{,}33\%$).

**Đáp số:** a) $\chi^2_{\text{qs}} \approx 27{,}3639 > 9{,}4877 \implies$ Có phụ thuộc; b) Phân xưởng $1$ nổi bật nhất với $45\%$ năng suất cao.

#### Bài tập 24 – Chương 5 (tr. 342) — Tình trạng bệnh nhân và Phương pháp điều trị (Bảng 3×3, 2 ý)

**Đề bài:**

Dữ liệu từ $400$ bệnh nhân về tình trạng sau điều trị ($X$) và phương pháp điều trị ($Y$):  

| $X \backslash Y$ | Phương pháp $1$ | Phương pháp $2$ | Phương pháp $3$ | Tổng |
| --- | --- | --- | --- | --- |
| **Khỏi hoàn toàn** | $80$ | $70$ | $50$ | $200$ |
| **Cải thiện** | $40$ | $70$ | $40$ | $150$ |
| **Không thay đổi** | $20$ | $10$ | $20$ | $50$ |
| **Tổng** | $140$ | $150$ | $110$ | $400$ |

a) Với $\alpha = 0{,}05$, kiểm định xem tình trạng bệnh nhân có phụ thuộc vào phương pháp điều trị không.  
b) Nếu có sự phụ thuộc, phân tích xem phương pháp nào mang lại hiệu quả điều trị tốt nhất.

> **Gợi ý:** Câu a): $\nu = 4$, $\chi^2(4;\ 0{,}05) = 9{,}4877$. Câu b): so sánh cả tỷ lệ "Khỏi hoàn toàn", tỷ lệ "Khỏi + Cải thiện" và tỷ lệ "Không thay đổi" của $3$ phương pháp.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

a) Đặt $H$: Tình trạng bệnh nhân ($X$) độc lập với phương pháp điều trị ($Y$); $K$: Có phụ thuộc ($\alpha = 0{,}05$).  
Mọi tần số kỳ vọng đều lớn hơn $5$ (nhỏ nhất $E_{33} = \dfrac{50 \cdot 110}{400} = 13{,}75 \ge 5$).  
Thống kê kiểm định $\chi^2 = n\left(\sum_{i=1}^3\sum_{j=1}^3 \dfrac{n_{ij}^2}{n_i m_j} - 1\right) \sim \chi^2(4)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 5 với $\nu = 4$ và $\alpha = 0{,}05$: $\chi^2(4;\ 0{,}05) = 9{,}4877$.  
Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.

- **Bước 3: Tính giá trị quan sát, kết luận và phân tích câu b):**

$$\sum_{i,j}\frac{n_{ij}^2}{n_i m_j} = \frac{80^2}{200\cdot 140} + \frac{70^2}{200\cdot 150} + \frac{50^2}{200\cdot 110} + \frac{40^2}{150\cdot 140} + \frac{70^2}{150\cdot 150} + \frac{40^2}{150\cdot 110} + \frac{20^2}{50\cdot 140} + \frac{10^2}{50\cdot 150} + \frac{20^2}{50\cdot 110} \approx 1{,}039683$$
$$\chi^2_{\text{qs}} = 400\,(1{,}039683 - 1) \approx 15{,}8730.$$
Vì $\chi^2_{\text{qs}} = 15{,}8730 > 9{,}4877$ ($\chi^2_{\text{qs}} \in W$) nên **bác bỏ $H$**: tình trạng bệnh nhân có phụ thuộc vào phương pháp điều trị.  
b) So sánh hiệu quả từng phương pháp:  
- **Phương pháp 1**: tỷ lệ khỏi hoàn toàn cao nhất $\dfrac{80}{140} \approx 57{,}14\%$; tổng đáp ứng (khỏi + cải thiện) $\dfrac{120}{140} \approx 85{,}71\%$; không đổi $14{,}29\%$.  
- **Phương pháp 2**: khỏi hoàn toàn $\dfrac{70}{150} \approx 46{,}67\%$; tổng đáp ứng cao nhất $\dfrac{140}{150} \approx 93{,}33\%$ (tỷ lệ không đổi thấp nhất chỉ $6{,}67\%$).  
- **Phương pháp 3**: khỏi hoàn toàn $\dfrac{50}{110} \approx 45{,}45\%$; tổng đáp ứng $81{,}82\%$; không đổi $18{,}18\%$.  
Như vậy, **Phương pháp 1** tốt nhất về tỷ lệ khỏi dứt điểm ($57{,}14\%$), còn **Phương pháp 2** tốt nhất về tỷ lệ có cải thiện/đáp ứng chung ($93{,}33\%$).

**Đáp số:** a) $\chi^2_{\text{qs}} \approx 15{,}8730 > 9{,}4877 \implies$ Có phụ thuộc; b) PP1 cao nhất về khỏi hoàn toàn ($57{,}14\%$), PP2 cao nhất về đáp ứng chung ($93{,}33\%$).

#### Bài tập 63 – Chương 5 (tr. 374) — Kiểm định χ² chất lượng sản phẩm và ca làm việc (Bảng 2×3)

**Đề bài:**

Tại một nhà máy làm việc theo $3$ ca (sáng, chiều, tối), chọn ngẫu nhiên một số sản phẩm để kiểm tra chất lượng thu được bảng:  

| Chất lượng $\backslash$ Ca | Sáng | Chiều | Tối |
| --- | --- | --- | --- |
| **Chính phẩm** | 84 | 64 | 70 |
| **Phế phẩm** | 2 | 8 | 2 |

Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem chất lượng sản phẩm có phụ thuộc vào ca làm việc hay không.

> **Gợi ý:** Bảng $2 \times 3$ có bậc tự do $(2-1)(3-1) = 2$, $\chi^2(2;\ 0{,}05) = 5{,}9915$. Chú ý kiểm tra điều kiện tần số kỳ vọng $E_{ij} \ge 5$ ở hàng Phế phẩm.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và kiểm tra điều kiện Eᵢⱼ:**

Đặt $H$: Chất lượng sản phẩm và ca làm việc độc lập; $K$: Không độc lập (phụ thuộc nhau).  
Tổng hàng: Chính phẩm $218$, Phế phẩm $12$. Tổng cột: Sáng $86$, Chiều $72$, Tối $72$. Tổng mẫu $n = 230$.  
Tần số kỳ vọng $E_{ij} = \dfrac{n_i m_j}{n}$:  
- Hàng Chính phẩm: $81{,}5130;\ 68{,}2435;\ 68{,}2435$ (đều $\ge 5$).  
- Hàng Phế phẩm: $E_{21} = \dfrac{12\cdot 86}{230} \approx 4{,}4870 < 5$, $E_{22} = \dfrac{12\cdot 72}{230} \approx 3{,}7565 < 5$, $E_{23} \approx 3{,}7565 < 5$.  
Thống kê $\chi^2 = \sum_{i=1}^2 \sum_{j=1}^3 \dfrac{(n_{ij} - E_{ij})^2}{E_{ij}} \sim \chi^2((2-1)(3-1)) = \chi^2(2)$.

- **Bước 2: Miền bác bỏ W:**

Bậc tự do $\nu = (2-1)(3-1) = 2$. Tra Bảng 5 với $\alpha = 0{,}05$: $\chi^2(2;\ 0{,}05) = 5{,}9915$.  
Miền bác bỏ: $W = \{\chi^2 > 5{,}9915\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(84-81{,}513)^2}{81{,}513} + \frac{(64-68{,}2435)^2}{68{,}2435} + \frac{(70-68{,}2435)^2}{68{,}2435} + \frac{(2-4{,}487)^2}{4{,}487} + \frac{(8-3{,}7565)^2}{3{,}7565} + \frac{(2-3{,}7565)^2}{3{,}7565}$$
$$= 0{,}0759 + 0{,}2639 + 0{,}0452 + 1{,}3785 + 4{,}7936 + 0{,}8213 \approx 7{,}3783.$$
(Ghi chú kiểm chứng: do hàng Phế phẩm có $E_{2j} < 5$, nếu gộp Sáng + Tối thành bảng $2 \times 2$ được $\chi^2 = 7{,}3621 > 3{,}8415$, và kiểm định chính xác Fisher cho $p\text{-value} \approx 0{,}025 < 0{,}05$.)  
Vì $\chi^2_{\text{qs}} = 7{,}3783 > 5{,}9915$ nên **bác bỏ $H$, chấp nhận $K$**: chất lượng sản phẩm phụ thuộc vào ca làm việc (ca chiều có tỷ lệ phế phẩm $8/72 \approx 11{,}1\%$ cao hơn hẳn).

**Đáp số:** $\chi^2_{\text{qs}} \approx 7{,}3783 > 5{,}9915 \implies$ Bác bỏ $H$, chất lượng sản phẩm phụ thuộc vào ca làm việc (lưu ý $E_{2j} < 5$, kiểm định chính xác cũng bác bỏ $H$).

#### Bài tập 64 – Chương 5 (tr. 374) — Kiểm định χ² chất lượng sản phẩm và 4 phân xưởng (Bảng 4×3)

**Đề bài:**

Một nhà máy có $4$ phân xưởng I, II, III, IV. Kiểm tra ngẫu nhiên $1000$ sản phẩm theo $3$ mức chất lượng (Loại A, B, C) thu được:  

| Phân xưởng $\backslash$ Chất lượng | Loại A | Loại B | Loại C |
| --- | --- | --- | --- |
| **I** | 105 | 90 | 25 |
| **II** | 135 | 102 | 13 |
| **III** | 124 | 100 | 6 |
| **IV** | 146 | 138 | 16 |

Với mức ý nghĩa $\alpha = 1\%$, kiểm định xem chất lượng sản phẩm có phụ thuộc vào phân xưởng sản xuất hay không.

> **Gợi ý:** Bảng $4 \times 3$ có bậc tự do $(4-1)(3-1) = 6$, $\chi^2(6;\ 0{,}01) = 16{,}8119$. Mọi $E_{ij} \ge 13{,}2 > 5$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và kiểm tra điều kiện Eᵢⱼ:**

Đặt $H$: Chất lượng sản phẩm và phân xưởng độc lập; $K$: Không độc lập (phụ thuộc nhau).  
Tổng hàng: $n_1 = 220,\ n_2 = 250,\ n_3 = 230,\ n_4 = 300$. Tổng cột: $m_1 = 510,\ m_2 = 430,\ m_3 = 60$. Tổng $n = 1000$.  
Tần số kỳ vọng nhỏ nhất là $E_{13} = \dfrac{220 \cdot 60}{1000} = 13{,}2 \ge 5$, nên điều kiện $E_{ij} \ge 5$ thỏa mãn ở mọi ô.  
Thống kê $\chi^2 = n\left(\sum_{i=1}^4 \sum_{j=1}^3 \dfrac{n_{ij}^2}{n_i m_j} - 1\right) \sim \chi^2((4-1)(3-1)) = \chi^2(6)$.

- **Bước 2: Miền bác bỏ W:**

Bậc tự do $\nu = (4-1)(3-1) = 6$. Tra Bảng 5 với $\alpha = 0{,}01$: $\chi^2(6;\ 0{,}01) = 16{,}8119$.  
Miền bác bỏ: $W = \{\chi^2 > 16{,}8119\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

Tính các tần số kỳ vọng $E_{ij}$ và đóng góp $\dfrac{(n_{ij}-E_{ij})^2}{E_{ij}}$:  
- Phân xưởng I ($E = 112{,}2;\ 94{,}6;\ 13{,}2$): $0{,}4620 + 0{,}2237 + 10{,}5485 = 11{,}2342$.  
- Phân xưởng II ($E = 127{,}5;\ 107{,}5;\ 15{,}0$): $0{,}4412 + 0{,}2814 + 0{,}2667 = 0{,}9892$.  
- Phân xưởng III ($E = 117{,}3;\ 98{,}9;\ 13{,}8$): $0{,}3827 + 0{,}0122 + 4{,}4087 = 4{,}8036$.  
- Phân xưởng IV ($E = 153{,}0;\ 129{,}0;\ 18{,}0$): $0{,}3203 + 0{,}6279 + 0{,}2222 = 1{,}1704$.  
Tổng cộng:
$$\chi^2_{\text{qs}} = 11{,}2342 + 0{,}9892 + 4{,}8036 + 1{,}1704 \approx 18{,}1974.$$
Vì $\chi^2_{\text{qs}} = 18{,}1974 > 16{,}8119$ ($\chi^2_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**: chất lượng sản phẩm phụ thuộc vào phân xưởng sản xuất.

**Đáp số:** $\chi^2_{\text{qs}} \approx 18{,}1974 > 16{,}8119 \implies$ Bác bỏ $H$, chất lượng sản phẩm phụ thuộc vào phân xưởng.

#### Bài tập 65 – Chương 5 (tr. 374–375) — Kiểm định χ² mối liên hệ giữa uống cà phê và mất ngủ (Bảng 2×2)

**Đề bài:**

Điều tra $168$ người về việc dùng cà phê và tình trạng mất ngủ thu được bảng:  

| Hành động $\backslash$ Trạng thái | Mất ngủ | Không mất ngủ |
| --- | --- | --- |
| **Dùng cà phê** | 30 | 48 |
| **Không dùng cà phê** | 15 | 75 |

Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem tình trạng mất ngủ có phụ thuộc vào việc dùng cà phê hay không.

> **Gợi ý:** Bảng $2 \times 2$ có bậc tự do $(2-1)(2-1) = 1$, $\chi^2(1;\ 0{,}05) = 3{,}8415$. Tất cả $E_{ij} \ge 20{,}89 > 5$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và kiểm tra điều kiện Eᵢⱼ:**

Đặt $H$: Dùng cà phê và tình trạng mất ngủ độc lập; $K$: Không độc lập (có ảnh hưởng).  
Tổng hàng: $n_1 = 78,\ n_2 = 90$. Tổng cột: $m_1 = 45,\ m_2 = 123$. Tổng $n = 168$.  
Tần số kỳ vọng $E_{ij}$:  
- Dùng cà phê: $E_{11} = \dfrac{78 \cdot 45}{168} \approx 20{,}8929$, $E_{12} = \dfrac{78 \cdot 123}{168} \approx 57{,}1071$.  
- Không dùng: $E_{21} = \dfrac{90 \cdot 45}{168} \approx 24{,}1071$, $E_{22} = \dfrac{90 \cdot 123}{168} \approx 65{,}8929$.  
Mọi $E_{ij} \ge 20{,}89 > 5$. Thống kê $\chi^2 \sim \chi^2(1)$.

- **Bước 2: Miền bác bỏ W:**

Bậc tự do $\nu = (2-1)(2-1) = 1$. Tra Bảng 5 với $\alpha = 0{,}05$: $\chi^2(1;\ 0{,}05) = 3{,}8415$.  
Miền bác bỏ: $W = \{\chi^2 > 3{,}8415\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(30 - 20{,}8929)^2}{20{,}8929} + \frac{(48 - 57{,}1071)^2}{57{,}1071} + \frac{(15 - 24{,}1071)^2}{24{,}1071} + \frac{(75 - 65{,}8929)^2}{65{,}8929}$$
$$= 3{,}9697 + 1{,}4523 + 3{,}4404 + 1{,}2587 \approx 10{,}1213.$$
Vì $\chi^2_{\text{qs}} = 10{,}1213 > 3{,}8415$ ($\chi^2_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**: việc dùng cà phê có ảnh hưởng đến tình trạng mất ngủ.

**Đáp số:** $\chi^2_{\text{qs}} \approx 10{,}1213 > 3{,}8415 \implies$ Bác bỏ $H$, dùng cà phê ảnh hưởng đến mất ngủ.

#### Bài tập 66 – Chương 5 (tr. 375) — Kiểm định χ² tính đồng nhất chất lượng 3 nhà máy (Bảng 3×4)

**Đề bài:**

Kiểm tra chất lượng sản phẩm do ba nhà máy A, B, C cùng sản xuất hàng xuất khẩu thu được bảng:  

| Nhà máy $\backslash$ Chất lượng | Tốt | Đạt | Phải sửa | Thứ phẩm |
| --- | --- | --- | --- | --- |
| **A** | 40 | 125 | 18 | 17 |
| **B** | 29 | 91 | 14 | 16 |
| **C** | 31 | 84 | 18 | 17 |

Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem chất lượng sản phẩm của ba nhà máy có như nhau hay không.

> **Gợi ý:** Bảng $3 \times 4$ có bậc tự do $(3-1)(4-1) = 6$, $\chi^2(6;\ 0{,}05) = 12{,}5916$. Các tần số kỳ vọng đều là số nguyên đẹp $\ge 15$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và tính tần số kỳ vọng Eᵢⱼ:**

Đặt $H$: Chất lượng sản phẩm của ba nhà máy như nhau (đồng nhất); $K$: Không như nhau.  
Tổng hàng: $n_A = 200,\ n_B = 150,\ n_C = 150$. Tổng cột: $100,\ 300,\ 50,\ 50$. Tổng $n = 500$.  
Tần số kỳ vọng $E_{ij} = \dfrac{n_i m_j}{500}$:  
- Nhà máy A: $40,\ 120,\ 20,\ 20$.  
- Nhà máy B: $30,\ 90,\ 15,\ 15$.  
- Nhà máy C: $30,\ 90,\ 15,\ 15$.  
Mọi $E_{ij} \ge 15 > 5$. Thống kê $\chi^2 \sim \chi^2((3-1)(4-1)) = \chi^2(6)$.

- **Bước 2: Miền bác bỏ W:**

Bậc tự do $\nu = (3-1)(4-1) = 6$. Tra Bảng 5 với $\alpha = 0{,}05$: $\chi^2(6;\ 0{,}05) = 12{,}5916$.  
Miền bác bỏ: $W = \{\chi^2 > 12{,}5916\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \left(\frac{0^2}{40} + \frac{5^2}{120} + \frac{(-2)^2}{20} + \frac{(-3)^2}{20}\right) + \left(\frac{(-1)^2}{30} + \frac{1^2}{90} + \frac{(-1)^2}{15} + \frac{1^2}{15}\right) + \left(\frac{1^2}{30} + \frac{(-6)^2}{90} + \frac{3^2}{15} + \frac{2^2}{15}\right)$$
$$= 0{,}8583 + 0{,}1778 + 1{,}3000 \approx 2{,}3361.$$
Vì $\chi^2_{\text{qs}} = 2{,}3361 \le 12{,}5916$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**: chất lượng sản phẩm của ba nhà máy có thể xem là như nhau.

**Đáp số:** $\chi^2_{\text{qs}} \approx 2{,}3361 \le 12{,}5916 \implies$ Chấp nhận $H$ (chất lượng ba nhà máy như nhau).

### Dạng 5.5: Kiểm định χ² về luật phân phối (Goodness-of-fit) (⭐ Cần chú ý)

- **Dấu hiệu nhận biết:** Kiểm định mẫu số liệu có tuân theo tỷ lệ lý thuyết cho trước hoặc quy luật Poisson / Chuẩn / Đều không.
- **Lưu ý bẫy hay sai:** ⚠️ Quên trừ r (số tham số phải ước lượng từ mẫu) trong bậc tự do k - r - 1! Với tỷ lệ cho trước r = 0; với Poisson ước lượng λ thì r = 1; với Chuẩn ước lượng (μ, σ) thì r = 2. | ⚠️ Ở nhóm cuối '>= 6' của phân phối Poisson, $p_{\ge 6} = 1 - \sum_{i=0}^5 p_i$ (để tổng $p_i$ đúng bằng $1$!).

#### Bài tập 25 – Chương 5 (tr. 345) — Kiểm định số vụ tai nạn tuân theo phân phối Poisson

**Đề bài:**

Ghi nhận số vụ tai nạn xe hơi hàng tháng trong $n = 120$ tháng:  

| Số vụ $x_i$ | 0 | 1 | 2 | 3 | 4 | 5 | $\ge 6$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Số tháng $n_i$ | 5 | 15 | 28 | 32 | 20 | 12 | 8 |

Kiểm tra xem số vụ tai nạn có tuân theo phân phối Poisson không với $\alpha = 5\%$.

> **Gợi ý:** Ước lượng $\hat{\lambda} = \overline{x}$ từ bảng mẫu (lấy đại diện $6$ cho nhóm $\ge 6$) $\implies r = 1$ tham số ước lượng, bậc tự do $7 - 1 - 1 = 5$.

**Lời giải chi tiết:**

- **Bước 1: Ước lượng λ̂ và tính xác suất lý thuyết:**

Đặt $H$: Số vụ tai nạn tuân theo phân phối Poisson; $K$: Không tuân theo.  
Ước lượng tham số: $\hat{\lambda} = \overline{x} = \dfrac{0(5)+1(15)+2(28)+3(32)+4(20)+5(12)+6(8)}{120} = \dfrac{355}{120} \approx 2{,}9583$.  
Tính $p_i = \dfrac{e^{-\hat{\lambda}}\hat{\lambda}^i}{i!}$ và $E_i = 120\,p_i$ (với $p_{\ge 6} = 1 - \sum_{i=0}^5 p_i$):  
- $E_0 = 6{,}229;\ E_1 = 18{,}426;\ E_2 = 27{,}256;\ E_3 = 26{,}877;\ E_4 = 19{,}878;\ E_5 = 11{,}761;\ E_{\ge 6} = 9{,}573$.  
Mọi $E_i \ge 6{,}229 > 5$ nên giữ nguyên $k = 7$ nhóm.

- **Bước 2 & 3: Tính χ² và kết luận:**

Bậc tự do $\nu = k - r - 1 = 7 - 1 - 1 = 5$. Tra Bảng 5: $\chi^2(5;\ 0{,}05) = 11{,}0705$.  
$$\chi^2_{\text{qs}} = \sum_{i=1}^7 \frac{(n_i - E_i)^2}{E_i} = \frac{(5-6{,}229)^2}{6{,}229} + \frac{(15-18{,}426)^2}{18{,}426} + \dots + \frac{(8-9{,}573)^2}{9{,}573} \approx 2{,}1403.$$
Vì $\chi^2_{\text{qs}} = 2{,}1403 \le 11{,}0705$ nên **chấp nhận $H$**: số vụ tai nạn phù hợp với phân phối Poisson.

**Đáp số:** $\hat{\lambda} \approx 2{,}9583$; $\chi^2_{\text{qs}} \approx 2{,}1403 \le 11{,}0705 \implies$ Chấp nhận $H$ (phù hợp phân phối Poisson).

#### Bài tập 26 – Chương 5 (tr. 348) — Kiểm định nhịp tim bệnh nhân tuân theo phân phối chuẩn

**Đề bài:**

Đo nhịp tim (lần/phút) của $n = 100$ bệnh nhân trưởng thành thu được bảng tần suất:  

| Khoảng nhịp tim $X_i$ | $60\text{–}69$ | $70\text{–}79$ | $80\text{–}89$ | $90\text{–}99$ | $100\text{–}109$ |
| --- | --- | --- | --- | --- | --- |
| Số bệnh nhân $n_i$ | $8$ | $20$ | $35$ | $25$ | $12$ |

Kiểm tra xem nhịp tim của bệnh nhân có phân phối chuẩn hay không với mức ý nghĩa $\alpha = 5\%$.

> **Gợi ý:** Hiệu chỉnh biên liên tục ($59{,}5;\ 69{,}5;\ 79{,}5;\ 89{,}5;\ 99{,}5;\ 109{,}5$) với trung điểm $64{,}5;\ 74{,}5;\ 84{,}5;\ 94{,}5;\ 104{,}5$, ước lượng $r = 2$ tham số $(\mu, \sigma)$ nên bậc tự do $\nu = 5 - 2 - 1 = 2$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, ước lượng tham số và kiểm tra điều kiện E ≥ 5:**

Đặt $H$: Nhịp tim $X \sim N(\mu, \sigma^2)$; $K$: $X$ không có phân phối chuẩn ($\alpha = 0{,}05$).  
Với các khoảng rời rạc, lấy trung điểm $x_i \in \{64{,}5;\ 74{,}5;\ 84{,}5;\ 94{,}5;\ 104{,}5\}$ và biên liên tục tại $69{,}5;\ 79{,}5;\ 89{,}5;\ 99{,}5$ (mở rộng hai đầu về $-\infty$ và $+\infty$ để $\sum p_i = 1$).  
Ước lượng $r = 2$ tham số từ mẫu ($n = 100$):  
- $\hat{\mu} = \overline{x} = \dfrac{8(64{,}5)+20(74{,}5)+35(84{,}5)+25(94{,}5)+12(104{,}5)}{100} = 85{,}8$.  
- $\hat{\sigma} = s = \sqrt{\dfrac{1}{99}\sum n_i(x_i - 85{,}8)^2} \approx 11{,}1604$.  
Tính $p_i = \Phi\left(\dfrac{b_i - \overline{x}}{s}\right) - \Phi\left(\dfrac{a_i - \overline{x}}{s}\right)$ và $E_i = 100\,p_i$:  
- $(-\infty;\ 69{,}5]$: $p_1 \approx 0{,}0721 \implies E_1 \approx 7{,}207$;  
- $(69{,}5;\ 79{,}5]$: $p_2 \approx 0{,}2141 \implies E_2 \approx 21{,}413$;  
- $(79{,}5;\ 89{,}5]$: $p_3 \approx 0{,}3437 \implies E_3 \approx 34{,}367$;  
- $(89{,}5;\ 99{,}5]$: $p_4 \approx 0{,}2603 \implies E_4 \approx 26{,}031$;  
- $(99{,}5;\ +\infty)$: $p_5 \approx 0{,}1098 \implies E_5 \approx 10{,}981$.  
Mọi $E_i \ge 7{,}207 > 5$ nên không cần gộp nhóm, giữ nguyên $k = 5$. Thống kê $\chi^2 = \sum_{i=1}^5 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.

- **Bước 2: Miền bác bỏ W:**

Bậc tự do $\nu = k - r - 1 = 5 - 2 - 1 = 2$. Tra Bảng 5: $\chi^2(2;\ 0{,}05) = 5{,}9915$.  
Miền bác bỏ: $W = \{\chi^2 > 5{,}9915\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(8 - 7{,}207)^2}{7{,}207} + \frac{(20 - 21{,}413)^2}{21{,}413} + \frac{(35 - 34{,}367)^2}{34{,}367} + \frac{(25 - 26{,}031)^2}{26{,}031} + \frac{(12 - 10{,}981)^2}{10{,}981} \approx 0{,}3276.$$
Vì $\chi^2_{\text{qs}} = 0{,}3276 \le 5{,}9915$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**: nhịp tim của bệnh nhân phù hợp với phân phối chuẩn ở mức ý nghĩa $5\%$.

**Đáp số:** $\overline{x} = 85{,}8$, $s \approx 11{,}1604$, $\chi^2_{\text{qs}} \approx 0{,}3276 \le 5{,}9915$ ($\nu = 2$) $\implies$ Chấp nhận $H$ (phù hợp phân phối chuẩn).

#### Bài tập 27 – Chương 5 (tr. 348) — Kiểm định số linh kiện lỗi theo phân phối nhị thức B(50; 0,1) (gộp nhóm E₀ < 5)

**Đề bài:**

Một công ty kiểm tra số linh kiện lỗi trong từng lô $50$ sản phẩm trên tổng số $n = 200$ lô:  

| Số linh kiện lỗi $x_i$ | $0$ | $1$ | $2$ | $3$ | $4$ | $\ge 5$ |
| --- | --- | --- | --- | --- | --- | --- |
| Số lô $n_i$ | $60$ | $70$ | $40$ | $15$ | $10$ | $5$ |

Kiểm tra xem số lượng linh kiện lỗi trong các lô có tuân theo phân phối nhị thức với xác suất lỗi $p = 0{,}1$ hay không, mức ý nghĩa $\alpha = 1\%$.

> **Gợi ý:** Tham số $p = 0{,}1$ đã cho sẵn nên $r = 0$. Kiểm tra $E_0 = 200 \cdot C_{50}^0 (0{,}1)^0(0{,}9)^{50} \approx 1{,}031 < 5 \implies$ PHẢI gộp nhóm $0$ và $1$ thành nhóm $\le 1$ ($k = 5$, $\nu = 4$).

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, tính Eᵢ và gộp nhóm có Eᵢ < 5:**

Đặt $H$: Số linh kiện lỗi trong mỗi lô $X \sim B(50;\ 0{,}1)$; $K$: $X$ không tuân theo $B(50;\ 0{,}1)$ ($\alpha = 0{,}01$).  
Vì $p = 0{,}1$ đã cho trước nên số tham số ước lượng $r = 0$.  
Tính xác suất lý thuyết $p_i = C_{50}^i (0{,}1)^i (0{,}9)^{50-i}$ và $E_i = 200\,p_i$:  
- $x=0$: $p_0 \approx 0{,}0052 \implies E_0 \approx 1{,}031 < 5$;  
- $x=1$: $p_1 \approx 0{,}0286 \implies E_1 \approx 5{,}726$;  
- $x=2$: $p_2 \approx 0{,}0779 \implies E_2 \approx 15{,}589$;  
- $x=3$: $p_3 \approx 0{,}1386 \implies E_3 \approx 27{,}713$;  
- $x=4$: $p_4 \approx 0{,}1809 \implies E_4 \approx 36{,}181$;  
- $x \ge 5$: $p_{\ge 5} = 1 - \sum_{i=0}^4 p_i \approx 0{,}5688 \implies E_{\ge 5} \approx 113{,}760$.  
Do $E_0 = 1{,}031 < 5$, ta **gộp nhóm $0$ và $1$** thành nhóm $x \le 1$: $n_{\le 1} = 60 + 70 = 130$, $E_{\le 1} = 1{,}031 + 5{,}726 = 6{,}757 \ge 5$.  
Sau khi gộp còn $k = 5$ nhóm ($\le 1;\ 2;\ 3;\ 4;\ \ge 5$), mọi $E_i \ge 6{,}757 \ge 5$. Thống kê $\chi^2 = \sum_{i=1}^5 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.

- **Bước 2: Miền bác bỏ W:**

Bậc tự do $\nu = k - r - 1 = 5 - 0 - 1 = 4$. Tra Bảng 5 với $\alpha = 0{,}01$: $\chi^2(4;\ 0{,}01) = 13{,}2767$.  
Miền bác bỏ: $W = \{\chi^2 > 13{,}2767\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(130 - 6{,}757)^2}{6{,}757} + \frac{(40 - 15{,}589)^2}{15{,}589} + \frac{(15 - 27{,}713)^2}{27{,}713} + \frac{(10 - 36{,}181)^2}{36{,}181} + \frac{(5 - 113{,}760)^2}{113{,}760} \approx 2414{,}7881.$$
Vì $\chi^2_{\text{qs}} \approx 2414{,}7881 \gg 13{,}2767$ ($\chi^2_{\text{qs}} \in W$) nên **bác bỏ $H$**. Số linh kiện lỗi không tuân theo $B(50;\ 0{,}1)$ ở mức ý nghĩa $1\%$ (thực tế trung bình lỗi chỉ khoảng $1{,}25$/lô, thấp hơn hẳn $np = 5$).

**Đáp số:** Sau gộp nhóm ($\le 1$), $k = 5$, $\nu = 4$, $\chi^2_{\text{qs}} \approx 2414{,}79 > 13{,}2767 \implies$ Bác bỏ $H$.

#### Bài tập 28 – Chương 5 (tr. 348) — Kiểm định số khách đến nhà hàng theo phân phối Poisson (gộp hai đầu E < 5)

**Đề bài:**

Một nhà hàng ghi nhận số khách hàng đến mỗi ngày trong $n = 60$ ngày:  

| Số khách $x_i$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $\ge 6$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Số ngày $n_i$ | $2$ | $8$ | $15$ | $20$ | $10$ | $3$ | $2$ |

Kiểm tra xem số khách hàng ngày có tuân theo phân phối Poisson hay không với mức ý nghĩa $\alpha = 5\%$.

> **Gợi ý:** Ước lượng $\hat{\lambda} = \overline{x} = 2{,}75$ ($r = 1$). Kiểm tra $E_0 \approx 3{,}836 < 5$ và $E_{\ge 6} \approx 3{,}650 < 5 \implies$ gộp $(0,1)$ thành $\le 1$ và $(5,\ge 6)$ thành $\ge 5$ để còn $k = 5$ nhóm ($\nu = 5 - 1 - 1 = 3$).

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, ước lượng λ̂ và gộp nhóm có Eᵢ < 5:**

Đặt $H$: Số khách hàng ngày $X \sim P(\lambda)$; $K$: $X$ không tuân theo phân phối Poisson ($\alpha = 0{,}05$).  
Ước lượng $r = 1$ tham số (lấy đại diện $6$ cho nhóm $\ge 6$):  
$$\hat{\lambda} = \overline{x} = \frac{0(2) + 1(8) + 2(15) + 3(20) + 4(10) + 5(3) + 6(2)}{60} = \frac{165}{60} = 2{,}75.$$
Tính $p_i = \dfrac{e^{-2{,}75}(2{,}75)^i}{i!}$ và $E_i = 60\,p_i$ (với $p_{\ge 6} = 1 - \sum_{i=0}^5 p_i$):  
- $E_0 \approx 3{,}836 < 5$; $E_1 \approx 10{,}548$; $E_2 \approx 14{,}504$; $E_3 \approx 13{,}295$; $E_4 \approx 9{,}140$; $E_5 \approx 5{,}027$; $E_{\ge 6} \approx 3{,}650 < 5$.  
Do $E_0 < 5$ và $E_{\ge 6} < 5$, ta **gộp hai đầu**:  
- Nhóm $\le 1$: $n_{\le 1} = 2 + 8 = 10$, $E_{\le 1} = 3{,}836 + 10{,}548 = 14{,}384 \ge 5$;  
- Nhóm $\ge 5$: $n_{\ge 5} = 3 + 2 = 5$, $E_{\ge 5} = 5{,}027 + 3{,}650 = 8{,}677 \ge 5$.  
Sau khi gộp có $k = 5$ nhóm ($\le 1;\ 2;\ 3;\ 4;\ \ge 5$), mọi $E_i \ge 8{,}677 \ge 5$. Thống kê $\chi^2 = \sum_{i=1}^5 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.

- **Bước 2: Miền bác bỏ W:**

Bậc tự do $\nu = k - r - 1 = 5 - 1 - 1 = 3$. Tra Bảng 5: $\chi^2(3;\ 0{,}05) = 7{,}8147$.  
Miền bác bỏ: $W = \{\chi^2 > 7{,}8147\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(10 - 14{,}384)^2}{14{,}384} + \frac{(15 - 14{,}504)^2}{14{,}504} + \frac{(20 - 13{,}295)^2}{13{,}295} + \frac{(10 - 9{,}140)^2}{9{,}140} + \frac{(5 - 8{,}677)^2}{8{,}677} \approx 6{,}3738.$$
Vì $\chi^2_{\text{qs}} = 6{,}3738 \le 7{,}8147$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**: số khách hàng đến nhà hàng mỗi ngày phù hợp với phân phối Poisson $P(2{,}75)$ ở mức ý nghĩa $5\%$.

**Đáp số:** $\hat{\lambda} = 2{,}75$; sau gộp hai đầu ($\le 1$ và $\ge 5$), $k = 5$, $\nu = 3$, $\chi^2_{\text{qs}} \approx 6{,}3738 \le 7{,}8147 \implies$ Chấp nhận $H$.

#### Bài tập 29 – Chương 5 (tr. 349) — Kiểm định chiều cao cây bông 1 năm tuổi theo phân phối chuẩn

**Đề bài:**

Đo chiều cao ($\text{cm}$) của $n = 80$ cây bông tại tuổi $1$ năm:  

| Khoảng $X_i$ ($\text{cm}$) | $50\text{–}59$ | $60\text{–}69$ | $70\text{–}79$ | $80\text{–}89$ | $90\text{–}99$ | $100\text{–}109$ | $110\text{–}119$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Số cây $n_i$ | $5$ | $12$ | $15$ | $18$ | $14$ | $8$ | $8$ |

Kiểm tra giả thiết rằng chiều cao cây bông có phân phối chuẩn với mức ý nghĩa $\alpha = 5\%$.

> **Gợi ý:** Ước lượng $r = 2$ tham số $\overline{x} = 84{,}5$, $s \approx 16{,}9138$. Tất cả $7$ nhóm đều có $E_i \ge 5{,}575 > 5$, bậc tự do $\nu = 7 - 2 - 1 = 4$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, ước lượng tham số và kiểm tra điều kiện E ≥ 5:**

Đặt $H$: Chiều cao cây bông $X \sim N(\mu, \sigma^2)$; $K$: $X$ không có phân phối chuẩn ($\alpha = 0{,}05$).  
Lấy trung điểm các lớp $x_i \in \{54{,}5;\ 64{,}5;\ 74{,}5;\ 84{,}5;\ 94{,}5;\ 104{,}5;\ 114{,}5\}$ và biên liên tục tại $59{,}5;\ 69{,}5;\ 79{,}5;\ 89{,}5;\ 99{,}5;\ 109{,}5$ (mở rộng hai đầu về $\pm\infty$).  
Ước lượng $r = 2$ tham số ($n = 80$): $\hat{\mu} = \overline{x} = 84{,}5\text{ cm}$, $\hat{\sigma} = s \approx 16{,}9138\text{ cm}$.  
Tính xác suất $p_i$ và tần số kỳ vọng $E_i = 80\,p_i$:  
- $(-\infty;\ 59{,}5]$: $p_1 \approx 0{,}0697 \implies E_1 \approx 5{,}575$;  
- $(59{,}5;\ 69{,}5]$: $p_2 \approx 0{,}1179 \implies E_2 \approx 9{,}431$;  
- $(69{,}5;\ 79{,}5]$: $p_3 \approx 0{,}1962 \implies E_3 \approx 15{,}695$;  
- $(79{,}5;\ 89{,}5]$: $p_4 \approx 0{,}2325 \implies E_4 \approx 18{,}598$;  
- $(89{,}5;\ 99{,}5]$: $p_5 \approx 0{,}1962 \implies E_5 \approx 15{,}695$;  
- $(99{,}5;\ 109{,}5]$: $p_6 \approx 0{,}1179 \implies E_6 \approx 9{,}431$;  
- $(109{,}5;\ +\infty)$: $p_7 \approx 0{,}0697 \implies E_7 \approx 5{,}575$.  
Mọi $E_i \ge 5{,}575 > 5$ nên giữ nguyên $k = 7$ nhóm. Thống kê $\chi^2 = \sum_{i=1}^7 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.

- **Bước 2: Miền bác bỏ W:**

Bậc tự do $\nu = 7 - 2 - 1 = 4$. Tra Bảng 5: $\chi^2(4;\ 0{,}05) = 9{,}4877$.  
Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(5 - 5{,}575)^2}{5{,}575} + \frac{(12 - 9{,}431)^2}{9{,}431} + \frac{(15 - 15{,}695)^2}{15{,}695} + \frac{(18 - 18{,}598)^2}{18{,}598} + \frac{(14 - 15{,}695)^2}{15{,}695} + \frac{(8 - 9{,}431)^2}{9{,}431} + \frac{(8 - 5{,}575)^2}{5{,}575} \approx 2{,}2636.$$
Vì $\chi^2_{\text{qs}} = 2{,}2636 \le 9{,}4877$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**: chiều cao của cây bông có thể coi là tuân theo phân phối chuẩn ở mức $5\%$.

**Đáp số:** $\overline{x} = 84{,}5$, $s \approx 16{,}9138$, $\chi^2_{\text{qs}} \approx 2{,}2636 \le 9{,}4877$ ($\nu = 4$) $\implies$ Chấp nhận $H$ (phù hợp phân phối chuẩn).

#### Bài tập 30 – Chương 5 (tr. 349) — Kiểm định số viên thuốc lỗi theo phân phối nhị thức B(50; 0,05)

**Đề bài:**

Một công ty sản xuất thuốc theo dõi số viên thuốc lỗi trong các hộp $50$ viên trên $n = 100$ hộp:  

| Số viên lỗi $x_i$ | $0$ | $1$ | $2$ | $3$ | $4$ | $\ge 5$ |
| --- | --- | --- | --- | --- | --- | --- |
| Số hộp $n_i$ | $40$ | $35$ | $15$ | $6$ | $3$ | $1$ |

Kiểm tra xem số viên lỗi trong hộp có tuân theo phân phối nhị thức với xác suất lỗi $p = 0{,}05$ hay không, mức ý nghĩa $\alpha = 1\%$.

> **Gợi ý:** Tham số $p = 0{,}05$ đã cho ($r = 0$). Kiểm tra tất cả $E_i \ge 7{,}694 > 5$, nên giữ nguyên $k = 6$ nhóm, $\nu = 5$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, tính xác suất lý thuyết và kiểm tra E ≥ 5:**

Đặt $H$: Số viên thuốc lỗi trong hộp $X \sim B(50;\ 0{,}05)$; $K$: $X$ không tuân theo $B(50;\ 0{,}05)$ ($\alpha = 0{,}01$).  
Do $p = 0{,}05$ đã cho sẵn nên $r = 0$. Tính $p_i = C_{50}^i (0{,}05)^i (0{,}95)^{50-i}$ và $E_i = 100\,p_i$:  
- $x=0$: $p_0 \approx 0{,}0769 \implies E_0 \approx 7{,}694$;  
- $x=1$: $p_1 \approx 0{,}2025 \implies E_1 \approx 20{,}249$;  
- $x=2$: $p_2 \approx 0{,}2611 \implies E_2 \approx 26{,}110$;  
- $x=3$: $p_3 \approx 0{,}2199 \implies E_3 \approx 21{,}987$;  
- $x=4$: $p_4 \approx 0{,}1360 \implies E_4 \approx 13{,}598$;  
- $x \ge 5$: $p_{\ge 5} = 1 - \sum_{i=0}^4 p_i \approx 0{,}1036 \implies E_{\ge 5} \approx 10{,}362$.  
Mọi tần số lý thuyết $E_i \ge 7{,}694 > 5$ nên không cần gộp nhóm ($k = 6$). Thống kê $\chi^2 = \sum_{i=1}^6 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.

- **Bước 2: Miền bác bỏ W:**

Bậc tự do $\nu = 6 - 0 - 1 = 5$. Tra Bảng 5 với $\alpha = 0{,}01$: $\chi^2(5;\ 0{,}01) = 15{,}0863$.  
Miền bác bỏ: $W = \{\chi^2 > 15{,}0863\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(40 - 7{,}694)^2}{7{,}694} + \frac{(35 - 20{,}249)^2}{20{,}249} + \frac{(15 - 26{,}110)^2}{26{,}110} + \frac{(6 - 21{,}987)^2}{21{,}987} + \frac{(3 - 13{,}598)^2}{13{,}598} + \frac{(1 - 10{,}362)^2}{10{,}362} \approx 179{,}4516.$$
Vì $\chi^2_{\text{qs}} \approx 179{,}4516 > 15{,}0863$ ($\chi^2_{\text{qs}} \in W$) nên **bác bỏ $H$**. Số viên lỗi trong hộp không tuân theo phân phối nhị thức $B(50;\ 0{,}05)$ ở mức ý nghĩa $1\%$ (tỷ lệ lỗi thực tế thấp hơn $5\%$).

**Đáp số:** $\min E_i \approx 7{,}694 \ge 5$, $\nu = 5$, $\chi^2_{\text{qs}} \approx 179{,}4516 > 15{,}0863 \implies$ Bác bỏ $H$.

#### Bài tập 31 – Chương 5 (tr. 349) — Kiểm định nồng độ đường huyết theo phân phối chuẩn

**Đề bài:**

Một phòng xét nghiệm đo nồng độ đường huyết ($\text{mg/dL}$) của $n = 150$ bệnh nhân:  

| Khoảng $X_i$ ($\text{mg/dL}$) | $70\text{–}79$ | $80\text{–}89$ | $90\text{–}99$ | $100\text{–}109$ | $110\text{–}119$ | $120\text{–}129$ |
| --- | --- | --- | --- | --- | --- | --- |
| Số bệnh nhân $n_i$ | $10$ | $20$ | $35$ | $40$ | $25$ | $20$ |

Kiểm tra giả thiết nồng độ đường huyết có phân phối chuẩn với mức ý nghĩa $\alpha = 5\%$.

> **Gợi ý:** Ước lượng $\overline{x} \approx 101{,}8333$, $s \approx 14{,}1737$ ($r = 2$). Cả $6$ nhóm đều có $E_i \ge 8{,}632 > 5$, nên $\nu = 6 - 2 - 1 = 3$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, ước lượng tham số và kiểm tra điều kiện E ≥ 5:**

Đặt $H$: Nồng độ đường huyết $X \sim N(\mu, \sigma^2)$; $K$: $X$ không có phân phối chuẩn ($\alpha = 0{,}05$).  
Lấy trung điểm $x_i \in \{74{,}5;\ 84{,}5;\ 94{,}5;\ 104{,}5;\ 114{,}5;\ 124{,}5\}$ và biên liên tục tại $79{,}5;\ 89{,}5;\ 99{,}5;\ 109{,}5;\ 119{,}5$ (mở rộng hai đầu về $\pm\infty$).  
Ước lượng $r = 2$ tham số ($n = 150$): $\hat{\mu} = \overline{x} \approx 101{,}8333$, $\hat{\sigma} = s \approx 14{,}1737$.  
Tính xác suất $p_i$ và tần số kỳ vọng $E_i = 150\,p_i$:  
- $(-\infty;\ 79{,}5]$: $p_1 \approx 0{,}0575 \implies E_1 \approx 8{,}632$;  
- $(79{,}5;\ 89{,}5]$: $p_2 \approx 0{,}1346 \implies E_2 \approx 20{,}184$;  
- $(89{,}5;\ 99{,}5]$: $p_3 \approx 0{,}2425 \implies E_3 \approx 36{,}377$;  
- $(99{,}5;\ 109{,}5]$: $p_4 \approx 0{,}2711 \implies E_4 \approx 40{,}664$;  
- $(109{,}5;\ 119{,}5]$: $p_5 \approx 0{,}1880 \implies E_5 \approx 28{,}198$;  
- $(119{,}5;\ +\infty)$: $p_6 \approx 0{,}1063 \implies E_6 \approx 15{,}945$.  
Mọi $E_i \ge 8{,}632 > 5$, giữ nguyên $k = 6$ nhóm. Thống kê $\chi^2 = \sum_{i=1}^6 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.

- **Bước 2: Miền bác bỏ W:**

Bậc tự do $\nu = 6 - 2 - 1 = 3$. Tra Bảng 5: $\chi^2(3;\ 0{,}05) = 7{,}8147$.  
Miền bác bỏ: $W = \{\chi^2 > 7{,}8147\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(10 - 8{,}632)^2}{8{,}632} + \frac{(20 - 20{,}184)^2}{20{,}184} + \frac{(35 - 36{,}377)^2}{36{,}377} + \frac{(40 - 40{,}664)^2}{40{,}664} + \frac{(25 - 28{,}198)^2}{28{,}198} + \frac{(20 - 15{,}945)^2}{15{,}945} \approx 1{,}6750.$$
Vì $\chi^2_{\text{qs}} = 1{,}6750 \le 7{,}8147$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**: nồng độ đường huyết của bệnh nhân tuân theo phân phối chuẩn ở mức ý nghĩa $5\%$.

**Đáp số:** $\overline{x} \approx 101{,}8333$, $s \approx 14{,}1737$, $\chi^2_{\text{qs}} \approx 1{,}6750 \le 7{,}8147$ ($\nu = 3$) $\implies$ Chấp nhận $H$ (phù hợp phân phối chuẩn).

#### Bài tập 32 – Chương 5 (tr. 349) — Kiểm định số lần rút tiền ATM theo phân phối Poisson

**Đề bài:**

Một ngân hàng theo dõi số lần khách hàng rút tiền ATM trong một tuần qua $n = 200$ tuần:  

| Số lần rút $x_i$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $\ge 6$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Số tuần $n_i$ | $20$ | $45$ | $50$ | $40$ | $25$ | $15$ | $5$ |

Kiểm tra xem số lần rút tiền có tuân theo phân phối Poisson với mức ý nghĩa $\alpha = 5\%$.

> **Gợi ý:** Ước lượng $\hat{\lambda} = \overline{x} = 2{,}35$ ($r = 1$). Tất cả $E_i \ge 6{,}549 > 5$ nên giữ nguyên $k = 7$ nhóm, bậc tự do $\nu = 7 - 1 - 1 = 5$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, ước lượng λ̂ và kiểm tra điều kiện E ≥ 5:**

Đặt $H$: Số lần rút tiền ATM $X \sim P(\lambda)$; $K$: $X$ không tuân theo phân phối Poisson ($\alpha = 0{,}05$).  
Ước lượng $r = 1$ tham số (lấy đại diện $6$ cho nhóm $\ge 6$, tổng $n = 200$):  
$$\hat{\lambda} = \overline{x} = \frac{0(20)+1(45)+2(50)+3(40)+4(25)+5(15)+6(5)}{200} = \frac{470}{200} = 2{,}35.$$
Tính $p_i = \dfrac{e^{-2{,}35}(2{,}35)^i}{i!}$ và $E_i = 200\,p_i$ (với $p_{\ge 6} = 1 - \sum_{i=0}^5 p_i$):  
- $x=0$: $E_0 \approx 19{,}074$; $x=1$: $E_1 \approx 44{,}824$; $x=2$: $E_2 \approx 52{,}668$;  
- $x=3$: $E_3 \approx 41{,}256$; $x=4$: $E_4 \approx 24{,}238$; $x=5$: $E_5 \approx 11{,}392$; $x \ge 6$: $E_{\ge 6} \approx 6{,}549$.  
Mọi $E_i \ge 6{,}549 > 5$ nên không cần gộp nhóm ($k = 7$). Thống kê $\chi^2 = \sum_{i=1}^7 \dfrac{(n_i - E_i)^2}{E_i} \sim \chi^2(k - r - 1)$.

- **Bước 2: Miền bác bỏ W:**

Bậc tự do $\nu = 7 - 1 - 1 = 5$. Tra Bảng 5: $\chi^2(5;\ 0{,}05) = 11{,}0705$.  
Miền bác bỏ: $W = \{\chi^2 > 11{,}0705\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(20-19{,}074)^2}{19{,}074} + \frac{(45-44{,}824)^2}{44{,}824} + \frac{(50-52{,}668)^2}{52{,}668} + \frac{(40-41{,}256)^2}{41{,}256} + \frac{(25-24{,}238)^2}{24{,}238} + \frac{(15-11{,}392)^2}{11{,}392} + \frac{(5-6{,}549)^2}{6{,}549} \approx 1{,}7520.$$
Vì $\chi^2_{\text{qs}} = 1{,}7520 \le 11{,}0705$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**: số lần rút tiền ATM trong tuần phù hợp rất tốt với phân phối Poisson $P(2{,}35)$.

**Đáp số:** $\hat{\lambda} = 2{,}35$, $\min E_i \approx 6{,}549 \ge 5$, $\chi^2_{\text{qs}} \approx 1{,}7520 \le 11{,}0705$ ($\nu = 5$) $\implies$ Chấp nhận $H$.

#### Bài tập 67 – Chương 5 (tr. 375) — Kiểm định χ² năng suất lúa tuân theo phân phối chuẩn

**Đề bài:**

Kết quả năng suất lúa thử nghiệm trên $100$ lô đất được ghi nhận:  

| Năng suất ($x_i$, tấn/ha) | 8–9 | 9–10 | 10–11 | 11–12 | 12–13 | 13–14 | 14–15 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Số lô đất ($n_i$) | 8 | 15 | 21 | 23 | 16 | 9 | 8 |

Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem năng suất lúa $X$ có tuân theo phân phối chuẩn hay không.

> **Gợi ý:** Ước lượng $r = 2$ tham số $(\overline{x}, s)$ từ bảng mẫu ($n = 100$), tính $p_i = \Phi\left(\frac{b_i - \overline{x}}{s}\right) - \Phi\left(\frac{a_i - \overline{x}}{s}\right)$ (hai đầu mở $(-\infty; 9]$ và $(14; +\infty)$), kiểm tra $E_i \ge 5$, bậc tự do $k - 2 - 1 = 4$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, ước lượng tham số và tần số kỳ vọng:**

Đặt $H$: $X \sim N(\mu, \sigma^2)$; $K$: $X$ không có phân phối chuẩn ($\alpha = 0{,}05$).  
Từ các trung điểm $8{,}5;\ 9{,}5;\ \dots;\ 14{,}5$ ($n = 100$):
$$\overline{x} = 11{,}33, \qquad s^2 = \frac{1}{99}\sum_{i=1}^7 n_i(x_i - 11{,}33)^2 \approx 2{,}7688 \implies s \approx 1{,}6640.$$
Ước lượng $r = 2$ tham số ($\mu \approx 11{,}33$, $\sigma \approx 1{,}6640$). Tính $p_i = P(a_i < X \le b_i)$ với hai đầu mở $(-\infty; 9]$ và $(14; +\infty)$ theo Bảng 3, và $E_i = 100\,p_i$:  
- $(-\infty; 9]$: $p_1 = \Phi(-1{,}4002) = 0{,}0807 \implies E_1 = 8{,}0717$.  
- $(9; 10]$: $p_2 = 0{,}1313 \implies E_2 = 13{,}1343$.  
- $(10; 11]$: $p_3 = 0{,}2093 \implies E_3 = 20{,}9337$.  
- $(11; 12]$: $p_4 = 0{,}2350 \implies E_4 = 23{,}5001$.  
- $(12; 13]$: $p_5 = 0{,}1858 \implies E_5 = 18{,}5822$.  
- $(13; 14]$: $p_6 = 0{,}1035 \implies E_6 = 10{,}3489$.  
- $(14; +\infty)$: $p_7 = 0{,}0543 \implies E_7 = 5{,}4291$.  
Mọi $E_i \ge 5{,}4291 > 5$ nên không cần gộp nhóm ($k = 7$).

- **Bước 2: Miền bác bỏ W:**

Bậc tự do $\nu = k - r - 1 = 7 - 2 - 1 = 4$. Tra Bảng 5 với $\alpha = 0{,}05$: $\chi^2(4;\ 0{,}05) = 9{,}4877$.  
Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \sum_{i=1}^7 \frac{(n_i - E_i)^2}{E_i} = \frac{(8-8{,}0717)^2}{8{,}0717} + \frac{(15-13{,}1343)^2}{13{,}1343} + \dots + \frac{(8-5{,}4291)^2}{5{,}4291}$$
$$= 0{,}0006 + 0{,}2650 + 0{,}0002 + 0{,}0106 + 0{,}3589 + 0{,}1756 + 1{,}2174 \approx 2{,}0286.$$
Vì $\chi^2_{\text{qs}} = 2{,}0286 \le 9{,}4877$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**: năng suất lúa có thể coi là tuân theo phân phối chuẩn.

**Đáp số:** $\overline{x} = 11{,}33$, $s \approx 1{,}6640$; $\chi^2_{\text{qs}} \approx 2{,}0286 \le 9{,}4877 \implies$ Chấp nhận $H$ (tuân theo phân phối chuẩn).

#### Bài tập 68 – Chương 5 (tr. 375) — Kiểm định χ² phân phối nhị thức B(10; 0,3) (có gộp nhóm)

**Đề bài:**

Quan sát một đối tượng trong $100$ ngày, gọi $X$ là số lần xuất hiện trong một ngày:  

| Số lần/ngày ($x_i$) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Số ngày ($n_i$) | 3 | 12 | 19 | 29 | 21 | 6 | 9 | 0 | 0 | 1 | 0 |

Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem $X$ có tuân theo phân phối nhị thức $B(10;\ 0{,}3)$ hay không.

> **Gợi ý:** Tham số $n=10,\ p=0{,}3$ đã cho sẵn nên $r = 0$. Kiểm tra $E_i = 100\,P(X=i)$: cần gộp $\{0,1\}$ và gộp $\{5,6,7,8,9,10\}$ (vì nếu chỉ gộp $\{6,\dots,10\}$ thì $E_{\ge 6} \approx 4{,}735 < 5$!).

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, xác suất lý thuyết và gộp nhóm (Eᵢ ≥ 5):**

Đặt $H$: $X \sim B(10;\ 0{,}3)$; $K$: $X$ không tuân theo $B(10;\ 0{,}3)$ ($\alpha = 0{,}05$). Không có tham số phải ước lượng ($r = 0$).  
Tính $p_i = C_{10}^i (0{,}3)^i (0{,}7)^{10-i}$ và $E_i = 100\,p_i$:  
$E_0 = 2{,}8248;\ E_1 = 12{,}1061;\ E_2 = 23{,}3474;\ E_3 = 26{,}6828;\ E_4 = 20{,}0121;\ E_5 = 10{,}2919;\ E_6 = 3{,}6757;\ E_7 = 0{,}9002;\ E_8 = 0{,}1447;\ E_9 = 0{,}0138;\ E_{10} = 0{,}0006$.  
Vì $E_0 < 5$ và $E_{\ge 6} = 4{,}7349 < 5$, ta phải gộp $\{0, 1\}$ và gộp $\{5, 6, 7, 8, 9, 10\}$ thành nhóm $\ge 5$ để mọi $E_i \ge 5$ ($k = 5$ nhóm):  

| Nhóm | $\le 1$ | $2$ | $3$ | $4$ | $\ge 5$ |
| --- | --- | --- | --- | --- | --- |
| $n_i$ | 15 | 19 | 29 | 21 | 16 |
| $E_i$ | 14,9308 | 23,3474 | 26,6828 | 20,0121 | 15,0268 |

- **Bước 2: Miền bác bỏ W:**

Số nhóm sau gộp $k = 5$, $r = 0 \implies$ bậc tự do $\nu = 5 - 0 - 1 = 4$.  
Tra Bảng 5 với $\alpha = 0{,}05$: $\chi^2(4;\ 0{,}05) = 9{,}4877$. Miền bác bỏ: $W = \{\chi^2 > 9{,}4877\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$\chi^2_{\text{qs}} = \frac{(15-14{,}9308)^2}{14{,}9308} + \frac{(19-23{,}3474)^2}{23{,}3474} + \frac{(29-26{,}6828)^2}{26{,}6828} + \frac{(21-20{,}0121)^2}{20{,}0121} + \frac{(16-15{,}0268)^2}{15{,}0268}$$
$$= 0{,}0003 + 0{,}8095 + 0{,}2012 + 0{,}0488 + 0{,}0630 \approx 1{,}1229.$$
Vì $\chi^2_{\text{qs}} = 1{,}1229 \le 9{,}4877$ ($\chi^2_{\text{qs}} \notin W$) nên **chấp nhận $H$**: $X$ phù hợp với phân phối nhị thức $B(10;\ 0{,}3)$.

**Đáp số:** Sau gộp còn $k = 5$ nhóm ($\nu = 4$): $\chi^2_{\text{qs}} \approx 1{,}1229 \le 9{,}4877 \implies$ Chấp nhận $H$ ($X \sim B(10;\ 0{,}3)$).

#### Bài tập 69 – Chương 5 (tr. 375–376) — Kiểm định tỷ lệ gạo xuất khẩu 90% – 6% – 4%

**Đề bài:**

Theo tiêu chuẩn gạo xuất khẩu, tỷ lệ quy định là: Hạt nguyên $90\%$, Hạt vỡ $6\%$, Hạt tấm $4\%$. Kiểm tra $1000$ hạt gạo của một lô hàng thu được: $880$ hạt nguyên, $60$ hạt vỡ, $60$ hạt tấm. Với $\alpha = 5\%$, kiểm định xem lô gạo có tuân theo tỷ lệ chuẩn không.

> **Gợi ý:** Các tỷ lệ $p_1=0{,}90,\ p_2=0{,}06,\ p_3=0{,}04$ đã cho sẵn nên $r = 0$, bậc tự do $3 - 0 - 1 = 2$.

**Lời giải chi tiết:**

- **Bước 1 & 2: Tần số kỳ vọng & Miền bác bỏ:**

Đặt $H$: Lô gạo tuân theo tỷ lệ $0{,}90 : 0{,}06 : 0{,}04$; $K$: Không tuân theo.  
Tần số kỳ vọng ($n=1000$): $E_1 = 900$, $E_2 = 60$, $E_3 = 40$.  
Bậc tự do $\nu = 3 - 0 - 1 = 2 \implies \chi^2(2;\ 0{,}05) = 5{,}9915$.

- **Bước 3: Tính χ² và Kết luận:**

$$\chi^2_{\text{qs}} = \frac{(880 - 900)^2}{900} + \frac{(60 - 60)^2}{60} + \frac{(60 - 40)^2}{40} = \frac{400}{900} + 0 + \frac{400}{40} = 0{,}4444 + 10 = 10{,}4444.$$
Vì $10{,}4444 > 5{,}9915$ nên **bác bỏ $H$**: lô gạo không đạt tỷ lệ chuẩn xuất khẩu.

**Đáp số:** $\chi^2_{\text{qs}} \approx 10{,}4444 > 5{,}9915 \implies$ Bác bỏ $H$ (không tuân theo tỷ lệ chuẩn).

### Dạng 5.6: Bài toán so sánh 2 tổng thể (2 trung bình & 2 tỷ lệ) (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Có 2 mẫu độc lập từ 2 nhóm/nhà máy/phương pháp; hỏi điểm trung bình hoặc tỷ lệ của hai nhóm có khác nhau / nhóm nào cao hơn không.
- **Lưu ý bẫy hay sai:** ⚠️ Đảo dấu đối thuyết khi đặt nhóm 1 và nhóm 2: ví dụ hỏi 'phương pháp 2 có tăng điểm không' tức là μ_2 > μ_1 <=> μ_1 - μ_2 < 0 (phía TRÁI cho thống kê x̄ - ȳ!). | ⚠️ So sánh 2 tỷ lệ nhưng lại dùng f_1(1-f_1)/n_1 + f_2(1-f_2)/n_2 thay vì f(1-f)(1/n_1 + 1/n_2).

#### Bài tập 33 – Chương 5 (tr. 359) — So sánh năng suất hai giống lúa (mẫu nhỏ, hai phía)

**Đề bài:**

Giống lúa A gieo trên $n_1 = 10$ thửa ruộng có năng suất trung bình $\overline{x} = 58{,}2\text{ tạ/ha}$, độ lệch chuẩn $s_1 = 3{,}1$. Giống lúa B gieo trên $n_2 = 12$ thửa ruộng có năng suất trung bình $\overline{y} = 55{,}6\text{ tạ/ha}$, độ lệch chuẩn $s_2 = 2{,}5$. Giả sử năng suất có phân phối chuẩn (hai tổng thể có phương sai bằng nhau). Với $\alpha = 5\%$, kiểm định xem năng suất trung bình của hai giống có khác nhau không.

> **Gợi ý:** Mẫu nhỏ $n_1=10, n_2=12 < 30$, dùng phương sai gộp $s_p^2$ và thống kê Student $t(20)$ với $t(20;\ 0{,}025) = 2{,}086$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases}$ (kiểm định 2 phía, $\alpha = 0{,}05$).  
Với $\sigma_1^2 = \sigma_2^2$ chưa biết, tính phương sai gộp:  
$$s_p^2 = \frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2} = \frac{9\cdot (3{,}1)^2 + 11\cdot (2{,}5)^2}{10+12-2} = \frac{86{,}49 + 68{,}75}{20} = 7{,}7620 \implies s_p \approx 2{,}7860.$$
Chọn thống kê kiểm định $t = \dfrac{\overline{x} - \overline{y}}{s_p\sqrt{\frac{1}{n_1}+\frac{1}{n_2}}} \sim t(20)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 4 với $\nu = 20$ và $\alpha/2 = 0{,}025$: $t(20;\ 0{,}025) = 2{,}086$.  
Miền bác bỏ: $W = \{|t| > 2{,}086\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{58{,}2 - 55{,}6}{2{,}7860\sqrt{\frac{1}{10} + \frac{1}{12}}} = \frac{2{,}6}{2{,}7860 \cdot 0{,}4282} \approx 2{,}1795.$$
Vì $|t_{\text{qs}}| = 2{,}1795 > 2{,}086$ ($t_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**. (Ghi chú: nếu dùng Welch với $\nu \approx 17$, $t_{\text{qs}} \approx 2{,}1359 > t(17;\ 0{,}025) \approx 2{,}110$, cho cùng kết luận). Vậy ở mức $5\%$, năng suất trung bình hai giống lúa khác nhau có ý nghĩa thống kê.

**Đáp số:** $s_p \approx 2{,}7860$, $t_{\text{qs}} \approx 2{,}1795 > 2{,}086$ ($\nu = 20$) $\implies$ Bác bỏ $H$ (năng suất hai giống khác nhau).

#### Bài tập 34 – Chương 5 (tr. 358) — So sánh 2 phương pháp luyện tiếng Anh (mẫu lớn, 1 phía)

**Đề bài:**

Nhóm 1 ($n_1 = 30$) có điểm trung bình $\overline{x} = 78$, $s_1 = 10$. Nhóm 2 ($n_2 = 35$) có $\overline{y} = 83$, $s_2 = 9$. Với mức ý nghĩa $\alpha = 1\%$, kiểm định xem phương pháp $2$ có giúp tăng điểm trung bình không.

> **Gợi ý:** Phương pháp 2 tăng điểm $\iff \mu_2 > \mu_1 \iff \mu_1 < \mu_2$. Với thống kê $t = \overline{x}-\overline{y}$ thì đây là kiểm định phía trái ($t < -u_{0{,}01} = -2{,}33$).

**Lời giải chi tiết:**

- **Bước 1 & 2: Giả thuyết & Miền bác bỏ:**

Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 < \mu_2 \end{cases}$ ($\alpha = 0{,}01$). Do $n_1, n_2 \ge 30$, dùng $t \sim N(0,1)$.  
Miền bác bỏ $W = \{t < -u_{0{,}01} = -2{,}33\}$.

- **Bước 3: Tính toán & Kết luận:**

$$t_{\text{qs}} = \frac{78 - 83}{\sqrt{\frac{10^2}{30} + \frac{9^2}{35}}} = \frac{-5}{\sqrt{3{,}3333 + 2{,}3143}} = \frac{-5}{2{,}3765} \approx -2{,}1040.$$
Vì $t_{\text{qs}} = -2{,}1040 \ge -2{,}33$ nên **chấp nhận $H$**: ở mức ý nghĩa $1\%$, chưa đủ cơ sở kết luận phương pháp $2$ tăng điểm trung bình.

**Đáp số:** $t_{\text{qs}} \approx -2{,}1040 \ge -2{,}33 \implies$ Chấp nhận $H$ ở mức $\alpha = 1\%$.

#### Bài tập 35 – Chương 5 (tr. 360) — So sánh chi phí hai quy trình sản xuất (σ₁ = σ₂, 1 phía)

**Đề bài:**

Một công ty thay đổi quy trình sản xuất nhằm **giảm chi phí**. Mẫu $n_1 = 20$ sản phẩm theo quy trình cũ có chi phí trung bình $\overline{x} = 52{,}4$ nghìn đồng, $s_1 = 4{,}2$. Mẫu $n_2 = 25$ sản phẩm theo quy trình mới có $\overline{y} = 49{,}8$ nghìn đồng, $s_2 = 3{,}9$. Giả sử các tổng thể có phương sai bằng nhau. Với $\alpha = 5\%$, kiểm định xem quy trình mới có làm giảm chi phí trung bình không.

> **Gợi ý:** Quy trình mới giảm chi phí $\iff \mu_2 < \mu_1 \iff \mu_1 > \mu_2$ (kiểm định phía phải cho $\overline{x} - \overline{y}$). Bậc tự do gộp $\nu = 20 + 25 - 2 = 43$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Gọi $\mu_1,\ \mu_2$ lần lượt là chi phí trung bình của quy trình cũ và mới. Quy trình mới giảm chi phí tương ứng $\mu_1 > \mu_2$.  
Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 > \mu_2 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).  
Tính phương sai gộp ($\nu = 20 + 25 - 2 = 43$):  
$$s_p^2 = \frac{19\cdot (4{,}2)^2 + 24\cdot (3{,}9)^2}{43} = \frac{335{,}16 + 365{,}04}{43} \approx 16{,}2837 \implies s_p \approx 4{,}0353.$$
Thống kê kiểm định $t = \dfrac{\overline{x} - \overline{y}}{s_p\sqrt{\frac{1}{20}+\frac{1}{25}}} \sim t(43)$.

- **Bước 2: Miền bác bỏ W:**

Với $\nu = 43$ và $\alpha = 0{,}05$, giá trị tới hạn $t(43;\ 0{,}05) \approx 1{,}6811$ (tra Bảng 4 mốc gần nhất $\nu = 40$ cho $1{,}684$).  
Miền bác bỏ: $W = \{t > 1{,}6811\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{52{,}4 - 49{,}8}{4{,}0353\sqrt{\frac{1}{20}+\frac{1}{25}}} = \frac{2{,}6}{4{,}0353 \cdot 0{,}3} \approx 2{,}1477.$$
Vì $t_{\text{qs}} = 2{,}1477 > 1{,}6811$ (và $> 1{,}684$) nên **bác bỏ $H$, chấp nhận $K$**. Quy trình mới thực sự làm giảm chi phí trung bình ở mức ý nghĩa $5\%$.

**Đáp số:** $s_p \approx 4{,}0353$, $t_{\text{qs}} \approx 2{,}1477 > 1{,}6811$ ($\nu = 43$) $\implies$ Bác bỏ $H$ (quy trình mới giúp giảm chi phí).

#### Bài tập 36 – Chương 5 (tr. 359) — So sánh tuổi thọ pin 2 nhà máy (mẫu nhỏ, σ₁ ≠ σ₂ — Welch)

**Đề bài:**

Mẫu $16$ viên pin nhà máy A có $\overline{x} = 124$ giờ, $s_1 = 8$. Mẫu $25$ viên pin nhà máy B có $\overline{y} = 120$ giờ, $s_2 = 7$. Giả sử phương sai hai tổng thể không bằng nhau. Với $\alpha = 0{,}05$, kiểm định xem hai nhà máy có cùng chất lượng không.

> **Gợi ý:** Kiểm định Welch 2 phía: tính bậc tự do xấp xỉ $\nu \approx 29$ rồi tra $t(29;\ 0{,}025) = 2{,}045$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết & Bậc tự do Welch:**

Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases}$ ($\alpha = 0{,}05$).  
Tính $v_1 = \dfrac{s_1^2}{n_1} = \dfrac{64}{16} = 4$, $v_2 = \dfrac{s_2^2}{n_2} = \dfrac{49}{25} = 1{,}96$.  
Bậc tự do Welch: $\nu = \dfrac{(4 + 1{,}96)^2}{\frac{4^2}{15} + \frac{1{,}96^2}{24}} = \dfrac{35{,}5216}{1{,}0667 + 0{,}1601} \approx 28{,}96 \approx 29$.  
Tra Bảng 4: $t(29;\ 0{,}025) = 2{,}045$.

- **Bước 2: Thống kê & Kết luận:**

$$t_{\text{qs}} = \frac{124 - 120}{\sqrt{4 + 1{,}96}} = \frac{4}{\sqrt{5{,}96}} \approx 1{,}6385.$$
Vì $|t_{\text{qs}}| = 1{,}6385 \le 2{,}045$ nên **chấp nhận $H$**: hai nhà máy có chất lượng (tuổi thọ trung bình) như nhau ở mức $5\%$.

**Đáp số:** $t_{\text{qs}} \approx 1{,}6385 \le 2{,}045$ ($\nu\approx 29$) $\implies$ Chấp nhận $H$.

#### Bài tập 37 – Chương 5 (tr. 360) — So sánh năng suất lúa bón 50 và 100 đơn vị đạm (số liệu thô, 1 phía)

**Đề bài:**

Ghi lại năng suất lúa ($\text{tạ/ha}$) của hai nhóm ruộng được bón $50$ và $100$ đơn vị đạm:  
- Bón $50$ đơn vị ($n_1 = 7$): $47{,}2;\ 43{,}1;\ 35{,}7;\ 47{,}0;\ 45{,}7;\ 42{,}6;\ 42{,}3$.  
- Bón $100$ đơn vị ($n_2 = 11$): $47{,}9;\ 48{,}9;\ 43{,}5;\ 53{,}1;\ 50{,}8;\ 46{,}1;\ 41{,}1;\ 43{,}0;\ 41{,}0;\ 48{,}5;\ 47{,}7$.  
Với $\alpha = 5\%$, kiểm định xem bón $100$ đơn vị đạm có cho năng suất cao hơn bón $50$ đơn vị không.

> **Gợi ý:** Gọi $\mu_1$ là bón $50$ đạm, $\mu_2$ là bón $100$ đạm $\implies K: \mu_1 < \mu_2$ (phía trái). Vì $s_1 \approx 3{,}9563$ và $s_2 \approx 3{,}9501$ gần bằng nhau, dùng phương sai gộp $\nu = 16$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đặc trưng mẫu và thống kê kiểm định:**

Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 < \mu_2 \end{cases}$ (kiểm định phía trái, $\alpha = 0{,}05$), với $\mu_1,\ \mu_2$ lần lượt là năng suất trung bình khi bón $50$ và $100$ đơn vị đạm.  
Tính từ hai mẫu:  
- Nhóm $50$ đạm ($n_1 = 7$): $\overline{x} \approx 43{,}3714$, $s_1 \approx 3{,}9563$.  
- Nhóm $100$ đạm ($n_2 = 11$): $\overline{y} \approx 46{,}5091$, $s_2 \approx 3{,}9501$.  
Do $s_1 \approx s_2$, giả sử phương sai bằng nhau và tính phương sai gộp ($\nu = 7 + 11 - 2 = 16$):  
$$s_p^2 = \frac{6\cdot (3{,}9563)^2 + 10\cdot (3{,}9501)^2}{16} \approx 15{,}6215 \implies s_p \approx 3{,}9524.$$
Thống kê kiểm định $t = \dfrac{\overline{x} - \overline{y}}{s_p\sqrt{\frac{1}{7}+\frac{1}{11}}} \sim t(16)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 4 với $\nu = 16$ và $\alpha = 0{,}05$: $t(16;\ 0{,}05) = 1{,}746$.  
Miền bác bỏ phía trái: $W = \{t < -1{,}746\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{43{,}3714 - 46{,}5091}{3{,}9524\sqrt{\frac{1}{7}+\frac{1}{11}}} = \frac{-3{,}1377}{1{,}9110} \approx -1{,}6419.$$
Vì $t_{\text{qs}} = -1{,}6419 \ge -1{,}746$ ($t_{\text{qs}} \notin W$) nên **chấp nhận $H$**. Với mức ý nghĩa $5\%$, chưa đủ cơ sở kết luận bón $100$ đơn vị đạm cho năng suất cao hơn bón $50$ đơn vị.

**Đáp số:** $\overline{x} \approx 43{,}3714$, $\overline{y} \approx 46{,}5091$, $t_{\text{qs}} \approx -1{,}6419 \ge -1{,}746$ ($\nu = 16$) $\implies$ Chấp nhận $H$.

#### Bài tập 38 – Chương 5 (tr. 360) — So sánh thời gian giảm đau của hai loại thuốc A và B (σ₁ = σ₂, 1 phía)

**Đề bài:**

Hai loại thuốc giảm đau A và B được thử nghiệm trên hai nhóm bệnh nhân. Nhóm dùng A ($n_1 = 15$) có thời gian giảm đau trung bình $\overline{x} = 18{,}5$ phút, $s_1 = 4{,}1$. Nhóm dùng B ($n_2 = 20$) có $\overline{y} = 16{,}2$ phút, $s_2 = 3{,}8$. Giả sử hai tổng thể có phương sai bằng nhau. Với $\alpha = 0{,}05$, kiểm định xem thuốc B có **tác dụng nhanh hơn** A không.

> **Gợi ý:** Thuốc B tác dụng nhanh hơn $\iff$ thời gian giảm đau của B nhỏ hơn A ($\mu_2 < \mu_1 \iff \mu_1 > \mu_2$, kiểm định phía phải cho $\overline{x} - \overline{y}$). Bậc tự do $\nu = 33$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Thuốc B nhanh hơn nghĩa là thời gian giảm đau trung bình $\mu_2 < \mu_1 \iff \mu_1 > \mu_2$.  
Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 > \mu_2 \end{cases}$ (kiểm định phía phải, $\alpha = 0{,}05$).  
Tính phương sai gộp ($\nu = 15 + 20 - 2 = 33$):  
$$s_p^2 = \frac{14\cdot (4{,}1)^2 + 19\cdot (3{,}8)^2}{33} = \frac{235{,}34 + 274{,}36}{33} \approx 15{,}4455 \implies s_p \approx 3{,}9301.$$
Thống kê kiểm định $t = \dfrac{\overline{x} - \overline{y}}{s_p\sqrt{\frac{1}{15}+\frac{1}{20}}} \sim t(33)$.

- **Bước 2: Miền bác bỏ W:**

Với $\nu = 33$ và $\alpha = 0{,}05$, giá trị tới hạn chính xác là $t(33;\ 0{,}05) \approx 1{,}6924$ (tra Bảng 4 mốc $\nu = 30$ gần nhất là $1{,}697$).  
Miền bác bỏ: $W = \{t > 1{,}6924\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{18{,}5 - 16{,}2}{3{,}9301\sqrt{\frac{1}{15}+\frac{1}{20}}} = \frac{2{,}3}{1{,}3424} \approx 1{,}7134.$$
Vì $t_{\text{qs}} = 1{,}7134 > 1{,}6924$ (và $> 1{,}697$) nên **bác bỏ $H$, chấp nhận $K$**. Ở mức ý nghĩa $5\%$, thuốc B thực sự có tác dụng giảm đau nhanh hơn thuốc A.

**Đáp số:** $s_p \approx 3{,}9301$, $t_{\text{qs}} \approx 1{,}7134 > 1{,}6924$ ($\nu = 33$) $\implies$ Bác bỏ $H$ (thuốc B nhanh hơn thuốc A).

#### Bài tập 39 – Chương 5 (tr. 360) — So sánh kích thước linh kiện hai dây chuyền (σ₁ ≠ σ₂ — Welch, α = 1%)

**Đề bài:**

Lấy ngẫu nhiên $n_1 = 10$ sản phẩm ở dây chuyền I có $\overline{x} = 12{,}3$, $s_1 = 0{,}6$. Lấy $n_2 = 12$ sản phẩm ở dây chuyền II có $\overline{y} = 12{,}6$, $s_2 = 0{,}4$. Giả sử hai tổng thể có phương sai **không bằng nhau**. Với $\alpha = 1\%$, kiểm định xem có sự khác biệt đáng kể giữa hai dây chuyền hay không.

> **Gợi ý:** Phương sai không bằng nhau với mẫu nhỏ $\implies$ kiểm định Welch 2 phía: tính bậc tự do xấp xỉ $\nu \approx 15{,}20 \approx 15$, tra $t(15;\ 0{,}005) = 2{,}947$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và bậc tự do Welch:**

Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases}$ (kiểm định 2 phía, $\alpha = 0{,}01$).  
Vì $\sigma_1^2 \neq \sigma_2^2$, dùng thống kê Welch:  
$$t = \frac{\overline{x} - \overline{y}}{\sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}} \sim t(\nu).$$
Tính $v_1 = \dfrac{0{,}6^2}{10} = 0{,}036$, $v_2 = \dfrac{0{,}4^2}{12} \approx 0{,}01333$.  
Bậc tự do Welch:  
$$\nu = \frac{(0{,}036 + 0{,}01333)^2}{\frac{0{,}036^2}{9} + \frac{0{,}01333^2}{11}} = \frac{0{,}0024338}{0{,}000144 + 0{,}00001616} \approx 15{,}1958 \approx 15.$$

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 4 với $\nu = 15$ và $\alpha/2 = 0{,}005$: $t(15;\ 0{,}005) = 2{,}947$.  
Miền bác bỏ: $W = \{|t| > 2{,}947\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{12{,}3 - 12{,}6}{\sqrt{0{,}036 + 0{,}01333}} = \frac{-0{,}3}{\sqrt{0{,}04933}} \approx -1{,}3507.$$
Vì $|t_{\text{qs}}| = 1{,}3507 \le 2{,}947$ ($t_{\text{qs}} \notin W$) nên **chấp nhận $H$**: chưa có sự khác biệt đáng kể giữa hai dây chuyền ở mức ý nghĩa $1\%$.

**Đáp số:** $\nu \approx 15$, $t_{\text{qs}} \approx -1{,}3507$, $|t_{\text{qs}}| \le 2{,}947 \implies$ Chấp nhận $H$ (chưa có khác biệt đáng kể).

#### Bài tập 40 – Chương 5 (tr. 360) — So sánh hai phương pháp dạy Toán lớp 11A và 11B (σ₁ = σ₂, 1 phía)

**Đề bài:**

Hai phương pháp dạy Toán khác nhau áp dụng cho hai lớp: Lớp 11A (PP 1) có $\overline{x} = 6{,}8$, $s_1 = 1{,}1$, $n_1 = 30$; Lớp 11B (PP 2) có $\overline{y} = 7{,}4$, $s_2 = 0{,}9$, $n_2 = 28$. Giả sử hai tổng thể có phương sai bằng nhau. Với $\alpha = 0{,}05$, kiểm định xem phương pháp $2$ có hiệu quả hơn phương pháp $1$ không.

> **Gợi ý:** Phương pháp $2$ hiệu quả hơn $\iff \mu_2 > \mu_1 \iff \mu_1 < \mu_2$ (kiểm định phía trái cho $\overline{x} - \overline{y}$). Vì $n_2 = 28 < 30$ và $\sigma_1 = \sigma_2$, dùng Student gộp $\nu = 56$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Gọi $\mu_1,\ \mu_2$ là điểm trung bình của PP 1 (11A) và PP 2 (11B). Phương pháp $2$ hiệu quả hơn ứng với $\mu_1 < \mu_2$.  
Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 < \mu_2 \end{cases}$ (kiểm định phía trái, $\alpha = 0{,}05$).  
Vì $n_2 = 28 < 30$ và $\sigma_1 = \sigma_2$, tính phương sai gộp ($\nu = 30 + 28 - 2 = 56$):  
$$s_p^2 = \frac{29\cdot (1{,}1)^2 + 27\cdot (0{,}9)^2}{56} = \frac{35{,}09 + 21{,}87}{56} \approx 1{,}0171 \implies s_p \approx 1{,}0085.$$
Thống kê kiểm định $t = \dfrac{\overline{x} - \overline{y}}{s_p\sqrt{\frac{1}{30}+\frac{1}{28}}} \sim t(56)$.

- **Bước 2: Miền bác bỏ W:**

Với $\nu = 56$ và $\alpha = 0{,}05$, giá trị tới hạn $t(56;\ 0{,}05) \approx 1{,}6725$ (tra Bảng 4 mốc $\nu = 60$ gần nhất là $1{,}671$).  
Miền bác bỏ phía trái: $W = \{t < -1{,}6725\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{6{,}8 - 7{,}4}{1{,}0085\sqrt{\frac{1}{30}+\frac{1}{28}}} = \frac{-0{,}6}{0{,}2650} \approx -2{,}2640.$$
Vì $t_{\text{qs}} = -2{,}2640 < -1{,}6725$ (và $< -1{,}671$) nên **bác bỏ $H$, chấp nhận $K$**. Ở mức ý nghĩa $5\%$, phương pháp dạy Toán $2$ thực sự hiệu quả hơn phương pháp $1$.

**Đáp số:** $s_p \approx 1{,}0085$, $t_{\text{qs}} \approx -2{,}2640 < -1{,}6725$ ($\nu = 56$) $\implies$ Bác bỏ $H$ (phương pháp 2 hiệu quả hơn).

#### Bài tập 41 – Chương 5 (tr. 360) — So sánh năng suất trung bình hai khu vực (mẫu nhỏ)

**Đề bài:**

Trong hai khu vực sản xuất, năng suất được ghi lại như sau:  
- Khu vực $1$: $\overline{x} = 42{,}5$, $s_1 = 3{,}0$, $n_1 = 10$.  
- Khu vực $2$: $\overline{y} = 44{,}1$, $s_2 = 2{,}8$, $n_2 = 9$.  
Giả sử các mẫu độc lập và có phân phối chuẩn. Với mức ý nghĩa $\alpha = 0{,}05$, hãy kiểm định giả thuyết rằng năng suất trung bình của hai khu vực là như nhau.

> **Gợi ý:** Hai mẫu nhỏ ($n_1 = 10 < 30$, $n_2 = 9 < 30$) và độ lệch chuẩn mẫu $s_1 = 3{,}0$, $s_2 = 2{,}8$ xấp xỉ nhau $\implies$ dùng kiểm định Student với phương sai gộp $s_p^2$ và bậc tự do $\nu = n_1 + n_2 - 2 = 17$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Gọi $\mu_1, \mu_2$ lần lượt là năng suất trung bình của khu vực $1$ và khu vực $2$. Đặt cặp giả thuyết kiểm định hai phía:
$$\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases} \qquad (\alpha = 0{,}05).$$
Do $n_1, n_2 < 30$ và $s_1 \approx s_2$ (giả thiết $\sigma_1^2 = \sigma_2^2$), ta dùng thống kê Student:
$$t = \frac{\overline{x} - \overline{y}}{s_p \sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} \sim t(n_1 + n_2 - 2), \qquad s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}.$$

- **Bước 2: Miền bác bỏ W:**

Bậc tự do $\nu = 10 + 9 - 2 = 17$. Tra Bảng 4 (đuôi phải) với $\alpha/2 = 0{,}025$:
$$t(17;\ 0{,}025) = 2{,}110.$$
Miền bác bỏ: $W = \{|t| > 2{,}110\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

Tính phương sai gộp và độ lệch chuẩn gộp:
$$s_p^2 = \frac{9 \cdot 3{,}0^2 + 8 \cdot 2{,}8^2}{17} = \frac{81 + 62{,}72}{17} = \frac{143{,}72}{17} \approx 8{,}4541 \implies s_p \approx 2{,}9076.$$
Giá trị thống kê quan sát:
$$t_{\text{qs}} = \frac{42{,}5 - 44{,}1}{2{,}9076 \sqrt{\dfrac{1}{10} + \dfrac{1}{9}}} = \frac{-1{,}6}{2{,}9076 \cdot 0{,}4595} \approx -1{,}1977.$$
(Ghi chú: nếu dùng kiểm định Welch khi $\sigma_1 \neq \sigma_2$ thì $\nu \approx 17$, $t_{\text{qs}} \approx -1{,}2023$, cho cùng kết quả.)  
Vì $|t_{\text{qs}}| = 1{,}1977 \le 2{,}110$ ($t_{\text{qs}} \notin W$) nên **chấp nhận $H$**. Với mức ý nghĩa $5\%$, năng suất trung bình của hai khu vực có thể xem là như nhau.

**Đáp số:** $t_{\text{qs}} \approx -1{,}1977$, $|t_{\text{qs}}| \le 2{,}110 \implies$ Chấp nhận $H$ (năng suất trung bình hai khu vực như nhau).

#### Bài tập 51 – Chương 5 (tr. 371) — So sánh tỷ lệ sinh viên nữ ở hai trường Sư phạm (2 phía)

**Đề bài:**

Điều tra $n_1 = 120$ sinh viên trường Sư phạm Ngoại ngữ thấy có $k_1 = 71$ sinh viên nữ. Điều tra $n_2 = 110$ sinh viên trường Sư phạm Kỹ thuật thấy có $k_2 = 28$ sinh viên nữ. Với mức ý nghĩa $\alpha = 5\%$, hãy kiểm định xem tỷ lệ sinh viên nữ ở hai trường có thể xem là như nhau hay không.

> **Gợi ý:** So sánh 2 tỷ lệ (2 phía): tính tỷ lệ gộp $f = \frac{71+28}{120+110} = \frac{99}{230}$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Gọi $p_1, p_2$ lần lượt là tỷ lệ sinh viên nữ ở hai trường. Đặt ($\alpha = 0{,}05$):
$$\begin{cases} H: p_1 = p_2 \\ K: p_1 \neq p_2 \end{cases}$$
Tính tần suất mẫu và tần suất gộp:
$$f_1 = \frac{71}{120} \approx 0{,}5917, \qquad f_2 = \frac{28}{110} \approx 0{,}2545, \qquad f = \frac{71 + 28}{120 + 110} = \frac{99}{230} \approx 0{,}4304.$$
Thống kê kiểm định:
$$t = \frac{f_1 - f_2}{\sqrt{f(1 - f)\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}} \sim N(0, 1).$$

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 3 cho kiểm định 2 phía với $\alpha = 0{,}05$: $u_{0{,}025} = 1{,}96$.  
Miền bác bỏ: $W = \{|t| > 1{,}96\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{0{,}5917 - 0{,}2545}{\sqrt{0{,}4304(1 - 0{,}4304)\left(\dfrac{1}{120} + \dfrac{1}{110}\right)}} = \frac{0{,}3371}{0{,}0654} \approx 5{,}1580.$$
Vì $|t_{\text{qs}}| = 5{,}1580 > 1{,}96$ ($t_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**. Tỷ lệ sinh viên nữ ở hai trường không thể xem là như nhau (trường SP Ngoại ngữ cao hơn rõ rệt).

**Đáp số:** $t_{\text{qs}} \approx 5{,}1580 > 1{,}96 \implies$ Bác bỏ $H$, tỷ lệ sinh viên nữ ở hai trường khác nhau.

#### Bài tập 52 – Chương 5 (tr. 371) — So sánh tỷ lệ sản phẩm hỏng giữa ca ngày và ca đêm

**Đề bài:**

Kiểm tra $230$ sản phẩm của ca ngày phát hiện $4$ sản phẩm hỏng. Kiểm tra $160$ sản phẩm của ca đêm phát hiện $3$ sản phẩm hỏng. Với mức ý nghĩa $\alpha = 1\%$, hãy kiểm định xem tỷ lệ sản phẩm hỏng có phụ thuộc vào ca sản xuất (ngày hay đêm) hay không.

> **Gợi ý:** So sánh 2 tỷ lệ (2 phía) ở mức $\alpha = 1\%$ ($u_{0{,}005} = 2{,}58$).

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Gọi $p_1, p_2$ lần lượt là tỷ lệ sản phẩm hỏng ở ca ngày và ca đêm. Tỷ lệ hỏng không phụ thuộc vào ca sản xuất nghĩa là $p_1 = p_2$. Đặt ($\alpha = 0{,}01$):
$$\begin{cases} H: p_1 = p_2 \\ K: p_1 \neq p_2 \end{cases}$$
Tính các tần suất:
$$f_1 = \frac{4}{230} \approx 0{,}0174, \qquad f_2 = \frac{3}{160} = 0{,}01875, \qquad f = \frac{4 + 3}{230 + 160} = \frac{7}{390} \approx 0{,}0179.$$
Thống kê kiểm định: $t = \dfrac{f_1 - f_2}{\sqrt{f(1 - f)\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}}$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 3 cho kiểm định 2 phía với $\alpha = 0{,}01$: $u_{0{,}005} = 2{,}58$.  
Miền bác bỏ: $W = \{|t| > 2{,}58\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{0{,}01739 - 0{,}01875}{\sqrt{0{,}01795 \cdot 0{,}98205 \left(\dfrac{1}{230} + \dfrac{1}{160}\right)}} = \frac{-0{,}00136}{0{,}01367} \approx -0{,}0994.$$
(Lưu ý: vì số phế phẩm ít nên kỳ vọng ô hỏng hơi nhỏ; kiểm định chính xác Fisher cũng cho $p\text{-value} = 1{,}000 > 0{,}01$.)  
Vì $|t_{\text{qs}}| = 0{,}0994 \le 2{,}58$ ($t_{\text{qs}} \notin W$) nên **chấp nhận $H$**: chưa có bằng chứng cho thấy tỷ lệ sản phẩm hỏng phụ thuộc vào ca sản xuất.

**Đáp số:** $t_{\text{qs}} \approx -0{,}0994$, $|t_{\text{qs}}| \le 2{,}58 \implies$ Chấp nhận $H$ (tỷ lệ hỏng không phụ thuộc ca sản xuất).

#### Bài tập 53 – Chương 5 (tr. 371–372) — So sánh trọng lượng trái cây ở hai nông trường (mẫu lớn)

**Đề bài:**

Tại nông trường I, cân thử $n_1 = 100$ trái cây thu được:  

| Trọng lượng (g) | 35–55 | 55–75 | 75–95 | 95–115 | 115–135 | 135–155 | 155–175 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Số trái ($n_{1i}$) | 3 | 10 | 25 | 35 | 20 | 6 | 1 |

Tại nông trường II, cân thử $n_2 = 361$ trái cây thu được:  

| Trọng lượng (g) | 45–50 | 50–55 | 55–60 | 60–65 | 65–70 | 70–75 | 75–80 | 80–85 | 85–90 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Số trái ($n_{2i}$) | 2 | 11 | 25 | 74 | 187 | 43 | 16 | 2 | 1 |

Với mức ý nghĩa $\alpha = 1\%$, kiểm định xem trọng lượng trung bình của trái cây ở hai nông trường có thể xem là bằng nhau hay không.

> **Gợi ý:** Hai mẫu lớn ($n_1 = 100 \ge 30$, $n_2 = 361 \ge 30$) $\implies$ tính $\overline{x}_1, s_1^2$ và $\overline{x}_2, s_2^2$ từ hai bảng rồi dùng thống kê chuẩn tắc $N(0,1)$.

**Lời giải chi tiết:**

- **Bước 1: Đặc trưng hai mẫu, giả thuyết và thống kê:**

Tính từ bảng số liệu:  
- Nông trường I ($n_1 = 100$, trung điểm $45, 65, 85, 105, 125, 145, 165$):
$$\overline{x}_1 = \frac{10\,120}{100} = 101{,}2\text{ g}, \qquad s_1^2 = 571{,}2727 \implies s_1 \approx 23{,}9013\text{ g}.$$
- Nông trường II ($n_2 = 361$, trung điểm $47{,}5;\ 52{,}5;\ \dots;\ 87{,}5$):
$$\overline{x}_2 = \frac{23\,967{,}5}{361} \approx 66{,}3920\text{ g}, \qquad s_2^2 \approx 29{,}7411 \implies s_2 \approx 5{,}4535\text{ g}.$$
Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases}$ ($\alpha = 0{,}01$). Do $n_1, n_2 \ge 30$, dùng thống kê $t = \dfrac{\overline{x}_1 - \overline{x}_2}{\sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}} \sim N(0, 1)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 3 cho kiểm định 2 phía với $\alpha = 0{,}01$: $u_{0{,}005} = 2{,}58$.  
Miền bác bỏ: $W = \{|t| > 2{,}58\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{101{,}2 - 66{,}3920}{\sqrt{\dfrac{571{,}2727}{100} + \dfrac{29{,}7411}{361}}} = \frac{34{,}8080}{\sqrt{5{,}7127 + 0{,}0824}} = \frac{34{,}8080}{2{,}4073} \approx 14{,}4593.$$
Vì $|t_{\text{qs}}| = 14{,}4593 > 2{,}58$ ($t_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**: trọng lượng trung bình của trái cây ở hai nông trường khác nhau rất rõ rệt.

**Đáp số:** $\overline{x}_1 = 101{,}2$, $\overline{x}_2 \approx 66{,}3920$; $t_{\text{qs}} \approx 14{,}4593 > 2{,}58 \implies$ Bác bỏ $H$ (không bằng nhau).

#### Bài tập 54 – Chương 5 (tr. 372) — So sánh đường kính trục máy từ hai máy tiện (mẫu nhỏ)

**Đề bài:**

Đo đường kính (mm) của $20$ trục máy do máy tiện thứ nhất sản xuất thu được:  
$250,\ 249,\ 251,\ 253,\ 248,\ 250,\ 250,\ 252,\ 257,\ 245,\ 247,\ 249,\ 249,\ 250,\ 280,\ 250,\ 247,\ 253,\ 256,\ 248$.  
Giả sử đường kính các trục máy có phân phối chuẩn. Đối với máy tiện thứ hai, đo $22$ trục máy và tính được $\overline{y} = 249{,}8$, $s_2^2 = 56{,}2$. Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem đường kính trung bình của hai máy có giống nhau không.

> **Gợi ý:** Từ $20$ số liệu của máy 1 tính $\overline{x} = 251{,}7$ và $s_1^2 \approx 52{,}8526$ (gần với $s_2^2 = 56{,}2$) $\implies$ dùng Student với phương sai gộp và bậc tự do $\nu = 20 + 22 - 2 = 40$.

**Lời giải chi tiết:**

- **Bước 1: Tính đặc trưng máy 1, đặt giả thuyết và thống kê:**

Từ $n_1 = 20$ số liệu của máy tiện thứ nhất:
$$\sum_{i=1}^{20} x_i = 5\,034 \implies \overline{x} = \frac{5\,034}{20} = 251{,}7\text{ mm},$$
$$s_1^2 = \frac{1}{19}\sum_{i=1}^{20}(x_i - 251{,}7)^2 = \frac{1\,004{,}2}{19} \approx 52{,}8526 \implies s_1 \approx 7{,}2700\text{ mm}.$$
Đặt $\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases}$ (2 phía, $\alpha = 0{,}05$).  
Do $n_1 = 20, n_2 = 22$ và $s_1^2 \approx 52{,}85$ rất gần $s_2^2 = 56{,}2$ (giả thiết $\sigma_1^2 = \sigma_2^2$), dùng thống kê Student với phương sai gộp $s_p^2$ và $\nu = 20 + 22 - 2 = 40$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 4 với $\nu = 40$, $\alpha/2 = 0{,}025$: $t(40;\ 0{,}025) = 2{,}021$.  
Miền bác bỏ: $W = \{|t| > 2{,}021\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$s_p^2 = \frac{19 \cdot 52{,}8526 + 21 \cdot 56{,}2}{40} = \frac{1\,004{,}2 + 1\,180{,}2}{40} = \frac{2\,184{,}4}{40} = 54{,}61 \implies s_p \approx 7{,}3899.$$
$$t_{\text{qs}} = \frac{251{,}7 - 249{,}8}{7{,}3899\sqrt{\dfrac{1}{20} + \dfrac{1}{22}}} = \frac{1{,}9}{7{,}3899 \cdot 0{,}3090} \approx 0{,}8322.$$
(Nếu dùng Welch: $\nu \approx 40$, $t_{\text{qs}} \approx 0{,}8334$, kết quả như nhau.)  
Vì $|t_{\text{qs}}| = 0{,}8322 \le 2{,}021$ ($t_{\text{qs}} \notin W$) nên **chấp nhận $H$**: đường kính trung bình của trục máy do hai máy sản xuất có thể xem là giống nhau.

**Đáp số:** $\overline{x} = 251{,}7$, $s_1^2 \approx 52{,}8526$; $t_{\text{qs}} \approx 0{,}8322 \le 2{,}021 \implies$ Chấp nhận $H$.

#### Bài tập 55 – Chương 5 (tr. 372) — So sánh trọng lượng hai giống vịt (mẫu lớn, α = 10%)

**Đề bài:**

Hai giống vịt được nuôi trong $4$ tháng. Lấy mẫu $n_1 = 50$ ở giống thứ nhất thu được $\overline{x}_1 = 1{,}9\text{ kg}$ và $s_1^2 = 1$. Lấy mẫu $n_2 = 80$ ở giống thứ hai thu được $\overline{x}_2 = 2{,}0\text{ kg}$ và $s_2^2 = 0{,}8$. Với mức ý nghĩa $\alpha = 10\%$, kiểm định xem hai giống vịt này có cùng trọng lượng trung bình hay không.

> **Gợi ý:** Hai mẫu lớn ($n_1 = 50 \ge 30$, $n_2 = 80 \ge 30$), kiểm định 2 phía ở $\alpha = 10\% \implies u_{0{,}05} = 1{,}645$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Đặt cặp giả thuyết kiểm định hai phía ($\alpha = 0{,}10$):
$$\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 \neq \mu_2 \end{cases}$$
Do $n_1 = 50 \ge 30$ và $n_2 = 80 \ge 30$, dùng thống kê chuẩn tắc:
$$t = \frac{\overline{x}_1 - \overline{x}_2}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}} \sim N(0, 1).$$

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 3 với $\alpha/2 = 0{,}05$: $u_{0{,}05} = 1{,}645$.  
Miền bác bỏ: $W = \{|t| > 1{,}645\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{1{,}9 - 2{,}0}{\sqrt{\dfrac{1}{50} + \dfrac{0{,}8}{80}}} = \frac{-0{,}1}{\sqrt{0{,}02 + 0{,}01}} = \frac{-0{,}1}{\sqrt{0{,}03}} \approx -0{,}5774.$$
Vì $|t_{\text{qs}}| = 0{,}5774 \le 1{,}645$ ($t_{\text{qs}} \notin W$) nên **chấp nhận $H$**. Ở mức ý nghĩa $10\%$, hai giống vịt có thể xem là có cùng trọng lượng trung bình.

**Đáp số:** $t_{\text{qs}} \approx -0{,}5774$, $|t_{\text{qs}}| \le 1{,}645 \implies$ Chấp nhận $H$ (hai giống vịt có cùng trọng lượng trung bình).

#### Bài tập 56 – Chương 5 (tr. 372) — So sánh doanh số đại lý có và không có khuyến mãi (σ₁ = σ₂)

**Đề bài:**

Chọn ngẫu nhiên $20$ đại lý có áp dụng khuyến mãi thu được số lượng bán trung bình mỗi ngày là $\overline{x}_1 = 140$ sản phẩm, độ lệch chuẩn mẫu $s_1 = 12$. Tại $22$ đại lý không khuyến mãi thu được $\overline{x}_2 = 120$ và $s_2 = 10$. Giả sử lượng hàng bán ra có phân phối chuẩn và hai mẫu có phương sai bằng nhau. Với mức ý nghĩa $\alpha = 5\%$, hãy kiểm định xem khuyến mãi có làm **tăng** số lượng hàng bán ra hay không.

> **Gợi ý:** Mẫu nhỏ, phương sai bằng nhau $\implies$ dùng Student $t(20+22-2) = t(40)$ với phương sai gộp $s_p^2$, kiểm định 1 phía phải $K: \mu_1 > \mu_2$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Gọi $\mu_1, \mu_2$ lần lượt là lượng bán trung bình ở nhóm có và không có khuyến mãi. Đặt kiểm định phía phải ($\alpha = 0{,}05$):
$$\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 > \mu_2 \end{cases}$$
Do $\sigma_1^2 = \sigma_2^2$, dùng thống kê Student $t = \dfrac{\overline{x}_1 - \overline{x}_2}{s_p\sqrt{\frac{1}{n_1} + \frac{1}{n_2}}} \sim t(n_1 + n_2 - 2) = t(40)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 4 với $\nu = 40$, phía phải $\alpha = 0{,}05$: $t(40;\ 0{,}05) = 1{,}684$.  
Miền bác bỏ: $W = \{t > 1{,}684\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$s_p^2 = \frac{19 \cdot 12^2 + 21 \cdot 10^2}{40} = \frac{2\,736 + 2\,100}{40} = 120{,}9 \implies s_p \approx 10{,}9955.$$
$$t_{\text{qs}} = \frac{140 - 120}{10{,}9955 \sqrt{\dfrac{1}{20} + \dfrac{1}{22}}} = \frac{20}{10{,}9955 \cdot 0{,}3090} \approx 5{,}8873.$$
Vì $t_{\text{qs}} = 5{,}8873 > 1{,}684$ ($t_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**. Hình thức khuyến mãi thực sự làm tăng số lượng hàng bán ra.

**Đáp số:** $s_p^2 = 120{,}9$, $t_{\text{qs}} \approx 5{,}8873 > 1{,}684 \implies$ Bác bỏ $H$, khuyến mãi làm tăng doanh số.

#### Bài tập 57 – Chương 5 (tr. 372–373) — So sánh lượng hàng bán giữa bao bì cũ và bao bì mới (α = 1%)

**Đề bài:**

Một công ty kiểm tra hiệu quả của việc thay đổi kiểu đóng gói sản phẩm với hai mẫu độc lập:  
- Mẫu $1$: $n_1 = 35$ đại lý bán gói cũ có $\overline{x}_1 = 560$ (gói/tháng), $s_1 = 20$.  
- Mẫu $2$: $n_2 = 35$ đại lý bán gói mới có $\overline{x}_2 = 580$ (gói/tháng), $s_2 = 30$.  
Với mức ý nghĩa $\alpha = 1\%$, đánh giá xem việc thay đổi kiểu đóng gói có thực sự làm **tăng** số lượng hàng bán ra hay không.

> **Gợi ý:** Gói mới tăng doanh số $\iff \mu_2 > \mu_1 \iff \mu_1 < \mu_2$. Với $t = \overline{x}_1 - \overline{x}_2$ đây là kiểm định 1 phía trái ($-u_{0{,}01} = -2{,}33$).

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Gọi $\mu_1, \mu_2$ lần lượt là lượng bán trung bình của gói cũ và gói mới. Đặt ($\alpha = 0{,}01$):
$$\begin{cases} H: \mu_1 = \mu_2 \\ K: \mu_1 < \mu_2 \end{cases}$$
Vì $n_1 = n_2 = 35 \ge 30$, dùng thống kê $t = \dfrac{\overline{x}_1 - \overline{x}_2}{\sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}} \sim N(0, 1)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 3 cho kiểm định phía trái với $\alpha = 0{,}01$: $-u_{0{,}01} = -2{,}33$.  
Miền bác bỏ: $W = \{t < -2{,}33\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{560 - 580}{\sqrt{\dfrac{20^2}{35} + \dfrac{30^2}{35}}} = \frac{-20}{\sqrt{\dfrac{1\,300}{35}}} = \frac{-20}{6{,}0945} \approx -3{,}2817.$$
Vì $t_{\text{qs}} = -3{,}2817 < -2{,}33$ ($t_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**. Việc thay đổi kiểu đóng gói thực sự làm tăng lượng hàng bán ra.

**Đáp số:** $t_{\text{qs}} \approx -3{,}2817 < -2{,}33 \implies$ Bác bỏ $H$, đóng gói mới làm tăng doanh số.

#### Bài tập 58 – Chương 5 (tr. 369) — So sánh hai tỷ lệ nảy mầm (2 phía)

**Đề bài:**

Gieo $200$ hạt giống loại I có $150$ hạt nảy mầm; gieo $300$ hạt giống loại II có $210$ hạt nảy mầm. Với $\alpha = 0{,}05$, kiểm định xem tỷ lệ nảy mầm của hai giống cây có như nhau không.

> **Gợi ý:** Tính tỷ lệ gộp $f = \frac{150+210}{200+300} = 0{,}72$.

**Lời giải chi tiết:**

- **Bước 1 & 2: Giả thuyết & Tỷ lệ gộp:**

Đặt $\begin{cases} H: p_1 = p_2 \\ K: p_1 \neq p_2 \end{cases}$ ($\alpha = 0{,}05 \implies u_{0{,}025} = 1{,}96$).  
Ta có $f_1 = \dfrac{150}{200} = 0{,}75$, $f_2 = \dfrac{210}{300} = 0{,}70$, tỷ lệ gộp $f = \dfrac{150+210}{200+300} = \dfrac{360}{500} = 0{,}72$.

- **Bước 3: Tính t & Kết luận:**

$$t_{\text{qs}} = \frac{0{,}75 - 0{,}70}{\sqrt{0{,}72 \cdot 0{,}28\left(\frac{1}{200}+\frac{1}{300}\right)}} = \frac{0{,}05}{\sqrt{0{,}2016 \cdot \frac{5}{600}}} = \frac{0{,}05}{0{,}040988} \approx 1{,}2199.$$
Vì $|t_{\text{qs}}| = 1{,}2199 \le 1{,}96$ nên **chấp nhận $H$**: tỷ lệ nảy mầm của hai giống cây không khác biệt có ý nghĩa thống kê.

**Đáp số:** $t_{\text{qs}} \approx 1{,}2199 \le 1{,}96 \implies$ Chấp nhận $H$ (tỷ lệ nảy mầm như nhau).

#### Bài tập 59 – Chương 5 (tr. 373) — So sánh tỷ lệ hộ sử dụng vốn hiệu quả ở hai huyện (1 phía phải)

**Đề bài:**

Lấy số liệu thực tế từ các hộ gia đình vay vốn của Ngân hàng Nông nghiệp tại hai huyện:  
- Huyện A: $n_1 = 2000$ hộ vay, có $k_1 = 1692$ hộ sử dụng vốn hiệu quả.  
- Huyện B: $n_2 = 1000$ hộ vay, có $k_2 = 810$ hộ sử dụng vốn hiệu quả.  
Với mức ý nghĩa $\alpha = 5\%$, kiểm định xem tỷ lệ hộ sử dụng vốn hiệu quả ở huyện A có **cao hơn** huyện B hay không.

> **Gợi ý:** Kiểm định phía phải $K: p_1 > p_2$ với $u_{0{,}05} = 1{,}645$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Gọi $p_1, p_2$ lần lượt là tỷ lệ sử dụng vốn hiệu quả ở huyện A và huyện B. Đặt ($\alpha = 0{,}05$):
$$\begin{cases} H: p_1 = p_2 \\ K: p_1 > p_2 \end{cases}$$
Tính tần suất mẫu và tần suất gộp:
$$f_1 = \frac{1\,692}{2\,000} = 0{,}846, \qquad f_2 = \frac{810}{1\,000} = 0{,}810, \qquad f = \frac{1\,692 + 810}{2\,000 + 1\,000} = \frac{2\,502}{3\,000} = 0{,}834.$$
Thống kê $t = \dfrac{f_1 - f_2}{\sqrt{f(1-f)\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}} \sim N(0, 1)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 3 cho kiểm định phía phải mức $\alpha = 0{,}05$: $u_{0{,}05} = 1{,}645$.  
Miền bác bỏ: $W = \{t > 1{,}645\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{0{,}846 - 0{,}810}{\sqrt{0{,}834 \cdot 0{,}166 \left(\dfrac{1}{2\,000} + \dfrac{1}{1\,000}\right)}} = \frac{0{,}036}{0{,}01441} \approx 2{,}4982.$$
Vì $t_{\text{qs}} = 2{,}4982 > 1{,}645$ ($t_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**. Tỷ lệ hộ sử dụng vốn hiệu quả ở huyện A cao hơn huyện B.

**Đáp số:** $t_{\text{qs}} \approx 2{,}4982 > 1{,}645 \implies$ Bác bỏ $H$, tỷ lệ ở huyện A cao hơn huyện B.

#### Bài tập 60 – Chương 5 (tr. 373) — So sánh tỷ lệ phế phẩm giữa hai dây chuyền (α = 0,08)

**Đề bài:**

Kiểm tra ngẫu nhiên hai dây chuyền sản xuất:  
- Dây chuyền $1$: $n_1 = 200$ sản phẩm, có $k_1 = 15$ phế phẩm.  
- Dây chuyền $2$: $n_2 = 300$ sản phẩm, có $k_2 = 21$ phế phẩm.  
Kiểm định xem dây chuyền nào làm việc tốt hơn (tức có tỷ lệ phế phẩm thấp hơn) với mức ý nghĩa $\alpha = 0{,}08$.

> **Gợi ý:** Ta có $f_1 = 0{,}075 > f_2 = 0{,}070$, nên kiểm định phía phải $K: p_1 > p_2$ (dây chuyền 2 tốt hơn). Tra Bảng 3 tìm $u_{0{,}08}$ sao cho $\Phi(u) = 0{,}92 \implies u_{0{,}08} \approx 1{,}4051$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Tính tần suất phế phẩm mẫu:
$$f_1 = \frac{15}{200} = 0{,}075, \qquad f_2 = \frac{21}{300} = 0{,}070, \qquad f = \frac{15 + 21}{200 + 300} = \frac{36}{500} = 0{,}072.$$
Vì $f_1 > f_2$, ta kiểm định xem dây chuyền $2$ có tỷ lệ phế phẩm thấp hơn không ($\alpha = 0{,}08$):
$$\begin{cases} H: p_1 = p_2 \\ K: p_1 > p_2 \end{cases}$$
Thống kê $t = \dfrac{f_1 - f_2}{\sqrt{f(1-f)\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}} \sim N(0, 1)$.

- **Bước 2: Miền bác bỏ W:**

Với $\alpha = 0{,}08$, tra Bảng 3 tại $\Phi(u) = 1 - 0{,}08 = 0{,}92$ (ta có $\Phi(1{,}40) = 0{,}9192$, $\Phi(1{,}41) = 0{,}9207$): $u_{0{,}08} \approx 1{,}4051$.  
Miền bác bỏ: $W = \{t > 1{,}4051\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{0{,}075 - 0{,}070}{\sqrt{0{,}072 \cdot 0{,}928 \left(\dfrac{1}{200} + \dfrac{1}{300}\right)}} = \frac{0{,}005}{0{,}02359} \approx 0{,}2119.$$
Vì $t_{\text{qs}} = 0{,}2119 \le 1{,}4051$ ($t_{\text{qs}} \notin W$) nên **chấp nhận $H$**. Chưa đủ cơ sở kết luận dây chuyền nào làm việc tốt hơn; chất lượng hai dây chuyền có thể xem là như nhau.

**Đáp số:** $t_{\text{qs}} \approx 0{,}2119 \le 1{,}4051 \implies$ Chấp nhận $H$ (hai dây chuyền có chất lượng như nhau).

#### Bài tập 61 – Chương 5 (tr. 373) — So sánh tỷ lệ nảy mầm giữa hai phương pháp gieo hạt

**Đề bài:**

Có hai phương pháp gieo hạt cho cùng một loại giống:  
- Phương pháp A: gieo $n_1 = 125$ hạt, có $k_1 = 90$ hạt nảy mầm.  
- Phương pháp B: gieo $n_2 = 100$ hạt, có $k_2 = 85$ hạt nảy mầm.  
Kiểm định sơ bộ xem phương pháp gieo nào cho tỷ lệ nảy mầm cao hơn với mức ý nghĩa $\alpha = 0{,}05$.

> **Gợi ý:** Vì $f_A = 0{,}72 < f_B = 0{,}85$, kiểm định một phía trái $K: p_A < p_B$ (phương pháp B tốt hơn) với ngưỡng $-u_{0{,}05} = -1{,}645$.

**Lời giải chi tiết:**

- **Bước 1: Giả thuyết, đối thuyết và thống kê kiểm định:**

Tính tần suất mẫu và tần suất gộp:
$$f_A = \frac{90}{125} = 0{,}72, \qquad f_B = \frac{85}{100} = 0{,}85, \qquad f = \frac{90 + 85}{125 + 100} = \frac{175}{225} = \frac{7}{9} \approx 0{,}7778.$$
Vì $f_A < f_B$, ta kiểm định xem phương pháp B có tỷ lệ nảy mầm cao hơn không ($\alpha = 0{,}05$):
$$\begin{cases} H: p_A = p_B \\ K: p_A < p_B \end{cases}$$
Thống kê $t = \dfrac{f_A - f_B}{\sqrt{f(1-f)\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}} \sim N(0, 1)$.

- **Bước 2: Miền bác bỏ W:**

Tra Bảng 3 cho kiểm định phía trái với $\alpha = 0{,}05$: $-u_{0{,}05} = -1{,}645$.  
Miền bác bỏ: $W = \{t < -1{,}645\}$.

- **Bước 3: Tính giá trị quan sát và kết luận:**

$$t_{\text{qs}} = \frac{0{,}72 - 0{,}85}{\sqrt{0{,}7778 \cdot 0{,}2222 \left(\dfrac{1}{125} + \dfrac{1}{100}\right)}} = \frac{-0{,}13}{0{,}05578} \approx -2{,}3307.$$
Vì $t_{\text{qs}} = -2{,}3307 < -1{,}645$ ($t_{\text{qs}} \in W$) nên **bác bỏ $H$, chấp nhận $K$**. Với mức ý nghĩa $5\%$, phương pháp gieo B cho tỷ lệ nảy mầm cao hơn phương pháp A.

**Đáp số:** $t_{\text{qs}} \approx -2{,}3307 < -1{,}645 \implies$ Bác bỏ $H$, phương pháp B cho tỷ lệ nảy mầm cao hơn.

#### Bài tập 62 – Chương 5 (tr. 373–374) — Kiểm định tỷ lệ nam/nữ và tỷ lệ bệnh phổi ở công nhân ngành than

**Đề bài:**

Kiểm tra ngẫu nhiên $1000$ công nhân ngành than, gồm $550$ công nhân nam và $450$ công nhân nữ. Ghi nhận số người mắc bệnh phổi:  
- Nam: $30$ người mắc bệnh phổi.  
- Nữ: $24$ người mắc bệnh phổi.  
Với mức ý nghĩa $\alpha = 5\%$, hãy kiểm định:  
1. Tỉ lệ công nhân nam và nữ trong ngành than có như nhau hay không?  
2. Tỉ lệ công nhân mắc bệnh phổi ở nam có cao hơn ở nữ hay không?

> **Gợi ý:** Ý (1) kiểm định 1 tỷ lệ nam $H: p_{\text{nam}} = 0{,}5$ vs $K: p_{\text{nam}} \neq 0{,}5$ (2 phía); Ý (2) so sánh 2 tỷ lệ $H: p_1 = p_2$ vs $K: p_1 > p_2$ (1 phía phải).

**Lời giải chi tiết:**

- **Ý 1) Kiểm định tỉ lệ công nhân nam và nữ có như nhau (p₀ = 0,5):**

Tỉ lệ nam và nữ bằng nhau tương đương với $p_{\text{nam}} = 0{,}5$.  
**Bước 1:** Đặt $\begin{cases} H: p_{\text{nam}} = 0{,}5 \\ K: p_{\text{nam}} \neq 0{,}5 \end{cases}$ ($\alpha = 0{,}05$). Với $n = 1000$, $f = \dfrac{550}{1000} = 0{,}55$. Thống kê $t = \dfrac{f - 0{,}5}{\sqrt{0{,}5\cdot 0{,}5 / n}} \sim N(0,1)$.  
**Bước 2:** $u_{0{,}025} = 1{,}96 \implies W = \{|t| > 1{,}96\}$.  
**Bước 3:**
$$t_{\text{qs}} = \frac{0{,}55 - 0{,}5}{\sqrt{\dfrac{0{,}5 \cdot 0{,}5}{1\,000}}} = \frac{0{,}05}{0{,}01581} \approx 3{,}1623.$$
Vì $|t_{\text{qs}}| = 3{,}1623 > 1{,}96$ nên **bác bỏ $H$**: tỉ lệ công nhân nam và nữ trong ngành than không như nhau (nam nhiều hơn).

- **Ý 2) So sánh tỉ lệ bệnh phổi ở nam (p₁) và nữ (p₂):**

**Bước 1:** Đặt $\begin{cases} H: p_1 = p_2 \\ K: p_1 > p_2 \end{cases}$ (1 phía phải, $\alpha = 0{,}05$).  
Có $f_1 = \dfrac{30}{550} \approx 0{,}0545$, $f_2 = \dfrac{24}{450} \approx 0{,}0533$, $f = \dfrac{30+24}{1000} = 0{,}054$. Thống kê $t = \dfrac{f_1 - f_2}{\sqrt{f(1-f)(\frac{1}{550}+\frac{1}{450})}}$.  
**Bước 2:** $u_{0{,}05} = 1{,}645 \implies W = \{t > 1{,}645\}$.  
**Bước 3:**
$$t_{\text{qs}} = \frac{0{,}05455 - 0{,}05333}{\sqrt{0{,}054 \cdot 0{,}946 \left(\dfrac{1}{550} + \dfrac{1}{450}\right)}} = \frac{0{,}00121}{0{,}01437} \approx 0{,}0844.$$
Vì $t_{\text{qs}} = 0{,}0844 \le 1{,}645$ nên **chấp nhận $H$**: chưa đủ cơ sở cho rằng tỉ lệ mắc bệnh phổi ở nam cao hơn ở nữ.

**Đáp số:** 1) $t_{\text{qs}} \approx 3{,}1623 > 1{,}96 \implies$ Tỉ lệ nam và nữ không như nhau; 2) $t_{\text{qs}} \approx 0{,}0844 \le 1{,}645 \implies$ Chưa đủ cơ sở cho rằng nam mắc bệnh phổi cao hơn nữ.

---

## Chương 6. Tương quan và hồi quy tuyến tính
*Phạm vi giáo trình: Trang 377–387 (PDF 380–390)*

### Dạng 6.1: Tính hệ số tương quan mẫu r (dữ liệu đơn) (⭐ Cần chú ý)

- **Dấu hiệu nhận biết:** Cho bảng n cặp giá trị (x_i, y_i); yêu cầu tính r và lập đường hồi quy cơ bản.
- **Lưu ý bẫy hay sai:** Làm tròn x̄, ȳ quá sớm trước khi tính a và b gây sai số tích lũy lớn.

#### Bài tập 3 – Chương 6 (tr. 385) — Điểm Toán và Vật lý của 9 học sinh

**Đề bài:**

Kiểm tra Toán ($X$) và Vật lý ($Y$) ở $n = 9$ học sinh:  

| Toán $X$ | 7 | 6 | 7 | 10 | 4 | 5 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Vật lý $Y$ | 6 | 7 | 7 | 9 | 5 | 3 | 8 | 9 | 7 |

1. Tính hệ số tương quan mẫu $r$ giữa $X$ và $Y$.  
2. Xác định phương trình hồi quy tuyến tính thực nghiệm của $Y$ theo $X$.

> **Gợi ý:** Tính $5$ tổng với $n = 9$: $\sum x = 63$, $\sum y = 61$.

**Lời giải chi tiết:**

- **1. Tính các tổng trung gian và hệ số tương quan r:**

Với $n = 9$:  
$\sum x_i = 63 \implies \overline{x} = 7$;   $\sum y_i = 61 \implies \overline{y} = \dfrac{61}{9} \approx 6{,}7778$.  
$\sum x_i^2 = 469$,   $\sum y_i^2 = 443$,   $\sum x_i y_i = 449$.  
- $\hat{s}_x^2 = \dfrac{469}{9} - 7^2 = \dfrac{28}{9} \approx 3{,}1111$;   $\hat{s}_y^2 = \dfrac{443}{9} - \left(\dfrac{61}{9}\right)^2 = \dfrac{266}{81} \approx 3{,}2840$.  
- $\overline{xy} - \overline{x}\,\overline{y} = \dfrac{449}{9} - 7\cdot\dfrac{61}{9} = \dfrac{22}{9} \approx 2{,}4444$.  
$$r = \frac{22/9}{\sqrt{(28/9)\cdot(266/81)}} = \frac{22}{\sqrt{28\cdot 266/9}} \approx 0{,}7648.$$
Điểm Toán và Vật lý có tương quan thuận khá chặt ($r \approx 0{,}765$).

- **2. Phương trình hồi quy tuyến tính Y theo X:**

$$a = \frac{22/9}{28/9} = \frac{22}{28} = \frac{11}{14} \approx 0{,}7857$$
$$b = \frac{61}{9} - \frac{11}{14}\cdot 7 = \frac{61}{9} - \frac{11}{2} = \frac{23}{18} \approx 1{,}2778.$$
Phương trình hồi quy: $\hat{y} = 0{,}7857x + 1{,}2778$.

**Đáp số:** 1) $r \approx 0{,}7648$;   2) $\hat{y} = 0{,}7857x + 1{,}2778$.

### Dạng 6.2: Lập phương trình hồi quy tuyến tính & Dự báo (thuận và ngược) (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Yêu cầu tìm r, phương trình hồi quy ŷ = ax + b, và dự báo Y khi biết X (hoặc dự báo ngược X khi biết Y).
- **Lưu ý bẫy hay sai:** ⚠️ Giải ngược x = (y_0 - b)/a từ ŷ = ax + b không tối thiểu hóa sai số theo X! Trong bài toán dự báo ngược (Bài tập 4), nên trình bày chuẩn x̂ = a'y + b'.

#### Bài tập 1 – Chương 6 (tr. 384, có gợi ý) — Lượng thuốc giảm đau và Thời gian tác dụng

**Đề bài:**

Thí nghiệm về lượng thuốc giảm đau $X$ (mg) và thời gian tác dụng $Y$ (giờ):  

| $X$ (mg) | 2 | 4 | 6 | 8 | 10 |
| --- | --- | --- | --- | --- | --- |
| $Y$ (giờ) | 9 | 8 | 6 | 5 | 3 |

1. Tính hệ số tương quan mẫu $r$.  
2. Tìm phương trình hồi quy của $Y$ theo $X$.  
3. Nếu tiêm $7\text{ mg}$ thuốc, dự đoán thời gian tác dụng.

> **Gợi ý:** Chú ý quan hệ nghịch biến ($r < 0$, $a < 0$).

**Lời giải chi tiết:**

- **1. Bảng tính tổng & Hệ số tương quan r:**

Với $n = 5$: $\sum x_i = 30 \implies \overline{x} = 6$; $\sum y_i = 31 \implies \overline{y} = 6{,}2$.  
$\sum x_i^2 = 220$, $\sum y_i^2 = 215$, $\sum x_i y_i = 156$.  
$$r = \frac{5(156) - 30\cdot 31}{\sqrt{[5(220)-30^2][5(215)-31^2]}} = \frac{-150}{\sqrt{200 \cdot 114}} \approx -0{,}9934.$$

- **2. Phương trình hồi quy & 3. Dự báo tại X = 7 mg:**

$$a = \frac{5(156) - 30\cdot 31}{5(220) - 30^2} = \frac{-150}{200} = -0{,}75, \qquad b = 6{,}2 - (-0{,}75)\cdot 6 = 10{,}7.$$
Phương trình hồi quy: $\hat{y} = -0{,}75x + 10{,}7$.  
Với $X = 7\text{ mg}$: $\hat{y}(7) = -0{,}75(7) + 10{,}7 = 5{,}45$ giờ.

**Đáp số:** 1) $r \approx -0{,}9934$;   2) $\hat{y} = -0{,}75x + 10{,}7$;   3) $\approx 5{,}45$ giờ.

#### Bài tập 2 – Chương 6 (tr. 384–385) — Nuôi cấy nấm men (Dự báo tại X = 10 giờ)

**Đề bài:**

Ghi lại số lượng khuẩn lạc $Y$ (nghìn) sau $X$ giờ nuôi cấy:  

| $X$ (giờ) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $Y$ (nghìn) | 28 | 31 | 35 | 40 | 47 | 53 | 59 | 65 | 72 |

1. Tính $r$.   2. Tìm phương trình hồi quy của $Y$ theo $X$.   3. Dự báo số khuẩn lạc sau $X = 10$ giờ.

> **Gợi ý:** Với $n = 9$: $\sum x_i = 36$, $\sum y_i = 430$, $\sum x_i^2 = 204$, $\sum x_i y_i = 2059$.

**Lời giải chi tiết:**

- **1. Hệ số tương quan r:**

$\overline{x} = \dfrac{36}{9} = 4$, $\overline{y} = \dfrac{430}{9} \approx 47{,}7778$; $\sum x_i^2 = 204$, $\sum y_i^2 = 22\,478$, $\sum x_i y_i = 2\,059$.  
$$r = \frac{9(2059) - 36\cdot 430}{\sqrt{[9(204)-36^2][9(22478)-430^2]}} = \frac{3051}{\sqrt{540 \cdot 17402}} \approx 0{,}9953.$$

- **2. Hồi quy Y theo X & 3. Dự báo tại X = 10:**

$$a = \frac{3051}{540} = 5{,}65, \qquad b = \frac{430}{9} - 5{,}65\cdot 4 \approx 25{,}1778.$$
Phương trình: $\hat{y} = 5{,}65x + 25{,}1778$.  
Tại $X = 10$ giờ: $\hat{y}(10) = 5{,}65(10) + 25{,}1778 \approx 81{,}68$ (nghìn khuẩn lạc).

**Đáp số:** 1) $r \approx 0{,}9953$;   2) $\hat{y} = 5{,}65x + 25{,}1778$;   3) $\approx 81{,}68$ nghìn khuẩn lạc.

#### Bài tập 4 – Chương 6 (tr. 385) — Giá trị nông sản và Đầu tư giao thông (Dự báo ngược từ Y sang X)

**Đề bài:**

Thống kê trong $6$ năm về tổng giá trị hàng nông sản ($X$, tỉ đồng) và đầu tư xây dựng đường giao thông ($Y$, tỉ đồng):  

| $X$ (tỉ đồng) | 60 | 45 | 75 | 90 | 80 | 70 |
| --- | --- | --- | --- | --- | --- | --- |
| $Y$ (tỉ đồng) | 7 | 5 | 8 | 11 | 9 | 10 |

1. Tính $r$.   2. Tìm phương trình hồi quy của $Y$ theo $X$.  
3. Nếu đầu tư đường là $Y = 8{,}6$ tỉ đồng, hãy dự đoán tổng giá trị nông sản $X$ bằng mô hình hồi quy phù hợp.

> **Gợi ý:** Dự báo ngược từ $Y$ sang $X$ dùng đường hồi quy tuyến tính của $X$ theo $Y$: $\hat{x} = a'y + b'$.

**Lời giải chi tiết:**

- **1. Tính các tổng & r:**

Với $n = 6$: $\sum x_i = 420 \implies \overline{x} = 70$; $\sum y_i = 50 \implies \overline{y} = \dfrac{25}{3} \approx 8{,}3333$.  
$\sum x_i^2 = 30\,650$, $\sum y_i^2 = 440$, $\sum x_i y_i = 3\,655$.  
$$r = \frac{6(3655)-420\cdot 50}{\sqrt{[6(30650)-420^2][6(440)-50^2]}} = \frac{930}{\sqrt{7500 \cdot 140}} \approx 0{,}9076.$$

- **2. Phương trình hồi quy Y theo X:**

$$a = \frac{930}{7500} = 0{,}124, \qquad b = \frac{25}{3} - 0{,}124\cdot 70 \approx -0{,}3467.$$
Vậy $\hat{y} = 0{,}124x - 0{,}3467$.

- **3. Dự báo ngược từ Y = 8,6 sang X (Hồi quy X theo Y):**

Để dự báo $X$ khi biết $Y$, ta lập phương trình hồi quy của $X$ theo $Y$ ($\hat{x} = a'y + b'$):  
$$a' = \frac{6(3655)-420\cdot 50}{6(440)-50^2} = \frac{930}{140} = \frac{93}{14} \approx 6{,}6429, \qquad b' = 70 - \frac{93}{14}\cdot\frac{25}{3} \approx 14{,}6429.$$
Thay $Y = 8{,}6$: $\hat{x} = 6{,}6429(8{,}6) + 14{,}6429 \approx 71{,}77$ tỉ đồng.  
*(Ghi chú đối chiếu: nếu giải ngược $8{,}6 = 0{,}124x - 0{,}3467$ cho $x \approx 72{,}15$ tỉ đồng; nhưng chuẩn thống kê là dùng hồi quy $X$ theo $Y$.)*

**Đáp số:** 1) $r \approx 0{,}9076$;   2) $\hat{y} = 0{,}124x - 0{,}3467$;   3) $\hat{x} \approx 71{,}77$ tỉ đồng.

#### Bài tập 5 – Chương 6 (tr. 385–386) — Chi phí chăm sóc khách hàng và Doanh thu (6 tháng)

**Đề bài:**

Bảng số liệu thu được của một công ty về chi phí dành cho hoạt động chăm sóc khách hàng $X$ và doanh thu $Y$ trong $6$ tháng (đơn vị: triệu đồng):  

| $X$ (Chăm sóc KH, triệu) | 8 | 9 | 7 | 10 | 9 | 11 |
| --- | --- | --- | --- | --- | --- | --- |
| $Y$ (Doanh thu, triệu) | 600 | 700 | 500 | 900 | 800 | 1100 |

1. Tính hệ số tương quan mẫu $r$ giữa $X$ và $Y$.  
2. Xác định phương trình hồi quy tuyến tính thực nghiệm của $Y$ theo $X$.  
3. Nếu chi phí chăm sóc khách hàng của một tháng là $X = 10{,}5$ triệu đồng, hãy dự đoán doanh thu $Y$ của tháng đó.

> **Gợi ý:** Với $n = 6$, tính $\sum x_i = 54$, $\sum y_i = 4600$, $\sum x_i^2 = 496$, $\sum y_i^2 = 3\,760\,000$, $\sum x_i y_i = 42\,900$.

**Lời giải chi tiết:**

- **Bước 1: Tính các tổng và đặc trưng mẫu:**

Với $n = 6$:
$$\sum_{i=1}^6 x_i = 54 \implies \overline{x} = 9, \qquad \sum_{i=1}^6 y_i = 4\,600 \implies \overline{y} = \frac{2300}{3} \approx 766{,}6667.$$
$$\sum_{i=1}^6 x_i^2 = 496 \implies \hat{s}_x^2 = \frac{496}{6} - 9^2 = \frac{5}{3} \approx 1{,}6667.$$
$$\sum_{i=1}^6 y_i^2 = 3\,760\,000 \implies \hat{s}_y^2 = \frac{3\,760\,000}{6} - \left(\frac{2300}{3}\right)^2 = \frac{350\,000}{9} \approx 38\,888{,}8889.$$
$$\sum_{i=1}^6 x_i y_i = 42\,900 \implies \overline{xy} - \overline{x}\,\overline{y} = \frac{42\,900}{6} - 9\cdot\frac{2300}{3} = 7\,150 - 6\,900 = 250.$$

- **Bước 2: Hệ số tương quan mẫu r & Phương trình hồi quy:**

$$r = \frac{250}{\sqrt{\frac{5}{3}\cdot\frac{350\,000}{9}}} = \frac{250}{\sqrt{64\,814{,}8148}} \approx 0{,}9820.$$
Hệ số hồi quy:
$$a = \frac{250}{5/3} = 150, \qquad b = \frac{2300}{3} - 150\cdot 9 = -\frac{1750}{3} \approx -583{,}3333.$$
Phương trình hồi quy tuyến tính của $Y$ theo $X$: $\hat{y} = 150x - 583{,}3333$.

- **Bước 3: Dự báo tại X = 10,5 triệu đồng:**

$$\hat{y}(10{,}5) = 150\cdot 10{,}5 - \frac{1750}{3} = 1575 - 583{,}3333 = \frac{2975}{3} \approx 991{,}67\text{ triệu đồng}.$$

**Đáp số:** 1) $r \approx 0{,}9820$;   2) $\hat{y} = 150x - 583{,}3333$;   3) $\hat{y}(10{,}5) \approx 991{,}67$ triệu đồng.

### Dạng 6.3: Tương quan & Hồi quy trên bảng dữ liệu ghép nhóm có tần số (🔥 Đặc biệt cần chú ý)

- **Dấu hiệu nhận biết:** Cho bảng tần số nhóm 1 chiều (x_i, y_i, n_i) hoặc bảng tương quan 2 chiều chứa tần số n_{ij} ở từng ô.
- **Lưu ý bẫy hay sai:** ⚠️ Bẫy 1: Nhầm n là số ô (16) hay số cột (6) thay vì tổng tần số n = ∑ n_{ij} (100 hoặc 83)! | ⚠️ Bẫy 2: Tính sai ∑ n_{ij} x_j y_i do nhân nhầm hàng và cột — mẹo tính theo từng hàng y_i (∑ n_{ij} x_j) vừa nhanh vừa dễ kiểm tra.

#### Bài tập 6 – Chương 6 (tr. 386) — Dữ liệu nhóm 1 chiều có tần số n_i

**Đề bài:**

Cho dữ liệu nhóm (mỗi cặp $(x_i, y_i)$ xuất hiện $n_i$ lần):  

| $x_i$ | 17 | 14 | 12 | 15 | 12 | 20 |
| --- | --- | --- | --- | --- | --- | --- |
| $y_i$ | 31 | 33 | 25 | 29 | 27 | 40 |
| $n_i$ | 2 | 4 | 10 | 3 | 5 | 6 |

1. Tính hệ số tương quan mẫu $r$ dựa trên dữ liệu nhóm.  
2. Xác định phương trình hồi quy tuyến tính thực nghiệm của $Y$ theo $X$.

> **Gợi ý:** Tổng mẫu $n = 2+4+10+3+5+6 = 30$.

**Lời giải chi tiết:**

- **1. Tính các tổng có trọng số n_i và hệ số tương quan r:**

Tổng cỡ mẫu $n = \sum n_i = 30$.  
- $\sum n_i x_i = 435 \implies \overline{x} = \dfrac{435}{30} = 14{,}5$;   $\sum n_i y_i = 906 \implies \overline{y} = \dfrac{906}{30} = 30{,}2$.  
- $\sum n_i x_i^2 = 6\,597 \implies \hat{s}_x^2 = \dfrac{6597}{30} - 14{,}5^2 = 9{,}65$.  
- $\sum n_i y_i^2 = 28\,296 \implies \hat{s}_y^2 = \dfrac{28296}{30} - 30{,}2^2 = 31{,}16$.  
- $\sum n_i x_i y_i = 13\,627 \implies \overline{xy} - \overline{x}\,\overline{y} = \dfrac{13627}{30} - 14{,}5\cdot 30{,}2 \approx 16{,}3333$.  
$$r = \frac{16{,}3333}{\sqrt{9{,}65 \cdot 31{,}16}} \approx 0{,}9419.$$

- **2. Phương trình hồi quy Y theo X:**

$$a = \frac{16{,}3333}{9{,}65} \approx 1{,}6926, \qquad b = 30{,}2 - 1{,}6926 \cdot 14{,}5 \approx 5{,}6577.$$
Phương trình hồi quy: $\hat{y} = 1{,}6926x + 5{,}6577$.

**Đáp số:** 1) $r \approx 0{,}9419$;   2) $\hat{y} = 1{,}6926x + 5{,}6577$.

#### Bài tập 7 – Chương 6 (tr. 386) — Bảng tương quan 2 chiều 4×4 (Đầu vào X – Đầu ra Y)

**Đề bài:**

Cho bảng số liệu nhóm ($X$ là mức đầu vào, $Y$ là mức đầu ra; các ô là tần số $n_{ij}$):  

| $Y \backslash X$ | 20 | 25 | 30 | 35 |
| --- | --- | --- | --- | --- |
| **400** | 12 | 5 | 1 | 1 |
| **420** | 6 | 18 | 3 | 2 |
| **450** | 2 | 0 | 10 | 9 |
| **490** | 0 | 1 | 10 | 20 |

1. Tính $r$.   2. Tìm phương trình hồi quy tuyến tính của $Y$ theo $X$.

> **Gợi ý:** Cộng hàng/cột ra $n = 100$: tần số biên của $X$ là $(20, 24, 24, 32)$, của $Y$ là $(19, 29, 21, 31)$.

**Lời giải chi tiết:**

- **Bước 1: Cộng phân phối biên & Tính x̄, ȳ, ŝ_x², ŝ_y²:**

Tổng cỡ mẫu $n = 100$.  
- Biên $X$ ($20, 25, 30, 35$ với tần số $20, 24, 24, 32$): $\sum x = 2\,840 \implies \overline{x} = 28{,}4$; $\sum x^2 = 83\,800 \implies \hat{s}_x^2 = 838 - 28{,}4^2 = 31{,}44$.  
- Biên $Y$ ($400, 420, 450, 490$ với tần số $19, 29, 21, 31$): $\sum y = 44\,420 \implies \overline{y} = 444{,}2$; $\sum y^2 = 19\,851\,200 \implies \hat{s}_y^2 = 198\,512 - 444{,}2^2 = 1\,198{,}36$.

- **Bước 2: Tính tổng tích chéo, r & Phương trình hồi quy:**

Tính $\sum n_{ij} x_j y_i$ theo từng hàng:  
- Hàng $Y=400$: $400(12\cdot 20 + 5\cdot 25 + 1\cdot 30 + 1\cdot 35) = 400\cdot 430 = 172\,000$.  
- Hàng $Y=420$: $420(6\cdot 20 + 18\cdot 25 + 3\cdot 30 + 2\cdot 35) = 420\cdot 730 = 306\,600$.  
- Hàng $Y=450$: $450(2\cdot 20 + 0 + 10\cdot 30 + 9\cdot 35) = 450\cdot 655 = 294\,750$.  
- Hàng $Y=490$: $490(0 + 1\cdot 25 + 10\cdot 30 + 20\cdot 35) = 490\cdot 1025 = 502\,250$.  
Tổng $\sum n_{ij} x_j y_i = 1\,275\,600 \implies \overline{xy} - \overline{x}\,\overline{y} = 12\,756 - 28{,}4\cdot 444{,}2 = 140{,}72$.  
$$r = \frac{140{,}72}{\sqrt{31{,}44 \cdot 1\,198{,}36}} \approx 0{,}7250$$
$$a = \frac{140{,}72}{31{,}44} \approx 4{,}4758, \qquad b = 444{,}2 - 4{,}4758\cdot 28{,}4 \approx 317{,}0865.$$

**Đáp số:** 1) $r \approx 0{,}7250$;   2) $\hat{y} = 4{,}4758x + 317{,}0865$.

#### Bài tập 8 – Chương 6 (tr. 386–387) — Bảng tương quan 2 chiều 4×4 (Lượng phân bón X – Năng suất Y)

**Đề bài:**

Cho bảng số liệu nhóm ($X$: lượng phân bón, $Y$: năng suất thu hoạch; các ô là tần số $n_{ij}$):  

| $Y \backslash X$ | 40 | 50 | 60 | 70 |
| --- | --- | --- | --- | --- |
| **2,8** | 8 | 4 | 2 | 0 |
| **3,0** | 5 | 10 | 6 | 3 |
| **3,4** | 1 | 6 | 10 | 6 |
| **3,8** | 0 | 2 | 8 | 12 |

1. Tính hệ số tương quan mẫu $r$.   2. Xác định phương trình hồi quy tuyến tính của $Y$ theo $X$.

> **Gợi ý:** Tổng mẫu $n = 14 + 24 + 23 + 22 = 83$.

**Lời giải chi tiết:**

- **Bước 1: Phân phối biên & Đặc trưng mẫu:**

Tổng cỡ mẫu $n = 83$.  
- Biên $X$ ($40, 50, 60, 70$ với tần số $14, 22, 26, 21$): $\sum x = 4\,690 \implies \overline{x} \approx 56{,}5060$; $\sum x^2 = 273\,900 \implies \hat{s}_x^2 \approx 107{,}0692$.  
- Biên $Y$ ($2{,}8;\ 3{,}0;\ 3{,}4;\ 3{,}8$ với tần số $14, 24, 23, 22$): $\sum y = 273{,}0 \implies \overline{y} \approx 3{,}2892$; $\sum y^2 = 909{,}32 \implies \hat{s}_y^2 \approx 0{,}1371$.

- **Bước 2: Tính r và Phương trình hồi quy:**

Tổng tích chéo $\sum n_{ij} x_j y_i = 15\,622{,}0 \implies \overline{xy} - \overline{x}\,\overline{y} \approx 2{,}3597$.  
$$r = \frac{2{,}359704}{\sqrt{107{,}069241 \cdot 0{,}137111}} \approx 0{,}6159$$
$$a = \frac{2{,}359704}{107{,}069241} \approx 0{,}02204, \qquad b = 3{,}289157 - 0{,}022039 \cdot 56{,}506024 \approx 2{,}0438.$$

**Đáp số:** 1) $r \approx 0{,}6159$;   2) $\hat{y} = 0{,}02204x + 2{,}0438$.

#### Bài tập 9 – Chương 6 (tr. 387) — Bảng tương quan 2 chiều 4×4 (Chi quảng cáo X – Doanh thu Y)

**Đề bài:**

Cho bảng số liệu nhóm ($X$ là mức chi quảng cáo hằng tháng, $Y$ là doanh thu thu được; các ô chứa tần suất xuất hiện $n_{ij}$):  

| $Y \backslash X$ | 50 | 60 | 70 | 80 |
| --- | --- | --- | --- | --- |
| **400** | 6 | 4 | 2 | 0 |
| **450** | 5 | 8 | 7 | 3 |
| **500** | 2 | 7 | 9 | 5 |
| **550** | 0 | 1 | 8 | 10 |

1. Tính hệ số tương quan mẫu $r$ giữa $X$ và $Y$ dựa trên dữ liệu nhóm.  
2. Xác định phương trình hồi quy tuyến tính thực nghiệm của $Y$ theo $X$.

> **Gợi ý:** Cộng tổng tần số theo hàng và cột được tổng cỡ mẫu $n = 77$: tần số biên của $X$ là $(13,\ 20,\ 26,\ 18)$, của $Y$ là $(12,\ 23,\ 23,\ 19)$.

**Lời giải chi tiết:**

- **Bước 1: Phân phối biên & Các tổng có trọng số:**

Tổng số quan sát: $n = \sum n_{ij} = 12 + 23 + 23 + 19 = 77$.  
- Biên của $X$ ($50, 60, 70, 80$ với tần số $13, 20, 26, 18$):
$$\sum n_{ij}x_j = 5\,110 \implies \overline{x} = \frac{5\,110}{77} \approx 66{,}3636, \qquad \sum n_{ij}x_j^2 = 347\,100 \implies \hat{s}_x^2 = \frac{347\,100}{77} - \overline{x}^2 \approx 103{,}6600.$$
- Biên của $Y$ ($400, 450, 500, 550$ với tần số $12, 23, 23, 19$):
$$\sum n_{ij}y_i = 37\,100 \implies \overline{y} = \frac{37\,100}{77} \approx 481{,}8182, \qquad \sum n_{ij}y_i^2 = 18\,075\,000 \implies \hat{s}_y^2 = \frac{18\,075\,000}{77} - \overline{y}^2 \approx 2\,591{,}4994.$$

- **Bước 2: Tổng tích chéo & Hệ số tương quan r:**

Tính $\sum n_{ij} x_j y_i$ theo từng hàng:  
- Hàng $Y=400$: $400(6\cdot 50 + 4\cdot 60 + 2\cdot 70) = 400\cdot 680 = 272\,000$.  
- Hàng $Y=450$: $450(5\cdot 50 + 8\cdot 60 + 7\cdot 70 + 3\cdot 80) = 450\cdot 1\,460 = 657\,000$.  
- Hàng $Y=500$: $500(2\cdot 50 + 7\cdot 60 + 9\cdot 70 + 5\cdot 80) = 500\cdot 1\,550 = 775\,000$.  
- Hàng $Y=550$: $550(1\cdot 60 + 8\cdot 70 + 10\cdot 80) = 550\cdot 1\,420 = 781\,000$.  
Tổng $\sum n_{ij} x_j y_i = 2\,485\,000 \implies \overline{xy} - \overline{x}\,\overline{y} = \dfrac{2\,485\,000}{77} - 66{,}3636\cdot 481{,}8182 \approx 297{,}5207$.  
$$r = \frac{297{,}5207}{\sqrt{103{,}6600 \cdot 2\,591{,}4994}} \approx 0{,}5740.$$

- **Bước 3: Phương trình hồi quy tuyến tính Y theo X:**

$$a = \frac{297{,}5207}{103{,}6600} \approx 2{,}8702, \qquad b = 481{,}8182 - 2{,}87016 \cdot 66{,}3636 \approx 291{,}3440.$$
Vậy đường hồi quy thực nghiệm là $\hat{y} = 2{,}8702x + 291{,}3440$.

**Đáp số:** 1) $r \approx 0{,}5740$;   2) $\hat{y} = 2{,}8702x + 291{,}3440$.
