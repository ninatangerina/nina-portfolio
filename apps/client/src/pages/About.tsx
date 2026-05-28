import styles from './About.module.css';

export default function About() {
  return (
    <main id="main-content" className="container section">
      <div className={styles.grid}>

        {/* ─── Image column ─────────────────────────────── */}
        <aside className={styles.imageCol}>
          {/* PLACEHOLDER: replace with final asset */}
          <img
            src="https://source.unsplash.com/800x800/?portrait,studio"
            alt="Nina Vital"
            loading="lazy"
            className={styles.portrait}
          />
        </aside>

        {/* ─── Text column ──────────────────────────────── */}
        <div className={styles.textCol}>
          <span className="label">About</span>
          <h1 className={styles.heading}>Nina Vital</h1>
          <p className={styles.title}>Lead Product Designer</p>

          {/* §3 Professional Summary */}
          <section aria-labelledby="summary-heading" className={styles.block}>
            <h2 id="summary-heading" className={styles.sectionLabel}>Career Narrative</h2>
            <p>
              Nina is a design lead with over 9 years in digital product design. She has spent her career
              in corporate tech — leading design teams, shaping strategy, and executing end-to-end across
              some of the most complex product ecosystems in enterprise.
            </p>
            <p>
              Her work spans AI decision systems, conversational chatbots with NLP, monitoring dashboards,
              eCommerce platforms, compliance tools, and design systems. She's equally comfortable running
              user research, facilitating cross-functional alignment, and delivering implementation-ready specs.
            </p>
            <p>
              She thrives in complex environments. She's the person who steps in when things are fragmented,
              figures out what's actually broken, and builds a foundation that outlasts the project.
            </p>
          </section>

          {/* §8 How Nina Works */}
          <section aria-labelledby="how-heading" className={styles.block}>
            <h2 id="how-heading" className={styles.sectionLabel}>How I Work</h2>
            <p className={styles.subLabel}>Her values</p>
            <ul>
              <li>Honesty, professionalism, and justice — the principles that guide her ethical behavior and decisions</li>
              <li>Intellectual growth and innovation — she actively seeks out challenge and new knowledge</li>
              <li>Inclusive and empathetic relationships — diversity, compassion, and harmony matter to her</li>
              <li>Collaborative and resilient endeavors — she believes in teamwork and endurance</li>
            </ul>
            <p className={styles.subLabel}>What helps her do her best work</p>
            <ul>
              <li>Documented policies and procedures with practical, visual examples</li>
              <li>Clear guidance on work prioritization</li>
              <li>Continuous feedback and encouragement — she's motivated by genuine collaboration, not isolation</li>
            </ul>
            <p className={styles.subLabel}>What she's working on</p>
            <ul>
              <li>Communicating timeline impacts clearly when scope expands mid-sprint</li>
              <li>Managing the tendency to be self-critical when facing obstacles or criticism</li>
              <li>Staying connected to broader goals when deep in detail work</li>
            </ul>
            <p>She shares these openly because she believes honesty about growth areas is part of what makes a good collaborator.</p>
          </section>

          {/* §9 Life Outside 9–5 */}
          <section aria-labelledby="life-heading" className={styles.block}>
            <h2 id="life-heading" className={styles.sectionLabel}>Outside Work</h2>
            <p>
              Nina is 31 years old, born in Fortaleza, and transferred to Porto Alegre in 2021. She lives
              with her three tuxedo cats: Bonnie, Clyde, and Luigi.
            </p>
            <p>
              She received a late ADHD diagnosis — something she considers her superpower. She manages it
              actively through medical treatment, psychotherapy, and physical and personal development.
            </p>
            <p>
              Her mom has a PhD in Information Design and now works as a Product Designer. She is Nina's
              greatest inspiration. Before landing in Graphic Design, Nina almost graduated as an Architect
              & Urbanist — which explains a lot about how she thinks about space, structure, and systems.
            </p>
            <p className={styles.subLabel}>Things she loves</p>
            <ul>
              <li>Road trips and camping — she's happiest outdoors</li>
              <li>Film photography — she owns three vintage cameras: Olympus, Yashika, and Kodak</li>
              <li>Indie rock music — a constant</li>
              <li>Coffee — specifically a filtered cortado made from freshly ground beans, which is a daily sacred ritual</li>
              <li>Traveling — she's been to Australia, Chile, the Netherlands, the UK, Germany, Portugal, and France</li>
              <li>Design history — she's been to the Bauhaus in Dessau and Weimar and spent several hours looking at Wassily Chairs. She'd do it all again.</li>
            </ul>
            <p>
              Nina traces her love of digital design back to Tumblr, where she spent hours customizing
              layouts, coding themes, and orchestrating every visual detail. Her aesthetic was a very
              specific cocktail: indie sleaze, raw film photography, Alexa Chung, The Smiths, UK vibes —
              minimalist but with texture. On the graphic design side: Ellen Lupton, Swiss/International
              style, Lost Type Co-op. That obsessive, joyful tinkering is where it all started. She still
              considers herself a Tumblr girl at heart.
            </p>
            <blockquote className={styles.quote}>
              <p>
                "As James Joyce would say: 'Real adventures, I reflected, do not happen to people who
                remain at home: They must be sought abroad.'"
              </p>
            </blockquote>
          </section>

          <div className={styles.meta}>
            <p><strong>Languages:</strong> English and Portuguese (bilingual/native)</p>
            <p><strong>Location:</strong> Porto Alegre, Rio Grande do Sul, Brazil</p>
          </div>
        </div>

      </div>
    </main>
  );
}
