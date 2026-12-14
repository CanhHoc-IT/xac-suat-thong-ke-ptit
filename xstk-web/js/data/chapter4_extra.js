window.XSTK_EXTRA_EXERCISES = window.XSTK_EXTRA_EXERCISES || [];

(function () {
  const R = String.raw;

  window.XSTK_EXTRA_EXERCISES.push(
    {
      chapterId: 4,
      problemTypeId: "4.2",
      id: "bt-4-2",
      source: "Bài tập 2 – Chương 4 (tr. 251, có gợi ý)",
      title: "Kiểm tra tính không chệch cho hai ước lượng của tham số Rayleigh θ",
      statement: R`Giả sử $X$ có hàm mật độ xác suất:<br>$$f(x;\theta) = \frac{x}{\theta^2}e^{-x^2/(2\theta^2)}, \qquad x > 0,\ \theta > 0.$$<br>Lấy mẫu ngẫu nhiên $X_1, X_2, \dots, X_n$ độc lập từ $X$. Xét hai thống kê:<br>$$\hat{\theta}_1 = \frac{1}{n}\sum_{i=1}^n X_i, \qquad \hat{\theta}_2 = \sqrt{\frac{1}{2n}\sum_{i=1}^n X_i^2}.$$<br>Hỏi trong hai thống kê trên, thống kê nào là ước lượng không chệch của $\theta$?`,
      hint: R`Đây là phân phối $\text{Rayleigh}(\theta)$ có $E[X] = \theta\sqrt{\dfrac{\pi}{2}}$ và $E[X^2] = 2\theta^2$. Lưu ý tính bất đẳng thức Jensen cho hàm lõm chặt $g(y) = \sqrt{y}$.`,
      solutionSteps: [
        {
          title: "1. Tính các mô-men của phân phối Rayleigh(θ)",
          body: R`Đặt $t = \dfrac{x}{\theta\sqrt{2}} \implies x = \theta\sqrt{2}\,t,\ dx = \theta\sqrt{2}\,dt$:
$$E[X] = \int_0^{+\infty} \frac{x^2}{\theta^2}e^{-x^2/(2\theta^2)}\,dx = \theta\sqrt{2}\int_0^{+\infty} 2t^2 e^{-t^2}\,dt = \theta\sqrt{2}\cdot\frac{\sqrt{\pi}}{2} = \theta\sqrt{\frac{\pi}{2}}.$$
Đặt $u = \dfrac{x^2}{2\theta^2} \implies x^2 = 2\theta^2 u,\ \dfrac{x\,dx}{\theta^2} = du$:
$$E[X^2] = \int_0^{+\infty} 2\theta^2 u e^{-u}\,du = 2\theta^2\,\Gamma(2) = 2\theta^2.$$`
        },
        {
          title: "2. Kiểm tra θ̂₁ và θ̂₂",
          body: R`- Với $\hat{\theta}_1 = \overline{X}$:
$$E[\hat{\theta}_1] = \frac{1}{n}\sum_{i=1}^n E[X_i] = \theta\sqrt{\frac{\pi}{2}} \neq \theta \implies \hat{\theta}_1 \text{ bị chệch cho } \theta.$$
(Muốn không chệch, có thể nhân thêm hằng số hiệu chỉnh $c = \sqrt{\dfrac{2}{\pi}}$ để được $c\hat{\theta}_1$.)<br>- Với $\hat{\theta}_2$: đặt $Y = \hat{\theta}_2^2 = \dfrac{1}{2n}\sum_{i=1}^n X_i^2$. Ta có:
$$E[Y] = \frac{1}{2n}\sum_{i=1}^n E[X_i^2] = \frac{1}{2n}\cdot n \cdot 2\theta^2 = \theta^2.$$
Vậy $\hat{\theta}_2^2$ là ước lượng không chệch của $\theta^2$. Tuy nhiên $Y$ là biến ngẫu nhiên dương không suy biến ($D[Y] > 0$) và hàm $g(y) = \sqrt{y}$ lõm chặt trên $(0; +\infty)$, nên theo bất đẳng thức Jensen:
$$E[\hat{\theta}_2] = E[\sqrt{Y}] < \sqrt{E[Y]} = \sqrt{\theta^2} = \theta.$$
(Chính xác hơn, $\dfrac{2nY}{\theta^2} \sim \chi^2(2n)$ nên $E[\hat{\theta}_2] = \dfrac{\theta}{\sqrt{n}}\dfrac{\Gamma(n+1/2)}{\Gamma(n)} < \theta$ với mọi $n$ hữu hạn; tuy nhiên $\hat{\theta}_2$ vẫn là ước lượng vững của $\theta$ khi $n\to\infty$.)`
        }
      ],
      finalAnswer: R`Cả $\hat{\theta}_1$ ($E[\hat{\theta}_1] = \theta\sqrt{\pi/2} \neq \theta$) và $\hat{\theta}_2$ ($E[\hat{\theta}_2] < \theta$ do BĐT Jensen) đều <b>không</b> là ước lượng không chệch của $\theta$ (chỉ có $\hat{\theta}_2^2$ không chệch cho $\theta^2$).`
    },
    {
      chapterId: 4,
      problemTypeId: "4.2",
      id: "bt-4-4",
      source: "Bài tập 4 – Chương 4 (tr. 256–257, có gợi ý)",
      title: "So sánh tính vững của trung bình mẫu đầy đủ θ̂₁ và bỏ phần tử đầu θ̂₂",
      statement: R`Cho $X$ là biến ngẫu nhiên có hàm mật độ:<br>$$f(x;\theta) = \frac{1}{\theta}e^{-x/\theta}, \qquad x > 0,\ \theta > 0.$$<br>Lấy mẫu ngẫu nhiên $X_1, X_2, \dots, X_n$ độc lập từ $X$ ($n \ge 2$). Xét hai thống kê:<br>$$\hat{\theta}_1 = \overline{X} = \frac{1}{n}\sum_{i=1}^n X_i, \qquad \hat{\theta}_2 = \frac{1}{n-1}\sum_{i=2}^n X_i.$$<br>1. Chứng minh $\hat{\theta}_1$ là ước lượng vững của $\theta$.<br>2. So sánh tính vững của $\hat{\theta}_1$ và $\hat{\theta}_2$. (Bỏ đi phần tử đầu tiên trong mẫu có ảnh hưởng đến tính vững không?)`,
      hint: R`Phân phối mũ $\text{Exp}(\theta)$ có $E[X_i] = \theta$ và $D[X_i] = \theta^2$. Áp dụng bất đẳng thức Chebyshev cho cả hai thống kê.`,
      solutionSteps: [
        {
          title: "1. Chứng minh θ̂₁ là ước lượng vững của θ",
          body: R`Do $X_i \sim \text{Exp}(\theta)$ độc lập nên $E[X_i] = \theta$ và $D[X_i] = \theta^2$.<br>- Kỳ vọng: $E[\hat{\theta}_1] = \dfrac{1}{n}\sum_{i=1}^n E[X_i] = \theta \implies \hat{\theta}_1$ không chệch.<br>- Phương sai: $D[\hat{\theta}_1] = \dfrac{1}{n^2}\sum_{i=1}^n D[X_i] = \dfrac{n\theta^2}{n^2} = \dfrac{\theta^2}{n}$.<br>Áp dụng bất đẳng thức Chebyshev, với mọi $\varepsilon > 0$:
$$P(|\hat{\theta}_1 - \theta| \ge \varepsilon) = P(|\hat{\theta}_1 - E[\hat{\theta}_1]| \ge \varepsilon) \le \frac{D[\hat{\theta}_1]}{\varepsilon^2} = \frac{\theta^2}{n\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Vậy $\hat{\theta}_1 \xrightarrow{P} \theta$, tức $\hat{\theta}_1$ là ước lượng <b>vững</b> của $\theta$.`
        },
        {
          title: "2. Kiểm tra và so sánh tính vững của θ̂₂",
          body: R`- Kỳ vọng: $E[\hat{\theta}_2] = \dfrac{1}{n-1}\sum_{i=2}^n E[X_i] = \dfrac{(n-1)\theta}{n-1} = \theta \implies \hat{\theta}_2$ cũng không chệch.<br>- Phương sai: $D[\hat{\theta}_2] = \dfrac{1}{(n-1)^2}\sum_{i=2}^n D[X_i] = \dfrac{(n-1)\theta^2}{(n-1)^2} = \dfrac{\theta^2}{n-1}$.<br>Theo bất đẳng thức Chebyshev, với mọi $\varepsilon > 0$:
$$P(|\hat{\theta}_2 - \theta| \ge \varepsilon) \le \frac{D[\hat{\theta}_2]}{\varepsilon^2} = \frac{\theta^2}{(n-1)\varepsilon^2} \xrightarrow{n\to\infty} 0.$$
Vậy $\hat{\theta}_2$ <b>cũng là ước lượng vững</b> của $\theta$: bỏ đi $1$ phần tử đầu tiên không làm mất tính vững.<br><b>So sánh:</b> Với mọi $n \ge 2$, ta có $D[\hat{\theta}_1] = \dfrac{\theta^2}{n} < \dfrac{\theta^2}{n-1} = D[\hat{\theta}_2]$, nên $\hat{\theta}_1$ có phương sai nhỏ hơn (hiệu quả hơn và hội tụ nhanh hơn $\hat{\theta}_2$, dù tỷ số $\dfrac{D[\hat{\theta}_1]}{D[\hat{\theta}_2]} = \dfrac{n-1}{n} \to 1$ khi $n \to \infty$).`
        }
      ],
      finalAnswer: R`1) $\hat{\theta}_1$ không chệch và vững ($D[\hat{\theta}_1] = \dfrac{\theta^2}{n} \to 0$); 2) $\hat{\theta}_2$ vẫn là ước lượng vững ($D[\hat{\theta}_2] = \dfrac{\theta^2}{n-1} \to 0$), bỏ $1$ phần tử không làm mất tính vững nhưng làm phương sai lớn hơn ($\hat{\theta}_1$ hiệu quả hơn $\hat{\theta}_2$).`
    },
    {
      chapterId: 4,
      problemTypeId: "4.2",
      id: "bt-4-5",
      source: "Bài tập 5 – Chương 4 (tr. 260–261, có gợi ý)",
      title: "Kiểm tra tính hiệu quả (cận Cramér–Rao) cho ước lượng kỳ vọng phân phối mũ",
      statement: R`Cho biến ngẫu nhiên $X$ có hàm mật độ:<br>$$f(x;\theta) = \frac{1}{\theta}e^{-x/\theta}, \qquad x > 0,\ \theta > 0.$$<br>Lấy mẫu ngẫu nhiên $X_1, X_2, \dots, X_n$ độc lập từ $X$. Xét ước lượng $\hat{\theta} = \overline{X} = \dfrac{1}{n}\sum_{i=1}^n X_i$.<br>1. Chứng minh rằng $\hat{\theta}$ là ước lượng không chệch của $\theta$.<br>2. Tính phương sai $D[\hat{\theta}]$ và lượng thông tin Fisher $J_n(\theta)$.<br>3. Kiểm tra xem $\hat{\theta}$ có phải là ước lượng hiệu quả đối với $\theta$ hay không.`,
      hint: R`Với $X \sim \text{Exp}(\theta)$, ta có $E[X] = \theta$, $D[X] = \theta^2$ và $\ln f(x;\theta) = -\ln\theta - \dfrac{x}{\theta}$.`,
      solutionSteps: [
        {
          title: "1. Kiểm tra tính không chệch",
          body: R`Do $X_1, \dots, X_n$ i.i.d. với $E[X_i] = \theta$:
$$E[\hat{\theta}] = E\!\left[\frac{1}{n}\sum_{i=1}^n X_i\right] = \frac{1}{n}\sum_{i=1}^n E[X_i] = \frac{n\theta}{n} = \theta.$$
Vậy $\hat{\theta}$ là ước lượng không chệch của $\theta$.`
        },
        {
          title: "2. Tính phương sai D[θ̂] và thông tin Fisher J_n(θ)",
          body: R`- Phương sai của $\hat{\theta}$:
$$D[\hat{\theta}] = \frac{1}{n^2}\sum_{i=1}^n D[X_i] = \frac{n\theta^2}{n^2} = \frac{\theta^2}{n}.$$
- Lượng thông tin Fisher: ta có $\ln f(x;\theta) = -\ln\theta - \dfrac{x}{\theta}$, suy ra:
$$\frac{\partial \ln f(x;\theta)}{\partial \theta} = -\frac{1}{\theta} + \frac{x}{\theta^2} = \frac{x - \theta}{\theta^2}.$$
Thông tin Fisher cho $1$ quan sát:
$$J_1(\theta) = E\!\left[\left(\frac{\partial \ln f(X;\theta)}{\partial \theta}\right)^2\right] = E\!\left[\frac{(X-\theta)^2}{\theta^4}\right] = \frac{D[X]}{\theta^4} = \frac{\theta^2}{\theta^4} = \frac{1}{\theta^2}.$$
Với $n$ quan sát độc lập: $J_n(\theta) = n J_1(\theta) = \dfrac{n}{\theta^2}$.`
        },
        {
          title: "3. Kết luận về tính hiệu quả",
          body: R`Cận dưới Cramér–Rao bằng $\dfrac{1}{J_n(\theta)} = \dfrac{\theta^2}{n}$.<br>Vì $\hat{\theta}$ là ước lượng không chệch và đạt đúng cận dưới Cramér–Rao:
$$D[\hat{\theta}] = \frac{\theta^2}{n} = \frac{1}{J_n(\theta)},$$
nên $\hat{\theta}$ <b>là ước lượng hiệu quả</b> đối với $\theta$.`
        }
      ],
      finalAnswer: R`1) $E[\hat{\theta}] = \theta$ (không chệch); 2) $D[\hat{\theta}] = \dfrac{\theta^2}{n}$, $J_n(\theta) = \dfrac{n}{\theta^2}$; 3) $D[\hat{\theta}] = \dfrac{1}{J_n(\theta)}$ nên $\hat{\theta}$ là ước lượng <b>hiệu quả</b>.`
    },
    {
      chapterId: 4,
      problemTypeId: "4.2",
      id: "bt-4-6",
      source: "Bài tập 6 – Chương 4 (tr. 261–262, có gợi ý)",
      title: "So sánh hiệu quả của T₁ và T₂ khi ước lượng σ² trong N(μ, σ²) với μ đã biết",
      statement: R`Cho biến ngẫu nhiên $X \sim N(\mu, \sigma^2)$ với $\mu$ đã biết và $\sigma^2$ chưa biết. Mẫu ngẫu nhiên $X_1, \dots, X_n$ được lấy độc lập từ $X$. Xét hai thống kê:<br>$$T_1 = \frac{1}{n}\sum_{i=1}^n (X_i - \mu)^2, \qquad T_2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \overline{X})^2.$$<br>1. Chứng minh $T_2$ là ước lượng không chệch của $\sigma^2$.<br>2. Tính phương sai $D[T_1]$ và $D[T_2]$.<br>3. Tính lượng thông tin Fisher $J_n(\sigma^2)$ cho mô hình chuẩn khi $\mu$ biết.<br>4. So sánh $D[T_2]$ với $\dfrac{1}{J_n(\sigma^2)}$. Ước lượng nào hiệu quả hơn?`,
      hint: R`Sử dụng $E[(X_i-\mu)^2] = \sigma^2$, $D[(X_i-\mu)^2] = 2\sigma^4$ và $\dfrac{(n-1)T_2}{\sigma^2} \sim \chi^2(n-1)$ có phương sai $2(n-1)$.`,
      solutionSteps: [
        {
          title: "1. Chứng minh T₂ không chệch cho σ²",
          body: R`Dùng hằng đẳng thức $\sum_{i=1}^n (X_i - \overline{X})^2 = \sum_{i=1}^n (X_i - \mu)^2 - n(\overline{X} - \mu)^2$.<br>Vì $E[(X_i-\mu)^2] = \sigma^2$ và $E[(\overline{X}-\mu)^2] = D[\overline{X}] = \dfrac{\sigma^2}{n}$, ta có:
$$E\!\left[\sum_{i=1}^n (X_i - \overline{X})^2\right] = n\sigma^2 - n\cdot\frac{\sigma^2}{n} = (n-1)\sigma^2 \implies E[T_2] = \sigma^2.$$
(Lưu ý $T_1$ cũng không chệch vì $E[T_1] = \dfrac{1}{n}\cdot n\sigma^2 = \sigma^2$.)`
        },
        {
          title: "2. Tính phương sai D[T₁] và D[T₂]",
          body: R`- Vì $\dfrac{X_i-\mu}{\sigma} \sim N(0,1)$ nên $\dfrac{(X_i-\mu)^2}{\sigma^2} \sim \chi^2(1)$ có phương sai bằng $2$, suy ra $D[(X_i-\mu)^2] = 2\sigma^4$. Do các $X_i$ độc lập:
$$D[T_1] = \frac{1}{n^2}\sum_{i=1}^n D[(X_i-\mu)^2] = \frac{n \cdot 2\sigma^4}{n^2} = \frac{2\sigma^4}{n}.$$
- Với $T_2$: theo tính chất mẫu chuẩn, $\dfrac{(n-1)T_2}{\sigma^2} \sim \chi^2(n-1)$ có phương sai $2(n-1)$. Do đó:
$$D\!\left[\frac{(n-1)T_2}{\sigma^2}\right] = \frac{(n-1)^2}{\sigma^4}D[T_2] = 2(n-1) \implies D[T_2] = \frac{2\sigma^4}{n-1}.$$`
        },
        {
          title: "3. Thông tin Fisher J_n(σ²) và 4. So sánh hiệu quả",
          body: R`Đặt $\theta = \sigma^2$. Khi $\mu$ đã biết, log-hàm mật độ là $\ln f(x;\theta) = -\dfrac{1}{2}\ln(2\pi\theta) - \dfrac{(x-\mu)^2}{2\theta}$.<br>Đạo hàm theo $\theta = \sigma^2$:
$$\frac{\partial \ln f(x;\sigma^2)}{\partial \sigma^2} = -\frac{1}{2\sigma^2} + \frac{(x-\mu)^2}{2\sigma^4} = \frac{(x-\mu)^2 - \sigma^2}{2\sigma^4}.$$
Thông tin Fisher cho $1$ quan sát và $n$ quan sát:
$$J_1(\sigma^2) = E\!\left[\left(\frac{(X-\mu)^2 - \sigma^2}{2\sigma^4}\right)^2\right] = \frac{D[(X-\mu)^2]}{4\sigma^8} = \frac{2\sigma^4}{4\sigma^8} = \frac{1}{2\sigma^4} \implies J_n(\sigma^2) = \frac{n}{2\sigma^4}.$$
Suy ra cận dưới Cramér–Rao là $\dfrac{1}{J_n(\sigma^2)} = \dfrac{2\sigma^4}{n}$.<br><b>So sánh:</b> $D[T_1] = \dfrac{2\sigma^4}{n} = \dfrac{1}{J_n(\sigma^2)}$, còn $D[T_2] = \dfrac{2\sigma^4}{n-1} > \dfrac{2\sigma^4}{n} = \dfrac{1}{J_n(\sigma^2)}$.<br>Vậy khi $\mu$ đã biết, $T_1$ đạt cận Cramér–Rao nên <b>hiệu quả hơn $T_2$</b> (do $T_1$ khai thác đúng giá trị $\mu$ đã biết).`
        }
      ],
      finalAnswer: R`1) $E[T_2] = \sigma^2$; 2) $D[T_1] = \dfrac{2\sigma^4}{n}$, $D[T_2] = \dfrac{2\sigma^4}{n-1}$; 3) $J_n(\sigma^2) = \dfrac{n}{2\sigma^4}$; 4) $D[T_2] > \dfrac{1}{J_n(\sigma^2)} = D[T_1]$, nên $T_1$ hiệu quả hơn (đạt cận Cramér–Rao).`
    },
    {
      chapterId: 4,
      problemTypeId: "4.2",
      id: "bt-4-8",
      source: "Bài tập 8 – Chương 4 (tr. 265, có gợi ý)",
      title: "Tìm MLE, phương sai và tính xấp xỉ chuẩn cho phân phối Bernoulli(p)",
      statement: R`Giả sử $X_1, \dots, X_n$ là mẫu i.i.d. (độc lập cùng phân phối) từ phân phối $\text{Bernoulli}(p)$ (hoặc coi $X = \sum_{i=1}^n X_i \sim \text{Bin}(n, p)$).<br>1. Tìm ước lượng hợp lý cực đại (MLE) của tham số $p$.<br>2. Kiểm tra tính không chệch của MLE và tính phương sai của nó.<br>3. Chứng minh tính xấp xỉ chuẩn (asymptotic normality) của MLE: $\hat{p} \xrightarrow{D} N\!\left(p,\ \dfrac{p(1-p)}{n}\right)$.`,
      hint: R`Viết hàm hợp lý $L(p) = \prod_{i=1}^n p^{x_i}(1-p)^{1-x_i}$, lấy log thành $\ell(p)$ rồi giải $\ell'(p) = 0$.`,
      solutionSteps: [
        {
          title: "1. Tìm ước lượng hợp lý cực đại (MLE) của p",
          body: R`Đặt $k = \sum_{i=1}^n x_i$. Hàm hợp lý của mẫu $X_1, \dots, X_n$ là:
$$L(p) = \prod_{i=1}^n p^{x_i}(1-p)^{1-x_i} = p^k (1-p)^{n-k}, \qquad p \in (0; 1).$$
Lấy logarit tự nhiên: $\ell(p) = \ln L(p) = k\ln p + (n-k)\ln(1-p)$.<br>Đạo hàm theo $p$:
$$\ell'(p) = \frac{k}{p} - \frac{n-k}{1-p} = 0 \iff k(1-p) = (n-k)p \iff \hat{p} = \frac{k}{n} = \overline{X}.$$
Ta có $\ell''(p) = -\dfrac{k}{p^2} - \dfrac{n-k}{(1-p)^2} < 0$, nên $\hat{p}_{\text{MLE}} = \overline{X}$ là điểm cực đại duy nhất.`
        },
        {
          title: "2. Tính không chệch và phương sai của p̂",
          body: R`Với $X_i \sim \text{Bernoulli}(p)$, ta có $E[X_i] = p$ và $D[X_i] = p(1-p)$.<br>- Kỳ vọng: $E[\hat{p}] = \dfrac{1}{n}\sum_{i=1}^n E[X_i] = \dfrac{np}{n} = p \implies \hat{p}$ <b>không chệch</b>.<br>- Phương sai: $D[\hat{p}] = \dfrac{1}{n^2}\sum_{i=1}^n D[X_i] = \dfrac{np(1-p)}{n^2} = \dfrac{p(1-p)}{n}$.`
        },
        {
          title: "3. Chứng minh tính xấp xỉ chuẩn",
          body: R`Áp dụng Định lý giới hạn trung tâm (CLT) cho dãy biến ngẫu nhiên độc lập cùng phân phối $X_1, \dots, X_n$ có kỳ vọng $p$ và phương sai hữu hạn $p(1-p) > 0$:
$$\frac{\hat{p} - p}{\sqrt{p(1-p)/n}} = \frac{\overline{X} - p}{\sqrt{D[X_1]/n}} \xrightarrow{D} N(0, 1) \qquad (n \to \infty).$$
Do đó khi $n$ lớn, $\hat{p}$ có phân phối tiệm cận chuẩn $N\!\left(p,\ \dfrac{p(1-p)}{n}\right)$ (cũng phù hợp với thông tin Fisher $J_n(p) = \dfrac{n}{p(1-p)} \implies \dfrac{1}{J_n(p)} = \dfrac{p(1-p)}{n}$).`
        }
      ],
      finalAnswer: R`1) $\hat{p}_{\text{MLE}} = \overline{X} = \dfrac{1}{n}\sum_{i=1}^n X_i$; 2) Không chệch ($E[\hat{p}] = p$), $D[\hat{p}] = \dfrac{p(1-p)}{n}$; 3) Theo CLT, $\dfrac{\hat{p}-p}{\sqrt{p(1-p)/n}} \xrightarrow{D} N(0,1)$, tức $\hat{p}$ xấp xỉ $N\!\left(p, \dfrac{p(1-p)}{n}\right)$.`
    },
    {
      chapterId: 4,
      problemTypeId: "4.3",
      id: "bt-4-11",
      source: "Bài tập 11 – Chương 4 (tr. 293, có gợi ý)",
      title: "KTC 95% cho phương sai σ² và độ lệch chuẩn σ (chưa biết μ)",
      statement: R`Một nhóm sinh viên đo thời gian (giây) hoàn thành một thao tác máy tính, kết quả:<br>$$12{,}1;\ 11{,}9;\ 12{,}4;\ 11{,}8;\ 12{,}0;\ 12{,}3;\ 11{,}7;\ 12{,}2;\ 12{,}0;\ 11{,}9.$$<br>1. Tính trung bình mẫu $\overline{x}$ và phương sai mẫu $s^2$.<br>2. Dựng khoảng tin cậy $95\%$ cho phương sai $\sigma^2$ (giả sử dữ liệu chuẩn).<br>3. Từ đó, xác định khoảng tin cậy $95\%$ cho độ lệch chuẩn $\sigma$.`,
      hint: R`Vì $\mu$ chưa biết nên bậc tự do là $\nu = n - 1 = 9$. Tra Bảng 5 được $\chi^2(9;\ 0{,}025) \approx 19{,}0228$ và $\chi^2(9;\ 0{,}975) \approx 2{,}7004$.`,
      solutionSteps: [
        {
          title: "1. Tính trung bình mẫu x̄ và phương sai mẫu hiệu chỉnh s²",
          body: R`Với $n = 10$:<br>- Tổng mẫu: $\sum_{i=1}^{10} x_i = 12{,}1 + 11{,}9 + 12{,}4 + 11{,}8 + 12{,}0 + 12{,}3 + 11{,}7 + 12{,}2 + 12{,}0 + 11{,}9 = 120{,}3$.<br>- Trung bình mẫu: $\overline{x} = \dfrac{120{,}3}{10} = 12{,}03$ giây.<br>- Tổng bình phương độ lệch:
$$\sum_{i=1}^{10} (x_i - 12{,}03)^2 = 0{,}07^2 + (-0{,}13)^2 + 0{,}37^2 + (-0{,}23)^2 + (-0{,}03)^2 + 0{,}27^2 + (-0{,}33)^2 + 0{,}17^2 + (-0{,}03)^2 + (-0{,}13)^2 = 0{,}441.$$
- Phương sai mẫu hiệu chỉnh: $s^2 = \dfrac{0{,}441}{10 - 1} = \dfrac{0{,}441}{9} = 0{,}049\text{ giây}^2$ ($s \approx 0{,}2214$ giây).`
        },
        {
          title: "2. KTC 95% cho σ² và 3. KTC 95% cho σ",
          body: R`Do $\mu$ chưa biết, $\dfrac{(n-1)s^2}{\sigma^2} \sim \chi^2(9)$. Với $1-\alpha = 0{,}95$, tra Bảng 5 (đuôi phải):
$$\chi^2(9;\ 0{,}025) \approx 19{,}0228 \text{ (giá trị lớn)}, \qquad \chi^2(9;\ 0{,}975) \approx 2{,}7004 \text{ (giá trị nhỏ)}.$$
- KTC $95\%$ cho phương sai $\sigma^2$ (cận dưới chia $\chi^2$ lớn, cận trên chia $\chi^2$ nhỏ):
$$\sigma^2 \in \left(\frac{0{,}441}{19{,}0228};\ \frac{0{,}441}{2{,}7004}\right) \approx (0{,}02318;\ 0{,}16331)\text{ giây}^2.$$
- KTC $95\%$ cho độ lệch chuẩn $\sigma$ (lấy căn bậc hai hai đầu mút):
$$\sigma \in \left(\sqrt{0{,}02318};\ \sqrt{0{,}16331}\right) \approx (0{,}1523;\ 0{,}4041)\text{ giây}.$$`
        }
      ],
      finalAnswer: R`1) $\overline{x} = 12{,}03$, $s^2 = 0{,}049$; 2) $\sigma^2 \in (0{,}02318;\ 0{,}16331)$; 3) $\sigma \in (0{,}1523;\ 0{,}4041)\text{ giây}$.`
    },
    {
      chapterId: 4,
      problemTypeId: "4.4",
      id: "bt-4-15",
      source: "Bài tập 15 – Chương 4 (tr. 295)",
      title: "Ước lượng số khách hàng hài lòng tối thiểu (KTC một phía cho tỷ lệ)",
      statement: R`Một công ty nghiên cứu thị trường khảo sát mức độ hài lòng của khách hàng về một sản phẩm mới. Trong tổng số $N = 5\,000\,000$ khách hàng, người ta chọn ngẫu nhiên $n = 1\,200$ người để phỏng vấn, trong đó có $864$ người cho biết họ hài lòng với sản phẩm. Với mức độ tin cậy $95\%$, hãy ước lượng <b>số lượng tối thiểu</b> khách hàng hài lòng với sản phẩm trong toàn bộ thị trường.`,
      hint: R`Yêu cầu "số lượng tối thiểu" là KTC <b>một phía giới hạn dưới</b> ở mức $95\%$ ($\alpha = 0{,}05$), dùng phân vị $u_{0{,}05} = 1{,}645$ (chứ không phải $1{,}96$).`,
      solutionSteps: [
        {
          title: "1. Tỷ lệ mẫu và KTC một phía giới hạn dưới cho p",
          body: R`Tỷ lệ khách hàng hài lòng trong mẫu:
$$f = \frac{864}{1\,200} = 0{,}72.$$
Kiểm tra điều kiện xấp xỉ chuẩn: $nf = 864 \ge 5$, $n(1-f) = 336 \ge 5$.<br>Với độ tin cậy $1 - \alpha = 0{,}95 \implies \alpha = 0{,}05$, tra phân vị một phía $u_{0{,}05} = 1{,}645$ (chính xác $1{,}6449$):
$$p > f - u_{0{,}05}\sqrt{\frac{f(1-f)}{n}} = 0{,}72 - 1{,}645\sqrt{\frac{0{,}72 \cdot 0{,}28}{1\,200}} \approx 0{,}72 - 0{,}02132 = 0{,}69868.$$`
        },
        {
          title: "2. Suy ra số khách hàng hài lòng tối thiểu trong toàn thị trường",
          body: R`Nhân giới hạn dưới của tỷ lệ với quy mô thị trường $N = 5\,000\,000$:
$$N \cdot p_{\min} = 5\,000\,000 \times 0{,}698678 \approx 3\,493\,392\text{ khách hàng}$$
(nếu dùng phân vị chính xác $u_{0{,}05} \approx 1{,}64485$ thì ra $3\,493\,401$ khách hàng; nếu làm tròn $p_{\min} \approx 0{,}6987$ thì $3\,493\,500$ khách hàng).`
        }
      ],
      finalAnswer: R`Tỷ lệ hài lòng tối thiểu $p > 69{,}87\%$; số khách hàng hài lòng tối thiểu khoảng $3\,493\,392$ người (xấp xỉ $3{,}493$ triệu khách hàng).`
    },
    {
      chapterId: 4,
      problemTypeId: "4.4",
      id: "bt-4-16",
      source: "Bài tập 16 – Chương 4 (tr. 295)",
      title: "Ước lượng quần thể rùa biển bằng phương pháp Bắt – Đánh dấu – Bắt lại",
      statement: R`Để ước lượng số lượng cá thể rùa biển trong một khu bảo tồn, các nhà sinh học đánh dấu $M = 150$ con rùa rồi thả chúng về biển. Vài tuần sau, họ bắt ngẫu nhiên $n = 80$ con rùa và thấy có $m = 24$ con đã được đánh dấu. Với mức độ tin cậy $95\%$:<br>a) Hãy ước lượng tổng số rùa biển trong khu bảo tồn.<br>b) Nếu muốn sai số ước lượng không vượt quá $\varepsilon = 10$ cá thể ở mức tin cậy $95\%$, cần bắt lại ít nhất bao nhiêu con rùa trong lần thứ hai?`,
      hint: R`Đây là mô hình Capture–Recapture (Lincoln–Petersen): tỷ lệ đánh dấu $p = \dfrac{M}{N} \approx f = \dfrac{m}{n} \implies \hat{N} = \dfrac{Mn}{m}$. Lưu ý câu b) khi $N \approx 500$ hữu hạn thì cần dùng hệ số hiệu chỉnh tổng thể hữu hạn $\dfrac{N-n}{N-1}$.`,
      solutionSteps: [
        {
          title: "a) Ước lượng điểm và KTC 95% cho tổng số rùa N",
          body: R`Tỷ lệ rùa có đánh dấu trong mẫu bắt lại: $f = \dfrac{m}{n} = \dfrac{24}{80} = 0{,}30$.<br>Vì $p = \dfrac{M}{N} \approx f$, ước lượng điểm Lincoln–Petersen cho tổng số rùa biển là:
$$\hat{N} = \frac{M \cdot n}{m} = \frac{150 \times 80}{24} = 500\text{ con}$$
(ước lượng hiệu chỉnh Chapman cho mẫu vừa là $\hat{N}_C = \dfrac{(M+1)(n+1)}{m+1} - 1 = \dfrac{151\cdot 81}{25} - 1 \approx 488$ con).<br>Xây dựng KTC $95\%$ ($u_{0{,}025} = 1{,}96$) từ KTC của tỷ lệ $p = \dfrac{M}{N}$:<br>Sai số tỷ lệ: $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}30 \cdot 0{,}70}{80}} \approx 0{,}10042 \implies p \in (0{,}19958;\ 0{,}40042)$.<br>Vì $N = \dfrac{M}{p}$ nghịch biến theo $p$, KTC $95\%$ cho $N$ là:
$$N \in \left(\frac{150}{0{,}40042};\ \frac{150}{0{,}19958}\right) \approx (374{,}6;\ 751{,}6) \approx (375;\ 752)\text{ con}.$$
(Ghi chú: nếu dùng phương pháp Delta trực tiếp $\text{SE}(\hat{N}) = \sqrt{\dfrac{M^2 n(n-m)}{m^3}} \approx 85{,}39$, KTC đối xứng là $500 \pm 1{,}96\cdot 85{,}39 \approx (333;\ 667)$ con.)`
        },
        {
          title: "b) Số rùa cần bắt lại ở lần 2 để sai số không quá ε = 10 con",
          body: R`Theo phương pháp Delta cho $\hat{N} = \dfrac{Mn}{m}$ với phân phối siêu bội (bắt không hoàn lại $n$ cá thể từ tổng thể hữu hạn $\hat{N} \approx 500$, $p \approx f = 0{,}30$):
$$\text{Var}(\hat{N}) \approx \frac{\hat{N}^2(1-f)}{n f} \cdot \frac{\hat{N} - n}{\hat{N} - 1}.$$
Điều kiện sai số $u_{0{,}025}\sqrt{\text{Var}(\hat{N})} \le 10$:
- Nếu bỏ qua hệ số hiệu chỉnh tổng thể hữu hạn $\dfrac{\hat{N}-n}{\hat{N}-1}$: $n \ge \left(\dfrac{1{,}96 \cdot 500}{10}\right)^2 \dfrac{0{,}7}{0{,}3} \approx 22\,410$ con, vượt quá tổng số rùa hiện có ($\approx 500$) nên vô lý về mặt thực tế.<br>- Khi áp dụng đúng hệ số hiệu chỉnh tổng thể hữu hạn cho lấy mẫu không hoàn lại:
$$1{,}96\sqrt{\frac{500^2 \cdot (0{,}7/0{,}3)}{n} \cdot \frac{500 - n}{499}} \le 10 \iff \frac{500 - n}{n} \le \frac{100 \cdot 499}{1{,}96^2 \cdot 250\,000 \cdot (7/3)} \approx 0{,}022268.$$
Giải ra $500 \le 1{,}022268\,n \implies n \ge 489{,}11$, suy ra cần bắt lại ít nhất $n = 490$ con (gần như toàn bộ quần thể rùa để đạt sai số $\le 10$ con).`
        }
      ],
      finalAnswer: R`a) $\hat{N} = 500$ con, KTC $95\%$: $(375;\ 752)$ con (theo nghịch đảo KTC tỷ lệ); b) Với tổng thể hữu hạn $\hat{N} \approx 500$, cần bắt lại ít nhất $490$ con (nếu dùng công thức mẫu lớn không hiệu chỉnh tổng thể hữu hạn thì ra $22\,410$, không khả thi do $> \hat{N}$).`
    },
    {
      chapterId: 4,
      problemTypeId: "4.3",
      id: "bt-4-18",
      source: "Bài tập 18 – Chương 4 (tr. 295–296, có hướng dẫn)",
      title: "Ước lượng mức tiêu thụ điện năng trong một năm của 4.000 hộ dân cư",
      statement: R`Khảo sát lượng điện tiêu thụ hàng tháng (kWh/tháng) của $n = 400$ hộ gia đình:<br><table class="data-table center"><tr><th>Mức tiêu thụ (kWh/tháng)</th><td>50–100</td><td>100–150</td><td>150–200</td><td>200–250</td><td>250–300</td><td>300–350</td><td>350–400</td><td>400–450</td></tr><tr><th>Số hộ $n_i$</th><td>12</td><td>40</td><td>85</td><td>130</td><td>75</td><td>32</td><td>18</td><td>8</td></tr></table>Giả sử khu dân cư có tổng cộng $N = 4\,000$ hộ.<br>a) Hãy ước lượng mức tiêu thụ điện trung bình trong một năm (kWh/năm) của toàn khu dân cư với độ tin cậy $95\%$.<br>b) Nếu muốn ước lượng mức tiêu thụ điện trung bình của mỗi hộ trong tháng với độ tin cậy $99\%$ và độ chính xác là $480\text{ kWh/tháng}$, thì cần khảo sát thêm bao nhiêu hộ?`,
      hint: R`Trung điểm các lớp là $75, 125, 175, 225, 275, 325, 375, 425$. Để đổi sang năm cho toàn khu dân cư: nhân mức tháng với $12$ rồi nhân với $4\,000$ hộ.`,
      solutionSteps: [
        {
          title: "a) Tính đặc trưng mẫu theo tháng và quy đổi ra năm cho toàn khu dân cư",
          body: R`Với $n = 400$ và trung điểm $x'_i \in \{75, 125, 175, 225, 275, 325, 375, 425\}$:
$$\sum n_i x'_i = 91\,200 \implies \overline{x} = \frac{91\,200}{400} = 228{,}0\text{ kWh/tháng}.$$
$$\sum n_i (x'_i - \overline{x})^2 = 2\,111\,400 \implies s^2 = \frac{2\,111\,400}{399} \approx 5\,291{,}7293 \implies s \approx 72{,}7443\text{ kWh/tháng}.$$
Vì $n = 400 \ge 30$, với độ tin cậy $95\%$ ($u_{0{,}025} = 1{,}96$):
$$\varepsilon_{\text{tháng}} = 1{,}96 \cdot \frac{72{,}7443}{\sqrt{400}} \approx 7{,}1289\text{ kWh/tháng}.$$
KTC $95\%$ cho mức tiêu thụ trung bình $1$ hộ trong $1$ tháng: $(220{,}8711;\ 235{,}1289)\text{ kWh/tháng}$.<br>- Quy đổi sang $1$ năm cho $1$ hộ (nhân $12$): $\mu_{\text{năm, 1 hộ}} \in (2\,650{,}45;\ 2\,821{,}55)\text{ kWh/năm}$ (trung bình điểm $2\,736\text{ kWh/năm}$).<br>- Cho toàn khu dân cư $N = 4\,000$ hộ trong $1$ năm (nhân $12 \times 4\,000 = 48\,000$):
$$\text{Tổng điện năng/năm} \in (10\,601\,811;\ 11\,286\,189)\text{ kWh/năm}$$
(tức khoảng $10{,}60$ đến $11{,}29$ triệu kWh/năm; ước lượng điểm $10\,944\,000$ kWh/năm).`
        },
        {
          title: "b) Số hộ cần khảo sát thêm ở độ tin cậy 99%",
          body: R`Với độ tin cậy $99\%$ hai phía ($u_{0{,}005} = 2{,}58$) và độ chính xác đề cho $\varepsilon_0 = 480\text{ kWh/tháng}$:
$$n_{\text{cần}} \ge \left(\frac{u_{0{,}005} \cdot s}{\varepsilon_0}\right)^2 = \left(\frac{2{,}58 \times 72{,}7443}{480}\right)^2 \approx (0{,}3910)^2 \approx 0{,}153 \implies n_{\text{cần}} = 1\text{ hộ}.$$
Vì đã khảo sát $400$ hộ ($\gg 1$) nên <b>không cần khảo sát thêm hộ nào</b> ($0$ hộ).<br><i>(Lưu ý tham khảo: nếu đề gốc có lỗi đánh máy và thực chất muốn $\varepsilon_0 = 480\text{ kWh/năm} = 40\text{ kWh/tháng}$ thì $n_{\text{cần}} = 23 \le 400$ vẫn không cần thêm; còn nếu muốn $\varepsilon_0 = 4{,}8\text{ kWh/tháng}$ thì cần $n_{\text{cần}} = 1\,529$, tức phải thêm $1\,129$ hộ.)</i>`
        }
      ],
      finalAnswer: R`a) Trung bình $1$ hộ: $2\,736\text{ kWh/năm}$, KTC $95\%$: $(2\,650{,}45;\ 2\,821{,}55)\text{ kWh/năm}$; toàn khu $4\,000$ hộ: $(10\,601\,811;\ 11\,286\,189)\text{ kWh/năm}$; b) Với $\varepsilon_0 = 480\text{ kWh/tháng}$, $n_{\text{cần}} = 1 < 400$ nên cần thêm $0$ hộ.`
    },
    {
      chapterId: 4,
      problemTypeId: "4.3",
      id: "bt-4-20",
      source: "Bài tập 20 – Chương 4 (tr. 297–298)",
      title: "Doanh thu 130 ngày của cửa hàng tiện lợi (KTC 2 phía, 1 phía, cỡ mẫu và σ²)",
      statement: R`Thống kê doanh thu hằng ngày (triệu đồng/ngày) của một cửa hàng tiện lợi trong $n = 130$ ngày:<br><table class="data-table center"><tr><th>Doanh thu $x_i$</th><td>40–50</td><td>50–60</td><td>60–70</td><td>70–80</td><td>80–90</td><td>90–100</td><td>100–110</td><td>110–130</td></tr><tr><th>Số ngày $n_i$</th><td>6</td><td>12</td><td>22</td><td>30</td><td>28</td><td>18</td><td>10</td><td>4</td></tr></table>a) Ước lượng doanh thu trung bình mỗi ngày và tìm KTC $95\%$ hai phía.<br>b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ với mức tin cậy $99\%$.<br>c) Muốn độ chính xác không quá $2{,}5$ triệu đồng (tin cậy $95\%$), tính kích thước mẫu cần thiết.<br>d) Ngày có doanh thu $\ge 90$ triệu là "ngày bán chạy". Tìm KTC đối xứng $95\%$ cho tỷ lệ ngày bán chạy.<br>e) Xây dựng KTC một phía (thấp hơn) $99\%$ cho tỷ lệ ngày bán chạy; nếu sai số tỷ lệ $\le 0{,}04$ (tin cậy $95\%$) cần tối thiểu bao nhiêu ngày?<br>f) Giả sử doanh thu $X \sim N(\mu, \sigma^2)$. Ước lượng $\sigma^2$ và tìm KTC $95\%$ cho $\sigma^2$ khi: (i) biết $\mu = 77$; (ii) chưa biết $\mu$.`,
      hint: R`Chú ý lớp cuối $110$–$130$ có trung điểm $120$. Số ngày bán chạy ($\ge 90$) là $18 + 10 + 4 = 32$.`,
      solutionSteps: [
        {
          title: "a, b, c) Đặc trưng mẫu, KTC và cỡ mẫu cho trung bình μ",
          body: R`Trung điểm các lớp: $45, 55, 65, 75, 85, 95, 105, 120$ với $n = 130$:<br>$\sum n_i x'_i = 10\,230 \implies \overline{x} = \dfrac{10\,230}{130} \approx 78{,}6923$ triệu đồng.<br>$\sum n_i (x'_i - \overline{x})^2 \approx 37\,727{,}6923 \implies s^2 = \dfrac{37\,727{,}6923}{129} \approx 292{,}4627 \implies s \approx 17{,}1015$ triệu đồng.<br>- <b>a) KTC $95\%$ hai phía ($u_{0{,}025} = 1{,}96$):</b> $\varepsilon = 1{,}96\cdot\dfrac{17{,}1015}{\sqrt{130}} \approx 2{,}9398 \implies \mu \in (75{,}7525;\ 81{,}6321)$ triệu.<br>- <b>b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):</b> sai số $2{,}33\cdot\dfrac{17{,}1015}{\sqrt{130}} \approx 3{,}4948$.<br>  Chặn trên: $(-\infty;\ 82{,}1871)$; Chặn dưới: $(75{,}1975;\ +\infty)$.<br>- <b>c) Cỡ mẫu ($\varepsilon_0 = 2{,}5$, $95\%$):</b> $n \ge \left(\dfrac{1{,}96 \times 17{,}1015}{2{,}5}\right)^2 \approx 179{,}76 \implies n = 180$ ngày.`
        },
        {
          title: "d, e) KTC và cỡ mẫu cho tỷ lệ ngày bán chạy p",
          body: R`Số ngày bán chạy ($\ge 90$ triệu): $k = 18 + 10 + 4 = 32 \implies f = \dfrac{32}{130} \approx 0{,}2462$.<br>- <b>d) KTC $95\%$ đối xứng:</b> $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}2462(1-0{,}2462)}{130}} \approx 0{,}0741 \implies p \in (0{,}1721;\ 0{,}3202)$.<br>- <b>e) KTC một phía (thấp hơn/chặn trên) $99\%$ ($u_{0{,}01} = 2{,}33$):</b><br>  $p < 0{,}2462 + 2{,}33\sqrt{\dfrac{0{,}2462\cdot 0{,}7538}{130}} \approx 0{,}3342$, tức khoảng $(0;\ 0{,}3342)$ (nếu hiểu theo cận dưới tối thiểu là $(0{,}1581;\ 1)$).<br>  Cỡ mẫu để $\varepsilon_p \le 0{,}04$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}04}\right)^2 0{,}2462(1-0{,}2462) \approx 445{,}65 \implies n = 446$ ngày.`
        },
        {
          title: "f) Ước lượng và KTC 95% cho phương sai σ²",
          body: R`- <b>(i) Biết $\mu = 77$:</b> $\sum n_i(x'_i - 77)^2 = 38\,100$, ước lượng $\hat{\sigma}^2 = \dfrac{38\,100}{130} \approx 293{,}0769$.<br>  Với $\nu = 130$: $\chi^2(130;\ 0{,}025) \approx 163{,}453$ (lớn), $\chi^2(130;\ 0{,}975) \approx 100{,}331$ (nhỏ).<br>  KTC $95\%$: $\sigma^2 \in \left(\dfrac{38\,100}{163{,}453};\ \dfrac{38\,100}{100{,}331}\right) \approx (233{,}09;\ 379{,}74)$.<br>- <b>(ii) Chưa biết $\mu$:</b> $(n-1)s^2 = 37\,727{,}6923$, $\nu = 129$, ước lượng $s^2 \approx 292{,}4627$.<br>  Với $\chi^2(129;\ 0{,}025) \approx 162{,}331$, $\chi^2(129;\ 0{,}975) \approx 99{,}453$:
  $$\sigma^2 \in \left(\frac{37\,727{,}6923}{162{,}331};\ \frac{37\,727{,}6923}{99{,}453}\right) \approx (232{,}41;\ 379{,}35).$$`
        }
      ],
      finalAnswer: R`a) $\overline{x}\approx 78{,}69$, $(75{,}75;\ 81{,}63)$; b) $(-\infty;\ 82{,}19)$ và $(75{,}20;\ +\infty)$; c) $180$ ngày; d) $f\approx 0{,}2462$, $(0{,}1721;\ 0{,}3202)$; e) $p < 0{,}3342$, $n = 446$ ngày; f) $(233{,}09;\ 379{,}74)$ và $(232{,}41;\ 379{,}35)$.`
    },
    {
      chapterId: 4,
      problemTypeId: "4.3",
      id: "bt-4-21",
      source: "Bài tập 21 – Chương 4 (tr. 298–299)",
      title: "Chi tiêu khách hàng chuỗi cà phê Hà Nội (nội suy ngưỡng 120 nghìn)",
      statement: R`Một chuỗi cà phê tại Hà Nội khảo sát mức chi tiêu mỗi khách hàng (nghìn đồng/lượt) với $n = 160$ khách:<br><table class="data-table center"><tr><th>Chi tiêu $x_i$</th><td>30–50</td><td>50–70</td><td>70–90</td><td>90–110</td><td>110–130</td><td>130–150</td><td>150–170</td><td>170–200</td></tr><tr><th>Số khách $n_i$</th><td>10</td><td>18</td><td>30</td><td>40</td><td>25</td><td>20</td><td>12</td><td>5</td></tr></table>a) Ước lượng mức chi tiêu trung bình và xây dựng KTC $95\%$ hai phía.<br>b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ mức $99\%$.<br>c) Muốn độ chính xác không quá $4$ nghìn đồng (tin cậy $95\%$), tính kích thước mẫu cần thiết.<br>d) Khách chi tiêu từ $120$ nghìn đồng trở lên là "khách hàng chi tiêu cao". Ước lượng tỷ lệ và tìm KTC đối xứng $95\%$ cho tỷ lệ này.<br>e) Xây dựng KTC một phía (thấp hơn) $99\%$ cho tỷ lệ khách chi tiêu cao; nếu sai số $\le 0{,}03$ (tin cậy $95\%$) cần tối thiểu bao nhiêu khách?<br>f) Giả sử chi tiêu $X \sim N(\mu, \sigma^2)$. Ước lượng $\sigma^2$ và tìm KTC $95\%$ cho $\sigma^2$ khi: (i) biết $\mu = 95$; (ii) chưa biết $\mu$.`,
      hint: R`Lớp cuối $170$–$200$ có trung điểm $185$. Ngưỡng $120$ nằm chính giữa lớp $110$–$130$ ($25$ khách), nên dùng nội suy tuyến tính đều: $25 \times \dfrac{130-120}{130-110} = 12{,}5$ khách.`,
      solutionSteps: [
        {
          title: "a, b, c) Đặc trưng mẫu, KTC và cỡ mẫu cho chi tiêu trung bình μ",
          body: R`Trung điểm các lớp: $40, 60, 80, 100, 120, 140, 160, 185$ với $n = 160$:<br>$\sum n_i x'_i = 16\,525 \implies \overline{x} = \dfrac{16\,525}{160} = 103{,}2813$ nghìn đồng.<br>$\sum n_i (x'_i - \overline{x})^2 \approx 196\,402{,}3438 \implies s^2 = \dfrac{196\,402{,}3438}{159} \approx 1\,235{,}2349 \implies s \approx 35{,}1459$ nghìn đồng.<br>- <b>a) KTC $95\%$ hai phía ($u_{0{,}025} = 1{,}96$):</b> $\varepsilon = 1{,}96\cdot\dfrac{35{,}1459}{\sqrt{160}} \approx 5{,}4459 \implies \mu \in (97{,}8353;\ 108{,}7272)$ nghìn đồng.<br>- <b>b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):</b> sai số $2{,}33\cdot\dfrac{35{,}1459}{\sqrt{160}} \approx 6{,}4740$.<br>  Chặn trên: $(-\infty;\ 109{,}7552)$; Chặn dưới: $(96{,}8073;\ +\infty)$.<br>- <b>c) Cỡ mẫu ($\varepsilon_0 = 4$, $95\%$):</b> $n \ge \left(\dfrac{1{,}96 \times 35{,}1459}{4}\right)^2 \approx 296{,}58 \implies n = 297$ khách hàng.`
        },
        {
          title: "d, e) Nội suy ngưỡng 120 nghìn, KTC và cỡ mẫu cho tỷ lệ p",
          body: R`Vì ngưỡng $120$ nằm giữa lớp $110$–$130$ (có $25$ khách), giả sử phân bố đều trong lớp (nội suy tuyến tính):<br>Số khách trong lớp $[110; 130)$ có chi tiêu $\ge 120$ là $25 \cdot \dfrac{130 - 120}{130 - 110} = 12{,}5$ khách.<br>Tổng số khách chi tiêu cao ($\ge 120$): $k = 12{,}5 + 20 + 12 + 5 = 49{,}5 \implies f = \dfrac{49{,}5}{160} \approx 0{,}3094$ ($30{,}94\%$).<br>- <b>d) KTC $95\%$ đối xứng:</b> $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}309375(1-0{,}309375)}{160}} \approx 0{,}0716 \implies p \in (0{,}2378;\ 0{,}3810)$.<br>- <b>e) KTC một phía (thấp hơn/chặn trên) $99\%$ ($u_{0{,}01} = 2{,}33$):</b><br>  $p < 0{,}309375 + 2{,}33\sqrt{\dfrac{0{,}309375\cdot 0{,}690625}{160}} \approx 0{,}3945$, tức $(0;\ 0{,}3945)$ (nếu xét cận dưới tối thiểu là $(0{,}2242;\ 1)$).<br>  Cỡ mẫu để $\varepsilon_p \le 0{,}03$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}03}\right)^2 0{,}309375(1-0{,}309375) \approx 912{,}11 \implies n = 913$ khách hàng.`
        },
        {
          title: "f) KTC 95% cho phương sai σ²",
          body: R`- <b>(i) Biết $\mu = 95$:</b> $\sum n_i(x'_i - 95)^2 = 207\,375$, ước lượng $\hat{\sigma}^2 = \dfrac{207\,375}{160} \approx 1\,296{,}0938$.<br>  Với $\nu = 160$: $\chi^2(160;\ 0{,}025) \approx 196{,}915$, $\chi^2(160;\ 0{,}975) \approx 126{,}870$.<br>  KTC $95\%$: $\sigma^2 \in \left(\dfrac{207\,375}{196{,}915};\ \dfrac{207\,375}{126{,}870}\right) \approx (1\,053{,}12;\ 1\,634{,}55)$.<br>- <b>(ii) Chưa biết $\mu$:</b> $(n-1)s^2 = 196\,402{,}3438$, $\nu = 159$, ước lượng $s^2 \approx 1\,235{,}2349$.<br>  Với $\chi^2(159;\ 0{,}025) \approx 195{,}805$, $\chi^2(159;\ 0{,}975) \approx 125{,}980$:
  $$\sigma^2 \in \left(\frac{196\,402{,}3438}{195{,}805};\ \frac{196\,402{,}3438}{125{,}980}\right) \approx (1\,003{,}05;\ 1\,559{,}00).$$`
        }
      ],
      finalAnswer: R`a) $\overline{x}\approx 103{,}28$, $(97{,}84;\ 108{,}73)$; b) $(-\infty;\ 109{,}76)$ và $(96{,}81;\ +\infty)$; c) $297$ khách; d) $f\approx 0{,}3094$, $(0{,}2378;\ 0{,}3810)$; e) $p < 0{,}3945$, $n = 913$ khách; f) $(1\,053{,}12;\ 1\,634{,}55)$ và $(1\,003{,}05;\ 1\,559{,}00)$.`
    },
    {
      chapterId: 4,
      problemTypeId: "4.3",
      id: "bt-4-22",
      source: "Bài tập 22 – Chương 4 (tr. 299–300)",
      title: "Thu nhập 200 hộ gia đình TP. Hà Nội (nội suy ngưỡng 25 triệu)",
      statement: R`Khảo sát thu nhập hằng tháng (triệu đồng/tháng) của $n = 200$ hộ gia đình tại một quận trung tâm Hà Nội:<br><table class="data-table center"><tr><th>Thu nhập $x_i$</th><td>8–12</td><td>12–16</td><td>16–20</td><td>20–24</td><td>24–28</td><td>28–32</td><td>32–40</td></tr><tr><th>Số hộ $n_i$</th><td>15</td><td>28</td><td>40</td><td>52</td><td>35</td><td>20</td><td>10</td></tr></table>a) Ước lượng thu nhập trung bình và xây dựng KTC $95\%$ hai phía.<br>b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ mức $99\%$.<br>c) Muốn độ chính xác không quá $1$ triệu đồng (tin cậy $95\%$), tính kích thước mẫu cần thiết.<br>d) Hộ có thu nhập $\ge 25$ triệu đồng là "hộ khá giả". Ước lượng tỷ lệ hộ khá giả và tìm KTC đối xứng $95\%$.<br>e) Xây dựng KTC một phía (thấp hơn) $99\%$ cho tỷ lệ hộ khá giả; nếu sai số $\le 0{,}05$ (tin cậy $95\%$) cần tối thiểu bao nhiêu hộ?<br>f) Giả sử thu nhập $X \sim N(\mu, \sigma^2)$. Ước lượng $\sigma^2$ và tìm KTC $95\%$ cho $\sigma^2$ khi: (i) biết $\mu = 20$; (ii) chưa biết $\mu$.`,
      hint: R`Lớp cuối $32$–$40$ có trung điểm $36$. Ngưỡng $25$ nằm trong lớp $24$–$28$ ($35$ hộ), nội suy tuyến tính đều cho $\dfrac{28-25}{28-24}\times 35 = 26{,}25$ hộ.`,
      solutionSteps: [
        {
          title: "a, b, c) Đặc trưng mẫu, KTC và cỡ mẫu cho thu nhập trung bình μ",
          body: R`Trung điểm các lớp: $10, 14, 18, 22, 26, 30, 36$ với $n = 200$:<br>$\sum n_i x'_i = 4\,276 \implies \overline{x} = \dfrac{4\,276}{200} = 21{,}38$ triệu đồng.<br>$\sum n_i (x'_i - \overline{x})^2 = 8\,315{,}12 \implies s^2 = \dfrac{8\,315{,}12}{199} \approx 41{,}7845 \implies s \approx 6{,}4641$ triệu đồng.<br>- <b>a) KTC $95\%$ hai phía ($u_{0{,}025} = 1{,}96$):</b> $\varepsilon = 1{,}96\cdot\dfrac{6{,}4641}{\sqrt{200}} \approx 0{,}8959 \implies \mu \in (20{,}4841;\ 22{,}2759)$ triệu.<br>- <b>b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):</b> sai số $2{,}33\cdot\dfrac{6{,}4641}{\sqrt{200}} \approx 1{,}0650$.<br>  Chặn trên: $(-\infty;\ 22{,}4450)$; Chặn dưới: $(20{,}3150;\ +\infty)$.<br>- <b>c) Cỡ mẫu ($\varepsilon_0 = 1$, $95\%$):</b> $n \ge \left(\dfrac{1{,}96 \times 6{,}4641}{1}\right)^2 \approx 160{,}52 \implies n = 161$ hộ.`
        },
        {
          title: "d, e) Nội suy ngưỡng 25 triệu, KTC và cỡ mẫu cho tỷ lệ hộ khá giả",
          body: R`Ngưỡng $25$ nằm trong lớp $24$–$28$ (có $35$ hộ). Theo nội suy tuyến tính đều, số hộ có thu nhập $\ge 25$ trong lớp này là $35 \cdot \dfrac{28 - 25}{28 - 24} = 26{,}25$ hộ.<br>Tổng số hộ khá giả ($\ge 25$): $k = 26{,}25 + 20 + 10 = 56{,}25 \implies f = \dfrac{56{,}25}{200} = 0{,}28125$ ($28{,}13\%$).<br>- <b>d) KTC $95\%$ đối xứng:</b> $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}28125(1-0{,}28125)}{200}} \approx 0{,}0623 \implies p \in (0{,}2189;\ 0{,}3436)$.<br>- <b>e) KTC một phía (thấp hơn/chặn trên) $99\%$ ($u_{0{,}01} = 2{,}33$):</b><br>  $p < 0{,}28125 + 2{,}33\sqrt{\dfrac{0{,}28125\cdot 0{,}71875}{200}} \approx 0{,}3553$, tức $(0;\ 0{,}3553)$ (nếu xét cận dưới tối thiểu là $(0{,}2072;\ 1)$).<br>  Cỡ mẫu để $\varepsilon_p \le 0{,}05$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}05}\right)^2 0{,}28125(1-0{,}28125) \approx 310{,}63 \implies n = 311$ hộ.`
        },
        {
          title: "f) KTC 95% cho phương sai σ²",
          body: R`- <b>(i) Biết $\mu = 20$:</b> $\sum n_i(x'_i - 20)^2 = 8\,696$, ước lượng $\hat{\sigma}^2 = \dfrac{8\,696}{200} = 43{,}48$.<br>  Với $\nu = 200$: $\chi^2(200;\ 0{,}025) \approx 241{,}058$, $\chi^2(200;\ 0{,}975) \approx 162{,}728$.<br>  KTC $95\%$: $\sigma^2 \in \left(\dfrac{8\,696}{241{,}058};\ \dfrac{8\,696}{162{,}728}\right) \approx (36{,}07;\ 53{,}44)$.<br>- <b>(ii) Chưa biết $\mu$:</b> $(n-1)s^2 = 8\,315{,}12$, $\nu = 199$, ước lượng $s^2 \approx 41{,}7845$.<br>  Với $\chi^2(199;\ 0{,}025) \approx 239{,}960$, $\chi^2(199;\ 0{,}975) \approx 161{,}826$:
  $$\sigma^2 \in \left(\frac{8\,315{,}12}{239{,}960};\ \frac{8\,315{,}12}{161{,}826}\right) \approx (34{,}65;\ 51{,}38).$$`
        }
      ],
      finalAnswer: R`a) $\overline{x} = 21{,}38$, $(20{,}48;\ 22{,}28)$; b) $(-\infty;\ 22{,}45)$ và $(20{,}32;\ +\infty)$; c) $161$ hộ; d) $f = 0{,}28125$, $(0{,}2189;\ 0{,}3436)$; e) $p < 0{,}3553$, $n = 311$ hộ; f) $(36{,}07;\ 53{,}44)$ và $(34{,}65;\ 51{,}38)$.`
    },
    {
      chapterId: 4,
      problemTypeId: "4.3",
      id: "bt-4-23",
      source: "Bài tập 23 – Chương 4 (tr. 300–301)",
      title: "Thời gian phục hồi sau phẫu thuật nội soi của 95 bệnh nhân",
      statement: R`Thống kê thời gian phục hồi sau phẫu thuật (ngày) của $n = 95$ bệnh nhân:<br><table class="data-table center"><tr><th>Thời gian $x_i$</th><td>4–6</td><td>6–8</td><td>8–10</td><td>10–12</td><td>12–14</td><td>14–16</td><td>16–20</td></tr><tr><th>Số bệnh nhân $n_i$</th><td>6</td><td>12</td><td>20</td><td>25</td><td>18</td><td>10</td><td>4</td></tr></table>a) Ước lượng thời gian phục hồi trung bình và xây dựng KTC $95\%$ hai phía.<br>b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ mức $99\%$.<br>c) Muốn độ chính xác không quá $0{,}8$ ngày (tin cậy $95\%$), tính kích thước mẫu tối thiểu.<br>d) Bệnh nhân phục hồi dưới $10$ ngày là "phục hồi nhanh". Ước lượng tỷ lệ và tìm KTC đối xứng $95\%$.<br>e) Xây dựng KTC một phía (trên) $99\%$ cho tỷ lệ phục hồi nhanh; nếu sai số $\le 0{,}06$ (tin cậy $95\%$) cần ít nhất bao nhiêu bệnh nhân?<br>f) Giả sử thời gian phục hồi $X \sim N(\mu, \sigma^2)$. Ước lượng $\sigma^2$ và tìm KTC $95\%$ cho $\sigma^2$ khi: (i) biết $\mu = 10$; (ii) chưa biết $\mu$.`,
      hint: R`Lớp cuối $16$–$20$ có trung điểm $18$. Số bệnh nhân phục hồi dưới $10$ ngày là $6 + 12 + 20 = 38$.`,
      solutionSteps: [
        {
          title: "a, b, c) Đặc trưng mẫu, KTC và cỡ mẫu cho trung bình μ",
          body: R`Trung điểm các lớp: $5, 7, 9, 11, 13, 15, 18$ với $n = 95$:<br>$\sum n_i x'_i = 1\,025 \implies \overline{x} = \dfrac{1\,025}{95} \approx 10{,}7895$ ngày.<br>$\sum n_i (x'_i - \overline{x})^2 \approx 911{,}7895 \implies s^2 = \dfrac{911{,}7895}{94} \approx 9{,}6999 \implies s \approx 3{,}1145$ ngày.<br>- <b>a) KTC $95\%$ hai phía ($u_{0{,}025} = 1{,}96$):</b> $\varepsilon = 1{,}96\cdot\dfrac{3{,}1145}{\sqrt{95}} \approx 0{,}6263 \implies \mu \in (10{,}1632;\ 11{,}4158)$ ngày.<br>- <b>b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):</b> sai số $2{,}33\cdot\dfrac{3{,}1145}{\sqrt{95}} \approx 0{,}7445$.<br>  Chặn trên: $(-\infty;\ 11{,}5340)$; Chặn dưới: $(10{,}0450;\ +\infty)$.<br>- <b>c) Cỡ mẫu ($\varepsilon_0 = 0{,}8$, $95\%$):</b> $n \ge \left(\dfrac{1{,}96 \times 3{,}1145}{0{,}8}\right)^2 \approx 58{,}22 \implies n = 59$ bệnh nhân.`
        },
        {
          title: "d, e) KTC và cỡ mẫu cho tỷ lệ phục hồi nhanh p",
          body: R`Số bệnh nhân phục hồi dưới $10$ ngày: $k = 6 + 12 + 20 = 38 \implies f = \dfrac{38}{95} = 0{,}40$.<br>- <b>d) KTC $95\%$ đối xứng:</b> $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}40 \cdot 0{,}60}{95}} \approx 0{,}0985 \implies p \in (0{,}3015;\ 0{,}4985)$.<br>- <b>e) KTC một phía (trên) $99\%$ ($u_{0{,}01} = 2{,}33$):</b><br>  KTC chặn trên (giá trị tối đa): $p < 0{,}40 + 2{,}33\sqrt{\dfrac{0{,}40\cdot 0{,}60}{95}} \approx 0{,}5171$, tức $(0;\ 0{,}5171)$ (nếu hiểu phía trên tức chặn dưới $p > 0{,}2829$ thì khoảng là $(0{,}2829;\ 1)$).<br>  Cỡ mẫu để $\varepsilon_p \le 0{,}06$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}06}\right)^2 0{,}40\cdot 0{,}60 \approx 256{,}11 \implies n = 257$ bệnh nhân.`
        },
        {
          title: "f) KTC 95% cho phương sai σ²",
          body: R`- <b>(i) Biết $\mu = 10$:</b> $\sum n_i(x'_i - 10)^2 = 971$, ước lượng $\hat{\sigma}^2 = \dfrac{971}{95} \approx 10{,}2211$.<br>  Với $\nu = 95$: $\chi^2(95;\ 0{,}025) \approx 123{,}858$, $\chi^2(95;\ 0{,}975) \approx 69{,}925$.<br>  KTC $95\%$: $\sigma^2 \in \left(\dfrac{971}{123{,}858};\ \dfrac{971}{69{,}925}\right) \approx (7{,}8396;\ 13{,}8863)$.<br>- <b>(ii) Chưa biết $\mu$:</b> $(n-1)s^2 \approx 911{,}7895$, $\nu = 94$, ước lượng $s^2 \approx 9{,}6999$.<br>  Với $\chi^2(94;\ 0{,}025) \approx 122{,}715$, $\chi^2(94;\ 0{,}975) \approx 69{,}068$:
  $$\sigma^2 \in \left(\frac{911{,}7895}{122{,}715};\ \frac{911{,}7895}{69{,}068}\right) \approx (7{,}4301;\ 13{,}2014).$$`
        }
      ],
      finalAnswer: R`a) $\overline{x}\approx 10{,}79$, $(10{,}163;\ 11{,}416)$; b) $(-\infty;\ 11{,}534)$ và $(10{,}045;\ +\infty)$; c) $59$; d) $f = 0{,}40$, $(0{,}3015;\ 0{,}4985)$; e) $p < 0{,}5171$, $n = 257$; f) $(7{,}840;\ 13{,}886)$ và $(7{,}430;\ 13{,}201)$.`
    },
    {
      chapterId: 4,
      problemTypeId: "4.3",
      id: "bt-4-24",
      source: "Bài tập 24 – Chương 4 (tr. 301–302)",
      title: "Thời gian sử dụng ma túy và tỷ lệ nhiễm HIV (n = 180)",
      statement: R`Khảo sát tình trạng sức khỏe của $n = 180$ người nghiện ma túy tại một địa phương:<br><table class="data-table center"><tr><th>Số năm sử dụng $x_i$</th><td>1–2</td><td>2–4</td><td>4–6</td><td>6–8</td><td>8–10</td><td>10–14</td></tr><tr><th>Số người $n_i$</th><td>24</td><td>38</td><td>46</td><td>32</td><td>25</td><td>15</td></tr></table>Trong số $180$ người này có $52$ người dương tính với HIV.<br>a) Ước lượng thời gian sử dụng trung bình và xây dựng KTC $95\%$ hai phía.<br>b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ mức $99\%$.<br>c) Muốn độ chính xác không quá $0{,}6$ năm (tin cậy $95\%$), tính kích thước mẫu cần thiết.<br>d) Ước lượng tỷ lệ nhiễm HIV và xây dựng KTC đối xứng $95\%$.<br>e) Xây dựng KTC một phía (thấp hơn) $99\%$ cho tỷ lệ nhiễm HIV; nếu sai số $\le 0{,}03$ (tin cậy $95\%$) cần tối thiểu bao nhiêu người?<br>f) Giả sử $X \sim N(\mu, \sigma^2)$. Ước lượng $\sigma^2$ và tìm KTC $95\%$ cho $\sigma^2$ khi: (i) biết $\mu = 5$; (ii) chưa biết $\mu$.<br>g) Thảo luận mối liên hệ giữa thời gian sử dụng ma túy, nguy cơ nhiễm HIV và tác động của cai nghiện sớm.<br>h) Đề xuất thiết kế khảo sát tương tự cho người nghiện chơi game.`,
      hint: R`Chú ý độ rộng các lớp không đều: lớp $1$–$2$ có trung điểm $1{,}5$; lớp $10$–$14$ có trung điểm $12$.`,
      solutionSteps: [
        {
          title: "a, b, c) Đặc trưng mẫu, KTC và cỡ mẫu cho thời gian sử dụng trung bình μ",
          body: R`Trung điểm các lớp: $1{,}5;\ 3;\ 5;\ 7;\ 9;\ 12$ với $n = 180$:<br>$\sum n_i x'_i = 1\,009 \implies \overline{x} = \dfrac{1\,009}{180} \approx 5{,}6056$ năm.<br>$\sum n_i (x'_i - \overline{x})^2 \approx 1\,642{,}9944 \implies s^2 = \dfrac{1\,642{,}9944}{179} \approx 9{,}1787 \implies s \approx 3{,}0296$ năm.<br>- <b>a) KTC $95\%$ hai phía ($u_{0{,}025} = 1{,}96$):</b> $\varepsilon = 1{,}96\cdot\dfrac{3{,}0296}{\sqrt{180}} \approx 0{,}4426 \implies \mu \in (5{,}1630;\ 6{,}0482)$ năm.<br>- <b>b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):</b> sai số $2{,}33\cdot\dfrac{3{,}0296}{\sqrt{180}} \approx 0{,}5262$.<br>  Chặn trên: $(-\infty;\ 6{,}1317)$; Chặn dưới: $(5{,}0794;\ +\infty)$.<br>- <b>c) Cỡ mẫu ($\varepsilon_0 = 0{,}6$, $95\%$):</b> $n \ge \left(\dfrac{1{,}96 \times 3{,}0296}{0{,}6}\right)^2 \approx 97{,}94 \implies n = 98$ người.`
        },
        {
          title: "d, e) KTC và cỡ mẫu cho tỷ lệ nhiễm HIV",
          body: R`Tỷ lệ nhiễm HIV mẫu: $f = \dfrac{52}{180} \approx 0{,}2889$ ($28{,}89\%$).<br>- <b>d) KTC $95\%$ đối xứng:</b> $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}2889(1-0{,}2889)}{180}} \approx 0{,}0662 \implies p \in (0{,}2227;\ 0{,}3551)$.<br>- <b>e) KTC một phía (thấp hơn/chặn trên) $99\%$ ($u_{0{,}01} = 2{,}33$):</b><br>  $p < 0{,}2889 + 2{,}33\sqrt{\dfrac{0{,}2889\cdot 0{,}7111}{180}} \approx 0{,}3676$, tức $(0;\ 0{,}3676)$ (cận dưới tối thiểu tương ứng là $(0{,}2102;\ 1)$).<br>  Cỡ mẫu để $\varepsilon_p \le 0{,}03$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}03}\right)^2 0{,}2889(1-0{,}2889) \approx 876{,}74 \implies n = 877$ người.`
        },
        {
          title: "f) KTC 95% cho phương sai σ² và g, h) Thảo luận – Mở rộng",
          body: R`- <b>f(i) Biết $\mu = 5$:</b> $\sum n_i(x'_i - 5)^2 = 1\,709$, $\hat{\sigma}^2 = \dfrac{1\,709}{180} \approx 9{,}4944$. Với $\nu = 180$, $\chi^2(180;\ 0{,}025) \approx 219{,}044$, $\chi^2(180;\ 0{,}975) \approx 144{,}741 \implies \sigma^2 \in (7{,}8021;\ 11{,}8073)$.<br>- <b>f(ii) Chưa biết $\mu$:</b> $(n-1)s^2 \approx 1\,642{,}9944$, $\nu = 179$, $\chi^2(179;\ 0{,}025) \approx 217{,}941$, $\chi^2(179;\ 0{,}975) \approx 143{,}845 \implies \sigma^2 \in (7{,}5387;\ 11{,}4220)$.<br>- <b>g) Thảo luận:</b> Thời gian nghiện trung bình cao ($5{,}61$ năm) đi kèm tỷ lệ nhiễm HIV rất đáng lo ngại ($28{,}89\%$), phản ánh phơi nhiễm tích lũy tăng theo thời gian. Cai nghiện và can thiệp y tế sớm giúp rút ngắn thời gian tiếp xúc, kéo giảm đáng kể nguy cơ lây nhiễm HIV. Cộng đồng cần phòng ngừa từ sớm, tránh xa ma túy và hỗ trợ người bệnh điều trị thay vì kỳ thị.<br>- <b>h) Thiết kế khảo sát nghiện chơi game:</b> Chọn ngẫu nhiên $n \ge 150$ người, ghi nhận biến $X$ (số giờ chơi/ngày hoặc số năm nghiện) theo bảng ghép nhóm và biến định tính $Y$ (dấu hiệu suy giảm sức khỏe/rối loạn giấc ngủ), sau đó áp dụng y hệt quy trình tính $\overline{x}, s^2, f$ và các KTC $95\%/99\%$.`
        }
      ],
      finalAnswer: R`a) $\overline{x}\approx 5{,}6056$, $(5{,}1630;\ 6{,}0482)$; b) $(-\infty;\ 6{,}1317)$ và $(5{,}0794;\ +\infty)$; c) $98$; d) $f\approx 0{,}2889$, $(0{,}2227;\ 0{,}3551)$; e) $p < 0{,}3676$, $n = 877$; f) $(7{,}802;\ 11{,}807)$ và $(7{,}539;\ 11{,}422)$.`
    },
    {
      chapterId: 4,
      problemTypeId: "4.3",
      id: "bt-4-25",
      source: "Bài tập 25 – Chương 4 (tr. 302–303)",
      title: "Bảng 2 chiều thời gian nghiện X và chỉ số sức khỏe Y (150 người)",
      statement: R`Khảo sát tại Trung tâm cai nghiện tự nguyện TP.HCM ghi nhận hai chỉ tiêu $X$ (số năm sử dụng ma túy) và $Y$ (chỉ số tình trạng sức khỏe):<br><table class="data-table center"><tr><th>$Y \backslash X$</th><td>0–2</td><td>2–4</td><td>4–6</td><td>6–8</td><td>8–10</td></tr><tr><th>200–400</th><td>5</td><td>10</td><td>8</td><td>2</td><td>0</td></tr><tr><th>400–600</th><td>8</td><td>15</td><td>18</td><td>6</td><td>3</td></tr><tr><th>600–800</th><td>6</td><td>10</td><td>22</td><td>10</td><td>4</td></tr><tr><th>800–1000</th><td>1</td><td>3</td><td>8</td><td>6</td><td>4</td></tr></table>Đề bài ghi tổng cộng khảo sát $n = 150$ người (lưu ý tổng tần số thực tế trong bảng là $\sum n_{ij} = 149$).<br>a) Ước lượng thời gian sử dụng trung bình với độ tin cậy $95\%$ đối xứng.<br>b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu$ mức $99\%$.<br>c) Muốn độ chính xác không quá $0{,}6$ năm (tin cậy $95\%$), tính kích thước mẫu cần thiết.<br>d) Ước lượng tỷ lệ nhiễm HIV và KTC đối xứng $95\%$ (giả sử trong $150$ người có $54$ người dương tính HIV).<br>e) KTC một phía (thấp hơn) $99\%$ cho tỷ lệ nhiễm HIV; nếu sai số $\le 0{,}03$ ($95\%$) cần tối thiểu bao nhiêu người?<br>f) Giả sử $X \sim N(\mu, \sigma^2)$. Ước lượng $\sigma^2$ và KTC $95\%$ cho $\sigma^2$ khi: (i) biết $\mu = 5$; (ii) chưa biết $\mu$.<br>g) Thảo luận xu hướng $Y$ theo $X$ và ý nghĩa của việc cai nghiện sớm.`,
      hint: R`Cộng theo từng cột để lấy phân bố biên của $X$: $n_X = [20, 38, 56, 24, 11]$ (tổng thực tế $149$). Câu d, e dùng đúng giả thiết $54/150 = 0{,}36$ của đề bài.`,
      solutionSteps: [
        {
          title: "a, b, c) Phân bố biên của X, KTC và cỡ mẫu cho μ",
          body: R`Cộng tần số theo cột, phân bố biên của $X$ với trung điểm $x'_j \in \{1, 3, 5, 7, 9\}$ là $n_j \in \{20, 38, 56, 24, 11\}$ (tổng $n_{\text{bảng}} = 149$; dùng đúng $149$ để bảo toàn trọng số bảng):<br>$\sum n_j x'_j = 681 \implies \overline{x} = \dfrac{681}{149} \approx 4{,}5705$ năm.<br>$\sum n_j (x'_j - \overline{x})^2 \approx 716{,}5101 \implies s^2 = \dfrac{716{,}5101}{148} \approx 4{,}8413 \implies s \approx 2{,}2003$ năm.<br>- <b>a) KTC $95\%$ đối xứng ($u_{0{,}025} = 1{,}96$):</b> $\varepsilon = 1{,}96\cdot\dfrac{2{,}2003}{\sqrt{149}} \approx 0{,}3533 \implies \mu \in (4{,}2172;\ 4{,}9238)$ năm.<br>- <b>b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):</b> sai số $2{,}33\cdot\dfrac{2{,}2003}{\sqrt{149}} \approx 0{,}4200$.<br>  Chặn trên: $(-\infty;\ 4{,}9905)$; Chặn dưới: $(4{,}1505;\ +\infty)$.<br>- <b>c) Cỡ mẫu ($\varepsilon_0 = 0{,}6$, $95\%$):</b> $n \ge \left(\dfrac{1{,}96 \times 2{,}2003}{0{,}6}\right)^2 \approx 51{,}66 \implies n = 52$ người.`
        },
        {
          title: "d, e) Tỷ lệ nhiễm HIV (54/150) và cỡ mẫu",
          body: R`Theo giả thiết trong ngoặc, $k = 54$ trên $n = 150 \implies f = \dfrac{54}{150} = 0{,}36$ ($36\%$).<br>- <b>d) KTC $95\%$ đối xứng:</b> $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}36 \cdot 0{,}64}{150}} \approx 0{,}0768 \implies p \in (0{,}2832;\ 0{,}4368)$.<br>- <b>e) KTC một phía (thấp hơn/chặn trên) $99\%$ ($u_{0{,}01} = 2{,}33$):</b><br>  $p < 0{,}36 + 2{,}33\sqrt{\dfrac{0{,}36\cdot 0{,}64}{150}} \approx 0{,}4513$, tức $(0;\ 0{,}4513)$ (cận dưới tối thiểu là $(0{,}2687;\ 1)$).<br>  Cỡ mẫu để $\varepsilon_p \le 0{,}03$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}03}\right)^2 0{,}36\cdot 0{,}64 \approx 983{,}45 \implies n = 984$ người.`
        },
        {
          title: "f) KTC 95% cho phương sai σ² và g) Nhận xét thực tế",
          body: R`- <b>f(i) Biết $\mu = 5$:</b> $\sum n_j(x'_j - 5)^2 = 744$, $\hat{\sigma}^2 = \dfrac{744}{149} \approx 4{,}9933$. Với $\nu = 149$: $\chi^2(149;\ 0{,}025) \approx 184{,}687$, $\chi^2(149;\ 0{,}975) \approx 117{,}098 \implies \sigma^2 \in (4{,}0284;\ 6{,}3537)$.<br>- <b>f(ii) Chưa biết $\mu$:</b> $(n-1)s^2 \approx 716{,}5101$, $\nu = 148$: $\chi^2(148;\ 0{,}025) \approx 183{,}573$, $\chi^2(148;\ 0{,}975) \approx 116{,}212 \implies \sigma^2 \in (3{,}9031;\ 6{,}1656)$.<br>- <b>g) Thảo luận:</b> Quan sát bảng 2 chiều, khi thời gian nghiện $X$ tăng dần từ $0$–$2$ sang $6$–$8$ và $8$–$10$ năm, tần số tập trung dịch chuyển rõ rệt về các mức chỉ số $Y$ cao ($600$–$800$ và $800$–$1000$). Tỷ lệ dương tính HIV $36\%$ cho thấy mức độ rủi ro nghiêm trọng của việc nghiện kéo dài và nhấn mạnh lợi ích cấp thiết của việc cai nghiện sớm.`
        }
      ],
      finalAnswer: R`a) $\overline{x}\approx 4{,}5705$, $(4{,}2172;\ 4{,}9238)$; b) $(-\infty;\ 4{,}9905)$ và $(4{,}1505;\ +\infty)$; c) $52$; d) $f = 0{,}36$, $(0{,}2832;\ 0{,}4368)$; e) $p < 0{,}4513$, $n = 984$; f) $(4{,}0284;\ 6{,}3537)$ và $(3{,}9031;\ 6{,}1656)$.`
    },
    {
      chapterId: 4,
      problemTypeId: "4.3",
      id: "bt-4-26",
      source: "Bài tập 26 – Chương 4 (tr. 303–304)",
      title: "Bảng 2 chiều biến động giá X và tỷ suất lợi nhuận Y (HOSE)",
      statement: R`Khảo sát mối liên hệ giữa $X$ (mức độ biến động giá, $\%$) và $Y$ (tỷ suất lợi nhuận hằng ngày, $\%$) tại Sở GDCK TP.HCM:<br><table class="data-table center"><tr><th>$Y \backslash X$</th><td>0–2</td><td>2–4</td><td>4–6</td><td>6–8</td><td>8–10</td></tr><tr><th>−2–0</th><td>4</td><td>8</td><td>5</td><td>2</td><td>1</td></tr><tr><th>0–2</th><td>6</td><td>10</td><td>12</td><td>4</td><td>2</td></tr><tr><th>2–4</th><td>3</td><td>10</td><td>16</td><td>5</td><td>2</td></tr><tr><th>4–6</th><td>1</td><td>3</td><td>6</td><td>3</td><td>2</td></tr></table>Đề bài ghi tổng số ngày $n = 100$ (lưu ý tổng tần số thực tế trong bảng là $\sum n_{ij} = 105$).<br>a) Ước lượng mức độ biến động giá trung bình $X$ và KTC $95\%$ đối xứng.<br>b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho $\mu_X$ mức $99\%$.<br>c) Muốn độ chính xác không quá $0{,}4\%$ (tin cậy $95\%$), tính kích thước mẫu cần thiết.<br>d) Ngày có $Y \ge 2\%$ là ngày "hiệu quả". Ước lượng tỷ lệ và KTC đối xứng $95\%$ (giả sử trong $100$ ngày có $45$ ngày có lợi nhuận $\ge 2\%$).<br>e) KTC một phía (thấp hơn) $99\%$ cho tỷ lệ ngày hiệu quả; nếu sai số $\le 0{,}05$ ($95\%$) cần tối thiểu bao nhiêu ngày?<br>f) Giả sử $X \sim N(\mu_X, \sigma_X^2)$. Ước lượng $\sigma_X^2$ và KTC $95\%$ cho $\sigma_X^2$ khi: (i) biết $\mu_X = 4{,}5\%$; (ii) chưa biết $\mu_X$.<br>g) Thảo luận ý nghĩa thống kê và kinh tế về mối quan hệ rủi ro – lợi nhuận.`,
      hint: R`Phân bố biên của $X$ từ bảng là $n_X = [14, 31, 39, 14, 7]$ (tổng $105$). Câu d, e dùng đúng con số giả sử $45/100 = 0{,}45$ trong ngoặc của đề.`,
      solutionSteps: [
        {
          title: "a, b, c) Phân bố biên của X, KTC và cỡ mẫu cho μ_X",
          body: R`Cộng theo cột, phân bố biên của $X$ với trung điểm $x'_j \in \{1, 3, 5, 7, 9\}$ là $n_j \in \{14, 31, 39, 14, 7\}$ (tổng $n_{\text{bảng}} = 105$; dùng $105$ để nhất quán với bảng số liệu):<br>$\sum n_j x'_j = 463 \implies \overline{x} = \dfrac{463}{105} \approx 4{,}4095\%$.<br>$\sum n_j (x'_j - \overline{x})^2 \approx 479{,}3905 \implies s_X^2 = \dfrac{479{,}3905}{104} \approx 4{,}6095 \implies s_X \approx 2{,}1470\%$.<br>- <b>a) KTC $95\%$ đối xứng ($u_{0{,}025} = 1{,}96$):</b> $\varepsilon = 1{,}96\cdot\dfrac{2{,}1470}{\sqrt{105}} \approx 0{,}4107 \implies \mu_X \in (3{,}9989;\ 4{,}8202)\%$.<br>- <b>b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):</b> sai số $2{,}33\cdot\dfrac{2{,}1470}{\sqrt{105}} \approx 0{,}4882$.<br>  Chặn trên: $(-\infty;\ 4{,}8977)\%$; Chặn dưới: $(3{,}9213;\ +\infty)\%$.<br>- <b>c) Cỡ mẫu ($\varepsilon_0 = 0{,}4$, $95\%$):</b> $n \ge \left(\dfrac{1{,}96 \times 2{,}1470}{0{,}4}\right)^2 \approx 110{,}67 \implies n = 111$ ngày.`
        },
        {
          title: "d, e) Tỷ lệ ngày hiệu quả (45/100) và cỡ mẫu",
          body: R`Theo giả thiết đề cho, $k = 45$ trong $n = 100$ ngày $\implies f = \dfrac{45}{100} = 0{,}45$.<br>- <b>d) KTC $95\%$ đối xứng:</b> $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}45 \cdot 0{,}55}{100}} \approx 0{,}0975 \implies p \in (0{,}3525;\ 0{,}5475)$.<br>- <b>e) KTC một phía (thấp hơn/chặn trên) $99\%$ ($u_{0{,}01} = 2{,}33$):</b><br>  $p < 0{,}45 + 2{,}33\sqrt{\dfrac{0{,}45\cdot 0{,}55}{100}} \approx 0{,}5659$, tức $(0;\ 0{,}5659)$ (cận dưới tối thiểu là $(0{,}3341;\ 1)$).<br>  Cỡ mẫu để $\varepsilon_p \le 0{,}05$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}05}\right)^2 0{,}45\cdot 0{,}55 \approx 380{,}32 \implies n = 381$ ngày.`
        },
        {
          title: "f) KTC 95% cho phương sai σ_X² và g) Thảo luận kinh tế",
          body: R`- <b>f(i) Biết $\mu_X = 4{,}5\%$:</b> $\sum n_j(x'_j - 4{,}5)^2 = 480{,}25$, $\hat{\sigma}_X^2 = \dfrac{480{,}25}{105} \approx 4{,}5738$. Với $\nu = 105$: $\chi^2(105;\ 0{,}025) \approx 135{,}247$, $\chi^2(105;\ 0{,}975) \approx 78{,}536 \implies \sigma_X^2 \in (3{,}5509;\ 6{,}1150)$.<br>- <b>f(ii) Chưa biết $\mu_X$:</b> $(n-1)s_X^2 \approx 479{,}3905$, $\nu = 104$: $\chi^2(104;\ 0{,}025) \approx 134{,}111$, $\chi^2(104;\ 0{,}975) \approx 77{,}672 \implies \sigma_X^2 \in (3{,}5746;\ 6{,}1720)$.<br>- <b>g) Thảo luận:</b> Khi biến động $X$ ở mức vừa phải ($4$–$6\%$), tỷ suất sinh lời $Y$ tập trung nhiều ở vùng $0$–$4\%$ nhưng biên độ rủi ro cũng mở rộng cả hai phía khi $X$ tăng. Tỷ lệ ngày hiệu quả ước lượng $45\%$ giúp nhà đầu tư cân nhắc khẩu vị rủi ro, đa dạng hóa danh mục và đặt ngưỡng cắt lỗ thay vì chạy theo biến động ngắn hạn.`
        }
      ],
      finalAnswer: R`a) $\overline{x}\approx 4{,}4095\%$, $(3{,}9989;\ 4{,}8202)\%$; b) $(-\infty;\ 4{,}8977)\%$ và $(3{,}9213;\ +\infty)\%$; c) $111$; d) $f = 0{,}45$, $(0{,}3525;\ 0{,}5475)$; e) $p < 0{,}5659$, $n = 381$; f) $(3{,}5509;\ 6{,}1150)$ và $(3{,}5746;\ 6{,}1720)$.`
    },
    {
      chapterId: 4,
      problemTypeId: "4.3",
      id: "bt-4-27",
      source: "Bài tập 27 – Chương 4 (tr. 304–305)",
      title: "Bảng 2 chiều biên độ giá X và lợi nhuận năm Y của 180 công ty",
      statement: R`Phân tích $X$ (biên độ dao động giá trong năm, $\%$) và $Y$ (tỷ suất lợi nhuận năm, $\%$) của các công ty niêm yết:<br><table class="data-table center"><tr><th>$Y \backslash X$</th><td>0–5</td><td>5–10</td><td>10–15</td><td>15–20</td><td>20–25</td></tr><tr><th>−10–0</th><td>8</td><td>10</td><td>5</td><td>2</td><td>0</td></tr><tr><th>0–10</th><td>10</td><td>20</td><td>18</td><td>6</td><td>3</td></tr><tr><th>10–20</th><td>5</td><td>14</td><td>22</td><td>12</td><td>5</td></tr><tr><th>20–30</th><td>1</td><td>3</td><td>6</td><td>7</td><td>3</td></tr></table>Đề bài ghi khảo sát $n = 180$ công ty (lưu ý tổng tần số thực tế trong bảng là $\sum n_{ij} = 160$).<br>a) Ước lượng tỷ suất lợi nhuận trung bình (đối xứng) với độ tin cậy $95\%$.<br>b) Xây dựng KTC một phía (trên và dưới riêng biệt) cho trung bình tỷ suất lợi nhuận mức $99\%$.<br>c) Muốn ước lượng tỷ suất lợi nhuận trung bình với độ chính xác không quá $1{,}2\%$ ($95\%$), tính kích thước mẫu cần thiết.<br>d) Giả sử trong $180$ công ty có $72$ công ty thua lỗ. Ước lượng tỷ lệ và KTC đối xứng $95\%$.<br>e) Xây dựng KTC một phía (trên) $99\%$ cho tỷ lệ thua lỗ; nếu sai số $\le 0{,}04$ ($95\%$) cần tối thiểu bao nhiêu công ty?<br>f) Giả sử $X \sim N(\mu_X, \sigma_X^2)$. Ước lượng $\sigma_X^2$ và KTC $95\%$ cho $\sigma_X^2$ khi: (i) biết $\mu_X = 12\%$; (ii) chưa biết $\mu_X$.<br>g) Thảo luận ý nghĩa kinh tế.`,
      hint: R`Cẩn thận biến: câu a, b, c hỏi về lợi nhuận $Y$ (cộng theo hàng: $n_Y = [25, 57, 58, 20]$ với $y' \in \{-5, 5, 15, 25\}$); câu f hỏi về biên độ giá $X$ (cộng theo cột: $n_X = [24, 47, 51, 27, 11]$ với $x' \in \{2{,}5; 7{,}5; 12{,}5; 17{,}5; 22{,}5\}$).`,
      solutionSteps: [
        {
          title: "a, b, c) Đặc trưng mẫu, KTC và cỡ mẫu cho lợi nhuận trung bình μ_Y",
          body: R`Cộng theo hàng, phân bố biên của $Y$ với trung điểm $y'_i \in \{-5, 5, 15, 25\}$ là $n_i \in \{25, 57, 58, 20\}$ (tổng bảng $n_{\text{bảng}} = 160$):<br>$\sum n_i y'_i = 1\,530 \implies \overline{y} = \dfrac{1\,530}{160} = 9{,}5625\%$.<br>$\sum n_i (y'_i - \overline{y})^2 = 12\,969{,}375 \implies s_Y^2 = \dfrac{12\,969{,}375}{159} \approx 81{,}5684 \implies s_Y \approx 9{,}0315\%$.<br>- <b>a) KTC $95\%$ đối xứng ($u_{0{,}025} = 1{,}96$):</b> $\varepsilon = 1{,}96\cdot\dfrac{9{,}0315}{\sqrt{160}} \approx 1{,}3994 \implies \mu_Y \in (8{,}1631;\ 10{,}9619)\%$.<br>- <b>b) KTC $99\%$ một phía ($u_{0{,}01} = 2{,}33$):</b> sai số $2{,}33\cdot\dfrac{9{,}0315}{\sqrt{160}} \approx 1{,}6636$.<br>  Chặn trên: $(-\infty;\ 11{,}2261)\%$; Chặn dưới: $(7{,}8989;\ +\infty)\%$.<br>- <b>c) Cỡ mẫu ($\varepsilon_0 = 1{,}2$, $95\%$):</b> $n \ge \left(\dfrac{1{,}96 \times 9{,}0315}{1{,}2}\right)^2 \approx 217{,}61 \implies n = 218$ công ty.`
        },
        {
          title: "d, e) Tỷ lệ công ty thua lỗ (72/180) và cỡ mẫu",
          body: R`Theo đề bài, $k = 72$ trên $n = 180$ công ty $\implies f = \dfrac{72}{180} = 0{,}40$ ($40\%$).<br>- <b>d) KTC $95\%$ đối xứng:</b> $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}40 \cdot 0{,}60}{180}} \approx 0{,}0716 \implies p \in (0{,}3284;\ 0{,}4716)$.<br>- <b>e) KTC một phía (trên) $99\%$ ($u_{0{,}01} = 2{,}33$):</b><br>  Cận trên tối đa: $p < 0{,}40 + 2{,}33\sqrt{\dfrac{0{,}40\cdot 0{,}60}{180}} \approx 0{,}4851$, tức $(0;\ 0{,}4851)$ (cận dưới tối thiểu là $(0{,}3149;\ 1)$).<br>  Cỡ mẫu để $\varepsilon_p \le 0{,}04$ (tin cậy $95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}04}\right)^2 0{,}40\cdot 0{,}60 \approx 576{,}24 \implies n = 577$ công ty.`
        },
        {
          title: "f) KTC 95% cho phương sai biên độ giá σ_X² và g) Thảo luận",
          body: R`Cộng theo cột, phân bố biên của $X$ với $x'_j \in \{2{,}5; 7{,}5; 12{,}5; 17{,}5; 22{,}5\}$ là $n_j \in \{24, 47, 51, 27, 11\}$ ($n_{\text{bảng}} = 160$, $\overline{x} = 11{,}0625\%$, $s_X^2 \approx 31{,}5684$).<br>- <b>f(i) Biết $\mu_X = 12\%$:</b> $\sum n_j(x'_j - 12)^2 = 5\,160$, $\hat{\sigma}_X^2 = \dfrac{5\,160}{160} = 32{,}25$. Với $\nu = 160$: $\chi^2(160;\ 0{,}025) \approx 196{,}915$, $\chi^2(160;\ 0{,}975) \approx 126{,}870 \implies \sigma_X^2 \in (26{,}2042;\ 40{,}6715)$.<br>- <b>f(ii) Chưa biết $\mu_X$:</b> $(n-1)s_X^2 = 5\,019{,}375$, $\nu = 159$: $\chi^2(159;\ 0{,}025) \approx 195{,}805$, $\chi^2(159;\ 0{,}975) \approx 125{,}980 \implies \sigma_X^2 \in (25{,}6345;\ 39{,}8427)$.<br>- <b>g) Thảo luận:</b> Khi biên độ dao động giá $X$ tăng, lợi nhuận $Y$ có xu hướng dịch chuyển lên vùng cao hơn ($10$–$30\%$) nhưng độ phân tán cũng lớn hơn. Tỷ lệ doanh nghiệp thua lỗ lên tới $40\%$ phản ánh rủi ro thị trường đáng kể, đòi hỏi nhà đầu tư phải đa dạng hóa và quản trị rủi ro danh mục chặt chẽ.`
        }
      ],
      finalAnswer: R`a) $\overline{y} = 9{,}5625\%$, $(8{,}1631;\ 10{,}9619)\%$; b) $(-\infty;\ 11{,}2261)\%$ và $(7{,}8989;\ +\infty)\%$; c) $218$; d) $f = 0{,}40$, $(0{,}3284;\ 0{,}4716)$; e) $p < 0{,}4851$, $n = 577$; f) $(26{,}204;\ 40{,}672)$ và $(25{,}635;\ 39{,}843)$.`
    },
    {
      chapterId: 4,
      problemTypeId: "4.3",
      id: "bt-4-28",
      source: "Bài tập 28 – Chương 4 (tr. 305–307)",
      title: "Bảng 2 chiều tăng trưởng doanh thu X và ROE (Y) của 100 công ty",
      statement: R`Khảo sát $X$ (tốc độ tăng trưởng doanh thu, $\%$) và $Y$ (ROE, $\%$) của các công ty niêm yết:<br><table class="data-table center"><tr><th>$Y \backslash X$</th><td>0–5</td><td>5–10</td><td>10–15</td><td>15–20</td></tr><tr><th>−5–0</th><td>4</td><td>2</td><td>0</td><td>0</td></tr><tr><th>0–5</th><td>5</td><td>10</td><td>8</td><td>2</td></tr><tr><th>5–10</th><td>0</td><td>12</td><td>16</td><td>6</td></tr><tr><th>10–15</th><td>0</td><td>3</td><td>8</td><td>6</td></tr><tr><th>15–20</th><td>0</td><td>0</td><td>2</td><td>4</td></tr></table>Đề bài ghi tổng cộng khảo sát $n = 100$ công ty (lưu ý tổng các ô trong bảng thực tế là $\sum n_{ij} = 88$).<br>a) Ước lượng trung bình $Y$ của các công ty có $X \in (5; 10)$ với độ tin cậy $95\%$.<br>b) Muốn ước lượng trung bình $X$ với độ chính xác không quá $0{,}5\%$, độ tin cậy đạt được là bao nhiêu?<br>c) Ước lượng trung bình $Y$ toàn bộ mẫu và xây dựng KTC hai phía $95\%$.<br>d) Xây dựng KTC một phía (trên) $99\%$ cho trung bình $Y$ toàn bộ mẫu.<br>e) Muốn ước lượng trung bình $Y$ với sai số $\le 1{,}0\%$ ($95\%$), tính kích thước mẫu cần thiết.<br>f) Giả sử có $18$ công ty bị thua lỗ ($Y < 0$). Ước lượng tỷ lệ $p$ và tìm KTC đối xứng $95\%$.<br>g) Xây dựng KTC một phía (thấp hơn) $99\%$ cho tỷ lệ thua lỗ; nếu sai số $\le 0{,}04$ ($95\%$) cần tối thiểu bao nhiêu công ty?<br>h) Giả sử $X \sim N(\mu_X, \sigma_X^2)$. Ước lượng $\sigma_X^2$ và KTC $95\%$ cho $\sigma_X^2$ khi: (i) biết $\mu_X = 10$; (ii) chưa biết $\mu_X$.<br>i) Thảo luận xu hướng $Y$ theo $X$, rủi ro đầu tư và giải pháp nâng cao ROE.`,
      hint: R`Cột $X \in (5; 10)$ chỉ có $n = 2+10+12+3 = 27 < 30$ nên dùng phân vị Student $t(26;\ 0{,}025) \approx 2{,}0555$. Câu b là bài toán ngược tìm $1-\alpha = 2\Phi(u_{\alpha/2}) - 1$.`,
      solutionSteps: [
        {
          title: "a) KTC 95% cho trung bình Y với điều kiện X ∈ (5; 10) và b) Bài toán ngược cho X",
          body: R`- <b>a) Với $X \in (5; 10)$:</b> tần số của $Y$ ở cột 2 là $[2, 10, 12, 3, 0]$ ứng với trung điểm $[-2{,}5;\ 2{,}5;\ 7{,}5;\ 12{,}5;\ 17{,}5]$, cỡ mẫu $n_{\text{cột}} = 27$.<br>  $\overline{y}_{|(5;10)} = \dfrac{147{,}5}{27} \approx 5{,}4630\%$, $s^2 = \dfrac{412{,}9630}{26} \approx 15{,}8832 \implies s \approx 3{,}9854\%$.<br>  Do $n = 27 < 30$, dùng $t(26;\ 0{,}025) \approx 2{,}0555$: $\varepsilon = 2{,}0555\cdot\dfrac{3{,}9854}{\sqrt{27}} \approx 1{,}5765 \implies \mu_{Y|(5;10)} \in (3{,}8864;\ 7{,}0395)\%$.<br>  (Nếu dùng xấp xỉ chuẩn $u_{0{,}025}=1{,}96$ thì cho $(3{,}9597;\ 6{,}9663)\%$.)<br>- <b>b) Độ tin cậy cho $\mu_X$ khi $\varepsilon_0 = 0{,}5\%$:</b> phân bố biên của $X$ là $n_X = [9, 27, 34, 18]$ ($n_{\text{bảng}} = 88$), $\overline{x} \approx 10{,}9659\%$, $s_X \approx 4{,}5711\%$.<br>  $$u_{\alpha/2} = \frac{0{,}5}{4{,}5711 / \sqrt{88}} \approx 1{,}0261 \implies 1 - \alpha = 2\Phi(1{,}0261) - 1 \approx 2(0{,}8476) - 1 = 69{,}52\%.$$`
        },
        {
          title: "c, d, e) KTC và cỡ mẫu cho trung bình Y toàn mẫu (n = 88)",
          body: R`Phân bố biên của $Y$ theo bảng là $n_Y = [6, 25, 34, 17, 6]$ ($n_{\text{bảng}} = 88$):<br>$\overline{y} = \dfrac{620}{88} \approx 7{,}0455\%$, $s_Y^2 \approx 25{,}6531 \implies s_Y \approx 5{,}0649\%$.<br>- <b>c) KTC $95\%$ hai phía ($u_{0{,}025} = 1{,}96$):</b> $\varepsilon = 1{,}96\cdot\dfrac{5{,}0649}{\sqrt{88}} \approx 1{,}0583 \implies \mu_Y \in (5{,}9872;\ 8{,}1037)\%$.<br>- <b>d) KTC một phía (trên) $99\%$ ($u_{0{,}01} = 2{,}33$):</b> sai số $2{,}33\cdot\dfrac{5{,}0649}{\sqrt{88}} \approx 1{,}2581$.<br>  Cận trên: $(-\infty;\ 8{,}3035)\%$ (cận dưới tối thiểu là $(5{,}7874;\ +\infty)\%$ ).<br>- <b>e) Cỡ mẫu ($\varepsilon_0 = 1{,}0$, $95\%$):</b> $n \ge \left(\dfrac{1{,}96 \times 5{,}0649}{1{,}0}\right)^2 \approx 98{,}55 \implies n = 99$ công ty.`
        },
        {
          title: "f, g) Tỷ lệ thua lỗ (18/100) và h) KTC phương sai σ_X² và i) Thảo luận",
          body: R`- <b>f, g) Theo giả thiết $18$ công ty thua lỗ</b> trên $n = 100$ công ty (dù bảng chỉ có $4+2=6$ ô âm): $f = \dfrac{18}{100} = 0{,}18$.<br>  KTC $95\%$ đối xứng: $\varepsilon_p = 1{,}96\sqrt{\dfrac{0{,}18\cdot 0{,}82}{100}} \approx 0{,}0753 \implies p \in (0{,}1047;\ 0{,}2553)$.<br>  KTC một phía (thấp hơn/chặn trên) $99\%$: $p < 0{,}18 + 2{,}33\sqrt{\dfrac{0{,}18\cdot 0{,}82}{100}} \approx 0{,}2695$, tức $(0;\ 0{,}2695)$ (cận dưới: $(0{,}0905;\ 1)$).<br>  Cỡ mẫu để $\varepsilon_p \le 0{,}04$ ($95\%$): $n \ge \left(\dfrac{1{,}96}{0{,}04}\right)^2 0{,}18\cdot 0{,}82 \approx 354{,}39 \implies n = 355$ công ty.<br>- <b>h(i) Biết $\mu_X = 10$ ($\nu = 88$):</b> $\sum n_j(x'_j - 10)^2 = 1\,900$, $\hat{\sigma}_X^2 = \dfrac{1\,900}{88} \approx 21{,}5909$. Tra $\chi^2(88;\ 0{,}025) \approx 115{,}841$, $\chi^2(88;\ 0{,}975) \approx 63{,}941 \implies \sigma_X^2 \in (16{,}4017;\ 29{,}7149)$.<br>- <b>h(ii) Chưa biết $\mu_X$ ($\nu = 87$):</b> $(n-1)s_X^2 \approx 1\,817{,}8977$, $\chi^2(87;\ 0{,}025) \approx 114{,}693$, $\chi^2(87;\ 0{,}975) \approx 63{,}089 \implies \sigma_X^2 \in (15{,}8501;\ 28{,}8147)$.<br>- <b>i) Thảo luận:</b> Doanh thu tăng trưởng cao $X$ kéo ROE ($Y$) tăng rõ rệt (đường chéo chính bảng 2 chiều); tỷ lệ thua lỗ $18\%$ nhắc nhở nhà đầu tư sàng lọc kỹ sức khỏe tài chính; doanh nghiệp cần tối ưu biên lợi nhuận, kiểm soát chi phí vốn và đòn bẩy hợp lý để nâng ROE.`
        }
      ],
      finalAnswer: R`a) $(3{,}8864;\ 7{,}0395)\%$; b) $69{,}52\%$; c) $(5{,}9872;\ 8{,}1037)\%$; d) $Y < 8{,}3035\%$; e) $99$; f) $(0{,}1047;\ 0{,}2553)$; g) $p < 0{,}2695$, $n = 355$; h) $(16{,}402;\ 29{,}715)$ và $(15{,}850;\ 28{,}815)$.`
    }
  );
})();
