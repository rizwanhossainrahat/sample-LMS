import React from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import courses from '../data/courses';
import './Home.css';

const FEATURED_COUNT = 4;

const stats = [
  { value: '12,000+', label: 'Students Enrolled' },
  { value: '50+',     label: 'Expert Courses'    },
  { value: '98%',     label: 'Satisfaction Rate' },
  { value: '4.9★',    label: 'Average Rating'    },
];

const features = [
  {
    icon: '🎓',
    title: 'Expert Instructors',
    desc: 'Learn from qualified academics and industry professionals with years of teaching experience.',
  },
  {
    icon: '⚡',
    title: 'Learn at Your Pace',
    desc: 'All materials available 24/7. Fit your studies around your life, not the other way around.',
  },
  {
    icon: '📜',
    title: 'Certificates',
    desc: 'Earn verifiable certificates upon completion to showcase your skills to employers.',
  },
  {
    icon: '🌐',
    title: 'Community Access',
    desc: 'Join discussion boards, live Q&A sessions, and study groups with fellow learners worldwide.',
  },
];

export default function Home() {
  const featured = courses.slice(0, FEATURED_COUNT);

  return (
    <main>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero__bg-shape" />
        <div className="container hero__content">
          <div className="hero__text">
            <span className="hero__eyebrow">🚀 Online Academic Learning</span>
            <h1 className="hero__headline">
              Learn Smarter with<br />
              <span className="hero__headline-accent">Course Pro</span>
            </h1>
            <p className="hero__sub">
              Discover hundreds of academic courses taught by expert instructors.
              Study at your own pace, earn certificates, and achieve your goals —
              from anywhere in the world.
            </p>
            <div className="hero__actions">
              <Link to="/courses" className="btn btn-primary">
                Explore Courses →
              </Link>
              <Link to="/about" className="btn btn-outline">
                How It Works
              </Link>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__card-float hero__card-float--1">
              <span>📐</span>
              <div>
                <strong>Mathematics</strong>
                <small>12 weeks · $49</small>
              </div>
            </div>
            <div className="hero__card-float hero__card-float--2">
              <span>💻</span>
              <div>
                <strong>Computer Science</strong>
                <small>14 weeks · $59</small>
              </div>
            </div>
            <div className="hero__card-float hero__card-float--3">
              <span>⚛️</span>
              <div>
                <strong>Physics</strong>
                <small>10 weeks · $55</small>
              </div>
            </div>
            <div className="hero__graphic">
              <div className="hero__graphic-ring hero__graphic-ring--1" />
              <div className="hero__graphic-ring hero__graphic-ring--2" />
              <div className="hero__graphic-core">CP</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats-strip">
        <div className="container stats-strip__grid">
          {stats.map(s => (
            <div key={s.label} className="stats-strip__item">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured Courses ── */}
      <section className="section featured">
        <div className="container">
          <div className="featured__header">
            <div>
              <p className="section-label">Handpicked For You</p>
              <h2 className="section-title">Featured Courses</h2>
              <p className="section-subtitle">
                Start with our most popular courses, curated by academic experts.
              </p>
            </div>
            <Link to="/courses" className="btn btn-outline featured__see-all">
              See All Courses
            </Link>
          </div>
          <div className="courses-grid">
            {featured.map(c => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="section why-us">
        <div className="container">
          <div className="why-us__header">
            <p className="section-label">Why Course Pro</p>
            <h2 className="section-title">Everything you need to succeed</h2>
          </div>
          <div className="why-us__grid">
            {features.map(f => (
              <div key={f.title} className="why-us__card">
                <div className="why-us__card-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <h2>Ready to start learning?</h2>
          <p>Join 12,000+ students already growing with Course Pro.</p>
          <Link to="/login" className="btn btn-ghost">
            Create Free Account
          </Link>
        </div>
      </section>
    </main>
  );
}
