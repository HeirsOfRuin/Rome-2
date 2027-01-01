// The exchange told as an image, before its state line (FRAME-decisions-and-prose 6.5; DESIGN 12 risk 2).
// The first batch (2026-12-14) was the line, for legion drill and spear. Counted on 168 bot careers
// (2027-01-01): 121 exchanges a career, 34 of them the line's with the drill, and nearly all the rest
// showed the bare result. Now every kind of fight, every style and every result has images.
//
// An image is two halves: what he did (`THEIRS`, by the kind of fight and his move) and what you did and how
// it went. The first draft keyed one image on your move alone, and it contradicted the state line ("his feint
// beat your guard" under "He comes in hard"). So each half says only what is true whatever the other did, and
// the state line still says who had the better move and who was the stronger. Rules for a line of these:
//   - yours never says what his move was, and his never says whether it worked;
//   - `won` is a step gained, `big` two, `lost` a step lost and a wound (one or two: never count them). The
//     same man may be there for the next exchange, so nobody is killed outright;
//   - yours holds whatever he did, or is marked with what it needs (`told`, below);
//   - close work has no walls, doors or lamps, for a line in an open field may turn into it; and a single combat
//     has people watching only where it was one from the start (`@`), for close work may turn into one;
//   - nothing names a people, a ground or a man, or gives him a face: the same words serve in Britain and in
//     Italy in 69, and in the key fights, where he may be somebody.
// Yours are dealt from three lists together: the kind of fight's (`ANY`: no weapon named, so any style may
// use it), the style's own in that kind (`MINE`), and for the style's own move, `SPECIAL`.
import type { Kind, Move, Style, Run, Told } from './career/index';
import { nth } from './fights';

type Basic = 'press' | 'guard' | 'feint';
type Result = 'won' | 'big' | 'lost';
type Ways = Record<Result, string[]>;

/** What the man in front did, by the kind of fight and his move. */
export const THEIRS: Record<Kind, Record<Basic, string[]>> = {
  line: {
    press: [
      'He comes on hard behind his shield.', 'He throws himself at you, shield first.',
      'He puts his head down and shoves, and there are three men shoving behind him.', 'He has decided to get it over with, and comes straight in.',
      'He comes in shouting, all shield and elbows.', 'Someone behind him pushes, and he arrives faster than he had meant to.', 'He runs the last two steps, to have his weight in it.',
    ],
    guard: [
      'He sets himself behind his shield and waits for you.', 'He keeps his shield up and his feet still, waiting.',
      'He has gone in behind his shield like a man behind his own front door.', 'You can see the top of a head, and a rim, and nothing else of him.',
      'He tucks in close to the man beside him and lets you do the work.', 'He is getting his breath back, and has put his shield in front of it.', 'He plants his shield and leans on it.',
    ],
    feint: [
      'He shows you his point high, and means to come in low.', 'He feints at your face, watching your shield.',
      'He stamps, and does not come, and looks to see what you did about it.', 'His shoulder says left. His feet have not been told.',
      'He lets his shield drop a hand\'s breadth, as if he were tired.', 'He starts a big blow, for you to look at, and keeps a small one behind it.', 'He looks hard at the man next to you, and goes for you.',
    ],
  },
  close: {
    press: [
      'He comes at you all at once, with everything he has.', 'He rushes you. There is hardly room to do it in.', 'He gets a hand in your collar and comes in after it.',
      'He comes in low and fast, butting like a goat.', 'He has no plan at all. He simply arrives.', 'He drives at you with his head down and his mouth open.', 'He is on you before you have finished seeing him.',
    ],
    guard: [
      'He backs up against something and waits.', 'He keeps the blade between you, and his other arm up, and does not move.', 'He stops where he is, crouching, and lets you think about it.',
      'He has found something to stand behind.', 'He holds still. You can hear him breathing through his mouth.', 'He covers up, chin down and elbows in.', 'He waits, with his weight on his back foot.',
    ],
    feint: [
      'He flicks his fingers at your eyes, and it is the other hand that matters.', 'He makes as if to run for it, and turns.', 'He tosses the blade from one hand to the other, for you to watch.',
      'He sags, as though you had hurt him already.', 'He kicks something at you, and follows it, but not from there.', 'He looks over your shoulder and nods to somebody. There is nobody.', 'He jabs high, twice, for show.',
    ],
  },
  skirmish: {
    press: [
      'He breaks cover and comes straight for you.', 'He has thrown what he had, and now he comes himself.', 'He gets up, yells, and runs at you.',
      'He comes on in short rushes, and each one is nearer.', 'He comes down on you at a run, and could not stop now if he wanted to.', 'He has seen that you are by yourself just there, and he comes.',
    ],
    guard: [
      'He has got down behind something, and stays there.', 'He lies low, and waits for you to show yourself.', 'He keeps his head in. Now and then you see an elbow.',
      'He has a good place, and sees no reason to leave it.', 'He stops and turns side-on, to make less of himself.', 'He keeps his distance and his shield up, and watches.',
    ],
    feint: [
      'He shows himself on one side, ducks, and means to come up on the other.', 'He runs, looking back a little too often.', 'A hat goes up on a stick. He is not under it.',
      'He rattles something off to the left, and goes right.', 'He draws back his arm, and does not throw.', 'He limps. It was the other leg a moment ago.',
    ],
  },
  single: {
    press: [
      '@He walks straight in, swinging, and his side roars.', 'He means to finish it now, and comes on with long strides.', '@He comes at you fast, so that it shall look easy.',
      'He puts all his weight into it, and comes.', 'He gives you no time. He is across the space between you in three steps.', '@He has heard them call his name, and he charges on the strength of it.',
    ],
    guard: [
      'He stands his ground and beckons.', 'He settles down behind his guard. He has all day.', 'He circles, well covered, and waits for you to be stupid.',
      '@He has stopped showing off, and is being careful.', 'He holds his blade out straight and keeps you at the end of it.', 'He gives you nothing. He might be a man minding a gate.',
    ],
    feint: [
      'He makes you a beautiful opening. It is a shade too beautiful.', '@He draws the blow out wide, for the back rows, and is thinking about another.', 'He lets his arm hang, as if it had tired.',
      'He stumbles, and it is well done; he must have practised it.', 'He looks at your knee, and goes on looking at it, until you are bound to notice.', 'He starts left, and it is only his shoulders that go.',
    ],
  },
  mounted: {
    press: [
      'He puts his horse straight at yours.', 'He comes at a gallop, lying along its neck.', 'He rides in knee to knee and leans on you with the whole horse.',
      'He gives it both heels, and there is a great deal of horse, coming quickly.', 'He comes out of the dust at a flat run.',
    ],
    guard: [
      'He holds his horse in, and waits with his shield across him.', 'He lets you come round him, turning on the spot.', 'He keeps his distance, just out of reach, at a trot.',
      'He sits tight, and his horse stands like a table.', 'He has pulled up, and covers himself, and watches your hands.',
    ],
    feint: [
      'He swerves off as if he had thought better of it.', 'He rides at you, checks, and looks to see if your horse has flinched.', 'He drops down on the far side of his horse, and there is only a heel to be seen.',
      'He goes by, too wide, and is already turning in the saddle.', 'He points his horse one way and his blade the other.',
    ],
  },
};

