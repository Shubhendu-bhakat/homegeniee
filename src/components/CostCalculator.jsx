import { useEffect, useMemo, useState } from "react";
import { useUI } from "../context/UIContext";
import { useAuth } from "../context/AuthContext";
import { estimators } from "../data/estimators";
import { sendLead } from "../lib/leads";
import { site } from "../data/site";

/**
 * Instant estimate: a few questions, a price, then a gate: sign in to see the
 * itemised breakdown. Each vertical's questions and prices come from
 * data/estimators.js, in one of two shapes:
 *   - `questions` + `price(answers)`: Home Geniee's rate sheet (Interior
 *     Design, Modular Kitchen, Wall Decor);
 *   - `size` / `scope` / `tier` with area x multiplier x rate: the older
 *     placeholder shape, adapted below so one component serves both.
 */
const fmtLakh = (n) => (n >= 100000 ? `₹${(n / 100000).toFixed(2).replace(/\.00$/, "")}L` : `₹${Math.round(n).toLocaleString("en-IN")}`);
const fmtRange = (low, high) => (Math.round(low) === Math.round(high) ? fmtLakh(low) : `${fmtLakh(low)} – ${fmtLakh(high)}`);

// "Premium (Acrylic / Membrane)" -> bold title plus a quieter second line.
const splitLabel = (label) => {
  const m = label.match(/^(.*?)\s*\((.*)\)$/);
  return m ? [m[1], m[2]] : [label, null];
};

// Older estimators -> the question-based shape.
function adapt(cfg) {
  if (cfg.questions) return cfg;
  const qs = [
    cfg.layout && { key: "layout", ...cfg.layout },
    { key: "size", ...cfg.size },
    cfg.scope && { key: "scope", ...cfg.scope },
    { key: "tier", ...cfg.tier },
  ].filter(Boolean);
  return {
    ...cfg,
    questions: qs,
    price(a) {
      const units = cfg.layout ? cfg.layout.feet[a.layout][a.size] : cfg.size.options[a.size].area;
      const base = units * (cfg.scope ? cfg.scope.options[a.scope].mult : 1) * cfg.tier.options[a.tier].rate;
      return { low: base * 0.9, high: base * 1.15 };
    },
  };
}

const optionsOf = (q, answers) => (typeof q.options === "function" ? q.options(answers) : q.options);
const initialAnswers = (model) => Object.fromEntries(model.questions.map((q) => [q.key, q.initial ?? 0]));

