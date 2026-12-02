const { jsPDF } = require("jspdf");
const fs = require("fs");
const path = require("path");

function createCityUhkStarterKitPdf() {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const primary = [15, 23, 42]; // Slate / Dark Navy
  const brandBlue = [29, 78, 216]; // Royal Blue
  const accentGold = [212, 175, 55]; // Gold
  const textDark = [30, 41, 59];
  const textMuted = [100, 116, 139];
  const borderLight = [226, 232, 240];
  const bgLight = [248, 250, 252];
  const TOTAL_PAGES = 5;

  function addHeaderFooter(pageNum, title) {
    // Top Bar
    doc.setFillColor(primary[0], primary[1], primary[2]);
    doc.rect(0, 0, 210, 14, "F");

    doc.setFillColor(accentGold[0], accentGold[1], accentGold[2]);
    doc.rect(0, 14, 210, 1.2, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text("MBA WIZARDS | CITYUHK MBA APPLICANT STARTER KIT (2027 ENTRY)", 14, 9.5);

    doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
    doc.text(`Page ${pageNum} of ${TOTAL_PAGES}`, 196, 9.5, { align: "right" });

    // Bottom Bar
    doc.setFillColor(248, 250, 252);
    doc.rect(0, 285, 210, 12, "F");

    doc.setFillColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(0, 285, 210, 0.5, "F");

    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.text("MBA Wizards x CityUHK Awareness Series | Verified Dec 2, 2026 | mbawizards.co.in", 14, 292);
    doc.text("P11 Master of Business Administration — 2027 Entry", 196, 292, { align: "right" });

    // Section banner inside page
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(title, 14, 23);

    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.setLineWidth(0.4);
    doc.line(14, 25, 196, 25);
  }

  // ==========================================
  // PAGE 1: CITYUHK MBA SNAPSHOT & ELIGIBILITY SELF-CHECK
  // ==========================================
  addHeaderFooter(1, "1. CityUHK MBA Snapshot & Eligibility Self-Check");

  // Hero Card
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.roundedRect(14, 28, 182, 34, 2.5, 2.5, "F");

  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("CityUHK MBA Applicant Starter Kit (2027 Entry)", 20, 38);

  doc.setTextColor(241, 245, 249);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(
    "Your complete operational toolkit: Eligibility self-check, document checklist, week-by-week\napplication timeline, budget worksheet, scholarship guide, and interview prep.",
    20,
    45
  );

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.text("CODE: P11 | WINDOW: 15 Sept 2026 – 30 Dec 2026 (Rolling) | CREDITS: Min 40 | TARGET: ~80", 20, 57);

  // Programme At a Glance
  let y = 68;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Official Programme Structure (2027 Entry)", 14, y);

  y += 5;
  const overview = [
    ["Study Schedules", "Full-time (Weekday) | Full-time (Weekend) | Part-time (GBA & HK professionals)"],
    ["Normal / Max Period", "1 yr FT (Max 2.5 yrs) | 2 yrs PT/Combined (Max 5 yrs)"],
    ["40-Credit Breakdown", "20 Credits Core + Min 6 Credits Electives + Remaining Credits Global Immersive Trips"],
    ["STEM & AI Focus", "Includes AI in Business, Business Analytics, FinTech & Crypto, Hands-on AI Project"],
    ["2026+ Concentration Rule", "No formal MBA concentrations or dual-degree options from 2026 intake onwards"],
  ];

  overview.forEach(([k, v], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 10, "FD");
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.text(k, 17, y + 6.4);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.text(v, 58, y + 6.4);
    y += 10;
  });

  // Eligibility Self-Check
  y += 8;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Eligibility Self-Check (Tick Each Requirement You Meet)", 14, y);

  y += 5;
  const eligChecks = [
    "[  ] Recognised Bachelor's Degree: Hold an undergraduate degree from a recognised university (or equivalent).",
    "[  ] Work Experience Benchmark: Preferably 2+ years of full-time post-graduate experience as of Sept 2027.",
    "[  ] GMAT / GRE Status:\n     - >2 years work experience at application -> GMAT/GRE NOT required.\n     - <2 years work experience -> Conditional offer possible upon submitting satisfactory GMAT/GRE score.",
    "[  ] English Proficiency (if degree was NOT taught in English — valid for 2 years):\n     - IELTS Overall 6.0*  |  TOEFL 79 (pre-21 Jan 2026) or 4 (new scale from 21 Jan 2026)*  |  CET-6 (450)\n     *Note: IELTS 6.0 or TOEFL 4 applicants must also pass an English interview with the academic unit.",
    "[  ] Shortlist Interview Readiness: Prepared for face-to-face or online admissions interview.",
  ];

  eligChecks.forEach((chk) => {
    const lines = chk.split("\n").length;
    const boxH = lines * 4.8 + 6;
    doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.roundedRect(14, y, 182, boxH, 1.5, 1.5, "FD");
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.text(chk, 18, y + 5.5);
    y += boxH + 3;
  });

  // ==========================================
  // PAGE 2: DOCUMENT CHECKLIST & APPLICATION TIMELINE
  // ==========================================
  doc.addPage();
  addHeaderFooter(2, "2. Document Checklist & Week-by-Week Timeline");

  y = 30;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Master Document Checklist (Prepare Before Opening the Portal)", 14, y);

  y += 5;
  const docs = [
    ["[  ] Academic Transcripts & Degree Cert", "Official university transcripts & bachelor's graduation certificate (certified translations if needed)."],
    ["[  ] Professional CV / Resume", "1–2 pages highlighting quantified achievements, leadership, & >2 yrs post-grad work timeline."],
    ["[  ] English Test Scorecard", "IELTS (6.0+), TOEFL (79 / 4+), or CET-6 (450+). Note: MyBest Score & IELTS Indicator NOT accepted."],
    ["[  ] GMAT / GRE Score (if applicable)", "Required if <2 yrs experience, or optional strength booster for MBA Elite Scholarship."],
    ["[  ] Career-Goals Statement", "Clear, authentic narrative connecting past roles -> CityUHK MBA -> post-MBA APAC goals."],
    ["[  ] Passport / ID & Visa Docs", "Valid passport copy and financial proof readiness for non-local student visa processing."],
  ];

  docs.forEach(([d, desc], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 11, "FD");
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.text(d, 17, y + 6.8);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.text(desc, 74, y + 6.8);
    y += 11;
  });

  // Week-by-Week Timeline
  y += 8;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Week-by-Week Execution Timeline (Rolling Window: Ends 30 Dec 2026)", 14, y);

  y += 5;
  const weeks = [
    ["Week 1: Audit & Mode Lock", "Choose Weekday FT (IANG-friendly) vs Weekend/PT. Book CityUHK 1-on-1 call or MBA Wizard review."],
    ["Week 2: Docs & English Check", "Collect official transcripts, verify IELTS/TOEFL validity (<2 yrs), update quantified CV."],
    ["Week 3: Narrative & GMAT Plan", "Draft career-goals narrative. If <2 yrs experience, lock GMAT/GRE prep schedule immediately."],
    ["Week 4: Portal Submission", "Submit complete online application early (rolling basis fills ~80 seats quickly!)."],
    ["Weeks 5–7: Interview Prep", "Practice face-to-face / online interview answers & English unit assessment (if IELTS 6.0/TOEFL 4)."],
    ["Post-Offer: Visa & Housing", "Accept offer, secure entrance scholarship confirmation, initiate HK student visa & Kowloon housing."],
  ];

  weeks.forEach(([wk, act], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 239 : 248, idx % 2 === 0 ? 246 : 250, idx % 2 === 0 ? 255 : 252);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 12, "FD");
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.text(wk, 17, y + 7.2);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.6);
    doc.text(act, 62, y + 7.2);
    y += 12;
  });

  y += 6;
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(253, 230, 138);
  doc.roundedRect(14, y, 182, 22, 1.5, 1.5, "FD");
  doc.setTextColor(180, 83, 9);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.2);
  doc.text("ROLLING ADMISSIONS WARNING FOR NON-LOCAL APPLICANTS:", 18, y + 7);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.6);
  doc.text(
    "The 2027 entry window runs 15 September 2026 to 30 December 2026 on a rolling basis (~80 seats).\nApplying early ensures seat availability AND provides sufficient runway for Hong Kong student visa approval.",
    18,
    y + 13
  );

  // ==========================================
  // PAGE 3: BUDGET WORKSHEET & SCHOLARSHIP GUIDE
  // ==========================================
  doc.addPage();
  addHeaderFooter(3, "3. Total Budget Worksheet & Scholarship Nomination Guide");

  y = 30;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("CityUHK MBA Budget Worksheet (2026 Reference Figures — Verify 2027/28)", 14, y);

  y += 5;
  doc.setFillColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.rect(14, y, 182, 8.5, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.8);
  doc.text("Budget Item", 17, y + 5.8);
  doc.text("Official / Planning Benchmark", 70, y + 5.8);
  doc.text("Your Estimate (HKD)", 155, y + 5.8);

  y += 8.5;
  const budgetItems = [
    ["1. Total Programme Fees", "HKD 540,000 (Non-local) | HKD 492,000 (Local) [2026 ref]", "____________________"],
    ["2. Global Immersive Trip Fees", "Additional programme fee + airfare & lodging outside HK", "____________________"],
    ["3. Graduation Fee", "HKD 400 (University standard fee)", "____________________"],
    ["4. Housing (12–18 Months)", "University hall vs Kowloon Tong / HK flat rental", "____________________"],
    ["5. Food, MTR Transit & Personal", "Monthly living expenses x study duration (12–18m)", "____________________"],
    ["6. Student Visa, Flights & Health", "Visa fee, round-trip flights, mandatory insurance", "____________________"],
    ["7. LESS: Entrance Scholarships", "MBA Elite Scholarship / Diversity Contribution Scholarship", "( - ) ________________"],
    ["NET ESTIMATED INVESTMENT", "Sum of Items 1–6 minus Item 7", "____________________"],
  ];

  budgetItems.forEach((b, idx) => {
    const isTotal = idx === 7;
    doc.setFillColor(isTotal ? 238 : idx % 2 === 0 ? 248 : 255, isTotal ? 242 : idx % 2 === 0 ? 250 : 255, isTotal ? 255 : idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 10.5, "FD");
    doc.setTextColor(isTotal ? brandBlue[0] : primary[0], isTotal ? brandBlue[1] : primary[1], isTotal ? brandBlue[2] : primary[2]);
    doc.setFont("helvetica", isTotal ? "bold" : "normal");
    doc.setFontSize(7.6);
    doc.text(b[0], 17, y + 6.6);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.text(b[1], 70, y + 6.6);
    doc.text(b[2], 155, y + 6.6);
    y += 10.5;
  });

  // Scholarships
  y += 8;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Entrance Scholarships (By Nomination — No Separate Form)", 14, y);

  y += 5;
  const scholarships = [
    {
      name: "1. MBA Elite Scholarship",
      criteria: "Awarded for significant work experience, outstanding academic or professional achievement, demonstrated leadership, OR a high GMAT score paired with a strong admissions interview.",
    },
    {
      name: "2. MBA Diversity Contribution Scholarship",
      criteria: "Targets outstanding international applicants or candidates bringing substantial overseas work/study experience outside Hong Kong and Chinese Mainland.",
    },
    {
      name: "Key Rule: Non-Mutually Exclusive",
      criteria: "No separate scholarship application is required — all admitted candidates are evaluated automatically by nomination, and scholarships are not mutually exclusive.",
    },
  ];

  scholarships.forEach((s) => {
    doc.setFillColor(240, 253, 244);
    doc.setDrawColor(187, 247, 208);
    doc.roundedRect(14, y, 182, 20, 1.5, 1.5, "FD");
    doc.setTextColor(16, 185, 129);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text(s.name, 18, y + 6);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.6);
    doc.text(doc.splitTextToSize(s.criteria, 172), 18, y + 11.5);
    y += 23;
  });

  // ==========================================
  // PAGE 4: CURRICULUM, IMMERSION & INTERVIEW QUESTIONS
  // ==========================================
  doc.addPage();
  addHeaderFooter(4, "4. Curriculum Snapshot & Common Interview Questions");

  y = 30;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Top 8 CityUHK MBA Interview Questions to Prepare", 14, y);

  y += 5;
  const questions = [
    "1. Walk me through your career progression and key quantified achievements over the past 2+ years.",
    "2. Why an MBA right now, and why specifically CityUHK in Hong Kong over Singapore or Western schools?",
    "3. Which CityUHK STEM/AI or analytics electives (e.g., AI in Business, FinTech) align with your post-MBA role?",
    "4. Tell us about a time you collaborated across diverse functions (finance, tech, marketing) to solve a business problem.",
    "5. How will you contribute to a diverse cohort of ~80 peers and leverage the 4,000+ alumni network?",
    "6. Which Global Immersive Experience destination (e.g., UC Berkeley, Cambridge, Peking Univ, HKEX) excites you most?",
    "7. What is your short-term post-MBA target role and industry in Hong Kong / Greater Bay Area / APAC?",
    "8. What is a significant professional setback you navigated, and what leadership lesson did you extract?",
  ];

  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 92, 2, 2, "FD");
  let qy = y + 8;
  questions.forEach((q) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.text(doc.splitTextToSize(q, 174), 18, qy);
    qy += 10.8;
  });

  // Dual Degree & Network Highlight
  y += 98;
  doc.setFillColor(238, 242, 255);
  doc.setDrawColor(199, 210, 254);
  doc.roundedRect(14, y, 182, 42, 2, 2, "FD");
  doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("Notable CityUHK Highlights to Reference in Your Essays & Interview", 18, y + 8);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.text("• STEM-Enriched Core & Electives: AI in Business, Analytics, FinTech, Digital Marketing & Operations.", 18, y + 15);
  doc.text("• Global Immersive Trips: Partner institutions include UC Berkeley, Cambridge, IESE, Imperial, Peking Univ.", 18, y + 21);
  doc.text("• Industry Workshops & Network: Past workshops with BYD, Morgan Stanley, HKEX; 4,000+ alumni since 1991.", 18, y + 27);
  doc.text("• Cambridge Pathway & Recognition: CityUHK–Cambridge Master of Finance Scholarship; #27 QS Intl Trade 2027.", 18, y + 33);

  // ==========================================
  // PAGE 5: OFFICIAL SOURCES & MBA WIZARD PROFILE REVIEW
  // ==========================================
  doc.addPage();
  addHeaderFooter(5, "5. Official Sources & Free MBA Wizard Profile Review");

  y = 30;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Official CityUHK Verification Links (Last Verified: 2 Dec 2026)", 14, y);

  y += 5;
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 34, 1.5, 1.5, "FD");
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.6);
  doc.text("• P11 MBA Admissions (2027 Entry): cityu.edu.hk/pg/programme/program-list/2027/college-of-business/college-of-business/p11", 18, y + 8);
  doc.text("• CityUHK MBA Programme Website: mba.cb.cityu.edu.hk/", 18, y + 16);
  doc.text("• 2026-Intake Fee Statement: cb.cityu.edu.hk/programmes/programme-finder/details?code=P11", 18, y + 24);

  // Mentorship CTA Card
  y = 78;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.roundedRect(14, y, 182, 162, 2.5, 2.5, "F");

  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Book a Free 20-Minute Profile Review with MBA Wizard", 20, y + 12);

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  const ctaText =
    "Not sure whether the Full-time Weekday, Weekend, or Part-time mode fits your career stage — or whether you should submit a GMAT/GRE score to boost your MBA Elite Scholarship odds? Speak with an MBA Wizard advisor today.";
  doc.text(doc.splitTextToSize(ctaText, 170), 20, y + 20);

  const pillars = [
    { title: "Study Mode & Eligibility Audit", desc: "Verify your 2+ year experience timeline, English test readiness, and GMAT/GRE strategy." },
    { title: "MBA Elite & Diversity Scholarship Prep", desc: "Position your leadership achievements and high test scores for entrance scholarship nomination." },
    { title: "GMAT Focus & GRE Coaching", desc: "Targeted score-boosting cohorts with IIT & IIM alumni mentors if you have <2 yrs experience." },
    { title: "Mock Interviews & Career Narrative", desc: "Craft a crisp Hong Kong & Greater China career vision and practice 1-on-1 mock interviews." },
  ];

  let py = y + 38;
  pillars.forEach((p) => {
    doc.setFillColor(30, 41, 59);
    doc.roundedRect(20, py, 170, 16, 1.5, 1.5, "F");

    doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text(p.title, 24, py + 6);

    doc.setTextColor(226, 232, 240);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.text(p.desc, 24, py + 11.5);
    py += 19;
  });

  doc.setDrawColor(51, 65, 85);
  doc.line(20, py + 4, 190, py + 4);

  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("Connect with MBA Wizard Today:", 20, py + 11);

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("• Website: https://www.mbawizards.co.in", 20, py + 18);
  doc.text("• Call / WhatsApp: +91 98115 66490", 20, py + 24);
  doc.text("• Centres: Delhi NCR (Gurgaon, Noida, Delhi) & Live Online Worldwide", 20, py + 30);

  // Output paths
  const outputDir = path.join(__dirname, "../public/lead-magnets");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const p1Path = path.join(outputDir, "cityuhk-mba-introduction-prospective-applicants-guide.pdf");
  const p2Path = path.join(outputDir, "cityuhk-mba-introduction-prospective-applicants.pdf");

  const pdfData = doc.output();
  fs.writeFileSync(p1Path, Buffer.from(pdfData, "binary"));
  fs.writeFileSync(p2Path, Buffer.from(pdfData, "binary"));

  console.log("Generated CityUHK MBA Starter Kit PDFs successfully:");
  console.log(" - " + p1Path);
  console.log(" - " + p2Path);
}

createCityUhkStarterKitPdf();
