const stats = [
  { value: "4+ years", label: "teaching ACT, SAT, and school math" },
  { value: "1500", label: "SAT score" },
  { value: "5", label: "AP Calculus BC\nAP Statistics score" },
  { value: "4.3", label: "high school GPA" },
];

const reviews = [
  {
    quote:
      "Daria tested my daughter's ability, found the exact topics she was struggling with, and gave her practice that matched what she needed.",
    name: "Melissa R.",
  },
  {
    quote:
      "She helped my daughter choose the right math courses for college applications and gave her really helpful advice about admissions.",
    name: "Jordan M.",
  },
  {
    quote:
      "She has such a nice approach to teaching and is very patient when explaining. I never felt rushed or embarrassed to ask questions.",
    name: "Anika S.",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="tabs" aria-label="Portfolio sections">
        <div className="tab-pill">
          <a href="#intro">Intro</a>
          <a href="#experience">Experience</a>
          <a href="#stats">Stats</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero section-box" id="intro">
        <div className="hero-title">
          <h1>Daria Toguleva</h1>
          <p className="subtitle">SAT/ACT Math sections, and school math tutoring</p>
        </div>

        <div className="hero-body">
          <div className="photo-grid single-photo" aria-label="Photo of Daria">
            <div className="photo-card">
              <img
                src="/PHOTO-2025-07-21-16-08-55 2.jpg"
                alt="Daria portrait"
              />
            </div>
          </div>
          <div className="hero-copy">
            <p className="lead">
              Hi, I am a second-year computer science student at Georgia
              Institute of Technology, and I have been tutoring for over four
              years. I help students with ACT Math, SAT Math, and math classes
              from grade 6 through AP, dual enrollment, and college-level work.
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
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="secondary-button"
            href="https://www.facebook.com/profile.php?id=61569187016152"
            target="_blank"
            rel="noreferrer"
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
          <a
            href="https://www.linkedin.com/in/daria-toguleva"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61569187016152"
            target="_blank"
            rel="noreferrer"
          >
            Facebook
          </a>
          <a href="mailto:hello@example.com">Email me</a>
        </div>
      </section>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (() => {
              const main = document.querySelector("main");
              const sections = [...document.querySelectorAll(".section-box")];
              if (!main || !sections.length || !("IntersectionObserver" in window)) return;
              const visible = new Map();
              const setActive = () => {
                const contact = document.querySelector("#contact");
                const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
                const active = atBottom && contact ? contact : [...visible.entries()]
                  .sort((a, b) => b[1] - a[1])[0]?.[0] || sections[0];
                main.classList.add("section-focus");
                sections.forEach((section) => section.classList.toggle("active-section", section === active));
              };
              window.addEventListener("scroll", setActive, { passive: true });
              const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                  if (entry.isIntersecting) visible.set(entry.target, entry.intersectionRatio);
                  else visible.delete(entry.target);
                });
                setActive();
              }, { threshold: [0.18, 0.35, 0.55, 0.75], rootMargin: "-18% 0px -28% 0px" });
              sections.forEach((section) => observer.observe(section));
              setActive();
            })();
          `,
        }}
      />
    </main>
  );
}
