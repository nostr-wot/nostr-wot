import { useTranslations } from "next-intl";
export function SlideCounter({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  const text = `${String(current + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  return <div className="pitch-counter">{text}</div>;
}

export function SlideDots({
  total,
  current,
  onSelect,
}: {
  total: number;
  current: number;
  onSelect: (index: number) => void;
}) {
  const u = useTranslations("ui");
  return (
    <div className="pitch-dots">
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          className={`pitch-dot ${i === current ? "active" : ""}`}
          onClick={() => onSelect(i)}
          aria-current={i === current ? "step" : undefined}
          aria-label={u("slideNumber", { number: i + 1 })}
        />
      ))}
    </div>
  );
}

export function SlideArrows({
  onPrev,
  onNext,
}: {
  onPrev: () => void;
  onNext: () => void;
}) {
  const u = useTranslations("ui");
  return (
    <div className="pitch-arrows">
      <button
        className="pitch-arrow-btn"
        onClick={onPrev}
        aria-label={u("previousSlide")}
      >
        &larr;
      </button>
      <button
        className="pitch-arrow-btn"
        onClick={onNext}
        aria-label={u("nextSlide")}
      >
        &rarr;
      </button>
    </div>
  );
}
