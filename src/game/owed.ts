// What people ask of him: a scene for each contact, each named man and the rival patron (the thread
// beats of rules 7; data.ts THREADS). Until 2026-12-31 every contact asked for the same nephew's place and
// every man had the same mother. Words only: what an answer does is the rules'.
//
// He is seldom where his friend is (of 600 bot careers, about nine askings in ten came from another
// province), so a contact asks by letter or by a messenger, and only Camulorix has words for both. A
// man of the section asks in person, at any season and in any province, so his scenes name no place.
//
// Invented: every person here but the emperors and generals. Leaned on, from memory and unchecked
// (docs/HISTORY.md): leave bought from centurions, stoppages of pay, a century's burial club, the first
// Roman to cross the Atlas (Paulinus, who wrote about it), soldiers forbidden to fight for show.

import type { Run } from './career/index';

/** One answer: the same however it fell, or by how it fell. A label, where the general one will not do. */
export type Answer = { label?: string } & ({ one: string } | { clean: string; price: string; wrong: string });
export interface OwedScene { title: string; text: string | ((c: { near: boolean; s: Run }) => string); answers: Record<string, Answer> }

// ---- the contacts -------------------------------------------------------------------------------------
/** The short name an effect uses: "Philon warmer towards you". */
export const CONTACT_SHORT: Record<string, string> = {
  britain: 'Camulorix', bosporus: 'Philon', germany: 'Liudger', armenia: 'Vahan', judaea: 'the merchant', rome: 'the freedman',
  corbulo: 'Corbulo\'s man', paulinus: 'Paulinus\'s man',
};

