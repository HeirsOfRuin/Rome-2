// Chapter 3's Upper Germany (FRAME-chapter3 C1-C4, C6; approved 2026-12-22): the briefing at
// Mogontiacum and its edges, the footing of 49 among the Vangiones and Nemetes, the three ways of
// 50, the dawn at the raiders' camp, the credit and the posting's end. The same answers and
// effects as data.ts BRIEF, EDGE, INTO and STEPS; only the words are the place's. Words only.
//
// History (docs/HISTORY.md, Annals 12.27-28, checked 2026-12-22): the Chatti's plundering bands;
// Lucius Pomponius sends the Vangiones and Nemetes with the allied cavalry, in two columns; the
// left-hand column falls on the plunderers on their way home, asleep after their spoil, and frees
// survivors of Varus's defeat after forty years; the right-hand column fights a battle; both come
// back to Mount Taunus, where Pomponius waits with the legions; the Chatti, between Rome and the
// Cherusci, send envoys and hostages; Pomponius's triumph, and his poems. The Nineteenth legion
// and the eagle recovered in 42 are tertiary (HISTORY). The section with the left-hand column,
// the Vangio scout Hrodo, the trader, the headman and every path are invented.

type Lines = { label: string; clean: string; price: string; wrong: string };
type PlanLines = { text: string; answers: Record<string, Lines> };
type EdgeLines = Lines & { opened: string };

/** The briefing, spring 49, at Mogontiacum. */
export const BRIEF_CHATTI: PlanLines = { text: `Mogontiacum is two legions in one great camp on the hill above the place where the Main comes into the Rhine, and a town of traders and women and old soldiers spread down the slope below it to the bridge. Across the river are the hills of the Taunus, dark with trees, and beyond them the Chatti.

The legate of Upper Germany is Lucius Pomponius Secundus, who writes tragedies, people say, and reads them to his officers after dinner, and is a better general than anyone expected. You do not see him. You see his tribune, a tired young man with ink on his thumb, who briefs the section in a corner of the headquarters with a map of the Taunus on the wall.

"The Chatti raid every summer," he says. "Cattle, slaves, anything that is not nailed down. They come over the river in bands of a hundred or two, take what they can carry from the farms of the Vangiones and the Nemetes, our people on this bank, and go home through the forest before we can catch them. This year the legate means to catch them."

He does not say anything about Varus. Everybody on the Rhine thinks about Varus anyway, forty years on, every time they look at the trees across the river.

Your orders: {official} How do you make ready?`, answers: {
  ground: { label: 'Learn the forest: the paths the raiders use, and where they cross the river.',
    clean: 'You spend a month on the river with the fleet\'s scouts and the farmers who have been raided, and you put together every raid of the last ten years on a wax tablet: where they crossed, where they struck, which way they went home. They go home by three paths over the Taunus, always the same three, and they camp at the same clearings because the clearings have water. The tribune takes your tablet and has it copied for the legate.',
    price: 'You learn where they cross and one of the paths home. The forest beyond the first ridge is still dark to you.',
    wrong: 'The farmers tell you what they think they saw, and what they think they saw is different every time. You draw a map of the forest that is mostly guesswork, and do not know it.' },
  guide: { label: 'Find a man who has been among the Chatti, and speaks their tongue.',
    clean: 'There is a Vangio called Hrodo who was taken by the Chatti as a boy and got away as a man, and has hated them ever since. He knows their tongue, their paths and their gods, and he does not like Romans much either, but he likes the Chatti less. He will come.',
    price: 'You find a trader who goes across the river to sell salt. He knows the near villages and the near paths.',
    wrong: 'The trader you find goes across the river to sell salt, and comes back with news to sell, and sells it to whoever pays: some of it is about you.' },
  ready: { label: 'Drill the section for fighting in the forest.',
    clean: 'You take the section into the woods behind the camp and drill them in it until they move through trees like men who were born there: in file, then in a ring, then scattered and back together at a whistle. You teach them to fight with trees at their backs and how to keep a shield up when there is no line to keep. By midsummer they do it without being told.',
    price: 'The section learns some of it: to keep together in the trees, at least.',
    wrong: 'You drill them in the woods behind the camp, which are open beech wood with a path through it, and nothing like the forest across the river.' },
} };

