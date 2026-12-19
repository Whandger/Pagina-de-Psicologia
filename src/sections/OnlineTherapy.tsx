import terapiaOnlineImg from '../assets/images/terapia-online.webp';
import { ONLINE_THERAPY_CONTENT } from '../data/content';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import './OnlineTherapy.css';

export function OnlineTherapy() {
  return (
    <section
      id="psicoterapia"
      className="online-therapy"
      aria-labelledby="online-therapy-heading"
    >
      <div className="container">
        <div className="online-therapy__split">
          <Reveal className="online-therapy__media-wrap">
            <figure className="online-therapy__figure">
              <div className="online-therapy__img-frame">
                <img
                  src={terapiaOnlineImg}
                  alt="Ambiente tranquilo e iluminado preparado para sessão de psicoterapia online por videochamada"
                  loading="lazy"
                  width={1200}
                  height={900}
                />
              </div>
              <figcaption className="online-therapy__caption">
                Sessões individuais de 50 minutos por videochamada, com flexibilidade e acolhimento.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={100} className="online-therapy__text-wrap">
            <div id="online-therapy-heading">
              <SectionHeader
                eyebrow={ONLINE_THERAPY_CONTENT.eyebrow}
                title={ONLINE_THERAPY_CONTENT.title}
              />
            </div>

            <div className="online-therapy__paragraphs">
              {ONLINE_THERAPY_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="online-therapy__steps">
          {ONLINE_THERAPY_CONTENT.steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 80}>
              <div className="process-step">
                <span className="process-step__number">{step.number}</span>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__description">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
