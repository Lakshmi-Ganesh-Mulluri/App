import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE, downloadResume } from '../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

export const Hero = () => {
  return (
    <section
      id="top"
      style={{
        minHeight: '92vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '7rem',
        paddingBottom: '5rem',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 0.65fr)',
            gap: 'clamp(2.5rem, 6vw, 5rem)',
            alignItems: 'end',
          }}
          className="hero-grid"
        >
          {/* Left Asymmetric Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '2rem',
              }}
            >
              <span className="section-label">Computer Science & Engineering</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
              style={{
                fontSize: 'clamp(2.6rem, 6.2vw, 5.25rem)',
                fontWeight: 500,
                letterSpacing: '-0.035em',
                lineHeight: 1.02,
                color: 'var(--text-primary)',
                marginBottom: '1.75rem',
              }}
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
              style={{
                fontSize: 'clamp(1.35rem, 2.4vw, 2rem)',
                fontWeight: 400,
                letterSpacing: '-0.02em',
                lineHeight: 1.25,
                color: 'var(--text-primary)',
                maxWidth: '28ch',
                marginBottom: '1.5rem',
              }}
            >
              {PROFILE.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: EASE }}
              style={{
                fontSize: '1.05rem',
                lineHeight: 1.65,
                color: 'var(--text-secondary)',
                maxWidth: '54ch',
                marginBottom: '2.5rem',
              }}
            >
              {PROFILE.intro}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32, ease: EASE }}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.85rem',
              }}
            >
              <a
                href="#projects"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.85rem 1.5rem',
                  backgroundColor: 'var(--text-primary)',
                  color: '#FFFFFF',
                  borderRadius: '999px',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  transition: 'transform 0.25s ease, background-color 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--accent)';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--text-primary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                View My Work
                <ArrowDownRight size={16} />
              </a>

              <button
                onClick={downloadResume}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.85rem 1.4rem',
                  backgroundColor: 'transparent',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-strong)',
                  borderRadius: '999px',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  transition: 'border-color 0.25s ease, background-color 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--text-primary)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-strong)';
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <Download size={15} />
                Download Resume
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="mono-tag"
                style={{ padding: '0.78rem 1.1rem', fontSize: '0.85rem' }}
              >
                <ArrowUpRight size={15} />
                GitHub
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="mono-tag"
                style={{ padding: '0.78rem 1.1rem', fontSize: '0.85rem' }}
              >
                <ArrowUpRight size={15} />
                LinkedIn
              </a>
            </motion.div>
          </div>

          {/* Right Subtle Editorial Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-hairline)',
              borderRadius: '16px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '280px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-secondary)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              <span>Focus Areas</span>
              <span style={{ color: 'var(--accent)' }}>● 2026</span>
            </div>

            <div style={{ marginBlock: '2rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '6px',
                  marginBottom: '1.5rem',
                }}
                aria-hidden="true"
              >
                {Array.from({ length: 16 }).map((_, idx) => (
                  <div
                    key={idx}
                    style={{
                      height: '6px',
                      borderRadius: '3px',
                      backgroundColor:
                        idx === 2 || idx === 7 || idx === 10 || idx === 13
                          ? 'var(--accent)'
                          : 'rgba(23, 23, 23, 0.12)',
                    }}
                  />
                ))}
              </div>
              <p
                style={{
                  fontSize: '0.95rem',
                  color: 'var(--text-primary)',
                  fontWeight: 500,
                  lineHeight: 1.45,
                }}
              >
                Full-Stack Systems, Applied Machine Learning &amp; 3D Medical Imaging Research.
              </p>
            </div>

            <div
              style={{
                borderTop: '1px solid var(--border-hairline)',
                paddingTop: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
              }}
            >
              <span>B.Tech CSE</span>
              <span>Vignan&apos;s University</span>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
