// The women, each a person: how he meets her, the home she would make, what she asks of
// him, and the night a child is born and the patron sends for him. Words only (rules 8 and the thread
// beats of rules 7). Velvinna's meeting and home are threads1.ts; what she asks later is here.
//
// Who she is is worked out from the record: the winter he met her, not where she lives now, for a woman
// who followed him to Byzantium is still the woman of the bread oven. Two women of one place in one
// career are possible (7 in 600 bot careers); the second has the general words (beats.ts).
//
// Names: Louba (a Ubian woman's stone at Cologne) and Tancorix (a stone at Carlisle, later than this) are
// attested, from memory, unchecked; the others are common Greek, Latin and Jewish names. The women, the
// shops and the inn are invented.

import { SAFE_CITY, postOf, type Run } from './career/index';
import type { OwedScene } from './owed';

export type WomanId = 'velvinna' | 'tancorix' | 'louba' | 'chreste' | 'myrto' | 'fusca' | 'zosime' | 'joanna' | 'cassia';
export const WOMAN_NAMES: Record<WomanId, string> = {
  velvinna: 'Velvinna', tancorix: 'Tancorix', louba: 'Louba', chreste: 'Chreste', myrto: 'Myrto', fusca: 'Fusca', zosime: 'Zosime', joanna: 'Joanna', cassia: 'Cassia',
};
const BY_POST: Record<string, WomanId> = {
  gannascus: 'louba', messalina: 'chreste', bosporus: 'myrto', chatti: 'fusca', gorneae: 'zosime', artaxata: 'zosime', cumanus: 'joanna', felix: 'joanna', civilwar: 'cassia',
};
const idAt = (post: string, year: number): WomanId | undefined => (post === 'britain' ? (year <= 46 ? 'velvinna' : 'tancorix') : BY_POST[post]);

/** The woman met at `post` in `year`: nobody by name, if he has met her namesake before. */
export function womanAt(s: Run, post: string, year: number): WomanId | undefined {
  const id = idAt(post, year);
  return s.told.some((t) => t.e === 'woman' && t.stage === 'met' && t.year < year && idAt(t.post, t.year) === id) ? undefined : id;
}
/** The woman he had met at `post` last before `year`, whom he has not yet taken or lost. */
export function metAt(s: Run, post: string, year: number): WomanId | undefined {
  const met = s.told.filter((t) => t.e === 'woman' && t.stage === 'met' && t.post === post && t.year < year).pop();
  return met?.e === 'woman' ? womanAt(s, met.post, met.year) : undefined;
}
/** His nth household's woman (`who`: "woman1"): the last he met before he took up with her. */
export function womanOf(s: Run, who: string): WomanId | undefined {
  const h = [...s.pastHouseholds, ...(s.household ? [s.household] : [])][Number(who.slice(5)) - 1];
  if (!h) return undefined;
  const met = s.told.filter((t) => t.e === 'woman' && t.stage === 'met' && t.year < h.since).pop();
  return met?.e === 'woman' ? womanAt(s, met.post, met.year) : undefined;
}

/** Where he stands to her now: beside her at her own home; beside her, but she followed him there from her
 *  own country; or a province apart, when all that he hears of it is a letter. */
export function besideHer(s: Run): 'home' | 'followed' | 'apart' {
  const h = s.household;
  if (h && h.post !== postOf(s)) return 'apart';
  const met = h && s.told.filter((t) => t.e === 'woman' && t.stage === 'met' && t.year < h.since).pop();
  return met?.e === 'woman' && h && SAFE_CITY[met.post] !== SAFE_CITY[h.post] ? 'followed' : 'home';
}

