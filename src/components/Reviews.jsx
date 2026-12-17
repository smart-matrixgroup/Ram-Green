// Reviews carousel.
export default function Reviews() {
  return (
    <>
      <section className="reviews" id="reviews">
        <div className="wrap">
          <div className="sec-head row" data-reveal="up">
            <h2 id="revHeading">4.9 out of 5 from 2,300 owners</h2>
            <div className="rev-nav">
              <a href="#" data-g-write className="g-review g-review-sm" aria-label="Write a Google review">
                <span className="g-logo" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z" /><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z" /><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.2a11 11 0 0 0 0 9.8z" /><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z" /></svg></span>
                <span className="g-text"><strong>Write a review</strong></span>
              </a>
              <button className="circle-btn" id="revPrev" aria-label="Previous review"><svg className="ic" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button>
              <button className="circle-btn" id="revNext" aria-label="Next review"><svg className="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
            </div>
          </div>
          <div className="rev-stage" id="revStage" aria-roledescription="carousel" aria-label="Client reviews">
            <article className="rev tone-a" data-i="0" aria-roledescription="slide" aria-label="Review 1 of 5"><div className="stars" aria-label="5 stars">★★★★★</div><p>“Professional service, clean installation and excellent results. Our bill went from $210 to $14.”</p><footer><span className="av">JC</span><div><strong>James Carter</strong><span>Homeowner, 6.2 kW</span></div></footer></article>
            <article className="rev tone-photo" data-i="1" aria-roledescription="slide" aria-label="Review 2 of 5" style={{ "--img": "url('/assets/house-ev.png')" }}><div className="stars" aria-label="5 stars">★★★★★</div><p>“The crew finished in one day and the app shows exactly what the roof produces. No surprises.”</p><footer><span className="av">PN</span><div><strong>Priya Nair</strong><span>Homeowner, 8.5 kW + battery</span></div></footer></article>
            <article className="rev tone-b" data-i="2" aria-roledescription="slide" aria-label="Review 3 of 5"><div className="stars" aria-label="5 stars">★★★★★</div><p>“Our warehouse array cut demand charges by 41% in the first summer. Payback is under five years.”</p><footer><span className="av">MR</span><div><strong>Marco Ruiz</strong><span>Operations lead, 240 kW</span></div></footer></article>
            <article className="rev tone-photo" data-i="3" aria-roledescription="slide" aria-label="Review 4 of 5" style={{ "--img": "url('/assets/house-pool.png')" }}><div className="stars" aria-label="5 stars">★★★★★</div><p>“During the storm we were the only lit house on the street. The battery was worth it.”</p><footer><span className="av">EL</span><div><strong>Emma Lindqvist</strong><span>Homeowner, 10 kW + battery</span></div></footer></article>
            <article className="rev tone-c" data-i="4" aria-roledescription="slide" aria-label="Review 5 of 5"><div className="stars" aria-label="5 stars">★★★★★</div><p>“Clear quote, no pressure, and they handled every permit. The system paid back faster than promised.”</p><footer><span className="av">DK</span><div><strong>Daniel Kim</strong><span>Homeowner, 5 kW</span></div></footer></article>
          </div>
          <div className="rev-dots" id="revDots" role="tablist" aria-label="Choose review"></div>
          <div className="rev-cta">
            <a href="#" data-g-write className="rev-cta-main">
              <span className="g-logo" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z" /><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z" /><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.2a11 11 0 0 0 0 9.8z" /><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z" /></svg></span>
              <span>Write a review on Google</span>
            </a>
            <a href="#" data-g-all className="rev-cta-link">See all reviews</a>
          </div>
        </div>
      </section>
    </>
  );
}
