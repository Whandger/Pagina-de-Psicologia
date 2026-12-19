import { TOPICS_CONTENT } from '../data/content';
import { TopicIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import './Topics.css';

export function Topics() {
  return (
    <section id="demandas" className="topics" aria-labelledby="topics-heading">
      <div className="container">
        <Reveal>
          <div id="topics-heading">
            <SectionHeader
              eyebrow={TOPICS_CONTENT.eyebrow}
              title={TOPICS_CONTENT.title}
              lead={TOPICS_CONTENT.lead}
              align="center"
            />
          </div>
        </Reveal>

        <div className="topics__grid">
          {TOPICS_CONTENT.items.map((topic, index) => (
            <Reveal key={topic.id} delay={index * 65}>
              <article className="topic-card">
                <div className="topic-card__icon">
                  <TopicIcon name={topic.icon} size={25} />
                </div>
                <h3 className="topic-card__title">{topic.title}</h3>
                <p className="topic-card__description">{topic.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
