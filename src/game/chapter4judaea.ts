// Chapter 4's Judaea (FRAME-chapter4 J2, J4, J6, J7; approved 2026-12-22): the briefing at Caesarea
// and its edges, the footing of 51, the three ways of 52, the night before Eleazar comes down, the
// credit and the posting's end. The same answers and effects as data.ts BRIEF, EDGE, INTO and
// STEPS; only the words are the place's. Words only.
//
// History (docs/HISTORY.md, checked 2026-12-22 in the Perseus translations of Josephus, War
// 2.223-246, Antiquities 20.105-136, and Annals 12.54): Ventidius Cumanus procurator; the cohorts
// on the Temple cloisters at the festivals; Galileans going up to the feasts through Samaria; at
// Ginea on the edge of Samaria and the great plain Galileans were attacked and killed; Cumanus did
// nothing (bribed by the Samaritans, says the Antiquities); the Galileans called in Eleazar son of
// Dinaeus, a robber of many years in the mountains, and burned Samaritan villages in the
// Acrabatene; Cumanus marched with the horse of Sebaste and four units of foot and armed the
// Samaritans; the leaders of Jerusalem went out in sackcloth and ashes and turned the crowd home.
// The game puts the Passover in 51 and Ginea in 52 (SPEC row of 2026-12-22). The cohorts of
// Judaea raised from Sebaste and Caesarea is from memory (Josephus names "Sebastenes" among them),
// unchecked. The merchant's cousin, the arms dealer, the headman and every path are invented.

type Lines = { label: string; clean: string; price: string; wrong: string };
type PlanLines = { text: string; answers: Record<string, Lines> };
type EdgeLines = Lines & { opened: string };

/** The briefing, spring 51, at Caesarea. */
export const BRIEF_JUDAEA: PlanLines = { text: `Caesarea is a Greek city on the coast of Judaea that Herod built out of nothing, with a harbour made of stone dropped into the open sea, and a palace on the rocks where the procurator lives, and temples to the Emperor that the Jews will not look at. The section comes in on a ship from Antioch and is billeted with the cohorts in the barracks by the theatre.

The cohorts here are not legionaries. They are the province's own, raised in Caesarea and Sebaste, Greeks and Samaritans mostly, and they hate the Jews and are hated back, with a hate that has been going on longer than anyone can remember. The section is a handful of legionaries among them, sent down from Syria for the feast.

The man who briefs you is the procurator's own secretary, a Greek freedman with ink on his fingers and a voice like oil. "Cumanus will go up to Jerusalem for the Passover," he says. "Everyone does. Half a million Jews in a city built for a tenth of that, all of them praying, all of them waiting for something. The cohort stands on the roof of the Temple cloisters and keeps order. You will be with it." He smiles. "There is another matter. The Galileans are buying blades. A great many blades. The procurator would like to know who is selling them, and with whose money."

Your orders: {official} How do you make ready?`, answers: {
  ground: { label: 'Learn Jerusalem and the roads: the Temple, its gates, and the ways the Galileans come.',
    clean: 'You go up to Jerusalem ahead of the feast with a merchant\'s caravan and spend a week walking it: the Temple courts and the cloisters round them, the stairs down to the lower city, the gates and where they narrow. And the roads north, through Samaria to Galilee, where the pilgrims walk. You draw it all. The secretary looks at your drawing for a long time.',
    price: 'You learn the city and the Temple courts, more or less. The roads north are still a rumour.',
    wrong: 'You walk round the Temple asking questions about the gates, in Greek, and a Temple guard follows you all the way back to your lodging.' },
  guide: { label: 'Find someone who speaks Aramaic and knows both peoples, and will tell you the truth.',
    clean: 'There is a merchant in Caesarea who sells oil to Jews and Samaritans and Greeks alike and is trusted, more or less, by all three. He has a cousin who goes up to Jerusalem for every feast. He will talk to you, carefully, about who hates whom and why, which is most of what there is to know here.',
    price: 'You find a trader who speaks Aramaic and some Greek. He knows the market; the rest is guesswork.',
    wrong: 'The man you find speaks Aramaic and Greek and sells what you tell him to the Samaritans, who sell it to the cohorts, who laugh at you.' },
  ready: { label: 'Drill the section for crowds: shields in, no blades, move people without killing them.',
    clean: 'You drill them every day for a month in the square by the theatre, with half the section as the crowd and half as the line, until they can move a mass of people with shields and shoulders and never stop it dead, and never draw. The cohorts of Caesarea watch and think it is very funny. The section does not care.',
    price: 'You drill them, and some of it takes. They know not to draw, at least.',
    wrong: 'You drill them for crowds, and the cohorts of Caesarea jeer at the Romans playing at shoving, and a fight breaks out in the square that takes the centurion to stop.' },
} };

