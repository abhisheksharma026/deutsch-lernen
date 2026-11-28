// A1.2 Batch 2. Examples only use words from A1.1 and A1.2 batches 1-2, plus names, digits and obvious look-alikes (Kopie, Dokument, Kreuzberg).
A1.batches["a1-2-b2"] = {
  lead: "30 words for German paperwork: registering your address, filling in forms and spelling your name for the third time. Builds on A1.1: Frau Schmidt, Termin and ledig are back.",
  groups: [
    { id: "office", t: "At the office", s: "Anmeldung is die, like every -ung word. Amt, Formular and Datum are das." },
    { id: "form", t: "What the form asks", s: "Compounds again: der Name gives der Vorname and der Nachname. das Datum gives das Geburtsdatum." },
    { id: "verb", t: "Eight paperwork verbs", s: "Three of them split: ausfüllen, anmelden, mitbringen. unterschreiben does not split." },
    { id: "talk", t: "Talking to an official", s: "Ask, check, and ask them to say it again. Wie bitte? is polite; Was? is not." }
  ],
  words: [
    { g: "office", w: "Amt", a: "das", pl: "die Ämter", ty: "noun", m: "Public office, authority.", de: "Ich gehe zum *Amt*.", en: "I'm going to the office.", tip: "You'll meet many: das Bürgeramt (registration), das Finanzamt (tax), das Standesamt (marriages).", sc: "The <b>Big Fat Baby</b> works at the Amt. Every form needs its stamp, and its stamp is a big wet drool mark. Nobody dares to complain." },
    { g: "office", w: "Formular", a: "das", pl: "die Formulare", ty: "noun", m: "Form (to fill in).", de: "Das *Formular* ist auf Deutsch.", en: "The form is in German.", sc: "The <b>Big Fat Baby</b> folds a 14-page form into a paper plane. It flies straight into the bin, and the baby has to start again from page one." },
    { g: "office", w: "Anmeldung", a: "die", pl: "die Anmeldungen", ty: "noun", m: "Registration, especially of your address.", de: "Ich brauche eine *Anmeldung*.", en: "I need a registration certificate.", tip: "You must register a new address within two weeks of moving in. Bring the confirmation from your landlord.", sc: "The <b>Queen</b> tries to register at the Bürgeramt. Frau Schmidt asks for one more document. The Queen has never heard of it. Neither has anyone else." },
    { g: "office", w: "Ausweis", a: "der", pl: "die Ausweise", ty: "noun", m: "ID card. Full word: der Personalausweis.", de: "Haben Sie einen *Ausweis*?", en: "Do you have an ID card?", sc: "The <b>Superhero</b>'s ID photo shows him in his mask. Officially, nobody can say who he is. He's very proud of this." },
    { g: "office", w: "Pass", a: "der", pl: "die Pässe", ty: "noun", m: "Passport. Full word: der Reisepass.", de: "Mein *Pass* ist im Schrank.", en: "My passport is in the wardrobe.", sc: "The <b>Superhero</b>'s passport is completely full. The border officer runs out of pages and stamps his cape instead." },
    { g: "office", w: "Adresse", a: "die", pl: "die Adressen", ty: "noun", m: "Address.", de: "Wie ist Ihre *Adresse*?", en: "What's your address?", sc: "The <b>Queen</b> writes her address as: the palace, the nice one. Her post has been going to the wrong palace for eleven years." },
    { g: "office", w: "Unterschrift", a: "die", pl: "die Unterschriften", ty: "noun", m: "Signature.", de: "Hier fehlt Ihre *Unterschrift*.", en: "Your signature is missing here.", sc: "The <b>Queen</b>'s signature is two metres long. Signing one form takes a whole afternoon and three pens." },
    { g: "office", w: "Datum", a: "das", pl: "die Daten", ty: "noun", m: "Date (day, month, year).", de: "Welches *Datum* ist heute?", en: "What's the date today?", tip: "Germans write the day first, with dots: 28.11.2026.", sc: "The <b>Big Fat Baby</b> writes the date in milk. By the time anyone reads it, it has dried and the date is wrong." },
    { g: "office", w: "Gebühr", a: "die", pl: "die Gebühren", ty: "noun", m: "Fee, charge.", de: "Die *Gebühr* ist zehn Euro.", en: "The fee is ten euros.", sc: "The <b>Queen</b> pays a ten-euro fee with a fifty-euro note made of chocolate. Frau Schmidt looks at it for a long time, then eats it." },
    { g: "office", w: "Brief", a: "der", pl: "die Briefe", ty: "noun", m: "Letter (in the post).", de: "Ich habe einen *Brief* vom Amt.", en: "I have a letter from the office.", tip: "vom = von dem. German offices still send a lot of letters, so check your mailbox.", sc: "The <b>Superhero</b> gets a letter from the Amt. Inside is another letter, saying that a letter will follow." },
    { g: "form", w: "Vorname", a: "der", pl: "die Vornamen", ty: "noun", m: "First name.", de: "Mein *Vorname* ist Tom.", en: "My first name is Tom.", sc: "The <b>Superhero</b>'s secret is not his face. It's his first name: Kevin. He fills in every form in a whisper." },
    { g: "form", w: "Nachname", a: "der", pl: "die Nachnamen", ty: "noun", m: "Surname, family name.", de: "Wie ist Ihr *Nachname*?", en: "What's your surname?", sc: "The <b>Superhero</b>'s surname is so long that it runs off the form, across the desk and out of the door." },
    { g: "form", w: "Geburtsdatum", a: "das", pl: "die Geburtsdaten", ty: "noun", m: "Date of birth.", de: "Ihr *Geburtsdatum*, bitte.", en: "Your date of birth, please.", sc: "Asked for its date of birth, the <b>Big Fat Baby</b> always says: yesterday. Every day. It is technically right." },
    { g: "form", w: "Familienstand", a: "der", ty: "noun", m: "Marital status, on forms.", de: "*Familienstand*: ledig.", en: "Marital status: single.", tip: "The options: ledig (single), verheiratet (married), geschieden (divorced), verwitwet (widowed).", sc: "On every form the <b>Superhero</b> ticks: verheiratet. He means his cape. Frau Schmidt has stopped asking." },
    { g: "form", w: "Postleitzahl", a: "die", pl: "die Postleitzahlen", ty: "noun", m: "Postcode, ZIP code. Short: PLZ.", de: "Die *Postleitzahl* ist 10999.", en: "The postcode is 10999.", tip: "Five digits, written before the city: 10999 Berlin.", sc: "The <b>Queen</b> insists her postcode should be 00001. She writes it on every letter. Every letter comes back." },
    { g: "form", w: "Hausnummer", a: "die", pl: "die Hausnummern", ty: "noun", m: "House number.", de: "Meine *Hausnummer* ist fünf.", en: "My house number is five.", sc: "The <b>Queen</b> refuses any house number except 1. Every time she moves, the whole street has to be renumbered." },
    { g: "form", w: "Kopie", a: "die", pl: "die Kopien", ty: "noun", m: "Copy, photocopy.", de: "Ich brauche eine *Kopie*.", en: "I need a copy.", sc: "The <b>Queen</b> photocopies herself. Now there are two Queens, and they've been arguing for a week about which one is real." },
    { g: "verb", w: "schreiben", ty: "verb", m: "To write.", f: "ich <b>schreibe</b>, du <b>schreibst</b>, er/sie <b>schreibt</b>", de: "Ich *schreibe* einen Brief.", en: "I'm writing a letter." },
    { g: "verb", w: "ausfüllen", ty: "verb, separable", m: "To fill in (a form).", f: "ich <b>fülle</b> ... <b>aus</b>, du <b>füllst</b> ... <b>aus</b>", de: "Ich *fülle* das Formular *aus*.", en: "I'm filling in the form." },
    { g: "verb", w: "unterschreiben", ty: "verb", m: "To sign. Does not split.", f: "ich <b>unterschreibe</b>, du <b>unterschreibst</b>, er/sie <b>unterschreibt</b>", de: "*Unterschreiben* Sie hier, bitte.", en: "Please sign here." },
    { g: "verb", w: "anmelden", ty: "verb, separable", m: "To register. For your address: sich anmelden.", f: "ich <b>melde</b> mich ... <b>an</b>, du <b>meldest</b> dich ... <b>an</b>", de: "Ich *melde* mich in Berlin *an*.", en: "I'm registering in Berlin." },
    { g: "verb", w: "bekommen", ty: "verb", m: "To get, to receive. False friend: not \"become\".", f: "ich <b>bekomme</b>, du <b>bekommst</b>, er/sie <b>bekommt</b>", de: "Ich *bekomme* einen Brief.", en: "I'm getting a letter.", tip: "In cafés it's also how you order: Ich bekomme einen Kaffee. \"Become\" is werden." },
    { g: "verb", w: "buchstabieren", ty: "verb", m: "To spell (letter by letter).", f: "ich <b>buchstabiere</b>, du <b>buchstabierst</b>, er/sie <b>buchstabiert</b>", de: "*Buchstabieren* Sie bitte.", en: "Please spell it." },
    { g: "verb", w: "zeigen", ty: "verb", m: "To show.", f: "ich <b>zeige</b>, du <b>zeigst</b>, er/sie <b>zeigt</b>", de: "*Zeigen* Sie bitte Ihren Ausweis.", en: "Please show your ID." },
    { g: "verb", w: "mitbringen", ty: "verb, separable", m: "To bring along.", f: "ich <b>bringe</b> ... <b>mit</b>, du <b>bringst</b> ... <b>mit</b>", de: "*Bringen* Sie bitte Ihren Pass *mit*.", en: "Please bring your passport." },
    { g: "talk", w: "richtig / falsch", v: ["richtig", "falsch"], ty: "adjectives", m: "Right, correct / wrong.", de: "Ist das *richtig*?", en: "Is that right?" },
    { g: "talk", w: "wichtig", ty: "adjective", m: "Important.", de: "Das ist *wichtig*!", en: "That's important!" },
    { g: "talk", w: "Frage", a: "die", pl: "die Fragen", ty: "noun", m: "Question.", de: "Ich habe eine *Frage*.", en: "I have a question.", sc: "The <b>Queen</b> asks one question at the Bürgeramt. The answer arrives by post six weeks later, with a form attached." },
    { g: "talk", w: "Wie bitte?", ty: "phrase", m: "Sorry? Pardon? When you didn't hear or understand.", de: "*Wie bitte?*", en: "Sorry? / Pardon?", tip: "Just \"Was?\" sounds rude to most Germans. Wie bitte? always works." },
    { g: "talk", w: "noch einmal", ty: "phrase", m: "Once more, again. In speech often nochmal.", de: "*Noch einmal*, bitte!", en: "Once more, please!" }
  ]
};

