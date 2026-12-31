// The words of an ordinary fight, told in more than one way. Counted on 360 bot careers (2026-12-31): about
// 46 fights a career, 53 openings chosen (one of them, shields locked, 17 times), 27 turns of events, 14
// broken enemies and 12 other jobs, and each had one set of words. So each has several here, and they are
// taken in turn (`nth`): none is told again until all of its fellows have been.
//
// Every telling agrees with what its answer does in the rules (data.ts OPENINGS, EVENTS, ENDINGS): the effect
// is printed after it. They name no people and no ground, for they come in every province; and nobody by name.
// A key fight always takes the first telling of a turn (`first`), which is the plainest.
import type { Kind, Run, Told } from './career/index';
import { SCENES, REGION } from './fightscenes';

/** `foreign`: it has the other man speaking another tongue, so it is not told in Italy or at Rome. */
type Out = { foreign?: true; clean: string; price: string; wrong: string };
const one = (t: string): Out => ({ clean: t, price: t, wrong: t }); // an answer with nothing to go wrong in it

/** The other tellings of how an opening went (the first is beats.ts OPEN_WORDS). */
export const OPEN_MORE: Record<string, Out[]> = {
  shields: [
    { clean: 'The shields go together with a noise like a gate. They arrive. It is like being leaned on by a house; but the file leans back, and it is they who have to look for somewhere to put their feet.', price: 'It holds. You had not known how much of it was going to be you. By the time that they have finished pushing you have pushed for the whole file, and your legs are shaking.', wrong: 'Somebody was late with his shield, and it was not somebody else. They come in at the crack, and the wall goes back a pace to mend itself.' },
    { clean: 'You lock, and you wait. It is the waiting that does it. They have a whole field to run across with nobody to hit, and by the end they are arriving one at a time, with their mouths open.', price: 'You lock and wait, and they wait. You had not thought of that. You stand holding up a wall for as long as it takes to boil an egg, and then they come.', wrong: 'You had braced for the man in front, and it is the one beside him who hits you. You turn half round. The wall has a bend in it now, and it is behind where it was.' },
    { clean: '"Close up," somebody is saying, "close up, close up," and it is you. They run on to it as the sea runs on to a mole. There is a good deal of noise, and spray; and then it is your turn.', price: 'They come in low, and try to lift it. You sit down on your shield, almost, to keep it on the ground. It stays there. You have no breath left to be pleased with.', wrong: 'The ground is not what it looked. The heel goes, and then the knee, and you get up again a yard behind your own shield.' },
    { clean: 'You hear them hit the file on your right, and then you, and then the file on your left, like a stick along a fence. Not a rail is out. The man in front has bounced, and is still wondering at it.', price: 'You take it on the shoulder, and hold, and go on holding, long after you would have liked to stop. Nobody has given an inch. It has all come out of your wind.', wrong: 'The first of them does not stop at the shield. He goes up it. By the time that you have shaken him off you are standing where the second rank was.' },
  ],
  volley: [
    { clean: 'You have thrown it ten thousand times at a post. The post never looked so surprised. You are up to him before he has got the thing out of his shield, and he goes back.', price: 'It is a good throw, and there is nobody where it lands. You had run in after it, all the same. You get there with a stitch.', wrong: 'It leaves your hand a little early, and goes up, and everyone on both sides watches it. You arrive out of breath, and he is waiting for you, and you go back.' },
    { clean: 'The whole rank throws, and for a moment there is a roof over the field. Then you are under it, and running, and the place in front of you has just come empty.', price: 'They get their shields up in time. It sounds like hail on a barn. You run in, and they take them down, and there they all still are, and now you are winded.', wrong: 'The man behind you catches your elbow as you throw. You start late, and run hard, and get to them last and by yourself. They make you pay a pace for it.' },
  ],
  shoulder: [
    { clean: '"Left foot," you say, and he says, "I know which foot." You go in like a man and his own shadow. They keep looking for the place where the one stops.', price: 'He is slower than you are today. So you are slow. Nobody touches either of you on the way in, but the first blow is not going to be yours.', wrong: 'You had both stepped the same way to be out of the other\'s. You bump. It would be funny on the drill ground; and you go back a pace, together, like a door.' },
    { clean: 'You cannot see him, but there is a warm place all down your left side, and while it is there nothing can come from that quarter. He must have one on the right.', price: 'You keep so close that you have no room for your elbow. He is safe. You are both quite safe, and he in front has all the time that he wants.', wrong: 'A shield comes in between you, edge first, and opens you like an oyster. When you have found each other again you are a step further back.' },
  ],
  measure: [
    { clean: 'You go round him, slowly. He turns with you; and each time, just before he turns, he looks at where he is going to put his foot. You do not think that anyone has ever told him.', price: 'You go round him, and round him. He has learned as much about you as you have about him, and one of you is out of breath.', wrong: 'You are thinking about his left hand when his right one arrives. You go back, and stop thinking.' },
    { clean: 'He drops his shoulder before he strikes. It is quite a small thing. You are as pleased as if you had been given it.', price: 'He has a trick of the wrist, you are nearly sure. You walk half way round the field so as to be surer, and your mouth has gone dry.', wrong: 'He lets you look. He even stands still for it. And then when you have shifted your weight he comes in on the other foot.' },
    { clean: 'You give him a yard, to see what he does with it. He takes it at once. So now you know that he always will.', price: 'You give him a yard, and he looks at it, and at you, and stays where he is. He may be stupid. You circle some more. It costs you something to find out that he is not.', wrong: 'You give him a yard to see what he will do with it. He keeps it.' },
  ],
  boast: [
    { foreign: true, clean: 'You tell him what he looks like. It goes along the rank behind you, man to man, and you can hear it getting to the far end by the laugh. He has gone a dark red, and he comes on like a bull at a gate.', price: 'You have thought of something good. But there is a wind, and he puts his hand behind his ear, and you have to say it again. It is not so good the second time.', wrong: 'You tell him what you will do to him. He has it translated. Then he answers, and his whole army has to hold on to one another; and nobody will tell you what it was.' },
    { clean: 'He has said it all, about his father, and his father\'s father. You wait until he is done. "Is that everyone?" you say. It is not much, but your side roars, and it has put him off his stride.', price: 'You shout your name and your legion, as one should. He shouts his. It is like two men at an inn, giving in their names, and then it begins.', wrong: 'You had begun on your ancestors, when your voice cracked. They are delighted. Someone over there does it again, and does it rather well.' },
    { foreign: true, clean: 'You yawn. It takes some doing, with your heart going like that. But they see it from the back of both the armies, and he has seen it too; he had been so sure that you were listening.', price: 'You make a gesture. It is one that is understood in every province, except, it seems, in this one.', wrong: 'You make a gesture. He makes one back that you have never seen before; and his friends make it, hundreds of them, all together.' },
  ],
  straight: [
    { clean: 'He is still settling his shield when you get there. There is a look that people have when you have come to dinner on the wrong day. He goes back a step, and you are breathing hard, but you are in his house.', price: 'You cover the ground in six strides, and he moves his foot, and you go by. You have to stop yourself, and come back. He has not even had to lift his arm.', wrong: 'You go straight in. He has seen it done before. You run up his blade as a mouse runs up a rope, and it takes you in the arm, and there goes your wind as well.' },
    { clean: 'You had not decided to. Your legs did it. By the time that you catch up with them you are chest to chest, and he is the one who is leaning backwards.', price: 'It is further than it looked. He watches you come all the way, with interest, and when you arrive he is ready, and you are puffing.', wrong: 'You put your head down and run at him. It is a mistake to put your head down. You see his feet, and then there is blood in your eye.' },
    { clean: 'You are in on him before the shouting has started, and the first that either army sees of it is that he has given ground.', price: 'You go in fast, and he goes back just as fast, and then you both stop. It has only been a sort of dance. But you had done the running.', wrong: 'He had wanted you to. You see that when it is too late to stand still: he has the point low, and all that he need do is keep it there.' },
  ],
  talk: [
    { clean: '"We could both go home," you say. You are not sure of the word for home; it may have been the word for bed. He gives a sort of snort. Then he looks tired, and lets his arm come down, and it is finished.', price: 'He had not expected to be spoken to. He frowns, and tries to make out what you have said; and you had not finished saying it, but it will do.', wrong: 'You ask him to put it down. You have used the word that they use to a dog. He does not put it down.' },
    { clean: 'You ask him his name. Nobody has asked him that all day. He tells you, and then you have to tell him yours; and after that it would be a strange thing to go on with.', price: '"Listen," you tell him. He does listen. He is a polite man. He is still doing it when you start.', wrong: 'You have the words all ready, in the right order. He hears the first three and goes for you in the middle of the verb.' },
    { clean: 'There is something that their mothers say here when a child has a knife. You have heard it over a wall. You say it now, exactly like that. There is a silence; and somebody laughs; and he has gone scarlet, and he puts it away.', price: 'He hears his own speech come out from under that helmet, and his mouth falls open. It is not going to stop him. But it has made him late.', wrong: 'He understands you perfectly. It is just that he does not believe you. You had put out your hand, and that was a mistake too, and you have to take it back quickly, with the rest of you.' },
    { clean: 'You tell him that there are more of you outside. It is not true. You see him listen, and hear somebody\'s cart go by. He lays the knife on the floor, and turns it with his foot, so that the handle is towards you.', price: 'You say that nobody need be hurt. He thinks it over. That is all you had wanted him to do.', wrong: 'You say that nobody need be hurt, and he answers, and it takes you a moment to work out the tense. He was saying that somebody already had been.' },
  ],
  first: [
    { clean: 'It is not the sort of thing they put on the tombstones. You hit him while he is still drawing breath to shout, and he sits back against the wall with it unused.', price: 'You are first. He is a close second. You have hurt him more than he has hurt you, but you had to come near enough to do it.', wrong: 'You go for him, and he is not there. He is lower down. You feel it before you see where he has got to.' },
    { clean: 'You say, "Look out!" and point; and he looks. You will not be telling that one at home. But he has gone back, holding his side, and you have the middle of the floor.', price: 'You get in under his arm. It is where you wanted to be, and it is where he wanted you. You both get something out of it.', wrong: 'He has been in more of these than you have. He gives you the opening, and stands to one side of it, and opens your sleeve as you go past.' },
    { clean: 'You throw your cloak in his face, and then yourself. By the time that he has got out from under the one he has had to give way to the other, and you are gasping, and on top.', price: 'You drive him back into the wall. He had a second knife. It is quite a small one.', wrong: 'Your foot turns on something as you go in. It is no time at all. But he has used it.' },
  ],
  wall: [
    { clean: 'There is brick against your shoulder blades, and it is the best friend that you have had all day. There is only the front to look after now. They will have to come and get it, one at a time, and soon.', price: 'You get your back to something solid. Nobody can come round you, and nor can you go round anybody. Well, it will not take long.', wrong: 'You feel behind you for the wall, and it is a door, and it opens.' },
    { clean: 'You find a corner. An old hand told you once that a corner was the only place where he had ever got any sleep. They stop when they see where you are, and look at one another, to see who would like to be first.', price: 'You have your back to the wall, and he has the rest of the room. It is a fair division. It cannot last.', wrong: 'You go back, and back again, and still there is no wall. When you do get to it you find how much of the room you have given him.' },
    { clean: 'You put the wall behind you and a bench in front, and there is a place left just wide enough for one man to be foolish in.', price: 'It is a poor sort of wall. It gives when you lean on it. But they cannot see that, and they come at you from the front, and hurry.', wrong: 'You get to the wall. So does somebody on the other side of it, with a window. You have to come out again, and he takes your place.' },
  ],
  ground: [
    { clean: 'You lie with your chin on your fists, and an ant walks across your hand. They go by, and you count them. There is one that all of the others look at before they move.', price: 'You lie there, in the wet, until your teeth start. Nobody has seen you. You get up in the end because you cannot feel your feet.', wrong: 'You pick out a good place, and there is somebody in it.' },
    { clean: 'You stay down. They get tired of looking for you, and begin to talk, and to point; and if they had sent you a letter about it you could not know more of what they are going to do.', price: 'You stay down so long that it goes to your legs. When you want them, they are both asleep.', wrong: 'You are getting down behind a bush when it turns out to be the bush that they are watching. You have to leave it to them.' },
  ],
  high: [
    { clean: 'You go up on hands and knees. But then it is all spread out below you like a table, and they are looking for you along the edge of it. The first few stones are almost unfair.', price: 'You get to the top. You are up there, with the wind and the view, and could not throw a stone if they paid you. You had better sit down for a moment.', wrong: 'Half way up it turns out that there is another top, behind it, and that they are on that one.' },
    { clean: 'There is a rock at the top just as high as a man\'s chest. You could have ordered it. You put down your elbows, and take your time.', price: 'It is all loose. You go up two steps, and come down one, and have done that hill twice by the time that you have done it.', wrong: 'You run at the slope. It has been done before; there is a path, and it comes out where they can see it. You have to come down a good deal faster, on your back.' },
  ],
  rush: [
    { clean: 'They had thought that they would have longer. One of them still has a stone in the one hand and an apple in the other. You go through them like a dog through hens, and stop, and find that you have not breathed since you started.', price: 'You get in among them, and it is well worth it. But one had time for a throw. You find it afterwards by the hole in your sleeve.', wrong: 'You are out in the open, running, with a good way still to go; and it comes to you that this is just what they would have asked for. Something hits you, and you are still running, but more slowly.' },
    { clean: 'You run at them, yelling. It is not a word. They get up to throw, and see how near you are, and do not know whether to throw or go, and by then you are there.', price: 'The nearest one stands his ground and lets fly. He gets you, and you get to him. He gives up the ditch. It seemed cheaper when you began.', wrong: 'There is a dip in the ground that nobody had seen. You go down into it at a run, and come up out of it at a walk, and they are all standing on the lip.' },
    { clean: 'It is eighty paces. You count them. You had got to sixty when the first of them turned to run, and that settles it for the rest; you do the last twenty with a chest like a cracked bellows, but in front.', price: 'You are nearly there when you feel it go in, not deep. It is too late to stop for it. You take it along with you.', wrong: 'It is eighty paces. You are hit at thirty, and you do the other fifty anyhow, because there was nowhere to go back to; and when you get there you have nothing left to be there with.' },
    { clean: 'You go the moment that the first stone lands, while they are bending for another. All that you see of them is the tops of their heads, and then their backs. Your lungs are on fire. You have the bank.', price: 'You take the bank from them, and one of them gives you something for it, across the ribs, as he leaves.', wrong: 'The rest of the section had not started when you did. So there is only the one of you to throw at. They do not miss as often as you would think.' },
  ],
  flank: [
    { clean: 'You swing out wide, as though you were leaving, and come round. From the side they are only a row of ears. The horse goes in blowing, and they shuffle back to make room.', price: 'You go round. They go round. It is like two dogs. When everybody has stopped, you are just where you were, and the horses are white with sweat.', wrong: 'You go round the end of them, and it is not the end. There are more behind, and they had been hoping that you would.' },
    { clean: 'There is a shallow place in the ground that would hide a horse to the shoulder. Your horse finds it for you. You come up out of it with their backs in front of you, and all your breath gone in one shout.', price: 'By the time you have got the beast to turn, the flank is somewhere else. It has had a good gallop.', wrong: 'It is a long ride with your side to them. They have time to pick which bit. You sheer off, and lose the ground that you had.' },
  ],
  wing: [
    { clean: '"Wait," you say. "Wait. Wait." You sound like somebody talking to a horse, and perhaps it is the horses that hear it. The whole wing goes in knee to knee; and you see them, over there, begin to think again.', price: 'You keep them in some sort of a line. It wanders. It is about as straight as a cow path, but nobody has bolted.', wrong: 'You give the order in Latin, and half of the wing goes to the left. There is a cheer from the other side.' },
    { clean: 'You ride along in front, and you do not shout. You tell each of them, by the colour of his horse, where he is to be. When it starts they are all there. The other lot had been counting on a rabble.', price: 'They stay together because there is nowhere else to go. You take the credit. There is not much of it.', wrong: 'They have started without you. You catch them up, with your arms waving, and it looks like panic; and it does wonders for the enemy.' },
  ],
  standard: [
    { clean: 'You keep the pole in the tail of your eye. Whenever the dust comes down there is always that, and four or five men round it, knee against knee; and anything that wants one of you has to have all of you.', price: 'The man with the standard is young, and has a good horse, and goes everywhere at a gallop. You keep up with him. Your horse will not forgive you.', wrong: 'You follow the standard through the dust for quite some way. It is a tree. When you have come back everyone has moved up, and you have lost your place.' },
    { clean: 'You ride so close to him that your leg goes numb. But the ring holds all the way in, and it is the outside horses that do the biting.', price: 'You stay by the pole. It stays nowhere for long. You have been round that field three times when the first of them reaches you.', wrong: 'The standard goes down, and up again, in someone else\'s hand, forty paces off. By the time that you have fought your way to it, it is behind you that they are.' },
  ],
};

