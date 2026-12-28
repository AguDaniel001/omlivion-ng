import { socials, type SocialIcon } from "@/lib/content";
import { Facebook, Instagram, LinkedIn, XSocial } from "./icons";

const iconMap: Record<
  SocialIcon,
  (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element
> = {
  x: XSocial,
  instagram: Instagram,
  linkedin: LinkedIn,
  facebook: Facebook,
};

interface SocialLinksProps {
  className?: string;
}

export default function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <ul className={`socials${className ? ` ${className}` : ""}`}>
      {socials.map((social) => {
        const Icon = iconMap[social.icon];
        return (
          <li key={social.name}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="socials__link"
            >
              <Icon />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
