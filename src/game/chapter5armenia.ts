// Chapter 5's Armenia (FRAME-chapter5 A2, A4, A8, A9; approved 2026-12-23): the briefing in
// Cappadocia and its edges, the footing of 57 in Corbulo's army, the three ways of 59 on the march to
// Tigranocerta, the night before the envoys' answer, the credit and the posting's end. The same
// answers and effects as data.ts BRIEF, EDGE, INTO and STEPS; only the words are the place's.
// Words only. The objective moved from Artaxata to Tigranocerta (FRAME-chapter5 R2: the climax falls
// in 59; Artaxata fell in 58).
//
// History (docs/HISTORY.md; Annals 13.34-41, 14.23-26; checked 2026-12-23): Corbulo's legions from
// Syria, "demoralised by a long peace", with veterans "who had never been on piquet duty or on night
// guard"; levies in Galatia and Cappadocia; Paccius Orfitus, once a first-rank centurion, broke his
// orders and was routed, and his men were camped outside the lines in disgrace; Tiridates asked for a
// parley without breastplates or helmets, and Corbulo brought the army; the Mardi harried the march
// to Tigranocerta, and Corbulo set the Iberians on them; hunger, "the flesh of cattle" alone; two
// forts, one stormed and one blockaded; in the country of the Tauraunites "near his tent, a barbarian
// of no mean rank was discovered with a dagger"; Tigranocerta opened its walls and sent a golden
// crown, and was spared. Tacitus tells Tigranocerta under 60; the game puts it in 59 (FRAME-chapter5
// Q4, approved). The briefing officer, the Armenian salt-seller, the river path and every name but
// Corbulo's, Paccius's, Tiridates's and Tigranocerta's are invented.

type Lines = { label: string; clean: string; price: string; wrong: string };
type PlanLines = { text: string; answers: Record<string, Lines> };
type EdgeLines = Lines & { opened: string };

/** The briefing, spring 57, in Cappadocia. */
export const BRIEF_ARTAXATA: PlanLines = { text: `The army is gathering on the high plain of Cappadocia, a long way from anywhere, and it is not much of an army yet. Two legions have come up from Syria, and the section has never seen soldiers like them: men who have spent twenty years in the towns, trading, marrying, growing fat, men who have never stood a night guard or dug a ditch, who do not own a helmet that fits. A legion from Germany is on the road behind, and levies from Galatia. The section has been sent from the west because the general asked for men who know how it is done.

The general is Domitius Corbulo. The section knew him once, on the Rhine, or knows men who did. He is very tall, and very loud, and he has not changed.

The man who briefs you is a tribune of his staff, young, a senator's son, terrified of him. "Armenia," he says. "The Parthian king's brother Tiridates holds it, and Rome says it is ours to give, and the general means to take it back. The capital, Artaxata, first, and then the old capital, Tigranocerta, in the south. The general means to take them without the army sitting down in front of either one for a year, because the army cannot afford a year." He looks at the section. "Nor can the general. He says it to everyone. He says it to the Emperor."

Your orders: {official} How do you make ready?`, answers: {
  ground: { label: 'Learn the country: every report there is of the forts, the passes and the rivers.',
    clean: 'There are reports in the general\'s tent from every officer who has been into Armenia in thirty years, and you read them all, and copy what matters: the forts and which are strong, the passes and when they close, the rivers and where they can be crossed. The Araxes at Artaxata, broad and shallow below the bridge. The Tigris country in the south. The tribune has your copy copied again for the general.',
    price: 'You find some reports, and learn the forts in the north. The south is blank.',
    wrong: 'The reports you find are thirty years old, and half the forts in them have been pulled down and built again somewhere else.' },
  guide: { label: 'Find an Armenian who knows the forts and the valleys, and will march with you.',
    clean: 'There is an Armenian in the camp market selling salt, who has sold salt in every fort in Armenia for twenty years and hates Tiridates, who taxed it. He knows every fort from the inside, which gate is rotten and which wall is new, and he will march with the section for a share of whatever the army takes.',
    price: 'You find an Armenian trader who knows some of the forts. He knows walls, if not men.',
    wrong: 'The Armenian you find knows everyone, and talks to everyone, including the men from the valleys who sell Tiridates what the army is doing.' },
  ready: { label: 'Drill the section for forts: the tortoise, the ladder, the rampart.',
    clean: 'You drill the section on the tortoise and the ladder every day on the plain, in front of the soft legions from Syria, who come and stand and watch with their mouths open. By the end of a month the section could go up a wall in its sleep, and two centuries of the Syrians have asked if they can drill with it.',
    price: 'You drill them. They learn the tortoise, mostly.',
    wrong: 'You drill them hard on a ladder that was never meant for it, and it breaks with five men on it.' },
} };