export interface EventTelling { foreign?: true; text: string; answers: Record<string, Out> }
/** The other tellings of a turn of events (the first is beats.ts EVENT_WORDS). */
export const EVENT_MORE: Record<string, EventTelling[]> = {
  gap: [
    { text: 'They have pulled two men out of the line to carry off a third. He must be somebody. Where the three of them were there is only trodden mud, and a helmet, rocking.', answers: {
      push: { clean: 'You are over the helmet and in. They had only looked away for a moment, and now you are in the house. The whole line shrinks away from you on either side.', price: 'You get through. The helmet rolls under your foot, and while you are finding your balance somebody finds your ribs.', wrong: 'It was not a gap for long. You are cut going in, and when you look about there is one in front, and one of the bearers has come back.' },
      close: { clean: 'You kick the helmet out of the way, and close up. A gap that you do not go into frightens them; they stay looking at it, and your own file settles like a wall when the rain has got into the mortar.', price: 'You stay where you are. Someone steps in, and picks up the helmet, and puts it on.', wrong: 'You were still deciding when they decided. They come out through their own hole, and you give them a pace.' },
      call: { clean: '"In here!" you shout, as one does to friends outside a wine shop, and they come. All of them come. The optio has seen it.', price: 'You shout, and two of them hear. It is enough for a pace.', wrong: 'You had run out to wave them on. They thought that you were hit. Now everyone has moved up to where you were, and nobody is where he ought to be.' },
    } },
    { foreign: true, text: 'Somebody over there has given the wrong order. You hear it; you do not know the language, but you know that tone. Half of them have stepped to the left. The other half have not. There is daylight in the middle.', answers: {
      push: { clean: 'You go for the daylight. Each half thinks that you belong to the other half\'s mistake. By the time that they have finished blaming one another you are deep in among them.', price: 'You go in as they are shuffling back. You have the ground, and a cut to show for it.', wrong: 'He gives the right order. It shuts on you like a chest, with your arm in it, and there are two of them inside.' },
      close: { clean: 'You let them sort it out. You sort out your own file while they are doing it, and you do it better.', price: 'You keep to your place. They find theirs. It is all just as it was, only everyone has had a rest.', wrong: 'You look along to see that your own file is straight. It is. He has hit you while you were admiring it.' },
      call: { clean: 'You give an order. It is not yours to give. But it is the right one, and it is loud, and the file is through the middle of them before anybody has asked who said so.', price: 'A few of them go with you. The rest look round for whoever is in charge.', wrong: 'It is a bad day for orders. Yours has made half your own file step to the left.' },
    } },
  ],
  shield: [
    { text: 'The strap has gone. It has been going since the spring, and you were going to see to it. The shield swings round on the one that is left, and hits you on the shin.', answers: {
      take: { clean: 'Someone has dropped one, and it is better than yours. It is even the right colour. You straighten up with your head swimming.', price: 'You get hold of one, and he gets hold of the ground that you were standing on.', wrong: 'The one you have picked up has had its strap cut too; that was why it was there. You are a step further back, with two bad shields\' worth of nothing.' },
      half: { clean: 'You hold it by the edge, like a tray. It will do. It will do for about half of what you want it for.', price: 'You hug it to you with your forearm. It covers you as a short blanket does.', wrong: 'It swings just when it should not. There is a place under your arm that has never felt so large, and he has found it.' },
      back: { clean: '"Strap," you say to the man behind, and he says, "Again?" and goes by you. You are a pace back, tying a knot with your teeth, and breathing through your nose.', price: 'He takes your place. He takes it a pace further back than you had left it.', wrong: 'He had not been listening. You step back, and he does not step up, and for the time that it takes to swear there is no one there at all.' },
    } },
    { text: 'His blade has gone through the board and stuck. He pulls, and you pull. You are looking at each other over the top of it like two women with one bolster.', answers: {
      take: { clean: 'You let go. He goes over backwards, with it, and you have picked another off the ground before he has got up. It has taken the wind out of the pair of you.', price: 'You let go of it, and look for another. There is one, a step behind you, and so that is where you are.', wrong: 'You let go. He has now got a sword and a shield, and you have got what is lying about, and it is a child\'s size.' },
      half: { clean: 'You wrench it round, and something snaps. He has half a blade, and you have most of a shield. There is a slot in it now that you can see him through.', price: 'He gets it out in the end, and a good piece of the board comes away with it. You can feel the wind come in.', wrong: 'He shoves, instead of pulling. The point comes the rest of the way.' },
      back: { clean: 'You shout, and heave, and someone comes past you and hits him while he is still attached. You sit down on your heels, a pace back, to get your breath.', price: 'You give him the pace, and the man behind you comes up. It is only a pace. You would have liked to keep it.', wrong: 'You drag him with you when you drop back. He is through the front rank before he has let go of his sword, and it takes two paces to put a stop to it.' },
    } },
    { text: 'Something heavy has come over their heads and landed on you. It was a millstone, or a part of one. The shield has caved in like a hat, and your whole arm is singing.', answers: {
      take: { clean: 'You shake what is left of it off your arm. There are plenty lying about. You are gulping like a fish when you come up, but you have a whole one.', price: 'You stoop for another, and get it, and he has walked into the place where you were.', wrong: 'Your fingers will not shut. You drop the new one, and pick it up, and drop it. You have got it now; it is on the wrong arm.' },
      half: { clean: 'You punch the dent out from inside with your fist, more or less. It is a strange shape. But so are his ideas of where it ends.', price: 'You keep it up. It is like fighting behind a basket.', wrong: 'You get it up, but too slowly; the arm belongs to someone else. He is in over the top.' },
      back: { clean: '"Your turn," you tell the man behind. He has seen the millstone, and he says a short prayer, and goes. You stand with your arm between your knees until it is your own again.', price: 'You change places. It is a pace further from the millstones, at any rate.', wrong: 'He had seen the millstone too. He is a long time coming, and they do not wait for him.' },
    } },
  ],
  centurion: [
    { text: 'You hear the stick stop. It has been rapping on helmets behind you, all the length of the rank, since it began, and you had left off noticing it. You look round. A centurion is sitting on the ground with his back against a dead mule, and he looks annoyed.', answers: {
      place: { clean: 'You pick the stick up. You rap on a helmet with it, and the man in it gets back into line without looking to see who it was. The enemy have looked; they are pointing you out to each other.', price: 'You rap, and they dress their line. You had not thought about how it looks from in front: one man, walking up and down, with a stick.', wrong: 'You have picked up the stick. It is like picking up a lamp in the dark. The first thing that you see by it is the man who has come for you.' },
      drag: { clean: 'You get your hands under his arms. He weighs what a centurion weighs. "Put me down," he says, all the way to the surgeon; and there he asks for your name.', price: 'You get him back, and the rank has gone back with you. He is not grateful. It seems that he had been resting.', wrong: 'You have both hands full of centurion when one of them reaches you. You get him back. You have to be got back yourself, after that.' },
      on: one('He is somebody\'s centurion. There are eighty men who ought to be doing something about it. You keep your eyes in front; and the stick does not start again.'),
    } },
    { text: 'There is a crest lying on the ground, sideways on, and it takes you a moment to understand that there is still a centurion under it. He is trying to give an order. He has only got as far as the first word, and he keeps on giving it.', answers: {
      place: { clean: 'You know what comes after the first word. You give the rest of it, as loud as you can. The rank does it, and goes on doing it; and from the other side a whole row of faces turns round to see where it came from.', price: 'You give the order for him. The men take it. So do the enemy, who had been wondering whom to kill next.', wrong: 'You open your mouth to give it. That is as far as you get. He had been waiting to see who it would be.' },
      drag: { clean: 'You take him by the crest, since it is what there is. The file walks backwards round you, a step at a time, with its shields out. "Good lad," he says. He says it to your boots; and it gets about.', price: 'You get him out from under their feet. It has cost the file its place. He has fainted, and never knows whose hands they were.', wrong: 'You have him by the harness, and are going backwards, and cannot see. You are stabbed in the leg by somebody whom you never do see.' },
      on: one('You step over him. It is what the drill says, and he taught it to half of these. You hope that he has seen how well they do it.'),
    } },
  ],
  second: [
    { text: 'You had wondered why he kept looking past your ear. There is another one behind you.', answers: {
      turn: { clean: 'You go round on your heel, and hit before you have seen what it is. It was a man. He sits down.', price: 'You deal with the one behind. It takes no time. The one in front had been waiting for just about that much.', wrong: 'You start to turn, and it is too late for that, and too soon for anything else. Now you have one on each side, and blood running into your belt.' },
      wall: { clean: 'Three steps sideways and there is something at your back. They have to come round to the front now like everybody else, and they get in each other\'s way.', price: 'You get your back against something. They are both still there. But it will be over soon, one way or the other.', wrong: 'You feel behind you for a wall, and it is him.' },
      shout: { clean: 'You shout a name, any name; and the man who has it arrives at a run, and takes the second one round the neck.', price: 'Somebody comes. He gets there a little before he is ready. It is his blood, on the floor, and not yours.', wrong: 'You shout. Everyone else is shouting too.' },
    } },
    { text: 'He whistles. It is quite a tune. You are thinking how odd that is when his brother comes over the top, with the same nose, and a hatchet.', answers: {
      turn: { clean: 'You turn to the new one while he is in the air, and he comes down on the wrong end of it. The other has stopped whistling.', price: 'You settle the brother. And the first one, who had been fond of him, gets at you with both hands.', wrong: 'You cannot tell which of them is which. You have hit at the one, and it is the other who hits you.' },
      wall: { clean: 'You get your back into a corner, where only one of them can have you at a time. They argue about it. It is not going to be a long evening.', price: 'You find a bit of wall. So they stand one at each end of it. It will be quick, at least.', wrong: 'You look for a wall. In all this place there is not one that has not got somebody in front of it.' },
      shout: { clean: 'You whistle as well. It is only the one note, but you have friends too. The brother is lifted off you from behind, like a cat.', price: 'One of the lads gets the brother off your back, and gets the hatchet in his own shoulder.', wrong: 'You have not got the breath left for a shout. It comes out as a sort of cough.' },
    } },
  ],
  begs: [
    { text: 'He has gone down on his knees. He has his arms round your legs, so that you could not hit him if you wanted to, and he is talking, and talking, and there are tears running into his beard.', answers: {
      spare: { clean: 'You lift him up by the collar. He is still talking; and it turns out that he has been telling you, over and over, where all of the others are. The tribune sends for you, and so does somebody above him.', price: 'You get your legs back, and let him go. He runs like a hare. He never told you anything, except that he had a mother.', wrong: 'You reach down to pat him on the shoulder. He has your legs; now he pulls. You had been so sure about the tears.' },
      kill: one('You do it quickly, and look over his head while you do. It takes the arms some time to let go. One of the lads has seen it, and he asks to change bunks.'),
    } },
    { foreign: true, text: 'He looks at the knife in his hand, as though somebody had asked him to hold it for a moment, and he opens his fingers. "Please," he says. It is the only word of Latin that he has.', answers: {
      spare: { clean: 'You put your foot on the knife. He has another word, it seems; it is a name, and the officers have been looking for that name since the winter.', price: 'You jerk your head at the way out. He goes. He says his one word again, at the corner, as if it might also be the one for thank you.', wrong: 'It is his only word of Latin, and he has been taught it for this. The other hand had not been empty.' },
      kill: one('You do it. "Please," he had said; and at supper one of the lads asks for the salt, and stops, and asks for it in some other way.'),
    } },
  ],
  crowd: [
    { text: 'It is not their quarrel. They had only come out to look. But there are more and more of them, and the ones at the back are pushing, and the ones at the front have stopped looking at him and begun to look at you.', answers: {
      calm: { clean: 'You ask an old woman, by name of Mother, whether she has not got something on the fire. She has. She goes; and she takes four or five of them with her by the sleeve, and he sees them go.', price: 'You tell them to go home. They tell each other what you have said. Nobody goes home.', wrong: 'You tell them to go home. "We are home," says someone; and it is a good answer, and they like it.' },
      force: { clean: 'You put your shoulder down and walk. People move, if you walk as if they were going to. You come out on the far side of them with him in front of you, and nowhere for him to go.', price: 'You get through by treading on feet. One of the feet had a friend with a cobbler\'s knife.', wrong: 'You push. They push back; it is only that. But there is an awl in it somewhere, and you do not see whose.' },
      wait: { clean: 'You stand where you are, and look bored. The boots come round the corner in step. It is a lovely sound. The crowd remembers that it has things to do.', price: 'You wait for them. They have stopped to ask the way.', wrong: 'You wait, and a crowd fills up whatever you leave it. He has a step more of the street than he had, and you have a step less.' },
    } },
    { text: 'Someone has begun to clap. It is slow, and others take it up, and they come in a little closer with each clap. It does not seem to be for you.', answers: {
      calm: { clean: 'You make them a bow, and thank them, in their own tongue, for the music. It goes ragged. Somebody giggles. It is not possible to go on clapping at a man after that, and he can feel it die behind him.', price: 'You ask them to stop. They clap that.', wrong: 'You shout at them in their own tongue, and get the ending of a word wrong. The next clap has the wrong ending in it, from two hundred people.' },
      force: { clean: 'You wait for the clap, and go on the beat. They have all got their hands together. You are through before they have thought to use them for anything else.', price: 'You go through them with your elbows. You have your step. You have also a long scratch, from somebody\'s ring, or perhaps it was not a ring.', wrong: 'You go at them, and they open, quite neatly, and let you in, and then they shut.' },
      wait: { clean: 'You fold your arms on your shield, and nod, in time. The rest of the section has come up behind you, and they begin to do it as well. The clapping stops.', price: 'You wait. It is a long tune.', wrong: 'You wait, and give back half a pace to do it, and then you have given back a pace.' },
    } },
    { text: 'All the way round you people are taking off their belts. They are good broad belts, with buckles. They do not seem angry; they are like men who have been asked to help with a wagon.', answers: {
      calm: { clean: 'You know one of them. At least, you call him by the commonest name there is, and he says, "What?" You ask how his brother is. After that he cannot go on with it; and nor, it seems, can his friends.', price: 'You reason with them. They hear you out, and they go on winding the belts round their fists.', wrong: 'You had meant to say that you were all reasonable men. They look at each other. One of them asks you to say it again, for his wife.' },
      force: { clean: 'You take the biggest first. It is a rule. He goes down like a gate, and it makes a sort of path.', price: 'You take the biggest first. You are through. But it is no use pretending that the buckle missed.', wrong: 'You take the biggest first. He had been expecting to be.' },
      wait: { clean: 'You call out the step, as if there were a century behind you, and then there is. Nobody is more surprised than you are. The belts go back on.', price: 'You stand and wait. It is some while before anybody comes, and it is all still to do.', wrong: 'You wait for the section. It is your own side of the street that you are waiting on, and there is less of it now.' },
    } },
  ],
  slinger: [
    { text: 'You hear it before you know what it is: a hum, and a click. The man next to you looks down at his shield, where there is a hole the size of an egg that was not there. There is somebody up there who knows what he is about.', answers: {
      after: { clean: 'You go up from the side, on your toes. He is a boy with his tongue between his teeth, taking aim. He runs, and leaves his bag of stones; and it takes the heart out of the ones who had been relying on him.', price: 'You go up. He goes further up. He could do it all day, he has nothing on but a shirt; and you have an army\'s worth of iron on.', wrong: 'You are half way there when the hum stops. You have time to think that that is good. Then there is the click.' },
      shoot: { clean: 'You wait for the hum, and let go at it. There is a yelp. None of the others seems to want to try that spot.', price: 'You do not hit him, but you make him think. The next few stones go over.', wrong: 'You send back everything that you have, and he sends some of it back again.' },
      cover: { clean: 'You get down behind the shield and listen to him ruin it. He is working hard. You are lying down.', price: 'You keep your head in, like a snail, until he has got tired of it.', wrong: 'You cannot see past your own shield. They can, and have come up quite a way behind it.' },
    } },
    { text: 'There is one of them who does not come on with the rest. He stands off on a bank, by himself, whirling something slowly round his head; and every time he lets go of it, somebody on your side sits down.', answers: {
      after: { clean: 'You leave the others to it, and run. He gets off one that parts your hair. He has not time for the next. When he goes, they all look round for him, and you can see their faces change.', price: 'You run at him. He picks up his bag and walks off round the back of the bank, and when you get there he is on the next one.', wrong: 'You run straight at him. It was not clever. He hardly has to aim.' },
      shoot: { clean: 'You take your time, as he does. It is the only shot of the day that you will remember. He looks at his shoulder in astonishment, and nobody else picks up the sling.', price: 'It comes near enough to make him skip. He does not stand so straight, after that; none of them do.', wrong: 'You shoot, and he watches it go by, and nods, as one tradesman does to another.' },
      cover: { clean: 'You kneel, and put the shield over you. It rings a few times. You had not known how much you wanted to kneel.', price: 'You keep covered. He finds somebody else.', wrong: 'You all kneel down behind your shields, in a row. It is quite safe. The enemy walk forward a step or two, to have a look at it.' },
    } },
  ],
  trees: [
    { text: 'They have had enough, or they want you to think so. They are going back up the slope towards the bushes, not running, and one of them keeps looking over his shoulder.', answers: {
      pursue: { clean: 'He was looking to see if you were coming. You are; and you go wide, and get to the bushes before they do. They had not planned for that.', price: 'You catch them at the edge. One goes down, and he takes the skin off your knuckles, and a bit more, on the way.', wrong: 'He was looking to see if you were coming. He seems so relieved. The bushes stand up.' },
      hold: one('You stay where you are, with your hands on your knees, and let them go up the hill. After a while the bushes sigh, and somebody in there swears, and quite a number of people go away.'),
    } },
    { text: 'All at once there is nobody there. There is the ground, and some blood, and a shoe. In the thicket a branch is still moving up and down.', answers: {
      pursue: { clean: 'You go in on your stomach. They are sitting in a ring, tying up a leg, and all talking at once. You get a long way before anyone looks up.', price: 'You go in after them. The thicket has thorns. It also has a man in it who had not gone as far as his friends.', wrong: 'You follow the branch. There is a string tied to it. You are cut before you have seen where the string goes; and there are two of them pulling it.' },
      hold: one('You stand still. You pick up the shoe, and throw it into the thicket. It comes out again. So you sit down in the open, and have a drink of water.'),
    } },
  ],
  slips: [
    { text: 'He treads on his own cloak. It is a beautiful cloak. He goes down flat on his back, and all of his breath comes out of him, and for a moment there he is, looking at the sky.', answers: {
      finish: { clean: 'You are on him before the cloak has settled. He gets to his knees, and does not get much further.', price: 'You go in. He kicks out like a horse, and gets away from you, on his elbows, and is up again; but he is a good step back, and he has lost the cloak.', wrong: 'You strike down at him, and he has rolled up in it like a pie. You have killed a cloak.' },
      up: { clean: 'You put up your sword, and wait. You even give him the end of the cloak. There is a sound from both the armies that you have never heard before, a kind of sigh.', price: 'You step back, and let him up. Those in front have seen it. Those at the back are asking what has happened.', wrong: 'You step back, and let him up. There are people who cannot bear to have been done a kindness.' },
    } },
    { text: 'His foot goes through the crust into something soft, up to the knee. He pulls. It holds him. You see him understand, and see that he does not mean to call out.', answers: {
      finish: { clean: 'You walk round to the side that he cannot turn to. He does what he can. It is not a great deal.', price: 'You go in on him. He leaves his boot in the hole, and gets out, and hops back a pace with one white foot.', wrong: 'You go in on him, and you have forgotten that it would be soft for you too. By the time that you have both got out you are just where you began.' },
      up: { clean: 'You hold out the shaft of a spear to him. He looks at it, and at you, and takes it, and you haul. They are cheering, both sides of them. They will be telling it to children.', price: 'You wait for him to get out. It takes a long while. Some of them see what it is that you are doing, and others think that you are afraid of him.', wrong: 'You wait. He gets out at last, black to the thigh, and he has been laughed at, and he knows who is to blame.' },
    } },
  ],
  army: [
    { text: 'They are beating on their shields for him, all together, and at every beat he seems to have grown a little. Your own side is quiet. It has gone in for prayer.', answers: {
      answer: { clean: 'You begin to walk in time to it. You step on the beat, and turn on it. It is your drum now; and your own side sees the joke, and takes it from them, and he does not know where to put his feet.', price: 'You shout something back. It is a good loud shout. You can see your mouth moving in his eyes.', wrong: 'You raise your arm to them, and they cheer; it is just as one cheers for a dog that can walk on its hind legs. He is laughing.' },
      ignore: { clean: 'You let it go by, like weather. It is he who is listening. He is going to do it on the beat. You have only to count.', price: 'You do not hear them. You do not hear them quite hard.', wrong: 'You do not hear them. It takes up a good deal of your attention.' },
    } },
    { foreign: true, text: 'They have a name for him. You do not know what it means. A whole hillside says it, in two halves, one after the other, and he shuts his eyes for a moment, to enjoy it.', answers: {
      answer: { clean: 'You wait for the first half, and you put in a second half of your own. It is a word that every soldier picks up in his first week in a province. There is a shocked hush, and then your side begins to do it, and he opens his eyes.', price: 'You shout your own name. It has the wrong number of pieces, and nobody can do anything with it.', wrong: 'You shout back. They stop, and listen kindly, and then they say the name again, and it is a good deal louder.' },
      ignore: { clean: 'He shuts his eyes on the first half, and opens them on the second. He does it every time. You cannot think why nobody has killed him.', price: 'You look at his feet. They are quite ordinary feet.', wrong: 'You look at his feet, and he sees you do it, and looks at yours.' },
    } },
  ],
  horse: [
    { text: 'The horse coughs. It is a small, surprised sort of cough, and there is an arrow in its neck that you had not noticed arrive. It goes on galloping. It is beginning to lean.', answers: {
      jump: { clean: 'You get your leg over, and drop, and run a few steps beside it, as you have seen the boys do. You are on your feet. You are also on foot.', price: 'You come off over the shoulder, and the ground takes the breath out of you. The fight has gone by.', wrong: 'You jump, and one of your feet does not. You are dragged until something gives, and it is chiefly skin.' },
      hold: { clean: 'You lie along its neck, and talk to it. You tell it all sorts of things. It stays up. You do not know which of them did it.', price: 'You haul its head up, and it stays on its feet; but it has gone straight, when you should have turned, and one of them was there.', wrong: 'It goes over on you all in a piece, as a wall does. Somebody pulls you out by the arms, and somebody gets a blow in first.' },
    } },
    { text: 'There is a ditch. The horse has seen it, and has made up its mind; and then something hits it in the haunch, and it changes its mind in the air.', answers: {
      jump: { clean: 'You part company over the ditch. You get to your feet on the far side, with a mouthful of grass, and it is a step further off than you would have liked. But the horse is up too, and it looks at you as if you had pushed it.', price: 'You land in the bottom, flat, like a dropped plate. By the time that you can breathe in you have been left behind.', wrong: 'You land in the ditch. So does a good deal of the horse.' },
      hold: { clean: 'You hang on by the mane, and shut your eyes. There is a jolt that you feel in your teeth, and then, against all reason, you are still galloping.', price: 'You stay on. It scrambles out on the wrong side of the ditch, where there is a man with a spear who can hardly believe it.', wrong: 'You stay on. It would have been better not to. It comes down on its knees, and then on yours.' },
    } },
  ],
  scatter: [
    { text: 'Their captain has lost his hat. It is a small thing; but he turns to look for it, and the ones behind him think that he is turning, and then the whole lot of them are going in all directions, like peas.', answers: {
      ride: { clean: 'You pick one out, and stay with him, and then there is another beside him. You ride back with the hat.', price: 'You pick out one, and get him. The rest of the peas are over the hill.', wrong: 'You had picked out the captain. He has given up the hat, and he is in no mood.' },
      rally: { clean: '"On me!" you call. You have always wanted to say it. And they come in, from all over the field, blowing and grinning, and make a line on either side of you; and the prefect has stopped to look.', price: 'You call them in. They will come when they have finished.', wrong: 'You call them in. They have not had such a day since they were boys. You can hear them, a long way off, enjoying it.' },
    } },
    { text: 'They stop, and they stand, and then they are gone. It is as if someone had blown on them. There are backs all over the plain, and dust going up behind each one, and nothing between you and the edge of the sky.', answers: {
      ride: { clean: 'Your horse is not tired. Theirs have come a long way. You come up with two of them, one after the other, and each looks round just before.', price: 'You go after the slowest. He is slow because he is leading another horse. You get him, and that is the finish of yours.', wrong: 'The one you are chasing leans back, right back, with his head on the horse\'s tail, and draws his bow. You had been told about that. You had not believed that it was quite so easy.' },
      rally: { clean: 'You sit still, and put up your hand. One comes in to you, and then a few, and then the wing. It is the only thing on the whole plain that is still in one piece, and it is seen.', price: 'Some of them come back. They look over their shoulders at the ones who have not.', wrong: 'You put up your hand. Some of them wave back.' },
    } },
  ],
};

