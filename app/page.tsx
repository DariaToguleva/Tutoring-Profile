const stats = [
  { value: "4+ years", label: "teaching ACT, SAT, and school math" },
  { value: "1500", label: "SAT score" },
  { value: "5s", label: "AP Calculus BC and AP Statistics scores" },
  { value: "4.3", label: "high school GPA" },
];

const reviews = [
  {
    quote:
      "She made ACT math feel organized instead of overwhelming. My daughter finally knew what to practice each week.",
    name: "Melissa R.",
  },
  {
    quote:
      "The explanations were calm, clear, and actually stuck. I went from guessing to solving with a plan.",
    name: "Jordan M.",
  },
  {
    quote:
      "Our sessions were focused but never stressful. She helped me catch up in precalculus and feel confident again.",
    name: "Anika S.",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="tabs" aria-label="Portfolio sections">
        <div className="tab-pill">
          <a href="#intro">Intro</a>
          <a href="#stats">Stats</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero section-box" id="intro">
        <div className="hero-title">
          <h1>Daria Toguleva</h1>
          <p className="subtitle">
            SAT Math Section, ACT Math Section, and school math tutoring
          </p>
        </div>

        <div className="hero-body">
          <div className="photo-grid" aria-label="Three photo placeholders">
            <div className="photo-card large">
              <img
                src="/PHOTO-2024-07-23-14-44-12.jpg"
                alt="Daria Toguleva"
              />
            </div>
            <div className="photo-card">
              <img
                src="/PHOTO-2025-07-21-16-08-46 3.jpg"
                alt="Daria tutoring"
              />
            </div>
            <div className="photo-card">
              <img
                src="/PHOTO-2025-07-21-16-08-55 2.jpg"
                alt="Daria portrait"
              />
            </div>
          </div>
          <div className="hero-copy">
            <p className="lead">
              Hi, I am an incoming second-year computer science student at
              Georgia Institute of Technology, and I have been tutoring for over
              four years. I help students with ACT Math, SAT Math, and math
              classes from grade 6 through AP, dual enrollment, and
              college-level work.
            </p>
            <p>
              I work with students who need math to feel less stressful and more
              structured, whether they are preparing for a test, catching up in
              class, or trying to push a strong grade even higher.
            </p>
          </div>
        </div>
        <div className="hero-actions">
          <a
            className="primary-button"
            href="https://www.linkedin.com/in/daria-toguleva"
          >
            LinkedIn
          </a>
          <a
            className="secondary-button"
            href="https://www.facebook.com/profile.php?id=61569187016152"
          >
            Facebook
          </a>
        </div>
      </section>

      <section className="section section-box two-column" id="experience">
        <div>
          <p className="eyebrow">Experience</p>
          <h2>A tutor with strong math roots and real test experience.</h2>
        </div>
        <div className="soft-panel">
          <p>
            I earned 5s on the AP Calculus BC and AP Statistics exams, finished
            high school with a 4.3 GPA, and scored a 1500 on the SAT. My
            approach is practical: build the missing foundation, practice the
            right question types, and help students stop feeling like math is a
            mystery language.
          </p>
          <p>
            I started by volunteering as a tutor in my high school's tutoring
            club, where I realized how much I enjoyed teaching. That experience
            grew into a real passion for helping students and eventually turned
            into my own tutoring business.
          </p>
        </div>
      </section>

      <section className="section section-box" id="stats">
        <div className="section-heading">
          <p className="eyebrow">Stats</p>
          <h2>A few numbers behind the tutoring.</h2>
          <p>I track student progress so each class stays focused.</p>
        </div>
        <div className="stat-grid">
          {stats.map((stat) => (
            <article className="stat-card" key={stat.value}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
        <div className="graph-grid">
          <article className="graph-card">
            <div className="graph-heading">
              <h3>Class Math Growth</h3>
              <span>average letter grade progress</span>
            </div>
            <div className="bar-chart" aria-label="Math grades improved from C plus to B plus">
              <div className="bar-item">
                <span>C+</span>
                <div className="bar short"></div>
                <small>Start</small>
              </div>
              <div className="bar-item">
                <span>B</span>
                <div className="bar medium"></div>
                <small>6 weeks</small>
              </div>
              <div className="bar-item">
                <span>B+</span>
                <div className="bar tall"></div>
                <small>12 weeks</small>
              </div>
            </div>
            <p>
              With consistent classes, students often improved by about one
              letter grade in their math course.
            </p>
          </article>

          <article className="graph-card">
            <div className="graph-heading">
              <h3>SAT Math Growth</h3>
              <span>sample student score trend</span>
            </div>
            <div className="line-chart" aria-label="SAT Math scores improved from 610 to 730">
              <div className="line-segment one"></div>
              <div className="line-segment two"></div>
              <div className="point p1"><span>610</span></div>
              <div className="point p2"><span>670</span></div>
              <div className="point p3"><span>730</span></div>
            </div>
            <p>
              For SAT Math, students who met consistently improved by 100+
              points, with larger gains depending on class frequency and
              practice time.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-box" id="reviews">
        <div className="section-heading">
          <p className="eyebrow">Reviews</p>
          <h2>Kind words from students and families.</h2>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <p>"{review.quote}"</p>
              <strong>{review.name}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="contact section-box" id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Need help with math?</h2>
          <p>
            Reach out for ACT Math, SAT Math, grade 6+ math, AP math, dual
            enrollment math, or regular class support.
          </p>
        </div>
        <div className="contact-links">
          <a href="https://www.linkedin.com/in/daria-toguleva">
            LinkedIn
          </a>
          <a href="https://www.facebook.com/profile.php?id=61569187016152">
            Facebook
          </a>
          <a href="mailto:hello@example.com">Email me</a>
        </div>
      </section>
    </main>
  );
}
