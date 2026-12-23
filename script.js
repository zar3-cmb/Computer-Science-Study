const ic = {
  os: '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="10"/><circle cx="40" cy="40" r="22"/><circle cx="40" cy="40" r="34"/></svg>',
  cg: '<svg viewBox="0 0 80 80"><path d="M8 66 C24 66 24 14 40 14 S58 66 72 66"/><circle cx="40" cy="14" r="3"/></svg>',
  mp: '<svg viewBox="0 0 80 80"><rect x="22" y="22" width="36" height="36"/><path d="M30 22v-10M40 22v-10M50 22v-10M30 58v10M40 58v10M50 58v10M22 30h-10M22 40h-10M22 50h-10M58 30h10M58 40h10M58 50h10"/></svg>',
  qa: '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="30"/><path d="M26 41l10 10 20-22"/></svg>',
  se: '<svg viewBox="0 0 80 80"><path d="M40 12l30 14-30 14-30-14zM10 40l30 14 30-14M10 54l30 14 30-14"/></svg>',
  pl: '<svg viewBox="0 0 80 80"><path d="M30 18l-18 22 18 22M50 18l18 22-18 22M44 14l-8 52"/></svg>',
};
const S = [
  {
    id: "advanced-os",
    t: "Advanced Operating Systems",
    c: "#e8472b",
    i: "os",
    sub: "العمليات، الـ Threads، الجدولة، الـ Deadlocks والـ Synchronization",
    ch: [
      [
        "Chapter 1: Processes",
        "الـ Process هو برنامج شغال: كوده + الـ Program Counter + الـ Stack + الـ Data. حالاته: New, Ready, Running, Waiting, Terminated. نظام التشغيل بيحفظ بيانات كل Process في PCB، وبيبدل بين العمليات بـ Context Switch.",
      ],
      [
        "Chapter 2: Threads & Concurrency",
        "الـ Thread هو أصغر وحدة تنفيذ جوه الـ Process، وبيشارك باقي الـ Threads في الكود والـ Heap لكن له Stack وسجلات خاصة. بيدي استجابة أسرع واستفادة أحسن من الأنوية المتعددة، وفيه نماذج User-level وKernel-level.",
      ],
      [
        "Chapter 3: Process Synchronization",
        "لما أكتر من Process يوصلوا لنفس البيانات بيحصل Race Condition. الحل لازم يحقق Mutual Exclusion وProgress وBounded Waiting. أدواته: Locks وSemaphores وMonitors.",
      ],
      [
        "Chapter 4: CPU Scheduling",
        "الهدف توزيع الـ CPU على العمليات. الخوارزميات: FCFS، SJF، Priority، Round Robin. بنقارن بينها بـ Waiting Time وTurnaround Time وResponse Time.",
      ],
      [
        "Chapter 5: Deadlocks",
        "الـ Deadlock بيحصل لما العمليات كل واحدة ماسكة مورد وبتستنى التاني. شروطه الأربعة: Mutual Exclusion، Hold & Wait، No Preemption، Circular Wait. بنتعامل معاه بالمنع أو التجنب (Banker) أو الاكتشاف والاسترجاع.",
      ],
      [
        "Chapter 7: Synchronization Examples",
        "مسائل كلاسيكية: Bounded-Buffer وReaders-Writers وDining Philosophers، وبتتحل بالـ Semaphores والـ Monitors.",
      ],
    ],
    ai: [
      "الفكرة الكبيرة في المادة: نظام التشغيل بيدير مواردك (CPU والذاكرة) وبيحافظ إن العمليات متتخانقش على بعض. فكّر في Process كأنه مطعم، والـ Threads هم الطباخين جواه.",
      "للمذاكرة: افهم جدول حالات الـ Process الأول، وبعدين حل مسائل الجدولة بالرسم (Gantt Chart) لأنها أكتر حاجة بتيجي في الامتحان. وفي الـ Deadlock احفظ الشروط الأربعة بالترتيب.",
    ],
  },
  {
    id: "computer-graphics",
    t: "Computer Graphics",
    c: "#1f9d8a",
    i: "cg",
    sub: "رسم الخطوط والدوائر وتعبئة المساحات على الشاشة",
    ch: [
      [
        "Chapter 1: Introduction",
        "الجرافيكس هو توليد الصور بالكمبيوتر. الشاشة عبارة عن Raster (شبكة بيكسلات) وكل بيكسل له إحداثيات ولون، ومنها مفاهيم الدقة (Resolution) وFrame Buffer.",
      ],
      [
        "Chapter 2: Line Drawing",
        "مشكلتنا إن الخط المستمر لازم يتحول لبيكسلات منفصلة. خوارزمية DDA بتحسب بالـ slope ومعاها تقريب (Round)، وBresenham أسرع لأنها بتستخدم أعداد صحيحة بس ومتغير قرار (Decision Parameter) بيحدد البيكسل التالي.",
      ],
      [
        "Chapter 3: Circle & Ellipse",
        "الدايرة متماثلة 8 أجزاء، فنحسب جزء واحد ونعكسه. خوارزمية Midpoint Circle بتستخدم decision parameter بالأعداد الصحيحة، ونفس الفكرة بتتطبق على الـ Ellipse بتقسيمه لمنطقتين.",
      ],
      [
        "Chapter 4: Area & Polygon Filling",
        "تعبئة المضلعات بطريقتين: Scan-line اللي بيمشي سطر سطر ويحسب تقاطعات الحواف، وBoundary Fill / Flood Fill اللي بتبدأ من نقطة وتنتشر في الجيران (4-connected أو 8-connected).",
      ],
    ],
    ai: [
      "الجرافيكس كله حيلة واحدة: نحول الرياضيات المستمرة لبيكسلات منفصلة بأقل حساب ممكن. عشان كده Bresenham وMidpoint مهمين: بيستغنوا عن الضرب والكسور.",
      "للمذاكرة: جرّب خوارزمية Bresenham على خط صغير بالقلم (مثلاً من (1,1) لـ (8,5)) وسجّل قيمة الـ decision parameter في كل خطوة، لأن الامتحان غالباً بيطلب الجدول ده.",
    ],
  },
  {
    id: "microprocessing",
    t: "Microprocessing",
    c: "#1f6fd1",
    i: "mp",
    sub: "معالج 8086 ولغة الـ Assembly",
    ch: [
      [
        "Chapter 0: Introduction",
        "الـ CPU متوصل بالذاكرة والـ I/O عن طريق Buses: Data bus ثنائي الاتجاه، Address bus أحادي الاتجاه، وControl bus. عدد الذاكرة = 2 أس عدد خطوط العنوان (16 bit = 64KB، 32 bit = 4GB). جوه الـ CPU: ALU وProgram Counter وInstruction Decoder وRegisters.",
      ],
      [
        "Chapter 1: 80x86 Microprocessor",
        "السجلات: عامة (AX, BX, CX, DX)، مؤشرات (SP, BP)، فهرسة (SI, DI)، مقاطع (CS, DS, SS, ES)، وIP وFlags. تعليمة MOV لا تنقل 16 bit في 8 bit، ولا تحمّل قيمة مباشرة في سجل مقطع. العنوان الفيزيائي = Segment × 16 + Offset، مثال: DS=5000 وOffset=1950 يدي 51950.",
      ],
      [
        "Stack وAddressing Modes",
        "الـ PUSH بينقص SP بـ 2 والـ POP بيزوده بـ 2، ولازم سجل 16 bit. أنماط العنونة السبعة: Register, Immediate, Direct, Register Indirect, Based Relative, Indexed Relative, Based Indexed.",
      ],
      [
        "Chapter 2: Assembly Programming",
        "التعليمات (Instructions) بتتحول لكود آلة، أما الـ Directives زي DB وDW وORG وDUP فلا. القفز: Short جوه ‎-128 إلى ‎+127، وNear جوه الـ Segment (IP بس يتغير)، وFar بره الـ Segment (CS وIP). CALL بتحفظ عنوان الرجوع وRET بترجعه.",
      ],
      [
        "Chapter 3: Arithmetic & Logic",
        "ADD/ADC وSUB/SBB وMUL/DIV (ممنوع Immediate في MUL وDIV). منطقية: AND, OR, XOR. إزاحة: SHL/SHR وSAL/SAR. دوران: ROL/ROR. وCMP بتضبط CF وZF حسب المقارنة.",
      ],
    ],
    ai: [
      "فكّر في الـ 8086 كمكتب صغير: السجلات هي الأدراج، والـ Segment هو الدولاب، والـ Offset هو رقم الدرج جواه. فهم العنوان الفيزيائي هو مفتاح نص الأسئلة.",
      "للمذاكرة: احفظ قاعدة المسموح والممنوع في MOV (حجمين مختلفين، segment، immediate في segment). وحل أمثلة الـ Flags بكتابة الأعداد بالباينري، زي مثال 9F + 81 اللي طلع CF=1 وOF=1.",
    ],
  },
  {
    id: "quality-assurance",
    t: "Quality Assurance & Six Sigma",
    c: "#e8960c",
    i: "qa",
    sub: "ضمان الجودة، أنواع الاختبار، DMAIC والـ Six Sigma",
    ch: [
      [
        "Quality Assurance",
        "الـ QA موجّه للعملية وبيركز على الوقاية، أما الـ Quality Control موجّه للمنتج وبيركز على اكتشاف العيوب. اكتشاف الأخطاء بدري أرخص وبيطلّع منتج أعلى جودة.",
      ],
      [
        "أنواع الاختبار وأدواته",
        "Functional وPerformance وSecurity وUsability وCompatibility. وقائمة OWASP Top 10 هي المرجع لأخطر مخاطر أمان تطبيقات الويب، وتبنّيها أول خطوة لكتابة كود آمن.",
      ],
      [
        "Six Sigma",
        "مجموعة أساليب لتقليل العيوب والتباين، والهدف 3.4 عيب لكل مليون فرصة. بتعتمد على DMAIC: Define وMeasure وAnalyze وImprove وControl. وDMADV للتصميم من الصفر (Design وValidate). و Lean Six Sigma بتضيف تقليل الهدر.",
      ],
      [
        "الأدوات والمستويات",
        "أدوات: 5 Whys وكايزن (تحسين مستمر) وBenchmarking وPoka-yoke ورسم تدفق القيمة. السبع أدوات: Cause & Effect وFlow Chart وPareto وHistogram وCheck Sheet وScatter وControl Chart. المستويات: White ثم Yellow ثم Green ثم Black ثم Master Black Belt.",
      ],
    ],
    ai: [
      "الفرق الأهم: الـ QA بيمنع المشكلة قبل ما تحصل، والـ QC بيلاقيها بعد ما حصلت. وSix Sigma هي طريقة علمية بالأرقام للوصول لعمليات شبه خالية من العيوب.",
      "للمذاكرة: احفظ كلمة DMAIC بترتيبها، واربط كل أداة بمرحلتها (مثلاً 5 Whys في Analyze). وفي أسئلة الـ MCQ بتاعة TQM ركّز على: Pareto لتحديد الأولويات، وControl Chart لمراقبة العملية مع الوقت.",
    ],
  },
  {
    id: "software-engineering-2",
    t: "Software Engineering 2",
    c: "#8e44ad",
    i: "se",
    sub: "دورة حياة البرمجيات ومستويات الاختبار",
    ch: [
      [
        "Lecture 1: Concepts Revision",
        "مراجعة المفاهيم الأساسية للهندسة البرمجية ونماذج التطوير.",
      ],
      [
        "Lecture 2: SDLC Phases",
        "مراحل دورة التطوير: متطلبات، تصميم، تنفيذ، اختبار، صيانة، ولكل مرحلة أنشطتها ومخرجاتها.",
      ],
      [
        "Lecture 3: Unit Test",
        "اختبار أصغر وحدة في الكود (دالة أو Class) بشكل منفصل، وعادة بيعمله المبرمج نفسه.",
      ],
      [
        "Lectures 4-5: Integration & System Test",
        "Integration Test بيتأكد إن الوحدات شغالة مع بعض (Top-down, Bottom-up)، وSystem Test بيختبر النظام كله مقابل المتطلبات.",
      ],
      [
        "Lecture 6: Acceptance Test",
        "اختبار قبول العميل للنظام قبل التسليم (Alpha وBeta).",
      ],
    ],
    ai: [
      "الاختبار بيتبني زي الهرم: وحدات كتير صغيرة تحت (Unit) وبعدين تكامل ثم نظام ثم قبول، وكل مستوى بيجاوب على سؤال مختلف: هل الجزء سليم؟ هل الأجزاء متفاهمة؟ هل النظام كله صح؟ هل العميل موافق؟",
      "للمذاكرة: اكتب لكل مستوى: مين بيختبر، إيه اللي بيتختبر، ومتى. وراجع الشرح المفصل في ملف المحاضرات لأني لخّصت العناوين بس.",
    ],
  },
  {
    id: "programming-languages",
    t: "Theory of Programming Languages",
    c: "#2f7d4f",
    i: "pl",
    sub: "كيف تتحول لغة البرمجة إلى كود يفهمه الجهاز",
    ch: [
      [
        "Chapter 1: Overview of Compilation",
        "الـ Compiler بيحوّل الكود المصدري لكود هدف على مراحل: Lexical Analysis (تقسيم لـ Tokens)، Syntax Analysis (بناء Parse Tree)، Semantic Analysis (فحص الأنواع والمعنى)، ثم توليد الكود وتحسينه.",
      ],
      ["Chapter 2", "يكمل الشرح في ملف المادة (لم ألخصه هنا بالتفصيل)."],
      ["Chapter 3", "يكمل الشرح في ملف المادة (لم ألخصه هنا بالتفصيل)."],
    ],
    ai: [
      "فكّر في الـ Compiler كمترجم: الأول بيقسّم الجملة لكلمات (Lexer)، بعدين يتأكد إن القواعد صح (Parser)، بعدين يفهم المعنى (Semantic)، وأخيراً يكتب الترجمة.",
      "للمذاكرة: ارسم Pipeline المراحل بالترتيب وحدد مدخل ومخرج كل مرحلة.",
    ],
  },
];
const $ = (id) => document.getElementById(id);
$("shelf").innerHTML = S.map(
  (s, i) =>
    `<button class="book" style="background:${s.c};--i:${i}" onclick="openBook(this,'${s.id}')"><h3>${s.t}</h3>${ic[s.i]}<small>الشرح جاهز</small></button>`,
).join("");
(function () {
  const h = $("hero");
  for (let i = 0; i < 30; i++) {
    const d = document.createElement("div");
    d.className = "sheet";
    const w = 80 + Math.random() * 80;
    d.style.cssText = `width:${w}px;height:${w * 1.3}px;--r:${Math.random() * 360}deg;--dx:${Math.random() * 70 - 35}px;--dy:${Math.random() * 70 - 35}px;--d:${5 + Math.random() * 6}s;transition-delay:${i * 40}ms`;
    h.insertBefore(d, h.firstChild);
  }
  const all = () => h.querySelectorAll(".sheet");
  let out = false,
    first = true;
  const fly = () => {
    if (out) return;
    out = true;
    all().forEach((d) => {
      d.classList.remove("rst");
      void d.offsetWidth;
      d.style.left = Math.random() * 100 + "%";
      d.style.top = Math.random() * 100 + "%";
      d.classList.add("on");
    });
  };
  const hide = () => {
    out = false;
    all().forEach((d) => {
      d.classList.add("rst");
      d.classList.remove("on");
      d.style.left = "50%";
      d.style.top = "50%";
    });
  };
  new IntersectionObserver(
    (es) => {
      const r = es[0].intersectionRatio;
      if (r >= 0.6) {
        if (first) setTimeout(fly, 700);
        else fly();
        first = false;
      } else if (r <= 0.05) hide();
    },
    { threshold: [0, 0.05, 0.6, 1] },
  ).observe(h);
})();
function route() {
  const s = S.find((x) => x.id === location.hash.slice(1));
  $("home").style.display = s ? "none" : "block";
  $("subject").style.display = s ? "block" : "none";
  if (!s) {
    document
      .querySelectorAll(".book.open")
      .forEach((b) => b.classList.remove("open"));
    if (cur) {
      cur = null;
      requestAnimationFrame(() => $("books").scrollIntoView());
    }
    return;
  }
  cur = s;
  head();
  bookUI();
  exam();
  window.scrollTo(0, 0);
}
const Q = {
  "advanced-os": [
    [
      "أي شرط ليس من شروط الـ Deadlock الأربعة؟",
      ["Mutual Exclusion", "Hold & Wait", "Context Switch", "Circular Wait"],
      2,
    ],
    [
      "الـ PCB بيخزّن إيه؟",
      [
        "بيانات العملية وحالتها",
        "كود المستخدم فقط",
        "محتوى الهارد",
        "جدول الـ IP",
      ],
      0,
    ],
    [
      "أي خوارزمية جدولة تعتمد على الـ Time Quantum؟",
      ["FCFS", "SJF", "Round Robin", "Priority"],
      2,
    ],
  ],
  "computer-graphics": [
    [
      "خوارزمية Bresenham تستخدم؟",
      [
        "أعداد صحيحة ومتغير قرار",
        "ضرب كسور في كل خطوة",
        "الدوال المثلثية",
        "أعداد عشرية فقط",
      ],
      0,
    ],
    ["الدايرة متماثلة كام جزء؟", ["2", "4", "8", "16"], 2],
    [
      "أي طريقة تملأ المضلع سطر سطر؟",
      ["Flood Fill", "Scan-line", "Boundary Fill", "DDA"],
      1,
    ],
  ],
  microprocessing: [
    [
      "العنوان الفيزيائي لو DS=5000 والـ Offset=1950؟",
      ["51950", "6950", "5195", "50000"],
      0,
    ],
    [
      "الـ Address bus اتجاهه؟",
      ["ثنائي الاتجاه", "أحادي الاتجاه", "غير محدد", "يتغير حسب التعليمة"],
      1,
    ],
    ["بعد PUSH AX قيمة SP بتبقى؟", ["SP+2", "SP-2", "SP+1", "ثابتة"], 1],
  ],
  "quality-assurance": [
    [
      "هدف Six Sigma؟",
      [
        "3.4 عيب لكل مليون فرصة",
        "34 عيب لكل مليون",
        "صفر تكلفة",
        "5 دقائق لكل خطوة",
      ],
      0,
    ],
    [
      "ترتيب DMAIC؟",
      [
        "Define, Measure, Analyze, Improve, Control",
        "Design, Make, Analyze, Install, Check",
        "Measure, Define, Improve, Analyze, Control",
        "Define, Model, Apply, Improve, Check",
      ],
      0,
    ],
    [
      "الـ QA بيركز على؟",
      ["الوقاية وتحسين العملية", "اكتشاف العيوب فقط", "التسعير", "التسويق"],
      0,
    ],
  ],
  "software-engineering-2": [
    [
      "اختبار أصغر وحدة في الكود اسمه؟",
      ["Unit Test", "System Test", "Acceptance Test", "Integration Test"],
      0,
    ],
    [
      "أي اختبار بيعمله العميل قبل التسليم؟",
      ["Unit", "Integration", "Acceptance", "Regression"],
      2,
    ],
    [
      "Integration Test بيتأكد من؟",
      ["الوحدات شغالة مع بعض", "سرعة الشبكة", "شكل الواجهة", "كتابة التوثيق"],
      0,
    ],
  ],
  "programming-languages": [
    [
      "أول مرحلة في الـ Compiler؟",
      [
        "Lexical Analysis",
        "Code Generation",
        "Semantic Analysis",
        "Optimization",
      ],
      0,
    ],
    [
      "الـ Lexer بيطلّع؟",
      ["Tokens", "Parse Tree", "Machine Code", "Symbol Table"],
      0,
    ],
    [
      "فحص الأنواع بيحصل في؟",
      ["Syntax Analysis", "Semantic Analysis", "Lexical Analysis", "Linking"],
      1,
    ],
  ],
};
let cur,
  mode = "full",
  qi = 0,
  sc = 0;