/** What you did and how it went, in this kind of fight, whatever is in your hand. */
export const ANY: Record<Kind, Record<Basic, Ways>> = {
  line: {
    press: {
      won: ['You lean, and the man behind you leans on you, and something in front has to go. It goes a pace.', 'You get your shoulder in behind the shield and walk. His feet slide. Yours do too, but his are sliding backwards.', 'You push until you can smell what he had for breakfast. He is the one who turns his face away.'],
      big: ['You go through him as one goes through a door that turned out not to be locked. It is two steps before you can stop.', 'He is on his heels when you hit him. Once a man is on his heels he has to keep going, and he takes his friends along.', 'You shove, the whole file shoves, and he simply leaves, backwards, with an offended look.'],
      lost: ['You push, and push too far. For a moment you are out in front of your own line, by yourself, and somebody cuts you for it.', 'Your foot comes down on a shield and the shield slides. You are on one knee when it goes in.', 'You put your weight on him, and he lets you have it back with an edge on it.'],
    },
    guard: {
      won: ['^You keep the shield where it is and let him find out how heavy it is. Then you lend it to him, all at once, and he steps back.', 'You stay small and shut. There is a moment when he is thinking, and you take a pace off him while he does it.', 'You give him a wall to look at. When he shifts his feet the wall comes forward.'],
      big: ['You wait, and breathe, and wait. Then the whole file goes at once, and you with it, and he is not ready for a whole file.', '^You stand there like a post until he has tired his arm. Then the post walks, and he goes back before it, two steps, tripping.', 'You have only to keep still and let him be wrong. He is wrong. You shut the shield on him like a lid.', '^You let him use himself up. When you do move there is nothing left in him to stop it.'],
      lost: ['You are well covered everywhere but one. It takes him a moment to find it.', 'You hold the shield close, and closer, and then you cannot see round it. He can.', 'The rim comes up to cover your face, and that leaves your leg. You go back a pace on the other one.'],
    },
    feint: {
      won: ['You look at his feet and hit him somewhere else. He moves back to think it over.', 'You begin a thing and do not finish it. He finishes it for you, with his shield, in the wrong place, and has to step away.', 'You let him see what you are about to do. Then you do something else, and take his ground while he is still guarding against it.'],
      big: ['He goes for the first one, and the second, and after that he does not know what to believe. He backs off from all of it.', 'You have him looking left. He is still looking left when you have come in two steps on the right.', 'You twitch, no more than that. He ducks, the man beside him ducks, and you walk into the space.'],
      lost: ['You are so busy being clever that you forget to be covered. It hurts, and you go back.', 'You do it well. He was not watching. He hits you where you would have been anyhow.', 'You shift your weight to fool him, and it is your weight that he uses.'],
    },
  },
  close: {
    press: {
      won: ['You crowd him, and tread on him, and breathe on him. He gives back a step to have some air.', 'You go in under his arm with your shoulder, hard enough to hear it.', 'You do not stop to see what he has in his hand. You walk him backwards by the front of his clothes.', 'You hit him with what is nearest, and then with your head. He lets go and gives you the room.'],
      big: ['You take him off his feet. You both go along the ground, and it is he who was underneath.', 'You run him back until he comes up against something, and then you run him back again.', 'You have him by the belt and the throat, and you throw him as you would a sack.'],
      lost: ['You go in, and there is a blade already in there.', 'You rush him, and your foot finds something round. He helps you down with the sharp end.', 'You get both hands on him. He had only needed one.', 'You have him by both ears, and he has a hand free, and you had not counted hands.'],
    },
    guard: {
      won: ['You do nothing but stay on your feet, and he does not stay on his. You move up.', '^You keep the thing between you and him, whatever it is, and when his arm is out past it you slam it back on him.', '^You stay low, and let him have the noise. When there is an opening you take one step into it, and it is his step.', 'You catch his wrist. It is mostly luck. You bend it until he goes where it is going.', '^You let him have nothing but corners. He barks his knuckles on you and draws off.'],
      big: ['You wait until you can feel his breath. Then you stand up under him, and he goes over your shoulder and a good way along the ground.', '^You turn him with your hip. All that he was leaning on is gone, and he goes two paces looking for it.', 'You hold, and hold, and hit him once. He sits down two paces off, with his legs out in front of him like a child.'],
      lost: ['You cover your head. He has not been aiming at your head.', 'You get an arm up, and so it is your arm.', 'You back off to see him better, and there is less room than you had thought. You are still feeling behind you when he cuts you.', 'You have stopped the one that you could see.'],
    },
    feint: {
      won: ['You look at something behind him. So does he, and you hit him in the ear.', 'You drop your shoulder to go left, and go right. It works on dogs, and it works on him.', 'You throw your cap at him. It is surprising what a man will do to save himself from a cap.', 'You let your hands fall. He straightens up, and you take the step off him with your knee.'],
      big: ['You shout a warning to somebody behind him. He spins all the way round, and you help him on his way.', 'You go down as though you were hit. He comes to look, and you get up again with him on your back, and drop him well behind where he began.', 'You make a grab at the ground, as if you had seen something there, and his whole mind goes to it. You move him two steps before he has it back.'],
      lost: ['You look at something behind him. He does not. He has had that done to him before.', 'You dodge, and there is somebody there, and he has you between the two.', 'You let your hands fall to tempt him, and he is tempted, and quick.', 'You try to go round him. In a place as small as this there is no round.'],
    },
  },
  skirmish: {
    press: {
      won: ['You run at him, and he had not thought you would. He gives you the place and finds another.', 'You keep going after you would have liked to stop. He goes first.', 'You get close enough to see him change his mind.', '~You come over the top of whatever he was hiding behind. There is a short, undignified scramble, and it is he who leaves.'],
      big: ['You go in yelling. He runs; you run; he looks round, and that costs him the rest of the way.', 'You are on him so quickly that he leaves his bag and his hat. You are two good places further on.', '~You chase him out of one hole, and straight past the next one.'],
      lost: ['You run at him across the open. There is a good deal of open.', 'You are half way there when something takes you in the shoulder and turns you round. You go back faster than you came.', 'You get up to run, and get no further than getting up.', 'You have outrun everyone who was going to help you. He has not.'],
    },
    guard: {
      won: ['You keep your shield up and your temper down. When there is a chance of a pace you take the pace.', '^You wait, well down, until he is a great deal too near to change his mind, and then you get up. He changes it all the same.', '~You stay down and let him be impatient. He shows a little too much of himself, and has to go back, holding it.', '~You lie so still that he forgets about you. Then he is reminded.', 'You keep behind your shield and go forward with it, a foot at a time, like a snail with a grievance. He does not wait for you.', '~You let him waste his arm. When he bends down for another you have moved up.'],
      big: ['^You let him come. He had expected you to mind. He is still running when he meets the shield, and he goes back further than he had come.', 'You hold still until you are sure, and then you go at him from the side. He does not stop at the first good place, or at the second.', '~You wait until he has nothing left to throw. Then you stand up, and he sees that you have only been waiting, and he goes a long way.', '~You keep your head down, and work round on your stomach. When you come up it is beside him.', '~You do nothing at all, and do it for so long that he comes to see. He goes home a great deal quicker.'],
      lost: ['You get down behind something. It is not as thick as it looks.', 'You keep your shield up, and your foot out. He is a good enough shot for a foot.', 'You stay where you are. By now he knows exactly where that is.', '~You have covered the front. He has had time to walk round to the side.'],
    },
    feint: {
      won: ['~You show him your back, going away. He comes out to enjoy it, and you turn round.', 'You send a stone rattling off to the right. He looks at it, and you are a good few paces closer.', 'You get up on one side and come round by the other. He is still watching the first.', '~You put your helmet where your head ought to be. While he is busy with it you take his place from him.'],
      big: ['~You fall down, with a yell. He stands right up to see, the fool, and there is no getting him to lie down again. He runs.', 'You wave on twenty men who are not there. He does not stop to count them.', 'You go left, and left again, until he has turned right round to follow you. Then he finds that he has his back to all your friends.'],
      lost: ['You show him your back, and he takes it for what it is, a large thing to aim at.', 'You run to the left to draw him. It draws him. He hits you running.', 'You fall down, with a yell. He goes on throwing at you, to be sure.', 'You double back, and he has doubled back as well, and sooner.'],
    },
  },
  single: {
    press: {
      won: ['You go in on him and keep on going. He has to do his thinking backwards.', '@You press him, and you hear the noise on his side drop by about a third.', 'You give him no room for anything handsome. He steps back to get some.'],
      big: ['You hit him, and go on walking, and hit him again. He had been about to do something, and he never gets back to it.', 'You run at him with your shoulder down. There is nobody behind him to hold him up, and he goes a long way.', '@You drive him half way back to his friends. Some of them have begun to move out of the way.', 'You hit his guard so hard that it hits him. He goes back, and back again, blinking.', '@You are all over him. It is ugly, and your own side loves it, and he cannot find his feet until he has lost two paces.'],
      lost: ['You go in, and he is not where you are going. You feel it along your ribs as you pass him.', 'You hurry. He had been hoping that someone would.', '@You charge him, and for a moment it looks splendid. Then you are bleeding, and it is he who is walking forward.'],
    },
    guard: {
      won: ['You let him have the noise, and keep the ground. When he stops to listen to it you take a pace.', 'You keep your guard up and your mouth shut. It gets on his nerves, and he makes a mistake, a small one, of about a pace.', '@You cover, and wait, and then push. There is nothing in it to sing about. He goes back.'],
      big: ['You are the better at waiting. When you do go his mind has wandered, and it is worth two paces.', 'You give him nothing, and nothing, and then the whole of it. He goes back from it with his arms spread out, like a man on ice.', '^You stand like a milestone. He breaks himself on it, and when you step forward he has nothing ready, and goes back two.', '^You let him show you all of it, twice over. Then you walk in through the middle.', '@You wait so long that people have begun to whistle. You hit him in the middle of the whistling, and he staggers clean out of the ring that they had made.'],
      lost: ['You keep your guard high, and he goes in low, and you have gone back a pace before it has begun to hurt.', '@You have your guard just so. It is the way that everybody has it, and he has met everybody.', 'You wait for the right moment, and he has one first.', '@You cover up, and he leans round it, and cuts you, and shows them the blade.'],
    },
    feint: {
      won: ['You start a blow that you have no intention of finishing. He parries it beautifully. You hit him with the other one.', 'You look past him, and let your face fall. He cannot help himself. It is only half a glance, but it is worth a step.', 'You limp for him. He grows bold, and you stop limping.'],
      big: ['You offer him your left side, and he takes it, and it has gone. He is so far out of his place that you walk him back two steps by the arm.', 'High, low, and then nothing at all, for the space of a breath. It is the nothing that undoes him.', '@You drop your guard. The whole field groans. He rushes at it, and he is still rushing when you put him back beyond where he started.'],
      lost: ['You offer him your left side. He thanks you for it.', '@You have a trick, and it is a good one, and they have it here too.', 'You limp for him. In a moment you need not pretend.'],
    },
  },
  mounted: {
    press: {
      won: ['You ride into him. The horses dislike it as much as you do, but it is his that gives way.', 'You put your heels in and do not look. There is a thump, and he has gone back to gather his reins.', 'You crowd him, knee against knee, until his horse begins to go sideways of its own accord.'],
      big: ['You hit him at a full gallop, and his horse sits down. He is a long way back before he has got it up.', 'Your horse bites his. After that it is between the two of them, and his has had enough.', 'You ride him off as a dog rides off a sheep, right across the front of his friends.'],
      lost: ['You ride at him, and he moves over, politely, and gives you something as you go past.', 'Your horse stops. You nearly do not. He catches you lying on its neck.', 'You are going too fast to do anything but arrive. He is ready for you.'],
    },
    guard: {
      won: ['You hold your horse in, and keep your shield to him, and turn as he turns. In the end it is his that is blown, and he gives you room.', 'You sit still. It is the hardest thing there is to do on a horse. He wheels off, and you follow him up.', 'You let him have the outside of the circle, where all the running is.'],
      big: ['^You sit there until he is nearly past. Then you swing round on his tail, and he cannot turn, and can only ride.', 'You hold the horse quite still, and let it go all at once. His has only begun to think about it.', 'You keep him off, and off, and his horse stumbles, and it is as if someone had opened a gate for you.', 'You wait him out. When his horse drops its head you take yours straight through the place where he had been.'],
      lost: ['You pull up to cover yourself. He has not pulled up.', 'You have a shield on one side of a horse. He comes to the other.', 'You hold him off well enough in front. Your horse turns to look at something, and then it is not in front.'],
    },
    feint: {
      won: ['You ride at him, and wheel, and his horse has shied before he can tell it not to.', 'You go off as if you were leaving. When he comes after you, you stop, and he goes by, and has all his ground to make again.', 'You lean out on one side and come up on the other. He gives a yard or two to work it out.'],
      big: ['You run, and he chases, and strings himself out, and you come round in a ring. He had been so pleased. He goes back at a gallop.', 'You send your horse left and your weight right. He covers the horse. He has lost his seat and two lengths before he is up straight again.', 'You ride across his front, close, and throw your cloak. His horse has never been so frightened in its life.'],
      lost: ['You wheel off to draw him, and your horse believes you, and keeps on going. He catches you from behind.', 'You make as if to swerve. The horse thinks that it is a good idea. You are still arguing when you are hit.', 'You lean out on the one side, a long way. He rides up on it.'],
    },
  },
};