export const CONTACT_WANT: Record<string, OwedScene> = {
  britain: { title: 'The bridle', text: ({ near }) => `${near
    ? 'Camulorix is at the gate before it opens. He has the boy\'s cap in his hand, and he has not got the boy.\n\n"They have him in the guardhouse," he says. "He stole a bridle." He considers this. "He did not steal it. He had it."'
    : 'The letter is from Camulorix. It has been written down for him by a clerk who charges by the word, and it begins with four lines of insult, which he has paid for.\n\nThen it gets to the boy. They have him in the guardhouse. He stole a bridle. The next line says that he did not steal it, he had it.'}

It belongs to a decurion of horse. The decurion says that it was worth three hundred, and he is ready to take a hand instead. It was not worth forty. He will wait until the spring, because he is a reasonable man, and he has told everybody so.

You are the only Roman that Camulorix knows who has been laughed at by that boy and done nothing about it.`, answers: {
    pay: { label: 'Pay the decurion for his bridle.', one: 'The decurion counts it, and says that it was never about the money. The boy goes home with both his hands. Some time afterwards a hide comes for you, the best that you have ever seen, and there is no message with it. The boy has drawn a horse on the back.' },
    speak: { label: 'Write to the decurion\'s prefect, and use the patron\'s name.',
      clean: 'The prefect has heard of Volusenus. He sends for the decurion, and asks to see this bridle, and there is a silence while everybody looks at it. The boy is let out that night. In Rome somebody mentions to your patron that he takes an interest in harness.',
      price: 'The prefect has heard of Volusenus, and does not see what it has to do with him. Camulorix sells two mules, in the end, and pays it himself. He knows that you wrote. He says that it was a good letter, for a letter.',
      wrong: 'The prefect reads it out at dinner. The decurion was there, and he puts his price up. Camulorix gets the boy back for five hundred and both the mules, and he asks you, as a favour, not to do him any more favours.' },
    refuse: { label: 'Tell him that it is the cavalry\'s business.', one: 'It is perfectly true. You do not find out what happened. There is another man who sells hides, and he has never heard of any boy.' },
  } },
  britain_late: { title: 'Seed', text: `Camulorix has a field now. He tells you so as another man would tell you that he had the stone.

There are no hides, because there are no cattle, because there was a war, and he is too tactful to say whose. So he is going to grow barley. He has walked round the field twice and thinks that he has the idea of it. What he has not got is any barley. The army's contractor has a barn full of it, and is waiting for people to get hungrier.

"Three hundred," he says. "I told him that at that price I would expect it to come up already baked."`, answers: {
    pay: { label: 'Buy him the seed.', one: 'You buy it, and he carries it home on his own back, two sacks at a time, because he does not trust the carter. He is a terrible farmer. But some of it comes up, and he sends you a loaf, with a stone in it, and swears that it is only the one.' },
    speak: { label: 'Go to the contractor, and use the patron\'s name.',
      clean: 'You ask the contractor whether he would like Volusenus to hear about the barn. He finds that he can let it go for what he paid. Camulorix sows it all in one afternoon, much too deep. And the contractor writes to Rome to complain, as such men do.',
      price: 'The contractor has a patron of his own, and his is richer. Camulorix gets one sack, from somebody\'s cousin, at night. He says that you frightened the man, at least; he had enjoyed that.',
      wrong: 'The contractor asks, quite loudly, whether the Fourteenth is in the barley business. By the evening the price has gone up for everyone, and everyone has been told why.' },
    refuse: { label: 'Tell him you cannot.', one: '"No," he says. "Well." He looks at your boots, which are good boots. After that he does not come to the gate, and the field goes back to thistles. You can see it from the road.' },
  } },
  corbulo: { title: 'Nine fingers', text: `It is a letter from one of Corbulo's people, the one who keeps the lists. He writes just as the general talks, so that you want to stand up to read it.

He has a brother's son. The boy went to be measured for the legions, and passed for height, and for teeth, and for being able to say his name. Then somebody counted his fingers. He has nine. He lost the other one in a gate when he was five.

The general does not make exceptions. He once had a man put to death for digging without his sword on. So nobody in that household can be seen to ask. But there are other generals, and other legions, and there are recruiting clerks who cannot count, for three hundred sesterces.`, answers: {
    pay: { label: 'Pay a clerk who cannot count.', one: 'The clerk looks the boy over, and writes down ten. He is in the Second, or the Eighth; you are told, and you forget. The man who keeps the lists writes to thank you. It is one line. He says that it is the only false figure he has ever been glad of.' },
    speak: { label: 'Ask for the boy in the patron\'s name.',
      clean: 'It goes from desk to desk, and at each of them somebody says that if Volusenus wants a man with nine fingers it must be for something. They take the boy. Volusenus hears about it from three different people, and has to pretend that it was.',
      price: 'They are most polite, and the answer is nine. The man with the lists thanks you for trying. He had expected it. He had, he says, already written it down.',
      wrong: 'The letter goes to the wrong desk, and the man at it used to serve under Corbulo. So now the general knows. Nothing happens to anybody; he only looked up, once, at dinner, and asked how many it was.' },
    refuse: { label: 'Say that a rule is a rule.', one: 'You write that a rule is a rule. It is what the general would have said. The man must have thought so too, because he never writes to you again, and he keeps such careful lists.' },
  } },
  rome: { title: 'The price of a sister', text: `The freedman from the palace has written to you himself. That is how you know that it is serious; he has eleven people to do it for him.

He was sold twice before he was ten, and he got himself out of it by being cleverer than anyone who had ever owned him. He has a house now with a fishpond. He also has a sister. She plucks geese in the kitchen of a man called Statius, on the Esquiline, and Statius has just discovered whose sister she is.

So the price has gone up. The freedman could pay it out of what he spends on fish. But then all of Rome would know that he had paid it, and what for. He would like it to come from some soldier, a long way off, who has taken a fancy to a cook. He is short of the soldier, and three hundred.`, answers: {
    pay: { label: 'Be the soldier. Send the three hundred.', one: 'You have bought a woman you have never seen, for a man who will deny it, and freed her the same afternoon by post. A jar of goose fat comes, in the spring. It has been packed by someone who knew how. There is no letter with it, only a thumb-mark, in the wax.' },
    speak: { label: 'Have the patron\'s name mentioned to Statius.',
      clean: 'Volusenus\'s name is mentioned to Statius, at the baths. He remembers that he had always meant to free her. The freedman is more grateful than he cares to be, and Volusenus wants to know who has been taking his name to the baths.',
      price: 'Statius says that he is honoured, and that the price is the price. The freedman finds some other soldier. But he writes to you, afterwards, about nothing much; it is a letter with no purpose in it whatever, and you think that he may not have written many.',
      wrong: 'Statius tells it all over the Esquiline. There are verses. The freedman does not reproach you. He merely stops, as one stops a fountain.' },
    refuse: { label: 'Tell him you had better not.', one: 'He writes back to say that he understands you perfectly. He uses three fine phrases, and signs with all his names; and that is the end of it.' },
  } },
  bosporus: { title: 'A room in Byzantium', text: `Philon writes to you in Greek, and puts the difficult words into Latin underneath, in case.

He is well. He is fatter. The king is well, so far. He has now served four of them, if one counts the one who only lasted for the summer, and he has noticed that the man who comes after a king does not always want the same steward.

So he keeps a room in Byzantium. It is over a sail-maker's. There is a bed in it, and a change of clothes, and it is in the name of a dealer in dried fish who does not exist. He has never slept there. He pays for it each year as other men pay a god. But this year the king has asked to see the accounts, and he would be glad if it could be paid by somebody else. It is three hundred.`, answers: {
    pay: { label: 'Pay for the room.', one: 'You are now the friend of a dealer in dried fish. Philon sends you the key, in case you should ever need it more than he does. You carry it for some years. It is a good key, and it is a comfort, and you begin to see what he meant.' },
    speak: { label: 'Get him a paper with the patron\'s name on it, instead.',
      clean: 'It takes four letters. It says that Philon the steward is known to Publius Volusenus, and is to be let through. He writes that he has sewn it into his second-best belt. Your patron remarks that he seems to know a great many Greeks.',
      price: 'The clerks want to know who is asking, and why, and which king. You let it drop. He sold a ring, he says, and paid for the room that way. He was quite touched. Nobody had ever tried to get him out of anywhere before.',
      wrong: 'Somebody in the governor\'s office is thorough, and writes to the king, to ask whether his steward is leaving him. Philon has had to give a dinner. He has had to give several. He writes that he forgives you, and it is a short letter.' },
    refuse: { label: 'Tell him that he worries too much.', one: 'You tell him that he worries too much. He agrees with you; he says that it is why he has lived so long. After that you are on the list of people to whom he does not say things.' },
  } },
  germany: { title: 'The old man\'s arm-ring', text: `A Vangio has walked for a long way to find you, and will not sit down. He has a message from Liudger the headman, and he has it by heart. He shuts his eyes to say it.

Liudger's father fought for Germanicus. Germanicus gave him an arm-ring for it, silver, with a wolf at each end, and took it off his own arm to do it. It has hung on the post by Liudger's fire for as long as he has been alive. You have seen it there.

It is not there now. His youngest has lost it at dice to a wine-seller. The wine-seller has it on. He wants three hundred for it, and he laughs, and all the young men are waiting to see whether Liudger will kill him. Liudger is waiting to see too. He would rather not. He likes the wine.

The Vangio opens his eyes. "That is the end," he says.`, answers: {
    pay: { label: 'Buy the arm-ring back.', one: 'You send the silver, and the ring goes back on its post, and nobody has to be killed. The youngest has been told to look at it every morning before he eats. You are sent a cheese. It takes two men to get it in through the door.' },
    speak: { label: 'Send to the wine-seller in the patron\'s name.',
      clean: 'The wine-seller has a contract with the army, and it is pointed out to him by whom such contracts are signed. He takes the ring off. Liudger has it put about that Rome remembers its friends; and Rome, in the person of Volusenus, wonders when it was asked.',
      price: 'The wine-seller has never heard of Volusenus. In the end the young men of three villages stop drinking there, for a month, and it nearly kills them, and he gives it back. Liudger says to tell you that your letter was read aloud. It was thought to be handsome.',
      wrong: 'The wine-seller has it nailed up over his counter, your letter, next to the ring. People come from across the river to look at them both.' },
    refuse: { label: 'Say that you cannot be in it.', one: 'The Vangio shuts his eyes again, and moves his lips. He is learning it. Then he goes away, and he has it by heart, and that is how Liudger will have heard it.' },
  } },
  armenia: { title: 'The last horse', text: `Vahan is living in Antioch again. He is an Armenian lord, and he has now been driven out of Armenia by both sides.

He has a room, and a servant, whom he does not pay. He came down out of the mountains with nine horses. He has eaten eight of them. He explains in his letter that he does not mean it as it sounds: one sells a horse, and one eats for two months, and it was some time before he could see it in that way without weeping.

The last is a mare. He does not ride her, because she is too old. He goes down in the mornings and stands with her. The man who owns the stable wants three hundred for the winter's barley, or he wants the mare. Vahan has never in his life asked a man for money, he says. He asks you to notice how badly he is doing it.`, answers: {
    pay: { label: 'Pay for the mare\'s barley.', one: 'You pay for the barley. He does not thank you. He writes to you about the mare: what she ate, and how she stood, and that on the first warm day she had tried to bite the servant. It goes on for four pages. It is the happiest letter that you have ever had from anyone.' },
    speak: { label: 'Get him an allowance, on the patron\'s name.',
      clean: 'There is a fund, it turns out, for kings who have been mislaid, and it can be stretched to a lord. He will have it every quarter. He buys the stable. Your patron has been put down as his sponsor, and gets the bill for the stamp.',
      price: 'There is a fund, for kings. He is not quite a king. The servant pays for the barley, in the end, out of what he has put by from not being paid, and Vahan tells you this with wonder. He says that you were kind to ask.',
      wrong: 'They send a man to see how he lives, and to write it down. The man writes down the servant, and the mare. Vahan has not been looked at like that before. He does not say that it was your doing.' },
    refuse: { label: 'Tell him you cannot.', one: 'He writes back at once to beg your pardon for having mentioned it. It is a beautiful letter. You never have another.' },
  } },
  judaea: { title: 'Standing near a stone', text: `The merchant of Caesarea sends you a jar of oil, and the letter is round the neck of it, under the straw, where a man would have to break the seal to find it.

It is his cousin, the one who goes up to Jerusalem for the feasts. There was some trouble in the street outside the governor's stables. Somebody threw a stone, and they have arrested the cousin for standing near it.

"He is not a brave man," the merchant writes. "He does not throw. He was once ill for a week because he had been rude to a camel." The gaoler is a sensible person, with daughters. For three hundred he will notice that there are two men of that name, and that he has the wrong one. After the next assize there will not be any use in it.`, answers: {
    pay: { label: 'Send the gaoler his three hundred.', one: 'The gaoler is astonished at himself. The cousin comes home, and goes to bed, and has to be told over and over that it is finished. There is oil from the merchant every year after that. He never says what it is for, and the seal is never broken.' },
    speak: { label: 'Write to the procurator\'s office, on the patron\'s name.',
      clean: 'Somebody at the procurator\'s office thinks that Volusenus may be going to matter. The cousin is let out by the front door, with an apology. It frightens him more than the prison. And somebody at the procurator\'s office writes to Volusenus to say what he has done for him.',
      price: 'They thank you for your letter. The assize comes, and there are too many of them to try, and they are all beaten and sent home. The merchant says that he believes your letter took ten strokes off it. He has decided to believe that.',
      wrong: 'Until your letter came nobody had thought that he was important. They ask him, now, how he comes to have friends in the army. He gets out in the end. He goes a different way round when he sees a soldier, and so does the merchant.' },
    refuse: { label: 'Say that a soldier cannot meddle in it.', one: 'He answers that he had not expected it, and that he hopes the oil was good. That is the last of the oil.' },
  } },
  paulinus: { title: 'The box of mountains', text: `Suetonius Paulinus is writing a book. The man who writes to you about it is the man who is really writing it, and he sounds tired.

It is about the Atlas. The general crossed it when he was young, before anybody else had, and he has been telling people about it at dinner ever since. All the notes were in one box: the distances, the snow in summer, the river, the forest that smelt, the elephants. He took the box with him to Britain, to work on in the evenings. It was in Londinium.

Now a pedlar has come up with half a box. It is scorched at one end. He cannot read it, but he can see that somebody wants it, and that comes to three hundred. The general has not been told. The general says that he remembers it all perfectly. "Last night," his man writes, "it was the elephants that had the snow on them."`, answers: {
    pay: { label: 'Buy the box from the pedlar.', one: 'It is black at one end, and it smells of that town. You send it on. The book will be finished, he writes, and in one place there will be a gap, and he has made the general say that nobody has ever seen what is there. He has put your name in. It is spelled wrong, but it is in.' },
    speak: { label: 'Lean on the pedlar, in the patron\'s name.',
      clean: 'The pedlar did not know that he was robbing a senator. He gives it to you, and his handcart, and would have thrown in his coat. Volusenus is asked at dinner how he came to be mixed up in the elephants.',
      price: 'The pedlar takes fright, and he has gone in the morning, and the box with him. The man in Rome says that it does not matter. He has started to ask the general about it at breakfast, when he is still truthful.',
      wrong: 'The pedlar takes fright, and burns it, to be on the safe side. You have to write and say so. The answer is quite civil. It says that it was only the Atlas.' },
    refuse: { label: 'Say that you have no time for books.', one: 'You say that you have no time for books. He says that he quite sees it. You are not in the book, and you had not known that you were going to be.' },
  } },
};

