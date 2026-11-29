import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faInstagram,
  faFacebook,
  faTiktok,
  faWhatsapp,
  faXTwitter,
} from '@fortawesome/free-brands-svg-icons';

import {
  faArrowRight,
  faEnvelope,
  faLocationDot,
  faPhone,
  faPaperPlane,
  faCheck,
  faClock,
} from '@fortawesome/free-solid-svg-icons';



function DeliveryScene() {
  return (
    <div
      className="delivery-scene"
      role="img"
      aria-label="A Foodys delivery rider handing an order to a customer"
    >
      <div className="scene-sun" />
      <div className="scene-cloud cloud-a" />
      <div className="scene-cloud cloud-b" />

      <div className="scene-building building-a">
        <i /><i /><i /><i />
      </div>
      <div className="scene-building building-b">
        <i /><i /><i />
      </div>

      <div className="scene-ground">
        <span className="ground-line" />
      </div>

      {/* Delivery rider and scooter */}
      <motion.div
        className="scene-rider"
        initial={{ x: -180, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          duration: 1.7,
          delay: 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <svg
          viewBox="0 0 240 250"
          width="100%"
          height="100%"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Scooter wheels */}
          <circle cx="53" cy="205" r="25" fill="#292321" />
          <circle cx="53" cy="205" r="13" fill="#E9E0D8" />
          <circle cx="190" cy="205" r="25" fill="#292321" />
          <circle cx="190" cy="205" r="13" fill="#E9E0D8" />

          {/* Scooter body */}
          <path d="M53 205 L76 163 Q82 153 97 158 L153 177 L190 205" stroke="#292321" strokeWidth="9" strokeLinecap="round" />
          <path d="M78 164 L125 164 Q145 164 157 184 L179 195 L91 195 Q73 195 68 183Z" fill="#F18A45" />
          <path d="M96 158 L113 143 L147 143 L157 177" stroke="#292321" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M145 143 L158 121 L181 121" stroke="#292321" strokeWidth="6" strokeLinecap="round" />
          <path d="M178 121 L190 133" stroke="#292321" strokeWidth="5" strokeLinecap="round" />
          <path d="M178 195 L190 205" stroke="#292321" strokeWidth="6" strokeLinecap="round" />

          {/* Rider's legs */}
          <path d="M117 133 L137 163 L163 177" stroke="#292321" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M163 177 L179 178" stroke="#292321" strokeWidth="13" strokeLinecap="round" />

          {/* Rider's body */}
          <path d="M99 77 Q119 67 135 83 L150 125 Q153 137 140 143 L107 150 Q94 151 91 137 L83 104 Q81 88 99 77Z" fill="#F18A45" />
          <path d="M101 91 L83 119 L112 139" stroke="#292321" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />

          {/* Rider's arm */}
          <path d="M128 91 L153 112 L177 121" stroke="#C77C50" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="179" cy="121" r="7" fill="#C77C50" />

          {/* Rider's neck and head */}
          <path d="M103 73 L104 86 L119 91 L123 75" fill="#C77C50" />
          <circle cx="111" cy="57" r="25" fill="#C77C50" />

          {/* Helmet */}
          <path d="M87 58 Q84 27 113 26 Q140 26 140 58 L131 61 Q123 45 106 45 Q96 45 88 62Z" fill="#172D43" />
          <path d="M88 59 L137 59" stroke="#F5C56D" strokeWidth="5" strokeLinecap="round" />
          <path d="M137 58 L149 64" stroke="#172D43" strokeWidth="6" strokeLinecap="round" />

          {/* Face detail */}
          <circle cx="121" cy="60" r="2.5" fill="#292321" />
          <path d="M119 72 Q126 77 132 71" stroke="#75452F" strokeWidth="2.5" strokeLinecap="round" />

          {/* Foodys delivery box */}
          <path d="M23 101 L75 101 L80 151 L18 151Z" fill="#F4B85C" />
          <path d="M23 101 L49 87 L75 101" fill="#E99A42" />
          <path d="M18 151 L80 151" stroke="#C77C50" strokeWidth="3" />
          <text x="49" y="132" textAnchor="middle" fill="#172D43" fontSize="19" fontWeight="800" fontFamily="Arial">f</text>

          {/* Small scooter headlight */}
          <circle cx="184" cy="145" r="8" fill="#F5C56D" />
        </svg>
      </motion.div>

      {/* Customer waiting for the order */}
      <motion.div
        className="scene-customer"
        initial={{ x: 65, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          duration: 1,
          delay: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <svg
          viewBox="0 0 150 240"
          width="100%"
          height="100%"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Legs */}
          <path d="M54 173 L48 221" stroke="#172D43" strokeWidth="17" strokeLinecap="round" />
          <path d="M91 173 L101 221" stroke="#172D43" strokeWidth="17" strokeLinecap="round" />
          <path d="M48 221 L33 226" stroke="#292321" strokeWidth="10" strokeLinecap="round" />
          <path d="M101 221 L115 226" stroke="#292321" strokeWidth="10" strokeLinecap="round" />

          {/* Body */}
          <path d="M43 91 Q72 77 101 94 L108 169 Q108 181 96 181 L43 181 Q32 181 34 169Z" fill="#E9A36F" />
          <path d="M45 105 L32 140" stroke="#C77C50" strokeWidth="12" strokeLinecap="round" />
          <path d="M100 105 L119 127 L136 111" stroke="#C77C50" strokeWidth="12" strokeLinecap="round" />
          <circle cx="136" cy="110" r="7" fill="#C77C50" />

          {/* Neck */}
          <path d="M61 75 L62 94 L82 94 L84 75" fill="#C77C50" />

          {/* Head */}
          <circle cx="73" cy="53" r="28" fill="#C77C50" />

          {/* Hair */}
          <path d="M45 55 Q38 21 68 17 Q101 12 102 48 L98 68 Q91 48 86 43 Q72 57 48 47Z" fill="#292321" />
          <path d="M45 47 Q35 64 45 81" stroke="#292321" strokeWidth="9" strokeLinecap="round" />

          {/* Face */}
          <circle cx="63" cy="56" r="2.5" fill="#292321" />
          <circle cx="83" cy="56" r="2.5" fill="#292321" />
          <path d="M64 69 Q74 78 85 68" stroke="#75452F" strokeWidth="3" strokeLinecap="round" />

          {/* Shirt detail */}
          <path d="M57 102 L73 119 L89 102" stroke="#FFF6EF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>

      {/* Parcel handoff */}
      <motion.div
        className="scene-parcel"
        initial={{ x: -100, y: 15, scale: 0.7, opacity: 0 }}
        animate={{
          x: [-100, 0, 35],
          y: [15, -15, 0],
          scale: [0.7, 1, 1],
          opacity: [0, 1, 1],
        }}
        transition={{
          duration: 1.4,
          delay: 2,
          times: [0, 0.65, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <span />
        <i />
        <b>f</b>
      </motion.div>

      {/* Delivery confirmation */}
      <motion.div
        className="scene-handoff"
        initial={{ opacity: 0, y: 12, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.45,
          delay: 3.1,
          ease: 'easeOut',
        }}
      >
        <FontAwesomeIcon icon={faCheck} />
        Order delivered!
      </motion.div>

      <span className="scene-caption">
        A little joy, right to your door.
      </span>
    </div>
  );
}



export default function ContactPage(){
 const [form,setForm]=useState({name:'',email:'',topic:'General enquiry',message:''}); const [sent,setSent]=useState(false);
 const update=(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>)=>setForm({...form,[e.target.name]:e.target.value});
 const submit=(e:React.FormEvent)=>{e.preventDefault();setSent(true);};
 return <div className="site-shell inner-page contact-page"><SiteHeader active="contact"/><main>
  <section className="inner-hero contact-hero"><div className="container contact-hero-grid">
   <motion.div className="inner-hero-copy" initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.65}}><h1>Let's talk.<br/><span>We're listening.</span></h1><p>Questions about an order, a campus shop or partnering with Foodys? Send us a note. We'd love to hear from you.</p><div className="contact-quick-links"><a href="mailto:hello@foodys.com.ng"><i><FontAwesomeIcon icon={faEnvelope}/></i><span><small>EMAIL OUR TEAM</small><b>hello@foodys.com.ng</b></span></a><a href="/faqs"><i><FontAwesomeIcon icon={faArrowRight}/></i><span><small>NEED A QUICK ANSWER?</small><b>Visit the FAQs</b></span></a></div></motion.div>
   <motion.div className="contact-scene-wrap" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.7,delay:.15}}><DeliveryScene/></motion.div>
  </div></section>
  <section className="contact-main-section"><div className="container contact-main-grid">
   <div className="contact-form-side"><div className="contact-section-heading"><h2>How can we <em>help?</em></h2><p>Fill in the details and tell us what's on your mind.</p></div>
    <form className="contact-form" onSubmit={submit}><div className="contact-form-row"><label>Your name<input name="name" value={form.name} onChange={update} placeholder="e.g. Amaka Okafor" required/></label><label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label></div><label>What can we help with?<select name="topic" value={form.topic} onChange={update}><option>General enquiry</option><option>Order support</option><option>Campus shop partnership</option><option>Feedback</option></select></label><label>Your message<textarea name="message" value={form.message} onChange={update} placeholder="Tell us a little more..." rows={5} required/></label><button className="contact-submit" type="submit">Send your message <FontAwesomeIcon icon={faPaperPlane}/></button><AnimatePresence>{sent&&<motion.p className="contact-form-note" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}}>Thanks for reaching out. This demo form is ready for a backend connection; no message has been sent yet.</motion.p>}</AnimatePresence></form>
   </div>
   <aside className="contact-info-side"><div className="contact-info-card"><h3>Come find us</h3><p>Foodys is made for campus life at Veritas University.</p><div className="contact-info-line"><i><FontAwesomeIcon icon={faLocationDot}/></i><span><b>Our campus</b><small>Veritas University, Bwari, Abuja, Nigeria</small></span></div><div className="contact-info-line"><i><FontAwesomeIcon icon={faClock}/></i><span><b>When we're around</b><small>Monday – Friday · Campus hours</small></span></div><div className="contact-info-line"><i><FontAwesomeIcon icon={faEnvelope}/></i><span><b>Send an email</b><small>hello@foodys.com.ng</small></span></div><a className="contact-map-link" href="https://www.google.com/maps/search/?api=1&query=Veritas+University+Bwari+Abuja+Nigeria" target="_blank" rel="noreferrer">Open campus map <FontAwesomeIcon icon={faArrowRight}/></a></div>
    <div className="contact-map"><iframe title="Map showing Veritas University, Bwari, Abuja" src="https://www.google.com/maps?q=Veritas%20University%20Bwari%20Abuja%20Nigeria&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><div className="map-label"><i><FontAwesomeIcon icon={faLocationDot}/></i><span><b>Veritas University</b><small>Bwari, Abuja</small></span></div></div>
   </aside>
  </div></section>
  <section className="contact-last-cta"><div className="container"><motion.div initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}}><h2>We're always happy<br/>to <em>hear from you.</em></h2><a href="/faqs">Explore common questions <FontAwesomeIcon icon={faArrowRight}/></a></motion.div></div></section>
 </main><SiteFooter/></div>
}
