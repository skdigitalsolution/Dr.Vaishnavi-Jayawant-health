import { motion, useReducedMotion } from 'framer-motion'
import { responsiveReveal } from '../utils/premiumMotion'
import FAQAccordion from '../components/common/FAQAccordion'
import { faq } from '../config/faq'
import './landing-end.css'

export default function FAQ() {
  const reducedMotion = useReducedMotion()

  function entrance(delay = 0, y = 0) {
    return responsiveReveal(reducedMotion, delay, { y }, 0.12)
  }

  return (
    <section className="webinar-faq section-light" aria-labelledby="faq-title">
      <div className="faq-content">
        <motion.h2 id="faq-title" className="faq-title" {...entrance(0.06, 12)}>
          Frequently Asked{' '}<span>Questions</span>
        </motion.h2>
        <p className="landing-end-description">Everything you need to know before joining the PCOD &amp; PCOS Masterclass.</p>
        <FAQAccordion items={faq} entrance={entrance} />
      </div>
    </section>
  )
}
