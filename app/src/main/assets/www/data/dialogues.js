// Guided dialogues (offline chatbot). Each turn: bot line [en, ar], what the learner may answer, and suggested replies.
// kw: the answer must contain one of these words (omit = any answer is accepted)
// slot: remember the matched word (or the learner's answer) and reuse it as {slot} in later bot lines
// ifNo: number of following turns to skip when the learner answers "no"
window.DIALOGUES = [
  {
    id: "cafe", emoji: "☕", level: "A1", title: "At the Café", titleAr: "في المقهى", partner: "Waiter", partnerAr: "النادل",
    goal: "اطلب مشروبًا وشيئًا تأكله، ثم اسأل عن الثمن وادفع.",
    turns: [
      { bot: ["Good morning! Welcome to Café Sidi Bou. What would you like to drink?", "صباح الخير! مرحبًا بك في مقهى سيدي بو. ماذا تريد أن تشرب؟"],
        kw: ["coffee", "tea", "juice", "water", "cappuccino", "espresso", "milk", "lemonade", "cola", "chocolate"], slot: "drink",
        hints: [["I'd like a coffee, please.", "أريد قهوة من فضلك."], ["Can I have a mint tea, please?", "هل يمكنني الحصول على شاي بالنعناع من فضلك؟"], ["An orange juice, please.", "عصير برتقال من فضلك."]] },
      { bot: ["One {drink}, perfect. Would you like something to eat?", "حسنًا. هل تريد شيئًا تأكله؟"], yesno: true, ifNo: 1,
        hints: [["Yes, please. What do you have?", "نعم من فضلك. ماذا لديكم؟"], ["No, thank you.", "لا، شكرًا."]] },
      { bot: ["We have croissants, cake and bambalouni. What would you like?", "لدينا كرواسون وكعك وبمبالوني. ماذا تريد؟"],
        kw: ["croissant", "croissants", "cake", "bambalouni", "sandwich", "one"], slot: "food",
        hints: [["A croissant, please.", "كرواسون من فضلك."], ["I'll take a bambalouni.", "سآخذ بمبالوني."]] },
      { bot: ["Here you are. Enjoy! Anything else?", "تفضّل. بالهناء! هل تريد شيئًا آخر؟"], yesno: true,
        hints: [["No, that's all, thank you.", "لا، هذا كل شيء، شكرًا."], ["Can I have a glass of water, please?", "هل يمكنني الحصول على كأس ماء من فضلك؟"]] },
      { bot: ["Of course. Tell me when you want to pay.", "بالطبع. أخبرني عندما تريد الدفع."],
        kw: ["bill", "pay", "much", "cost", "check"],
        hints: [["Can I have the bill, please?", "هل يمكنني الحصول على الفاتورة من فضلك؟"], ["How much is it?", "كم الثمن؟"]] },
      { bot: ["That's seven dinars, please.", "المجموع سبعة دنانير من فضلك."],
        kw: ["here", "card", "cash", "thank", "thanks", "keep"],
        hints: [["Here you are. Keep the change.", "تفضّل. احتفظ بالباقي."], ["Can I pay by card?", "هل يمكنني الدفع بالبطاقة؟"]] }
    ],
    end: ["Thank you very much! Have a nice day!", "شكرًا جزيلًا! يومًا سعيدًا!"]
  },
  {
    id: "meet", emoji: "🤝", level: "A1", title: "Meeting Someone New", titleAr: "التعرّف على شخص جديد", partner: "Emma", partnerAr: "إيما",
    goal: "قدّم نفسك: اسمك، من أين أنت، عملك، وما تحبّ فعله.",
    turns: [
      { bot: ["Hi! I'm Emma. What's your name?", "مرحبًا! أنا إيما. ما اسمك؟"], slot: "name", any: true,
        hints: [["My name is Omar.", "اسمي عمر."], ["I'm Salma. Nice to meet you.", "أنا سلمى. تشرّفت بمعرفتك."]] },
      { bot: ["Nice to meet you, {name}! Where are you from?", "تشرّفت بمعرفتك! من أين أنت؟"],
        kw: ["tunisia", "tunis", "sfax", "sousse", "from", "bizerte", "kairouan", "nabeul", "djerba", "monastir", "gabes"],
        hints: [["I'm from Tunisia.", "أنا من تونس."], ["I'm from Sfax, in the south of Tunisia.", "أنا من صفاقس، في جنوب تونس."]] },
      { bot: ["Oh, I'd love to visit Tunisia! What do you do?", "أودّ كثيرًا زيارة تونس! ماذا تعمل؟"], any: true,
        hints: [["I'm a student at the university.", "أنا طالب في الجامعة."], ["I work in a bank.", "أعمل في بنك."], ["I'm a teacher.", "أنا معلّم."]] },
      { bot: ["That sounds interesting. What do you like doing in your free time?", "هذا مثير للاهتمام. ماذا تحبّ أن تفعل في وقت فراغك؟"], any: true,
        hints: [["I like playing football.", "أحبّ لعب كرة القدم."], ["I love reading and watching films.", "أحبّ القراءة ومشاهدة الأفلام."]] },
      { bot: ["Me too! Why are you learning English?", "وأنا أيضًا! لماذا تتعلّم الإنجليزية؟"], any: true,
        hints: [["Because I want to travel.", "لأنني أريد أن أسافر."], ["I need English for my job.", "أحتاج الإنجليزية لعملي."]] }
    ],
    end: ["Great! Your English is good. It was nice talking to you. See you soon!", "رائع! إنجليزيتك جيّدة. سعدت بالحديث معك. أراك قريبًا!"]
  },
  {
    id: "clothes", emoji: "👕", level: "A1", title: "Buying Clothes", titleAr: "شراء ملابس", partner: "Shop assistant", partnerAr: "البائع",
    goal: "اشترِ قطعة ملابس: اذكر ما تريده، اللون، المقاس، واسأل عن الثمن.",
    turns: [
      { bot: ["Hello! Can I help you?", "مرحبًا! هل يمكنني مساعدتك؟"],
        kw: ["shirt", "t-shirt", "jacket", "dress", "shoes", "trousers", "jeans", "coat", "skirt", "looking", "want", "need"], slot: "item",
        hints: [["Yes, I'm looking for a shirt.", "نعم، أبحث عن قميص."], ["I need a jacket for winter.", "أحتاج سترة للشتاء."]] },
      { bot: ["What colour would you like?", "أيّ لون تريد؟"],
        kw: ["white", "black", "blue", "red", "green", "grey", "gray", "brown", "yellow", "pink"], slot: "colour",
        hints: [["Blue, please.", "أزرق من فضلك."], ["Do you have it in black?", "هل لديكم باللون الأسود؟"]] },
      { bot: ["And what size are you?", "وما مقاسك؟"],
        kw: ["small", "medium", "large", "s", "m", "l", "xl", "size"],
        hints: [["Medium, I think.", "متوسّط، على ما أظن."], ["Large, please.", "كبير من فضلك."]] },
      { bot: ["Here is a {colour} one in your size. Would you like to try it on?", "إليك واحدًا بهذا اللون وبمقاسك. هل تريد أن تجرّبه؟"], yesno: true,
        hints: [["Yes, please. Where is the fitting room?", "نعم من فضلك. أين غرفة القياس؟"], ["No, it's OK. How much is it?", "لا، لا بأس. بكم هو؟"]] },
      { bot: ["It's forty-five dinars.", "ثمنه خمسة وأربعون دينارًا."],
        kw: ["take", "buy", "expensive", "discount", "cheaper", "ok", "okay", "fine", "card", "pay"],
        hints: [["OK, I'll take it.", "حسنًا، سآخذه."], ["That's a bit expensive. Is there a discount?", "هذا غالٍ قليلًا. هل يوجد تخفيض؟"]] }
    ],
    end: ["Thank you for your purchase. Have a nice day!", "شكرًا لشرائك. يومًا سعيدًا!"]
  },
  {
    id: "directions", emoji: "🗺️", level: "A2", title: "Asking for Directions", titleAr: "السؤال عن الطريق", partner: "Passer-by", partnerAr: "أحد المارّة",
    goal: "أنت تائه في لندن. اسأل عن طريق المحطة وتأكّد أنك فهمت.",
    turns: [
      { bot: ["You look lost. Can I help you?", "تبدو تائهًا. هل يمكنني مساعدتك؟"],
        kw: ["station", "where", "find", "way", "looking", "how"],
        hints: [["Yes, please. Where is the train station?", "نعم من فضلك. أين محطة القطار؟"], ["How can I get to the station?", "كيف أصل إلى المحطة؟"]] },
      { bot: ["Go straight on, then take the second street on the left.", "امشِ مباشرةً، ثم خذ الشارع الثاني على اليسار."],
        kw: ["far", "repeat", "again", "slowly", "left", "second", "walk", "minutes", "long"],
        hints: [["Is it far from here?", "هل هي بعيدة من هنا؟"], ["Sorry, can you repeat that, please?", "عذرًا، هل يمكنك أن تعيد ذلك من فضلك؟"]] },
      { bot: ["No, it's about ten minutes on foot. You'll see it on your right.", "لا، حوالي عشر دقائق مشيًا. ستراها على يمينك."],
        kw: ["bus", "taxi", "metro", "underground", "walk", "thank", "thanks", "ok", "okay"],
        hints: [["Can I take a bus?", "هل يمكنني أخذ حافلة؟"], ["Thank you so much!", "شكرًا جزيلًا!"]] },
      { bot: ["You can take bus number 12, but walking is faster. Anything else?", "يمكنك أخذ الحافلة رقم 12، لكن المشي أسرع. شيء آخر؟"], yesno: true,
        hints: [["No, that's all. Thank you for your help.", "لا، هذا كل شيء. شكرًا على مساعدتك."], ["Is there a pharmacy near here?", "هل توجد صيدلية قريبة من هنا؟"]] }
    ],
    end: ["You're welcome. Have a good trip!", "عفوًا. رحلة سعيدة!"]
  },
  {
    id: "hotel", emoji: "🏨", level: "A2", title: "Checking In at a Hotel", titleAr: "الوصول إلى الفندق", partner: "Receptionist", partnerAr: "موظّف الاستقبال",
    goal: "سجّل وصولك في الفندق: قدّم اسمك، عدد الليالي، واسأل عن الإفطار والواي فاي.",
    turns: [
      { bot: ["Good evening, welcome to the Sea View Hotel. Do you have a reservation?", "مساء الخير، مرحبًا بك في فندق سي فيو. هل لديك حجز؟"], yesno: true,
        hints: [["Yes, I have a reservation under the name Ben Salah.", "نعم، لديّ حجز باسم بن صالح."], ["No, do you have a room for tonight?", "لا، هل لديكم غرفة لهذه الليلة؟"]] },
      { bot: ["Perfect. How many nights are you staying?", "ممتاز. كم ليلة ستبقى؟"],
        kw: ["one", "two", "three", "four", "five", "six", "seven", "night", "nights", "week", "1", "2", "3", "4", "5", "6", "7"],
        hints: [["Three nights, please.", "ثلاث ليالٍ من فضلك."], ["Just one night.", "ليلة واحدة فقط."]] },
      { bot: ["Can I see your passport, please?", "هل يمكنني رؤية جواز سفرك من فضلك؟"],
        kw: ["here", "sure", "course", "yes", "passport"],
        hints: [["Sure, here you are.", "بالتأكيد، تفضّل."], ["Of course. Here is my passport.", "بالطبع. هذا جواز سفري."]] },
      { bot: ["Thank you. Your room is 305, on the third floor. Do you have any questions?", "شكرًا. غرفتك رقم 305 في الطابق الثالث. هل لديك أيّ أسئلة؟"],
        kw: ["breakfast", "wifi", "wi-fi", "internet", "password", "check-out", "checkout", "time", "pool", "no"],
        hints: [["What time is breakfast?", "في أيّ ساعة الإفطار؟"], ["Is there free Wi-Fi?", "هل يوجد واي فاي مجاني؟"]] },
      { bot: ["Breakfast is from seven to ten, and the Wi-Fi is free. The password is on your key card. Anything else?", "الإفطار من السابعة إلى العاشرة، والواي فاي مجاني. كلمة السرّ على بطاقة المفتاح. شيء آخر؟"], yesno: true,
        hints: [["No, thank you. Have a good evening.", "لا، شكرًا. أمسية سعيدة."], ["What time is check-out?", "في أيّ ساعة المغادرة؟"]] }
    ],
    end: ["Enjoy your stay!", "إقامة ممتعة!"]
  },
  {
    id: "doctor", emoji: "🩺", level: "A2", title: "At the Doctor's", titleAr: "عند الطبيب", partner: "Doctor", partnerAr: "الطبيب",
    goal: "صف حالتك الصحية للطبيب: ما الذي يؤلمك، منذ متى، وما الأعراض.",
    turns: [
      { bot: ["Good morning. What seems to be the problem?", "صباح الخير. ما المشكلة؟"],
        kw: ["headache", "pain", "hurt", "hurts", "sick", "fever", "cough", "cold", "throat", "stomach", "back", "tired", "flu", "ache"],
        hints: [["I have a headache and a sore throat.", "عندي صداع وألم في الحلق."], ["My stomach hurts.", "بطني يؤلمني."]] },
      { bot: ["I see. How long have you felt like this?", "فهمت. منذ متى تشعر بهذا؟"],
        kw: ["since", "days", "day", "yesterday", "week", "morning", "for", "two", "three", "hours"],
        hints: [["Since yesterday.", "منذ الأمس."], ["For three days.", "منذ ثلاثة أيام."]] },
      { bot: ["Do you have a fever?", "هل عندك حمّى؟"], yesno: true,
        hints: [["Yes, a little.", "نعم، قليلًا."], ["No, I don't think so.", "لا، لا أظن ذلك."]] },
      { bot: ["Are you taking any medicine at the moment?", "هل تتناول أيّ دواء حاليًا؟"], yesno: true,
        hints: [["No, nothing.", "لا، لا شيء."], ["Yes, I took some paracetamol.", "نعم، أخذت بعض الباراسيتامول."]] },
      { bot: ["It's probably the flu. Take this medicine three times a day and rest. Any questions?", "على الأرجح إنها نزلة برد. خذ هذا الدواء ثلاث مرات يوميًا واسترح. أيّ أسئلة؟"],
        kw: ["work", "food", "eat", "meal", "before", "after", "how", "can", "no", "thank", "thanks"],
        hints: [["Can I go to work tomorrow?", "هل يمكنني الذهاب إلى العمل غدًا؟"], ["Should I take it before or after meals?", "هل آخذه قبل الأكل أم بعده؟"]] }
    ],
    end: ["Rest for two days and drink a lot of water. Get well soon!", "استرح يومين واشرب الكثير من الماء. شفاك الله!"]
  },
  {
    id: "restaurant", emoji: "📞", level: "A2", title: "Booking a Table", titleAr: "حجز طاولة بالهاتف", partner: "Restaurant", partnerAr: "المطعم",
    goal: "احجز طاولة بالهاتف: اليوم، الساعة، عدد الأشخاص، واسمك.",
    turns: [
      { bot: ["Good afternoon, La Marsa Fish Restaurant. How can I help you?", "مساء الخير، مطعم المرسى للأسماك. كيف يمكنني مساعدتك؟"],
        kw: ["book", "table", "reservation", "reserve"],
        hints: [["I'd like to book a table, please.", "أودّ حجز طاولة من فضلك."], ["Can I reserve a table for tonight?", "هل يمكنني حجز طاولة لهذه الليلة؟"]] },
      { bot: ["Of course. For which day?", "بالطبع. لأيّ يوم؟"],
        kw: ["today", "tonight", "tomorrow", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], slot: "day",
        hints: [["For Saturday, please.", "ليوم السبت من فضلك."], ["For tonight.", "لهذه الليلة."]] },
      { bot: ["And for how many people?", "ولكم شخصًا؟"],
        kw: ["one", "two", "three", "four", "five", "six", "seven", "eight", "people", "persons", "us", "2", "3", "4", "5", "6"],
        hints: [["For four people.", "لأربعة أشخاص."], ["Just two of us.", "نحن اثنان فقط."]] },
      { bot: ["What time would you like?", "في أيّ ساعة تريد؟"],
        kw: ["o'clock", "at", "eight", "seven", "nine", "half", "pm", "evening", "8", "7", "9", "thirty"],
        hints: [["At eight o'clock, please.", "على الساعة الثامنة من فضلك."], ["At half past seven.", "على السابعة والنصف."]] },
      { bot: ["Perfect, a table for {day}. Can I have your name, please?", "ممتاز. هل يمكنني أن آخذ اسمك من فضلك؟"], any: true, slot: "name",
        hints: [["Yes, it's Trabelsi. T-R-A-B-E-L-S-I.", "نعم، الطرابلسي. ت-ر-ا-ب-ل-س-ي."], ["My name is Yassine Ben Ali.", "اسمي ياسين بن علي."]] }
    ],
    end: ["Thank you. Your table is booked. See you soon!", "شكرًا. تمّ حجز طاولتك. نراك قريبًا!"]
  },
  {
    id: "interview", emoji: "💼", level: "B1", title: "A Job Interview", titleAr: "مقابلة عمل", partner: "Manager", partnerAr: "المدير",
    goal: "أجب عن أسئلة مقابلة العمل: قدّم نفسك، خبرتك، نقاط قوّتك، ولماذا تريد الوظيفة.",
    turns: [
      { bot: ["Good morning, please have a seat. Could you tell me a little about yourself?", "صباح الخير، تفضّل بالجلوس. هل يمكنك أن تحدّثني قليلًا عن نفسك؟"], any: true,
        hints: [["I'm 26 and I have a degree in computer science.", "عمري 26 سنة ولديّ شهادة في الإعلامية."], ["My name is Leila. I studied marketing in Tunis.", "اسمي ليلى. درست التسويق في تونس."]] },
      { bot: ["What experience do you have?", "ما هي خبرتك؟"], any: true,
        hints: [["I have worked as a developer for three years.", "عملت مطوّرًا لمدة ثلاث سنوات."], ["I did an internship in a bank last year.", "قمت بتربّص في بنك السنة الماضية."]] },
      { bot: ["What are your main strengths?", "ما هي أهمّ نقاط قوّتك؟"], any: true,
        hints: [["I'm hard-working and I learn quickly.", "أنا مجتهد وأتعلّم بسرعة."], ["I'm good at working in a team.", "أنا جيّد في العمل ضمن فريق."]] },
      { bot: ["And what is one of your weaknesses?", "وما هي إحدى نقاط ضعفك؟"], any: true,
        hints: [["Sometimes I'm too much of a perfectionist.", "أحيانًا أكون مثاليًا أكثر من اللازم."], ["My English is not perfect, but I'm improving every day.", "إنجليزيتي ليست مثالية، لكنني أتحسّن كل يوم."]] },
      { bot: ["Why do you want to work with us?", "لماذا تريد العمل معنا؟"], any: true,
        hints: [["Because your company is international and I want to grow.", "لأن شركتكم دولية وأريد أن أتطوّر."], ["I like your products and I want to learn new skills.", "تعجبني منتجاتكم وأريد أن أتعلّم مهارات جديدة."]] },
      { bot: ["Do you have any questions for me?", "هل لديك أيّ أسئلة لي؟"], any: true,
        hints: [["Yes. What does a typical day look like?", "نعم. كيف يبدو يوم عمل عادي؟"], ["When will I hear from you?", "متى سأعرف الردّ؟"]] }
    ],
    end: ["Thank you for coming. We will contact you next week. Good luck!", "شكرًا على حضورك. سنتّصل بك الأسبوع القادم. بالتوفيق!"]
  }
];