/** The briefing's edges, opened by a clean answer, offered at the steps. */
export const EDGE_ARTAXATA: Record<string, EdgeLines> = {
  scouted: { label: 'Use the old reports: the passes, the rivers, the forts in the south.', clean: 'You know the country better than men who were born in it, and it shows.', price: 'The reports are old; most of them hold.', wrong: 'The river has moved since. Nothing lost but time.', opened: 'What you learned of the country will be useful later.' },
  guided: { label: 'Ask the salt-seller: he has been inside every fort in Armenia.', clean: 'The salt-seller knows exactly, and tells you.', price: 'The salt-seller knows some of it. It is a start.', wrong: 'The salt-seller has never been this far south. Nothing lost but time.', opened: 'The salt-seller will be useful later.' },
  drilled: { label: 'Take it the way you drilled it on the plain in Cappadocia.', clean: 'They do it as drilled, every man in his place, without a word.', price: 'Most of them remember. It is enough.', wrong: 'This wall is nothing like the drill. Nothing lost but time.', opened: 'The siege drill will be useful later.' },
};

/** 57: a footing in Corbulo's army, after the first fights. */
export const INTO_ARTAXATA: PlanLines = { text: `By the autumn the army is marching like an army, more or less. The men who were old or sick are discharged; the men who were soft are less soft; the men who were neither are dead or have gone over the hills. The general is everywhere, bareheaded, on foot, shouting.

There are three kinds of men in this army that matter. There are the general's household, his staff, his freedmen, his officers of the old kind, who have served with him before and would follow him into the sea. There are the officers of the Syrian legions, who were comfortable until this year and have not forgiven him for it. And there is the general, who notices everything and forgets nothing.

To get anything done here, you need a footing.`, answers: {
  force: { label: 'Make the army know the section: take the night pickets nobody else will stand.',
    clean: 'The forward pickets in the hills are the worst duty in the army, cold and lonely and close to Tiridates\'s horse, and the Syrian centuries send their worst men to them. You ask for them. For a month the section stands every forward picket on its stretch, and twice beats off horsemen who come down in the dark. By the end of it the general has asked whose men they are.',
    price: 'You take the pickets, and hold them, and a man of the section loses two toes to the cold on one of them.',
    wrong: 'You take the pickets, and on the third night the horsemen come down on the one where you are not, and the general wants to know whose stretch it was.' },
  skill: { label: 'Learn the army: the roads, the supply, what comes over the mountains from Trapezus.',
    clean: 'You learn how the army eats: the grain that comes by sea to Trapezus and over the mountains on mules, the passes it comes through, the forts that guard them, how many days\' bread there is in the camp at any time and who counts it. You write it all down. By the winter you know more about the army\'s belly than any officer in it, and the general\'s quartermaster has started asking you things.',
    price: 'You learn the supply road, and the passes. What is in the camp\'s stores is harder: nobody wants to say.',
    wrong: 'You count the stores too openly, and a Syrian quartermaster who has been selling them asks you whose orders you are working under.' },
  people: { label: 'Make friends: the general\'s household, the old officers, the men who served with him before.',
    clean: 'There is an old centurion in the general\'s household who was on the Rhine with him ten years ago, when Gannascus died, and remembers the section, or says he does. You eat with him at night, and by the winter he talks to you as to a man of the household, and tells you what the general thinks of the Syrian legions, and of Paccius Orfitus, and of the Parthian king\'s brother.',
    price: 'You make some friends in the household. They talk to you about the cold, and the general\'s temper, and home.',
    wrong: 'You make friends with the wrong men, Syrian officers, and they ask you a great many questions about what the general says in his tent.' },
} };