export const CONTACT_TEST: Record<string, OwedScene> = {
  britain: { title: 'What a hide costs', text: `Camulorix has a question, and it is about money, and so it is a serious one.

He wants to know what the army pays for a hide where you are. He does not mean what it says that it pays. He knows that; it is written up. He means what it pays. "There is the one price," he says, "and there is the other, and somebody is standing in between them with his hand out."

He is quite right. It is the quartermaster's man, and he has not got the hand out on his own account. A little of it comes to the section. It has paid for the wine since the winter before last. Every man in the room knows about it, and has said that he does not.

Camulorix only wants to know what to ask for. He says that you are friends.`, answers: {
    tell: { label: 'Tell him both the prices.', one: 'You tell him both, and you hear that he laughed until he had to hold on to something. He asks for a sum exactly between the two, and he gets it. By the next month the quartermaster\'s man knows that somebody has talked, and there is no wine. They all look at the empty jug, and then they look at you.' },
    refuse: { label: 'Tell him that it is the section\'s business.', one: '"Ah," he says. "The section." He had thought that when a man has eaten with you he is not in a section any more. He goes on selling at the wrong price, and makes sure that you hear what it was.' },
    half: { label: 'Tell him only that he is asking too little.',
      clean: 'You tell him that he is asking too little. He wants to know how much too little; and you say that you couldn\'t possibly. He puts it up by a fifth, and then by another. Nobody ever does trace it to anyone.',
      price: 'He knows that already. He has been asking too little for years, he says, out of politeness. He had not thought that he would get politeness back.',
      wrong: 'You tell him that he is asking too little, and he goes straight to the quartermaster\'s man, and says that you said so. There is not much wine that winter. Nor does he thank you for it.' },
  } },
  corbulo: { title: 'The price of a day off', text: ({ s }) => `${s.year >= 67 ? 'The general is dead, and his people are nobody\'s people now; but the man who kept his lists goes on keeping them. He has nothing else.' : 'It is Corbulo\'s man again, the one who keeps the lists. The general has a new one.'}

It is a list of centurions who sell leave. You know how it is done. A man wants a day out of the ditch, and there is a price for it, and the centurion buys himself a better horse. The general hates it more than he hates the Parthians. He wants names, from every army, his own and other people's, and he will see that it gets to where it is read.

And the letter asks you, as one careful man asks another, what yours is called, and what he charges.

He charges two denarii. It is quite fair. The section has got through three winters on it. Last month it got somebody to his own child's naming day.`, answers: {
    tell: { label: 'Give him the name, and the two denarii.', one: 'You are thanked. You are told that you are the sort of man on whom an army stands. There is an inspection; your centurion is spoken to, and sells the horse. There is no leave for anybody that winter, at any price. They have worked out who it was by the second week.' },
    refuse: { label: 'Say that yours does not do it.', one: 'You say that yours does not do it. He writes back that he is glad to hear it, and that yours is then the only one. He has put you on a list, you think, though not that one.' },
    half: { label: 'Send him a name that will do no harm.',
      clean: 'You give him the name of a centurion in the third cohort who was the greediest man in the army, and who has been dead since the autumn. It is all true. He is delighted with it. He writes it down, and rules a line under it.',
      price: 'He writes back to say that the man you name is dead, as he expects you knew. He says it without any heat. He has it in another list.',
      wrong: 'You send the name of a man who has been posted away. He has been posted to Corbulo. By the time that it has all been gone into, everyone has heard that you write letters about who sells leave.' },
  } },
  rome: { title: 'To whom they drank', text: `The freedman hopes that you are well, and that you are warm enough. It is a charming letter, and it takes him as far as the second page to come to it.

He takes an interest in how the army keeps its holidays. He would be amused to know, for instance, how it went with you at the Saturnalia: which of the officers proposed a health, and to whom, and in what order. And whether there was anybody who did not drink.

You remember it well. So does the section, which was waiting at table. It was late, and somebody proposed the wrong health, and there was a silence, and then your own centurion said that he had not heard it, and that nobody had, and he looked along the wall at every one of you until you had each nodded.

It is worth a good deal, on the Palatine, the name of a man who has drunk to somebody. You have some idea of what it is worth to the man.`, answers: {
    tell: { label: 'Tell him who, and to whom.', one: 'He thanks you. He says that it was just the sort of thing that he had meant. In the spring one of the tribunes is recalled, and takes a long time over his packing. Nobody says that it was you. It is only that when you come in now they are talking about the weather.' },
    refuse: { label: 'Say that you were not listening.', one: 'You say that you were at the far end, with the dishes. He quite understands. He had supposed that you were a man who noticed things. He must have been thinking of someone else.' },
    half: { label: 'Describe the holiday to him, at length, and leave that out.',
      clean: 'You write him three pages. You tell him about the goose, and the drummer who fell in the well, and that they drank to the Emperor, and then to the Emperor again. It is the dullest letter that you have ever written. He finds it charming. He asks you for no more like it.',
      price: 'You tell him about the goose. He answers that he has always been fond of goose. He is much too clever for you, and he has been too clever for better men, and he lets you see it.',
      wrong: 'You tell him who proposed what, all but the one; and he simply counts, and sees that there is one missing. The clerk who copies your letters can count too. By dinner it is all over the barrack that you had been asked.' },
  } },
  bosporus: { title: 'The king\'s cup', text: `Philon writes about a cup.

It is a small one, gold, with a ram's head, and it was on the king's table on the night of the feast for the Romans. In the morning it was not. The king has not noticed. He has eleven more. But Philon counts them, every night, before he goes to bed. He finds that he cannot sleep at twelve when there are eleven.

He does not want it back. He says it twice. He does not want anyone punished. He would only like to be told which of you has it, so that he could stop thinking about it.

It is under a floorboard. They were young, and it was a joke, and in the morning it was not one any longer; and you all put your hands on a shield and swore that you had never seen a ram in your lives.`, answers: {
    tell: { label: 'Tell him who has it.', one: 'You tell him who has it, and under which board. He is so happy that he answers in verse. And he keeps his word, and nothing whatever is done about it; only he sends the man his regards, by name, at the bottom of the letter, and the man can read.' },
    refuse: { label: 'Say that you know nothing about any cup.', one: 'He thanks you for your trouble. He says that he had never for a moment thought that you did. He has gone back, he adds, to counting them; it is now more the principle.' },
    half: { label: 'Tell him that it is quite safe, and leave it there.',
      clean: 'You write that he can say twelve, and go to sleep. A month later you have two words from him, in Greek. One of the section who has been to school says that they mean "Good night".',
      price: 'You write that it is quite safe. He answers that he has served four kings, and that whenever anyone has told him that a thing was quite safe he has gone and packed.',
      wrong: 'You write that it is quite safe. He reads it for what it is, and so does whoever opens his letters for the king. Someone comes round asking about a ram. It has to go down a well, and they are none of them pleased with you.' },
  } },
  germany: { title: 'A woman across the river', text: `Liudger has sent the same Vangio. He is thinner, and he still will not sit. He shuts his eyes.

There is a woman across the river, among the Chatti. She is old. She has sent to ask Liudger, and Liudger asks you, about one of the slaves from the Varus time that the army brought back. She says that he was not a slave. She says that he was her husband, for thirty years, and that he was a hopeless man with an axe. She wants to know if he is alive, and where.

You know the one. He told the section about her on the road, at night, when it was his turn to have the blanket. He asked you all to swear that it would go no further. They had given him a new cloak and called him a hero. He did not want them to know that he had been happy.

"Is he alive," says the Vangio, "and where. That is the end."`, answers: {
    tell: { label: 'Tell her where he is.', one: 'You tell the man, and he learns it, and goes. She crossed over in the autumn, you hear, with a bundle, and an axe. Liudger counts you as one of his own. And the old man\'s name is out, and what he was; it was in the canteen by the winter, and the section had sworn.' },
    refuse: { label: 'Tell him that you all gave your word.', one: 'He learns that too. He has never brought back so short a message. You are told that Liudger thought about it all one evening, and said that it was a Roman answer, and that he had not meant it well.' },
    half: { label: 'Say that he was well when you saw him.',
      clean: '"He was well when you saw him," says the Vangio, with his eyes shut. "He was talking." You had not said that; but it is right, and you let him keep it. You hear that she was satisfied. She said that that was the one.',
      price: 'The Vangio says it over. Then he opens his eyes and says that this is not an answer. It is the only thing that he has ever said to you on his own account.',
      wrong: 'He was well, you say, when you saw him at the Taunus; and you hear yourself say it. The Vangio thanks you. That was half of what she had asked. The section hears that you had been asked, and that you answered, and they do not stay for the rest.' },
  } },
  armenia: { title: 'A proper letter of thanks', text: `Vahan wishes to thank the section.

He has been thinking about it for some time. He has been told what you did for his people, each of you: who held the lantern, and who looked the other way, and who told the centurion that he had seen nobody. He was moved. He means to do it properly. He will write to the governor of Syria, in Greek, on good paper; and he will put in everybody's name, and what each of them did, so that Rome may know what kind of soldiers she has.

He only needs the names. He asks you to be sure that they are spelled correctly.

You think of the governor of Syria reading it. You think of the centurion's face. There are at least two men in the section who would be flogged for being thanked like that, and one who might be crucified.`, answers: {
    tell: { label: 'He is a friend, and it means so much to him. Send the names.', one: 'He writes it. It is by all accounts a noble piece of Greek. By the mercy of heaven the governor has a secretary who has served, and he reads it and puts it in the fire. But first he sends a line to the legion, to ask whether they have all gone mad. The section has heard it read out. They cannot decide what they would like to do to you.' },
    refuse: { label: 'Beg him not to.', one: 'He does not understand it. In his country, he says, if a man does well one says so, and if necessary one shouts. He sees that he has offended you. He will not trouble you with his gratitude again.' },
    half: { label: 'Tell him that the section is too modest to be named.',
      clean: 'You tell him that Romans of that sort do not like to be named; it is a kind of vow. He is overcome. He writes to the governor that there are men in the army so noble that they have forbidden him to say who they are, and the governor puts it with the others.',
      price: 'You tell him that you are all too modest. He knows soldiers, he says, and he has met you, and he would like to be told the real reason. You cannot put that in a letter either.',
      wrong: 'He will respect it, he says. He will name nobody. He will only say which century, and which year, and what the weather was. The whole section is stood in a row, and is asked about the weather.' },
  } },
  judaea: { title: 'Whether it was quick', text: `There is no oil this time, only the letter.

The merchant has a neighbour, a widow, who does his mending. She had a son. He was fourteen, and he went out during the trouble, the year that your section was there, to look. He was found at the bottom of some steps.

"She does not want anything done," the merchant writes. "I have told her that nothing could be. She only asks me, whenever I pass, whether it was quick. I said that I knew a soldier."

You were at the top of the steps. It was a man of another century, and he had been hit by a tile, and he did not stop when he should have. He was sick afterwards. The section saw it, all of it. You talked it over that night in the dark, and it was agreed that nobody had been on any steps.

It was not quick.`, answers: {
    tell: { label: 'Write down what happened, all of it, for her.', one: 'You write it all, on both sides. You do not know what he told her. He writes that he has read it, and that she has stopped asking, and that he will not forget what it must have been to write. But it is on paper now, and it went through the clerk\'s hands. The man of the other century does not look at any of you. Nor do some of your own.' },
    refuse: { label: 'Write that you were not there.', one: 'You write that you were not there. He thanks you. He must have been mistaken about the day. He walks round by the harbour now, he says, when he goes home; it is longer.' },
    half: { label: 'Write that it was quick.',
      clean: 'You write that it was quick. It is three words, and you make several tries at them. He writes back that he told her, and that she said, "There." She has sent you a pair of socks.',
      price: 'You write that it was quick. He thanks you. He says that he had thought it best to tell her so already, some time ago; and that he had been hoping, himself, for the other answer.',
      wrong: 'You write that it was quick, and he sees what that means: that you were there. He does not write again. And the clerk sees it as well, and asks one of the section what steps they were.' },
  } },
  paulinus: { title: 'What the men say', text: `It is the general's man, the one with the book. He has got as far as Britain.

He has come to the day that the general looked at Londinium, and saw that it could not be held, and marched away, and left the people in it who could not keep up. The general has dictated it. It took him four lines. He has then sat looking at the lamp, and has said, "Find out what the men say about it."

"He knows what the Senate says," the letter goes on. "I believe he would really like to know."

You know what the men say. They say it when they are drunk, and there are certain ones who have to go outside. One of yours carried somebody's child as far as the second milestone, and was ordered to put it down. He has told the section, once. He asked you never to speak of it.`, answers: {
    tell: { label: 'Tell him what the men say, and about the milestone.', one: 'You write it as he told it. A good while later you hear that it was read to the general, who asked to have it read again. It is not in the book. But he has sent some money, for the man, with no reason given; and so the man knows what you did, and so do the rest.' },
    refuse: { label: 'Write that the men do not talk about it.', one: 'You write that the men do not talk about it. It is what the general\'s man was afraid of, he says. He had hoped to have something to put; and he had thought that you would be the one to trust him with it.' },
    half: { label: 'Write that the men say he won.',
      clean: 'You write that the men say that he won. It is true. They do say it. The general has had it put in, and it makes a fifth line, and his man lets you know that he is sleeping.',
      price: 'You write that the men say that he won. "Yes," writes the general\'s man. "He thought that you would say that. He says it too."',
      wrong: 'You write that they say that he won, and that there is one who carried a child, but that he would sooner not have it known. You see what you have done when it has already gone. They write back to ask what his name is.' },
  } },
};

