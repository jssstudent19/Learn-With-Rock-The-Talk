export interface Fallacy {
  id: string;
  name: string;
  shortName: string;
  color: string;
  description: string;
  example: string;
  whyItWorks: string;
  howToRespond: string;
  category: string;
}

export const fallacies: Fallacy[] = [
  {
    id: "ad-hominem",
    name: "Ad Hominem",
    shortName: "AH",
    color: "bg-brand-blue",
    description:
      "Attacking the person making the argument rather than the argument itself. Instead of addressing the claim, you go after the character, motive, or other personal traits of the person.",
    example:
      '"You can\'t trust Sarah\'s opinion on climate change — she doesn\'t even recycle!"',
    whyItWorks:
      "It redirects attention from the argument to the person, making it emotionally easier to dismiss their point without engaging with the actual reasoning.",
    howToRespond:
      "Point out that personal characteristics don't affect the validity of the argument. Refocus the conversation on the claim itself.",
    category: "Attack",
  },
  {
    id: "straw-man",
    name: "Straw Man",
    shortName: "SM",
    color: "bg-brand-maroon",
    description:
      "Misrepresenting someone's argument to make it easier to attack. You construct a weaker, distorted version of their position and then demolish that instead.",
    example:
      '"So you\'re saying we should just let criminals roam free without any consequences? That\'s ridiculous!" — when the actual argument was about reforming sentencing guidelines.',
    whyItWorks:
      "It creates the illusion of having refuted a position while never actually addressing the real argument, making the opponent's view seem absurd.",
    howToRespond:
      "Summarize the person's actual argument back to them and ask if you've understood correctly before responding.",
    category: "Distortion",
  },
  {
    id: "slippery-slope",
    name: "Slippery Slope",
    shortName: "SS",
    color: "bg-brand-blue-light",
    description:
      "Arguing that a relatively small first step will inevitably lead to a chain of related events culminating in a significant (usually negative) effect, without providing evidence for the chain.",
    example:
      '"If we allow students to redo this test, next they\'ll want to redo every assignment, and before you know it, grades won\'t mean anything at all!"',
    whyItWorks:
      "It exploits our fear of worst-case scenarios and creates a sense of inevitable doom, making modest proposals seem dangerous.",
    howToRespond:
      "Ask for the evidence connecting each step in the chain. Point out that each step requires independent justification.",
    category: "Causal",
  },
  {
    id: "false-dilemma",
    name: "False Dilemma",
    shortName: "FD",
    color: "bg-brand-yellow",
    description:
      "Presenting only two options or sides when more exist, forcing a choice between extremes and ignoring the full range of possibilities.",
    example:
      '"Either you support this new policy completely, or you don\'t care about student welfare at all."',
    whyItWorks:
      "It eliminates nuance and forces people into a corner, making it seem like there's only one reasonable position to hold.",
    howToRespond:
      "Identify the excluded middle ground or alternative options. Show that the situation involves more than two possibilities.",
    category: "Distortion",
  },
  {
    id: "circular-reasoning",
    name: "Circular Reasoning",
    shortName: "CR",
    color: "bg-brand-maroon-light",
    description:
      "When the conclusion of an argument is assumed in one of the premises, essentially saying the same thing twice and pretending you've proven something.",
    example:
      '"This book is trustworthy because it says so right here in the book."',
    whyItWorks:
      "It creates the appearance of a logical argument while actually providing no independent evidence, tricking listeners into thinking they've seen proof.",
    howToRespond:
      "Identify the circularity by showing that the premise and conclusion are the same claim, and ask for independent evidence.",
    category: "Reasoning",
  },
  {
    id: "appeal-to-authority",
    name: "Appeal to Authority",
    shortName: "AA",
    color: "bg-brand-gray",
    description:
      "Using the opinion or position of an authority figure as evidence in an argument, especially when that authority is not a relevant expert on the topic.",
    example:
      '"My favorite actor says this diet is the best, so it must be true."',
    whyItWorks:
      "It shortcuts critical thinking by relying on someone's status rather than the quality of evidence, exploiting our tendency to trust perceived experts.",
    howToRespond:
      "Ask whether the authority is a qualified expert on this specific topic and whether their opinion is supported by evidence from the relevant field.",
    category: "Appeal",
  },
  {
    id: "red-herring",
    name: "Red Herring",
    shortName: "RH",
    color: "bg-brand-maroon",
    description:
      "Introducing irrelevant information or a tangential topic to divert attention away from the original issue being discussed.",
    example:
      '"Why are we worrying about library funding when there are homeless people on the streets?"',
    whyItWorks:
      "It exploits our tendency to follow emotional or interesting tangents, derailing the conversation before a conclusion can be reached.",
    howToRespond:
      "Acknowledge the new topic but redirect back to the original issue. Point out that the new topic, while important, is separate.",
    category: "Distortion",
  },
  {
    id: "post-hoc",
    name: "Post Hoc Ergo Propter Hoc",
    shortName: "PH",
    color: "bg-brand-blue-light",
    description:
      "Assuming that because one event followed another, the first event must have caused the second. Also known as 'after this, therefore because of this.'",
    example:
      '"I wore my lucky socks and we won the game. The socks must have caused the win!"',
    whyItWorks:
      "It exploits our natural tendency to see patterns and causation in sequences, even when events are merely correlated or coincidental.",
    howToRespond:
      "Explain that correlation does not imply causation. Ask for a mechanism explaining how the first event could cause the second.",
    category: "Causal",
  },
  {
    id: "bandwagon",
    name: "Bandwagon",
    shortName: "BW",
    color: "bg-brand-yellow",
    description:
      "Arguing that a claim must be true or a behavior must be good simply because many people believe it or do it. Also known as appeal to popularity.",
    example:
      '"Millions of people use this product, so it must be the best one available."',
    whyItWorks:
      "It exploits our social nature and desire to belong, making us feel that going against the crowd is inherently wrong or foolish.",
    howToRespond:
      "Point out that popularity doesn't determine truth or quality. Historical examples of popular but wrong beliefs can illustrate this.",
    category: "Appeal",
  },
  {
    id: "false-cause",
    name: "False Cause",
    shortName: "FC",
    color: "bg-brand-gray",
    description:
      "Assuming a cause-and-effect relationship between two events without proper evidence, or identifying the wrong cause for an observed effect.",
    example:
      '"Ice cream sales increase in summer. Drowning accidents also increase in summer. Therefore, ice cream causes drowning."',
    whyItWorks:
      "It exploits our tendency to find causal connections even when events share a common cause or are coincidentally related.",
    howToRespond:
      "Look for confounding variables that might explain both events. Ask whether a third factor could be causing both observed effects.",
    category: "Causal",
  },
];

