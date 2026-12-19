import { useState } from 'react';
import { FAQ_CONTENT, SITE_INFO } from '../data/content';
import { ArrowRightIcon, PlusIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import './Faq.css';

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_CONTENT.items[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="duvidas" className="faq" aria-labelledby="faq-heading">
      <div className="container faq__grid">
        <Reveal className="faq__intro">
          <div id="faq-heading">
            <SectionHeader
              eyebrow={FAQ_CONTENT.eyebrow}
              title={FAQ_CONTENT.title}
              lead={FAQ_CONTENT.lead}
            />
          </div>

          <a
            id="faq-whatsapp-link"
            href={SITE_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="faq__direct-link"
          >
            <span>Tirar outra dúvida pelo WhatsApp</span>
            <ArrowRightIcon size={16} />
          </a>
        </Reveal>

        <Reveal delay={90} className="faq__list">
          {FAQ_CONTENT.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div
                key={item.id}
                className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
              >
                <h3 className="faq-item__heading">
                  <button
                    id={buttonId}
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-item__icon" aria-hidden="true">
                      <PlusIcon size={18} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-item__panel"
                >
                  <div className="faq-item__panel-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