/** 59: the ways, two steps each, on the march to Tigranocerta. */
export const STEPS_ARTAXATA: Record<'force' | 'craft' | 'people', [PlanLines, PlanLines]> = {
  force: [
    { text: `Artaxata is ash. The army marches south through the summer toward Tigranocerta, and it is hungry: no grain, only cattle, and little water, and the sun on the helmets all day. The Mardi, a hill people who were never anyone's, come down on the column every night and are gone by morning.

If the army is to reach Tigranocerta able to fight, somebody has to make the Mardi stop.`, answers: {
      strike: { label: 'Lead a raid on their hill camp yourself, and burn what you can.',
        clean: 'You go up into the hills at the bottom of the night with the section, following the track the night\'s raiders left, and find their camp in a fold of the hill with the cattle they took from the army\'s own herd. You take the cattle back and burn the camp. The Mardi do not come down on your stretch of the column again.',
        price: 'You find their camp and take some of the cattle back, and come down the hill with a man of the section across your shoulders.',
        wrong: 'The track is a false one, laid for you, and you go up into the hills and they come down behind you on the column.' },
      section: { label: 'Go up as a section, shields together, and take the hill they watch from.',
        clean: 'There is a hill above the line of march that the Mardi watch the column from every day; you can see them on it, against the sky. The section goes up it at dawn in a block, shields locked, and the men on it come down the other side and run rather than stand. You hold it until the column is past. They do not use it again.',
        price: 'You take the hill and hold it, and lose men getting back down to the column with the Mardi coming round behind.',
        wrong: 'The hill is steeper than it looked, and the men on it stand, and roll stones. You come down with the section bloodied and the hill still theirs.' },
      lead: { label: 'Plan it: bait the column\'s tail, and wait for them on the track.',
        clean: 'You leave a dozen cattle straggling behind the column\'s tail, unguarded, and take the section up onto the track the Mardi always come down. They come down it at dusk for the cattle, a long line of them, and the section is waiting. Corbulo hears of it that night.',
        price: 'The bait works, mostly. They come for the cattle and the section gets some of them, and they get some of the cattle.',
        wrong: 'They take the cattle by another track, and the section sits on the hill all night watching nothing.' },
    } },
    { text: `Between the army and Tigranocerta are two forts full of Armenians who fled to them from the valleys. One the army has stormed already. The other threw back the first assault, and the general will not waste men on a second. He has put a ditch round it and is waiting for it to starve, and the army cannot wait long; it is hungry too.

Somebody has to make the fort give up sooner.`, answers: {
      ground: { label: 'Find their water, and cut it.',
        clean: 'The fort drinks from a spring that comes out of the rock below the wall on the east side, where the defenders think nobody can reach it. You find the way to it in two nights on your belly. On the third night you block it with stones and earth from above. Four days later the fort sends out a man with a green branch.',
        price: 'You find their spring and spoil it for a while. It is something; they last a week longer than they would have.',
        wrong: 'You go out to look for their water and are seen from the wall, and they move their guard to the spring the next day.' },
      drive: { label: 'Take the section round the fort every night, until they dread the dark.',
        clean: 'You go round the fort every night for a week with fire and noise, a different wall each night, a ladder put up and taken down, a gate hammered on. By the end of the week nobody in the fort has slept, and they send out a man with a green branch, and the general takes the fort without losing a man.',
        price: 'You go round often enough to keep them awake. A man of the section takes an arrow in the dark and does not come back.',
        wrong: 'You go round every night until they are waiting for you, and on the fifth night they are.' },
      show: { label: 'Stand under the wall in daylight and talk to them, man to man, in front of both sides.',
        clean: 'You walk up to the gate at noon with your helmet off and no shield, and call up in bad Armenian for whoever commands them. An old man comes to the parapet. You tell him what the general does to forts that make him storm them, which he knows, and what the general does to forts that open, which he does not. He goes away. In the evening the gate opens.',
        price: 'You talk to them, and they listen, and an arrow comes down beside your foot at the end of it. They open three days later.',
        wrong: 'You walk up to the gate, and nobody comes to the parapet, and the arrows do.' },
    } },
  ],
  craft: [
    { text: `What the general wants is a way to Tigranocerta that Tiridates is not watching. Every road south is watched; every pass has a fire on it at night that tells the next one the army is coming, and Tigranocerta will have shut its gates and fed its walls before the army is in sight.

Somebody has to find a way nobody would try.`, answers: {
      pass: { label: 'Go south ahead of the army as an Armenian, and find the way yourself.',
        clean: 'You go south in an Armenian cloak with the salt-seller\'s mules and a story about a dead brother, and the watchers on the passes let you through. In a week you have found it: the river gorge to the east of the roads, where the water runs fast and deep between cliffs and no army has ever gone, because no army can. Except one that will swim. You come back by it.',
        price: 'You go south as an Armenian, and see some of the passes before someone looks too long at your boots. There must be another way. You have not found it.',
        wrong: 'Your Armenian gives you away at the first pass, and you get back to the army with horsemen behind you.' },
      watch: { label: 'Watch the fires on the passes: which go out, which are slow, which nobody keeps.',
        clean: 'You lie on a hill for nine nights and watch the fires on the passes to the south, and count them, and see the one that is never lit: above the river gorge, where nobody keeps a fire because nobody would come that way.',
        price: 'You watch the fires, and learn which passes are watched. Which are not, you cannot tell.',
        wrong: 'You watch the fires from a hill that is itself watched, and the next night there is a new fire on it.' },
      coin: { label: 'Pay one of the valley shepherds to show you the way the herds go.',
        clean: 'A shepherd whose flock Tiridates\'s men took last year would like very much to see Tiridates lose. A purse of your own silver buys you the way the herds go south in the spring: along the river gorge, through the water, where no soldier has ever gone.',
        price: 'The shepherd takes your silver and shows you a way, the long way round, that the army might use.',
        wrong: 'The shepherd takes your silver and shows the way to Tiridates\'s men too.' },
    } },
    { text: `The army is in the country of the Tauraunites now, three days from Tigranocerta, and the Armenian lords of the valleys are coming in to the general's tent every day to swear to Rome. Some of them mean it. The general's household has heard that one of them does not, and that he has not come to swear.`, answers: {
      read: { label: 'Read what the lords\' servants carry: the letters that come in with them.',
        clean: 'Every lord who comes in brings a letter from his household, and the general\'s secretaries are too busy to read them all. You read them, at night, with one of the secretaries who is glad of the help. In the fifth one, written in Greek by a man who thinks nobody in a Roman camp reads Greek, is the name of the man who means to come to the general\'s tent with a dagger, and the day.',
        price: 'You read some of the letters. Enough to know there is a man, and a dagger. Not which man.',
        wrong: 'You read the letters, and one of the lords sees his own seal broken on your table, and complains to the general.' },
      follow: { label: 'Follow the men who come in to swear, and watch who they meet after.',
        clean: 'You follow the lords out of the general\'s tent and through the camp, one at a time, and watch who they eat with. One of them eats with nobody, and walks the lines at night, and stops each night to look at the general\'s tent from the same place. On the fourth night you are waiting at the place, and the general\'s guard with you, and the man has a dagger under his cloak.',
        price: 'You follow some of them. You have a guess, one man. You tell the guard.',
        wrong: 'You follow a lord who notices you following him, and complains, loudly, in front of the general.' },
      man: { label: 'Put the best man of the section into the general\'s own guard.',
        clean: 'The general\'s guard is short of men who can be trusted, and the household centurion takes the best man in the section into it. On the sixth night he is outside the general\'s tent when a man of no mean rank comes walking by with a dagger under his cloak, and he puts him on the ground before he is a step nearer.',
        price: 'The guard takes him on, and he is there on the right night, but the man gets away into the dark before anyone sees his face.',
        wrong: 'The guard takes him on, and the household centurion finds him asleep at his post on the third night, and sends him back to the section in disgrace.' },
    } },
  ],
  people: [
    { text: `The Armenian lords of the valleys are coming over. Some of them because the army burned Artaxata; some of them because they hate Tiridates; some of them because they have heard what happened at Volandum. If enough of them come over, Tigranocerta will hear, and Tigranocerta may decide to open rather than be another Volandum.

What the lords need is a Roman they can believe.`, answers: {
      friend: { label: 'Go to the salt-seller, or the general\'s old centurion, and bring the lords in yourself.',
        clean: 'The salt-seller knows half the lords in the valleys from twenty years of selling to their stewards, and he takes you round them one by one, at night, with your helmet off. You tell them that the general keeps his word to those who come in, which is true. By the end of the month there are seven lords in the general\'s tent who would not have been there, and every one of them has a cousin in Tigranocerta.',
        price: 'You bring some of the lords in, through a steward. They come, and sit, and wait to see who wins.',
        wrong: 'You go to the lords through a man who carries words to Tiridates too.' },
      patron: { label: 'Write to your patron, for a letter from Rome that names the lords as friends of Rome.',
        clean: 'Your letter goes back by the supply road and the sea, and your patron gets the Senate to name three lords of the valleys as friends of the Roman people, which costs Rome nothing at all. The letters come back by the autumn, and the lords who get them show them to everyone.',
        price: 'Your patron writes to a friend. A letter comes, for one lord. It helps a little.',
        wrong: 'The letter never leaves the mountains. You never hear what became of it.' },
      talk: { label: 'Sit with the lords\' men at night, and talk them round.',
        clean: 'You sit with the lords\' men at night by their own fires, with your helmet off, and talk: about Volandum, and about Artaxata, and about what the general does to forts that open. By the end of the summer the lords\' men are saying it to their cousins in Tigranocerta, in letters, in Armenian.',
        price: 'You talk to them, and some of them listen. Some of them are Tiridates\'s already.',
        wrong: 'You talk too much, to the wrong men, and they tell Tigranocerta that the Romans are afraid of a siege.' },
    } },
    { text: `The army is a few days from Tigranocerta. The general is sending envoys to the city, to tell it what he will do if it opens its gates and what he will do if it does not. The envoys are his own officers. They will need men with them who can talk to the city in its own tongue, and men who will get them there alive.`, answers: {
      tongue: { label: 'Go with the envoys yourself, and speak for the general in the city\'s own tongue.',
        clean: 'You go in with the general\'s officers, and stand in the city\'s council in front of the old men of Tigranocerta, and speak for the general in Armenian, slowly and badly, and the old men hear a Roman soldier speaking their own tongue and lean forward to listen. You tell them about Volandum. You tell them about the forts that opened.',
        price: 'You speak for the general, in a mixture of Armenian and Greek. The old men hear you. They are still afraid.',
        wrong: 'Your Armenian is not up to it, and the old men hear something else, and send you away.' },
      bribe: { label: 'Give the city\'s gate-captain what it takes to let the envoys in by night.',
        clean: 'The captain of Tigranocerta\'s north gate takes your silver, and the envoys go in by night without anyone in the citadel knowing, and talk to the city\'s council before the young men in the citadel know there are Romans in the city.',
        price: 'He takes the silver, and lets the envoys in, but the citadel hears.',
        wrong: 'He takes the silver, and tells the citadel, and the envoys are turned back at the gate with stones.' },
      man: { label: 'Send the best man of the section with the envoys, to keep them alive.',
        clean: 'The best man in the section goes with the envoys as their guard, and at the river crossing a handful of young men from the citadel come down to stop them, and he stands in front of the general\'s officers with his shield and nobody gets past him. The envoys go on.',
        price: 'He goes with the envoys, and gets them there, though one of them takes an arrow at the crossing.',
        wrong: 'He goes with the envoys, and at the river crossing they are turned back, and he comes back alone.' },
    } },
  ],
};

