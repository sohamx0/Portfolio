'use client';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';

const skillCategories = [
  {
    category: 'Programming',
    skills: ['Python', 'C', 'C++', 'JavaScript'],
  },
  {
    category: 'Web Development',
    skills: ['React', 'Next.js', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    category: 'Cybersecurity',
    skills: ['Networking Fundamentals', 'Cryptography', 'Linux Fundamentals'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'Wazuh', 'Suricata'],
  },
  {
    category: 'AI & Machine Learning',
    skills: ['Python', 'TensorFlow', 'Machine Learning'],
  },
  {
    category: 'Databases',
    skills: ['SQL', 'MongoDB'],
  },
];

export default function About() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen flex items-center justify-center px-6 py-24"
    >
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-12"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            About
          </motion.h2>

          <div className="space-y-6 text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
            {[
              "I'm a CSE (AI) student at VIT Pune with a passion for technology, continuous learning, and problem-solving.",
              "I enjoy working on projects, experimenting with new technologies, and developing solutions that combine creativity with technical thinking.",
              "I'm looking for opportunities to gain hands-on experience, collaborate with others, and contribute to meaningful projects."
            ].map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              >
                {text}
              </motion.p>
            ))}
          </div>

          <motion.div
            id="skills"
            className="mt-12 pt-12 border-t border-gray-200 dark:border-gray-800"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-semibold mb-6">Skills</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {skillCategories.map((group, groupIndex) => (
                <motion.div
                  key={group.category}
                  className="p-6 border border-gray-200 dark:border-gray-800 rounded-2xl bg-white/50 dark:bg-black/50 backdrop-blur-sm"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.45 + groupIndex * 0.06 }}
                >
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill, i) => (
                      <motion.span
                        key={`${group.category}-${skill}`}
                        className="px-3.5 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-medium"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{
                          duration: 0.4,
                          delay: 0.5 + groupIndex * 0.05 + i * 0.03,
                          type: 'spring',
                          stiffness: 200,
                        }}
                        whileHover={{ scale: 1.08 }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
