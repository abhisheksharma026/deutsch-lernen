// A1.2 Batch 6. Examples only use words from A1.1 and A1.2 batches 1-6, plus names and digits.
A1.batches["a1-2-b6"] = {
  lead: "30 words for finding anything in a German town: the buildings you will actually need, the words for turning and following a street, and the eight little words that say exactly where something is.",
  groups: [
    { id: "ort", t: "Places in town", s: "Compounds ending in -haus are das (das Rathaus, das Krankenhaus). Words in -thek and -tät are die: die Bibliothek, die Universität." },
    { id: "weg", t: "Finding the way", s: "abbiegen splits: Biegen Sie links ab. folgen takes the dative: Folgen Sie der Straße, not die Straße." },
    { id: "wo", t: "Exactly where", s: "gegenüber always takes the dative. neben, zwischen, hinter, vor, über and unter take the dative when they answer wo (vor der Schule) and the accusative when they answer wohin (über die Brücke). entlang follows its noun and takes the accusative: die Straße entlang." },
    { id: "geb", t: "Inside the building", s: "German counts floors from the Erdgeschoss (ground floor). The 1. Stock is already one flight up." }
  ],
  words: [
    { g: "ort", w: "Kirche", a: "die", pl: "die Kirchen", ty: "noun", m: "Church.", de: "Die *Kirche* ist sehr alt.", en: "The church is very old.", sc: "The <b>Queen</b> wants the church bells to play her name. They play it at six in the morning. The whole town moves away." },
    { g: "ort", w: "Rathaus", a: "das", pl: "die Rathäuser", ty: "noun", m: "Town hall.", de: "Das *Rathaus* ist am Markt.", en: "The town hall is on the market square.", tip: "Your Bürgeramt is usually in or next to the Rathaus.", sc: "The <b>Big Fat Baby</b> sits on the town hall steps and refuses to move. The mayor works from the pavement for a week." },
    { g: "ort", w: "Post", a: "die", ty: "noun", m: "Post office. Also the post.", de: "Die *Post* ist heute zu.", en: "The post office is closed today.", sc: "The <b>Queen</b> sends herself a letter every day so she has post to open at breakfast. The postman knows. He says nothing." },
    { g: "ort", w: "Bank", a: "die", pl: "die Banken", ty: "noun", m: "Bank.", de: "Die *Bank* ist neben der Post.", en: "The bank is next to the post office.", tip: "die Bank is also a bench. Money: die Banken. Benches: die Bänke.", sc: "The <b>Queen</b> keeps her money in a bank made of gold. The bank is worth more than the money. She finds this very funny." },
    { g: "ort", w: "Hotel", a: "das", pl: "die Hotels", ty: "noun", m: "Hotel.", de: "Das *Hotel* ist teuer.", en: "The hotel is expensive.", sc: "The <b>Big Fat Baby</b> books the best hotel room and sleeps on the floor next to the bed. It gives the bed four stars anyway." },
    { g: "ort", w: "Restaurant", a: "das", pl: "die Restaurants", ty: "noun", m: "Restaurant.", de: "Das *Restaurant* ist um die Ecke.", en: "The restaurant is around the corner.", sc: "The <b>Big Fat Baby</b> orders everything on the menu, eats one noodle, and falls asleep. The waiter has seen worse." },
    { g: "ort", w: "Museum", a: "das", pl: "die Museen", ty: "noun", m: "Museum.", de: "Das *Museum* ist am Sonntag offen.", en: "The museum is open on Sunday.", sc: "The <b>Big Fat Baby</b> sits very still in the museum. Forty people photograph it. One writes an article about it." },
    { g: "ort", w: "Krankenhaus", a: "das", pl: "die Krankenhäuser", ty: "noun", m: "Hospital.", de: "Das *Krankenhaus* ist nicht weit.", en: "The hospital isn't far.", sc: "The <b>Big Fat Baby</b> is carried into hospital with a very serious face. It has a small bit of banana on its hand." },
    { g: "ort", w: "Schule", a: "die", pl: "die Schulen", ty: "noun", m: "School.", de: "Die *Schule* fängt um acht an.", en: "School starts at eight.", sc: "The <b>Queen</b> goes back to school for one day to show everyone how it is done. She is sent out of the room before the break." },
    { g: "ort", w: "Universität", a: "die", pl: "die Universitäten", ty: "noun", m: "University. Everyone says Uni.", de: "Die *Universität* ist in der Stadt.", en: "The university is in the city.", sc: "The <b>Queen</b> gives herself an honorary degree in being the Queen. The ceremony lasts four hours and she claps for herself." },
    { g: "ort", w: "Bibliothek", a: "die", pl: "die Bibliotheken", ty: "noun", m: "Library.", de: "Ich lese in der *Bibliothek*.", en: "I read in the library.", sc: "The <b>Queen</b> takes out nine hundred books and returns none. The library writes to her. She has the letters framed." },
    { g: "ort", w: "Brücke", a: "die", pl: "die Brücken", ty: "noun", m: "Bridge.", de: "Die *Brücke* ist sehr lang.", en: "The bridge is very long.", sc: "The <b>Queen</b> will not walk over a bridge that is not red. Berlin has repainted eleven bridges. She still takes the boat." },
    { g: "weg", w: "Weg", a: "der", pl: "die Wege", ty: "noun", m: "Way, path, route.", de: "Der *Weg* ist nicht weit.", en: "The way isn't far.", sc: "The <b>Superhero</b> never asks the way. He flies in circles for an hour and lands saying he took the scenic route." },
    { g: "weg", w: "Richtung", a: "die", pl: "die Richtungen", ty: "noun", m: "Direction.", de: "Das ist die falsche *Richtung*.", en: "That's the wrong direction.", sc: "The <b>Queen</b> decides north is wherever she is facing. Every map in the palace has been reprinted four times this year." },
    { g: "weg", w: "Kreuzung", a: "die", pl: "die Kreuzungen", ty: "noun", m: "Crossroads, junction.", de: "An der *Kreuzung* links.", en: "Left at the crossroads.", sc: "The <b>Queen</b> stops at a junction and waits for the cars to let her through. They do. She was on a zebra crossing, but she did not know that." },
    { g: "weg", w: "Stadtplan", a: "der", pl: "die Stadtpläne", ty: "noun", m: "Street map, town map.", de: "Hast du einen *Stadtplan*?", en: "Do you have a street map?", sc: "The <b>Superhero</b> buys a street map so he looks normal. He holds it upside down for twenty minutes and nods at it." },
    { g: "weg", w: "abbiegen", ty: "verb (splits)", m: "To turn (off).", f: "ich <b>biege</b> ... <b>ab</b>, du <b>biegst</b> ... <b>ab</b>", de: "*Biegen* Sie rechts *ab*.", en: "Turn right." },
    { g: "weg", w: "folgen", ty: "verb", m: "To follow.", f: "ich <b>folge</b>, du <b>folgst</b>, er/sie <b>folgt</b>", de: "*Folgen* Sie der Straße.", en: "Follow the street.", tip: "folgen takes the dative: der Straße, dem Bus." },
    { g: "weg", w: "sich verlaufen", ty: "verb (reflexive)", m: "To get lost (on foot).", f: "ich <b>verlaufe mich</b>, du <b>verläufst dich</b>", de: "Ich *verlaufe* mich immer.", en: "I always get lost." },
    { g: "wo", w: "gegenüber", ty: "preposition", m: "Opposite.", de: "Die Bank ist *gegenüber* der Post.", en: "The bank is opposite the post office." },
    { g: "wo", w: "neben", ty: "preposition", m: "Next to, beside.", de: "Das Hotel ist *neben* dem Bahnhof.", en: "The hotel is next to the station." },
    { g: "wo", w: "zwischen", ty: "preposition", m: "Between.", de: "Die Post ist *zwischen* der Bank und der Kirche.", en: "The post office is between the bank and the church." },
    { g: "wo", w: "hinter", ty: "preposition", m: "Behind.", de: "Der Park ist *hinter* dem Museum.", en: "The park is behind the museum." },
    { g: "wo", w: "vor", ty: "preposition", m: "In front of. Also: before.", de: "Ich warte *vor* der Schule.", en: "I'm waiting in front of the school." },
    { g: "wo", w: "über", ty: "preposition", m: "Over, across. Also: about.", de: "Wir gehen *über* die Brücke.", en: "We're going across the bridge." },
    { g: "wo", w: "unter", ty: "preposition", m: "Under, below.", de: "Die U-Bahn fährt *unter* der Stadt.", en: "The underground runs under the city." },
    { g: "wo", w: "entlang", ty: "preposition", m: "Along. Goes after the noun.", de: "Gehen Sie die Straße *entlang*.", en: "Go along the street." },
    { g: "geb", w: "Eingang / Ausgang", a: "der", v: ["Eingang", "Ausgang"], ty: "nouns", m: "Entrance / exit.", de: "Der *Eingang* ist hier, der Ausgang ist da.", en: "The entrance is here, the exit is over there.", sc: "The <b>Superhero</b> always leaves through the entrance because it is nearer. Someone has now put a sign on him." },
    { g: "geb", w: "Stock", a: "der", ty: "noun", m: "Floor, storey.", de: "Das Büro ist im 3. *Stock*.", en: "The office is on the 3rd floor.", tip: "Ground floor = Erdgeschoss. The 1. Stock is one flight up.", sc: "The <b>Superhero</b> flies to the 9th floor and knocks on the window. The office is on the 2nd. He does this every single time." },
    { g: "geb", w: "Aufzug", a: "der", pl: "die Aufzüge", ty: "noun", m: "Lift, elevator.", de: "Wo ist der *Aufzug*?", en: "Where is the lift?", sc: "The <b>Superhero</b> takes the lift because it would be rude to fly past people waiting. He stands at the back and says nothing for nine floors." }
  ]
};

