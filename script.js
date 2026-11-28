const translations = {
 en:{
  simulationLive:"SIMULATION LIVE",restart:"Restart",commandCenter:"CITY COMMAND CENTER / 01",
  headline:'Shape the city.<br><span>Change the future.</span>',
  intro:"Every decision has a consequence. Balance growth, wellbeing, and the environment to build a city that can thrive.",
  currentCycle:"CURRENT CYCLE",simulationStatus:"SIMULATION STATUS",stable:"STABLE",treasury:"TREASURY",
  publicHappiness:"PUBLIC HAPPINESS",environment:"ENVIRONMENT",education:"EDUCATION",employment:"EMPLOYMENT",
  availableFunds:"Available city funds",priorityBriefing:"PRIORITY BRIEFING",chooseAction:"CHOOSE YOUR ACTION",
  oneDecision:"ONE DECISION PER CYCLE",decisionHint:"Your choice will update the city indicators.",nextCycle:"Next cycle",
  decisionLog:"DECISION LOG",yourImpact:"Your impact, so far",emptyHistory:"Your decisions will appear here as the simulation unfolds.",
  cityOutlook:"CITY OUTLOOK",liveIndicators:"Live indicators",happiness:"Happiness",chartNote:"The chart tracks how your choices shape the city over time.",
  governanceProtocol:"GOVERNANCE PROTOCOL",noPerfectChoice:"There is no perfect choice.",
  protocolCopy:"Resources are limited. A decision that helps one area may put pressure on another. Think long-term.",
  balance:"Balance priorities",watchBudget:"Watch the budget",thinkAhead:"Think ahead",autoSave:"Progress auto-saved",
  localSave:"Stored on this device",finalAssessment:"FINAL ASSESSMENT",playAgain:"Run a new simulation",
  educationalDemo:"An educational decision-making simulation",cycle:"CYCLE",of:"OF",selected:"Decision recorded.",
  insufficient:"Not enough funds for this option. Choose another action.",budget:"Budget",
  endings:{
   thriving:["A city with a future","You built a city that balances its resources and invests in its people. Your choices created a strong foundation for long-term progress."],
   balanced:["A city finding its balance","Your city made steady progress. Some challenges remain, but your decisions kept the community moving in the right direction."],
   struggling:["A city under pressure","The city is facing serious challenges. Limited resources and difficult trade-offs made progress harder, but the lessons are valuable."]
  },
  labels:{happiness:"Happiness",environment:"Environment",education:"Education",employment:"Employment"}
 },
 ar:{
  simulationLive:"المحاكاة تعمل",restart:"إعادة البدء",commandCenter:"مركز قيادة المدينة / 01",
  headline:'شكّل المدينة.<br><span>غيّر المستقبل.</span>',
  intro:"كل قرار له نتيجة. وازن بين النمو ورفاهية السكان والبيئة لبناء مدينة قادرة على التقدم.",
  currentCycle:"الدورة الحالية",simulationStatus:"حالة المحاكاة",stable:"مستقرة",treasury:"الخزينة",
  publicHappiness:"رضا السكان",environment:"البيئة",education:"التعليم",employment:"التوظيف",
  availableFunds:"الأموال المتاحة للمدينة",priorityBriefing:"ملف الأولويات",chooseAction:"اختر قرارك",
  oneDecision:"قرار واحد في كل دورة",decisionHint:"اختيارك سيؤثر على مؤشرات المدينة.",nextCycle:"الدورة التالية",
  decisionLog:"سجل القرارات",yourImpact:"تأثير قراراتك حتى الآن",emptyHistory:"ستظهر قراراتك هنا مع تقدم المحاكاة.",
  cityOutlook:"نظرة على المدينة",liveIndicators:"المؤشرات المباشرة",happiness:"الرضا",chartNote:"يوضح الرسم كيف تشكّل اختياراتك مستقبل المدينة.",
  governanceProtocol:"قواعد الإدارة",noPerfectChoice:"لا يوجد قرار مثالي.",
  protocolCopy:"الموارد محدودة. قد يساعد قرارٌ مجالًا لكنه يضغط على مجال آخر. فكّر على المدى البعيد.",
  balance:"وازن بين الأولويات",watchBudget:"راقب الميزانية",thinkAhead:"فكّر في المستقبل",autoSave:"يتم حفظ التقدم تلقائيًا",
  localSave:"محفوظ على هذا الجهاز",finalAssessment:"التقييم النهائي",playAgain:"ابدأ محاكاة جديدة",
  educationalDemo:"محاكاة تعليمية لاتخاذ القرارات",cycle:"الدورة",of:"من",selected:"تم تسجيل القرار.",
  insufficient:"الميزانية لا تكفي لهذا الاختيار. اختر قرارًا آخر.",budget:"الميزانية",
  endings:{
   thriving:["مدينة تصنع مستقبلها","نجحت في بناء مدينة توازن بين مواردها وتستثمر في سكانها. قراراتك وضعت أساسًا قويًا للتقدم على المدى الطويل."],
   balanced:["مدينة تبحث عن التوازن","حققت مدينتك تقدمًا ثابتًا. ما زالت هناك تحديات، لكن قراراتك أبقت المجتمع على الطريق الصحيح."],
   struggling:["مدينة تواجه ضغوطًا","تواجه المدينة تحديات كبيرة. جعلت الموارد المحدودة والمفاضلات الصعبة التقدم أكثر صعوبة، لكن التجربة تحمل دروسًا مهمة."]
  },
  labels:{happiness:"رضا السكان",environment:"البيئة",education:"التعليم",employment:"التوظيف"}
 }
};