/** The style's own, where it is at home or much used. */
export const MINE: Partial<Record<Kind, Partial<Record<Style, Partial<Record<Move, Ways>>>>>> = {
  line: {
    drill: {
      press: {
        won: ['You punch the boss into him and follow it with the point, low, under the rim. He gives a step to get away from it.', 'Boss, point, step. There is a man on the drill ground at home who would find fault with it. He would have to shout over this one\'s noise.', 'You hit the top of his shield with the bottom of yours. He sees sky, and goes back.'],
        big: ['You hit him with the shield and keep walking. He has to back up or be trampled, and the man behind him stumbles.', 'Boss, step, boss, step. It is as dull as digging. He goes back before it like earth before a spade.', 'You catch his rim with your rim and heave, and he opens up like a cupboard. He covers two paces getting himself shut.'],
        lost: ['You punch with the boss and follow with the point, and his blade comes down over your rim before you can bring it back.', 'You step in by the numbers. He cannot count, and hits you on two.'],
      },
      guard: {
        won: ['You keep the shield square and give him nothing. When he is off balance you shove him off it, and he goes back a pace.', 'Shield up, chin down, left foot forward. You have been hit with sticks for years so as to be able to stand like this. He has not, and he shifts.', 'You let the shield do it. It weighs as much as a small pig, and when you let it swing he steps out of its way.'],
        big: ['You wait him out behind the shield. When he moves you meet him with the whole weight of it, and he goes down and has to crawl back to his feet.', 'You lock with the man on your right, and for the moment you are one man with two swords. He had prepared for the other kind.', '^You let him get in close, which he thinks is his idea. There is not room there for his arm. There is plenty for yours, which has a short sword in it.'],
        lost: ['You wait behind the shield, and his blade comes round the side of it. You feel the edge go in above your hip.', 'You stand exactly as you were taught. It was meant for two ranks, and the other one is late.'],
      },
      feint: {
        won: ['You show him the point high, and when his shield comes up you put it in low. He limps back.', 'You rap on his shield as one raps on a door. He looks over it to see, and there you are.', 'You draw the sword back further than you need. It is only to give him something to watch, while the shield goes into his knee.'],
        big: ['You drop your shoulder as if to punch, and go round instead. He is turning and backing at once, and losing ground with every step.', 'You call out the order for a charge, and nobody charges; nobody had been going to. He has gone back two paces to meet it.', 'You let the shield sag. He goes for the gap with his whole arm, and you shut it again, with the arm inside. He leaves most of his courage there.'],
        lost: ['You show him the point high. He does not take it, and he is into you while your arm is out of place.', 'You let the shield sag, to tempt him. It is a heavy shield. It does not come up again so quickly as you had planned.'],
      },
      special: {
        won: ['The boss, then the point, then the boss again, the way the drill ground hammered it into you. He cannot answer all three, and goes back.'],
        big: ['You hit him three times in the time it takes him to lift his shield once. On the third he goes over backwards into his own men.'],
        lost: ['You throw everything into it, boss and point and boss. He takes the first on his shield and steps aside from the rest. Your side is open, and he uses it.'],
      },
    },
    spear: {
      press: {
        won: ['You thrust over the rim at his face, short and quick, again and again. He can only duck behind his shield and give ground.', 'You lean on the shaft, with the point against his shield. He can come no nearer and you can. He backs off it.'],
        big: ['You drive the point at him overhand and keep driving. He backs into the man behind him, and then both of them are backing.', 'The point goes through his shield and sticks, and you use it as a handle. You steer him backwards like a plough.'],
        lost: ['You thrust, and he gets a hand on the shaft below the head and pulls. You come forward with it, onto his blade.', 'Someone\'s shield knocks the shaft up, and you are left holding it in the air like a man fishing.'],
      },
      guard: {
        won: ['You keep him at the end of the shaft. Every time he looks for a way in the point is there, and he steps back from it.', 'You ground the butt and let the point look at him. He finds that he does not like being looked at.'],
        big: ['He runs out of patience a little before you do, and it is onto the point. It takes him in the shield and sits him down.', 'You keep the point low, out of his mind. When he remembers it, it is under his shield, and he goes back in a hurry.'],
        lost: ['You hold him at the length of the shaft until he steps inside it. Then the spear is no use to you, and his sword is.', 'You keep the point on him. He cuts the shaft, a hand below the iron, and then he cuts you.'],
      },
      feint: {
        won: ['You thrust high and turn it low at the last, under his shield into his thigh. He goes back, bleeding.', 'You tap his shield, left, left, left. The fourth one is on the right.'],
        big: ['High, low, high again. He chases the point with his shield until he has lost it, and gives ground looking for it.', 'You swing the butt round, which nobody ever watches, and take his feet from under him. He goes back two paces sitting down.'],
        lost: ['You start high, and he does not believe it. He knocks the shaft aside and comes in along it.', 'You turn the spear to come in low, and it catches on the man next to you. He swears. You bleed.'],
      },
      special: {
        won: ['You have kept the pilum back for this. You throw it from close enough to touch him, and it goes through his shield and pins it to his arm. He backs off, dragging it.'],
        big: ['The pilum, thrown from three paces. It goes through the shield and into the man. He goes down, and the man behind him steps back from the body.'],
        lost: ['You throw the pilum from close in, and it sticks in his shield and does nothing else. Now your hands are empty, and he knows it.'],
      },
    },
    knife: {
      guard: {
        won: ['You keep behind your shield and let him lean on it, and while he leans you find his foot with the knife. He hops back.'],
        big: ['You get in so close that he cannot see you. He can feel you, though, in three places, and he goes back from all of them.'],
        lost: ['You keep close. But he is a long way off, for a man with a knife, and you are not a long way off for him.'],
      },
    },
  },
  close: {
    drill: {
      press: {
        won: ['The shield was not made for so little room. It goes in front of you like a cart, and he gets out of the road.', 'You keep the point level and walk behind it. Short work, short sword. He goes back from it as people do from a dog.'],
        big: ['You put the shield flat on him and run. When you take it away he is a good deal further off, and a good deal flatter.'],
        lost: ['Your shield jams against somebody else\'s. He comes round the end of it while you are pulling.', 'You step in, boss first, as if there were ten of you. There is the one, and he lets you by and cuts you across the back of the leg.'],
      },
      guard: {
        won: ['You fill up all the room that there is with the shield, and look at him over it. Then you move the whole thing a pace, and him with it.', 'You keep the sword down by your hip, where he has forgotten it. He remembers it, and backs off.'],
        big: ['^You let him wear himself out on the boards. It is like somebody hammering to be let in. You let him in, and then you put him out again, further off than before.'],
        lost: ['You get down behind the shield. In the dark down there you cannot tell which side he is on, and it is the other one.', 'You stand square, as you were taught. Nobody had taught him, and he comes in under it, on his knees.'],
      },
      feint: {
        won: ['You drop the shield on his foot. It is not in the drill. He gives you a pace, on the other one.', 'You lift the sword, and he watches it, and the edge of the shield takes him under the chin.'],
        big: ['You throw the shield at him, the whole of it. He catches it, as anyone would. You drive him back two steps with his arms full.'],
        lost: ['You lift the sword to make him look up. It leaves the whole of your side with nobody at home.', 'You let the shield swing wide to draw him in, and he comes in, and there is no room to swing it back.'],
      },
    },
    knife: {
      press: {
        won: ['You go in past his hand and stay in. He has to give you a step to get his own arm back.', 'You cut him twice, neither of them deep. It is only to make him want to be elsewhere.', 'You get your left hand in his hair, and then it is you who says where he goes.'],
        big: ['This is what you are good at. It is not a thing to tell people. He is two paces off, with his hands over himself, before he has finished saying whatever it was.', 'You are inside his arms, like someone dancing, and you dance him backwards until he falls over somebody.'],
        lost: ['You go in, and he has done this before as well. You come out again with your sleeve hanging, and red.', 'You are quick, and the ground is wet. You go past him, and he marks you as you go.'],
      },
      guard: {
        won: ['^You wrap your cloak round your left arm and let him have that to cut at. Under it the knife finds the back of his hand.', 'You keep your elbows in and the blade flat along your wrist, where he cannot see it. He finds out where it is, and steps off it.', '^You let him reach. Everything that a man reaches with has a soft side.'],
        big: ['You do not go back at all. He had allowed for your going back. He is so close that you need hardly move your hand, and he goes off you as if you were hot.', 'You take his wrist, turn under it, and come up behind him. He spends the next two steps trying to get round to face you.'],
        lost: ['You have the cloak round your arm, and he goes through the cloak.', 'You wait for his hand, and it was the elbow.'],
      },
      feint: {
        won: ['You change hands behind your back. He is still watching the empty one when you open his arm.', 'You drop the knife, and his eyes go down with it. You had another.', 'You show him the knife, and hit him with your forehead.'],
        big: ['You let the blade catch the light, here, and here, and then it is out, and he is turning about, backwards, slashing at where you were.', 'You cut at his eyes, a good foot short. He throws himself back from it. You follow him the whole way.'],
        lost: ['You change hands, and for the time that it takes you have a knife in neither. He is quick enough.', 'You show him the one hand. He has watched knives before, and he watches your feet.'],
      },
    },
  },
  skirmish: {
    drill: {
      press: {
        won: ['You lumber at him, clanking, with the whole kit of a legionary on your back. He could outrun you with ease. He does, for a pace or two, and that is all you wanted.', 'You get the shield out in front and go up at him behind it, and things bang on it. He runs out of things.'],
        big: ['You catch him. Nobody can have been more surprised than he is: he had thought that you would be too heavy. He finds out how heavy.'],
        lost: ['You run at him in all that iron. He waits until you are good and tired.', 'You go after him, and your shield catches on a branch, and there you are, hung up like washing.'],
      },
      guard: {
        won: ['~You kneel, put the shield in front, and become a small, dull, well-made object. He grows tired of it, and comes out a little too far.', 'You tuck in behind the boards with two of the others. There is not much to throw at, and you all shuffle up a pace, like a tortoise.'],
        big: ['You let him come right up to the shield, to see whether you are still alive in there. You are.'],
        lost: ['You crouch behind the shield. It was made to cover a man who has someone on either side of him.', 'You hold the shield up against what is falling, and he throws one along the ground.'],
      },
      feint: {
        won: ['~You leave your shield propped up with the helmet on top, and go round on your stomach. He is still throwing at them when you reach him.', 'You shout the order to fall back, and nobody falls back. He had begun to come after you.'],
        big: ['You turn your back and trot off, rattling. He whoops. He is right out in the open when the whole lot of you face about.'],
        lost: ['You try to slip round him unseen. You are wearing two dozen iron plates, and they all talk.', 'You shout the order to fall back. One of the lads obeys it.'],
      },
    },
    spear: {
      press: { won: ['You throw, and go in after it. He dodges the spear, and that puts him just where you were going.'], big: ['You send it past his ear into the wood behind him, where it hums. He listens to it for a moment, and goes.'], lost: ['You throw it, and he picks it up. He throws better than you do.'] },
      guard: { won: ['You keep the spear back, over your shoulder, where he can see it. A spear that has not been thrown is worth two. He edges off.'], big: ['You hold your throw until you can see what colour his eyes are, and he knows it too. He breaks, and you have his place and the next.'], lost: ['You hold on to the spear a moment too long. He has let go of his.'] },
      feint: { won: ['You draw your arm right back, and do not let go. He has jumped already, and he comes down in the open.'], big: ['You throw it high, a long, lazy one. He watches it all the way up. By the time that it is down you are there.'], lost: ['You make as if to throw. He has seen that, and sits tight; and then you do throw, and he has seen that too.'] },
    },
    knife: {
      press: { won: ['You wriggle in through the low stuff where he would not have thought that a man could go. It is the knife that he sees first.'], big: ['You come up out of the ground at his feet. He makes a noise like a hen, and goes away over the top of his friends.'], lost: ['You have to cross all of that with a hand\'s length of iron. He has plenty to throw, and plenty of time.'] },
      guard: { won: ['^You lie up until he comes by, and take hold of his ankle. He leaves you the boot, and the place.'], big: ['~You have been lying there so long that he sits down on you. He does not stay.'], lost: ['You lie low with the knife under you. He prods the bush with something longer.'] },
      feint: { won: ['You move a bush on one side, with your foot, and go in on the other. He has turned his back on you to watch it.'], big: ['You groan, like somebody hurt. He comes over with his own knife out, to help himself. He goes back with less than he brought.'], lost: ['You groan, like somebody hurt. He throws a stone at it, and then you are.'] },
    },
    sling: {
      press: {
        won: ['You send three, as fast as you can load. The first is to make him duck, the second is for where he ducks to, and after the third he has gone.', 'You walk towards him, whirling it. Nobody likes to stay where he is for that.'],
        big: ['~You put one on the stone in front of his nose. It bursts, and he goes, blind, with his hands over his face, and you have all that bank.', '~You do not let him put his head up. By the time that he dares to you have come forty paces.'],
        lost: ['You stand up to get your arm round. It is a fine, tall way to stand, and he takes advantage of it.', 'You go in closer so as to be sure of him. So can he be, of you.'],
      },
      guard: {
        won: ['~You let him wonder where you are. Then you tell him, just once, on the knee.', '~You lie there with one in the pouch until he shifts. He shifts back again, a good deal further.'],
        big: ['You have been saving a lead one. It hums as it goes. He hears it all the way, and goes off bent in two.', '~You wait till he leans out to look. It is a long shot, and you will lie about it less than you might have to.'],
        lost: ['You keep down. You cannot sling lying down, and he has worked that out.', 'You wait for him to show himself, and it is his stone that shows itself first.'],
      },
      feint: {
        won: ['You whirl an empty sling. He goes flat, and you run up a dozen paces while he is listening for it.', '~You send one into the bushes on his left. He moves right, out of the best cover that he had.'],
        big: ['You drop one behind him, and another. He thinks that you have got round there, and comes out on your side, running, and has to run a good deal further.'],
        lost: ['You whirl it empty, to keep him down. He counts, and nothing comes, and up he gets.', 'You send one wide to make him look. He does not look. He had seen where it came from.'],
      },
    },
    horse: {
      press: { won: ['You bring the horse round on top of him. He lets go of whatever he had in mind, and gets out from under.', '~You put the horse at his hiding place, and it hops over. He comes out on the far side as a rabbit does.', 'You ride at him. A man on foot can be as brave as he likes, but his legs make their own arrangements.'], big: ['You ride him out of his place, and out of the next one, slapping at him with the flat.', 'You go through the whole lot of them at a canter, and turn, and come back. There are not so many to come back through.'], lost: ['You ride at him over ground that you had not looked at. The horse finds the hole, and he finds you.', 'You are a great deal bigger than he is, up there. It is just what he needed.'] },
      guard: { won: ['You keep him on your shield side, and the horse at a walk. When he is tired of it you push him off.', 'You stay down behind its neck, and go forward slowly, and he would much rather that you galloped. He does not stay for it.', '~You keep the horse moving, this way and that, out of his range, until he has thrown away all that he had. Then you come back.', '~You sit out of reach, and wait. Sooner or later he has to cross the open, and he does it at a run, with you behind him.'], big: ['You let them come right out after you, a little further, and a little further. They look round for somewhere to hide, and it is you that they see.', 'You hold her in until he has loosed, and then let her go. He has the next one only half way to the string.'], lost: ['You stand off, and turn the horse to keep it quiet. He has been waiting for the turn.', 'You rein in to see where he has got to. A horse that is standing still is as good as a barn.'] },
      feint: { won: ['You pull its head round as if to go. He believes it for just as long as it takes to get a horse up to a canter.', '~You gallop off, and he gets up to jeer. You had not gone far.', 'You ride across him, not at him. He swings round to follow, and his friend is in the way of his arm.'], big: ['You take the horse off behind the rise and come back over another bit of it. He and all of his friends are looking the wrong way.', 'You run from them. They chase a horse, on foot, whooping, for quite two hundred paces. Then it turns round.'], lost: ['You swerve, and he had aimed at the swerve.', 'You ride off, to draw him. He throws as you go, and it catches you up.'] },
    },
  },
  single: {
    drill: {
      press: { won: ['@Shield, point, shield. It is not much to look at. His side has gone quiet, trying to see what you did.'], big: ['You go at him as you would at the post: left, right, under, over. The post had been better at it. He goes back two paces, and then looks behind him.'], lost: ['You go through it all as you learned it, and he sees the end of it coming, as one does with a song.'] },
      guard: { won: ['You stand behind your shield and let him walk round it. He has been round twice. When he is starting the third you step on his foot.'], big: ['@^You keep the big shield between you, and he beats upon it, and his people beat time. You open it, once, like a shutter. They leave off beating.'], lost: ['You stand as if there were a man on either side of you. He goes round to where the man ought to be.'] },
      feint: { won: ['@You make as if to stab, and drop the rim on his toes. Both the armies say "Oh."'], big: ['You let your shield go altogether. He stares at it, and you have crossed the ground and have him by the harness before it has finished falling.'], lost: ['@You draw back for a great blow, such as they like in the arena. He is not in the arena, and hits you in the middle of it.'] },
    },
    spear: {
      press: { won: ['You have a yard more than he has, and you make him pay for every foot of it.', 'You jab, and jab. He cannot reach you, and he cannot stay there. He tries each of them in turn.'], big: ['@You take him round the field on the end of it, as one takes a bear.', 'The point is at his throat, and then it is at his throat again. He has gone back further than he knows.'], lost: ['You thrust, and he beats it down and puts his foot on the shaft. You are both looking at it. He stops looking first.', 'You lunge, a long one, and it leaves you a long way out.'] },
      guard: { won: ['You hold the point quite still, a hand\'s breadth from his chest. He moves to the left, and so does it. In the end he moves back.', 'You keep him off. He calls you something, for that, and you let him come near enough to say it again.'], big: ['You let him think that he has got past it. Then you shorten your grip, and he has walked into the bottom of a sack.', '^You keep him out there until he is mad with it. He knocks it aside and runs in, and it has come back before he has arrived.'], lost: ['You keep him at the end of the spear, and he takes hold of the end of the spear.', 'You hold it out straight, for so long that your arm begins to shake. He had been watching for that.'] },
      feint: { won: ['You look at his foot, and thrust at it, and lift. He has dropped his shield to save his toes, and you go in over it.', 'You let the point droop. He steps in over it, and up it comes.'], big: ['You whirl the spear about your head, which is pure nonsense, and he goes back from it. Then you reverse it and put him back again with the butt.', 'Point, butt, point. He covers the first two. He has run clean out of shield.'], lost: ['You let the point droop, and he treads on it.', 'You whirl it round, for the look of the thing. It is a slow look.'] },
    },
    knife: {
      guard: { won: ['^You stay just out of his reach and let him swing. Each time that he has swung there is a bare arm going by.'], big: ['^You let him swing once too often, and you are in under it. He cannot get you off again. He goes back and back, as if there were a wasp in his shirt.'], lost: ['You stay just out of his reach. He has more reach than he had been showing.'] },
    },
  },
  mounted: {
    horse: {
      press: { won: ['You and the horse have thought of it together. You lean, and it leans, and he is shouldered out of his place.', 'You bring the long sword down from as high as you can get it. His shield keeps it off, and his horse goes back under the two of them.'], big: ['You hit him stride for stride, just as his horse had its feet together. They go off sideways like a pair of drunks.', 'You ride through, cut, and are round again. He has not finished with the first, and here you are with the second.'], lost: ['You cut at him as you pass, and miss, and a miss on a horse takes an age to be over. He has all of your back.', 'You ride in on his bridle hand, as one should. He uses the other.'] },
      guard: { won: ['You keep the horse dancing. He cannot get a straight run at you from anywhere, and you edge him, a little at a time, off his own ground.', '^You take it on the shield and let the horse give, so that there is nothing there to hit. When he has gone by he is on the wrong side of you.'], big: ['^You pull up dead. It is the thing that the horse does best. He goes by with his sword in the air, and you have only to follow him.', 'You let him come round, and round, and each time the ring is smaller. Then you turn in, and he is the one in the middle.'], lost: ['You keep the horse turning, and turn it once into the sun.', 'You check, and he has checked, and his starts quicker.'] },
      feint: { won: ['You touch the horse with the left heel and lean to the right. He goes with the horse. You go with the sword.', 'You let the reins drop on its neck, as if you had lost them. He comes to pick you up, and you have your knees.'], big: ['You ride straight for him, and a length away you are not. It cost you three summers and a collar-bone to learn that. He is still turning round when you are behind him.', 'You fly from him, with your cloak out. He follows the cloak. He has gone well past when he finds that there is nobody in it.'], lost: ['You do the turn that the good riders do. He is one of them.', 'You swerve at the last moment. He had been counting on there being a last moment.'] },
    },
    spear: {
      press: { won: ['You let the spear lie along the horse\'s neck and ride behind it. He thinks it over, and pulls out of the way.'], big: ['You take him on the shield with the whole horse behind the point. He goes back over its tail, and hangs on there.'], lost: ['You ride at him with the point down. He knocks it up, and goes in under it as one goes in under a branch.'] },
      guard: { won: ['You keep the spear out sideways like a gate, and his horse will not have it.'], big: ['You hold the point where his horse can see it. It stands up on end. He has his arms round its neck, and is carried off, a long way.'], lost: ['You keep him off with the spear on the one side. He comes round by the tail.'] },
      feint: { won: ['You aim at the man, and at the last moment at the horse, and it does not wait to be told.'], big: ['You throw up your arm to cast, and he goes down flat, and cannot see. You ride him off by his own bridle.'], lost: ['You throw up your arm to cast, and your horse, who knows nothing about it, stops.'] },
    },
  },
};

