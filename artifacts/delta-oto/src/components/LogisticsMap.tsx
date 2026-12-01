import { Fragment, useEffect, useRef } from "react";
import TurkeyMap from "turkey-map-react";
import { cities } from "turkey-map-react/lib/data";

type Point = readonly [x: number, y: number];
type CargoHub = { plate: number; point: Point; destinations: Point[] };

// Illustrative destinations in the province map's SVG coordinate system.
const cargoHubs: CargoHub[] = [
  {
    plate: 34,
    point: [193.6, 211],
    destinations: [
      [117.8, 214.1], // Tekirdağ
      [555.7, 218.6], // Samsun
      [365.1, 325.1], // Ankara
      [911.6, 256.6], // Kars
      [195.1, 287], // Bursa
      [621.8, 498.8], // Gaziantep
      [750.7, 246.5], // Trabzon
    ],
  },
  {
    plate: 35,
    point: [96.7, 376.5],
    destinations: [
      [197.3, 450.6], // Denizli
      [550.4, 406.2], // Kayseri
      [149.2, 495.1], // Muğla
      [959.2, 387.8], // Van
      [243.5, 503.1], // Antalya
      [295.8, 323.5], // Eskişehir
      [533.1, 476.7], // Adana
    ],
  },
];

function routeGeometry([x, y]: Point, [endX, endY]: Point) {
  const bend = endX >= x ? 0.13 : -0.13;
  const cx = (x + endX) / 2 + (endY - y) * bend;
  const cy = (y + endY) / 2 - (endX - x) * bend;
  return {
    path: `M ${x} ${y} Q ${cx} ${cy} ${endX} ${endY}`,
    angle: Math.atan2(endY - cy, endX - cx) * 180 / Math.PI,
  };
}

export function LogisticsMap() {
  const layer = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = layer.current;
    if (!svg) return;
    const observer = new IntersectionObserver(([entry]) => {
      svg.classList.toggle("do-in", entry.isIntersecting);
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <div aria-hidden="true" className="do-map-decorative">
      <TurkeyMap hoverable={false} showTooltip={false}
        customStyle={{ idleColor: "#1B3A8F", hoverColor: "#1B3A8F" }} />
      <svg ref={layer} viewBox="0 80 1050 585"
        className="do-route-layer pointer-events-none absolute inset-0 size-full">
        {cargoHubs.map(({ plate }) => (
          <path key={plate} d={cities.find(city => city.plateNumber === plate)?.path} fill="#7d9bea" />
        ))}
        {cargoHubs.map(({ plate, point, destinations }, hubIndex) =>
          destinations.map((destination, index) => {
            const [x, y] = destination;
            const { path, angle } = routeGeometry(point, destination);
            const style = {
              animationDelay: `${-(index * 0.72 + hubIndex * 0.34)}s`,
              animationDuration: `${4.2 + (index % 3) * 0.5}s`,
            };
            return (
              <Fragment key={plate + "-" + x}>
                <path className="do-route-line" d={path} pathLength={1400}
                  stroke="#a4bfff" strokeWidth={2} strokeDasharray={1400} style={style} />
                <g transform={`translate(${x} ${y}) rotate(${angle})`}>
                  <path className="do-route-dest" d="M 0 0 L -12 -5 L -9 0 L -12 5 Z"
                    fill="#c3d7ff" style={style} />
                </g>
              </Fragment>
            );
          })
        )}
        {cargoHubs.map(({ plate, point: [x, y] }) => (
          <g key={plate}>
            <circle cx={x} cy={y} r={11} fill="#7d9bea" opacity=".35" />
            <circle cx={x} cy={y} r={6} fill="#d6e2ff" stroke="#0e1016" strokeWidth={2} />
          </g>
        ))}
      </svg>
    </div>
  );
}
