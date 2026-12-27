import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import './Postcards.css'

const moments = [
  ['campus', '08:30 AM', 'Off to class', 'A student riding pillion across the river', '#about'],
  ['tiffin', '12:45 PM', 'Lunch is ready', 'A cook handing over a takeaway order', '#food'],
  ['parcel', '05:00 PM', 'A little surprise', 'A neighbour receiving a parcel at her door', '#about'],
]

function Postcard({ moment, index }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const direction = index - 1
  const rotate = useTransform(scrollYProgress, [0, .45, 1], [direction * 13, direction * 3, -direction * 2])
  const y = useTransform(scrollYProgress, [0, .45, 1], [65 + index * 26, direction ? 10 : -12, -28])
  const imageY = useTransform(scrollYProgress, [0,1], ['-5%', '5%'])
  const [id, time, title, alt, href] = moment

  return <motion.div ref={ref} style={reduced ? {} : {rotate,y}}>
    <a className="postcard" href={href}>
      <div className="frame">
        <motion.img style={reduced ? {} : {y:imageY}} src={'/' + id + '.jpg'} alt={alt} loading="lazy" width="800" height="800"/>
      </div>
      <span>{time}</span>
      <h3>{title}<ArrowUpRight aria-hidden="true"/></h3>
    </a>
  </motion.div>
}

export function Postcards() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({target:ref, offset:['start end','center center']})
  return <section className="container postcards" ref={ref}>
    <b>Kanchikacherla, Andhra Pradesh</b>
    <h2>A day in <em>our town.</em></h2>
    <svg className="trail" viewBox="0 0 1200 250" fill="none" aria-hidden="true">
      <motion.path d="M-20 184 Q360 290 492 112 C585 -53 342 12 499 100 S930 10 1230 178" stroke="#e59433" strokeWidth="5" strokeLinecap="round" style={{pathLength:reduced?1:scrollYProgress}}/>
    </svg>
    <div className="moments">{moments.map((moment,index)=><Postcard key={moment[0]} moment={moment} index={index}/>)}</div>
  </section>
}