// ---- the men -------------------------------------------------------------------------------------------
export const MAN_WANT: Record<string, OwedScene> = {
  Kaeso: { title: 'A tent he never had', text: `Kaeso has been to the pay table, and has come away with nothing, and he is trying to work out how it was done.

He cannot read, but he can count, up to a point. So much for food. So much for boots. He had boots; he grants them that. "Then he said something about a tent," says Kaeso.

He has never had a tent. He has had an eighth of one. The clerk has got him down for the whole of it, and the mule as well, and it appears that he has been paying for them since last year. He says that he does not mind for himself. It is only that he had told somebody at home that there would be something this time.

He looks at you hopefully. He has always thought that if you know your letters you must know what to say to people.`, answers: {
    give: { label: 'Make it up to him yourself, and let the tent go.', one: 'You count it out. He tries to give you some of it back. "I\'ll tell them that it was from the both of us," he says, and he does; and there is a village, somewhere, where they think that you own half a tent.' },
    write: { label: 'Set it all out for the clerk, in writing, with the sums.',
      clean: 'You set it out in two columns. The clerk reads it, and turns rather pink, and finds that there has been a mistake about the tent. Kaeso has the tablet hung up over his bunk. He cannot read it. He shows it to people.',
      price: 'You set it out. The clerk gives him back the mule. As to the tent, he says that it will have to be gone into. Kaeso is more than content; he had never really hoped to win the mule.',
      wrong: 'You set it out, and you get one of the sums wrong, and the clerk goes over it with his finger and finds that Kaeso still owes them for a bucket. "It doesn\'t matter," says Kaeso. He is quite red. There were a lot of people there.' },
    later: { label: 'Tell him that it will have to wait.', one: 'He says that of course it will. He goes off to see if there is any food left. He is still counting something on his fingers.' },
  } },
  Varro: { title: 'It is not for himself', text: `Varro does not ask for things. He comes and stands beside you, and remarks that he knows a man who is in some difficulty.

This man's father has died, back at home. He owed money. He had been somebody, in a small way; he had been an aedile, and there was a bench with his name on it. They are going to sell him up in the forum, and before they do it the crier will read out the name of the family, and the sum. It is the custom. The whole town turns out.

"It would take two hundred," says Varro, "to keep it from being read. Or a letter, if it came from somebody who sounded like somebody." He is looking hard at the far wall. "He would never ask, of course. This man. I said that I would mention it."`, answers: {
    give: { label: 'Give him the two hundred, for the man that he knows.', one: 'You hand it to him, and you say that you hope it will be of use to his friend. "I dare say he\'ll be obliged to you," says Varro. He takes some time to put it away. Afterwards he is ruder to you than ever, for about a week, until he has got over it.' },
    write: { label: 'Write the letter, and sound like somebody.',
      clean: 'You write to the creditors as though you had never in your life had to raise your voice. You regret; you are surprised; you feel sure that there has been a misunderstanding. Varro reads it over your shoulder, and his ears move. The name is not read out. The bench is still there.',
      price: 'It is a good letter, though in one place it sounds a little as if you were selling a horse. They do read out the name. But they do it at dinner time, in the rain, and quickly. Varro lets you know that his friend had heard that nobody came.',
      wrong: 'You had meant to sound like a senator. You sound like a soldier who has met one. They read out the name, and then, because it was so good, they read out the letter. Varro says that his friend will not be needing you again.' },
    later: { label: 'Say that you are sorry for this man, but that it must wait.', one: '"I\'ll tell him so," says Varro. He goes on standing there for a little while. Then he finds some fault with your belt, and leaves.' },
  } },
  Celer: { title: 'Someone\'s father', text: `Celer waits until you are alone. Even then he talks about the rain first.

There was a woman, on the Rhine, before your time. There was a daughter. He used to send something when he could. He has not seen the girl since she came up to his belt, and now it seems that she is getting married, to a cooper. It is a good trade.

"She ought to have something," he says. "From her side." He has never been able to save. Two hundred would do it. "And there ought to be a letter. I've had a go at it." He shows it to you. It says: KEEP YOUR FEET DRY.

"I know that it wants more," says Celer.`, answers: {
    give: { label: 'Give him the money for her.', one: 'He takes it, and weighs it in his hand. He sends it, with the letter just as it was. Long afterwards an answer comes. The cooper has written it for her, and he says that she keeps the letter in the box with her good shoes, and that they had both laughed, and then she had not been able to stop.' },
    write: { label: 'Sit down with him, and find the rest of the letter.',
      clean: 'It takes the whole evening. You ask him things, and he says that there is nothing to tell; and then he tells you that she had once put a frog in his helmet, and that he had marched for nine miles with it. You write that down. He looks at the page for some while. "That\'s her," he says. You leave in the line about the feet.',
      price: 'You find some words between you. They are the sort of thing that a father would say. He listens to them, with his head down, as he would to orders. He says that it is a good letter. He asks you to put the bit about the feet at the end.',
      wrong: 'You write him a father\'s letter, and it is quite well turned, and when you read it to him he gets up and goes out. "I never said any of that to her," he says, later. "She\'d wonder who it was."' },
    later: { label: 'Tell him that it will have to wait.', one: '"It\'s waited," says Celer. He folds up the letter, small, and puts it back where he had it. He asks if you have looked to your boots.' },
  } },
  Pudens: { title: 'Seven names', text: `Everybody knows by now that Pudens does not sleep. It was some time before anyone asked him why.

He was a hired watchman, before he took the oath. There were eight of them, and they had a salt store to mind, at a ford, and there was a man on watch, and Pudens lay down, because it was not his turn. He was the one at the back. That is all he says about it.

They had paid into the burial club, like everybody else, for years. The money went to the same place as the man who was looking after it. So there is no stone. There are seven of them in a ditch, and he is the only person who knows the names. He says them over at night, up there, going round.

Two hundred would buy a stone. He would want it to be right, what was put on it. He is no good at that. He would only put that he was sorry.`, answers: {
    give: { label: 'Pay for the stone.', one: 'It is a plain one, and it has seven names on it. He gets leave to go and see it, and he is away for longer than he should be. The night that he comes back he lies down at the usual time, and he is still asleep when the horn goes in the morning. They dress in the dark, so as not to wake him.' },
    write: { label: 'Work out with him what the stone should say.',
      clean: 'You try all the usual things. The earth is to lie lightly; they were dear to their friends. He shakes his head at each. In the end it is the seven names, and then: THEIR COMRADE KEEPS THE WATCH. A mason does it for nothing, when he has read it.',
      price: 'It is what everybody has, and there is no harm in it: the earth is to lie lightly on them. The mason will be paid by the month. Pudens says that it is good. He goes on saying the names over himself, all the same, to be on the safe side.',
      wrong: 'You put, "They fell at their post." He reads as far as that. "One of them didn\'t," says Pudens, "he was asleep." You had not known. He has gone quite white; and he goes up on the wall, though it is raining, and it is not his turn.' },
    later: { label: 'Tell him that it will have to wait.', one: 'He says that they are not going anywhere. He gets his cloak. You hear him overhead, for most of the night, going round.' },
  } },
  Fronto: { title: 'Not dead', text: `Fronto has had a letter. It has been a long while on the way, and has been to two other legions first, and he slept on it for a week before he thought of having it read to him.

It is from his sister. She would like to know if he is dead. She has asked it quite politely. She says that if he is then there are some things of his that she could sell, and that if he is not, then the roof has come in over the hens.

"I meant to write," says Fronto. He thinks about when that was. "I meant to do it when we were in the last place. Or the one before." He is honestly distressed; he has woken right up. "What do you say to a person, after all this time?"

It would take two hundred to mend the roof. Or it would take a letter that was as good as a roof.`, answers: {
    give: { label: 'Send her the two hundred for the roof.', one: 'You send it in his name. You add a line to say that he is not dead. She answers that she is glad to hear it, and that she has been told how one can tell. The hens are dry. There is an egg in the parcel, packed in wool, and it has come eight hundred miles, and nobody is brave enough to open it.' },
    write: { label: 'Write to her for him, all of it, from the beginning.',
      clean: 'He tells it to you lying down. He has been everywhere, it turns out, and has noticed all sorts of things, mostly from underneath. He had seen a white stork walk down a line of sleeping men, like a tribune. You take it all down. She writes back that she has read it to the whole street, and that a cousin has done the roof.',
      price: 'He gets as far as the second winter, and then there is only breathing. You finish it yourself. She writes back that it is a nice letter, and which parts of it were his; and she is right about all of them.',
      wrong: 'You tell her, for a joke, that he has slept through most of it. It does not look like a joke when it gets there. She has written back to say that she will not wake him, then. He makes you read it twice.' },
    later: { label: 'Tell him that it will have to wait.', one: '"It\'s waited this long," says Fronto, relieved. He lies down again. But you see that he has his eyes open.' },
  } },
  Silvanus: { title: 'The old grey', text: `They are selling off the horses that are past work. It is done twice a year, behind the lines. The dealers come, and there is a man with a cart.

Silvanus never goes near it. This time he has been standing at the rail since it was light. There is a grey there, with a white scar down one shoulder, and one ear that hangs. It has its nose on his arm. It seems that they have met.

He used to break horses for a man who sold them to the army. You had guessed as much. He has never said why he gave it up.

"I'm not asking," he says. He has not turned round. "The man with the cart will go to two hundred. The decurion might let him be struck off to the mule lines, for carrying, if somebody wrote and made out a case for it. He could carry. He's only old."`, answers: {
    give: { label: 'Outbid the man with the cart.', one: 'You have bought a horse with one ear up. It pulls the section\'s baggage, slowly, and it bites everyone but him. Something is standing on your bunk that night. It is made out of a tent-peg, and one of its ears hangs down.' },
    write: { label: 'Make out a case to the decurion.',
      clean: 'You make out a case. You put in its years of service, and its wounds, and that it has never been absent. The decurion sends it back with "Granted" on it, and under that, "He threw me twice. Look after him." Silvanus reads that bit over several times.',
      price: 'The decurion will let it go to the mule lines until the spring. After that they will see. Silvanus says that until the spring is a long time, to a horse.',
      wrong: 'You make out a case. You say that it has years of work in it; and so the decurion, who can read, puts it back in the ranks. It is gone before the week is out. Silvanus does not blame you. He tells you so without being asked.' },
    later: { label: 'Tell him that you cannot, this time.', one: 'He nods. He stays at the rail. You do not see who it is that takes the grey, and he does not say; and that evening he is carving something, and he puts it in the fire.' },
  } },
};

