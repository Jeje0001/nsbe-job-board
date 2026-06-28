import { useEffect, useState } from "react";
import "./App.css";

const API_URL =
  "https://api.sheety.co/a07846e5b817be773df4d1ba1f0d13bb/book2/sheet1";

function App() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    async function fetchJobs() {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setJobs(data.sheet1 || []);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    }

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const searchText = `${job.company} ${job.role} ${job.location} ${job.type}`.toLowerCase();

    const matchesSearch = searchText.includes(search.toLowerCase());

    const matchesFilter =
      activeFilter === "All" ||
      job.type?.toLowerCase() === activeFilter.toLowerCase();

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="page">
      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">N</div>
          <div>
            <h2>NSBE</h2>
            <span>Job Board</span>
          </div>
        </div>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Resources</a>
        </div>
      </nav>

      <main className="container">
        <section className="simple-hero">
          <h1>
            IU NSBE <span>Job Board</span>
          </h1>

          <p>
            Discover internships, co-ops, and full-time opportunities curated
            for NSBE students.
          </p>

          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by company, role, or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filters">
            {["All", "Internship", "Co-op", "Full-Time", "Remote"].map(
              (filter) => (
                <button
                  key={filter}
                  className={activeFilter === filter ? "active" : ""}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              )
            )}
          </div>
        </section>

        <section className="section-header">
          <div>
            <h2>Latest Opportunities</h2>
            <p>Hand-picked roles for NSBE members.</p>
          </div>

          <span>{filteredJobs.length} roles found</span>
        </section>

        <section className="jobs-grid">
          {filteredJobs.map((job) => (
            <article className="job-card" key={job.id}>
              <div className="job-top">
                <div className="company-avatar">
                  {job.company?.charAt(0) || "?"}
                </div>

                <button className="save-btn">♡</button>
              </div>

              <div className="job-content">
                <h3>{job.role}</h3>
                <h4>{job.company}</h4>

                <div className="job-meta">
                  <span>📍 {job.location}</span>
                  <span className="type-pill">💼 {job.type}</span>
                </div>
              </div>

              <a
                className="apply-btn"
                href={job.link}
                target="_blank"
                rel="noreferrer"
              >
                View & Apply →
              </a>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;