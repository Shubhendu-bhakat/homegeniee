import { Link } from "react-router-dom";
import { featuredServices } from "../data/services";
import { site } from "../data/site";
import SectionHeading from "../components/SectionHeading";
import TiltCard from "../components/TiltCard";
import Reveal from "../components/Reveal";
import LoopCarousel from "../components/LoopCarousel";
import useIsDesktop from "../hooks/useIsDesktop";

/**
 * All service verticals from the homepage, each keeping its original eyebrow,
 * heading and copy. Cards tilt in 3D on pointer; the image sits on a positive
 * translateZ so it genuinely lifts off the card face rather than faking depth.
 */
export default function ServiceShowcase() {
  const isDesktop = useIsDesktop();
  // A tel: link is dead weight on a mouse-driven laptop — no dialer to hand
  // off to — so desktop routes "Call now" to a WhatsApp chat instead.
  const callHref = isDesktop
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi Home Geniee, I'd like to talk about a project.")}`
    : `tel:${site.phonePrimary}`;

  return (
    <section className="hg-section hg-services" aria-labelledby="hg-services-title">
      <div className="hg-shell">
        <SectionHeading
          eyebrow="What we build"
          title={<span id="hg-services-title">Multiple verticals, one point of contact</span>}
          lede="Interior design, modular kitchens, civil work, fabrication and greenscape. You brief one team and one team carries it through."
        />

        <Reveal>
          <LoopCarousel
            className="hg-services__rank"
            items={featuredServices}
            getKey={(s) => s.slug}
            label="Our services"
            noun="services"
            renderItem={(s, { clone }) => (
              <TiltCard className="hg-svc" glare={false}>
                <Link to={s.href ?? `/services/${s.slug}`} className="hg-svc__link" tabIndex={clone ? -1 : undefined} draggable="false">
                  <div className="hg-svc__media">
                    {/* Only the real card plays its clip; the loop's spare copies show the still. */}
                    {s.video && !clone ? (
                      <video
                        src={s.video}
                        poster={s.videoPoster}
                        autoPlay
                        loop
                        muted
                        playsInline
                        disablePictureInPicture
                        disableRemotePlayback
                        preload="auto"
                      />
                    ) : (
                      <img src={clone && s.videoPoster ? s.videoPoster : s.image} alt="" loading="lazy" decoding="async" draggable="false" />
                    )}
                  </div>
                  <div className="hg-svc__body">
                    <span className="hg-eyebrow hg-svc__eyebrow">{s.eyebrow}</span>
                    <h3 className="hg-svc__title">{s.title}</h3>
                    <p className="hg-svc__copy">{s.body}</p>
                  </div>
                </Link>
                <div className="hg-svc__actions">
                  <Link to={s.href ?? `/services/${s.slug}`} className="hg-svc__more hg-mono" tabIndex={clone ? -1 : undefined}>View more →</Link>
                  <a
                    href={callHref}
                    className="hg-svc__call hg-mono"
                    target={isDesktop ? "_blank" : undefined}
                    rel={isDesktop ? "noreferrer noopener" : undefined}
                    tabIndex={clone ? -1 : undefined}
                  >
                    Call now
                  </a>
                </div>
              </TiltCard>
            )}
          />
        </Reveal>
      </div>
    </section>
  );
}
