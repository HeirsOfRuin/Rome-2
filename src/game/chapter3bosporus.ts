// Chapter 3's Bosporus (FRAME-chapter3 B1, B4, B6; approved 2026-12-22): the briefing at
// Byzantium and its edges, the footing of 49, the three ways of 50, the night before Uspe, the
// credit and the posting's end. The same answers and effects as data.ts BRIEF, EDGE, INTO and
// STEPS; only the words are the place's. Words only.
//
// History (docs/HISTORY.md, Annals 12.15-21, checked 2026-12-22): Aquila's few cohorts; Cotys,
// young; Eunones of the Aorsi, his cavalry to fight in the field and the Romans to take the towns;
// the march with the Aorsi at the van and rear and the Bosporans in Roman arms in the centre; Soza
// in Dandarica; the Panda; Uspe; Zorsines's hostages within three days of the Tanais; the wreck on
// the Tauric shore; Mithridates at Eunones's feet; Cilo and Aquila's decorations. The section's
// passage from Byzantium is invented; so are the steward Philon, Eunones's nephew, every well and
// gully. Byzantium as the gathering place is the game's (data.ts SAFE_CITY), not Tacitus's.

type Lines = { label: string; clean: string; price: string; wrong: string };
type PlanLines = { text: string; answers: Record<string, Lines> };
type EdgeLines = Lines & { opened: string };

/** The briefing, spring 49, at Byzantium. */
export const BRIEF_BOSPORUS: PlanLines = { text: `Byzantium sits on its hill between two seas, and every ship that goes into the Black Sea goes past its walls. The section comes in on a grain ship from the south, seasick to a man, and is put ashore on a quay full of Greeks shouting in five dialects.

The man who briefs you is a centurion of the cohorts that went north three years ago with the governor of Moesia and stayed, under a Roman knight called Julius Aquila, to hold the Bosporan kingdom for its new king. He is home for a month to take back men and money, and he looks as if he would rather go anywhere else.

"Here is the whole of it," he says. "The old king, Mithridates, was put off his throne and his brother Cotys put on it. Cotys is a boy. Mithridates is not. He has gone out on the steppe and raised every tribe that hates Rome or loves a fight, and they are coming. We have a few cohorts and the king's army, which is six hundred farmers in borrowed armour. What we also have," and he puts his finger on the map where the grass begins, "is Eunones, king of the Aorsi, and his horse. Thousands of them. If they ride with us, we win. If Mithridates buys them, we are dead, every one of us, and the Bosporus goes with us."

Your orders: {official} How do you make ready?`, answers: {
  ground: { label: 'Learn the steppe: the rivers, the wells, the roads the armies use.',
    clean: 'You spend a week with the ship captains and the grain factors who trade up to the Tanais, and with a map-maker who drew the coast for the governor. By the end you know the rivers in order, east to west, and where they can be crossed in summer, and where the wells are, and which of them go dry. The centurion looks at your tablet and copies it.',
    price: 'You learn the rivers in order and where they cross. The wells are guesswork.',
    wrong: 'The map-maker drew his map from what sailors told him, and sailors have never walked inland in their lives. Half of what you learn is wrong, and you will not find out which half until you are standing in it.' },
  guide: { label: 'Find someone who knows the Aorsi, and can speak for you to them.',
    clean: 'There is a horse dealer at the cattle market, an Aorsian half-blood with a Greek name and a Sarmatian face, who has sold horses to Eunones\'s household for twenty years. He will come with you, for a price, and he knows which of the king\'s nephews matters and which only thinks he does.',
    price: 'You find a trader who has been among the Aorsi and speaks some of their tongue. He knows the outside of things.',
    wrong: 'The man you find has been among the Aorsi, and he talks about it to everyone, in every wine shop on the quay, including the men who sell news to Mithridates.' },
  ready: { label: 'Put the section on horses, every day, until they can ride.',
    clean: 'The cohorts in the kingdom have a few horse, and the centurion has orders for a section that can ride with them. You buy the worst horses in Byzantium cheap and ride them every day on the hills behind the city, until the section can stay on at a trot and fight from the saddle without falling off more than once. The horses hate it. So do the men. By the time the ship sails they can ride.',
    price: 'The section learns to stay on, at least. Fighting from up there is another matter.',
    wrong: 'Two men are thrown on the first day and one of them breaks his wrist. After that the section rides like men carrying eggs.' },
} };

