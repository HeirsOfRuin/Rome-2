// Chapter 5's Judaea (FRAME-chapter5 J2, J4, J6, J8; approved 2026-12-23): the briefing at Caesarea
// and its edges, the footing of 57 in Jerusalem at the feasts, the three ways of 59, the night
// before the feast, the credit and the posting's end. The same answers and effects as data.ts
// BRIEF, EDGE, INTO and STEPS; only the words are the place's. Words only.
//
// History (docs/HISTORY.md; Josephus, War 2.252-270, Antiquities 20.160-188; Tacitus, Histories 5.9;
// checked 2026-12-23): Felix took Eleazar son of Dinaeus "by treachery", promising him no harm, and
// sent him to Rome; the robbers he crucified were "a multitude not to be enumerated"; the Sicarii
// killed "in the day time, and in the midst of the city ... chiefly at the festivals", with daggers
// under their garments, then joined the outcry; the first killed was Jonathan the high priest, and
// the Antiquities says Felix arranged it, bribing Jonathan's friend Doras, because Jonathan kept
// telling him to govern better; the knives were short and curved, "like the Roman sicae". Jonathan's
// death before the section comes, and the Sicarius who wants out, the priests' steward and every
// name but Felix's, Jonathan's and Doras's are invented. The trail to Doras is the craft way's.

type Lines = { label: string; clean: string; price: string; wrong: string };
type PlanLines = { text: string; answers: Record<string, Lines> };
type EdgeLines = Lines & { opened: string };

/** The briefing, spring 57, at Caesarea. */
export const BRIEF_FELIX: PlanLines = { text: `Caesarea again, or for the first time: the stone harbour in the open sea, the palace on the rocks, the temples the Jews will not look at. The procurator of Judaea is Antonius Felix now, a freedman's brother, who has a king's daughter for a wife and a brother in Rome who was the richest freedman in the world, and who governs, men say in the barracks, like a king and thinks like a slave.

The man who briefs you is one of the procurator's secretaries, a Greek, quick and friendly and very tired. "The hills," he says, "are full of robbers. The procurator has taken their chief, Eleazar, the son of Dinaeus, by promising him his life, and sent him to Rome in chains, and crucified more of the rest than anyone has counted. There are more. You will hunt them." He pauses. "That is the official work."

He tells you the other. At the last feast in Jerusalem, in the Temple court, in broad day, in the middle of the crowd, somebody put a knife into the high priest Jonathan, the son of Ananus, and walked away. Nobody saw who. Since then there have been others, at every feast, always in the crowd, always a short curved knife, and always the killer standing over the body afterwards, crying out with everyone else. "They call them the knife-men," the secretary says. "The procurator would like it to stop. The procurator," he adds, without any expression at all, "is very sorry about Jonathan."

Your orders: {official} How do you make ready?`, answers: {
  ground: { label: 'Learn Jerusalem at the feasts: the gates, the courts, where the crowd is thickest.',
    clean: 'You go up to Jerusalem a month early and walk it with a tablet: the gates of the Temple, the stairs, the places in the outer court where the crowd packs so close at a feast that a man can be held up dead between the living. You mark where Jonathan fell, and the others. They are all in the same three places.',
    price: 'You walk the city, and learn the gates and the stairs. Where the knives go in, you do not yet see.',
    wrong: 'You walk the city with a tablet, a Roman soldier making notes in the Temple courts, and by the end of the week every man in Jerusalem who carries a knife knows your face.' },
  guide: { label: 'Find a man of Jerusalem who knows the city\'s factions, and will go up with you.',
    clean: 'The merchant of Caesarea knows a man: a steward of one of the high priests\' houses, a Levite, frightened since Jonathan, who would very much like the knives to stop and is willing to say so to a soldier in private. He knows which houses hate which, and who has been threatened, and who has paid.',
    price: 'You find a man who knows the city, a seller of doves at the Temple gate. He knows faces, if not names.',
    wrong: 'The man you find knows everyone in the city, and tells everyone in the city about the Roman who asked him.' },
  ready: { label: 'Drill the section for the crowd: the knife at close quarters, the man who walks away.',
    clean: 'You drill the section in the barracks yard with wooden knives and a crowd of off-duty men from the cohorts: how to see a knife come out, how to take a man in a crowd without the crowd turning on you, how to watch the one who walks away instead of the one who falls. By the end of a month they see it every time.',
    price: 'You drill them. They learn to watch hands. It is a start.',
    wrong: 'You drill them hard and a man of the section takes a wooden knife in the eye, and after that the rest are slow.' },
} };