/** Each style's own move, once a fight, in any kind of fight. */
export const SPECIAL: Record<Style, Ways> = {
  drill: {
    won: ['You do it all in one: step, shield, under, and up. You have done it so often that you are thinking about something else. He goes back.', 'There is a blow that they teach you last, with the shield flat and the whole leg behind it. He has never been taught it. He gives ground to it with his eyes wide open.', 'Rim, boss, point, and he stops the first two, which is more than most people do.', 'You shut the shield on his blade and turn. He can keep his sword or keep his place.'],
    big: ['Shield, shield, and the point comes from behind it, from low down. He sees it, and it does him no good. He is two paces back and still going.', 'You put your shoulder in the shield, and your whole weight into your shoulder, and you run. He is carried in front of it like a leaf on a wall.', 'You have waited for the whole fight to do that. It goes as it does on the good days, when the post seems to lean in and help. He is a long way back when he stops.', 'Everything that they ever shouted at you comes out of your arm at once. He goes down on his hands and scrambles for it.', 'Rim under the chin, boss in the chest, foot behind the heel. An old sweat showed you that, and made you swear never to do it on parade.'],
    lost: ['You give it all you have, and he gives you room. You go by with it. He cuts you as you are trying to stop.', 'You put the whole of yourself behind the shield, and the shield goes one way and he goes the other.', 'It is the best blow you know. He has seen it. They must all have seen it by now.'],
  },
  spear: {
    won: ['You let the shaft run through your hand, out to the last inch of it. He had been standing quite safely, he thought. He goes back to somewhere safer.', 'You thrust with both hands and your hips. It goes through what he had in front of him, and lets in the air, and he steps away from it.', 'You take it short, and go in beside the point instead of behind it. He does not know which of you to keep off.'],
    big: ['You let the whole length go, from the back foot, and it takes him high and turns him round. He is running before he knows which way he is facing.', 'You hit him with the point, and while he is thinking about that you hit him with the other end. He measures two paces on his back.', 'You pin what he was holding to the nearest thing that will take a nail. He leaves it there. He leaves altogether.'],
    lost: ['You let it run out to the full length of your arm. He moves his head, and you are all arm, and no feet.', 'You put everything behind the point, and the point goes into something that will not give it back. He does not wait for you to finish pulling.', 'The shaft breaks. You hear it, and so does he.'],
  },
  knife: {
    won: ['You go in under, where a man is mostly string, and cut some of it. He backs off, holding himself together.', 'You take the blade by the wrong end and throw it. It is a trick for cook-shops, and it has him hopping back with his hand to his neck; and you have it out of the ground again before he is back.', 'You take hold of his weapon hand with your teeth. He had been ready for most things.'],
    big: ['Left hand, right hand, knee. You are behind him, and then in front of him again. He goes from one to the other, and at each of them he leaves a bit of ground.', 'You climb him. There is no other word for it. He goes reeling back, trying to get you off, with you attending to him the whole way.', 'You let him see one knife, and give him the other. He goes back two paces, and looks at the place in astonishment.'],
    lost: ['You go in under, and his knee is there already.', 'You throw it, and it goes by him, turning over and over. It is a pretty thing to watch. He does not watch it.', 'You get inside his arm, just where you want to be, and he shuts it on you.'],
  },
  sling: {
    won: ['You put a lead bullet in the pouch and let him have it from much nearer than one should. He goes back with both hands over the place.', 'You have one with a word scratched on it, which cannot be repeated. He gets it in the ribs, and gives up his place to go and read it.', 'You load two, one behind the other. He dodges the first.'],
    big: ['You let go at ten paces. There is a crack like a plate, and he is not where he was. He is a good way behind it, on his knees.', 'One turn, no more, and off the thumb. It takes the helmet off his head, and he goes after it, and keeps on going.', 'You have carried that one since the spring, because it was so round. It was worth carrying. He goes back as if a horse had kicked him.'],
    lost: ['You need room for it, and an arm\'s length of time. He gives you neither.', 'You let go a hair too late, and it goes into the ground between you. He steps over it.', 'The thong breaks. It goes off behind you somewhere, and you hear one of your own side complaining.'],
  },
  horse: {
    won: ['You use the long sword as it was made to be used, from right back behind your shoulder. He stops it, and goes back a pace with the stopping.', 'You cut down on the one side, and it is up again and coming down on the other. He can only keep his arms over his head and give way.', 'You lean out after him, much further than he had thought that anybody could, and the last hand\'s breadth of the blade has him.'],
    big: ['You swing with the whole of your back. It would have done for a tree. He has got something in the way, and it carries him two paces along with it.', 'You cut, and cut back. He has lost his shield, or half of it, and he has gone to look for some friends.', 'You let the weight of the thing take it round once, and then again, faster. There is a large empty space all round you, and he is on the other side of it.'],
    lost: ['It is a long sword, and it has a long way to go. He is inside it before it has got there.', 'You swing, and meet nothing, and it pulls you half round after it. He takes the half that is left.', 'You bring it down with all your strength, and it turns in your hand, and lands flat.'],
  },
};

