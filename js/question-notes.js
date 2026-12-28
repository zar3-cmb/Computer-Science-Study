/* Explanations and English wording for the original question bank. */
window.QUESTION_NOTES = {
  "advanced-os": [
    ["Which is not a necessary deadlock condition?", ["Mutual Exclusion","Hold & Wait","Context Switch","Circular Wait"], "A context switch saves and restores execution state. Deadlock requires mutual exclusion, hold and wait, no preemption and circular wait.", "تبديل السياق بيحفظ حالة العملية ويرجعها. شروط التعطل الأربعة هي الاستبعاد المتبادل والاحتفاظ والانتظار وعدم نزع المورد والانتظار الدائري.", "easy"],
    ["What does a PCB store?", ["Process information and state","Only user code","Disk contents","An IP table"], "The PCB holds process state and scheduling information so the OS can manage and resume the process.", "الـ PCB بيحتفظ بحالة العملية وبيانات الجدولة عشان النظام يقدر يوقفها ويرجع يشغلها.", "easy"],
    ["Which scheduling algorithm uses a time quantum?", ["FCFS","SJF","Round Robin","Priority"], "Round Robin gives each ready process a time slice and rotates through the ready queue.", "في Round Robin كل عملية بتاخد شريحة زمنية وبعدها دورها ينتقل لعملية تانية.", "medium"]
  ],
  "computer-graphics": [
    ["What does Bresenham's line algorithm use?", ["Integers and a decision variable","Fraction multiplication at every step","Trigonometric functions","Only decimals"], "The decision variable selects the next pixel using integer arithmetic.", "متغير القرار بيحدد البيكسل التالي باستخدام حسابات صحيحة، وده يقلل الحاجة لحساب الكسور.", "medium"],
    ["Into how many octants is circle symmetry divided?", ["2","4","8","16"], "A circle has eight symmetric octants, so points from one octant can be reflected into the others.", "بنحسب نقاط ثُمن الدايرة ونستخدم التماثل عشان نرسم باقي الأجزاء الثمانية.", "easy"],
    ["Which method fills a polygon one row at a time?", ["Flood Fill","Scan-line","Boundary Fill","DDA"], "Scan-line filling finds intersections with polygon edges and fills spans along each row.", "طريقة Scan-line بتحسب تقاطعات الحواف مع كل سطر وبتملأ المسافات بينها.", "hard"]
  ],
  "microprocessing": [
    ["What is the physical address if DS=5000h and offset=1950h?", ["51950","6950","5195","50000"], "In 8086 real mode, shift the segment left four bits and add the offset: 50000h + 1950h = 51950h.", "في 8086 بنضرب الـ segment في 16 ونضيف الـ offset. هنا 50000h + 1950h = 51950h.", "hard"],
    ["What is the direction of the address bus?", ["Bidirectional","Unidirectional","Undefined","Depends on instruction"], "The processor sends addresses to memory or I/O in the basic bus model.", "في نموذج الناقل الأساسي المعالج بيبعت عنوان المكان المطلوب للذاكرة أو وحدات الإدخال والإخراج.", "easy"],
    ["What happens to SP after PUSH AX in 8086?", ["SP+2","SP-2","SP+1","Unchanged"], "Pushing a 16-bit word decreases SP by two bytes.", "لما نحط كلمة 16 بت على الـ stack، قيمة SP بتقل بمقدار 2 بايت.", "medium"]
  ],
  "programming-languages": [
    ["What is the first stage of a compiler?", ["Lexical Analysis","Code Generation","Semantic Analysis","Optimization"], "Lexical analysis turns source characters into tokens before parsing.", "الـ Lexer بيحوّل حروف الكود إلى Tokens قبل مرحلة تحليل القواعد.", "easy"],
    ["What does a lexer produce?", ["Tokens","Parse Tree","Machine Code","Symbol Table"], "A lexer groups characters into tokens such as identifiers and keywords.", "الـ Lexer بيجمع الحروف في Tokens زي أسماء المتغيرات والكلمات المحجوزة.", "easy"],
    ["Where is type checking performed?", ["Syntax Analysis","Semantic Analysis","Lexical Analysis","Linking"], "Semantic analysis checks meaning and type compatibility after the syntax is recognized.", "الـ Semantic Analysis بيراجع معنى التعبيرات وتوافق الأنواع بعد تحليل القواعد.", "medium"]
  ],
  "quality-assurance": [
    ["What is the usual Six Sigma target?", ["3.4 defects per million opportunities","34 defects per million","Zero cost","5 minutes per step"], "The conventional Six Sigma target is 3.4 defects per million opportunities.", "الهدف المتعارف عليه في Six Sigma هو 3.4 عيب لكل مليون فرصة لحدوث عيب.", "easy"],
    ["What is the order of DMAIC?", ["Define, Measure, Analyze, Improve, Control","Design, Make, Analyze, Install, Check","Measure, Define, Improve, Analyze, Control","Define, Model, Apply, Improve, Check"], "DMAIC defines the problem, measures performance, analyzes causes, improves and controls the process.", "بنحدد المشكلة ونقيس الأداء ونحلل الأسباب ونحسن العملية وبعدها نراقبها.", "medium"],
    ["What is the focus of QA?", ["Prevention and process improvement","Only finding defects","Pricing","Marketing"], "Quality assurance improves processes to prevent defects; quality control checks the product.", "الـ QA بيركز على تحسين العملية لمنع العيوب، والـ QC بيفحص المنتج لاكتشافها.", "easy"]
  ],
  "software-engineering-2": [
    ["Which test checks the smallest code unit?", ["Unit Test","System Test","Acceptance Test","Integration Test"], "Unit tests verify individual functions or components in isolation.", "الـ Unit Test بيختبر دالة أو وحدة صغيرة بشكل مستقل.", "easy"],
    ["Which test is performed by the customer before delivery?", ["Unit","Integration","Acceptance","Regression"], "Acceptance testing checks whether the delivered system meets the customer's needs.", "الـ Acceptance Test بيتأكد إن النظام بيلبي احتياجات العميل ومعايير القبول.", "medium"],
    ["What does an integration test verify?", ["Components work together","Network speed","Interface appearance","Documentation writing"], "Integration testing checks interactions and data exchange between components.", "الـ Integration Test بيتأكد إن الوحدات بتتواصل وبتشتغل مع بعض بشكل صحيح.", "medium"]
  ]
};