/** The briefing's edges, opened by a clean answer, offered at the steps. */
export const EDGE_CHATTI: Record<string, EdgeLines> = {
  scouted: { label: 'Use the paths you marked: the three ways home over the Taunus, and the clearings.', clean: 'They are on the path you said, at the clearing you said, and you are in the trees above them before they have finished making camp.', price: 'They took the second path, not the first. Near enough.', wrong: 'They have found a fourth path. Nothing lost but a day.', opened: 'What you learned of the paths will be useful later.' },
  guided: { label: 'Send Hrodo ahead: he knows where the Chatti will camp.', clean: 'Hrodo goes ahead into the trees and comes back at dusk with mud on his knees and the place where the band is sleeping, and how many, and which of them are drunk.', price: 'Hrodo comes back with something: the direction, and a guess at the numbers.', wrong: 'Hrodo comes back with nothing but a scratch on his face. Nothing lost but time.', opened: 'Hrodo will be useful later.' },
  drilled: { label: 'Go in through the trees, the way you drilled it in the woods.', clean: 'The section goes through the forest in silence, the way it learned, and nobody hears it coming.', price: 'Most of them remember the drill. It is quiet enough.', wrong: 'This forest is nothing like the beech wood behind the camp. Nothing lost but time.', opened: 'The forest drill will be useful later.' },
};

/** 49: a footing on the Roman bank, among the Vangiones and the Nemetes. */
export const INTO_CHATTI: PlanLines = { text: `The Vangiones and the Nemetes are Germans who came over the Rhine a long time ago and settled on the Roman bank, and are Roman now, more or less: they pay their taxes and send their sons to the auxiliary cohorts and keep their own gods. Their farms run along the river south of Mogontiacum, and every summer the Chatti come over and take what they want from them.

All summer of 49 the section is among them, at a fort on the river with a ferry and a signal tower, waiting for a raid that does not come. The Chatti are busy with the Cherusci this year, people say. Next year, then.

To get anything done here, you need a footing.`, answers: {
  force: { label: 'Make the river know the section: go across after the cattle thieves.',
    clean: 'A dozen young Chatti come over in the night and drive off a Vangio headman\'s cattle. You go across after them at dawn with the section and the headman\'s sons, and catch them at the edge of the trees, and bring the cattle back across the ferry by noon. The Vangiones talk about it all winter. The headman sends you a cheese the size of a cartwheel.',
    price: 'You go across after the cattle thieves and get most of the cattle back. A man of the section takes a spear in the thigh at the edge of the trees. The river knows you after that.',
    wrong: 'You go across after the cattle thieves and lose them in the forest in the first hour. The Vangiones say nothing, which is worse than laughing.' },
  skill: { label: 'Learn the river: the fords, the fords that are not fords, and the forest beyond.',
    clean: 'You learn the river like a ferryman: where it can be crossed at low water, where it looks shallow and is not, which islands have paths across them in a dry summer. You go across with Vangio hunters and learn the forest edge, and the deer paths. By the autumn you could cross this river in the dark.',
    price: 'You learn the near fords and a mile of the forest. It is more than the fort knew.',
    wrong: 'You try a ford the hunters swear by, and the river has moved since they last tried it, and you lose a mule and very nearly a man.' },
  people: { label: 'Make friends: the Vangio headmen, the ferrymen, the women who trade across the river.',
    clean: 'There is a Vangio headman called Liudger with a long moustache and a longer memory, whose father fought for Rome under Germanicus. He takes to the section, and you sit by his fire on winter evenings while he tells stories, half of them about the Chatti and all of them useful. By the spring you know which Chatti villages trade with the Vangiones, and what they say when they do.',
    price: 'You make a friend or two among the Vangiones. They talk to you, mostly about cattle.',
    wrong: 'You drink with the wrong headman, who is feuding with the right one, and by the spring half the Vangiones think the section has taken sides.' },
} };

