import type { SVGProps } from 'react';
import type { TopicIconName } from '../data/content';

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

const baseProps = (size: number): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
});

export function WhatsAppIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.5Z" />
      <path d="M9.5 8.9c-.2-.5-.4-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.1 3.1 1.3 3.3c.2.2 2.2 3.4 5.4 4.7 2.6 1 3.2.8 3.7.8.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4l-1.9-.9c-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-2Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} strokeWidth={1.7} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MailIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} strokeWidth={1.7} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4.5 7 7.5 5.5L19.5 7" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg
      {...baseProps(size)}
      strokeWidth={1.7}
      className={className ? `icon-arrow ${className}` : 'icon-arrow'}
      {...props}
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function MenuIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} strokeWidth={1.7} {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h12" />
    </svg>
  );
}

export function CloseIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} strokeWidth={1.7} {...props}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function PlusIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} strokeWidth={1.6} {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

export function VideoIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="3" y="6.5" width="13" height="11" rx="2" />
      <path d="m16 10 5-2.5v9L16 14" />
    </svg>
  );
}

export function ClockIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function ShieldIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M12 3 5 6v5.5c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5V6l-7-3Z" />
      <path d="m9.2 12.2 2 2 3.8-4.2" />
    </svg>
  );
}

/**
 * Fine-line editorial SVG icons tailored for the 6 psychotherapy themes.
 */
export function TopicIcon({
  name,
  size = 26,
}: {
  name: TopicIconName;
  size?: number;
}) {
  switch (name) {
    case 'depressao':
      return (
        <svg {...baseProps(size)}>
          <path d="M6.5 14.5h11a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6-1.3A3.8 3.8 0 0 0 6.5 14.5Z" />
          <path d="M9 17.5v2" />
          <path d="M12.5 17.5v3" />
          <path d="M16 17.5v2" />
        </svg>
      );
    case 'ansiedade':
      return (
        <svg {...baseProps(size)}>
          <path d="M3.5 12c2.2-3.5 4.3-3.5 6.5 0s4.3 3.5 6.5 0 3.3-2.4 4-1.2" />
          <path d="M3.5 16.5c2.2-2.6 4.3-2.6 6.5 0s4.3 2.6 6.5 0" />
          <path d="M6 7.5c1.8-2 3.8-2 5.6 0s3.8 2 5.6 0" />
        </svg>
      );
    case 'alimentar':
      return (
        <svg {...baseProps(size)}>
          <path d="M12 20c4.4 0 7.5-3.1 7.5-7.2 0-3.8-2.6-6.8-6-7.6-.8 2-2.2 3.4-4 4.2" />
          <path d="M12 20c-4.4 0-7.5-3.1-7.5-7.2 0-3.8 2.6-6.8 6-7.6" />
          <path d="M12 5.2C12 3.8 13.2 2.8 14.8 2.8" />
        </svg>
      );
    case 'luto':
      return (
        <svg {...baseProps(size)}>
          <path d="M12 21V11" />
          <path d="M12 14c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6Z" />
          <path d="M12 11c0-3.5 2.5-6 6-6 0 3.5-2.5 6-6 6Z" />
          <path d="M8.5 21h7" />
        </svg>
      );
    case 'relacionamento':
      return (
        <svg {...baseProps(size)}>
          <circle cx="9.5" cy="12" r="5.5" />
          <circle cx="14.5" cy="12" r="5.5" />
        </svg>
      );
    case 'autoestima':
      return (
        <svg {...baseProps(size)}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v2.5" />
          <path d="M12 18.5V21" />
          <path d="M3 12h2.5" />
          <path d="M18.5 12H21" />
          <path d="m5.6 5.6 1.8 1.8" />
          <path d="m16.6 16.6 1.8 1.8" />
          <path d="m18.4 5.6-1.8 1.8" />
          <path d="m7.4 16.6-1.8 1.8" />
        </svg>
      );
  }
}
