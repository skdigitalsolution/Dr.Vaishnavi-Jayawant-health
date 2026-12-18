import { motion } from 'framer-motion'

export default function BonusCard({ bonus, reducedMotion }) {
  const { title, lines, pages, image } = bonus

  return (
    <article className="bonus-card animated-border">
      <div className="bonus-media">
        <motion.div
          className="bonus-image-float"
          initial={false}
          whileInView={reducedMotion ? undefined : { y: [0, -5, 0] }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        >
          <img
            src={image}
            alt={title + ' original book cover'}
            loading="lazy"
            decoding="async"
          />
        </motion.div>
      </div>
      <div className="bonus-card-copy">
        <h3>{title}</h3>
        <p className="bonus-summary">
          {lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <div className="bonus-card-footer">
          <p className="bonus-format">{pages} pages • PDF</p>
        </div>
      </div>
    </article>
  )
}
