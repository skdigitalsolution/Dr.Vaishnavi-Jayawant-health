import { motion, useReducedMotion } from 'framer-motion'
import { responsiveReveal } from '../utils/premiumMotion'
import BonusCard from '../components/common/BonusCard'
import { bonusBookCount, bonusPageCount, bonusResources } from '../config/bonuses'
import './bonuses.css'

export default function Bonuses() {
  const reducedMotion = useReducedMotion()

  function entrance(delay = 0, y = 0) {
    return responsiveReveal(reducedMotion, delay, { y }, 0.12)
  }

  return (
    <section className="webinar-bonuses" aria-labelledby="bonuses-title">
      <div className="bonuses-content">
        <motion.h2 className="bonuses-title" id="bonuses-title" {...entrance(0.06, 12)}>
          Register for the Webinar{' '}
          <span>Get {bonusBookCount} Complimentary eBooks</span>
        </motion.h2>
        <p className="bonuses-description">
          Learn more about health, wealth and balanced living.
        </p>

        <ul className="bonuses-grid">
          {bonusResources.map((bonus, index) => (
            <motion.li key={bonus.id} {...entrance(index * 0.065, 10)}>
              <BonusCard bonus={bonus} reducedMotion={reducedMotion} />
            </motion.li>
          ))}
        </ul>

        <motion.div className="bonuses-offer" {...entrance(0, 10)}>
          <h3>
            {bonusBookCount} eBooks. {bonusPageCount} Pages.{' '}
            <span>One Registration.</span>
          </h3>
          <p className="bonuses-inclusion-note">Included with paid registration.</p>
        </motion.div>
      </div>
    </section>
  )
}