/** A blow that somebody else took for him (the state line names the man). */
export const SAVED: string[] = [
  'You are open, and you know it, and so does he. Then there is somebody else\'s shield in the way.',
  'You have seen the blade, and there is nothing to be done about it. You wait for it, and it does not come. Somebody has got it instead.',
  'You are pulled back by the neck of your tunic, and a man goes past you into the place where you had been.',
  'Your foot slides, and your guard goes with it. There is a shoulder in front of you, all at once, and a grunt that was going to be yours.',
  'He has you. Then somebody says, "Not that one," and there is a thump.',
  'You are down on one knee with your mouth open. When you look up there is a pair of legs on either side of your head, and they are on your side.',
  'You never see who it is, until after. There is an arm across you, and the blow lands on it.',
  'You miss your step. It is the sort of thing that one pays for. Somebody has paid.',
];

type Ex = Extract<Told, { e: 'ex' }>;
/** What may be told. A line may be marked with what it needs to be true: `@` people watching, so a single
 *  combat that began as one; `^` that he comes at you, so not when he guards; `~` that he hangs back, so not
 *  when he presses. */
const told = (list: readonly string[], watched: boolean, his?: Basic) => list
  .filter((x) => { const m = /^[@^~]*/.exec(x)![0]; return (watched || !m.includes('@')) && !(his === 'guard' && m.includes('^')) && !(his === 'press' && m.includes('~')); })
  .map((x) => x.replace(/^[@^~]+/, ''));
