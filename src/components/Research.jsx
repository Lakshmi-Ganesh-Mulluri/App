import React from 'react';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

export const Research = () => {
  return (
    <section
      id="research"
      className="section"
      style={{
        backgroundColor: '#171717',
        color: '#FAFAF8',
        borderTop: 'none',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 0.42fr) minmax(0, 0.58fr)',
            gap: 'clamp(2.5rem, 6vw, 5rem)',
            alignItems: 'start',
          }}
          className="research-grid"
        >
          <div>
            <span
              className="section-label"
              style={{ color: '#A1A1AA', marginBottom: '1.25rem' }}
            >
              04 / Research &amp; Innovation
            </span>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.25rem)',
                fontWeight: 500,
                letterSpacing: '-0.03em',
                lineHeight: 1.08,
                color: '#FAFAF8',
                marginBottom: '1.5rem',
              }}
            >
              Topological 3D Brain Tumor Segmentation
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: '#60A5FA',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Active Research · Multi-Modal MRI
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
            style={{ display: 'grid', gap: '2rem' }}
          >
            <p
              style={{
                fontSize: '1.12rem',
                lineHeight: 1.75,
                color: '#D4D4D8',
              }}
            >
              My primary research interest lies at the intersection of medical imaging,
              topology-preserving computer vision, and applied machine learning. In my ongoing
              multi-modal MRI research project, I am investigating how a NetTree-based topological
              merging approach can improve 3D volumetric segmentation of brain tumors.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '1rem',
              }}
              className="research-cards"
            >
              {[
                {
                  title: 'Multi-Modal Preprocessing',
                  detail:
                    'Intensity normalization and spatial alignment across MRI modalities prior to volumetric analysis.',
                },
                {
                  title: 'Supervoxel & NetTree Merging',
                  detail:
                    'Grouping homogeneous 3D regions into supervoxels and merging them via topological tree structures.',
                },
                {
                  title: 'Quantitative Evaluation',
                  detail:
                    'Benchmarking segmentation quality using Dice Score, 95th-percentile Hausdorff Distance (HD95), Precision, and Recall.',
                },
                {
                  title: 'Generative AI & LLMs',
                  detail:
                    'Exploring prompt engineering, structured reasoning, and how intelligent systems can assist technical workflows.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: '1.35rem',
                    borderRadius: '10px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  }}
                >
                  <h3
                    style={{
                      fontSize: '0.98rem',
                      fontWeight: 500,
                      color: '#FAFAF8',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', lineHeight: 1.6, color: '#A1A1AA' }}>
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .research-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .research-cards {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
