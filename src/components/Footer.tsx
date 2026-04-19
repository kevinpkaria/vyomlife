import Link from "next/link";

export default function Footer({ num = "01" }: { num?: string }) {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footmega">
          Vy&shy;om<em>life</em>
          <sup>№ {num}</sup>
        </div>

        <div className="footgrid">
          <div>
            <h5>Dispensary</h5>
            <p>
              Vyomlife Healthcare Pvt. Ltd.
              <br />
              Mumbai · Maharashtra · India
            </p>
            <p>
              Empowering health through science, scale and strategic
              partnerships — one shipment, one study, one principal at a time.
            </p>
          </div>
          <div>
            <h5>Navigate</h5>
            <Link href="/">Index</Link>
            <Link href="/about">About</Link>
            <Link href="/segments">Market segments</Link>
            <Link href="/segments#actives">Ingredient compendium</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <h5>Operations</h5>
            <Link href="/about#regs">Regulatory &amp; Quality</Link>
            <Link href="/about#supply">Supply chain</Link>
            <Link href="/contact#partner">Partner with us</Link>
            <Link href="/contact#sample">Request a sample</Link>
          </div>
          <div>
            <h5>Reach</h5>
            <a href="mailto:hello@vyomlife.com">hello@vyomlife.com</a>
            <a href="tel:+912200000000">+91 · 22 · 0000 · 0000</a>
            <a href="#">LinkedIn ↗</a>
            <a href="#">Newsletter ↗</a>
          </div>
        </div>

        <div className="footbottom">
          <div>© 2026 Vyomlife Healthcare · All rights reserved</div>
          <div>GDP · GMP · WHO-GMP · ISO 9001:2015 · FSSAI</div>
        </div>
      </div>
    </footer>
  );
}