/** The enemy breaks (q_end): how it looks, by kind of fight. */
export const BREAK: Record<Kind, string[]> = {
  line: [
    'You feel it before you see it: there is nothing pushing. Then there are backs, a whole field of them, and shields lying where they were let go. What now?',
    'One of them has turned round, and he is not even near the front. That is how it goes. It runs along them like a dropped stitch, and they are off. What now?',
    'They go all at once, with a kind of groan. The rank stands there leaning on nobody. Somebody has started to laugh, and cannot stop. What now?',
    'There is a moment when they are still an army, and then they are a number of men who would like to be somewhere else. What now?',
    'The noise has gone away. It has gone over the hill with the men who were making it, and you can hear a lark. What now?',
  ],
  single: [
    'He is down, and it is finished, and his friends have not waited to see it. All across the ground behind him they are running. What now?',
    'They had been so sure of him. They look at him lying there, and they look at you, and they begin to go, first the edges and then the middle. What now?',
    'It is so quiet that you hear his belt creak when he falls. And after that it is quiet no longer, and it is they who are running. What now?',
  ],
  close: [
    'You hear feet on the stair, and a door, and then feet a long way off. There is nobody left in here who can stand, but yours. What now?',
    'They have gone out by the way that they came in, or through the wall; it is hard to say. There is one lamp still alight. What now?',
    'It is over so fast that you go on for a moment without anybody. They have dropped whatever they had, and run for it. What now?',
  ],
  skirmish: [
    'They get up out of the grass, more of them than you had thought, and all of them are going the other way. What now?',
    'Somebody over there calls out one word, and they are gone, like birds off a field. What now?',
    'There are no more stones. You put your head up; and you see them, small, and getting smaller. What now?',
    'They had not meant to stay for so long. They go off down the slope in great leaps, with their hair flying. What now?',
  ],
  mounted: [
    'They have pulled their horses\' heads round, and that is the last of them, but the dust. What now?',
    'It has all gone away over the grass, as thunder does. Here there are some loose horses, and a hat. What now?',
  ],
};

