import { BatEmblem } from "./HudElements";

const BAT_FLIGHTS = [
  "bat-flight-1",
  "bat-flight-2",
  "bat-flight-3",
  "bat-flight-4",
  "bat-flight-5",
];

export default function BatFlightAnimation() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      <div className="bat-signal">
        <span className="bat-signal-beam" />
        <BatEmblem className="bat-signal-emblem" />
      </div>

      <span className="night-flight">
        <svg
          viewBox="0 0 190 96"
          className="block h-auto w-full"
          fill="currentColor"
          stroke="rgba(245, 197, 24, 0.92)"
          strokeLinejoin="round"
          strokeWidth="2.2"
          xmlns="http://www.w3.org/2000/svg"
          focusable="false"
        >
          <circle cx="101" cy="27" r="8" />
          <path d="M94 35 112 38 126 47 111 53 94 47 84 42Z" />
          <path d="M104 39 136 29 163 18Q170 15 175 11 180 8 182 12 183 16 177 20L146 36 116 47Z" />
          <path d="M94 40 77 51 61 48Q54 47 52 51 52 55 58 57L81 58 103 49Z" />
          <path d="M108 51 96 67 77 75Q71 78 74 82 77 85 84 81L108 74 123 56Z" />
          <path d="M119 49 132 61 149 66 158 65Q164 66 162 71 160 75 153 73L130 70 111 58Z" />
          <path d="M94 38C75 23 49 22 20 31 38 35 46 44 52 52 35 49 21 55 8 68 38 61 57 65 75 75L94 63 107 51Z" />
        </svg>
      </span>

      {BAT_FLIGHTS.map((flight) => (
        <span key={flight} className={`bat-flight ${flight}`}>
          <BatEmblem className="block h-auto w-full" />
        </span>
      ))}
    </div>
  );
}
