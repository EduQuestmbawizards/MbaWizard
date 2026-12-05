const { jsPDF } = require("jspdf");
const fs = require("fs");
const path = require("path");

function createMbaAwarenessWorkbookPdf() {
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
  const TOTAL_PAGES = 8;

  function addHeaderFooter(pageNum, title) {
    doc.setFillColor(primary[0], primary[1], primary[2]);
    doc.rect(0, 0, 210, 14, "F");

    doc.setFillColor(accentGold[0], accentGold[1], accentGold[2]);
    doc.rect(0, 14, 210, 1.2, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text("MBA WIZARD | MBA CAREER REFLECTION WORKBOOK", 14, 9.5);

    doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
    doc.text(`Page ${pageNum} of ${TOTAL_PAGES}`, 196, 9.5, { align: "right" });

    doc.setFillColor(248, 250, 252);
    doc.rect(0, 285, 210, 12, "F");
    doc.setFillColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(0, 285, 210, 0.5, "F");

    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.text("MBA Wizard | https://www.mbawizards.co.in | info@mbawizards.co.in", 14, 292);
    doc.text("Self-Guided Career Reflection Workbook", 196, 292, { align: "right" });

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

  function drawWriteLines(startY, count, spacing = 8) {
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.3);
    for (let i = 0; i < count; i++) {
      const ly = startY + i * spacing;
      doc.line(18, ly, 192, ly);
    }
  }

  // ==========================================
  // PAGE 1: COVER
  // ==========================================
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.rect(0, 0, 210, 297, "F");

  doc.setFillColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.rect(0, 0, 210, 4, "F");

  // Brand mark
  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("MBA WIZARD", 22, 34);

  doc.setDrawColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setLineWidth(0.8);
  doc.line(22, 38, 60, 38);

  // Main Cover Title
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  const coverTitle = doc.splitTextToSize(
    "MBA Career Reflection Workbook:",
    166
  );
  doc.text(coverTitle, 22, 74);

  doc.setTextColor(226, 232, 240);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(16);
  const subCover = doc.splitTextToSize(
    "A Practical Guide to Deciding Whether an MBA Is Right for You",
    166
  );
  doc.text(subCover, 22, 92);

  // Tagline Box
  doc.setFillColor(30, 41, 59);
  doc.roundedRect(22, 122, 166, 36, 2.5, 2.5, "F");
  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Reflect first. Decide later.", 30, 136);

  doc.setTextColor(241, 245, 249);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.text("A self-guided workbook for working professionals", 30, 147);

  // What's Inside Summary
  doc.setTextColor(203, 213, 225);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("INSIDE THIS 8-PAGE WORKBOOK:", 22, 184);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const toc = [
    "• Page 2: How to Use This Workbook",
    "• Page 3: Section 1 — Where Am I Now?",
    "• Page 4: Section 2 — Where Do I Want to Be?",
    "• Page 5: Section 3 — Career Gap Analysis Table",
    "• Page 6: Section 4 — MBA Readiness Self-Check",
    "• Page 7: Section 5 — Programme Comparison Sheet",
    "• Page 8: Admissions Questions & 30-Day Action Plan",
  ];
  let ty = 194;
  toc.forEach((line) => {
    doc.text(line, 24, ty);
    ty += 8;
  });

  // Footer on cover
  doc.setDrawColor(51, 65, 85);
  doc.line(22, 268, 188, 268);
  doc.setTextColor(148, 163, 184);
  doc.setFontSize(8.5);
  doc.text("MBA Wizard | https://www.mbawizards.co.in | info@mbawizards.co.in", 22, 277);

  // ==========================================
  // PAGE 2: HOW TO USE THIS WORKBOOK
  // ==========================================
  doc.addPage();
  addHeaderFooter(2, "How to Use This Workbook");

  let y = 34;
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 92, 2, 2, "FD");

  const instructions = [
    {
      heading: "1. Set aside 45 to 60 uninterrupted minutes",
      body: "Print this workbook or fill it out in a quiet space away from emails and work notifications. Rushing produces surface-level answers.",
    },
    {
      heading: "2. Answer honestly — nobody else will read it",
      body: "Do not write what sounds impressive to an admissions committee or your peers. Write what is actually true about your energy, skills, and goals.",
    },
    {
      heading: "3. There are no right answers, only clearer ones",
      body: "Concluding that an MBA is not right for you right now is just as valuable as deciding to apply.",
    },
  ];

  let iy = y + 12;
  instructions.forEach((inst) => {
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(inst.heading, 20, iy);

    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.text(doc.splitTextToSize(inst.body, 170), 20, iy + 6);
    iy += 26;
  });

  y = 140;
  doc.setFillColor(238, 242, 255);
  doc.setDrawColor(199, 210, 254);
  doc.roundedRect(14, y, 182, 34, 2, 2, "FD");
  doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("IMPORTANT PERSPECTIVE:", 20, y + 10);
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(9.5);
  doc.text(
    '"An MBA offers possibilities, not guarantees. It can widen your options and sharpen your\nmanagement toolkit, but outcomes depend on your effort, context, and the market."',
    20,
    y + 18
  );

  // ==========================================
  // PAGE 3: SECTION 1 — WHERE AM I NOW?
  // ==========================================
  doc.addPage();
  addHeaderFooter(3, "Section 1: Where Am I Now?");

  y = 32;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("Current Role: ______________________________________   Industry: ____________________________", 14, y);
  doc.text("Years of Full-Time Work Experience: _______________", 14, y + 9);

  y += 20;
  doc.text("My Top 3 Strengths (Skills or qualities colleagues rely on me for):", 14, y);
  drawWriteLines(y + 8, 3, 8);

  y += 34;
  doc.text("My 3 Key Growth Areas (Where I feel stretched or under-prepared):", 14, y);
  drawWriteLines(y + 8, 3, 8);

  y += 34;
  doc.text("Tasks that ENERGISE me at work:", 14, y);
  drawWriteLines(y + 8, 2, 8);

  y += 26;
  doc.text("Tasks that DRAIN me at work:", 14, y);
  drawWriteLines(y + 8, 2, 8);

  y += 28;
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 46, 2, 2, "FD");
  doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text('Checklist: "I want to grow in..." (Tick all that apply)', 18, y + 8);

  const growCols = [
    ["[  ] Leadership & People Management", "[  ] Finance & Valuation"],
    ["[  ] Corporate Strategy", "[  ] Data Analytics & AI"],
    ["[  ] Marketing & Brand", "[  ] Operations & Supply Chain"],
    ["[  ] Entrepreneurship", "[  ] Other: ______________________"],
  ];
  let gy = y + 17;
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  growCols.forEach(([c1, c2]) => {
    doc.text(c1, 20, gy);
    doc.text(c2, 108, gy);
    gy += 7.5;
  });

  // ==========================================
  // PAGE 4: SECTION 2 — WHERE DO I WANT TO BE?
  // ==========================================
  doc.addPage();
  addHeaderFooter(4, "Section 2: Where Do I Want to Be?");

  y = 32;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("3-Year Picture (Target role, responsibilities, and type of organisation):", 14, y);
  drawWriteLines(y + 8, 4, 8);

  y += 42;
  doc.text("5-Year Picture (Scope of leadership, industry, geography):", 14, y);
  drawWriteLines(y + 8, 4, 8);

  y += 42;
  doc.text("What would a good working week look like for me?", 14, y);
  drawWriteLines(y + 8, 3, 8);

  y += 38;
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 66, 2, 2, "FD");
  doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("Rate Importance (1 = Low, 5 = Critical Priority):", 18, y + 9);

  const ratings = [
    "Income growth & financial progression:           [ 1 ]   [ 2 ]   [ 3 ]   [ 4 ]   [ 5 ]",
    "Broader leadership & decision-making scope:      [ 1 ]   [ 2 ]   [ 3 ]   [ 4 ]   [ 5 ]",
    "Work flexibility & autonomy:                     [ 1 ]   [ 2 ]   [ 3 ]   [ 4 ]   [ 5 ]",
    "International business & cross-border exposure:  [ 1 ]   [ 2 ]   [ 3 ]   [ 4 ]   [ 5 ]",
    "Long-term career stability:                      [ 1 ]   [ 2 ]   [ 3 ]   [ 4 ]   [ 5 ]",
    "Entrepreneurship / building a venture:           [ 1 ]   [ 2 ]   [ 3 ]   [ 4 ]   [ 5 ]",
  ];
  let ry = y + 19;
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("courier", "normal");
  doc.setFontSize(8.2);
  ratings.forEach((r) => {
    doc.text(r, 18, ry);
    ry += 8;
  });

  // ==========================================
  // PAGE 5: SECTION 3 — GAP ANALYSIS TABLE
  // ==========================================
  doc.addPage();
  addHeaderFooter(5, "Section 3: Career Gap Analysis Table");

  y = 32;
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(
    "Compare Section 1 and Section 2. List specific skills, knowledge, or relationships needed to bridge the gap.",
    14,
    y
  );

  y += 7;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.rect(14, y, 182, 10, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("Skill / Knowledge / Relationship I Need", 17, y + 6.5);
  doc.text("Do I Have It?", 96, y + 6.5);
  doc.text("Ways to Build It (Work, Course, Mentor, MBA)", 128, y + 6.5);

  y += 10;
  for (let i = 0; i < 8; i++) {
    doc.setFillColor(i % 2 === 0 ? 248 : 255, i % 2 === 0 ? 250 : 255, i % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 78, 22, "FD");
    doc.rect(92, y, 32, 22, "FD");
    doc.rect(124, y, 72, 22, "FD");

    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.text("[ ] Y  [ ] Partly  [ ] N", 94, y + 12);
    y += 22;
  }

  // ==========================================
  // PAGE 6: SECTION 4 — MBA READINESS CHECK
  // ==========================================
  doc.addPage();
  addHeaderFooter(6, "Section 4: MBA Readiness Self-Check");

  y = 32;
  const readiness = [
    "[  ] I can describe 2–3 specific skills or outcomes I want from an MBA (beyond 'a better job').",
    "[  ] I have seriously thought about alternatives (short courses, internal moves, certifications, mentoring).",
    "[  ] I have discussed the time and financial commitment honestly with my family / employer.",
    "[  ] I have estimated how many hours per week I can realistically commit to preparation and study.",
    "[  ] I have a rough budget and funding plan covering tuition, living costs, and lost income.",
    "[  ] I know which study format suits my life stage (full-time weekday, full-time weekend, or part-time).",
  ];

  readiness.forEach((item) => {
    doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.roundedRect(14, y, 182, 18, 1.5, 1.5, "FD");
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.text(doc.splitTextToSize(item, 174), 18, y + 7.5);
    y += 22;
  });

  y += 6;
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(253, 230, 138);
  doc.roundedRect(14, y, 182, 26, 2, 2, "FD");
  doc.setTextColor(180, 83, 9);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("SCORE GUIDE:", 18, y + 8);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.text(
    "Ticks only indicate readiness to research programmes further — not suitability or admission odds.\nIf several boxes remain unticked, spend 2–3 weeks clarifying those areas before applying.",
    18,
    y + 15
  );

  // ==========================================
  // PAGE 7: SECTION 5 — PROGRAMME COMPARISON SHEET
  // ==========================================
  doc.addPage();
  addHeaderFooter(7, "Section 5: Programme Comparison Sheet");

  y = 32;
  doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("Reminder: Always use official programme pages for your target intake year.", 14, y);

  y += 6;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.rect(14, y, 182, 10, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("Comparison Criterion", 17, y + 6.5);
  doc.text("Programme 1", 72, y + 6.5);
  doc.text("Programme 2", 114, y + 6.5);
  doc.text("Programme 3", 156, y + 6.5);

  y += 10;
  const criteria = [
    "School & Location",
    "Study Format (FT / Weekend / PT)",
    "Normal Duration",
    "Credit Requirement",
    "Entry & Test Requirements",
    "Total Tuition & Living Cost",
    "Scholarships Available",
    "Experiential Components",
    "Alumni Network & Community",
    "Personal Fit Notes",
  ];

  criteria.forEach((c, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 54, 18, "FD");
    doc.rect(68, y, 42, 18, "FD");
    doc.rect(110, y, 42, 18, "FD");
    doc.rect(152, y, 44, 18, "FD");

    doc.setTextColor(primary[0], primary[1], primary[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.6);
    doc.text(doc.splitTextToSize(c, 50), 16, y + 7);
    y += 18;
  });

  // ==========================================
  // PAGE 8: QUESTIONS + 30-DAY PLAN + NEXT STEPS
  // ==========================================
  doc.addPage();
  addHeaderFooter(8, "Questions to Ask Admissions & 30-Day Action Plan");

  y = 30;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("10 Questions to Ask Any MBA Admissions Team:", 14, y);

  y += 5;
  const questions = [
    "1. What is the typical class profile in terms of work experience and industries?",
    "2. Which courses and activities are core, and which are electives or experiential?",
    "3. How is teaching delivered (in person, hybrid, weekend, evening)?",
    "4. What support exists for career development and alumni networking?",
    "5. What scholarships are available and how are they assessed?",
    "6. Which curriculum or fee details may change for my intake year?",
    "7. Are concentrations or dual-degree options offered for my target intake?",
    "8. What are the exact GMAT/GRE and English proficiency rules for my profile?",
    "9. What post-study work or visa rules apply to non-local graduates (if abroad)?",
    "10. What is the recommended application round or timeline for international applicants?",
  ];

  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 66, 1.5, 1.5, "FD");
  let qy = y + 6.5;
  questions.forEach((q) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.text(q, 18, qy);
    qy += 6;
  });

  y += 72;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("Your 30-Day Action Plan:", 14, y);

  y += 4;
  const plan = [
    ["Week 1: Reflect", "Complete Sections 1–4 of this workbook honestly."],
    ["Week 2: Research", "Fill Section 5 using official programme pages (e.g., CityUHK MBA)."],
    ["Week 3: Speak to People", "Talk to alumni, attend an info session, or ask admissions questions."],
    ["Week 4: Decide Next Step", "Commit to an application timeline, test prep, or an alternative path."],
  ];

  plan.forEach(([w, desc]) => {
    doc.setFillColor(239, 246, 255);
    doc.setDrawColor(191, 219, 254);
    doc.rect(14, y, 182, 10, "FD");
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text(`[  ] ${w}`, 17, y + 6.5);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.text(desc, 62, y + 6.5);
    y += 10;
  });

  // CTA Card
  y += 6;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.roundedRect(14, y, 182, 68, 2, 2, "F");

  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11.5);
  doc.text("Book a Free Consultation with MBA Wizard", 20, y + 11);

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.text(
    "If you would like to talk through your goals, MBA Wizard can help you evaluate programme\noptions (in reference to CityUHK MBA and leading global programmes) and plan your next step.",
    20,
    y + 19
  );
  doc.text("• Website: https://www.mbawizards.co.in   |   Call / WhatsApp: +91 98115 66490", 20, y + 34);
  doc.text("• Book 30-Min Consultation: https://www.mbawizards.co.in/contact-us", 20, y + 41);

  doc.setTextColor(148, 163, 184);
  doc.setFontSize(7);
  doc.text(
    "Disclaimer: This workbook is for general reflection and planning only. It does not guarantee admission, salary, or promotion outcomes.\nProgramme details, requirements, and fees change; always verify directly with official university sources.",
    20,
    y + 54
  );

  const outputDir = path.join(__dirname, "../public/lead-magnets");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const p1 = path.join(outputDir, "mba-awareness-career-growth-guide.pdf");
  const p2 = path.join(outputDir, "mba-awareness-career-growth.pdf");
  const pdfData = doc.output();
  fs.writeFileSync(p1, Buffer.from(pdfData, "binary"));
  fs.writeFileSync(p2, Buffer.from(pdfData, "binary"));
  console.log("Generated MBA Career Reflection Workbook PDFs:", p1, p2);
}

createMbaAwarenessWorkbookPdf();
