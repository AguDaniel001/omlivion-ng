import type { Metadata } from "next";
import Link from "next/link";
import { site, whatsappUrl } from "@/lib/content";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Omlivion collects, uses and protects your personal information when you visit ng.omlivion.com or contact us about a project.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Omlivion",
    description:
      "How Omlivion collects, uses and protects your personal information when you contact us.",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="legal">
      <div className="container">
        <div className="legal__inner">
          <h1 className="legal__title">Privacy Policy</h1>
          <p className="legal__updated">Last updated: December 2026</p>

          <div className="legal__body">
            <p>
              Omlivion (“we”, “us”, “our”) is a digital agency based in Enugu,
              Nigeria. This Privacy Policy explains what information we collect
              when you visit ng.omlivion.com or contact us about a project, how we
              use it and the choices you have. We handle personal data in line
              with the Nigeria Data Protection Act (NDPA) 2023.
            </p>

            <h2>1. Information we collect</h2>
            <p>We only collect what we need to respond to you and do our work:</p>
            <ul>
              <li>
                <strong>Details you give us</strong> — such as your name,
                business name, email address, phone or WhatsApp number and the
                details of your project when you fill in our contact form,
                message us on WhatsApp, call or email us.
              </li>
              <li>
                <strong>Technical information</strong> — such as your IP
                address, browser type, device type and pages visited, which our
                hosting provider may record in standard server logs to keep the
                site secure and working properly.
              </li>
              <li>
                <strong>Project information</strong> — content, logins and
                materials you share with us so we can design, build and support
                your website or brand.
              </li>
            </ul>

            <h2>2. How we use your information</h2>
            <ul>
              <li>To reply to your enquiry and prepare a quote or proposal.</li>
              <li>To plan, deliver and support the services you ask us for.</li>
              <li>To keep records for accounting, tax and legal purposes.</li>
              <li>
                To improve our website and services using aggregated,
                non-identifying information.
              </li>
              <li>
                To send you updates about your project or, where you have asked
                us to, occasional relevant news. You can opt out at any time.
              </li>
            </ul>
            <p>
              We do not sell, rent or trade your personal information to
              anyone.
            </p>

            <h2>3. WhatsApp and third-party links</h2>
            <p>
              Our contact form prepares a message and opens WhatsApp on your
              device so you can send it to us. Nothing is sent to us until you
              press send inside WhatsApp. WhatsApp is operated by Meta and its
              own privacy terms apply to your use of that service. Our site
              also links to Google Maps and social media platforms; those
              services have their own privacy policies.
            </p>

            <h2>4. Cookies and analytics</h2>
            <p>
              This site does not use advertising trackers. Our hosting provider
              may use strictly necessary technology to deliver the site
              securely. If we add analytics tools to understand how the site is
              used, we will use aggregated data where possible and update this
              policy to name the provider. You can control cookies through your
              browser settings.
            </p>

            <h2>5. Sharing and retention</h2>
            <p>
              We share personal information only with service providers who
              help us run our business — such as hosting, domain registration,
              email and project management providers — under appropriate
              confidentiality and data protection terms. We may also disclose
              information where required by law or to protect our legal
              rights. We keep enquiry and project records only for as long as
              needed for the purpose they were collected, or as required by
              Nigerian law.
            </p>

            <h2>6. Your rights</h2>
            <p>
              Under the NDPA you have the right to ask for access to the
              personal data we hold about you, to correct it, to ask us to
              delete or restrict its use, to object to certain processing and
              to withdraw consent where processing is based on consent. You
              also have the right to lodge a complaint with the Nigeria Data
              Protection Commission (NDPC). To make a request, email us at{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>. We may need to
              confirm your identity before acting on a request.
            </p>

            <h2>7. Data security</h2>
            <p>
              We use reasonable technical and organisational measures to
              protect the information you share with us against loss, misuse
              and unauthorised access. Please remember that no method of
              transmission over the internet is completely secure.
            </p>

            <h2>8. Changes to this policy</h2>
            <p>
              We may update this policy from time to time to reflect changes in
              our services or the law. The date at the top of this page shows
              when it was last revised.
            </p>

            <h2>9. Contact us</h2>
            <p>
              Questions about this policy or your personal data? Reach us at{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>, call or
              WhatsApp{" "}
              <a href={site.phone.href}>{site.phone.display}</a>, or visit us at{" "}
              {site.address.line1}, {site.address.line2}, {site.address.country}.
            </p>
          </div>

          <div className="legal__back">
            <Link href="/" className="text-link">
              Back to home
              <ArrowRight aria-hidden="true" />
            </Link>{" "}
            <a
              href={whatsappUrl("Hello Omlivion! I have a question about your privacy policy.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Ask us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
