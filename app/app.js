// ========== STATE ==========
let lang = 'en', currentQ = 0, answers = new Array(21).fill(null);
let domainScores = new Array(7).fill(0), assessmentDone = false;
let currentScreen = 'login', currentDashTab = 'home';
let streak = 0, parentMood = null, timerInterval = null, timerSeconds = 0;
let zoomLevel = 1;

// ========== STRINGS ==========
const S = {
  en: {
    headerSub:"Home therapy · India",
    startTitle:"Child Autism Assessment",
    startSub:"Answer 21 questions about your child's behavior. Our AI analyzes across 7 clinical domains based on DSM-5 criteria.",
    statQlbl:"Questions",statDlbl:"Domains",statMlbl:"Minutes",
    btnStart:"Start Assessment →",btnBack:"← Back",btnNext:"Next →",btnSeeResults:"See My Results →",
    qOf:"Question {a} of 21",
    resultEmptyText:"Complete the assessment first to see your child's personalized AI therapy plan here.",
    btnGoAssess:"Go to Assessment →",
    resultComplete:"Assessment Complete ✓",
    planTitle:"Therapy Plan Overview",
    sessionsLabel:"Sessions per week:",durationLabel:"Duration per session:",sensoryLabel:"Sensory profile:",motorLabel:"Motor status:",reassessLabel:"Re-assessment in:",
    week1Title:"Week 1 Schedule",domainScoresTitle:"Domain Scores",
    btnViewDash:"Go to Dashboard →",
    sensoryHyper:"Hypersensitive",sensoryHypo:"Hyposensitive",
    motorNeeds:"Needs motor support",motorOk:"Motor within range",
    level1:{name:"Level 1 — Mild",sub:"Requires some support"},
    level2:{name:"Level 2 — Moderate",sub:"Requires substantial support"},
    level3:{name:"Level 3 — Severe",sub:"Requires very substantial support"},
    days:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    domainNames:["Social Communication","Repetitive Behavior","Sensory Processing","Motor Skills","Emotional Regulation","Sleep","Daily Living"],
    ageDomainLabel:"Child's Age",ageQuestion:"What is your child's age group?",
    ageOpts:[{emoji:"👶",label:"1–2 years",sub:"Toddler"},{emoji:"🧒",label:"3–5 years",sub:"Preschool"},{emoji:"👧",label:"6–9 years",sub:"Early school"},{emoji:"🧑‍🎧",label:"10–14 years",sub:"Preteen"}],
    analyzingTitle:"Analyzing Your Child's Profile...",
    analyzingDomains:["Social Communication 👋","Repetitive Behaviors 🪀","Sensory Sensitivity 👂","Motor Skills 🐛","Emotional Regulation 🥰","Sleep Patterns 😴","Daily Living Skills 🪥"],
    loginTitle:"Welcome to AutiCare",loginSubtitle:"AI-powered autism assessment & home therapy for every Indian family",
    loginEmailLabel:"Email",loginPasswordLabel:"Password",loginBtnText:"Sign In",loginOrText:"or",guestBtnText:"Continue as Guest",
    dashGreeting:"Good Morning! 👋",dashStreak:"day streak",
    exercisesTitle:"Recommended Exercises",foodTitle:"Nutrition Recommendations",foodAvoidTitle:"Foods to Limit",
    foodRefLabel:"📚 References: Nature Autism Research (2023); Jefferson Manual (Frye & Rossignol); AMA Guidelines",
    navLabels:["Assess","Results","Dashboard"],
  },
  hi: {
    headerSub:"घर पर थेरेपी · भारत",
    startTitle:"बच्चे की ऑटिज़्म जाँच",
    startSub:"अपने बच्चे के व्यवहार के बारे में 21 सवालों के जवाब दें। हमारा AI DSM-5 मानकों पर आधारित 7 नैदानिक क्षेत्रों में विश्लेषण करता है।",
    statQlbl:"सवाल",statDlbl:"क्षेत्र",statMlbl:"मिनट",
    btnStart:"जाँच शुरू करें →",btnBack:"← वापस",btnNext:"आगे →",btnSeeResults:"परिणाम देखें →",
    qOf:"सवाल {a} / 21",
    resultEmptyText:"अपने बच्चे का व्यक्तिगत AI थेरेपी प्लान देखने के लिए पहले 21 सवालों की जाँच पूरी करें।",
    btnGoAssess:"जाँच पर जाएं →",
    resultComplete:"जाँच पूरी ✓",
    planTitle:"थेरेपी प्लान अवलोकन",
    sessionsLabel:"सत्र प्रति सप्ताह:",durationLabel:"प्रति सत्र अवधि:",sensoryLabel:"संवेदी प्रोफाइल:",motorLabel:"मोटर स्थिति:",reassessLabel:"पुनः जाँच:",
    week1Title:"पहले सप्ताह का शेड्यूल",domainScoresTitle:"क्षेत्र स्कोर",
    btnViewDash:"डैशबोर्ड पर जाएं →",
    sensoryHyper:"अतिसंवेदनशील",sensoryHypo:"कमसंवेदनशील",
    motorNeeds:"मोटर सहायता जरूरी",motorOk:"मोटर सामान्य",
    level1:{name:"स्तर 1 — हल्का",sub:"कुछ सहायता जरूरी"},
    level2:{name:"स्तर 2 — मध्यम",sub:"पर्याप्त सहायता जरूरी"},
    level3:{name:"स्तर 3 — गंभीर",sub:"बहुत अधिक सहायता जरूरी"},
    days:["सोम","मंगल","बुध","गुरु","शुक्र","शनि","रवि"],
    domainNames:["सामाजिक संचार","दोहराव व्यवहार","संवेदी प्रक्रिया","मोटर कौशल","भावनात्मक नियंत्रण","नींद","दैनिक जीवन"],
    ageDomainLabel:"बच्चे की उम्र",ageQuestion:"आपके बच्चे की उम्र क्या है?",
    ageOpts:[{emoji:"👶",label:"1–2 साल",sub:"शिशु"},{emoji:"🧒",label:"3–5 साल",sub:"प्रीस्कूल"},{emoji:"👧",label:"6–9 साल",sub:"प्राथमिक"},{emoji:"🧑‍🎧",label:"10–14 साल",sub:"किशोर"}],
    analyzingTitle:"बच्चे की प्रोफाइल का विश्लेषण...",
    analyzingDomains:["सामाजिक संचार 👋","दोहराव व्यवहार 🪀","संवेदी संवेदनशीलता 👂","मोटर कौशल 🐛","भावनात्मक नियंत्रण 🥰","नींद के पैटर्न 😴","दैनिक जीवन कौशल 🪥"],
    loginTitle:"AutiCare में आपका स्वागत है",loginSubtitle:"हर भारतीय परिवार के लिए AI-संचालित ऑटिज़्म जाँच और घरेलू थेरेपी",
    loginEmailLabel:"ईमेल",loginPasswordLabel:"पासवर्ड",loginBtnText:"साइन इन",loginOrText:"या",guestBtnText:"अतिथि के रूप में जारी रखें",
    dashGreeting:"शुभ प्रभात! 👋",dashStreak:"दिन की स्ट्रीक",
    exercisesTitle:"अनुशंसित व्यायाम",foodTitle:"पोषण सिफारिशें",foodAvoidTitle:"कम खाने वाले खाद्य पदार्थ",
    foodRefLabel:"📚 संदर्भ: Nature Autism Research (2023); Jefferson Manual (Frye & Rossignol); AMA दिशा-निर्देश",
    navLabels:["जाँच","परिणाम","डैशबोर्ड"],
  }
};

