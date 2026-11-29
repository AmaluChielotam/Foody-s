import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import {
  faArrowDown, faArrowRight, faArrowUpRightFromSquare, faCheck,
  faChevronDown, faChevronLeft, faChevronRight, faClock, faDownload, faHeart,
  faLocationDot, faBars, faBox, faPlay, faMagnifyingGlass, faShieldHalved,
  faBagShopping, faMobileScreenButton, faStar, faStore, faTruck, faUtensils,
  faXmark, faBolt, faCircleCheck, faBasketShopping, faAppleWhole, faCircle,
  faFaceSmile, faHouse, faList, faPlus, faWandMagicSparkles
} from '@fortawesome/free-solid-svg-icons';

const makeIcon = (icon: any) => ({ size = 18, className, ...props }: any) => <FontAwesomeIcon icon={icon} className={className} style={{ fontSize: typeof size === 'number' ? `${size}px` : size }} {...props} />;
const ArrowDownRight = makeIcon(faArrowDown);
const ArrowRight = makeIcon(faArrowRight);
const ArrowUpRight = makeIcon(faArrowUpRightFromSquare);
const Check = makeIcon(faCheck);
const ChevronDown = makeIcon(faChevronDown);
const ChevronLeft = makeIcon(faChevronLeft);
const ChevronRight = makeIcon(faChevronRight);
const Clock3 = makeIcon(faClock);
const Download = makeIcon(faDownload);
const Heart = makeIcon(faHeart);
const MapPin = makeIcon(faLocationDot);
const Menu = makeIcon(faBars);
const PackageCheck = makeIcon(faBox);
const Play = makeIcon(faPlay);
const Search = makeIcon(faMagnifyingGlass);
const ShieldCheck = makeIcon(faShieldHalved);
const ShoppingBag = makeIcon(faBagShopping);
const Smartphone = makeIcon(faMobileScreenButton);
const Sparkles = makeIcon(faWandMagicSparkles);
const Star = makeIcon(faStar);
const Store = makeIcon(faStore);
const Truck = makeIcon(faTruck);
const Utensils = makeIcon(faUtensils);
const X = makeIcon(faXmark);
const Zap = makeIcon(faBolt);
const CircleCheck = makeIcon(faCircleCheck);
const Basket = makeIcon(faBasketShopping);
const AppleIcon = makeIcon(faAppleWhole);
const PlusIcon = makeIcon(faPlus);

const RED = '#E00000';
const slides = [
  {
    title: <>Your favourite food.<br /><span>A tap away.</span></>,
    copy: 'Your favourite meals, right where you are from the {{location}} to wherever your day takes you.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85',
    tag: 'THE CLASSIC BURGER', sub: 'Big flavour. Zero stress.', price: 'From ₦3,500', bg: 'coral'
  },
  {
    title: <>Make room for<br /><span>something delicious.</span></>,
    copy: 'Explore meals, snacks and drinks around the {{location}} all in one easy-to-use app.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=85',
    tag: 'PIZZA O’CLOCK', sub: 'Your break just got better.', price: 'From ₦4,000', bg: 'gold'
  },
  {
    title: <>Your campus day.<br /><span>With more flavour.</span></>,
    copy: 'Wherever your day takes you, from the {{location}} to your next stop, Foodys keeps your cravings moving.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=85',
    tag: 'FRESH & FEEL GOOD', sub: 'A little goodness goes far.', price: 'Made for your day', bg: 'mint'
  }
];

