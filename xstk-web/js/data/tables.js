window.XSTK_DATA = window.XSTK_DATA || { chapters: [] };

window.XSTK_DATA.tables = {
  normalQuantiles: [
    { alpha: "0,10", conf2: "80%", conf1: "90%", u: "1,2816", bookU: "1,28", phi_u: "0,9000" },
    { alpha: "0,05", conf2: "90%", conf1: "95%", u: "1,6449", bookU: "1,645 (hoặc 1,65)", phi_u: "0,9500" },
    { alpha: "0,025", conf2: "95%", conf1: "97,5%", u: "1,9600", bookU: "1,96", phi_u: "0,9750" },
    { alpha: "0,01", conf2: "98%", conf1: "99%", u: "2,3263", bookU: "2,33", phi_u: "0,9900" },
    { alpha: "0,005", conf2: "99%", conf1: "99,5%", u: "2,5758", bookU: "2,58", phi_u: "0,9950" },
    { alpha: "0,001", conf2: "99,8%", conf1: "99,9%", u: "3,0902", bookU: "3,09", phi_u: "0,9990" }
  ],
  distributionsSummary: [
    {
      name: "Nhị thức $B(n, p)$",
      domain: "$k = 0, 1, \\dots, n$",
      pmfOrPdf: "$P(X=k) = C_n^k p^k (1-p)^{n-k}$",
      mean: "$np$",
      variance: "$np(1-p)$",
      note: "Số lần thành công trong $n$ phép thử Bernoulli độc lập"
    },
    {
      name: "Poisson $P(\\lambda)$",
      domain: "$k = 0, 1, 2, \\dots$",
      pmfOrPdf: "$P(X=k) = \\dfrac{e^{-\\lambda}\\lambda^k}{k!}$",
      mean: "$\\lambda$",
      variance: "$\\lambda$",
      note: "Số biến cố hiếm trong một đơn vị thời gian/không gian; xấp xỉ $B(n,p)$ khi $n$ lớn, $p$ nhỏ ($\\lambda=np$)"
    },
    {
      name: "Siêu bội $H(N, M, n)$",
      domain: "$\\max(0, n-(N-M)) \\le k \\le \\min(n, M)$",
      pmfOrPdf: "$P(X=k) = \\dfrac{C_M^k C_{N-M}^{n-k}}{C_N^n}$",
      mean: "$n\\dfrac{M}{N}$",
      variance: "$n\\dfrac{M}{N}\\left(1-\\dfrac{M}{N}\\right)\\dfrac{N-n}{N-1}$",
      note: "Lấy mẫu không hoàn lại $n$ phần tử từ tổng thể $N$ có $M$ phần tử loại $A$"
    },
    {
      name: "Đều $U[a, b]$",
      domain: "$x \\in [a, b]$",
      pmfOrPdf: "$p(x) = \\dfrac{1}{b-a}$",
      mean: "$\\dfrac{a+b}{2}$",
      variance: "$\\dfrac{(b-a)^2}{12}$",
      note: "$P(c < X < d) = \\dfrac{d-c}{b-a}$ với $a \\le c < d \\le b$"
    },
    {
      name: "Mũ $\\text{Exp}(\\theta)$ (theo sách)",
      domain: "$x > 0$",
      pmfOrPdf: "$p(x) = \\dfrac{1}{\\theta}e^{-x/\\theta}$",
      mean: "$\\theta$",
      variance: "$\\theta^2$",
      note: "Cẩn thận quy ước sách: tham số $\\theta$ là kỳ vọng ($\\lambda = 1/\\theta$). Có tính chất không nhớ."
    },
    {
      name: "Chuẩn $N(\\mu, \\sigma^2)$",
      domain: "$x \\in \\mathbb{R}$",
      pmfOrPdf: "$\\phi_{\\mu,\\sigma}(x) = \\dfrac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$",
      mean: "$\\mu$",
      variance: "$\\sigma^2$",
      note: "Chuẩn hóa $Z = \\dfrac{X-\\mu}{\\sigma} \\sim N(0,1)$, $P(a \\le X \\le b) = \\Phi\\left(\\frac{b-\\mu}{\\sigma}\\right) - \\Phi\\left(\\frac{a-\\mu}{\\sigma}\\right)$"
    },
    {
      name: "Khi bình phương $\\chi^2(n)$",
      domain: "$y > 0$",
      pmfOrPdf: "Tổng bình phương $n$ biến $N(0,1)$ độc lập",
      mean: "$n$",
      variance: "$2n$",
      note: "Dùng cho ước lượng & kiểm định phương sai $\\sigma^2$, tính độc lập, luật phân phối"
    },
    {
      name: "Student $t(n)$",
      domain: "$t \\in \\mathbb{R}$",
      pmfOrPdf: "$T = \\dfrac{Z}{\\sqrt{\\chi^2(n)/n}}$",
      mean: "$0$ ($n>1$)",
      variance: "$\\dfrac{n}{n-2}$ ($n>2$)",
      note: "Dùng cho ước lượng & kiểm định trung bình khi $\\sigma$ chưa biết và $n < 30$"
    }
  ],
  studentColumns: ["0,10", "0,05", "0,025", "0,01", "0,005"],
  studentRows: [
    { n: 1, vals: [3.078, 6.314, 12.706, 31.821, 63.657] },
    { n: 2, vals: [1.886, 2.920, 4.303, 6.965, 9.925] },
    { n: 3, vals: [1.638, 2.353, 3.182, 4.541, 5.841] },
    { n: 4, vals: [1.533, 2.132, 2.776, 3.747, 4.604] },
    { n: 5, vals: [1.476, 2.015, 2.571, 3.365, 4.032] },
    { n: 6, vals: [1.440, 1.943, 2.447, 3.143, 3.707] },
    { n: 7, vals: [1.415, 1.895, 2.365, 2.998, 3.499] },
    { n: 8, vals: [1.397, 1.860, 2.306, 2.896, 3.355] },
    { n: 9, vals: [1.383, 1.833, 2.262, 2.821, 3.250] },
    { n: 10, vals: [1.372, 1.812, 2.228, 2.764, 3.169] },
    { n: 11, vals: [1.363, 1.796, 2.201, 2.718, 3.106] },
    { n: 12, vals: [1.356, 1.782, 2.179, 2.681, 3.055] },
    { n: 13, vals: [1.350, 1.771, 2.160, 2.650, 3.012] },
    { n: 14, vals: [1.345, 1.761, 2.145, 2.624, 2.977] },
    { n: 15, vals: [1.341, 1.753, 2.131, 2.602, 2.947] },
    { n: 16, vals: [1.337, 1.746, 2.120, 2.583, 2.921] },
    { n: 18, vals: [1.330, 1.734, 2.101, 2.552, 2.878] },
    { n: 20, vals: [1.325, 1.725, 2.086, 2.528, 2.845] },
    { n: 24, vals: [1.318, 1.711, 2.064, 2.492, 2.797] },
    { n: 25, vals: [1.316, 1.708, 2.060, 2.485, 2.787] },
    { n: 28, vals: [1.313, 1.701, 2.048, 2.467, 2.763] },
    { n: 29, vals: [1.311, 1.699, 2.045, 2.462, 2.756] },
    { n: 30, vals: [1.310, 1.697, 2.042, 2.457, 2.750] },
    { n: 40, vals: [1.303, 1.684, 2.021, 2.423, 2.704] },
    { n: 60, vals: [1.296, 1.671, 2.000, 2.390, 2.660] },
    { n: 100, vals: [1.290, 1.660, 1.984, 2.364, 2.626] }
  ],
  chi2Columns: ["0,99", "0,975", "0,95", "0,90", "0,10", "0,05", "0,025", "0,01"],
  chi2Rows: [
    { n: 1, vals: [0.0002, 0.0010, 0.0039, 0.0158, 2.7055, 3.8415, 5.0239, 6.6349] },
    { n: 2, vals: [0.0201, 0.0506, 0.1026, 0.2107, 4.6052, 5.9915, 7.3778, 9.2103] },
    { n: 3, vals: [0.1148, 0.2158, 0.3518, 0.5844, 6.2514, 7.8147, 9.3484, 11.3449] },
    { n: 4, vals: [0.2971, 0.4844, 0.7107, 1.0636, 7.7794, 9.4877, 11.1433, 13.2767] },
    { n: 5, vals: [0.5543, 0.8312, 1.1455, 1.6103, 9.2364, 11.0705, 12.8325, 15.0863] },
    { n: 6, vals: [0.8721, 1.2373, 1.6354, 2.2041, 10.6446, 12.5916, 14.4494, 16.8119] },
    { n: 7, vals: [1.2390, 1.6899, 2.1673, 2.8331, 12.0170, 14.0671, 16.0128, 18.4753] },
    { n: 8, vals: [1.6465, 2.1797, 2.7326, 3.4895, 13.3616, 15.5073, 17.5345, 20.0902] },
    { n: 9, vals: [2.0879, 2.7004, 3.3251, 4.1682, 14.6837, 16.9190, 19.0228, 21.6660] },
    { n: 10, vals: [2.5582, 3.2470, 3.9403, 4.8652, 15.9872, 18.3070, 20.4832, 23.2093] },
    { n: 12, vals: [3.5706, 4.4038, 5.2260, 6.3038, 18.5493, 21.0261, 23.3367, 26.2170] },
    { n: 14, vals: [4.6604, 5.6287, 6.5706, 7.7895, 21.0641, 23.6848, 26.1189, 29.1412] },
    { n: 15, vals: [5.2293, 6.2621, 7.2609, 8.5468, 22.3071, 24.9958, 27.4884, 30.5779] },
    { n: 20, vals: [8.2604, 9.5908, 10.8508, 12.4426, 28.4120, 31.4104, 34.1696, 37.5662] },
    { n: 25, vals: [11.5240, 13.1197, 14.6114, 16.4734, 34.3816, 37.6525, 40.6465, 44.3141] },
    { n: 30, vals: [14.9535, 16.7908, 18.4927, 20.5992, 40.2560, 43.7730, 46.9792, 50.8922] }
  ]
};
