// The section's first scenes, 44-46 (FRAME-section, approved 2026-12-17: "Approved"; the rules are
// data.ts SECTION_MOMENTS, rules 13): two a man, at the season's end. Kaeso the friend: his letter
// home (44), his dice debt (45). Varro the rival: the centurion's runner (44), asleep on the
// rampart (46). Celer the veteran: the knife for your winter evenings (45), his knee (46). A dead
// man's scene is skipped, so each names its own man freely; any other man it names may be dead,
// and is left unnamed ("the veterans", "a man of the century").
//
// The read-backs (`{back}`, beats.ts fillMen): the dice debt opens differently if you wrote
// Kaeso's mother the truth; the rampart, if you exposed Varro to the centurion. Each outcome
// agrees with its effects; the effect sentence after it is the rules' own (beats.ts seasonFxWords).
//
// Distance from the novels (FRAME-section 5): Celer is a ranker who never outranks the hero; he
// teaches once, for a price, and can be refused; in 46 he is the one who needs help.
//
// History (docs/HISTORY.md, unchecked, from memory): a sentry asleep at his post was beaten to
// death by his own comrades in Polybius's day (6.37), and the rounds of the watch are his
// (6.35-36); exemption from fatigues bought from centurions is in Tacitus (Annals 1.17, Histories
// 1.46); pay docked for food, boots and kit is from a papyrus of AD 81. Where the Fourteenth
// wintered in 44-46 is not known: the scenes say "the fort" and name no place.

import type { CrossingWords } from './crossing';

