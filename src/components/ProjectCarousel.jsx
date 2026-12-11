import { Link } from "react-router-dom";
import { motion } from "motion/react";
import LoopCarousel from "./LoopCarousel";

/**
 * The project cards in a looping carousel (see LoopCarousel for how the loop
 * works).
 */
export default function ProjectCarousel({ items, label = "Projects" }) {
  return (
    <LoopCarousel
      items={items}
      getKey={(p) => p.slug}
      label={label}
      noun="projects"
      renderItem={(p, { clone }) => (
        <motion.article className="hg-proj" whileHover="on" initial="off" animate="off">
          <Link
            to={`/projects/${p.slug}`}
            className="hg-proj__link"
            aria-label={`View ${p.title}`}
            tabIndex={clone ? -1 : undefined}
            draggable="false"
          >
            <div className="hg-proj__frame">
              <motion.img
                src={p.image}
                alt={p.title}
                loading="lazy"
                decoding="async"
                draggable="false"
                variants={{ off: { scale: 1 }, on: { scale: 1.07 } }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <motion.div
              className="hg-proj__meta"
              variants={{ off: { y: 0 }, on: { y: -6 } }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="hg-proj__title">{p.title}</h3>
              <span className="hg-proj__scope hg-mono">{p.scope}</span>
            </motion.div>
          </Link>
        </motion.article>
      )}
    />
  );
}

