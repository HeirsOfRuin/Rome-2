// The career layer's public face (DESIGN 3): pure rules, ported from the kill-gate model.
export * from './data';
export * from './state';
export { play, answer, reseed, newCareer, playPolicy, type Played } from './machine';
export { POLICIES, answerFor, policySource, type Policy } from './policies';
export { power, bestStyle, moves, readChance, turnStyle, turnOptions, TEMPERS, BEATS, rpsOf, counter, kindExp, kitEdge, kitSum, beatChance, shutWhy, latinHere, readsHere, strikeChance, shoutChance, readsLevel } from './fight';
export { objectiveScore, objectiveChance, fitOf, wayOpen, bestWay } from './postings';
export { impactOf, needOf } from './sixtynine';
export { beatOf } from './threads';
export { winterOptions } from './winter';
export { meets } from './growth';
export { grade } from './grade';
export * from './names';
