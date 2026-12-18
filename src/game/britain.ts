// The season's duties told on British ground, 43-46 (FRAME-chapter1 C6): the same duties, answers
// and effects as data.ts DUTIES; only the words are Britain's. Each outcome agrees with its effects;
// the effect sentence after it is the rules' own (beats.ts seasonFxWords). The ford's British words
// are older (beats.ts FORD_BRITAIN, calibration 2026-12-14). Words only: the deck is unchanged.
//
// They are drawn in the invasion summer of 43 as well as in 44-46, so they name no fort, road,
// tribe or year: "the tribes that have not come in", the column, the camp. The legion's road in
// 44-46 is not known (docs/HISTORY.md, FRAME-chapter1 section 9).
//
// History kept to what is general: farms of round houses with grain stored in pits in the ground;
// hill forts; a war band; Celtic speech close to Gaulish (the "lang" answers read his Celtic).
// The marching camp's ditch and rampart, dug every night on the march, is the army's routine.

type Lines = { label: string; clean: string; price: string; wrong: string };
type Words = { text: string; answers: Record<string, Lines> };

export const BRITAIN_DUTIES: Record<string, Words> = {
  forage: { text: 'The section is sent out with the mules to forage. The farms in this valley are round houses of wattle and thatch, smoke coming out through the roofs, a fence of stakes round each one. The people watch you come with their arms folded. Every one of them says there is no grain. The harvest was poor, they say. The army ate it, they say. Somewhere under your feet, in a pit lined with clay and stopped with a lid of turf, is the grain they are not telling you about.', answers: {
    barter: { label: 'Talk to them in their own tongue, and offer silver for it.',
      clean: 'An old woman laughs at your accent, and then she listens. The silver comes out, and so does the grain, from under the floor of a byre. While the mules are loaded her son tells you, low, where the war band is lying up, because they took his cattle too. The tribune hears it by evening, and the column goes round them.',
      price: 'They take the silver and sell you enough to load the mules, and not a sack more. Nobody says anything you can use. Nobody says anything at all.',
      wrong: 'They understand you well enough. They understand that you are a few men with mules, a long way from the camp, and one of the boys slips away over the fence while you are still haggling. On the road back the hedges fill.' },
    take: { label: 'Take it. Turn the farms over with the section behind you.',
      clean: 'You put the section round the biggest farm and start lifting turf, and the third pit is full. You take that and a pig and two cheeses, and nobody lifts a hand to stop you. The lads eat better that night than they have since the beach, and they know whose idea it was.',
      price: 'You find one pit, half empty, and take what is in it. It is enough to say you were out foraging. It is not enough to say much else.',
      wrong: 'The farm is empty when you get there: no people, no beasts, the fire still warm. You load the grain anyway. They come back for it in the afternoon, with their neighbours.' },
    range: { label: 'Range wide on your own, and find where they have hidden it.',
      clean: 'You go up the valley alone and read it the way you would read your own country. A path trodden where no path should be; turf cut in squares and laid back. Two pits and a cache of spears. You come back with the grain, and with a map in your head of where the men who use the spears come down from.',
      price: 'You walk the valley all morning and find one small pit under a hedge. It is something. The others came back with more.',
      wrong: 'The bog looks like a meadow until you are in it to the knee, and something in the ankle goes as you pull out. You limp the long way back with nothing in your hands.' },
  } },
  watch: { text: 'Night watch on the camp rampart. Below you the ditch, and beyond it the dark, and the dark here is not like the dark at home: no lamps, no dogs, no other camps, nothing between you and the hills but the wet. The fires behind you have burned down to red. A little after the second hour something moves out in the field: a pale shape, then not. A beast, maybe. The ground there runs down to the stream, where a man could come up close and nobody would see.', answers: {
    still: { label: 'Stand your post, still, and let your eyes do the work.',
      clean: 'You do not move. You let the dark settle into shapes. After a long time the shapes are men, a dozen of them, crawling, and you have the alarm out of your mouth before the first one reaches the ditch. By morning the whole camp knows which post saw them.',
      price: 'You watch until your eyes water. Whatever it was goes away down the stream, or was never there. The relief comes, and you go to sleep.',
      wrong: 'You watch the stream, where they should be. They come over the ditch on the other side of your post, and you hear them before you see them.' },
    rounds: { label: 'Walk your stretch of the wall and keep every man on it awake.',
      clean: 'You go along the rampart with a word for each man: a kick for the one dozing, a joke for the one who is frightened. When the shapes come up out of the stream, every man on the wall is awake and facing the right way. The section talks about it for days.',
      price: 'You walk the stretch from end to end, all night. Nothing comes out of the dark. The men on the wall think you are an old woman, and say so.',
      wrong: 'You find two of the section asleep at their posts. You cannot not report it. The centurion has them beaten in front of the cohort, and the section does not forget whose word it was.' },
    listen: { label: 'Go out over the ditch, down to the stream, and listen.',
      clean: 'You lie in the wet grass by the stream with your face in the mint and listen. Voices, low, in the speech you have been learning, counting. You count with them, and then you are back over the ditch with the number before they have finished gathering.',
      price: 'You lie by the stream until you cannot feel your hands. Nothing. Frogs. You come back over the ditch soaked to the waist and the centurion asks if you enjoyed your swim.',
      wrong: 'You are halfway down to the stream when the grass in front of you stands up.' },
  } },
  fort: { text: 'The legion halts in the middle of the afternoon to build the night\'s camp, as it does every day on the march: the ditch, the rampart from what comes out of the ditch, the stakes on top, the tents in their lines inside. The ground here is clay with flints in it, and it rained last night. Each century has its stretch of ditch, and the section has twenty feet of it. The light goes early here.', answers: {
    ditch: { label: 'Lay out the section\'s stretch yourself, the way the drill ground taught it.',
      clean: 'You peg it out with a cord, the right depth and the right slope, and set the men to it in pairs so the spoil goes up where it is wanted. It is the straightest twenty feet on that side of the camp. The centurion stops on his rounds and looks at it, and does not say anything, and goes on looking.',
      price: 'You peg it out and the clay fights you all the way. It is a ditch by dark, not much more, but you have learned more about clay in one afternoon than in a year of being told.',
      wrong: 'The side of it slumps in the wet as you are standing in it, and your own spade comes down on your shin. The others dig you out and finish it.' },
    drive: { label: 'Drive the section hard, and be the first stretch finished.',
      clean: 'You drive them without a breath and they hate you for every spadeful of it, and the section\'s stretch is finished while the rest are still knee deep. The prefect riding the line sees it and asks the centurion whose men they are.',
      price: 'You drive them and they finish, about when everyone else finishes. They did it hating you, and you got nothing for it.',
      wrong: 'You drive them, and they dig fast and badly in the failing light, and there is a place in the section\'s stretch where the rampart is low. In the night somebody else finds it first.' },
    share: { label: 'Take a spade and dig beside them.',
      clean: 'You take a spade and go into the ditch with them, and you dig as long as anyone. Nobody says anything. That night there is an extra piece of bread by your blanket, and the next day the section does what you tell it without looking at the veterans first.',
      price: 'You dig with them until it is dark. It is a ditch. They noticed, a little.',
      wrong: 'You dig until something in your back goes, low down, and you finish the evening sitting on the spoil heap with your hands on your knees.' },
  } },
  village: { text: 'A farmstead above the river, on a spur, with a bank and a ditch of its own: half a dozen round houses, a granary on legs, dogs. Word is that spears have been coming up the river to it from the tribes that have not come in, and the section is sent to search it. The people stand in front of the biggest house, the old man in the middle with his hands empty and his chin up, and watch you come in through their gate.', answers: {
    headman: { label: 'Go to the old man and speak to him in his own tongue.',
      clean: 'You speak to him as you would to an old man at home, and after a while he answers. He takes you to the granary himself, and there are the spears, under the grain, thirty of them, new. He gives you the name of the boatman who brought them. You go back without a blow struck, and with the name.',
      price: 'He listens to you without moving his face, and gives you five old spears from the thatch, rusted, the kind a farm keeps for boar. You both know it is not the whole of it. You take them.',
      wrong: 'He hears where your words come from and his face closes. He tells you a story about a man upriver. You go upriver, and the man upriver has friends.' },
    search: { label: 'Search it properly: the thatch, the pits, under the floors.',
      clean: 'You go through it like a man looking for his own lost purse: the thatch, the pits, the floors, the dung heap. Spears in the roof of the second house, a bag of foreign silver in a pit under the hearth. The tribune weighs the bag in his hand and looks at you.',
      price: 'You turn it over for an afternoon and find a few spears, which every farm has, and a lot of very angry people. The tribune says it was worth doing. He does not sound sure.',
      wrong: 'In the dark of the third house a man comes out of the bedding with a knife, and one of the section takes it in the arm before you can get to him.' },
    example: { label: 'Burn the big house, so the valley knows what hiding spears costs.',
      clean: 'You put the people out and fire the thatch, and it goes up with a roar, and the spears in the roof come down burning. Nobody in this valley will hide a spear again. The tribune likes it. Not all of the section like it, and they do not look at you while it burns.',
      price: 'It burns, and the old man watches it burn and does not move. There are no spears in it. The section does not talk on the way back.',
      wrong: 'The smoke can be seen for twenty miles, and it is seen. By the time you are back down at the river, there are men on every hill.' },
  } },
  prisoner: { text: 'A prisoner to take back to the tribune, a day\'s march to the main camp: a young man with a wound in his side and a torc they have not yet taken off him, which means somebody thinks he matters. His hands are tied in front of him. He walks between two of the section, and looks at the country going past as if he is learning it, and says nothing in any language.', answers: {
    question: { label: 'Walk beside him and talk to him in his own tongue.',
      clean: 'You talk about nothing for half a day: rivers, horses, your grandfather. In the afternoon he starts to talk back, and by evening you know whose son he is, and where his father\'s men will be at the new moon. The tribune hears it from you before he hears it from the interpreters.',
      price: 'He lets you talk, all day, and says nothing. Once he smiles at something you say, and you never find out what.',
      wrong: 'He answers you at last, at the top of his voice, a long shout to the hills on either side. You never find out what he said. You find out who heard it.' },
    tend: { label: 'See to his wound, so he gets there alive to talk.',
      clean: 'You clean the wound at the first stream and pack it with moss and bind it. He watches you do it. He walks better after, and at the camp he talks to the tribune. The section saw what you did, and that you were not soft about it either.',
      price: 'You bind it as well as you can. He gets there alive, grey in the face. What he says to the tribune is not much.',
      wrong: 'You bind it, and it bleeds through, and in the afternoon he sits down at the side of the road and does not get up again.' },
    hurry: { label: 'Keep him moving, hard, and be back before dark.',
      clean: 'You set a pace and hold it, and he holds it too, out of pride. You hand him over at the gate with the sun still up, and are on the wall with your century when they come at the camp that night.',
      price: 'You push, and he stumbles, and you push again. You come in after dark, footsore, and nobody thanks you for the speed.',
      wrong: 'You push him and yourself as hard as each other. By the last mile it is you that is stumbling, with a knee swollen up like a loaf.' },
  } },
  march: { text: 'A long march in the rain, on no road: a track along a ridge, through wood and out of it, with the baggage strung out behind for a mile and the mules up to their hocks in the low places. The wood comes close on both sides. Nobody has seen a Briton all day, which nobody likes.', answers: {
    pace: { label: 'Keep the section closed up and on the pace, whatever it costs.',
      clean: 'You keep them closed up all day, nobody straggling, nobody falling out to the baggage. The section is first into the camp site, shields still on its back, and the legate riding past sees it.',
      price: 'You keep up. So does the section, more or less. Nobody notices, which on a day like this is the best you can hope for.',
      wrong: 'On the last mile, on a root you did not see, something tears at the back of your thigh. You finish the march on it, and pay for that for a month.' },
    feet: { label: 'See to every man\'s feet at every halt.',
      clean: 'At every halt you have their boots off and the feet dried and the blisters bound, and you make them change their wrappings even when they swear at you. By evening there is not a man of the section limping, and half the century has come to ask how.',
      price: 'You do what you can at the halts. It helps. It is still a march in the rain.',
      wrong: 'You see to the feet, and one of the section goes lame anyway, a heel gone bad under the wrapping, and walks the last miles on the baggage.' },
    screen: { label: 'Go out on the flank, in the trees, where they would be.',
      clean: 'You go along the edge of the wood with your eyes on the ground and find the place where they lay up: trodden fern, a cold fire, the marks of a lot of men. They are ahead of you, waiting where the track drops. The column is ready for them when it gets there.',
      price: 'You walk the flank all afternoon, wet to the skin from the fern. There is nothing in the trees but trees.',
      wrong: 'They were in the trees. You find them by walking into them.' },
  } },
};

