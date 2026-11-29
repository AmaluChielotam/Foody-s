import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faMagnifyingGlass, faClock, faLocationDot, faUtensils, faMugHot, faBurger, faCakeCandles, faBowlFood, faMapPin, faStore, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

// Illustrative partner/menu content. Replace with confirmed vendor information before launch.
const shops = [
  { name: 'The Campus Kitchen', category: 'Meals', description: 'Everyday plates made for a proper lunch break, with familiar flavours and filling portions.', menu: [{ name: 'Jollof rice & chicken', detail: 'Party-style rice served with seasoned chicken.', image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=650&q=85' }, { name: 'Fried rice & plantain', detail: 'A colourful rice plate with sweet fried plantain.', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=650&q=85' }, { name: 'Grilled chicken plate', detail: 'Grilled chicken with a side chosen from the daily menu.', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=650&q=85' }], time: '15–25 min', location: 'Veritas University campus', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85', icon: faBowlFood, number: '01' },
  { name: 'Crave Corner', category: 'Snacks', description: 'Burgers, wraps and sides for the gap between lectures or when you need something easy to carry.', menu: [{ name: 'Classic beef burger', detail: 'A stacked burger with crisp lettuce and house sauce.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=650&q=85' }, { name: 'Chicken wrap', detail: 'Seasoned chicken and fresh fillings wrapped to go.', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=650&q=85' }, { name: 'Loaded fries', detail: 'Golden fries with savoury toppings.', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=650&q=85' }], time: '20–30 min', location: 'Veritas University campus', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=85', icon: faBurger, number: '02' },
  { name: 'Campus Bakery', category: 'Bakery', description: 'A selection of baked favourites for breakfast, a quick pause or something to share.', menu: [{ name: 'Chocolate doughnut', detail: 'Soft dough with a chocolate finish.', image: 'https://images.unsplash.com/photo-1551024506-0cc8f3c2a4a0?auto=format&fit=crop&w=650&q=85' }, { name: 'Butter croissant', detail: 'Flaky pastry, best with a hot drink.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=650&q=85' }, { name: 'Cupcake selection', detail: 'Small cakes with rotating flavours.', image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=650&q=85' }], time: '10–20 min', location: 'Veritas University campus', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85', icon: faCakeCandles, number: '03' },
  { name: 'Nook & Noodles', category: 'Meals', description: 'Warm bowls and comforting favourites for the days when you want something hearty.', menu: [{ name: 'Stir-fry noodles', detail: 'Noodles tossed with vegetables and savoury seasoning.', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=650&q=85' }, { name: 'Creamy pasta', detail: 'A rich pasta dish with a smooth, savoury sauce.', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=650&q=85' }, { name: 'Chicken rice bowl', detail: 'A balanced bowl with chicken and rice.', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=650&q=85' }], time: '15–25 min', location: 'Veritas University campus', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=85', icon: faUtensils, number: '04' },
  { name: 'The Sip Stop', category: 'Drinks', description: 'Cold drinks, smoothies and coffee to go alongside lunch or carry to your next class.', menu: [{ name: 'Fruit smoothie', detail: 'A chilled blend of seasonal fruit.', image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=650&q=85' }, { name: 'Iced coffee', detail: 'Coffee served cold over ice.', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=650&q=85' }, { name: 'Fresh lemonade', detail: 'A bright citrus drink served chilled.', image: 'https://images.unsplash.com/photo-1513558161293-c352b9e7b6b2?auto=format&fit=crop&w=650&q=85' }], time: '8–15 min', location: 'Veritas University campus', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=85', icon: faMugHot, number: '05' },
  { name: 'Mama’s Pot', category: 'Nigerian food', description: 'Homestyle Nigerian dishes with the kind of flavours that make a familiar meal feel just right.', menu: [{ name: 'Egusi & swallow', detail: 'A traditional soup option served with a choice of swallow.', image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=650&q=85' }, { name: 'Beans & plantain', detail: 'A hearty beans dish with sweet plantain.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=650&q=85' }, { name: 'Ofada rice & sauce', detail: 'Local rice served with a rich pepper sauce.', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=650&q=85' }], time: '20–30 min', location: 'Veritas University campus', image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=1200&q=85', icon: faBowlFood, number: '06' },
];
const categories = ['All shops', 'Meals', 'Snacks', 'Bakery', 'Drinks', 'Nigerian food'];

export default function CampusShopsPage() {
  const [category, setCategory] = useState('All shops');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>(shops[0].name);
  const filtered = useMemo(() => shops.filter(shop => (category === 'All shops' || shop.category === category) && `${shop.name} ${shop.description} ${shop.category} ${shop.menu.map(item => `${item.name} ${item.detail}`).join(' ')}`.toLowerCase().includes(search.toLowerCase())), [category, search]);
  return <div className="site-shell campus-page">
    <SiteHeader active="shops" />
    <main>
      <section className="shops-feature-hero">
        <div className="shops-feature-photo" role="img" aria-label="A table filled with different meals and dishes" />
        <div className="shops-feature-shade" />
        <div className="container shops-feature-content">
          <motion.div className="shops-feature-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>

            <h1>Meet the kitchens<br/><em>around you.</em></h1>
            <p>From a proper plate of rice to a burger between lectures, get to know the campus food spots on Foodys and the meals they make.</p>
            <a className="shops-feature-link" href="#shop-directory">Explore the shops <FontAwesomeIcon icon={faArrowRight}/></a>
          </motion.div>
          <motion.div className="shops-feature-ticket" initial={{ opacity: 0, rotate: 7, y: 15 }} animate={{ opacity: 1, rotate: 3, y: 0 }} transition={{ delay: .25, duration: .6 }}>
            <span>ON THE MENU</span><b>Meals worth<br/>the walk.</b><small><FontAwesomeIcon icon={faLocationDot}/> Veritas University</small>
          </motion.div>
        </div>
      </section>

      <section className="shops-directory section" id="shop-directory">
        <div className="container">
          <div className="shops-directory-heading"><div><h2>Know what’s <span>cooking.</span></h2><p>These are the food spots featured on Foodys. Find out what each one serves, where to find them and what to look out for on their menu.</p></div><div className="shops-count"><b>{filtered.length.toString().padStart(2, '0')}</b><span>{filtered.length === 1 ? 'shop' : 'shops'} shown</span></div></div>
          <div className="shops-tools"><label className="shop-search"><FontAwesomeIcon icon={faMagnifyingGlass}/><input aria-label="Search campus shops or meals" placeholder="Search a shop or meal..." value={search} onChange={e => setSearch(e.target.value)}/>{search && <button type="button" onClick={() => setSearch('')} aria-label="Clear search">×</button>}</label><div className="shop-filters" aria-label="Filter shops by category">{categories.map(item => <button key={item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
          <div className="shops-list">{filtered.map((shop, i) => <motion.article className={`shop-profile ${expanded === shop.name ? 'shop-profile-open' : ''}`} key={shop.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .4, delay: i * .04 }}>
            <button className="shop-profile-head" onClick={() => setExpanded(expanded === shop.name ? null : shop.name)} aria-expanded={expanded === shop.name}>
              <span className="shop-profile-number">{shop.number}</span><img src={shop.image} alt={`${shop.name} food`} loading="lazy"/><span className="shop-profile-title"><small>{shop.category}</small><b>{shop.name}</b><span>{shop.description}</span><em><FontAwesomeIcon icon={faLocationDot}/> {shop.location} <i>·</i> <FontAwesomeIcon icon={faClock}/> {shop.time}</em></span><span className="shop-profile-action">{expanded === shop.name ? 'Hide menu' : 'View menu'} <FontAwesomeIcon icon={faChevronRight}/></span>
            </button>
            <AnimatePresence initial={false}>{expanded === shop.name && <motion.div className="shop-menu-panel" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .35 }}><div className="shop-menu-intro"><div><b>Some things they serve</b><p>A sample of the meals and favourites you may find at this shop.</p></div><a href="/#download">See full menu in app <FontAwesomeIcon icon={faArrowRight}/></a></div><div className="shop-menu-items">{shop.menu.map((meal, idx) => <div className="shop-menu-item" key={meal.name}><img src={meal.image} alt={meal.name} loading="lazy"/><div><b>{meal.name}</b><p>{meal.detail}</p></div><span>0{idx + 1}</span></div>)}</div></motion.div>}</AnimatePresence>
          </motion.article>)}</div>
          {filtered.length === 0 && <div className="shops-empty"><b>No matching shop or meal yet.</b><p>Try another name or choose a different category.</p><button onClick={() => { setSearch(''); setCategory('All shops'); }}>Show all shops</button></div>}
        </div>
      </section>
      <section className="shops-bottom-cta"><div className="container"><h2>Found something <em>you like?</em></h2><p>Open Foodys to check the current menu, availability and ordering options from participating campus shops.</p><a className="btn-primary" href="/#download">See the menu in Foodys <FontAwesomeIcon icon={faArrowRight}/></a></div></section>
    </main>
    <SiteFooter/>
  </div>;
}