/** The briefing's edges, opened by a clean answer, offered at the steps. */
export const EDGE_BOSPORUS: Record<string, EdgeLines> = {
  scouted: { label: 'Use what you learned in Byzantium: the river crossings and the wells.', clean: 'You know where the ford is before the scouts do, and the column is across while the enemy is still waiting at the wrong one.', price: 'The ford is where you said; the well beyond it is dry. Near enough.', wrong: 'The river has moved its bed since the map was drawn. Nothing lost but a day.', opened: 'What you learned of the rivers and wells will be useful later.' },
  guided: { label: 'Send the horse dealer to the Aorsi: he knows whose ear to have.', clean: 'He goes into the Aorsi camp with two good horses as a gift and comes out at dawn with the name of every man there who has taken Mithridates\'s silver.', price: 'He comes back with something: a name or two, and a warning.', wrong: 'He comes back with nothing but a hangover. Nothing lost but time.', opened: 'The horse dealer will be useful later.' },
  drilled: { label: 'Go in on horseback, the way you drilled it on the hills.', clean: 'The section rides in as one, the way it learned behind Byzantium, and the Aorsi stop laughing at the Romans on horses.', price: 'Most of them stay on. It is enough.', wrong: 'The ground is nothing like the hills. Nothing lost but time.', opened: 'The section can ride; that will be useful later.' },
};

/** 49: a footing in the kingdom, after the ride with the Aorsi. */
export const INTO_BOSPORUS: PlanLines = { text: `The Bosporan kingdom is a string of Greek cities along the straits where the Sea of Azov runs into the Black Sea, rich on fish and grain, with the steppe at its back like weather. The king's city is Panticapaeum, on a hill over the harbour, with a palace on top that has been painted for Cotys and not yet dried.

All summer the war comes and goes on the edge of the grass: a village burned, a herd driven off, a column of the Aorsi riding in to be paid and riding out again. Mithridates's men are everywhere and nowhere. So is the silver he is spending.

To get anything done here, you need a footing.`, answers: {
  force: { label: 'Make the kingdom know the section: ride out after the raiders, and come back with them.',
    clean: 'A band of the Dandaridae has been taking cattle from the farms behind the city all summer. You go out with the section and a dozen Aorsi, and come back four days later driving the cattle in front of you and the band\'s leader on a rope behind. The city comes out on the walls to watch. After that the Bosporans call the section by a Greek word that means something like the wolves.',
    price: 'You ride out after the raiders and catch some of them. A man of the section comes back across his saddle, alive, with an arrow through the meat of his leg. The city knows the section after that.',
    wrong: 'You ride out after the raiders and ride into an ambush in a gully, and get out of it by running. The Aorsi who rode with you tell the story in every tent on the steppe, and in the telling the Romans ran faster each time.' },
  skill: { label: 'Learn the kingdom: who holds what, who hates whom, and what the steppe wants.',
    clean: 'You learn it the slow way, a city at a time, from harbour masters and priests and the grain factors who buy from the tribes. By the autumn you know that the Aorsi want two things, silver and respect, and that Mithridates can offer the first and Rome cannot easily offer the second. You write it down. Aquila reads it twice.',
    price: 'You learn some of how the kingdom works: the cities, the grain, who pays whom. The steppe is still a closed book.',
    wrong: 'You ask too many questions in the wrong harbour, and a Greek merchant who sells to both sides decides you are a spy for one of them. He is not sure which. He tells both.' },
  people: { label: 'Make friends: the king\'s steward, the harbour masters, the Aorsi who come to be paid.',
    clean: 'The king\'s steward is a fat, clever Greek called Philon who has served three kings and means to serve a fourth if he has to. He likes soldiers who can talk, and you can. By the end of the summer you eat at his table once a week, and he tells you which of the king\'s friends are writing to the king\'s brother.',
    price: 'You make a friend or two at the palace. They talk to you about everything except what matters.',
    wrong: 'You drink with the wrong steward, a man who is already writing to Mithridates, and your name goes into his letters as a Roman who asks questions.' },
} };

