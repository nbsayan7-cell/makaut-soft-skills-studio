import { motion } from 'framer-motion';

export function ShinyText({ text, className = '', speed = 3 }) {
  return (
    <motion.span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(120deg, rgba(250,250,250,0.7) 35%, rgba(255,255,255,1) 50%, rgba(250,250,250,0.7) 65%)',
        backgroundSize: '220% 100%',
      }}
      animate={{ backgroundPosition: ['100% 0%', '-100% 0%'] }}
      transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
    >
      {text}
    </motion.span>
  );
}
