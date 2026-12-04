// Site content. Edit the text here; the pages read from these lists.

import type { AvatarLook } from "@/components/Avatar";

/* ---------- Learn ---------- */

export const startHere: [tag: string, title: string, text: string][] = [
  ["Basics", "What does pre-med even mean?", "It's not a major. It's the classes and experiences that get you ready for medical school. Here's how MD, DO and BS/MD programs work."],
  ["Classes", "Which classes to take", "Biology, chemistry, physics and math are the core. Add honors or AP when you're ready, plus anatomy and stats if your school has them."],
  ["Careers", "Doctor isn't the only option", "Physician assistant, nurse practitioner, pharmacist, researcher: what each one does all day and how long the training takes."],
  ["Summer", "Summer programs and camps", "How to find medical camps and summer programs, and how to tell if one is actually worth the money."],
  ["For fun", "Books, shows and videos", "Our favorite picks for seeing how doctors think and what medicine is really like. See Resources below."],
  ["Planning", "Plan without burning out", "A simple planner for classes, activities and summers, so you build your path and still have a life."],
];

export const resources: [group: string, links: [name: string, url: string, text: string][]][] = [
  ["Organizations and programs", [
    ["HOSA – Future Health Professionals", "https://hosa.org", "Student organization with health career competitions and conferences"],
    ["AAMC for students", "https://students-residents.aamc.org", "The official guide to applying to medical school"],
    ["Explore Health Careers", "https://explorehealthcareers.org", "Compare dozens of health careers and their training"],
    ["Club Scrubs (OU, Oklahoma)", "https://medicine.ouhsc.edu/alumni-outreach/office-of-access-and-community-engagement/high-school-students/club-scrubs-okc", "Free hands-on health careers club for high schoolers"],
  ]],
  ["Shows and K-dramas", [
    ["Hospital Playlist", "https://en.wikipedia.org/wiki/Hospital_Playlist", "K-drama: five doctor friends, their patients and their band"],
    ["Dr. Romantic", "https://en.wikipedia.org/wiki/Dr._Romantic", "K-drama: a genius surgeon at a small-town hospital"],
    ["Good Doctor (Korean)", "https://en.wikipedia.org/wiki/Good_Doctor_(South_Korean_TV_series)", "K-drama about a young surgeon with autism"],
    ["The Good Doctor", "https://en.wikipedia.org/wiki/The_Good_Doctor_(American_TV_series)", "The US remake of the Korean drama"],
    ["Grey's Anatomy", "https://en.wikipedia.org/wiki/Grey%27s_Anatomy", "Surgical residents learning on the job"],
  ]],
  ["Books", [
    ["When Breath Becomes Air", "https://en.wikipedia.org/wiki/When_Breath_Becomes_Air", "A young neurosurgeon's memoir"],
    ["Being Mortal", "https://en.wikipedia.org/wiki/Being_Mortal", "Atul Gawande on medicine and what matters at the end of life"],
    ["Complications", "https://en.wikipedia.org/wiki/Complications_(book)", "Atul Gawande on how surgeons learn and make mistakes"],
    ["The Emperor of All Maladies", "https://en.wikipedia.org/wiki/The_Emperor_of_All_Maladies", "The story of cancer and the people who fought it"],
  ]],
  ["Free learning", [
    ["Khan Academy: Biology", "https://www.khanacademy.org/science/biology", "Free lessons to get ahead in bio"],
    ["Khan Academy: Chemistry", "https://www.khanacademy.org/science/chemistry", "Free lessons and practice for chem"],
    ["Crash Course", "https://www.youtube.com/@crashcourse", "Quick, fun videos; try the Anatomy and Physiology series"],
  ]],
];

export const gradeByGrade: [title: string, grades: string, items: string[]][] = [
  ["Explore", "Middle school", ["Take every science class you can", "Read about different health careers", "Try a summer science or health camp", "Join a STEM club"]],
  ["Experience", "Grades 9–10", ["Take biology and chemistry", "Start volunteering in your community", "Join or start a med club", "Ask around about shadowing"]],
  ["Go deeper", "Grades 11–12", ["Take advanced science classes", "Look for a research project or program", "Shadow doctors in different specialties", "Lead something and help younger students"]],
];

