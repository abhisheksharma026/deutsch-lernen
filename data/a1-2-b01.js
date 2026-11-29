// A1.2 Batch 1. Examples only use words from A1.1 and this batch, plus names, digits and obvious look-alikes (Doktor, Suppe, Party).
A1.batches["a1-2-b1"] = {
  lead: "30 words for feeling ill, seeing a doctor and getting medicine. Builds on A1.1: Termin, warten, Bett and zu Hause go to the Praxis with you.",
  groups: [
    { id: "visit", t: "At the doctor's", s: "Lots of die here: words ending in -e (Apotheke, Tablette) and -ung (Krankschreibung). Wartezimmer is das because das Zimmer is the last part." },
    { id: "sick", t: "What's wrong?", s: "German has pains, it doesn't feel them: Ich habe Schmerzen, Ich habe Fieber." },
    { id: "body", t: "Head, belly, throat", s: "Three body parts you'll need straight away. The rest come in batch 8." },
    { id: "verb", t: "Five verbs for getting better", s: "helfen changes e to i (du hilfst). wehtun splits: Mein Kopf tut weh. sich fühlen needs mich, dich or sich." },
    { id: "say", t: "What the doctor says", s: "Short phrases you'll hear at every Praxis and Apotheke." }
  ],
  words: [
    { g: "visit", w: "Arzt", a: "der", pl: "die Ärzte", ty: "noun", m: "Doctor (male). Female: die Ärztin.", de: "Ich brauche einen *Arzt*.", en: "I need a doctor.", tip: "Most people first go to their Hausarzt (family doctor), who sends them on to specialists.", sc: "The <b>Superhero</b>'s doctor tells him to rest. So he flies very, very slowly around Berlin all day, which he insists is resting." },
    { g: "visit", w: "Praxis", a: "die", pl: "die Praxen", ty: "noun", m: "Doctor's practice, surgery.", de: "Die *Praxis* ist am Mittwoch zu.", en: "The practice is closed on Wednesday.", tip: "Many practices close on Wednesday and Friday afternoons. Check the opening hours before you go.", sc: "The <b>Queen</b> opens her own practice. She only treats crowns: dents, scratches and loss of shine. The waiting list is two years long." },
    { g: "visit", w: "Sprechstunde", a: "die", pl: "die Sprechstunden", ty: "noun", m: "Consulting hours, office hours.", de: "Die *Sprechstunde* ist von acht bis zwölf.", en: "Consulting hours are from eight to twelve.", tip: "sprechen + die Stunde = die Sprechstunde.", sc: "The <b>Queen</b>'s consulting hours are three minutes a year. The queue goes twice around the city wall." },
    { g: "visit", w: "Wartezimmer", a: "das", pl: "die Wartezimmer", ty: "noun", m: "Waiting room.", de: "Bitte warten Sie im *Wartezimmer*.", en: "Please wait in the waiting room.", sc: "The <b>Big Fat Baby</b> waits so long in the waiting room that it learns to walk, then to talk, then grows a small moustache." },
    { g: "visit", w: "Krankenkasse", a: "die", pl: "die Krankenkassen", ty: "noun", m: "Health insurance company.", de: "Welche *Krankenkasse* haben Sie?", en: "Which health insurance do you have?", tip: "Always bring your insurance card to the doctor. Without it you may have to pay first.", sc: "The <b>Queen</b>'s health insurance only covers royal illnesses: too much cake, crown headaches and fainting at bad manners." },
    { g: "visit", w: "Rezept", a: "das", pl: "die Rezepte", ty: "noun", m: "Prescription. Also a recipe.", de: "Hier ist Ihr *Rezept*.", en: "Here's your prescription.", sc: "The <b>Big Fat Baby</b> gets a prescription, eats it, and feels better at once. The doctor writes this up for a medical journal." },
    { g: "visit", w: "Apotheke", a: "die", pl: "die Apotheken", ty: "noun", m: "Pharmacy, chemist.", de: "Die *Apotheke* ist an der Ecke.", en: "The pharmacy is on the corner.", tip: "Even simple painkillers are sold almost only in the Apotheke, not in supermarkets. Look for the big red A.", sc: "The <b>Queen</b> asks the pharmacist for a pill against Mondays. He sells her one. It doesn't work, but she buys a hundred." },
    { g: "visit", w: "Tablette", a: "die", pl: "die Tabletten", ty: "noun", m: "Tablet, pill.", de: "Nehmen Sie eine *Tablette*.", en: "Take a tablet.", sc: "The <b>Queen</b>'s pill is the size of a dinner plate. Two guards hold it while she takes very small, very royal bites." },
    { g: "visit", w: "Krankschreibung", a: "die", pl: "die Krankschreibungen", ty: "noun", m: "Sick note from the doctor for your employer.", de: "Haben Sie eine *Krankschreibung*?", en: "Do you have a sick note?", tip: "The doctor now usually sends it to your employer electronically. You just tell work you're sick.", sc: "Every Monday the <b>Queen</b> writes her own sick note and signs it: the Queen. Her boss, the hamster, accepts it every time." },
    { g: "sick", w: "krank", ty: "adjective", m: "Ill, sick.", de: "Ich bin *krank*.", en: "I'm ill." },
    { g: "sick", w: "gesund", ty: "adjective", m: "Healthy. Also good for you.", de: "Obst ist *gesund*.", en: "Fruit is healthy." },
    { g: "sick", w: "Fieber", a: "das", ty: "noun, no plural", m: "Fever, temperature.", de: "Ich habe *Fieber*.", en: "I have a temperature.", sc: "The <b>Big Fat Baby</b> has such a high fever that you could fry an egg on its forehead. Someone does. The baby eats it." },
    { g: "sick", w: "Schmerz", a: "der", pl: "die Schmerzen", ty: "noun", m: "Pain. Usually used in the plural.", de: "Ich habe *Schmerzen*.", en: "I'm in pain.", tip: "Joins with body parts: Kopfschmerzen (headache), Bauchschmerzen (stomach ache).", sc: "The <b>Superhero</b> stubs his toe on the sofa leg and howls so loudly that every siren in Berlin answers him." },
    { g: "sick", w: "Erkältung", a: "die", pl: "die Erkältungen", ty: "noun", m: "A cold.", de: "Ich habe eine *Erkältung*.", en: "I have a cold.", sc: "The <b>Queen</b> sneezes so hard that her crown flies off and lands on a pigeon. The pigeon now rules Kreuzberg." },
    { g: "sick", w: "Husten", a: "der", ty: "noun, no plural", m: "Cough.", de: "Mein Sohn hat *Husten*.", en: "My son has a cough.", sc: "The <b>Superhero</b> coughs so hard that he shoots backwards out of the city and lands in Potsdam." },
    { g: "sick", w: "Grippe", a: "die", ty: "noun", m: "Flu.", de: "Ist das eine *Grippe*?", en: "Is it flu?", sc: "The <b>Queen</b> has flu and wraps herself in forty blankets. She looks like a royal burrito and gives orders from inside it." },
    { g: "sick", w: "schlimm", ty: "adjective", m: "Bad, serious.", de: "Ist es *schlimm*?", en: "Is it bad?", tip: "Nicht so schlimm! = It's not so bad! / Never mind!" },
    { g: "body", w: "Kopf", a: "der", pl: "die Köpfe", ty: "noun", m: "Head.", de: "Ich habe *Kopf*schmerzen.", en: "I have a headache.", sc: "The <b>Superhero</b> gets so many compliments that his head really swells. Now he can't fit through any door in Berlin." },
    { g: "body", w: "Bauch", a: "der", pl: "die Bäuche", ty: "noun", m: "Belly, stomach.", de: "Leo hat *Bauch*schmerzen.", en: "Leo has a stomach ache.", sc: "The <b>Superhero</b> eats twelve Currywursts in a row. His belly pops every button off his suit, one after another, like a drum solo." },
    { g: "body", w: "Hals", a: "der", pl: "die Hälse", ty: "noun", m: "Throat. Also neck.", de: "Mein *Hals* tut weh.", en: "My throat hurts.", sc: "The <b>Superhero</b> has a sore throat. His deep heroic voice is now a tiny squeak, and the criminals can't stop laughing." },
    { g: "verb", w: "helfen", ty: "verb, irregular", m: "To help.", f: "ich <b>helfe</b>, du <b>hilfst</b>, er/sie <b>hilft</b>", de: "Der Arzt *hilft*.", en: "The doctor helps." },
    { g: "verb", w: "bleiben", ty: "verb", m: "To stay, to remain.", f: "ich <b>bleibe</b>, du <b>bleibst</b>, er/sie <b>bleibt</b>", de: "*Bleiben* Sie zu Hause.", en: "Stay at home." },
    { g: "verb", w: "liegen", ty: "verb", m: "To lie (down), to be lying somewhere.", f: "ich <b>liege</b>, du <b>liegst</b>, er/sie <b>liegt</b>", de: "Ich *liege* im Bett.", en: "I'm lying in bed." },
    { g: "verb", w: "wehtun", ty: "verb, separable", m: "To hurt.", f: "es <b>tut</b> ... <b>weh</b>, sie <b>tun</b> ... <b>weh</b>", de: "*Tut* es *weh*?", en: "Does it hurt?" },
    { g: "verb", w: "sich fühlen", ty: "verb, reflexive", m: "To feel (well, ill, tired).", f: "ich <b>fühle mich</b>, du <b>fühlst dich</b>, er/sie <b>fühlt sich</b>", de: "Ich *fühle mich* nicht gut.", en: "I don't feel well.", tip: "mich, dich, sich: the feeling goes back to the person. You'll meet more of these verbs soon." },
    { g: "say", w: "Was fehlt Ihnen?", ty: "phrase", m: "What's the problem? What's wrong? The doctor's first question.", de: "*Was fehlt Ihnen?*", en: "What seems to be the problem?", tip: "With friends: Was hast du? or Was ist los?" },
    { g: "say", w: "Gute Besserung!", ty: "phrase", m: "Get well soon!", de: "*Gute Besserung*, Leo!", en: "Get well soon, Leo!" },
    { g: "say", w: "seit", ty: "preposition", m: "Since, for (a time that is still going on).", de: "Ich habe *seit* zwei Tagen Fieber.", en: "I've had a fever for two days.", tip: "German uses the present tense here: Ich habe seit zwei Tagen = I have had for two days." },
    { g: "say", w: "dreimal täglich", ty: "phrase", m: "Three times a day. The usual dosage instruction.", de: "Nehmen Sie die Tabletten *dreimal täglich*.", en: "Take the tablets three times a day.", tip: "-mal = times: einmal, zweimal, dreimal. täglich = daily, from der Tag." },
    { g: "say", w: "Notfall", a: "der", pl: "die Notfälle", ty: "noun", m: "Emergency.", de: "Das ist ein *Notfall*!", en: "This is an emergency!", tip: "112 for an ambulance or the fire brigade. 116 117 for a doctor at night or at the weekend when it isn't life-threatening.", sc: "The <b>Superhero</b>'s biggest emergency: he can't find his cape. He calls 112. They find it in the washing machine." }
  ]
};

