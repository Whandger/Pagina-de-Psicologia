import aboutPortrait from '../assets/images/eduarda-portrait.webp';
import { ABOUT_CONTENT, SITE_INFO } from '../data/content';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import './About.css';

export function About() {
  return (
    <section id="sobre" className="about" aria-labelledby="about-heading">
      <div className="container about__grid">
        <Reveal className="about__content">
          <div id="about-heading">
            <SectionHeader
              eyebrow={ABOUT_CONTENT.eyebrow}
              title={ABOUT_CONTENT.title}
            />
          </div>

          <p className="about__subtitle">{ABOUT_CONTENT.subtitle}</p>

          <div className="about__bio">
            {ABOUT_CONTENT.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 28)}>{paragraph}</p>
            ))}
          </div>

          <dl className="about__credentials">
            {ABOUT_CONTENT.credentials.map((item) => (
              <div key={item.title} className="about__credential">
                <dt>{item.title}</dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={110} className="about__media">
          <figure className="about__figure">
            <div className="about__frame-accent" aria-hidden="true" />
            <div className="about__photo-wrap">
              <img
                src={aboutPortrait}
                alt="Retrato da psicóloga Eduarda Priebe sorrindo ao ar livre"
                decoding="async"
                width={880}
                height={1100}
              />
            </div>
            <figcaption className="about__caption">
              <span>{SITE_INFO.name}</span>
              <span>{SITE_INFO.crp}</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