export const SECTION_WORDS: Record<string, CrossingWords> = {
  // K1, 44: Kaeso cannot write, and his mother is to hear that he is well
  letter: { title: 'A letter home', text: `The fort is half built when the rain comes, and after that it is a fort made of mud. The section has a barrack room with a roof that mostly keeps the weather out, eight men to a room meant for eight smaller men, and a hearth that smokes. It is the first roof you have slept under since the Rhine.

Kaeso waits until the others are asleep. He sits down on the end of your bunk with a wax tablet he has bought off a clerk and holds it out to you, not quite looking at you.

"You can write," he says. "I've seen you."

He cannot. He never had to: on his father's land you did not write things down, you remembered them, and if you forgot, your father remembered for you. But a man from his village is going home on the supply ships, a time-served man from another cohort, and he will carry a letter if there is a letter to carry.

"Tell her I'm well," Kaeso says. "Tell her the food is good and the centurion is fair and I've been in a battle and come out of it. Tell her I'll send money."

He is not well. The cut he took on his side in the summer has not closed. You have seen him change the dressing when he thinks nobody is watching, and you have smelt it, and so has everyone in the room. He moves like an old man in the mornings until he has warmed up. The surgeon has seen it twice and said it will close. It has not closed.

He holds the tablet out, and waits.`, answers: {
    says: { label: 'Write it the way he says it.',
      clean: 'You write it all down, and you make it sound like him: the food, the centurion, the battle, the money. You read it back to him twice, and the second time he mouths the words along with you as if he is learning them. He takes the tablet back with both hands. "She\'ll have it read in the square," he says. "Everybody will hear it." He sleeps better that night than he has in weeks.',
      price: 'You write it the way he says it, and it comes out stiff, the way letters do when the man who wrote them was thinking about spelling. He listens to it read back and nods. "That\'s it," he says, though you both know it isn\'t quite. He takes it anyway.',
      wrong: 'You get it down, but your letters go wrong in the cold and the clerk who copies it onto the leaf for the ships cannot read half of them. He makes up the rest. Kaeso never knows what his mother was sent, and he never asks. He thanks you all the same, because you tried.' },
    truth: { label: 'Write the truth, gently: that he is wounded, and mending.',
      clean: 'You tell him first what you are going to write, and he goes very still. Then you write it so that it can be read out in a square: a wound in the summer, the surgeon\'s care, a man mending slowly among friends, and the money still coming. When you read it back he is quiet for a long time. "That\'s better," he says at last. "If it doesn\'t close, she\'d want to have known." He has never said that much to you about anything.',
      price: 'You tell him what you mean to write, and he lets you, but he does not like it. You find the words in the end, and they are true and they are not cruel, and he takes the tablet without looking at you. In the morning he is himself again. He does not mention it.',
      wrong: 'You try. But the words come out harder than you meant, and when you read them back he hears his own death in them. He takes the tablet off you and scrapes it flat with his thumbnail, all of it, and goes and sits by the hearth with his back to the room. He has another man write the letter, the next day, the way he said it.' },
    clerk: { label: 'Send him to the cohort\'s clerk, who writes letters for a few coins.',
      clean: 'You tell him the clerk does it properly, on proper leaves, and gives him the coins for it. The clerk writes what he is paid to write, which is what Kaeso tells him. It goes on the ships. Kaeso thanks you, and means it, and there is something a little further away in it.',
      price: 'You tell him the clerk does it properly, on proper leaves, and gives him the coins for it. The clerk writes what he is paid to write, which is what Kaeso tells him. It goes on the ships. Kaeso thanks you, and means it, and there is something a little further away in it.',
      wrong: 'You tell him the clerk does it properly, on proper leaves, and gives him the coins for it. The clerk writes what he is paid to write, which is what Kaeso tells him. It goes on the ships. Kaeso thanks you, and means it, and there is something a little further away in it.' },
  } },
  // V1, 44: the centurion's runner for the winter, and Varro making sure your mistakes are seen
  runner: { title: 'The centurion\'s runner', text: `The centurion wants a runner for the winter: one man to carry his tablets to the tribunes' houses and the granary and the other centuries, stand outside his door, and know where he is. The runner is excused fatigues. No ditches, no latrines, no firewood parties in the rain. Men have paid good money for less.

It is between you and Varro. Everyone knows it. The centurion has watched both of you since the river, and he has not said which way he leans.

Varro has been helping him decide. You did not see it at first. A strap you were sure you had buckled, found loose at inspection. A word at the right moment about who was last back from the woodcutting, when you had been sent the long way round by a man who would not say who had told him to send you. Varro has never said a word against you to your face. He does not have to. He stands near the centurion at the right times and lets your mistakes be seen, and when they are not there to be seen he helps them along.

Tomorrow the centurion has the section out on the drill ground. He will choose after that.

Varro passes you on the way out of the barrack that night. He does not say anything. He smiles, a little, like a man who already knows how the dice will fall because he weighted them himself.

One of the veterans, mending something by the hearth, watches him go. "There's three ways to win a thing like that," he says. "Be better. Let it go. Or make the other man lose it." He goes back to his stitching. "Two of those make friends."`, answers: {
    beat: { label: 'Beat him on the drill ground, fair, where the centurion can see.',
      clean: 'You do everything on the drill ground that day better than you have ever done it: the throw, the shield work, the forms, the run in full kit at the end. Varro is good. You are better, and on that day you are much better, and everyone sees it, the centurion first of all. You are his runner by evening. Varro congratulates you in front of the section, and does not mean a word of it.',
      price: 'You beat him, by a little, on a day when you are both too careful. The centurion chooses you without seeming to care much either way. Varro says nothing at all, which is worse than anything he could say.',
      wrong: 'You try too hard. You throw early, you go wide on the turn, and on the run at the end you are passed by Varro and by two other men besides. The centurion takes Varro. The section watched you lose it, and they will remember that longer than they remember who won.' },
    yield: { label: 'Let him have it, and keep the winter\'s goodwill of the section.',
      clean: 'You go through the drill on the day well enough, and no better. Varro gets the job. That night you take his turn on the firewood party without being asked, and the section notices, and so does he. He looks at you across the hearth as if he cannot work out what you are playing at. You are not playing at anything. In the spring he lends you his good whetstone without being asked.',
      price: 'You let it go. Varro gets the job and is pleased with himself all winter. The section thinks well of you for not making a fight of it, mostly. One or two of them think you were afraid of losing.',
      wrong: 'You let it go, and Varro takes it as his due. He thinks you could not win and did not dare try, and he tells the others so, kindly, as if he were sorry for you.' },
    expose: { label: 'Tell the centurion what Varro has been doing, and show him.',
      clean: 'You go to the centurion with the strap and the man who sent you the long way round, and you say it plainly, without heat. He hears you out. Then he has the man brought in and asks him a question, and the man looks at the floor and answers it. The centurion gives you the runner\'s job, and gives Varro a month of latrines. He also looks at you for a long time before he dismisses you, and you know he will remember that you are a man who keeps account.',
      price: 'You tell the centurion. He listens, and asks the man who sent you the long way round, who will not say. In the end he gives you the job, because he has to give it to somebody. Varro knows exactly what you did. So does everybody else.',
      wrong: 'You tell the centurion, and you cannot prove a word of it. The strap could have been anybody\'s. The man who sent you round says he made a mistake. The centurion gives the job to Varro, and tells you that a soldier who cannot find his own faults finds other men\'s. The section hears every word of it, through the wall.' },
  } },
  // C1, 45: Celer offers to teach the knife, for your winter evenings
  knife: { title: 'Celer\'s offer', text: `The second winter is colder than the first, and longer. The fort has walls now and a gate that shuts, and the section has stopped jumping at night noises. That is when men get killed, says Celer.

He finds you at the woodpile one evening and stands there watching you split logs, which nobody does for fun.

"The drill ground," he says, "teaches you to fight in a line. Shield up, point in, step, step. It is the best way there is to fight, when there's a line. When there isn't one" — he shrugs — "the drill ground has nothing to say."

He has a knife on his belt. Every man does. His is a short, ugly thing, broad in the blade, and the handle has been replaced so many times that none of the original is left.

"The Rhine," he says, "is all trees. You go in after them, and the line lasts as long as the first fallen trunk. After that it's you and him in the brambles, and what's in your hand. I learned it there. Most of the men who taught me are still there." He looks at the logs, not at you. "I'll show you. It takes a winter. Every evening, out behind the granary, in the cold, until you can do it without thinking. Your evenings are mine until the spring."

It is a generous offer, from a man who does not make many. It is also every evening until the spring, out behind the granary, in the cold.`, answers: {
    learn: { label: 'Take it: every evening, behind the granary, until the spring.',
      clean: 'He is a hard teacher, and you have bruises in places you did not know you had places. But by the end of the winter you know how to step inside a long blade, where the gap is under a man\'s arm, and how to finish a thing quickly when there is no line to finish it for you. Celer never says you are good. On the last evening he says, "That\'ll do," and from him it is a decoration.',
      price: 'You go most evenings. Some nights the cold wins, or a fatigue runs late, and he waits behind the granary and you do not come. You learn some of it. He teaches you what you turn up for, and does not mention the rest.',
      wrong: 'You go, and you try, and it does not take. Your hands want the line, the shield and the point, and they will not unlearn it in a winter. By midwinter you are both tired of it. He stops waiting for you, and you stop going, and neither of you says anything.' },
    rhine: { label: 'Ask him instead to tell you about the Rhine.',
      clean: 'He looks at you a long time, as if deciding whether it was the question you meant to ask. Then he sits on the woodpile and tells you. Not the battles: the winter in the forest, the bridge that was not there when they came back to it, the patrol that came home half. The names of the men who did not. He talks until it is dark and then stops in the middle of a sentence and goes inside. He never talks about it again, but he knows you listened.',
      price: 'He tells you a little: the trees, the cold, the way the Germans waited. He does not tell you the names. You can see there is more, and that he will not tell it tonight, or perhaps to anyone.',
      wrong: 'He looks at you as if you had asked him to show you a wound. "It was a river," he says. "With trees." And he goes inside.' },
    decline: { label: 'Thank him, and say no.',
      clean: 'You thank him and tell him you will keep your evenings. He nods as if it were the answer he expected, and goes to find somebody else to stand behind the granary in the cold. Nobody else takes him up on it either.',
      price: 'You thank him and tell him you will keep your evenings. He nods as if it were the answer he expected, and goes to find somebody else to stand behind the granary in the cold. Nobody else takes him up on it either.',
      wrong: 'You thank him and tell him you will keep your evenings. He nods as if it were the answer he expected, and goes to find somebody else to stand behind the granary in the cold. Nobody else takes him up on it either.' },
  } },
  // K2, 45: Kaeso's dice debt, and the men coming to collect it (reads the letter)
  dice: { title: 'Kaeso\'s debt', text: `There is a game in the bathhouse every evening, in the warm room, where the officers do not go: dice, and knucklebones, and once a cockfight that ended in a stabbing. Kaeso has been going since the first frosts. You knew he was losing. You did not know how much.

{back}

It is most of what was left of his pay after the stoppages: the boots, the food, the burial club, the new cloak. He owes it to a man in the fourth century called Tertius, a big, slow, smiling man with friends in every century of the cohort, who has never yet had to wait for his money. Kaeso has asked for time. Tertius gave him until tomorrow, and smiled.

"He'll come after evening meal," Kaeso says. "Him and three of his. They'll do it behind the bathhouse where the officers can say they didn't see." He tries to laugh, and doesn't manage it. "I'll live. They don't kill you over money. They just make sure you remember."

The cut on his side has closed at last, but it is new and pink and not strong. You know what three men will do to it.

You have some money of your own put by. Not much. Enough, just.`, answers: {
    pay: { label: 'Pay it for him, and tell him he can pay you back in the spring.',
      clean: 'You go and find Tertius yourself and count it into his hand. He looks at you, and at the money, and smiles, and says Kaeso is lucky in his friends. Kaeso does not know what to say, so he says nothing, which is right. He pays you back in the spring, every coin, and stays out of the warm room for a year.',
      price: 'You pay it. Kaeso thanks you more than once, and every time he does, it is a little harder for him to say. He means to pay you back. He pays some of it.',
      wrong: 'You pay it, and Tertius takes it, and Kaeso is back in the warm room within the month. But that is his to do. He will remember that you paid.' },
    stand: { label: 'Stand beside him behind the bathhouse when they come.',
      clean: 'They come after evening meal, four of them, and find two. Tertius stops when he sees you. You do not say anything; you just stand where you can be seen, beside Kaeso, with your hands loose. It does not come to much. A shove, a swing, a man on the ground who is not either of you. Tertius takes some of what Kaeso has and calls it square, and walks off laughing. The cohort hears that Kaeso has a friend.',
      price: 'It comes to fists, as it was always going to. You put one of them down and take a beating from the other two, and Kaeso goes down holding his side but gets up again. In the end Tertius calls it off. Nobody in the section asks why you are both limping. Everybody knows.',
      wrong: 'There are five of them, not four, and they are better at this than you are. You go down early and stay down, and Kaeso goes down on top of you trying to cover you. The surgeon stitches you both. Tertius gets his money anyway, from Kaeso\'s next pay. But Kaeso sits by your bunk all that night, and you both know why.' },
    leave: { label: 'Tell him it is his debt, and let him take what comes.',
      clean: 'You tell him it is his debt. He knows. He goes behind the bathhouse after evening meal on his own, and comes back an hour later with a split lip and his side bleeding again through the dressing. He does not look at you. He does not have to.',
      price: 'You tell him it is his debt. He knows. He goes behind the bathhouse after evening meal on his own, and comes back an hour later with a split lip and his side bleeding again through the dressing. He does not look at you. He does not have to.',
      wrong: 'You tell him it is his debt. He knows. He goes behind the bathhouse after evening meal on his own, and comes back an hour later with a split lip and his side bleeding again through the dressing. He does not look at you. He does not have to.' },
  } },
  // V2, 46: Varro asleep on the rampart, on a night of alarms, and you see him first (reads the runner)
  rampart: { title: 'Asleep on the rampart', text: `The Britons have been at the fort all autumn: not an attack, nothing an officer would put in a letter, just men in the dark. A sentry with a sling stone in his face. A gate guard found with his throat cut and his spear gone. Fires in the woods that are not there when the patrols go out.

So the watch is doubled, and every man takes his turn on the rampart, and the rounds come by in the night with the tablet, and the man who does not give the word is in trouble so deep there is no bottom to it. In the old days, the veterans say, the century would have beaten him to death with their own sticks. They still might.

It is the third watch and black as the inside of a helmet. You are walking the rampart to your post when you nearly step on him.

Varro. Sitting with his back against the palisade and his spear across his knees and his chin on his chest, breathing slow. Asleep.

Out in the dark beyond the ditch, something moves in the long grass, and stops.

{back}

You can hear the rounds at the far end of the rampart: the officer of the watch, a lamp, two men with him. They are coming this way. They are not coming fast. You have a little time. Not much.`, answers: {
    wake: { label: 'Wake him, quietly, and say nothing about it, ever.',
      clean: 'You get down beside him and put your hand over his mouth before you shake him, so that he cannot cry out. His eyes open on yours. He understands at once; you see him understand. He is on his feet with his spear up when the lamp comes round the corner, and he gives the word in a clear voice. You walk on to your post. Neither of you says anything, then or ever. But the next morning he gives you the best place at the hearth, and keeps giving it.',
      price: 'You shake him awake, and he comes up fast and confused and too loud, and for a moment you think the rounds have heard. They have not, or decide they have not. He is on his feet when the lamp comes. He looks at you afterwards as if he cannot decide whether he owes you or hates you for seeing it. Probably both.',
      wrong: 'You wake him, but he comes up swinging, and the noise brings the lamp at a run. The officer of the watch finds two men on the rampart scuffling in the dark, one of them away from his post. He writes down both your names. Varro gets away with it. You do not, quite. Varro knows what you did, though.' },
    report: { label: 'Go to the officer of the rounds and report him.',
      clean: 'You walk to the lamp and say it. The officer comes, and finds Varro as you found him, and the rest happens the way it does. They do not beat him to death. The centurion has him flogged in front of the century, and he stands it without a sound, and takes it out of you for the rest of his life. The tribune hears that a man of the Fourteenth did his duty. The section does not speak to you for a week.',
      price: 'You walk to the lamp and say it. The officer comes, and finds Varro as you found him, and the rest happens the way it does. They do not beat him to death. The centurion has him flogged in front of the century, and he stands it without a sound, and takes it out of you for the rest of his life. The tribune hears that a man of the Fourteenth did his duty. The section does not speak to you for a week.',
      wrong: 'You walk to the lamp and say it. The officer comes, and finds Varro as you found him, and the rest happens the way it does. They do not beat him to death. The centurion has him flogged in front of the century, and he stands it without a sound, and takes it out of you for the rest of his life. The tribune hears that a man of the Fourteenth did his duty. The section does not speak to you for a week.' },
    rounds: { label: 'Walk on to your post, and leave him to the rounds.',
      clean: 'You walk on. Behind you, a little later, you hear the rounds stop where he was, and a voice, and another. Nothing more. In the morning Varro is at the hearth as usual, a little grey, saying nothing. Whether he woke in time or the officer looked the other way, you never find out. He never knows that you saw.',
      price: 'You walk on. Behind you, a little later, you hear the rounds stop where he was, and a voice, and another. Nothing more. In the morning Varro is at the hearth as usual, a little grey, saying nothing. Whether he woke in time or the officer looked the other way, you never find out. He never knows that you saw.',
      wrong: 'You walk on. Behind you, a little later, you hear the rounds stop where he was, and a voice, and another. Nothing more. In the morning Varro is at the hearth as usual, a little grey, saying nothing. Whether he woke in time or the officer looked the other way, you never find out. He never knows that you saw.' },
  } },
  // C2, 46: Celer's knee is going, and he hides it on the march
  knee: { title: 'Celer\'s knee', text: `It is the left knee. You first noticed it in the spring. By the autumn you cannot stop noticing it.

Celer does not limp. He is too old a soldier to limp where anybody can see. But he puts that foot down carefully, the way a man walks on ice, and on the downhill stretches he goes slower than the column and makes it up on the flat, so that he is never quite last. At the halts he sits down before anyone else and gets up after them. In the evening, by the fire, he rubs it when he thinks the light is bad enough.

Everybody gets something. Twenty years of marching with a pack on a pole does it to the knees, the hips, the back. Most men have a year or two of it before the end of their time, and most men hide it, because a man who cannot march is a man who gets sent to the baggage, or the hospital, or home with a discharge and a little money and nowhere to go. Celer has nowhere to go. You have heard him say so.

He catches you watching him at the halt. He holds your eye for a moment and then looks away, out over the country, as if there were something there worth seeing.

The legion marches for its winter quarters tomorrow. Twenty miles, the optio says, and hills.`, answers: {
    carry: { label: 'Carry some of his kit at the halts, quietly, so nobody notices.',
      clean: 'At the next halt you take the stakes and the cooking pot off his pole and onto yours while he is not looking, and when he looks, you look back at him until he looks away. You do it every halt after that. He marches easier with the weight off, and never says a word, and neither do you. The knee does not get better. But it does not get worse as fast.',
      price: 'You take some of his load when you can, and he lets you when he cannot stop you. It helps a little. The hills do the rest. By the winter he is slower than he was, and he knows that you know.',
      wrong: 'You take his load at the halts, and he takes it back, angrily, in front of the section, and marches on it all the harder to prove he can. By the time you reach winter quarters the knee has swollen like a fist. He keeps up. It costs him more than you can see.' },
    surgeon: { label: 'Tell the surgeon, before it gets worse.',
      clean: 'You find the surgeon at the halt and tell him what you have seen. He looks at the knee that evening, over Celer\'s objections, and binds it, and has him on the wagons for the hills. Celer is furious for a week. Then he finds he can sleep, and stops being furious, mostly. "You should have asked me first," he tells you. You both know what he would have said.',
      price: 'The surgeon looks at it and gives him a salve and a week on the wagons. Celer takes the salve and refuses the wagons, and does not speak to you for a month. He keeps marching. He keeps his place in the section. He does not quite forgive you for nearly losing it for him.',
      wrong: 'The surgeon looks at it and says the word Celer has been afraid of all year: discharge. It does not come to that. The centurion needs every veteran he has and says so. But Celer knows how near it came, and who brought the surgeon, and the knee, marched on in a temper all the way to winter quarters, is worse for it.' },
    silent: { label: 'Say nothing. It is his knee, and his business.',
      clean: 'You say nothing. It is his knee and his business, and he is a grown man who has been a soldier since before you could walk. He marches to winter quarters on it, and out again in the spring. By then he is a little slower in everything, and he knows it, and he knows you saw it, and you both leave it there.',
      price: 'You say nothing. It is his knee and his business, and he is a grown man who has been a soldier since before you could walk. He marches to winter quarters on it, and out again in the spring. By then he is a little slower in everything, and he knows it, and he knows you saw it, and you both leave it there.',
      wrong: 'You say nothing. It is his knee and his business, and he is a grown man who has been a soldier since before you could walk. He marches to winter quarters on it, and out again in the spring. By then he is a little slower in everything, and he knows it, and he knows you saw it, and you both leave it there.' },
  } },
};

/** The read-backs (`{back}` in a scene's text): what the earlier scene left behind, by its answer
 *  (data.ts Moment `after`; the rules move the odds only on the one named there). */
export const SECTION_BACK: Record<string, { of: string; by: Record<string, string>; else: string }> = {
  dice: { of: 'letter', by: {
    truth: 'He tells you himself, the evening before they come, sitting on the end of your bunk the way he did with the tablet last winter. "You wrote her the truth," he says. "So I\'m telling you the truth." He has been carrying it for a week.',
  }, else: 'You find out the way everyone does: from somebody else, the night before they come, with the whole barrack listening. Kaeso does not meet your eye.' },
  rampart: { of: 'runner', by: {
    expose: 'You know, looking at him, what he will think when he wakes and sees who found him: that you will do to him again what you did in front of the centurion. Whatever you do now, he will be waiting for that.',
  }, else: 'He does not stir. Whatever he is dreaming, it is somewhere a long way from here.' },
};