const scenarios = [
 {tag:"ENVIRONMENT / 01",title:{en:"The air we breathe",ar:"الهواء الذي نتنفسه"},desc:{en:"Air quality has fallen below the level residents consider safe. Local businesses warn that strict changes could affect their income.",ar:"انخفضت جودة الهواء إلى مستوى يقلق السكان. وتحذر الشركات المحلية من أن التغييرات الصارمة قد تؤثر على دخلها."},context:{en:"Residents are asking for action. The city can invest now, but the treasury cannot fund every proposal.",ar:"يطالب السكان بالتحرك. تستطيع المدينة الاستثمار الآن، لكن الخزينة لا تستطيع تمويل كل المقترحات."},choices:[
  {title:{en:"Build urban green spaces",ar:"إنشاء مساحات خضراء"},detail:{en:"Plant trees and create small public parks across crowded districts.",ar:"زراعة الأشجار وإنشاء حدائق عامة صغيرة في المناطق المزدحمة."},cost:2000,effect:{environment:12,happiness:5,budget:-2000},result:{en:"Green spaces improved air quality and gave residents more places to relax.",ar:"حسّنت المساحات الخضراء جودة الهواء ووفرت للسكان أماكن أكثر للراحة."}},
  {title:{en:"Upgrade public transport",ar:"تطوير النقل العام"},detail:{en:"Reduce traffic emissions with cleaner buses and better routes.",ar:"تقليل انبعاثات المرور بحافلات أنظف ومسارات أفضل."},cost:4000,effect:{environment:15,employment:3,budget:-4000,happiness:2},result:{en:"Cleaner buses reduced emissions and created new transport jobs.",ar:"قللت الحافلات الأنظف الانبعاثات ووفرت وظائف جديدة في قطاع النقل."}},
  {title:{en:"Launch an awareness campaign",ar:"إطلاق حملة توعية"},detail:{en:"Encourage residents and businesses to reduce waste and car use.",ar:"تشجيع السكان والشركات على تقليل النفايات واستخدام السيارات."},cost:700,effect:{environment:5,happiness:2,budget:-700},result:{en:"The campaign was affordable and helped residents adopt greener habits.",ar:"كانت الحملة قليلة التكلفة وساعدت السكان على تبني عادات أكثر صداقة للبيئة."}}
 ]},
 {tag:"EDUCATION / 02",title:{en:"The next generation",ar:"الجيل القادم"},desc:{en:"Schools are overcrowded and many students lack access to modern learning resources. The city must decide where to direct its education budget.",ar:"تعاني المدارس من التكدس ويفتقر كثير من الطلاب إلى مصادر تعلم حديثة. على المدينة تحديد كيفية توجيه ميزانية التعليم."},context:{en:"A stronger education system takes time to build, but delaying investment can widen the gap.",ar:"يحتاج بناء نظام تعليمي أقوى إلى وقت، لكن تأجيل الاستثمار قد يزيد الفجوة."},choices:[
  {title:{en:"Modernize public classrooms",ar:"تحديث الفصول الدراسية"},detail:{en:"Equip schools with digital tools and improved learning spaces.",ar:"تزويد المدارس بأدوات رقمية ومساحات تعلم أفضل."},cost:3000,effect:{education:14,happiness:3,budget:-3000},result:{en:"Updated classrooms improved learning conditions and student engagement.",ar:"حسّنت الفصول المطورة ظروف التعلم وتفاعل الطلاب."}},
  {title:{en:"Fund teacher development",ar:"تمويل تدريب المعلمين"},detail:{en:"Provide professional training and support for local teachers.",ar:"توفير تدريب مهني ودعم للمعلمين."},cost:2200,effect:{education:12,employment:2,budget:-2200},result:{en:"Teacher development strengthened education quality across the city.",ar:"عزز تدريب المعلمين جودة التعليم في أنحاء المدينة."}},
  {title:{en:"Create community study hubs",ar:"إنشاء مراكز تعلم مجتمعية"},detail:{en:"Open accessible study spaces with shared devices and internet.",ar:"فتح أماكن دراسة متاحة للجميع بأجهزة وإنترنت مشترك."},cost:1600,effect:{education:8,happiness:5,budget:-1600},result:{en:"Community hubs gave more students a quiet place to learn.",ar:"وفرت المراكز المجتمعية لعدد أكبر من الطلاب مكانًا هادئًا للتعلم."}}
 ]},
 {tag:"ECONOMY / 03",title:{en:"Work for tomorrow",ar:"وظائف الغد"},desc:{en:"Young residents are struggling to find stable work. Local employers say they need trained people, while families need income now.",ar:"يواجه الشباب صعوبة في العثور على عمل مستقر. وتقول الشركات إنها تحتاج إلى عمالة مدربة، بينما تحتاج الأسر إلى دخل الآن."},context:{en:"The city can create short-term opportunities or invest in skills that may pay off later.",ar:"يمكن للمدينة توفير فرص قصيرة الأجل أو الاستثمار في مهارات قد تؤتي ثمارها لاحقًا."},choices:[
  {title:{en:"Launch paid public projects",ar:"إطلاق مشروعات عامة مدفوعة"},detail:{en:"Hire residents for repairs, maintenance, and neighborhood improvements.",ar:"توظيف السكان في الإصلاحات والصيانة وتحسين الأحياء."},cost:2800,effect:{employment:13,happiness:5,budget:-2800},result:{en:"Public projects created immediate jobs and improved local services.",ar:"وفرت المشروعات العامة وظائف فورية وحسّنت الخدمات المحلية."}},
  {title:{en:"Open a skills academy",ar:"إنشاء أكاديمية للمهارات"},detail:{en:"Train residents in technology, services, and modern trades.",ar:"تدريب السكان على التكنولوجيا والخدمات والحرف الحديثة."},cost:2500,effect:{education:5,employment:10,budget:-2500},result:{en:"New training pathways helped residents prepare for better jobs.",ar:"ساعدت مسارات التدريب الجديدة السكان على الاستعداد لوظائف أفضل."}},
  {title:{en:"Support small businesses",ar:"دعم المشروعات الصغيرة"},detail:{en:"Offer small grants to local shops and early-stage businesses.",ar:"تقديم منح صغيرة للمتاجر والمشروعات الناشئة."},cost:3500,effect:{employment:9,happiness:3,budget:-3500},result:{en:"Local businesses expanded and added new jobs to the community.",ar:"توسعت المشروعات المحلية وأضافت وظائف جديدة للمجتمع."}}
 ]},
 {tag:"PUBLIC HEALTH / 04",title:{en:"A healthier community",ar:"مجتمع أكثر صحة"},desc:{en:"Clinics are under pressure and residents in outer districts travel too far for basic care. A public health response is needed.",ar:"تتعرض العيادات لضغط كبير ويقطع سكان المناطق البعيدة مسافات طويلة للحصول على الرعاية الأساسية. هناك حاجة إلى تحرك صحي."},context:{en:"Improving access to care can build trust, but every new service requires resources.",ar:"يمكن لتحسين الوصول إلى الرعاية أن يعزز الثقة، لكن كل خدمة جديدة تحتاج إلى موارد."},choices:[
  {title:{en:"Expand neighborhood clinics",ar:"توسيع العيادات المحلية"},detail:{en:"Extend opening hours and add basic equipment to existing clinics.",ar:"تمديد ساعات العمل وإضافة معدات أساسية للعيادات القائمة."},cost:2600,effect:{happiness:10,budget:-2600},result:{en:"More residents gained access to basic care close to home.",ar:"أصبح بإمكان عدد أكبر من السكان الحصول على الرعاية الأساسية قرب منازلهم."}},
  {title:{en:"Run mobile health units",ar:"تشغيل وحدات صحية متنقلة"},detail:{en:"Send mobile teams to underserved neighborhoods.",ar:"إرسال فرق طبية متنقلة إلى الأحياء الأقل حصولًا على الخدمات."},cost:1900,effect:{happiness:8,employment:2,budget:-1900},result:{en:"Mobile units reached neighborhoods that were previously underserved.",ar:"وصلت الوحدات المتنقلة إلى أحياء لم تكن تحصل على خدمات كافية."}},
  {title:{en:"Invest in prevention",ar:"الاستثمار في الوقاية"},detail:{en:"Provide community health education and screening days.",ar:"تقديم توعية صحية مجتمعية وأيام للفحوصات."},cost:900,effect:{happiness:5,education:2,budget:-900},result:{en:"Prevention programs improved awareness at a lower cost.",ar:"رفعت برامج الوقاية الوعي بتكلفة أقل."}}
 ]},
 {tag:"INFRASTRUCTURE / 05",title:{en:"A city that moves",ar:"مدينة تتحرك"},desc:{en:"Commuters lose time in traffic and some districts are poorly connected. The city needs a mobility plan.",ar:"يفقد السكان وقتًا طويلًا في الازدحام وتعاني بعض المناطق من ضعف الاتصال. تحتاج المدينة إلى خطة تنقل."},context:{en:"A large infrastructure project can transform daily life, but may consume much of the remaining budget.",ar:"يمكن لمشروع بنية تحتية كبير أن يغير الحياة اليومية، لكنه قد يستهلك جزءًا كبيرًا من الميزانية المتبقية."},choices:[
  {title:{en:"Create safe cycling routes",ar:"إنشاء مسارات آمنة للدراجات"},detail:{en:"Connect key neighborhoods with protected cycling lanes.",ar:"ربط الأحياء الرئيسية بمسارات دراجات محمية."},cost:1400,effect:{environment:6,happiness:4,budget:-1400},result:{en:"Safer cycling routes offered residents another way to travel.",ar:"وفرت مسارات الدراجات الآمنة وسيلة تنقل إضافية للسكان."}},
  {title:{en:"Repair key roads and bridges",ar:"إصلاح الطرق والكباري الرئيسية"},detail:{en:"Fix critical connections to reduce delays and improve access.",ar:"إصلاح الوصلات المهمة لتقليل التأخير وتحسين الوصول."},cost:3200,effect:{employment:4,happiness:5,budget:-3200},result:{en:"Road repairs improved connections and supported local contractors.",ar:"حسّنت إصلاحات الطرق الترابط ودعمت المقاولين المحليين."}},
  {title:{en:"Build a transit interchange",ar:"إنشاء مركز تبادل للنقل"},detail:{en:"Connect bus routes and simplify transfers between districts.",ar:"ربط خطوط الحافلات وتسهيل الانتقال بين المناطق."},cost:4200,effect:{employment:5,happiness:7,budget:-4200},result:{en:"A connected transit hub made cross-city journeys easier.",ar:"سهّل مركز النقل المترابط الرحلات بين أنحاء المدينة."}}
 ]},
 {tag:"FUTURE / 06",title:{en:"The final trade-off",ar:"المفاضلة الأخيرة"},desc:{en:"Your term is nearing its end. The city has made progress, but the final investment will define what kind of future you leave behind.",ar:"تقترب فترة إدارتك من نهايتها. حققت المدينة تقدمًا، لكن الاستثمار الأخير سيحدد شكل المستقبل الذي تتركه."},context:{en:"Choose the legacy you want to leave. Your previous decisions have shaped the options available now.",ar:"اختر الإرث الذي تريد تركه. لقد شكلت قراراتك السابقة الخيارات المتاحة الآن."},choices:[
  {title:{en:"Build a clean-energy pilot",ar:"إطلاق مشروع طاقة نظيفة تجريبي"},detail:{en:"Test solar power on public buildings and reduce long-term costs.",ar:"تجربة الطاقة الشمسية في المباني العامة وتقليل التكاليف على المدى الطويل."},cost:3000,effect:{environment:10,education:2,budget:-3000},result:{en:"The clean-energy pilot created a model for more sustainable public services.",ar:"قدم مشروع الطاقة النظيفة نموذجًا لخدمات عامة أكثر استدامة."}},
  {title:{en:"Create a youth innovation fund",ar:"إنشاء صندوق ابتكار للشباب"},detail:{en:"Support young people developing practical solutions for city life.",ar:"دعم الشباب الذين يطورون حلولًا عملية لحياة المدينة."},cost:2600,effect:{education:7,employment:6,budget:-2600},result:{en:"The fund encouraged new ideas and opened pathways for young talent.",ar:"شجع الصندوق الأفكار الجديدة وفتح فرصًا للمواهب الشابة."}},
  {title:{en:"Strengthen essential services",ar:"تعزيز الخدمات الأساسية"},detail:{en:"Improve maintenance and reliability across public services.",ar:"تحسين الصيانة وموثوقية الخدمات العامة."},cost:1800,effect:{happiness:8,employment:2,budget:-1800},result:{en:"Reliable services made daily life more predictable for residents.",ar:"جعلت الخدمات الموثوقة الحياة اليومية أكثر استقرارًا للسكان."}}
 ]}
];

