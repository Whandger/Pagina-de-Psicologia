import { useEffect, useState } from 'react';
import { SITE_INFO } from '../data/content';
import { WhatsAppIcon } from './Icons';
import './FloatingWhatsApp.css';

export function FloatingWhatsApp() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const targets = [
      document.getElementById('agendar'),
      document.querySelector('footer.site-footer'),
    ].filter((el): el is Element => el !== null);

    if (targets.length === 0) return;

    const visibleSet = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target);
          } else {
            visibleSet.delete(entry.target);
          }
        });
        setHidden(visibleSet.size > 0);
      },
      { threshold: 0.12 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      id="floating-whatsapp-btn"
      href={SITE_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`floating-whatsapp ${hidden ? 'floating-whatsapp--hidden' : ''}`}
      aria-label="Agendar consulta pelo WhatsApp com Eduarda Priebe"
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : 0}
    >
      <WhatsAppIcon size={22} />
      <span className="floating-whatsapp__label">Agendar via WhatsApp</span>
    </a>
  );
}
