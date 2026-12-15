// The crossing's words (FRAME-prologue P3-P6; the rules are data.ts CROSSING, rules 11): the road
// to the sea, the refusal to sail, the Ocean, the beach. Spring 43, before the first season in
// Britain. Each beat's outcomes agree with its effects; the effect sentence that follows them is
// the rules' own (beats.ts seasonFxWords).
//
// Tokens: {man} the man the beat is about; {old} the section's other veteran ("the old hand",
// SECTION.startVeterans), whose name is drawn per career; {bg} the background's line (CROSSING_BG),
// placed where it belongs in each scene. Kaeso, Varro and Celer are named as
// they are (names.ts NAMED_PART); nobody of the section can die before the crossing.
//
// History (docs/HISTORY.md, checked 2026-12-15): the refusal, Narcissus on Plautius's tribunal,
// "Io Saturnalia", the three divisions, the unopposed landing and the Britons in the marshes and
// forests are Dio 60.19. The port is not named (Dio does not), nor the beach (Richborough is
// debated). The fleet "driven back" and the light in the east are not confirmed and not used.

type Lines = { label: string; clean: string; price: string; wrong: string };
export type CrossingWords = { title: string; text: string; answers: Record<string, Lines> };

export const CROSSING_WORDS: Record<string, CrossingWords> = {
  road: { title: 'The road to the sea', text: `The legion leaves the Rhine in the last of the winter, and the road goes west for longer than anyone tells you it will. Rain, then a week of frost, then rain. The column stretches until you cannot see the front of it from the back, and the mules hate everyone equally.

Every man carries his own kit on a pole over his shoulder: the pack, the cooking pot, the stakes for the camp, the spade. By the second week you have stopped feeling your shoulders. By the third you have stopped talking about them.

{bg}

{man} has stopped talking altogether. His boots were new at the depot, and the new leather has taken the skin off both heels and most of one foot. You saw it last night when he unwrapped them by the fire. This morning he is walking on the sides of his feet, and falling back a little more each mile. The centurion has noticed. The centurion notices everything.

"He goes to the wagons, or he keeps up," Celer says, to nobody in particular. "Those are the choices." He does not say which one he would pick.`, answers: {
    carry: { label: 'Take his pack on top of your own, and walk beside him.',
      clean: 'You take the pack without asking. It is twice the weight it should be, and for the first mile you are sure you will drop. Then something settles, and you find the pace, and {man} finds it beside you. At the halt the centurion looks at the two of you for a long moment and says nothing, which from him is a great deal.',
      price: 'You carry it to the halt, and he limps beside you, and you are both last in. Nobody says anything about it. He does not thank you, but he gives you the best of his bread that night.',
      wrong: 'You carry it three days. On the third something goes in your back, low down, a hot wire, and for the rest of the road you walk like an old man. {man} carries your pack for the last two days. Neither of you mentions it.' },
    bind: { label: 'Cut up a spare tunic and bind his feet properly at every halt.',
      clean: 'At the first halt you get his boots off, wash the feet in a ditch, pad the raw places with wool and bind them tight, the way your grandmother bound a lamed ewe. At every halt after, the same. By the end of the week he is walking flat again, and two other men have asked you to look at theirs.',
      price: 'You bind them as well as you can. It helps a little. He keeps up, just, gritting his teeth at every step.',
      wrong: 'You bind them too tight, and by evening the feet have swollen inside the wool and turned a colour you do not like. The surgeon cuts the bindings off and swears at you. {man} rides the last week on a wagon of tent leather, and comes off it weak.' },
    leave: { label: 'Keep your place in the column. He is not your trouble.',
      clean: 'You keep your place, and your pace, and you do not look back. By evening {man} is on a wagon with the sick, and the centurion has your name as a man who keeps up. {man} has your name too, for something else.',
      price: 'You keep your place, and your pace, and you do not look back. By evening {man} is on a wagon with the sick, and the centurion has your name as a man who keeps up. {man} has your name too, for something else.',
      wrong: 'You keep your place, and your pace, and you do not look back. By evening {man} is on a wagon with the sick, and the centurion has your name as a man who keeps up. {man} has your name too, for something else.' },
  } },

  refusal: { title: 'They will not sail', text: `The sea is the wrong colour. You have seen rivers all your life, and lakes, and from the road a marsh that went on for a day's walk. This is none of those. It is grey and it moves all over at once, and it smells of salt and something rotten underneath, and there is no other side to it.

{bg}

The ships are drawn up along the shore in rows, more of them than you thought there were in the world. Nobody is getting into them.

It started in another legion, the Ninth or the Twentieth, depending on who tells it. By the time it reaches your lines it is everyone. Men sit on their packs and do not get up. The centurions shout, and then stop shouting, because the men are not shouting back. They are just sitting there, looking at the water.

"Beyond the Ocean," {old} says. He has his boots off and is working at a blister with the point of his knife. "There's nothing beyond the Ocean. Ask anyone. Caesar went, and he came back. Twice. That should tell you."

"Caesar came back," Varro says.

"That's my point."

Kaeso laughs, too loudly. Celer does not laugh. He is watching the general's tent, where men have been going in and out since dawn.

Then a man climbs onto the general's tribunal, and he is not the general. He is small and very clean, in a tunic too good for a camp, and when he raises his hand for quiet a sound goes through the army that you have never heard before. Somebody near you says the name: Narcissus. The emperor's freedman. A slave, once, standing where the general stands, to tell free men what to do.

He starts to speak. You cannot hear the words from here. You do not need to. Down at the front someone shouts it, and it runs back through the ranks like fire through stubble, until the whole army is shouting it at the little man on the tribunal: Io Saturnalia! The feast when the slaves wear their masters' clothes.

They are laughing. All of them, sitting on their packs on the beach, laughing at him. And when the laughing stops they are getting up, and picking up their packs, and walking down to the boats, as if it had been their own idea all along.

A young tribune on a grey horse is watching the men go by. His eyes come to your section as it passes. Before you are past him, you have to decide what he sees.`, answers: {
    stand: { label: 'Stay in the middle of the section, and let them see you are with them.',
      clean: 'You do not hurry and you do not hang back. You walk where you always walk, between Kaeso and Celer, and when Kaeso stumbles on the shingle you put a hand under his arm without looking. The tribune sees a section that moves as one thing. The section sees who was in the middle of it.',
      price: 'You stay with them, and they notice, some of them. Nobody looks twice at you. That is the point.',
      wrong: 'You stay with them. Nobody notices one way or the other. The tribune is already looking at the next century.' },
    shout: { label: "Get them moving: call the step, loud enough for the tribune to hear.",
      clean: 'You find the voice the centurions use, from somewhere, and call the step, and the section falls into it, and the century behind falls into it too. The tribune turns his horse to watch you go by. He asks a centurion something. The centurion says your name.',
      price: 'You call the step. Some of the section take it up, raggedly. The tribune glances your way, and you think he will remember the face, if not the name.',
      wrong: 'You call the step, and your voice cracks on it, and nobody takes it up. The tribune does not look round. Varro does. "Eager," he says, to the man beside him, and the man beside him laughs.' },
    quiet: { label: 'Keep your head down and your mouth shut. Get in the boat.',
      clean: 'You pick up your pack and walk down to the boats with everybody else. The tribune looks at you and sees nobody in particular, which is what you wanted.',
      price: 'You pick up your pack and walk down to the boats with everybody else. The tribune looks at you and sees nobody in particular, which is what you wanted.',
      wrong: 'You pick up your pack and walk down to the boats with everybody else. The tribune looks at you and sees nobody in particular, which is what you wanted.' },
  } },

  ocean: { title: 'The Ocean', text: `The fleet goes out in three parts, so that whoever is waiting on the other side cannot stop all of you at once. Nobody tells you which part you are in. You find out by getting into the boat you are pushed towards.

It is worse than the road. The deck heaves under you in two directions at once, and the mules scream in the hold, and the man next to you is sick on your boots, and then you are sick on his. The sailors step round you like furniture. The land behind goes grey and then goes, and there is nothing in any direction but water the colour of a blade.

{bg}

Kaeso keeps saying he is fine. He is not fine. Celer sits with his back to the mast and his eyes shut, and you realise after an hour that he is praying.

Then the boat drops into a trough and comes up hard, and a wave comes over the side, green and solid, and when it goes {man} has gone with it. You see him in the water, close, in his mail, and then you do not, and then you do again, further off. Nobody else has seen. The sailors are shouting at each other about the sail.`, answers: {
    dive: { label: 'Get your mail off and go in after him.',
      clean: 'You do not remember deciding. The cold stops your heart and starts it again. You get a fist in the neck of his tunic and turn on your back and kick, and a sailor with more sense than the rest of the boat throws a line that lands across your face. They haul you both in like fish. The whole boat saw it. The whole legion will hear it by tonight.',
      price: 'You get to him, and you get him to the side, and they pull him out. Then they pull you out, and something in your shoulder tears on the planking as they do. You sit in the bilge with your arm hanging and {man} looks at you as if he has never seen you before.',
      wrong: 'You get to him, and he takes hold of you the way drowning men do, and you both go under. When they get you out at last you have swallowed half the sea and cracked a rib on the steering oar, and {man} lies in the bottom of the boat with his eyes shut until the far shore is in sight. He is not the same for weeks.' },
    line: { label: 'Shout the section to the side, and get a rope to him.',
      clean: 'You have them at the rail before you have finished shouting. A rope goes out, then a second, and the second one reaches him. The section hauls, and he comes over the side in a rush of water and lies there coughing. Every man of the section had a hand on that rope.',
      price: 'It takes too long. You get the rope to him on the third throw, and you haul him in half drowned. But you got him.',
      wrong: 'The first rope falls short and the second tangles. By the time you have him he has been in the water too long, and he comes out blue, and the cold stays in his chest for the rest of the spring.' },
    hold: { label: 'Hold your place, as drilled. The sailors will see to him.',
      clean: 'You stay where you are, and you keep the section\'s kit dry and your own weapons out of the bilge, and in the end the sailors do get to him, with a hook. On the beach you are one of the few men with a dry cloak and a sword that is not already rusting. {man} saw you not move.',
      price: 'You stay where you are. The sailors get to him, slowly. {man} saw you not move.',
      wrong: 'You stay where you are. The sailors get to him, slowly, and he is a long time coming round. He saw you not move, and so did everyone else.' },
  } },

  beach: { title: 'The beach', text: `Nobody is waiting.

You come in on a long grey shore at the turn of the tide, ready for arrows, ready for the chariots everyone has been talking about since the Rhine. The boats ground on sand. Men jump into the water up to their waists, shields up, shouting. There is nothing. A few birds. A dead seal. The smoke of one fire, a long way inland, that goes out while you watch it.

The Britons have gone into the marshes and the forests. That is what the prefect says. He says it as if it were good news, and maybe it is.

{bg}

The legions dig. Before anything else, before food, before the sick are off the boats, the legions dig: a ditch and a bank, then another ditch, along the shore where the boats are drawn up, so that if the Britons come out of their marshes in the night they will find a wall. The ground is sand under turf, and it slides back into every hole you make.

The centurion comes down the line with his vine stick, looking for men to send somewhere. There is the ditch, which needs men who know what they are doing. There are the foragers going out to find the nearest farm before its people burn their grain. And there is the first night's watch, on a wall that does not exist yet.`, answers: {
    dig: { label: 'Take a stretch of the ditch, and lay it out properly.',
      clean: 'You take the stakes and the line from a man who is doing it wrong, and lay out your stretch the way it should be done, with the sand cut back at a slope so it stands. By dusk it is the only stretch of the line that has not fallen in. The engineer from the general\'s staff walks along it twice.',
      price: 'You dig until your hands bleed, and it falls in, and you dig it again. By dark it is standing. You have learned more about sand than you wanted to know.',
      wrong: 'The bank comes down on you while you are cutting the foot of it, and you are under it to the waist before they dig you out. Your leg is not broken. It feels broken.' },
    forage: { label: 'Go out with the foragers, inland, before they burn the grain.',
      clean: 'Two miles in there is a farm, round houses in a fence, the fire still warm. The people are gone but one old man, who will not leave his pigs. He talks at you and you talk back, with your hands at first and then with the few words of his you start to catch. When you go back with the grain, you have the names of the river, the hill, and the king.',
      price: 'You find a farm, empty, and a little grain they did not have time to burn. On the way back you hear people calling to each other in the trees, and you listen, and some of it almost makes sense.',
      wrong: 'You find the farm. Its people have not gone far. They come out of the trees when you are loading the grain, and you run for the shore with the sacks still in your arms and the spears still coming.' },
    watch: { label: 'Take the first night\'s watch, on the bank as it stands.',
      clean: 'You stand the watch on a bank that is half a bank, staring at dark country that is nothing but noises: frogs, wind, things you cannot name. Nothing comes. You keep the next man awake, and the next, and at dawn the section is the only one on the line that did not lose a man to sleep. You know how to stand on this ground now.',
      price: 'You stand the watch. Nothing comes. At dawn you are so tired you cannot remember any of it.',
      wrong: 'You stand the watch, and somewhere in the third hour you sit down on the bank, just for a moment, and the officer of the watch finds you there with your eyes shut. He does not report it. He tells everyone instead.' },
  } },
};

