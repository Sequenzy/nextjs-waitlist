import Signup from "./signup";

function Landscape() {
  return (
    <svg
      viewBox="0 0 640 760"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="An orange sun setting over layers of rolling indigo hills"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#92abb7" />
          <stop offset=".52" stopColor="#f9d19f" />
          <stop offset=".8" stopColor="#fa9770" />
        </linearGradient>
        <filter id="paper">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".7"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
      </defs>
      <path fill="url(#sky)" d="M0 0h640v760H0z" />
      <circle cx="340" cy="328" r="118" fill="#ff6036" />
      {["#bf7970", "#9e5e69", "#71536a", "#414960", "#23364a", "#112737"].map(
        (color, i) => (
          <path
            key={color}
            fill={color}
            transform={`translate(0 ${i * 59})`}
            d={
              i % 2
                ? "M0 375 Q120 316 266 383 T640 335 V800 H0Z"
                : "M0 328 Q160 442 374 374 T640 392 V800 H0Z"
            }
          />
        ),
      )}
      <path filter="url(#paper)" opacity=".2" d="M0 0h640v760H0z" />
    </svg>
  );
}
export default function Page() {
  const id = process.env.SEQUENZY_FORM_ID;
  if (id && (!/^[a-zA-Z0-9_-]+$/.test(id) || /^(seq|ek)_/i.test(id)))
    throw Error("Expected a public form ID");
  return (
    <main>
      <section>
        <header>
          <span aria-hidden="true">✳</span> Fieldnote
        </header>
        <article>
          <div className="label">Private beta</div>
          <h1>
            Keep the ideas
            <br />
            that <em>find you.</em>
          </h1>
          <p>
            Save notes, links and little discoveries in one quiet space. Join
            the waitlist for an early invite.
          </p>
          <Signup formId={id} />
        </article>
        <footer>
          Waitlist powered by <a href="https://www.sequenzy.com">Sequenzy</a>
        </footer>
      </section>
      <aside>
        <Landscape />
      </aside>
    </main>
  );
}