// ========== QUESTIONS ==========
const QUESTIONS = {
  en: [
    {domain:"Social Communication",di:0,visual:"eyecontact",text:"How often does your child make eye contact during conversation or play?",opts:["Frequently and naturally","Sometimes, but briefly","Rarely makes eye contact","Almost never"]},
    {domain:"Social Communication",di:0,visual:"name",text:"When you call your child's name, how do they respond?",opts:["Responds immediately","Responds after a few calls","Rarely responds","Does not respond to name"]},
    {domain:"Social Communication",di:0,visual:"smile",text:"Does your child share smiles or joyful expressions with others?",opts:["Yes, regularly","Sometimes","Rarely","Almost never"]},
    {domain:"Social Communication",di:0,visual:"gesture",text:"Does your child point to show interest or gesture to communicate?",opts:["Yes, frequently uses gestures","Occasionally","Rarely","Does not point or gesture"]},
    {domain:"Social Communication",di:0,visual:"play",text:"Does your child engage in imaginative or pretend play?",opts:["Yes, creative pretend play","Basic imitation play only","Mostly repetitive solo play","No pretend play at all"]},
    {domain:"Social Communication",di:0,visual:"theory",text:"Does your child understand that others can have different thoughts or feelings?",opts:["Yes, shows empathy and awareness","Partially understands","Struggles to understand","No awareness of others' feelings"]},
    {domain:"Social Communication",di:0,visual:"social",text:"How does your child behave in group situations like a playground?",opts:["Comfortable and participates","Participates with some support","Prefers to observe, avoids joining","Highly distressed in groups"]},
    {domain:"Repetitive Behavior",di:1,visual:"repeat",text:"Does your child do repetitive movements like hand flapping, rocking, or spinning?",opts:["Rarely or never","Occasionally under stress","Frequently throughout the day","Almost constantly"]},
    {domain:"Repetitive Behavior",di:1,visual:"routine",text:"How does your child react to changes in daily routine?",opts:["Adapts easily","Mild distress, settles quickly","Significant distress, takes long","Extreme distress or meltdown"]},
    {domain:"Repetitive Behavior",di:1,visual:"interest",text:"Does your child have intense narrow interests?",opts:["No unusual narrowing","Mild — still shows other interests","Moderate — mostly one area","Extreme — only one topic ever"]},
    {domain:"Sensory Processing",di:2,visual:"touch",text:"How does your child respond to touch, clothing textures, or physical contact?",opts:["No unusual sensitivity","Mildly sensitive to some textures","Avoids touch, dislikes textures","Extreme distress from any touch"]},
    {domain:"Sensory Processing",di:2,visual:"sound",text:"How does your child react to loud or unexpected sounds?",opts:["No significant reaction","Startles but recovers quickly","Covers ears, gets very upset","Extreme distress, tries to escape"]},
    {domain:"Sensory Processing",di:2,visual:"movement",text:"Does your child seek excessive movement or strongly avoid it?",opts:["Normal movement-seeking","Seeks more than typical","Seeks movement constantly","Strongly avoids all movement"]},
    {domain:"Motor Skills",di:3,visual:"grossmotor",text:"How are your child's gross motor skills (running, jumping, balance)?",opts:["Age-appropriate","Slightly behind peers","Noticeably behind, needs support","Significant motor difficulties"]},
    {domain:"Motor Skills",di:3,visual:"finemotor",text:"How are your child's fine motor skills (holding pencil, buttons)?",opts:["Age-appropriate","Slightly behind peers","Struggles with most fine motor","Very significant difficulties"]},
    {domain:"Emotional Regulation",di:4,visual:"emotion",text:"How does your child handle frustration?",opts:["Manages well, self-calms","Gets upset but recovers in minutes","Prolonged meltdowns (30+ min)","Severe meltdowns with self-harm risk"]},
    {domain:"Sensory Processing",di:2,visual:"food_q",text:"How selective is your child about food textures, smells, and appearance?",opts:["Eats a wide variety","Some preferences, manageable","Very limited, fewer than 10 foods","Extreme restriction, nutrition concern"]},
    {domain:"Sleep",di:5,visual:"sleep",text:"Does your child have difficulty falling or staying asleep?",opts:["Sleeps well most nights","Some nights are difficult","Regular problems (4+ nights/week)","Severe — sleeps under 5 hours most nights"]},
    {domain:"Daily Living",di:6,visual:"selfcare",text:"How independently can your child manage self-care?",opts:["Fully independent for age","Needs some verbal reminders","Needs significant hands-on support","Fully dependent on caregiver"]},
    {domain:"Daily Living",di:6,visual:"communication",text:"What is your child's primary method of communication?",opts:["Full sentences, clear speech","Single words or short phrases","Gestures, pointing, or pictures only","Non-verbal, no consistent method"]},
  ],
  hi: [
    {domain:"सामाजिक संचार",di:0,visual:"eyecontact",text:"आपका बच्चा बातचीत या खेल के दौरान कितनी बार आँख मिलाता है?",opts:["अक्सर और स्वाभाविक रूप से","कभी-कभी, लेकिन थोड़े समय के लिए","कभी-कभी ही आँख मिलाता है","लगभग कभी नहीं"]},
    {domain:"सामाजिक संचार",di:0,visual:"name",text:"जब आप बच्चे का नाम बुलाते हैं, तो वह कैसे प्रतिक्रिया करता है?",opts:["तुरंत जवाब देता है","कुछ बार बुलाने पर जवाब देता है","कभी-कभी ही जवाब देता है","नाम पर बिल्कुल जवाब नहीं देता"]},
    {domain:"सामाजिक संचार",di:0,visual:"smile",text:"क्या बच्चा दूसरों के साथ मुस्कान साझा करता है?",opts:["हाँ, नियमित रूप से","कभी-कभी","कभी-कभी ही","लगभग कभी नहीं"]},
    {domain:"सामाजिक संचार",di:0,visual:"gesture",text:"क्या बच्चा रुचि दिखाने के लिए इशारा करता है?",opts:["हाँ, अक्सर इशारे करता है","कभी-कभी","बहुत कम","बिल्कुल इशारा नहीं करता"]},
    {domain:"सामाजिक संचार",di:0,visual:"play",text:"क्या बच्चा काल्पनिक खेल खेलता है?",opts:["हाँ, रचनात्मक काल्पनिक खेल","केवल बुनियादी नकल वाला खेल","ज्यादातर अकेले दोहराव वाला खेल","बिल्कुल काल्पनिक खेल नहीं"]},
    {domain:"सामाजिक संचार",di:0,visual:"theory",text:"क्या बच्चा समझता है कि दूसरों के अलग विचार हो सकते हैं?",opts:["हाँ, सहानुभूति दिखाता है","आंशिक रूप से समझता है","समझने में कठिनाई","दूसरों की भावनाओं की कोई समझ नहीं"]},
    {domain:"सामाजिक संचार",di:0,visual:"social",text:"समूह स्थितियों में बच्चा कैसा व्यवहार करता है?",opts:["सहज और भाग लेता है","कुछ सहायता से भाग लेता है","देखना पसंद करता है","समूह में बहुत परेशान हो जाता है"]},
    {domain:"दोहराव व्यवहार",di:1,visual:"repeat",text:"क्या बच्चा दोहराव वाली हरकतें करता है?",opts:["कभी-कभी या कभी नहीं","तनाव में कभी-कभी","दिन भर अक्सर","लगभग हर समय"]},
    {domain:"दोहराव व्यवहार",di:1,visual:"routine",text:"दिनचर्या में बदलाव पर बच्चा कैसी प्रतिक्रिया देता है?",opts:["आसानी से अनुकूल","हल्की परेशानी, जल्दी शांत","काफी परेशान, शांत होने में समय","अत्यधिक परेशानी या मेल्टडाउन"]},
    {domain:"दोहराव व्यवहार",di:1,visual:"interest",text:"क्या बच्चे की बहुत तीव्र और सीमित रुचियाँ हैं?",opts:["कोई असामान्य सीमितता नहीं","हल्का — अन्य चीजों में भी रुचि","मध्यम — ज्यादातर एक क्षेत्र में","अत्यधिक — केवल एक ही विषय"]},
    {domain:"संवेदी प्रक्रिया",di:2,visual:"touch",text:"स्पर्श या कपड़ों की बनावट पर बच्चा कैसी प्रतिक्रिया देता है?",opts:["कोई असामान्य संवेदनशीलता नहीं","कुछ बनावटों से हल्की संवेदनशीलता","स्पर्श से बचता है","किसी भी स्पर्श से अत्यधिक परेशानी"]},
    {domain:"संवेदी प्रक्रिया",di:2,visual:"sound",text:"तेज आवाजों पर बच्चा कैसी प्रतिक्रिया देता है?",opts:["कोई खास प्रतिक्रिया नहीं","चौंकता है लेकिन जल्दी ठीक","कान ढकता है, बहुत परेशान","अत्यधिक परेशानी, भागने की कोशिश"]},
    {domain:"संवेदी प्रक्रिया",di:2,visual:"movement",text:"क्या बच्चा अत्यधिक हरकत चाहता है या बचता है?",opts:["सामान्य","सामान्य से ज्यादा चाहता है","हमेशा हरकत ढूंढता है","सभी हरकतों से बचता है"]},
    {domain:"मोटर कौशल",di:3,visual:"grossmotor",text:"बच्चे के बड़े मोटर कौशल कैसे हैं?",opts:["उम्र के अनुसार सही","साथियों से थोड़ा पीछे","साथियों से काफी पीछे","बहुत बड़ी मोटर कठिनाइयाँ"]},
    {domain:"मोटर कौशल",di:3,visual:"finemotor",text:"बच्चे के सूक्ष्म मोटर कौशल कैसे हैं?",opts:["उम्र के अनुसार सही","साथियों से थोड़ा पीछे","ज्यादातर सूक्ष्म कार्यों में परेशानी","बहुत बड़ी कठिनाइयाँ"]},
    {domain:"भावनात्मक नियंत्रण",di:4,visual:"emotion",text:"निराशा को बच्चा कैसे संभालता है?",opts:["अच्छी तरह संभालता है","परेशान होता है लेकिन मिनटों में ठीक","लंबे मेल्टडाउन (30+ मिनट)","गंभीर मेल्टडाउन"]},
    {domain:"संवेदी प्रक्रिया",di:2,visual:"food_q",text:"खाने की बनावट के बारे में बच्चा कितना चुनिंदा है?",opts:["तरह-तरह का खाना खाता है","कुछ पसंद-नापसंद","बहुत सीमित, 10 से कम खाद्य पदार्थ","अत्यधिक प्रतिबंध"]},
    {domain:"नींद",di:5,visual:"sleep",text:"क्या बच्चे को रात में सोने में कठिनाई होती है?",opts:["ज्यादातर रातों को अच्छी नींद","कुछ रातें कठिन","नियमित समस्याएं (4+ रातें/सप्ताह)","गंभीर — 5 घंटे से कम नींद"]},
    {domain:"दैनिक जीवन",di:6,visual:"selfcare",text:"बच्चा कपड़े पहनने जैसे काम कितने स्वतंत्र रूप से करता है?",opts:["पूरी तरह स्वतंत्र","कुछ याद दिलाने की जरूरत","काफी सहायता जरूरी","पूरी तरह निर्भर"]},
    {domain:"दैनिक जीवन",di:6,visual:"communication",text:"बच्चे का संवाद का मुख्य तरीका क्या है?",opts:["पूरे वाक्य, स्पष्ट बोलना","एकल शब्द या छोटे वाक्यांश","इशारे या चित्र","मौखिक नहीं"]},
  ]
};