export const MAN_TEST: Record<string, OwedScene> = {
  Kaeso: { title: 'The calf', text: `There was a gap in the watch last night, and it was where Kaeso should have been.

The optio is going from bunk to bunk with a lamp, and is being patient. Kaeso has straw in his hair. He tells you all of it in one breath. There was a cow in the wagon lines, and she was having trouble, and there was nobody there but a boy who was crying. You have to get hold of the feet. You cannot do it and then go away. He was only gone for as long as it took.

"It's a heifer," he says.

Men are beaten for that, and some of them do not get up. He knows it. He asks you to swear that the two of you were together, at the far end, where it is dark.`, answers: {
    lie: { label: 'Swear that he was with you.', one: 'You swear it. The optio holds the lamp up, and looks at the straw. "At the far end," he says. "Together." He writes it down, exactly as you said it, and that is how it goes up the line, until it has got to somebody who tells your patron what a good friend you are. Kaeso has named the calf after you.' },
    report: { label: 'Tell the optio where he was.', one: 'You tell him. He would sooner that you had not; you can see that. They do it in front of everyone, with the vine-stick, and Kaeso does not make a noise. They say well of you, higher up. He sleeps on his face for a month, in the bunk under yours. He says good night to the others.' },
    pay: { label: 'Find out what the optio would like instead.', one: 'It turns out that the optio has a sister with a dowry to find. He remembers now that he went round twice, and that it was the second time that he had counted wrong. Kaeso says that he will pay you back. You go down to look at the heifer. She is a good one.' },
  } },
  Varro: { title: 'He says he fell', text: `Varro's lip is split, and he cannot open one eye, and he is in an excellent temper.

He says that he fell. It would have had to be from a considerable height. There is a yard behind the cook-shops where they put up a rope, on pay nights, and there is a man there who was a gladiator, and anybody who likes can fight him for money. It is as strictly forbidden as anything can be. A soldier belongs to the Emperor, down to his teeth.

"I beat him," says Varro.

The centurion has just asked him about the lip, and he is on his way to ask you. "I don't want you to do anything for me," says Varro. "You could say that I fell. You could say what you like. I know what you'll do." He tries to look as though it did not matter to him which.`, answers: {
    lie: { label: 'Say that he fell.', one: 'You say that he fell. The centurion asks you what on. You had not thought of that. "On the man," says the centurion; and it is such a good story that it gets as far as your patron, who had not known that you were a liar. Varro gives you half of his winnings. He puts it down on your blanket and walks off fast.' },
    report: { label: 'Tell the centurion about the yard.', one: 'You tell him. Varro has his pay stopped for half a year, and stands outside headquarters all day in his tunic with a clod of turf in his hands, where the whole legion can go by. He looks straight at you each time that you pass. "I knew it," he says. He sounds almost pleased.' },
    pay: { label: 'Buy the centurion\'s opinion that he fell.', one: 'The centurion has given it some thought, for three hundred, and it is his view that the step is loose. Varro has heard what you paid. He tells you that it was too much. Then he says that he would have done the same for you, and you are both so embarrassed that it is not mentioned again.' },
  } },
  Celer: { title: 'Count them again', text: `There are nine jars of wine missing from the century's store, and Celer was on the door.

They have counted twice. He has been standing in front of the table for all of it, like something that has been put up there and will have to be walked round. Did he leave the door? No. Did anybody go in? "Count them again," says Celer.

He comes to find you afterwards. He did not take it. You had not thought that he did. But he knows who did. It was a boy, one of the new ones, with a face like a plate; they had put him up to it, and he cried when he saw who was on the door. "He'd not last through a flogging," Celer says. "I would."

He would sooner that it did not come to that. If somebody were to swear that the jars were short when he came on, then there would be nobody to flog at all.`, answers: {
    lie: { label: 'Swear that they were short already.', one: 'You swear to it. They ask you how you came to be counting wine at that hour, and you say that you often do. Nobody believes a word; but there is nothing that they can hang on it, and it goes up to the legate, and out to your patron, as a sort of joke. The boy carries Celer\'s water for him now. Celer has not told him why he is allowed to.' },
    report: { label: 'Tell them that he knows who it was.', one: 'You tell them that he knows. So they ask him; and he says, "Count them again." They give him the strokes that the boy would have had. He was right. He does last through it. He walks back by himself. He tells you, quite quietly, that he had taught you to do up your boots.' },
    pay: { label: 'Buy nine jars of wine.', one: 'You buy nine jars, and they are found behind the oil. "You see," says Celer to the table. The clerk remarks that it is a better wine than it was. That night the boy with the face like a plate comes and stands by your bunk for a while, and cannot think how to put it.' },
  } },
  Pudens: { title: 'He was asleep', text: `Pudens has broken a man's jaw.

It was somebody from the next century, and he was on watch. Pudens was going round, though it was not his night. It never is his night. He found the man sitting against the parapet with his mouth open. He does not remember the next part. They had to pull him off.

Now the man's centurion wants to know who did it. The man himself is not saying, because he would have to explain how he had come not to see who it was. It is known that it was one of yours. It could be put down to anybody.

"He was asleep," says Pudens. His hands are shaking. "They were all asleep, behind him. He could have let anybody in." Then he says, "I didn't know him. I thought I did." He asks if you could say that he had been in his bunk.`, answers: {
    lie: { label: 'Say that he was in his bunk all night.', one: 'You say that he was in his bunk all night, asleep. There is a silence. You could not have found a thing that anyone was less likely to believe. The centurion thanks you. He has told it to somebody by the evening, and it goes round until it reaches your patron. Pudens says that you should have thought of something else. But he says it as a man does who has been let off the end of a rope.' },
    report: { label: 'Say who it was, and why.', one: 'You tell them who, and why. You think that the why will help. They flog him for the jaw, and they do worse to the man who was asleep; so there are two of them now who do not look at you. Pudens is taken off the wall for a month. He lies there, with his eyes open. You had not thought of that.' },
    pay: { label: 'Pay the man for his jaw.', one: 'You go to see the man. He cannot talk, but he can hold up fingers. It is agreed that he walked into a door. He looks past you, at Pudens, who is waiting outside, and then he does an odd thing. He nods to him.' },
  } },
  Fronto: { title: 'Present', text: `They called the roll at dawn, for once, and when they came to Fronto somebody said "Present".

It was not Fronto. It was a kind thought on somebody's part, and it would have been all right if the tribune had not then asked Fronto to step forward. They found him in the granary. He had gone in to fetch a sack, and it was warm, and he had put it down for a moment. He had been there since the day before.

So now there is a man who was absent, and there is another who said that he was not. The optio would like the second one most. "I didn't ask anybody to," says Fronto. There is still barley on his face. He asks whether you could say that he had been sick, and that you had sent him to lie down, and that it was all in order.`, answers: {
    lie: { label: 'Say that he was sick, and that you sent him.', one: 'You say that he was sick. "With what?" says the tribune, and Fronto, who wants to help, yawns. You stick to it. It is told at headquarters for weeks; your patron hears it from a man who does all the voices. But nobody is flogged. Fronto brings you a pillow. It is a sack of barley, a small one.' },
    report: { label: 'Tell the optio how it was.', one: 'You tell him how it was, and who said "Present". It was not a crime until you had said it. They get twenty each. Fronto sleeps no worse for it. He could sleep through anything. But he moves his bunk; and it takes him most of an evening, and he does not ask anyone to help.' },
    pay: { label: 'Pay for the optio to lose the list.', one: 'The list has been mislaid. It is found again some days later, and Fronto is down on it as having been in the granary, on duty, guarding it. "Well, I was," says Fronto. He gives the matter some thought. "Nobody took any," he says.' },
  } },
  Silvanus: { title: 'A walk in the dark', text: `The tribune's black horse was out of its stall last night. There were four miles of mud on it.

The groom has said that it was stolen, and brought back. The tribune wants to know by whom. There is a man in your section who smells of horse. There always is, and they all know which one.

Silvanus does not deny it to you. It had the colic. He heard it from the road, he says; you can hear it, if you know, it is in how they put their feet down. The groom was drunk. You have to keep them walking, or they lie down, and then it is finished. So he had gone in and got it. He walked it up and down that road until it was light.

"He'll sell the groom, if he knows," Silvanus says. "I'd sooner that he didn't." It does not seem to have struck him that he could be flogged himself. You could say that he had been with you.`, answers: {
    lie: { label: 'Swear that he was with you all night.', one: 'You swear it. The tribune sniffs. He says that in that case you must both have been with the horse. It is a joke, by good luck, and he is so pleased with it that he sends it on to your patron. There is a little black one on your bunk that evening, carved from a peg, and its belly is quite flat.' },
    report: { label: 'Tell the tribune just what he did.', one: 'You think that the tribune will be grateful. He is; he sends Silvanus a coin. And then he has him flogged, because a man cannot go about taking horses; and he sells the groom. You had told only the truth. Silvanus leaves the coin on the table, and it stays there until somebody takes it.' },
    pay: { label: 'Pay the groom to remember that the door was open.', one: 'The groom remembers that the door was open. It must have walked itself. "Clever beast," says the tribune, delighted, and has it told to everyone. Silvanus goes by the stall when he can. He puts his ear against its side, and it lets him.' },
  } },
};