/** The briefing's edges, opened by a clean answer, offered at the steps. */
export const EDGE_JUDAEA: Record<string, EdgeLines> = {
  scouted: { label: 'Use what you drew: the roads north through Samaria, and where they narrow.', clean: 'You know the road better than the men who use it, and you are where you need to be before they are.', price: 'The road has changed a little since you drew it; near enough.', wrong: 'The road was closed by a rockfall in the winter. Nothing lost but a day.', opened: 'What you learned of the roads will be useful later.' },
  guided: { label: 'Ask the merchant: he knows who is talking to whom.', clean: 'The merchant knows exactly who, and where they meet, and he tells you over a cup of his own oil-merchant\'s wine.', price: 'The merchant knows some of it. It is a start.', wrong: 'The merchant has gone to Alexandria for the season. Nothing lost but time.', opened: 'The merchant will be useful later.' },
  drilled: { label: 'Move them the way you drilled it in the square: shields in, no blades.', clean: 'The section does it as drilled, and the crowd moves, and nobody dies.', price: 'Most of them remember the drill. It is enough.', wrong: 'This crowd is nothing like the square. Nothing lost but time.', opened: 'The crowd drill will be useful later.' },
};

/** 51: a footing in the province, after the Passover. */
export const INTO_JUDAEA: PlanLines = { text: `After the Passover nothing in Judaea is the same, though everyone pretends it is. The dead are buried; the city goes back to its business; the procurator goes back to Caesarea. But on every road the section marches, the people stand aside and look at the ground, and in every village the children stop playing until the soldiers have gone by.

The feud between the Galileans and the Samaritans goes on underneath it all. Every feast, the Galileans walk to Jerusalem through Samaria, and every feast there is trouble on the road. This year there is more of it, and more blades in Galilee than there have ever been.

To get anything done here, you need a footing.`, answers: {
  force: { label: 'Make the province know the section: ride the pilgrim road and keep it open.',
    clean: 'At the Feast of Weeks you take the section up the pilgrim road through Samaria and walk it with the Galileans, there and back, and the stones that come out of the Samaritan villages come down on your shields, not on their heads. Nobody dies on the road that feast. The Galileans notice. So do the Samaritans.',
    price: 'You walk the road with the pilgrims, and keep most of it open. A man of the section takes a stone to the face at a village wall and loses two teeth.',
    wrong: 'You walk the road with the pilgrims, and a Samaritan village comes out at you with dogs and slings, and the section gives way, and the pilgrims see it.' },
  skill: { label: 'Learn the province: the languages, the feuds, and the price of a blade in Galilee.',
    clean: 'You learn enough Aramaic to buy bread and enough of the feud to know that nobody in it is lying, exactly; they just remember different things. And you learn the price of a sword in Galilee, which has doubled since the winter. Somebody is buying.',
    price: 'You learn something of the language and something of the feud. The blades are a rumour.',
    wrong: 'You ask about the price of swords in the wrong market, and the man you ask decides you want to buy one, and tells everyone.' },
  people: { label: 'Make friends: the merchant, the priests\' men, the Galileans who come down to the coast.',
    clean: 'The merchant of Caesarea has heard what the section did at the Passover, or did not do, and he asks you to dinner. Over the dinner, carefully, he tells you that the Galileans are buying blades from a dealer in Ptolemais with money that comes from Jerusalem, from men who think Rome will never do them justice. He does not tell you how he knows.',
    price: 'You make a friend or two. They talk to you about everything except blades.',
    wrong: 'You drink with a man who sells what he hears to the cohorts of Caesarea, and they decide the Romans from Syria are spying on them.' },
} };

