// Trust strip with counting numbers.
export default function Trust() {
  return (
    <>
      <section className="trust">
        <div className="wrap trust-row">
          <div data-reveal="up"><strong data-count="7200" data-suffix="+">7,200+</strong><span>Rooftops powered</span></div>
          <div data-reveal="up" style={{ "--rd": ".1s" }}><strong data-count="96" data-suffix=" MW">96 MW</strong><span>Capacity installed</span></div>
          <div data-reveal="up" style={{ "--rd": ".2s" }}><strong data-count="25" data-suffix=" yr">25 yr</strong><span>Performance warranty</span></div>
          <div data-reveal="up" style={{ "--rd": ".3s" }}><strong data-count="58" data-suffix="k t">58k t</strong><span>CO₂ avoided each year</span></div>
        </div>
      </section>
    </>
  );
}