function head() {
  const s = cur;
  $("subject").style.setProperty("--c", s.c);
  $("sT").textContent = s.t;
  $("sS").textContent = s.sub;
  $("sI").innerHTML = ic[s.i];
  $("sTh").innerHTML =
    `${ic[s.i]}<b>خلاصة المادة</b><span>${s.ch.length} أقسام بالترتيب</span>`;
  $("bFull").innerHTML =
    `<b>الكتاب الكامل</b><span>${s.ch.length} أقسام بالشرح المفصل</span>`;
  $("bSum").innerHTML = "<b>الملخص</b><span>أهم نقطة في كل قسم</span>";
  $("sAI").innerHTML =
    "<h2>شرح AI للمادة</h2>" + s.ai.map((p) => `<p>${p}</p>`).join("");
}
function list() {
  const f = mode == "sum";
  $("bFull").className = "sc" + (f ? "" : " on");
  $("bSum").className = "sc" + (f ? " on" : "");
  $("sCh").innerHTML =
    '<h3 class="ih">الفهرس</h3>' +
    cur.ch
      .map(
        (c, i) =>
          `<details${i ? "" : " open"}><summary><span class="${i ? "" : "r"}">${c[0]}</span><em>${Math.max(2, Math.round(c[1].length / 110))} د</em></summary><div><p>${f ? c[1].split(/(?<=\.)\s/)[0] : c[1]}</p></div></details>`,
      )
      .join("");
}
function exam() {
  const n = Q[cur.id].length;
  $("sEx").innerHTML =
    `<div class="exh"><div><h3>امتحان المادة</h3><p class="sub">${n} أسئلة اختيار من متعدد من المنهج.</p></div><div class="bt"><button class="rb" onclick="qi=0;sc=0;ask()">ابدأ الامتحان</button><button class="ob" onclick="allq()">كل الأسئلة (${n})</button></div></div><div id="qa"></div>`;
}
function ask() {
  const q = Q[cur.id];
  if (qi >= q.length) {
    $("qa").innerHTML =
      `<div class="qb"><h4>النتيجة: ${sc} من ${q.length}</h4></div>`;
    return;
  }
  const t = q[qi];
  $("qa").innerHTML =
    `<div class="qb"><h4>${qi + 1}/${q.length}. ${t[0]}</h4>${t[1].map((x, k) => `<button class="op" dir="auto" onclick="pick(${k},this)">${x}</button>`).join("")}</div>`;
}
function pick(k, b) {
  const a = Q[cur.id][qi][2];
  b.parentNode.querySelectorAll(".op").forEach((x, j) => {
    x.disabled = true;
    if (j == a) x.classList.add("ok");
  });
  if (k == a) sc++;
  else b.classList.add("no");
  setTimeout(() => {
    qi++;
    ask();
  }, 1100);
}
function allq() {
  $("qa").innerHTML = Q[cur.id]
    .map(
      (q, i) =>
        `<div class="qb"><h4>${i + 1}. ${q[0]}</h4>${q[1].map((x, k) => `<div class="op${k == q[2] ? " ok" : ""}" dir="auto">${x}</div>`).join("")}</div>`,
    )
    .join("");
}
const BK = window.BOOKDATA;
let pg = 0;
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
function openBook(b, id) {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
    location.hash = id;
    return;
  }
  const r = b.getBoundingClientRect(),
    c = getComputedStyle(b).backgroundColor,
    W = innerWidth,
    H = innerHeight,
    w = Math.min(W * 0.8, 380),
    h = Math.min(H * 0.78, 520);
  const o = document.createElement("div");
  o.className = "bko";
  o.innerHTML = `<div class="bkp">${b.querySelector("h3").textContent}</div><div class="bkc"><div class="bkf" style="background:${c}">${b.innerHTML}</div><div class="bkb"></div></div>`;
  Object.assign(o.style, {
    left: r.left + "px",
    top: r.top + "px",
    width: r.width + "px",
    height: r.height + "px",
  });
  document.body.appendChild(o);
  b.classList.add("open");
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      Object.assign(o.style, {
        left: (W - w) / 2 + "px",
        top: (H - h) / 2 + "px",
        width: w + "px",
        height: h + "px",
      });
      setTimeout(() => o.classList.add("op"), 600);
      setTimeout(() => o.classList.add("zm"), 1600);
      setTimeout(() => {
        location.hash = id;
      }, 1850);
      setTimeout(() => o.remove(), 2400);
    }),
  );
}
function bookUI() {
  const s = cur,
    N = BK.B[s.id].length;
  $("bFull").innerHTML = `<b>الكتاب الكامل</b><span>${N} صفحة من ملازمك</span>`;
  $("bSum").innerHTML = "<b>الملخص</b><span>في آخر الكتاب</span>";
  $("bFull").className = "sc";
  $("bSum").className = "sc";
  $("bFull").onclick = () => go(0);
  $("bSum").onclick = () => go(N);
  $("sCh").innerHTML =
    '<h3 class="ih">الفهرس</h3>' +
    BK.I[s.id]
      .map(
        (c) =>
          `<button class="ix" onclick="go(${c[1]})"><span dir="auto">${c[0]}</span><em>ص ${c[1] + 1}</em></button>`,
      )
      .join("") +
    `<button class="ix" onclick="go(${N})"><span>الملخص (آخر الكتاب)</span><em>ص ${N + 1}</em></button>`;
  $("sRd").innerHTML = '<div class="rb2" id="rbar"></div><div id="rpg"></div>';
  go(0, 1);
}
function go(n, q) {
  const s = cur,
    P = BK.B[s.id],
    N = P.length;
  pg = Math.max(0, Math.min(N, n));
  $("rbar").innerHTML =
    `<button onclick="go(pg+1)" ${pg >= N ? "disabled" : ""}>التالي ←</button><span>${pg == N ? "ملخص كل شابتر" : "صفحة " + (pg + 1) + " / " + N}</span><button onclick="go(pg-1)" ${pg < 1 ? "disabled" : ""}>→ السابق</button>`;
  let x;
  if (pg == N) {
    x =
      '<div class="sm"><h3>ملخص كل شابتر</h3>' +
      BK.S[s.id]
        .map((c) => `<h4 dir="auto">${c[0]}</h4><p>${c[1]}</p>`)
        .join("") +
      "</div>";
  } else {
    x = `<pre class="tx" dir="auto">${esc(P[pg])}</pre>`;
  }
  $("rpg").innerHTML = "<div>" + x + "</div>";
  if (!q) $("sRd").scrollIntoView({ behavior: "smooth", block: "start" });
}
addEventListener("hashchange", route);
route();
