const steps = [
  {
    number: "1",
    title: "Pick your QR Code type",
    body:
      "Whether you want to share a link, drop a location, display a menu, exchange contact details, or promote an event — there's a type built for it.",
    layout: "visual-left",
    visual: "type",
  },
  {
    number: "2",
    title: "Make it yours",
    body:
      "Dial in the colors, drop in your logo, and preview everything live — before you download a single pixel.",
    layout: "visual-right",
    visual: "customize",
  },
  {
    number: "3",
    title: " Download & share in seconds",
    body:
      "Hit download and you're ready to go — your QR Code comes as a crisp PNG, ready to print, post, or share anywhere.",
    layout: "visual-left",
    visual: "download",
  },
];

// Shows the short onboarding timeline and links users back to the mode picker.
function HowToUse() {
  // Scrolls visitors back to the QR mode section when they click the CTA.
  const handleGetStartedClick = () => {
    document
      .querySelector(".qr-modes-container")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="how-to-use-section" aria-labelledby="how-to-use-title">
      <div className="v-card-container">
        <div className="how-to-use-shell">
          <header className="how-to-use-header">
            <h2 id="how-to-use-title">
              3 steps to your perfect QR Code
            </h2>
          </header>

          <div className="how-to-use-timeline" aria-label="How to use QR code generator">
            {steps.map((step) => (
              <article
                key={step.number}
                className={`how-to-use-step how-to-use-step--${step.layout}`}
              >
                <div className="how-to-use-visual" aria-hidden="true">
                  {step.visual === "type" && (
                    <img src="/images/qr-character-pointing.png" alt="" className="qr-character" />
                  )}

                  {step.visual === "customize" && (
                    <img src="/images/qr-character-painting.png" alt="" className="qr-character" />
                  )}

                  {step.visual === "download" && (
                    <img src="/images/qr-character.png" alt="" className="qr-character" />
                  )}
                </div>

                <div className="how-to-use-marker">
                  <span>{step.number}</span>
                </div>

                <div className="how-to-use-copy">
                  <h3><span className="step-number">{step.number}.</span> {step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="how-to-use-cta-wrap">
            <button
              type="button"
              className="how-to-use-cta"
              onClick={handleGetStartedClick}
            >
              Lets get started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowToUse;
