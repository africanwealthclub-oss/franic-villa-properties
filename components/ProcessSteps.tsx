// Shared three-step process, drawn from the Franic Villa approach copy.
// Used on the homepage and the about page.
export default function ProcessSteps() {
  return (
    <section className="section approach-steps">
      <div className="section-top">
        <div>
          <p className="eyebrow">
            <span /> HOW IT WORKS
          </p>
          <h2>Three steps, one conversation.</h2>
        </div>
        <p className="section-intro">
          From the first conversation to your next step — more informed, more considered, more
          human.
        </p>
      </div>
      <div className="steps-grid">
        <article className="step-card">
          <span className="step-number">01</span>
          <h3>Talk it through</h3>
          <p>
            Tell us what you are looking for — a home, a space for business, or an opportunity to
            invest. We listen first.
          </p>
        </article>
        <article className="step-card">
          <span className="step-number">02</span>
          <h3>Explore together</h3>
          <p>
            We talk through the options and locations that suit your plans, with clear
            communication at every step.
          </p>
        </article>
        <article className="step-card">
          <span className="step-number">03</span>
          <h3>Take the next step</h3>
          <p>
            When you are ready, we help you take the next step — without promises, pressure or
            rushed decisions.
          </p>
        </article>
      </div>
    </section>
  );
}
