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
            <h5>Company</h5>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/about#purpose">Our Purpose</Link>
            <Link href="/about#values">Our Values</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <h5>Capabilities</h5>
            <Link href="/segments">Market Segments</Link>
            <Link href="/segments#pharma">Pharmaceutical</Link>
            <Link href="/segments#nutra">Nutraceutical</Link>
            <Link href="/about#regs">Regulatory &amp; Quality</Link>
            <Link href="/about#supply">Supply Chain</Link>
          </div>
          <div>
            <h5>Reach</h5>
            <a href="mailto:info@vyomlife.com">info@vyomlife.com</a>
            <a href="mailto:principals@vyomlife.com">principals@vyomlife.com</a>
            <a href="tel:+912200000000">+91 22 0000 0000</a>
            <a href="#">LinkedIn ↗</a>
          </div>
        </div>

        <div className="footer__bottom">
          <div>© 2026 Vyomlife Healthcare Pvt. Ltd. All rights reserved.</div>
          <div>GDP &middot; GMP &middot; WHO-GMP &middot; ISO 9001:2015 &middot; FSSAI</div>
        </div>
      </div>
    </footer>
  );
}
