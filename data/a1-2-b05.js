// A1.2 Batch 5. Examples only use words from A1.1 and A1.2 batches 1-5, plus names, digits and month names.
A1.batches["a1-2-b5"] = {
  lead: "30 words for the one thing Germans will always discuss with you: the weather. Plus the four seasons, the twelve months and the adjectives for hot, cold, wet and dry.",
  groups: [
    { id: "wet", t: "The weather itself", s: "regnen and schneien only ever take es: es regnet, es schneit. There is no I or you version. scheinen needs a real subject: Die Sonne scheint." },
    { id: "jahr", t: "Seasons and months", s: "All four seasons and all twelve months are der. Say im for both: im Sommer, im Juli." },
    { id: "temp", t: "Hot, cold, wet, dry", s: "For how it feels outside, German uses es ist: Es ist kalt. Not ich bin kalt, which means something else entirely." },
    { id: "sag", t: "Out there and in here", s: "draußen and drinnen answer wo. Both are adverbs, so they never change." }
  ],
  words: [
    { g: "wet", w: "Wetter", a: "das", ty: "noun", m: "Weather.", de: "Wie ist das *Wetter* heute?", en: "What's the weather like today?", tip: "Wie ist das Wetter? is the safest small talk in Germany.", sc: "The <b>Big Fat Baby</b> decides the weather. It is happy: sunshine. It drops its spoon: thunderstorm. The whole country watches the spoon." },
    { g: "wet", w: "Sonne", a: "die", ty: "noun", m: "Sun.", de: "Die *Sonne* scheint.", en: "The sun is shining.", sc: "The <b>Queen</b> is annoyed that the sun rises without asking her. She writes to it every morning. It keeps rising anyway." },
    { g: "wet", w: "Regen", a: "der", ty: "noun", m: "Rain.", de: "Der *Regen* ist kalt.", en: "The rain is cold.", sc: "The <b>Superhero</b> flies above the rain so his hair stays perfect. He arrives dry, alone, and everybody else has an umbrella." },
    { g: "wet", w: "Schnee", a: "der", ty: "noun", m: "Snow.", de: "Der *Schnee* ist weiß.", en: "The snow is white.", sc: "The <b>Superhero</b> clears the snow from the whole street in four seconds and puts it all on one car. The car belongs to his neighbour." },
    { g: "wet", w: "Wind", a: "der", pl: "die Winde", ty: "noun", m: "Wind.", de: "Der *Wind* ist kalt.", en: "The wind is cold.", sc: "The <b>Superhero</b> poses so his cape flies in the wind. There is no wind. He has a man with a fan on a very small salary." },
    { g: "wet", w: "Wolke", a: "die", pl: "die Wolken", ty: "noun", m: "Cloud.", de: "Eine *Wolke* ist grau.", en: "A cloud is grey.", sc: "The <b>Queen</b> orders the clouds out of her photograph. They stay. She has the photographer wait until November." },
    { g: "wet", w: "Himmel", a: "der", ty: "noun", m: "Sky. Also heaven.", de: "Der *Himmel* ist blau.", en: "The sky is blue.", sc: "The <b>Superhero</b> writes his own name in the sky every morning. By ten o'clock the wind has made it say something rude." },
    { g: "wet", w: "Gewitter", a: "das", pl: "die Gewitter", ty: "noun", m: "Thunderstorm.", de: "Heute Abend kommt ein *Gewitter*.", en: "A thunderstorm is coming this evening.", sc: "The <b>Big Fat Baby</b> sleeps through the thunderstorm. Everybody else is awake. In the morning it asks why they all look so tired." },
    { g: "wet", w: "Nebel", a: "der", ty: "noun", m: "Fog, mist.", de: "Am Morgen ist *Nebel*.", en: "There's fog in the morning.", sc: "The <b>Superhero</b> gets lost in the fog between his kitchen and his door. He calls for help. He is in his own flat." },
    { g: "wet", w: "regnen", ty: "verb (es only)", m: "To rain.", f: "es <b>regnet</b>", de: "Es *regnet* schon wieder.", en: "It's raining again.", tip: "Only ever es regnet. Never ich regne." },
    { g: "wet", w: "schneien", ty: "verb (es only)", m: "To snow.", f: "es <b>schneit</b>", de: "Im Winter *schneit* es oft.", en: "It often snows in winter." },
    { g: "wet", w: "scheinen", ty: "verb", m: "To shine.", f: "die Sonne <b>scheint</b>", de: "Die Sonne *scheint* heute.", en: "The sun is shining today." },
    { g: "jahr", w: "Jahreszeit", a: "die", pl: "die Jahreszeiten", ty: "noun", m: "Season.", de: "Der Herbst ist meine *Jahreszeit*.", en: "Autumn is my season.", sc: "The <b>Queen</b> declares a fifth season and puts it between August and September. It is two weeks long and only she gets a holiday." },
    { g: "jahr", w: "Frühling", a: "der", ty: "noun", m: "Spring.", de: "Im *Frühling* ist es schön.", en: "It's nice in spring.", sc: "The <b>Superhero</b> announces spring by flying past with flowers. He is three weeks early. It snows on him in front of everyone." },
    { g: "jahr", w: "Sommer", a: "der", ty: "noun", m: "Summer.", de: "Im *Sommer* ist es heiß.", en: "It's hot in summer.", sc: "The <b>Superhero</b> wears the full costume through a heatwave because taking it off would be unprofessional. He drinks nine litres of water a day." },
    { g: "jahr", w: "Herbst", a: "der", ty: "noun", m: "Autumn, fall.", de: "Im *Herbst* ist es windig.", en: "It's windy in autumn.", sc: "The <b>Superhero</b> tidies every leaf in the park at super speed. The wind returns them in eleven seconds. This is his whole October." },
    { g: "jahr", w: "Winter", a: "der", ty: "noun", m: "Winter.", de: "Der *Winter* in Berlin ist lang.", en: "Winter in Berlin is long.", sc: "The <b>Superhero</b> wears his costume over a woolly hat, a scarf and two jumpers. He can no longer put his arms down." },
    { g: "jahr", w: "Monat", a: "der", pl: "die Monate", ty: "noun", m: "Month.", de: "Der *Monat* hat 30 Tage.", en: "The month has 30 days.", sc: "The <b>Superhero</b> promises to visit his mother once a month. He arrives on the 31st of every month, including February." },
    { g: "jahr", w: "Januar ... Dezember", v: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"], ty: "the twelve months", m: "January to December. All twelve are der.", de: "Mein Urlaub ist im *Juli*.", en: "My holiday is in July.", tip: "Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember. Say im Juli, am 3. Juli." },
    { g: "jahr", w: "Grad", a: "der", pl: "die Grade", ty: "noun", m: "Degree. After a number it stays Grad.", de: "Es sind zehn *Grad*.", en: "It's ten degrees.", tip: "Zwanzig Grad, not zwanzig Grade.", sc: "The <b>Superhero</b> insists it is 30 degrees so he can wear less. The thermometer says 12. He has the thermometer arrested." },
    { g: "jahr", w: "Temperatur", a: "die", pl: "die Temperaturen", ty: "noun", m: "Temperature.", de: "Die *Temperatur* ist gut.", en: "The temperature is good.", sc: "The <b>Queen</b> keeps the palace at exactly 21.5 degrees. One guard breathes too warmly and the whole room has to be opened." },
    { g: "temp", w: "warm / kalt", v: ["warm", "kalt"], ty: "adjectives", m: "Warm / cold.", de: "Im Sommer ist es *warm*, im Winter ist es kalt.", en: "In summer it's warm, in winter it's cold.", tip: "Mir ist kalt = I'm cold. Ich bin kalt means you are a cold person." },
    { g: "temp", w: "heiß / kühl", v: ["heiß", "kühl"], ty: "adjectives", m: "Hot / cool.", de: "Der Kaffee ist *heiß*, das Bier ist kühl.", en: "The coffee is hot, the beer is cool." },
    { g: "temp", w: "nass / trocken", v: ["nass", "trocken"], ty: "adjectives", m: "Wet / dry.", de: "Meine Jacke ist *nass*, meine Mütze ist trocken.", en: "My jacket is wet, my hat is dry." },
    { g: "temp", w: "sonnig", ty: "adjective", m: "Sunny.", de: "Morgen ist es *sonnig*.", en: "It'll be sunny tomorrow." },
    { g: "temp", w: "bewölkt", ty: "adjective", m: "Cloudy, overcast.", de: "Heute ist es *bewölkt*.", en: "It's cloudy today." },
    { g: "temp", w: "windig", ty: "adjective", m: "Windy.", de: "In Hamburg ist es oft *windig*.", en: "It's often windy in Hamburg." },
    { g: "sag", w: "draußen / drinnen", v: ["draußen", "drinnen"], ty: "adverbs", m: "Outside / inside.", de: "*Draußen* ist es kalt, drinnen ist es warm.", en: "It's cold outside, it's warm inside." },
    { g: "sag", w: "Schirm", a: "der", pl: "die Schirme", ty: "noun", m: "Umbrella. Also Regenschirm.", de: "Wo ist mein *Schirm*?", en: "Where is my umbrella?", sc: "The <b>Superhero</b> refuses an umbrella because it is not heroic. He arrives at every meeting looking like he swam there." },
    { g: "sag", w: "frieren", ty: "verb", m: "To be cold, to freeze.", f: "ich <b>friere</b>, du <b>frierst</b>, er/sie <b>friert</b>", de: "Ich *friere*!", en: "I'm freezing!" }
  ]
};

A1.batches["a1-2-b5"].story = {
  title: "Four seasons in one hour",
  intro: "April in Berlin. Lisa and Tom want to eat outside for the first time this year. It goes well for about nine minutes.",
  lines: [
    { who: "Lisa", de: "Tom, wie ist das {Wetter} heute?", en: "Tom, what's the weather like today?" },
    { who: "Tom", de: "Die {Sonne} {scheint|scheinen}. Der {Himmel} ist blau.", en: "The sun is shining. The sky is blue." },
    { who: "Lisa", de: "Super! Dann essen wir {draußen|draußen / drinnen}.", en: "Great! Then we'll eat outside." },
    { who: "Tom", de: "Wie viel {Grad} sind es?", en: "How many degrees is it?" },
    { who: "Lisa", de: "Die {Temperatur} ist 22 Grad. Es ist {warm|warm / kalt}.", en: "The temperature is 22 degrees. It's warm." },
    { who: "Tom", de: "Im {Sommer} ist es oft {heiß|heiß / kühl}. Das mag ich.", en: "In summer it's often hot. I like that." },
    { who: "Lisa", de: "Ich nicht. Ich mag den {Frühling}. Das ist meine {Jahreszeit}.", en: "I don't. I like spring. That's my season." },
    { who: "Tom", de: "Und der {Herbst}? Immer {windig} und {bewölkt}.", en: "And autumn? Always windy and overcast." },
    { who: "Lisa", de: "Der {Winter} ist schlimm. Es {schneit|schneien} und der {Schnee} ist {nass|nass / trocken}.", en: "Winter is awful. It snows and the snow is wet." },
    { who: "Tom", de: "Aber {drinnen|draußen / drinnen} ist es trocken.", en: "But inside it's dry." },
    { who: "Tom", de: "Moment. Da ist eine {Wolke}. Und noch eine Wolke.", en: "Hang on. There's a cloud. And another cloud." },
    { who: "Lisa", de: "Der {Wind} kommt. Jetzt ist es kalt.", en: "The wind's coming. Now it's cold." },
    { who: "Tom", de: "Es {regnet|regnen}! Wo ist mein {Schirm}?", en: "It's raining! Where's my umbrella?" },
    { who: "Lisa", de: "Zu Hause. Und der {Regen} ist sehr kalt.", en: "At home. And the rain is very cold." },
    { who: "Tom", de: "Ich {friere|frieren}!", en: "I'm freezing!" },
    { who: "Lisa", de: "Da ist {Nebel}. Und jetzt kommt ein {Gewitter}!", en: "There's fog. And now a thunderstorm's coming!" },
    { who: "Tom", de: "Vier Jahreszeiten in einer Stunde. Der {Monat} ist toll!", en: "Four seasons in one hour. The month is amazing!" },
    { who: "Lisa", de: "Willkommen in Deutschland.", en: "Welcome to Germany." },
    { who: "Tom", de: "Im Kurs lernen wir die Monate: Dezember, {Januar|Januar ... Dezember} und Februar sind Winter. März, April und Mai sind Frühling. Juni, Juli und August sind Sommer. September, Oktober und November sind Herbst.", en: "In the course we're learning the months: December, January and February are winter. March, April and May are spring. June, July and August are summer. September, October and November are autumn." },
    { who: "Lisa", de: "Sehr gut! Und morgen ist es wieder {sonnig}.", en: "Very good! And tomorrow it'll be sunny again." },
    { who: "Tom", de: "Morgen esse ich drinnen. Mein Bier ist {kühl} genug.", en: "Tomorrow I'm eating inside. My beer is cool enough." }
  ]
};
