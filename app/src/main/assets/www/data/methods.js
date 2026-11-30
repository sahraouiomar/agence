// Learner profile, placement test extras and achievements.

window.GOALS = [
  ["travel", "✈️", "السفر والسياحة"],
  ["work", "💼", "العمل والمسار المهني"],
  ["study", "🎓", "الدراسة في الخارج"],
  ["exam", "📝", "امتحان (IELTS / TOEFL / BAC)"],
  ["daily", "🏠", "الحياة اليومية والتواصل"],
  ["fun", "🎬", "الأفلام والأغاني والإنترنت"]
];

window.INTERESTS = [
  ["sport", "⚽", "الرياضة", "sport and football"],
  ["food", "🍲", "الطبخ والأكل", "cooking and food"],
  ["tech", "💻", "التكنولوجيا", "technology and phones"],
  ["history", "🏛️", "التاريخ والثقافة", "history and culture"],
  ["travel", "🧳", "السفر", "travel"],
  ["business", "📈", "الأعمال والمال", "business and money"],
  ["health", "🩺", "الصحة والرياضة البدنية", "health and fitness"],
  ["stories", "📖", "القصص والكتب", "stories and books"],
  ["music", "🎵", "الموسيقى والأفلام", "music and films"],
  ["family", "👨‍👩‍👧", "العائلة والأطفال", "family and children"]
];

// How the learner prefers to learn: gives more weight to these exercises in the smart daily session.
window.STYLES = [
  ["listen", "🎧", "بالاستماع"],
  ["read", "📖", "بالقراءة"],
  ["speak", "🗣️", "بالكلام"],
  ["write", "✍️", "بالكتابة"],
  ["mix", "🔀", "مزيج متوازن"]
];

// Placement test: grammar questions for levels B1 and B2 (A1/A2 come from the grammar lessons).
// [sentence with ___, options, answer index, level]
window.PLACEMENT_EXTRA = [
  ["I have lived in Tunis ___ 2015.", ["since", "for", "from"], 0, "B1"],
  ["If it rains tomorrow, we ___ at home.", ["stay", "will stay", "would stay"], 1, "B1"],
  ["This bridge ___ in 1990.", ["built", "was built", "has built"], 1, "B1"],
  ["She asked me where I ___.", ["live", "lived", "am living"], 1, "B1"],
  ["Have you ever ___ to London?", ["went", "gone", "been"], 2, "B1"],
  ["If I ___ more time, I would learn Japanese.", ["have", "had", "will have"], 1, "B2"],
  ["The man ___ car was stolen called the police.", ["who", "whose", "which"], 1, "B2"],
  ["By the time we arrived, the film ___.", ["started", "has started", "had started"], 2, "B2"],
  ["I wish I ___ harder at school.", ["studied", "had studied", "have studied"], 1, "B2"],
  ["He denied ___ the money.", ["to take", "taking", "take"], 1, "B2"]
];

// Achievements. The condition for each one is checked in app.js (BADGE_CHECKS).
window.BADGES = [
  ["first_step", "🌱", "الخطوة الأولى", "أكملت أول نشاط"],
  ["profile", "🧭", "أعرف نفسي", "أكملت ملفّك واختبار المستوى"],
  ["streak3", "🔥", "3 أيام متتالية", "درست 3 أيام متتالية"],
  ["streak7", "🔥", "أسبوع كامل", "درست 7 أيام متتالية"],
  ["streak30", "🏆", "شهر من الالتزام", "درست 30 يومًا متتاليًا"],
  ["words25", "🧠", "25 كلمة", "حفظت 25 كلمة في المراجعة"],
  ["words100", "🧠", "100 كلمة", "حفظت 100 كلمة في المراجعة"],
  ["sentences10", "💬", "صيّاد الجمل", "حفظت 10 جمل"],
  ["day10", "📅", "10 أيام من البرنامج", "أكملت 10 أيام من برنامج 30 يومًا"],
  ["day30", "🎓", "البرنامج كاملًا", "أكملت برنامج 30 يومًا"],
  ["dialogue1", "🤝", "أول حوار", "أكملت أول حوار مع الروبوت"],
  ["dialogues5", "🗣️", "متحدّث", "أكملت 5 حوارات مختلفة"],
  ["pron90", "🎤", "نطق ممتاز", "حصلت على 90% أو أكثر في النطق"],
  ["smart5", "⚡", "مواظب", "أكملت 5 جلسات ذكية"],
  ["book1", "📚", "قارئ", "أضفت كتابك الأول"],
  ["hours10", "⏳", "10 ساعات", "درست 10 ساعات في المجموع"]
];
