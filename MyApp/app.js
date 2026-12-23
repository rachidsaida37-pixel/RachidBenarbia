const CASES = [
{
 id:"case-01",number:"01",cover:"assets/cases/case-01.svg",title:"سرّ اللوحة التي لم تغادر الجدار",subtitle:"سرقة فنية بلا كسر ولا إنذار",location:"متحف دار النور — القاعة الشرقية",difficulty:"متوسط",time:"ليلة ممطرة — 22:00",
 story:"خلال حفل خاص في متحف دار النور، انطفأت أضواء القاعة الشرقية لثوانٍ. وعندما عادت، اختفت لوحة «الحديقة الزرقاء» من إطارها. لم يُكسر الزجاج، ولم يسجل النظام اقتحاماً، ولم يغادر أحد المبنى عبر المدخل الرئيسي. أربعة أشخاص كانت لديهم أسباب أو صلاحيات تتيح لهم الاقتراب من اللوحة. كيف خرجت اللوحة من قاعة مغلقة؟",
 intro:"افحص طريقة فتح الإطار وسجل الإنذار قبل أن تثق بأي شهادة. قد يكون انقطاع الكهرباء ستاراً لعملية أُعدّت مسبقاً.",
 suspects:[
  {id:"s1",name:"فؤاد منصور",role:"مدير المتحف",image:"assets/suspects/portrait-01.jpg",motive:"المتحف يمر بأزمة مالية، وقد يستفيد من بيع اللوحة سراً أو من تعويض التأمين.",description:"يدير المتحف ويملك صلاحية دخول القاعات، لكنه لا يدير أنظمة الصيانة بنفسه.",testimony:"كنت في مكتبي أتحدث مع أحد الممولين. لم أدخل القاعة بعد بداية الحفل. هذه اللوحة أهم ما يملكه المتحف."},
  {id:"s2",name:"ليلى مراد",role:"مرممة اللوحات",image:"assets/suspects/portrait-02.jpg",motive:"اكتشفت أن اللوحة قد تحمل توقيعاً يخالف سجلها الرسمي، وتخشى أن يدمّر ذلك سمعتها المهنية.",description:"خبيرة ترميم تستخدم قفازات سوداء ومواد خاصة، وقد عملت على اللوحة قبل أسبوع.",testimony:"كنت في غرفة الترميم أجهز مواد الحفظ. لم ألمس اللوحة في تلك الليلة، وآخر مرة رأيتها كانت قبل الحفل."},
  {id:"s3",name:"سامي قاسم",role:"حارس الأمن",image:"assets/suspects/portrait-03.jpg",motive:"تراكمت عليه ديون كبيرة، ورُفض طلبه للحصول على سلفة من إدارة المتحف.",description:"حارس المناوبة المسائية، يستطيع المرور إلى الممر الخلفي لكنه لا يملك صلاحية تعديل إعدادات الإنذار.",testimony:"كنت في الممر الخلفي عندما انقطعت الكهرباء. لم أدخل القاعة إطلاقاً، ولم أوقف نظام الإنذار."},
  {id:"s4",name:"نادر بوزيان",role:"فني الكهرباء",image:"assets/suspects/portrait-04.jpg",motive:"كان على خلاف مع الإدارة بسبب مستحقات متأخرة، ويعرف تفاصيل الكهرباء ونظام الإنذار وممر الصيانة.",description:"مسؤول الصيانة الكهربائية، ويملك حساباً شخصياً لتفعيل وضع الاختبار في لوحة الإنذار.",testimony:"العطل كان مفاجئاً. كنت في غرفة الكهرباء أحاول إعادة التيار. لم أقترب من القاعة الشرقية."}
 ],
 evidence:[
  {id:"e1",icon:"🖼️",title:"الإطار الفارغ",summary:"لا أثر للكسر أو العنف",detail:"لم تظهر خدوش على الزجاج أو الإطار. المشابك الخلفية سليمة، ما يعني أن اللوحة أُزيلت بهدوء وبطريقة لا تتطلب كسر الحماية."},
  {id:"e2",icon:"🚨",title:"سجل نظام الإنذار",summary:"توقف في وضع الاختبار اليدوي",detail:"توقف حساس القاعة الشرقية قبل اكتشاف السرقة بدقائق. سجل النظام أن التوقف كان نتيجة تفعيل وضع الاختبار اليدوي، لا نتيجة انقطاع الكهرباء وحده."},
  {id:"e3",icon:"👣",title:"غبار غرفة الكهرباء",summary:"أثر حذاء حديث قرب لوحة التحكم",detail:"ظهر أثر حذاء حديث فوق طبقة غبار قديمة أمام لوحة التحكم. لا يحمل الأثر علامة فريدة، لكنه يثبت أن شخصاً وقف أمام اللوحة خلال الفترة القريبة من الجريمة."},
  {id:"e4",icon:"🧤",title:"قطعة قماش سوداء",summary:"جزء من قفاز قرب الباب الخلفي",detail:"عُثر على قطعة قماش سوداء قرب الباب الخلفي. تشبه خامة القفازات التي يستخدمها فريق الترميم، لكنها لا تحمل اسماً ولا بصمة قابلة للتحديد."},
  {id:"e5",icon:"📹",title:"تسجيل كاميرا الممر",summary:"باب غرفة الكهرباء بقي مفتوحاً",detail:"أظهر التسجيل أن باب غرفة الكهرباء فُتح أثناء انقطاع التيار وبقي مفتوحاً أطول من المعتاد. الصورة لا تكشف وجه الداخل، لكن التوقيت يطابق توقف الإنذار."},
  {id:"e6",icon:"📒",title:"دفتر الصيانة",summary:"موعد اختبار لا يطابق السجل",detail:"يتضمن دفتر الصيانة ملاحظة عن اختبار الإنذار في ذلك المساء، لكن الموعد المكتوب يختلف عن وقت الاختبار المسجل إلكترونياً. لا يوجد توقيع اعتماد من المدير."},
  {id:"e7",icon:"🔐",title:"تقرير حسابات لوحة الإنذار",summary:"يتطلب فحص أربعة أدلة أولاً",unlockAfter:4,detail:"أكد الفحص أن حساب نادر الشخصي فعّل وضع الاختبار، وأن بطاقة العمل المرتبطة بالحساب نفسه فتحت باب الصيانة الخلفي المؤدي مباشرة إلى ممر القاعة بعد دقائق. لا يوجد تسجيل دخول آخر إلى ذلك الممر خلال نافذة السرقة."}
 ]
},
{
 id:"case-02",number:"02",cover:"assets/cases/case-02.svg",title:"الرسالة الأخيرة من الغرفة 12",subtitle:"اختفاء صحفي ورسالة لم يكتبها",location:"فندق الواحة القديمة — الطابق الثاني",difficulty:"متوسط",time:"ليلة الجمعة — قبل منتصف الليل",
 story:"كان الصحفي مراد السالمي يستعد لنشر تحقيق عن شبكة ابتزاز. في الليلة التي سبقت النشر، اختفى من غرفته رقم 12. لم تُكسر النافذة أو الباب، ولم يسجل المدخل الرئيسي خروجه. وُضعت على الباب رسالة تقول إنه قرر التوقف والمغادرة. لكن حقيبته التي تحتوي على مستندات التحقيق اختفت أيضاً، وهناك ما يشير إلى أن الرسالة لم تُكتب بيده.",
 intro:"لا تفترض أن المكالمة الهاتفية تثبت وجود مراد في الغرفة. قارن بين سجل البطاقة، والمصعد، والرسالة المكتوبة.",
 suspects:[
  {id:"s1",name:"رامي السالمي",role:"شقيق الصحفي",image:"assets/suspects/portrait-05.jpg",motive:"كان على خلاف مع مراد حول ميراث العائلة، وقد يخشى أيضاً أن يكشف التحقيق معاملات مالية تخصه.",description:"يعرف مراد جيداً، وقد زاره في الفندق قبل أيام، لكنه ينكر معرفته برقم الغرفة.",testimony:"اتصلت به مساءً لكنه لم يرد. لم أزر الفندق تلك الليلة، ولم أكن أعرف رقم غرفته."},
  {id:"s2",name:"هالة بن عمر",role:"موظفة الاستقبال",image:"assets/suspects/portrait-06.jpg",motive:"كان مراد يحقق في قضية فساد قديمة مرتبطة بالفندق، وتخشى هالة أن يكشف تورط والدها الموظف السابق.",description:"تملك بطاقة موظف تتيح فتح غرف النزلاء عند الحاجة، وتتعامل مع مقسم الهاتف ومصعد الخدمة.",testimony:"تلقيت اتصالاً من الغرفة عند الحادية عشرة وأربعين دقيقة. تعرفت على صوته، ولم أصعد إلى الطابق الثاني طوال الليل."},
  {id:"s3",name:"كمال شريف",role:"مدير الفندق",image:"assets/suspects/portrait-07.jpg",motive:"قد يؤدي نشر التحقيق إلى تدمير سمعة الفندق، وقد تلقى شكوى رسمية من مراد قبل أيام.",description:"يستطيع مراجعة سجلات البطاقات والمصاعد، لكنه يقول إنه لم يتدخل في إقامة الصحفي.",testimony:"كنت في اجتماع عبر الإنترنت داخل مكتبي. لم أتحدث مع مراد منذ وصوله إلى الفندق."},
  {id:"s4",name:"عادل بن داود",role:"سائق سيارة أجرة",image:"assets/suspects/portrait-08.jpg",motive:"اتهمه مراد سابقاً بنقل أشخاص مرتبطين بشبكة الابتزاز، ويخشى خسارة عمله إذا نُشر التحقيق.",description:"أوصل مراد إلى الفندق ويعرف مداخل المنطقة، لكنه لا يملك بطاقة دخول للفندق.",testimony:"أوصلت مراد إلى الفندق فقط. لم أعد إليه في تلك الليلة، ولم أرَ أحداً يغادر من الباب الخلفي."}
 ],
 evidence:[
  {id:"e1",icon:"💳",title:"سجل بطاقة الغرفة",summary:"بطاقة موظف فتحت الغرفة",detail:"سُجل فتح الغرفة رقم 12 عند 23:18 باستخدام بطاقة موظف، لا بطاقة النزيل. سجل النظام رقم البطاقة، لكنه لا يسجل اسم الشخص الذي أمسكها فعلياً."},
  {id:"e2",icon:"☎️",title:"سجل مقسم الهاتف",summary:"مكالمة قصيرة لا تثبت هوية المتحدث",detail:"المكالمة التي قيل إنها صادرة من الغرفة مرّت عبر مقسم الفندق واستمرت 11 ثانية فقط. لا يوجد تسجيل صوتي، ولذلك لا يمكن إثبات أن مراد هو من تحدث."},
  {id:"e3",icon:"✉️",title:"رسالة التوقف",summary:"ورق الفندق بدلاً من ورق الصحيفة",detail:"الرسالة مكتوبة على ورق من دفتر الفندق، بينما كان مراد يكتب ملاحظاته على أوراق تحمل شعار صحيفته. شكل الحروف يشبه خطه من النظرة الأولى، لكن بعض وصلات الحروف مختلفة."},
  {id:"e4",icon:"👞",title:"أثر طين قرب النافذة",summary:"أثر مضلل لا يثبت الهروب",detail:"وُجد أثر طيني قرب الستارة. النافذة تطل على فناء داخلي، لكن حافتها الخارجية نظيفة ولا توجد آثار تسلق. قد يكون الطين انتقل من حذاء شخص دخل الغرفة."},
  {id:"e5",icon:"🛗",title:"سجل مصعد الخدمة",summary:"توقف في الطابق الثاني",detail:"سجل المصعد توقفاً في الطابق الثاني خلال فترة الاختفاء، رغم أن كمال وصف حركة الفندق بأنها طبيعية. سجل الصيانة يبين أن المصعد يعمل ولم يكن في وضع الإصلاح، كما سُجل تمرير بطاقة موظف عند لوحة المصعد."},
  {id:"e6",icon:"🍵",title:"إيصال خدمة الغرف",summary:"طلب كوبين وتسليم كوب واحد",detail:"طلب مراد كوبين من الشاي قبل اختفائه، لكن موظف الخدمة سلّم كوباً واحداً فقط. لا يثبت ذلك وجود شخص آخر وحده، لكنه يتوافق مع احتمال دخول زائر لم يُسجل."},
  {id:"e7",icon:"🧾",title:"تقرير مطابقة البطاقة والخط",summary:"يتطلب فحص أربعة أدلة أولاً",unlockAfter:4,detail:"أكد سجل النظام أن البطاقة المستخدمة هي بطاقة هالة بن عمر الشخصية. كما طابق خبير الخط الرسالة مع نماذج كتابتها في سجل الاستقبال، واستبعد خط مراد. ويظهر سجل المصعد استخدام بطاقة هالة في الرحلة نفسها إلى الطابق الثاني والعودة منه."}
 ]
},
{
 id:"case-03",number:"03",cover:"assets/cases/case-03.svg",title:"صرخة المستودع رقم 9",subtitle:"ملف شحنة اختفى وسط حريق كاذب",location:"المنطقة الصناعية — مستودع 9",difficulty:"متوسط",time:"ليلة الأحد — 21:42",
 story:"في مستودع شركة الأفق للنقل، سمع حارس المنطقة صوت تحطم زجاج ثم انطلق إنذار الحريق. وصلت الشرطة لتجد الحاسوب محطماً والرفوف مبعثرة، لكن المال والمعدات الثمينة لم تُمس. الشيء الوحيد المفقود هو ملف الشحنة 47، الذي قد يكشف تلاعباً في سجلات الشركة. يبدو أن التخريب كان ستاراً لإخفاء مستند محدد.",
 intro:"فرّق بين من له علاقة بمخالفة الشحنة السابقة ومن عاد إلى المستودع في ليلة التخريب. ليس كل من لديه دافع هو من نفذ الجريمة.",
 suspects:[
  {id:"s1",name:"طارق منصوري",role:"مسؤول المستودع",image:"assets/suspects/portrait-09.jpg",motive:"وقّع على استلام شحنة لم تصل كاملة، وقد يواجه الفصل والمساءلة إذا ظهر ملف الشحنة.",description:"يملك رمز الدخول الشخصي للمستودع، ويشرف على الحاسوب والوثائق الورقية.",testimony:"غادرت المستودع عند السادسة مساءً وأغلقت الباب بنفسي. لم أعد إلى المكان بعد ذلك."},
  {id:"s2",name:"مريم قادري",role:"محاسبة الشركة",image:"assets/suspects/portrait-10.jpg",motive:"كانت تراجع حسابات الشحنة 47، وقد تخشى انكشاف خطأ محاسبي أو توقيع غير صحيح.",description:"تملك نسخاً رقمية من بعض سجلات الشحنة، لكنها لا تملك رمز الدخول إلى المستودع.",testimony:"لم أذهب إلى المستودع منذ أسبوع. كنت في المنزل أراجع ملفات الرواتب، ولا علاقة لي بمحتويات الشحنة."},
  {id:"s3",name:"يوسف بن صالح",role:"سائق الشاحنة",image:"assets/suspects/portrait-11.jpg",motive:"كان آخر من نقل الشحنة 47، وقد يكون أخفى جزءاً من محتوياتها أو تلاعب بوزنها.",description:"يعرف طرق النقل ومواعيد التسليم، لكن لا يملك صلاحية تشغيل نظام المستودع.",testimony:"سلّمت الشحنة كما هو مكتوب في وصل التسليم. لم أدخل المستودع تلك الليلة، ولم أكن أعرف مكان حفظ الملف."},
  {id:"s4",name:"رشيد بوعلام",role:"حارس المنطقة",image:"assets/suspects/portrait-12.jpg",motive:"تلقى تحذيراً بسبب مخالفات سابقة في سجلات الحراسة، وقد يرغب في إخفاء إهماله أو مساعدة شخص.",description:"يراقب محيط المستودع ويستطيع مشاهدة المداخل، لكنه لا يستطيع تعديل سجل الباب الإلكتروني.",testimony:"كنت في نقطة الحراسة طوال الليل. سمعت صوتاً، لكنني لم أرَ أحداً يدخل أو يخرج من المستودع."}
 ],
 evidence:[
  {id:"e1",icon:"🔒",title:"قفل الباب الجانبي",summary:"فتح برمز صحيح دون كسر",detail:"القفل سليم ولا توجد عليه آثار اقتحام. سجل الدخول الإلكتروني يثبت فتح الباب عند 21:42 باستخدام رمز شخصي صحيح."},
  {id:"e2",icon:"💻",title:"الحاسوب المحطم",summary:"آخر ملف فُتح هو ملف الشحنة 47",detail:"الشاشة مكسورة لكن القرص الصلب سليم. سجل النظام يثبت أن ملف الشحنة 47 فُتح قبل تفعيل الإنذار بدقائق، ثم أُغلقت الجلسة يدوياً."},
  {id:"e3",icon:"👣",title:"آثار الأقدام",summary:"مسار بين المكتب والرفوف",detail:"توجد آثار حديثة بين مكتب الحاسوب ورف الوثائق. نمط النعل واضح بما يكفي للمقارنة، لكن الغبار المتحرك جعل آثار العودة أقل وضوحاً."},
  {id:"e4",icon:"🔥",title:"لوحة إنذار الحريق",summary:"تفعيل يدوي لا حريق حقيقي",detail:"أكد الفحص أن الإنذار لم يبدأ بسبب دخان أو حرارة. تم تفعيله يدوياً من لوحة التحكم داخل المستودع بعد فتح ملف الشحنة."},
  {id:"e5",icon:"📦",title:"وصل تسليم الشحنة",summary:"اختلاف في الوزن المسجل",detail:"يحمل الوصل توقيع يوسف، لكن وزن الشحنة عند المغادرة أكبر من الوزن المسجل عند دخولها المستودع. هذا يثير الشك في عملية النقل السابقة، ولا يثبت وحده من نفذ التخريب الحالي."},
  {id:"e6",icon:"🗝️",title:"مفتاح بعلامة زرقاء",summary:"مفتاح خزانة موظفين قرب المكتب",detail:"عُثر على مفتاح صغير قرب المكتب يحمل العلامة الزرقاء نفسها الموجودة على مفاتيح خزائن الموظفين، وليس على مفاتيح أبواب المستودع. قد يكون سقط من أحد العاملين في وقت سابق."},
  {id:"e7",icon:"📑",title:"تقرير رمز الدخول ومطابقة النعل",summary:"يتطلب فحص أربعة أدلة أولاً",unlockAfter:4,detail:"أكد سجل النظام أن الرمز المستخدم عند 21:42 هو الرمز الشخصي لطارق منصوري، الذي أكد بنفسه أنه لم يشارك الرمز مع أحد. كما تطابق نمط آثار الأقدام مع نعل حذائه. إنكاره العودة إلى المستودع يناقض الدليلين معاً."}
 ]
}
];

