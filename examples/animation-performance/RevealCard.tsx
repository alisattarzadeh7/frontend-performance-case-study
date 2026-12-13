import { motion, useReducedMotion } from 'framer-motion';

export default function RevealCard() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
      style={{
        minHeight: 100,
        padding: 16,
        border: '1px solid #cbd5e1',
        borderRadius: 8,
      }}
    >
      <strong>Purposeful motion</strong>
      <p>Opacity and transform animate within a stable layout box.</p>
    </motion.div>
  );
}
