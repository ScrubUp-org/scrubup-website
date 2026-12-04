import type { Metadata } from "next";
import { Board } from "@/components/Board";
import { FounderRoad } from "@/components/FounderRoad";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="view">
      <section className="band ptitle">
        <div className="wrap">
          <span className="k">About</span>
          <h1>Hi! I started ScrubUp because I needed it.</h1>
          <p className="lead">
            When I started exploring medicine, I had no map. ScrubUp is the community I wish I&apos;d had: friendly,
            free and full of people who get it.
          </p>
        </div>
      </section>

      <section className="band sec">
        <div className="wrap">
          <h2>What we&apos;re about</h2>
          <p className="intro">
            ScrubUp helps middle and high school students explore medicine early and without the pressure: by sharing
            what works, connecting them with people at every stage of the journey, and helping school med clubs build
            things together.
          </p>
          <div className="grid3">
            <div className="card">
              <span className="pill">Start early</span>
              <h3>You don&apos;t have to wait for college</h3>
              <p>Middle and high school are a great time to find out if medicine fits you.</p>
            </div>
            <div className="card">
              <span className="pill">Learn by doing</span>
              <h3>Trying beats reading about it</h3>
              <p>Research, shadowing and volunteering teach you things no class can.</p>
            </div>
            <div className="card">
              <span className="pill">Share the map</span>
              <h3>Pass it on</h3>
              <p>What one of us figures out, all of us can use.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band sec tint">
        <div className="wrap">
          <h2>My story</h2>
          <div className="founder">
            <div className="fcard">
              <div className="av">
                <svg width="96" height="96" viewBox="0 0 96 96" aria-label="Founder avatar" role="img">
                  <defs>
                    <clipPath id="avc">
                      <circle cx="48" cy="48" r="48" />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#avc)">
                    <rect width="96" height="96" fill="#4a86e8" />
                    <path d="M14 100 C14 74 28 66 48 66 C68 66 82 74 82 100 Z" fill="#20a39e" />
                    <path d="M38 67 L48 80 L58 67 Z" fill="#17807c" />
                    <path
                      d="M36 70 C30 84 34 92 44 93 C52 94 57 88 56 82"
                      fill="none"
                      stroke="#dbe7ff"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="56" cy="80" r="4" fill="#ffc93c" stroke="#dbe7ff" strokeWidth="2" />
                    <rect x="42" y="56" width="12" height="12" rx="4" fill="#efc09c" />
                    <circle cx="48" cy="42" r="19" fill="#f2c7a5" />
                    <path
                      d="M29 42 C27 24 38 18 49 18 C61 18 69 25 67 41 C64 33 58 29 50 30 C42 31 34 34 29 42 Z"
                      fill="#1b1410"
                    />
                    <path d="M40 22 C44 18 54 17 58 21 L52 26 Z" fill="#1b1410" />
                    <circle cx="41" cy="44" r="2.3" fill="#14213d" />
                    <circle cx="55" cy="44" r="2.3" fill="#14213d" />
                    <path
                      d="M42 51 Q48 56 54 51"
                      fill="none"
                      stroke="#14213d"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="29" cy="45" r="3.5" fill="#f2c7a5" />
                    <circle cx="67" cy="45" r="3.5" fill="#f2c7a5" />
                  </g>
                </svg>
              </div>
              <span className="pill" style={{ background: "#ffc93c", color: "#14213d" }}>
                Founder
              </span>
              <h3>Founder of ScrubUp</h3>
            </div>
            <div className="prose">
              <p>
                I&apos;ve wanted to be a doctor for a long time. But when I actually started exploring, I had to figure
                out every step on my own: which classes to take, how to find research, who to ask about shadowing and
                where to volunteer.
              </p>
              <p>
                So I just started trying things. Here&apos;s my road to becoming a doctor, and where I am on it right
                now:
              </p>
              <FounderRoad />
              <p>
                Along the way I met so many students with the same dream and the same questions. ScrubUp is where we can
                figure it out together, and help the students coming up after us.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band sec">
        <div className="wrap">
          <div className="bhead">
            <div>
              <h2>Our board</h2>
              <p className="intro">Students who run ScrubUp, with teachers and doctors as advisors.</p>
            </div>
          </div>
          <Board />
          <div className="cta">
            <a className="btn primary" href="#contact">
              Apply to join the board
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