// Common mistakes of Arabic/French speakers, checked on every learner message (offline correction).
// [regex, replacement, Arabic explanation]
window.GRAMMAR_RULES = [
  [/(?<!\b(?:am|is|are|was|were|be|been|being|let|make|makes|made|help|see|saw)\s)\b(i|you|we|they|he|she|it) (student|teacher|engineer|doctor|nurse|tired|happy|sad|hungry|thirsty|ready|fine|ok|okay|sick|from|at home|here|late)\b/i, (m, a, b) => `${a} ${/^(he|she|it)$/i.test(a) ? 'is' : /^i$/i.test(a) ? 'am' : 'are'} ${/^(student|teacher|engineer|doctor|nurse)$/i.test(b) ? 'a ' : ''}${b}`, "لا تنسَ فعل be (am / is / are). في العربية نحذفه، لكن في الإنجليزية هو ضروري."],
  [/\b(i|you|we|they|he|she) (am|is|are) (student|teacher|engineer|doctor|nurse|developer|manager|driver)\b/i, (m, a, b, c) => `${a} ${b} a ${c}`, "المهن تحتاج a / an: I am a student."],
  [/\bi have (\d+|twenty|thirty|forty|fifty) years?( old)?/i, (m, n) => `I am ${n} years old`, "العمر بفعل be وليس have: I am 25 years old."],
  [/(?<!\b(?:does|did|can|could|will|would|should|must|may|might|let|make|makes|made|help|helps|to|doesn't|didn't|won't|can't|cannot|shall)\s)\b(he|she|it) (have|go|like|work|live|want|need|play|study|speak|know)\b/i, (m, a, v) => `${a} ${v === 'have' ? 'has' : /(o|sh|ch|ss|x)$/i.test(v) ? v + 'es' : v + 's'}`, "مع he / she / it نضيف s للفعل في المضارع البسيط."],
  [/\b(he|she|it) (don't)\b/i, (m, a) => `${a} doesn't`, "مع he / she / it نستعمل doesn't."],
  [/\bi am agree\b/i, () => "I agree", "agree فعل: نقول I agree وليس I am agree."],
  [/\bdo you can\b/i, () => "can you", "السؤال بـ can لا يحتاج do: Can you ...?"],
  [/\bdidn'?t (went|saw|ate|bought|came|took|made|had|did)\b/i, (m, v) => `didn't ${({ went: 'go', saw: 'see', ate: 'eat', bought: 'buy', came: 'come', took: 'take', made: 'make', had: 'have', did: 'do' })[v.toLowerCase()]}`, "بعد didn't يأتي الفعل الأصلي."],
  [/\bmore (better|bigger|smaller|easier|cheaper|faster)\b/i, (m, a) => a, "لا نجمع more مع er."],
  [/\bpeoples\b/i, () => "people", "people جمع أصلًا، بدون s."],
  [/\binformations\b/i, () => "information", "information لا تُجمع."],
  [/\bhow much (it|this|that) cost\b/i, (m, a) => `how much does ${a} cost`, "السؤال يحتاج does: How much does it cost?"],
  [/\bi want (that )?you (help|come|tell)\b/i, (m, t, v) => `I want you to ${v}`, "نقول I want you to + فعل."],
  [/\bi am (go|work|study|live|play)\b/i, (m, v) => `I ${v}`, "إمّا I go (عادة) أو I am going (الآن)، لا I am go."],
  [/\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i, (m, d) => `on ${d}`, "مع الأيام نستعمل on."]
];
