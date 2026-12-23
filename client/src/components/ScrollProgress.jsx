import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, backgroundImage: 'linear-gradient(90deg, rgb(var(--a1)), rgb(var(--a2)), rgb(var(--hot)))' }}
      className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left"
    />
  );
}