A1.batches["a1-2-b1"].story = {
  title: "Tom is ill",
  intro: "Monday morning, two days after Anna's party. Tom wakes up feeling terrible.",
  lines: [
    { who: "Tom", de: "Ich {fühle mich|sich fühlen} nicht gut. Mein {Kopf} {tut weh|wehtun} ...", en: "I don't feel well. My head hurts ..." },
    { who: "Tom", de: "Chef? Hier ist Tom. Ich bin {krank}. Ich brauche einen {Arzt}.", en: "Boss? It's Tom. I'm ill. I need a doctor." },
    { who: "Chef", de: "OK. Und bitte eine {Krankschreibung}.", en: "OK. And a sick note, please." },
    { who: "Tom", de: "Die {Praxis} ist so laut ...", en: "The practice is so noisy ..." },
    { who: "Receptionist", de: "Die {Sprechstunde} ist bis zwölf. Welche {Krankenkasse} haben Sie?", en: "Consulting hours are until twelve. Which health insurance do you have?" },
    { who: "Receptionist", de: "Gut. Bitte warten Sie im {Wartezimmer}.", en: "Good. Please wait in the waiting room." },
    { who: "Doctor", de: "Tom Rossi, bitte! ... {Was fehlt Ihnen?}", en: "Tom Rossi, please! ... What seems to be the problem?" },
    { who: "Tom", de: "Ich habe {Fieber}, {Husten} und {Schmerzen|Schmerz} im {Hals}.", en: "I have a fever, a cough and a sore throat." },
    { who: "Doctor", de: "{Seit|seit} wann?", en: "Since when?" },
    { who: "Tom", de: "Seit Samstag. Die Party ...", en: "Since Saturday. The party ..." },
    { who: "Doctor", de: "Und der {Bauch}?", en: "And your stomach?" },
    { who: "Tom", de: "Der Bauch ist OK.", en: "My stomach is fine." },
    { who: "Doctor", de: "Hm. Das ist eine {Erkältung}, keine {Grippe}. Nicht {schlimm}.", en: "Hm. It's a cold, not flu. Nothing serious." },
    { who: "Doctor", de: "{Bleiben|bleiben} Sie drei Tage zu Hause und {liegen|liegen} Sie viel im Bett.", en: "Stay at home for three days and spend a lot of time in bed." },
    { who: "Doctor", de: "Hier ist ein {Rezept}. Nehmen Sie die {Tabletten|Tablette} {dreimal täglich}.", en: "Here's a prescription. Take the tablets three times a day." },
    { who: "Tom", de: "Danke, Frau Doktor!", en: "Thank you, doctor!" },
    { who: "Tom", de: "Die {Apotheke} ist an der Ecke. Super.", en: "The pharmacy is on the corner. Great." },
    { who: "Pharmacist", de: "So, Ihre Tabletten. {Gute Besserung!}", en: "There you go, your tablets. Get well soon!" },
    { who: "Anna", de: "Tom! Wie geht's? Ist es ein {Notfall}?", en: "Tom! How are you? Is it an emergency?" },
    { who: "Tom", de: "Nein, nur eine Erkältung.", en: "No, just a cold." },
    { who: "Anna", de: "Ich komme mit Suppe und Obst. Obst ist {gesund}!", en: "I'm coming with soup and fruit. Fruit is healthy!" },
    { who: "Tom", de: "Danke, Anna!", en: "Thanks, Anna!" },
    { who: "Anna", de: "Ich {helfe|helfen} gern!", en: "Happy to help!" }
  ]
};
