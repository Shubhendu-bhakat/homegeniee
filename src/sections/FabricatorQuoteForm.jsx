import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { site } from "../data/site";
import { sendLead, honeypot } from "../lib/leads";
import { nameError, phoneError, cleanName, cleanPhone } from "../lib/validate";

// The Fabricator page's own quote form. It is deliberately separate from the
// "Book consultation" form: it only asks for name, phone, location and a
// message, and every enquiry is filed under Fabrication & Structural Works.
const SERVICE = "Fabrication & Structural Works";
const EMPTY = { name: "", phone: "", location: "", message: "" };

function validate(values) {
  const errors = {};
  const ne = nameError(values.name), pe = phoneError(values.phone);
  if (ne) errors.name = ne;
  if (pe) errors.phone = pe;
  if (!values.location.trim()) errors.location = "Enter your location so we know where to send the team.";
  return errors;
}

export default function FabricatorQuoteForm({ onClose }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [sendError, setSendError] = useState("");
  const firstField = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => firstField.current?.focus(), 240);
    return () => clearTimeout(t);
  }, []);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");
    setSendError("");
    try {
      await sendLead("consultation", {
        name: cleanName(values.name), phone: cleanPhone(values.phone), email: "",
        location: values.location.trim(), interest: SERVICE, message: values.message.trim(),
        website: honeypot(formEl),
      });
      setStatus("sent");
    } catch (err) {
      setSendError(err.message);
      setStatus("idle");
    }
  };

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.div key="done" className="hg-modal__done" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <motion.svg
            width="56" height="56" viewBox="0 0 56 56" fill="none"
            initial={{ scale: 0.6, rotate: -12 }} animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 14 }} aria-hidden="true"
          >
            <circle cx="28" cy="28" r="26" stroke="var(--accent)" strokeWidth="2" />
            <motion.path
              d="M17 29l8 8 15-17" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.15 }}
            />
          </motion.svg>
          <h2 className="hg-h3" id="hg-fab-title">Request received</h2>
          <p className="hg-lede">
            Our team will reach out within 24 hours. If it is urgent, call {site.phonePrimaryLabel} and
            quote your name — we will pull the request up.
          </p>
          {onClose && <button className="hg-btn" onClick={onClose}>Close</button>}
        </motion.div>
      ) : (
        <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}>
          <h2 className="hg-h3" id="hg-fab-title">Get a Fabrication Quote</h2>
          <p className="hg-modal__lede">Tell us about your project and our team will reach out within 24 hours.</p>

          <form className="hg-form" onSubmit={submit} noValidate>
            <p className="hg-form__legend">Fields marked <span className="hg-field__req">*</span> are required.</p>

            <div className="hg-field">
              <label htmlFor="hg-fab-name">Name <span className="hg-field__req" aria-hidden="true">*</span></label>
              <input
                id="hg-fab-name" ref={firstField} value={values.name} onChange={set("name")}
                autoComplete="name" required aria-required="true"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "hg-fab-name-err" : undefined}
              />
              {errors.name && <p className="hg-field__err" id="hg-fab-name-err">{errors.name}</p>}
            </div>

            <div className="hg-field">
              <label htmlFor="hg-fab-phone">Phone <span className="hg-field__req" aria-hidden="true">*</span></label>
              <input
                id="hg-fab-phone" type="tel" inputMode="tel" value={values.phone} onChange={set("phone")}
                autoComplete="tel" required aria-required="true"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "hg-fab-phone-err" : undefined}
              />
              {errors.phone && <p className="hg-field__err" id="hg-fab-phone-err">{errors.phone}</p>}
            </div>

            <div className="hg-field hg-field--wide">
              <label htmlFor="hg-fab-location">Location <span className="hg-field__req" aria-hidden="true">*</span></label>
              <input
                id="hg-fab-location" value={values.location} onChange={set("location")}
                autoComplete="address-level2" placeholder="e.g. Salt Lake, Kolkata"
                required aria-required="true"
                aria-invalid={Boolean(errors.location)}
                aria-describedby={errors.location ? "hg-fab-location-err" : undefined}
              />
              {errors.location && <p className="hg-field__err" id="hg-fab-location-err">{errors.location}</p>}
            </div>

            <div className="hg-field hg-field--wide">
              <label htmlFor="hg-fab-message">Message</label>
              <textarea id="hg-fab-message" rows="3" value={values.message} onChange={set("message")} />
            </div>

            <input type="text" name="website" className="hg-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" defaultValue="" />
            {sendError && <p className="hg-field__err hg-field--wide" role="alert">{sendError}</p>}
            <button className="hg-btn hg-field--wide" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Get a Fabrication Quote →"}
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