/** 50: the ways, two steps each, on the march east to Uspe. */
export const STEPS_BOSPORUS: Record<'force' | 'craft' | 'people', [PlanLines, PlanLines]> = {
  force: [
    { text: `In the spring the column goes east into Dandarica, where Mithridates has driven out the native king and taken his country. The Aorsi ride at the front and the back, and the cohorts and the king's Bosporans march in the middle. The first town in the way is Soza, behind a palisade on a rise above a stream.

Mithridates's riders watch the column from the ridges every day. If Soza holds out, the Aorsi will start to wonder whether the Romans can do what they promised: take the towns.`, answers: {
      strike: { label: 'Lead the assault on the gate yourself, and show them.',
        clean: 'You go up the slope at the gate with the section at your back and an axe in the hands of the biggest man you have, and the gate goes in at the fourth blow, and you are through it first. Soza is taken by noon. The Aorsi saw it from the ridge. That night Eunones\'s nephew comes to your fire and asks to see the axe.',
        price: 'The gate goes in and Soza is taken, but a man of the section is down with a spear through his shoulder in the gateway, and is carried back to the baggage.',
        wrong: 'The gate holds. You go back down the slope under a rain of stones, carrying two men, and the Aorsi on the ridge watch you do it.' },
      section: { label: 'Go in as a section, shields locked, by the stream where the palisade is weakest.',
        clean: 'The stream has undercut the palisade at the bottom of the rise, and the stakes there lean like drunks. The section goes up the streambed with shields over their heads and pulls three stakes out by hand, and is inside before anyone thinks to look down there.',
        price: 'The palisade by the stream gives, slowly, and the section gets in, with men hurt by stones from above while they dug at it.',
        wrong: 'The stream is deeper than it looked, and the bank is soft, and the section is stuck at the foot of the palisade with the defenders dropping things on them. You pull back.' },
      lead: { label: 'Plan it: the Bosporans at the front for show, the section round the back.',
        clean: 'You put the king\'s Bosporans in front of the gate in their Roman kit, banging their shields and looking like an army, and take the section round the back in the dark. When the defenders run to the gate, you come over the back wall. It is over before the sun is up.',
        price: 'The Bosporans make enough noise, and the section gets over the back wall, late. Soza falls by mid-morning.',
        wrong: 'The Bosporans make the noise and then, seeing nobody shoot at them, wander off to cook breakfast. The defenders come back from the gate to the back wall in time to meet you.' },
    } },
    { text: `Beyond Soza the column turns north-east toward the Siraci, whose king Zorsines has thrown in with Mithridates. Every night the Aorsi camp a little further from the cohorts. Every night there are more riders on the ridges.

Mithridates's envoys have been seen at Eunones's camp. Nobody says it aloud, but everyone in the column has worked it out: the Aorsi are waiting to see which way it goes. The Romans need to show them, before the river.`, answers: {
      ground: { label: 'Find the enemy\'s camp in the hills, and show the Aorsi where to strike.',
        clean: 'You go out two nights running with the section on foot, through grass to the chest, and on the second night you find the riders\' camp in a fold of the hills, three hundred horses and their fires. You bring Eunones\'s nephew to see it. In the morning the Aorsi fall on it, and come back with horses and heads and a great deal of respect for the Romans who found it.',
        price: 'You find the enemy\'s camp, but they move before the Aorsi can strike. The Aorsi see you found it, at least.',
        wrong: 'You go out in the dark and get lost in the grass, which all looks the same, and come back at noon to find the column has gone on without you.' },
      drive: { label: 'Take the section out at the head of a sweep, and drive the riders off the ridges.',
        clean: 'You go up onto the ridges at dawn with the section and the ala, and drive the watchers off them, and keep driving, all day, until there is nobody between the column and the river but grass. The Aorsi ride along behind and watch you do it, and in the evening they camp next to the cohorts again.',
        price: 'You clear the near ridges and lose a horse and a man\'s good arm doing it. The far ones fill up again by evening. It is something.',
        wrong: 'You go up onto the ridges and they let you, and then they come round behind you. You fight your way back to the column at dusk, and the Aorsi have watched all of it.' },
      show: { label: 'Ride into the Aorsi camp yourself and tell them what Rome is.',
        clean: 'You ride into the Aorsi camp with two men and no armour, and sit down at Eunones\'s nephew\'s fire, and tell him, through the horse dealer, what happened to every king who ever bet against Rome. You name them. There are a great many. He laughs, and pours you mare\'s milk, and when you leave the Aorsi camp moves back next to the cohorts.',
        price: 'They listen, and give you mare\'s milk, and the camp moves a little closer. A little.',
        wrong: 'They listen politely, and give you mare\'s milk, and when you have gone they laugh about the Roman who came to frighten them with stories.' },
    } },
  ],
  craft: [
    { text: `The steppe is enormous and empty and everybody on it knows everything. Mithridates's envoys ride between the tribes, and some nights they ride into Eunones's camp.

If you knew who carries Mithridates's silver, and where to, you would know which of the Aorsi are for sale.`, answers: {
      pass: { label: 'Go among the Aorsi as a horse buyer, with the dealer, and listen.',
        clean: 'You buy horses for a week, badly, and spend the rest of the time listening, and by the end you know who among the Aorsi has a new silver bowl and a Bosporan sword. Three men, all close to Eunones\'s nephew. Aquila sends the nephew a present, and a quiet word about the three.',
        price: 'You hear enough to know there is silver in the camp, and roughly whose.',
        wrong: 'Somebody in the camp knows a soldier when he sees one, even one buying horses. They sell you two lame horses and tell everyone.' },
      watch: { label: 'Watch the tracks: find where the envoys come in from the steppe.',
        clean: 'The envoys come in by night from the east, along a dry stream bed, always the same one. You lie up above it with two men for three nights, and on the third they come, four riders and a pack horse. You take them at the bottom of the gully. The silver on the pack horse goes to Aquila; the envoys go to Eunones, who is very interested to meet them.',
        price: 'You find the way they come in, and see them come, but they are too many to take. You know the road, at least.',
        wrong: 'You watch the wrong gully for three nights. The envoys come and go by another.' },
      coin: { label: 'Pay one of the king\'s men in the Aorsi camp to tell you everything.',
        clean: 'There is a Bosporan in the Aorsi camp who keeps the accounts of what Rome pays them, and he is underpaid himself. A purse buys everything he knows, and he knows who is taking silver from both sides.',
        price: 'The man takes your money and tells you some of it.',
        wrong: 'The man takes your money and tells Mithridates\'s envoys about it too.' },
    } },
    { text: `The silver is coming from a merchant in one of the Greek cities on the far side of the straits, who buys grain from the Siraci and sells it for Mithridates. He has been doing it for a year. The column is nearing the river Panda, and there is very little time.`, answers: {
      read: { label: 'Read the merchant\'s books: they will show where the silver goes.',
        clean: 'You get into the merchant\'s counting room with Philon\'s seal and a lamp, and you read his books all night. It is all there, if you can read Greek ledgers: every payment, every name among the Aorsi, and the dates. You send it to Aquila by the fastest boat on the straits.',
        price: 'You get into the counting room and read what you can before morning. It is enough to know two of the names.',
        wrong: 'The books are in a cipher you cannot read, or in no order at all, and in the morning the merchant\'s men find the lamp still warm.' },
      follow: { label: 'Follow the next payment, from the merchant to the steppe.',
        clean: 'You let the merchant\'s man take the next payment out of the city and you follow him for four days onto the steppe, keeping a ridge between you. He leads you straight to the tent of the Aorsi chief who has been taking it. Aquila does the rest.',
        price: 'You follow the payment most of the way before you lose it on the grass. You know which clan, if not which man.',
        wrong: 'The merchant\'s man knows he is being followed, and leads you two days in the wrong direction, and laughs about it.' },
      man: { label: 'Send the best man of the section into the merchant\'s house, as a guard for hire.',
        clean: 'The merchant is hiring guards, because he is not a fool. You send him the best man in the section, with a story about a centurion he hit. Within a week the man is carrying the silver himself. He tells you where it goes.',
        price: 'The merchant hires him, and does not trust him, but he sees enough.',
        wrong: 'The merchant hires him, and a week later he is found in the harbour. He lives, just.' },
    } },
  ],
  people: [
    { text: `Eunones is a king, and kings are bought with respect, not silver. Mithridates is a king's son and can speak to Eunones as an equal. Aquila is a Roman knight and cannot.

What the Aorsi need is a friend among the Romans who is not too proud to sit at their fires.`, answers: {
      friend: { label: 'Go to the steward, Philon: he knows what every king in the region wants.',
        clean: 'Philon has served three kings, and he knows exactly what Eunones wants: not silver, but a letter in the Emperor\'s name calling him a friend of the Roman people. He drafts it himself, in the proper Greek, and Aquila sends it on. Eunones has it read out to his whole camp.',
        price: 'Philon tells you what Eunones wants. Getting it from Aquila takes longer.',
        wrong: 'Philon is busy with his own king\'s brother\'s letters, and has no time for yours.' },
      patron: { label: 'Write to your patron for a word from Rome to Eunones.',
        clean: 'Your patron has a friend who has a friend, and by the autumn a letter comes from the palace, with a seal on it, for the king of the Aorsi. Eunones does not read Latin. He does not need to.',
        price: 'Your patron writes back kindly. The letter he sends is from him, not from the palace. It helps.',
        wrong: 'Your patron does not answer. Rome is a long way from the steppe.' },
      talk: { label: 'Sit at Eunones\'s nephew\'s fire, and drink with him, and be a man he can talk to.',
        clean: 'You drink mare\'s milk at his fire every night for a month, which is a kind of courage. You learn to sit his way and eat his way and lose at his games gracefully. By the end he calls you his Roman, and when Mithridates\'s envoys come, he sends for you to sit with him while they talk.',
        price: 'He likes you, more or less. He is still listening to both sides.',
        wrong: 'You drink at his fire, and say the wrong thing about horses, and he does not ask you back.' },
    } },
    { text: `The night before the column crosses the Panda, Eunones's nephew sends for you. Mithridates has offered the Aorsi everything: silver, and grazing, and his sister for the nephew. The nephew wants to know what Rome offers.`, answers: {
      tongue: { label: 'Answer him in his own tongue, as much of it as you have.',
        clean: 'You answer him in the Aorsi tongue, badly, slowly, and he listens to every word because you have taken the trouble. You tell him what Rome offers: nothing he does not already have, except that it will still be here in a hundred years. He laughs, and pours you more milk, and in the morning the Aorsi cross the Panda with the column.',
        price: 'You answer him, partly in his tongue and partly through the dealer. He hears you. He is still thinking about the sister.',
        wrong: 'Your Aorsi is not up to it, and the dealer is drunk, and you say something about his mother that you did not mean.' },
      bribe: { label: 'Match Mithridates\'s silver, from the section\'s purse.',
        clean: 'You put a bag of silver on his rug, more than a legionary should have, and he weighs it in his hand and smiles. It is not the silver. It is that a Roman soldier paid it himself. The Aorsi cross the river with you.',
        price: 'He takes the silver. He is still thinking about the sister.',
        wrong: 'He takes the silver, and thanks you, and is still thinking about the sister.' },
      man: { label: 'Bring the man of the section he likes best, and let them talk.',
        clean: 'There is one man in the section the nephew has taken to, because he can ride and drink and lose at dice better than any Roman he has met. You bring him. They talk all night. In the morning the Aorsi cross the river with the column, and the nephew rides beside the section.',
        price: 'They talk all night, and the nephew is closer to Rome than he was. Not all the way.',
        wrong: 'They drink all night, and quarrel at dawn about a horse, and the nephew rides off with his men to the far end of the column.' },
    } },
  ],
};