const DOMAIN_COLORS=["#5BB8F5","#FF7058","#FFB940","#4ECBA0","#9B8FFF","#2A87CC","#8FB87A"];

const EXERCISES = {
  en: [
    {icon:"🤸",name:"Swinging & Rocking",desc:"10-15 min daily. Vestibular input helps regulate sensory processing.",tag:"Sensory"},
    {icon:"🏃",name:"Obstacle Course",desc:"Set up soft pillows and tunnels. Builds gross motor skills.",tag:"Motor"},
    {icon:"🎵",name:"Rhythm & Music Clapping",desc:"Clap to rhythmic songs. Improves social attention.",tag:"Social"},
    {icon:"🧩",name:"Puzzle Sorting",desc:"Shape sorters improve fine motor control and executive function.",tag:"Cognitive"},
    {icon:"🫧",name:"Bubble Blowing",desc:"Following bubbles improves eye tracking and shared attention.",tag:"Eye Contact"},
    {icon:"🤲",name:"Sensory Bin Play",desc:"Dry rice, sand in a bin. Builds tolerance to textures.",tag:"Sensory"},
    {icon:"🌀",name:"Spinning Top / Hoops",desc:"Rolling and spinning support vestibular integration.",tag:"Motor"},
    {icon:"🏊",name:"Water Play",desc:"Pouring and splashing support sensory regulation.",tag:"Sensory"},
  ],
  hi: [
    {icon:"🤸",name:"झूलना और हिलना",desc:"रोज 10-15 मिनट। संवेदी प्रक्रिया को नियंत्रित करता है।",tag:"संवेदी"},
    {icon:"🏃",name:"बाधा पथ खेल",desc:"नरम तकिए और सुरंगें। बड़े मोटर कौशल बनाता है।",tag:"मोटर"},
    {icon:"🎵",name:"ताल और संगीत",desc:"सरल धुनों पर ताली बजाना। सामाजिक ध्यान बढ़ाता है।",tag:"सामाजिक"},
    {icon:"🧩",name:"पहेली सुलझाना",desc:"शेप सॉर्टर्स सूक्ष्म मोटर नियंत्रण सुधारती हैं।",tag:"संज्ञानात्मक"},
    {icon:"🫧",name:"बुलबुले उड़ाना",desc:"आँखों से बुलबुले का पीछा करना। आँख संपर्क सुधारता है।",tag:"आँख संपर्क"},
    {icon:"🤲",name:"संवेदी डिब्बा खेल",desc:"चावल, रेत। बनावट के प्रति सहनशीलता बढ़ती है।",tag:"संवेदी"},
    {icon:"🌀",name:"घुमाने वाले खिलौने",desc:"घूमने वाली गतिविधियाँ वेस्टिब्यूलर एकीकरण का समर्थन करती हैं।",tag:"मोटर"},
    {icon:"🏊",name:"पानी से खेलना",desc:"संवेदी नियंत्रण और मोटर कौशल को सहारा देता है।",tag:"संवेदी"},
  ]
};

