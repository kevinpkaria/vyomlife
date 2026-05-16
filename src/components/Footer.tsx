import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div>
            <div className="footer__brand">
              <img
                src="/vyom-logo.png"
                alt="Vyom"
                width={150}
                height={70}
                style={{ objectFit: "contain", display: "block", filter: "brightness(1.05)" }}
              />
            </div>
            <p>
              Vyomlife Healthcare Pvt. Ltd.<br />
              Mumbai, Maharashtra, India
            </p>
            <p>
              Driven by science, defined by partnership. Connecting global
              ingredient manufacturers to India&rsquo;s pharmaceutical and
              nutraceutical industry.
            </p>
          </div>
          <div>
            <h5>About</h5>
            <Link href="/who-we-are">Who We Are</Link>
            <Link href="/our-values">Our Values</Link>
            <Link href="/why-choose-us">Why Choose Us</Link>
            <Link href="/regulatory-quality">Regulatory &amp; Quality</Link>
            <Link href="/supply-chain">Supply Chain</Link>
          </div>
          <div>
            <h5>Market Segments</h5>
            <Link href="/pharmaceutical">Pharmaceutical</Link>
            <Link href="/nutraceutical">Nutraceutical</Link>
          </div>
          <div>
            <h5>Reach</h5>
            <Link href="/">Home</Link>
            <Link href="/contact">Contact</Link>
            <a href="mailto:info@vyomlife.com">info@vyomlife.com</a>
            <a href="tel:+912200000000">+91 22 0000 0000</a>
            <a href="#">LinkedIn ↗</a>
          </div>
        </div>

        <div className="footer__bottom">
          <div>© 2026 Vyomlife Healthcare Pvt. Ltd. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
