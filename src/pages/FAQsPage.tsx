import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faChevronDown, faHeadset, faMagnifyingGlass, faBagShopping, faTruckFast, faWallet, faShieldHeart } from '@fortawesome/free-solid-svg-icons';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

const groups = [
  { name: 'Getting started', icon: faBagShopping, intro: 'Your first Foodys order, made easy.', items: [
    ['What is Foodys?', 'Foodys connects you with participating food shops around Veritas University, so you can discover meals and order from the convenience of your phone.'],
    ['How do I get started?', 'Download the Foodys app, create or sign in to your account, choose a participating shop and explore its menu.'],
    ['Where does Foodys deliver?', 'Foodys is designed for the campus community around Veritas University. Delivery availability is shown in the app when you place an order.'],
    ['Can I order for someone else?', 'You can enter the recipient and delivery details available at checkout. Double-check the information before confirming your order.']
  ]},
  { name: 'Orders & delivery', icon: faTruckFast, intro: 'From checkout to your doorstep.', items: [
    ['How do I place an order?', 'Choose a shop, add the items you want to your basket and follow the checkout steps in the app. Review your order details before submitting.'],
    ['How can I follow my order?', 'Use the order updates in the Foodys app to keep up with your order as it is being prepared and delivered.'],
    ['What if I cannot find my delivery location?', 'Choose a clear campus landmark and add a helpful note for the rider. You can also contact support if you need help.'],
    ['Can I change or cancel an order?', 'Once a shop has started preparing an order, changes may not be possible. Contact support promptly through the details provided in the app.']
  ]},
  { name: 'Payments', icon: faWallet, intro: 'Helpful answers about paying.', items: [
    ['Which payment methods can I use?', 'Available payment methods are displayed in the Foodys app during checkout.'],
    ['When will I be charged?', 'The app shows the payment step and order total before you confirm. Follow the payment instructions displayed at checkout.'],
    ['What if my payment goes through but my order does not appear?', 'Keep your payment confirmation and contact Foodys support with the time and details of the transaction so the team can help investigate.']
  ]},
  { name: 'Account & support', icon: faShieldHeart, intro: 'A little help when you need it.', items: [
    ['How do I update my account details?', 'Check the profile or account area in the Foodys app for the details you can edit.'],
    ['Is my information protected?', 'Foodys uses the information needed to provide the service. For specific privacy questions, contact the team through the contact page.'],
    ['How do I speak to someone at Foodys?', 'Visit the Contact page and send the team a message. Include enough detail for the team to understand how to help.']
  ]}
];

export default function FAQsPage() {
  const [active, setActive] = useState(0);
  const [opened, setOpened] = useState(0);
  const [search, setSearch] = useState('');
  const current = groups[active];
  const visible = useMemo(() => current.items.filter(([q,a]) => `${q} ${a}`.toLowerCase().includes(search.toLowerCase())), [current, search]);
  return <div className="site-shell inner-page faq-page"><SiteHeader active="faqs"/><main>
    <section className="inner-hero faq-hero"><div className="container inner-hero-grid">
      <motion.div className="inner-hero-copy" initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:.65,ease:[.22,1,.36,1]}}>
        <h1>Got questions?<br/><span>We've got answers.</span></h1>
        <p>Everything you need to know to make your next Foodys order feel easy. Find a quick answer and get back to the good stuff.</p>
        <div className="faq-search"><FontAwesomeIcon icon={faMagnifyingGlass}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search a question..." aria-label="Search frequently asked questions"/><kbd>⌕</kbd></div>
      </motion.div>
      <motion.div className="faq-hero-art" initial={{opacity:0,scale:.9,rotate:3}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:.8,delay:.12}}>
        <div className="faq-art-plate"><img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85" alt="A freshly made burger"/></div>
        <motion.div className="faq-note faq-note-top" animate={{y:[0,-8,0],rotate:[-5,-2,-5]}} transition={{duration:4,repeat:Infinity,ease:'easeInOut'}}>A little help<br/>goes a long way</motion.div>
        <motion.div className="faq-note faq-note-bottom" animate={{y:[0,7,0]}} transition={{duration:3.4,repeat:Infinity,ease:'easeInOut'}}><b>Foodys</b><small>Here for your cravings.</small></motion.div>
        <span className="faq-art-spark spark-two">✦</span>
      </motion.div>
    </div></section>
    <section className="faq-workspace"><div className="container faq-workspace-inner">
      <aside className="faq-sidebar"><div className="faq-sidebar-heading"><h2>Browse by<br/>category</h2></div>
        <div className="faq-category-list">{groups.map((g,i)=><button key={g.name} className={active===i?'selected':''} onClick={()=>{setActive(i);setOpened(0);setSearch('')}}><span className="faq-category-icon"><FontAwesomeIcon icon={g.icon}/></span><span><b>{g.name}</b><small>{g.items.length} helpful answers</small></span><FontAwesomeIcon className="faq-category-arrow" icon={faArrowRight}/></button>)}</div>
        <div className="faq-support-card"><span className="support-icon"><FontAwesomeIcon icon={faHeadset}/></span><h3>Still need a hand?</h3><p>Our team would love to help you figure it out.</p><a href="/contact">Talk to Foodys <FontAwesomeIcon icon={faArrowRight}/></a></div>
      </aside>
      <div className="faq-questions"><div className="faq-questions-heading"><div><h2>{current.intro}</h2></div><span className="faq-question-count">{visible.length} {visible.length===1?'answer':'answers'}</span></div>
        <AnimatePresence mode="wait"><motion.div className="faq-accordion-list" key={active+search} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.22}}>
          {visible.length ? visible.map(([q,a],i)=><motion.article layout className={`faq-accordion ${opened===i?'is-open':''}`} key={q}><button aria-expanded={opened===i} onClick={()=>setOpened(opened===i?-1:i)}><span>{q}</span><i><FontAwesomeIcon icon={faChevronDown}/></i></button><AnimatePresence initial={false}>{opened===i&&<motion.div className="faq-accordion-answer" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.3,ease:'easeInOut'}}><p>{a}</p></motion.div>}</AnimatePresence></motion.article>):<div className="faq-empty"><b>No matching questions just yet.</b><p>Try another search, or send the Foodys team a message.</p><a href="/contact">Contact support <FontAwesomeIcon icon={faArrowRight}/></a></div>}
        </motion.div></AnimatePresence>
        <div className="faq-bottom-note"><p>Didn't find what you were looking for? <a href="/contact">Send us a message.</a></p></div>
      </div>
    </div></section>
  </main><SiteFooter/></div>;
}