/** The night before the envoys' answer, on the climax screen (autumn 59). */
export const CLIMAX_ARTAXATA = `The army is camped in sight of Tigranocerta, the old capital of the Armenian kings, on its hill above the river, with its great walls built by a king who called himself king of kings and lost it all to Lucullus. The general's envoys went into the city three days ago. Tomorrow the city answers: the gates, or a siege the army cannot afford.

Whatever the section has done on the march, the Mardi and the forts and the way through the gorge and the lords and the man with the dagger, it decides tonight what the city hears, and what it sees from its walls in the morning.

The section is to see that Tigranocerta opens.`;

/** The credit, after the climax (a met objective). */
export const AFTER_ARTAXATA = 'It is done. In the morning the gates of Tigranocerta are open, and the old men of the city come out to the general with a crown of gold on a cushion, and he thanks them in front of the army and promises that nothing in the city will be touched. It will go in the general\'s despatch to Rome, with somebody\'s name in it. Whose?';

/** The posting's end, by result. The caves (CHAPTER5.caves) came before the climax; the winter of
 *  59 tells the citadel, Tigranes and the road home. */
export const TOLD_ARTAXATA: Record<'met' | 'part' | 'failed', string> = {
  met: 'Tigranocerta is open, and not a wall of it touched, and the general says in front of the army whose section found the way. The patron thinks better of you.',
  part: 'Tigranocerta opens, in the end, after a week of the army sitting in front of it eating its cattle. The general does not say anything about it, either way. The patron thinks a little better of you.',
  failed: 'Tigranocerta opens, in the end, after a month, because the Parthian king has a war somewhere else and cannot come. Nobody in the army thinks the section had anything to do with it. The patron thinks less of you.',
};
