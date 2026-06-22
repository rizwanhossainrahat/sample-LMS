import React from 'react';
import './About.css';

const team = [
  { name: 'Dr. Sarah Mitchell', role: 'Founder & Academic Director', avatar: '👩‍🏫' },
  { name: 'James Okafor',       role: 'Head of Curriculum Design',    avatar: '👨‍💻' },
  { name: 'Priya Nair',         role: 'Lead STEM Instructor',         avatar: '👩‍🔬' },
  { name: 'Carlos Mendez',      role: 'Student Success Lead',         avatar: '🧑‍🎓' },
];

const milestones = [
  { year: '2019', event: 'Course Pro founded with 5 pilot courses.' },
  { year: '2020', event: 'Launched online platform and enrolled first 500 students.' },
  { year: '2022', event: 'Reached 8,000 students across 40+ countries.' },
  { year: '2024', event: 'Launched certificate programmes and live mentoring.' },
  { year: '2025', event: '12,000+ active learners and 50+ courses live.' },
];

export default function About() {
  return (
    <main>
      {/* Banner */}
      <div className="page-banner">
        <div className="container">
          <h1>About Course Pro</h1>
          <p>Our mission, our team, and our story.</p>
        </div>
      </div>

      {/* Mission */}
      <section className="section about-mission">
        <div className="container about-mission__inner">
          <div className="about-mission__text">
            <p className="section-label">Our Mission</p>
            <h2 className="section-title">Learning without limits</h2>
            <p>
              Course Pro is an online learning platform where students can find
              academic courses, improve their knowledge, and learn entirely at
              their own pace. We believe quality education should be accessible
              to everyone, everywhere — not locked behind expensive classrooms or
              rigid schedules.
            </p>
            <p>
              From high-school students preparing for exams to working
              professionals expanding their skill sets, our courses are designed
              by subject experts to be clear, comprehensive, and immediately
              useful.
            </p>
          </div>
          <div className="about-mission__visual">
            <div className="about-stat-card">
              <strong>12,000+</strong>
              <span>Students Worldwide</span>
            </div>
            <div className="about-stat-card">
              <strong>50+</strong>
              <span>Expert Courses</span>
            </div>
            <div className="about-stat-card">
              <strong>40+</strong>
              <span>Countries Reached</span>
            </div>
            <div className="about-stat-card">
              <strong>4.9★</strong>
              <span>Average Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section about-values">
        <div className="container">
          <div className="about-values__header">
            <p className="section-label">What We Stand For</p>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="about-values__grid">
            {[
              { icon: '🎯', title: 'Academic Excellence', desc: 'Every course is developed by qualified educators and rigorously reviewed to ensure accuracy and depth.' },
              { icon: '🌍', title: 'Accessibility',       desc: 'Affordable pricing, multiple languages, and device-friendly content mean learning is never out of reach.' },
              { icon: '🤝', title: 'Community',           desc: 'Students learn better together. Our forums and live sessions create a supportive peer network.' },
              { icon: '🔄', title: 'Continuous Growth',  desc: 'We update our catalogue regularly to keep pace with changes in academia and the job market.' },
            ].map(v => (
              <div key={v.title} className="about-value-card">
                <div className="about-value-card__icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section about-timeline">
        <div className="container">
          <p className="section-label">Our Journey</p>
          <h2 className="section-title">How We Got Here</h2>
          <div className="timeline">
            {milestones.map((m, i) => (
              <div key={m.year} className={`timeline__item${i % 2 === 0 ? '' : ' timeline__item--right'}`}>
                <div className="timeline__content">
                  <span className="timeline__year">{m.year}</span>
                  <p>{m.event}</p>
                </div>
                <div className="timeline__dot" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section about-team">
        <div className="container">
          <div className="about-team__header">
            <p className="section-label">The People Behind It</p>
            <h2 className="section-title">Meet the Team</h2>
          </div>
          <div className="team-grid">
            {team.map(t => (
              <div key={t.name} className="team-card">
                <div className="team-card__avatar">{t.avatar}</div>
                <h3>{t.name}</h3>
                <span>{t.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