/** The other tellings of what he did then (the first is beats.ts END_WORDS). */
export const END_MORE: Record<string, Out[]> = {
  pursue: [
    { clean: 'You run until you are the only thing that they can hear. They throw away what they are carrying, so as to run faster, and you come back with your arms full of it.', price: 'You chase them as far as the next rise. You have not caught any of them, but you can say that you saw them off, and so can everyone who was looking.', wrong: 'You are gaining on the last of them when he stops, and turns, and waits for you. He had only been the slowest because he was the bravest.' },
    { clean: 'They had left their dinner. They had left their blankets too, and a bag, with some silver in it, under a stone where anybody would look. The whole army has seen the section come back wearing the blankets.', price: 'You run a mile for one sandal. But it was a well-watched mile.', wrong: 'You go down a bank after them faster than you had meant to. There is somebody at the bottom of it who has hurt his foot, and cannot run, and still has his spear.' },
  ],
  tend: [
    { clean: 'You hold a man\'s leg while it is tied. He tells you all about his sister. When you get up there are three more waiting, who have seen that you know how.', price: 'You carry water. You get some of it into them, and most of it over them. "That\'s good," they say, all of them, as people do who are being polite.', wrong: 'You tie it, and it comes undone. You tie it again. "Leave it," he says to you, quite kindly. You sit with him until there is no more need to.' },
    { clean: 'There is a trick with a stick and a strip of cloth. You had it from a surgeon, for a jug of wine. It stops; and the boy looks at his arm, and then at you, as if you had made him a new one.', price: 'You find that you are no use with the bad ones. So you go round the others, and tell them that it is not so deep as it looks.', wrong: 'You had thought that he was asleep. You have been talking to him for some time. One of the lads comes, and takes you by the elbow.' },
  ],
  strip: [
    { clean: 'Here is one who must have been somebody. There is a gold pin in his cloak, and he has a belt with silver on it. It does not want to come off. Two of the lads had been going to help you, and they go and help somewhere else.', price: 'You turn over a good many for a few coins. One had a carved spoon, with a child\'s teeth-marks on it. You put it back; but you have been seen with it in your hand.', wrong: 'Someone has been along here before you. There are some bootlaces. The lads are standing about, waiting to go home, and no one says "Hurry up."' },
    { clean: 'You are quick at it by now: the neck, the fingers, the boots. It comes to a good deal. You wash your hands afterwards, in the stream, and the man washing his next to you gets up and goes further down.', price: 'There are a few pieces of silver, and a ring that will not come off, and in the end you let him keep it. You had been trying for some time, though; and everybody had seen how.', wrong: 'He has a purse. You open it, and there is a lock of hair. It is a poor field. You have gone through the whole of it on your knees.' },
  ],
};

