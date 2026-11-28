// A1.2 Batch 3. Examples only use words from A1.1 and A1.2 batches 1-3, plus names, digits and obvious look-alikes (parken, Willkommen, Mai).
A1.batches["a1-2-b3"] = {
  lead: "30 words built around the five modal verbs: can, must, want, may and should. Plus the classroom words for your German course. Builds on A1.1: \"Kann ich mit Karte zahlen?\" from batch 3 is now officially yours.",
  groups: [
    { id: "modal", t: "The modal verbs", s: "Two rules for all five. The vowel changes for ich, du, er/sie (können: ich kann). The second verb goes to the very end: Ich kann gut schwimmen." },
    { id: "pron", t: "Who? Me, you, one", s: "mir / dir after helfen and with Wie geht es ...? mich / dich after most other verbs. man is \"you\" or \"people\" in general." },
    { id: "rule", t: "Rules and signs", s: "Regel is die, Schild is das. You'll see verboten on half the signs in Germany." },
    { id: "learn", t: "In the German course", s: "Prüfung is die, like every -ung word. wiederholen (repeat) does not split." },
    { id: "talk", t: "Asking why, and other useful words", s: "denn joins two normal sentences: Ich lerne Deutsch, denn ich wohne in Berlin. The word order doesn't change." }
  ],
  words: [
    { g: "modal", w: "können", ty: "modal verb", m: "Can, to be able to.", f: "ich <b>kann</b>, du <b>kannst</b>, er/sie <b>kann</b>", de: "*Kannst* du schwimmen?", en: "Can you swim?" },
    { g: "modal", w: "müssen", ty: "modal verb", m: "Must, to have to.", f: "ich <b>muss</b>, du <b>musst</b>, er/sie <b>muss</b>", de: "Ich *muss* arbeiten.", en: "I have to work.", tip: "Nicht müssen = don't have to: Du musst nicht kommen. (You don't need to come.)" },
    { g: "modal", w: "wollen", ty: "modal verb", m: "To want to.", f: "ich <b>will</b>, du <b>willst</b>, er/sie <b>will</b>", de: "Ich *will* Deutsch lernen.", en: "I want to learn German.", tip: "Ich will is direct. For asking politely, use möchte (batch 5)." },
    { g: "modal", w: "dürfen", ty: "modal verb", m: "May, to be allowed to.", f: "ich <b>darf</b>, du <b>darfst</b>, er/sie <b>darf</b>", de: "*Darf* ich hier parken?", en: "May I park here?", tip: "Darf ich? alone = May I? Very handy for a free seat or a photo." },
    { g: "modal", w: "sollen", ty: "modal verb", m: "Should, to be supposed to.", f: "ich <b>soll</b>, du <b>sollst</b>, er/sie <b>soll</b>", de: "*Soll* ich helfen?", en: "Shall I help?" },
    { g: "pron", w: "man", ty: "pronoun", m: "One, you, people in general. Takes the er/sie form of the verb.", de: "Hier darf *man* nicht parken.", en: "You can't park here." },
    { g: "pron", w: "mir / dir", v: ["mir", "dir"], ty: "pronouns", m: "(To) me / (to) you.", de: "Kannst du *mir* helfen?", en: "Can you help me?", tip: "Wie geht es dir? = How are you? (literally: how goes it to you?)" },
    { g: "pron", w: "mich / dich", v: ["mich", "dich"], ty: "pronouns", m: "Me / you.", de: "Verstehst du *mich*?", en: "Do you understand me?" },
    { g: "rule", w: "verboten", ty: "adjective", m: "Forbidden, not allowed.", de: "Parken *verboten*!", en: "No parking!" },
    { g: "rule", w: "erlaubt", ty: "adjective", m: "Allowed.", de: "Ist das *erlaubt*?", en: "Is that allowed?" },
    { g: "rule", w: "Regel", a: "die", pl: "die Regeln", ty: "noun", m: "Rule.", de: "Das ist die *Regel*.", en: "That's the rule.", sc: "The <b>Queen</b> makes a new rule every hour. Rule 4,817: nobody may sit higher than her. Everyone now sits on the floor, and she stands on a ladder." },
    { g: "rule", w: "Schild", a: "das", pl: "die Schilder", ty: "noun", m: "Sign.", de: "Siehst du das *Schild*?", en: "Can you see the sign?", sc: "The <b>Big Fat Baby</b> crawls up to a No Parking sign and parks itself right under it. It gets a ticket. It eats the ticket." },
    { g: "learn", w: "Kurs", a: "der", pl: "die Kurse", ty: "noun", m: "Course, class.", de: "Mein Deutsch*kurs* ist am Abend.", en: "My German course is in the evening.", sc: "On the first day of his German course, the teacher says der, die, das. The <b>Superhero</b> panics and flies straight out of the window." },
    { g: "learn", w: "Prüfung", a: "die", pl: "die Prüfungen", ty: "noun", m: "Exam, test.", de: "Die *Prüfung* ist schwer.", en: "The exam is difficult.", tip: "The official A1 exam is the Goethe-Zertifikat A1: Start Deutsch 1.", sc: "The <b>Queen</b> takes an exam and marks it herself. She gives herself 110 percent and a gold star the size of a plate." },
    { g: "learn", w: "Hausaufgabe", a: "die", pl: "die Hausaufgaben", ty: "noun", m: "Homework. Usually used in the plural.", de: "Ich mache die *Hausaufgaben*.", en: "I'm doing my homework.", sc: "The <b>Queen</b> makes her guards do her homework. All ten of them get different marks, and she blames the teacher." },
    { g: "learn", w: "üben", ty: "verb", m: "To practise.", f: "ich <b>übe</b>, du <b>übst</b>, er/sie <b>übt</b>", de: "Ich *übe* jeden Tag.", en: "I practise every day." },
    { g: "learn", w: "erklären", ty: "verb", m: "To explain.", f: "ich <b>erkläre</b>, du <b>erklärst</b>, er/sie <b>erklärt</b>", de: "Können Sie das *erklären*?", en: "Can you explain that?" },
    { g: "learn", w: "wiederholen", ty: "verb", m: "To repeat. Does not split.", f: "ich <b>wiederhole</b>, du <b>wiederholst</b>, er/sie <b>wiederholt</b>", de: "Können Sie das bitte *wiederholen*?", en: "Could you repeat that, please?" },
    { g: "learn", w: "fragen", ty: "verb", m: "To ask.", f: "ich <b>frage</b>, du <b>fragst</b>, er/sie <b>fragt</b>", de: "Darf ich etwas *fragen*?", en: "May I ask something?" },
    { g: "learn", w: "antworten", ty: "verb", m: "To answer.", f: "ich <b>antworte</b>, du <b>antwortest</b>, er/sie <b>antwortet</b>", de: "Bitte *antworten* Sie auf Deutsch.", en: "Please answer in German.", tip: "Extra e for du and er/sie, like arbeiten." },
    { g: "learn", w: "schwer / leicht", v: ["schwer", "leicht"], ty: "adjectives", m: "Difficult, heavy / easy, light.", de: "Deutsch ist nicht *leicht*.", en: "German isn't easy." },
    { g: "talk", w: "warum", ty: "question word", m: "Why.", de: "*Warum* lernst du Deutsch?", en: "Why are you learning German?" },
    { g: "talk", w: "denn", ty: "conjunction", m: "Because, for. Joins two normal sentences.", de: "Ich lerne Deutsch, *denn* ich wohne in Berlin.", en: "I'm learning German because I live in Berlin." },
    { g: "talk", w: "natürlich", ty: "adverb", m: "Of course, naturally.", de: "*Natürlich* helfe ich dir.", en: "Of course I'll help you." },
    { g: "talk", w: "wieder", ty: "adverb", m: "Again.", de: "Der Zug hat *wieder* Verspätung.", en: "The train is late again." },
    { g: "talk", w: "genug", ty: "adverb", m: "Enough.", de: "Ich habe *genug* Zeit.", en: "I have enough time." },
    { g: "talk", w: "schon", ty: "adverb", m: "Already. Also adds emphasis in speech.", de: "Bist du *schon* fertig?", en: "Are you finished already?" },
    { g: "talk", w: "Problem", a: "das", pl: "die Probleme", ty: "noun", m: "Problem.", de: "Kein *Problem*!", en: "No problem!", sc: "The <b>Big Fat Baby</b>'s dummy rolls under the sofa. Big problem. The whole fire brigade comes with ladders, torches and a very serious face." },
    { g: "talk", w: "Hilfe", a: "die", ty: "noun", m: "Help. Shouted alone: Help!", de: "Ich brauche *Hilfe*.", en: "I need help.", sc: "The <b>Queen</b> shouts Hilfe! because her tea is only warm, not hot. Three ambulances and a helicopter arrive." },
    { g: "talk", w: "Idee", a: "die", pl: "die Ideen", ty: "noun", m: "Idea.", de: "Gute *Idee*!", en: "Good idea!", sc: "The <b>Queen</b> has an idea: a crown with a built-in umbrella. It wins a design prize, and now half of Berlin wears one." }
  ]
};

