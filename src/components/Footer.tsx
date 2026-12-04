import Link from "next/link";
import { contactEmail } from "@/data/content";

export function Footer() {
  return (
    <footer className="band" id="contact">
      <div className="wrap">
        <div>
          <strong>ScrubUp</strong> · A student-led community for future doctors
        </div>
        <div className="flinks">
          <Link href="/about">About</Link>
          <a href="#contact">Contact</a>
        </div>
        <div>
          Email: <strong>{contactEmail}</strong>
        </div>
        <p className="note">Sample contact address; replace it with ScrubUp&apos;s real email before launch.</p>
      </div>
    </footer>
  );
}