export const units: [title: string, goal: string, meetings: [name: string, text: string][]][] = [
  ["Foundations of medicine", "Discover the many careers in health care and what the path to becoming a doctor looks like.", [
    ["Map of health careers", "Card-sort game matching 20 health careers to what they do day to day"],
    ["The road to med school", "Timeline activity: pre-med classes, the MCAT, MD vs. DO, residency"],
    ["Medical ethics", "Small-group debates on real-world ethics cases"],
    ["Reading health news", "Fact-check a health headline against the original study"],
  ]],
  ["The human body", "Learn how major body systems work through hands-on measurements.", [
    ["Heart and circulation", "Take pulses and listen to heartbeats before and after exercise"],
    ["Lungs and breathing", "Measure lung capacity with a simple balloon model"],
    ["Brain and nerves", "Test reflexes and reaction time, then compare results"],
    ["Bones and muscles", "Read sample X-rays and build a model joint"],
  ]],
  ["Clinical skills", "Practice basic skills every health professional uses, with trained instructors.", [
    ["CPR and AED", "Hands-only CPR practice; invite a certified instructor"],
    ["Vital signs", "Measure blood pressure, pulse, temperature and breathing rate"],
    ["First aid and bleeding control", "Wound care and tourniquet practice on training kits"],
    ["Suturing basics", "Practice simple stitches on suture pads"],
  ]],
  ["Diagnosis and cases", "Think like a doctor: gather clues, test ideas and reach a diagnosis.", [
    ["Mystery patient", "Teams solve a case from history, exam findings and lab results"],
    ["Lab tests explained", "What blood tests measure and how to read normal ranges"],
    ["Medical imaging", "Compare X-ray, CT, MRI and ultrasound and when each is used"],
    ["Outbreak simulation", "Track a pretend disease spreading through the room"],
  ]],
  ["Research and public health", "See how medical knowledge is made and how health is studied across communities.", [
    ["How research works", "From question to experiment to published paper"],
    ["Reading a science paper", "Break down a short paper's abstract, methods and results"],
    ["Public health data", "Explore a real public dataset and find one trend"],
    ["Your community's health", "Pick a local health need for a service project"],
  ]],
  ["Service and leadership", "Turn what you've learned into something that helps your school and community.", [
    ["Plan a health event", "Organize a health fair, blood drive or CPR day"],
    ["Teach younger students", "Lead a body-systems activity at a middle or elementary school"],
    ["Hear from a pro", "Host a doctor, nurse or med student for Q&A"],
    ["Year-end showcase", "Share projects and reflections, and plan next year with new officers"],
  ]],
];

/* ---------- Do ---------- */

export const experiences: [name: string, where: string[], tips: string[]][] = [
  ["Research",
    ["Email professors and labs at nearby universities and hospitals with a short, specific note", "Apply to summer research programs", "No lab yet? Start with free public health data"],
    ["Read one of the lab's recent papers before you email", "Ask what a high schooler could help with", "Keep a log of what you did and learned"]],
  ["Shadowing",
    ["Ask your own doctor or dentist", "Ask family friends who work in health care", "Contact local clinics and hospital education offices"],
    ["Dress nicely and show up early", "Always respect patient privacy", "Write a few notes after each day"]],
  ["Volunteering",
    ["Hospital teen volunteer programs", "Nursing homes and hospice centers", "Free clinics, blood drives and health fairs"],
    ["Apply early, since spots fill up", "Stick with it for months, not weeks", "Notice what patients need, not just your tasks"]],
];

/* ---------- Hear ---------- */

export const storyStages: [key: string, label: string][] = [
  ["hs", "High school"],
  ["college", "College pre-med"],
  ["med", "Med school"],
  ["doc", "Doctors"],
];

