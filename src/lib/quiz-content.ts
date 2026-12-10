export type OptionKey = "A" | "B" | "C" | "D";

export type Question = {
  id: number;
  prompt: string;
  options: Record<OptionKey, string>;
  answer: OptionKey;
  explanation: string;
};

export const OPTION_KEYS: OptionKey[] = ["A", "B", "C", "D"];

export const passage = {
  title: "The Discovery of Penicillin",
  paragraphs: [
    "In September 1928, Scottish bacteriologist Alexander Fleming returned from holiday to find mold contaminating a petri dish of Staphylococcus bacteria. Rather than discarding the plate, he noticed a clear halo around the fungus—later identified as Penicillium notatum—where bacterial colonies had dissolved. Fleming isolated the active compound and named it penicillin, publishing his findings in 1929.",
    "Despite its promise, Fleming struggled to produce penicillin in stable, pure quantities, and early medical interest remained limited. More than a decade later, Oxford researchers Howard Florey and Ernst Chain developed practical purification and mass-production techniques, transforming penicillin into a life-saving antibiotic during World War II.",
  ],
};

export const questions: Question[] = [
  {
    id: 1,
    prompt: "What caught Fleming’s attention on the contaminated petri dish?",
    options: {
      A: "The bacteria had multiplied faster near the mold.",
      B: "A bacteria-free zone surrounded the mold.",
      C: "The mold changed color upon touching the bacteria.",
      D: "All bacteria on the plate had disappeared completely.",
    },
    answer: "B",
    explanation: "A “clear halo” where bacterial colonies had dissolved surrounded the mold.",
  },
  {
    id: 2,
    prompt: "Why did penicillin not immediately become a widespread medicine after 1929?",
    options: {
      A: "Fleming refused to publish his experimental results.",
      B: "The compound proved toxic to all patients tested.",
      C: "Fleming could not easily isolate it in large, stable amounts.",
      D: "Hospitals already had cheaper synthetic antibiotics.",
    },
    answer: "C",
    explanation: "Fleming struggled to produce penicillin in stable, pure quantities.",
  },
  {
    id: 3,
    prompt: "What was the primary contribution of Howard Florey and Ernst Chain?",
    options: {
      A: "They discovered the Penicillium mold in 1928.",
      B: "They coined the name “penicillin.”",
      C: "They created methods to purify and mass-produce the drug.",
      D: "They proved penicillin was ineffective against Staphylococcus.",
    },
    answer: "C",
    explanation:
      "Florey and Chain developed practical purification and mass-production techniques.",
  },
  {
    id: 4,
    prompt: "According to the passage, when did penicillin become a major life-saving treatment?",
    options: {
      A: "Immediately after Fleming’s 1928 holiday",
      B: "In 1929 upon journal publication",
      C: "During World War II",
      D: "A decade after World War II ended",
    },
    answer: "C",
    explanation:
      "Their breakthroughs turned penicillin into a life-saving antibiotic during World War II.",
  },
  {
    id: 5,
    prompt: "Which title best summarizes the passage?",
    options: {
      A: "Why Bacterial Infections Resist Modern Medicine",
      B: "From Accidental Observation to Mass-Produced Antibiotic",
      C: "Howard Florey’s Early Childhood in Oxford",
      D: "The Dangers of Mold Contamination in Laboratories",
    },
    answer: "B",
    explanation:
      "Covers both Fleming’s accidental discovery and later mass production without overgeneralizing.",
  },
];
