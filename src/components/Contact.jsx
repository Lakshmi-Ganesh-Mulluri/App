import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: PROFILE.linkedin },
  { label: 'GitHub', href: PROFILE.github },
  { label: 'LeetCode', href: PROFILE.leetcode },
  { label: 'CodeChef', href: PROFILE.codechef },
];

export const Contact = () => {
  return (
    <footer id="contact" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EASE }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 0.9fr)',
            gap: 'clamp(2.5rem, 6vw, 5rem)',
            alignItems: 'end',
            paddingBottom: 'clamp(3.5rem, 7vw, 5.5rem)',
          }}
          className="contact-grid"
        >
          <div>
            <span className="section-label" style={{ marginBottom: '1.25rem' }}>
              06 / Contact
            </span>
            <h2
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 4rem)',
                fontWeight: 500,
                letterSpacing: '-0.03em',
                lineHeight: 1.06,
                marginBottom: '1.75rem',
                maxWidth: '14ch',
              }}
            >
              Have an interesting problem to solve?
            </h2>
            <a
              href={`mailto:${PROFILE.email}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.9rem 1.5rem',
                backgroundColor: 'var(--text-primary)',
                color: '#FFFFFF',
                borderRadius: '999px',
                fontSize: '0.92rem',
                fontWeight: 500,
                transition: 'background-color 0.25s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--text-primary)')}
            >
              <Mail size={16} />
              {PROFILE.email}
            </a>
          </div>

          <div>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--text-secondary)',
                marginBottom: '1rem',
              }}
            >
              Profiles &amp; Competitive Coding
            </p>
            <div style={{ borderTop: '1px solid var(--border-hairline)' }}>
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingBlock: '1rem',
                    borderBottom: '1px solid var(--border-hairline)',
                    fontSize: '1.05rem',
                    fontWeight: 500,
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Minimal Footer */}
        <div
          style={{
            borderTop: '1px solid var(--border-hairline)',
            paddingTop: '1.75rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
          }}
        >
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>Designed &amp; Engineered with Precision</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
};
