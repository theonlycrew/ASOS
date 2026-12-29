const STORY={
 "ayushman": {
  "nodes": [
   {
    "scene": "A Normal Morning",
    "set": "College classroom, late morning. Warm sunlight falls across desks. Students are talking before the lecturer arrives."
   },
   {
    "s": "BISHI",
    "t": "Bro, I’m telling you. That new game update ruined everything."
   },
   {
    "s": "TATYAM",
    "t": "Skill issue. You just can’t aim."
   },
   {
    "s": "AYUSHMAN",
    "t": "Both of you are loud enough to get us thrown out before attendance."
   },
   {
    "s": "BISHI",
    "t": "Look who’s talking. Mr. “I’ll join for one match” and disappears for three hours."
   },
   {
    "s": "AYUSHMAN",
    "t": "That is called commitment."
   },
   {
    "s": "",
    "t": "The group laughs. The classroom door opens. A girl steps in with a notebook held against her chest. She looks around, searching for an empty seat."
   },
   {
    "s": "BISHI",
    "t": "New student, I think."
   },
   {
    "s": "",
    "t": "Ayushman glances up. For a second, the room seems to become quieter. The girl notices an empty seat near the window and walks towards it."
   },
   {
    "s": "AYUSHMAN (THOUGHT)",
    "t": "I’ve seen hundreds of people walk into this classroom. So why did I notice her?"
   },
   {
    "s": "",
    "t": "She drops a pen. It rolls near Ayushman’s shoe."
   },
   {
    "choice": "The first impression",
    "n": 1,
    "opts": [
     {
      "t": "Pick up the pen and return it with a friendly greeting.",
      "e": {
       "SANCHITA_TRUST": 1,
       "COURAGE": 1
      },
      "lines": [
       {
        "s": "AYUSHMAN",
        "t": "Hey, you dropped this."
       },
       {
        "s": "SANCHITA",
        "t": "Oh! Thank you. I’m Sanchita."
       },
       {
        "s": "AYUSHMAN",
        "t": "Ayushman."
       }
      ]
     },
     {
      "t": "Pick it up and quietly place it on her desk.",
      "e": {},
      "lines": [
       {
        "s": "",
        "t": "Sanchita finds the pen on her desk and looks back."
       },
       {
        "s": "SANCHITA",
        "t": "Was this yours? ...Oh, you picked it up? Thanks."
       },
       {
        "s": "",
        "t": "Ayushman gives a small nod."
       }
      ]
     },
     {
      "t": "Say nothing and let someone else return it.",
      "e": {},
      "lines": [
       {
        "s": "",
        "t": "Another student returns the pen. Sanchita thanks them. Bishi leans closer to Ayushman."
       },
       {
        "s": "BISHI",
        "t": "You had one job."
       },
       {
        "s": "AYUSHMAN",
        "t": "I didn’t know there was a job."
       }
      ]
     }
    ]
   },
   {
    "s": "",
    "t": "All branches rejoin as the lecturer enters."
   },
   {
    "scene": "The Classroom Test",
    "set": "Same classroom. The lecturer writes a question on the board."
   },
   {
    "s": "LECTURER",
    "t": "Alright, notebooks open. Let’s see who has actually been paying attention. Ayushman, solve the first question."
   },
   {
    "s": "AYUSHMAN",
    "t": "Again, ma’am?"
   },
   {
    "s": "LECTURER",
    "t": "Yes, again. You seem very comfortable answering, so let’s keep that tradition alive."
   },
   {
    "s": "",
    "t": "Ayushman solves it while his friends try not to laugh."
   },
   {
    "s": "BISHI (WHISPERING)",
    "t": "Teacher’s favourite student."
   },
   {
    "s": "AYUSHMAN",
    "t": "I can hear you."
   },
   {
    "s": "",
    "t": "A few minutes later, Sanchita struggles to find a page in her notes. A small handwritten diagram slips out. Ayushman notices a tiny sketch of a game controller in the corner of the page."
   },
   {
    "s": "AYUSHMAN (THOUGHT)",
    "t": "Wait. Does she play games too?"
   },
   {
    "choice": "What do you do with what you noticed?",
    "n": 2,
    "opts": [
     {
      "t": "Ask her after class whether she plays games.",
      "e": {
       "CLUE_NOTE": 1,
       "SANCHITA_TRUST": 1
      },
      "lines": [
       {
        "s": "AYUSHMAN",
        "t": "I noticed the little controller in your notes. Do you play?"
       },
       {
        "s": "SANCHITA",
        "t": "Sometimes! Mostly story games. I like choosing what happens."
       },
       {
        "s": "AYUSHMAN",
        "t": "That’s oddly specific."
       },
       {
        "s": "SANCHITA",
        "t": "Because choices matter."
       }
      ]
     },
     {
      "t": "Keep the observation to yourself and focus on class.",
      "e": {},
      "lines": [
       {
        "s": "",
        "t": "Ayushman looks back at the board. He tells himself not to overthink a tiny drawing. The moment passes, but he remembers it."
       }
      ]
     },
     {
      "t": "Tell Bishi immediately.",
      "e": {
       "FRIEND_BOND": 1
      },
      "lines": [
       {
        "s": "BISHI",
        "t": "Aha. Our silent observer has discovered a fellow gamer."
       },
       {
        "s": "AYUSHMAN",
        "t": "Keep your voice down."
       }
      ]
     }
    ]
   },
   {
    "s": "",
    "t": "The bell rings. Students begin packing up."
   },
   {
    "scene": "The Walkway",
    "set": "College corridor and courtyard, afternoon. The crowd moves towards the gate."
   },
   {
    "s": "BISHI",
    "t": "Gaming café today? We need a rematch."
   },
   {
    "s": "AYUSHMAN",
    "t": "Maybe later. I have some work."
   },
   {
    "s": "BISHI",
    "t": "Your “work” has a name, doesn’t it?"
   },
   {
    "s": "AYUSHMAN",
    "t": "You’re all impossible."
   },
   {
    "s": "",
    "t": "Sanchita approaches with Aafia. She seems unsure whether to interrupt."
   },
   {
    "s": "SANCHITA",
    "t": "Ayushman? Can I ask you something?"
   },
   {
    "s": "AYUSHMAN",
    "t": "Sure. What happened?"
   },
   {
    "s": "SANCHITA",
    "t": "There are a few boys who keep waiting near the road outside the campus. They keep calling out to me. I don’t feel comfortable walking that way alone."
   },
   {
    "s": "",
    "t": "Ayushman’s expression changes. Bishi stops joking. Aafia looks relieved that Sanchita has finally told someone."
   },
   {
    "s": "AAFIA",
    "t": "We thought we should tell somebody instead of pretending it’s nothing."
   },
   {
    "s": "AYUSHMAN",
    "t": "You did the right thing."
   },
   {
    "choice": "How should Ayushman respond?",
    "n": 3,
    "opts": [
     {
      "t": "Offer to walk with Sanchita and ask the friends to come too.",
      "e": {
       "SANCHITA_TRUST": 1,
       "FRIEND_BOND": 1
      },
      "lines": [
       {
        "s": "AYUSHMAN",
        "t": "We’ll walk together. Bishi, you’re coming too. Bring Tatyam."
       },
       {
        "s": "BISHI",
        "t": "Already moving."
       }
      ]
     },
     {
      "t": "Tell her to report it to campus staff/security and offer to accompany her to do so.",
      "e": {
       "COURAGE": 1,
       "SANCHITA_TRUST": 1
      },
      "lines": [
       {
        "s": "AYUSHMAN",
        "t": "Let’s tell campus security. You shouldn’t have to change your routine because of them."
       },
       {
        "s": "SANCHITA",
        "t": "Will you come with me?"
       },
       {
        "s": "AYUSHMAN",
        "t": "Of course."
       }
      ]
     },
     {
      "t": "Promise he will handle it alone.",
      "e": {
       "COURAGE": 1
      },
      "lines": [
       {
        "s": "AYUSHMAN",
        "t": "Don’t worry. I’ll deal with it."
       },
       {
        "s": "AAFIA",
        "t": "Please don’t turn this into a solo mission. We’re asking for help, not a fight."
       },
       {
        "s": "",
        "t": "Ayushman pauses, but the promise has already been made."
       }
      ]
     }
    ]
   },
   {
    "s": "",
    "t": "The group makes a plan to leave together and stay in public, well-lit areas. No one confronts the boys."
   },
   {
    "scene": "A Small Misunderstanding",
    "set": "Campus gate, early evening. The group is walking together. Sanchita receives a message and slows down."
   },
   {
    "s": "SANCHITA",
    "t": "I might have to go home early tomorrow. There’s something happening at home."
   },
   {
    "s": "AYUSHMAN",
    "t": "Everything okay?"
   },
   {
    "s": "SANCHITA",
    "t": "I think so. I’ll explain later."
   },
   {
    "s": "",
    "t": "She walks ahead with Aafia. Ayushman watches them go."
   },
   {
    "s": "BISHI",
    "t": "You know, you can just ask her what she means. You don’t have to invent ten different explanations in your head."
   },
   {
    "s": "AYUSHMAN",
    "t": "I’m not inventing anything."
   },
   {
    "s": "BISHI",
    "t": "You’ve been staring at the same pavement for thirty seconds."
   },
   {
    "choice": "Trust or overthink?",
    "n": 4,
    "opts": [
     {
      "t": "Send a simple message: “Hope everything is okay. No pressure to explain.”",
      "e": {
       "SANCHITA_TRUST": 1
      },
      "lines": [
       {
        "s": "AYUSHMAN",
        "t": "Hope everything is okay. No pressure to explain."
       },
       {
        "s": "",
        "t": "Sanchita replies: “Thank you. I’ll tell you when I can.”"
       }
      ]
     },
     {
      "t": "Ask Bishi what he thinks is happening.",
      "e": {
       "FRIEND_BOND": 1
      },
      "lines": [
       {
        "s": "BISHI",
        "t": "Maybe it’s personal. Give her space, but don’t disappear."
       }
      ]
     },
     {
      "t": "Assume she wants distance and stop messaging.",
      "e": {},
      "lines": [
       {
        "s": "",
        "t": "Ayushman puts his phone away. He tells himself he is being respectful, but the silence leaves room for misunderstanding."
       }
      ]
     }
    ]
   },
   {
    "scene": "The Empty Classroom",
    "set": "Next afternoon. Most students have left. Rain taps against the windows. Ayushman is collecting his books when Bishi returns."
   },
   {
    "s": "BISHI",
    "t": "You’re still here?"
   },
   {
    "s": "AYUSHMAN",
    "t": "Waiting for the rain to slow down."
   },
   {
    "s": "BISHI",
    "t": "That’s convenient. Sanchita is also waiting near the library."
   },
   {
    "s": "AYUSHMAN",
    "t": "You planned this, didn’t you?"
   },
   {
    "s": "BISHI",
    "t": "I planned nothing. I merely observed the weather and the plot."
   },
   {
    "s": "",
    "t": "Ayushman laughs despite himself. He finds Sanchita near the library entrance, looking at a poster for a student storytelling event."
   },
   {
    "s": "SANCHITA",
    "t": "You came back."
   },
   {
    "s": "AYUSHMAN",
    "t": "I was already here. Technically."
   },
   {
    "s": "SANCHITA",
    "t": "Technically?"
   },
   {
    "s": "AYUSHMAN",
    "t": "It’s a long story."
   },
   {
    "s": "",
    "t": "They both laugh. The awkwardness eases."
   },
   {
    "if": {
     "flag": "CLUE_NOTE",
     "v": true
    },
    "lines": [
     {
      "s": "SANCHITA",
      "t": "I was thinking of entering this event. It’s about stories where the player makes choices. I love games like that."
     },
     {
      "s": "AYUSHMAN",
      "t": "I remembered. You had that controller sketch in your notes."
     },
     {
      "s": "SANCHITA",
      "t": "You noticed?"
     },
     {
      "s": "AYUSHMAN",
      "t": "I notice things."
     }
    ]
   },
   {
    "if": {
     "flag": "CLUE_NOTE",
     "v": false
    },
    "lines": [
     {
      "s": "SANCHITA",
      "t": "I was thinking of entering this event. It’s about stories where the player makes choices."
     },
     {
      "s": "AYUSHMAN",
      "t": "That sounds interesting."
     },
     {
      "s": "SANCHITA",
      "t": "You play games?"
     },
     {
      "s": "AYUSHMAN",
      "t": "A little."
     },
     {
      "s": "SANCHITA",
      "t": "Then you should help me brainstorm."
     }
    ]
   },
   {
    "s": "",
    "t": "Either way, Sanchita asks whether Ayushman would like to help her prepare an idea for the event."
   },
   {
    "choice": "The invitation",
    "n": 5,
    "opts": [
     {
      "t": "Say yes and suggest working with the whole friend group.",
      "e": {
       "FRIEND_BOND": 1
      },
      "lines": [
       {
        "s": "AYUSHMAN",
        "t": "Let’s bring everyone in. Bishi has a hundred ideas, even if ninety-nine are terrible."
       },
       {
        "s": "SANCHITA",
        "t": "That sounds chaotic."
       },
       {
        "s": "AYUSHMAN",
        "t": "It will be."
       }
      ]
     },
     {
      "t": "Say yes and suggest the two of them brainstorm first.",
      "e": {
       "SANCHITA_TRUST": 1
      },
      "lines": [
       {
        "s": "AYUSHMAN",
        "t": "We could start with just us. No pressure."
       },
       {
        "s": "SANCHITA",
        "t": "I’d like that."
       }
      ]
     },
     {
      "t": "Say he is too busy, but offer to share notes later.",
      "e": {},
      "lines": [
       {
        "s": "AYUSHMAN",
        "t": "I might not manage today. But I can send you some ideas."
       },
       {
        "s": "SANCHITA",
        "t": "That’s okay. Thank you."
       },
       {
        "s": "",
        "t": "She smiles, though a little disappointed."
       }
      ]
     }
    ]
   },
   {
    "scene": "The Evening Walk",
    "set": "A public street near the campus. The rain has stopped. Streetlights reflect on the wet pavement."
   },
   {
    "s": "",
    "t": "The group heads towards the main road. Sanchita is walking beside Ayushman. A motorbike passes too close to the pavement; the group instinctively steps back. The riders continue down the road without stopping."
   },
   {
    "s": "SANCHITA",
    "t": "I hate when people act like the road belongs only to them."
   },
   {
    "s": "AYUSHMAN",
    "t": "Are you alright?"
   },
   {
    "s": "SANCHITA",
    "t": "Yes. Just startled."
   },
   {
    "s": "",
    "t": "Bishi checks that everyone is together, then tries to lighten the mood."
   },
   {
    "s": "BISHI",
    "t": "New rule: nobody walks alone, and nobody lets Tatyam choose the route."
   },
   {
    "s": "TATYAM",
    "t": "My navigation is excellent."
   },
   {
    "s": "AYUSHMAN",
    "t": "You got us lost inside the campus last week."
   },
   {
    "s": "",
    "t": "They laugh. Sanchita looks at Ayushman, then down at the notebook in her hands."
   },
   {
    "s": "SANCHITA",
    "t": "Can I tell you something?"
   },
   {
    "s": "AYUSHMAN",
    "t": "Always."
   },
   {
    "s": "SANCHITA",
    "t": "I was nervous talking to you at first. You always looked like you were somewhere else."
   },
   {
    "s": "AYUSHMAN",
    "t": "I usually am. Mostly inside my own head."
   },
   {
    "s": "SANCHITA",
    "t": "I noticed. But you listen when people talk. That matters."
   },
   {
    "choice": "What does Ayushman say?",
    "n": 6,
    "opts": [
     {
      "t": "“I’m glad you feel comfortable talking to me.”",
      "e": {
       "SANCHITA_TRUST": 1
      },
      "lines": [
       {
        "s": "AYUSHMAN",
        "t": "I’m glad you feel comfortable talking to me."
       },
       {
        "s": "SANCHITA",
        "t": "I do. More than I expected."
       }
      ]
     },
     {
      "t": "“You make it easier to come out of my head.”",
      "e": {
       "SANCHITA_TRUST": 1,
       "COURAGE": 1
      },
      "lines": [
       {
        "s": "AYUSHMAN",
        "t": "You make it easier to come out of my head."
       },
       {
        "s": "",
        "t": "Sanchita looks surprised, then smiles."
       },
       {
        "s": "SANCHITA",
        "t": "That might be the nicest thing anyone has said to me this week."
       }
      ]
     },
     {
      "t": "Make a joke to hide his embarrassment.",
      "e": {},
      "lines": [
       {
        "s": "AYUSHMAN",
        "t": "That’s because my head has terrible reception."
       },
       {
        "s": "SANCHITA",
        "t": "Then I’ll try not to call during a network outage."
       },
       {
        "s": "",
        "t": "They both laugh."
       }
      ]
     }
    ]
   },
   {
    "scene": "The Message",
    "set": "Ayushman’s room, night. A desk lamp glows beside an unfinished assignment. His phone lights up."
   },
   {
    "s": "SANCHITA",
    "t": "Did you reach home?",
    "msg": 1
   },
   {
    "s": "AYUSHMAN",
    "t": "Yes. You?"
   },
   {
    "s": "SANCHITA",
    "t": "Reached. Today was nice. Thank you for not making things awkward."
   },
   {
    "s": "",
    "t": "Ayushman types, deletes, and types again."
   },
   {
    "s": "AYUSHMAN (THOUGHT)",
    "t": "Why is replying to one message harder than an entire exam?"
   },
   {
    "s": "",
    "t": "A second notification appears from Bishi: “Don’t overthink. Just be yourself.”"
   },
   {
    "s": "",
    "t": "Ayushman looks at the two conversations. He can answer Sanchita honestly, or hide behind a joke."
   },
   {
    "choice": "The message that sets the tone",
    "n": 7,
    "opts": [
     {
      "t": "“I had a good time too. We should do it again.”",
      "e": {
       "SANCHITA_TRUST": 1
      },
      "lines": [
       {
        "s": "SANCHITA",
        "t": "I’d like that :)"
       }
      ]
     },
     {
      "t": "“You don’t have to thank me. Friends look out for each other.”",
      "e": {
       "FRIENDLY": 1
      },
      "lines": [
       {
        "s": "SANCHITA",
        "t": "I’m glad we’re friends, Ayushman."
       }
      ]
     },
     {
      "t": "Send a silly meme instead of answering directly.",
      "e": {
       "FRIEND_BOND": 1
      },
      "lines": [
       {
        "s": "SANCHITA",
        "t": "That is so random 😂"
       },
       {
        "s": "",
        "t": "A moment later: “But it made me laugh.”"
       }
      ]
     }
    ]
   }
  ],
  "ends": {
   "A": {
    "title": "A new beginning",
    "lines": [
     {
      "s": "",
      "t": "The next morning, Sanchita is waiting near the college gate. She holds out a small chocolate."
     },
     {
      "s": "SANCHITA",
      "t": "For helping me yesterday. And for listening."
     },
     {
      "s": "AYUSHMAN",
      "t": "You didn’t have to."
     },
     {
      "s": "SANCHITA",
      "t": "I know. I wanted to."
     },
     {
      "s": "",
      "t": "Bishi watches from a distance and gives Ayushman an exaggerated thumbs-up. Ayushman ignores him, but cannot hide his smile."
     },
     {
      "s": "NARRATION",
      "t": "Some beginnings arrive with fireworks. Others arrive as a message, a shared walk, and a small chocolate. Ayushman did not know what this connection would become. For once, he decided not to rush ahead and name it."
     },
     {
      "s": "NEXT CHAPTER HOOK",
      "t": "Sanchita invites Ayushman to help build a story-game entry for the college event. Aafia seems to know something Sanchita has not yet said."
     }
    ]
   },
   "B": {
    "title": "Friends, for now",
    "lines": [
     {
      "s": "",
      "t": "Sanchita waves from the classroom door. “Saved you a seat. The others are already arguing about the project.”"
     },
     {
      "s": "",
      "t": "Ayushman sits beside her. The conversation is easy, without pressure or expectations."
     },
     {
      "s": "NARRATION",
      "t": "Not every connection needs to be named immediately. Sometimes friendship is the first chapter, and that is enough."
     },
     {
      "s": "NEXT CHAPTER HOOK",
      "t": "The group begins preparing for the storytelling event. A new classmate joins their team, bringing an unexpected complication."
     }
    ]
   },
   "C": {
    "title": "The unsent message",
    "lines": [
     {
      "s": "",
      "t": "Ayushman opens the chat. The last message is still there. He starts typing, then pauses. Across the courtyard, Sanchita is laughing with Aafia."
     },
     {
      "s": "BISHI",
      "t": "You know, silence can be misunderstood too."
     },
     {
      "s": "AYUSHMAN",
      "t": "I know."
     },
     {
      "s": "BISHI",
      "t": "Then don’t let fear make every decision for you."
     },
     {
      "s": "NARRATION",
      "t": "The moment has not disappeared. But the next step will be harder. Ayushman closes the phone, knowing that if he wants to be understood, he will have to speak."
     },
     {
      "s": "NEXT CHAPTER HOOK",
      "t": "Ayushman gets one more opportunity to clear the misunderstanding, but this time Sanchita may not make the first move."
     }
    ]
   },
   "D": {
    "title": "The team that showed up",
    "lines": [
     {
      "s": "",
      "t": "Tatyam, Bishi, and Ayushman sit together after class, planning the event entry. Sanchita and Aafia join them. The group argues over the title, the soundtrack, and who should present."
     },
     {
      "s": "BISHI",
      "t": "Our story needs a twist."
     },
     {
      "s": "TATYAM",
      "t": "Your ideas are the twist. They are the problem."
     },
     {
      "s": "",
      "t": "Everyone laughs. Ayushman looks around the table. Whatever happens next, he knows he will not have to face it alone."
     },
     {
      "s": "NARRATION",
      "t": "Sometimes the strongest path is not the one that leads straight to someone’s heart. It is the one that reminds you that you already have people beside you."
     }
    ]
   }
  }
 },
 "sanchita": {
  "nodes": [
   {
    "scene": "The New Classroom",
    "set": "College classroom, late morning. Sanchita enters with her notebook and scans the room for an empty seat."
   },
   {
    "s": "SANCHITA (THOUGHT)",
    "t": "New classroom. New faces. Same old challenge: find a seat without looking like I have no idea where I’m going."
   },
   {
    "s": "",
    "t": "She spots an empty seat near the window. A group of boys nearby are talking loudly about a game."
   },
   {
    "s": "BISHI",
    "t": "Bro, I’m telling you. That new game update ruined everything."
   },
   {
    "s": "TATYAM",
    "t": "Skill issue. You just can’t aim."
   },
   {
    "s": "AYUSHMAN",
    "t": "Both of you are loud enough to get us thrown out before attendance."
   },
   {
    "s": "BISHI",
    "t": "Look who’s talking. Mr. “I’ll join for one match” and disappears for three hours."
   },
   {
    "s": "AYUSHMAN",
    "t": "That is called commitment."
   },
   {
    "s": "SANCHITA (THOUGHT)",
    "t": "Okay. At least someone in this room seems normal. Maybe."
   },
   {
    "s": "",
    "t": "As she walks towards the window seat, her pen slips from her notebook and rolls across the floor. It stops near the quiet boy’s shoe. She bends to retrieve it, but he notices it too."
   },
   {
    "choice": "The first impression",
    "n": 1,
    "opts": [
     {
      "t": "Smile and thank Ayushman if he returns the pen.",
      "e": {
       "AYUSHMAN_COMFORT": 1
      },
      "lines": [
       {
        "s": "AYUSHMAN",
        "t": "Hey, you dropped this."
       },
       {
        "s": "SANCHITA",
        "t": "Oh! Thank you. I’m Sanchita."
       },
       {
        "s": "AYUSHMAN",
        "t": "Ayushman."
       },
       {
        "s": "",
        "t": "Sanchita notices that he does not try to prolong the conversation, which makes the moment easier."
       }
      ]
     },
     {
      "t": "Take the pen with a quick, shy thank-you and sit down.",
      "e": {},
      "lines": [
       {
        "s": "SANCHITA",
        "t": "Thanks."
       },
       {
        "s": "",
        "t": "She takes the pen and sits down. A small nod passes between them."
       },
       {
        "s": "SANCHITA (THOUGHT)",
        "t": "Quiet. Maybe he’s shy too."
       }
      ]
     },
     {
      "t": "Feel embarrassed and let another student return it.",
      "e": {},
      "lines": [
       {
        "s": "",
        "t": "Another student returns the pen. Sanchita thanks them and quickly takes her seat. She catches Bishi leaning towards Ayushman, teasing him about something."
       },
       {
        "s": "SANCHITA (THOUGHT)",
        "t": "Did I interrupt something? Never mind."
       }
      ]
     }
    ]
   },
   {
    "s": "",
    "t": "All branches rejoin. The lecturer enters, and Sanchita opens her notebook."
   },
   {
    "scene": "The Little Doodle",
    "set": "Same classroom, a little later. The lecturer is solving a question while students copy notes."
   },
   {
    "s": "LECTURER",
    "t": "Notebooks open. Let’s see who has been paying attention. Ayushman, solve the first question."
   },
   {
    "s": "",
    "t": "The quiet boy looks up, mildly surprised."
   },
   {
    "s": "AYUSHMAN",
    "t": "Again, ma’am?"
   },
   {
    "s": "LECTURER",
    "t": "Yes, again. You seem very comfortable answering, so let’s keep that tradition alive."
   },
   {
    "s": "",
    "t": "He solves the question. His friends try not to laugh."
   },
   {
    "s": "BISHI (WHISPERING)",
    "t": "Teacher’s favourite student."
   },
   {
    "s": "AYUSHMAN",
    "t": "I can hear you."
   },
   {
    "s": "SANCHITA (THOUGHT)",
    "t": "So he’s not completely silent. He just saves his words."
   },
   {
    "s": "",
    "t": "Sanchita turns a page. A small sketch of a game controller sits in the corner of her notes. She absent-mindedly adds a tiny star beside it. She wonders if anyone else in the class likes story-driven games."
   },
   {
    "choice": "Should Sanchita reveal her interest?",
    "n": 2,
    "opts": [
     {
      "t": "Leave the sketch visible and return to the lecture.",
      "e": {
       "GAME_CONNECTION": 1
      },
      "lines": [
       {
        "s": "",
        "t": "Sanchita leaves the page open. She notices Ayushman glance in her direction, but cannot tell whether he saw the sketch."
       }
      ]
     },
     {
      "t": "Quickly cover the sketch because it feels too personal.",
      "e": {},
      "lines": [
       {
        "s": "",
        "t": "She closes the notebook slightly."
       },
       {
        "s": "SANCHITA (THOUGHT)",
        "t": "Why am I acting like a doodle is classified information?"
       },
       {
        "s": "",
        "t": "She smiles at herself and focuses on class."
       }
      ]
     },
     {
      "t": "Add a tiny note beside it: “Choices matter.”",
      "e": {
       "GAME_CONNECTION": 1
      },
      "lines": [
       {
        "s": "",
        "t": "She writes “Choices matter” under the sketch."
       },
       {
        "s": "SANCHITA (THOUGHT)",
        "t": "If someone notices, maybe they’ll understand what kind of games I like."
       }
      ]
     }
    ]
   },
   {
    "s": "",
    "t": "The bell rings. Students begin packing up."
   },
   {
    "scene": "Something I Didn’t Want To Ignore",
    "set": "College corridor and courtyard, afternoon. Sanchita walks with Aafia while students head towards the gate."
   },
   {
    "s": "AAFIA",
    "t": "You’ve been quiet since class. Everything alright?"
   },
   {
    "s": "SANCHITA",
    "t": "I’m fine. Just thinking."
   },
   {
    "s": "AAFIA",
    "t": "That usually means you’re not fine."
   },
   {
    "s": "",
    "t": "Sanchita hesitates. She has noticed a few boys waiting near the road outside campus on more than one occasion. Their repeated calls make her uncomfortable, and she has started timing her walk to avoid being alone."
   },
   {
    "s": "SANCHITA (THOUGHT)",
    "t": "I don’t want this to become a huge scene. But I also don’t want to keep pretending it doesn’t bother me."
   },
   {
    "s": "AAFIA",
    "t": "Is it those boys near the road again?"
   },
   {
    "s": "SANCHITA",
    "t": "Yeah. They keep calling out when I pass. I hate having to think about which way I should walk."
   },
   {
    "s": "AAFIA",
    "t": "Then let’s tell someone. You shouldn’t have to manage this by yourself."
   },
   {
    "s": "",
    "t": "They approach the group of boys from the classroom. Bishi asks about a gaming café rematch. Ayushman says he may have some work. Bishi adds a teasing comment. Sanchita recognises Ayushman and wonders whether she can trust him with something serious."
   },
   {
    "choice": "Tell them, or keep it between friends?",
    "n": 3,
    "opts": [
     {
      "t": "Tell Ayushman and the group directly what has been happening.",
      "e": {
       "SELF_ADVOCACY": 1,
       "GROUP_TRUST": 1
      },
      "lines": [
       {
        "s": "SANCHITA",
        "t": "Ayushman? Can I ask you something? There are a few boys who keep waiting near the road outside campus. They keep calling out to me. I don’t feel comfortable walking that way alone."
       },
       {
        "s": "",
        "t": "Ayushman’s expression changes. Bishi stops joking."
       }
      ]
     },
     {
      "t": "Ask Aafia to explain first, then add details yourself.",
      "e": {
       "AFIAA_BOND": 1
      },
      "lines": [
       {
        "s": "AAFIA",
        "t": "We wanted to tell somebody instead of pretending it’s nothing."
       },
       {
        "s": "SANCHITA",
        "t": "I didn’t know how to bring it up. I just want to feel comfortable walking home."
       },
       {
        "s": "",
        "t": "Ayushman listens without interrupting."
       }
      ]
     },
     {
      "t": "Say nothing for now and ask Aafia to walk with you.",
      "e": {},
      "lines": [
       {
        "s": "",
        "t": "Sanchita gives Aafia a small shake of the head. They walk away together."
       },
       {
        "s": "AAFIA",
        "t": "You don’t have to explain everything to everyone, but we should still find someone who can help."
       }
      ]
     }
    ]
   },
   {
    "if": {
     "pick": 3,
     "in": "AB"
    },
    "lines": [
     {
      "s": "AYUSHMAN",
      "t": "You did the right thing."
     },
     {
      "s": "SANCHITA (THOUGHT)",
      "t": "He didn’t laugh. He didn’t make it sound silly. I think I needed that."
     }
    ]
   },
   {
    "scene": "What Kind Of Help?",
    "set": "Near the campus gate, late afternoon. The group discusses a safe plan for leaving campus."
   },
   {
    "s": "AAFIA",
    "t": "We should make sure we don’t have to walk that stretch alone."
   },
   {
    "s": "BISHI",
    "t": "We can all leave together. No need to make this complicated."
   },
   {
    "s": "AYUSHMAN",
    "t": "We can also tell campus security so they know what’s happening."
   },
   {
    "s": "SANCHITA (THOUGHT)",
    "t": "I’m relieved they’re taking me seriously. But I don’t want anyone turning this into a confrontation. I just want the behaviour to stop and to feel safe."
   },
   {
    "s": "",
    "t": "Tatyam nods, unusually serious. The group agrees to stay together in public, well-lit areas and seek support from campus staff/security. Nobody plans to confront the boys."
   },
   {
    "choice": "What support feels right?",
    "n": 4,
    "opts": [
     {
      "t": "Ask the group to walk together for now.",
      "e": {
       "GROUP_TRUST": 1
      },
      "lines": [
       {
        "s": "SANCHITA",
        "t": "Could we just leave together for a few days? I’d feel better."
       },
       {
        "s": "BISHI",
        "t": "Done. We’ll coordinate."
       }
      ]
     },
     {
      "t": "Ask Ayushman and Aafia to accompany you to campus staff/security.",
      "e": {
       "SELF_ADVOCACY": 1,
       "AFIAA_BOND": 1
      },
      "lines": [
       {
        "s": "SANCHITA",
        "t": "I think we should tell campus security. Will you both come with me?"
       },
       {
        "s": "AAFIA",
        "t": "Of course."
       },
       {
        "s": "AYUSHMAN",
        "t": "You shouldn’t have to change your routine because of them."
       }
      ]
     },
     {
      "t": "Say you can manage alone, even though you are still uncomfortable.",
      "e": {},
      "lines": [
       {
        "s": "SANCHITA",
        "t": "It’s okay. I’ll manage."
       },
       {
        "s": "",
        "t": "AFIAA looks at her carefully."
       },
       {
        "s": "AAFIA",
        "t": "You don’t have to act brave for us."
       }
      ]
     }
    ]
   },
   {
    "s": "",
    "t": "All branches rejoin with a practical plan. The scene stays focused on support, not retaliation."
   },
   {
    "scene": "The Message I Almost Didn’t Send",
    "set": "Campus gate, early evening. Sanchita receives a message from home and slows down."
   },
   {
    "s": "SANCHITA",
    "t": "I might have to go home early tomorrow. There’s something happening at home."
   },
   {
    "s": "AYUSHMAN",
    "t": "Everything okay?"
   },
   {
    "s": "SANCHITA",
    "t": "I think so. I’ll explain later."
   },
   {
    "s": "",
    "t": "She walks a little ahead with Aafia. She has not decided how much to share. It is not that she distrusts Ayushman; she simply does not want to explain something personal before she is ready."
   },
   {
    "s": "SANCHITA (THOUGHT)",
    "t": "I hope he doesn’t think I’m pushing him away. But I also hope he understands that “later” really means later."
   },
   {
    "s": "",
    "t": "That evening, her phone lights up. A message from Ayushman appears: “Hope everything is okay. No pressure to explain.”"
   },
   {
    "choice": "How does Sanchita respond?",
    "n": 5,
    "opts": [
     {
      "t": "Reply honestly: “Thank you. I’ll tell you when I can.”",
      "e": {
       "AYUSHMAN_COMFORT": 1
      },
      "lines": [
       {
        "s": "SANCHITA",
        "t": "Thank you. I’ll tell you when I can."
       },
       {
        "s": "",
        "t": "She feels relieved that she has set a boundary without shutting him out."
       }
      ]
     },
     {
      "t": "Reply with a light joke to avoid the serious topic.",
      "e": {},
      "lines": [
       {
        "s": "SANCHITA",
        "t": "Don’t worry, it’s just a family-side quest."
       },
       {
        "s": "",
        "t": "She adds a laughing emoji. AYUSHMAN replies with a small joke. She smiles, though she knows she has postponed the real conversation."
       }
      ]
     },
     {
      "t": "Leave the message unanswered until she feels ready.",
      "e": {},
      "lines": [
       {
        "s": "",
        "t": "She places the phone beside her notebook."
       },
       {
        "s": "SANCHITA (THOUGHT)",
        "t": "I’ll reply tomorrow. I just need a little time."
       }
      ]
     }
    ]
   },
   {
    "scene": "Rain At The Library",
    "set": "Next afternoon. Rain taps against the classroom windows. Sanchita waits near the library entrance, looking at a poster for a student storytelling event."
   },
   {
    "s": "SANCHITA (THOUGHT)",
    "t": "A story where the player makes choices. Different paths, different endings. That’s exactly the kind of thing I like."
   },
   {
    "s": "",
    "t": "Aafia has gone to meet someone, and Sanchita is reading the event poster when she hears footsteps."
   },
   {
    "s": "BISHI",
    "t": "You’re still here?"
   },
   {
    "s": "AYUSHMAN",
    "t": "Waiting for the rain to slow down."
   },
   {
    "s": "BISHI",
    "t": "That’s convenient. Sanchita is also waiting near the library."
   },
   {
    "s": "AYUSHMAN",
    "t": "You planned this, didn’t you?"
   },
   {
    "s": "BISHI",
    "t": "I planned nothing. I merely observed the weather and the plot."
   },
   {
    "s": "",
    "t": "Sanchita tries not to laugh. Ayushman approaches."
   },
   {
    "s": "SANCHITA",
    "t": "You came back."
   },
   {
    "s": "AYUSHMAN",
    "t": "I was already here. Technically."
   },
   {
    "s": "SANCHITA",
    "t": "Technically?"
   },
   {
    "s": "AYUSHMAN",
    "t": "It’s a long story."
   },
   {
    "s": "",
    "t": "They laugh. The awkwardness from the previous day begins to fade."
   },
   {
    "if": {
     "flag": "GAME_CONNECTION",
     "v": true
    },
    "lines": [
     {
      "s": "SANCHITA",
      "t": "I was thinking of entering this event. It’s about stories where the player makes choices. I love games like that."
     },
     {
      "s": "AYUSHMAN",
      "t": "I noticed the controller sketch in your notes."
     },
     {
      "s": "SANCHITA",
      "t": "You noticed?"
     },
     {
      "s": "AYUSHMAN",
      "t": "I notice things."
     },
     {
      "s": "SANCHITA (THOUGHT)",
      "t": "That was unexpectedly sweet. He remembered a tiny detail."
     }
    ]
   },
   {
    "if": {
     "flag": "GAME_CONNECTION",
     "v": false
    },
    "lines": [
     {
      "s": "SANCHITA",
      "t": "I was thinking of entering this event. It’s about stories where the player makes choices."
     },
     {
      "s": "AYUSHMAN",
      "t": "That sounds interesting."
     },
     {
      "s": "SANCHITA",
      "t": "Do you play games?"
     },
     {
      "s": "AYUSHMAN",
      "t": "A little."
     },
     {
      "s": "SANCHITA",
      "t": "Then you should help me brainstorm."
     }
    ]
   },
   {
    "choice": "Invite him into your idea",
    "n": 6,
    "opts": [
     {
      "t": "Invite the whole friend group to help with the event.",
      "e": {
       "GROUP_TRUST": 1
      },
      "lines": [
       {
        "s": "SANCHITA",
        "t": "Maybe all of you could help. Bishi seems like he has a hundred ideas."
       },
       {
        "s": "AYUSHMAN",
        "t": "Ninety-nine are terrible."
       },
       {
        "s": "SANCHITA",
        "t": "Then we only need one good one."
       }
      ]
     },
     {
      "t": "Ask Ayushman to brainstorm with you first.",
      "e": {
       "AYUSHMAN_COMFORT": 1
      },
      "lines": [
       {
        "s": "SANCHITA",
        "t": "Would you like to brainstorm with me first? Just us, maybe."
       },
       {
        "s": "AYUSHMAN",
        "t": "Sure. No pressure."
       },
       {
        "s": "SANCHITA (THOUGHT)",
        "t": "I’m glad I asked."
       }
      ]
     },
     {
      "t": "Say you will think about it and decide later.",
      "e": {},
      "lines": [
       {
        "s": "SANCHITA",
        "t": "Let me think about it and I’ll tell you."
       },
       {
        "s": "AYUSHMAN",
        "t": "Of course."
       },
       {
        "s": "",
        "t": "She appreciates that he does not push for an answer."
       }
      ]
     }
    ]
   },
   {
    "scene": "The Walk Home",
    "set": "A public street near campus. The rain has stopped. Streetlights reflect on the wet pavement."
   },
   {
    "s": "",
    "t": "The group starts walking together. A motorbike passes too close to the pavement. Everyone steps back. The riders continue on without stopping."
   },
   {
    "s": "SANCHITA",
    "t": "I hate when people act like the road belongs only to them."
   },
   {
    "s": "AYUSHMAN",
    "t": "Are you alright?"
   },
   {
    "s": "SANCHITA",
    "t": "Yes. Just startled."
   },
   {
    "s": "",
    "t": "Bishi checks that everyone is together, then tries to lighten the mood."
   },
   {
    "s": "BISHI",
    "t": "New rule: nobody walks alone, and nobody lets Tatyam choose the route."
   },
   {
    "s": "TATYAM",
    "t": "My navigation is excellent."
   },
   {
    "s": "AYUSHMAN",
    "t": "You got us lost inside the campus last week."
   },
   {
    "s": "",
    "t": "Everyone laughs. Sanchita notices how naturally Ayushman checks whether she is alright. She wonders if he is simply considerate with everyone, or if he has started to feel comfortable around her."
   },
   {
    "s": "SANCHITA",
    "t": "Can I tell you something?"
   },
   {
    "s": "AYUSHMAN",
    "t": "Always."
   },
   {
    "s": "SANCHITA",
    "t": "I was nervous talking to you at first. You always looked like you were somewhere else."
   },
   {
    "s": "AYUSHMAN",
    "t": "I usually am. Mostly inside my own head."
   },
   {
    "s": "SANCHITA",
    "t": "I noticed. But you listen when people talk. That matters."
   },
   {
    "s": "",
    "t": "Sanchita realises she has said more than she planned. For once, she does not regret it."
   },
   {
    "choice": "How honest should Sanchita be?",
    "n": 7,
    "opts": [
     {
      "t": "“I’m glad we started talking.”",
      "e": {
       "AYUSHMAN_COMFORT": 1
      },
      "lines": [
       {
        "s": "SANCHITA",
        "t": "I’m glad we started talking."
       },
       {
        "s": "AYUSHMAN",
        "t": "Me too."
       },
       {
        "s": "",
        "t": "She looks away at the streetlights, smiling."
       }
      ]
     },
     {
      "t": "“You make it easier to talk about things I usually keep to myself.”",
      "e": {
       "AYUSHMAN_COMFORT": 1,
       "SELF_ADVOCACY": 1
      },
      "lines": [
       {
        "s": "SANCHITA",
        "t": "You make it easier to talk about things I usually keep to myself."
       },
       {
        "s": "",
        "t": "Ayushman looks surprised, then answers softly: “I’m glad you feel that way.”"
       }
      ]
     },
     {
      "t": "Make a joke to hide her embarrassment.",
      "e": {},
      "lines": [
       {
        "s": "SANCHITA",
        "t": "You’re not as mysterious as you think."
       },
       {
        "s": "AYUSHMAN",
        "t": "I never claimed to be mysterious."
       },
       {
        "s": "SANCHITA",
        "t": "Good. Mystery is exhausting."
       },
       {
        "s": "",
        "t": "They laugh."
       }
      ]
     }
    ]
   },
   {
    "scene": "One Last Message",
    "set": "Sanchita’s room, night. Her notebook is open beside the phone. The little controller sketch is visible."
   },
   {
    "s": "",
    "t": "Her phone lights up. Ayushman asks whether she reached home. She replies that she has. A moment later, another message arrives: “Today was nice.”"
   },
   {
    "s": "SANCHITA (THOUGHT)",
    "t": "I could say the same. It is only a message. Why am I reading it three times?"
   },
   {
    "s": "",
    "t": "She types a reply, deletes it, then looks at the sketch in her notebook. She thinks about the day: the first pen, the quiet boy, the way he listened, and the group that did not make her feel silly for asking for help."
   },
   {
    "choice": "The reply",
    "n": 8,
    "opts": [
     {
      "t": "“I had a good time too. We should do it again.”",
      "e": {
       "AYUSHMAN_COMFORT": 1
      },
      "lines": [
       {
        "s": "SANCHITA",
        "t": "I had a good time too. We should do it again."
       },
       {
        "s": "AYUSHMAN",
        "t": "I’d like that."
       },
       {
        "s": "",
        "t": "Sanchita places the phone down, smiling at the simple honesty of it."
       }
      ]
     },
     {
      "t": "“You don’t have to thank me. Friends look out for each other.”",
      "e": {
       "FRIENDLY": 1
      },
      "lines": [
       {
        "s": "SANCHITA",
        "t": "You don’t have to thank me. Friends look out for each other."
       },
       {
        "s": "AYUSHMAN",
        "t": "That’s true."
       },
       {
        "s": "",
        "t": "She feels comfortable letting the connection grow without naming it."
       }
      ]
     },
     {
      "t": "Send a silly meme instead of answering directly.",
      "e": {},
      "lines": [
       {
        "s": "",
        "t": "She sends a ridiculous meme. AYUSHMAN replies: “That is so random.”"
       },
       {
        "s": "SANCHITA",
        "t": "But it made you laugh."
       },
       {
        "s": "",
        "t": "She is happy to have made him smile, even if she avoided the direct answer."
       }
      ]
     }
    ]
   }
  ],
  "ends": {
   "A": {
    "title": "A little more than a hello",
    "lines": [
     {
      "s": "",
      "t": "The next morning, Sanchita reaches the college gate a little earlier than usual. She has a small chocolate in her bag. She spots Ayushman and walks over."
     },
     {
      "s": "SANCHITA",
      "t": "Hey. I brought this for you."
     },
     {
      "s": "AYUSHMAN",
      "t": "For me?"
     },
     {
      "s": "SANCHITA",
      "t": "For listening. And for yesterday."
     },
     {
      "s": "AYUSHMAN",
      "t": "You didn’t have to."
     },
     {
      "s": "SANCHITA",
      "t": "I know. I wanted to."
     },
     {
      "s": "",
      "t": "From a distance, Bishi notices them and gives Ayushman an exaggerated thumbs-up. Sanchita catches it and laughs."
     },
     {
      "s": "NARRATION",
      "t": "I used to think the beginning of a story had to be something extraordinary. But maybe it can be a small kindness, a shared walk, and a person who remembers the little things. I don’t know what happens next. This time, I want to find out."
     },
     {
      "s": "NEXT CHAPTER HOOK",
      "t": "Sanchita asks Ayushman to help with the college storytelling event. Aafia notices how often Sanchita smiles at her phone—and decides to ask what is going on."
     }
    ]
   },
   "B": {
    "title": "Friends, and that’s a good start",
    "lines": [
     {
      "s": "",
      "t": "Sanchita enters the classroom and spots Ayushman. She waves and points to the empty seat beside her."
     },
     {
      "s": "SANCHITA",
      "t": "Saved you a seat. The others are already arguing about the project."
     },
     {
      "s": "AYUSHMAN",
      "t": "That sounds dangerous."
     },
     {
      "s": "SANCHITA",
      "t": "It is. Come help us."
     },
     {
      "s": "NARRATION",
      "t": "I don’t need to know what this connection will become. Right now, I have a friend I can talk to, a group that makes ordinary days fun, and a story I want to continue."
     }
    ]
   },
   "C": {
    "title": "The message i kept to myself",
    "lines": [
     {
      "s": "",
      "t": "Sanchita opens the chat. She starts typing, then stops. Across the courtyard the next day, she sees Ayushman talking with Bishi. He looks over, but neither of them approaches."
     },
     {
      "s": "AAFIA",
      "t": "You know, he might not understand what you’re thinking if you never tell him."
     },
     {
      "s": "SANCHITA",
      "t": "I know. I just didn’t know how to say it."
     },
     {
      "s": "AAFIA",
      "t": "You don’t have to say everything at once. Just be honest."
     },
     {
      "s": "NARRATION",
      "t": "I thought staying quiet would make things simpler. Instead, it left a space where both of us could misunderstand each other. The story isn’t over, but the next page will need a little courage."
     },
     {
      "s": "NEXT CHAPTER HOOK",
      "t": "Sanchita decides whether to send the first message—or wait and see if Ayushman does."
     }
    ]
   },
   "D": {
    "title": "The people who showed up",
    "lines": [
     {
      "s": "",
      "t": "The group gathers after class to plan the storytelling event. Bishi has several chaotic ideas. Tatyam rejects most of them. Aafia and Sanchita try to keep the discussion on track."
     },
     {
      "s": "BISHI",
      "t": "Our story needs a twist."
     },
     {
      "s": "TATYAM",
      "t": "Your ideas are the twist. They are the problem."
     },
     {
      "s": "SANCHITA",
      "t": "I think we should keep both of them away from the script."
     },
     {
      "s": "",
      "t": "Everyone laughs."
     },
     {
      "s": "NARRATION",
      "t": "I came to this college thinking I would have to figure everything out on my own. I was wrong. Sometimes the best part of a new beginning is discovering the people who are willing to stand beside you."
     }
    ]
   }
  }
 }
};