export const WOMAN_MEET: Partial<Record<WomanId, { title: string; text: string }>> = {
  tancorix: { title: 'The beer-seller', text: `There is a woman who sells beer from a cart, at the crossroads below the fort. She has a plank across two barrels, and a dog that does not like Romans.

Everybody calls her Tancorix, because that is her name, and because nobody would dare to call her anything shorter. She is as tall as you are. She had a husband, and there was a war, and she says no more than that; she does not say whose side he was on. She says it while she is giving you your change.

You told her that the beer was sour. "It is beer," she said. You had it again the next day, and she watched you drink it, all of it, down to the bottom. The dog has got used to you. It lies down now when you come.

It is a long walk, in the winter, for sour beer.` },
  louba: { title: 'The wine shop by the river', text: `At Ara Ubiorum there is a wine shop on the river stairs. When the Rhine is high you have to step over a board to get into it.

The widow who keeps it is called Louba. She is a Ubian, and small, and has a scar through one eyebrow, and she does the accounts in chalk on the back of the door. Her husband was a boatman. The river had him, two winters ago. She looks at it as you might look at a neighbour who owes you money.

She asked what legion you were from, the first time. You told her. You did not go back for ten days; and when you did, she said, "Fourteenth," without turning round, and put down the wine that you had had before.

You have never been able to find out how she knew that it was you. She says that you wipe your boots.` },
  chreste: { title: 'The grain merchant\'s accounts', text: `At Ostia, on the grain wharf, there is an office the size of a cupboard, and there is a woman in it who can add.

Her name is Chreste. She was born in the merchant's house, and she bought herself out of it at twenty-six, with money that she had made by lending to the other slaves. She kept a book of it. She is still on the same stool. The only difference, she says, is that he has to say good morning.

You had come about eleven sacks that were short. She looked at your list, and turned it the right way up, and found them. They had been counted by a man who left out the elevens. You thanked her. She waited, with her pen in the air, to see what it was that you really wanted; everybody in Ostia really wants something.

You had not known until then that you did.` },
  myrto: { title: 'The last obol', text: `In Byzantium the fish is sold on the harbour steps, straight out of the boats, and it is sold by women, and it is sold at the top of the voice.

Myrto has the third step. She has a knife as long as her arm, and her sleeves tied up with string. You have a little Greek. It is the wrong kind; it is the kind that is used for giving orders. You asked her what the price was. She told you. You told her that it was too much, or you thought so. All the steps went quiet, and an old woman had to sit down.

It turned out that you had proposed to her, or to the tunny.

She has been putting your Greek right ever since. She charges for it: one obol on the fish. Yesterday, when it came to the last obol, she looked at it, and pushed it back across the board with the end of the knife.` },
  fusca: { title: 'A tear in a cloak', text: `There is a woman at Mogontiacum who mends cloaks for the legion. She sits in the window, for the light, with a hundred and fifty men's cloaks behind her in a heap, and she knows whose each of them is by how it has been torn.

Her name is Fusca. She was somebody's slave, and they freed her. She has the paper in a tin, and she will show it to you, if you ask, as other women show you a baby.

Yours was torn down the back, from the neck to the hem. She turned it over. "You were running away," she said. You told her that you had been climbing over something. "Away from what?" she said; and you found that you were telling her. She sewed all the time, and did not look up. It took an hour. It was not a long tear.

She would not take the coin. She said that you could tear it again, if you liked.` },
  zosime: { title: 'Between the songs', text: `In Antioch there is a street with a roof on it, two miles long, and lamps all night, and off that street there is a tavern called the Quince, where a woman sings.

She is not beautiful. You were quite sure of it, for about the first half of the first song. She is called Zosime. She sings with her eyes open, and she looks at people, and it is a low, rough sort of voice, like something being dragged over sand; and men with rings on, who have come in to be seen, forget to hold up their hands.

Between the songs she drinks hot water. She sat down at your table to drink it, because there was a chair. She asked you what the mountains were like. Nobody else in that city had asked you. You said that they were cold, and then you said some other things. She listened to it right to the end, and went back and sang.

You think that some of it was in the song.` },
  joanna: { title: 'What oil costs', text: `At the harbour market in Caesarea there is a row of oil-sellers. The Greeks buy from the Greek, and the Jews buy from the Jews, and at the end there is Joanna, whom they all buy from, when they think that nobody is looking, because hers is the best.

She knows everything. She knew that your cohort was coming before the cohort did. She is thirty, or thereabouts, and has buried a husband, and she has a way of putting her head on one side while you are talking, as though she were listening for a crack in a jar.

You bought a small flask from her. You came back for another. By the fifth she said that either you were frying something remarkably large, or you were lonely, and that in either case it would be cheaper to buy it by the jar.

She does not like Romans. She has told you why; it took most of an afternoon. She had brought out a second stool.` },
  cassia: { title: 'The inn at Verona', text: `There is an inn at Verona with a bush over the door, and there is an army in it. Last month it was a different army.

Cassia feeds whichever it is. It was her husband's inn. He went out to argue with some cavalry about a cow. She has a big, slow, handsome face, and arms like a baker, and she has put up a notice over the hearth which says that the house has no opinions.

You helped her to get a drunk centurion down the stairs. You took the feet. At the bottom she stopped to get her breath, and laughed, and it changed the whole of her face; and you saw that she had probably not done it for some time, and that she had surprised herself.

There was a bowl of soup in front of you that night. Nobody else had one. "He's mending something for me," said Cassia, to the room. And so you went and looked for something to mend.` },
};

/** The home she would make with him, the winter after, or the one after that. */
export const WOMAN_HOME: Partial<Record<WomanId, string>> = {
  tancorix: 'Tancorix would make a home with you. She put it to you as she would have put it to a brewer. There is a house in the colony, or there will be when it has got a roof, and she would want a yard for the barrels. The dog comes too.',
  louba: 'Louba would make a home with you, over the wine shop, up a stair like a ladder. She has worked it out in chalk. There is a column for you on the back of the door, and she has left it blank, and she says that you had better think about what goes in it.',
  chreste: 'Chreste would make a home with you. She has two rooms behind the wharf, and no debts. She has considered it, she says, from both sides, and it does not add up; and she would like to do it all the same. She looked more frightened than you have ever seen her.',
  myrto: 'Myrto would make a home with you. She has a room up above the harbour, and it smells of fish, and she says that you will stop noticing it. Her brothers have been to have a look at you. There are five of them. They walked all the way round you, and one of them felt your arm.',
  fusca: 'Fusca would make a home with you. She has one room and the window. She says that she has never in her life had anybody that she chose, and that she would like to see what it was like. She was threading a needle, and it took her several tries.',
  zosime: 'Zosime would make a home with you. It would have to be in the mornings, she says; it is when she is alive. She has a roof, and a fig tree in a pot. You have seen her without the paint now. She asked you what you thought, and you said that she looked tired, and it seems to have been the right answer.',
  joanna: 'Joanna would make a home with you. She has told you every reason against it: your gods, and her brother, and what the street will say. There were eleven. She counted them on her fingers and went on to yours. And then she did not let go of the hand.',
  cassia: 'Cassia would make a home with you, at the inn, in the back, where it is quiet, between armies. She will not take down the notice. But she says that she has, after all, been found to have one opinion.',
};

const go = 'Go. He does not ask twice.', stay = 'Stay where you are.';