/** All that may be told of an exchange from his side. */
export const hisPool = (kind: Kind, move: Basic, watched: boolean) => told(THEIRS[kind][move], watched);
/** All that may be told of an exchange from your side. A man on a horse in a skirmish has his own words
 *  only, for the rest of them run and lie down. */
export function minePool(kind: Kind, style: Style, move: Move, r: Result, watched: boolean, his?: Basic): string[] {
  const own = MINE[kind]?.[style]?.[move]?.[r] ?? [];
  if (move === 'special') return [...own, ...SPECIAL[style][r]];
  return told(kind === 'skirmish' && style === 'horse' ? own : [...own, ...ANY[kind][move][r]], watched, his);
}
const resultOf = (t: Ex): Result => (t.won ? (t.big ? 'big' : 'won') : 'lost');
/** Every exchange of this fight and the ones before it that went the same way, oldest first, each with whether
 *  anybody was watching. */
function alike(s: Run, at: number, same: (x: Ex) => boolean) {
  const out: { x: Ex; watched: boolean }[] = [];
  let watched = false;
  for (const x of s.told.slice(0, at + 1)) { if (x.e === 'fight') watched = x.kind === 'single'; else if (x.e === 'ex' && same(x)) out.push({ x, watched }); }
  return out;
}
/** Told in turn: of the lines that are true here, the one told least, and of those the one told longest ago.
 *  (`nth` is enough where the list is always the same one; these change with his move and who is watching.) */
