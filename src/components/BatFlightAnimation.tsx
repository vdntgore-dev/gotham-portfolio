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
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {BAT_FLIGHTS.map((flight) => (
        <span key={flight} className={`bat-flight ${flight}`}>
          <BatEmblem className="block h-auto w-full" />
        </span>
      ))}
    </div>
  );
}