/** What she asks for: 300 sesterces, or his word, or no. */
export const WOMAN_WANT: Record<WomanId, OwedScene> = {
  velvinna: { title: 'The oven', text: ({ near }) => `${near ? 'Velvinna has made you your dinner, and she has not burnt it, and she has not said that you are late. So there is something.' : 'Velvinna has got Camulorix\'s clerk to write to you. She has made him put down exactly what she said, and it begins, "Are you eating."\n\nThen there is the real thing.'}

It is her mother. She still has the oven, by the gate. She has it every morning, at her age, and she cannot see. She has not told anybody. She has been doing it by the heat on her face. Not long ago she put her arm in up to the elbow, looking for a loaf, and did not find out until she could smell it.

"She says that it is nothing," says Velvinna. "She says that Camulorix will see to it. Camulorix says that he will see to it." For three hundred there is a girl who would do the oven, and see to the arm, and not say that she had been paid.`, answers: {
    pay: { label: 'Send the money for the girl.', one: 'The girl is called something that you cannot say. The old woman shouts at her from morning until night, and has not been so happy for years. She tells everyone that she has taken in a poor, stupid child, out of kindness. Velvinna kisses you, quite hard, on the ear.' },
    promise: { label: 'Promise her that you will see to it.',
      clean: 'You get word to a cook that you know at the fort; and the cook\'s man\'s wife wants somewhere warm to sit with her baby. She does the oven. It costs you a flitch of bacon, sent up in a cart. "You said that you would," says Velvinna. She says it again, a bit later, to herself.',
      price: 'You find a woman to do it for one month in two. In the other month they manage. Velvinna thanks you. She has started getting up before it is light, and she thinks that you are asleep.',
      wrong: 'You mean to. There is a march, and then there is an inspection, and you had quite thought that you had written. Then it is the other arm. "You could have said no," says Velvinna. "I would have done something, if you had said no."' },
    refuse: { label: 'Tell her that there is nothing to spare.', one: '"No," says Velvinna. "I know." She says it in Latin. She has not talked Latin to you for a year.' },
  } },
  tancorix: { title: 'The seed', text: ({ near }) => `${near ? 'Tancorix does not ask for things, as a rule. She puts down two cups and sits opposite you, like a man who has come about a horse.' : 'Tancorix has sent you a message by a carter. He gives it to you standing to attention. She had told him to.'}

Her sister's people, up the valley, have eaten the seed corn. She wants you to understand what that means. They knew what they were doing; they sat round it for two days first. It was that or the children. So there will not be a harvest, and so there will not be a next year.

She has sold a barrel. She has sold the cart. It wants three hundred more to sow the lower field. "I am not asking for me," says Tancorix. ${near ? 'The dog has put its chin on your foot.' : 'The carter adds that there was a dog, and that it had looked at him.'}`, answers: {
    pay: { label: 'Send them the money for the seed.', one: 'You pay for it, and they sow. In the summer you are taken to see it: a field, about up to the knee, quite ordinary. An old man takes you all along the edge, and introduces you to it. Tancorix does not thank you. She has given the good cup to you ever since.' },
    promise: { label: 'Promise her that they will have their seed.',
      clean: 'You ask everybody. You ask the granary clerk, and the clerk remembers that sometimes the sacks get wet; and what is wet has to be written off. Four of them get wet. She is standing at the head of the valley when the mule comes up. "Well," she says, and that is the whole of it, and you would not change it for a speech.',
      price: 'You get them one sack. They sow the top corner. "It is a corner," says Tancorix. She is a just woman. It is a corner.',
      wrong: 'You had promised, and you could not. You had to go up and tell them so. They were polite. They had swept the floor. She walks home in front of you, and the dog walks with her.' },
    refuse: { label: 'Tell her that you cannot.', one: '"Then you cannot," says Tancorix. She drinks off her cup, and then she drinks yours.' },
  } },
  louba: { title: 'The brother-in-law', text: ({ near }) => `${near ? 'Louba is adding up the door. She has done it three times; you can tell by the chalk on her nose.' : 'Louba writes a letter as she does the door, in a column.'}

Her husband had a brother. He has been to see her. He says that the shop was never the widow's: it was the family's, and he is the family. He has a paper. It may be a real one. He has a friend at the altar, one of the clerks, who will find that it is a real one, for a consideration.

But he drinks, and he is lazy, and he would rather have three hundred now than a shop, for he would have to get up in the morning. "It is cheap," says Louba. "I have looked at it from every side. I have not got it." She has written it at the foot of the column that has your name on it, and has put a small question mark.`, answers: {
    pay: { label: 'Pay off the brother-in-law.', one: 'He signs. She holds the lamp for him. When he has gone she wipes your column off the door, from the top to the bottom, with a wet cloth, and stands looking at the place. "There," says Louba. "Now I shall have to learn to do it without."' },
    promise: { label: 'Promise her that you will deal with him.',
      clean: 'You take two of the section, and have a drink with him. You ask him to tell you about his brother. He cries. He had been fond of him; nobody had asked. He gives you the paper to light the lamp with, and he comes in on feast days now, and he pays.',
      price: 'You have a word with him, and he goes away. He has gone as far as the corner. He is seen there, now and then, looking at the sign. Louba has moved the bed so that she can hear the stair.',
      wrong: 'You frighten him, and he goes straight to his friend the clerk. She has had to pay the pair of them. It is up on the door, under your name, and it is not in chalk. She has scratched it.' },
    refuse: { label: 'Tell her that you have not got it either.', one: 'She nods, and rubs out the question mark with her thumb. It leaves a smear. She seems to be looking at that.' },
  } },
  chreste: { title: 'The other half of the sum', text: ({ near }) => `${near ? 'Chreste has laid two books on the table, side by side, and has sat down in front of them with her hands in her lap.' : 'Chreste\'s letters are always the same length. This one is longer.'}

She has a sister. You did not know. She tells you as though it were an error that she had found in her own accounts. There were two of them, in the merchant's house, and one of them could add. So one of them got out.

It is not that he is cruel to her. He is a fair man. He has put a fair price on her, and it goes up a little every year, as she learns to do more things. Chreste has very nearly caught up with it twice. She is three hundred short, and he does his prices at the new year.

"I have never borrowed," says Chreste. "I lent. I know what it does to people."`, answers: {
    pay: { label: 'Give her the three hundred. It is not a loan.', one: 'She enters it under Gifts. She has to rule a new page for it. The sister comes to stay. She is loud, and sings, and cannot add; she has broken two dishes, and Chreste keeps walking in and out of the room to look at her.' },
    promise: { label: 'Promise her that you will get him to come down.',
      clean: 'You go to see the merchant in your belt and your decorations, and are pleasant to him, and look at everything for a good while without saying what for. He had not known that Chreste had friends. He finds that he had added it up wrong. "He never adds up wrong," says Chreste. She is looking at you in a new way, as if there might be a page that she had missed.',
      price: 'He comes down by fifty. He gives it to you as though it had come out of his side. Fifty is fifty, says Chreste, and writes it in. She does not say how many new years that makes.',
      wrong: 'You go to see the merchant. He sees that somebody wants her; and the price goes up that same day. Chreste shuts the book. "I ought to have told you not to," she says. "I thought that you would know."' },
    refuse: { label: 'Tell her that you have not got it.', one: '"No," says Chreste. "I had put you down as doubtful." She means it kindly. She draws the line under it, with the ruler, quite straight.' },
  } },
  myrto: { title: 'Five brothers', text: ({ near }) => `${near ? 'Myrto has come home without shouting to anybody on the stairs. You put down what you were doing.' : 'Myrto cannot write, and so she has shouted it at a man who can. He has tried to keep up. There are whole lines that are only names.'}

It was the wind from the north. It came down on them in the night, off the point. All five of the brothers got in. She says all of their names, to be quite certain of it. The boat did not, and the nets were in the boat.

So there are five big men, sitting on the harbour steps with their hands hanging down, being looked at. It is worse than if they were drunk. She has been feeding them out of what she sells, but it has to come out of a boat before she can sell it. "Three hundred is half a boat," says Myrto. "With half a boat they can go and borrow the other half. You can\'t borrow a boat when you have not got any of it."`, answers: {
    pay: { label: 'Buy them half a boat.', one: 'It is painted blue, and it has an eye on each side of the bow, so that it can see where it is going. They have made one of the eyes the wrong colour. It is yours, they say. All five of them want to kiss you, and you have to sit down for it. There is no question any more of paying for fish.' },
    promise: { label: 'Promise her that they will have a boat.',
      clean: 'You find them one. It belonged to the customs, and had been taken off a smuggler, and it needed only to be asked for by somebody who did not seem to want it. It is faster than any honest boat in the harbour. Her brothers do not ask you about it. They are rather pointedly not asking each other.',
      price: 'You get them taken on, all five, to row for the fleet, by the month. They are fed. They come up the steps in the evenings in a row, quite silent. Myrto says that it is a good thing you have done. She says it in the kind of Greek that is used for giving orders.',
      wrong: 'You had thought that a man you knew would do it. He had thought that you were joking. By then she had told the whole harbour. She has the third step to go and stand on in the morning, with the knife, and all of them know. "You should have said it in Latin," Myrto says. "Then I would not have understood."' },
    refuse: { label: 'Tell her that you cannot do it.', one: 'She says something about you to the ceiling. It is too quick for you to follow, and you do not ask her for it again slowly.' },
  } },
  fusca: { title: 'The mistress', text: ({ near }) => `${near ? 'Fusca bites off the thread. She says that she wants to ask you something, and that you will think she is a fool.' : 'Fusca has had a letter written, and she says at the start of it that you will think she is a fool.'}

It is about the woman who used to own her. She is old now. The husband died, and the sons have got the farm, and have put her in the room over the byre. There is no fire in it. Somebody had come by, and had told Fusca as a piece of good news.

"She used to hit me with a hairbrush," says Fusca. "There was a side for every day, and a side for when she was angry." She has turned the tin over, and she is looking at the bottom of it. "But she sat up with me when I had the fever. She did not have to do that. You could get another girl for less than the doctor."

It would be three hundred, for a fire, and a woman to go in to her, until the spring. She does not think that it would be longer than that.`, answers: {
    pay: { label: 'Pay for the old woman\'s fire.', one: 'She goes herself, to see it lit. When she gets back she puts something on the table, and it is a hairbrush, with a silver back. "She gave it to me," says Fusca. She does not know what to do with it. In the end she uses it; and she does her hair in the window, slowly, where people can see.' },
    promise: { label: 'Promise her that you will arrange something.',
      clean: 'You go to call on the sons, with some of your friends, and admire the farm. You ask where their mother sits. By the evening she has been moved downstairs, next to the oven, in the good chair. "What did you say to them?" says Fusca; and you tell her that you only asked. She laughs until she has to put down the needle.',
      price: 'You get some firewood sent up to her, off the back of an army cart. It lasts until the end of the month. Fusca says that a month was a month. She is mending something of yours that was not torn.',
      wrong: 'You had meant to see to it, on your next free day. The man who comes by comes by again, and it is not good news. "It\'s nothing," says Fusca. "She was only a woman who used to hit me." She has sewn the sleeve shut, and has to unpick it.' },
    refuse: { label: 'Tell her that she owes that woman nothing.', one: 'It is quite true, and she says so. She has taken the paper out of the tin and is reading it. She cannot read. She is looking at where it says her name.' },
  } },
  zosime: { title: 'The boy who washes the cups', text: ({ near }) => `${near ? 'It is still morning, and Zosime is up. She has not even had her water.' : 'Zosime has sent you a song. There is a letter on the back of it.'}

There is a boy at the Quince who washes the cups. Nobody knows whose he is. He sleeps under the counter. She has been bringing him things to eat; and he has been bringing her things, too, bits of broken glass that he has picked up behind the glass-blowers' yard. He holds them up to the lamp for her, one after another. He does not talk much. He says what colour they are.

One of the glass-blowers will take him, if somebody will pay to have him bound: three hundred, and seven years. Otherwise there is a man who has begun to come in the evenings, and who does not look at the singing. He asked yesterday what the boy cost.

"I would have done it," says Zosime. "I bought the dress." She has the dress on her knees. She has been trying to work out what it would fetch.`, answers: {
    pay: { label: 'Have the boy bound to the glass-blower.', one: 'He goes, with all his bits of glass in a bag. She sings badly that night and does not care. After a year a boy comes in at the front door, with burnt hands, and puts down a cup on her table. It leans. It is the green that comes just before it gets dark. She will not let anyone wash it.' },
    promise: { label: 'Promise her that nobody will touch him.',
      clean: 'You sit in the Quince for four nights, next to the man who does not look at the singing, and you do not look at it either. On the fifth he does not come. And the glass-blower, who had been watching, says that a boy with such friends could have three years to pay. Zosime puts her head down on the table. You think that she is laughing.',
      price: 'You see the man off. There will be another, she says; there is a whole city of them. The boy has been moved up to her roof, beside the fig tree. He has hung up the glass in it. She has to sleep now with one ear open.',
      wrong: 'You had said that you would be there. It was only the one night that you could not come. She does not tell you about it. She says that she has been thinking of leaving that song out.' },
    refuse: { label: 'Tell her that there are a thousand boys.', one: '"Yes," says Zosime. "It is a big place." She gets up, and waters the fig tree. She has already watered it.' },
  } },
  joanna: { title: 'Her brother\'s house', text: ({ near }) => `${near ? 'Joanna has put your dinner down in front of you, and has sat down on the other side with her arms folded, to see that you eat it before she says anything.' : 'Joanna writes that she is well, and that the oil is dear, and that you are not to worry. You turn it over at once.'}

It is her brother. He has gone up into the hills. You are not to ask her which hills. He had been listening to a man who said that God was about to do something. He told his wife that he would be home by the Sabbath; he did not tell her which.

There is the wife, and there are four children, and there is his mother, who is also Joanna's. The collector has been, and did not find the brother; and so he has taken the donkey. It wants three hundred to see them to the harvest.

"I know what you are," says Joanna. "I know what he is. If you ever met him you would have to kill him, or he would have to kill you. I am only talking about the donkey."`, answers: {
    pay: { label: 'Send the money to her brother\'s house.', one: 'The donkey is brought back, and everyone in the village comes out to look at it. They have been told that it was from a cousin in Alexandria. A long time after, a man goes past the stall, thin, with a cloth over his face, and he puts down a fig in front of Joanna, and one beside it. She gives you yours without a word.' },
    promise: { label: 'Promise her that they will be let alone.',
      clean: 'You know a man at the tax office. He owes you for something. He finds that there are two men of that name, and that this one has paid. "You told a lie for them," says Joanna. She thinks about that. "It was quite a good one," she says; and she gives you the corner piece.',
      price: 'You get them the donkey back. You do not get them the rest of it. She thanks you for the donkey. She says that it is a very good donkey. You had not known that a person could say it like that.',
      wrong: 'You ask about it in the wrong office. They had not known until then that he had gone to the hills. They send somebody round to the house, to talk to the children. "I should have cut out my tongue," says Joanna. She does not say that it should have been yours.' },
    refuse: { label: 'Tell her that you cannot be in it.', one: '"No," says Joanna. "You can\'t." She had known it. She takes away your plate, though you had not finished.' },
  } },
  cassia: { title: 'From Cremona', text: ({ near }) => `${near ? 'Cassia has not told anybody in the kitchen what to do since the morning, and so they have all stopped doing it.' : 'Cassia has written to you herself. She writes as she cooks, large, and there is some gravy on it.'}

She was born at Cremona. She has a father there, and two aunts, and a great many cousins, and there have been two armies through it. The first lot ate the winter wheat. The second lot looked for the first lot under the floors.

A cousin has walked here to tell her. He is in the scullery, eating, and he has not looked up yet. They could get by until the summer on three hundred. The aunts have been boiling a harness.

"I've had this inn full of them, every day," says Cassia. "I've stood there, and I have given them more bread." She turns round, and looks at the notice over the hearth.`, answers: {
    pay: { label: 'Send the cousin home with the money.', one: 'He goes home with it sewn into him in five places, and a ham. Her father sends back word that they are well, and that he always said that she ought to have married a soldier. He never said it. He said the opposite, for years. Cassia tells everyone who comes in.' },
    promise: { label: 'Promise her that you will get food to them.',
      clean: 'There is a wagon of flour that was meant for a cohort that no longer exists. You have it turned round. It takes a good deal of shouting, at one bridge, and a certain amount of wine. She has climbed up on a chair when you get back, and she is taking down the notice.',
      price: 'You get a mule through, with what a mule can carry. The aunts have sent you their blessing, and a list. Cassia reads it. She folds it up. "Well, they\'re alive," she says. "They\'re complaining."',
      wrong: 'You had a wagon. A tribune saw it, and now he has a wagon. The cousin waits for three days, and then he thanks you, and starts to walk back. She has given him all the bread that there is, and there is nothing for the army, and she tells them so.' },
    refuse: { label: 'Tell her that everyone is hungry.', one: '"So they are," says Cassia. She goes in to the kitchen; and you can hear her telling them what to do, one after another, in quite an ordinary voice.' },
  } },
};

