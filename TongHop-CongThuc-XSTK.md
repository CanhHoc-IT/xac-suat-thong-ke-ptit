# TỔNG HỢP TOÀN BỘ CÔNG THỨC XÁC SUẤT & THỐNG KÊ

> **Nguồn giáo trình:** *Lý thuyết Xác suất và Thống kê* — Thầy **Nguyễn Văn Hưng** (PTIT HCM, 2025)  
> **Phạm vi:** Đầy đủ 6 chương (26 mục) + Quy ước ký hiệu & Bảng chọn nhanh + Phụ lục phân vị chuẩn $u_\alpha$ và 8 phân phối thường gặp.

## Mục lục nhanh
- [Chương 1. Các khái niệm cơ bản về xác suất](#chương-1-các-khái-niệm-cơ-bản-về-xác-suất) (5 mục)
- [Chương 2. Biến ngẫu nhiên và hàm phân phối](#chương-2-biến-ngẫu-nhiên-và-hàm-phân-phối) (3 mục)
- [Chương 3. Véc tơ ngẫu nhiên và luật số lớn](#chương-3-véc-tơ-ngẫu-nhiên-và-luật-số-lớn) (6 mục)
- [Chương 4. Lý thuyết chọn mẫu và ước lượng tham số](#chương-4-lý-thuyết-chọn-mẫu-và-ước-lượng-tham-số) (3 mục)
- [Chương 5. Kiểm định giả thiết thống kê](#chương-5-kiểm-định-giả-thiết-thống-kê) (7 mục)
- [Chương 6. Tương quan và hồi quy tuyến tính](#chương-6-tương-quan-và-hồi-quy-tuyến-tính) (2 mục)
- [Phụ lục: Bảng chọn nhanh & Giá trị phân vị hay dùng](#phụ-lục-bảng-chọn-nhanh--giá-trị-phân-vị-hay-dùng)

> [!IMPORTANT]
> **Quy ước ký hiệu bắt buộc theo giáo trình Thầy Nguyễn Văn Hưng:**
> 1. Hàm phân phối chuẩn tắc $\Phi(x) = \varphi(x) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{x} e^{-t^2/2}dt$ (tích phân từ $-\infty$ đến $x$, nên $\Phi(0)=0{,}5000$).
> 2. Phân vị chuẩn $u_\alpha$, Student $t(n,\alpha)$, Khi bình phương $\chi^2(n,\alpha)$ theo Bảng 4 & 5 dùng đuôi phải: $P(X > q_\alpha) = \alpha$.
> 3. Phân phối mũ $\text{Exp}(\theta)$ có $p(x) = \frac{1}{\theta}e^{-x/\theta}$ ($x>0$) nên $E[X] = \theta$ (tức $\lambda = 1/\theta$).
> 4. Phương sai mẫu chưa hiệu chỉnh $\hat{s}^2$ chia cho $n$; phương sai mẫu có hiệu chỉnh $s^2$ chia cho $n-1$.

---

## Chương 1. Các khái niệm cơ bản về xác suất
*Phạm vi giáo trình: Trang 3–55 (PDF 6–58)*

### 1.1. Bổ túc về giải tích tổ hợp

#### Nguyên lý cộng & Nguyên lý nhân

$$N_{\text{cộng}} = n_1 + n_2 + \dots + n_k, \qquad N_{\text{nhân}} = n_1 \cdot n_2 \cdots n_k$$

- **Giải thích:** Cộng khi chỉ chọn 1 trong các cách; Nhân khi phải thực hiện tuần tự tất cả các bước.

#### Hoán vị & Hoán vị lặp

$$P_n = n!, \qquad P_n(n_1, n_2, \dots, n_m) = \frac{n!}{n_1!\, n_2! \cdots n_m!}$$

- **Giải thích:** Hoán vị lặp dùng khi có các phần tử giống nhau (ví dụ sắp chữ cái của từ NHANH).

#### Chỉnh hợp, Chỉnh hợp lặp & Tổ hợp

$$A_n^k = \frac{n!}{(n-k)!}, \qquad \overline{A}_n^k = n^k, \qquad C_n^k = \binom{n}{k} = \frac{n!}{k!(n-k)!}$$

- **Giải thích:** Chú ý quy ước 0! = 1, C_n^0 = C_n^n = 1.

### 1.2. Phép thử ngẫu nhiên và biến cố

#### Các phép toán biến cố & Luật De Morgan

$$A \cup B \text{ (hợp: ít nhất 1 xảy ra)}, \quad AB = A \cap B \text{ (tích: cùng xảy ra)}$$
$$\overline{A \cup B} = \overline{A} \cap \overline{B}, \qquad \overline{A \cap B} = \overline{A} \cup \overline{B}$$

- **Giải thích:** Biến cố đối của 'có ít nhất 1 biến cố xảy ra' là 'không có biến cố nào xảy ra'.

### 1.3. Các định nghĩa về xác suất

#### Xác suất cổ điển

$$P(A) = \frac{|A|}{|\Omega|} = \frac{\text{số kết quả thuận lợi cho } A}{\text{tổng số kết quả đồng khả năng}}$$

- **Giải thích:** Điều kiện tiên quyết: mọi phần tử của $\Omega$ phải có xác suất xuất hiện bằng nhau.

#### Các tính chất cơ bản của xác suất

$$0 \le P(A) \le 1, \qquad P(\overline{A}) = 1 - P(A), \qquad P(A \setminus B) = P(A) - P(AB)$$
$$A \subset B \Rightarrow P(A) \le P(B), \qquad P(A \cup B) = P(A) + P(B) - P(AB)$$

- **Giải thích:** Khi $A$ và $B$ xung khắc ($AB = \varnothing$) thì $P(A \cup B) = P(A) + P(B)$.

### 1.4. Các công thức xác suất

#### Xác suất có điều kiện & Công thức nhân

$$P(A|B) = \frac{P(AB)}{P(B)} \quad (P(B)>0)$$
$$P(AB) = P(B)P(A|B) = P(A)P(B|A)$$
$$P(A_1A_2\cdots A_n) = P(A_1)P(A_2|A_1)\cdots P(A_n|A_1\cdots A_{n-1})$$

- **Giải thích:** Nếu A, B độc lập thì P(A|B) = P(A) và P(AB) = P(A)P(B).

#### Công thức cộng mở rộng cho 3 biến cố

$$P(A \cup B \cup C) = P(A)+P(B)+P(C) - P(AB)-P(BC)-P(CA) + P(ABC)$$

- **Giải thích:** Khi $n$ biến cố độc lập, tính 'ít nhất 1 xảy ra' nhanh nhất qua biến cố đối: $1 - \prod_{i=1}^n (1 - P(A_i))$.

#### Công thức xác suất đầy đủ & Công thức Bayes

$$P(B) = \sum_{i=1}^{n} P(A_i)\, P(B|A_i)$$
$$P(A_k|B) = \frac{P(A_k)\,P(B|A_k)}{P(B)} = \frac{P(A_k)\,P(B|A_k)}{\sum_{i=1}^n P(A_i)\,P(B|A_i)}$$

- **Giải thích:** Với $\{A_1, \dots, A_n\}$ là hệ biến cố đầy đủ (xung khắc từng đôi, tổng xác suất = 1).
- **Lưu ý:** ⚠️ Bẫy: P(A_k|B) là xác suất hậu nghiệm (sau khi đã biết kết quả B), hoàn toàn khác với P(B|A_k)!

### 1.5. Dãy phép thử Bernoulli và công thức nhị thức

#### Công thức Bernoulli (Nhị thức)

$$P_n(k) = C_n^k\, p^k\, (1-p)^{n-k} = C_n^k\, p^k\, q^{n-k}, \qquad k = 0, 1, \dots, n$$

- **Giải thích:** Xác suất để trong n phép thử độc lập biến cố A xuất hiện đúng k lần.

#### Số lần xuất hiện có khả năng nhất k0

$$np - q \le k_0 \le np + p \qquad (q = 1 - p)$$

- **Giải thích:** Nếu hai đầu mút là số nguyên thì có 2 giá trị $k_0$; nếu không nguyên thì có duy nhất 1 số nguyên $k_0$ trong đoạn đó.

#### Bài toán ngược: Tìm số phép thử tối thiểu n

$$P(\text{ít nhất } 1 \text{ lần thành công}) = 1 - (1-p)^n \ge \alpha \iff n \ge \left\lceil \frac{\ln(1-\alpha)}{\ln(1-p)} \right\rceil$$

- **Giải thích:** Vì $\ln(1-p) < 0$ nên khi chia hai vế bắt buộc phải đổi chiều bất đẳng thức, sau đó làm tròn lên số nguyên gần nhất.

### Bảng tóm tắt chọn nhanh — Chương 1

| Từ khóa / Bối cảnh đề bài | Công thức sử dụng | Bẫy hay gặp |
| --- | --- | --- |
| Chọn đồng thời k vật từ N vật; xếp chữ/người | $P(A) = \|A\|/\|Omega\|$ với $C_n^k, A_n^k, P_n$ | Nhầm chỉnh hợp và tổ hợp; quên chia cho hoán vị phần tử giống nhau |
| Nhiều giai đoạn / nhiều người độc lập; 'ít nhất 1' | $P(\text{ít nhất 1}) = 1 - \prod (1 - p_i)$ | Cộng thẳng xác suất các thành phần mà quên rằng chúng không xung khắc |
| Chia nguồn (lô hàng, khu rừng, bệnh/không bệnh) → chọn mẫu → hỏi ngược nguồn gốc | Sơ đồ cây + Xác suất đầy đủ + Công thức Bayes | Đảo nhầm $P(B\|A_i)$ thành $P(A_i\|B)$; quên kiểm tra $\sum P(A_i)=1$ |
| Lặp lại n lần độc lập, xác suất mỗi lần bằng p | Công thức Bernoulli $C_n^k p^k q^{n-k}$; tìm $n$ tối thiểu dùng $1-q^n \ge \alpha$ | Quên đổi chiều bất đẳng thức khi chia cho $\ln(q) < 0$ để tìm $n$ |

---

## Chương 2. Biến ngẫu nhiên và hàm phân phối
*Phạm vi giáo trình: Trang 56–123 (PDF 59–126)*

### 2.1. Khái niệm biến ngẫu nhiên và hàm phân phối

#### Hàm phân phối F(x) & Liên hệ với hàm mật độ p(x)

$$F(x) = P(X \le x) = \begin{cases} \sum_{x_i \le x} p_i & \text{(rời rạc)} \\ \int_{-\infty}^{x} p(t)\,dt & \text{(liên tục)} \end{cases}$$
$$p(x) = F'(x) \quad \text{(tại các điểm } F \text{ khả vi)}, \qquad \int_{-\infty}^{+\infty} p(x)\,dx = 1$$

- **Giải thích:** Với BNN liên tục: P(a <= X <= b) = P(a < X < b) = F(b) - F(a) = ∫_a^b p(x)dx.

### 2.2. Các đặc trưng của biến ngẫu nhiên

#### Kỳ vọng E[X] và Kỳ vọng hàm g(X)

$$E[X] = \begin{cases} \sum_i x_i p_i & \text{(rời rạc)} \\ \int_{-\infty}^{+\infty} x\,p(x)\,dx & \text{(liên tục)} \end{cases}, \qquad E[g(X)] = \begin{cases} \sum_i g(x_i)p_i \\ \int_{-\infty}^{+\infty} g(x)p(x)\,dx \end{cases}$$

- **Giải thích:** Tính chất tuyến tính: E[aX + b] = aE[X] + b (luôn đúng kể cả khi không độc lập).

#### Phương sai D[X] & Tính chất

$$D[X] = E[X^2] - (E[X])^2, \qquad \sigma_X = \sqrt{D[X]}$$
$$D[aX + b] = a^2 D[X], \qquad D[X \pm Y] = D[X] + D[Y] \ \text{(khi } X, Y \text{ độc lập)}$$

- **Giải thích:** Công thức $E[X^2] - (E[X])^2$ giúp tính phương sai nhanh và ít sai số nhất.
- **Lưu ý:** ⚠️ Bẫy: Cộng hay trừ hai BNN độc lập thì phương sai ĐỀU CỘNG: $D[X - Y] = D[X] + D[Y]$ (không phải trừ!).

#### Mốt (Mod) & Trung vị (Med)

$$x_{\text{mod}} = \arg\max_x p(x) \ (\text{hoặc } P(X=x_i)), \qquad F(m) = P(X \le m) = 0{,}5 \ (\text{liên tục})$$

- **Giải thích:** Với biến liên tục trên miền đóng $[a, b]$, $x_{\text{mod}}$ có thể rơi vào điểm cực trị trong khoảng hoặc ngay tại hai đầu mút $a, b$.

### 2.3. Một số phân phối thường gặp (2.3.1 – 2.3.9)

#### 2.3.1 – 2.3.3: Nhị thức, Poisson, Siêu bội

$$B(n,p):\ P(X=k)=C_n^k p^k q^{n-k},\quad E[X]=np,\quad D[X]=npq$$
$$P(\lambda):\ P(X=k)=\frac{e^{-\lambda}\lambda^k}{k!},\quad E[X]=\lambda,\quad D[X]=\lambda,\quad \text{Mod}=\lfloor\lambda\rfloor$$
$$H(N,M,n):\ P(X=k)=\frac{C_M^k C_{N-M}^{n-k}}{C_N^n},\quad E[X]=n\frac{M}{N},\quad D[X]=n\frac{M}{N}\left(1-\frac{M}{N}\right)\frac{N-n}{N-1}$$

- **Giải thích:** Khi tổng thể N rất lớn so với mẫu n (n/N <= 0,05), siêu bội xấp xỉ tốt bằng nhị thức B(n, M/N).

#### 2.3.4: Phân phối chuẩn N(μ, σ²) & Quy tắc 3σ

$$Z = \frac{X-\mu}{\sigma} \sim N(0,1), \qquad \Phi(x) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{x} e^{-t^2/2}\,dt$$
$$P(a \le X \le b) = \Phi\!\left(\frac{b-\mu}{\sigma}\right) - \Phi\!\left(\frac{a-\mu}{\sigma}\right), \qquad \Phi(-x) = 1 - \Phi(x)$$
$$P(|X-\mu| \le k\sigma) \approx \begin{cases} 0{,}6827 & (k=1) \\ 0{,}9545 & (k=2) \\ 0{,}9973 & (k=3) \end{cases}$$

- **Giải thích:** Quy tắc $3\sigma$: hầu như toàn bộ ($99{,}73\%$) giá trị của biến chuẩn nằm trong đoạn $[\mu-3\sigma, \mu+3\sigma]$.
- **Lưu ý:** ⚠️ Chú ý ký hiệu: Bảng 3 trong giáo trình (tr. 390) là tích phân từ $-\infty$ đến $x$ nên $\Phi(0) = 0{,}5000$ (không phải hàm Laplace $\varphi_0$ từ $0$ đến $x$).

#### 2.3.5 – 2.3.6: Phân phối đều U[a,b] & Phân phối mũ Exp(θ)

$$U[a,b]:\ p(x)=\frac{1}{b-a}\ (a\le x\le b),\quad E[X]=\frac{a+b}{2},\quad D[X]=\frac{(b-a)^2}{12}$$
$$\text{Exp}(\theta):\ p(x)=\frac{1}{\theta}e^{-x/\theta}\ (x>0),\quad F(x)=1-e^{-x/\theta},\quad E[X]=\theta,\quad D[X]=\theta^2$$

- **Giải thích:** Phân phối mũ có tính chất không nhớ: P(X > s + t | X > s) = P(X > t) = e^{-t/θ}.
- **Lưu ý:** ⚠️ Cảnh báo quy ước: Giáo trình dùng tham số tỷ lệ ngược θ (kỳ vọng = θ), khác với một số tài liệu dùng λ = 1/θ.

#### 2.3.7 – 2.3.9: χ²(n), Student t(n) & Xấp xỉ Nhị thức (Poisson / Moivre–Laplace)

$$\chi^2(n):\ E[Y]=n,\ D[Y]=2n \qquad\big|\qquad t(n):\ E[T]=0\ (n>1),\ D[T]=\frac{n}{n-2}\ (n>2)$$
$$\text{Poisson (}n\text{ lớn, }p\text{ nhỏ): } P_n(k) \approx \frac{e^{-\lambda}\lambda^k}{k!}\ (\lambda = np)$$
$$\text{Moivre–Laplace (}np, nq \ge 5\text{): } P(k_1 \le X \le k_2) \approx \Phi\!\left(\frac{k_2 - np}{\sqrt{npq}}\right) - \Phi\!\left(\frac{k_1 - np}{\sqrt{npq}}\right)$$

- **Giải thích:** Có thể hiệu chỉnh liên tục $\pm 0{,}5$ ở $k_1 - 0{,}5$ và $k_2 + 0{,}5$ trong Moivre–Laplace để kết quả sát phân phối nhị thức hơn khi $n$ vừa phải.

### Bảng tóm tắt chọn nhanh — Chương 2

| Bản chất bài toán | Phân phối chuẩn xác | Kỳ vọng / Phương sai |
| --- | --- | --- |
| Đếm số lần thành công trong n lần độc lập (hoặc lấy có hoàn lại) | $B(n, p)$ | $np$ / $np(1-p)$ |
| Đếm số sự kiện xảy ra trong 1 đơn vị thời gian/diện tích/trang | $P(\lambda)$ | $\lambda$ / $\lambda$ |
| Lấy mẫu KHÔNG hoàn lại n phần tử từ lô N phần tử có M phế phẩm | $H(N, M, n)$ | $n\frac{M}{N}$ / $n\frac{M}{N}(1-\frac{M}{N})\frac{N-n}{N-1}$ |
| Thời gian chờ / tuổi thọ thiết bị không lão hóa | $\text{Exp}(\theta)$ (theo sách) | $\theta$ / $\theta^2$ |
| Đại lượng đo lường tự nhiên (chiều cao, khối lượng, sai số) | $N(\mu, \sigma^2)$ | $\mu$ / $\sigma^2$ |
| BNN liên tục cho hàm mật độ p(x) chứa tham số k | Giải $\int p(x)dx = 1$ | Tính tích phân $\int x p(x)dx$ |

---

## Chương 3. Véc tơ ngẫu nhiên và luật số lớn
*Phạm vi giáo trình: Trang 124–229 (PDF 127–232)*

### 3.1. Khái niệm về véc tơ ngẫu nhiên

#### Véc-tơ ngẫu nhiên 2 chiều (X, Y)

$$(X, Y): \Omega \longrightarrow \mathbb{R}^2$$

- **Giải thích:** Chương 3 tập trung sâu vào cặp (X, Y) để khảo sát mối liên hệ giữa hai đại lượng ngẫu nhiên.

### 3.2. Biến ngẫu nhiên rời rạc 2 chiều

#### Phân phối biên, Điều kiện & Tính độc lập (Rời rạc)

$$p_X(x_i) = \sum_j p_{ij}, \qquad p_Y(y_j) = \sum_i p_{ij}, \qquad \sum_i \sum_j p_{ij} = 1$$
$$P(Y = y_j \mid X = x_i) = \frac{p_{ij}}{p_X(x_i)}, \qquad X, Y \text{ độc lập} \iff p_{ij} = p_X(x_i)\,p_Y(y_j)\ \forall i,j$$

- **Giải thích:** Chỉ cần chỉ ra 1 cặp (i, j) mà p_{ij} != p_X(x_i)p_Y(y_j) (chẳng hạn ô bằng 0 nhưng hai biên khác 0) là đủ kết luận KHÔNG độc lập.

### 3.3. Biến ngẫu nhiên liên tục 2 chiều

#### Mật độ đồng thời, Mật độ biên & Mật độ có điều kiện

$$\iint_{\mathbb{R}^2} p(x,y)\,dx\,dy = 1, \qquad P((X,Y)\in D) = \iint_D p(x,y)\,dx\,dy$$
$$p_X(x) = \int_{-\infty}^{+\infty} p(x,y)\,dy, \qquad p_Y(y) = \int_{-\infty}^{+\infty} p(x,y)\,dx$$
$$p(y|x) = \frac{p(x,y)}{p_X(x)}, \qquad X, Y \text{ độc lập} \iff p(x,y) = p_X(x)\,p_Y(y)$$

- **Giải thích:** Khi tính mật độ biên p_X(x), cận tích phân theo y phải phụ thuộc vào x nếu miền D bị giới hạn bởi đường chéo (như y < 1-x).

### 3.4. Hàm phân phối của véc tơ ngẫu nhiên

#### Hàm phân phối đồng thời F(x, y) & Công thức chữ nhật

$$F(x,y) = P(X \le x, Y \le y) = \int_{-\infty}^x \int_{-\infty}^y p(u,v)\,dv\,du, \qquad p(x,y) = \frac{\partial^2 F(x,y)}{\partial x\,\partial y}$$
$$P(a < X \le b,\ c < Y \le d) = F(b,d) - F(a,d) - F(b,c) + F(a,c)$$

- **Giải thích:** F_X(x) = lim_{y -> +∞} F(x, y); X và Y độc lập <=> F(x, y) = F_X(x)F_Y(y) mọi (x, y).

### 3.5. Các đặc trưng của véc tơ ngẫu nhiên

#### Hiệp phương sai & Hệ số tương quan

$$\text{Cov}(X,Y) = E[(X - E[X])(Y - E[Y])] = E[XY] - E[X]\,E[Y]$$
$$\rho_{XY} = \rho(X,Y) = \frac{\text{Cov}(X,Y)}{\sqrt{D[X]\,D[Y]}}, \qquad -1 \le \rho(X,Y) \le 1$$

- **Giải thích:** Với E[XY] = ∑∑ x_i y_j p_{ij} (rời rạc) hoặc ∬ xy p(x,y)dxdy (liên tục).

#### Phương sai tổng & Kỳ vọng có điều kiện

$$D[aX \pm bY] = a^2 D[X] + b^2 D[Y] \pm 2ab\,\text{Cov}(X,Y)$$
$$E[Y \mid X = x] = \begin{cases} \sum_j y_j\,P(Y=y_j \mid X=x) & \text{(rời rạc)} \\ \int_{-\infty}^{+\infty} y\,p(y|x)\,dy & \text{(liên tục)} \end{cases}$$

- **Giải thích:** Nếu X, Y độc lập thì Cov(X,Y) = 0, ρ(X,Y) = 0 và E[XY] = E[X]E[Y].
- **Lưu ý:** ⚠️ Bẫy: Cov(X,Y) = 0 chỉ chứng tỏ KHÔNG tương quan tuyến tính, chưa đủ suy ra X, Y độc lập!

### 3.6. Luật số lớn và một số định lý giới hạn

#### Bất đẳng thức Markov & Chebyshev

$$P(X \ge a) \le \frac{E[X]}{a}\ (X \ge 0,\ a>0), \qquad P(|X - E[X]| \ge \varepsilon) \le \frac{D[X]}{\varepsilon^2}$$

- **Giải thích:** Điều kiện đủ để dãy độc lập thỏa Luật yếu số lớn: (1/n^2) ∑_{i=1}^n D[X_i] -> 0 khi n -> ∞.

#### Tiêu chuẩn Borel–Cantelli cho hội tụ h.c.c.

$$\sum_{n=1}^{\infty} P(|X_n - X| \ge \varepsilon) < \infty \ \forall \varepsilon > 0 \implies X_n \xrightarrow{\text{h.c.c.}} X$$

- **Giải thích:** Nếu ∑ P(|X_n - X| >= ε) = +∞ và các X_n độc lập thì X_n KHÔNG hội tụ h.c.c. về X.

#### Định lý giới hạn trung tâm (CLT)

$$\overline{X}_n = \frac{1}{n}\sum_{i=1}^n X_i:\quad \frac{\overline{X}_n - \mu}{\sigma/\sqrt{n}} \xrightarrow{d} N(0,1), \qquad S_n = \sum_{i=1}^n X_i \approx N(n\mu, n\sigma^2)$$

- **Giải thích:** Đặt nền tảng lý thuyết cho toàn bộ phần Ước lượng và Kiểm định ở Chương 4 & 5.

### Bảng tóm tắt chọn nhanh — Chương 3

| Dạng câu hỏi | Công thức cốt lõi | Kiểm tra nhanh tránh sai |
| --- | --- | --- |
| Rời rạc 2 chiều (bảng p_{ij}) | Cộng hàng/cột ra biên; $p_{ij} = p_X(x_i)p_Y(y_j)$ | Tổng tất cả ô trong bảng PHẢI đúng bằng $1$ |
| Liên tục 2 chiều trên miền D | $\iint_D p(x,y)dxdy = 1$; cận tích phân theo biến ngoài | Nếu miền D có đường chéo ($y<1-x$) $\implies$ KHÔNG độc lập |
| Cov và Hệ số tương quan ρ | $\text{Cov}(X,Y) = E[XY] - E[X]E[Y]$ | Luôn kiểm tra $-1 \le \rho \le 1$ |
| Chứng minh hội tụ P vs h.c.c. | Chebyshev $\to$ hội tụ P; Borel–Cantelli $\to$ h.c.c. | $\sum 1/n$ phân kỳ (không h.c.c.); $\sum 1/n^2$ hội tụ (có h.c.c.) |
| Xấp xỉ tổng/trung bình bằng CLT | $S_n \approx N(n\mu, n\sigma^2)$ hoặc $\overline{X}_n \approx N(\mu, \sigma^2/n)$ | Nhớ chia cho $\sqrt{n}$ chứ không phải $n$ ở mẫu số chuẩn hóa |

---

## Chương 4. Lý thuyết chọn mẫu và ước lượng tham số
*Phạm vi giáo trình: Trang 230–307 (PDF 233–310)*

### 4.1. Mẫu ngẫu nhiên và đặc trưng mẫu

#### Trung bình mẫu & Tỷ lệ mẫu

$$\overline{x} = \frac{1}{n}\sum_{i=1}^n x_i = \frac{1}{n}\sum_{i=1}^k n_i x_i, \qquad f = \frac{k}{n}$$

- **Giải thích:** Khi mẫu ngẫu nhiên: E[X̄] = μ, D[X̄] = σ²/n; E[f] = p, D[f] = p(1-p)/n.

#### Phương sai mẫu chưa hiệu chỉnh ŝ² & có hiệu chỉnh s²

$$\hat{s}^2 = \frac{1}{n}\sum_{i=1}^k n_i(x_i - \overline{x})^2 = \overline{x^2} - (\overline{x})^2$$
$$s^2 = \frac{1}{n-1}\sum_{i=1}^k n_i(x_i - \overline{x})^2 = \frac{n}{n-1}\hat{s}^2, \qquad s = \sqrt{s^2}$$

- **Giải thích:** s² là ước lượng không chệch của σ² (E[S²] = σ²), còn ŝ² là ước lượng chệch vì E[ŝ²] = ((n-1)/n)σ².
- **Lưu ý:** ⚠️ Máy tính Casio/Vinacal: nút σ_x cho ŝ (chia n), nút s_x cho s (chia n-1). Trong ước lượng & kiểm định luôn dùng s (chia n-1)!

### 4.2. Ước lượng điểm

#### Tiêu chuẩn ước lượng điểm & Phương pháp Hợp lý cực đại (MLE)

$$\text{Không chệch: } E[\hat{\theta}] = \theta \qquad\big|\qquad \text{Vững: } \lim_{n\to\infty} P(|\hat{\theta}_n - \theta| \ge \varepsilon) = 0$$
$$L(\theta) = \prod_{i=1}^n f(x_i; \theta), \qquad \ell(\theta) = \ln L(\theta), \qquad \text{Giải } \ell'(\theta) = 0 \implies \hat{\theta}_{\text{MLE}}$$

- **Giải thích:** Các ước lượng MLE chuẩn: μ̂ = X̄, σ̂²_MLE = (1/n)∑(X_i - X̄)², p̂ = k/n.

### 4.3. Ước lượng khoảng (Khoảng tin cậy)

#### 4.3.1: KTC cho kỳ vọng μ (3 trường hợp)

$$\text{TH1 (biết }\sigma\text{) hoặc TH2 (chưa biết }\sigma,\ n\ge 30\text{):}\quad \varepsilon = u_{\alpha/2}\frac{\sigma\ (\text{hay } s)}{\sqrt{n}},\quad \mu \in (\overline{x} - \varepsilon,\ \overline{x} + \varepsilon)$$
$$\text{TH3 (chưa biết }\sigma,\ n < 30,\ X\sim N\text{):}\quad \varepsilon = t(n-1,\ \alpha/2)\frac{s}{\sqrt{n}},\quad \mu \in (\overline{x} - \varepsilon,\ \overline{x} + \varepsilon)$$
$$\text{Một phía } (1-\alpha):\quad \left(-\infty,\ \overline{x} + z_{\alpha}\frac{\sigma}{\sqrt{n}}\right) \ \text{hoặc}\ \left(\overline{x} - z_{\alpha}\frac{\sigma}{\sqrt{n}},\ +\infty\right)$$

- **Giải thích:** Với TH3 một phía thay z_α bằng t(n-1, α). Kích thước mẫu cần thiết: n >= (u_{α/2} σ / ε_0)².

#### 4.3.2: KTC cho tỷ lệ p & Cỡ mẫu tối thiểu

$$\varepsilon = u_{\alpha/2}\sqrt{\frac{f(1-f)}{n}}, \qquad p \in (f - \varepsilon,\ f + \varepsilon) \quad (\text{khi } nf \ge 5,\ n(1-f)\ge 5)$$
$$\text{Cỡ mẫu khi biết } f:\ n \ge \left(\frac{u_{\alpha/2}}{\varepsilon_0}\right)^2 f(1-f) \qquad \big|\qquad \text{Chưa biết } f:\ n \ge \frac{u_{\alpha/2}^2}{4\varepsilon_0^2}$$

- **Giải thích:** Một phía (1-α): dùng u_α thay cho u_{α/2}, ví dụ giới hạn trên (0, f + u_α sqrt(f(1-f)/n)).

#### 4.3.3: KTC cho phương sai σ² & độ lệch chuẩn σ (khi X ~ N)

$$\text{Chưa biết }\mu:\quad \sigma^2 \in \left(\frac{(n-1)s^2}{\chi^2_{\text{trên}}},\ \frac{(n-1)s^2}{\chi^2_{\text{dưới}}}\right), \qquad \chi^2_{\text{trên}} = \chi^2(n-1,\ \alpha/2) > \chi^2_{\text{dưới}} = \chi^2(n-1,\ 1-\alpha/2)$$
$$\text{Đã biết }\mu:\quad \sigma^2 \in \left(\frac{\sum_{i=1}^n (x_i-\mu)^2}{\chi^2(n,\ \alpha/2)},\ \frac{\sum_{i=1}^n (x_i-\mu)^2}{\chi^2(n,\ 1-\alpha/2)}\right)$$

- **Giải thích:** Lấy căn bậc hai hai đầu mút để được KTC cho độ lệch chuẩn σ.
- **Lưu ý:** ⚠️ Cảnh báo bẫy ký hiệu ở trang 290 sách gốc: Bảng 5 (tr. 392) dùng đuôi phải P(X > χ²(ν,α))=α nên χ²(ν, α/2) > χ²(ν, 1-α/2). Trong khi trang 290 lại ghi mẫu cận dưới là χ²_ν(1-α/2) (theo kiểu đuôi trái). Hãy nhớ quy tắc bất biến: Cận dưới luôn chia cho giá trị χ² LỚN, cận trên chia cho giá trị χ² NHỎ!

### Bảng tóm tắt chọn nhanh — Chương 4

| Tham số cần ước lượng | Điều kiện mẫu | Phân vị & Công thức sai số ε |
| --- | --- | --- |
| Trung bình μ | Biết σ (mọi n) | $u_{\alpha/2} \cdot \dfrac{\sigma}{\sqrt{n}}$ |
| Trung bình μ | Chưa biết σ, $n \ge 30$ | $u_{\alpha/2} \cdot \dfrac{s}{\sqrt{n}}$ (hoặc $t(n-1, \alpha/2)$ khi n vừa) |
| Trung bình μ | Chưa biết σ, $n < 30$, $X \sim N$ | $t(n-1,\ \alpha/2) \cdot \dfrac{s}{\sqrt{n}}$ |
| Tỷ lệ p | $nf \ge 5,\ n(1-f) \ge 5$ | $u_{\alpha/2}\sqrt{\dfrac{f(1-f)}{n}}$ |
| Phương sai σ² (biết μ) | $X \sim N(\mu, \sigma^2)$, bậc tự do $n$ | $\left(\dfrac{\sum(x_i-\mu)^2}{\chi^2_{\text{lớn}}(n)}, \dfrac{\sum(x_i-\mu)^2}{\chi^2_{\text{nhỏ}}(n)}\right)$ |
| Phương sai σ² (chưa biết μ) | $X \sim N(\mu, \sigma^2)$, bậc tự do $n-1$ | $\left(\dfrac{(n-1)s^2}{\chi^2_{\text{lớn}}(n-1)}, \dfrac{(n-1)s^2}{\chi^2_{\text{nhỏ}}(n-1)}\right)$ |

---

## Chương 5. Kiểm định giả thiết thống kê
*Phạm vi giáo trình: Trang 308–376 (PDF 311–379)*

### 5.1. Đặt vấn đề

#### Quy tắc ra quyết định chung

$$T_{\text{qs}} \in W \implies \text{Bác bỏ } H\ (\text{chấp nhận } K); \qquad T_{\text{qs}} \notin W \implies \text{Chưa đủ cơ sở bác bỏ } H\ (\text{chấp nhận } H)$$

- **Giải thích:** Giá trị tới hạn tra theo α (kiểm định 1 phía) hoặc α/2 (kiểm định 2 phía).

### 5.2. Kiểm định về giá trị trung bình

#### Thống kê kiểm định trung bình μ

$$\text{TH1 (biết }\sigma\text{) và TH2 (}n \ge 30\text{):}\quad t = \frac{\overline{x} - \mu_0}{\sigma\ (\text{hay } s)/\sqrt{n}} \sim N(0, 1)$$
$$\text{TH3 (chưa biết }\sigma,\ n < 30,\ X\sim N\text{):}\quad t = \frac{\overline{x} - \mu_0}{s/\sqrt{n}} \sim t(n-1)$$

- **Giải thích:** Miền bác bỏ: |t| > u_{α/2} (2 phía), t > u_α (phía phải), t < -u_α (phía trái); với TH3 thay u bằng t(n-1, α/2) hoặc t(n-1, α).

### 5.3. Kiểm định tỉ lệ

#### Thống kê kiểm định tỷ lệ p (xấp xỉ chuẩn)

$$t = \frac{f - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n}}} \sim N(0, 1) \qquad \left(f = \frac{k}{n}\right)$$

- **Giải thích:** Miền bác bỏ: $|t| > u_{\alpha/2}$ ($K: p \neq p_0$); $t > u_\alpha$ ($K: p > p_0$); $t < -u_\alpha$ ($K: p < p_0$).
- **Lưu ý:** ⚠️ Bẫy rất hay gặp: Thay $f(1-f)$ thay cho $p_0(1-p_0)$ ở mẫu số! Khi kiểm định 1 tỷ lệ, mẫu số luôn dùng $p_0$.

#### 5.3.5: Kiểm định nhị thức chính xác (khi np₀ < 5 hoặc n(1-p₀) < 5)

$$X \sim B(n, p_0),\quad p\text{-value} = \begin{cases} 2\min[P(X \le k),\, P(X \ge k)] & (K: p \neq p_0) \\ P(X \ge k) & (K: p > p_0) \\ P(X \le k) & (K: p < p_0) \end{cases}$$

- **Giải thích:** Nếu $p\text{-value} \le \alpha$ thì bác bỏ $H$; ngược lại chưa đủ cơ sở bác bỏ $H$.

### 5.4. Kiểm định phương sai

#### Kiểm định phương sai σ² (chưa biết μ & đã biết μ = μ_0)

$$\text{Chưa biết }\mu:\quad \chi^2 = \frac{(n-1)s^2}{\sigma_0^2} \sim \chi^2(n-1) \qquad\big|\qquad \text{Đã biết }\mu_0:\quad \chi^2 = \frac{\sum_{i=1}^n (x_i - \mu_0)^2}{\sigma_0^2} \sim \chi^2(n)$$

- **Giải thích:** Theo Bảng 5 (đuôi phải P(X > χ²(ν,α))=α): bác bỏ 2 phía khi χ² < χ²(ν, 1-α/2) hoặc χ² > χ²(ν, α/2); phía phải khi χ² > χ²(ν, α); phía trái khi χ² < χ²(ν, 1-α).

### 5.5. Kiểm định giả thiết về tính độc lập

#### Thống kê kiểm định χ² về tính độc lập

$$\chi^2 = \sum_{i=1}^r \sum_{j=1}^k \frac{(n_{ij} - E_{ij})^2}{E_{ij}} = n\left(\sum_{j=1}^k \sum_{i=1}^r \frac{n_{ij}^2}{n_i m_j} - 1\right) \sim \chi^2\big((r-1)(k-1)\big)$$
$$E_{ij} = \frac{n_i\, m_j}{n}, \qquad \text{Bác bỏ } H \text{ khi } \chi^2 > \chi^2\big((r-1)(k-1),\ \alpha\big)$$

- **Giải thích:** Công thức rút gọn của giáo trình rất tiện bấm máy tính; chú ý các tần số lý thuyết E_{ij} >= 5.

### 5.6. Kiểm định giả thiết về luật phân phối

#### Thống kê χ² độ phù hợp

$$\chi^2 = \sum_{i=1}^k \frac{(n_i - n p_i)^2}{n p_i} \sim \chi^2(k - r - 1), \qquad \text{Bác bỏ } H \text{ khi } \chi^2 > \chi^2(k-r-1,\ \alpha)$$

- **Giải thích:** Nếu có nhóm có E_i = np_i < 5 thì phải gộp nhóm kề nhau trước khi tính k và χ².

### 5.7. Bài toán so sánh hai tổng thể

#### 5.7.1: So sánh hai trung bình μ_1, μ_2

$$\text{Biết }\sigma_1, \sigma_2\text{ hoặc } n_1,n_2 \ge 30:\quad t = \frac{\overline{x} - \overline{y}}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}} \sim N(0, 1)$$
$$n_1, n_2 < 30,\ \sigma_1 = \sigma_2:\quad t = \frac{\overline{x} - \overline{y}}{s\sqrt{\dfrac{1}{n_1}+\dfrac{1}{n_2}}} \sim t(n_1+n_2-2),\quad s^2 = \frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}$$
$$\text{Nếu }\sigma_1 \neq \sigma_2\text{ (Welch):}\quad t = \frac{\overline{x}-\overline{y}}{\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}} \sim t(\nu),\quad \nu \approx \frac{(s_1^2/n_1 + s_2^2/n_2)^2}{\frac{(s_1^2/n_1)^2}{n_1-1} + \frac{(s_2^2/n_2)^2}{n_2-1}}$$

- **Giải thích:** Chú ý ký hiệu nhất quán x̄ - ȳ tương ứng μ_1 - μ_2 khi xét chiều đối thuyết phía phải/trái!

#### 5.7.2: So sánh hai tỷ lệ p_1, p_2

$$t = \frac{f_1 - f_2}{\sqrt{f(1-f)\left(\dfrac{1}{n_1}+\dfrac{1}{n_2}\right)}} \sim N(0, 1), \qquad f_1 = \frac{k_1}{n_1},\ f_2 = \frac{k_2}{n_2},\ f = \frac{k_1 + k_2}{n_1 + n_2}$$

- **Giải thích:** Khi H: p_1 = p_2 đúng, ước lượng tốt nhất cho tỷ lệ chung là tần suất gộp f = (k_1+k_2)/(n_1+n_2).

### Bảng tóm tắt chọn nhanh — Chương 5

| Loại kiểm định | Thống kê kiểm định | Bậc tự do / Phân phối | Miền bác bỏ H |
| --- | --- | --- | --- |
| Trung bình $\mu$ (biết $\sigma$ hoặc $n\ge 30$) | $t = \dfrac{\overline{x}-\mu_0}{s/\sqrt{n}}$ | $N(0, 1)$ | $\|t\|>u_{\alpha/2}$ / $t>u_\alpha$ / $t<-u_\alpha$ |
| Trung bình $\mu$ ($n<30$, chưa biết $\sigma$) | $t = \dfrac{\overline{x}-\mu_0}{s/\sqrt{n}}$ | $t(n-1)$ | $\|t\|>t(n-1,\alpha/2)$ / $t>t(n-1,\alpha)$ / $t<-t(n-1,\alpha)$ |
| Tỷ lệ $p$ (1 mẫu) | $t = \dfrac{f-p_0}{\sqrt{p_0(1-p_0)/n}}$ | $N(0, 1)$ | $\|t\|>u_{\alpha/2}$ / $t>u_\alpha$ / $t<-u_\alpha$ |
| Phương sai $\sigma^2$ (chưa biết $\mu$) | $\chi^2 = \dfrac{(n-1)s^2}{\sigma_0^2}$ | $\chi^2(n-1)$ | Ngoài $[\chi^2_{1-\alpha/2}, \chi^2_{\alpha/2}]$ (2 phía) |
| Tính độc lập (bảng $r\times k$) | $\chi^2 = n\left(\sum \dfrac{n_{ij}^2}{n_i m_j} - 1\right)$ | $\chi^2((r-1)(k-1))$ | $\chi^2 > \chi^2((r-1)(k-1), \alpha)$ |
| Luật phân phối ($k$ nhóm, $r$ tham số) | $\chi^2 = \sum \dfrac{(n_i - np_i)^2}{np_i}$ | $\chi^2(k-r-1)$ | $\chi^2 > \chi^2(k-r-1, \alpha)$ |
| So sánh 2 trung bình ($n_1,n_2\ge 30$) | $t = \dfrac{\overline{x}-\overline{y}}{\sqrt{s_1^2/n_1 + s_2^2/n_2}}$ | $N(0, 1)$ | $\|t\|>u_{\alpha/2}$ / $t>u_\alpha$ / $t<-u_\alpha$ |
| So sánh 2 tỷ lệ $p_1, p_2$ | $t = \dfrac{f_1-f_2}{\sqrt{f(1-f)(1/n_1+1/n_2)}}$ | $N(0, 1)$ | $\|t\|>u_{\alpha/2}$ / $t>u_\alpha$ / $t<-u_\alpha$ |

---

## Chương 6. Tương quan và hồi quy tuyến tính
*Phạm vi giáo trình: Trang 377–387 (PDF 380–390)*

### 6.1. Tương quan tuyến tính

#### Hệ số tương quan lý thuyết ρ(X,Y) & Hệ số tương quan mẫu r (dữ liệu đơn)

$$\rho(X,Y) = \frac{E[(X-EX)(Y-EY)]}{\sqrt{D[X]\,D[Y]}} = \frac{E[XY]-EX\cdot EY}{\sqrt{D[X]\,D[Y]}}$$
$$r = \frac{\overline{xy} - \overline{x}\,\overline{y}}{\hat{s}_x\,\hat{s}_y} = \frac{n\sum_{i=1}^n x_i y_i - \left(\sum_{i=1}^n x_i\right)\left(\sum_{i=1}^n y_i\right)}{\sqrt{\left[n\sum_{i=1}^n x_i^2 - \left(\sum_{i=1}^n x_i\right)^2\right]\left[n\sum_{i=1}^n y_i^2 - \left(\sum_{i=1}^n y_i\right)^2\right]}}$$

- **Giải thích:** Khi bấm máy tính hoặc tính tay bằng công thức 5 tổng, giữ ít nhất 4–6 chữ số có nghĩa ở bước trung gian để không lệch dấu!

#### Hệ số tương quan mẫu cho dữ liệu nhóm (tần số n_{ij})

$$n = \sum_{i,j} n_{ij},\quad \overline{x} = \frac{1}{n}\sum n_{ij} x_j,\quad \overline{y} = \frac{1}{n}\sum n_{ij} y_i,\quad \overline{xy} = \frac{1}{n}\sum n_{ij} x_j y_i$$
$$\hat{s}_x^2 = \frac{1}{n}\sum n_{ij} x_j^2 - \overline{x}^2,\qquad \hat{s}_y^2 = \frac{1}{n}\sum n_{ij} y_i^2 - \overline{y}^2,\qquad r = \frac{\overline{xy} - \overline{x}\,\overline{y}}{\hat{s}_x\,\hat{s}_y}$$

- **Giải thích:** Nên tính tổng tần số hàng m_i (cho Y) và tổng tần số cột k_j (cho X) trước để tính x̄, ȳ, ŝ_x², ŝ_y² cực nhanh và kiểm tra lại được tổng n.

### 6.2. Hồi quy tuyến tính

#### Đường hồi quy tuyến tính thực nghiệm Y theo X: ŷ = ax + b

$$a = \frac{\overline{xy} - \overline{x}\,\overline{y}}{\hat{s}_x^2} = \frac{n\sum x_i y_i - \left(\sum x_i\right)\left(\sum y_i\right)}{n\sum x_i^2 - \left(\sum x_i\right)^2} = r\frac{\hat{s}_y}{\hat{s}_x}, \qquad b = \overline{y} - a\,\overline{x}$$

- **Giải thích:** Với dữ liệu nhóm, thay ∑ bởi ∑ n_i (hoặc ∑ n_{ij}) và n = ∑ n_{ij}.

#### Đường hồi quy X theo Y: x̂ = a'y + b' (dự báo ngược)

$$a' = \frac{\overline{xy} - \overline{x}\,\overline{y}}{\hat{s}_y^2} = \frac{n\sum x_i y_i - \left(\sum x_i\right)\left(\sum y_i\right)}{n\sum y_i^2 - \left(\sum y_i\right)^2}, \qquad b' = \overline{x} - a'\,\overline{y}$$

- **Giải thích:** Lưu ý $a \cdot a' = r^2 \le 1$ nên hai đường hồi quy nói chung khác nhau (chỉ trùng khi $|r| = 1$).
- **Lưu ý:** ⚠️ Bẫy: Khi dự báo giá trị $X$ ứng với một $Y$ đã cho, phương pháp chính xác theo thống kê là dùng hồi quy $X$ theo $Y$ ($a', b'$), không phải đảo phương trình $y = ax + b$ (trừ khi $|r|$ rất gần $1$).

#### Hệ số xác định R² & Mối liên hệ hai đường hồi quy

$$R^2 = r^2 = \frac{ESS}{TSS} = 1 - \frac{RSS}{TSS} \in [0, 1], \qquad a \cdot a' = r^2$$

- **Giải thích:** $R^2$ cho biết tỷ lệ phần trăm biến thiên của $Y$ được giải thích bởi mô hình hồi quy tuyến tính theo $X$.

### Bảng tóm tắt chọn nhanh — Chương 6

| Loại dữ liệu | Cách tính 5 tổng | Kiểm tra nhanh kết quả |
| --- | --- | --- |
| Dữ liệu đơn $(x_i, y_i)$ ($n$ cặp) | $\sum x_i,\ \sum y_i,\ \sum x_i^2,\ \sum y_i^2,\ \sum x_i y_i$ | $a$ cùng dấu $r$; $-1 \le r \le 1$; $\hat{y}(\overline{x}) = \overline{y}$ |
| Dữ liệu nhóm 1 chiều $(x_i, y_i, n_i)$ | Nhân $n_i$ vào từng số hạng, $n = \sum n_i$ | Tổng trọng số là $n = \sum n_i$, KHÔNG phải số cột |
| Bảng tương quan 2 chiều $(n_{ij})$ | Tính tổng hàng/cột để ra phân phối biên $X$ và $Y$, rồi tính $\sum n_{ij} x_j y_i$ | Cộng tất cả tổng hàng và tổng cột phải khớp cùng giá trị $n$ |

---

## Phụ lục: Bảng chọn nhanh & Giá trị phân vị hay dùng

### 1. Các phân vị chuẩn $u_\alpha$ hay gặp trong thi cử

| $\alpha$ (đuôi phải) | Độ tin cậy KTC 2 phía | Độ tin cậy KTC 1 phía | $u_\alpha$ thường dùng | $u_\alpha$ chính xác | $\Phi(u_\alpha)$ |
| --- | --- | --- | --- | --- | --- |
| 0,10 | 80% | 90% | **1,28** | 1,2816 | 0,9000 |
| 0,05 | 90% | 95% | **1,645 (hoặc 1,65)** | 1,6449 | 0,9500 |
| 0,025 | 95% | 97,5% | **1,96** | 1,9600 | 0,9750 |
| 0,01 | 98% | 99% | **2,33** | 2,3263 | 0,9900 |
| 0,005 | 99% | 99,5% | **2,58** | 2,5758 | 0,9950 |
| 0,001 | 99,8% | 99,9% | **3,09** | 3,0902 | 0,9990 |

### 2. Tổng hợp 8 phân phối xác suất thường gặp

| Phân phối | Miền giá trị | Hàm XS / Mật độ | $E[X]$ | $D[X]$ | Ghi chú nhận biết |
| --- | --- | --- | --- | --- | --- |
| **Nhị thức $B(n, p)$** | $k = 0, 1, \dots, n$ | $P(X=k) = C_n^k p^k (1-p)^{n-k}$ | $np$ | $np(1-p)$ | Số lần thành công trong $n$ phép thử Bernoulli độc lập |
| **Poisson $P(\lambda)$** | $k = 0, 1, 2, \dots$ | $P(X=k) = \dfrac{e^{-\lambda}\lambda^k}{k!}$ | $\lambda$ | $\lambda$ | Số biến cố hiếm trong một đơn vị thời gian/không gian; xấp xỉ $B(n,p)$ khi $n$ lớn, $p$ nhỏ ($\lambda=np$) |
| **Siêu bội $H(N, M, n)$** | $\max(0, n-(N-M)) \le k \le \min(n, M)$ | $P(X=k) = \dfrac{C_M^k C_{N-M}^{n-k}}{C_N^n}$ | $n\dfrac{M}{N}$ | $n\dfrac{M}{N}\left(1-\dfrac{M}{N}\right)\dfrac{N-n}{N-1}$ | Lấy mẫu không hoàn lại $n$ phần tử từ tổng thể $N$ có $M$ phần tử loại $A$ |
| **Đều $U[a, b]$** | $x \in [a, b]$ | $p(x) = \dfrac{1}{b-a}$ | $\dfrac{a+b}{2}$ | $\dfrac{(b-a)^2}{12}$ | $P(c < X < d) = \dfrac{d-c}{b-a}$ với $a \le c < d \le b$ |
| **Mũ $\text{Exp}(\theta)$ (theo sách)** | $x > 0$ | $p(x) = \dfrac{1}{\theta}e^{-x/\theta}$ | $\theta$ | $\theta^2$ | Cẩn thận quy ước sách: tham số $\theta$ là kỳ vọng ($\lambda = 1/\theta$). Có tính chất không nhớ. |
| **Chuẩn $N(\mu, \sigma^2)$** | $x \in \mathbb{R}$ | $\phi_{\mu,\sigma}(x) = \dfrac{1}{\sigma\sqrt{2\pi}} e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ | $\mu$ | $\sigma^2$ | Chuẩn hóa $Z = \dfrac{X-\mu}{\sigma} \sim N(0,1)$, $P(a \le X \le b) = \Phi\left(\frac{b-\mu}{\sigma}\right) - \Phi\left(\frac{a-\mu}{\sigma}\right)$ |
| **Khi bình phương $\chi^2(n)$** | $y > 0$ | Tổng bình phương $n$ biến $N(0,1)$ độc lập | $n$ | $2n$ | Dùng cho ước lượng & kiểm định phương sai $\sigma^2$, tính độc lập, luật phân phối |
| **Student $t(n)$** | $t \in \mathbb{R}$ | $T = \dfrac{Z}{\sqrt{\chi^2(n)/n}}$ | $0$ ($n>1$) | $\dfrac{n}{n-2}$ ($n>2$) | Dùng cho ước lượng & kiểm định trung bình khi $\sigma$ chưa biết và $n < 30$ |
