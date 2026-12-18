import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import SectionHeading from "../components/SectionHeading";
import ProjectCarousel from "../components/ProjectCarousel";
import Reveal from "../components/Reveal";

/**
 * Portfolio, as a looping carousel (the same one the service pages use).
 * Clicking a card takes the visitor to that project's own page.
 */
export default function Projects() {
  return (
    <section className="hg-section hg-projects" aria-labelledby="hg-projects-title">
      <div className="hg-shell">
        <SectionHeading
          eyebrow="Connect people"
          title={<span id="hg-projects-title">Some of our projects</span>}
        />

        <Reveal delay={0.08}>
          <ProjectCarousel items={projects} label="Projects" />
        </Reveal>

        <div className="hg-projects__foot">
          <Link to="/services/interior-design#calculate-cost" className="hg-btn hg-btn--gold">Get free estimation</Link>
          <Link to="/gallery" className="hg-btn hg-btn--ghost">View more</Link>
        </div>
      </div>
    </section>
  );
}
