import type { Metadata } from "next";
import { Curriculum } from "@/components/Curriculum";
import { gradeByGrade, resources, startHere } from "@/data/content";

export const metadata: Metadata = { title: "Learn" };

export default function LearnPage() {
  return (
    <div className="view">
      <section className="band ptitle">
        <div className="wrap">
          <span className="k">Learn</span>
          <h1>The pre-med basics, minus the stress</h1>
          <p className="lead">
            Everything you wish someone had told you, in plain words. Plus free help when a class gets tough.
          </p>
        </div>
      </section>
      <section className="band sec">
        <div className="wrap">
          <h2>Start here</h2>
          <div className="grid3">
            {startHere.map(([tag, title, text]) => (
              <div className="card" key={title}>
                <span className="pill">{tag}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band sec tint" id="curriculum">
        <div className="wrap">
          <h2>Med club curriculum</h2>
          <p className="intro">
            A full school year of meetings in six units. Use it with your med club, with friends, or on your own. Follow
            it in order or pick the units you like.
          </p>
          <Curriculum />
          <h3 style={{ marginTop: "28px" }}>Every lesson comes with</h3>
          <div className="kit">
            <span>Slides</span>
            <span>Step-by-step leader guide</span>
            <span>Hands-on activity</span>
            <span>Materials list and cost</span>
            <span>Discussion questions</span>
            <span>Safety notes</span>
          </div>
          <p className="draft">Draft curriculum: lessons are being written and tested with partner clubs.</p>
        </div>
      </section>
      <section className="band sec" id="resources">
        <div className="wrap">
          <h2>Resources we love</h2>
          <p className="intro">
            Our favorite places to learn more, from serious programs to shows you can binge on a weekend.
          </p>
          <div className="res">
            {resources.map(([group, links]) => (
              <div key={group}>
                <h3>
                  <i></i>
                  {group}
                </h3>
                <ul>
                  {links.map(([name, url, text]) => (
                    <li key={url}>
                      <a href={url} target="_blank" rel="noopener">
                        <b>{name}</b>
                        <span>{text}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band sec sunny">
        <div className="wrap">
          <h2>Free peer tutoring</h2>
          <p className="intro">
            Stuck in bio or chem? Get help from a student who&apos;s already taken the class. Good at it? Help someone
            else.
          </p>
          <div className="grid2">
            <div className="card">
              <span className="pill">Need help</span>
              <h3>Get a tutor</h3>
              <p>Tell us your class, grade and what&apos;s confusing you. We&apos;ll match you with a student tutor.</p>
              <a className="btn primary" href="#contact">
                Request a tutor
              </a>
            </div>
            <div className="card">
              <span className="pill">Want to help</span>
              <h3>Be a tutor</h3>
              <p>Help a younger student and build your teaching and leadership skills at the same time.</p>
              <a className="btn line" href="#contact">
                Volunteer to tutor
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="band sec">
        <div className="wrap">
          <h2>What to do, grade by grade</h2>
          <p className="intro">You don&apos;t have to do it all at once. Start where you are.</p>
          <div className="grid3">
            {gradeByGrade.map(([title, grades, items]) => (
              <div className="stage" key={title}>
                <h3>{title}</h3>
                <p className="g">{grades}</p>
                <ul>
                  {items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