const FOODS = {
  en: {
    good: [
      {emoji:"🐟",name:"Fatty Fish",desc:"Omega-3 DHA/EPA supports brain connectivity.",tag:"Omega-3"},
      {emoji:"🫐",name:"Blueberries",desc:"High in antioxidants. Reduces oxidative stress.",tag:"Antioxidant"},
      {emoji:"🥦",name:"Broccoli",desc:"Sulforaphane improves social behavior in trials.",tag:"Anti-inflammatory"},
      {emoji:"🥚",name:"Eggs",desc:"Rich in choline supporting myelin formation.",tag:"Brain Health"},
      {emoji:"🌰",name:"Walnuts & Seeds",desc:"Magnesium & zinc support sensory regulation.",tag:"Minerals"},
      {emoji:"🥛",name:"Probiotic Yogurt",desc:"Gut microbiome linked to behavioral symptoms.",tag:"Gut Health"},
      {emoji:"🍠",name:"Sweet Potato",desc:"Vitamin B6 supports serotonin synthesis.",tag:"Vitamin B6"},
      {emoji:"🥑",name:"Avocado",desc:"Healthy fats and folate support neural development.",tag:"Folate"},
    ],
    avoid: [
      {emoji:"🌾",name:"Gluten (Wheat/Barley)",desc:"GFCF diets may reduce GI distress and symptoms."},
      {emoji:"🥛",name:"Casein (Dairy)",desc:"Casomorphin peptides may affect opioid receptors."},
      {emoji:"🎨",name:"Artificial Colors/Dyes",desc:"Associated with increased hyperactivity."},
      {emoji:"🍬",name:"High Sugar Foods",desc:"Blood sugar spikes worsen attention."},
    ]
  },
  hi: {
    good: [
      {emoji:"🐟",name:"मछली (ओमेगा-3)",desc:"DHA/EPA मस्तिष्क संपर्क का समर्थन करता है।",tag:"ओमेगा-3"},
      {emoji:"🫐",name:"ब्लूबेरी",desc:"उच्च एंटीऑक्सीडेंट। ऑक्सीडेटिव तनाव कम करता है।",tag:"एंटीऑक्सीडेंट"},
      {emoji:"🥦",name:"ब्रोकोली",desc:"सामाजिक व्यवहार और संचार में सुधार करता है।",tag:"सूजन-रोधी"},
      {emoji:"🥚",name:"अंडे",desc:"कोलीन माइलिन निर्माण का समर्थन करता है।",tag:"मस्तिष्क स्वास्थ्य"},
      {emoji:"🌰",name:"अखरोट और बीज",desc:"मैग्नीशियम और जिंक संवेदी नियंत्रण का समर्थन।",tag:"खनिज"},
      {emoji:"🥛",name:"प्रोबायोटिक दही",desc:"आंत बैक्टीरिया और ASD व्यवहार में संबंध।",tag:"आंत स्वास्थ्य"},
      {emoji:"🍠",name:"शकरकंद",desc:"विटामिन B6 सेरोटोनिन संश्लेषण का समर्थन करता है।",tag:"विटामिन B6"},
      {emoji:"🥑",name:"एवोकाडो",desc:"स्वस्थ वसा और फोलेट। तंत्रिका विकास का समर्थन।",tag:"फोलेट"},
    ],
    avoid: [
      {emoji:"🌾",name:"ग्लूटेन (गेहूं/जौ)",desc:"GFCF आहार GI परेशानी और लक्षण कम करता है।"},
      {emoji:"🥛",name:"कैसिइन (डेयरी)",desc:"कैसोमॉर्फिन पेप्टाइड्स ओपियोइड रिसेप्टर्स प्रभावित करते हैं।"},
      {emoji:"🎨",name:"कृत्रिम रंग/डाई",desc:"अति सक्रियता बढ़ाते हैं।"},
      {emoji:"🍬",name:"अधिक चीनी",desc:"ध्यान और भावनात्मक नियंत्रण बिगाड़ते हैं।"},
    ]
  }
};

// ========== VISUAL ==========
function getVisual(type) {
  return `<img src="/img/q_${type}.png" alt="${type}" onerror="this.style.display='none';this.nextSibling.style.display='flex'"><div class="q-visual-emoji" style="display:none">${getVisualEmoji(type)}</div>`;
}

function getVisualEmoji(type) {
  const m={eyecontact:'👀',name:'📣',smile:'😊',gesture:'👋',play:'🎨',theory:'💭',social:'👥',repeat:'🔄',routine:'🕐',interest:'🔭',touch:'✋',sound:'🔊',movement:'🎠',grossmotor:'🏃',finemotor:'✏️',emotion:'😌',food_q:'🍽️',sleep:'🌙',selfcare:'👕',communication:'💬'};
  return m[type]||'❓';
}

