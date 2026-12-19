import './SectionHeader.css';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: 'left' | 'center';
  tone?: 'default' | 'light';
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = 'left',
  tone = 'default',
}: SectionHeaderProps) {
  return (
    <header
      className={`section-header section-header--${align} section-header--${tone}`}
    >
      <p className="section-header__eyebrow">
        <span className="section-header__rule" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="section-header__title">{title}</h2>
      {lead && <p className="section-header__lead">{lead}</p>}
    </header>
  );
}