A1.batches["a1-2-b3"].story = {
  title: "Tom's German course",
  intro: "Tom has finally signed up for an evening German course. Tuesday, 18 Uhr, first lesson.",
  lines: [
    { who: "Teacher", de: "Hallo! Willkommen im {Kurs}!", en: "Hello! Welcome to the course!" },
    { who: "Teacher", de: "Sehen Sie das {Schild}? Das ist die {Regel}: Hier sprechen wir nur Deutsch.", en: "See the sign? That's the rule: here we only speak German." },
    { who: "Tom", de: "{Darf|dürfen} ich Englisch sprechen?", en: "May I speak English?" },
    { who: "Teacher", de: "Nein. Englisch ist {verboten}!", en: "No. English is forbidden!" },
    { who: "Tom", de: "Und mein Handy? Ist das {erlaubt}?", en: "And my phone? Is that allowed?" },
    { who: "Teacher", de: "Ja, das darf {man}. Tom, {warum} lernen Sie Deutsch?", en: "Yes, that's allowed. Tom, why are you learning German?" },
    { who: "Tom", de: "Ich lerne Deutsch, {denn} ich wohne in Berlin. Und ich {will|wollen} mit Frau Schmidt sprechen!", en: "I'm learning German because I live in Berlin. And I want to talk to Frau Schmidt!" },
    { who: "Teacher", de: "Gute {Idee}! Jetzt: der, die, das.", en: "Good idea! Now: der, die, das." },
    { who: "Tom", de: "Das ist {schwer|schwer / leicht}!", en: "That's difficult!" },
    { who: "Teacher", de: "Nein, das ist {leicht|schwer / leicht}. Sie {müssen|müssen} {üben}.", en: "No, it's easy. You have to practise." },
    { who: "Tom", de: "Ich verstehe nicht. {Können|können} Sie das {erklären}?", en: "I don't understand. Can you explain that?" },
    { who: "Teacher", de: "{Natürlich}. Ich {wiederhole|wiederholen} es {wieder|wieder}: der Mann, die Frau, das Kind.", en: "Of course. I'll repeat it again: der Mann, die Frau, das Kind." },
    { who: "Tom", de: "Verstehen Sie {mich|mich / dich}? Ich habe {schon} ein {Problem}!", en: "Do you understand me? I already have a problem!" },
    { who: "Lisa", de: "Tom? Du hier? Kein Problem. Ich verstehe {dich|mich / dich}. Und ich helfe {dir|mir / dir}.", en: "Tom? You're here? No problem. I understand you. And I'll help you." },
    { who: "Tom", de: "Lisa! Danke! Kannst du {mir|mir / dir} die Artikel erklären?", en: "Lisa! Thanks! Can you explain the articles to me?" },
    { who: "Teacher", de: "Tom, {antworten|antworten} Sie bitte: Wie heißt das auf Deutsch?", en: "Tom, please answer: what is this called in German?" },
    { who: "Tom", de: "Ähm ...", en: "Um ..." },
    { who: "Teacher", de: "Sie dürfen {fragen}!", en: "You're allowed to ask!" },
    { who: "Tom", de: "OK. Was ist das?", en: "OK. What is it?" },
    { who: "Lisa", de: "{Soll|sollen} ich das schreiben? Und die {Hausaufgabe}?", en: "Should I write that down? And the homework?" },
    { who: "Teacher", de: "Ja. Die Hausaufgabe ist Nummer zehn. Und die {Prüfung} ist im Mai. Haben Sie {genug} Zeit?", en: "Yes. The homework is number ten. And the exam is in May. Do you have enough time?" },
    { who: "Tom", de: "Nummer zehn? Das ist so viel. {Hilfe}!", en: "Number ten? That's so much. Help!" }
  ]
};