A1.batches["a1-2-b6"].story = {
  title: "Tom asks the way",
  intro: "Tom has to be at the Bürgeramt in the Rathaus at 10:30. It is 10:12 and he is standing in a street he has never seen before.",
  lines: [
    { who: "Tom", de: "Entschuldigung! Ich suche das {Rathaus}.", en: "Excuse me! I'm looking for the town hall." },
    { who: "Frau", de: "Das ist nicht weit. Haben Sie einen {Stadtplan}?", en: "That isn't far. Do you have a street map?" },
    { who: "Tom", de: "Nein. Und ich {verlaufe|sich verlaufen} mich immer.", en: "No. And I always get lost." },
    { who: "Frau", de: "Gehen Sie die Straße {entlang}. Dann kommt eine {Kreuzung}.", en: "Go along the street. Then there's a crossroads." },
    { who: "Frau", de: "An der Kreuzung {biegen|abbiegen} Sie links ab.", en: "At the crossroads, turn left." },
    { who: "Tom", de: "Und dann?", en: "And then?" },
    { who: "Frau", de: "{Folgen|folgen} Sie der Straße. Die U-Bahn fährt {unter} der Straße.", en: "Follow the street. The underground runs under the street." },
    { who: "Frau", de: "Sie gehen {über} die {Brücke}. Der {Weg} ist schön.", en: "You go across the bridge. The route is nice." },
    { who: "Tom", de: "Ist das die richtige {Richtung}?", en: "Is that the right direction?" },
    { who: "Frau", de: "Ja. {Neben|neben} der {Post} ist eine {Bank}.", en: "Yes. Next to the post office there's a bank." },
    { who: "Frau", de: "{Gegenüber} ist die {Kirche}.", en: "Opposite is the church." },
    { who: "Frau", de: "{Zwischen} der Kirche und dem {Museum} ist ein {Restaurant}.", en: "Between the church and the museum there's a restaurant." },
    { who: "Frau", de: "{Hinter} dem Restaurant ist die {Schule}.", en: "Behind the restaurant is the school." },
    { who: "Frau", de: "Und {vor} der Schule ist das {Hotel}.", en: "And in front of the school is the hotel." },
    { who: "Tom", de: "Und das {Krankenhaus}?", en: "And the hospital?" },
    { who: "Frau", de: "Das ist neben der {Universität} und der {Bibliothek}.", en: "That's next to the university and the library." },
    { who: "Tom", de: "Danke! Und wo ist der {Eingang|Eingang / Ausgang}?", en: "Thanks! And where's the entrance?" },
    { who: "Frau", de: "Der Eingang ist am Markt. Der Ausgang ist da.", en: "The entrance is on the market square. The exit is over there." },
    { who: "Frau", de: "Das Amt ist im 3. {Stock}.", en: "The office is on the 3rd floor." },
    { who: "Tom", de: "Wo ist der {Aufzug}?", en: "Where's the lift?" },
    { who: "Frau", de: "Im Rathaus, links.", en: "In the town hall, on the left." },
    { who: "Tom", de: "Danke!", en: "Thank you!" },
    { who: "Frau", de: "Bitte. Es ist 10:28.", en: "You're welcome. It's 10:28." },
    { who: "Tom", de: "Was? Dann gehe ich schnell!", en: "What? Then I'll walk quickly!" }
  ]
};