/** The briefing's edges, opened by a clean answer, offered at the steps. */
export const EDGE_FELIX: Record<string, EdgeLines> = {
  scouted: { label: 'Use what you marked in the spring: the three places in the court where the knives go in.', clean: 'You know exactly where to stand, and it shows.', price: 'The crowd has moved since the spring; most of it holds.', wrong: 'They have learned to use other places. Nothing lost but time.', opened: 'What you learned of the courts will be useful later.' },
  guided: { label: 'Ask the steward: he knows which houses are threatened, and which have paid.', clean: 'The steward knows, and tells you, and is right.', price: 'The steward knows some of it. It is a start.', wrong: 'The steward is too frightened to say. Nothing lost but time.', opened: 'The steward will be useful later.' },
  drilled: { label: 'Take him the way you drilled it in the barracks yard.', clean: 'They do it as drilled, without a word, and nobody in the crowd sees it done.', price: 'Most of them remember. It is enough.', wrong: 'A real crowd is not the barracks yard. Nothing lost but time.', opened: 'The crowd drill will be useful later.' },
};

/** 57: a footing in Jerusalem, after the Mount of Olives. */
export const INTO_FELIX: PlanLines = { text: `After the Egyptian, the city is quiet for a while, in the way a city is quiet that is waiting. The section is billeted in the fortress at the corner of the Temple, with the cohort, and goes down into the courts at every feast and stands on the roofs of the cloisters, as the cohorts always do.

Three kinds of men matter here. There are the high priests' houses, rich and quarrelling, with their own servants and their own clubs, who hated Jonathan or mourned him, depending on the house. There are the men from the country, who come up to the feasts in their thousands and think the priests are the procurator's dogs. And somewhere among both are the men with the curved knives, who are nobody's, or everybody's, and who have not finished.

To get anything done here, you need a footing.`, answers: {
  force: { label: 'Do the official work: go out after the robbers in the hills, and make the section known for it.',
    clean: 'You go out with the procurator\'s horse into the hills north of the city and find a robbers\' camp in a cave above a wadi, and take it at dawn, eleven men and their horses and a heap of stolen goods. The procurator crucifies them on the road. In the city, men who would not have looked at a soldier stop the section in the street to ask how it was done.',
    price: 'You go out after the robbers and catch three of them, and lose a man of the section to a sling stone at the mouth of a wadi.',
    wrong: 'You go out after the robbers and spend a week in the hills catching nobody, and come back to find the procurator\'s officers laughing at you.' },
  skill: { label: 'Learn the city: who stands where at a feast, who goes into which house, who carries what.',
    clean: 'You learn Jerusalem the way a tax-farmer does: which houses quarrel with which, whose servants carry clubs, where the men from the country sleep at the feasts. And you learn the knife: short, curved, like a pruning hook, worn under the cloak on the left side by a man who keeps his right hand free. You write it all down in a hand only you can read.',
    price: 'You learn the houses and the gates. The knives are harder: you know what they look like, not who carries them.',
    wrong: 'You ask too many questions in the outer court, and a priest\'s servant asks you, loudly, whose spy you are.' },
  people: { label: 'Make friends: Jonathan\'s household, the priests\' stewards, the men who mourned him.',
    clean: 'Jonathan\'s household is still in mourning, and nobody from the fortress has come to it except to ask for money. You go to it with your helmet off and sit in the courtyard and say that the section would like to find the man who did it. Jonathan\'s steward, an old man, looks at you for a long while and then tells you the one thing he has told nobody: that Jonathan had a friend called Doras, who came to see him often in the last month of his life, and has not come to the house since.',
    price: 'You make some friends among the priests\' stewards. They talk to you about the feasts, and the heat, and the price of doves.',
    wrong: 'You make friends with the wrong house, one that hated Jonathan, and they ask you a great many questions about what the procurator\'s secretary said to you.' },
} };