/** 50: the ways, two steps each, after the raid. */
export const STEPS_CHATTI: Record<'force' | 'craft' | 'people', [PlanLines, PlanLines]> = {
  force: [
    { text: `The raid comes in the spring of 50, at last: three bands at once, on three nights, all along the river. Farms burn from the Main to the Neckar. The legate does not move the legions; he sends the Vangiones and the Nemetes after the raiders, with the allied horse, in two columns, and the section goes with the column on the left.

The first band is still on the Roman bank, at a ford, loading their plunder into boats. If they get across, they are gone.`, answers: {
      strike: { label: 'Go at them at the ford yourself, before the boats are loaded.',
        clean: 'You go down the bank at a run with the section behind you, into the water to your waist, and you are in among them before the first boat is half full. They leave the boats and the plunder and run for the far bank. The Vangiones on the near bank cheer like it is the games.',
        price: 'You get to the ford before they finish loading, and they run. A man of the section is cut on the arm in the water, badly, and has to be carried back.',
        wrong: 'You are too slow down the bank, and the boats are across before you reach the water. You stand at the ford and watch them unload on the far side.' },
      section: { label: 'Go in as a section, shields together, along the bank to cut them off from the boats.',
        clean: 'The section goes along the bank behind a screen of willows and comes out between the raiders and their boats, shields together. They have the choice of going through you or leaving everything. They leave everything.',
        price: 'The section gets between them and the boats, mostly, and some of them get away with what they can carry.',
        wrong: 'The willows end before the boats do, and the raiders see you coming a long way off. They are across before you are in reach.' },
      lead: { label: 'Plan it: the Vangiones at the ford, the section across the river first.',
        clean: 'You take the section across the river a mile upstream by a ford you know, and come down the far bank. When the Vangiones come down to the near bank shouting, the raiders push off into the water, and land in front of you.',
        price: 'The plan works, late. Some of them get away up the far bank into the trees.',
        wrong: 'The ford upstream is deeper than you thought after the spring rains, and by the time the section is across, wet to the chest, the raiders are long gone.' },
    } },
    { text: `The other bands have got away across the river and into the forest, heavy with what they took and driving the people they took in front of them. The column goes after them into the Taunus.

The forest is very big, and very quiet, and everyone in the column is thinking the same thing, and nobody is saying it. There are rumours among the Vangiones about the people the Chatti take: that some of them are very old, and very far from home.`, answers: {
      ground: { label: 'Track them: through the forest, by the marks a band of slaves and cattle cannot hide.',
        clean: 'A band driving cattle and captives cannot hide its road, if you know what to look for: dung, a broken branch at a man\'s height, a child\'s sandal. You follow it for three days with the section in front of the column, and on the third evening you smell their smoke.',
        price: 'You follow the track for two days and lose it in a stream. You find it again, a day behind.',
        wrong: 'You follow a track for two days and it turns out to be the cattle of a Chatti village, being driven to summer grazing.' },
      drive: { label: 'Push the column on, day and night, and catch them before they are home.',
        clean: 'You drive the section and the Vangiones on without rest, through two nights, and catch the band\'s rearguard at the top of a ridge on the third morning. The rearguard does not stop you for long.',
        price: 'You push on and catch up with them, barely, with the column strung out for a mile behind you and nobody with any breath left.',
        wrong: 'You push on and the column breaks up in the forest in the dark, and it takes a day to get it back together.' },
      show: { label: 'Go first, at the front of the column, so the Vangiones see a Roman lead the way.',
        clean: 'You walk at the front of the column for three days, a Roman in front of a column of Germans in the forest where Varus died, and they see you do it. On the third day the Vangiones are calling the section by a name in their own tongue. Nobody hangs back.',
        price: 'You go first, and the column follows, if slowly.',
        wrong: 'You go first, and walk into a Chatti ambush on the first afternoon, and the column sees you get out of it backwards.' },
    } },
  ],
  craft: [
    { text: `The bands have got away into the forest with their plunder, and their captives. Some of the captives were taken this spring. The Vangiones say some were not: that among the Chatti's slaves are old men who speak Latin, and have done for a very long time.

If the column is going to find the band that has them, it needs to know where the bands will camp on the way home.`, answers: {
      pass: { label: 'Cross the river disguised as a salt trader, with a man who speaks Chatti, and listen.',
        clean: 'You go across with a mule load of salt and Hrodo to do the talking, and you sell salt in three Chatti villages and listen. In the third, an old woman says that her son\'s band has slaves who were soldiers once, Varus\'s soldiers, and she spits when she says the name.',
        price: 'You sell salt and hear rumours. One of them is about old men who were soldiers.',
        wrong: 'A Chatti boy looks at your hands and your face and asks why a salt trader has a soldier\'s callus on his thumb. You leave the village faster than salt traders do.' },
      watch: { label: 'Watch the river crossings, and see which band goes home which way.',
        clean: 'You lie on an island in the river with two men for a week and watch the bands cross home, at night, and count them, and see what they carry. The last band to cross is the biggest, with the most captives. You see which path it takes into the trees.',
        price: 'You see some of them cross. You know which way two of the bands went.',
        wrong: 'You watch the wrong reach of the river for a week. They cross somewhere else.' },
      coin: { label: 'Pay a Chatti who trades across the river to tell you where the bands will camp.',
        clean: 'There is a Chatti who trades amber across the river and loves silver more than his own people. A purse buys you the camps of every band, and which has the old slaves.',
        price: 'He takes your silver and tells you some of it.',
        wrong: 'He takes your silver, and tells the bands too.' },
    } },
    { text: `The band with the old men is going home slowly, heavy with plunder, drinking it as it goes. It will camp in a clearing by a stream in the Taunus, one of three. The left-hand column can reach one of them by dawn.`, answers: {
      read: { label: 'Read the band: from where they have camped, work out where they will camp.',
        clean: 'They have camped each night where there is water and a clearing and a view back down their own trail; you have seen three of their camps now and they are all the same. There is only one clearing ahead that has all three. You put your finger on it on the tribune\'s map.',
        price: 'You narrow it to two clearings. The column can reach one.',
        wrong: 'You read it, and read it wrong.' },
      follow: { label: 'Follow the band yourself, close, through the night.',
        clean: 'You go after them in the dark with two men, close enough to hear them singing, and you follow the singing for six hours. At midnight it stops in a clearing by a stream. You send a man back to the column.',
        price: 'You follow them most of the way and lose them near the end. You know which valley.',
        wrong: 'You follow the singing, and it is another band, going the other way.' },
      man: { label: 'Send the man of the section who moves best in the dark.',
        clean: 'He goes into the trees at dusk and comes back four hours later with the clearing, the number of fires, and the place where the slaves are tied, and the guards on them, of whom two are asleep already.',
        price: 'He comes back with the clearing and a rough count. It will do.',
        wrong: 'He comes back at dawn, scratched and limping, with nothing. They nearly had him.' },
    } },
  ],
  people: [
    { text: `The Chatti are not one people with one mind. Some of their headmen want the raids; some of them want peace with Rome, because the Cherusci are at their backs, and a war on two sides is a war lost.

A headman who wants peace would know which band has the old men, and might say.`, answers: {
      friend: { label: 'Go to Liudger, the Vangio headman: he knows which Chatti will talk.',
        clean: 'Liudger knows a Chatti headman across the river whose sister married a Vangio, and who is tired of raids that bring Roman columns into his valleys. He sends a boy across with a message. The headman sends back a name, a band\'s, and the word that the old slaves are with it.',
        price: 'Liudger sends a message. The answer that comes back is careful. It is a start.',
        wrong: 'Liudger has quarrelled with the man he would have asked, and will not ask him now.' },
      patron: { label: 'Write to your patron, for a word to the legate.',
        clean: 'Your patron writes to Pomponius, whom he knows from Rome, and Pomponius sends for you, and you tell him what the Vangiones say about the old men. He listens with his eyes closed, like a man hearing a poem. Then he gives you a letter, in his own hand, to any Chatti headman who will help.',
        price: 'Your patron writes; the legate\'s tribune answers. It helps a little.',
        wrong: 'Your patron does not answer, or the letter is lost on the road. The legate never hears your name.' },
      talk: { label: 'Go across the river yourself, under a green branch, and talk.',
        clean: 'You go across with Hrodo and a green branch and sit in a Chatti headman\'s hall, and you tell him that the Romans are coming for the bands whatever he does, and that the ones who help will be remembered. He looks at you for a long time. Then he tells you about the old men, and which band has them.',
        price: 'He hears you out, and says nothing that matters, and lets you go. That is something, among the Chatti.',
        wrong: 'He hears you out and has you put back across the river with your branch broken.' },
    } },
    { text: `The headman who will talk wants something for it: a word for him to the legate, that his valley had no part in the raids. The band with the old men is two days ahead, and getting further.`, answers: {
      tongue: { label: 'Speak to him in his own tongue, and give your word.',
        clean: 'You give him your word in his own tongue, as a man gives it, with your hand on his, and he gives you the band, the clearing, and the night. Your Chatti has never been better.',
        price: 'You give your word, half in his tongue and half through Hrodo. He gives you the band, if not the clearing.',
        wrong: 'You give your word in his tongue and get a word wrong, and he hears a different promise. He gives you nothing.' },
      bribe: { label: 'Give him silver, as well as the word.',
        clean: 'He takes the silver as a sign that the word is good. He gives you everything.',
        price: 'He takes the silver. He gives you something.',
        wrong: 'He takes the silver and gives you a clearing that the band left yesterday.' },
      man: { label: 'Leave a man of the section with him as a pledge, until it is done.',
        clean: 'The best man in the section stays in the headman\'s hall as a guest and a pledge, and eats at his table, and the headman tells you everything, because now you both have something to lose.',
        price: 'The man stays as a pledge. The headman tells you most of it.',
        wrong: 'The man stays as a pledge, and when the column moves, the headman\'s sons decide a pledge is worth more sold. You get him back later, for silver.' },
    } },
  ],
};