// ---- the revolt, 60-61 ---------------------------------------------------------------------------
// The same duties told in the revolt (place `revolt`, 60-61: the province burning behind an army
// marching back to it). Dealt in both years, before and after the battle, so they name no town, no
// battle and no leader: the burned farms, the refugees on the roads, a country gone over to the
// rebels, and the hunger after. Chapter 6 is not framed: Mona, the colony and the battle are its own
// scenes, not these. History behind them (docs/HISTORY.md, checked 2026-12-16, secondary and
// translation as quoted): the Iceni rose with the Trinovantes and others; the colony and two towns
// were burned; the governor marched back from Mona through a hostile population; the Fourteenth,
// with a detachment of the Twentieth and auxiliaries, about ten thousand men, fought the battle
// (Tacitus, Annals 14.31-37).
export const REVOLT_DUTIES: Record<string, Words> = {
  forage: { text: 'The army has outrun its supplies, and there is nothing to buy: the farms along the road are burned or empty, the people gone over to the rebels or gone into the woods. The section is sent out with the mules anyway. A mile off the road there is a farm that is not burned, which in this country now means something. Smoke from the roof. A dog. Somebody is home.', answers: {
    barter: { label: 'Go to the door alone, and speak in their tongue.',
      clean: 'An old man comes out with a hay fork and listens to you with it held across his body. He has seen what the rebels do to farms that will not join them, and what the army does to farms that did. In the end he sells you what he has, for twice what it is worth, and tells you which way the band went that took his sons. The column goes the other way.',
      price: 'He sells you a little, for too much, and watches you all the way back to the road. He does not say anything else. Nobody here says anything else.',
      wrong: 'He sells, smiling. When you are a mile down the track you understand why he was smiling.' },
    take: { label: 'Take what is there. The army has to eat.',
      clean: 'You take the grain from the pit, a cow, and the bacon hanging in the smoke of the roof. Nobody stops you. The section eats that night, which is more than half the army can say.',
      price: 'You take what you can find, which is not much: they have hidden most of it, or eaten it. A sack and a half. It is something.',
      wrong: 'You take it, and the woman of the house screams the whole time, and the woods behind the farm are not as empty as they looked.' },
    range: { label: 'Go out alone and look for what they have hidden, and for who hid it.',
      clean: 'You find the grain in a pit in the next field under a heap of brush, and beyond it the tracks of a lot of men going east, with wagons, a day old. You come back with both. The tribune wants the tracks more than the grain.',
      price: 'You walk the fields for hours and find one small pit, half rotten. The country is picked clean.',
      wrong: 'You go into a ditch in the long grass and come out of it with a knee that will not straighten. You walk back on it, slowly, with nothing.' },
  } },
  watch: { text: 'Night watch on the rampart of a camp in a country that has gone over to the enemy. All night there are fires on the hills, more of them than there should be, and once a long way off a noise that might be singing. The army is small for what is out there, and every man on the wall knows it. Below you in the dark a ditch, a bank of thorn, and the field beyond.', answers: {
    still: { label: 'Stand still and silent, and let them show themselves.',
      clean: 'You stand like a post and let the night settle. A long time after midnight the thorn moves where there is no wind. You give the word, and the men who came to cut it meet a wall of shields instead.',
      price: 'You watch all night. The fires burn down on the hills. Whatever is out there does not come tonight.',
      wrong: 'You watch the thorn where they should come. They come through it somewhere else.' },
    rounds: { label: 'Walk your stretch and keep every man on it awake and facing out.',
      clean: 'Nobody sleeps on your stretch: you see to that, a word, a kick, a joke. When they come up the field before dawn the whole wall is awake for them, and the section knows whose doing it was.',
      price: 'You walk the stretch all night and nothing comes. The men curse you for every round.',
      wrong: 'You find a man of the section asleep with his chin on his shield. You report it, because you have to, here, now. The section does not thank you.' },
    listen: { label: 'Slip out past the thorn and listen to what is coming.',
      clean: 'You lie out in the field with the dew coming through your tunic and listen. Men talking, low, in a tongue you know; counting, arguing about the ditch. You are back over the thorn with how many and where before they have finished arguing.',
      price: 'You lie out until you are shaking with cold. Owls. Nothing else. You come back in before the dawn and nobody asks.',
      wrong: 'You are halfway to the hedge when somebody stands up out of it.' },
  } },
  fort: { text: 'The army halts to dig its camp for the night, as it does every night, and tonight every man digs as if he means it. There are no stragglers: stragglers in this country are found in the morning, what is left of them. The ground is dry, cracked from the summer, hard as a floor. Each century has its stretch, and the section has twenty feet of it, and the light is going.', answers: {
    ditch: { label: 'Peg out the section\'s stretch yourself and dig it properly.',
      clean: 'You peg it to the cord and set the men in pairs, and the ditch goes down clean and deep and the bank goes up behind it. It is the best stretch on that side of the camp. The centurion walks it at dusk and stamps on the bank, and it does not move.',
      price: 'The dry ground fights you, and the ditch is shallow at one end however you work it. You learn more about digging in hard ground in an evening than you wanted to.',
      wrong: 'A spade turns on a flint and goes into your foot. You finish the evening on the spoil heap with your boot full of blood.' },
    drive: { label: 'Drive the men hard to get it done before dark.',
      clean: 'You drive them without mercy and the stretch is done with light to spare. The prefect riding the line sees it. The men do not forgive you, and do not say so, because they are alive inside it.',
      price: 'You drive them, and it is done when everyone else is done. They hate you for nothing.',
      wrong: 'They dig fast and badly in the half dark, and there is a low place in the bank where the hard ground beat them. In the night it is found.' },
    share: { label: 'Take a spade and go into the ditch beside them.',
      clean: 'You dig beside them until the dark comes down. Nobody says anything about it. In the morning when the section forms up, you find you are standing where the men want you to stand.',
      price: 'You dig with them. It is a ditch. They saw.',
      wrong: 'You dig until something in your back gives, low down, and spend the night lying on it.' },
  } },
  village: { text: 'A village by a stream that the rebels came through, or that went with them; nobody can tell which, and the tribune wants to know. Half the houses are standing. A few people are still here, women and old men, and they stand in a knot in the mud between the houses and watch the section come in. One of the houses has new thatch, and a lot of feet have been through the gate.', answers: {
    headman: { label: 'Talk to the oldest of them, in their own tongue.',
      clean: 'She is a grandmother with burned hands. She talks to you because you talk to her and do not shout. The rebels took everything and every man, she says, and she tells you where they went, and you believe her. There is no fight here today, and the tribune has his answer.',
      price: 'They tell you nothing, politely, for a long time. In the end someone gives you a few spears from the new house, old ones. Everyone knows it is not all.',
      wrong: 'They hear what you are under the words. They give you a story about the hills to the west, and the hills to the west are full.' },
    search: { label: 'Search it: the new thatch, the pits, the floors.',
      clean: 'Under the new thatch: spears, shields, a bag of good silver plate that came out of a Roman house somewhere. The tribune turns a cup over in his hands and does not say where he thinks it came from. Neither do you.',
      price: 'You turn the village over and find nothing much: a broken shield, a few hunting spears. Just people trying to stay alive between two armies.',
      wrong: 'In the dark at the back of the new house a boy comes at you with a knife, and a man of the section takes it in the hand before he goes down.' },
    example: { label: 'Burn it. They chose their side.',
      clean: 'You put the people out and burn it, and nobody else in this valley will shelter a rebel. The tribune nods. Some of the section do not look at the fire, or at you.',
      price: 'It burns. There was nothing in it, and the old women watch it burn without a sound. Nobody in the section talks on the road back.',
      wrong: 'The smoke goes up, and every man for miles who had not made up his mind makes it up. The section is followed all the way back to the column.' },
  } },
  prisoner: { text: 'A prisoner to bring in: a big man taken in a skirmish yesterday, with a Roman soldier\'s belt on his waist that was not issued to him. He is to go back to the camp to be questioned, half a day through country where every hedge might have a spear in it. He looks at the belt when he sees you looking at it, and smiles.', answers: {
    question: { label: 'Walk beside him and talk to him in his own tongue.',
      clean: 'He talks, because he is proud of what they have done and wants a Roman to know it. You let him. In among the boasting are where they are going, how many they are, and what they mean to do. The tribune hears it from you first.',
      price: 'He laughs at your accent and says nothing all the way. At the gate he spits at your feet.',
      wrong: 'He answers you at last, loud, a long shout off a hilltop. Somebody hears it.' },
    tend: { label: 'See to his wound, so he gets there able to talk.',
      clean: 'You clean the cut on his side and bind it, and he watches you do it with his face set. He gets there walking, and talks. The section saw it, and saw that you never let your guard down while you did it.',
      price: 'You bind it. He gets there, barely, and says very little.',
      wrong: 'You bind it and it bleeds through and he dies on the road, still wearing the belt.' },
    hurry: { label: 'Keep him moving fast, and get inside the ditch before dark.',
      clean: 'You push him and he keeps up, out of pride, and you are inside the camp with the sun still up. That night the camp is attacked, and you are on the wall for it.',
      price: 'You get there after dark, footsore and jumping at every hedge. Nothing happened. You do not believe it until you are inside.',
      wrong: 'You drive him and yourself until it is you that is falling behind, with a knee swollen up like a fist.' },
  } },
  march: { text: 'A forced march, as fast as the army can go, along a road that was a good Roman road a month ago. Now there are carts overturned on it, and dead oxen, and once a burned wagon with things in it you do not look at. People coming the other way with everything they own on their backs, who stop and stare at the column and say nothing. The pace is cruel. The army cannot afford to be strung out in this country.', answers: {
    pace: { label: 'Keep the section closed up and on the pace, whatever it costs.',
      clean: 'Nobody of the section falls out, all day. The section is in its place in the column when it halts, shields up, and the legate riding back down the line sees it.',
      price: 'You keep up, and the section keeps up, more or less. On a day like this that is all anyone asks.',
      wrong: 'On the last mile, something goes in the back of your thigh, and you finish the march on it.' },
    feet: { label: 'See to every man\'s feet at every halt, however short.',
      clean: 'At every halt the boots come off and the feet get seen to, whatever the men say. By evening there is not one of the section limping, and the century has noticed.',
      price: 'You do what you can at halts that are too short to do anything. It helps a little.',
      wrong: 'One of the section goes lame anyway, a heel gone bad, and finishes the day on a wagon, which in this country is not a safe place to be.' },
    screen: { label: 'Go out on the flank, where the hedges are.',
      clean: 'You walk the flank through the fields and find where they lay up to watch the road: trodden grass, bread crusts, a lot of men. They are ahead of the column, at the place where the road drops to the river. The column is ready when it gets there.',
      price: 'You walk the flank all afternoon and find nothing but burned farms.',
      wrong: 'They were in the hedges. You find them by walking into them.' },
  } },
};