// ========== SPLASH ==========
setTimeout(()=>{
  document.getElementById('screen-splash').style.display='none';
  document.getElementById('mainApp').style.display='flex';
},3000);

// ========== ZOOM ==========
function zoomIn() { zoomLevel=Math.min(zoomLevel+0.1,1.5); applyZoom(); }
function zoomOut() { zoomLevel=Math.max(zoomLevel-0.1,0.6); applyZoom(); }
function applyZoom() { document.getElementById('mobileFrame').style.transform=`scale(${zoomLevel})`; }

// ========== LANGUAGE ==========
function setLang(l) {
  lang=l;
  document.getElementById('btnEN').classList.toggle('active',l==='en');
  document.getElementById('btnHI').classList.toggle('active',l==='hi');
  applyStrings();
  if(document.getElementById('questionView').style.display!=='none') renderQuestion();
  if(assessmentDone) buildResultScreen();
  if(currentScreen==='dashboard') buildDashboard();
}

function applyStrings() {
  const s=S[lang];
  document.getElementById('headerSub').textContent=s.headerSub;
  document.getElementById('startTitle').textContent=s.startTitle;
  document.getElementById('startSub').textContent=s.startSub;
  document.getElementById('statQlbl').textContent=s.statQlbl;
  document.getElementById('statDlbl').textContent=s.statDlbl;
  document.getElementById('statMlbl').textContent=s.statMlbl;
  document.getElementById('btnStart').textContent=s.btnStart;
  document.getElementById('resultEmptyText').textContent=s.resultEmptyText;
  document.getElementById('btnGoAssess').textContent=s.btnGoAssess;
  // Login
  document.getElementById('loginTitle').textContent=s.loginTitle;
  document.getElementById('loginSubtitle').textContent=s.loginSubtitle;
  document.getElementById('loginEmailLabel').textContent=s.loginEmailLabel;
  document.getElementById('loginPasswordLabel').textContent=s.loginPasswordLabel;
  document.getElementById('loginBtnText').textContent=s.loginBtnText;
  document.getElementById('loginOrText').textContent=s.loginOrText;
  document.getElementById('guestBtnText').textContent=s.guestBtnText;
  // Nav
  s.navLabels.forEach((lbl,i)=>{ const el=document.getElementById('nav'+i+'lbl'); if(el) el.textContent=lbl; });
}

// ========== LOGIN ==========
function handleLogin() {
  // Placeholder - would integrate Supabase auth
  const email=document.getElementById('loginEmail').value;
  if(!email) { handleGuest(); return; }
  enterApp();
}

function handleGuest() { enterApp(); }

function enterApp() {
  switchTab('assess');
  document.getElementById('bottomNav').style.display='flex';
}

// ========== SCREEN / TAB ==========
function switchTab(t) {
  currentScreen=t;
  ['login','assess','result','dashboard'].forEach((id,i)=>{
    const el=document.getElementById('screen-'+id);
    if(el) el.classList.toggle('active',id===t);
  });
  // Nav highlights
  const tabs=['assess','result','dashboard'];
  tabs.forEach((id,i)=>{
    const nav=document.getElementById('nav'+i);
    if(nav) nav.classList.toggle('active',id===t);
  });
  // Hide nav on login
  const bn=document.getElementById('bottomNav');
  if(t==='login') bn.style.display='none';
  else bn.style.display='flex';
  // Scroll to top
  const scr=document.getElementById('screen-'+t);
  if(scr) scr.scrollTop=0;
  // Build dashboard on switch
  if(t==='dashboard') buildDashboard();
}

function goToAssessment() { switchTab('assess'); }

// ========== ASSESSMENT ==========
function startAssessment() {
  document.getElementById('startView').style.display='none';
  document.getElementById('questionView').style.display='flex';
  currentQ=0; renderQuestion();
}

function renderQuestion() {
  const s=S[lang];
  const stars=Array.from({length:5},(_,i)=>`<span class="progress-star${Math.floor(currentQ/4.2)>=i?' lit':''}">⭐</span>`).join('');
  document.getElementById('rainbowStars').innerHTML=stars;
  const pct=((currentQ+1)/21)*100;
  document.getElementById('rainbowFill').style.width=`${100-pct}%`;
  document.getElementById('qHeaderTitle').textContent=s.qOf.replace('{a}',currentQ+1);
  document.getElementById('btnBack').disabled=currentQ===0;
  document.getElementById('btnBack').textContent=s.btnBack;
  document.getElementById('btnNext').disabled=answers[currentQ]===null;
  document.getElementById('btnNext').textContent=currentQ===20?s.btnSeeResults:s.btnNext;

  if(currentQ===0) {
    document.getElementById('domainTag').textContent=s.ageDomainLabel;
    document.getElementById('qCardWrap').innerHTML=`<h2 class="q-text" style="text-align:center;font-size:22px;padding:8px 0 4px;">${s.ageQuestion}</h2>`;
    document.getElementById('optionsWrap').innerHTML=`<div class="age-options">`+
      s.ageOpts.map((opt,i)=>`<button class="age-opt-btn${answers[0]===i?' selected':''}" onclick="selectAgeOpt(${i})"><span class="age-opt-emoji">${opt.emoji}</span><div class="age-opt-text"><div class="age-opt-label">${opt.label}</div><div class="age-opt-sub">${opt.sub}</div></div></button>`).join('')+`</div>`;
    return;
  }

  const q=QUESTIONS[lang][currentQ-1];
  document.getElementById('domainTag').textContent=q.domain;
  document.getElementById('qCardWrap').innerHTML=`<div class="q-card"><div class="q-visual">${getVisual(q.visual)}</div><div class="q-body"><div class="q-text">${q.text}</div></div></div>`;
  document.getElementById('optionsWrap').innerHTML=q.opts.map((o,i)=>`<button class="opt-btn${answers[currentQ]===i?' selected':''}" onclick="selectOpt(${i})"><div class="opt-radio"></div><span>${o}</span></button>`).join('');
}

function selectAgeOpt(i) { answers[0]=i; document.querySelectorAll('.age-opt-btn').forEach((b,j)=>b.classList.toggle('selected',j===i)); document.getElementById('btnNext').disabled=false; }
function selectOpt(i) { answers[currentQ]=i; document.getElementById('btnNext').disabled=false; document.querySelectorAll('.opt-btn').forEach((b,j)=>b.classList.toggle('selected',j===i)); }

