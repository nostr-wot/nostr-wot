import type { ReactNode } from "react";

interface SlideProps {
  active: boolean;
  children: ReactNode;
}

type NumberedSlide = SlideProps & { variant: "problem" | "solution"; num: string };
type PlainSlide = SlideProps & { variant?: "plain"; center?: boolean };

export function Slide(props: PlainSlide | NumberedSlide) {
  const centered = "center" in props && props.center;
  return (
    <div
      inert={!props.active}
      className={`pitch-slide ${centered ? "pitch-slide-center" : ""} ${props.active ? "active" : ""}`}
    >
      <div className="pitch-grid-bg" />
      {props.variant === "problem" || props.variant === "solution" ? (
        <>
          <div className={props.variant === "problem" ? "pitch-tint-red" : "pitch-tint-purple"} />
          <div className="pitch-big-num" aria-hidden="true">{props.num}</div>
          <div className="pitch-card">{props.children}</div>
        </>
      ) : props.children}
    </div>
  );
}