/** The dawn at the raiders' camp, on the climax screen (autumn 50). */
export const CLIMAX_CHATTI = `The clearing is below you in the first grey light: a stream, the ashes of a dozen fires, and the band asleep round them in the wreck of their own feast, wrapped in stolen cloaks with empty jars beside them. The cattle are penned in a brush fence on the far side. The slaves are tied in a line at the edge of the trees, where the guards can watch them, and the guards are asleep too.

The left-hand column is spread round the clearing in the trees, Vangiones and Nemetes and the allied horse, waiting for the signal. The section is nearest the slaves. Whatever happens in the next hour, the people tied at the edge of the trees are in the middle of it.`;

/** The credit, after the climax (a met objective). */
export const AFTER_CHATTI = 'It is done. The band is broken in its sleep and the slaves are cut loose, every one of them alive. The report goes back to the legate at the Taunus with somebody\'s name on it. Whose?';

/** The posting's end, by result: the right-hand column, the Taunus, the envoys (Annals 12.27-28). */
export const TOLD_CHATTI: Record<'met' | 'part' | 'failed', string> = {
  met: 'The right-hand column, by the shorter road, met a band that chose to fight, and beat it. Both columns come back to the Taunus with their spoil, where Pomponius has been waiting with the legions in case the Chatti want a battle. They do not. With Rome on one side of them and the Cherusci on the other, they send envoys, and hostages, to Rome. In the winter the legate is voted a triumph. They say he will be remembered longer for his poems. The patron thinks better of you.',
  part: 'The right-hand column met a band that chose to fight, and beat it. Both columns come back to the Taunus, and the Chatti send envoys and hostages to Rome rather than face the legions and the Cherusci together. Pomponius is voted a triumph. The patron thinks a little better of you.',
  failed: 'The column freed the slaves without you; the section was in the wrong place at the dawn, or too late to it. Both columns come back to the Taunus, and the Chatti send envoys and hostages to Rome, and Pomponius is voted a triumph. The patron thinks less of you.',
};
