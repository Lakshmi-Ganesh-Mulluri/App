import React from 'react';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

export const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 0.35fr) minmax(0, 0.65fr)',
            gap: 'clamp(2rem, 5vw, 5rem)',
            alignItems: 'start',
          }}
          className="about-grid"
        >
          <div>
            <span className="section-label">01 / About</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <h2
              className="editorial-heading"
              style={{ marginBottom: '2.25rem', maxWidth: '22ch' }}
            >
              Bridging full-stack engineering with intelligent systems.
            </h2>

            <div
              style={{
                display: 'grid',
                gap: '1.35rem',
                fontSize: '1.08rem',
                lineHeight: 1.75,
                color: 'var(--text-secondary)',
                maxWidth: '62ch',
              }}
            >
              <p>
                I am a Computer Science and Engineering undergraduate at Vignan&apos;s Foundation for
                Science, Technology &amp; Research. My interest in software engineering began with
                understanding how data structures, databases, and clean interfaces come together to
                make complex workflows feel effortless.
              </p>
              <p>
                In full-stack development, I enjoy working across the entire product lifecycle—from
                designing structured MongoDB schemas and Express.js APIs to crafting responsive
                React.js interfaces. Building applications like CareerPathAI and MediCare+ taught me
                how to connect backend reliability with clear, user-focused design.
              </p>
              <p>
                Alongside web engineering, I am deeply curious about machine learning, Generative AI,
                and large language models. Currently, I am exploring how classical machine learning
                pipelines and topological methods can be applied to real-world problems, including
                3D brain tumor segmentation from multi-modal MRI scans.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
