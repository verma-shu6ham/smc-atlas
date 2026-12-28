import type { ReactNode } from 'react';
import { ArrowRight, BookOpen, Lightbulb, Link2 } from 'lucide-react';

export interface GuideSection {
  number: string;
  heading: string;
  body: string[];
  bullets?: string[];
  analogy?: { label: string; text: string };
  visual?: ReactNode;
}

export interface GlossaryItem {
  term: string;
  meaning: string;
  example?: string;
}

export interface ChapterGuideContent {
  readTime: string;
  bigIdea: string;
  sections: GuideSection[];
  glossary: GlossaryItem[];
  smcBridge: {
    heading: string;
    points: string[];
  };
  extraRecap?: {
    title: string;
    subtitle: string;
    steps: { label: string; detail: string }[];
  };
}

interface Props {
  content: ChapterGuideContent;
  nextLabel: string;
  onStartLab: () => void;
}

export function ChapterGuide({ content, nextLabel, onStartLab }: Props) {
  return (
    <div className="guide-wrap">
      {/* Big Idea Callout */}
      <section className="guide-big-idea">
        <div className="guide-eyebrow">
          <BookOpen size={13} />
          <span>Start Here · {content.readTime}</span>
        </div>
        <p className="guide-big-idea-text">{content.bigIdea}</p>
      </section>

      {/* Main Plain-English Lesson Sections */}
      <div className="guide-sections">
        {content.sections.map((sec) => (
          <article key={sec.number} className="panel guide-section">
            <div className="guide-sec-head">
              <span className="guide-sec-num mono">{sec.number}</span>
              <h2>{sec.heading}</h2>
            </div>

            <div className="guide-sec-body">
              {sec.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}

              {sec.bullets && (
                <ul className="guide-bullets">
                  {sec.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              {sec.visual && <div className="guide-inline-visual">{sec.visual}</div>}

              {sec.analogy && (
                <div className="analogy-box">
                  <div className="analogy-head">
                    <Lightbulb size={14} />
                    <span>{sec.analogy.label}</span>
                  </div>
                  <p>{sec.analogy.text}</p>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Plain-English Glossary Decoder */}
      <section className="panel panel-pad">
        <div style={{ marginBottom: 14 }}>
          <h2 className="panel-title" style={{ fontSize: 16 }}>Plain-English Word Decoder</h2>
          <p className="panel-sub">Every term or shortcut you will see in this chapter’s interactive labs</p>
        </div>

        <div className="glossary-grid">
          {content.glossary.map((g) => (
            <div key={g.term} className="glossary-item">
              <div className="glossary-term mono">{g.term}</div>
              <p className="glossary-meaning">{g.meaning}</p>
              {g.example && <div className="glossary-example">{g.example}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* Optional Part Recap (e.g., end of Chapter 3 tying Ch 1+2+3 together) */}
      {content.extraRecap && (
        <section className="panel panel-pad guide-recap">
          <div style={{ marginBottom: 14 }}>
            <div className="mono" style={{ fontSize: 11, color: 'var(--bull)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 4 }}>
              Connecting Everything
            </div>
            <h2 className="panel-title" style={{ fontSize: 16.5 }}>{content.extraRecap.title}</h2>
            <p className="panel-sub">{content.extraRecap.subtitle}</p>
          </div>
          <div className="recap-grid">
            {content.extraRecap.steps.map((s, i) => (
              <div key={s.label} className="recap-card">
                <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', fontWeight: 700, marginBottom: 4 }}>
                  STEP {i + 1} · {s.label}
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>{s.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bridge to Future SMC Chapters */}
      <section className="bridge-card">
        <div className="bridge-head">
          <Link2 size={15} />
          <span>{content.smcBridge.heading}</span>
        </div>
        <ul className="guide-bullets" style={{ marginTop: 8 }}>
          {content.smcBridge.points.map((pt, i) => (
            <li key={i}>{pt}</li>
          ))}
        </ul>
      </section>

      {/* Clear Next Action */}
      <div className="guide-cta-bar">
        <div>
          <strong style={{ fontSize: 14 }}>Ready to see it move?</strong>
          <p style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
            Now open the interactive lab — every screen has a tiny “Try This” guide inside.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            onStartLab();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          {nextLabel} <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
