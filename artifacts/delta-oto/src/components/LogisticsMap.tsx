import TurkeyMap from "turkey-map-react";
import { cities } from "turkey-map-react/lib/data";

const cargoHubs = [
  { plate: 34, point: [193.6, 211] },
  { plate: 35, point: [96.7, 376.5] },
];

export function LogisticsMap() {
  return (
    <div aria-hidden="true" className="do-map-decorative">
      <TurkeyMap hoverable={false} showTooltip={false}
        customStyle={{ idleColor: "#1B3A8F", hoverColor: "#1B3A8F" }} />
      <svg viewBox="0 80 1050 585" className="pointer-events-none absolute inset-0 size-full">
        {cargoHubs.map(({ plate, point: [x, y] }) => (
          <g key={plate}>
            <path d={cities.find(city => city.plateNumber === plate)?.path} fill="#7d9bea" />
            <circle cx={x} cy={y} r={11} fill="#7d9bea" opacity=".35" />
            <circle cx={x} cy={y} r={6} fill="#d6e2ff" stroke="#0e1016" strokeWidth={2} />
          </g>
        ))}
      </svg>
    </div>
  );
}
