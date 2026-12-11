import { useId } from "react";

// Map the approved interface crop to the four inside corners of the display.
// Both halves use the same screenshot, so the banner and type stay original.
export function ParcabulScreen({ screen }: { screen: string }) {
  const uid = useId().replace(/:/g,"");
  const display = uid+"-display", upper = uid+"-upper", shot = uid+"-shot";
  return <svg className="parcabul-screen" viewBox="105 0 590 374" preserveAspectRatio="xMidYMid slice" focusable="false" aria-hidden="true">
    <defs>
      <clipPath id={display}><path d="M246 24 625 40 595 304 215 275Z"/></clipPath>
      <clipPath id={upper}><path d="M246 24 625 40 595.6 304.5Z"/></clipPath>
      <image id={shot} href={screen} width="1" height="1" preserveAspectRatio="none"/>
    </defs>
    <image href="/images/reasons/dijital-kolaylik.webp" width="760" height="427"/>
    <g clipPath={`url(#${display})`}>
      <use href={`#${shot}`} transform="matrix(380 29 -31 251 246 24)"/>
      <g clipPath={`url(#${upper})`}><use href={`#${shot}`} transform="matrix(379 16 -30 264 246 24)"/></g>
    </g>
  </svg>;
}