/** 59: the ways, two steps each, in the year of the knives. */
export const STEPS_FELIX: Record<'force' | 'craft' | 'people', [PlanLines, PlanLines]> = {
  force: [
    { text: `There have been knives at every feast since the spring, and the men who carry them sleep somewhere between the feasts. Not in the city: in the villages in the hills to the south and east, where the robbers always slept, among people who feed them because they are afraid not to.

If the knives are to be stopped at the next feast, the men who carry them have to be made to run before it.`, answers: {
      strike: { label: 'Lead a raid on the village where they sleep, yourself.',
        clean: 'You go into the village at the bottom of the night with the section at your back, and straight to the house the shepherds pointed out, and the men in it are still asleep. There are four of them and four curved knives under the straw. Two of them talk, by the time you are back in Jerusalem.',
        price: 'You go into the village and find the house, and the men in it are gone out of the back as you come in at the front. You get one. He does not talk.',
        wrong: 'The village knew you were coming before you left the city. You find an empty house, and stones from the rooftops on the way out.' },
      section: { label: 'Go in as a section, shields together, and search the whole village.',
        clean: 'You put the section round the village at dawn so that nothing can leave, and go through it a house at a time with the headman beside you, and in the fourth house you find what you came for: knives, and a list of names in Aramaic, and a frightened boy who knows whose names they are.',
        price: 'You search the village, all of it, and find knives and nobody to carry them. It is something.',
        wrong: 'You search the village and find nothing, and the people you searched will remember, and so will their cousins in the city.' },
      lead: { label: 'Plan it: a noise on one road, and the section waiting on the other.',
        clean: 'You put twenty of the procurator\'s horse on the road from the east to make a noise and be seen, and take the section to wait on the goat track to the south. At dawn three men come down the goat track in a hurry, with knives under their cloaks, straight into the section. None of them gets away.',
        price: 'The noise works. Something comes down the goat track, but it is one man, and he is quick.',
        wrong: 'The horse makes their noise in the wrong place, and the men you wanted go out by the road you left open.' },
    } },
    { text: `The feast is coming. Every road into Jerusalem will be full for a week before it, men from the country walking up in families and villages, and somewhere among them are the knives.

The procurator will not close the roads; he would have a war. The section can hold one road. What it does there decides what comes into the city.`, answers: {
      ground: { label: 'Find the road they will use, and hold that one.',
        clean: 'You work it out from what the section already knows: the villages they sleep in, the gate they always come in by, the road between. You put the section on that road at the last well before the city and stop every man who comes past alone, and on the third day the knives come past, two of them, together.',
        price: 'You choose a road and hold it. Some of them use another. It is something.',
        wrong: 'You choose the wrong road, and spend the week looking at farmers.' },
      drive: { label: 'Take the section up and down every road, every day, until they dread meeting you.',
        clean: 'You go up and down the roads every day for a week, a different road each day, and search whoever looks at you twice. By the end of the week the men who carry knives are sending them into the city in carts of grain, hidden, and the carts are slower, and some of them do not arrive in time.',
        price: 'You go up and down often enough to make them careful. A man of the section takes a stone on one of the roads and does not get up for a week.',
        wrong: 'You go up and down the roads until the country people hate the sight of you, and the knives come in by the roads you are not on.' },
      show: { label: 'Stand at the gate in daylight and search every man yourself, in front of all of them.',
        clean: 'You stand in the gate the knives always come in by, in daylight, with the section behind you, and search every man who comes through it yourself, in front of the whole road. It takes all day, every day. On the fourth day a man turns round in the queue when he sees you and goes back the way he came, and the section goes after him, and the knife is under his left arm.',
        price: 'You stand at the gate and search, and find two knives in a week, both on men who swear they are for pruning vines. Maybe they are.',
        wrong: 'You stand at the gate and search, and the gate becomes a place where the crowd shouts at the Roman, and on the second day it throws things.' },
    } },
  ],
  craft: [
    { text: `What the procurator's secretary does not say is that nobody has asked who paid for Jonathan. The knife-men take money; everyone knows that. Somebody paid for the first knife, and the first knife was the high priest of the Jews, and it is a very strange thing that the procurator, who has his spies in every house in the city, does not know who.

Somebody has to find out where the money came from.`, answers: {
      pass: { label: 'Go into the city as a man from the country, and listen in the crowd at the feast.',
        clean: 'You let your beard go and put on a country cloak and go up to the feast with the pilgrims, and stand in the outer court where the knives go in, and listen. You hear the name of the man who carries money for them, and where he lives, and that he was a friend of Jonathan\'s.',
        price: 'You go in as a countryman, and hear some of it before someone looks at your boots. There is money. You do not yet know whose.',
        wrong: 'Your Aramaic gives you away in a sentence, and you are lucky to get out of the court with nothing worse than a crowd at your back.' },
      watch: { label: 'Watch the house of Doras, Jonathan\'s friend: who comes, who goes, and what they carry.',
        clean: 'There is a roof across the lane from Doras\'s house where you can lie and see his door. You lie there for nine days. On the ninth, a man you saw on the Mount of Olives goes in with nothing and comes out with a bag he carries in both hands.',
        price: 'You watch the house and see men come and go. What they carry you cannot see.',
        wrong: 'Doras\'s servant sees you on the roof on the third day, and Doras goes to stay with his brother in Jericho for the rest of the year.' },
      coin: { label: 'Pay one of the knife-men to tell you who pays him.',
        clean: 'One of the men the section took in the spring would like very much not to be crucified. A purse of your own silver and a word to the right officer buys you everything he knows, and he knows the name of the man who paid for Jonathan: Doras, Jonathan\'s own friend.',
        price: 'The man takes your silver and tells you there was money. Not whose.',
        wrong: 'The man takes your silver and tells the officer you paid him, and the officer wants to know why.' },
    } },
    { text: `You know who paid the knife-men for Jonathan now. It was Doras, his friend, who sat at his table every week. The question is who paid Doras. Doras is a citizen of Jerusalem with a house and a vineyard and nothing to gain from a dead high priest. Somebody had something to gain.`, answers: {
      read: { label: 'Get into Doras\'s strongroom, and read his accounts.',
        clean: 'Doras keeps his accounts like a careful man, in a chest in a room at the back of his house, and a man of the section can open the chest with a knife. You read them by a covered lamp. In the month before Jonathan died, a sum of silver came to Doras from Caesarea, from a man who keeps the procurator\'s privy purse. You copy it, word for word, and put it back.',
        price: 'You get to the accounts and read some of them before you have to go. Enough to know the money came from Caesarea. Not from whom.',
        wrong: 'You get to the chest, and Doras\'s dog is not the kind that stays asleep.' },
      follow: { label: 'Follow the money: from Doras back to whoever paid him.',
        clean: 'Silver leaves a trail if you know how to read one. You follow it from Doras back to a moneychanger in the lower city, and from the moneychanger to a draft on a banker in Caesarea, and from the banker to the procurator\'s own steward. The procurator, Jonathan used to tell everyone, should govern better. The procurator did not like being told.',
        price: 'You follow some of it, to a banker in Caesarea. After that the trail goes into the palace, and you cannot follow it there.',
        wrong: 'You follow the money to a moneychanger who notices you following it, and sends word to someone who sends word to Caesarea.' },
      man: { label: 'Put the best man of the section into Doras\'s household as a servant.',
        clean: 'Doras is hiring guards, because he is afraid. You send him the best man in the section in a country cloak, who takes Doras\'s money with a straight face and sleeps across his door, and hears him say, one night when he has drunk too much, that the procurator promised him he would never be touched.',
        price: 'Doras takes him on, and does not trust him, but he hears enough to know where the money came from.',
        wrong: 'Doras takes him on, and a week later finds him at the strongroom door, and has him thrown into the street by his slaves.' },
    } },
  ],
  people: [
    { text: `Jonathan's household wants his killer. So does half the city: the priests who loved him, and the priests who hated him but are afraid they will be next. Nobody in Jerusalem trusts the procurator to find anyone. Somebody has to be trusted.`, answers: {
      friend: { label: 'Go to the merchant of Caesarea, or the steward, and get the priests\' ear.',
        clean: 'The merchant of Caesarea has a brother-in-law in the house of Ananias, and the steward knows everyone in the house of Jonathan, and between them they take you at night to a room where three old men from three houses that do not speak to each other are sitting together for the first time in years. You tell them what you want. They tell you what they know.',
        price: 'You get a word to the priests, through a steward. They send back thanks, and nothing more.',
        wrong: 'You get a word to the priests, through a steward who carries words to the fortress too.' },
      patron: { label: 'Write to your patron, for a letter from Rome that will reach the procurator\'s ear.',
        clean: 'Your letter goes out on the first ship, and your patron knows a man who knows Pallas, the procurator\'s brother. In the summer a letter comes from Rome to the procurator asking about Jonathan, politely. After that the procurator\'s secretaries are suddenly very helpful to the section.',
        price: 'Your patron writes to a friend of a friend. It helps a little.',
        wrong: 'The letter goes astray, or into the wrong hands. You never hear what became of it.' },
      talk: { label: 'Sit with the men from the country at the feasts, and talk them round.',
        clean: 'You sit with the men from the country at the feasts, in their camps outside the walls, with your helmet off, and talk: about the knives, and who they kill, and whose silver pays for them. Not the Romans\'. Their own priests\'. Their own people\'s. By the end of the summer there are villages that would rather tell you where the knives sleep than feed them.',
        price: 'You talk to them, and some of them listen. Some of them have already chosen.',
        wrong: 'You talk too much, to the wrong men, and they tell the knives that there is a Roman asking questions in the camps.' },
    } },
    { text: `There is a man among the knives who wants out. He was a farmer's son from the hills who went to them after Felix crucified his father, and he has killed two men in the crowd and dreams about it. He will talk, for a price: his life, and his family out of the country before the knives find out. The question is how to get to him without being seen to.`, answers: {
      tongue: { label: 'Go to him yourself, alone, and talk to him in his own tongue.',
        clean: 'You meet him at night at a well outside the city, alone, without your helmet, and talk to him in Aramaic, badly, about his father, and his village, and what he dreams about. He listens to a Roman speaking his own tongue and starts to cry. He tells you where the knives will be at the feast, and who will carry them.',
        price: 'You talk to him, in a mixture of Aramaic and Greek. He tells you some of it. He is still afraid.',
        wrong: 'Your Aramaic is not up to it, and he hears a threat where you meant a promise, and runs.' },
      bribe: { label: 'Pay what it takes to get his family to Alexandria on the next ship.',
        clean: 'A ship\'s master at Joppa takes your silver and a family of six on board without asking anything, and they are at sea before the knives know they have gone. The man tells you everything, the night he hears they are safe.',
        price: 'The ship takes them, and most of your silver. He tells you most of it.',
        wrong: 'The ship\'s master takes your silver, and tells someone at the harbour, and the family is taken off the quay.' },
      man: { label: 'Send the best man of the section to him, to bring him in quietly.',
        clean: 'The best man in the section goes to him in a country cloak, and brings him into the fortress after dark through the gate from the Temple court, under a cloak, and nobody in the city sees him go in.',
        price: 'He goes, and gets the man in, though not before someone in the street has looked twice.',
        wrong: 'He goes, and at the meeting place there are more men than one, and he comes back with a knife cut down his arm and nobody with him.' },
    } },
  ],
};

