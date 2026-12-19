import { CTA_CONTENT, SITE_INFO } from '../data/content';
import { InstagramIcon, MailIcon, WhatsAppIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import './ContactCta.css';

export function ContactCta() {
  return (
    <section
      id="agendar"
      className="contact-cta"
      aria-labelledby="contact-cta-heading"
    >
      <div className="container">
        <Reveal>
          <div className="contact-cta__card">
            <div id="contact-cta-heading">
              <SectionHeader
                eyebrow={CTA_CONTENT.eyebrow}
                title={CTA_CONTENT.title}
                lead={CTA_CONTENT.description}
                align="center"
                tone="light"
              />
            </div>

            <div className="contact-cta__actions">
              <a
                id="cta-whatsapp-btn"
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--light"
              >
                <WhatsAppIcon size={18} />
                <span>{CTA_CONTENT.primaryCta}</span>
              </a>

              <a
                id="cta-instagram-btn"
                href={SITE_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost-light"
              >
                <InstagramIcon size={18} />
                <span>{CTA_CONTENT.secondaryCta}</span>
              </a>
            </div>

            <div className="contact-cta__meta">
              <a href={SITE_INFO.emailHref} className="contact-cta__email">
                <MailIcon size={15} />
                <span>{SITE_INFO.email}</span>
              </a>
              <span className="contact-cta__dot" aria-hidden="true">
                ·
              </span>
              <span>{SITE_INFO.location}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
