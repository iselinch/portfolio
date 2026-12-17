// The Route as a made-up globe: one dot per stop in the list, joined by curved lines.
// The plane stands still on its way to the first pending stop (where I am heading next),
// and that stop is highlighted in the list.

const SVG_NS = 'http://www.w3.org/2000/svg';
const CENTER = { x: 200, y: 200 };

// Where each stop sits on the globe (not a real map, just a nice zigzag)
const positions = [
  { x: 200, y: 75 },
  { x: 90, y: 150 },
  { x: 120, y: 285 },
  { x: 205, y: 205 },
  { x: 305, y: 140 },
  { x: 300, y: 285 },
  { x: 200, y: 335 },
];

export function createRouteGlobe(svg: SVGSVGElement, stops: HTMLLIElement[]): void {
  const pathGroup = svg.querySelector<SVGGElement>('#route-paths')!;
  const dotGroup = svg.querySelector<SVGGElement>('#route-dots')!;
  const plane = svg.querySelector<SVGTextElement>('#route-plane')!;
  const points = positions.slice(0, stops.length);
  const next = stops.findIndex((stop) => stop.classList.contains('route-pending'));

  // One curved, dashed line between each pair of stops.
  // The curve bends away from the centre, so it looks like it goes over the globe.
  const legs = points.slice(1).map((to, i) => {
    const from = points[i];
    const middle = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
    const bend = { x: middle.x + (middle.x - CENTER.x) * 0.4, y: middle.y + (middle.y - CENTER.y) * 0.4 };

    const leg = document.createElementNS(SVG_NS, 'path');
    leg.setAttribute('d', `M ${from.x} ${from.y} Q ${bend.x} ${bend.y} ${to.x} ${to.y}`);
    leg.classList.add('route-leg');
    pathGroup.append(leg);
    return leg;
  });

  // Stops I have been to are filled, the pending one is dashed
  points.forEach((point, i) => {
    const dot = document.createElementNS(SVG_NS, 'circle');
    dot.setAttribute('cx', String(point.x));
    dot.setAttribute('cy', String(point.y));
    dot.setAttribute('r', '7');
    dot.classList.add('route-dot');
    if (i < next) dot.classList.add('is-visited');
    if (i === next) dot.classList.add('is-pending');
    dotGroup.append(dot);
  });

  // Put the plane halfway along the line to the pending stop, pointing the way it flies
  const leg = legs[next - 1];
  const half = leg.getTotalLength() / 2;
  const point = leg.getPointAtLength(half);
  const ahead = leg.getPointAtLength(half + 1);
  const angle = (Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180) / Math.PI;
  plane.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle})`);

  stops[next].classList.add('is-current');
}
