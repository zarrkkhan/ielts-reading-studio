import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Check, X, RotateCcw, AlertCircle } from "lucide-react";

import { cn } from "@/lib/utils";
import { OPTION_KEYS, passage, questions, type OptionKey } from "@/lib/quiz-content";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Discovery of Penicillin — IELTS Reading Studio" },
      {
        name: "description",
        content:
          "Practise IELTS Reading with a short passage on the discovery of penicillin and five graded multiple-choice questions.",
      },
    ],
  }),
  component: Index,
});

type Answers = Partial<Record<number, OptionKey>>;

function Index() {
  const [answers, setAnswers] = useState<Answers>({});
  const [submitted, setSubmitted] = useState(false);
  const [showMissing, setShowMissing] = useState(false);
  const quizTopRef = useRef<HTMLDivElement>(null);

  const answeredCount = questions.filter((q) => answers[q.id]).length;
  const unanswered = questions.filter((q) => !answers[q.id]);
  const score = questions.filter((q) => answers[q.id] === q.answer).length;
  const percent = Math.round((score / questions.length) * 100);

  const select = (id: number, key: OptionKey) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [id]: key }));
  };

  const scrollToQuizTop = () =>
    quizTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const finalize = () => {
    setSubmitted(true);
    setShowMissing(false);
    requestAnimationFrame(scrollToQuizTop);
  };

  const handleSubmit = () => {
    if (unanswered.length > 0) {
      setShowMissing(true);
      return;
    }
    finalize();
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setShowMissing(false);
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/70">
        <div className="mx-auto flex max-w-7xl items-baseline justify-between gap-4 px-5 py-4 sm:px-8">
          <p className="text-sm font-semibold tracking-wide text-primary">IELTS Reading Studio</p>
          <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Academic · Practice set 1
          </p>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:py-12">
        {/* Passage */}
        <section aria-labelledby="passage-title" className="lg:self-start lg:sticky lg:top-8">
          <article className="rounded-lg border border-border bg-card px-6 py-7 shadow-[0_1px_2px_oklch(0.24_0.02_260/0.04)] sm:px-9 sm:py-9 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Reading passage
            </p>
            <h1
              id="passage-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-foreground sm:text-[2.1rem]"
            >
              {passage.title}
            </h1>
            <div className="mt-6 space-y-5 font-serif text-[1.075rem] leading-[1.85] text-foreground/90">
              {passage.paragraphs.map((p, i) => (
                <p key={i}>
                  <span className="mr-2 select-none font-sans text-xs font-semibold text-muted-foreground">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {p}
                </p>
              ))}
            </div>
          </article>
        </section>

        {/* Questions */}
        <section aria-labelledby="questions-title" className="scroll-mt-6" ref={quizTopRef}>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Questions 1–{questions.length}
              </p>
              <h2 id="questions-title" className="mt-2 text-lg font-semibold text-foreground">
                Choose the correct letter, A, B, C or D.
              </h2>
            </div>
            {!submitted && (
              <p className="shrink-0 text-sm tabular-nums text-muted-foreground">
                {answeredCount}/{questions.length} answered
              </p>
            )}
          </div>

          {submitted && (
            <div role="status" className="mt-6 rounded-lg border border-border bg-card p-5 sm:p-6">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Your result
              </p>
              <p className="mt-2 text-2xl font-semibold text-foreground">
                You scored {score} out of {questions.length}{" "}
                <span className="text-muted-foreground">({percent}%)</span>
              </p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Per-question results">
                {questions.map((q) => {
                  const correct = answers[q.id] === q.answer;
                  return (
                    <li key={q.id}>
                      <a
                        href={`#q-${q.id}`}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium transition-colors",
                          correct
                            ? "border-success/30 bg-success-soft text-success hover:border-success/60"
                            : "border-destructive/30 bg-destructive-soft text-destructive hover:border-destructive/60",
                        )}
                      >
                        {correct ? (
                          <Check className="h-3.5 w-3.5" aria-hidden />
                        ) : (
                          <X className="h-3.5 w-3.5" aria-hidden />
                        )}
                        Q{q.id}
                        <span className="sr-only">{correct ? "correct" : "incorrect"}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <ol className="mt-6 space-y-5">
            {questions.map((q) => {
              const selected = answers[q.id];
              const isCorrect = selected === q.answer;
              const missing = showMissing && !selected;
              return (
                <li
                  key={q.id}
                  id={`q-${q.id}`}
                  className={cn(
                    "scroll-mt-6 rounded-lg border bg-card p-5 transition-colors sm:p-6",
                    missing ? "border-destructive/50" : "border-border",
                  )}
                >
                  <fieldset disabled={submitted}>
                    <legend className="flex gap-3 text-[0.975rem] font-medium leading-relaxed text-foreground">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
                        {q.id}
                      </span>
                      <span>{q.prompt}</span>
                    </legend>

                    <div className="mt-4 space-y-2">
                      {OPTION_KEYS.map((key) => {
                        const checked = selected === key;
                        const isAnswer = key === q.answer;
                        const state = !submitted
                          ? checked
                            ? "selected"
                            : "idle"
                          : isAnswer
                            ? "correct"
                            : checked
                              ? "wrong"
                              : "dim";
                        return (
                          <label
                            key={key}
                            className={cn(
                              "flex items-start gap-3 rounded-md border px-3.5 py-3 text-[0.95rem] leading-snug transition-colors",
                              !submitted && "cursor-pointer",
                              state === "idle" &&
                                "border-border hover:border-ring/60 hover:bg-accent/60",
                              state === "selected" && "border-primary bg-accent",
                              state === "correct" &&
                                "border-success/60 bg-success-soft text-foreground",
                              state === "wrong" &&
                                "border-destructive/60 bg-destructive-soft text-foreground",
                              state === "dim" && "border-border text-muted-foreground",
                            )}
                          >
                            <input
                              type="radio"
                              name={`q-${q.id}`}
                              value={key}
                              checked={checked}
                              onChange={() => select(q.id, key)}
                              className="peer sr-only"
                            />
                            <span
                              aria-hidden
                              className={cn(
                                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2",
                                state === "idle" && "border-input text-muted-foreground",
                                state === "selected" &&
                                  "border-primary bg-primary text-primary-foreground",
                                state === "correct" &&
                                  "border-success bg-success text-success-foreground",
                                state === "wrong" &&
                                  "border-destructive bg-destructive text-destructive-foreground",
                                state === "dim" && "border-border",
                              )}
                            >
                              {state === "correct" ? (
                                <Check className="h-3.5 w-3.5" />
                              ) : state === "wrong" ? (
                                <X className="h-3.5 w-3.5" />
                              ) : (
                                key
                              )}
                            </span>
                            <span className="pt-0.5">
                              <span className="sr-only">{key}. </span>
                              {q.options[key]}
                              {submitted && isAnswer && (
                                <span className="ml-2 text-xs font-medium text-success">
                                  Correct answer
                                </span>
                              )}
                              {submitted && checked && !isAnswer && (
                                <span className="ml-2 text-xs font-medium text-destructive">
                                  Your answer
                                </span>
                              )}
                            </span>
                          </label>
                        );
                      })}
                    </div>

                    {missing && (
                      <p className="mt-3 text-sm text-destructive">
                        Choose an answer for this question.
                      </p>
                    )}

                    {submitted && (
                      <div
                        className={cn(
                          "mt-4 rounded-md border-l-2 bg-muted px-4 py-3 text-sm leading-relaxed text-foreground/85",
                          isCorrect ? "border-success" : "border-destructive",
                        )}
                      >
                        <p className="font-medium text-foreground">
                          {isCorrect
                            ? "Correct."
                            : selected
                              ? `Incorrect — the answer is ${q.answer}.`
                              : `Not answered — the answer is ${q.answer}.`}
                        </p>
                        <p className="mt-1">{q.explanation}</p>
                      </div>
                    )}
                  </fieldset>
                </li>
              );
            })}
          </ol>

          {showMissing && !submitted && (
            <div
              role="alert"
              className="mt-6 flex gap-3 rounded-lg border border-destructive/30 bg-destructive-soft p-4 text-sm"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden />
              <div>
                <p className="font-medium text-foreground">
                  {unanswered.length === 1
                    ? `Question ${unanswered[0]?.id} hasn’t been answered yet.`
                    : `Questions ${unanswered.map((q) => q.id).join(", ")} haven’t been answered yet.`}
                </p>
                <p className="mt-1 text-muted-foreground">
                  Answer them now, or submit anyway and they’ll be marked incorrect.
                </p>
                <button
                  type="button"
                  onClick={finalize}
                  className="mt-3 font-medium text-destructive underline underline-offset-4 hover:no-underline"
                >
                  Submit anyway
                </button>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {!submitted ? (
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Submit Answers
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-input bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <RotateCcw className="h-4 w-4" aria-hidden />
                Reset / Try Again
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
