import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATION, CERTIFICATIONS, LEADERSHIP } from '../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

export const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <div style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
          <span className="section-label" style={{ marginBottom: '1rem' }}>
            05 / Education &amp; Achievements
          </span>
          <h2 className="editorial-heading">Academic Background</h2>
        </div>

        {/* Education Timeline */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '1.5rem',
            marginBottom: 'clamp(3rem, 6vw, 4.5rem)',
          }}
          className="edu-grid"
        >
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-hairline)',
                borderRadius: '12px',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '0.75rem',
                  }}
                >
                  {edu.period}
                </div>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 500,
                    letterSpacing: '-0.02em',
                    marginBottom: '0.35rem',
                  }}
                >
                  {edu.institution}
                </h3>
                <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)' }}>
                  {edu.degree}
                </p>
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  color: 'var(--accent)',
                  borderTop: '1px solid var(--border-hairline)',
                  paddingTop: '0.85rem',
                }}
              >
                {edu.score}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications & Leadership */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
            gap: 'clamp(2rem, 5vw, 4rem)',
          }}
          className="cert-grid"
        >
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--text-secondary)',
                marginBottom: '1.25rem',
              }}
            >
              Certifications &amp; Simulations
            </h3>
            <ul style={{ listStyle: 'none', borderTop: '1px solid var(--border-hairline)' }}>
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert}
                  style={{
                    paddingBlock: '0.9rem',
                    borderBottom: '1px solid var(--border-hairline)',
                    fontSize: '0.96rem',
                    color: 'var(--text-primary)',
                  }}
                >
                  {cert}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--text-secondary)',
                marginBottom: '1.25rem',
              }}
            >
              Leadership &amp; Activities
            </h3>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              {LEADERSHIP.map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: '1.5rem',
                    borderRadius: '12px',
                    border: '1px solid var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 500, marginBottom: '0.25rem' }}>
                    {item.title}
                  </h4>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {item.organization}
                  </div>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .edu-grid, .cert-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
