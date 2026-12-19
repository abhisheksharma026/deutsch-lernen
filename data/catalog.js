// Course map: one entry per level, in course order. A batch becomes clickable once its data file is loaded in index.html.
window.A1 = window.A1 || { batches: {} };
A1.tracks = [
  {
    id: "a1-1", title: "A1.1", words: "about 300 words",
    sub: "The survival core: who you are, your people, numbers, time, food, shopping, home, getting around, daily routine and free time.",
    batches: [
      { id: "a1-1-b1", n: 1, title: "Hallo! Who are you?" },
      { id: "a1-1-b2", n: 2, title: "My people" },
      { id: "a1-1-b3", n: 3, title: "Numbers and money" },
      { id: "a1-1-b4", n: 4, title: "Time, days and appointments" },
      { id: "a1-1-b5", n: 5, title: "Food and drinks" },
      { id: "a1-1-b6", n: 6, title: "Shopping and the Späti" },
      { id: "a1-1-b7", n: 7, title: "My flat" },
      { id: "a1-1-b8", n: 8, title: "Getting around the city" },
      { id: "a1-1-b9", n: 9, title: "Work and my day" },
      { id: "a1-1-b10", n: 10, title: "Free time and feelings" }
    ]
  },
  {
    id: "a1-2", title: "A1.2", words: "about 350 words",
    sub: "Daily life in Germany: the doctor, offices and forms, directions, clothes, weather, can / must / want, and talking about the past.",
    batches: [
      { id: "a1-2-b1", n: 1, title: "At the doctor" },
      { id: "a1-2-b2", n: 2, title: "Offices and forms" },
      { id: "a1-2-b3", n: 3, title: "Can, must, want" },
      { id: "a1-2-b4", n: 4, title: "Clothes and colours" },
      { id: "a1-2-b5", n: 5, title: "Weather and seasons" },
      { id: "a1-2-b6", n: 6, title: "Directions and places" },
      { id: "a1-2-b7", n: 7, title: "Travel and holidays" },
      { id: "a1-2-b8", n: 8, title: "Body and health" },
      { id: "a1-2-b9", n: 9, title: "What happened yesterday" },
      { id: "a1-2-b10", n: 10, title: "Celebrations and invitations" }
    ]
  },
  {
    id: "a2-1", title: "A2.1", words: "about 325 words",
    sub: "Going deeper on everyday life: people and feelings, moving and neighbours, work and learning, cooking, media, travel problems and German customs.",
    batches: [
      { id: "a2-1-b1", n: 1, title: "Describing people and personality" },
      { id: "a2-1-b2", n: 2, title: "Moving flat and neighbours" },
      { id: "a2-1-b3", n: 3, title: "Work, jobs and applying" },
      { id: "a2-1-b4", n: 4, title: "School, courses and learning" },
      { id: "a2-1-b5", n: 5, title: "Feelings and relationships" },
      { id: "a2-1-b6", n: 6, title: "Cooking and recipes" },
      { id: "a2-1-b7", n: 7, title: "Media, phone and internet" },
      { id: "a2-1-b8", n: 8, title: "Public transport and travel problems" },
      { id: "a2-1-b9", n: 9, title: "Health and the pharmacy" },
      { id: "a2-1-b10", n: 10, title: "German customs and holidays" }
    ]
  },
  {
    id: "a2-2", title: "A2.2", words: "about 325 words",
    sub: "Getting things done and having a say: services, complaints, plans, opinions, stories in the past and the paperwork of German life.",
    batches: [
      { id: "a2-2-b1", n: 1, title: "Bank, post and services" },
      { id: "a2-2-b2", n: 2, title: "Complaints and problems" },
      { id: "a2-2-b3", n: 3, title: "Environment and recycling" },
      { id: "a2-2-b4", n: 4, title: "Sport and hobbies" },
      { id: "a2-2-b5", n: 5, title: "Plans, wishes and the future" },
      { id: "a2-2-b6", n: 6, title: "City life and the countryside" },
      { id: "a2-2-b7", n: 7, title: "Culture, events and going out" },
      { id: "a2-2-b8", n: 8, title: "Telling stories in the past" },
      { id: "a2-2-b9", n: 9, title: "Opinions and giving reasons" },
      { id: "a2-2-b10", n: 10, title: "Forms, contracts and bureaucracy" }
    ]
  },
  {
    id: "b1-1", title: "B1.1", words: "about 320 words",
    sub: "The jump to B1: work and qualifications, the German rental contract, the passive that officialdom speaks in, and the body you have to look after while doing all of it.",
    batches: [
      { id: "b1-1-b1", n: 1, title: "Work, pay and the office" },
      { id: "b1-1-b2", n: 2, title: "Studying, training and qualifications" },
      { id: "b1-1-b3", n: 3, title: "Renting, contracts and flat problems" },
      { id: "b1-1-b4", n: 4, title: "The passive and how things get done" },
      { id: "b1-1-b5", n: 5, title: "The body, food and staying well" },
      { id: "b1-1-b6", n: 6, title: "News, media and sources" },
      { id: "b1-1-b7", n: 7, title: "Relative clauses and saying which one" },
      { id: "b1-1-b8", n: 8, title: "Travel, abroad and other countries" },
      { id: "b1-1-b9", n: 9, title: "Society, money and politics" },
      { id: "b1-1-b10", n: 10, title: "Character, conflict and getting on" }
    ]
  },
  {
    id: "b1-2", title: "B1.2", words: "about 160 words so far",
    sub: "The second half of B1: the machines and the science behind them, the law, how Germany talks about its own past, and the reported speech every news bulletin is written in.",
    batches: [
      { id: "b1-2-b1", n: 1, title: "Technology and being online" },
      { id: "b1-2-b2", n: 2, title: "Science, research and evidence" },
      { id: "b1-2-b3", n: 3, title: "Law, crime and the courts" },
      { id: "b1-2-b4", n: 4, title: "History and how Germany remembers" },
      { id: "b1-2-b5", n: 5, title: "Reporting what other people said" },
      { id: "b1-2-b6", n: 6, title: "Art, film and books" },
      { id: "b1-2-b7", n: 7, title: "Family, generations and life events" },
      { id: "b1-2-b8", n: 8, title: "The written style" },
      { id: "b1-2-b9", n: 9, title: "Food culture and eating out" },
      { id: "b1-2-b10", n: 10, title: "Nature, weather and the outdoors" }
    ]
  }
];