A1.batches["a1-2-b2"].story = {
  title: "Tom registers his new flat",
  intro: "Tom has a new flat, so he has to register his new address. Guess who's at the desk.",
  lines: [
    { who: "Frau Schmidt", de: "Guten Tag. Ah. Rom.", en: "Good afternoon. Ah. Rome." },
    { who: "Tom", de: "Hallo, Frau Schmidt! Ich möchte mich {anmelden}. Ich habe eine neue {Adresse}.", en: "Hello, Frau Schmidt! I'd like to register. I have a new address." },
    { who: "Frau Schmidt", de: "Die {Anmeldung}? Haben Sie das {Formular}?", en: "The registration? Do you have the form?" },
    { who: "Tom", de: "Ja. Ich {fülle|ausfüllen} es jetzt {aus|ausfüllen}.", en: "Yes. I'll fill it in now." },
    { who: "Frau Schmidt", de: "{Vorname}? {Nachname}?", en: "First name? Surname?" },
    { who: "Tom", de: "Tom. Rossi.", en: "Tom. Rossi." },
    { who: "Frau Schmidt", de: "{Buchstabieren|buchstabieren} Sie bitte.", en: "Please spell it." },
    { who: "Tom", de: "R, O, S, S, I.", en: "R, O, S, S, I." },
    { who: "Frau Schmidt", de: "{Geburtsdatum}? {Familienstand}?", en: "Date of birth? Marital status?" },
    { who: "Tom", de: "Fünf, fünf, neunzehnhundertvierundneunzig. Ledig.", en: "5 May 1994. Single." },
    { who: "Frau Schmidt", de: "Straße und {Hausnummer}? {Postleitzahl}?", en: "Street and house number? Postcode?" },
    { who: "Tom", de: "Lindenstraße 5, 10999 Berlin.", en: "Lindenstraße 5, 10999 Berlin." },
    { who: "Frau Schmidt", de: "{Zeigen|zeigen} Sie bitte Ihren {Ausweis} oder Ihren {Pass}. Und eine {Kopie} vom Pass.", en: "Please show your ID card or your passport. And a copy of your passport." },
    { who: "Tom", de: "{Wie bitte?}", en: "Sorry?" },
    { who: "Frau Schmidt", de: "{Noch einmal|noch einmal}: K, O, P, I, E. Bitte immer eine Kopie {mitbringen}!", en: "Once more: C, O, P, Y. Always bring a copy!" },
    { who: "Tom", de: "Hier, bitte.", en: "Here you go." },
    { who: "Frau Schmidt", de: "{Unterschreiben|unterschreiben} Sie hier. ... Hm. Das {Datum} ist {falsch|richtig / falsch}.", en: "Sign here. ... Hm. The date is wrong." },
    { who: "Tom", de: "Oh, Entschuldigung. So, jetzt ist es {richtig|richtig / falsch}. Hier ist meine {Unterschrift}.", en: "Oh, sorry. There, now it's right. Here's my signature." },
    { who: "Tom", de: "Und die {Gebühr}?", en: "And the fee?" },
    { who: "Frau Schmidt", de: "Null Euro. Sie {bekommen|bekommen} einen {Brief}.", en: "Zero euros. You'll get a letter." },
    { who: "Tom", de: "Wann?", en: "When?" },
    { who: "Frau Schmidt", de: "In sechs Wochen.", en: "In six weeks." },
    { who: "Tom", de: "Eine {Frage}, Frau Schmidt: Ist der Brief {wichtig}?", en: "One question, Frau Schmidt: is the letter important?" },
    { who: "Frau Schmidt", de: "Tom Rossi. Am {Amt} ist alles wichtig.", en: "Tom Rossi. At this office, everything is important." },
    { who: "Tom", de: "OK. Ich {schreibe|schreiben} das in mein Handy.", en: "OK. I'll write that in my phone." }
  ]
};
