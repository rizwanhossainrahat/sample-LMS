import React, { useState, useMemo } from 'react';
import CourseCard from '../components/CourseCard';
import courses from '../data/courses';
import './Courses.css';

const CATEGORIES = ['All', 'Mathematics', 'Science', 'Language', 'Technology'];

export default function Courses() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return courses.filter(c => {
      const matchCat = activeCategory === 'All' || c.category === activeCategory;
      const matchSearch =
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  return (
    <main>
      {/* Banner */}
      <div className="page-banner">
        <div className="container">
          <h1>Browse All Courses</h1>
          <p>Find the perfect course to match your goals and interests.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Search & Filters */}
          {/* <div className="courses-toolbar">
            <input
              className="courses-search form-control"
              type="search"
              placeholder="🔍  Search courses…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <div className="courses-filters">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`filter-btn${activeCategory === cat ? ' filter-btn--active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div> */}

          {/* Results count */}
          {/* <p className="courses-count">
            {filtered.length} course{filtered.length !== 1 ? 's' : ''} found
            {activeCategory !== 'All' && ` in ${activeCategory}`}
            {search && ` matching "${search}"`}
          </p> */}

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="courses-grid">
              {filtered.map(c => (
                <CourseCard key={c.id} course={c} />
              ))}
            </div>
          ) : (
            <div className="courses-empty">
              <span>🔭</span>
              <h3>No courses found</h3>
              <p>Try a different keyword or category.</p>
              <button
                className="btn btn-outline"
                onClick={() => { setSearch(''); setActiveCategory('All'); }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
