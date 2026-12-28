import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="legal">
      <div className="container">
        <div className="legal__inner not-found">
          <p className="not-found__code">Error 404</p>
          <h1 className="legal__title">This page has gone missing.</h1>
          <p>
            The link may be old or mistyped — but the good stuff is still on the
            home page. Let’s get you back to work that gets noticed.
          </p>
          <div className="not-found__actions">
            <Link href="/" className="btn btn--primary">
              Back to home
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/#contact" className="btn btn--outline">
              Start a project
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
