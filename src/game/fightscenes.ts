// Where an ordinary fight happens: the paragraph above "Which way do you fight it?" (q_style). A career
// has about 46 fights without a name of their own, and until 2026-12-31 thirty-two of them opened with no
// words at all: only the line had any, the same paragraph fourteen times (360 bot careers, tools: DESIGN).
//
// A scene is chosen by the place's enemy and ground (`REGION`, as strip.ts draws them) and the kind of
// fight, taken in turn, so none comes round again until its list is used up (fights.ts `nth`). Rules for one:
//   - it may be read in any year he can be in that place, in any season, at any rank, with any man dead;
//   - it says where they are and what is about to happen, never how he fights or how it goes;
//   - in Britain it fits the south in 43 and the Welsh march in 56; in Italy the men opposite are Romans.
// The key fights have their own openings (chapter files) and never use these.
import type { Kind } from './career/index';

export type Region = 'britain' | 'frisia' | 'chatti' | 'rome' | 'judaea' | 'armenia' | 'bosporus' | 'italy';
export const REGION: Record<string, Region> = {
  britannia: 'britain', garrison: 'britain', revolt: 'britain', quiet: 'britain', gannascus: 'frisia', chatti: 'chatti', messalina: 'rome',
  cumanus: 'judaea', felix: 'judaea', gorneae: 'armenia', artaxata: 'armenia', bosporus: 'bosporus', civilwar: 'italy', transit: 'italy',
};