const STORAGE_KEY = "detective-files-save-v2";
const DEFAULT_STATE = {
 score:0,solved:[],closed:[],unlocked:["case-01"],results:{},opened:{},
 attempts:{},awardedEvidence:{},activeCases:[],
 settings:{sound:false,reduceMotion:false},lastCase:null
};
let state = loadState();
let currentView = "home";
let currentCaseId = null;
let inspectedSuspectId = null;
let accusedSuspectId = null;
let toastTimer = null;

function loadState(){
 try{
  const saved=JSON.parse(localStorage.getItem(STORAGE_KEY));
  if(!saved||typeof saved!=="object"||Array.isArray(saved))return structuredClone(DEFAULT_STATE);
  const validIds=new Set(CASES.map(c=>c.id));
  const validEvidence=Object.fromEntries(CASES.map(c=>[c.id,new Set(c.evidence.map(e=>e.id))]));
  const results={},attempts={},awardedEvidence={},opened={},activeCases=[];
  for(const c of CASES){
   const oldResult=saved.results&&saved.results[c.id];
   const oldOpened=saved.opened&&saved.opened[c.id]&&typeof saved.opened[c.id]==="object"?saved.opened[c.id]:{};
   const openedIds=Object.keys(oldOpened).filter(id=>validEvidence[c.id].has(id)&&oldOpened[id]===true);
   const oldAttempts=saved.attempts&&Array.isArray(saved.attempts[c.id])?saved.attempts[c.id]:[];
   attempts[c.id]=oldAttempts.filter(a=>a&&typeof a==="object"&&typeof a.correct==="boolean").map((a,index)=>({number:Number.isInteger(a.number)?Math.max(1,a.number):index+1,chosen:typeof a.chosen==="string"?a.chosen:"",correct:a.correct,points:Number.isFinite(a.points)?Math.max(0,a.points):0,opened:Number.isInteger(a.opened)?Math.max(0,a.opened):0,evidenceIds:Array.isArray(a.evidenceIds)?a.evidenceIds.filter(id=>validEvidence[c.id].has(id)):[],startedAt:typeof a.startedAt==="string"?a.startedAt:null,finishedAt:typeof a.finishedAt==="string"?a.finishedAt:null,legacy:a.legacy===true})));
   if(oldResult&&typeof oldResult==="object"&&typeof oldResult.correct==="boolean"){
    results[c.id]={chosen:typeof oldResult.chosen==="string"?oldResult.chosen:"",correct:oldResult.correct,points:Number.isFinite(oldResult.points)?Math.max(0,oldResult.points):0,opened:Number.isInteger(oldResult.opened)?Math.max(0,Math.min(c.evidence.length,oldResult.opened)):openedIds.length,version:3};
    if(attempts[c.id].length===0)attempts[c.id].push({number:1,chosen:results[c.id].chosen,correct:results[c.id].correct,points:results[c.id].points,opened:results[c.id].opened,evidenceIds:openedIds,startedAt:null,finishedAt:null,legacy:true});
   }
   const savedAwards=saved.awardedEvidence&&Array.isArray(saved.awardedEvidence[c.id])?saved.awardedEvidence[c.id]:[];
   awardedEvidence[c.id]=[...new Set([...savedAwards.filter(id=>validEvidence[c.id].has(id)),...(oldResult?openedIds:[])])];
   const wasActive=Array.isArray(saved.activeCases)&&saved.activeCases.includes(c.id);
   if(wasActive&&!(Array.isArray(saved.solved)&&saved.solved.includes(c.id)))activeCases.push(c.id);
   opened[c.id]=(results[c.id]?.correct||wasActive)?Object.fromEntries(openedIds.map(id=>[id,true])):{};
  }
  const solved=CASES.filter(c=>(Array.isArray(saved.solved)&&saved.solved.includes(c.id))||(results[c.id]&&results[c.id].correct)||attempts[c.id].some(a=>a.correct)).map(c=>c.id);
  const closed=CASES.filter(c=>attempts[c.id].length>0||!!results[c.id]).map(c=>c.id);
  const unlocked=CASES.filter(c=>Array.isArray(saved.unlocked)&&saved.unlocked.includes(c.id)).map(c=>c.id);
  if(!unlocked.includes(CASES[0].id))unlocked.unshift(CASES[0].id);
  for(let i=0;i<CASES.length-1;i++){if((attempts[CASES[i].id].length>0||solved.includes(CASES[i].id))&&!unlocked.includes(CASES[i+1].id))unlocked.push(CASES[i+1].id);}
  const legacyWrongPenalty=CASES.reduce((sum,c)=>{const old=saved.results&&saved.results[c.id];return sum+(old&&old.correct===false&&old.version!==2&&old.version!==3?15:0);},0);
  const score=Number.isFinite(saved.score)?Math.max(0,saved.score-legacyWrongPenalty):0;
  const settings=saved.settings&&typeof saved.settings==="object"?saved.settings:{};
  return {score,solved,closed,unlocked,results,opened,attempts,awardedEvidence,activeCases,settings:{sound:settings.sound===true,reduceMotion:settings.reduceMotion===true},lastCase:typeof saved.lastCase==="string"&&validIds.has(saved.lastCase)?saved.lastCase:null};
 }catch(e){console.warn("تعذر تحميل تقدم اللعبة؛ سيتم استخدام حفظ جديد.",e);return structuredClone(DEFAULT_STATE);}
}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function byId(id){return CASES.find(c=>c.id===id);}
function rankName(){const n=state.score;return n>=400?"محقق أسطوري":n>=250?"محقق خبير":n>=100?"محقق متمرس":"محقق مبتدئ";}
function updateHeader(){document.getElementById("rank-label").textContent=rankName();document.body.classList.toggle("reduce-motion",!!state.settings.reduceMotion);}

