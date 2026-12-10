# IELTS Reading Studio

Create a clean, distraction-free IELTS Reading Comprehension practice web app featuring a two-column split layout on desktop (and stacked layout on mobile): the reading passage on the left and the 5 multiple-choice questions on the right.

### Design & UX Requirements:

- Minimalist, academic aesthetic with high readability (comfortable line height, clean serif or readable sans-serif font for the passage, subtle card borders, and soft neutral background).

- Sticky reading passage panel on desktop so the user can scroll through questions while keeping the text visible.

- Radio button selection for each question (A, B, C, D) with clear hover and selected states.

- Validation before submission: show a friendly message if the user tries to submit without answering all 5 questions (or allow submitting with unanswered questions clearly marked as incorrect).

- "Submit Answers" primary button at the bottom of the quiz.

### Automatic Grading & Results Behavior:

- Immediately upon clicking "Submit Answers", lock the inputs and display a results summary banner at the top of the quiz panel showing:

  1. Total score (e.g., "You scored 4 out of 5 (80%)").

  2. A quick visual pill/badge indicator for each question (Q1–Q5) showing which ones were correct (green checkmark) and which were incorrect (red X).

- Highlight each question card after submission:

  - Green border/tint on the user's selected option if correct.

  - Red border/tint on the user's selected option if wrong, while simultaneously highlighting the actual correct option in green.

  - Display the short explanation underneath each question after submission.

- Include a "Reset / Try Again" button that clears selections, hides the score/explanations, and lets the user retake the activity.

### Content to Embed:

**Title:** The Discovery of Penicillin

**Reading Passage:**

In September 1928, Scottish bacteriologist Alexander Fleming returned from holiday to find mold contaminating a petri dish of Staphylococcus bacteria. Rather than discarding the plate, he noticed a clear halo around the fungus—later identified as Penicillium notatum—where bacterial colonies had dissolved. Fleming isolated the active compound and named it penicillin, publishing his findings in 1929.

Despite its promise, Fleming struggled to produce penicillin in stable, pure quantities, and early medical interest remained limited. More than a decade later, Oxford researchers Howard Florey and Ernst Chain developed practical purification and mass-production techniques, transforming penicillin into a life-saving antibiotic during World War II.

**Questions, Options, Correct Answers & Explanations:**

1. What caught Fleming’s attention on the contaminated petri dish?

- A: The bacteria had multiplied faster near the mold.

- B: A bacteria-free zone surrounded the mold.

- C: The mold changed color upon touching the bacteria.

- D: All bacteria on the plate had disappeared completely.

- Correct Answer: B

- Explanation: A "clear halo" where bacterial colonies had dissolved surrounded the mold.

2. Why did penicillin not immediately become a widespread medicine after 1929?

- A: Fleming refused to publish his experimental results.

- B: The compound proved toxic to all patients tested.

- C: Fleming could not easily isolate it in large, stable amounts.

- D: Hospitals already had cheaper synthetic antibiotics.

- Correct Answer: C

- Explanation: Fleming struggled to produce penicillin in stable, pure quantities.

3. What was the primary contribution of Howard Florey and Ernst Chain?

- A: They discovered the Penicillium mold in 1928.

- B: They coined the name "penicillin."

- C: They created methods to purify and mass-produce the drug.

- D: They proved penicillin was ineffective against Staphylococcus.

- Correct Answer: C

- Explanation: Florey and Chain developed practical purification and mass-production techniques.

4. According to the passage, when did penicillin become a major life-saving treatment?

- A: Immediately after Fleming’s 1928 holiday

- B: In 1929 upon journal publication

- C: During World War II

- D: A decade after World War II ended

- Correct Answer: C

- Explanation: Their breakthroughs turned penicillin into a life-saving antibiotic during World War II.

5. Which title best summarizes the passage?

- A: Why Bacterial Infections Resist Modern Medicine

- B: From Accidental Observation to Mass-Produced Antibiotic

- C: Howard Florey’s Early Childhood in Oxford

- D: The Dangers of Mold Contamination in Laboratories

- Correct Answer: B

- Explanation: Covers both Fleming's accidental discovery and later mass production without overgeneralizing.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/23c534a3-1068-5b43-8451-d83d6c3fdf18).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
