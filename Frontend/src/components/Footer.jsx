import "../styles/footer.css";
import SocialMedia from "./SocialMedia";
import QuickLinks from "./QuickLinks";
import Support from "./Support";
import ContactUs from "./ContactUs";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <SocialMedia />
        <QuickLinks />
        <Support />
        <ContactUs />
      </div>

      <div className="footer__bottom">
        <p>© 2026 E-Book. All rights reserved.</p>
      </div>
    </footer>
  );
}
