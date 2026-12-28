import Image from "next/image";
import Link from "next/link";
import { navItems, site, whatsappUrl } from "@/lib/content";
import {
  ArrowUp,
  Mail,
  MapPin,
  Phone,
  WhatsApp,
} from "./icons";
import SocialLinks from "./social-links";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" data-theme="dark">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link href="/" aria-label="Omlivion — home" className="site-footer__logo">
              <Image
                src="/assets/images/logo/omlivion-logo-light.svg"
                alt="Omlivion"
                width={172}
                height={38}
              />
            </Link>
            <p className="site-footer__tagline">
              Making businesses impossible to overlook.
            </p>
            <p className="site-footer__blurb">
              A Nigerian digital agency building websites, brands and digital
              campaigns for ambitious businesses.
            </p>
            <SocialLinks className="site-footer__socials" />
          </div>

          <nav aria-label="Footer" className="site-footer__col">
            <h2 className="site-footer__heading">Explore</h2>
            <ul className="site-footer__links">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/#contact">Contact</Link>
              </li>
            </ul>
          </nav>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Get in touch</h2>
            <ul className="site-footer__contact">
              <li>
                <a href={`mailto:${site.email}`}>
                  <Mail aria-hidden />
                  <span>{site.email}</span>
                </a>
              </li>
              <li>
                <a href={site.phone.href}>
                  <Phone aria-hidden />
                  <span>{site.phone.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsApp aria-hidden />
                  <span>Message us on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={site.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin aria-hidden />
                  <span>
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </span>
                </a>
              </li>
            </ul>
            <p className="site-footer__serving">
              Proudly based in Enugu, serving businesses across Nigeria.
            </p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} Omlivion. All rights reserved.
          </p>
          <p className="site-footer__built">Built in Enugu, Nigeria.</p>
          <div className="site-footer__legal">
            <Link href="/privacy">Privacy</Link>
            <a href="#top" className="site-footer__top-link">
              Back to top
              <ArrowUp aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