/** The night before Uspe, on the climax screen (autumn 50). */
export const CLIMAX_BOSPORUS = `Uspe stands on its hill over the river Panda, walls and ditches, the town of the Siraci, and the column is camped below it. The towers are going up. In the morning the ladders go up after them.

Tonight Mithridates's last envoy is in the Aorsi camp, with the last of his silver. If the Aorsi ride away tonight, the column is alone on the steppe with a town in front of it and the Siraci behind, three days from the Tanais and a month from the sea. If they stay, Uspe falls, and the war is over.

The section is to see that they stay.`;

/** The credit, after the climax (a met objective). */
export const AFTER_BOSPORUS = 'It is done. In the morning the Aorsi are still in their camp, and Mithridates\'s envoy is riding east alone with his silver. The report goes back to Aquila with somebody\'s name on it. Whose?';

/** The posting's end, by result: Zorsines, the Tauric shore, Mithridates (Annals 12.17-21). */
export const TOLD_BOSPORUS: Record<'met' | 'part' | 'failed', string> = {
  met: 'After Uspe, Zorsines gives up. He sends hostages and lies down on his face before the Emperor\'s image, three days\' march from the Tanais, and the war is over without another battle. On the way home by sea a storm drives some of the ships onto the shore of the Tauri, who kill a prefect of the cohorts and the auxiliaries with him, and the section stands on the deck of a ship that did not founder and watches the smoke on the beach. In the winter word comes that Mithridates has walked into Eunones\'s hall and thrown himself at his feet, and been given up to Rome. The patron thinks better of you.',
  part: 'After Uspe, Zorsines gives up, and the war is over. Not all of the Aorsi stayed to see it; but enough did. On the way home a storm drives ships onto the shore of the Tauri, and men of the cohorts die on the beach. In the winter Mithridates gives himself up to Eunones, and is sent to Rome. The patron thinks a little better of you.',
  failed: 'Uspe falls, and Zorsines gives up, and the war is over, but the Aorsi were held by others, and some of them rode away in the night before the end and were not seen again. On the way home a storm drives ships onto the shore of the Tauri, and men of the cohorts die on the beach. In the winter Mithridates gives himself up to Eunones. The patron thinks less of you.',
};
