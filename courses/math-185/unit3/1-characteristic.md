# Second-order linear equations | Lecture 7 · 二阶线性方程

## The plan of this lecture | 7.0
- **Question:** How do we solve \(y''+ay'+by=0\), and what does it have to do with systems?

1. warm-up: improper node, shifted by \(\mathbf{x}_p\)
2. where the equation comes from: a spring
3. rewrite as a 2×2 system
4. characteristic equation; the Wronskian
5. the three cases of roots

### 讲解: 这一讲的思路
热身题把方程组部分收个尾：非齐次方程组的相图就是齐次相图平移。然后转向二阶方程。

核心想法只有一句：**二阶方程就是一个 2×2 方程组**。令 \(z=y'\)，方程变成关于 \((y,z)\) 的一阶方程组，矩阵的特征多项式正好是 \(r^2+ar+b\)。所以 L4–6 的全部结论（指数解、复数取实部虚部、重根乘 \(t\)）都可以直接搬过来，只是写法更简单：不再有向量，只有函数。

## Warm-up: \(\mathbf{x}'=\left(\begin{smallmatrix}-3&2\\-2&-7\end{smallmatrix}\right)\mathbf{x}+\left(\begin{smallmatrix}5\\-5\end{smallmatrix}\right)\) | 7.1 ★★
① \(\lambda^2+10\lambda+25=(\lambda+5)^2\) ⇒ \(\lambda=-5\); \(\mathbf{v}=\left(\begin{smallmatrix}-1\\1\end{smallmatrix}\right)\) only

② \((A+5I)\mathbf{w}=\mathbf{v}\): \(\left(\begin{smallmatrix}2&2\\-2&-2\end{smallmatrix}\right)\mathbf{w}=\left(\begin{smallmatrix}-1\\1\end{smallmatrix}\right)\) ⇒ \(\mathbf{w}=\left(\begin{smallmatrix}-1/2\\0\end{smallmatrix}\right)\)

③ \(\mathbf{x}_p=-A^{-1}\mathbf{b}\):

\[\begin{aligned}\mathbf{x}_p&=-\frac1{25}\begin{pmatrix}-7&-2\\2&-3\end{pmatrix}\begin{pmatrix}5\\-5\end{pmatrix}\\&=\begin{pmatrix}1\\-1\end{pmatrix}\end{aligned}\]

!copy **General solution:** \[\begin{aligned}\mathbf{x}={}&\begin{pmatrix}1\\-1\end{pmatrix}+c_1e^{-5t}\begin{pmatrix}-1\\1\end{pmatrix}\\&+c_2e^{-5t}\begin{pmatrix}-\frac12\\0\end{pmatrix}\\&+c_2te^{-5t}\begin{pmatrix}-1\\1\end{pmatrix}\end{aligned}\]

<svg xmlns="http://www.w3.org/2000/svg" width="432" height="257" viewBox="0 0 432 257" role="img" aria-label="Two equal phase portraits of a stable improper node; the second one is centered at (1, -1) instead of the origin" font-size="13" fill="var(--ink)"><text x="105" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">homogeneous</text><g transform="translate(0 20)"><defs><clipPath id="pc15-pimp0"><rect x="2" y="2" width="207" height="207"/></clipPath></defs><rect x="2" y="2" width="207" height="207" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><path d="M2 105.5L209 105.5M105.5 2L105.5 209" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><g clip-path="url(#pc15-pimp0)"><path d="M11 11L18.8 18.8M10.4 37.7L19.5 43.9M9.6 65.3L20.3 68.1M9.7 94.2L20.2 91M11.2 122.5L18.6 114.4M12.8 149.4L17.1 139.3M13.7 175.6L16.1 164.8M14.3 201.5L15.5 190.6M37.5 10.5L44.1 19.4M36.9 36.9L44.7 44.7M35.9 64.1L45.7 69.2M35.4 93.5L46.2 91.6M37.5 122.8L44.2 114.1M39.3 149.6L42.3 139M40.2 175.7L41.4 164.7M40.7 201.6L40.9 190.6M64.1 10.1L69.3 19.8M63.7 36.2L69.7 45.4M62.8 62.8L70.6 70.6M61.2 92.1L72.2 93.1M64.1 123.3L69.3 113.6M66.1 149.8L67.3 138.8M66.8 175.7L66.6 164.7M67.2 201.5L66.2 190.6M90.7 9.8L94.4 20.1M90.5 35.7L94.6 45.9M90.2 61.7L94.9 71.7M88.7 88.7L96.5 96.5M92 123.9L93.2 113M93.3 149.8L91.9 138.9M93.6 175.6L91.5 164.8M93.7 201.4L91.4 190.7M117.3 9.6L119.6 20.3M117.4 35.4L119.5 46.2M117.7 61.2L119.1 72.1M119 87.1L117.8 98M122.3 122.3L114.5 114.5M120.8 149.3L116.1 139.3M120.5 175.3L116.4 165.1M120.3 201.2L116.6 190.9M143.8 9.5L144.8 20.4M144.2 35.3L144.4 46.3M144.9 61.2L143.7 72.2M146.9 87.7L141.7 97.4M149.8 118.9L138.8 117.9M148.2 148.2L140.4 140.4M147.3 174.8L141.3 165.6M146.9 200.9L141.7 191.2M170.3 9.4L170.1 20.4M170.8 35.3L169.6 46.3M171.7 61.4L168.7 72M173.5 88.2L166.8 96.9M175.6 117.5L164.8 119.4M175.1 146.9L165.3 141.8M174.1 174.1L166.3 166.3M173.5 200.5L166.9 191.6M196.7 9.5L195.5 20.4M197.3 35.4L194.9 46.2M198.2 61.6L193.9 71.7M199.8 88.5L192.4 96.6M201.3 116.8L190.8 120M201.4 145.7L190.7 142.9M200.6 173.3L191.5 167.1M200 200L192.2 192.2" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M217.5 63.7L212.5 73.2L207.4 81.2L201.7 88.8L196.1 95L189.8 100.8L187.2 102.9L182 106.5L176 109.9L170.1 112.5L162.4 114.9L159.1 115.7L154.5 116.4L151.2 116.8L146.5 117L141.8 116.9L137.1 116.5L128 114.9L123.6 113.7L117.7 111.7L110.8 108.6L108.1 107.2L105.8 105.7" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M151.0 117.0L158.5 112.7L159.4 118.8Z" fill="var(--muted)"/><path d="M196.6 -7.2L195.8 6.1L194.9 15.4L193.4 27.2L190.8 42L187.6 55.1L184.1 66.1L180 76L177.8 80.5L175.4 84.8L172.6 89.2L168.7 94.5L165.4 98.2L161.8 101.6L156.7 105.5L152.6 107.9L149.7 109.3L145.3 111L140.7 112.2L137.7 112.7L133.1 113L126.9 112.8L123.9 112.4L117.9 111L113.6 109.6L109.4 107.8L105.8 105.7" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M152.6 108.2L157.5 101.2L160.9 106.4Z" fill="var(--muted)"/><path d="M160.2 -6.8L161.1 8.9L161.3 25.1L160.9 37.6L160.1 48.4L159.4 54.9L158.3 62.1L156.6 70.4L153.3 81.5L150.8 87.6L148.6 91.9L146 96.1L141.9 101L139.6 103.2L137.2 105.1L134.5 106.8L131.8 108.1L127.3 109.5L124.3 109.9L121.2 110.1L118.2 109.9L115.2 109.4L110.8 108.1L108.1 107L105.8 105.7" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M151.0 87.6L150.9 79.0L156.7 81.2Z" fill="var(--muted)"/><path d="M122.3 -6.6L124.5 3.8L126.8 16.3L129 30.6L130.5 42.9L131.5 54.7L131.8 63.1L131.6 74.6L131 81.1L129.6 88.9L128.3 93.4L126.5 97.9L125.7 99.3L124 101.8L121.9 104.1L119.5 105.9L118.1 106.6L115.2 107.5L110.7 107.5L107.8 106.7L105.8 105.7" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M131.9 66.5L128.6 58.6L134.8 58.4Z" fill="var(--muted)"/><path d="M80.4 -6.7L89.4 16L97.1 36.9L101.5 49.9L104.4 59.2L108.7 75.1L111.1 87.6L111.7 93.9L111.7 98.5L111.2 101.6L110.8 103L110.1 104.4L109 105.5L107.6 106L105.9 105.7" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M104.0 57.9L98.7 51.2L104.6 49.4Z" fill="var(--muted)"/><path d="M29.5 -6.4L62.5 40.1L84.9 72.6L99.8 95.3L104.5 103.1L105.4 105.1" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M80.3 65.9L73.2 61.1L78.3 57.6Z" fill="var(--muted)"/><path d="M-6.7 32.3L28.2 53.5L56.4 71.4L85.5 90.9L98 99.8L105.2 105.2" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M67.2 78.5L58.8 76.7L62.2 71.6Z" fill="var(--muted)"/><path d="M-6.6 89.1L1 87.1L7 85.9L14.2 84.8L19.3 84.3L27.3 83.9L35.8 84L40.6 84.3L50.4 85.4L62.8 87.8L70.5 89.8L76.6 91.7L85.5 95L91.2 97.5L100.7 102.4L105.2 105.3" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M61.5 87.4L53.1 89.0L54.3 82.9Z" fill="var(--muted)"/><path d="M-6.5 147.3L-1.5 137.8L3.6 129.8L9.3 122.2L14.9 116L21.2 110.2L23.8 108.1L29 104.5L35 101.1L40.9 98.5L48.6 96.1L51.9 95.3L56.5 94.6L59.8 94.2L64.5 94L69.2 94.1L73.9 94.5L83 96.1L87.4 97.3L93.3 99.3L100.2 102.4L102.9 103.8L105.2 105.3" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M60.0 94.0L52.5 98.3L51.6 92.2Z" fill="var(--muted)"/><path d="M14.4 218.2L15.2 204.9L16.1 195.6L17.6 183.8L20.2 169L23.4 155.9L26.9 144.9L31 135L33.2 130.5L35.6 126.2L38.4 121.8L42.3 116.5L45.6 112.8L48 110.5L54.3 105.5L58.4 103.1L61.3 101.7L65.7 100L70.3 98.8L73.3 98.3L77.9 98L84.1 98.2L87.1 98.6L93.1 100L97.4 101.4L101.6 103.2L105.2 105.3" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M58.4 102.8L53.5 109.8L50.1 104.6Z" fill="var(--muted)"/><path d="M50.8 217.8L49.9 202.1L49.7 185.9L50.1 173.4L50.9 162.6L51.6 156.1L52.7 148.9L54.4 140.6L57.7 129.5L60.2 123.4L62.4 119.1L65 114.9L69.1 110L71.4 107.8L73.8 105.9L76.5 104.2L79.2 102.9L83.7 101.5L86.7 101.1L89.8 100.9L92.8 101.1L95.8 101.6L100.2 102.9L102.9 104L105.2 105.3" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M60.0 123.4L60.1 132.0L54.3 129.8Z" fill="var(--muted)"/><path d="M88.7 217.6L86.5 207.2L84.2 194.7L82 180.4L80.5 168.1L79.5 156.3L79.2 147.9L79.4 136.4L80 129.9L81.4 122.1L82.7 117.6L84.5 113.1L85.3 111.7L87 109.2L89.1 106.9L91.5 105.1L92.9 104.4L95.8 103.5L100.3 103.5L103.2 104.3L105.2 105.3" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M79.1 144.5L82.4 152.4L76.2 152.6Z" fill="var(--muted)"/><path d="M130.6 217.7L121.6 195L113.9 174.1L109.5 161.1L106.6 151.8L102.3 135.9L99.9 123.4L99.3 117.1L99.3 112.5L99.8 109.4L100.2 108L100.9 106.6L102 105.5L103.4 105L105.1 105.3" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M107.0 153.1L112.3 159.8L106.4 161.6Z" fill="var(--muted)"/><path d="M181.5 217.4L148.5 170.9L126.1 138.4L111.2 115.7L106.5 107.9L105.6 105.9" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M130.7 145.1L137.8 149.9L132.7 153.4Z" fill="var(--muted)"/><path d="M217.7 178.7L182.8 157.5L154.6 139.6L125.5 120.1L113 111.2L105.8 105.8" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M143.8 132.5L152.2 134.3L148.8 139.4Z" fill="var(--muted)"/><path d="M217.6 121.9L210 123.9L204 125.1L196.8 126.2L191.7 126.7L183.7 127.1L175.2 127L170.4 126.7L160.6 125.6L148.2 123.2L140.5 121.2L134.4 119.3L125.5 116L119.8 113.5L110.3 108.6L105.8 105.7" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M149.5 123.6L157.9 122.0L156.7 128.1Z" fill="var(--muted)"/><path d="M-11.6 -11.6L222.6 222.6" stroke="var(--plum)" stroke-width="2.2" stroke-dasharray="7 5" fill="none"/><path d="M146.6 146.6L156.1 150.8L150.8 156.1ZM64.4 64.4L54.9 60.2L60.2 54.9Z" fill="var(--plum)"/></g><circle cx="105.5" cy="105.5" r="4" fill="var(--ink)"/><text x="204" y="99.5" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="111.5" y="17" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><text x="327" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">with constant forcing</text><g transform="translate(222 20)"><defs><clipPath id="pc16-pimp1"><rect x="2" y="2" width="207" height="207"/></clipPath></defs><rect x="2" y="2" width="207" height="207" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><path d="M2 105.5L209 105.5M105.5 2L105.5 209" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><g clip-path="url(#pc16-pimp1)"><path d="M11 11L18.8 18.8M10.5 37.5L19.4 44.1M9.9 64.5L20 68.9M9.4 92.4L20.4 92.7M10 120.8L19.9 116.1M11.4 148.5L18.5 140.1M12.6 175.2L17.3 165.2M13.5 201.4L16.4 190.8M37.4 10.6L44.2 19.3M36.9 36.9L44.7 44.7M36.2 63.7L45.4 69.7M35.4 91.5L46.2 93.6M35.8 120.6L45.9 116.3M37.5 148.7L44.1 139.9M39 175.4L42.6 165M39.9 201.5L41.8 190.6M63.8 10.2L69.5 19.6M63.4 36.4L69.9 45.3M62.8 62.8L70.6 70.6M61.7 90.2L71.7 94.9M61.5 120.2L71.9 116.7M63.9 149.1L69.4 139.6M65.5 175.6L67.8 164.8M66.3 201.6L67 190.6M90.3 9.9L94.8 19.9M90.1 35.9L95.1 45.7M89.6 62L95.5 71.3M88.7 88.7L96.5 96.5M87.1 119L98 117.8M90.8 149.5L94.3 139.1M92.4 175.7L92.8 164.7M92.9 201.5L92.2 190.6M116.8 9.7L120.1 20.2M116.7 35.6L120.2 46M116.6 61.5L120.3 71.9M116.3 87.5L120.5 97.6M114.5 114.5L122.3 122.3M118.9 149.8L117.9 138.8M119.5 175.6L117.4 164.8M119.7 201.4L117.2 190.7M143.2 9.6L145.4 20.3M143.3 35.4L145.3 46.2M143.5 61.2L145.1 72.1M144.1 87.1L144.6 98.1M146.5 113.4L142.1 123.5M148.2 148.2L140.4 140.4M146.9 175.1L141.8 165.3M146.5 201.1L142.1 191M169.6 9.5L170.8 20.4M169.9 35.3L170.5 46.3M170.3 61.2L170 72.2M171.3 87.2L169.1 98M173.7 114.2L166.7 122.7M175.5 145.5L164.8 143.1M174.1 174.1L166.3 166.3M173.3 200.6L167.1 191.5M196 9.4L196.1 20.4M196.4 35.3L195.8 46.3M196.9 61.3L195.2 72.1M198 87.4L194.1 97.7M200 114.5L192.2 122.3M201.6 144L190.6 144.6M200.9 172.9L191.3 167.5M200 200L192.2 192.2" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M224.9 106.2L224.4 107" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M221.9 110.2L224.3 102.0L229.2 105.7Z" fill="var(--muted)"/><path d="M217.3 13.5L216.5 26.8L215.6 36.1L214.1 47.9L211.5 62.7L208.3 75.8L204.8 86.8L200.7 96.7L198.5 101.2L196.1 105.5L193.3 109.9L189.4 115.2L186.1 118.9L182.5 122.3L177.4 126.2L173.3 128.6L170.4 130L166 131.7L161.4 132.9L158.4 133.4L153.8 133.7L147.6 133.5L144.6 133.1L138.6 131.7L134.3 130.3L130.1 128.5L126.5 126.4" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M173.3 128.9L178.2 121.9L181.6 127.1Z" fill="var(--muted)"/><path d="M179.2 -6.3L180.9 12.9L181.8 29.6L182 45.8L181.6 58.3L180.3 74L179 82.8L177.3 91.1L175 99.2L173.5 103.6L171.5 108.3L169.3 112.6L165.8 118L162.6 121.7L160.3 123.9L157.9 125.8L153.9 128.2L148 130.2L141.9 130.8L137.4 130.4L133 129.3L130.1 128.3L126.5 126.4" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M171.7 108.3L171.6 99.7L177.4 101.9Z" fill="var(--muted)"/><path d="M138.4 -6.4L141 4.7L145.2 24.5L147.5 37L150.2 55L151.2 63.6L152.2 75.4L152.5 83.8L152.5 90.6L152 98.7L151.2 105L149.5 112.6L147.2 118.6L145.6 121.3L143.7 123.7L141.4 125.8L140.2 126.6L138.8 127.3L135.9 128.2L131.4 128.2L128.5 127.4L126.5 126.4" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M152.6 87.2L149.3 79.3L155.5 79.1Z" fill="var(--muted)"/><path d="M92.3 -7.2L105.5 24.8L114.9 49.5L122.2 70.6L125.1 79.9L127.8 89.5L130.1 99L131.8 108.3L132.4 114.6L132.4 119.2L131.9 122.3L131.5 123.7L130.8 125.1L129.7 126.2L128.3 126.7L126.6 126.4" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M124.7 78.6L119.4 71.9L125.3 70.1Z" fill="var(--muted)"/><path d="M34.9 -7L68.2 39.5L100.9 86.4L115.4 108L123.7 121.2L126.1 125.8" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M101.0 86.6L93.9 81.8L99.0 78.3Z" fill="var(--muted)"/><path d="M-6.9 40.7L8 49.4L33.5 64.7L53.2 76.9L77.1 92.1L106.2 111.6L118.7 120.5L125.9 125.9" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M87.9 99.2L79.5 97.4L82.9 92.3Z" fill="var(--muted)"/><path d="M-6.6 118.1L-3.5 116.5L5.3 112.8L10.4 111L21.7 107.8L27.7 106.6L36.6 105.3L48 104.6L56.5 104.7L64.4 105.3L74.2 106.6L83.5 108.5L95.8 111.9L106.2 115.7L111.9 118.2L121.4 123.1L125.9 126" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M82.2 108.1L73.8 109.7L75.0 103.6Z" fill="var(--muted)"/><path d="M-2.6 217.7L0.9 203.7L3.9 193.7L6.5 186.1L10.8 175.3L15.8 164.7L19.2 158.5L22.6 153L26.6 147.3L30 142.9L32.2 140.3L36.7 135.6L40.5 132.1L44.5 128.8L49.7 125.2L55.7 121.8L63.2 118.6L66.3 117.6L72.6 116L82 114.8L86.8 114.7L91.5 114.9L96.1 115.4L103.7 116.8L108.1 118L114 120L120.9 123.1L123.6 124.5L125.9 126" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M80.7 114.7L73.2 119.0L72.3 112.9Z" fill="var(--muted)"/><path d="M36.6 218.1L38.3 204.5L40.9 189.7L44.1 176.6L47.6 165.6L51.7 155.7L53.9 151.2L56.3 146.9L61 139.8L63 137.2L66.3 133.5L69.9 130.1L73.6 127.2L76.3 125.4L80.6 123L88 120.2L94 119L101.7 118.7L104.8 118.9L110.8 119.9L118.1 122.1L122.3 123.9L125.9 126" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M79.1 123.5L74.2 130.5L70.8 125.3Z" fill="var(--muted)"/><path d="M70.5 217.7L70.4 206.6L71 190.3L72.1 178.4L73.4 169.6L75.1 161.3L78.4 150.2L80.2 145.6L83.9 138.4L85.7 135.6L88.7 131.9L90.9 129.6L93.3 127.5L98.5 124.2L102.9 122.6L104.4 122.2L107.4 121.8L110.5 121.6L115 122L119.4 123.1L122.3 124.1L125.9 126" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M80.7 144.1L80.8 152.7L75.0 150.5Z" fill="var(--muted)"/><path d="M106.8 225.5L106.5 223.9" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M105.8 220.6L110.4 227.8L104.3 229.0Z" fill="var(--muted)"/><path d="M146.1 225.4L145.5 224" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M144.2 220.7L150.1 227.0L144.3 229.3Z" fill="var(--muted)"/><path d="M187.4 217.3L169.2 191.6L146.8 159.1L131.9 136.4L127.2 128.6L126.3 126.6" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M151.4 165.8L158.5 170.6L153.4 174.1Z" fill="var(--muted)"/><path d="M217.6 186.9L193.8 172.1L165.9 154.1L141.2 137.3L126.5 126.5" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M164.5 153.2L172.9 155.0L169.5 160.1Z" fill="var(--muted)"/><path d="M225 145.7L224.3 145.9" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M220.1 146.6L227.4 142.1L228.5 148.2Z" fill="var(--muted)"/><path d="M9.1 9.1L243.3 243.3" stroke="var(--plum)" stroke-width="2.2" stroke-dasharray="7 5" fill="none"/><path d="M167.3 167.3L176.8 171.5L171.5 176.8ZM85.1 85.1L75.6 80.9L80.9 75.6Z" fill="var(--plum)"/></g><circle cx="126.2" cy="126.2" r="4" fill="var(--ink)"/><text x="204" y="99.5" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="111.5" y="17" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><path d="M6 245H30" fill="none" stroke="var(--plum)" stroke-width="2.2" stroke-dasharray="7 5"/><text x="37" y="249" fill="var(--ink)" font-size="13">eigenline, λ &lt; 0 (in)</text><path d="M186 245H210" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity=".7"/><text x="217" y="249" fill="var(--ink)" font-size="13">orbits</text></svg>
!cap Constant forcing moves the whole picture to \((1,-1)\) and changes nothing else.

- **Shape:** \(te^{-5t}\) dominates \(e^{-5t}\) ⇒ every orbit ends tangent to the eigenline; arrows: \(A\left(\begin{smallmatrix}0\\1\end{smallmatrix}\right)=\left(\begin{smallmatrix}2\\-7\end{smallmatrix}\right)\), \(A\left(\begin{smallmatrix}1\\0\end{smallmatrix}\right)=\left(\begin{smallmatrix}-3\\-2\end{smallmatrix}\right)\)

### 讲解: 三个工具合在一起
这道题把 L5、L6 的三个工具合在一起：重特征值的第二个解、常数特解、相图。

② \(A+5I\) 的两行成比例，只剩一个方程 \(2w_1+2w_2=-1\)，取 \(w_2=0\) 得 \(w_1=-\frac12\)。③ 逆矩阵按 [T5](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s1-c7) 的口诀：\(\det A=21+4=25\)。

相图：只有一条特征直线，箭头指向原点（\(\lambda=-5\lt0\)）。其他轨线里 \(te^{-5t}\) 比 \(e^{-5t}\) 更“大”，所以靠近原点时都和特征直线相切。转的方向用几个点的切向量判断，上面最后一行就是讲义用的两个点。这叫稳定退化结点（stable improper node）。

非齐次方程组的解是齐次解加上 \(\mathbf{x}_p\)，所以相图整体平移到 \((1,-1)\)：所有解都趋于这个平衡点。

## Model: a mass on a spring | 7.2
- **Unknown:** \(y(t)\) = displacement from equilibrium

① Hooke's law: \(my''=-ky\) ⇒ \(y''=-by\), \(b=\frac km\gt0\) (because the force pulls back toward 0)

② damping (air, friction) ∝ velocity: \(-ay'\), \(a\gt0\)

③ external forcing (a motor): \(f(t)\)

!copy **Second-order linear, constant coefficients:** \(y''+ay'+by=f(t)\)

homogeneous \(\Leftrightarrow f=0\) · \(T(y)=y''+ay'+by\) is linear ⇒ \(y=y_p+y_h\) ([4.2](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s1-c3))

### 讲解: 牛顿第二定律
二阶方程最常见的来源是牛顿第二定律：力决定加速度，而加速度是二阶导数。弹簧的回复力和位移成正比、方向相反；阻尼和速度成正比、方向相反；外力只依赖时间。三者相加除以质量，就是 \(y''+ay'+by=f(t)\)。

三个系数的物理意义要记住，L8 会用：\(b\) 是弹簧的“硬度”（\(b=\omega^2\)），\(a\) 是阻尼大小，\(f\) 是外力。这一讲先解齐次方程 \(f=0\)，L9–10 再加外力。

## Second order = a 2×2 system | 7.3
① let \(z=y'\); then \(y'=z\) and \(z'=y''=-by-az\)

\[\begin{pmatrix}y\\z\end{pmatrix}'=\begin{pmatrix}0&1\\-b&-a\end{pmatrix}\begin{pmatrix}y\\z\end{pmatrix}\]

② characteristic polynomial of this matrix:

\[\lambda^2+a\lambda+b\]

**So:** L4–6 apply: its roots give the solutions; the phase portrait lives in the \((y,y')\) plane

**Check:** eigenvector for \(\lambda\): \(\left(\begin{smallmatrix}1\\\lambda\end{smallmatrix}\right)\) (first row \((-\lambda,1)\); and \(y'=\lambda y\) for \(y=e^{\lambda t}\))

### 讲解: 把速度当作第二个未知数
引入速度 \(z=y'\) 作为第二个未知函数。第一行 \(y'=z\) 是定义，第二行把原方程解出 \(y''\)，再把 \(y'\) 换成 \(z\)。

这个矩阵（叫伴随矩阵）的迹是 \(-a\)，行列式是 \(b\)，所以特征多项式是 \(\lambda^2+a\lambda+b\)，和下一张卡片的特征方程一模一样。

这个改写的用处：二阶方程的相图就是这个方程组在 \((y,y')\) 平面上的相图，横轴是位置，纵轴是速度（L8 的阻尼图）。例如 \(a=2\)、\(b=5\) 时是一个稳定螺旋。

## The characteristic equation | 7.4
① try \(y=e^{rt}\): \(y'=re^{rt}\), \(y''=r^2e^{rt}\)

② \((r^2+ar+b)\,e^{rt}=0\) and \(e^{rt}\ne0\)

!copy **Characteristic equation:** \(e^{rt}\) solves \(y''+ay'+by=0\) \(\Leftrightarrow\) \(r^2+ar+b=0\)

- **Dimension:** 2nd order ⇒ solution space of dimension 2 ⇒ \(y=c_1y_1+c_2y_2\) with \(y_1,y_2\) independent

!copy **Wronskian:** \[\begin{aligned}W(y_1,y_2)&=\det\begin{pmatrix}y_1&y_2\\y_1'&y_2'\end{pmatrix}\\&=y_1y_2'-y_1'y_2\end{aligned}\] \(W\ne0\) ⇒ independent

- **Why:** \(\left(\begin{smallmatrix}y\\y'\end{smallmatrix}\right)\) is the vector solution of [7.3](#s1-c4); this is the test of [4.3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s1-c4)

### 讲解: 每求一次导多一个 r
直接猜 \(y=e^{rt}\) 也能得到同样的条件：每求一次导多一个 \(r\)，方程变成 \((r^2+ar+b)e^{rt}=0\)，指数永远不为零，只能是括号为零。

二阶方程的解空间是二维的（对应 2×2 方程组），所以需要两个独立解。检查独立性用朗斯基行列式：第一行是两个函数，第二行是它们的导数。它其实就是方程组的两个向量解 \((y_1,y_1')\)、\((y_2,y_2')\) 排成的行列式。

下面三张卡片依次是特征方程的三种根：不同实根、复根、重根。

## Example 1: distinct real roots, \(y''-y'-2y=0\) | 7.5 ★ · lecture notes
① \(r^2-r-2=(r-2)(r+1)\) ⇒ \(r=-1,\ 2\)

② \(y_1=e^{-t}\), \(y_2=e^{2t}\)

③ independent:

\[\begin{aligned}W&=e^{-t}\cdot2e^{2t}-(-e^{-t})\cdot e^{2t}\\&=3e^t\ne0\end{aligned}\]

!copy **General solution:** \(y=c_1e^{-t}+c_2e^{2t}\)

**Careful:** the notes (p. 36) write the middle step as \(2e^t-(-2e^t)\); it is \(2e^t-(-e^t)\).

### 讲解: 两个指数，W 不为 0
最简单的情况：特征方程有两个不同实根，两个指数直接就是两个独立解。朗斯基行列式中 \(y_1'=-e^{-t}\)，带负号，所以第二项是减去一个负数。讲义这里中间一步的系数写错了，结果 \(3e^t\) 是对的。

## Example 2: complex roots, \(y''+2y'+10y=0\) | 7.6 ★★ · lecture notes
① \(r=\frac{-2\pm\sqrt{4-40}}2=-1\pm3i\)

② take Re and Im of one complex solution (same argument as [5.4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s2-c6))

\[e^{(-1+3i)t}=e^{-t}\cos3t+i\,e^{-t}\sin3t\]

③ independent: \(W(y_1,y_2)=3e^{-2t}\ne0\)

!copy **General solution:** \(y=e^{-t}\big(c_1\cos3t+c_2\sin3t\big)\)

**Careful:** the notes (p. 36) give \(W=6e^{-2t}\); the correct value is \(3e^{-2t}\). In general \(W(e^{\alpha t}\cos\beta t,e^{\alpha t}\sin\beta t)=\beta e^{2\alpha t}\).

### 讲解: 实部管衰减，虚部管振荡
复根时和复特征值完全一样：取一个复根，写出复解 \(e^{(\alpha+i\beta)t}\)，用欧拉公式拆开，实部和虚部就是两个实解。这里比方程组简单，因为没有特征向量要乘。

可以直接记结论：根是 \(\alpha\pm i\beta\)，通解就是 \(e^{\alpha t}(c_1\cos\beta t+c_2\sin\beta t)\)。

**注意：**讲义第 36 页这个朗斯基行列式算成了 \(6e^{-2t}\)。展开： \[\begin{aligned}W&=e^{-2t}\big[\cos3t\,(3\cos3t-\sin3t)\\&\quad+(\cos3t+3\sin3t)\sin3t\big]\\&=3e^{-2t}\end{aligned}\] 不影响“不为零”的结论，但如果要算 \(W\)，答案是 \(3e^{-2t}\)。

## Example 3: a repeated root, \(y''-6y'+9y=0\) | 7.7 ★★ · lecture notes
① \(r^2-6r+9=(r-3)^2\) ⇒ \(r=3\) only ⇒ one solution \(e^{3t}\)

② second solution \(te^{3t}\) (same reason as [6.3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s3-c4))

③ check: \(y'=(1+3t)e^{3t}\), \(y''=(6+9t)e^{3t}\)

\[(6+9t)-6(1+3t)+9t=0\ ✓\]

④ independent:

\[\begin{aligned}W&=e^{3t}(1+3t)e^{3t}-3e^{3t}\cdot te^{3t}\\&=e^{6t}\ne0\end{aligned}\]

!copy **General solution:** \(y=(c_1+c_2t)\,e^{3t}\)

### 讲解: 重根就乘 t
重根只给出一个指数解，第二个解在前面乘 \(t\)。这和方程组的重特征值是同一件事（[7.3](#s1-c4) 的矩阵不可对角化），但二阶方程里不用解 \(\mathbf{w}\)，直接写 \(te^{rt}\) 就行。

③ 代入检验时，把 \(e^{3t}\) 约掉，只比较括号里的多项式，计算量最小。

## [copy] In your notebook | 7.8 · the lecture in short
### y″ + ay′ + by = 0: roots of r² + ar + b
\(r_1\ne r_2\) :: \(y=c_1e^{r_1t}+c_2e^{r_2t}\)
\(\alpha\pm i\beta\) :: \(y=e^{\alpha t}(c_1\cos\beta t+c_2\sin\beta t)\)
\(r\) twice :: \(y=(c_1+c_2t)\,e^{rt}\)

### The main points
- as a system: \(\left(\begin{smallmatrix}0&1\\-b&-a\end{smallmatrix}\right)\), same characteristic polynomial
- \(W=y_1y_2'-y_1'y_2\ne0\) ⇒ independent
- \(\mathbf{x}'=A\mathbf{x}+\mathbf{b}\): portrait = homogeneous portrait shifted to \(\mathbf{x}_p\)

## Before you go on | what you should be able to do
- 画出非齐次方程组的相图（齐次相图平移到 \(\mathbf{x}_p\)）。
- 从弹簧模型推出 \(y''+ay'+by=f(t)\)，说出每一项的意义。
- 把二阶方程改写成方程组，并说明特征多项式相同。
- 三种根的情况下都能写出通解。
- 正确算出朗斯基行列式。

## [practice] Check yourself | try first, then open the answer
? Solve \(y''-5y'+6y=0\). | ★
: \(r^2-5r+6=(r-2)(r-3)\):

\[y=c_1e^{2t}+c_2e^{3t}\]

**思路** 两个不同实根，直接写。

? Solve \(y''+4y'+4y=0\), \(y(0)=1\), \(y'(0)=0\). | ★★
: \(r=-2\) twice: \(y=(c_1+c_2t)e^{-2t}\), \(y'=(c_2-2c_1-2c_2t)e^{-2t}\).

\(c_1=1\), \(c_2-2c_1=0\) ⇒ \(c_2=2\).

\[y=(1+2t)\,e^{-2t}\]

**思路** 重根，求导用乘积法则。这是临界阻尼（\(a=4=2\omega\)）。

? Solve \(y''+2y'+5y=0\), \(y(0)=0\), \(y'(0)=2\). | ★★
: \(r=-1\pm2i\): \(y=e^{-t}(c_1\cos2t+c_2\sin2t)\).

\(y(0)=c_1=0\). Then \(y=c_2e^{-t}\sin2t\), \(y'(0)=2c_2=2\) ⇒ \(c_2=1\).

\[y=e^{-t}\sin2t\]

**思路** 先用 \(y(0)\) 消掉 \(c_1\)，再求导，计算量小很多。

? Compute \(W(\cos\omega t,\sin\omega t)\). When are they independent? | ★
:
\[\begin{aligned}W&=\cos\omega t\cdot\omega\cos\omega t\\&\quad-(-\omega\sin\omega t)\sin\omega t=\omega\end{aligned}\]

Independent whenever \(\omega\ne0\).

**思路** 用 \(\cos^2+\sin^2=1\)。