/** The night before the feast, on the climax screen (autumn 59). */
export const CLIMAX_FELIX = `It is the night before the great day of the feast of Tabernacles, and the city is full to the walls: booths of branches on every roof, lamps in every booth, and a hundred thousand people who will be in the Temple courts tomorrow, singing. The knives will be there too. Whatever the section has found out, about the villages and the roads and the money and the man who wants out, it is tomorrow or it is never.

The cohort will be on the roofs of the cloisters, as always. The section will not. The section will be in the crowd.

The section is to see that nobody dies in the court tomorrow.`;

/** The credit, after the climax (a met objective). */
export const AFTER_FELIX = 'It is done. The feast goes by, the whole week of it, and nobody dies in the courts. The knives are in the fortress\'s cells, and the men who carried them, and what they say is written down. It will go to the procurator with somebody\'s name on it. Whose?';

/** The posting's end, by result: the feast over. Caesarea's market (CHAPTER5.caesarea) came before
 *  the climax; the winter of 59 tells Felix recalled, and the section sailing for Britain. */
export const TOLD_FELIX: Record<'met' | 'part' | 'failed', string> = {
  met: 'The feast is over, and nobody died in the courts this year. In the city they know who stopped it. In the palace at Caesarea they know what the section found out on the way, and the procurator is very polite to the section from now on, which is worse than anything else he could be. The patron thinks better of you.',
  part: 'The feast is over. Somebody died in the outer court on the last day, but only one, and the section had the man who did it before he could cry out with the others. The patron thinks a little better of you.',
  failed: 'The feast is over, and the knives went in, twice, in the court, in the middle of the crowd, and the section saw neither. The patron thinks less of you.',
};
