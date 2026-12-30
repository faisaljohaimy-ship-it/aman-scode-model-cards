# أمان وScode | بطاقات قياس محلية

**العربية** · [English](#english)

ماذا يحدث إذا طلبت من نموذج محلي كتابة دالة قصيرة؟ اختبرنا نموذجين على جهاز واحد مزوّد ببطاقة NVIDIA RTX 5090 Laptop. هذه قياسات تجريبية من ديسمبر ٢٠٢٦. لا تحدّد سرعة خدمة الويب على هاتفك، ولا تقيس جودة العربية أو أمان النموذجين.

نحسب زمن أول رد **TTFT** من إرسال الطلب إلى وصول أول جزء نصي غير فارغ. السياق هو عدد التوكنات الذي ضُبط في الاختبار. تختلف طريقة حساب السرعة بين النموذجين، لذلك لا نرتّبهما بحسب الأرقام.

## سابي | Sabi-Noema 1.5

استخدمنا [أوزان Q4_K_M](https://huggingface.co/sabicap/sabi-noema-1.5-GGUF/tree/87a26989f9ece8fe9fbecc7ebd5d74d12e40f6d0) مع مشغّل يدعم تمريرتين من LoopRes عبر موصّل Scode محلي في WSL2. طلبنا كتابة دالة بحث ثنائي بلغة Python ثلاث مرات. أعدنا حساب السرعة بقسمة ١٤٥ توكن على وقت الطلب بالثواني. تعذّر تحميل النموذج في اختبار منفصل بمشغّل llama.cpp القياسي b13758.

| المحاولة · Run | السياق · Context | TTFT (ms) | المدة · Total (ms) | توكن/ث · End-to-end tok/s |
| --- | ---: | ---: | ---: | ---: |
| 1 | 8192 | 1687.852 | 7581.773 | 19.125 |
| 2 | 8192 | 878.531 | 6755.347 | 21.464 |
| 3 | 8192 | 895.713 | 6756.476 | 21.461 |

## كوين | Qwen3-Coder-30B-A3B-Instruct

استخدمنا [تكميم Unsloth Q4_K_M](https://huggingface.co/unsloth/Qwen3-Coder-30B-A3B-Instruct-GGUF/tree/b17cb02dd882d5b6ab62fc777ad2995f19668350) على Windows وCUDA و[llama.cpp b13758](https://github.com/ggml-org/llama.cpp/releases/tag/b13758). كل صف يبيّن وسيط ثلاث محاولات قصيرة بعد طلب إحماء مستقل، بواقع ٦٦ توكن لكل جواب. السرعة هنا من توقيت التوليد في الخادم، ويُستبعد تحميل النموذج. عند اختبار إدخال أطول بلغ زمن أول نص ٥٧٨٫٤٧ ثم ١٣٨٧٫٠٢ مللي ثانية، وأضاف النموذج نصًا غير مطلوب في المرتين.

| المحاولة · Run | السياق · Context | TTFT p50 (ms) | إجمالي · Total p50 (ms) | توكن/ث · Generation p50 (tok/s) |
| --- | ---: | ---: | ---: | ---: |
| 1 | 4096 | 29.25 | 303.82 | 246.57 |
| 2 | 4096 | 29.85 | 301.69 | 247.82 |
| 1 | 8192 | 29.69 | 304.20 | 247.50 |
| 2 | 8192 | 47.16 | 309.50 | 248.67 |

## English

These two local model cards describe small December 2026 experiments on an NVIDIA RTX 5090 Laptop GPU. TTFT measures time from request dispatch to the first nonempty text received by a local client. Context refers to the configured token window. The measurements apply to these experiments only. They do not establish hosted latency, mobile performance, Arabic quality or safety.

* **Sabi-Noema 1.5** used Q4_K_M weights with a custom two-pass LoopRes runtime through a local Scode adapter in WSL2. Three requests for the same Python binary search function returned 145 tokens each. Throughput in the first table includes the full request duration. A separate stock llama.cpp b13758 load failed.
* **Qwen3-Coder-30B-A3B-Instruct** used Unsloth Q4_K_M, llama.cpp b13758 and CUDA on Windows. Each row in the second table is the median of three 66-token replies after a separate warm-up. Generation speed uses server generation timings. Loading is excluded. Temperature was zero, seed 42, output limit 96, one stream, `--load-mode none`. Two separate long-input trials took 578.47 and 1387.02 ms to first text. Both produced unwanted extra text.
* The two throughput definitions differ. Comparing them as a leaderboard would be misleading. The linked model publishers document the weights. The measurements are our own.

### تحقق محلي · Local check

يشغّل `node check.mjs` فحصًا للجداول والحساب من دون اتصال أو تنزيل للأوزان.

Run `node check.mjs` with Node.js 24 to check the published table dimensions and Sabi arithmetic offline. This check does not run inference. Only the measurement extracts and their interpretation are distributed here.