// ---- the nights in camp in Britain, 44-46 (FRAME-chapter1 section 11, "Britain's nights") ----
//
// The same nights, answers and effects as data.ts NIGHTS; only the words are Britain's, in winter
// quarters at the season's end in 44 and 46 (the nights come in even years; dated autumn). `{man}` is the man the night is about:
// Kaeso, Varro, Celer or a man not named, and he may be any of them, so the words name no other
// man ("the veterans", "a man of the century"). The letter night is a soldier's will here, not a
// letter home: in 44 it could fall on Kaeso, whose own letter home is his section scene the same
// winter (section.ts). History (docs/HISTORY.md, unchecked): a soldier could make a will in service,
// and kept savings on deposit with the standards.
export const BRITAIN_NIGHTS: Record<string, Words> = {
  dice: { text: `Rain on the barrack roof for the ninth day. The section has played every game it knows and invented two more, and tonight it is dice again, on a cloak spread on the floor by the hearth, with the shutters closed against the wind.

{man} has been losing since the lamps were lit. He has lost his share of the wine, and then a week of someone else's fatigues, and now he has lost the little silver he had left, on one throw, to a man who laughed when it came up. {man} says the dice are weighted. The man who laughed says {man} can say that again outside.

They are both on their feet. The room has gone quiet in the way a room goes quiet before a fight, everybody suddenly interested in their kit. In a barrack this size a fight is never between two men for long.`, answers: {
    settle: { label: 'Settle it, as the man the section listens to.',
      clean: 'You take the dice off the cloak and roll them ten times in front of everyone, and they come up honest, more or less. Then you tell the winner to give back half, because a man who takes everything off a friend in the ninth week of rain is asking for a knife in the dark. He does. {man} takes it, and after a while he even laughs. The room breathes out.',
      price: 'You stand between them and make them sit down. Nobody gets back any money and nobody gets hit, and that is as far as it goes. {man} sulks by the hearth till the lamps go out.',
      wrong: 'You look at the dice and say they seem honest to you. {man} hears whose side you have taken, and says so, and goes out into the rain rather than stay in the same room. He comes back after midnight soaked through and does not speak to you for days.' },
    laugh: { label: 'Make a joke of it, and get the room laughing.',
      clean: 'You pick up the dice, look at them closely, and announce that they are weighted, both of them, toward whoever is not {man}. The room laughs. {man} tries not to and fails. The man who won buys the next jug, and by the end of it nobody remembers what the quarrel was about.',
      price: 'You say something about the gods of the dice and the gods of the rain being the same gods. A few men laugh. It is enough to get them sitting down again. Tomorrow it will be something else.',
      wrong: 'You make the joke, and the room laughs, and {man} hears them laughing at him. He looks at you the way a man looks at a stranger.' },
    pay: { label: 'Pay his losses yourself, and end it.',
      clean: 'You count the coins out onto the cloak. The winner picks them up, a little ashamed of himself. {man} says nothing then. Weeks later, on a march, he gives you the last of his bread without being asked, and you understand that he has been waiting for the chance.',
      price: 'You count the coins out onto the cloak. The winner picks them up, a little ashamed of himself. {man} says nothing then. Weeks later, on a march, he gives you the last of his bread without being asked, and you understand that he has been waiting for the chance.',
      wrong: 'You count the coins out onto the cloak. The winner picks them up, a little ashamed of himself. {man} says nothing then. Weeks later, on a march, he gives you the last of his bread without being asked, and you understand that he has been waiting for the chance.' },
  } },
  letter: { text: `{man} has been quiet all evening. When the others have gone to sleep he comes and sits on the end of your bunk with a wax tablet in his hands, turning it over.

"If I don't come back next season," he says, and stops.

It is a will he wants. Not much of one: he does not own much. The savings he has kept back on deposit with the standards. His good cloak, the one with the bronze brooch. A knife that was his father's. A few coins owed him by a man in another century, who will not pay unless somebody makes him. He has thought about who gets each thing, and he has thought about it for a long time; you can see that. A soldier can leave what he has to whom he likes, and it stands, if it is written down and witnessed.

He cannot write.

"It's nothing," he says. "It's just in case." His hands have not stopped turning the tablet over.`, answers: {
    write: { label: 'Write it for him, as he says it.',
      clean: 'You write it slowly, in the lamplight, and you make it say exactly what he means: the deposit to his mother, the cloak to the man in the section he names, the knife back to his brother. When you read it over to him he nods at every line. You both put your marks to it, and he takes it to the standard-bearer\'s strongbox in the morning. He sleeps that night like a man who has put something down.',
      price: 'You get it written. It reads like a clerk\'s copy of a will, all the stiff old words, and he has to ask you twice what one of them means. But it is written and witnessed, and he puts it away.',
      wrong: 'You get it written, but in the morning you see you have left out the brother, and the knife goes to nobody. You tell him. He makes you scrape it and write it again, and stands over you while you do.' },
    listen: { label: 'Take him to the headquarters clerk, who knows how a will should be made.',
      clean: 'The clerk wants a coin and a reason to bother. You find him the reason. {man} tells him every item, slowly, while you stand at the door, and the clerk writes it the proper way, with the proper words, and it goes into the strongbox where nobody can argue with it. {man} thanks you on the walk back, which he does not do often.',
      price: 'The clerk writes it out between two other jobs, quickly, without looking up. It will stand. {man} is glad it is done, and does not much want to talk about it.',
      wrong: 'The clerk is busy, and then he is at supper, and then it is too late. {man} takes the tablet back to the barrack and puts it under his bedroll, and says it can wait. You both know it can, probably.' },
  } },
  fear: { text: `The orders come before the frosts: in the spring the legion goes out again, as soon as the roads will take the carts. North and west, the veterans say, into the hills, where the tribes that have not come in are waiting for it.

{man} took the news the way the others did: a shrug, a curse, a joke about the weather in the hills. But you sleep in the next bunk, and he has not slept since. In the day he is short with everyone. At night he lies on his back with his eyes open, and twice you have heard him get up and go out, and not come back for an hour.

Tonight he is sitting on the step outside the barrack in the cold with his cloak round him, looking at nothing.`, answers: {
    drill: { label: 'Take him out to the drill ground in the dark, and work him till he stops thinking.',
      clean: 'You hand him a practice sword and don\'t give him the choice. An hour in the dark and the frost, shield to shield, until you are both blowing like horses and his arm has stopped shaking and started working. On the walk back he says, "Again tomorrow?" You go every night till the column marches. He goes out a better soldier than he came in.',
      price: 'You work him for half an hour, till his hands are steadier. It does not reach whatever is behind his eyes. But his hands are steadier.',
      wrong: 'He does it, for a while. Then he throws the practice sword down in the frost and asks you whether you think he is a coward. You did not. Now you are not sure what you think, and he can see it.' },
    talk: { label: 'Sit down beside him on the step, and let him talk.',
      clean: 'You sit down and say nothing for a while. Then he talks: about the river, and the reeds, and what he saw there, and how he keeps seeing it when he closes his eyes. You don\'t tell him it will pass. You tell him you see it too. That night, for the first time in a week, he sleeps.',
      price: 'You sit down beside him. He says a little, not much: that he does not like the hills. You say you don\'t either. It is something.',
      wrong: 'You sit down beside him, and he gets up. "I\'m fine," he says, and goes in. He isn\'t.' },
    leave: { label: 'Leave him be. Every man is afraid, and every man finds his own way through it.',
      clean: 'You leave him on the step and go to bed. Every man in this barrack is afraid of the hills; most of them are better at hiding it. He will find his own way through it, or he won\'t.',
      price: 'You leave him on the step and go to bed. Every man in this barrack is afraid of the hills; most of them are better at hiding it. He will find his own way through it, or he won\'t.',
      wrong: 'You leave him on the step and go to bed. Every man in this barrack is afraid of the hills; most of them are better at hiding it. He will find his own way through it, or he won\'t.' },
  } },
  fire: { text: `A night when the wind drops and the sky clears, and it is too cold to sleep. The section drags the bench up to the hearth and sits in a row in front of it like old men, with their feet in the ashes and their cloaks round their ears.

Somebody has got hold of a jug of the British beer, which is thick and sour and which everybody says they hate. It goes round anyway.

Somebody starts talking about home. Then everybody is: the river at the bottom of the field, a sister's wedding, the smell of a particular bakery in a particular street. Nobody here has seen home since the Rhine, or long before it. Nobody knows when they will see it again, or whether.`, answers: {
    story: { label: 'Tell them one of yours.',
      clean: 'You tell them about the worst day of your life before the legion, and you tell it so that it is the funniest, and by the end of it two of them have beer coming out of their noses. They make you tell it again the next night, and the night after that men from the next barrack come in to hear it. The century knows the section by it.',
      price: 'You tell them one about home. It goes down well enough; they laugh in the right places. Then somebody tells a better one.',
      wrong: 'You start a story and halfway through you realise it is not as funny as you thought, and not funny at all to a man who has not been to your town. You finish it anyway. There is a polite silence, and someone passes you the beer.' },
    listen: { label: 'Keep quiet, and listen to theirs.',
      clean: 'You say almost nothing all night. You hear about every man\'s mother and every man\'s girl, and who has a farm to go back to and who has nothing, and who left home because he had to. By the time the fire is ashes you know the section better than all the marching had taught you, and they know you were listening.',
      price: 'You listen, half asleep, with the warmth on your feet. You hear a few things you did not know.',
      wrong: 'You sit and listen and doze, and when you wake the fire is out and they have gone to bed and left you there.' },
    sleep: { label: 'Leave them to it, and go to bed while you can.',
      clean: 'You leave them to it. The voices go on through the wall for hours, and you sleep through all of them. In the morning they are grey and croaking and you are the only man in the room who can face the porridge.',
      price: 'You leave them to it. The voices go on through the wall for hours, and you sleep through all of them. In the morning they are grey and croaking and you are the only man in the room who can face the porridge.',
      wrong: 'You leave them to it. The voices go on through the wall for hours, and you sleep through all of them. In the morning they are grey and croaking and you are the only man in the room who can face the porridge.' },
  } },
  sick: { text: `It comes through the fort with the first frosts: a fever, with a cough that sounds like a saw in wet wood. The hospital fills in a week. Then there is no room, and men are nursed where they lie.

{man} has it. He has been shaking under every blanket the section owns for two days, and this morning he did not know where he was. The surgeon came once, looked at him, and said he would come back. That was this morning. The surgeon has three hundred men to see, and {man} is one of them.

Now it is dark. {man} is muttering about something none of you can follow, and his skin is hot as a stone left in the sun.`, answers: {
    nurse: { label: 'Sit up with him through the night, and nurse him yourself.',
      clean: 'You do what your grandmother did: cool water on a cloth, the cloth on his head, sips from a cup whenever he will take them, and his blankets put back every time he throws them off. Some time before dawn the fever breaks, and he sleeps properly, and when he wakes at noon he knows your name. He remembers, too, who was there.',
      price: 'You sit up with him and do what you can. He comes through it, but slowly, and for a month after he is out of breath at the top of the rampart steps.',
      wrong: 'You sit up with him, and you do it wrong, or there was no doing it right. He lives. But something has gone out of him that does not come back with the spring.' },
    surgeon: { label: 'Go to the hospital, and make the surgeon come back.',
      clean: 'You find the surgeon\'s orderly, and then the surgeon, and you put the case to him in the words a surgeon will listen to: how long, how hot, what the man said, and that he has stopped drinking. He comes. He does something with a bowl and a knife that you do not watch, and leaves a draught. {man} lives.',
      price: 'You find the surgeon, and he says he will come. He comes at midnight, tired, and does what he can, which is not much by then. {man} lives, weaker.',
      wrong: 'You cannot find the surgeon. When he comes, in the morning, it is the round he was always going to make. {man} lives, but the long night has cost him.' },
  } },
  theft: { text: `The section keeps a common chest under the window: money for the burial club, the sutler's bill, the jug at the festivals. It is locked, and the key is kept by whoever the section trusts with it this month.

This morning it was open and half of it gone.

By noon the section has decided who did it. {man} was the last to bed and the first up. {man} was seen near the window. {man} paid off a debt last week, with silver nobody knew he had. He says he won it at dice, in the bathhouse, from a man in another cohort whose name he does not know.

They are standing round him in the barrack now, and nobody is shouting yet, which is worse.`, answers: {
    judge: { label: 'Hear it out properly, and judge it yourself.',
      clean: 'You make them sit down, and you ask the questions one at a time, and you make every man say where he was. It takes all evening. At the end of it the story does not fit him, and it does fit a man from the next barrack who has a key to the same kind of lock. The money comes back, most of it. The section takes your word, then and after.',
      price: 'You hear it all out. You cannot prove it was him, and you cannot prove it wasn\'t. You say so. {man} is cleared, but he knows you did not take his word for it.',
      wrong: 'You hear it out, and you get it wrong: you clear a man who did it, or blame a man who didn\'t, and in a barrack of eight men everyone knows which by the end of the week.' },
    alibi: { label: 'Say he was with you that night.',
      clean: 'You say he was with you, sitting up late by the hearth, and that you would have seen him go near the window. It ends there. {man} looks at you across the room as if he cannot work out what you are. The centurion, who hears everything, looks at you too, in a different way.',
      price: 'You say he was with you, sitting up late by the hearth, and that you would have seen him go near the window. It ends there. {man} looks at you across the room as if he cannot work out what you are. The centurion, who hears everything, looks at you too, in a different way.',
      wrong: 'You say he was with you, sitting up late by the hearth, and that you would have seen him go near the window. It ends there. {man} looks at you across the room as if he cannot work out what you are. The centurion, who hears everything, looks at you too, in a different way.' },
    report: { label: 'Take it to the centurion, and let him deal with it.',
      clean: 'You go to the centurion. He comes and does it his way, which is quick and ugly and finds the money. The tribune\'s office hears that the section keeps its own order. {man} hears who went to the centurion, and does not forget it.',
      price: 'The centurion deals with it his way. Whatever the truth was, {man} knows who brought the centurion into the barrack.',
      wrong: 'The centurion deals with it his way, and his way finds nothing, and flogs a man anyway. {man} knows who brought him in. So does everyone else.' },
  } },
};
