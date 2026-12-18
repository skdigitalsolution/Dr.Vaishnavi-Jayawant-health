import { motion, useReducedMotion } from 'framer-motion'
import { responsiveReveal } from '../utils/premiumMotion'
import AudienceQualificationCard from '../components/common/AudienceQualificationCard'
import { qualifications } from '../config/audience'
import './target-audience.css'

export default function TargetAudience() {
  const reducedMotion = useReducedMotion()

  function entrance(delay = 0, offset = {}) {
    return responsiveReveal(reducedMotion, delay, offset, 0.15)
  }

  return (
    <section className="target-audience" aria-labelledby="audience-title">
      <div className="audience-content">
        <motion.p className="audience-label" {...entrance()}>Is This Webinar Right for You?</motion.p>
        <motion.h2 className="audience-title" id="audience-title" {...entrance(0.06, { y: 12 })}>
          Who Should Attend{' '}<span>This Live Webinar?</span>
        </motion.h2>
        <p className="audience-description">
          Designed for women who want to better understand their bodies, discover practical nutrition strategies and make informed wellness decisions.
        </p>
        <div className="audience-qualification-grid">
          {qualifications.map((qualification) => (
            <AudienceQualificationCard key={qualification.id} qualification={qualification} entrance={entrance} />
          ))}
        </div>
      </div>
    </section>
  )
}