const initial = {cycle:0,budget:12000,happiness:62,environment:48,education:55,employment:58,history:[],series:[]};
let state = loadState();
let language = localStorage.getItem("whatif-language") || "en";
let selectedIndex = null;
const $ = id => document.getElementById(id);
const t = key => translations[language][key] || key;
const text = obj => obj[language];
const clamp = n => Math.max(0,Math.min(100,Math.round(n)));
function loadState(){try{const saved=JSON.parse(localStorage.getItem("whatif-city-save"));return saved&&typeof saved.cycle==="number"?saved:structuredClone(initial)}catch{return structuredClone(initial)}}
function save(){localStorage.setItem("whatif-city-save",JSON.stringify(state))}
function applyLanguage(){
 document.documentElement.lang=language;document.documentElement.dir=language==="ar"?"rtl":"ltr";document.body.dir=language==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[language][key])el.innerHTML=translations[language][key]});
 $("langToggle").textContent=language==="en"?"العربية":"English";
 render();
}
function render(){
 const done=state.cycle>=scenarios.length;
 $("cycleValue").innerHTML=String(Math.min(state.cycle+1,6)).padStart(2,"0")+` <small>/ 06</small>`;
 $("cycleProgress").style.width=(state.cycle/6*100)+"%";
 $("budgetValue").textContent=state.budget.toLocaleString(language==="ar"?"ar-EG":"en-US");
 $("happinessValue").textContent=state.happiness;$("environmentValue").textContent=state.environment;
 $("educationValue").textContent=state.education;$("employmentValue").textContent=state.employment;
 $("happinessBar").style.width=state.happiness+"%";$("environmentBar").style.width=state.environment+"%";
 $("educationBar").style.width=state.education+"%";$("employmentBar").style.width=state.employment+"%";
 const avg=(state.happiness+state.environment+state.education+state.employment)/4;
 $("statusText").textContent=avg>=65?(language==="ar"?"مزدهرة":"THRIVING"):avg>=45?(language==="ar"?"مستقرة":"STABLE"):(language==="ar"?"تحت الضغط":"UNDER PRESSURE");
 if(!done){
  const s=scenarios[state.cycle];$("scenarioTitle").textContent=text(s.title);$("scenarioDescription").textContent=text(s.desc);
  $("scenarioContext").textContent=text(s.context);$("issueTag").textContent=s.tag;
  $("choices").innerHTML=s.choices.map((c,i)=>`<button class="choice ${selectedIndex===i?"selected":""}" data-choice="${i}" ${selectedIndex!==null?"disabled":""}><span class="choice-key">${String.fromCharCode(65+i)}</span><span class="choice-copy"><b>${text(c.title)}</b><small>${text(c.detail)}</small></span><span class="choice-cost">${c.cost.toLocaleString(language==="ar"?"ar-EG":"en-US")} CR</span><span class="choice-arrow">›</span></button>`).join("");
  document.querySelectorAll("[data-choice]").forEach(btn=>btn.addEventListener("click",()=>choose(Number(btn.dataset.choice))));
  $("nextBtn").disabled=selectedIndex===null;$("nextBtn").classList.remove("hidden");$("decisionHint").textContent=selectedIndex===null?t("decisionHint"):t("selected");
  $("feedback").classList.toggle("hidden",selectedIndex===null);
  if(selectedIndex!==null){const c=s.choices[selectedIndex];$("feedback").textContent=text(c.result)}
  $("ending").classList.add("hidden");
 }else{
  $("choices").innerHTML="";$("scenarioTitle").textContent=language==="ar"?"اكتملت فترة الإدارة":"Term completed";
  $("scenarioDescription").textContent=language==="ar"?"اتخذت ستة قرارات وشكّلت مستقبل المدينة.":"You made six decisions and shaped the city's future.";
  $("scenarioContext").textContent=language==="ar"?"راجع تقييمك النهائي أدناه.":"Review your final assessment below.";
  $("issueTag").textContent="FINAL / 06";$("nextBtn").classList.add("hidden");$("feedback").classList.add("hidden");$("decisionHint").textContent="";
  showEnding();
 }
 $("historyCount").textContent=state.history.length+" / 6";renderHistory();drawChart();save();
}
function choose(index){
 if(selectedIndex!==null)return;
 const choice=scenarios[state.cycle].choices[index];
 if(state.budget<choice.cost){$("feedback").textContent=t("insufficient");$("feedback").classList.remove("hidden");return}
 selectedIndex=index;
 Object.entries(choice.effect).forEach(([key,value])=>{if(key==="budget")state.budget=Math.max(0,state.budget+value);else state[key]=clamp(state[key]+value)});
 // The city has recurring operating costs, so long-term planning matters.
 const upkeep=state.cycle>=2?300:150;state.budget=Math.max(0,state.budget-upkeep);
 // Delayed effects: earlier neglect can become harder to reverse.
 if(state.environment<35&&state.cycle>=3)state.happiness=clamp(state.happiness-2);
 if(state.education<35&&state.cycle>=4)state.employment=clamp(state.employment-2);
 state.history.push({cycle:state.cycle,title:text(choice.title),result:text(choice.result),cost:choice.cost});
 state.series.push({h:state.happiness,e:state.environment,d:state.education});
 render();
}
function nextCycle(){if(selectedIndex===null)return;state.cycle++;selectedIndex=null;render()}
function renderHistory(){
 if(!state.history.length){$("historyList").innerHTML=`<div class="empty-state">${t("emptyHistory")}</div>`;return}
 $("historyList").innerHTML=state.history.map((item,i)=>`<div class="history-item"><span class="history-number">${String(i+1).padStart(2,"0")}</span><span><b>${item.title}</b><small>${item.result}</small></span><span class="history-delta">−${item.cost.toLocaleString(language==="ar"?"ar-EG":"en-US")} CR</span></div>`).join("");
}
function drawChart(){
 const canvas=$("cityChart"),ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);ctx.strokeStyle="rgba(142,171,220,.12)";ctx.lineWidth=1;
 for(let i=0;i<5;i++){let y=15+i*43;ctx.beginPath();ctx.moveTo(28,y);ctx.lineTo(w-8,y);ctx.stroke()}
 const points=[{h:62,e:48,d:55},...state.series];
 const series=[["h","#54d7ff"],["e","#53dfb0"],["d","#8b83ff"]];
 series.forEach(([key,color])=>{ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=2.5;points.forEach((p,i)=>{const x=28+i*(w-48)/6,y=h-15-p[key]/100*(h-35);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();points.forEach((p,i)=>{const x=28+i*(w-48)/6,y=h-15-p[key]/100*(h-35);ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fill()})});
 ctx.fillStyle="#71819d";ctx.font="10px Inter";ctx.fillText("100",2,18);ctx.fillText("50",8,105);ctx.fillText("0",14,h-12);
}
function showEnding(){
 const avg=(state.happiness+state.environment+state.education+state.employment)/4;
 const key=avg>=68&&state.budget>=1000?"thriving":avg>=43?"balanced":"struggling";
 const ending=translations[language].endings[key];$("endingTitle").textContent=ending[0];$("endingCopy").textContent=ending[1];
 $("finalStats").innerHTML=[["happiness","happiness"],["environment","environment"],["education","education"],["employment","employment"],["budget","budget"]].map(([k,label])=>`<div class="final-stat"><b>${state[k].toLocaleString(language==="ar"?"ar-EG":"en-US")}${k==="budget"?" CR":"%"}</b><span>${translations[language].labels?.[label]||t(label)}</span></div>`).join("");
 $("ending").classList.remove("hidden");
}
function restart(){if(!confirm(language==="ar"?"هل تريد بدء محاكاة جديدة؟ سيتم مسح تقدمك الحالي.":"Start a new simulation? Your current progress will be erased."))return;state=structuredClone(initial);selectedIndex=null;save();render()}
$("nextBtn").addEventListener("click",nextCycle);$("resetBtn").addEventListener("click",restart);$("playAgainBtn").addEventListener("click",restart);
$("langToggle").addEventListener("click",()=>{language=language==="en"?"ar":"en";localStorage.setItem("whatif-language",language);applyLanguage()});
applyLanguage();
