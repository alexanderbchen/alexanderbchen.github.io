(function () {
  "use strict";

  var root = document.getElementById("tl");
  if (!root) return;

  var sets = [
    {
      title: "The Ross welcome committee",
      questions: [
        {
          prompt: "How did Ross say hello?",
          options: [
            { text: "My directions were a sheet of printer paper taped to the pavement, with an arrow drawn on it.", lie: false },
            { text: "I remember thinking a program famous for rigor could probably afford a real sign.", lie: false },
            { text: "Someone was waiting at the entrance to walk me straight to my room.", lie: true }
          ],
          reveal: "It was one sheet of paper and one arrow. The welcome committee, presumably, had other things to prove."
        },
        {
          prompt: "What did my first dorm room look like?",
          options: [
            { text: "Bare walls, a mattress, a few shelves, and a window air conditioner.", lie: false },
            { text: "I made the bed myself, and it was not a particularly distinguished first effort.", lie: false },
            { text: "The bed was already made when I arrived, so move-in was mostly unpacking.", lie: true }
          ],
          reveal: "The room was empty when I arrived. I made the bed badly, then discovered that nobody was coming to fix it for me."
        },
        {
          prompt: "Towers Hall, as a building?",
          options: [
            { text: "The stairwell twisted so tightly that I could only see about four steps ahead.", lie: false },
            { text: "When it rained, the ceiling dripped; one storm even brought part of it down.", lie: false },
            { text: "There was a wide landing halfway up, so the stairwell was an easy place to stop and talk.", lie: true }
          ],
          reveal: "Concrete stairs, mystery leaks, and a cone beside the hole in the ceiling. Very glamorous."
        },
        {
          prompt: "Where did the four-person headquarters end up?",
          options: [
            { text: "An unlocked professor's office became the room where we did nearly everything.", lie: false },
            { text: "It had a sofa and a table meant for six, which four of us managed to fill.", lie: false },
            { text: "The office was only available when the professor was there.", lie: true }
          ],
          reveal: "No booking system. The door was unlocked, the sofa was available, and eventually the room was just ours."
        },
        {
          prompt: "Who found the good spot?",
          options: [
            { text: "My girlfriend found a room on the third floor with stained glass.", lie: false },
            { text: "It became our favorite place to sit for the rest of the summer.", lie: false },
            { text: "I found it first, then brought my girlfriend there once I knew it was worth keeping quiet.", lie: true }
          ],
          reveal: "My girlfriend found it. I am happy to give credit where it is due; it was a very good room."
        }
      ]
    },
    {
      title: "After-hours operations",
      questions: [
        {
          prompt: "What was the Ross curfew situation?",
          options: [
            { text: "Curfew was a check-in, not a lock.", lie: false },
            { text: "We would check in, wait a respectable amount of time, and head back out for ice cream.", lie: false },
            { text: "Our counselor would sign us out for ice cream as long as we asked first.", lie: true }
          ],
          reveal: "The check-in was real. The idea that it would keep us inside was more aspirational."
        },
        {
          prompt: "What happened to all the spoons?",
          options: [
            { text: "They vanished in the first week and never really came back.", lie: false },
            { text: "We ate instant ramen with silverware we had 'borrowed' from the cafeteria.", lie: false },
            { text: "The missing spoons all turned up again before the second week was over.", lie: true }
          ],
          reveal: "The spoons simply disappeared. We adapted, which is a generous description of what happened to the cafeteria silverware."
        },
        {
          prompt: "How long can one professor talk about quadratic reciprocity?",
          options: [
            { text: "A professor caught a few of us in the lobby and started talking about quadratic reciprocity.", lie: false },
            { text: "The lecture ran for six or seven hours and finished around four in the morning.", lie: false },
            { text: "He gave us a quick explanation, then told us to come back the next afternoon.", lie: true }
          ],
          reveal: "It was closer to seven hours than one. Nobody left, which is still the part I find funniest."
        },
        {
          prompt: "What was on the Family 5 meeting agenda?",
          options: [
            { text: "The meetings were supposed to be ten-minute check-ins.", lie: false },
            { text: "They could end with Galois theory on a whiteboard nobody had asked for.", lie: false },
            { text: "We usually managed to keep the meetings to the ten minutes they were meant to last.", lie: true }
          ],
          reveal: "Ten minutes was the plan. Galois theory was what happened when the plan met a room full of mathematicians."
        },
        {
          prompt: "What did we do in the game lounge?",
          options: [
            { text: "We played Wavelength at one in the morning.", lie: false },
            { text: "Among Us once got heated enough that I came away with a black eye.", lie: false },
            { text: "It was mostly a quiet room for watching films when we needed a break from problem sets.", lie: true }
          ],
          reveal: "The game lounge was used for just about everything except games. Among Us, meanwhile, got a little too competitive."
        }
      ]
    },
    {
      title: "The pineapple protocol",
      questions: [
        {
          prompt: "What did 'pineapple' mean at Ross?",
          options: [
            { text: "Our close friends used it when my girlfriend and I were being a little too affectionate in front of everyone.", lie: false },
            { text: "It was a one-word way of saying, 'We are also still at this table.'", lie: false },
            { text: "A counselor had warned us about it before the first week was over.", lie: true }
          ],
          reveal: "It was friend-group diplomacy. No lecture, no intervention, just one tropical word and a room full of people who knew exactly what it meant."
        },
        {
          prompt: "Was the pineapple thing about actual fruit?",
          options: [
            { text: "No. The word was about reminding us that our friends were right there.", lie: false },
            { text: "It became a running inside joke among the people we were closest to at Ross.", lie: false },
            { text: "We only ever used it in text messages, never when everyone was actually in the room.", lie: true }
          ],
          reveal: "Not a grocery request. More of a very polite public-service announcement from the people sitting with us."
        },
        {
          prompt: "What was my girlfriend's late-night role?",
          options: [
            { text: "She sat across the table at two in the morning while I worked through proofs.", lie: false },
            { text: "She once described one of my proofs as 'induction wearing a trench coat.'", lie: false },
            { text: "She was my assigned counselor and officially graded every problem set.", lie: true }
          ],
          reveal: "That would have been a sensible boundary. Instead, a proof could follow us all the way back to the table at two in the morning."
        },
        {
          prompt: "What was not on my packing list?",
          options: [
            { text: "I went to Ohio for six weeks of number theory.", lie: false },
            { text: "I came home from Ross with a girlfriend.", lie: false },
            { text: "We had met before arriving in Ohio; Ross was just where we started dating.", lie: true }
          ],
          reveal: "The packing list was optimized for two weeks. The girlfriend was not."
        },
        {
          prompt: "How many people were in the little Ross orbit that took over my summer?",
          options: [
            { text: "There were four of us across Family 5 and Family 47.", lie: false },
            { text: "We spent so much time together that our friends eventually needed a fruit-based reminder to get a word in.", lie: false },
            { text: "All four of us were assigned to the same family.", lie: true }
          ],
          reveal: "Four people, far too many shared hours, and one word that did a surprising amount of social work."
        }
      ]
    },
    {
      title: "The long-distance department",
      questions: [
        {
          prompt: "What happened after the last day in Ohio?",
          options: [
            { text: "My girlfriend and I have been long-distance since the last day of Ross.", lie: false },
            { text: "It is a skill I am still learning, rather than one I pretend to have mastered.", lie: false },
            { text: "I have become a model long-distance communicator ever since.", lie: true }
          ],
          reveal: "The last day was the start of the long-distance part. I am still not going to claim I have made it look easy."
        },
        {
          prompt: "What do people at Ross write at the end?",
          options: [
            { text: "Goodbye letters. Everybody writes them.", lie: false },
            { text: "In mine, I worked out how many hours six weeks had contained.", lie: false },
            { text: "I left the hours out of the letter and kept it entirely sentimental.", lie: true }
          ],
          reveal: "I did the arithmetic in the goodbye letter. Apparently that is how I handle a feeling that will not sit still."
        },
        {
          prompt: "Six weeks, measured in hours?",
          options: [
            { text: "I estimated eighteen hours a day for forty days.", lie: false },
            { text: "That came to roughly 720 hours, about twice the time I get with close friends in a normal school year.", lie: false },
            { text: "I estimated a little over 500 hours after subtracting nights and weekends.", lie: true }
          ],
          reveal: "About 720 hours. The comparison was roughly 360 hours with the friends I actually talk to in a normal school year. Ohio was a lot of time, very quickly."
        },
        {
          prompt: "What changed between the first and last weeks?",
          options: [
            { text: "At first I dreaded the next problem set.", lie: false },
            { text: "By the last week, I dreaded the drive home instead.", lie: false },
            { text: "By the last week, I was mostly thinking about the next problem set, not the drive home.", lie: true }
          ],
          reveal: "Same feeling, pointed in the opposite direction. I did not notice the switch until I was packing."
        },
        {
          prompt: "A small note about the Ross photos on this site...",
          options: [
            { text: "My girlfriend is in a good number of them.", lie: false },
            { text: "I have explicitly refused to say which ones.", lie: false },
            { text: "I captioned the photos so people could tell exactly which one was her.", lie: true }
          ],
          reveal: "She's in quite a few. I am keeping the picture hunt intact."
        }
      ]
    },
    {
      title: "Food, fireworks, and other priorities",
      questions: [
        {
          prompt: "What counted as one serving of dining-hall cookies?",
          options: [
            { text: "A plate of warm cookies, not a single cookie.", lie: false },
            { text: "I took the plate on principle. The cookies came out warm at a particular hour.", lie: false },
            { text: "I usually took one cookie and came back later for another.", lie: true }
          ],
          reveal: "One plate, one serving. I stand by the interpretation."
        },
        {
          prompt: "What was the Ross birthday protocol?",
          options: [
            { text: "Birthday cakes were carried across the whole dining hall.", lie: false },
            { text: "A birthday at Ross was a group event, whether you wanted the attention or not.", lie: false },
            { text: "They brought the birthday cake to the table in a box instead of carrying it across the hall.", lie: true }
          ],
          reveal: "The cakes made a public entrance. Subtlety was not part of the tradition."
        },
        {
          prompt: "How did one Mexican restaurant down the road do?",
          options: [
            { text: "It earned the title of the worst date I planned all summer.", lie: false },
            { text: "I had a review in mind, but never got to write it.", lie: false },
            { text: "I wrote a glowing review afterward and sent it to the restaurant.", lie: true }
          ],
          reveal: "The restaurant holds a very specific title. I still think the review would have been fair."
        },
        {
          prompt: "What happened to my desk over the six weeks?",
          options: [
            { text: "It became a snack drawer and never went back.", lie: false },
            { text: "It held instant ramen, beef jerky, and enough supplies to suggest I did not trust the dining hall.", lie: false },
            { text: "I kept everything in a little drawer organizer, with a separate spot for each snack.", lie: true }
          ],
          reveal: "The desk was a snack drawer. The drawers in the photo are not a metaphor."
        },
        {
          prompt: "What happened on the Fourth of July?",
          options: [
            { text: "We watched fireworks over the trees from a parking lot.", lie: false },
            { text: "We were back on problem sets within the hour.", lie: false },
            { text: "The fireworks ran so late that we did not open the problem sets again that night.", lie: true }
          ],
          reveal: "Fireworks, a parking lot, and then back to the problem sets. The schedule had very little respect for holidays."
        }
      ]
    },
    {
      title: "Pittsburgh beginnings",
      questions: [
        {
          prompt: "What was my dad's Halloween game?",
          options: [
            { text: "Three upside-down pumpkin buckets: one Twix and two Almond Joys.", lie: false },
            { text: "He used the setup to run the Monty Hall problem on me every year.", lie: false },
            { text: "I worked out the switching strategy before I was old enough to care which candy I won.", lie: true }
          ],
          reveal: "I refused to switch for years because it felt like betraying my first choice. My dad enjoyed the Twix."
        },
        {
          prompt: "What two things started when I was five?",
          options: [
            { text: "Swimming and piano.", lie: false },
            { text: "They have been running alongside each other for most of my life.", lie: false },
            { text: "I started swimming first, and only took up piano a few years later.", lie: true }
          ],
          reveal: "The pool and the piano both showed up when I was five. Neither has really left."
        },
        {
          prompt: "What did a typical Saturday look like growing up?",
          options: [
            { text: "I spent nine years of weekends at Chinese school.", lie: false },
            { text: "Music theory and history classes were on the Carnegie Mellon campus.", lie: false },
            { text: "My Chinese school classes were on weekdays, leaving Saturdays free.", lie: true }
          ],
          reveal: "Chinese school, then music theory and history. Sleeping in was not really on the schedule."
        },
        {
          prompt: "Why do my friends call me a 3M?",
          options: [
            { text: "I was born in Minnesota, where the actual 3M is from.", lie: false },
            { text: "Their version stands for mathematician, musician, magician.", lie: false },
            { text: "The third M stands for Minnesotan, which is where I was born.", lie: true }
          ],
          reveal: "Mathematician, musician, magician. I did not choose the initials; I just got assigned the job description."
        },
        {
          prompt: "One piece of family driving lore...",
          options: [
            { text: "My dad once spun a full 360 on the highway over Thanksgiving.", lie: false },
            { text: "It is still one of the stories that comes up when the family is together.", lie: false },
            { text: "It was actually a 180; the full 360 has just improved with every Thanksgiving retelling.", lie: true }
          ],
          reveal: "A full 360, on the highway, over Thanksgiving. The story has never become less impressive to retell."
        }
      ]
    },
    {
      title: "Sports and side quests",
      questions: [
        {
          prompt: "Where do my soccer loyalties actually sit?",
          options: [
            { text: "I played soccer from about five until nine, when swimming won.", lie: false },
            { text: "I'm an unapologetic Messi guy: Barcelona, Argentina, and Manchester City are my teams.", lie: false },
            { text: "I have stayed neutral in the Messi-versus-Ronaldo arguments to keep the peace.", lie: true }
          ],
          reveal: "Messi. Always Messi. I followed Pep from the Barcelona side I loved to the City side I watch now."
        },
        {
          prompt: "Who organized the first Ross World Cup?",
          options: [
            { text: "I did: families became national teams, with a bracket and evening matches.", lie: false },
            { text: "I talked my counselor into playing, even though he thought soccer was boring.", lie: false },
            { text: "My counselor suggested the tournament, and I handled the teams and bracket.", lie: true }
          ],
          reveal: "I organized it, and my counselor eventually played. Convincing a number theorist to enjoy soccer was part of the project."
        },
        {
          prompt: "The Ross World Cup trophy was...",
          options: [
            { text: "Cheap. Very cheap.", lie: false },
            { text: "We played for it on a pitch in Ohio, which somehow made the cheap trophy feel more important.", lie: false },
            { text: "A proper commemorative cup, with all the teams engraved around the base.", lie: true }
          ],
          reveal: "It was a cheap trophy. The tournament was real enough; the trophy did not need to pretend."
        },
        {
          prompt: "What happened on my first ski trip?",
          options: [
            { text: "I first learned to ski at Mount Snow in Vermont.", lie: false },
            { text: "I spent that first trip in a permanent pizza wedge, falling over on the flat parts.", lie: false },
            { text: "Smugglers' Notch was actually my first ski mountain, before Mount Snow.", lie: true }
          ],
          reveal: "There was a lot of pizza-wedge skiing. I was not good, and I had a great time anyway."
        },
        {
          prompt: "Where did skiing finally stop feeling like survival?",
          options: [
            { text: "Smugglers' Notch was where I finally dropped the pizza wedge and started making real parallel turns.", lie: false },
            { text: "After that day, skiing stopped feeling like survival and started feeling like fun.", lie: false },
            { text: "I did not make a parallel turn until my fourth winter out west.", lie: true }
          ],
          reveal: "Smugglers' Notch was where it finally clicked; after that, skiing felt like fun instead of survival."
        }
      ]
    },
    {
      title: "Piano, cards, and other props",
      questions: [
        {
          prompt: "How did my first card trick go?",
          options: [
            { text: "It was an ace production with a triple lift, then a double, then a single.", lie: false },
            { text: "I filmed it, watched it back, and decided my hands had the dexterity of a polite raccoon.", lie: false },
            { text: "The first recording looked polished enough that I posted it without watching it back.", lie: true }
          ],
          reveal: "The double lift was visible from space. The triple was worse. The raccoon comparison was deserved."
        },
        {
          prompt: "What kind of card tricks do I like best?",
          options: [
            { text: "Self-working tricks, where the mathematics does the hard part.", lie: false },
            { text: "The Gilbreath principle is one of the tricks that made magic and math feel like the same hobby.", lie: false },
            { text: "I usually leave the mechanics unexplained and let people keep the mystery.", lie: true }
          ],
          reveal: "The moment someone asks why, I stop doing magic and start doing math. The proof is usually the best part."
        },
        {
          prompt: "What does piano practice do to my mood?",
          options: [
            { text: "I've played for twelve years and I'm still working through difficult pieces.", lie: false },
            { text: "My mood tends to follow whatever piece I'm practicing that week.", lie: false },
            { text: "I mostly play when somebody asks me to, rather than sitting down on my own.", lie: true }
          ],
          reveal: "Sometimes the piece is the reason for the mood. Sometimes it is the cure. Usually I cannot tell which."
        },
        {
          prompt: "What was the piano at Ross like?",
          options: [
            { text: "It was a Baldwin upright in the lecture room.", lie: false },
            { text: "The keys were the color of weak tea, and the A1 was dead.", lie: false },
            { text: "It was a Steinway, and every key worked exactly as it should.", lie: true }
          ],
          reveal: "A very tired upright with one dead key. I practiced on it most days anyway, badly and happily."
        },
        {
          prompt: "What happens when I do card magic at Chinese school?",
          options: [
            { text: "I taught card magic there for a few years.", lie: false },
            { text: "Kids have asked whether I'm just doing math at them.", lie: false },
            { text: "I tell them the secret is mostly quick hands and leave it at that.", lie: true }
          ],
          reveal: "The answer is yes. Obviously yes. It is a much better conversation once the trick is over."
        }
      ]
    },
    {
      title: "Sunrises and passport stamps",
      questions: [
        {
          prompt: "Where was the best sunrise I've seen?",
          options: [
            { text: "Huangshan, in China, above the clouds.", lie: false },
            { text: "The peaks looked like islands as the whole range turned gold.", lie: false },
            { text: "I watched it from the base of the mountain, after the clouds had already lifted.", lie: true }
          ],
          reveal: "Huangshan, just after dawn. Nothing I've managed to photograph comes close to what it looked like."
        },
        {
          prompt: "What did I do with Ross mornings?",
          options: [
            { text: "I would get out on the quad before almost everyone else was awake.", lie: false },
            { text: "I liked watching the light move across the grass before the day got loud.", lie: false },
            { text: "I usually waited until the campus was busy before heading outside.", lie: true }
          ],
          reveal: "The campus was quiet at that hour. It made the long day feel as though it had started on my terms."
        },
        {
          prompt: "Which countries have I visited so far?",
          options: [
            { text: "The United States, Canada, Mexico, China, and Japan.", lie: false },
            { text: "China is the one I keep going back to.", lie: false },
            { text: "Most of my trips to China have been city visits; I have not spent time in the mountains.", lie: true }
          ],
          reveal: "Five countries so far. China is the one that never quite loses its first-visit feeling."
        },
        {
          prompt: "Which place can I picture living in someday?",
          options: [
            { text: "Japan.", lie: false },
            { text: "I love traveling for the food and the feeling of figuring out a new city.", lie: false },
            { text: "Japan is the only place outside North America that I have visited more than once.", lie: true }
          ],
          reveal: "Japan is the place I can most picture living. The food and the feeling of figuring out a new city both help its case."
        },
        {
          prompt: "A few things that have made it into my travel photos...",
          options: [
            { text: "Cute pandas. More than once.", lie: false },
            { text: "A dolphin and a baby tiger, both of which I got to pet.", lie: false },
            { text: "The panda was the only animal I got close to; the dolphin and tiger were behind glass.", lie: true }
          ],
          reveal: "There are several panda photos, plus a dolphin and a baby tiger. The carry-on situation would have been difficult."
        }
      ]
    },
    {
      title: "The little things hidden in this site",
      questions: [
        {
          prompt: "Why did I start writing on Substack?",
          options: [
            { text: "My friend Steven talked me into writing about my life in public.", lie: false },
            { text: "I use the name 'alecks' there.", lie: false },
            { text: "I started it to have somewhere to publish math write-ups and problem solutions.", lie: true }
          ],
          reveal: "Steven thought everyone had been through something worth writing about. He was right, annoyingly."
        },
        {
          prompt: "What is hiding somewhere on this website?",
          options: [
            { text: "A deck of cards and a trick we learned at Ross.", lie: false },
            { text: "A note in the browser console for anyone curious enough to open it.", lie: false },
            { text: "A hidden page that gives every visitor a different fake theorem to prove.", lie: true }
          ],
          reveal: "There is a deck. The console has a note. Neither one predicts anything useful about college."
        },
        {
          prompt: "What is the timeline page, structurally speaking?",
          options: [
            { text: "A 52-card deck, with each card representing a moment in my life.", lie: false },
            { text: "Its four suits are math, music, water, and people.", lie: false },
            { text: "A set of cards I shuffle when I cannot decide what to work on next.", lie: true }
          ],
          reveal: "Thirteen years, four suits, fifty-two cards. It is a timeline dressed up as a deck, not a scheduling system."
        },
        {
          prompt: "What happens on my 404 page?",
          options: [
            { text: "It gives a fake proof by contradiction that the missing page does not exist.", lie: false },
            { text: "There is an imaginary reviewer who replies, 'Your second sentence assumes what you're trying to prove.'", lie: false },
            { text: "It quietly sends visitors back to the home page without telling them what went wrong.", lie: true }
          ],
          reveal: "The page still does not exist. The reviewer does have a point, though."
        },
        {
          prompt: "When a feeling gets too big to sit inside, what do I tend to do?",
          options: [
            { text: "I do arithmetic on it.", lie: false },
            { text: "I swim laps or go skiing when I need to think something through.", lie: false },
            { text: "I make a pros-and-cons list and trust whichever side has more entries.", lie: true }
          ],
          reveal: "The arithmetic is real. The pros-and-cons list is a much tidier system than the one I actually use."
        }
      ]
    }
  ];

  var surpriseMoments = [
    {
      after: 12,
      kicker: "🍍 PINEAPPLE INTERRUPTION",
      title: "The group chat has entered the room.",
      copy: "Someone across the table says the word. You have approximately two seconds to respond.",
      choices: [
        { label: "Offer everyone actual pineapple.", reveal: "A technically correct answer. The table remains unconvinced, but the fruit is appreciated." },
        { label: "Look around for the nearest exit.", reveal: "The classic response. Unfortunately, the nearest exit is also where everyone can see you." },
        { label: "Pretend this is a normal conversation.", reveal: "An ambitious performance. The people who invented the code are not buying it." }
      ]
    },
    {
      after: 27,
      kicker: "THE SNACK DRAWER HAS SPOKEN",
      title: "A spoon has finally resurfaced.",
      copy: "It has been missing since week one. It is now sitting in the snack drawer beside three possible explanations. What do you inspect first?",
      choices: [
        { label: "The instant ramen. Obviously.", reveal: "Correct priorities. The ramen has seen things, and it is not ready to testify." },
        { label: "The beef jerky. Forensic purposes.", reveal: "You find crumbs, a receipt, and absolutely no useful information. A proper investigation." },
        { label: "The spoon. Bring it home.", reveal: "After all this time, the spoon has become less cutlery and more a returning character." }
      ]
    },
    {
      after: 42,
      kicker: "BONUS ROUND · LOADOUT SELECTION",
      title: "Eight questions remain. Choose your equipment.",
      copy: "The final stretch is approaching. You may take exactly one item. This decision has no effect on your score, but it will absolutely affect your aura.",
      choices: [
        { label: "A deck of cards.", reveal: "You have chosen misdirection. The final eight questions are now legally a magic show." },
        { label: "A pair of swim goggles.", reveal: "You are ready to approach the finish at approximately 1:08 per hundred. Reasonable." },
        { label: "A ski pass and unreasonable confidence.", reveal: "You have chosen speed, questionable visibility, and a very good chance of taking the wrong turn." }
      ]
    }
  ];

  var els = {
    play: document.getElementById("tl-play"),
    roundLabel: document.getElementById("tl-round-label"),
    setTitle: document.getElementById("tl-set-title"),
    counter: document.getElementById("tl-counter"),
    meter: document.getElementById("tl-meter"),
    meterFill: document.getElementById("tl-meter-fill"),
    answered: document.getElementById("tl-answered"),
    score: document.getElementById("tl-score"),
    questionPanel: document.getElementById("tl-question-panel"),
    surprisePanel: document.getElementById("tl-surprise"),
    surpriseKicker: document.getElementById("tl-surprise-kicker"),
    surpriseTitle: document.getElementById("tl-surprise-title"),
    surpriseCopy: document.getElementById("tl-surprise-copy"),
    surpriseChoices: document.getElementById("tl-surprise-choices"),
    surpriseReveal: document.getElementById("tl-surprise-reveal"),
    surpriseContinue: document.getElementById("tl-surprise-continue"),
    skipGame: document.getElementById("tl-skip-game"),
    question: document.getElementById("tl-q"),
    options: document.getElementById("tl-options"),
    why: document.getElementById("tl-why"),
    next: document.getElementById("tl-next"),
    breakPanel: document.getElementById("tl-break"),
    breakTitle: document.getElementById("tl-break-title"),
    breakCopy: document.getElementById("tl-break-copy"),
    breakDots: document.getElementById("tl-break-dots"),
    continueButton: document.getElementById("tl-continue"),
    track: document.getElementById("tl-track"),
    finale: document.getElementById("tl-finale"),
    finalScore: document.getElementById("tl-final-score"),
    finalLine: document.getElementById("tl-final-line"),
    finaleKicker: document.getElementById("tl-finale-kicker"),
    skip: document.getElementById("tl-skip"),
    gallery: document.getElementById("tl-gallery"),
    questionGallery: document.getElementById("tl-question-gallery"),
    questionGalleryGrid: document.getElementById("tl-question-gallery-grid"),
    photoGallery: document.getElementById("tl-photo-gallery-panel"),
    questionTab: document.getElementById("tl-tab-questions"),
    photoTab: document.getElementById("tl-tab-photos"),
    toggleAll: document.getElementById("tl-toggle-all"),
    surpriseMe: document.getElementById("tl-surprise-me"),
    replay: document.getElementById("tl-replay")
  };

  var totalQuestions = 50;
  var perRound = 5;
  var sessionNumber = 0;
  var activeSets = [];
  var results = [];
  var roundIndex = 0;
  var questionIndex = 0;
  var correctCount = 0;
  var answeredCount = 0;
  var hasAnswered = false;
  var finaleTimer = null;
  var seenSurprises = {};
  var skippedToEnd = false;

  function shuffle(items) {
    var copy = items.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  function makeSession() {
    var offset = sessionNumber % sets.length;
    var orderedSets = sets.slice(offset).concat(sets.slice(0, offset));
    activeSets = orderedSets.map(function (set) {
      return {
        title: set.title,
        questions: shuffle(set.questions).map(function (question) {
          return {
            prompt: question.prompt,
            reveal: question.reveal,
            options: shuffle(question.options.map(function (option) {
              return { text: option.text, lie: option.lie };
            }))
          };
        })
      };
    });
    results = activeSets.map(function () {
      return Array(perRound).fill(null);
    });
    roundIndex = 0;
    questionIndex = 0;
    correctCount = 0;
    answeredCount = 0;
    hasAnswered = false;
    seenSurprises = {};
    skippedToEnd = false;
    renderTrack();
  }

  function renderTrack() {
    els.track.textContent = "";
    activeSets.forEach(function (set, setIndex) {
      var pack = document.createElement("div");
      pack.className = "tl-track-pack";
      pack.dataset.round = String(setIndex);
      var label = document.createElement("span");
      label.className = "tl-track-pack-label";
      label.textContent = String(setIndex + 1).padStart(2, "0");
      var dots = document.createElement("div");
      dots.className = "tl-track-dots";
      for (var q = 0; q < perRound; q++) {
        var dot = document.createElement("span");
        dot.className = "tl-track-dot";
        dot.setAttribute("aria-hidden", "true");
        dots.appendChild(dot);
      }
      pack.appendChild(label);
      pack.appendChild(dots);
      els.track.appendChild(pack);
    });
    updateTrack();
  }

  function updateTrack() {
    var packs = Array.prototype.slice.call(els.track.querySelectorAll(".tl-track-pack"));
    packs.forEach(function (pack, setIndex) {
      pack.classList.toggle("is-current", setIndex === roundIndex && !els.play.hidden);
      pack.classList.toggle("is-complete", results[setIndex].every(function (value) { return value !== null; }));
      var dots = pack.querySelectorAll(".tl-track-dot");
      dots.forEach(function (dot, qIndex) {
        dot.classList.remove("is-right", "is-wrong");
        var value = results[setIndex][qIndex];
        if (value === true) dot.classList.add("is-right");
        if (value === false) dot.classList.add("is-wrong");
        var label = value === null ? "not answered" : (value ? "correct" : "missed");
        dot.setAttribute("title", "Round " + (setIndex + 1) + ", question " + (qIndex + 1) + ": " + label);
      });
    });
  }

  function updateHeader() {
    var atRoundBreak = !els.breakPanel.hidden;
    var currentNumber = (atRoundBreak || hasAnswered)
      ? Math.max(1, answeredCount)
      : Math.min(totalQuestions, answeredCount + 1);
    var percent = (answeredCount / totalQuestions) * 100;
    els.roundLabel.textContent = "ROUND " + String(roundIndex + 1).padStart(2, "0") + " / 10";
    els.setTitle.textContent = activeSets[roundIndex].title;
    els.counter.textContent = String(currentNumber).padStart(2, "0") + " / 50";
    els.answered.textContent = answeredCount + " / 50 answered";
    els.score.textContent = correctCount + " right";
    els.meterFill.style.width = percent + "%";
    els.meter.setAttribute("aria-valuenow", String(answeredCount));
    updateTrack();
  }

  function focusSafely(element) {
    if (!element) return;
    try { element.focus({ preventScroll: true }); }
    catch (error) { element.focus(); }
  }

  function showQuestion() {
    var question = activeSets[roundIndex].questions[questionIndex];
    hasAnswered = false;
    els.questionPanel.hidden = false;
    els.surprisePanel.hidden = true;
    els.breakPanel.hidden = true;
    els.finale.hidden = true;
    els.gallery.hidden = true;
    els.question.textContent = question.prompt;
    els.options.textContent = "";
    els.why.textContent = "";
    els.next.hidden = true;
    question.options.forEach(function (option) {
      var button = document.createElement("button");
      button.className = "tl-opt";
      button.type = "button";
      button.dataset.lie = option.lie ? "true" : "false";
      var text = document.createElement("span");
      text.className = "tl-text";
      text.textContent = option.text;
      var tag = document.createElement("span");
      tag.className = "tl-tag";
      tag.setAttribute("aria-hidden", "true");
      button.appendChild(text);
      button.appendChild(tag);
      els.options.appendChild(button);
    });
    updateHeader();
    focusSafely(els.options.querySelector("button"));
  }

  function renderBreakDots() {
    els.breakDots.textContent = "";
    results[roundIndex].forEach(function (value) {
      var dot = document.createElement("span");
      dot.className = "tl-break-dot";
      if (value === true) dot.classList.add("is-right");
      if (value === false) dot.classList.add("is-wrong");
      els.breakDots.appendChild(dot);
    });
  }

  function showRoundBreak() {
    var roundScore = results[roundIndex].filter(function (value) { return value === true; }).length;
    els.questionPanel.hidden = true;
    els.surprisePanel.hidden = true;
    els.breakPanel.hidden = false;
    els.breakTitle.textContent = activeSets[roundIndex].title;
    els.breakCopy.textContent = "You found " + roundScore + " of the five lies in this round. " +
      (roundScore === 5 ? "A clean sweep. Suspicious." : roundScore >= 3 ? "The group chat lore is sticking." : "Pineapple privileges remain provisional.");
    els.continueButton.textContent = "Next round";
    renderBreakDots();
    updateHeader();
    focusSafely(els.continueButton);
  }

  function verdict(score) {
    if (score === 50) return "Either we have the same group chat, or you have been studying me.";
    if (score >= 40) return "You know the lore. I am mildly concerned, but impressed.";
    if (score >= 25) return "Enough to be invited back to the table. Pineapple privileges pending.";
    return "The lies got you. At least the pineapple protocol is now public record.";
  }

  function showSurprise(moment) {
    els.questionPanel.hidden = true;
    els.breakPanel.hidden = true;
    els.surprisePanel.hidden = false;
    els.surpriseKicker.textContent = moment.kicker;
    els.surpriseTitle.textContent = moment.title;
    els.surpriseCopy.textContent = moment.copy;
    els.surpriseChoices.textContent = "";
    els.surpriseReveal.textContent = "";
    els.surpriseContinue.hidden = true;
    moment.choices.forEach(function (choice) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "tl-surprise-choice";
      button.textContent = choice.label;
      button.addEventListener("click", function () {
        Array.prototype.forEach.call(els.surpriseChoices.querySelectorAll("button"), function (other) {
          other.disabled = true;
          other.classList.toggle("is-chosen", other === button);
        });
        els.surpriseReveal.textContent = choice.reveal;
        els.surpriseContinue.hidden = false;
        focusSafely(els.surpriseContinue);
      });
      els.surpriseChoices.appendChild(button);
    });
    updateTrack();
    focusSafely(els.surpriseChoices.querySelector("button"));
  }

  function advanceAfterAnswer() {
    if (questionIndex < perRound - 1) {
      questionIndex += 1;
      showQuestion();
    } else if (answeredCount === totalQuestions) {
      showFinale(false);
    } else {
      showRoundBreak();
    }
  }

  // ---- The finale: a card reveal ---------------------------------------------
  // Your fifty answers are dealt onto the mat, one column per round. The lies you
  // caught turn face up, the ones that fooled you stay face down, and the score
  // is the card you were dealt. Clicking the mat or "Skip the reveal" jumps ahead.
  var reveal = { anims: [], timers: [], running: false };
  var revealEls = {
    card: document.getElementById("tl-reveal-card"),
    spread: document.getElementById("tl-spread"),
    tally: document.getElementById("tl-tally"),
    key: document.getElementById("tl-spread-key"),
    actions: document.getElementById("tl-finale-actions"),
    ff: document.getElementById("tl-ff")
  };

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function stopReveal() {
    reveal.timers.forEach(window.clearTimeout);
    reveal.anims.forEach(function (anim) { try { anim.cancel(); } catch (error) {} });
    reveal.timers = [];
    reveal.anims = [];
    reveal.running = false;
    revealEls.tally.textContent = "";
    els.finale.classList.remove("is-prep");
    els.finale.classList.add("is-done");
  }

  function buildSpread() {
    var cards = [];
    revealEls.spread.textContent = "";
    for (var r = 0; r < activeSets.length; r++) {
      for (var q = 0; q < perRound; q++) {
        var value = results[r][q];
        var mini = document.createElement("span");
        mini.className = "tl-mini" + (value === null ? " is-empty" : "");
        mini.style.gridColumn = String(r + 1);
        mini.style.gridRow = String(q + 1);
        if (value !== null) {
          var inner = document.createElement("span");
          inner.className = "tl-mini-inner";
          var back = document.createElement("span");
          back.className = "tl-mini-back";
          var face = document.createElement("span");
          face.className = "tl-mini-face";
          face.textContent = "\u2665\uFE0E";
          inner.appendChild(back);
          inner.appendChild(face);
          mini.appendChild(inner);
        }
        revealEls.spread.appendChild(mini);
        cards.push({ el: mini, dealt: value !== null, caught: value === true });
      }
    }
    return cards;
  }

  function playReveal(cards) {
    var caught = cards.filter(function (c) { return c.caught; });
    var dealt = cards.filter(function (c) { return c.dealt; });
    var anims = reveal.anims;
    var timers = reveal.timers;
    els.finale.classList.remove("is-done");

    function settle() {
      caught.forEach(function (c) { c.el.classList.add("is-up"); });
      revealEls.card.classList.add("is-up");
      els.finale.classList.remove("is-prep");
    }

    if (prefersReducedMotion() || !revealEls.card.animate) {
      settle();
      els.finale.classList.add("is-done");
      return;
    }

    reveal.running = true;
    var mat = revealEls.card.getBoundingClientRect();
    var ox = mat.left + mat.width / 2;
    var oy = mat.top + mat.height / 2;
    var dealStep = Math.min(26, 1300 / Math.max(1, dealt.length));

    // 1. Deal every answered question from the face-down card at the top.
    dealt.forEach(function (c, i) {
      var box = c.el.getBoundingClientRect();
      var dx = ox - (box.left + box.width / 2);
      var dy = oy - (box.top + box.height / 2);
      var spin = (i % 2 ? 1 : -1) * (5 + (i * 7) % 11);
      anims.push(c.el.animate([
        { transform: "translate(" + dx + "px," + dy + "px) rotate(" + spin + "deg) scale(.5)", opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { transform: "translate(0,0) rotate(0deg) scale(1)", opacity: 1 }
      ], { duration: 540, delay: 220 + i * dealStep, easing: "cubic-bezier(.2,.75,.25,1)", fill: "both" }));
    });

    // 2. Turn over the lies you caught, one round at a time, counting as they land.
    var flipStart = 220 + dealt.length * dealStep + 540 + 140;
    var flipStep = Math.min(62, 1300 / Math.max(1, caught.length));
    caught.forEach(function (c, k) {
      var at = flipStart + k * flipStep;
      anims.push(c.el.querySelector(".tl-mini-inner").animate(
        [{ transform: "rotateY(0deg)" }, { transform: "rotateY(180deg)" }],
        { duration: 420, delay: at, easing: "cubic-bezier(.3,.7,.2,1)", fill: "both" }));
      timers.push(window.setTimeout(function () {
        revealEls.tally.textContent = "Lies caught: " + (k + 1);
      }, at + 200));
    });

    // 3. The big card lifts and turns over: that's your score.
    var bigAt = flipStart + Math.max(0, caught.length - 1) * flipStep + 420 + 280;
    anims.push(revealEls.card.animate([
      { transform: "translateY(0) scale(1)" },
      { transform: "translateY(-14px) scale(1.07)", offset: 0.45 },
      { transform: "translateY(0) scale(1)" }
    ], { duration: 860, delay: bigAt, easing: "cubic-bezier(.3,.6,.2,1)" }));
    anims.push(revealEls.card.querySelector(".tl-reveal-inner").animate(
      [{ transform: "rotateY(0deg)" }, { transform: "rotateY(180deg)" }],
      { duration: 860, delay: bigAt, easing: "cubic-bezier(.55,0,.2,1)", fill: "both" }));

    // 4. Then the verdict, the legend, and the way out.
    [els.finalLine, revealEls.key, revealEls.actions].forEach(function (el, j) {
      anims.push(el.animate(
        [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }],
        { duration: 420, delay: bigAt + 700 + j * 120, easing: "ease-out", fill: "both" }));
    });
    timers.push(window.setTimeout(function () {
      revealEls.tally.textContent = "";
      reveal.running = false;
      els.finale.classList.add("is-done");
    }, bigAt + 1200));

    // The animations above hold the starting frame, so the final state can be set right away.
    settle();
  }

  // If the mat starts partly off screen, scroll it up under the nav so the deal is seen.
  function bringFinaleIntoView() {
    var nav = document.querySelector(".nav");
    var offset = (nav ? nav.getBoundingClientRect().height : 0) + 12;
    var box = root.getBoundingClientRect();
    if (box.top >= offset && box.bottom <= window.innerHeight) return;
    var top = window.pageYOffset + box.top - offset;
    try { window.scrollTo({ top: top, behavior: prefersReducedMotion() ? "auto" : "smooth" }); }
    catch (error) { window.scrollTo(0, top); }
  }

  function showFinale(wasSkipped) {
    window.clearTimeout(finaleTimer);
    stopReveal();
    skippedToEnd = Boolean(wasSkipped);
    els.play.hidden = true;
    els.gallery.hidden = true;
    els.finale.hidden = false;
    bringFinaleIntoView();
    els.finalScore.textContent = correctCount + " / 50";
    Array.prototype.forEach.call(els.finale.querySelectorAll("[data-score]"), function (el) {
      el.textContent = String(correctCount);
    });
    if (skippedToEnd) {
      els.finaleKicker.textContent = "You called it early. Respect.";
      els.finalLine.textContent = "You answered " + answeredCount + " of 50 before heading for the credits. The rest are waiting in the question gallery.";
      revealEls.key.textContent = "Face up: the lies you caught. Face down: the ones that got you. Empty: still waiting for you.";
    } else {
      els.finaleKicker.textContent = "You made it through all 50.";
      els.finalLine.textContent = verdict(correctCount);
      revealEls.key.textContent = "Face up: the lies you caught. Face down: the ones that got you.";
    }
    root.classList.remove("is-playing", "is-gallery");
    root.classList.add("is-finale");
    els.finale.classList.add("is-prep");
    var cards = buildSpread();
    window.requestAnimationFrame(function () { playReveal(cards); });
    focusSafely(els.skip);
  }

  function buildQuestionGallery() {
    els.questionGalleryGrid.textContent = "";
    sets.forEach(function (set, setIndex) {
      var round = document.createElement("section");
      round.className = "tl-question-round";
      var head = document.createElement("div");
      head.className = "tl-question-round-head";
      var roundNumber = document.createElement("span");
      roundNumber.textContent = "ROUND " + String(setIndex + 1).padStart(2, "0");
      var heading = document.createElement("h4");
      heading.textContent = set.title;
      head.appendChild(roundNumber);
      head.appendChild(heading);
      round.appendChild(head);

      var list = document.createElement("div");
      list.className = "tl-question-list";
      set.questions.forEach(function (question, questionIndex) {
        var card = document.createElement("details");
        card.className = "tl-question-card";
        var summary = document.createElement("summary");
        var number = document.createElement("span");
        number.className = "tl-question-number";
        number.textContent = "Q" + String(questionIndex + 1).padStart(2, "0");
        summary.appendChild(number);
        summary.appendChild(document.createTextNode(question.prompt));
        card.appendChild(summary);

        var answer = document.createElement("div");
        answer.className = "tl-question-answer";
        var options = document.createElement("ol");
        options.className = "tl-question-answer-list";
        question.options.forEach(function (option, optionIndex) {
          var item = document.createElement("li");
          item.className = "tl-question-answer-option" + (option.lie ? " is-lie" : "");
          var itemNumber = document.createElement("span");
          itemNumber.className = "tl-answer-number";
          itemNumber.textContent = String(optionIndex + 1).padStart(2, "0");
          var itemText = document.createElement("span");
          itemText.textContent = option.text;
          item.appendChild(itemNumber);
          item.appendChild(itemText);
          if (option.lie) {
            var tag = document.createElement("span");
            tag.className = "tl-lie-label";
            tag.textContent = "THE LIE";
            item.appendChild(tag);
          }
          options.appendChild(item);
        });
        answer.appendChild(options);
        var reveal = document.createElement("p");
        reveal.className = "tl-question-reveal";
        reveal.textContent = question.reveal;
        answer.appendChild(reveal);
        card.appendChild(answer);
        list.appendChild(card);
      });
      round.appendChild(list);
      els.questionGalleryGrid.appendChild(round);
    });
  }

  function setGalleryTab(which) {
    var showQuestions = which === "questions";
    els.questionGallery.hidden = !showQuestions;
    els.photoGallery.hidden = showQuestions;
    els.questionTab.classList.toggle("is-active", showQuestions);
    els.photoTab.classList.toggle("is-active", !showQuestions);
    els.questionTab.setAttribute("aria-selected", showQuestions ? "true" : "false");
    els.photoTab.setAttribute("aria-selected", showQuestions ? "false" : "true");
  }

  function showGallery() {
    window.clearTimeout(finaleTimer);
    stopReveal();
    els.finale.hidden = true;
    els.gallery.hidden = false;
    root.classList.remove("is-finale");
    root.classList.add("is-gallery");
    setGalleryTab("questions");
    var firstImage = els.photoGallery.querySelector("img");
    if (firstImage && !firstImage.complete) firstImage.loading = "eager";
    window.setTimeout(function () {
      try { els.gallery.scrollIntoView({ behavior: "smooth", block: "start" }); }
      catch (error) { els.gallery.scrollIntoView(); }
    }, 80);
    focusSafely(els.questionTab);
  }

  function finishEarly() {
    window.clearTimeout(finaleTimer);
    showFinale(true);
  }

  function replay() {
    window.clearTimeout(finaleTimer);
    stopReveal();
    sessionNumber += 1;
    root.classList.remove("is-finale", "is-gallery");
    root.classList.add("is-playing");
    els.gallery.hidden = true;
    els.finale.hidden = true;
    els.play.hidden = false;
    makeSession();
    showQuestion();
    try { els.play.scrollIntoView({ behavior: "smooth", block: "start" }); }
    catch (error) { els.play.scrollIntoView(); }
  }

  root.addEventListener("click", function (event) {
    var pick = event.target.closest(".tl-opt");
    if (!pick || hasAnswered || !els.options.contains(pick)) return;
    hasAnswered = true;

    var question = activeSets[roundIndex].questions[questionIndex];
    var hit = pick.dataset.lie === "true";
    results[roundIndex][questionIndex] = hit;
    answeredCount += 1;
    if (hit) correctCount += 1;

    Array.prototype.forEach.call(els.options.querySelectorAll(".tl-opt"), function (button) {
      var isLie = button.dataset.lie === "true";
      button.disabled = true;
      button.classList.add(isLie ? "is-lie" : "is-true");
      if (button === pick) button.classList.add(hit ? "is-hit" : "is-miss", "is-pick");
      button.querySelector(".tl-tag").textContent = isLie ? "THE LIE" : "TRUE";
    });

    els.why.textContent = (hit ? "You found it. " : "Not that one. ") + question.reveal;
    els.next.textContent = questionIndex === perRound - 1 ? "Finish this round" : "Next question";
    if (answeredCount === totalQuestions) els.next.textContent = "Finish the game";
    els.next.hidden = false;
    updateHeader();
    focusSafely(els.next);
  });

  els.next.addEventListener("click", function () {
    if (!hasAnswered) return;
    var surprise = surpriseMoments.filter(function (moment) { return moment.after === answeredCount; })[0];
    if (surprise && !seenSurprises[answeredCount]) {
      seenSurprises[answeredCount] = true;
      showSurprise(surprise);
      return;
    }
    advanceAfterAnswer();
  });

  els.surpriseContinue.addEventListener("click", advanceAfterAnswer);

  els.continueButton.addEventListener("click", function () {
    if (roundIndex < activeSets.length - 1) {
      roundIndex += 1;
      questionIndex = 0;
      showQuestion();
    } else {
      showFinale(false);
    }
  });

  els.skipGame.addEventListener("click", finishEarly);
  els.skip.addEventListener("click", showGallery);
  revealEls.ff.addEventListener("click", stopReveal);
  els.finale.addEventListener("click", function (event) {
    if (reveal.running && !event.target.closest("button")) stopReveal();
  });
  els.replay.addEventListener("click", replay);
  els.questionTab.addEventListener("click", function () { setGalleryTab("questions"); });
  els.photoTab.addEventListener("click", function () { setGalleryTab("photos"); });

  els.toggleAll.addEventListener("click", function () {
    var cards = Array.prototype.slice.call(els.questionGallery.querySelectorAll("details"));
    var shouldOpen = cards.some(function (card) { return !card.open; });
    cards.forEach(function (card) { card.open = shouldOpen; });
    els.toggleAll.textContent = shouldOpen ? "Close all answers" : "Open all answers";
  });

  els.surpriseMe.addEventListener("click", function () {
    var cards = Array.prototype.slice.call(els.questionGallery.querySelectorAll("details"));
    if (!cards.length) return;
    cards.forEach(function (card) { card.open = false; });
    var pick = cards[Math.floor(Math.random() * cards.length)];
    pick.open = true;
    try { pick.scrollIntoView({ behavior: "smooth", block: "center" }); }
    catch (error) { pick.scrollIntoView(); }
  });

  // Build the answer archive once; each replay only reshuffles the playable game.
  buildQuestionGallery();

  // Start in a new order on every replay while keeping each set at five questions.
  makeSession();
  root.classList.add("is-playing");
  showQuestion();
})();