function nextQ() {
  if(answers[currentQ]===null) return;
  if(currentQ===20) { showAnalyzing(); return; }
  currentQ++; renderQuestion();
  const sa=document.querySelector('.q-scroll-area'); if(sa) sa.scrollTop=0;
}

function prevQ() { if(currentQ>0) { currentQ--; renderQuestion(); } }

// ========== ANALYZING ==========
function showAnalyzing() {
  document.getElementById('questionView').style.display='none';
  document.getElementById('analyzingView').style.display='flex';
  const s=S[lang];
  document.getElementById('analyzingTitle').textContent=s.analyzingTitle;
  document.getElementById('analyzingDomains').innerHTML=s.analyzingDomains.map(d=>`<div class="analyze-domain-bar"><span>${d}</span></div>`).join('');
  setTimeout(()=>{ document.getElementById('analyzingView').style.display='none'; finishAssessment(); },3000);
}

function finishAssessment() { assessmentDone=true; computeScores(); buildResultScreen(); switchTab('result'); }

function computeScores() {
  let t=new Array(7).fill(0),c=new Array(7).fill(0);
  QUESTIONS['en'].forEach((q,i)=>{ const ai=i+1; if(answers[ai]!==null){ let w=q.di===0?2:1; t[q.di]+=answers[ai]*w; c[q.di]+=w; } });
  domainScores=t.map((v,i)=>c[i]>0?Math.round((v/(c[i]*3))*100):0);
}

function getLevel() {
  const s=S[lang];
  const avg=Math.round(domainScores.reduce((a,b)=>a+b,0)/domainScores.length);
  if(avg<30) return{...s.level1,sessions:3,mins:20};
  if(avg<60) return{...s.level2,sessions:5,mins:30};
  return{...s.level3,sessions:5,mins:45};
}

// ========== RESULTS (Slim) ==========
function buildResultScreen() {
  const s=S[lang], lv=getLevel();
  const sensory=domainScores[2]>50?s.sensoryHyper:s.sensoryHypo;
  const motor=domainScores[3]>50?s.motorNeeds:s.motorOk;
  const activeDays=lv.sessions===3?[0,2,4]:[0,1,2,3,4];
  const ageLabel=s.ageOpts&&answers[0]!==null?s.ageOpts[answers[0]].label:'';
  const dayChips=s.days.map((d,i)=>`<div class="day-chip${activeDays.includes(i)?' active':''}"><span class="dc-name">${d}</span><span>${activeDays.includes(i)?lv.mins+'m':'—'}</span></div>`).join('');
  const domainBars=domainScores.map((sc,i)=>`<div class="domain-item"><div class="domain-meta"><span>${s.domainNames[i]}</span><span class="domain-score-label">${sc}%</span></div><div class="domain-bar"><div class="domain-fill" style="width:${sc}%;background:${DOMAIN_COLORS[i]}"></div></div></div>`).join('');
  const levelEmoji=lv.sessions===3?'🌱':lv.sessions===5&&lv.mins===30?'🌿':'🌳';
  const wk=lang==='hi'?'सप्ताह':'week', wks=lang==='hi'?'हफ्ते':'weeks';

  document.getElementById('resultContent').innerHTML=`
    <div class="result-header">
      <div class="result-confetti">${levelEmoji}</div>
      <div class="result-level-badge">${s.resultComplete}${ageLabel?' · '+ageLabel:''}</div>
      <div class="result-level-name">${lv.name}</div>
      <div class="result-level-sub">${lv.sub}</div>
    </div>
    <div class="section-card">
      <div class="section-title"><span class="s-icon">🗓️</span>${s.planTitle}</div>
      <div class="plan-row"><div class="plan-dot"></div><span>${s.sessionsLabel}</span><strong style="margin-left:auto">${lv.sessions}x / ${wk}</strong></div>
      <div class="plan-row"><div class="plan-dot"></div><span>${s.durationLabel}</span><strong style="margin-left:auto">${lv.mins} min</strong></div>
      <div class="plan-row"><div class="plan-dot"></div><span>${s.sensoryLabel}</span><strong style="margin-left:auto">${sensory}</strong></div>
      <div class="plan-row"><div class="plan-dot"></div><span>${s.motorLabel}</span><strong style="margin-left:auto">${motor}</strong></div>
      <div class="plan-row"><div class="plan-dot"></div><span>${s.reassessLabel}</span><strong style="margin-left:auto">4 ${wks}</strong></div>
    </div>
    <div class="section-card">
      <div class="section-title"><span class="s-icon">📅</span>${s.week1Title}</div>
      <div class="week-chips">${dayChips}</div>
    </div>
    <div class="section-card">
      <div class="section-title"><span class="s-icon">📊</span>${s.domainScoresTitle}</div>
      ${domainBars}
    </div>
    <div class="section-card pricing-section">
      <div class="section-title"><span class="s-icon">💎</span>${lang==='hi'?'अपना प्लान चुनें':'Choose Your Plan'}</div>
      <div class="pricing-cards">
        <div class="price-card">
          <div class="price-badge free-badge">${lang==='hi'?'मुफ़्त':'FREE'}</div>
          <div class="price-name">${lang==='hi'?'स्टार्टर':'Starter'}</div>
          <div class="price-amount">₹0</div>
          <div class="price-period">${lang==='hi'?'7 दिन मुफ्त ट्रायल':'7-Day Free Trial'}</div>
          <ul class="price-features">
            <li>✅ ${lang==='hi'?'पूरी AI जाँच':'Full AI Assessment'}</li>
            <li>✅ ${lang==='hi'?'बुनियादी व्यायाम':'Basic Exercises'}</li>
            <li>✅ ${lang==='hi'?'पोषण गाइड':'Nutrition Guide'}</li>
            <li>✅ ${lang==='hi'?'प्रगति ट्रैकिंग':'Progress Tracking'}</li>
          </ul>
          <button class="btn-price-select btn-free-trial" onclick="startFreeTrial()">
            ${lang==='hi'?'🚀 मुफ्त ट्रायल शुरू करें':'🚀 Start Free Trial'}
          </button>
        </div>
        <div class="price-card featured-plan">
          <div class="price-popular">${lang==='hi'?'⭐ सबसे लोकप्रिय':'⭐ Most Popular'}</div>
          <div class="price-name">${lang==='hi'?'मासिक प्रो':'Monthly Pro'}</div>
          <div class="price-amount">₹499<span class="price-mo">/${lang==='hi'?'महीना':'mo'}</span></div>
          <div class="price-period">${lang==='hi'?'पूरा थेरेपी प्लान':'Complete Therapy Plan'}</div>
          <ul class="price-features">
            <li>✅ ${lang==='hi'?'सभी मुफ्त सुविधाएं':'Everything in Free'}</li>
            <li>⭐ ${lang==='hi'?'असीमित AI विश्लेषण':'Unlimited AI Analysis'}</li>
            <li>⭐ ${lang==='hi'?'वीडियो व्यायाम':'Video Exercises'}</li>
            <li>⭐ ${lang==='hi'?'विशेषज्ञ सलाह':'Expert Consultation'}</li>
            <li>⭐ ${lang==='hi'?'दैनिक रिमाइंडर':'Daily Reminders'}</li>
          </ul>
          <button class="btn-price-select btn-pro" onclick="startFreeTrial()">
            ${lang==='hi'?'प्रो चुनें':'Choose Pro'}
          </button>
        </div>
        <div class="price-card">
          <div class="price-badge yearly-badge">${lang==='hi'?'40% बचत':'SAVE 40%'}</div>
          <div class="price-name">${lang==='hi'?'वार्षिक':'Yearly'}</div>
          <div class="price-amount">₹299<span class="price-mo">/${lang==='hi'?'महीना':'mo'}</span></div>
          <div class="price-period">${lang==='hi'?'₹3,588/वर्ष बिल':'₹3,588 billed yearly'}</div>
          <ul class="price-features">
            <li>✅ ${lang==='hi'?'सभी प्रो सुविधाएं':'Everything in Pro'}</li>
            <li>💰 ${lang==='hi'?'40% बचत':'40% Savings'}</li>
            <li>🎁 ${lang==='hi'?'प्राथमिकता सहायता':'Priority Support'}</li>
          </ul>
          <button class="btn-price-select btn-yearly" onclick="startFreeTrial()">
            ${lang==='hi'?'वार्षिक चुनें':'Choose Yearly'}
          </button>
        </div>
      </div>
      <div class="price-guarantee">${lang==='hi'?'🔒 30-दिन मनी-बैक गारंटी · कभी भी रद्द करें':'🔒 30-Day Money-Back Guarantee · Cancel Anytime'}</div>
    </div>
    <div style="height:30px"></div>`;

  document.getElementById('resultEmpty').style.display='none';
  document.getElementById('resultContent').style.display='flex';
  document.getElementById('resultContent').style.flexDirection='column';
}