/** Another job (q_extras): how it comes, and to whom. No place, no enemy, nobody's name. */
export const JOBS: string[] = [
  'There is a runner at the tent. He does not ask who you are. He has simply been told to go to the noisy one, by the end, and ask for the section that does things.',
  'The tribune has a small matter. He says so twice. When it is really a small matter they do not say it at all.',
  'Another century was going to do it. They have looked at it. Now the centurion of the other century is standing in your doorway, being friendly, with a jug.',
  '"You\'re the ones who don\'t mind," says the optio. You had not known that that was what they said. He has already written it down.',
  'You have just got your boots off. It is always then. There is a man at the flap with a lantern, coughing, and he has a list with one name on it.',
  'It is a compliment, the centurion explains. Out of the whole legion it was you that they had thought of. He says it as people do when they give you somebody else\'s dog.',
  'Everyone at headquarters has turned round to look at the map, so as not to look at you. There is a place on it that somebody has rubbed quite pale with his thumb.',
  'They want volunteers. There is a silence, and in it the whole parade turns its head, with real affection, to see whether you have stepped forward yet.',
  'You hear about it first from the cook. He has put in more meat than usual. He will not tell you why, and he has given everyone the good spoon.',
  'Somebody has told somebody about last time. In the telling there were twice as many of them, and it was dark. So now there is another one, and it will be just your sort of thing.',
  'The clerk has it all ready, with a space for a name. He looks up at you, and then he begins to fill in the space without having asked.',
  'It ought to have gone to the cavalry. But the cavalry have a cold. "The horses," says the prefect. "The horses have a cold." He does not quite meet your eye.',
  'There is bread, and there is a fire, and it is somebody else\'s watch. You had said so, aloud. The oldest hand says that you should never say so, aloud; and here is the runner.',
  'He is not even one of your officers. He is from the next legion. He has walked across, he tells you, because he had heard that over here there were some people who could be asked.',
];

