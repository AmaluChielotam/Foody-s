import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faBagShopping } from '@fortawesome/free-solid-svg-icons';
export default function SiteFooter() {
  return <footer className="footer"><div className="container">
    <div className="footer-main">
      <div className="footer-brand"><a href="/" className="brand brand-light"><span className="brand-mark"><span className="brand-mark-inner">f</span><i /></span><span>foodys<span className="brand-dot">.</span></span></a><p>Your favourite campus shops,<br/>delivered with a little extra joy.</p><div className="social-links"><a href="/#contact" aria-label="Instagram">ig</a><a href="/#contact" aria-label="TikTok">tk</a><a href="/#contact" aria-label="X">𝕏</a></div></div>
      <div className="footer-links"><b>Explore</b><a href="/">Home</a><a href="/about">About Foodys</a><a href="/campus-shops">Campus shops</a><a href="/#faqs">FAQs</a></div>
      <div className="footer-links"><b>Say hello</b><a href="/#contact">Contact Foodys</a><a href="/#contact">Partner with us</a><a href="/#contact">Support</a></div>
      <div className="footer-app"><span className="footer-app-icon"><FontAwesomeIcon icon={faBagShopping}/></span><b>Cravings don’t wait.</b><p>Make your next order a Foodys order.</p><a href="/#download">Download the app <FontAwesomeIcon icon={faArrowRight}/></a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Foodys. All good things reserved.</span><div><a href="/#contact">Privacy</a><a href="/#contact">Terms</a></div><span className="footer-made">Made for campus life <span>♥</span></span></div>
  </div></footer>;
}