const shopCards = [
  { name: 'The Campus Kitchen', type: 'Meals & local favourites', time: '15–25 min', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80', badge: 'Rice & local meals' },
  { name: 'Crave Corner', type: 'Burgers, chicken wraps & fries', time: '20–30 min', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80', badge: 'Burgers & wraps' },
  { name: 'Campus Bakery', type: 'Fresh pastries, cakes & baked snacks', time: '10–20 min', image: 'https://images.unsplash.com/photo-1551024506-0cc8f3c2a4a0?auto=format&fit=crop&w=700&q=80', badge: 'Pastries & bakes' },
  { name: 'Nook & Noodles', type: 'Rice bowls, noodles & pasta', time: '15–25 min', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80', badge: 'Noodles & pasta' },
  { name: 'The Sip Stop', type: 'Smoothies, coffee & cold drinks', time: '8–15 min', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80', badge: 'Drinks & smoothies' },
  { name: 'Mama’s Pot', type: 'Homestyle Nigerian meals', time: '20–30 min', image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=700&q=80', badge: 'Nigerian dishes' },
];

const benefits = [
  { label: 'Participating campus shops', icon: faStore },
  { label: 'Convenient ordering', icon: faBagShopping },
  { label: 'Helpful order updates', icon: faBox },
  { label: 'More time for your day', icon: faHeart },
  { label: 'Your favourite meals, nearby', icon: faUtensils },
];

const faqs = [
  ['What is Foodys?', 'Foodys is a campus delivery platform that connects you with participating food shops and vendors around Veritas University. Browse, order, track and enjoy from one app.'],
  ['How do I place an order?', 'Download Foodys, choose a participating shop, browse its available menu, add your favourites to your order and follow the checkout steps in the app.'],
  ['Can I order from different shops?', 'You can explore the participating shops available on Foodys and choose the one that fits your craving. Availability and multi-shop ordering depend on the app’s current features.'],
  ['How do I track my delivery?', 'After placing an eligible order, use the order-tracking feature in the Foodys app to follow updates on its progress.'],
];


function Brand() {
  return <a href="/" className="brand" aria-label="Foodys home"><span className="brand-mark"><span className="brand-mark-inner">f</span><i /></span><span>foodys<span className="brand-dot">.</span></span></a>;
}

function HomePage() {
  const [slide, setSlide] = useState(0);
  const [shopIndex, setShopIndex] = useState(1);
  const [benefitIndex, setBenefitIndex] = useState(0);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [email, setEmail] = useState('');
  const [toast, setToast] = useState('');
  const [typedLocation, setTypedLocation] = useState('café');
  const active = slides[slide];
  const locations = ['café', 'hostel', 'classroom'];

  useEffect(() => {
    let wordIndex = 0;
    let characterIndex = locations[0].length;
    let deleting = false;
    let pause = 8;
    const timer = window.setInterval(() => {
      if (pause > 0) { pause -= 1; return; }
      const word = locations[wordIndex];
      if (!deleting) {
        if (characterIndex < word.length) characterIndex += 1;
        else { deleting = true; pause = 7; }
      } else if (characterIndex > 0) {
        characterIndex -= 1;
      } else {
        wordIndex = (wordIndex + 1) % locations.length;
        deleting = false;
      }
      setTypedLocation(locations[wordIndex].slice(0, characterIndex));
    }, 130);
    return () => window.clearInterval(timer);
  }, []);


  useEffect(() => {
    const timer = window.setInterval(() => setSlide((i) => (i + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setBenefitIndex((i) => (i + 1) % benefits.length), 3200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setShopIndex((i) => (i + 1) % shopCards.length), 5200);
    return () => window.clearInterval(timer);
  }, []);

  const nextSlide = () => setSlide((s) => (s + 1) % slides.length);
  const prevSlide = () => setSlide((s) => (s - 1 + slides.length) % slides.length);
  const downloadAction = () => {
    setToast('You’re one step closer to Foodys! Add your official app-store links here.');
    window.setTimeout(() => setToast(''), 4200);
  };
  const submitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setToast(email.trim() ? `Thanks! We’ll keep ${email} in the loop.` : 'Enter your email to continue.');
    window.setTimeout(() => setToast(''), 4200);
    if (email.trim()) setEmail('');
  };

  return <div id="home" className="site-shell">
    <SiteHeader active="home"/>

    <main>
      <section className="hero container">
        <div className="hero-copy">
          <AnimatePresence mode="wait"><motion.h1 key={slide} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .3 }}>{active.title}</motion.h1></AnimatePresence>
          <p className="hero-description">{active.copy.split("{{location}}").map((part, index) => <React.Fragment key={index}>{part}{index === 0 && <span className="typing-location"><span>{typedLocation}</span><i aria-hidden="true" /></span>}</React.Fragment>)}</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={downloadAction}><Download size={18} /> Download Foodys <ArrowRight size={17} /></button>
            <a className="btn-secondary" href="/campus-shops">Explore campus shops <ArrowRight size={16} /></a>
          </div>
        </div>
        <div className={`hero-visual ${active.bg}`}>
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <AnimatePresence mode="wait">
            <motion.div className="hero-food-frame" key={active.image} initial={{ opacity: 0, scale: .94, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: .96, rotate: -2 }} transition={{ duration: .45 }}>
              <img src={active.image} alt="Delicious meal available from participating campus shops" />
            </motion.div>
          </AnimatePresence>
          <motion.div className="floating-card food-tag" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}><span className="mini-food-icon">✦</span><div><b>{active.tag}</b><small>{active.sub}</small></div><span className="tag-price">{active.price}</span></motion.div>
          <motion.div className="floating-card delivery-tag" animate={{ y: [0, 7, 0] }} transition={{ duration: 3.5, repeat: Infinity }}><span className="delivery-icon"><Truck size={19} /></span><div><b>Good things are moving</b><small>Order. Track. Enjoy.</small></div><span className="live-dot" /></motion.div>
          <div className="hero-sticker"><span>MADE FOR</span><b>CAMPUS<br/>LIFE!</b><ArrowDownRight size={24}/></div>
          <div className="slider-controls">
            <div className="slider-count"><b>0{slide + 1}</b><span>/</span>0{slides.length}</div>
            <div className="slider-dots">{slides.map((s, i) => <button key={s.tag} aria-label={`Show slide ${i + 1}`} onClick={() => setSlide(i)} className={i === slide ? 'dot active' : 'dot'} />)}</div>
            <div className="slider-arrows"><button aria-label="Previous slide" onClick={prevSlide}><ChevronLeft size={19}/></button><button aria-label="Next slide" onClick={nextSlide}><ChevronRight size={19}/></button></div>
          </div>
          <div className="hero-scribble">yum<span>!</span></div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Foodys benefits">
        <div className="container trust-inner">
          <div className="trust-intro"><b>Made for your campus day.</b></div>
          <div className="benefit-carousel" aria-live="polite"><AnimatePresence mode="wait"><motion.div className="benefit-slide" key={benefitIndex} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .28 }}><FontAwesomeIcon icon={benefits[benefitIndex].icon}/><span>{benefits[benefitIndex].label}</span></motion.div></AnimatePresence><div className="benefit-dots">{benefits.map((item, i) => <button key={item.label} aria-label={`Show ${item.label}`} onClick={() => setBenefitIndex(i)} className={i === benefitIndex ? 'active' : ''}/>)}</div></div>
        </div>
      </section>

      <section id="how-it-works" className="section process-section">
        <div className="container">
          <div className="section-heading process-heading">
            <h2>Good food, in <span>3 simple steps.</span></h2>
            <p>No complicated process, no unnecessary fuss. Here’s how Foodys gets your cravings from a campus shop to you.</p>
          </div>
          <div className="process-journey">
            <svg className="process-wave" viewBox="0 0 1100 230" preserveAspectRatio="none" aria-hidden="true"><path d="M31 50 C180 50 180 145 550 145 S920 50 1069 50" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/></svg>
            <article className="journey-step journey-one"><span className="journey-number">1</span><span className="journey-icon"><FontAwesomeIcon icon={faStore}/></span><h3>Choose your spot</h3><p>Explore participating campus shops and pick the food you’re craving.</p></article>
            <article className="journey-step journey-two"><span className="journey-number">2</span><span className="journey-icon"><FontAwesomeIcon icon={faBagShopping}/></span><h3>Place your order</h3><p>Add your favourites, confirm your order and let the shop get it ready.</p></article>
            <article className="journey-step journey-three"><span className="journey-number">3</span><span className="journey-icon"><FontAwesomeIcon icon={faTruck}/></span><h3>Get it and enjoy</h3><p>Keep an eye on your order updates, then get back to enjoying your day.</p></article>
          </div>
        </div>
      </section>

      <section id="campus-shops" className="section shops-section">
        <div className="container">
          <div className="shops-head"><div><h2>Good food has <span>good company.</span></h2><p>Meet the campus shops partnering with Foodys — where they are, what they make and what you might feel like ordering.</p></div><a href="/campus-shops" className="text-link">Meet all our shops <ArrowUpRight size={18}/></a></div>
          <div className="shop-carousel" aria-label="Featured campus shops">
            <button className="shop-arrow shop-arrow-left" aria-label="Previous shop" onClick={() => setShopIndex((i) => (i - 1 + shopCards.length) % shopCards.length)}><ChevronLeft size={20}/></button>
            <div className="shop-stage">{[-1, 0, 1].map((offset) => { const index = (shopIndex + offset + shopCards.length) % shopCards.length; const shop = shopCards[index]; return <motion.article className={`shop-card shop-card-${offset === 0 ? 'active' : offset < 0 ? 'left' : 'right'}`} key={shop.name} onClick={() => setShopIndex(index)} initial={{ opacity: 0, y: 12 }} animate={{ opacity: offset === 0 ? 1 : .76, y: 0, scale: offset === 0 ? 1 : .88 }} transition={{ duration: .38, ease: 'easeOut' }}>
              <div className="shop-image"><img src={shop.image} alt={`${shop.type} from ${shop.name}`} loading="lazy"/><span className="shop-badge">{shop.badge}</span><button className="shop-heart" aria-label={`Save ${shop.name}`} onClick={(e) => { e.stopPropagation(); e.currentTarget.classList.toggle('liked'); }}><Heart size={18}/></button></div>
              <div className="shop-content"><div><h3>{shop.name}</h3><p>{shop.type}</p></div><span className="shop-time"><Clock3 size={14}/>{shop.time}</span><div className="shop-footer"><span><MapPin size={14}/> Veritas University</span><button onClick={(e) => { e.stopPropagation(); window.location.assign('/campus-shops'); }}>Shop details <ArrowRight size={15}/></button></div></div>
            </motion.article>; })}</div>
            <button className="shop-arrow shop-arrow-right" aria-label="Next shop" onClick={() => setShopIndex((i) => (i + 1) % shopCards.length)}><ChevronRight size={20}/></button>
            <div className="shop-dots" aria-label="Choose a campus shop">{shopCards.map((shop, i) => <button key={shop.name} aria-label={`Show ${shop.name}`} className={i === shopIndex ? 'active' : ''} onClick={() => setShopIndex(i)}/>)}</div>
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container">
          <div className="why-heading"><h2>Why students choose <span>Foodys.</span></h2><p>Campus life moves fast. Getting your favourite things shouldn’t slow you down.</p></div>
          <div className="why-grid">
            <motion.article className="why-card why-red" whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 220, damping: 24 }}><span className="why-icon"><Store size={26}/></span><span className="why-number">01 / DISCOVER</span><h3>Your campus, all in one place.</h3><p>Find participating shops around Veritas without hopping between different pages and menus.</p></motion.article>
            <motion.article className="why-card why-yellow" whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 220, damping: 24 }}><span className="why-icon"><Zap size={26}/></span><span className="why-number">02 / EASY</span><h3>Less hassle. More yum.</h3><p>Browse what you’re craving and place an order through one simple app experience.</p><span className="why-decoration">✦</span></motion.article>
            <motion.article className="why-card why-mint" whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 220, damping: 24 }}><span className="why-icon"><PackageCheck size={26}/></span><span className="why-number">03 / IN THE LOOP</span><h3>Know what’s happening.</h3><p>Follow order updates and feel more in control from checkout to delivery.</p><span className="why-decoration">♡</span></motion.article>
          </div>
        </div>
      </section>

      <section className="section feature-section">
        <div className="container feature-layout">
          <div className="phone-stage">
            <div className="phone-halo" />
            <motion.div className="phone-mock" initial={{ y: 30, rotate: -5 }} whileInView={{ y: 0, rotate: -3 }} viewport={{ once: true }} transition={{ duration: .7 }}>
              <div className="phone-notch" /><div className="phone-status"><span>9:41</span><span>● ▰ ▴</span></div>
              <div className="phone-brand"><Brand/></div>
              <div className="phone-greeting">Hey there, foodie 👋<h3>What are you craving?</h3></div>
              <div className="phone-search"><Search size={14}/> Search meals or shops</div>
              <div className="phone-categories"><span>🍛<small>Meals</small></span><span>🍔<small>Burgers</small></span><span>🍕<small>Pizza</small></span><span>🧋<small>Drinks</small></span></div>
              <div className="phone-promo"><span>YOUR NEXT<br/>FAVOURITE</span><b>is a tap away.</b><span className="promo-emoji">🍔</span></div>
              <div className="phone-label">Popular near you <span>See all</span></div>
              <div className="phone-meal"><img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=250&q=75" alt="Burger preview"/><div><b>Classic Burger</b><small>Crave Corner</small><strong>₦3,500</strong></div><span>＋</span></div>
              <div className="phone-nav"><span>⌂<small>Home</small></span><span>♡<small>Saved</small></span><span>▤<small>Orders</small></span><span>☺<small>Profile</small></span></div>
            </motion.div>
            <div className="phone-float float-one"><span>⚡</span><div><b>Easy ordering</b><small>Just a few taps</small></div></div>
            <div className="phone-float float-two"><span>♡</span><div><b>Your go-to spots</b><small>All in one place</small></div></div>
          </div>
          <div className="feature-copy"><h2>Good food is great.<br/><span>Convenience is better.</span></h2><p>Foodys brings participating campus shops closer to you. No more wondering where to start — just find your craving, place your order and keep your day moving.</p>
            <div className="feature-list"><div><span className="feature-icon"><Search/></span><div><b>Find your kind of delicious</b><p>Browse shops and discover something new or stick with your go-to.</p></div></div><div><span className="feature-icon"><ShieldCheck/></span><div><b>Stay in the loop</b><p>Order updates help you know what’s happening next.</p></div></div><div><span className="feature-icon"><Smartphone/></span><div><b>Made for life on campus</b><p>A simple app experience built around busy student days.</p></div></div></div>
            <button className="btn-primary" onClick={downloadAction}><Download size={18}/> Get the Foodys app <ArrowRight size={17}/></button>
          </div>
        </div>
      </section>

      <section id="download" className="download-section">
        <div className="container">
          <div className="download-panel">
            <div className="download-shapes"><span/><span/><span/></div>
            <div className="download-art"><div className="download-circle"><img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=85" alt="A delicious spread of food"/><span className="circle-label">YOUR CRAVINGS<br/>HAVE A HOME.</span></div><div className="download-spark spark-b">✦</div><div className="download-sticker">TAP.<br/>ORDER.<br/><i>YUM.</i></div></div>
            <div className="download-copy"><h2>One app. More options.<br/><span>Way more yum.</span></h2><p>Bring your favourite campus shops to your fingertips. Download Foodys and make your next meal the easiest decision of your day.</p><div className="download-buttons"><button className="store-button" onClick={downloadAction}><span className="store-icon"><FontAwesomeIcon icon={faPlay}/></span><span><b>Google Play</b></span><ArrowUpRight size={18}/></button><button className="store-button" onClick={downloadAction}><span className="apple-icon"><FontAwesomeIcon icon={faAppleWhole}/></span><span><b>App Store</b></span><ArrowUpRight size={18}/></button></div><small className="store-note">Official app-store links can be connected here before launch.</small></div>
          </div>
        </div>
      </section>

      <section id="faqs" className="section faq-section"><div className="container faq-layout"><div><h2>Curious?<br/><span>We’ve got you.</span></h2><p>Everything you need to know before your first Foodys order.</p><a className="text-link" href="#contact">Still need help? Talk to us <ArrowRight size={17}/></a></div><div className="faq-list">{faqs.map(([q, a], i) => <div className={`faq-item faq-tone-${i % 4} ${faqOpen === i ? 'faq-expanded' : ''}`} key={q}><button onClick={() => setFaqOpen(faqOpen === i ? null : i)} aria-expanded={faqOpen === i}><span><i>0{i + 1}</i>{q}</span><ChevronDown size={19}/></button><AnimatePresence>{faqOpen === i && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{a}</p></motion.div>}</AnimatePresence></div>)}</div></div></section>

      <section id="contact" className="newsletter-section"><div className="container newsletter-inner"><div><h2>Good things are <span>delivering.</span></h2><p>Be first to hear about Foodys updates, campus shop additions and more.</p></div><form onSubmit={submitEmail}><label className="sr-only" htmlFor="email">Your email address</label><input id="email" type="email" required placeholder="Enter your email address" value={email} onChange={e => setEmail(e.target.value)}/><button type="submit">Keep me posted <ArrowRight size={17}/></button><small>This demo form does not send or store email addresses yet.</small></form></div></section>
    </main>

    <SiteFooter/>
    <AnimatePresence>{toast && <motion.div className="toast" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}><Check size={17}/>{toast}<button aria-label="Close notification" onClick={() => setToast('')}><X size={15}/></button></motion.div>}</AnimatePresence>
  </div>;
}

export default HomePage;