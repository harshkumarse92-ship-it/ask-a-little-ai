import type { LessonSlug } from "./lessons";

export type Answer = {
  /** The question in the words a beginner would use. */
  question: string;
  /** Answers the question on its own, in one or two sentences. */
  shortAnswer: string;
  paragraphs: string[];
  simplified: string[];
};

/**
 * Each lesson's idea in words, for people who would rather read. Search engines
 * and AI tools read this too, because they can't play the games.
 */
export const answers: Record<LessonSlug, Answer> = {
  "next-word-prediction": {
    question: "How does a chatbot write its answers?",
    shortAnswer:
      "A chatbot guesses the next little bit of text, then the next, again and again. It learned to guess by reading a huge amount of text.",
    paragraphs: [
      "It’s a bit like a friend who finishes your sentence. You say, “I’m so hungry! Let’s order a…” and they say, “pizza!” They can’t read your mind. They’ve just heard you talk a lot.",
      "The words before the gap are clues. After “It’s raining. I’ll take my”, a good guess is “umbrella”. Change “raining” to “sunny” and a better guess is “sunglasses”. Clues like this are called context.",
      "It’s easy to think a chatbot looks up a ready-made answer. It doesn’t. That’s why it can sound sure and still be wrong. So check the facts that matter.",
    ],
    simplified: [
      "Some chatbots can also search the web. They still write the answer bit by bit.",
      "The little bits are called “tokens”. A token can be a whole word or a piece of one.",
      "A chatbot has thousands of tokens to choose from. It doesn’t always use its top guess.",
      "Chatbots also get extra training to be helpful.",
    ],
  },
  "learning-from-examples": {
    question: "How does AI learn?",
    shortAnswer:
      "AI learns from examples. If its examples leave something out, it can get that thing wrong.",
    paragraphs: [
      "Think of a small child who has only seen dogs. They see a cat and say, “Dog!” They aren’t being silly. They need more examples.",
      "AI is a bit like that. Say it only sees red apples. Then it may not know that green ones are apples too. Showing it red and green apples helps.",
      "It’s easy to think people type in every rule, like “apples are red”. They don’t. AI finds the patterns in its examples.",
      "A chatbot’s examples are lots and lots of text. That’s how it learns to guess the next word.",
    ],
    simplified: [
      "Real AI often needs thousands or millions of examples.",
      "Some AI learns in other ways too, like trial and error.",
      "Some AI, mostly older kinds, does follow rules that people wrote.",
      "Good examples help a lot, but AI can still make mistakes.",
    ],
  },
  "why-ai-makes-things-up": {
    question: "Why does AI make things up?",
    shortAnswer:
      "A chatbot writes words that fit, and words that fit aren’t always true. It often guesses instead of saying “I don’t know”.",
    paragraphs: [
      "It’s a bit like asking a stranger the way to the bus stop. They say, “Left, then right!” They sound sure, but they’re guessing.",
      "Ask a chatbot who wrote a book that isn’t real. It may give you a name. A name fits the question. But nobody wrote the book!",
      "Many chatbots were trained and tested a bit like players in a quiz. A guess might win a point. “I don’t know” never does. So they learned to guess.",
      "It’s easy to think a chatbot would tell you when it doesn’t know. Often, it won’t. So check names, dates, numbers and links.",
    ],
    simplified: [
      "People often call made-up answers “hallucinations”.",
      "Some chatbots say “I don’t know” more often than others.",
      "There are other causes too, like mistakes in the text it learned from.",
      "Searching the web helps a chatbot, but it can still get things wrong.",
    ],
  },
  "how-to-check-ai-answers": {
    question: "How do I check if an AI answer is right?",
    shortAnswer:
      "Look somewhere else that you trust, like an official website or a person who knows. Asking the chatbot “Are you sure?” isn’t enough.",
    paragraphs: [
      "Say your friend is sure the film starts at 8. You get there, and it started at 7. They were sure, but they never looked it up.",
      "Check most carefully when a mistake could hurt you or cost you money. For medicine, ask a pharmacist. For a train time, look on the train company’s website. A birthday rhyme doesn’t need checking.",
      "A web link doesn’t prove an answer, because a chatbot can make up links too. Open the link. Is the page real? Does it say the same thing?",
      "It’s easy to think that asking “Are you sure?” is checking. It isn’t. A chatbot may even swap a right answer for a wrong one.",
    ],
    simplified: [
      "For something really important, check in two places.",
      "Some chatbots show where an answer came from. You still need to open the page and read it.",
      "Websites and people can be wrong too. Choose ones whose job is to know.",
    ],
  },
  "how-to-ask-ai": {
    question: "How do I ask AI for what I want?",
    shortAnswer:
      "Say what you want, who it’s for and how long it should be. If the answer isn’t quite right, say what to change.",
    paragraphs: [
      "You ask a friend to buy you a shirt. It’s orange, and far too big. They aren’t being silly. You didn’t say your size.",
      "A chatbot has to guess what you leave out too. “A cake recipe” could be for 50 people. “A cake recipe for four people” is much more useful.",
      "Clear beats long. Try “Write a two-line birthday rhyme for my sister, Rosa”. A long request that never says what you want won’t work as well.",
      "It’s easy to think you need special magic words. You don’t. Plain words work well.",
    ],
    simplified: [
      "People call a request to AI a “prompt”.",
      "A clear request can still get a wrong answer, so check the facts that matter.",
      "The same request can get a different answer each time.",
      "Some long requests are good. What matters is that the details help.",
    ],
  },
  "what-not-to-tell-a-chatbot": {
    question: "What should I not tell a chatbot?",
    shortAnswer:
      "Leave out passwords, bank details, ID numbers and other people’s secrets. A chat goes to a company, and the company may keep it.",
    paragraphs: [
      "A chat is a bit like a postcard. It passes through other people’s hands, so you leave your secrets out.",
      "Many companies use chats to teach their AI. At some companies, people may read some of the chats.",
      "You can still get help. A chatbot can write a letter to your landlord without your name and address. You add those yourself later.",
      "It’s easy to think a chat is private, like a diary. It isn’t.",
    ],
    simplified: [
      "Each company has its own rules. Look for “privacy” or “data” in the app’s settings.",
      "Some chatbots let you say no to your chats being used to teach the AI.",
      "Health and money worries are private too. Share as little as you can.",
      "At work, ask which AI tools you may use. Ask what you may type into them too.",
    ],
  },
  "what-to-use-ai-for": {
    question: "What should I use AI for?",
    shortAnswer:
      "Use AI when a mistake wouldn’t matter much, like finding party ideas. If a mistake could hurt someone or cost a lot, ask an expert.",
    paragraphs: [
      "Say you have a friend who bakes great cakes. When water comes through your ceiling, you still call a plumber.",
      "AI is good for ideas, first tries and lists. If one party idea is silly, just skip it.",
      "The same job can be fine one day and risky the next. Using AI to read a menu is fine. For a contract you have to sign, ask someone who knows contracts.",
      "It’s easy to think AI is good at everything, or no use at all. It’s neither. Ask yourself: what happens if it’s wrong?",
    ],
    simplified: [
      "AI changes fast. It may get better at some jobs.",
      "AI can still help with big things. It can help you write down questions for your doctor.",
      "People make mistakes too. But an expert can look at your own case and ask you questions.",
      "Some experts use AI in their work. They should still check what it says.",
    ],
  },
  "does-ai-have-feelings": {
    question: "Does AI have feelings?",
    shortAnswer:
      "Most experts think today’s AI has no feelings. A chatbot can write kind or sad words, because it learned from text people wrote.",
    paragraphs: [
      "A birthday card can say, “I love you.” The card doesn’t love you. A person chose those words.",
      "Ask a chatbot to talk like a grumpy pirate, and it will sound grumpy. Ask for cheerful, and it will sound cheerful. It’s using words that fit.",
      "It’s easy to think that if it sounds caring, it must care. Sounding caring isn’t the same as caring.",
      "It’s normal to feel close to something that sounds kind. Your own feelings are real. If you feel very low, talk to someone you trust, or to a doctor.",
    ],
    simplified: [
      "Nobody has a sure way to test for feelings. Scientists still argue about what feelings are.",
      "Many people do think chatbots have some feelings. Most experts don’t agree.",
      "Companies choose how friendly a chatbot sounds.",
    ],
  },
  "why-ai-can-be-unfair": {
    question: "Why can AI be unfair?",
    shortAnswer:
      "AI learns from examples, and people choose the examples. If some people are missing from them, AI can work badly for those people.",
    paragraphs: [
      "Say you make chicken for everyone, but one friend doesn’t eat meat. You didn’t mean to be unkind. They still have nothing to eat.",
      "In 2020, US researchers tested five speech tools that turn talking into text. The tools made nearly twice as many mistakes with Black speakers as with white speakers. The likely cause was too few examples of Black speakers. These tools may have changed since then.",
      "It helps to learn from many kinds of people. It also helps if many different people try the AI before everyone uses it.",
      "It’s easy to think a computer can’t take sides. But AI can be unfair, even if nobody meant it. Did AI help to decide something about you? You can ask for a person to look again.",
    ],
    simplified: [
      "People often call this “bias”.",
      "Missing people isn’t the only cause. AI can also copy unfair things people did in the past.",
      "More examples help, but they don’t fix everything.",
      "People can be unfair too. A person looking again helps, but it isn’t perfect.",
      "Your right to ask for a person depends on where you live.",
    ],
  },
  "how-to-stay-safe-from-ai-fakes": {
    question: "How do I stay safe from AI fakes?",
    shortAnswer:
      "Don’t trust a voice, photo or video just because it looks or sounds real. Stop, hang up, and call the person on a number you already know.",
    paragraphs: [
      "You get a message: “Hi, it’s Sam! New phone. I need money fast!” So you call Sam’s old number. Sam is fine, and never sent it.",
      "AI can now copy a voice or a face. The same habit still works: check another way.",
      "Tricksters try to rush you, and they ask you to keep it secret. Those are good signs that you should stop.",
      "It’s easy to think you can always spot a fake. Nobody can. Across many tests, people were right only a little more than half the time.",
      "You can choose a secret word with your family. If a call feels odd, ask for the word.",
    ],
    simplified: [
      "Odd hands or a strange voice can be a clue. But many fakes don’t have any.",
      "The number on your screen can be faked too. So hang up and make the call yourself.",
      "If you’ve already sent money, call your bank right away.",
      "Not every fake is a trick to get money. Some are jokes, and some spread lies.",
    ],
  },
};
