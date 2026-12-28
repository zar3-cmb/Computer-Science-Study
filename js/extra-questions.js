/* Additional questions, one per difficulty for every subject. */
const extraQuestions = {
"advanced-os":[
["يعني إيه Context Switch؟",["حفظ حالة عملية وتشغيل أخرى","زيادة حجم القرص","حذف الذاكرة","إنشاء ملف"],0,"What is a context switch?",["Saving one execution state and loading another","Growing the disk","Deleting memory","Creating a file"],"النظام بيحفظ حالة التنفيذ الحالية ويسترجع حالة مهمة تانية.","The scheduler saves and restores execution state.","easy"],
["في FCFS مين يتنفذ الأول؟",["الأسبق وصولًا","الأقصر دائمًا","الأخير وصولًا","الأعلى أولوية دائمًا"],0,"Which job runs first in FCFS?",["The earliest arrival","Always the shortest","The latest arrival","Always the highest priority"],"FCFS بترتب العمليات حسب وقت الوصول.","FCFS serves jobs in arrival order.","medium"],
["عمليتان تحتفظ كل منهما بمورد وتنتظر مورد الأخرى. ما شرط التعطل الموجود؟",["الانتظار الدائري","انتهاء العملية","زيادة السرعة","الجدولة الزمنية"],0,"Two processes each hold a resource needed by the other. Which condition is present?",["Circular wait","Termination","Higher speed","Time slicing"],"كل عملية مستنية مورد عند التانية، فحلقة الانتظار موجودة.","Each process waits on the other, forming a circular wait.","hard"]
],
"computer-graphics":[
["البيكسل هو إيه؟",["عنصر في الصورة الرقمية","نوع ذاكرة خارجية","خط رياضي فقط","وحدة زمن"],0,"What is a pixel?",["An element of a digital image","External storage","Only a mathematical line","A unit of time"],"البيكسل عنصر من شبكة الصورة.","A pixel is an element of the image grid.","easy"],
["DDA بتستخدم عادة إيه؟",["خطوات كسرية وتقريب","تماثل الدايرة فقط","تعبئة الحدود","تدرج الألوان فقط"],0,"What does DDA typically use?",["Fractional steps and rounding","Only circle symmetry","Boundary filling","Only color gradients"],"بتزود الإحداثيات بخطوات وتحسب أقرب بيكسل.","DDA increments coordinates and rounds to pixel positions.","medium"],
["لو تقاطعان عند x=3 وx=7 في سطر، فين يتم الملء وفق قاعدة even-odd؟",["بين 3 و7","قبل 3 فقط","بعد 7 فقط","كل السطر"],0,"A scan line intersects a polygon at x=3 and x=7. Where is the interior under the even-odd rule?",["Between 3 and 7","Only before 3","Only after 7","The entire row"],"الدخول عند التقاطع الأول والخروج عند الثاني يحددان الجزء الداخلي.","The first crossing enters the interior and the second exits it.","hard"]
],
"microprocessing":[
["وظيفة ALU الأساسية؟",["الحساب والمنطق","تخزين الملفات","عرض الصور","توليد الصوت"],0,"What does the ALU do?",["Arithmetic and logic","File storage","Image display","Sound generation"],"الـ ALU بتنفذ العمليات الحسابية والمنطقية.","The ALU performs arithmetic and logical operations.","easy"],
["لو SP=0100h وبعدها POP لكلمة في 8086، القيمة؟",["0102h","00FEh","0101h","0100h"],0,"If SP=0100h, what is SP after popping a word on 8086?",["0102h","00FEh","0101h","0100h"],"POP لكلمة بيزود SP بمقدار بايتين.","Popping a word increases SP by two bytes.","medium"],
["لو segment=1200h وoffset=0034h، العنوان الفيزيائي؟",["12034h","1234h","120034h","12340h"],0,"What is the physical address for segment=1200h and offset=0034h?",["12034h","1234h","120034h","12340h"],"بنضرب 1200h في 10h ونضيف 0034h.","Multiply 1200h by 10h and add 0034h.","hard"]
],
"programming-languages":[
["الـ Syntax بتحدد إيه؟",["قواعد كتابة الجمل","سرعة المعالج","حجم القرص","لون المحرر"],0,"What does syntax define?",["Rules for forming statements","CPU speed","Disk size","Editor color"],"الـ Syntax بتحدد شكل الجمل المقبول في اللغة.","Syntax describes the structure of valid statements.","easy"],
["الـ Semantic Analysis بتراجع إيه؟",["توافق الأنواع والمعنى","الحروف فقط","حجم الشاشة","ترتيب الملفات"],0,"What does semantic analysis check?",["Types and meaning","Characters only","Screen size","File order"],"التحليل الدلالي بيراجع المعنى وتوافق الأنواع.","Semantic analysis checks meaning and type compatibility.","medium"],
["لو الاسم مستخدم من غير تعريف في نطاقه، أي مرحلة غالبًا تكتشفه؟",["التحليل الدلالي","تحليل الحروف فقط","توليد الكود فقط","التحميل فقط"],0,"Which stage typically detects an undeclared variable?",["Semantic analysis","Character scanning only","Code generation only","Loading only"],"جدول الرموز وفحص النطاق يساعدان في اكتشاف الاسم غير المعرّف.","Name resolution during semantic analysis can detect an undeclared variable.","hard"]
],
"quality-assurance":[
["هدف QA الأساسي؟",["منع العيوب بتحسين العملية","زيادة السعر","التسويق","حذف التوثيق"],0,"What is the main goal of QA?",["Prevent defects through better processes","Raise prices","Marketing","Remove documentation"],"ضمان الجودة بيحسن العملية لتقليل احتمال العيوب.","QA improves processes to reduce the chance of defects.","easy"],
["بعد Measure في DMAIC تأتي؟",["Analyze","Control","Define","Improve"],0,"What follows Measure in DMAIC?",["Analyze","Control","Define","Improve"],"بعد القياس بنحلل البيانات عشان نفهم أسباب المشكلة.","Analysis uses measurement data to identify causes.","medium"],
["في مليون فرصة ظهر 7 عيوب. قيمة DPMO؟",["7","3.4","70","700"],0,"There are 7 defects in one million opportunities. What is DPMO?",["7","3.4","70","700"],"بنقسم العيوب على الفرص ونضرب في مليون، فالناتج 7.","DPMO equals defects divided by opportunities times one million.","hard"]
],
"software-engineering-2":[
["اختبار الوحدة بيركز على؟",["وحدة صغيرة","النظام كله فقط","التسويق","ميزانية المشروع"],0,"What does a unit test focus on?",["A small unit","Only the whole system","Marketing","Project budget"],"اختبار الوحدة يفحص دالة أو مكونًا صغيرًا.","A unit test checks a function or small component.","easy"],
["بعد تعديل كود قديم، أي اختبار يراجع السلوك السابق؟",["Regression","Acceptance فقط","Unit فقط","لا شيء"],0,"Which test checks existing behavior after a change?",["Regression","Acceptance only","Unit only","None"],"اختبار الانحدار يتحقق إن التعديل لم يكسر وظائف سابقة.","Regression testing checks that changes did not break existing behavior.","medium"],
["الوحدات تنجح منفردة لكن تبادل البيانات يفشل. أنسب اختبار؟",["التكامل","الوحدة فقط","القبول فقط","اختبار واجهة بصري فقط"],0,"Units pass separately but data exchange fails. Which test is most relevant?",["Integration","Unit only","Acceptance only","Visual testing only"],"اختبار التكامل يفحص التفاعل بين الوحدات.","Integration testing checks interactions between components.","hard"]
]
};
for (const [id,rows] of Object.entries(extraQuestions)) {
  for (const [q,options,answer,eq,eo,ar,en,level] of rows) {
    QUIZ[id].push({q,options,answer});
    QUESTION_NOTES[id].push([eq,eo,en,ar,level]);
  }
}