// ---- taking them in turn --------------------------------------------------------------------------------
const hash = (t: string) => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0; return h; };
/** The nth of a list, taken in turn from a place of this career's own: nothing comes again until the whole
 *  list has been told, and two careers do not begin at the same one. No stream is drawn. */
export function nth<T>(s: Run | undefined, key: string, n: number, list: readonly T[]): T {
  return list[((s ? hash(`${s.seed}:${key}`) : 0) + n) % list.length]!;
}
/** The fight a record belongs to: each opens with a mark of its own (career/fight.ts). */
function fightAt(told: Told[], at: number) {
  for (let i = at - 1; i >= 0; i--) { const t = told[i]!; if (t.e === 'fight') return t; }
  return null;
}
const keyOf = (told: Told[], at: number) => fightAt(told, at)?.key ?? null;
const regionOf = (place: string) => REGION[place];
/** The tellings that can be told where this record stands. */
function here<T extends { foreign?: true }>(told: Told[], at: number, list: T[]): T[] {
  const r = regionOf(fightAt(told, at)?.place ?? '');
  return r === 'italy' || r === 'rome' ? list.filter((x) => !x.foreign) : list;
}

/** The scene above the choice of a style: this fight's own, none for a key fight. */
export function fightScene(s: Run): string {
  const t = [...s.told].reverse().find((x) => x.e === 'fight');
  if (t?.e !== 'fight' || t.key) return '';
  const region = regionOf(t.place), list = region && SCENES[region][t.kind];
  if (!list) return '';
  const n = s.told.filter((x) => x !== t && x.e === 'fight' && !x.key && x.kind === t.kind && regionOf(x.place) === region).length;
  return nth(s, `scene:${region}:${t.kind}`, n, list);
}

