import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight, faBowlFood, faClock,
  faHeart, faLocationDot, faMotorcycle, faPeopleGroup, faStore,
  
} from '@fortawesome/free-solid-svg-icons';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

const team = [
  { name: 'The people behind the platform', role: 'Product, operations & support', note: 'A small team keeping the details moving — from the app experience to the people who use it.' },
  { name: 'Our campus shop partners', role: 'The familiar food spots', note: 'The vendors who bring the variety, the recipes and the meals worth taking a break for.' },
  { name: 'Our delivery crew', role: 'The people on the move', note: 'The riders helping orders make their way from the counter to your campus day.' }
];

export default function AboutPage() {
  return <div className="site-shell about-page">
    <SiteHeader active="about"/>
    <main>
      <section className="about-intro container">
        <motion.div className="about-intro-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
          <h1>About<span>Foody's</span><small>Good food should fit right into your day.</small></h1>
          <p>A simpler way to find the campus food you love. Foodys brings participating food spots together in one app, so getting your next meal feels like the easiest part of the day.</p>
          <a className="btn-primary" href="/#download">A closer look at Foodys <FontAwesomeIcon icon={faArrowRight}/></a>
          {/* <div className="about-facts">
            <div><strong>01</strong><span>One handy place<br/>to start</span></div>
            <div><strong>02</strong><span>Campus shops<br/>worth knowing</span></div>
            <div><strong>03</strong><span>More room for<br/>your day</span></div>
          </div> */}
        </motion.div>
        <div className="about-collage" aria-label="Food and campus life">
          <motion.figure className="collage-photo collage-main" initial={{ opacity: 0, y: 24, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: .12, duration: .7 }}><img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85" alt="A colourful freshly prepared meal"/><figcaption>Good food, close by.</figcaption></motion.figure>
          <motion.figure className="collage-photo collage-top" initial={{ opacity: 0, x: 25, rotate: -5 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ delay: .25, duration: .7 }}><img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=650&q=85" alt="A table filled with food to share"/></motion.figure>
          <motion.figure className="collage-photo collage-bottom" initial={{ opacity: 0, x: -20, rotate: 5 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ delay: .35, duration: .7 }}><img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=650&q=85" alt="A freshly made burger"/></motion.figure>
          <motion.div className="collage-note" animate={{ y: [0, -7, 0], rotate: [-3, 0, -3] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}><span><FontAwesomeIcon icon={faHeart}/></span><b>Made for<br/>your kind<br/>of day.</b></motion.div>
          <span className="collage-spark spark-two">✦</span>
        </div>
      </section>

      <section className="about-green-band">
        <div className="about-band-image"/>
        <div className="container about-band-content">
          <span>LESS RUNNING AROUND. MORE GETTING ON WITH IT.</span>
          <h2>Your day is full.<br/><em>Your food plans can be simple.</em></h2>
          <p>Foodys is built around the rhythm of campus life — the quick lunch between classes, the late-afternoon craving and the days when you just need a little convenience.</p>
          <a href="/#how-it-works">See how it works <FontAwesomeIcon icon={faArrowRight}/></a>
        </div>
        <div className="band-stamp">CAMPUS<br/>FAVOURITE</div>
      </section>

      <section className="section about-purpose">
        <div className="container about-purpose-grid">
          <div className="about-purpose-collage">
            <div className="purpose-photo purpose-photo-large"><img src="https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85" alt="A meal ready to be enjoyed"/></div>
            <div className="purpose-photo purpose-photo-small"><img src="https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=650&q=85" alt="Burger and fries"/></div>
            <div className="purpose-caption"><b>Good food.</b><br/><span>Good timing, too.</span></div>
            <span className="purpose-arrow">↗</span>
          </div>
          <div className="about-purpose-copy">
            <span className="section-kicker">WHY WE'RE HERE</span>
            <h2>A better way to find <span>your next meal.</span></h2>
            <p>We know the campus food hunt: checking what’s open, asking around, figuring out what’s available. Foodys is here to make that first step easier by putting participating shops and their offerings in one place.</p>
            <div className="purpose-points">
              <div><span><FontAwesomeIcon icon={faStore}/></span><p><b>Familiar spots, easier to find</b><small>Explore participating campus vendors without the back-and-forth.</small></p></div>
              <div><span><FontAwesomeIcon icon={faClock}/></span><p><b>More of your time, back</b><small>Place your order in the app and keep your day moving.</small></p></div>
              <div><span><FontAwesomeIcon icon={faPeopleGroup}/></span><p><b>Built around campus life</b><small>A useful connection between students, shops and delivery.</small></p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-ride-section">
        <div className="container ride-content">
          <div className="ride-copy"><span className="section-kicker">FROM THE SHOP TO YOUR SPOT</span><h2>And just like that, <span>it's on its way.</span></h2><p>Once a shop has your order ready, the delivery journey begins. One less thing to figure out, and one more reason to look forward to your break.</p><a href="/#how-it-works">Take a look at the steps <FontAwesomeIcon icon={faArrowRight}/></a></div>
          <div className="ride-scene" aria-label="An animated Foodys delivery rider travelling along a campus road">
            <div className="ride-sun"/><div className="ride-cloud cloud-a"/><div className="ride-cloud cloud-b"/>
            <div className="ride-building building-a"/><div className="ride-building building-b"/>
            <div className="ride-tree tree-a"/><div className="ride-tree tree-b"/>
            <div className="ride-road"><span className="road-dash"/></div>
            <motion.div className="delivery-rider" animate={{ x: ['-12%', '112%'] }} transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}>
              <span className="rider-helmet">●</span><FontAwesomeIcon icon={faMotorcycle} className="bike-icon"/><span className="rider-box">f.</span>
            </motion.div>
            <span className="ride-caption">YOUR ORDER IS MOVING <FontAwesomeIcon icon={faLocationDot}/></span>
          </div>
        </div>
      </section>

      <section className="section about-people">
        <div className="container">
          <div className="about-people-heading"><div><span className="section-kicker">THE PEOPLE & PARTNERS</span><h2>Good things happen <span>because of people.</span></h2></div><p>Foodys is more than an app screen. It takes people who care about good food, useful service and getting the little things right.</p></div>
          <div className="people-grid">{team.map((person, i) => <motion.article className="people-card" key={person.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .12, duration: .55 }} whileHover={{ y: -7 }}>
            <div className={`people-art people-art-${i}`}><span>{i === 0 ? <FontAwesomeIcon icon={faPeopleGroup}/> : i === 1 ? <FontAwesomeIcon icon={faBowlFood}/> : <FontAwesomeIcon icon={faMotorcycle}/>}</span><b>0{i + 1}</b></div>
            <div className="people-card-copy"><small>{person.role}</small><h3>{person.name}</h3><p>{person.note}</p></div>
          </motion.article>)}</div>
        </div>
      </section>

      <section className="about-last-cta"><div className="container"><span>YOUR NEXT GOOD MEAL IS CLOSER</span><h2>Ready when <em>you are.</em></h2><p>Find your campus favourites, get the app and make your next order a Foodys order.</p><a className="btn-primary" href="/#download">Explore the Foodys app <FontAwesomeIcon icon={faArrowRight}/></a></div><span className="cta-doodle">yum!</span></section>
    </main>
    <SiteFooter/>
  </div>;
}