/** The background inside each scene (FRAME-prologue: about 80 words each, the crossing's
 *  per-background lines). Keys: data.ts BACKGROUNDS. */
export const CROSSING_BG: Record<string, Record<string, string>> = {
  gaul: {
    road: 'You know this road, or the end of it. Your father sent wine north along it in good years, in jars with his mark on the shoulder. You keep thinking you will see one, broken in a ditch. You never do.',
    refusal: 'You have read about the Ocean. Every educated boy in the south has: the edge of the world, the stream that runs round everything. You did not think you believed it. Looking at it now, you are not sure.',
    ocean: 'Somewhere under your cloak, wrapped in oiled leather, is your writing case. You think about it more than you think about drowning, and you are a little ashamed of that.',
    beach: 'The trees at the top of the beach are the same trees as at home, and the birds in them are the same birds. You had expected the edge of the world to look stranger than this. You find you are a little disappointed.',
  },
  farmer: {
    road: 'You have walked behind a plough all your life, and you thought that was walking. It was not. Every night you dream of your father\'s barn, and every morning you are on the road again.',
    refusal: 'At home there was a pond, and a river two hours away. Nobody you knew had ever seen the sea. Your father would not believe this. You are not sure you do.',
    ocean: 'Your hands want something to do. On the farm there was always a rope to haul or a beast to hold. Here there is only the rail, and the sea, and waiting.',
    beach: 'You put your hand in the turf at the top of the beach without meaning to. Good soil, under the sand. Heavy, wet, black. Somebody farms this. Somebody will want it back.',
  },
  camp: {
    road: 'Your father marched this road as a young man, and told you about every bad mile of it. He was right about all of them. He did not mention how long it is.',
    refusal: 'Your father told you about a day like this, on the Rhine, when he was young: the men sitting down and refusing. He never told you how it ended, and you never asked.',
    ocean: 'You learned to swim in the Rhine, under the walls, before you could read. It is the only thing on this boat you are sure of.',
    beach: 'You have heard soldiers talk about new country all your life. It always sounded like a story. Standing in it, it is just mud, and cold, and the smell of the sea.',
  },
  freedman: {
    road: 'In Rome you never walked further than the river. Your feet were made for stone streets. By the second week they are not your feet any more; they belong to the army, like everything else.',
    refusal: 'When the shout goes up, Io Saturnalia, you laugh with the rest, and then you stop. Your father was a slave. So was this man. Nobody near you is thinking about that.',
    ocean: 'Your father came to Rome in the hold of a ship. He never spoke of it. You think you understand why.',
    beach: 'In Rome, a new place meant new people to watch, and learn, and use. You look at the dark line of trees and wonder who is watching you.',
  },
};
