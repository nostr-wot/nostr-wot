import styles from "./GuideScene.module.css";

const trail = "M149 162C171 144 205 150 199 165S216 189 241 179S282 158 307 162S344 154 328 144S349 130 370 115";

function Pine() {
  return (
    <>
      <path fill="var(--pine)" d="M0 0l-15 1 9-15-6 1 9-14h-5l9-17 9 16-5 1 8 13h-6l9 14Z" />
      <path d="M0 6v-34m0 20-6-5m6-5 5-4" />
    </>
  );
}

function Hiker() {
  return (
    <g data-layer="near" stroke="#30284f">
      <path d="M109 136q-1 10-12 20l-8 7 6 6 17-11 6-13 8 20 8-2-4-23Z" fill="#454474" />
      <path d="M90 161l-7 5 8 10q8 3 5-4l-2-5ZM126 164l1 8 15-1q1-6-8-6l-1-3Z" fill="#FFB471" />
      <path d="M104 114q9-7 18-1l7 16 3 14q-15 6-29 1Z" fill="#FF796D" />
      <path d="M110 115q-17-6-19 6l-4 15q-1 6 6 7h11l6-23q6-6 11 1" fill="#FFC755" />
      <path d="M90 127l10 2-2 9-11-1m23-10 5 3" />
      <path d="M142 119l5 52" strokeWidth="2.8" />
      <path d="M135 124q8-6 10-1 3 5-9 7" fill="#D58355" />
      <path d="M123 119l7 7 7-4 3 8-11 5-10-9" fill="#FF796D" />
      <path d="M112 93q17-9 19 4l4 5-4 1q-1 9-12 7l-2 5-8-5Z" fill="#D58355" />
      <path d="M106 110q-7 1-8-6-8-5-2-11-2-8 6-8 4-8 12-4 8-3 11 3 7 0 6 7-1 4-9 3 0 6-6 7l-1 7q-4 6-9 2Z" fill="#24203F" stroke="var(--hair-edge)" />
      <path d="M101 92q0-5 6-4 2-5 8-2" stroke="#605990" />
      <circle cx="115" cy="104" r="3" stroke="#FFD56B" />
      <path d="M127 98v1m-1 6 4 1" />
      <path d="M111 110q7 4 12 2l1 5q-9 3-16-2l-9 1 4-6Z" fill="#7ED5BE" />
    </g>
  );
}

/** The same trail carries the printed dots and the traveling point. */
export function GuideScene() {
  return (
    <svg
      aria-hidden="true"
      className={styles.scene}
      viewBox="0 0 480 260"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Cloth cover, paper edges and bookmark. */}
      <path fill="var(--cover)" d="M56 72Q60 65 71 66Q157 56 240 96Q326 53 416 64Q423 64 425 71L459 203Q462 213 453 214Q358 203 258 235Q242 248 222 235Q119 207 30 217Q19 218 22 207Z" />
      <path d="M240 225v10m-14-7 2 8m24-8-2 8" stroke="#ADA5FF" />
      <path fill="var(--edges)" d="M59 74Q144 46 240 90Q328 47 419 71L449 205Q350 195 240 230Q126 198 31 208Z" />
      <path d="M38 203Q135 194 229 224M253 222Q351 192 444 200" opacity=".5" />
      <path d="M279 213q9 23 18 30l5-13 14 3q-12-14-15-26Z" fill="#FF796D" />
      <path fill="var(--paper)" d="M68 61Q147 44 240 85Q320 43 411 60L441 194Q345 184 240 220Q136 188 39 197Z" />
      <path d="M240 85v135" opacity=".55" />

      {/* The mountain skyline rises above the book. */}
      <g className={styles.sun}>
        <circle cx="260" cy="53" r="29" fill="#FFB471" stroke="none" />
        <path d="M260 15V8m19 12 4-7m9 20 7-4m-59-9-4-7m-10 21-7-4" stroke="#F39756" strokeWidth="3" />
      </g>
      <g data-layer="far" className={styles.clouds} strokeWidth="1.7">
        <path fill="var(--paper)" d="M74 45q0-8 11-8 3-17 23-11 7 2 9 11 14-2 18 8ZM338 37q2-7 12-7 6-13 19-6 4 2 5 6 9-2 13 7Z" />
        <path d="M117 51h20m-51 0h17m244-8h11m9 0h23" />
      </g>
      <path d="M144 34q8-3 12 3 2-7 10-8m-9 19q6-2 9 2 1-5 7-6M315 18q7-1 10 4 2-6 9-7" />
      <path fill="var(--ridge)" d="M75 135l67-61 11 6 42-45q4-5 9 0l45 53 16-11 11 6 30-39q5-6 10-1l49 52 12-7 29 32 2 20-169 38Z" />
      <path fill="var(--snow)" d="M174 58l21-23q4-5 9 0l22 26-14-4-3 7-10-11-9 10-6-8Zm117 6 15-20q5-6 10-1l20 21-12-2-5 5-9-10-7 10-4-5Z" />
      <path d="m153 80 19 16m77-8 14 15m12-20 10 5m-86-35-10 28m123-23 9 22m-107-7 11 14m-78 10-7 8" />
      <path fill="var(--bank)" d="M71 140q52-50 93-30l18-12q19-12 50 13l40 17 32-28q12-9 33 1 34-17 70 16l7 35-176 37Z" />
      <path fill="var(--grass)" d="M54 178q9-43 45-48 43-6 83-5 43 1 64 23 48-7 87-29 41-24 77-5l14 62q-93-7-184 27-98-32-186-25Z" />
      <path d="M240 79v123m-10-61q-15 0-32-7m-32 31 4 2m4-3 2-4m178-11 3 4 4-7m10 16 2-5m-98 23 9-3m-33-19 8-2" opacity=".45" />
      <g transform="translate(71 152) scale(.8)"><Pine /></g>
      <g transform="translate(399 155)"><Pine /></g>
      <g transform="translate(374 159) scale(.62)"><Pine /></g>

      <Hiker />
      <path d={trail} stroke="var(--route)" strokeWidth="3.5" strokeDasharray="1 8" />
      <path d={trail} pathLength="100" className={styles.marker} stroke="var(--route)" strokeWidth="13" />
      <path d={trail} pathLength="100" className={styles.marker} stroke="#FFCF61" strokeWidth="7" />
      <path d="M370 115V74" strokeWidth="3" />
      <path className={styles.flag} fill="#FF796D" d="M370 76c13-10 21 5 35-2l-7 11 6 8c-13 7-23-8-34 1Z" />
    </svg>
  );
}