// ========== DASHBOARD ==========
function switchDashTab(tab) {
  currentDashTab=tab;
  document.querySelectorAll('.dash-tab').forEach(b=>b.classList.remove('active'));
  const map={home:'dtHome',exercises:'dtExercises',nutrition:'dtNutrition',progress:'dtProgress',profile:'dtProfile'};
  const el=document.getElementById(map[tab]); if(el) el.classList.add('active');
  buildDashboard();
}

function buildDashboard() {
  const s=S[lang], dc=document.getElementById('dashContent');
  const hour=new Date().getHours();
  const greet=hour<12?(lang==='hi'?'शुभ प्रभात':'Good Morning'):hour<17?(lang==='hi'?'शुभ दोपहर':'Good Afternoon'):(lang==='hi'?'शुभ संध्या':'Good Evening');
  document.getElementById('dashGreeting').textContent=greet+' 👋';
  document.getElementById('dashStreak').textContent=`🔥 ${streak} ${s.dashStreak}`;

  if(currentDashTab==='home') buildDashHome(dc,s);
  else if(currentDashTab==='exercises') buildDashExercises(dc,s);
  else if(currentDashTab==='nutrition') buildDashNutrition(dc,s);
  else if(currentDashTab==='progress') buildDashProgress(dc,s);
  else if(currentDashTab==='profile') buildDashProfile(dc,s);
}

function buildDashHome(dc,s) {
  const ex=EXERCISES[lang].slice(0,3);
  dc.innerHTML=`
    <div class="dash-card">
      <div class="dash-card-title"><span class="icon">📋</span>${lang==='hi'?'आज की दिनचर्या':'Today\'s Routine'}</div>
      ${ex.map(e=>`<div class="today-exercise"><div class="today-ex-icon">${e.icon}</div><div><div class="today-ex-name">${e.name}</div><div class="today-ex-desc">${e.desc}</div><span class="today-ex-tag">${e.tag}</span></div></div>`).join('')}
    </div>
    <div class="dash-card">
      <div class="dash-card-title"><span class="icon">🔥</span>${lang==='hi'?'स्ट्रीक और प्रगति':'Streak & Progress'}</div>
      <div style="text-align:center;padding:10px 0">
        <div style="font-size:48px;font-family:'Baloo 2',cursive;font-weight:800;color:var(--sky-dark)">${streak}</div>
        <div style="font-size:13px;color:var(--text2);font-weight:700">${lang==='hi'?'दिन की स्ट्रीक':'Day Streak'}</div>
      </div>
      <div class="streak-calendar">${Array.from({length:28},(_,i)=>{
        const done=i<streak; const today=i===streak;
        return `<div class="streak-day${done?' done':''}${today?' today':''}">${i+1}</div>`;
      }).join('')}</div>
    </div>
    <div class="dash-card">
      <div class="dash-card-title"><span class="icon">😊</span>${lang==='hi'?'आज का मूड':'Today\'s Mood'}</div>
      <div class="mood-selector">
        ${['😊','🙂','😐','😟','😢'].map((m,i)=>`<button class="mood-btn${parentMood===i?' selected':''}" onclick="setMood(${i})">${m}</button>`).join('')}
      </div>
    </div>`;
}

function buildDashExercises(dc,s) {
  const ex=EXERCISES[lang];
  dc.innerHTML=`
    <div class="exercise-timer-card">
      <div class="timer-label">${lang==='hi'?'व्यायाम टाइमर':'Exercise Timer'}</div>
      <div class="timer-display" id="timerDisplay">${formatTime(timerSeconds)}</div>
      <div class="timer-btns">
        <button class="timer-btn" onclick="resetTimer()">↺</button>
        <button class="timer-btn primary" onclick="toggleTimer()" id="timerToggle">${timerInterval?(lang==='hi'?'रुकें':'Pause'):(lang==='hi'?'शुरू':'Start')}</button>
      </div>
    </div>
    <div class="dash-card">
      <div class="dash-card-title"><span class="icon">🏃</span>${s.exercisesTitle}</div>
      <div class="exercise-list">${ex.map(e=>`<div class="exercise-item"><div class="ex-icon">${e.icon}</div><div><div class="ex-name">${e.name}</div><div class="ex-desc">${e.desc}</div><span class="ex-tag">${e.tag}</span></div></div>`).join('')}</div>
    </div>`;
}

