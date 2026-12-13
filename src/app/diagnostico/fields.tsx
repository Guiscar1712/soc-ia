import type { ReactNode } from "react";

/** Título com a palavra-chave em bronze: [antes, destaque, depois]. */
export type Title = readonly [string, string, string];

export function Heading({ title, id }: { title: Title; id: string }) {
  return (
    <h1 id={id} className="diag-title" tabIndex={-1}>
      {title[0]}
      <span className="accent">{title[1]}</span>
      {title[2]}
    </h1>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none">
      <path
        d="M3 8.5l3.2 3.2L13 4.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BackIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none">
      <path
        d="M9.5 3.5L5 8l4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type ChoiceProps = {
  options: readonly string[];
  selected: readonly string[];
  multi?: boolean;
  labelledBy: string;
  onPick: (option: string) => void;
};

export function ChoiceList({ options, selected, multi, labelledBy, onPick }: ChoiceProps) {
  return (
    <div
      className="diag-choices"
      data-short={options.every((option) => option.length <= 14) || undefined}
      role={multi ? "group" : "radiogroup"}
      aria-labelledby={labelledBy}
    >
      {options.map((option, index) => {
        const on = selected.includes(option);
        return (
          <button
            key={option}
            type="button"
            role={multi ? "checkbox" : "radio"}
            aria-checked={on}
            className="diag-choice"
            data-on={on || undefined}
            onClick={() => onPick(option)}
          >
            <span className="diag-key" aria-hidden="true">
              {String.fromCharCode(65 + index)}
            </span>
            <span className="diag-choice-label">{option}</span>
            <span className="diag-tick" aria-hidden="true">
              <Check />
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function Hint({ children }: { children: ReactNode }) {
  return <p className="diag-hint">{children}</p>;
}

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d="M5 19 19 5M9 5h10v10" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}
