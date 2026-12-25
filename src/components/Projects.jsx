import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

const ProjectVisual = ({ type }) => {
  if (type === 'careerpath') {
    return (
      <div
        style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-hairline)',
          borderRadius: '14px',
          padding: '1.75rem',
          height: '100%',
          minHeight: '320px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--text-secondary)',
          }}
        >
          <span>ML INFERENCE PIPELINE</span>
          <span style={{ color: 'var(--accent)' }}>FLASK + REACT</span>
        </div>

        <div style={{ display: 'grid', gap: '0.75rem', marginBlock: '1.5rem' }}>
          {[
            { label: 'Random Forest Classifier', tag: 'Ensemble' },
            { label: 'Support Vector Machine (SVM)', tag: 'Kernel' },
            { label: 'Logistic & Linear Regression', tag: 'Baseline' },
          ].map((model) => (
            <div
              key={model.label}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-hairline)',
                borderRadius: '8px',
                padding: '0.85rem 1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>{model.label}</span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {model.tag}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            borderTop: '1px solid var(--border-hairline)',
            paddingTop: '0.85rem',
          }}
        >
          Output → Personalized Career Path &amp; Skill Gap Insights
        </div>
      </div>
    );
  }

  if (type === 'medicare') {
    return (
      <div
        style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-hairline)',
          borderRadius: '14px',
          padding: '1.75rem',
          height: '100%',
          minHeight: '320px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--text-secondary)',
          }}
        >
          <span>ROLE-BASED ARCHITECTURE</span>
          <span style={{ color: 'var(--accent)' }}>MERN STACK</span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.75rem',
            marginBlock: '1.5rem',
          }}
        >
          {[
            { role: 'Doctor', desc: 'Schedules & EHR' },
            { role: 'Patient', desc: 'Appointments & Rx' },
            { role: 'Admin', desc: 'Billing & Pharmacy' },
          ].map((item) => (
            <div
              key={item.role}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-hairline)',
                borderRadius: '8px',
                padding: '1rem 0.75rem',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                {item.role}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.desc}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-hairline)',
            borderRadius: '8px',
            padding: '0.85rem 1rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>Unified Clinical Database</span>
          <span>MongoDB</span>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: '#171717',
        color: '#FAFAF8',
        border: '1px solid var(--border-hairline)',
        borderRadius: '14px',
        padding: '1.75rem',
        height: '100%',
        minHeight: '320px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          color: '#A1A1AA',
        }}
      >
        <span>VOLUMETRIC MRI PIPELINE</span>
        <span style={{ color: '#60A5FA' }}>IN DEVELOPMENT</span>
      </div>

      <div style={{ marginBlock: '1.5rem', display: 'grid', gap: '0.65rem' }}>
        {[
          '01. Multi-Modal MRI Preprocessing',
          '02. Supervoxel Segmentation',
          '03. NetTree Topological Region Merging',
          '04. 3D Volumetric Reconstruction',
        ].map((step) => (
          <div
            key={step}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              padding: '0.65rem 0.9rem',
              borderRadius: '6px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.09)',
            }}
          >
            {step}
          </div>
        ))}
      </div>

      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          color: '#A1A1AA',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '0.85rem',
        }}
      >
        Metrics: Dice Score · HD95 · Precision · Recall
      </div>
    </div>
  );
};

export const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
          <span className="section-label" style={{ marginBottom: '1rem' }}>
            03 / Featured Projects
          </span>
          <h2 className="editorial-heading">Selected Engineering Work</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(4rem, 8vw, 7rem)' }}>
          {PROJECTS.map((project, index) => {
            const isEven = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="project-showcase"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 0.95fr)',
                  gap: 'clamp(2rem, 5vw, 4.5rem)',
                  alignItems: 'center',
                }}
              >
                {/* Text Column */}
                <div style={{ order: isEven ? 2 : 1 }} className="project-text">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.85rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        color: 'var(--accent)',
                        fontWeight: 500,
                      }}
                    >
                      PROJECT {project.number}
                    </span>
                    {project.status && (
                      <span
                        className="mono-tag"
                        style={{
                          fontSize: '0.7rem',
                          borderColor: 'var(--accent)',
                          color: 'var(--accent)',
                        }}
                      >
                        {project.status}
                      </span>
                    )}
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
                      fontWeight: 500,
                      letterSpacing: '-0.025em',
                      lineHeight: 1.15,
                      marginBottom: '0.35rem',
                    }}
                  >
                    {project.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '1.05rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '1.75rem',
                    }}
                  >
                    {project.subtitle}
                  </p>

                  <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.75rem' }}>
                    <div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          textTransform: 'uppercase',
                          color: 'var(--text-secondary)',
                          display: 'block',
                          marginBottom: '0.2rem',
                        }}
                      >
                        Problem
                      </span>
                      <p style={{ fontSize: '0.96rem', color: 'var(--text-primary)' }}>
                        {project.problem}
                      </p>
                    </div>

                    <div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          textTransform: 'uppercase',
                          color: 'var(--text-secondary)',
                          display: 'block',
                          marginBottom: '0.2rem',
                        }}
                      >
                        Solution &amp; Contribution
                      </span>
                      <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)' }}>
                        {project.solution} {project.contribution}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.45rem',
                      marginBottom: '1.75rem',
                    }}
                  >
                    {project.stack.map((tech) => (
                      <span key={tech} className="mono-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        color: 'var(--text-primary)',
                        borderBottom: '1px solid var(--border-strong)',
                        paddingBottom: '0.2rem',
                        transition: 'color 0.2s ease, border-color 0.2s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = 'var(--accent)';
                        e.currentTarget.style.borderColor = 'var(--accent)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = 'var(--text-primary)';
                        e.currentTarget.style.borderColor = 'var(--border-strong)';
                      }}
                    >
                      View Source on GitHub
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>

                {/* Visual Column */}
                <div style={{ order: isEven ? 1 : 2 }} className="project-visual">
                  <ProjectVisual type={project.visualType} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .project-showcase {
            grid-template-columns: 1fr !important;
          }
          .project-text { order: 1 !important; }
          .project-visual { order: 2 !important; }
        }
      `}</style>
    </section>
  );
};