export default function CostCalculator({ service = "interior-design" }) {
  const model = useMemo(() => adapt(estimators[service] ?? estimators["interior-design"]), [service]);
  const { openModal } = useUI();
  const { isSignedIn, user } = useAuth();
  const [answers, setAnswers] = useState(() => initialAnswers(model));
  const [result, setResult] = useState(null);
  const set = (key, v) => { setAnswers((a) => ({ ...a, [key]: v })); setResult(null); };

  // Other sections (the kitchen layout picker, the wall finish picker) can
  // pre-select an answer: { questionKey: optionIndex }.
  useEffect(() => {
    const onPreset = (e) => {
      const d = e.detail ?? {};
      setAnswers((a) => {
        const next = { ...a };
        for (const q of model.questions) {
          const v = d[q.key];
          if (Number.isInteger(v) && q.type !== "number" && optionsOf(q, next)[v]) next[q.key] = v;
        }
        return next;
      });
      setResult(null);
    };
    window.addEventListener("hg:calc-preset", onPreset);
    return () => window.removeEventListener("hg:calc-preset", onPreset);
  }, [model]);

  const areaQ = model.questions.find((q) => q.type === "number");
  const areaBad = areaQ && !(answers[areaQ.key] >= areaQ.min && answers[areaQ.key] <= areaQ.max);

  const calculate = () => {
    if (areaBad) return;
    const r = model.price(answers);
    if (r.unavailable) { setResult({ unavailable: r.unavailable }); return; }

    // What gets saved in the "Cost estimates" sheet tab.
    const lead = { service: model.subject };
    for (const q of model.questions) {
      const picked = q.type === "number" ? null : optionsOf(q, answers)[answers[q.key]];
      lead[q.leadKey ?? q.key] = q.type === "number" ? `${answers[q.key]} ${q.unit}` : (picked.lead ?? picked.label);
    }
    Object.assign(lead, r.lead, { low: Math.round(r.low), high: Math.round(r.high) });

    setResult({ low: r.low, high: r.high, base: (r.low + r.high) / 2, basis: r.basis, lead });
    // Already signed in: the cost shows straight away, so record it now.
    if (isSignedIn) {
      sendLead("estimate", { name: user?.name || "Returning visitor", phone: user?.phone, estimate: lead }).catch(() => {});
    }
  };

  const count = ["zero", "one", "two", "three", "four", "five"][model.questions.length];
  const caveat = model.caveat ?? "Rates shown are illustrative placeholders — to be replaced with Home Geniee's actual pricing.";

  return (
    <section className="hg-section hg-calc" id="calculate-cost">
      <div className="hg-shell">
        <div className="hg-heading">
          <span className="hg-eyebrow">New — instant estimate</span>
          <h2 className="hg-h2">What would your {model.subject} cost?</h2>
          <p className="hg-lede">Answer {count} quick questions for a real starting range — no obligation, no site visit needed yet.</p>
        </div>

        <div className="hg-calc__card">
          <div className="hg-calc__form">
            <h3>{model.formTitle}</h3>
            <p className="hg-calc__hint">Takes less than 30 seconds</p>

            {model.questions.map((q, n) => (
              <div className="hg-field hg-calc__q" key={q.key} role={q.type === "number" ? "group" : "radiogroup"} aria-label={q.label}>
                <label htmlFor={q.type === "number" ? `hg-calc-${q.key}` : undefined}>
                  <span className="hg-calc__step">{n + 1}</span>{q.label}
                </label>

                {q.type === "number" ? (
                  <>
                    <div className="hg-calc__num">
                      <input
                        id={`hg-calc-${q.key}`} type="number" inputMode="numeric"
                        min={q.min} max={q.max} step="10" value={Number.isNaN(answers[q.key]) ? "" : answers[q.key]}
                        onChange={(e) => set(q.key, e.target.value === "" ? NaN : Math.round(Number(e.target.value)))}
                        aria-invalid={areaBad}
                      />
                      <span className="hg-calc__unit">{q.unit}</span>
                    </div>
                    <div className="hg-calc__presets">
                      {q.presets.map((p) => (
                        <button key={p} type="button" className={answers[q.key] === p ? "is-on" : ""} onClick={() => set(q.key, p)}>
                          {p.toLocaleString("en-IN")}
                        </button>
                      ))}
                    </div>
                    {areaBad && <span className="hg-field__err">Enter between {q.min.toLocaleString("en-IN")} and {q.max.toLocaleString("en-IN")} {q.unit}.</span>}
                  </>
                ) : (
                  <div className="hg-calc__seg">
                    {optionsOf(q, answers).map((o, i) => {
                      const [title, sub] = splitLabel(o.label);
                      return (
                        <button key={o.label} type="button" role="radio" aria-checked={i === answers[q.key]} className={i === answers[q.key] ? "is-on" : ""} onClick={() => set(q.key, i)}>
                          <span className="hg-calc__optTitle">{title}</span>
                          {sub && <span className="hg-calc__optSub">{sub}</span>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            <button className="hg-btn hg-calc__go" onClick={calculate} disabled={areaBad}>Calculate my estimate</button>
            <p className="hg-calc__fine">{caveat}</p>
          </div>

          <div className="hg-calc__result">
            {!result ? (
              <div className="hg-calc__empty">
                <svg className="hg-calc__icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 23 24 8l18 15M11 20v20h26V20M20 40V28h8v12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <p>Your estimated cost will appear here once you calculate.</p>
              </div>
            ) : result.unavailable ? (
              <div className="hg-calc__lock hg-calc__lock--full">
                <svg className="hg-calc__icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 40V12h32v28H8ZM8 20h32M16 8v8M32 8v8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <p>{result.unavailable}</p>
                <button className="hg-btn hg-calc__signin" onClick={() => openModal("consultation")}>Book a free site visit</button>
              </div>
            ) : !isSignedIn ? (
              <div className="hg-calc__lock hg-calc__lock--full">
                <svg className="hg-calc__icon" viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="21" width="28" height="19" rx="4" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M16 21v-5a8 8 0 0 1 16 0v5M24 28v6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                <p>Your estimate is ready. Sign in with your phone number to view the cost — no numbers are shown until then.</p>
                <button className="hg-btn hg-calc__signin" onClick={() => openModal("signin", result.lead)}>Please Sign in to view Cost</button>
              </div>
            ) : (
              <>
                <span className="hg-eyebrow">Your estimated cost</span>
                <p className="hg-calc__range">{fmtRange(result.low, result.high)}</p>
                {result.basis && <p className="hg-calc__basis hg-mono">{result.basis}</p>}
                <p className="hg-calc__sub">Excludes tax · final quote after a free site visit</p>

                <div className="hg-calc__breakdown">
                  <dl>
                    {model.breakdown.map((b) => (
                      <div className="hg-calc__row" key={b.label}>
                        <dt>{b.label}</dt>
                        <dd>{fmtLakh(result.base * b.share)}</dd>
                      </div>
                    ))}
                  </dl>
                  <a
                    className="hg-calc__wa"
                    href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi Home Geniee, I got an estimate of " + fmtRange(result.low, result.high) + " for my " + model.subject + " — I'd like to talk next steps.")}`}
                    target="_blank" rel="noreferrer noopener"
                  >
                    Continue on WhatsApp →
                  </a>
                  <p className="hg-calc__note">Our design team will call you within 2 hours.</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
