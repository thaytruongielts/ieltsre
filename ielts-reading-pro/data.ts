
import { TestData } from './types';

export const ieltsTestData: TestData = {
  passages: [
    {
      id: 1,
      title: "How tennis rackets have changed",
      content: [
        "In 2016, the British professional tennis player Andy Murray was ranked as the world’s number one. It was an incredible achievement by any standard – made even more remarkable by the fact that he did this during a period considered to be one of the strongest in the sport’s history, competing against the likes of Rafael Nadal, Roger Federer and Novak Djokovic, to name just a few. Yet five years previously, he had been regarded as a talented outsider who entered but never won the major tournaments.",
        "Of the changes that account for this transformation, one was visible and widely publicised: in 2011, Murray invited former number one player Ivan Lendl onto his coaching team – a valuable addition that had a visible impact on the player’s playing style. Another change was so subtle as to pass more or less unnoticed. Like many players, Murray has long preferred a racket that consists of two types of string: one for the mains (verticals) and another for the crosses (horizontals). While he continued to use natural string in the crosses, in 2012 he switched to a synthetic string for the mains. A small change, perhaps, but its importance should not be underestimated.",
        "The modification that Murray made is just one of a number of options available to players looking to tweak their rackets in order to improve their games. ‘Touring professionals have their rackets customised to their specific needs,’ says Colin Triplow, a UK-based professional racket stringer. ‘It’s a highly important part of performance maximisation.’ Consequently, the specific rackets used by the world’s elite are not actually readily available to the public; rather, each racket is individually made to suit the player who uses it. Take the US professional tennis players Mike and Bob Bryan, for example: ‘We’re very particular with our racket specifications,’ they say. ‘All our rackets are sent from our manufacturer to Tampa, Florida, where our frames go through a . . . thorough customisation process.’ They explain how they have adjusted not only racket length, but even experimented with different kinds of paint. The rackets they use now weigh more than the average model and also have a denser string pattern (i.e. more crosses and mains).",
        "The primary reason for these modifications is simple: as the line between winning and losing becomes thinner and thinner, even these slight changes become more and more important. As a result, players and their teams are becoming increasingly creative with the modifications to their rackets as they look to maximise their competitive advantage.",
        "Racket modifications mainly date back to the 1970s, when the amateur German tennis player Werner Fischer started playing with the so-called spaghetti-strung racket. It created a string bed that generated so much topspin that it was quickly banned by the International Tennis Federation. However, within a decade or two, racket modification became a regularity. Today it is, in many ways, an aspect of the game that is equal in significance to nutrition or training.",
        "Modifications can be divided into two categories: those to the string bed and those to the racket frame. The former is far more common than the latter: the choice of the strings and the tension with which they are installed is something that nearly all professional players experiment with. They will continually change it depending on various factors including the court surface, climatic conditions, and game styles. Some will even change it depending on how they feel at the time.",
        "At one time, all tennis rackets were strung with natural gut made from the outer layer of sheep or cow intestines. This all changed in the early 1990s with the development of synthetic strings that were cheaper and more durable. They are made from three materials: nylon (relatively durable and affordable), Kevlar (too stiff to be used alone) or co-polyester (polyester combined with additives that enhance its performance). Even so, many professional players continue to use a ‘hybrid set-up’, where a combination of both synthetic and natural strings are used.",
        "Of the synthetics, co-polyester is by far the most widely used. It’s a perfect fit for the style of tennis now played, where players tend to battle it out from the back of the court rather than coming to the net. Studies indicate that the average spin from a co-polyester string is 25% greater than that from natural string or other synthetics. In a sense, the development of co-polyester strings has revolutionised the game.",
        "However, many players go beyond these basic adjustments to the strings and make changes to the racket frame itself. For example, much of the serving power of US professional player Pete Sampras was attributed to the addition of four to five lead weights onto his rackets, and today many professionals have the weight adjusted during the manufacturing process.",
        "Other changes to the frame involve the handle. Players have individual preferences for the shape of the handle and some will have the handle of one racket moulded onto the frame of a different racket. Other players make different changes. The professional Portuguese player Gonçalo Oliveira replaced the original grips of his rackets with something thinner because they had previously felt uncomfortable to hold.",
        "Racket customisation and modification have pushed the standards of the game to greater levels that few could have anticipated in the days of natural strings and heavy, wooden frames, and it’s exciting to see what further developments there will be in the future."
      ],
      questionGroups: [
        {
          id: "p1-q1",
          title: "Questions 1–7",
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE, FALSE or NOT GIVEN.",
          questions: [
            { id: 1, number: "1", type: "TRUE_FALSE_NOT_GIVEN", questionText: "People had expected Andy Murray to become the world’s top tennis player for at least five years before 2016.", correctAnswers: ["FALSE"] },
            { id: 2, number: "2", type: "TRUE_FALSE_NOT_GIVEN", questionText: "The change that Andy Murray made to his rackets attracted a lot of attention.", correctAnswers: ["FALSE"] },
            { id: 3, number: "3", type: "TRUE_FALSE_NOT_GIVEN", questionText: "Most of the world’s top players take a professional racket stringer on tour with them.", correctAnswers: ["NOT GIVEN"] },
            { id: 4, number: "4", type: "TRUE_FALSE_NOT_GIVEN", questionText: "Mike and Bob Bryan use rackets that are light in comparison to the majority of rackets.", correctAnswers: ["FALSE"] },
            { id: 5, number: "5", type: "TRUE_FALSE_NOT_GIVEN", questionText: "Werner Fischer played with a spaghetti-strung racket that he designed himself.", correctAnswers: ["NOT GIVEN"] },
            { id: 6, number: "6", type: "TRUE_FALSE_NOT_GIVEN", questionText: "The weather can affect how professional players adjust the strings on their rackets.", correctAnswers: ["TRUE"] },
            { id: 7, number: "7", type: "TRUE_FALSE_NOT_GIVEN", questionText: "It was believed that the change Pete Sampras made to his rackets contributed to his strong serve.", correctAnswers: ["TRUE"] }
          ]
        },
        {
          id: "p1-q2",
          title: "Questions 8–13",
          instruction: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          questions: [
            { id: 8, number: "8", type: "COMPLETION", questionText: "Mike and Bob Bryan made changes to the types of ________ used on their racket frames.", correctAnswers: ["paint"] },
            { id: 9, number: "9", type: "COMPLETION", questionText: "Players were not allowed to use the spaghetti-strung racket because of the amount of ________ it created.", correctAnswers: ["topspin"] },
            { id: 10, number: "10", type: "COMPLETION", questionText: "Changes to rackets can be regarded as being as important as players’ diets or the ________ they do.", correctAnswers: ["training"] },
            { id: 11, number: "11", type: "COMPLETION", questionText: "All rackets used to have natural strings made from the ________ of animals.", correctAnswers: ["intestines", "gut"] },
            { id: 12, number: "12", type: "COMPLETION", questionText: "Pete Sampras had metal ________ put into the frames of his rackets.", correctAnswers: ["weights"] },
            { id: 13, number: "13", type: "COMPLETION", questionText: "Gonçalo Oliveira changed the ________ on his racket handles.", correctAnswers: ["grips"] }
          ]
        }
      ]
    },
    {
      id: 2,
      title: "The pirates of the ancient Mediterranean",
      subtitle: "In the first and second millennia BCE, pirates sailed around the Mediterranean, attacking ships and avoiding pursuers",
      content: [
        "[A] When one mentions pirates, an image springs to most people’s minds of a crew of misfits, daredevils and adventurers in command of a tall sailing ship in the Caribbean Sea. Yet from the first to the third millennium BCE, thousands of years before these swashbucklers began spreading fear across the Caribbean, pirates prowled the Mediterranean, raiding merchant ships and threatening vital trade routes. However, despite all efforts and the might of various ancient states, piracy could not be stopped. The situation remained unchanged for thousands of years. Only when the pirates directly threatened the interests of ancient Rome did the Roman Republic organise a massive fleet to eliminate piracy. Under the command of the Roman general Pompey, Rome eradicated piracy, transforming the Mediterranean into ‘Mare Nostrum’ (Our Sea).",
        "[B] Although piracy in the Mediterranean is first recorded in ancient Egypt during the reign of Pharaoh Amenhotep III (c 1390–1353 BCE), it is reasonable to assume it predated this powerful civilisation. This is partly due to the great importance the Mediterranean held at this time, and partly due to its geography. While the Mediterranean region is predominantly fertile, some parts are rugged and hilly, even mountainous. In the ancient times, the inhabitants of these areas relied heavily on marine resources, including fish and salt. Most had their own boats, possessed good seafaring skills, and unsurpassed knowledge of the local coastline and sailing routes. Thus, it is not surprising that during hardships, these men turned to piracy. Geography itself further benefited the pirates, with the numerous coves along the coast providing places for them to hide their boats and strike undetected. Before the invention of ocean-going caravels in the 15th century, ships could not easily cross long distances over open water. Thus, in the ancient world most were restricted to a few well-known navigable routes that followed the coastline. Caught in a trap, a slow merchant ship laden with goods had no other option but to surrender. In addition, knowledge of the local area helped the pirates to avoid retaliation once a state fleet arrived.",
        "[C] One should also add that it was not unknown in the first and second millennia BCE for governments to resort to pirates’ services, especially during wartime, employing their skills and numbers against their opponents. A pirate fleet would serve in the first wave of attack, preparing the way for the navy. Some of the regions were known for providing safe harbours to pirates, who, in return, boosted the local economy.",
        "[D] The first known record of a named group of Mediterranean pirates, made during the rule of ancient Egyptian Pharaoh Akhenaten (c 1353–1336 BCE), was in the Amarna Letters. These were extracts of diplomatic correspondence between the pharaoh and his allies, and covered many pressing issues, including piracy. It seems the pharaoh was troubled by two distinct pirate groups, the Lukka and the Sherden. Despite the Egyptian fleet’s best efforts, the pirates continued to cause substantial disruption to regional commerce. In the letters, the king of Alashiya (modern Cyprus) rejected Akhenaten’s claims of a connection with the Lukka (based in modern-day Turkey). The king assured Akhenaten he was prepared to punish any of his subjects involved in piracy.",
        "[E] The ancient Greek world’s experience of piracy was different from that of Egyptian rulers. While Egypt’s power was land-based, the ancient Greeks relied on the Mediterranean in almost all aspects of life, from trade to warfare. Interestingly, in his works the Iliad and the Odyssey, the ancient Greek writer Homer not only condones, but praises the lifestyle and actions of pirates. The opinion remained unchanged in the following centuries. The ancient Greek historian Thucydides, for instance, glorified pirates’ daring attacks on ships or even cities. For Greeks, piracy was a part of everyday life. Even high-ranking members of the state were not beyond engaging in such activities. According to the Greek orator Demosthenes, in 355 BCE, Athenian ambassadors made a detour from their official travel to capture a ship sailing from Egypt, taking the wealth found onboard for themselves! The Greeks’ liberal approach towards piracy does not mean they always tolerated it, but attempts to curtail piracy were hampered by the large number of pirates operating in the Mediterranean.",
        "[F] The rising power of ancient Rome required the Roman Republic to deal with piracy in the Mediterranean. While piracy was a serious issue for the Republic, Rome profited greatly from its existence. Pirate raids provided a steady source of slaves, essential for Rome’s agriculture and mining industries. But this arrangement could work only while the pirates left Roman interests alone. Pirate attacks on grain ships, which were essential to Roman citizens, led to angry voices in the Senate, demanding punishment of the culprits. Rome, however, did nothing, further encouraging piracy. By the 1st century BCE, emboldened pirates kidnapped prominent Roman dignitaries, asking for a large ransom to be paid. Their most famous hostage was none other than Julius Caesar, captured in 75 BCE.",
        "[G] By now, Rome was well aware that pirates had outlived their usefulness. The time had come for concerted action. In 67 BCE, a new law granted Pompey vast funds to combat the Mediterranean menace. Taking personal command, Pompey divided the entire Mediterranean into 13 districts, assigning a fleet and commander to each. After cleansing one district of pirates, the fleet would join another in the next district. The process continued until the entire Mediterranean was free of pirates. Although thousands of pirates died at the hands of Pompey’s troops, as a long-term solution to the problem, many more were offered land in fertile areas located far from the sea. Instead of a maritime menace, Rome got productive farmers that further boosted its economy."
      ],
      questionGroups: [
        {
          id: "p2-q1",
          title: "Questions 14–19",
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Which paragraph contains the following information?",
          questions: [
            { id: 14, number: "14", type: "MATCHING", questionText: "a reference to a denial of involvement in piracy", correctAnswers: ["D"] },
            { id: 15, number: "15", type: "MATCHING", questionText: "details of how a campaign to eradicate piracy was carried out", correctAnswers: ["G"] },
            { id: 16, number: "16", type: "MATCHING", questionText: "a mention of the circumstances in which states in the ancient world would make use of pirates", correctAnswers: ["C"] },
            { id: 17, number: "17", type: "MATCHING", questionText: "a reference to how people today commonly view pirates", correctAnswers: ["A"] },
            { id: 18, number: "18", type: "MATCHING", questionText: "an explanation of how some people were encouraged not to return to piracy", correctAnswers: ["G"] },
            { id: 19, number: "19", type: "MATCHING", questionText: "a mention of the need for many sailing vessels to stay relatively close to land", correctAnswers: ["B"] }
          ]
        },
        {
          id: "p2-q2",
          title: "Questions 20 and 21",
          instruction: "Choose TWO letters, A–E. Which TWO of the following statements does the writer make about inhabitants of the Mediterranean region in the ancient world?",
          questions: [
            { id: 20, number: "20-21", type: "PICK_TWO", options: ["A", "B", "C", "D", "E"], questionText: "A They often used stolen vessels to carry out pirate attacks. | B They managed to escape capture by the authorities because they knew the area so well. | C They paid for information about the routes merchant ships would take. | D They depended more on the sea for their livelihood than on farming. | E They stored many of the goods taken in pirate attacks in coves along the coastline.", correctAnswers: ["B", "D"] }
          ]
        },
        {
          id: "p2-q3",
          title: "Questions 22 and 23",
          instruction: "Choose TWO letters, A–E. Which TWO of the following statements does the writer make about piracy and ancient Greece?",
          questions: [
            { id: 22, number: "22-23", type: "PICK_TWO", options: ["A", "B", "C", "D", "E"], questionText: "A The state estimated that very few people were involved in piracy. | B Attitudes towards piracy changed shortly after the Iliad and the Odyssey were written. | C Important officials were known to occasionally take part in piracy. | D Every citizen regarded pirate attacks on cities as unacceptable. | E A favourable view of piracy is evident in certain ancient Greek texts.", correctAnswers: ["C", "E"] }
          ]
        },
        {
          id: "p2-q4",
          title: "Questions 24–26",
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          questions: [
            { id: 24, number: "24", type: "COMPLETION", questionText: "However, attacks on vessels transporting ________ to Rome resulted in calls for...", correctAnswers: ["grain"] },
            { id: 25, number: "25", type: "COMPLETION", questionText: "...calls for ________ for the pirates responsible.", correctAnswers: ["punishment"] },
            { id: 26, number: "26", type: "COMPLETION", questionText: "Nevertheless, piracy continued, with some pirates demanding a ________ for the return of the Roman officials they captured.", correctAnswers: ["ransom"] }
          ]
        }
      ]
    },
    {
      id: 3,
      title: "The persistence and peril of misinformation",
      subtitle: "Brian Southwell looks at how human brains verify information and discusses some of the challenges of battling widespread falsehoods",
      content: [
        "Misinformation – both deliberately promoted and accidentally shared – is perhaps an inevitable part of the world in which we live, but it is not a new problem. People likely have lied to one another for roughly as long as verbal communication has existed. Deceiving others can offer an apparent opportunity to gain strategic advantage, to motivate others to action, or even to protect interpersonal bonds. Moreover, people inadvertently have been sharing inaccurate information with one another for thousands of years.",
        "However, we currently live in an era in which technology enables information to reach large audiences distributed across the globe, and thus the potential for immediate and widespread effects from misinformation now looms larger than in the past. Yet the means to correct misinformation might, over time, be found in those same patterns of mass communication and of the facilitated spread of information.",
        "The main worry regarding misinformation is its potential to unduly influence attitudes and behavior, leading people to think and act differently than they would if they were correctly informed, as suggested by the research teams of Stephan Lewandowsky of the University of Bristol and Elizabeth Marsh of Duke University, among others. In other words, we worry that misinformation might lead people to hold misperceptions (or false beliefs) and that these misperceptions, especially when they occur among large groups of people, may have detrimental, downstream consequences for health, social harmony, and the political climate.",
        "At least three observations related to misinformation in the contemporary mass-media environment warrant the attention of researchers, policy makers, and really everyone who watches television, listens to the radio, or reads information online. First of all, people who encounter misinformation tend to believe it, at least initially. Secondly, electronic and print media often do not block many types of misinformation before it appears in content available to large audiences. Thirdly, countering misinformation once it has enjoyed wide exposure can be a resource-intensive effort.",
        "Knowing what happens when people initially encounter misinformation holds tremendous importance for estimating the potential for subsequent problems. Although it is fairly routine for individuals to come across information that is false, the question of exactly how – and when – we mentally label information as true or false has garnered philosophical debate. The dilemma is neatly summarized by a contrast between how the 17th-century philosophers René Descartes and Baruch Spinoza described human information engagement, with conflicting predictions that only recently have been empirically tested in robust ways."
      ],
      questionGroups: [
        {
          id: "p3-q1",
          title: "Questions 27–30",
          instruction: "Choose the correct letter, A, B, C or D.",
          questions: [
            { id: 27, number: "27", type: "MULTIPLE_CHOICE", options: ["A", "B", "C", "D"], questionText: "What point does the writer make about misinformation in the first paragraph?", correctAnswers: ["D"] },
            { id: 28, number: "28", type: "MULTIPLE_CHOICE", options: ["A", "B", "C", "D"], questionText: "What does the writer say about the role of technology?", correctAnswers: ["A"] },
            { id: 29, number: "29", type: "MULTIPLE_CHOICE", options: ["A", "B", "C", "D"], questionText: "What is the writer doing in the fourth paragraph?", correctAnswers: ["C"] },
            { id: 30, number: "30", type: "MULTIPLE_CHOICE", options: ["A", "B", "C", "D"], questionText: "What point does the writer make about regulation in the USA?", correctAnswers: ["D"] }
          ]
        },
        {
          id: "p3-q2",
          title: "Questions 31–36",
          instruction: "Complete the summary using the list of phrases, A–J, below.",
          introText: "What happens when people encounter misinformation?\n\nAlthough people have 31 ........................................ to misinformation, there is debate about precisely how and when we label something as true or untrue. The philosophers Descartes and Spinoza had 32 ........................................ about how people engage with information. While Descartes believed that people accept or reject information after considering whether it is true or not, Spinoza argued that people accepted all information they encountered (and by default misinformation) and did not verify or reject it until afterwards. Moreover, Spinoza believed that a distinct 33 ........................................ is involved in these stages. Recent research has provided 34 ........................................ for Spinoza’s theory and it would appear that people accept all encountered information as if it were true, even if this is for an extremely 35 ........................................ , and do not label the information as true or false until later. This is consistent with the fact that the resources for scepticism and the resources for perceiving and encoding are in 36 ........................................ in the brain.",
          imageUrl: "https://i.ibb.co/5hJGYGrc/Screen-Shot-2026-01-29-at-21-56-47.png",
          questions: [
            { id: 31, number: "31", type: "COMPLETION", correctAnswers: ["G"] },
            { id: 32, number: "32", type: "COMPLETION", correctAnswers: ["J"] },
            { id: 33, number: "33", type: "COMPLETION", correctAnswers: ["H"] },
            { id: 34, number: "34", type: "COMPLETION", correctAnswers: ["B"] },
            { id: 35, number: "35", type: "COMPLETION", correctAnswers: ["E"] },
            { id: 36, number: "36", type: "COMPLETION", correctAnswers: ["C"] }
          ]
        },
        {
          id: "p3-q3",
          title: "Questions 37–40",
          instruction: "Do the following statements agree with the claims of the writer? Write YES, NO or NOT GIVEN.",
          questions: [
            { id: 37, number: "37", type: "YES_NO_NOT_GIVEN", questionText: "Campaigns designed to correct misinformation will fail to achieve their purpose if people are unable to understand them.", correctAnswers: ["YES"] },
            { id: 38, number: "38", type: "YES_NO_NOT_GIVEN", questionText: "Attempts to teach elementary school students about misinformation have been opposed.", correctAnswers: ["NOT GIVEN"] },
            { id: 39, number: "39", type: "YES_NO_NOT_GIVEN", questionText: "It may be possible to overcome the problem of misinformation in a relatively short period.", correctAnswers: ["NO"] },
            { id: 40, number: "40", type: "YES_NO_NOT_GIVEN", questionText: "The need to keep up with new information is hugely exaggerated in today’s world.", correctAnswers: ["NOT GIVEN"] }
          ]
        }
      ]
    }
  ]
};