/** 52: the ways, two steps each, before the feud breaks. */
export const STEPS_JUDAEA: Record<'force' | 'craft' | 'people', [PlanLines, PlanLines]> = {
  force: [
    { text: `In the autumn of 52 the Galileans go up to Jerusalem for the Feast of Tabernacles by the road through Samaria, as they always do, and at a village called Ginea on the edge of the great plain, the villagers come out and kill them.

Nobody knows how many. The Galileans' headmen go to Caesarea and ask Cumanus to punish the murderers, and Cumanus sends them away. In Galilee, men are taking down the blades they bought in the spring.`, answers: {
      strike: { label: 'Go to Ginea yourself, now, and take the men who did it before Galilee does.',
        clean: 'You ride for Ginea with the section without waiting for orders, and you are there before the Galileans and before the procurator, and you take the three men the whole village says did it, and bring them down to Caesarea in chains. The procurator cannot now say there was no one to punish.',
        price: 'You get to Ginea and take one of them. The others have gone into the hills. It is something.',
        wrong: 'You ride for Ginea and the village closes against you, every door, and you stand in the street with the section and the dead Galileans\' blood still on the stones, and nobody will say a name.' },
      section: { label: 'Go as a section and hold the road at Ginea, between the village and Galilee.',
        clean: 'You put the section across the road north of Ginea, shields locked, in the open where both sides can see you, and you stay there. For three days the Galileans come down to the road in bands and see the Roman shields across it, and go back. Ginea is not burned that week.',
        price: 'You hold the road, mostly. A band of Galileans goes round you in the night by the hill paths, and a farm outside the village burns.',
        wrong: 'You hold the road, and the Galileans go round you by the hill paths, every one of them, and you hear about it a day later.' },
      lead: { label: 'Plan it: the Galilean headmen to Ginea under your shields, the village made to answer.',
        clean: 'You bring the Galilean headmen down to Ginea under the section\'s shields, and make the village elders meet them in the square, and you stand between them while they talk. It is the worst afternoon of your life. At the end of it the village gives up two men, and the Galileans go home with them.',
        price: 'You get them in the same square. It ends in shouting, but it ends.',
        wrong: 'You get them in the same square, and a Galilean draws, and you spend the rest of the day getting the headmen out alive.' },
    } },
    { text: `It is too late. A man called Eleazar son of Dinaeus, who has lived in the mountains as a robber for twenty years, has come down to the Galileans with his band, and they are gathering in the hills above the Acrabatene, the Samaritan country, to burn it.

Cumanus is in Caesarea, and has not moved.`, answers: {
      ground: { label: 'Find where Eleazar is gathering them, and get there first.',
        clean: 'You track them through the hills for two days, by the smoke of their fires and the broken branches of men in a hurry, and on the third morning you are on the ridge above their camp, counting them. There are more than you thought. But now the procurator knows where.',
        price: 'You find them, too late to count them. You know where they are going.',
        wrong: 'You lose the track in the rocks, and wander the hills for two days, and come back to find Eleazar has moved.' },
      drive: { label: 'Take the section out to the Samaritan villages, and hold them until the procurator comes.',
        clean: 'You go into the Acrabatene with the section and go from village to village, getting the people up the hills and the cattle out of the valleys, and when Eleazar\'s men come down they find the villages empty. They burn them anyway. Nobody is in them.',
        price: 'You get some of the villages empty in time. Not all.',
        wrong: 'You go into the Acrabatene, and the Samaritans think you have come to help the Galileans, and close their gates against you.' },
      show: { label: 'Go up to Eleazar\'s camp under a branch, and tell him what Rome will do.',
        clean: 'You go up to the camp with two men and a branch, and Eleazar sees you, which surprises everyone, including him. He is an old man, older than you expected, with a face like a walnut. You tell him what the procurator will do, and what the governor of Syria will do after that. He listens. In the morning half his band has gone home.',
        price: 'He listens to you, and laughs, and lets you go. Some of his men are thinking.',
        wrong: 'He does not see you. His men take the branch off you and break it and send you back down the hill with your face bloody.' },
    } },
  ],
  craft: [
    { text: `The blades the Galileans are carrying came from somewhere, and were paid for by someone. The real work, the reason the section is in Judaea, is to find out who, before the blades are used.

Since Ginea there is very little time.`, answers: {
      pass: { label: 'Go into Galilee as a Syrian dealer with blades to sell, and see who buys.',
        clean: 'You go up into Galilee with a mule load of Syrian blades and the merchant\'s cousin to do the talking, and you sell three swords in a village above the lake, and the man who buys them pays in Tyrian silver, new, from a bag with a seal on it you have seen before. In Jerusalem, on the steward\'s bag of a priestly house.',
        price: 'You sell blades, and hear where the money comes from: Jerusalem, people say. No names.',
        wrong: 'A man in the village has seen you before, in Caesarea, in the procurator\'s train. You leave faster than dealers do.' },
      watch: { label: 'Watch the road from Ptolemais, where the blades come in from the coast.',
        clean: 'You lie up above the road from Ptolemais for six days, and on the sixth a train of mules comes up from the coast with long bundles under the sacks, and you follow it into Galilee, to a farm where Eleazar\'s men are waiting. And the man who pays them is a steward you know by sight, from Jerusalem.',
        price: 'You see the mules come up from the coast and where they go. Not who pays.',
        wrong: 'You watch the wrong road for six days. The blades come by another.' },
      coin: { label: 'Pay a dealer in Ptolemais to tell you who his buyers are.',
        clean: 'The dealer in Ptolemais is a Phoenician who sells to anyone and owes loyalty to none of them. A purse of your silver gets you his book of sales, and the names in it.',
        price: 'The dealer takes your silver and gives you some names, not all.',
        wrong: 'The dealer takes your silver and sells your name to his buyers.' },
    } },
    { text: `You know where the blades come from. What you do not know is the other silver, the silver the Galileans swear went to the procurator from the Samaritans, to make him look the other way at Ginea. If it is true, the whole province is about to burn because a Roman was paid to do nothing.`, answers: {
      read: { label: 'Read the procurator\'s accounts: the secretary keeps them, and keeps them well.',
        clean: 'The secretary keeps the procurator\'s accounts in a hand like print, and you read them by night in the palace archive, with the secretary\'s own lamp. It is there, if you know how to read it: a gift from the Samaritan elders, entered as a gift, on the day after the Galileans came to ask for justice.',
        price: 'You get to the accounts and find something. It might be a bribe. It might be a gift.',
        wrong: 'You get to the accounts, and the secretary finds you there, and smiles, and asks if you have found what you are looking for.' },
      follow: { label: 'Follow the Samaritan elders when they next come down to Caesarea.',
        clean: 'You follow the elders from the gate to the palace, and from the palace to a house by the harbour where the procurator\'s secretary meets them, and you see a chest go in that does not come out. You have seen enough chests now to know what is in them.',
        price: 'You follow them to the palace. After that you lose them.',
        wrong: 'You follow the elders, and they notice, and complain to the procurator about a Roman soldier who stalks honest men.' },
      man: { label: 'Send the best man of the section into the procurator\'s guard.',
        clean: 'The procurator wants legionaries for his own guard, not the cohorts of Caesarea, whom he does not trust. The best man of the section stands at his door for a month, and hears every visitor, and sees every chest.',
        price: 'He gets into the guard. He hears enough to be sure, not enough to prove.',
        wrong: 'He gets into the guard, and the secretary sees him looking at a letter, and he is sent back to the section with a flogging.' },
    } },
  ],
  people: [
    { text: `The Galileans' headmen came to Cumanus after Ginea and were sent away. They are the only men who can stop their own young men from going up into the hills with Eleazar.

What they need is a reason to try: a Roman who will listen to them.`, answers: {
      friend: { label: 'Go to the merchant of Caesarea: he knows the Galilean headmen and they trust him.',
        clean: 'The merchant takes you up to Galilee himself, to a village above the lake where the headmen meet, and you sit on the floor of a house with them and listen to them for an afternoon. At the end of it they agree to go back to their villages and try. It is more than anyone else has asked of them.',
        price: 'The merchant gets you to them. They listen. They are not sure.',
        wrong: 'The merchant will not take you: since Ginea, he says, no friend of the Galileans should be seen with a Roman.' },
      patron: { label: 'Write to your patron, for a word to the governor of Syria.',
        clean: 'Your patron writes to Ummidius Quadratus, the governor of Syria, whom he knows, and the governor sends a tribune down to Caesarea to ask the procurator what he is doing about Ginea. The procurator does not enjoy the visit.',
        price: 'Your patron writes; the letter reaches Antioch late. It helps a little.',
        wrong: 'Your patron does not answer, or his letter goes astray. Antioch never hears your name.' },
      talk: { label: 'Go up into Galilee yourself, and talk to them in their own villages.',
        clean: 'You go up into Galilee with two men and no armour, and sit in the villages, and talk in your bad Aramaic, and listen. They tell you about Ginea. You tell them that you will take it to the procurator, and if the procurator will not listen, to the governor of Syria. They do not believe you. But they agree to wait.',
        price: 'You talk, and they listen, and do not believe you. Some of them wait anyway.',
        wrong: 'You go up into Galilee and nobody will talk to a Roman, and a boy throws a stone at you from a roof, and you go back down.' },
    } },
    { text: `The headmen will hold their young men if they can tell them that Rome will punish Ginea. Somebody has to make that true.`, answers: {
      tongue: { label: 'Give them your word, in Aramaic, as a man gives it.',
        clean: 'You give them your word in their own tongue, badly, with your hand on the headman\'s, and he hears it. He goes back to his village and holds his young men for a week, which is long enough.',
        price: 'You give your word, half in Aramaic and half through the merchant. They hold some of them.',
        wrong: 'Your Aramaic says something you did not mean, and the headman goes home with a promise you did not make.' },
      bribe: { label: 'Pay what it takes for the procurator\'s secretary to put Ginea on the procurator\'s table.',
        clean: 'The secretary is a man who can be bought, and you buy him, and Ginea is on the procurator\'s table in the morning with the names of the men who did it. The procurator, faced with it, has to act.',
        price: 'The secretary takes your silver and puts Ginea on the table. The procurator puts it under something else.',
        wrong: 'The secretary takes your silver, and the Samaritans\' too, and Ginea stays where it was.' },
      man: { label: 'Leave a man of the section with the headmen, as a pledge that Rome will come.',
        clean: 'The best man in the section stays in the headman\'s house as a pledge, and the headmen hold their villages, because a Roman who leaves his own man among them is a Roman who means to come back.',
        price: 'He stays as a pledge. The headmen hold some of their young men.',
        wrong: 'He stays as a pledge, and when Eleazar comes down from the mountains, he has to get out of Galilee on his own, at night.' },
    } },
  ],
};

