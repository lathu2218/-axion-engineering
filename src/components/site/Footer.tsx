import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "../../assets/logo.jpg";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 mb-5">
            <img
  src={logo}
  alt="SME Logo"
  className="h-10 w-auto"
/>
            <div className="font-display text-base font-bold text-foreground">Solids & Models Engineering Pvt.LTD</div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
            We support our partners to reduce their engineering & product development cost up to 75% by offshoring engineering services & sourcing activities to us.


          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.18em] text-foreground font-semibold mb-4">Services</h4>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/services" className="hover:text-primary">API 6D Valves</Link></li>
            <li><Link to="/services" className="hover:text-primary">Compressor Services</Link></li>
            <li><Link to="/services" className="hover:text-primary">Strategic Sourcing</Link></li>
            <li><Link to="/services" className="hover:text-primary">Inspection &amp; QA/QC</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.18em] text-foreground font-semibold mb-4">Company</h4>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/404-expertise" className="hover:text-primary">Expertise</Link></li>
            <li><Link to="/404-industries" className="hover:text-primary">Industries</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.18em] text-foreground font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-3"><Mail className="h-4 w-4 text-primary mt-0.5" /> kirupa@solidsandmodels.com</li>
            <li className="flex gap-3"><Phone className="h-4 w-4 text-primary mt-0.5" /> +91 422 4618254</li>
            <li className="flex gap-3"><MapPin className="h-4 w-4 text-primary mt-0.5" /> 3 A&B SAE Gardens, Kamarajar Road, Red-Fields, Coimbatore - 641018, India
</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col md:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} SME. All rights reserved.</span>
          <span className="tracking-wider">API 6D · ISO 9001 · ASME COMPLIANT</span>
        </div>
      </div>
    </footer>
  );
}