// Offline cinematic-style sound effects generated locally with Web Audio.
let detectiveAudioContext = null;
let detectiveMasterGain = null;
let detectiveCompressor = null;

function unlockAudio() {
 try {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!detectiveAudioContext) {
   detectiveAudioContext = new AudioContextClass();
   detectiveMasterGain = detectiveAudioContext.createGain();
   detectiveCompressor = detectiveAudioContext.createDynamicsCompressor();
   detectiveCompressor.threshold.setValueAtTime(-18, detectiveAudioContext.currentTime);
   detectiveCompressor.knee.setValueAtTime(18, detectiveAudioContext.currentTime);
   detectiveCompressor.ratio.setValueAtTime(4, detectiveAudioContext.currentTime);
   detectiveCompressor.attack.setValueAtTime(0.004, detectiveAudioContext.currentTime);
   detectiveCompressor.release.setValueAtTime(0.18, detectiveAudioContext.currentTime);
   detectiveMasterGain.gain.setValueAtTime(0.9, detectiveAudioContext.currentTime);
   detectiveMasterGain.connect(detectiveCompressor);
   detectiveCompressor.connect(detectiveAudioContext.destination);
  }

  if (detectiveAudioContext.state === "suspended") {
   detectiveAudioContext.resume().catch(() => {});
  }
  return detectiveAudioContext;
 } catch (error) {
  return null;
 }
}

