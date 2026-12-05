const { jsPDF } = require("jspdf");
const fs = require("fs");
const path = require("path");

function createCityUhkProgrammeFactSheetPdf() {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const primary = [15, 23, 42];
  const brandBlue = [29, 78, 216];
  const accentGold = [212, 175, 55];
  const textDark = [30, 41, 59];
  const textMuted = [100, 116, 139];
  const borderLight = [203, 213, 225];
  const bgLight = [248, 250, 252];
  const TOTAL_PAGES = 6;

  function addHeaderFooter(pageNum, title) {
    doc.setFillColor(primary[0], primary[1], primary[2]);
    doc.rect(0, 0, 210, 14, "F");

    doc.setFillColor(accentGold[0], accentGold[1], accentGold[2]);
    doc.rect(0, 14, 210, 1.2, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text("MBA WIZARD | CITYUHK MBA FACT SHEET & APPLICANT CHECKLIST", 14, 9.5);

    doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
    doc.text(`Page ${pageNum} of ${TOTAL_PAGES}`, 196, 9.5, { align: "right" });

    doc.setFillColor(248, 250, 252);
    doc.rect(0, 285, 210, 12, "F");
    doc.setFillColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(0, 285, 210, 0.5, "F");

    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.text("MBA Wizard | Reference: Official CityUHK MBA Pages (2026 & 2027 Intakes)", 14, 292);
    doc.text("Verify live details on mba.cb.cityu.edu.hk", 196, 292, { align: "right" });

    if (title) {
      doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text(title, 14, 23);

      doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
      doc.setLineWidth(0.4);
      doc.line(14, 25, 196, 25);
    }
  }

  // ==========================================
  // PAGE 1: COVER
  // ==========================================
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.rect(0, 0, 210, 297, "F");

  doc.setFillColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.rect(0, 0, 210, 4, "F");

  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("MBA WIZARD  |  CITYUHK MBA REFERENCE", 22, 34);

  doc.setDrawColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setLineWidth(0.8);
  doc.line(22, 38, 78, 38);

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.text(doc.splitTextToSize("CityUHK MBA: Programme Fact Sheet & Applicant Checklist", 166), 22, 74);

  doc.setFillColor(30, 41, 59);
  doc.roundedRect(22, 118, 166, 38, 2.5, 2.5, "F");
  doc.setTextColor(241, 245, 249);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Intake year: ____________     |     Last verified: December 2026", 30, 132);
  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.text("Source: Official CityUHK MBA pages (cityu.edu.hk, cb.cityu.edu.hk, mba.cb.cityu.edu.hk)", 30, 144);

  doc.setTextColor(203, 213, 225);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("FACT SHEET CONTENTS:", 22, 180);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const toc = [
    "• Page 2: Programme Snapshot (Code P11, Modes, Credits, Alumni)",
    "• Page 3: Curriculum, Experiential Learning & STEM Themes",
    "• Page 4: Entry Requirements, English Proficiency & Documents",
    "• Page 5: Fees, Scholarships, CEF & Budget Worksheet",
    "• Page 6: Applicant Checklist & Next Steps",
  ];
  let ty = 190;
  toc.forEach((line) => {
    doc.text(line, 24, ty);
    ty += 8.5;
  });

  doc.setDrawColor(51, 65, 85);
  doc.line(22, 268, 188, 268);
  doc.setTextColor(148, 163, 184);
  doc.setFontSize(8);
  doc.text("Every figure carries its intake year and official source. Unconfirmed items are marked 'Confirm with admissions.'", 22, 277);

  // ==========================================
  // PAGE 2: PROGRAMME SNAPSHOT (TABLE)
  // ==========================================
  doc.addPage();
  addHeaderFooter(2, "Programme Snapshot (Official CityUHK Pages)");

  let y = 32;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.rect(14, y, 182, 9.5, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.2);
  doc.text("Item", 17, y + 6.3);
  doc.text("Official Detail & Source Note", 66, y + 6.3);

  y += 9.5;
  const snapshotRows = [
    ["Programme / Code", "Master of Business Administration (MBA), Admission Code P11 (College of Business)"],
    ["Study Schedules", "Full-time (Weekday Mode), Full-time (Weekend Mode: 12–18m), Part-time (24m)"],
    ["Credits Required", "40 credits (General MBA — per 2026/27 & 2027 official pages)"],
    ["Intake Target", "110 (as listed on the CityUHK programme finder)"],
    ["Funding Mode", "Non-government-funded"],
    ["Concentrations / Dual Degree", "Not offered from the 2026 intake (per official 2026 programme page)"],
    ["Alumni Community", "Over 3,000 alumni since 1991 (as stated on the 2027 programme page)"],
    ["Programme Leader", "Prof SUN Zhankun (listed on programme finder — reconfirm on live page)"],
    ["Class Profile", "Confirm with admissions (official pages prefer 2+ yrs full-time post-grad experience)"],
    ["Curriculum Policy", "Curriculum and course offerings subject to change at the University's discretion"],
  ];

  snapshotRows.forEach(([k, v], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 50, 14, "FD");
    doc.rect(64, y, 132, 14, "FD");

    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.text(doc.splitTextToSize(k, 46), 16, y + 6.5);

    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.text(doc.splitTextToSize(v, 126), 67, y + 6.5);
    y += 14;
  });

  // ==========================================
  // PAGE 3: CURRICULUM AND LEARNING FORMAT
  // ==========================================
  doc.addPage();
  addHeaderFooter(3, "Curriculum Structure & Learning Format");

  y = 32;
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 42, 2, 2, "FD");
  doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("Credit Architecture & Delivery Format", 18, y + 8);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("• Core Block: 20 credit units (per 2026/27 catalogue) + experiential learning + electives = 40 credits.", 18, y + 16);
  doc.text("• Three Semesters/Year: Weekend Mode aims at HK & Greater Bay Area working professionals.", 18, y + 23);
  doc.text("• Case-Based Focus: Case studies from China, U.S., Singapore, HK (finance, industrials, media, energy).", 18, y + 30);
  doc.text("• STEM-Enriched Content: AI, machine learning, FinTech, digital assets, crypto & business analytics.", 18, y + 37);

  y += 50;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Experiential & Practice-Oriented Components (2027 Page & 2026/27 Catalogue)", 14, y);

  y += 5;
  const expList = [
    "• MBA Project & MBA Internship / Community Service",
    "• MBA Enterprise Diagnostic Residential Trip (taken after completing core courses unless approved otherwise)",
    "• Professional Forum & Industry On-site Workshop",
    "• Global Brand Management Workshop & Global Exchange",
    "• Special Topics in Business: Design Thinking in an International Context",
    "• Special Topics in Business: Effective Business Communication in the International Market",
    "• Cross-Department Electives: Up to 6 approved credits from other CoB departments (subject to availability)",
  ];
  doc.setFillColor(239, 246, 255);
  doc.setDrawColor(191, 219, 254);
  doc.roundedRect(14, y, 182, 58, 2, 2, "FD");
  let ey = y + 8;
  expList.forEach((item) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.text(item, 18, ey);
    ey += 7.4;
  });

  y += 66;
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 52, 2, 2, "FD");
  doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("Space to Note Current Official Course List for Your Intake Year:", 18, y + 8);
  doc.setDrawColor(203, 213, 225);
  for (let i = 0; i < 4; i++) {
    doc.line(18, y + 18 + i * 9, 192, y + 18 + i * 9);
  }

  // ==========================================
  // PAGE 4: ENTRY REQUIREMENTS & ENGLISH PROFICIENCY
  // ==========================================
  doc.addPage();
  addHeaderFooter(4, "Entry Requirements & English Proficiency");

  y = 32;
  const reqs = [
    ["Academic Degree", "Bachelor's degree from a recognised university or equivalent."],
    ["Work Experience", "Preferably at least 2 years of full-time post-graduate work experience as of September of intake year."],
    ["GMAT / GRE", "See official page for current requirement / waiver rules for your intake year."],
    ["TOEFL Delivery", "Must be sent by ETS using CityUHK institution code: 3401."],
    ["IELTS Delivery", "Sent via IELTS Results Service e-delivery to 'City University of Hong Kong – Graduate School'."],
    ["English Interview", "Applicants with IELTS 6.0 (or stated TOEFL threshold) may be required to pass an English interview."],
    ["Admissions Interview", "Shortlisted candidates may be interviewed by Programme Leader / Associate Programme Leader."],
  ];

  reqs.forEach(([k, v], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 48, 13, "FD");
    doc.rect(62, y, 134, 13, "FD");
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.text(k, 16, y + 8);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.text(doc.splitTextToSize(v, 128), 65, y + 6.5);
    y += 13;
  });

  y += 10;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Application Documents Checklist (Confirm Exact List on Portal):", 14, y);

  y += 5;
  const docItems = [
    "[  ] Official university transcripts and bachelor's degree certificate",
    "[  ] Updated professional CV / Resume",
    "[  ] Passport copy (for non-local applicants & student visa planning)",
    "[  ] GMAT / GRE and English proficiency score reports (if applicable)",
    "[  ] Reference / referee details (confirm exact requirement on portal)",
    "[  ] Personal statement / career goals narrative (if requested)",
  ];
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 54, 2, 2, "FD");
  let dy = y + 9;
  docItems.forEach((d) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.text(d, 18, dy);
    dy += 8;
  });

  // ==========================================
  // PAGE 5: FEES, SCHOLARSHIPS, CEF & BUDGET
  // ==========================================
  doc.addPage();
  addHeaderFooter(5, "Fees, Scholarships, CEF & Budget Worksheet");

  y = 32;
  doc.setFillColor(240, 253, 244);
  doc.setDrawColor(187, 247, 208);
  doc.roundedRect(14, y, 182, 52, 2, 2, "FD");
  doc.setTextColor(16, 185, 129);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("Verified Fees, Scholarships & Funding (Cite Intake Year)", 18, y + 8);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("• 2026 Intake Total Fees: HKD 492,000 (Local) | HKD 540,000 (Non-local) — per official 2026 page.", 18, y + 16);
  doc.text("• 2027 Intake Fees: Check mba.cb.cityu.edu.hk admissions page (confirm before budgeting).", 18, y + 23);
  doc.text("• Scholarships Listed (2027 page): MBA Elite Scholarship & MBA Diversity Contribution Scholarship.", 18, y + 30);
  doc.text("• Continuing Education Fund (CEF): Reimbursable up to HK$25,000 for eligible students (MBA site).", 18, y + 37);
  doc.text("• Note: Experiential / overseas trip fees are normally additional.", 18, y + 44);

  y += 60;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Personal Budget Worksheet (HKD)", 14, y);

  y += 5;
  const bRows = [
    ["Tuition / Total Programme Fee", "________________________"],
    ["Living & Accommodation (Duration: ____ months)", "________________________"],
    ["Student Visa, Insurance & Relocation", "________________________"],
    ["Overseas / Residential Study Trip Travel", "________________________"],
    ["Other Expenses / Contingency Buffer", "________________________"],
    ["LESS: Expected Scholarships / CEF Reimbursement", "( - ) ____________________"],
    ["NET ESTIMATED COST", "________________________"],
  ];

  bRows.forEach(([label, line], idx) => {
    const isTotal = idx === 6;
    doc.setFillColor(isTotal ? 238 : idx % 2 === 0 ? 248 : 255, isTotal ? 242 : idx % 2 === 0 ? 250 : 255, isTotal ? 255 : idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 120, 12, "FD");
    doc.rect(134, y, 62, 12, "FD");
    doc.setTextColor(isTotal ? brandBlue[0] : primary[0], isTotal ? brandBlue[1] : primary[1], isTotal ? brandBlue[2] : primary[2]);
    doc.setFont("helvetica", isTotal ? "bold" : "normal");
    doc.setFontSize(8);
    doc.text(label, 18, y + 7.5);
    doc.text(line, 138, y + 7.5);
    y += 12;
  });

  // ==========================================
  // PAGE 6: APPLICANT CHECKLIST & NEXT STEPS
  // ==========================================
  doc.addPage();
  addHeaderFooter(6, "Applicant Checklist & Next Steps");

  y = 32;
  const checklist = [
    "[  ] I reviewed the official CityUHK MBA page (mba.cb.cityu.edu.hk) for my target intake year.",
    "[  ] I confirmed my preferred study mode (Full-time Weekday / Full-time Weekend / Part-time).",
    "[  ] I checked academic, work experience (2+ yrs preferred), GMAT/GRE, and English requirements.",
    "[  ] I noted my target application deadlines: ___________________________ (apply early for visa).",
    "[  ] I prepared transcripts, CV, score delivery (TOEFL code 3401 / IELTS e-delivery), and funding plan.",
    "[  ] I booked a CityUHK admissions consultation or an MBA Wizard profile review.",
  ];

  checklist.forEach((c) => {
    doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.roundedRect(14, y, 182, 14, 1.5, 1.5, "FD");
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(c, 18, y + 8.5);
    y += 17;
  });

  // CityUHK Official Contact Block + MBA Wizard CTA
  y += 4;
  doc.setFillColor(238, 242, 255);
  doc.setDrawColor(199, 210, 254);
  doc.roundedRect(14, y, 182, 24, 1.5, 1.5, "FD");
  doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("CityUHK MBA Admissions Official Portal:", 18, y + 8);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("Website: https://mba.cb.cityu.edu.hk/   |   Campus: 83 Tat Chee Avenue, Kowloon Tong, Hong Kong SAR", 18, y + 16);

  y += 30;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.roundedRect(14, y, 182, 66, 2, 2, "F");

  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11.5);
  doc.text("Talk to MBA Wizard — Book a Free Consultation", 20, y + 12);

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.text(
    "MBA Wizard can walk you through the CityUHK MBA study modes, eligibility, GMAT/GRE\noptions, and application steps.",
    20,
    y + 20
  );
  doc.text("• Book Online: https://www.mbawizards.co.in/contact-us", 20, y + 34);
  doc.text("• Call / WhatsApp: +91 98115 66490   |   Website: https://www.mbawizards.co.in", 20, y + 41);

  doc.setTextColor(148, 163, 184);
  doc.setFontSize(7);
  doc.text(
    "Disclaimer: Information is compiled from official CityUHK pages and may change. This fact sheet does not guarantee\nadmission, scholarship, career, or salary outcomes. Verify all details directly with CityUHK before applying.",
    20,
    y + 54
  );

  const outputDir = path.join(__dirname, "../public/lead-magnets");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const p1 = path.join(outputDir, "cityuhk-mba-programme-understanding-guide.pdf");
  const p2 = path.join(outputDir, "cityuhk-mba-programme-understanding.pdf");
  const pdfData = doc.output();
  fs.writeFileSync(p1, Buffer.from(pdfData, "binary"));
  fs.writeFileSync(p2, Buffer.from(pdfData, "binary"));
  console.log("Generated CityUHK MBA Fact Sheet PDFs:", p1, p2);
}

createCityUhkProgrammeFactSheetPdf();
