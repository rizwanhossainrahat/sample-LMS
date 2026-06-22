import React from 'react';
import './CourseCard.css';

const categoryBadgeMap = {
  Mathematics: 'badge-math',
  Science:     'badge-science',
  Language:    'badge-language',
  Technology:  'badge-tech',
};

export default function CourseCard({ course }) {
  const badgeClass = categoryBadgeMap[course.category] || 'badge-default';

  return (
    <article className="course-card">
      {/* Icon area */}
      <div className="course-card__icon-wrap" style={{ background: course.color }}>
        <span className="course-card__icon">{course.icon}</span>
      </div>

      <div className="course-card__body">
        <div className="course-card__meta">
          <span className={`badge ${badgeClass}`}>{course.category}</span>
          <span className="course-card__duration">⏱ {course.duration}</span>
        </div>

        <h3 className="course-card__title">{course.title}</h3>
        <p className="course-card__desc">{course.description}</p>

        <div className="course-card__footer">
          <span className="course-card__price">${course.price}</span>
          <button className="btn btn-primary course-card__btn">
            Enroll Now
          </button>
        </div>
      </div>
    </article>
  );
}