function inTurn(s: Run | undefined, at: number, key: string, t: Ex, same: (x: Ex) => boolean, pool: (x: Ex, watched: boolean) => string[]): string {
  if (!s || at < 0) return pool(t, t.kind === 'single')[0]!;
  const times = new Map<string, number>(), last = new Map<string, number>();
  let line = '';
  alike(s, at, same).forEach(({ x, watched }, i) => {
    const list = pool(x, watched), start = nth(s, `ex:${key}`, 0, list);
    const order = [...list.slice(list.indexOf(start)), ...list.slice(0, list.indexOf(start))];
    line = order.reduce((a, b) => {
      const d = (times.get(b) ?? 0) - (times.get(a) ?? 0) || (last.get(b) ?? -1) - (last.get(a) ?? -1);
      return d < 0 ? b : a;
    });
    times.set(line, (times.get(line) ?? 0) + 1); last.set(line, i);
  });
  return line;
}
/** The image for one exchange. The same exchange always reads the same, and no stream is drawn. */
export function fragment(t: Ex, s?: Run): string {
  const { kind, style } = t;
  if (!kind || !style) return '';
  const at = s ? s.told.indexOf(t) : -1, r = resultOf(t);
  const his = inTurn(s, at, `his:${kind}:${t.theirs}`, t, (x) => x.kind === kind && x.theirs === t.theirs, (_, w) => hisPool(kind, t.theirs, w));
  const mine = t.saved !== null
    ? inTurn(s, at, 'saved', t, (x) => x.saved !== null, () => SAVED)
    : inTurn(s, at, `${kind}:${t.mine}:${r}`, t, (x) => x.saved === null && x.kind === kind && x.mine === t.mine && resultOf(x) === r, (x, w) => minePool(kind, x.style!, t.mine, r, w, x.theirs));
  return `${his} ${mine}`;
}