function buildDashNutrition(dc,s) {
  const foods=FOODS[lang];
  dc.innerHTML=`
    <div class="dash-card">
      <div class="dash-card-title"><span class="icon">🥗</span>${s.foodTitle}</div>
      <div class="food-grid">${foods.good.map(f=>`<div class="food-card"><div class="food-emoji">${f.emoji}</div><div class="food-name">${f.name}</div><div class="food-desc">${f.desc}</div><span class="food-tag">${f.tag}</span></div>`).join('')}</div>
    </div>
    <div class="dash-card">
      <div class="dash-card-title"><span class="icon">⚠️</span>${s.foodAvoidTitle}</div>
      <div class="food-avoid">${foods.avoid.map(f=>`<div class="food-avoid-item"><span style="font-size:20px">${f.emoji}</span><div><div style="font-size:12px;font-weight:800;margin-bottom:2px">${f.name}</div><div style="font-size:11px;font-weight:600;color:#888;line-height:1.4">${f.desc}</div></div></div>`).join('')}</div>
      <div class="food-ref">${s.foodRefLabel}</div>
    </div>`;
}

function buildDashProgress(dc,s) {
  const bars=assessmentDone?domainScores.map((sc,i)=>`<div class="domain-item"><div class="domain-meta"><span>${s.domainNames[i]}</span><span class="domain-score-label">${sc}%</span></div><div class="domain-bar"><div class="domain-fill" style="width:${sc}%;background:${DOMAIN_COLORS[i]}"></div></div></div>`).join(''):`<div style="text-align:center;padding:20px;color:var(--text2);font-weight:600">${lang==='hi'?'पहले जाँच पूरी करें':'Complete assessment first'}</div>`;
  const avg=assessmentDone?Math.round(domainScores.reduce((a,b)=>a+b,0)/domainScores.length):0;
  dc.innerHTML=`
    <div class="dash-card">
      <div class="dash-card-title"><span class="icon">📊</span>${s.domainScoresTitle}</div>
      ${bars}
    </div>
    <div class="dash-card">
      <div class="dash-card-title"><span class="icon">📈</span>${lang==='hi'?'सांख्यिकी':'Statistics'}</div>
      <div class="progress-stat"><span class="progress-stat-label">${lang==='hi'?'कुल स्कोर':'Overall Score'}</span><span class="progress-stat-value">${avg}%</span></div>
      <div class="progress-stat"><span class="progress-stat-label">${lang==='hi'?'स्ट्रीक':'Streak'}</span><span class="progress-stat-value">${streak} ${lang==='hi'?'दिन':'days'}</span></div>
      <div class="progress-stat"><span class="progress-stat-label">${lang==='hi'?'पुनः जाँच':'Re-assessment'}</span><span class="progress-stat-value">4 ${lang==='hi'?'हफ्तों में':'weeks'}</span></div>
    </div>`;
}

function buildDashProfile(dc,s) {
  dc.innerHTML=`
    <div class="dash-card" style="text-align:center">
      <div class="profile-avatar">👤</div>
      <div class="profile-name">${lang==='hi'?'अभिभावक':'Parent'}</div>
      <div class="profile-email">${lang==='hi'?'अतिथि उपयोगकर्ता':'Guest User'}</div>
    </div>
    <div class="dash-card">
      <div class="dash-card-title"><span class="icon">📝</span>${lang==='hi'?'माता-पिता नोट्स':'Parent Notes'}</div>
      <textarea class="parent-note-input" placeholder="${lang==='hi'?'आज बच्चे के बारे में कुछ लिखें...':'Write something about your child today...'}" id="parentNote"></textarea>
    </div>
    <div class="dash-card">
      <div class="dash-card-title"><span class="icon">💰</span>${lang==='hi'?'सदस्यता प्लान':'Subscription Plans'}</div>
      <div class="mini-price-card"><div class="mini-price-name">${lang==='hi'?'स्टार्टर':'Starter'}</div><div class="mini-price-amount">₹0</div><div class="mini-price-features">${lang==='hi'?'7 दिन मुफ्त ट्रायल · बुनियादी जाँच':'7-Day Free Trial · Basic Assessment'}</div></div>
      <div class="mini-price-card featured"><div class="mini-price-name">${lang==='hi'?'मासिक':'Monthly'} ⭐</div><div class="mini-price-amount">₹499<span style="font-size:14px;color:var(--text2)">/${lang==='hi'?'महीना':'mo'}</span></div><div class="mini-price-features">${lang==='hi'?'पूरी जाँच · असीमित व्यायाम · प्रगति ट्रैकिंग':'Full Assessment · Unlimited Exercises · Progress Tracking'}</div></div>
      <div class="mini-price-card"><div class="mini-price-name">${lang==='hi'?'वार्षिक':'Yearly'}</div><div class="mini-price-amount">₹299<span style="font-size:14px;color:var(--text2)">/${lang==='hi'?'महीना':'mo'}</span></div><div class="mini-price-features">${lang==='hi'?'सभी सुविधाएं · 40% बचत':'All Features · Save 40%'}</div></div>
    </div>
    <div class="profile-menu-item" onclick="switchTab('assess')"><span class="profile-menu-icon">🔄</span><span class="profile-menu-text">${lang==='hi'?'पुनः जाँच':'Re-take Assessment'}</span><span class="profile-menu-chevron">›</span></div>
    <div class="profile-menu-item"><span class="profile-menu-icon">⚙️</span><span class="profile-menu-text">${lang==='hi'?'सेटिंग्स':'Settings'}</span><span class="profile-menu-chevron">›</span></div>
    <button class="btn-logout" onclick="handleLogout()">${lang==='hi'?'लॉग आउट':'Log Out'}</button>`;
}

// ========== HELPERS ==========
function setMood(i) { parentMood=i; document.querySelectorAll('.mood-btn').forEach((b,j)=>b.classList.toggle('selected',j===i)); }

function formatTime(sec) { const m=Math.floor(sec/60), s=sec%60; return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`; }

function toggleTimer() {
  if(timerInterval) { clearInterval(timerInterval); timerInterval=null; }
  else { timerInterval=setInterval(()=>{ timerSeconds++; const d=document.getElementById('timerDisplay'); if(d) d.textContent=formatTime(timerSeconds); },1000); }
  const tb=document.getElementById('timerToggle');
  if(tb) tb.textContent=timerInterval?(lang==='hi'?'रुकें':'Pause'):(lang==='hi'?'शुरू':'Start');
}

function resetTimer() { clearInterval(timerInterval); timerInterval=null; timerSeconds=0; const d=document.getElementById('timerDisplay'); if(d) d.textContent='00:00'; const tb=document.getElementById('timerToggle'); if(tb) tb.textContent=lang==='hi'?'शुरू':'Start'; }

function handleLogout() { currentScreen='login'; document.getElementById('bottomNav').style.display='none'; switchTab('login'); }

function startFreeTrial() { switchTab('dashboard'); }

// ========== INIT ==========
document.getElementById('resultEmpty').style.display='flex';
document.getElementById('resultContent').style.display='none';
applyStrings();