export const tvShows: [show: string, kind: string, questions: string[]][] = [
  ["Hospital Playlist", "K-drama", ["Do doctors really have time for friends, hobbies and a band?", "How realistic are the long shifts and hospital hierarchy?"]],
  ["Dr. Romantic", "K-drama", ["Can one surgeon really handle every kind of case?", "What's it really like at a small hospital?"]],
  ["Grey's Anatomy", "US drama", ["Do new surgical residents really operate on day one?", "How long are real residency shifts?"]],
  ["The Good Doctor", "US drama", ["How are doctors with different abilities supported in training?", "How do surgeons really decide on a treatment?"]],
];

/* ---------- Partner ---------- */

export const partnerBenefits: { title: string; text: string; curriculumLink?: boolean }[] = [
  { title: "Shared curriculum", text: "A full year of meeting plans, so you never wonder what to do next week.", curriculumLink: true },
  { title: "Shared speakers", text: "Online sessions with doctors and med students that every club can join." },
  { title: "Events together", text: "Co-host health fairs, CPR days, case challenges and meetups." },
  { title: "Projects together", text: "Team up with clubs from other schools on community health projects." },
];

/* ---------- About ---------- */

export type BoardMember = {
  name: string;
  role?: string;
  school?: string;
  state?: string;
  bio?: string;
  interests?: string;
  fav?: string;
  look: AvatarLook;
};

// Sample board: replace with the real board before launch.
export const board: BoardMember[] = [
  { name: "John", role: "Vice President", school: "Highland High School", state: "OK", look: { bg: "#9dbcff", sc: "#20a39e", sk: "#e8b48f", hair: "short", hc: "#3b2a20" } },
  { name: "Jane", role: "Curriculum Director", school: "Main High School", state: "TX", look: { bg: "#ff9a80", sc: "#2a3f7a", sk: "#f6d2b8", hair: "long", hc: "#c9762f" } },
  { name: "David", role: "Partnerships Director", school: "Grammar School", state: "CA", look: { bg: "#ffc93c", sc: "#f2709c", sk: "#8d5a3b", hair: "curly", hc: "#1b1410" } },
  { name: "Michelle", school: "Science and Stem Academy", state: "NY", look: { bg: "#4a86e8", sc: "#2a3f7a", sk: "#f2c7a5", hair: "bun", hc: "#1b1410" } },
];

export type RoadStop = {
  kind: "past" | "now" | "next" | "goal";
  title: string;
  summary: string;
  /** Full story as paragraphs. Leave empty until it's written. */
  story?: string[];
};

// The founder's road on the About page.
export const founderRoad: RoadStop[] = [
  { kind: "past", title: "Classes", summary: "Took biology and chemistry at the hardest level my school offered." },
  { kind: "past", title: "Research", summary: "Joined a medical research project and saw how a question turns into real findings." },
  { kind: "past", title: "Shadowing", summary: "Shadowed doctors to see what their days are really like." },
  { kind: "past", title: "Volunteering", summary: "Volunteered at a hospital and learned that caring for patients starts with small things." },
  { kind: "past", title: "Med Club", summary: "Started my school's Med Club so we could learn together." },
  { kind: "now", title: "ScrubUp", summary: "Started ScrubUp to share the map with every student who has the same dream." },
  { kind: "next", title: "College pre-med", summary: "Next up: pre-med classes, more research and more time with patients." },
  { kind: "next", title: "Medical school", summary: "Four years of learning to care for patients." },
  { kind: "next", title: "Residency", summary: "Training in a specialty alongside experienced doctors." },
  { kind: "goal", title: "Physician", summary: "The destination: becoming a doctor." },
];

/* ---------- Discuss ---------- */

export const forumTopics: [key: string, label: string][] = [
  ["general", "Just chatting"],
  ["learn", "Classes and studying"],
  ["do", "Research, shadowing, volunteering"],
  ["hear", "Ask a med student"],
  ["clubs", "Club leaders' corner"],
];

/* ---------- Contact ---------- */

// Sample address: replace with ScrubUp's real email before launch.
export const contactEmail = "hello@scrubup.org";