/** The night before Eleazar comes down, on the climax screen (autumn 52). */
export const CLIMAX_JUDAEA = `Eleazar's camp is in the hills above the Acrabatene, and tomorrow he comes down. Every Samaritan village in the valley knows it. In Caesarea, at last, Cumanus is calling out the horse of Sebaste and four cohorts of foot.

Tonight is the last night anything can be done before it is all done with swords. The blades and the silver, the headmen and their young men, the procurator and his secretary: whatever the section has, it has it now.

The section is to stop the feud before it becomes a massacre.`;

/** The credit, after the climax (a met objective). */
export const AFTER_JUDAEA = 'It is done. When Eleazar comes down from the hills in the morning, half the Galileans who were to come with him have stayed at home. The report goes back to Caesarea, and on to Antioch, with somebody\'s name on it. Whose?';

/** The posting's end, by result: the march, and the leaders in sackcloth (War 2.234-238). */
export const TOLD_JUDAEA: Record<'met' | 'part' | 'failed', string> = {
  met: 'Eleazar comes down with a fraction of what he might have had, and the villages he burns are empty. Cumanus marches out of Caesarea with the horse of Sebaste and arms the Samaritans and kills and takes as many as he can find, but there are fewer to find. Then the leaders of Jerusalem come out on the road in sackcloth, with ashes on their heads, and beg the rest to go home before Rome comes to the Temple, and they go. The patron thinks better of you.',
  part: 'Eleazar comes down and burns the Samaritan villages, and Cumanus marches out with the horse of Sebaste and arms the Samaritans, and there is killing on both sides before the leaders of Jerusalem come out in sackcloth and ashes and turn the crowd home. It could have been worse. The patron thinks a little better of you.',
  failed: 'Eleazar comes down and burns the villages of the Acrabatene, and nobody in them is spared. Cumanus marches out with the horse of Sebaste, and arms the Samaritans, and kills and takes alive as many Galileans as he can catch. In the end it is the leaders of Jerusalem, in sackcloth and ashes on the road, who stop it, not Rome, and not you. The patron thinks less of you.',
};
