import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const roles = [
  'Computer Science Engineering Student',
  'AI & Cybersecurity Enthusiast',
  'Full Stack Developer',
];

export default function TypingText() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];
    const speed = deleting ? 45 : 85;

    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1600);
        }
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDeleting(false);
          setIndex((i) => (i + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, index]);

  return (
    <span className="inline-flex items-center">
      <span className="gradient-accent">{text}</span>
      <motion.span
        className="ml-1 inline-block h-[1em] w-[2px] bg-accent-400"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.7, repeat: Infinity }}
      />
    </span>
  );
}
