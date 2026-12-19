import heroPortrait from '../assets/images/eduarda-hero.webp';
import { HERO_CONTENT, SITE_INFO } from '../data/content';
import {
  ArrowRightIcon,
  ClockIcon,
  ShieldIcon,
  VideoIcon,
  WhatsAppIcon,
} from '../components/Icons';
import './Hero.css';

const HIGHLIGHT_ICONS = [ClockIcon, VideoIcon, ShieldIcon] as const;

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-rule" aria-hidden="true" />
            <span>{HERO_CONTENT.eyebrow}</span>
          </p>

          <h1 id="hero-heading" className="hero__title">
            {HERO_CONTENT.headlinePrefix}
            <em className="hero__title-emphasis">
              {HERO_CONTENT.headlineEmphasis}
            </em>
            {HERO_CONTENT.headlineSuffix}
          </h1>

          <p className="hero__subtitle">{HERO_CONTENT.subtitle}</p>

          <div className="hero__actions">
            <a
              id="hero-whatsapp-cta"
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <WhatsAppIcon size={18} />
              <span>{HERO_CONTENT.primaryCta}</span>
            </a>

            <a
              id="hero-learn-more-cta"
              href="#psicoterapia"
              className="btn btn--secondary"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowRightIcon size={16} />
            </a>
          </div>

          <ul className="hero__highlights" aria-label="Informações do atendimento">
            {HERO_CONTENT.highlights.map((item, index) => {
              const Icon = HIGHLIGHT_ICONS[index];
              return (
                <li key={item.label} className="hero__highlight-item">
                  <span className="hero__highlight-icon">
                    <Icon size={17} />
                  </span>
                  <span className="hero__highlight-text">
                    <strong>{item.label}</strong>
                    <span>{item.detail}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="hero__media">
          <div className="hero__portrait-stage">
            <div className="hero__arch-outline" aria-hidden="true" />
            <div className="hero__arch-frame">
              <img
                src={heroPortrait}
                alt="Psicóloga Eduarda Priebe lendo um livro em ambiente acolhedor"
                className="hero__portrait"
                fetchPriority="high"
                width={1000}
                height={1355}
              />
            </div>

            <div className="hero__credential-card">
              <span className="hero__credential-name">{SITE_INFO.name}</span>
              <span className="hero__credential-meta">
                {SITE_INFO.role} · {SITE_INFO.crp}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
