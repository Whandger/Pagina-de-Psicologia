import { NAV_ITEMS, SITE_INFO } from '../data/content';
import { InstagramIcon, MailIcon, WhatsAppIcon } from '../components/Icons';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <a href="#inicio" className="site-footer__logo-lockup">
            <img
              src="/logo-white.png"
              alt=""
              width={40}
              height={40}
              className="site-footer__logo"
              aria-hidden="true"
            />
            <div>
              <p className="site-footer__name">{SITE_INFO.name}</p>
              <p className="site-footer__crp">
                {SITE_INFO.role} · {SITE_INFO.crp}
              </p>
            </div>
          </a>

          <p className="site-footer__note">
            Psicoterapia online orientada pela psicanálise. Atendimento
            regulamentado pelo Conselho Federal de Psicologia, com ética e
            sigilo profissional.
          </p>
        </div>

        <nav className="site-footer__col" aria-label="Navegação do rodapé">
          <h2 className="site-footer__heading">Navegação</h2>
          <ul className="site-footer__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href="#agendar">Agendar consulta</a>
            </li>
          </ul>
        </nav>

        <div className="site-footer__col">
          <h2 className="site-footer__heading">Contato</h2>
          <ul className="site-footer__contacts">
            <li>
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Eduarda Priebe"
              >
                <WhatsAppIcon size={17} />
                <span>WhatsApp · {SITE_INFO.whatsappDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Eduarda Priebe"
              >
                <InstagramIcon size={17} />
                <span>{SITE_INFO.instagramHandle}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE_INFO.emailHref}
                aria-label="Enviar e-mail para Eduarda Priebe"
              >
                <MailIcon size={17} />
                <span>{SITE_INFO.email}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <p>
            © {year} {SITE_INFO.name}, {SITE_INFO.role} — {SITE_INFO.crp}. Todos
            os direitos reservados.
          </p>
          <p>{SITE_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
