import { motion, useReducedMotion } from 'framer-motion'
import { responsiveReveal } from '../utils/premiumMotion'
import DoctorBiography from '../components/common/DoctorBiography'
import RegistrationButton from '../components/common/RegistrationButton'
import { doctor } from '../config/doctor'
import './about-doctor.css'

const benefits = ['Expert Guidance', 'Practical Learning', 'Interactive Q&A']

export default function AboutDoctor() {
  const reducedMotion = useReducedMotion()

  function entrance(delay = 0, offset = {}) {
    return responsiveReveal(reducedMotion, delay, offset, 0.12)
  }

  return (
    <section className="about-doctor section-light" aria-label={'Meet ' + doctor.name}>
      <div className="doctor-content">
        <DoctorBiography entrance={entrance} />
        <motion.div className="doctor-actions" {...entrance(0.05, { y: 8 })}>
          <h3>Learn Live With {doctor.name}</h3>
          <RegistrationButton className="doctor-registration" />
          <ul className="doctor-benefits" aria-label="Webinar benefits">
            {benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