type Beat = Extract<Told, { e: 'beat' }>;
/** Which telling of a turn of events: `at` is where its record stands (or will stand) in what was told. */
export function eventTelling(id: string, first: EventTelling, s: Run | undefined, at: number): EventTelling {
  if (!s || keyOf(s.told, at)) return first;
  const n = s.told.slice(0, at).filter((t, i) => t.e === 'beat' && t.q === 'event' && t.id === id && !keyOf(s.told, i)).length;
  return nth(s, `event:${id}`, n, here(s.told, at, [first, ...EVENT_MORE[id] ?? []]));
}
/** How an opening or an ending went, told in turn among the times that it went that way. */
export function outTelling(t: Beat, first: Out, s: Run | undefined): string {
  const at = s ? s.told.indexOf(t) : -1, more = (t.q === 'open' ? OPEN_MORE : END_MORE)[t.a] ?? [];
  if (!s || at < 0) return first[t.grade];
  const n = s.told.slice(0, at).filter((x) => x.e === 'beat' && x.q === t.q && x.a === t.a && x.grade === t.grade).length;
  return nth(s, `${t.q}:${t.a}:${t.grade}`, n, here(s.told, at, [first, ...more]))[t.grade];
}
export function breakLine(s: Run, kind: Kind): string {
  return nth(s, `break:${kind}`, s.told.filter((t) => t.e === 'beat' && t.q === 'end' && t.kind === kind).length, BREAK[kind]);
}
export const jobLine = (s: Run) => nth(s, 'job', s.told.filter((t) => t.e === 'job').length, JOBS);