function playSound(kind = "click") {
 if (!state.settings.sound) return;
 const ctx = unlockAudio();
 if (!ctx || !detectiveMasterGain) return;

 // [frequency, duration, waveform, volume, delay, optional frequency slide]
 const patterns = {
  click:    [[720, 0.065, "sine", 0.085, 0]],
  navigate: [[420, 0.09, "triangle", 0.13, 0], [630, 0.11, "sine", 0.10, 0.075]],
  open:     [[115, 0.24, "triangle", 0.18, 0, 82], [220, 0.17, "triangle", 0.12, 0.10], [330, 0.20, "sine", 0.11, 0.19]],
  paper:    [[480, 0.08, "triangle", 0.10, 0], [360, 0.12, "sine", 0.09, 0.07]],
  select:   [[560, 0.085, "triangle", 0.13, 0], [840, 0.10, "sine", 0.10, 0.055]],
  evidence: [[330, 0.14, "triangle", 0.15, 0], [494, 0.15, "triangle", 0.14, 0.10], [740, 0.17, "sine", 0.13, 0.20], [988, 0.22, "sine", 0.10, 0.31]],
  locked:   [[185, 0.18, "sawtooth", 0.14, 0, 130], [125, 0.22, "triangle", 0.15, 0.12, 95]],
  correct:  [[392, 0.16, "triangle", 0.15, 0], [494, 0.17, "triangle", 0.15, 0.12], [587, 0.19, "sine", 0.14, 0.24], [784, 0.24, "sine", 0.13, 0.37], [988, 0.32, "sine", 0.11, 0.50]],
  wrong:    [[260, 0.18, "triangle", 0.16, 0, 215], [196, 0.22, "triangle", 0.17, 0.15, 155], [130, 0.34, "sawtooth", 0.13, 0.31, 92]]
 };

 const notes = patterns[kind] || patterns.click;
 const startAt = ctx.currentTime + 0.015;

 notes.forEach(([frequency, duration, waveform, volume, delay = 0, slideTo], index) => {
  const at = startAt + delay;
  const oscillator = ctx.createOscillator();
  const envelope = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(frequency, at);
  if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, at + duration);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(kind === "click" ? 2600 : 1900, at);
  filter.Q.setValueAtTime(0.7, at);

  envelope.gain.setValueAtTime(0.0001, at);
  envelope.gain.exponentialRampToValueAtTime(volume, at + 0.018);
  envelope.gain.exponentialRampToValueAtTime(0.0001, at + duration);

  oscillator.connect(filter);
  filter.connect(envelope);
  envelope.connect(detectiveMasterGain);

  oscillator.start(at);
  oscillator.stop(at + duration + 0.025);
 });
}
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2400);}
function render(){
 updateHeader();
 const app=document.getElementById("app");
 if(currentView==="home") app.innerHTML=homeView();
 else if(currentView==="cases") app.innerHTML=casesView();
 else if(currentView==="investigation") app.innerHTML=investigationView();
 else if(currentView==="achievements") app.innerHTML=achievementsView();
 else if(currentView==="settings") app.innerHTML=settingsView();
 app.focus({preventScroll:true});
}
function homeView(){
 const solved=state.solved.length;
 const closed=state.closed.length;
 return `<section class="hero"><div class="hero-copy"><div class="hero-seal">DF <span>•</span> SPECIAL INVESTIGATIONS</div><div class="eyebrow">قِسْمُ التَّحْقِيقَاتِ الخَاصَّة · CASE DIVISION</div><h1>الحقيقة لا تختبئ...<br><span>إنها تنتظر من يبحث عنها.</span></h1><p>ثلاث قضايا، أدلة متشابكة، وشهادات لا تقول الحقيقة كاملة. افتح الملفات، حلّل التفاصيل، ولا تتسرع في توجيه الاتهام.</p><button class="btn btn-primary" data-action="continue">◈ ${state.activeCases.length>0?"متابعة التحقيق":CASES.some(c=>state.unlocked.includes(c.id)&&!state.solved.includes(c.id))?"بدء التحقيق":"مراجعة القضايا"}</button></div></section>
 <div class="stats-grid"><div class="stat-card"><strong>${state.score}</strong><span>مجموع النقاط</span></div><div class="stat-card"><strong>${solved} / 3</strong><span>قضايا محلولة بنجاح</span></div><div class="stat-card"><strong>${closed} / 3</strong><span>قضايا جرى التحقيق فيها</span></div></div>
 <div class="section-head"><div><h2>ملفات مفتوحة</h2><p>آخر القضايا المتاحة للتحقيق</p></div><button class="btn btn-secondary btn-small" data-nav="cases">كل القضايا ←</button></div>
 <div class="case-grid">${CASES.slice(0,3).map(caseCard).join("")}</div>
 <div class="section-head"><div><h2>مكتب المحقق</h2><p>تابع إنجازاتك وإعداداتك</p></div></div>
 <div class="case-tools"><button class="btn btn-secondary" data-nav="achievements">🏅 الإنجازات</button><button class="btn btn-secondary" data-nav="settings">⚙ الإعدادات</button></div>`;
}
function caseCard(c){
 const unlocked=state.unlocked.includes(c.id),solved=state.solved.includes(c.id);
 const active=(state.activeCases||[]).includes(c.id),attempted=(state.attempts[c.id]||[]).length>0;
 const stamp=solved?"SOLVED":active?"ACTIVE FILE":attempted?"RETRY AVAILABLE":unlocked?"ACTIVE FILE":"CLASSIFIED";
 const status=solved?"✓ حُلّت بنجاح":active?"تحقيق جارٍ":attempted?"محاولة سابقة — لم تُحل":unlocked?c.difficulty:"مغلق";
 const tag=solved?"مكتملة":active?"قيد التحقيق":attempted?"متاحة لإعادة التحقيق":unlocked?"ملف متاح":"مقفل";
 const buttonLabel=solved?"مراجعة الحل":active?"متابعة التحقيق":attempted?"إعادة التحقيق":"فتح القضية";
 return `<article class="case-card ${unlocked?"":"locked"}"><div class="case-cover"><img src="${c.cover}" alt="مشهد القضية ${c.number}" loading="lazy"><span class="case-number">${c.number}</span><span class="cover-stamp">${stamp}</span></div><div class="case-content"><div class="case-kicker">ملف رقم ${c.number} · ${esc(c.difficulty)}</div><h3>${esc(c.title)}</h3><p>${esc(c.subtitle)}</p><div class="case-meta"><span>${status}</span><span class="tag">${tag}</span></div>${unlocked?`<button class="btn btn-secondary btn-small" style="margin-top:13px" data-open-case="${c.id}">${buttonLabel} <span aria-hidden="true">←</span></button>`:""}</div></article>`;
}
function casesView(){return `<button class="back-link" data-nav="home">← العودة للرئيسية</button><div class="page-title"><div class="eyebrow">CASE ARCHIVE</div><h1>أرشيف القضايا</h1><p>كل قضية تفتح بعد إتمام الملف السابق. اجمع الأدلة قبل أن تتهم أحداً.</p></div><div class="case-grid">${CASES.map(caseCard).join("")}</div>`;}
function investigationView(){
 const c=byId(currentCaseId);if(!c)return homeView();
 const opened=state.opened[c.id]||{};
 const solved=state.solved.includes(c.id);
 const lastResult=state.results[c.id];
 const showResult=solved||(!state.activeCases.includes(c.id)&&!!lastResult);
 const pct=Math.round(Object.keys(opened).length/c.evidence.length*100);
 return `<button class="back-link" data-nav="cases">← العودة إلى الأرشيف</button>
 <section class="case-banner case-banner-${c.number}"><div class="case-banner-art"><img src="${c.cover}" alt="" aria-hidden="true"></div><div class="case-banner-copy"><div class="eyebrow">CASE FILE ${c.number} · ${esc(c.location)}</div><h1>${esc(c.title)}</h1><p>${esc(c.story)}</p><div class="case-tools"><span class="tag">الصعوبة: ${c.difficulty}</span><span class="tag">الوقت: ${c.time}</span><span class="tag">الأدلة: ${Object.keys(opened).length}/${c.evidence.length}</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></div></section>
 <div class="investigation-layout">
  <section class="panel suspect-panel"><div class="panel-heading"><div><div class="panel-kicker">PERSONS OF INTEREST</div><h2>المشتبه بهم</h2></div><span class="counter">${c.suspects.length} أشخاص</span></div><div class="suspect-list">${c.suspects.map(s=>`<button class="suspect-card ${inspectedSuspectId===s.id?"selected":""}" data-suspect="${s.id}"><img class="suspect-avatar" src="${s.image}" alt="صورة ${esc(s.name)}"><span class="suspect-info"><strong>${esc(s.name)}</strong><span>${esc(s.role)}</span></span></button>`).join("")}</div>
  <div class="suspect-detail" id="suspect-detail">${inspectedSuspectId?renderSuspectDetail(c,inspectedSuspectId):"<p>اختر أحد المشتبه بهم لقراءة وصفه وشهادته. لا تتسرع في الحكم.</p>"}</div></section>
  <section class="panel evidence-panel"><div class="panel-heading"><div><div class="panel-kicker">FORENSIC EVIDENCE BOARD</div><h2>لوحة الأدلة</h2></div><span class="counter">${Object.keys(opened).length} / ${c.evidence.length} مفتوح</span></div><div class="evidence-board-note"><span class="board-pin"></span> افحص الأدلة واربط التفاصيل قبل توجيه الاتهام</div><div class="evidence-list">${c.evidence.map(e=>{const locked=!!e.unlockAfter&&Object.keys(opened).filter(k=>k!==e.id).length<e.unlockAfter;return `<button class="evidence-item ${opened[e.id]?"is-opened":""}" data-evidence="${e.id}" ${locked?"disabled":""} style="${locked?"opacity:.48;cursor:not-allowed":""}"><span class="evidence-icon">${locked?"🔒":e.icon}</span><span class="evidence-copy"><strong>${esc(e.title)}</strong><small>${opened[e.id]?"تمت المعاينة":locked?`يتطلب معاينة ${e.unlockAfter} أدلة أخرى`:esc(e.summary)}</small></span><span class="evidence-status">${locked?"مقفل":opened[e.id]?"مفحوص":"افحص"}</span></button>`}).join("")}</div><div class="board-footer"><span>CASE ${c.number} / EVIDENCE LOG</span><span>${pct}% مكتمل</span></div></section>
 </div>
 ${showResult?resultView(c,lastResult):accusationView(c)}
 <div class="case-banner" style="margin-top:18px;padding:16px 20px"><div class="eyebrow">ملاحظة من المحقق</div><p>${esc(c.intro)}</p></div>`;
}
function renderSuspectDetail(c,id){
 const s=c.suspects.find(x=>x.id===id);if(!s)return "";
 return `<h3>${esc(s.name)} — ${esc(s.role)}</h3><p>${esc(s.description)}</p><p><strong>الدافع المحتمل:</strong> ${esc(s.motive||"لم يتضح بعد.")}</p><p class="quote">«${esc(s.testimony)}»</p>`;
}
function accusationView(c){
 return `<section class="accuse-box"><h3>⚖ توجيه الاتهام</h3><p>بعد مراجعة الشهادات والأدلة، اختر الشخص الذي تعتقد أنه المسؤول. لن يُكشف الحل قبل تأكيد اختيارك.</p><div class="accuse-select">${c.suspects.map(s=>`<button class="accuse-option ${accusedSuspectId===s.id?"active":""}" data-accuse="${s.id}">${esc(s.name)}</button>`).join("")}</div><button class="btn btn-primary" data-action="accuse" ${accusedSuspectId?"":"disabled"} style="${accusedSuspectId?"":"opacity:.45;cursor:not-allowed"}">تأكيد الاتهام</button></section>`;
}
function resultView(c,r){
 const solution=window.DETECTIVE_SOLUTIONS[c.id],culprit=c.suspects.find(s=>s.id===solution.culprit);
 const retryButton=!r.correct?`<button class="btn btn-primary" data-action="retry-case">إعادة التحقيق من البداية</button>`:"";
 const nextButton=CASES.findIndex(x=>x.id===c.id)<CASES.length-1?`<button class="btn btn-secondary" data-action="next-case">فتح الملف التالي ←</button>`:`<button class="btn btn-secondary" data-nav="home">العودة للمكتب</button>`;
 return `<section class="result-box ${r.correct?"correct":"wrong"}"><div class="eyebrow">CASE VERDICT · النتيجة</div><h3>${r.correct?"✓ أحسنت! اتهام صحيح":"✕ الاتهام غير صحيح"}</h3><p>المتهم الذي اخترته: <strong>${esc(c.suspects.find(s=>s.id===r.chosen)?.name||"—")}</strong><br>المسؤول الحقيقي: <strong>${esc(culprit.name)}</strong><br>النقاط المكتسبة في هذه المحاولة: <strong>+${r.points}</strong></p><h3>كيف قادتنا الأدلة إلى الحل؟</h3><p>${esc(solution.explanation)}</p><ul>${solution.lessons.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p>${esc(solution.link)}</p><div class="case-tools">${retryButton}${nextButton}<button class="btn btn-secondary" data-nav="cases">أرشيف القضايا</button></div></section>`;
}
function achievementsView(){
 const all=[
  ["🔎","عين المحقق","افتح أول دليل",Object.values(state.opened).some(o=>Object.keys(o||{}).length>0)],
  ["🗂️","جامع الملفات","افتح القضايا الثلاث",state.unlocked.length===3],
  ["⚖️","حكم صائب","حل قضية واحدة بشكل صحيح",state.solved.length>0],
  ["🏆","محقق حاسم","حل القضايا الثلاث باتهام صحيح",CASES.every(c=>state.solved.includes(c.id))],
  ["🧠","المحلل الدقيق","افتح كل الأدلة المتاحة",CASES.filter(c=>state.unlocked.includes(c.id)).every(c=>Object.keys(state.opened[c.id]||{}).length===c.evidence.length)],
  ["⭐","خبير القضايا","اجمع 250 نقطة على الأقل",state.score>=250]
 ];
 return `<button class="back-link" data-nav="home">← العودة للرئيسية</button><div class="page-title"><div class="eyebrow">ACHIEVEMENTS</div><h1>الإنجازات</h1><p>كل دليل تفتحه وكل استنتاج صحيح يقربك من لقب المحقق الخبير.</p></div><div class="achievement-grid">${all.map(a=>`<div class="achievement ${a[3]?"unlocked":""}"><div class="ach-icon">${a[0]}</div><strong>${a[1]}</strong><span>${a[2]}</span></div>`).join("")}</div>`;
}
function settingsView(){
 return `<button class="back-link" data-nav="home">← العودة للرئيسية</button><div class="page-title"><div class="eyebrow">PREFERENCES</div><h1>الإعدادات</h1><p>تحكم في تجربة اللعب وإدارة بيانات تقدمك على هذا الجهاز.</p></div><section class="panel">
 <div class="setting-row"><div><strong>المؤثرات الصوتية</strong><small>أصوات محلية لفتح الملفات والأدلة والنتائج — تعمل دون إنترنت</small></div><input class="switch" type="checkbox" data-setting="sound" ${state.settings.sound?"checked":""}></div>
 <div class="setting-row"><div><strong>تقليل الحركة</strong><small>تقليل الانتقالات والحركات البصرية</small></div><input class="switch" type="checkbox" data-setting="reduceMotion" ${state.settings.reduceMotion?"checked":""}></div>
 <div class="setting-row"><div><strong>حفظ التقدم</strong><small>يُحفظ تلقائياً على هذا الجهاز باستخدام LocalStorage</small></div><span class="tag">مفعّل</span></div>
 <div class="setting-row"><div><strong>إعادة ضبط اللعبة</strong><small>حذف النقاط والقضايا المحلولة والعودة للبداية</small></div><button class="btn btn-danger btn-small" data-action="reset">إعادة ضبط</button></div>
 </section><p style="font-size:11px;color:var(--muted);line-height:1.8;margin-top:16px">نسخة تجريبية محلية — لا يتم إرسال بياناتك إلى أي خادم. حذف بيانات المتصفح أو تغيير الجهاز قد يؤدي إلى فقدان التقدم.</p>`;
}
function openCase(id){
 if(!state.unlocked.includes(id)){playSound("locked");toast("هذه القضية لم تُفتح بعد.");return;}
 const isSolved=state.solved.includes(id);
 if(!isSolved&&!state.activeCases.includes(id)){state.opened[id]={};state.activeCases.push(id);}
 playSound("open");currentCaseId=id;inspectedSuspectId=null;accusedSuspectId=null;currentView="investigation";state.lastCase=id;saveState();render();
}
function showEvidence(eid){
 const c=byId(currentCaseId),e=c.evidence.find(x=>x.id===eid);if(!e)return;
 if(e.unlockAfter&&Object.keys(state.opened[c.id]||{}).filter(k=>k!==eid).length<e.unlockAfter){playSound("locked");toast(`افحص ${e.unlockAfter} أدلة أخرى أولاً.`);return;}
 state.opened[c.id]=state.opened[c.id]||{};
 const first=!state.opened[c.id][eid];state.opened[c.id][eid]=true;saveState();
 if(first){playSound("evidence");render();}else playSound("paper");
 modal(`<div class="eyebrow">EVIDENCE ${eid.toUpperCase()}</div><h2>${esc(e.icon)} ${esc(e.title)}</h2><p>${esc(e.detail)}</p>`,[{label:"العودة إلى الملف",className:"btn-primary",action:"close"}]);
 if(first)toast("تمت إضافة الدليل إلى سجل القضية.");
}
function modal(content,buttons=[]){
 const old=document.querySelector(".modal-backdrop");if(old)old.remove();
 const wrap=document.createElement("div");wrap.className="modal-backdrop";wrap.innerHTML=`<div class="modal" role="dialog" aria-modal="true">${content}<div class="modal-actions">${buttons.map((b,i)=>`<button class="btn ${b.className||"btn-secondary"}" data-modal-action="${i}">${b.label}</button>`).join("")}</div></div>`;
 wrap.addEventListener("click",e=>{if(e.target===wrap)wrap.remove();});
 wrap.querySelectorAll("[data-modal-action]").forEach((btn,i)=>btn.addEventListener("click",()=>{wrap.remove();buttons[i].action?.();}));
 document.body.appendChild(wrap);
}
function accuse(){
 const c=byId(currentCaseId);
 if(!c||!accusedSuspectId||state.solved.includes(c.id)||!state.activeCases.includes(c.id))return;
 const correct=accusedSuspectId===window.DETECTIVE_SOLUTIONS[c.id].culprit;
 const evidenceIds=Object.keys(state.opened[c.id]||{}).filter(id=>state.opened[c.id][id]===true);
 const alreadyAwarded=state.awardedEvidence[c.id]||[];
 const newEvidence=evidenceIds.filter(id=>!alreadyAwarded.includes(id));
 const evidencePoints=newEvidence.length*5,successBonus=correct&&!state.solved.includes(c.id)?100:0,points=evidencePoints+successBonus;
 state.awardedEvidence[c.id]=[...new Set([...alreadyAwarded,...newEvidence])];
 const attempt={number:(state.attempts[c.id]||[]).length+1,chosen:accusedSuspectId,correct,points,opened:evidenceIds.length,evidenceIds:[...evidenceIds],startedAt:null,finishedAt:new Date().toISOString()};
 state.attempts[c.id]=state.attempts[c.id]||[];state.attempts[c.id].push(attempt);
 const result={chosen:accusedSuspectId,correct,points,opened:evidenceIds.length,evidencePoints,successBonus,attempt:attempt.number,version:3};
 state.results[c.id]=result;state.activeCases=state.activeCases.filter(id=>id!==c.id);
 if(!state.closed.includes(c.id))state.closed.push(c.id);
 if(correct&&!state.solved.includes(c.id))state.solved.push(c.id);
 const idx=CASES.findIndex(x=>x.id===c.id);
 if(idx>=0&&idx<CASES.length-1&&!state.unlocked.includes(CASES[idx+1].id))state.unlocked.push(CASES[idx+1].id);
 saveState();playSound(correct?"correct":"wrong");render();
 toast(correct?`تحقيق ناجح! حصلت على ${points} نقطة في هذه المحاولة.`:`اتهام خاطئ. يمكنك إعادة التحقيق من البداية. حصلت على ${points} نقطة عن الأدلة الجديدة فقط.`);
}
function continueGame(){
 const active=CASES.find(c=>state.unlocked.includes(c.id)&&state.activeCases.includes(c.id));
 if(active){openCase(active.id);return;}
 const next=CASES.find(c=>state.unlocked.includes(c.id)&&!state.solved.includes(c.id));
 if(next){openCase(next.id);return;}
 playSound("navigate");currentView="cases";render();
}
document.addEventListener("click",e=>{
 unlockAudio();
 const nav=e.target.closest("[data-nav]");
 if(nav){playSound("navigate");e.preventDefault();currentView=nav.dataset.nav;render();return;}
 const soundTarget=e.target.closest("button");
 if(soundTarget&&!soundTarget.matches("[data-evidence],[data-suspect],[data-accuse],[data-open-case],[data-nav],[data-action='continue'],[data-action='next-case'],[data-action='accuse']"))playSound("click");
 const open=e.target.closest("[data-open-case]");if(open){openCase(open.dataset.openCase);return;}
 const suspect=e.target.closest("[data-suspect]");if(suspect){playSound("select");inspectedSuspectId=suspect.dataset.suspect;render();return;}
 const evidence=e.target.closest("[data-evidence]");if(evidence){showEvidence(evidence.dataset.evidence);return;}
 const accuseChoice=e.target.closest("[data-accuse]");if(accuseChoice){playSound("select");accusedSuspectId=accuseChoice.dataset.accuse;render();return;}
 const action=e.target.closest("[data-action]");if(!action)return;
 switch(action.dataset.action){
  case "continue":continueGame();break;
  case "accuse":accuse();break;
  case "retry-case":if(currentCaseId&&!state.solved.includes(currentCaseId))openCase(currentCaseId);break;
  case "next-case":{const idx=CASES.findIndex(c=>c.id===currentCaseId);if(idx<CASES.length-1)openCase(CASES[idx+1].id);break;}
  case "reset":modal("<h2>إعادة ضبط جميع البيانات؟</h2><p>سيتم حذف النقاط والإنجازات والقضايا المحلولة من هذا الجهاز. لا يمكن التراجع عن هذه الخطوة.</p>",[{label:"إلغاء",className:"btn-secondary"},{label:"نعم، احذف التقدم",className:"btn-danger",action:()=>{state=structuredClone(DEFAULT_STATE);saveState();currentView="home";currentCaseId=null;render();toast("تمت إعادة ضبط التقدم.");}}]);break;
 }
});
document.addEventListener("change",e=>{
 if(e.target.matches("[data-setting]")){state.settings[e.target.dataset.setting]=e.target.checked;saveState();updateHeader();if(e.target.dataset.setting==="sound"&&e.target.checked)playSound("evidence");toast("تم حفظ الإعدادات.");}
});
render();
