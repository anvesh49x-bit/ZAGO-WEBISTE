import { useState } from 'react'
import { foodFAQ } from '../data/seoPages'
import { Postcards } from '../components/Postcards'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin, Bike, Utensils, Package, Plus } from 'lucide-react'
import { PASSENGER_APP_URL, RIDER_APP_URL } from '../constants/links'
import { FareEstimator } from '../components/FareEstimator'
import './HomePage.css'

const services = [
  [Bike, 'Bike rides', 'Set your pickup and destination, choose your fare and track your rider live.', '#about'],
  [Utensils, 'Food delivery', 'Browse local menus, add a note for the kitchen and get your meal delivered.', '#food'],
  [Package, 'Parcel delivery', 'Enter the receiver’s details and a delivery note. A local rider takes it from there.', '#about'],
]
const questions = [
  [foodFAQ.q, foodFAQ.a],
  ['Where can I use ZAGO?', 'ZAGO is live in Kanchikacherla, Andhra Pradesh. Check your address in the app for available services.'],
  ['How do I order food?', 'Open Food in the ZAGO app, pick a restaurant and add dishes to your cart. Confirm your delivery address and check the total before placing your order.'],
  ['How do I pay for a ride or parcel?', 'Pay your rider directly in cash or by UPI.'],
  ['When do I share my Ride PIN?', 'Check your assigned rider at pickup and share your four-digit Ride PIN when you’re ready to start the trip.'],
  ['What do I need to become a rider?', 'Submit your vehicle details, a live selfie, driving licence, registration certificate and vehicle insurance in ZAGO Rider. Once verified, you can go online.']
]

function Reveal({children, className, id}) {
  const reduced = useReducedMotion()
  return <motion.section id={id} className={className} initial={reduced ? false : {y:36, opacity:0}}
    whileInView={{y:0,opacity:1}} viewport={{once:true, margin:'0px 0px 50px'}} transition={{duration:.65,ease:[.2,.7,.2,1]}}>
    {children}
  </motion.section>
}

const scenes = [
  ['town', 'A ZAGO rider passing palm trees at sunset', 'Your town,', 'on the move.', 'Book a bike taxi, order food or send a parcel across Kanchikacherla with one app.'],
  ['tiffin', 'A cook handing over a takeaway order', 'Local food,', 'at your door.', 'Pick a restaurant, add a note for the kitchen and check your total before you order.'],
  ['parcel', 'A neighbour receiving a parcel at her door', 'A parcel,', 'on its way.', 'Set the pickup and drop, add the receiver’s details and choose your delivery fare.']
]

export function HomePage(){
  const [scene, select] = useState(0)
  const [image, alt, line, accent, copy] = scenes[scene]
  const {scrollY} = useScroll()
  const route = useTransform(scrollY, [0, 480], [.5, 1])
  const reduced = useReducedMotion()
  const x = useTransform(scrollY,[0,760],[0,24])
  return <main id="top" tabIndex={-1} className="town">
    <section className="container intro">
      <div className="pitch">
        <span className="location"><MapPin size={16}/> Live in Kanchikacherla</span>
        <div aria-live="polite" key={image} className="scene-copy">
          <h1>{line}<br/><em>{accent}</em></h1>
          <p>{copy}</p>
        </div>
        <div className="actions">
          <a className="pill" href={PASSENGER_APP_URL}><svg width="20" height="22" viewBox="0 0 22 24" aria-hidden="true"><path fill="currentColor" d="M1 1L12 12 1 23ZM3 0L16 7.5 13 11ZM17 8L22 11Q23 12 22 13L17 16 14 12ZM3 24L16 16.5 13 13Z"/></svg>Get on Google Play</a>
          <a href={scene ? services[scene][3] : "#services"}>{["Explore services","Explore food","Estimate fare"][scene]} <ArrowDown size={17}/></a>
        </div>
      </div>
      <motion.div className="poster" style={{x:reduced?0:x}}>
        <img key={image} src={'/'+image+'.jpg'} width="960" height="960" fetchPriority="high" alt={alt}/>
        <svg className="town-route" viewBox="0 0 500 500" aria-hidden="true">
          <motion.path d="M43 344C-10 233 38 92 177 54S449 84 466 199" fill="none" stroke="#9a2544" strokeWidth="1.6" style={{pathLength:reduced?1:route}}/>
          <circle cx="43" cy="344" r="6" fill="#821333"/>
          <circle cx="466" cy="199" r="7" fill="#e2952d"/>
        </svg>
        <svg className="sunbursts" viewBox="0 0 100 100" aria-hidden="true">
          <path fill="#ed9c32" d="M17 12Q17 18 22 18Q17 18 17 24Q17 18 12 18Q17 18 17 12"/>
          <path fill="#821333" d="M24 9Q24 12 27 12Q24 12 24 15Q24 12 21 12Q24 12 24 9"/>
        </svg>
        <div className="picker" role="group" aria-label="Explore ZAGO services">
          {services.map(([Icon,name],i)=><button key={name} aria-pressed={scene===i} onClick={()=>select(i)}><Icon size={18}/>{['Rides','Food','Parcels'][i]}</button>)}
        </div>
      </motion.div>
    </section>
    <section id="services"><div className="container trio">
      {services.map(([Icon,name,body,url],i)=><a key={name} href={url}>
        <Icon size={34} strokeWidth={1.6}/><div><h2>{name} {i===1 && <small>NEW</small>}</h2><p>{body}</p></div><ArrowUpRight size={20}/>
      </a>)}
    </div></section>
    <Postcards/>
    <Reveal id="about" className="container split">
      <div><b>Rides &amp; parcels</b><h2>Your ride.<br/>Your fare.</h2><p>Start with a suggested price based on distance. Adjust your offer in the app before you send it to nearby riders.</p></div>
      <FareEstimator/>
    </Reveal>
    <Reveal id="food" className="container">
      <div className="meal">
        <img className="plate" src="/biryani.jpg" loading="lazy" alt="Chicken biryani with lime and raita" />
        <div><b>ZAGO Food delivery</b><h2>What’s for lunch?</h2><p>ZAGO delivers food from local restaurants in Kanchikacherla. Open Food to browse menus, choose your dishes and check the total before you order.</p>
        <a className="pill" href="/food-delivery-kanchikacherla">How to order food <ArrowUpRight/></a></div>
      </div>
    </Reveal>
    <Reveal id="riders" className="container split">
      <div><b>Drive with ZAGO</b><h2>Keep your fare.</h2><p>Register in ZAGO Rider and submit your documents. Once approved, go online when you’re ready and choose nearby requests.</p>
      <a className="pill" href={RIDER_APP_URL}>Get ZAGO Rider <ArrowUpRight/></a></div>
      <div className="percent"><svg viewBox="0 0 320 215" aria-hidden="true"><motion.ellipse cx="160" cy="108" rx="151" ry="91" fill="none" stroke="#df932b" strokeWidth="2" initial={reduced?false:{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:1.2}}/></svg>0%<span>platform commission on rides</span></div>
    </Reveal>
    <Reveal id="faq" className="container split">
      <h2>Good to know.</h2><div>{questions.map(([q,a])=><details key={q}><summary>{q}<Plus size={20}/></summary><p>{a}</p></details>)}</div>
    </Reveal>
    <Reveal id="download" className="download"><h2>Ready to go?</h2><a className="pill" href={PASSENGER_APP_URL}>Download ZAGO for Android <ArrowUpRight/></a></Reveal>
  </main>
}