// ---- the rival patron ----------------------------------------------------------------------------------
export const RIVAL_TEST: OwedScene = { title: 'A man with clean hands', text: `He introduces himself as Hermas. He is the freedman of a senator, and he says the name of the senator quite softly, as if it might be asleep. You know it. So does your patron. They were at school together, and have hated each other ever since with great politeness.

Hermas has the cleanest hands that you have ever seen on a man. He admires the barrack. He has brought a small cheese.

His master takes an interest in soldiers, he says. In good ones. He has sometimes thought that Volusenus does not quite know what he has got. It must be dull for you, to be written to by such a careful man; what does he find to say? He would so like to see. He does not want to keep them. He would only sit here, by the lamp, and read them, and nobody would be any the worse.

He begins to cut the cheese.`, answers: {
  give: { label: 'Let him read the letters.', one: 'He reads fast, and moves one finger down the edge. He does not write anything down. He says, "Thank you; how well he puts things." His master is grateful, and you will see that he is. It will reach your patron, too, in the end. These things do. They were at school together.' },
  refuse: { label: 'Show him the door.', one: 'You tell him that the letters are about horses, and that the door is behind him. He is not at all offended. He wipes the knife. He says that it does you credit, and that his master will be told so, in those words. Volusenus hears of it before you have finished the cheese, and you wonder which of them it was that told him.' },
  both: { label: 'Read him one aloud, and choose which.',
    clean: 'You read him the one about the lame horse. You read all of it, slowly, with the postscript. Hermas listens with his eyes half shut, and when you have done he looks at you with what is really a kind of affection. "I shall tell him that you were most open," he says. He leaves you the rest of the cheese.',
    price: 'You read him the one about the lame horse. "Ah," says Hermas. "We have read that one." He puts the cheese away.',
    wrong: 'You read him the one about the lame horse. It had not struck you until you heard it aloud that it was not about a horse. Hermas has sat quite still. He thanks you, and goes. His master thinks that you did it by mistake, and Volusenus thinks that you did it on purpose.' },
} };