export interface QuizQuestion {
  id: number;
  scenario: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    scenario:
      "A politician says: 'My opponent was divorced, so how can we trust them to run the city?'",
    options: ["Straw Man", "Ad Hominem", "False Dilemma", "Red Herring"],
    correctAnswer: "Ad Hominem",
    explanation:
      "This is an Ad Hominem fallacy because it attacks the opponent's personal life (divorce) rather than addressing their policies or qualifications for running the city.",
  },
  {
    id: 2,
    scenario:
      "A teacher says: 'Either you study every night, or you will fail this class. There is no middle ground.'",
    options: ["Slippery Slope", "Bandwagon", "False Dilemma", "Circular Reasoning"],
    correctAnswer: "False Dilemma",
    explanation:
      "This is a False Dilemma because it presents only two extreme options (study every night or fail) when many middle ground possibilities exist, like studying most nights.",
  },
  {
    id: 3,
    scenario:
      "An ad claims: '9 out of 10 dentists recommend this toothpaste, so it must be the best one.'",
    options: ["Appeal to Authority", "Bandwagon", "Post Hoc", "Ad Hominem"],
    correctAnswer: "Bandwagon",
    explanation:
      "This is a Bandwagon fallacy because it argues that the toothpaste is best simply because many dentists recommend it, equating popularity with quality.",
  },
  {
    id: 4,
    scenario:
      "Someone argues: 'If we allow late submissions, next students will want to skip class entirely, and soon the whole education system will collapse.'",
    options: ["Slippery Slope", "Straw Man", "False Cause", "Red Herring"],
    correctAnswer: "Slippery Slope",
    explanation:
      "This is a Slippery Slope fallacy because it claims a small change (allowing late submissions) will inevitably lead to extreme consequences (system collapse) without evidence for each step.",
  },
  {
    id: 5,
    scenario:
      "A book review states: 'This book is accurate because the author, who wrote the book, claims it is accurate.'",
    options: ["Ad Hominem", "Appeal to Authority", "Circular Reasoning", "False Dilemma"],
    correctAnswer: "Circular Reasoning",
    explanation:
      "This is Circular Reasoning because the claim (the book is accurate) is supported by the same claim stated as a premise (the author says it's accurate), going in a circle.",
  },
  {
    id: 6,
    scenario:
      "During a debate about school funding, someone says: 'But what about the crime rate in our neighborhoods?'",
    options: ["Red Herring", "Straw Man", "Ad Hominem", "Slippery Slope"],
    correctAnswer: "Red Herring",
    explanation:
      "This is a Red Herring because it introduces an unrelated topic (neighborhood crime rate) to divert attention away from the original discussion about school funding.",
  },
  {
    id: 7,
    scenario:
      "A student argues: 'Professor Smith won the Nobel Prize, so his opinion on immigration policy must be correct.'",
    options: ["Bandwagon", "Appeal to Authority", "Post Hoc", "Circular Reasoning"],
    correctAnswer: "Appeal to Authority",
    explanation:
      "This is an Appeal to Authority fallacy because it uses the professor's Nobel Prize (likely in an unrelated field) as evidence for their opinion on immigration, a topic outside their expertise.",
  },
  {
    id: 8,
    scenario:
      "After a new principal joins a school, test scores go up. A parent concludes: 'The new principal caused the improvement!'",
    options: ["False Cause", "Slippery Slope", "Ad Hominem", "Straw Man"],
    correctAnswer: "False Cause",
    explanation:
      "This is a False Cause fallacy (specifically Post Hoc) because it assumes the new principal caused the improvement simply because one followed the other, without considering other factors.",
  },
  {
    id: 9,
    scenario:
      "A friend argues: 'You say we should invest more in public transit? So you want everyone to give up their cars entirely? That's absurd!'",
    options: ["Red Herring", "False Dilemma", "Straw Man", "Slippery Slope"],
    correctAnswer: "Straw Man",
    explanation:
      "This is a Straw Man fallacy because it misrepresents the original argument (investing in public transit) as an extreme position (giving up all cars), making it easier to attack.",
  },
  {
    id: 10,
    scenario:
      "A commercial claims: 'This energy drink is the best because it contains our exclusive proprietary formula.'",
    options: ["Bandwagon", "Circular Reasoning", "Post Hoc", "False Cause"],
    correctAnswer: "Circular Reasoning",
    explanation:
      "This is Circular Reasoning because the drink is claimed to be the best because of its formula, but being the best is just another way of saying the formula works — the claim rests on itself.",
  },
];