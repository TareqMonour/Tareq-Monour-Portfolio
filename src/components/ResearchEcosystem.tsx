import { Link2, Network } from "lucide-react";
import { portfolioIcons } from "@/components/PortfolioIcons";
import { ecosystem } from "@/data/portfolio";

// Node positions and paths share the SVG's 820 × 440 coordinate space.
const positions = {
  agentic: [144, 104],
  bioinformatics: [405, 67],
  biology: [669, 112],
  spatial: [668, 319],
  medical: [148, 314],
  security: [421, 367],
};
const corePaths = {
  agentic: "M408 211 C312 215 288 107 144 104",
  bioinformatics: "M408 211 C365 172 458 129 405 67",
  biology: "M408 211 C514 216 541 113 669 112",
  spatial: "M408 211 C510 206 550 321 668 319",
  medical: "M408 211 C314 215 276 316 148 314",
  security: "M408 211 C474 254 369 305 421 367",
};
const relationships = [
  { from: "agentic", to: "medical", path: "M144 104 C58 161 60 257 148 314" },
  { from: "agentic", to: "bioinformatics", path: "M144 104 C213 53 323 34 405 67" },
  { from: "bioinformatics", to: "biology", path: "M405 67 C507 39 602 48 669 112" },
  { from: "biology", to: "spatial", path: "M669 112 C770 169 772 260 668 319" },
  { from: "medical", to: "biology", path: "M148 314 C371 385 445 65 669 112" },
  { from: "agentic", to: "security", path: "M144 104 C281 139 218 357 421 367" },
] as const;

const domainNames = Object.fromEntries(ecosystem.map(({ id, title }) => [id, title]));

export function ResearchEcosystem() {
  return (
    <figure className="research-map" aria-label="Research domains and their relationships">
      <svg className="research-map-lines" viewBox="0 0 820 440" preserveAspectRatio="none" aria-hidden="true">
        <g className="research-links">
          {Object.entries(corePaths).map(([id, path]) => <path key={id} data-domains={id} pathLength={1} d={path} />)}
        </g>
        <g className="research-links-secondary">
          {relationships.map(({ from, to, path }) => <path key={path} data-domains={`${from} ${to}`} d={path} />)}
        </g>
      </svg>

      <div className="research-map-core">
        <Network size={21} aria-hidden="true" />
        <span>Research Core</span>
      </div>
      <ul className="research-map-domains">
        {ecosystem.map(({ id, title, icon, subtitle }) => {
          const Icon = portfolioIcons[icon];
          const [x, y] = positions[id];
          const related = relationships
            .filter(({ from, to }) => from === id || to === id)
            .map(({ from, to }) => domainNames[from === id ? to : from]);
          return (
            <li key={id} className={`research-node research-node-${id}`} data-domain={id} style={{ left: `${x / 8.2}%`, top: `${y / 4.4}%` }} tabIndex={0} aria-describedby={`research-related-${id}`}>
              <div className="research-node-title">
                <Icon size={18} aria-hidden="true" />
                <span><strong>{title}</strong><small>{subtitle}</small></span>
              </div>
              <p id={`research-related-${id}`} className="research-node-related"><Link2 size={15} aria-hidden="true" /><span><span className="sr-only">Related to </span>{related.join(" · ")}</span></p>
            </li>
          );
        })}
      </ul>
      <figcaption className="map-legend">
        <span><i aria-hidden="true" /> Core domain</span>
        <span><i aria-hidden="true" /> Cross-domain relationship</span>
        <span className="sr-only">
          {relationships.map(({ from, to }) => `${domainNames[from]} connects to ${domainNames[to]}.`).join(" ")}
        </span>
      </figcaption>
    </figure>
  );
}