export const SCENES: Record<Region, Partial<Record<Kind, string[]>>> = {
  britain: {
    line: [
      'They have come down off the hill in the end. The centurion has been insulting them since breakfast, through a man who speaks Celtic, and it is believed that it was something about their horses. There are more of them than there were on the hill. They always seem to keep some folded up.',
      'It is a ploughed field, and it has rained on it. Everybody has a legion\'s worth of mud on each boot. The Britons on the far side have taken theirs off, and are standing there barefoot, looking comfortable.',
      'There is a stream, and nobody wants to be the one who crosses it. You have stood on your side since the sun was over the trees. They have stood on theirs. A dog goes over, and comes back. Then somebody behind you says a word, and it is you who are going.',
      'They have brought their families to watch. There are carts drawn up along the top of the field, and women on them, and somebody is handing round something to eat. A small boy waves. The man next to you has waved back before he can stop himself.',
      'The mist goes up like a cloth being pulled off a table, and there they are. They are a good deal closer than anyone had said. For a moment both sides look at each other with the same expression.',
      'They are singing. It is quite a good tune. It has been going on for so long that the file behind you has picked it up, and is humming it, and the optio goes down the rank with his staff, hitting hummers.',
      'A chariot runs up and down in front of them with a man standing on the pole. He walks out along it, turns, and walks back, at a gallop, with his arms spread. Nobody on your side says so, but it is worth seeing. Then he gets down, and the rest of them come on.',
      'There is a gate in the bank, and a road going up to it with a bend in it, and they are standing in the bend. The road is as wide as six men. The tribune has worked out that there is therefore no room for them to be brave. He has explained this from a horse.',
      'You were building a wall. It is up to your knee, and there is wet mortar on it, and they have come out of the wood on the side that has not got a wall yet. You drop the hod, and somebody throws you your shield.',
      'It was going to be a parley. There is still a man out there with a green branch, walking about in the middle and looking from the one side to the other. The branch has begun to droop. Now both the horns go, theirs and yours, and he starts to run, and cannot decide which way.',
      'They have a trick of coming on and stopping. They have done it three times. Each time the rank braces itself, and shuts its eyes, and nothing arrives. "Next time," says the centurion. He has said that three times as well.',
      'It is their own field, this one. You can see the house, with the door left open. One of the old men in the front has come out with a hayfork, and he stands with it as he must have stood every summer, a little bent, getting ready to lift.',
    ],
    skirmish: [
      'The track goes in under the trees, and the birds have stopped. Nobody has said so. But the section has spread itself out along the ditch without being told; and the mule, who has done this before, has lain down.',
      'You were sent for water. You have eleven skins between you, and they are all full, and you are half way up the bank with them when the first stone knocks a hole in one.',
      'They have rolled a tree across the road. It is a big one. It must have taken them all night, and they cannot bear to go away without seeing what you think of it.',
      'Somebody has been following the wagons since the ford. You see a cloak, or a bush that was not there. The wagon-master would like it seen to. He says that it is affecting the oxen.',
      'There is smoke in the valley, and it is the hay that was going to feed the cavalry. They are still there. They are sitting along the bank, a stone\'s throw off, warming their hands at it.',
      'It begins with a pig. It comes out of the bracken at a trot, a fine one, with nobody behind it, and stops in the road and looks at you. "Don\'t," says the oldest hand. But someone has already gone after it.',
      'You are the ones at the back. It is the worst place in a column: you eat everybody\'s dust, and when they come it is there. They come out of a fold in the ground that you had all just walked past, and looked into, and seen nothing in.',
      'The fog came in at noon. You can hear a bell, and it is a cow, or a man with a cow\'s bell. There is another one, on the other side. There are a good many cows about, for a place where you have eaten all of them.',
      'The surveyor has put his poles in a line all the way up the hill, with a little flag on each. Now somebody is taking them out. You can see the flags go, one after another, getting nearer; and the surveyor has asked you, with tears in his eyes, to do something.',
      'They have your washing. You had laid it out along the hedge. There is a man up there now, dancing about in a centurion\'s second-best tunic, and behind him in the gorse there are several more, who are not dancing.',
    ],
    close: [
      'It is a round house, with one door, and it is dark inside, and it smells of peat and dog. There are said to be weapons under the floor. There are certainly people. You go in out of the sun and for the space of three breaths you cannot see a thing, and they can see you.',
      'Somebody has got over the rampart. The sentry is sitting against the parapet as though he were resting. Between the rows of tents a shape stops when you stop.',
      'You had been buying onions. The woman puts down the onion, and steps back from the stall, and so does everybody else; there is all at once a round space with you in the middle of it, and a man coming into it with one hand under his cloak.',
      'They are in the granary. They got in under the floor, where the air goes, and they have a lamp with them, and all that grain. Nobody may use a torch, and nobody may throw anything, and so it will have to be done by going in.',
      'It is a ditch, a deep one, and both sides have fallen into it. There is no room to swing anything. There is a foot of water. Somebody has you round the knees, and you are nearly sure that he is one of yours.',
      'The prisoners were being counted. There were nineteen, and then the clerk counted again, and one of the nineteen had the clerk\'s own knife. There is a rope still on his other wrist, with a man on the end of it.',
      'You wake because it is quiet. There ought to be someone snoring. The tent-flap is open a hand\'s breadth, and through it there is a bit of the sky, and then there is not.',
      'It is the ferryman\'s hut. He has sworn that there is nobody there. He swears it loudly, with his face turned towards the hut, and he puts in several things that you had not asked.',
    ],
    single: [
      'He comes out by himself, and sticks his spear in the ground, and hangs his cloak on it. He takes some time to get the folds right. Then he turns round and points at the section, and goes along it with his finger, and stops.',
      'Their best man has been shouting for an hour, and it has begun to be embarrassing. The interpreter says that he has killed nine. He adds that it may be nine sheep; it is the same word, in that valley. The tribune looks along the rank, and everyone looks at his feet but you.',
      'It is over a cow, and it goes back to their grandfathers. But your lot have eaten the cow. So the chief\'s son will fight one of you for it, and the governor\'s friend, who has to have peace here by the end of the week, thinks that it is a charming custom.',
      'The two of you have come round the end of the same wall. He is as surprised as you are. His people are over there, and yours are over here, and they have all stopped to see; and it would look strange, now, if either of you went back.',
      'He is quite an old man, with a grey plait. He has asked for this. They have dressed him in everything they own. He takes off the helmet, because he cannot see out of it, and hands it to a boy, and gives the boy\'s ear a pull; and then he comes on, and he is not old at all.',
    ],
  },
  frisia: {
    close: [
      'The ship is aground, and leaning over, and they are in it. You go up the side by a rope that has weed on it. There is a head at the top, and then there is an oar.',
      'It is a salt-boiler\'s shed. The steam comes out of the door as thick as wool. In there somebody coughs, and somebody else tells him to be quiet, and it is the second one that you do not like: he had sounded so calm.',
      'On the mole there is a plank walk, one man wide. The tide is in on both sides of it. They have come from the far end, and you have come from this end, and the lamp at the middle has just gone out.',
      'You had taken it for a pile of nets. It has got a hand. Then there are four or five of them, coming up out of the bottom of the boat like something being hatched, and there is nowhere to step back to that is not the river.',
    ],
    skirmish: [
      'The tide goes out here for miles, and leaves everything shining. You have walked out on it after some tracks. The tracks have stopped. The men who made them are standing up out of a creek that you could not see, and behind you, a long way back, the sea has turned round.',
      'They have boats that go on wet grass. You had not believed it. One comes round the reeds now, quite silently, with six men in it, poling, and there is another; and all of your side are standing in a bog up to the calf.',
      'There is a dyke, and you are on the top of it, against the sky, in a row. It is as if somebody had put you up there to be thrown at. So they do.',
    ],
    single: [
      'A big Frisian has got out of his boat and is wading ashore, by himself, with an axe held up to keep it dry. His friends have stopped rowing so as to watch. He sees you, and calls out something, and it seems to be good morning.',
      'It is their law. If a man is accused he may fight for it, and he has been accused; it was you who did it. There is a ring of hazel sticks stuck in the sand. The old man who looks after the law shows you where to stand, and dusts you down a little, because it is an occasion.',
    ],
  },
  chatti: {
    close: [
      'It is a long house, with the cattle at one end and the people at the other, and the fighting is in the middle. A cow has got loose. She is the largest thing in there, and is on nobody\'s side.',
      'They have come over the palisade in the rain with their faces blacked. You meet one coming round the corner of the bath-house. He has got a soldier\'s towel.',
      'You had lain down in the bracken to see over the hill. He had lain down in it to see over from his side. You both put up your heads.',
      'It is a pit where somebody has been digging iron. You have gone down one side, and they were already at the bottom, sitting round a small fire, with their boots off. No one has said anything yet. One of them is reaching, with great care, for his boots.',
    ],
    skirmish: [
      'The forest here has no edges. You are in it, and then you have been in it for some time. The men in front have stopped, and are looking up. There is an iron ring on every one of the men in the trees; it is what they wear until they have killed somebody.',
      'They let the scouts by, and they let by the standard. They have let the mules by, though it must have hurt them. It is you that they were waiting for, and nobody will ever know why.',
      'It is a road made of logs, over a marsh. The logs roll. The Chatti know which ones, and are standing on either side, on ground that you would have sworn was water, and waiting for you to get to the bad place.',
      'There is a great deal of snapping of twigs. A real war-party does not snap twigs. So these are the ones that you are meant to hear, and the old hands have all turned round, and are looking the other way.',
    ],
    single: [
      'He has long red hair, all combed forward over his face, and a ring on his neck, and he may not cut the one or take off the other until he has killed his man. He looks about eighteen. He parts the hair with two fingers, like a curtain, to see who it is going to be.',
      'You had each run after somebody else. Now you are in a clearing, the two of you, a long way from anyone, and there is a shaft of sun coming down in it. It would be possible for you both to go home. You can see him think of it too.',
    ],
  },
  rome: {
    close: [
      'It is an alley behind the grain wharf, and there is washing overhead. A man at the end of it asks you to light his lamp for him. There is a man at the other end now. He does not ask for anything.',
      'You have followed the lead pipe up two flights of stairs. It was the harbour works\' pipe yesterday. The door opens on five men and a baby, sitting round a table, and four of them get up.',
      'They have knives and they have been paid. You know that they have been paid, because they are not angry. They come out from between the barges, spreading themselves out nicely, like men who have carried a good many heavy things together.',
      'It is a cook-shop, and it is full; and then it empties, all at once, the way a bath does. The owner is taking the good jug off the counter. That leaves you, and the bench, and the three by the door.',
    ],
    single: [
      'He used to be a net-man, and he had won eleven, and they gave him the wooden sword and told him to go home. He had not got a home. So he does this. He is quite civil about it. He tells you who has paid him, since it can make no difference now.',
      'It is on a roof. You had each come up by a different stair, after the same bag. All of the harbour is down there with its face turned up; and he has slung the bag round his neck, so as to have both his hands.',
      'The foreman of the lightermen has rolled up his sleeves. He will not have a knife, he says, for a soldier. It is a matter of what is due to him. They have made a ring of barrels, and a boy is going round with a cap.',
    ],
  },
  judaea: {
    close: [
      'It is a stair, in the old part of the town, and it goes up between two walls with a turn in it. Whoever made it had been thinking about soldiers. They are at the turn, and above them on the roofs there are women with pots.',
      'There were forty people at the well. You were told that there was one man there with a price on him. There are forty people looking at you now, and they have each moved a little, so that it might be any of them.',
      'It is a cave. There is always a cave. You go in on your stomach, with a lamp pushed along in front of you, and the lamp shows you a pair of sandals, neatly side by side, and then the feet beside them.',
      'It is a feast day, and the street is so full that you are carried along with your arms at your sides. Someone has hold of your belt. You see a short curved knife come out of a sleeve, down there, among all of those holiday clothes, where nobody else could.',
      'The door was opened by a child. He says that there is nobody at home. He says it beautifully. Over his head you can see a table with six cups on it, and there is steam coming off one of them.',
      'Somebody has thrown a stone. It is quite a small one, and it has hit nobody, and it rolls along the street and stops at your foot. Everybody looks at it. Then the shutters begin to close, one after another, all the way up the hill.',
      'You had the prisoner by the rope, and now you have the rope. He has gone in among the oil presses. It is as black as the inside of a boot in there, and the floor has three hundred years of oil on it.',
      'It is the tax-collector\'s house, and the tax-collector is under the bed. He has told you so himself, from there. The people who have come to see him are in the next room, and are breaking his plates, one at a time, as if they were counting.',
    ],
    line: [
      'They are across the road at the top of the pass, in rows, as near as they can manage it. Someone has been teaching them. He has got them to lock their shields, and half of them are doors.',
      'It had been a crowd all the morning. Then somebody blew a ram\'s horn on a roof, and it stopped being one. They have a front now, and it is coming down the street towards you from wall to wall, and there is singing in it.',
      'The bandits have come out of the hills to fight like an army. It is a matter of pride with them. Their captain is on a white mule. He holds up his hand, and they all stop, and he looks so pleased that it is a pity.',
    ],
    single: [
      'He has come out from among the rocks with his hands held away from his sides. He will give himself up, he calls, to a man who can take him. He has a good voice. There must be a hundred people sitting on that hillside, all with their chins on their fists.',
      'He was a shepherd, and he has a sling round his neck; but he takes it off, and puts it on a stone, where he can find it afterwards. He says something. "He says that he knows how the story goes," says the interpreter, "but he would like to do it properly."',
    ],
  },
  armenia: {
    line: [
      'Somebody has dressed them all in scales, horses and men, and they come over the snow with the sun on them, and there is a sound like a kitchen falling downstairs. It is a splendid sight. The recruits are saying so. The old hands are digging in their heels.',
      'You have been in snow for so long that when they come it is a sort of relief. At least they are brown. You find that you cannot feel your hand, and you look down to see whether there is a sword in it.',
      'Drums. The Parthians do not have trumpets; they have drums, with bells on, and they do not hurry. It comes up through the ground, and into the soles of your boots. The man next to you says that it is only noise. He says it several times.',
      'They hold the bridge, and it is the only one, and beyond it there is a town with smoke coming from its roofs. Nobody has mentioned the town. But the whole rank has seen the smoke, and has begun, without orders, to lean.',
      'It is a pass, and there is a wall of ice on one side, and there is nothing at all on the other. They have come round the corner in good order, talking, with their shields on their backs. There is room for one army.',
    ],
    skirmish: [
      'They shoot, and ride away. It is their whole idea of a war. You run at them, and they go away, politely, just as far as you have run, and then they turn round in the saddle.',
      'You are cutting wood. The wagon is half full. There is a rider on the ridge, and he is doing nothing but look; and when you look again there are more of him.',
      'They have got above you, in the rocks. It is a goat track. A small stone comes down, and hops, and goes by, and then there is a bigger one, and then someone up there has put his shoulder to something.',
      'The guide has stopped to tighten his girth. He has been tightening it for some time. He looks at you, and then he looks up at the hillside, and then he gets on his horse, and goes.',
    ],
    close: [
      'The fort has a cellar, and the cellar has a door that is not on the plan. The cook has found it. He came up for some onions, he says, and there was a man there, and they had wished each other good evening.',
      'You sleep in heaps, here, for the warmth. So it is some time before anybody understands that there is one too many in the heap.',
      'It is snowing, and you have hold of the rope that goes from the tent to the horse lines, so as not to be lost. You go along it hand over hand. In the middle your hand closes on another hand, in a fur glove, coming the other way.',
    ],
    single: [
      'He has a gold helmet and a boy to carry his lances. He has written you a challenge, and it is in Greek verse. The tribune, who can read it, says that it is really not at all bad. There is a place marked out, in the snow, and somebody has swept it.',
      'The Armenians are betting on it. They have come out from both the armies, and have sat down together on a wall. He salutes them, and he salutes you; he has a scar that goes in at one cheek and out at the other. He seems to have done this before, and to have liked it.',
      'You have both lost your horses. His is standing a little way off with yours, and they have got their heads together. He undoes a splendid cloak, shrugs, and lets it fall, and draws a sword as long as your leg.',
    ],
    mounted: [
      'They come down to the river to let you see their horses. There is no other reason. The horses are wonderful. Your Armenian captain is groaning aloud; and then he puts on his helmet, and says that he is going to have the bay.',
      'You are riding with the allied wing. They ride as if they had been poured on. You ride as if you had been put there for a bet. The horns go, and all of them lean forward together and begin to scream, and your horse, at least, knows what comes next.',
      'You had been following a cloud of dust, and it was theirs. It appears that they had been following yours. You have been going round the same hill since noon, and now somebody has thought of turning back.',
    ],
  },
  bosporus: {
    line: [
      'It is as flat as a table. You could see them this time yesterday. They have been getting larger ever since, a little at a time; and last night there were fires all along the edge of the world, and nobody made a joke about it.',
      'They have a town with a wall made of wicker and mud, and have come out in front of it, because they do not think much of the wall either. The king\'s men are on your left. They have asked you, quite seriously, not to run away and leave them.',
      'They have put the wagons in a ring and are standing in front of it, and behind them you can hear babies. Nobody is going to run. That is what the ring is for.',
      'The grass is up to your waist, and there is wind in it, so that the whole field seems to be coming. It is some while before you see that a part of it is.',
    ],
    mounted: [
      'They come over the grass in no kind of order, as starlings come. Then they all turn at once. The king\'s riders are singing through their noses. Someone has tied your feet together under the horse, for your own good.',
      'There is a mound out there, where they have buried a king. Their whole people is behind it, and so they will have to fight for it, and it is the only hill in the country. The horses know. They have begun to go sideways.',
      'You see the felt hats first, a row of points, coming up over the edge of the ground. Then there are faces, and then horses\' ears. They stop there to look you over. One of them points at how you are sitting, and says something, and the whole row falls about.',
      'It is a wing on your side and a wing on theirs, and half of them are cousins. They have been shouting the news across: who has died, whose mare has foaled. Now the chiefs have finished with their talk, and it is time, and they all settle their hats.',
      'You have watered the horses, and it was at their water. They do not say anything about it. They sit there on the far side in a long row, with bows across their knees, until the last horse has had enough, for that is only manners; and then they come.',
    ],
    skirmish: [
      'Somebody has set fire to the grass. It is coming at a walk, crackling to itself, in a line from one end of the day to the other; and in front of it come the hares, and in front of the hares there are men.',
      'They do not take prisoners here. They take cups. The king\'s steward had explained to you over dinner what the cups are made from. He had thought that it would interest you; and it does come back to you now, as they get up out of the reeds.',
      'You had gone to look at a wagon with a broken wheel. There is a nice carpet in it, and a kettle, still warm. It has struck several of you at the same time that nobody leaves a kettle.',
    ],
  },
  italy: {
    line: [
      'They have your shields. They have your helmets, and your drill, and they come on in step, at the pace that you would have used; and the centurion over there is shouting the same things as yours, in the same voice, a beat late, like an echo.',
      'It is a vineyard, with the vines strung from tree to tree. You cannot keep a rank in it. You step over the strings, and they step over the strings. Someone over there falls flat, and swears, and it is in the accent of the street where your optio was born.',
      'Between the two lines there is a road, and on it there is a man with a cart of cabbages. He has stopped. He looks up at the one army, and he looks up at the other. "Which of you is it?" he calls. "This week?" Nobody can tell him, and he whips up his mule.',
      'Someone has called out a name, across the gap, and somebody has answered to it. They had been in the same tent, in another legion. They ask after each other\'s mothers. "Mind yourself, then," says the one over there. And the horns go.',
      'They are saying that it need not happen. An officer has ridden out, and one has ridden out to him, and they have been sitting on their horses out there, knee to knee. It is a fine morning. The whole of the rank is praying to whatever it prays to. Then one of the horses turns round.',
    ],
    close: [
      'It is a farm. They were here first. They had got the pig as far as the yard, and there are four of them, in army boots, and they have looked up. It is your pig as well, in a way. You are all paid by the same people.',
      'There is a man in the wine-cellar who will not give you the password. You have each asked the other one for it. Neither of you can have been told it. You hear him put down his jug.',
      'You had thought that they were asleep. They are deserters, and have had a good dinner, on somebody. One of them has opened his eyes, and he looks at your belt, and your boots, and at the sword. You can see him know exactly what it is that they do to him if he comes quietly.',
      'It is the baggage park, at night, and they are pulling down the covers. "It\'s all right," one of them calls out to you, over his shoulder, in good camp Latin. "We\'re from the Fourteenth."',
    ],
    skirmish: [
      'There is a poplar wood by the river, and it is full of deserters. They have not eaten for some days. They know everything that you know. Whoever put them behind that ditch was somebody\'s good centurion, once.',
      'You are looking for a ford. So are they. You find it at the same moment, from opposite sides, and everyone gets down behind something and waits for somebody else to begin.',
      'They have taken the ferry over to their side, and tied it up, and now they are throwing things. It is chiefly mud. But there is one man there who was a slinger, and is taking his time.',
    ],
    single: [
      'He was a guardsman, and he has been drinking, and he has come out between the lines to say what he thinks of the men from the frontiers. He says it at length. It is all perfectly good Latin. He would like, he says, to show just one of you how it is done in Rome.',
      'You know him. You had learned the sword together, years ago, from the same instructor; and he was better at it than you were. He has known you too. He lifts it, just a little, in the way that they had taught you both.',
    ],
  },
};