/** The night a child is born, and the patron's man at the door. */
export const WOMAN_TEST: Record<WomanId, OwedScene> = {
  velvinna: { title: 'The night of the child', text: `It is the second watch, and it is raining, and Velvinna has hold of your wrist. She has a good grip. It is all those years of the oven.

She is swearing, in Celtic, slowly and with great distinctness. She has taught you all of those words herself. The midwife says that it will be before it gets light, and that you are in the way.

There is somebody knocking. It is a man from Volusenus. He is wet, and civil, and he has a horse for you. There is a thing that has to be done tonight, and by you, and your patron is sorry about the hour. He does not say what it is. He looks past you into the room, and then he looks at the rain.

"No," says Velvinna. She has not turned her head.`, answers: {
    go: { label: go, one: 'It was only a letter, in the end, and a man at a crossroads who had to be told something. Volusenus says that he knew that he could count on you. When you get back it is light, and there is a fire, and someone small and red is asleep. "This is your father," Velvinna tells it. "He is a Roman. They come afterwards."' },
    stay: { label: stay, one: 'You tell the man that you are ill. He listens to what is coming out of the room, and says that he is sorry to hear it, and that he will say so. He says so. Volusenus had been counting on you. But you have bruises on your wrist, five of them, for a week, and you were there; and she lets you be the one to hold the lamp.' },
    send: { label: 'Send one of the section in your place.',
      clean: 'He goes like an arrow, and does it, whatever it was, and is back for his breakfast. Volusenus never knew the difference until he was told, and he was amused. And Velvinna has had her child, and has got you by the wrist still. She says that you may have it back when she has finished with it.',
      price: 'He goes. He finds a crossroads, and the wrong one. It is all put straight, by somebody else, next day; and Volusenus remarks that he had thought he was sending for you.',
      wrong: 'He does not understand it, and so he comes back to ask. He stands dripping in the door, at just the wrong moment, and wants to know which crossroads; and you go out to tell him. It is only for as long as that takes. It is long enough. "Was it a nice crossroads?" says Velvinna.' },
  } },
  tancorix: { title: 'The night of the child', text: `Tancorix is walking up and down. She will not lie down. She says that cows do not.

The dog has been put out, and is singing about it. The women have come, three of them, and have looked you over, and have given you a bucket to hold. You have no idea what is supposed to be in it.

And at the door there is a man from Volusenus. He has brought a horse, and a lantern. He says that it is tonight, and that it is a matter of some delicacy, and that your patron asked for you by name.

Tancorix has stopped walking. She has one hand flat on the wall. She does not say that you are not to go. She looks at you as she used to when you had said something about the beer.`, answers: {
    go: { label: go, one: 'You put down the bucket. It takes until noon, and it is done well, and Volusenus will remember it. She is sitting up when you come in, drinking beer, with the child along her arm like a loaf. One of the women hands you the bucket back. Nobody laughs, and that is what is the matter with it.' },
    stay: { label: stay, one: 'You tell him that you are holding a bucket. He carries this back to your patron, exactly as you said it, and your patron does not think that it is so funny as all that. It goes on until dawn. You find out what the bucket was for. "He stood," says Tancorix to the women; and they pour you some of the good beer.' },
    send: { label: 'Send one of the section in your place.',
      clean: 'You send a man who can hold his tongue. He holds it so well that he will not tell you either. Your patron is quite content. You are there when it cries; and so is the dog, which has got in through the roof.',
      price: 'You send a man, and he does it, more or less, and with a good deal of noise. "Of some delicacy, I believe I said," writes Volusenus. But you were there, and she knows it.',
      wrong: 'He gets lost, and falls into something, and is brought back here on a hurdle, singing. They have to put him somewhere. They put him in the bed, since she is not using it. She stands and looks at the two of you.' },
  } },
  louba: { title: 'The night of the child', text: `The Rhine is over the board. It is all down in the shop, turning round, with the stools on it, and Louba is upstairs, and she is counting.

It helps her. She counts between them, and she is telling the midwife what they come to. They are getting to be smaller sums. She has some chalk in her hand, and has not noticed.

Somebody is calling from the river stairs. It is a boat, with a lantern; and there is a man in it, from Volusenus. He has come for you. He is to take you over tonight, and to bring you back when it is done.

"How long?" calls Louba. The man says that he could not tell you. "Ninety-one," says Louba. "Ninety-two."`, answers: {
    go: { label: go, one: 'You go down the stair and into the boat. It is a good piece of work, and Volusenus says as much, in writing. When you get back the river has gone down. There is a line of chalk on the wall over the bed, that goes on and on, with a stroke for each; and it is only quite near the end that it gets hard to read.' },
    stay: { label: stay, one: 'You shout down that you are not coming. He says that he will have to tell them that; and it is told, and it is not forgotten. She has got to three hundred and six when it is born. She looks at the ceiling. "Carry one," says Louba, and she begins to laugh.' },
    send: { label: 'Send one of the section in your place.',
      clean: 'You drop a man into the boat out of the window. He does very well. Your patron hears that it was the river that kept you. Louba says that you may put that in the column, on the other side: one night.',
      price: 'The man you send is sick in the boat, and on somebody\'s shoes, and they turn out to have been the shoes that mattered. Volusenus is told about the shoes. But you were here for all of it, up to three hundred and six.',
      wrong: 'You have to go down to explain to him what he is to say, and the boat drifts, and you are in it. You are gone for an hour. They were not even the right words. She had stopped counting, when you got back. She had got to the end of it.' },
  } },
  chreste: { title: 'The night of the child', text: `Chreste has everything ready. There is a list of it, on the wall, in the order in which it will be needed. She is lying quite still under the list, as white as the wall, and is finding that it does not go by the list at all.

"I had put down six hours," she says. "It is eleven." She says it as though there would have to be an enquiry.

There is a man at the door. He has Volusenus's ring to show you. There is some business that will not keep, tonight, in the city, and there is a carriage waiting for you, with its lamps out.

Chreste has shut her eyes. "You had better go," she says. "It would be worse for you not to. I have worked it out." And she has hold of the end of your belt.`, answers: {
    go: { label: go, one: 'She had said to go; and so you go. Volusenus calls you the one man he can rely upon. She has the child in a drawer, when you get back, on a cushion, and she has written down the hour and the weight. "I did say so," says Chreste. "I was right. It was quite the best thing to do." She is looking at the book.' },
    stay: { label: stay, one: 'You tell the man that you cannot. He asks if that is the message. You say that it is. It costs you something, with Volusenus, and she could tell you how much, to the coin. It is a girl. "It was the wrong decision," says Chreste. She has not let go of the belt. She is crying, and it is running into her ears.' },
    send: { label: 'Send one of the section in your place.',
      clean: 'You send a man with a good plain face, and he does it, and he gets a carriage ride, and he talks about it for years. Your patron is satisfied. "I had not thought of that," says Chreste. She is quite struck by it. "There was a third column."',
      price: 'He does it badly. There is a note from Volusenus the next day, and it is one line long. Chreste reads it, and says that on the whole you are still a little ahead.',
      wrong: 'He has lost the carriage. You did not think that a man could; and you have to go out and look for it. It takes an hour. "Twelve and a quarter," says Chreste, when you come in. "You were here for eleven and a half."' },
  } },
  myrto: { title: 'The night of the child', text: `All of the harbour knows that it is tonight. You could hear her from the lighthouse.

The five brothers are sitting on the stairs, one to a step, in order of size. They get up each time that you go past. Myrto is calling on several gods, and on you, and is telling all of you the same thing.

There is a sixth man on the stairs, at the bottom. He has clean shoes. He has come from Volusenus; and he has to raise his voice to tell you about it. There is a ship, and there is somebody on it, and he must be spoken to before it sails, and it sails tonight.

The brothers look at him. They look at you. The biggest one moves his feet, not much, so that there is room to get by.`, answers: {
    go: { label: go, one: 'You get past the brothers. You speak to the man on the ship; and it has mattered, and Volusenus will see that you do not lose by it. They are all still sitting there when you come back. This time they do not get up. "It is a boy," says the smallest. "He has already asked where you were." They have taught her to say it slowly, so that you will understand.' },
    stay: { label: stay, one: '"Tell him that the wind has changed," you say; and the brothers stand up, all five, and the man with the clean shoes goes to tell him. Volusenus is not used to being told about the wind. But you are let in, towards the end. She breaks two of your fingers. She says that you may count it as the last obol.' },
    send: { label: 'Send one of the section in your place.',
      clean: 'You send a man, and the second brother goes along to do the talking. The ship sails, and he has been spoken to. Nobody has ever quite found out what was said, but Volusenus gets a barrel of tunny out of it, and is delighted. And you heard it cry.',
      price: 'You send a man. He speaks to somebody on a ship. It was the next ship. It is all explained, later, and Volusenus says that he would sooner have had you; and Myrto says that he could not.',
      wrong: 'He is back again, and he says that they will not talk to anybody but you. You have to run. The ship has gone. So you have not done that, and you were not here for this. She has told all of the harbour by the morning, step by step, beginning with the top one.' },
  } },
  fusca: { title: 'The night of the child', text: `Fusca does not make any noise. She was brought up not to. She is lying with a piece of somebody's cloak between her teeth, looking at the window, and there is sweat running down into her hair.

"She ought to shout," says the midwife. "Tell her that she can shout."

You tell her. She shakes her head.

Someone is tapping at the shutter. He begs your pardon. He is Volusenus's man. Your patron wants you, now, tonight, for an hour or two; it is a question of a door that has to be stood beside. He is sorry to come to the window.

Fusca has looked round at you. She has taken the cloak out of her mouth. "You do have to go when they send for you," she says. "I know that."`, answers: {
    go: { label: go, one: 'You stand by a door until morning. It is a good door; there were people behind it who will be consuls. Volusenus grips your arm. When you get home the child has been washed, and is in the window. "She never made a sound," says the midwife. She will not look at you. "Not one. I have never heard anything like it."' },
    stay: { label: stay, one: '"No," you tell the man. "I don\'t have to." He is not used to it, and your patron is even less. You go back, and get hold of her hand. She is staring at you. And then Fusca opens her mouth, and shouts; and it stops the carts in the street. She does it again. You would say that she was enjoying it.' },
    send: { label: 'Send one of the section in your place.',
      clean: 'Any large man will do to stand by a door. You send the largest. He is thanked for it by a consul, who takes him for you, and Volusenus lets it go. "You sent somebody," says Fusca. It is an idea that she had not met before, from that side.',
      price: 'You send a man to stand by the door. He leans on it. It opens. You will be hearing about that for some time, from Volusenus. But Fusca has you there, and that is what she tells people.',
      wrong: 'He goes to the wrong door, and then he comes back to the window, to ask. There is a good deal of whispering through the shutter. You had only your back to her. When you turn round it is over, and she has put the cloak back in her mouth.' },
  } },
  zosime: { title: 'The night of the child', text: `She has sung through the first half of it. The midwife had not met that before. The street is full of people, standing about under the window, who think that it is a feast.

Then she stops. It is a good deal worse when she stops.

There is a man who has come up through the crowd, and he has a little silver token from Volusenus. There is a house on the island, and a gentleman in it, who is leaving Antioch tonight in a hurry. Your patron would like someone to be with him until he has gone. He would like it to be you.

"Is it a good part?" says Zosime. She has no voice left at all; it is only breath. "Is it better than this one?"`, answers: {
    go: { label: go, one: 'The gentleman leaves. He was grateful, and Volusenus is more so. When you get back the street is empty, and there are flowers all over the step, that people had thrown. The child is in with the fig tree. "They clapped," says Zosime. She sounds as if she had swallowed sand. "I looked to see where you were sitting."' },
    stay: { label: stay, one: 'You tell him that you are at the theatre. He takes it for a yes, and there is a misunderstanding about it, and Volusenus is put out for months. She cannot sing, so you do it. You know one song. It is about a mule. The people in the street are extremely kind about it; and by the ninth verse there are three of you.' },
    send: { label: 'Send one of the section in your place.',
      clean: 'You send a man who has never been in a house with a floor like that. He is so struck by it that he does not say a word all night, and the gentleman tells Volusenus that he has never been so tactfully looked after. Zosime has her hand in your hair. She pulls it when it is bad.',
      price: 'You send a man, and he helps the gentleman to pack. He has helped himself, too, to a spoon. Volusenus has had a letter about the spoon. But you were in the front row, says Zosime, and you stayed to the end.',
      wrong: 'He will not go without you to the door of it, and you say that it is only over the bridge. It is quite a long bridge. "I got through the last verse," says Zosime, when you come in. "It went very well. You would have liked it."' },
  } },
  joanna: { title: 'The night of the child', text: `The house is full of women, and none of them approves of you. There is a mother, and a mother's sister. There is a neighbour who has come on purpose. They step round you, as they would step round a pillar that some Roman had put up.

Joanna is giving orders, from the bed. She has corrected the midwife twice.

There is a knock, and all of them stop, and look at the door; it is how they look at any door, here, at night. But it is only a man from Volusenus. You are wanted, at once, at the harbour. It is something about a list, that has got to be on a ship by the morning, and that nobody else must see.

"He is going," says the mother's sister. She sounds quite satisfied. "You see? They whistle, and he goes."`, answers: {
    go: { label: go, one: 'The list is on the ship. Volusenus says that you do not know what you have done for him. You do not; and you hope that there was nobody on it whom you had met. The house is quiet, when you get back. They have all stayed, to see your face. Joanna gives you the child to hold. "She has a name," Joanna says. "We had to manage without you."' },
    stay: { label: stay, one: 'You shut the door on him. You hear him stand there, and then you hear him go off, and you know that you have lost something by it. Then the neighbour gets up, and moves her stool over a little; and there is room for you to sit down. Towards morning the mother\'s sister hands you a piece of bread, without looking at it.' },
    send: { label: 'Send one of the section in your place.',
      clean: 'You send a man who cannot read. It is just what was wanted, as it turns out. Volusenus thinks that it was clever of you. And you are there, against the wall, like a pillar; and when it cries, the first thing that Joanna does is to look and see whether you are still holding up the roof.',
      price: 'The man you send can read. He tells everybody in the wine shop who was on the list. Volusenus is icily polite about it for a season. "You stayed, though," says Joanna. She is cutting you the corner piece.',
      wrong: 'He comes back with the list, and has had it open, and he wants to know what one of the words is. He reads it aloud, in front of them all. It is a name. The neighbour gets up, and takes her shawl; and it is only then that you hear the child, and nobody has told you when.' },
  } },
  cassia: { title: 'The night of the child', text: `There are forty men asleep in the inn, and Cassia has told them that the first one to wake up can boil the water. They have all been awake for hours. They are lying there with their eyes shut.

She has been in the kitchen until just now. She had wanted to see to the bread. Now she is holding on to the bedpost, and it is an old one, and it has begun to come away.

There is a rider in the yard. He is from Volusenus. There are men meeting tonight at a farm, two miles out, to settle which way a cohort will jump; and it would help if they could see a face that they knew. It would help your patron a good deal.

"Which side?" says Cassia, through her teeth. The rider begins to tell her. "No," she says. "I meant which side of the bed is he going to stand."`, answers: {
    go: { label: go, one: 'You go, and they see your face, and the cohort jumps the right way. Volusenus says that history will hear of it. When you get back there are forty men tiptoeing about with buckets. One of them has been crying. "She\'s a fine one," he tells you, "she\'s got your chin." He had held the lamp. You find that you would like to kill him.' },
    stay: { label: stay, one: 'You take the left side. The rider goes back without you, and the cohort jumps the other way, and that is put down to your account. The bedpost comes off at about the fourth hour. You have still got it; it has marks in it. Forty men get to their feet, when they hear, and cheer, and a bit of the ceiling comes down.' },
    send: { label: 'Send one of the section in your place.',
      clean: 'You send a man with an honest face, and it turns out that they had only wanted an honest face. Your patron is well pleased. And you had the left side, all night. "He was no trouble," Cassia tells the kitchen. "I hardly knew that he was there." She has you by the ear.',
      price: 'You send a man, and he falls into an argument, and it is some time before anybody can get him out of it. The cohort has decided to stay where it is. Volusenus had hoped for more. Cassia says that hers is a house without opinions, and that she did tell you.',
      wrong: 'He has taken the wrong horse. It is the horse of somebody who minds. You are down in the yard, explaining, with your hand on a man\'s chest, when the cheering starts. They have all seen it before you.' },
  } },
};

