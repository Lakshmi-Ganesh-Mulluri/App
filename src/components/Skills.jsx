import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

export const Skills = () => {
  return (
    <section id="skills" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.5rem',
            marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
          }}
        >
          <div>
            <span className="section-label" style={{ marginBottom: '1rem' }}>
              02 / Technical Skills
            </span>
            <h2 className="editorial-heading">Tools &amp; Foundations</h2>
          </div>
          <p
            style={{
              fontSize: '0.95rem',
              color: 'var(--text-secondary)',
              maxWidth: '38ch',
            }}
          >
            Core languages, frameworks, and computer science fundamentals I use to build and
            research software.
          </p>
        </div>

        <div style={{ borderTop: '1px solid var(--border-hairline)' }}>
          {SKILL_CATEGORIES.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.04, ease: EASE }}
              className="skill-row"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 0.35fr) minmax(0, 0.65fr)',
                gap: '1.5rem',
                paddingBlock: '1.5rem',
                borderBottom: '1px solid var(--border-hairline)',
                alignItems: 'baseline',
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: 'var(--text-secondary)',
                }}
              >
                {group.category}
              </h3>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem 2rem',
                }}
              >
                {group.items.map((item) => (
                  <span
                    key={item}
                    style={{
                      fontSize: 'clamp(1.15rem, 2vw, 1.5rem)',
                      fontWeight: 400,
                      letterSpacing: '-0.02em',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 720px) {
          .skill-row {
            grid-template-columns: 1fr !important;
            gap: 0.65rem !important;
          }
        }
      `}</style>
    </section>
  );
};
