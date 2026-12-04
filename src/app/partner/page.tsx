import Link from "next/link";
import { usMapSvg } from "@/components/usMapSvg";
import type { Metadata } from "next";
import { partnerBenefits } from "@/data/content";

export const metadata: Metadata = { title: "Partner" };

export default function PartnerPage() {
  return (
    <div className="view">
      <section className="band ptitle">
        <div className="wrap">
          <span className="k">Partner</span>
          <h1>Bring your med club</h1>
          <p className="lead">
            Partner clubs get a ready-made curriculum, share speakers, run events together and help each other grow, so
            no club has to start from scratch.
          </p>
        </div>
      </section>
      <section className="band sec">
        <div className="wrap">
          <h2>What partner clubs get</h2>
          <div className="grid4">
            {partnerBenefits.map((b) => (
              <div className="card" key={b.title}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
                {b.curriculumLink && (
                  <Link href="/learn#curriculum" style={{ color: "var(--coral)", fontWeight: 700, marginTop: "auto" }}>
                    See the curriculum →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band sec tint">
        <div className="wrap">
          <h2>Make it better together</h2>
          <p className="intro">
            The{" "}
            <Link href="/learn#curriculum" style={{ color: "var(--coral)", fontWeight: "700" }}>
              med club curriculum
            </Link>{" "}
            belongs to every partner club. Try lessons, share what worked, and improve them every year.
          </p>
          <div className="grid3">
            <div className="card">
              <span className="pill">Step 1</span>
              <h3>Try it</h3>
              <p>Run a lesson at your club and notice what people loved, what confused them and what took too long.</p>
            </div>
            <div className="card">
              <span className="pill">Step 2</span>
              <h3>Tell us</h3>
              <p>Send a quick note after each lesson: what worked, what to change and any new materials you made.</p>
            </div>
            <div className="card">
              <span className="pill">Step 3</span>
              <h3>Improve it</h3>
              <p>
                A curriculum team with one student from each partner club updates and adds lessons every summer.
                Contributors get credit by name and school.
              </p>
            </div>
          </div>
          <div className="cta">
            <a className="btn primary" href="#contact">
              Contribute a lesson
            </a>
          </div>
        </div>
      </section>

      <section className="band sec sunny">
        <div className="wrap">
          <h2>How to partner</h2>
          <ol className="steps">
            <li>
              <h3>Say hi</h3>
              <p>Send us your school, club name, faculty sponsor and a club contact.</p>
            </li>
            <li>
              <h3>Quick call</h3>
              <p>We&apos;ll chat about your club and what you&apos;d like to do together.</p>
            </li>
            <li>
              <h3>Start building</h3>
              <p>Get the curriculum, join shared events and start a project with other clubs.</p>
            </li>
          </ol>
          <div className="cta">
            <a className="btn primary" href="#contact">
              Become a partner club
            </a>
          </div>
        </div>
      </section>

      <section className="band sec">
        <div className="wrap">
          <h2>Partner clubs across the country</h2>
          <p className="intro">
            Med clubs in 10 states partner with ScrubUp. Each flag marks a state with at least one partner club.
          </p>
          <div className="mapwrap">
            <div dangerouslySetInnerHTML={{ __html: usMapSvg }} />
            <div>
              <p className="stat">10</p>
              <p>states with partner clubs</p>
              <ul className="plist">
                <li>
                  <i></i>Arkansas
                </li>
                <li>
                  <i></i>California
                </li>
                <li>
                  <i></i>Georgia
                </li>
                <li>
                  <i></i>Illinois
                </li>
                <li>
                  <i></i>Kansas
                </li>
                <li>
                  <i></i>Minnesota
                </li>
                <li>
                  <i></i>Missouri
                </li>
                <li>
                  <i></i>New York
                </li>
                <li>
                  <i></i>Oklahoma · founding state
                </li>
                <li>
                  <i></i>Texas
                </li>
              </ul>
            </div>
          </div>
          <p className="draft">
            Sample map: partner states shown for layout only. Replace them with real partners before launch.
          </p>
        </div>
      </section>

      <section className="band sec tint">
        <div className="wrap">
          <h2>Partner clubs</h2>
          <table className="stack">
            <thead>
              <tr>
                <th>Club</th>
                <th>School</th>
                <th>State</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Med Club</td>
                <td>Founding school</td>
                <td>OK</td>
                <td>Founding club</td>
              </tr>
            </tbody>
          </table>
          <p className="intro">
            No med club at your school? Start one! Ask us for the starter kit: a sample constitution, a first-meeting
            plan and the shared curriculum.
          </p>
        </div>
      </section>
    </div>
  );
}
