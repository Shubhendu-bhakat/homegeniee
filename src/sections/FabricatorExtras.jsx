import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Reveal from "../components/Reveal";
import FabricatorQuoteForm from "./FabricatorQuoteForm";

/**
 * Closing section of the Fabricator page: the write-up and one call to action.
 * The button opens the Fabricator quote form in a popup.
 */
export default function FabricatorExtras() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <section className="hg-section hg-fab__ctaWrap" aria-labelledby="hg-fab-cta">
        <div className="hg-shell">
          <Reveal className="hg-fab__writeup">
            <span className="hg-eyebrow">Fabrication & structural works</span>
            <h2 className="hg-h2" id="hg-fab-cta">Let's Build Something Strong</h2>
            <p>
              Looking for reliable fabrication solutions for your next project? Connect with our team for customised
              designs, site measurements and project quotations.
            </p>
            <button className="hg-btn" onClick={() => setOpen(true)}>Get a Fabrication Quote →</button>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <div className="hg-modal-root">
            <motion.div className="hg-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.div
              className="hg-modal"
              role="dialog" aria-modal="true" aria-labelledby="hg-fab-title"
              initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <button className="hg-modal__close" onClick={() => setOpen(false)} aria-label="Close">✕</button>
              <FabricatorQuoteForm onClose={() => setOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
