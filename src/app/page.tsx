import Link from "next/link";

export default function HomePage() {
  return (
    <div className="view">
      <header className="hero band">
        <div className="wrap">
          <div>
            <h1>Future doctors, figuring it out together.</h1>
            <p className="lead">
              ScrubUp is a free, low-pressure community for middle and high school students who think they might want to
              go into medicine. Ask anything, share what you find, and learn from people a few steps ahead of you, from
              high schoolers to med students.
            </p>
            <div className="cta">
              <a className="btn sun" href="#contact">
                Join the community
              </a>
              <Link href="/learn" className="btn ghost">
                Look around
              </Link>
            </div>
          </div>
          <div className="art" aria-hidden="true">
            <svg viewBox="0 0 570 380">
              <circle cx="230" cy="215" r="160" fill="#3b78dd" />
              <circle cx="470" cy="300" r="100" fill="#3b78dd" />
              <circle cx="380" cy="80" r="26" fill="#ffc93c" />
              <circle cx="60" cy="300" r="14" fill="#ff6b4a" />
              {/* left student: teal scrubs */}
              <g>
                <path d="M70 380 C70 300 95 270 135 270 C175 270 200 300 200 380 Z" fill="#20a39e" />
                <path d="M115 272 L135 300 L155 272 Z" fill="#17807c" />
                <circle cx="135" cy="228" r="36" fill="#f2c7a5" />
                <path
                  d="M99 226 C98 196 118 186 135 186 C156 186 173 198 171 226 C162 212 140 206 120 210 C110 212 104 218 99 226 Z"
                  fill="#3b2a20"
                />
                <circle cx="123" cy="232" r="3.5" fill="#14213d" />
                <circle cx="147" cy="232" r="3.5" fill="#14213d" />
                <path
                  d="M126 246 Q135 254 144 246"
                  fill="none"
                  stroke="#14213d"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>
              {/* middle student: navy scrubs, stethoscope */}
              <g>
                <path d="M160 380 C160 285 190 250 235 250 C280 250 310 285 310 380 Z" fill="#2a3f7a" />
                <path d="M213 252 L235 284 L257 252 Z" fill="#1d2d5a" />
                <path
                  d="M210 262 C196 300 205 330 228 334 C250 338 262 316 258 300"
                  fill="none"
                  stroke="#c9d3e6"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <circle cx="258" cy="296" r="10" fill="#ffc93c" stroke="#c9d3e6" strokeWidth="4" />
                <circle cx="235" cy="203" r="40" fill="#8d5a3b" />
                <path
                  d="M195 200 C192 165 215 155 235 155 C260 155 280 170 275 205 C270 185 250 176 232 178 C214 180 202 188 195 200 Z"
                  fill="#1b1410"
                />
                <circle cx="221" cy="208" r="4" fill="#14213d" />
                <circle cx="249" cy="208" r="4" fill="#14213d" />
                <path
                  d="M224 224 Q235 234 246 224"
                  fill="none"
                  stroke="#14213d"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </g>
              {/* right student: pink scrubs */}
              <g>
                <path d="M280 380 C280 305 305 278 342 278 C379 278 404 305 404 380 Z" fill="#f2709c" />
                <path d="M324 280 L342 306 L360 280 Z" fill="#d4547f" />
                <circle cx="342" cy="238" r="34" fill="#f6d2b8" />
                <path
                  d="M306 246 C300 205 320 194 342 194 C366 194 382 208 378 246 C374 228 360 216 342 216 C324 216 312 228 306 246 Z"
                  fill="#c9762f"
                />
                <path d="M306 246 C302 270 310 284 318 290 L320 240 Z" fill="#c9762f" />
                <path d="M378 246 C382 270 374 284 366 290 L364 240 Z" fill="#c9762f" />
                <circle cx="331" cy="242" r="3.5" fill="#14213d" />
                <circle cx="353" cy="242" r="3.5" fill="#14213d" />
                <path
                  d="M334 256 Q342 263 350 256"
                  fill="none"
                  stroke="#14213d"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>
              {/* speech bubbles */}
              <g className="bub" style={{ transformOrigin: "98px 140px" }}>
                <rect x="6" y="100" width="184" height="50" rx="25" fill="#fff" />
                <path d="M110 148 L124 166 L128 146 Z" fill="#fff" />
                <text
                  x="98"
                  y="131"
                  textAnchor="middle"
                  fontFamily="Fredoka,sans-serif"
                  fontWeight="600"
                  fontSize="17"
                  fill="#14213d"
                >
                  Bio/chem tutoring!
                </text>
              </g>
              <g className="bub" style={{ transformOrigin: "235px 90px" }}>
                <rect x="160" y="40" width="150" height="50" rx="25" fill="#ffc93c" />
                <path d="M228 88 L236 112 L246 88 Z" fill="#ffc93c" />
                <text
                  x="235"
                  y="72"
                  textAnchor="middle"
                  fontFamily="Fredoka,sans-serif"
                  fontWeight="600"
                  fontSize="18"
                  fill="#14213d"
                >
                  Found a lab!
                </text>
              </g>
              <g className="bub" style={{ transformOrigin: "360px 160px" }}>
                <rect x="282" y="122" width="150" height="50" rx="25" fill="#ff6b4a" />
                <path d="M332 170 L336 190 L350 170 Z" fill="#ff6b4a" />
                <text
                  x="357"
                  y="154"
                  textAnchor="middle"
                  fontFamily="Fredoka,sans-serif"
                  fontWeight="600"
                  fontSize="17"
                  fill="#fff"
                >
                  Ask me anything
                </text>
              </g>
              {/* fourth student: younger, yellow hoodie, wondering about TV doctors */}
              <g>
                <path d="M424 380 C424 318 446 296 482 296 C518 296 540 318 540 380 Z" fill="#ffc93c" />
                <path
                  d="M462 298 C466 312 498 312 502 298"
                  fill="none"
                  stroke="#e0a91f"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path d="M470 330 L470 352 M494 330 L494 352" stroke="#e0a91f" strokeWidth="3" strokeLinecap="round" />
                <circle cx="482" cy="262" r="30" fill="#e8b48f" />
                <path
                  d="M452 258 C450 230 466 222 482 222 C500 222 514 232 512 258 C506 244 494 238 480 240 C466 242 456 248 452 258 Z"
                  fill="#14213d"
                />
                <circle cx="473" cy="260" r="3.2" fill="#14213d" />
                <circle cx="493" cy="260" r="3.2" fill="#14213d" />
                <circle cx="483" cy="276" r="4" fill="#14213d" />
              </g>
              <g className="bub" style={{ transformOrigin: "490px 190px" }}>
                <circle cx="478" cy="214" r="5" fill="#fff" />
                <circle cx="470" cy="200" r="7" fill="#fff" />
                <path
                  d="M440 150 C432 128 456 112 476 120 C486 100 520 100 530 118 C552 112 568 132 556 152 C566 166 552 186 534 182 C526 196 500 196 492 186 C476 196 452 188 452 174 C434 172 430 156 440 150 Z"
                  fill="#fff"
                />
                <text
                  x="497"
                  y="146"
                  textAnchor="middle"
                  fontFamily="Fredoka,sans-serif"
                  fontWeight="600"
                  fontSize="16"
                  fill="#14213d"
                >
                  Doctor&apos;s life
                </text>
                <text
                  x="497"
                  y="166"
                  textAnchor="middle"
                  fontFamily="Fredoka,sans-serif"
                  fontWeight="600"
                  fontSize="16"
                  fill="#2563c9"
                >
                  like on TV?
                </text>
              </g>
            </svg>
          </div>
        </div>
      </header>

      <section className="band" style={{ paddingBottom: "0" }}>
        <div className="wrap vid">
          <h2>Meet ScrubUp in under a minute</h2>
          <video
            controls
            playsInline
            preload="metadata"
            poster="intro-poster.jpg"
            aria-label="ScrubUp introduction video"
          >
            <source src="scrubup-intro.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>What you can do here</h2>
          <div className="tiles">
            <Link href="/learn">
              <b>Learn</b>
              <span>The pre-med basics, favorite resources and free peer tutoring.</span>
              <em>Learn →</em>
            </Link>
            <Link href="/do">
              <b>Do</b>
              <span>Find research, shadowing and volunteering, and share what you find.</span>
              <em>Do →</em>
            </Link>
            <Link href="/hear">
              <b>Hear</b>
              <span>Real stories from students, med students and doctors.</span>
              <em>Hear →</em>
            </Link>
            <Link href="/discuss">
              <b>Discuss</b>
              <span>Ask any question. Yes, even that one.</span>
              <em>Discuss →</em>
            </Link>
            <Link href="/partner">
              <b>Partner</b>
              <span>Bring your school&apos;s med club and build things together.</span>
              <em>Partner →</em>
            </Link>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>Why ScrubUp feels different</h2>
          <div className="grid4">
            <div className="card">
              <p className="big">Open</p>
              <p>No chapter, no dues, no tryouts. If you&apos;re curious about medicine, you&apos;re in.</p>
            </div>
            <div className="card">
              <p className="big">Relaxed</p>
              <p>No competitions and no dress code. Just curiosity, questions and good people.</p>
            </div>
            <div className="card">
              <p className="big">Connected</p>
              <p>
                Middle schoolers, high schoolers, college pre-meds, med students and doctors, all in the same
                conversation.
              </p>
            </div>
            <div className="card">
              <p className="big">Supportive</p>
              <p>Learn from people a few steps ahead, then help the ones behind you.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