// ---- the general words: a woman who has followed him from her own country (her shop, her brothers and her
// river are not here), or the second woman of one place. {Who}: her name, or "she".
export const FOLLOWED: Record<'woman_want' | 'woman_test', OwedScene> = {
  woman_want: { title: 'News from home', text: `{Who} has had news from home. It came with a carter, who had it from a sailor, who had it from somebody at a well; and by the time that it gets to you there are only four words left in it. They have nothing left.

She tells you this with her back to you, and goes on with what she was doing. It is her own people. She does not often speak of them, and she has never asked you for anything on their account. She does not really ask now.

Three hundred would get them to the harvest.`, answers: {
    pay: { label: 'Send it.', one: 'You send it back by the way that the news had come, by a carter, and a sailor, and you do not much expect to hear. In the spring there is a jar on the step. It is from home. She smells it for quite some while before she will let you open it.' },
    promise: { label: 'Promise her that you will see to it.',
      clean: 'You ask about, and there is a man in the granaries, at that end, who was once carried off a field by somebody you know. He sees to it. "Just like that?" says {who}. You tell her that it was nothing like that.',
      price: 'You manage some of it. She sends it off; and she has put her earrings in with it, and has not mentioned that. You notice it from the side.',
      wrong: 'You say that you will find it, and then you cannot find it, and you put off telling her. She had known for a week. She had been waiting to see how long you would be.' },
    refuse: { label: 'Tell her that there is nothing to spare.', one: 'You tell her how things stand. She nods. She says that she had only thought you would want to know.' },
  } },
  woman_test: { title: 'The night of the child', text: `It has begun, and it is the middle of the night, and it is blowing. The midwife is a stranger, and does not talk much. {Who} has asked you twice what that noise is; it is only the shutter. There is nobody here for her but you.

So when somebody knocks she thinks that it is the shutter again. It is a man from Volusenus. He has come a long way to find you, and he is sorry, and it is tonight. There is a thing that your patron wants done, and he wants it done by you. The man holds up his lantern, and sees the bed, and lowers it again.

{Who} looks at the door, and then at you.`, answers: {
    go: { label: go, one: 'You do it, and you do it well, and your patron knows that he has a man here who comes when he is sent for. It is a grey sort of morning when you get back. The midwife has gone. There are two of them in the bed, and the small one is asleep. "There was nobody to tell," says {who}.' },
    stay: { label: stay, one: 'You tell him that you cannot come. He does not argue. He has children himself, he says, but he will have to repeat it; and your patron has not got any. It is born when the wind drops. You mend the shutter afterwards, for something to do, with the door open, so that you can see them.' },
    send: { label: 'Send one of the section in your place.',
      clean: 'You get one of the section out of bed. He does it as if he had been doing it all his life, and your patron is content. And you are there, holding the lamp, and being told to hold it higher.',
      price: 'The man you send does it a day late, and at the wrong house. Your patron writes to you about it, rather shortly. The letter comes in useful, to wrap the salt in.',
      wrong: 'You have to go and wake him, and tell him, and then tell him over again. She has had it with a stranger, in the time that it took. "Did he understand?" says {who}.' },
  } },
};
/** The winter they take a home together. The rules' log says "takes a woman in Camulodunum (unofficial;
 *  soldiers cannot marry)", and until 2026-12-31 so did the screen. */
export function takenLine(s: Run): string {
  const w = womanOf(s, `woman${s.pastHouseholds.length + 1}`);
  return `You and ${w ? WOMAN_NAMES[w] : 'she'} have a home in ${SAFE_CITY[s.household?.post ?? ''] ?? 'the town'}. The army is not told, and knows.`;
}
/** What comes of what she asked, when there is a sea between them. */
export const APART: OwedScene['answers'] = {
  pay: { one: 'You send it. It is a good while before you hear. Then there is a letter, and it says that they have got it, and what the weather is doing; and on the back {who} has made somebody write down a second time that they have got it.' },
  promise: {
    clean: 'You know a man who is going that way, and he owes you something. You write it all down for him, and for once a thing is done that was only written down. {Who} has it put into the next letter that you keep your word. She has had a line drawn under it.',
    price: 'You find some of it, and it goes through three pairs of hands, and two of them are honest. {Who} has a letter written to you, to say what came. She does not say what did not.',
    wrong: 'You write to everyone that you can think of, and none of them is there any more. It is most of a year before she hears that it has come to nothing. All that time she had been telling them that it was on its way.' },
  refuse: { one: 'You write that you have nothing to spare. It takes a good deal of writing. The next letter that you have from her is about other things.' },
};
