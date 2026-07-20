import { motion, useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

type Props = {
  id: string;
  children: ReactNode;
  className?: string;
};

export default function Section({ id, children, className = '' }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative scroll-mt-24 ${className}`}
    >
      {children}
    </motion.section>
  );
}
