const { jsPDF } = require("jspdf");
const fs = require("fs");
const path = require("path");

function createHongKongMbaPdf() {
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
  const TOTAL_PAGES = 6;

  function addHeaderFooter(pageNum, title) {
    // Top Bar
    doc.setFillColor(primary[0], primary[1], primary[2]);
    doc.rect(0, 0, 210, 14, "F");

    doc.setFillColor(accentGold[0], accentGold[1], accentGold[2]);
    doc.rect(0, 14, 210, 1.2, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text("MBA WIZARDS | HONG KONG MBA DESTINATION GUIDE & DECISION CHECKLIST (2027)", 14, 9.5);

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
    doc.text("MBA Wizards x CityUHK Awareness Series | Verified Dec 2, 2026 | mbawizards.in", 14, 292);
    doc.text("Free 2027 Applicant Planning & Budgeting Guide", 196, 292, { align: "right" });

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
  // PAGE 1: HONG KONG SNAPSHOT & KEY VERIFIED FACTS
  // ==========================================
  addHeaderFooter(1, "1. Hong Kong MBA Snapshot (2027 Verified Facts)");

  // Hero Card
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.roundedRect(14, 28, 182, 36, 2.5, 2.5, "F");

  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Hong Kong MBA Destination Guide & Decision Checklist", 20, 38);

  doc.setTextColor(241, 245, 249);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(
    "A structured 2027 planning toolkit covering GFCI 40 global finance rankings, 24-month IANG\npost-study stay rules, total cost budgeting, CityUHK P11 facts, and 6-month timelines.",
    20,
    45
  );

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.8);
  doc.text("VERIFIED DEC 2, 2026 | Sources: HK Gov, Immigration Dept, GFCI 40, CityUHK Official Pages", 20, 58);

  // Snapshot Table
  let y = 70;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("At-a-Glance: Verified Hong Kong MBA Ecosystem Indicators", 14, y);

  y += 5;
  const facts = [
    ["Global Financial Standing", "Ranked #3 Globally & #1 in Asia-Pacific in GFCI 40 (Sept 2026), rating 756 across 117 centres."],
    ["Fintech Leadership", "Ranked #1 Globally for Fintech offerings in GFCI 40 (HK Government release)."],
    ["Competitiveness Pillars", "#1 Financial Sector Development | #2 Human Capital | #2 Business Environment & Infrastructure."],
    ["Post-Study Stay (IANG)", "Up to 24 months initial stay for eligible non-local graduates; '2+3+3' year extension mode."],
    ["Job Offer Requirement", "NO job offer needed if recent graduate applies within 6 months of graduation date."],
    ["Eligible Programmes", "Full-time, locally accredited programmes at undergraduate level or above."],
    ["Typical Duration", "1 to 1.5 years full-time (e.g., CityUHK P11); 2 years part-time — lower opportunity cost."],
  ];

  facts.forEach(([label, val], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 11, "FD");

    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text(label, 17, y + 6.8);

    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.text(val, 62, y + 6.8);
    y += 11;
  });

  // Scorecard: Is Hong Kong Right For Me?
  y += 8;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Self-Assessment: 'Is Hong Kong Right for Me?' Scorecard", 14, y);

  y += 4;
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.text("Rate each statement 1 (Low) to 5 (High). A total of 22+ indicates strong destination alignment.", 14, y + 3);

  y += 7;
  const scorecardItems = [
    "1. I target roles in Finance, Fintech, Consulting, Trade, or Asia-Pacific Regional Strategy.  [  / 5 ]",
    "2. I want a compact 1 to 1.5-year full-time MBA to minimize lost salary (opportunity cost).  [  / 5 ]",
    "3. Having a 24-month post-study stay without needing a job offer upfront (IANG) matters.  [  / 5 ]",
    "4. I want direct proximity to Greater China, Greater Bay Area, and APAC multinationals.  [  / 5 ]",
    "5. I am comfortable budgeting for high-density urban living & housing costs in Hong Kong.  [  / 5 ]",
    "6. I value an international classroom with exposure to Asian and global business norms.  [  / 5 ]",
  ];

  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 54, 2, 2, "FD");

  let sy = y + 7;
  scorecardItems.forEach((item) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(item, 18, sy);
    sy += 7.8;
  });
  doc.setFont("helvetica", "bold");
  doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.text("TOTAL SCORE: ______ / 30   (22–30: Top Priority | 15–21: Compare Carefully | <15: Explore Alternatives)", 18, sy + 1);

  // ==========================================
  // PAGE 2: DESTINATION COMPARISON & BUDGET CALCULATOR
  // ==========================================
  doc.addPage();
  addHeaderFooter(2, "2. Destination Comparison & Total-Cost Budget Calculator");

  y = 30;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Destination Comparison Worksheet (Score 1–5 on Your Top Priorities)", 14, y);

  y += 5;
  // Table header
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.rect(14, y, 182, 9, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.8);
  doc.text("Evaluation Criterion", 17, y + 6);
  doc.text("Hong Kong", 76, y + 6);
  doc.text("Singapore", 106, y + 6);
  doc.text("UK / Europe", 136, y + 6);
  doc.text("USA", 170, y + 6);

  y += 9;
  const compRows = [
    ["Programme Length & Opportunity Cost", "1–1.5 yrs", "1–1.5 yrs", "1–2 yrs", "2 yrs"],
    ["Finance / Fintech / Trade Access", "GFCI #3", "GFCI #4", "London #2", "NY #1"],
    ["Post-Study Stay Without Job Offer", "24m (IANG)", "Check rules", "24m (UK)", "OPT (F-1)"],
    ["Asia-Pacific / Greater China Gateway", "Direct Hub", "ASEAN Hub", "Indirect", "Indirect"],
    ["Total Tuition + Living Cost Fit", "[   / 5 ]", "[   / 5 ]", "[   / 5 ]", "[   / 5 ]"],
    ["Personal Career & Visa Priority Fit", "[   / 5 ]", "[   / 5 ]", "[   / 5 ]", "[   / 5 ]"],
  ];

  compRows.forEach((r, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 9.5, "FD");
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", idx >= 4 ? "bold" : "normal");
    doc.setFontSize(7.6);
    doc.text(r[0], 17, y + 6.2);
    doc.text(r[1], 76, y + 6.2);
    doc.text(r[2], 106, y + 6.2);
    doc.text(r[3], 136, y + 6.2);
    doc.text(r[4], 170, y + 6.2);
    y += 9.5;
  });

  // Total-Cost Budget Calculator
  y += 8;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Total-Cost Budget & Payback Estimator Worksheet", 14, y);

  y += 5;
  doc.setFillColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.rect(14, y, 182, 8.5, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.8);
  doc.text("Cost Category", 17, y + 5.8);
  doc.text("Reference / Planning Benchmark", 74, y + 5.8);
  doc.text("Your Estimate (HKD / INR)", 150, y + 5.8);

  y += 8.5;
  const budgetRows = [
    ["1. Programme Tuition Fees", "e.g., CityUHK P11: HKD 540,000 (Non-local) / 492,000 (Local)", "_____________________"],
    ["2. Graduation & Misc. Univ Fees", "e.g., Graduation fee HKD 400 + experiential trip fees", "_____________________"],
    ["3. Housing (12–18 Months)", "University hall vs off-campus Kowloon/HK Island flat", "_____________________"],
    ["4. Living Expenses (Food/Transit)", "Monthly food, MTR transit, phone, utilities x months", "_____________________"],
    ["5. Student Visa, Flights & Insurance", "Visa processing, return airfare, mandatory health cover", "_____________________"],
    ["6. Experiential Study Trips", "Airfare & accommodation for activities outside HK", "_____________________"],
    ["7. LESS: Expected Scholarships", "Entrance scholarship / merit aid (verify eligibility)", "( - ) _________________"],
    ["NET CASH OUTLAY (1+2+3+4+5+6 - 7)", "Total out-of-pocket investment required", "_____________________"],
    ["8. Opportunity Cost (Lost Salary)", "Net monthly take-home pay x programme months", "_____________________"],
    ["TOTAL ECONOMIC COST", "Net Cash Outlay + Opportunity Cost", "_____________________"],
  ];

  budgetRows.forEach((b, idx) => {
    const isTotal = idx === 7 || idx === 9;
    doc.setFillColor(isTotal ? 238 : idx % 2 === 0 ? 248 : 255, isTotal ? 242 : idx % 2 === 0 ? 250 : 255, isTotal ? 255 : idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 10, "FD");
    doc.setTextColor(isTotal ? brandBlue[0] : primary[0], isTotal ? brandBlue[1] : primary[1], isTotal ? brandBlue[2] : primary[2]);
    doc.setFont("helvetica", isTotal ? "bold" : "normal");
    doc.setFontSize(7.5);
    doc.text(b[0], 17, y + 6.4);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.text(b[1], 74, y + 6.4);
    doc.text(b[2], 150, y + 6.4);
    y += 10;
  });

  y += 6;
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 22, 1.5, 1.5, "FD");
  doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("Simple Payback Formula:", 18, y + 7);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.text(
    "Estimated Payback Years = Total Economic Cost / Expected Annual Post-MBA Net Salary Gain (Post-MBA minus Pre-MBA).\nCompare 1–1.5 yr HK programmes against 2-year Western programmes where opportunity cost is 33–50% higher.",
    18,
    y + 13
  );

  // ==========================================
  // PAGE 3: IANG POST-STUDY VISA CHECKLIST
  // ==========================================
  doc.addPage();
  addHeaderFooter(3, "3. IANG Post-Study Stay Checklist (Hong Kong)");

  y = 30;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Immigration Arrangements for Non-local Graduates (IANG) — Verification Guide", 14, y);

  y += 6;
  doc.setFillColor(239, 246, 255);
  doc.setDrawColor(191, 219, 254);
  doc.roundedRect(14, y, 182, 46, 2, 2, "FD");
  doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("Recent Graduate vs Returning Graduate Comparison", 20, y + 8);

  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.text("• Recent (Fresh) Graduate: Apply within 6 months after graduation date on certificate.", 20, y + 15);
  doc.text("  - Job Offer Needed? NO. Granted up to 24 months' stay on time limitation only.", 20, y + 20.5);
  doc.text("  - Processing Time: Generally ~2 weeks once all documents and fee are received.", 20, y + 26);
  doc.text("• Returning Graduate: Apply more than 6 months after graduation date.", 20, y + 32.5);
  doc.text("  - Job Offer Needed? YES. Must have secured a qualifying job offer when applying.", 20, y + 38);

  y += 52;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Mandatory Verification Checklist Before Enrolling", 14, y);

  y += 5;
  const iangChecks = [
    "[  ] Programme Qualification: Confirm your MBA mode is FULL-TIME and LOCALLY ACCREDITED (part-time formats generally do not qualify).",
    "[  ] 6-Month Application Window: Calendar your exact graduation date so you apply within 6 months without needing a job offer.",
    "[  ] Employment Flexibility: Under IANG, you are free to take up and change jobs during permitted stay without prior ImmD approval.",
    "[  ] '2+3+3' Extension Path: Understand that extensions require degree-level employment meeting Immigration Department conditions.",
    "[  ] 7-Year Continuous Residence: Years spent studying + working on IANG count toward ordinary residence for right of abode.",
    "[  ] During-Study Work Rules: Verify No Objection Letter (NOL) permissions for on-campus work, summer jobs & curriculum internships.",
    "[  ] GBA Campus Pilot: Note that pilot IANG extension covers graduates of HK universities' Mainland Greater Bay Area campuses.",
  ];

  iangChecks.forEach((chk) => {
    doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.roundedRect(14, y, 182, 13, 1.2, 1.2, "FD");
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.6);
    doc.text(doc.splitTextToSize(chk, 174), 18, y + 5.2);
    y += 15.5;
  });

  y += 4;
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(253, 230, 138);
  doc.roundedRect(14, y, 182, 24, 1.5, 1.5, "FD");
  doc.setTextColor(180, 83, 9);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.2);
  doc.text("COMPLIANCE REMINDER:", 18, y + 7);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.6);
  doc.text(
    "Visa policies can be updated at any time. Always confirm directly on the Hong Kong Immigration Department portal\n(immd.gov.hk/eng/services/visas/IANG.html) and with your target university's non-local student office.",
    18,
    y + 13
  );

  // ==========================================
  // PAGE 4: CITYUHK MBA FACT SHEET & 1-ON-1 QUESTIONS
  // ==========================================
  doc.addPage();
  addHeaderFooter(4, "4. CityUHK MBA Fact Sheet & Shortlist Tracker");

  y = 30;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Verified Overview: City University of Hong Kong (CityUHK) MBA", 14, y);

  y += 5;
  const cityuFacts = [
    ["Programme & Code", "Master of Business Administration (Admission Code: P11), College of Business"],
    ["Normal Duration", "1 to 1.5 years (Full-time) | 2 years (Part-time) per CityUHK MBA FAQ"],
    ["Total Programme Fees", "HKD 540,000 (Non-local students) | HKD 492,000 (Local students); Graduation fee HKD 400"],
    ["2026+ Intake Changes", "No MBA concentrations and no dual degree options offered starting 2026 intake"],
    ["Admission Basis", "Space-available basis; non-local applicants strongly encouraged to apply early for student visa"],
    ["Support Available", "~30-minute 1-on-1 admission consultation; optional CV upload for study plan & career advice"],
    ["Campus Location", "83 Tat Chee Avenue, Kowloon Tong, Kowloon, Hong Kong SAR"],
  ];

  cityuFacts.forEach(([k, v], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 10.5, "FD");
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.text(k, 17, y + 6.5);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.text(v, 58, y + 6.5);
    y += 10.5;
  });

  // Questions for 1-on-1 consultation
  y += 8;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Smart Questions to Ask in Your 30-Minute 1-on-1 Admission Consultation", 14, y);

  y += 5;
  const consultQuestions = [
    "1. How does the updated 2026/2027 curriculum structure support my target career track without formal concentrations?",
    "2. What is the exact 'next round' deadline for 2027 non-local applicants to ensure timely student visa approval?",
    "3. What entrance scholarship criteria apply to my work experience and GMAT/GRE/test profile?",
    "4. Can I confirm full-time P11 local accreditation alignment for post-study IANG eligibility?",
    "5. What experiential study trips are planned for the 2027 cohort and what are the estimated out-of-pocket costs?",
  ];

  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 46, 1.5, 1.5, "FD");
  let cqy = y + 7;
  consultQuestions.forEach((q) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.6);
    doc.text(doc.splitTextToSize(q, 174), 18, cqy);
    cqy += 8;
  });

  // Programme Shortlist Tracker
  y += 52;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Your 5-School Shortlist Tracker (3 Hong Kong + 2 Other Destinations)", 14, y);

  y += 4;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.rect(14, y, 182, 8, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.4);
  doc.text("School / Programme", 17, y + 5.5);
  doc.text("Format & Length", 68, y + 5.5);
  doc.text("Tuition Fee", 104, y + 5.5);
  doc.text("Next Deadline", 136, y + 5.5);
  doc.text("Test / Exp Req", 168, y + 5.5);

  y += 8;
  for (let i = 0; i < 5; i++) {
    doc.setFillColor(i % 2 === 0 ? 248 : 255, i % 2 === 0 ? 250 : 255, i % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 10, "FD");
    if (i === 0) {
      doc.setTextColor(textDark[0], textDark[1], textDark[2]);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.4);
      doc.text("1. CityUHK MBA (P11)", 17, y + 6.4);
      doc.text("FT 1–1.5 yrs", 68, y + 6.4);
      doc.text("HKD 540,000", 104, y + 6.4);
      doc.text("Check portal", 136, y + 6.4);
      doc.text("Degree / Exp", 168, y + 6.4);
    }
    y += 10;
  }

  // ==========================================
  // PAGE 5: 8-STEP DECISION FRAMEWORK & 2027 TIMELINE
  // ==========================================
  doc.addPage();
  addHeaderFooter(5, "5. 8-Step Decision Framework & 2027 Timeline Planner");

  y = 30;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("8-Step Framework to Finalize Your MBA Destination", 14, y);

  y += 5;
  const steps = [
    "Step 1 — Define Your Career Goal in One Sentence: e.g., 'Move from corporate operations into APAC Fintech Strategy'.",
    "Step 2 — Map Top 3 Target Industries/Roles: Verify whether Hong Kong's finance, trade & consulting hubs align.",
    "Step 3 — Lock Programme Format: Full-time (IANG eligible) vs Part-time/Executive (career continuation).",
    "Step 4 — Set Your Net Budget Ceiling: Combine tuition, Kowloon/HK housing, visa, airfare, and contingency buffer.",
    "Step 5 — Audit Entry Eligibility: Confirm bachelor's recognition, work experience tiers, and GMAT/GRE expectations.",
    "Step 6 — Shortlist 3 Hong Kong + 2 Comparison Schools: Evaluate total ROI side-by-side on the same tracker.",
    "Step 7 — Validate With People: Book 1-on-1 admission consultations and speak with recent alumni.",
    "Step 8 — Apply Early: Non-local applicants need buffer time for space-available admission & student visa issuance.",
  ];

  steps.forEach((st) => {
    doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.roundedRect(14, y, 182, 11.5, 1.2, 1.2, "FD");
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.6);
    doc.text(st, 18, y + 7);
    y += 13.5;
  });

  // 2027 Timeline Planner
  y += 5;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("6-Month Application Timeline Planner for a 2027 Start", 14, y);

  y += 5;
  const timeline = [
    ["Now – Jan 2027", "Research destinations, finalize 5-school shortlist, verify test & eligibility rules."],
    ["Jan – Feb 2027", "Book 1-on-1 admission consultations (e.g., CityUHK 30-min call), refine CV, brief recommenders."],
    ["Feb – Apr 2027", "Submit applications early (crucial for space-available review and non-local visa runway)."],
    ["Post-Offer", "Accept offer, arrange financial proofs, initiate student visa via university non-local office."],
    ["Pre-Departure", "Secure Kowloon/campus housing, mandatory health insurance, flights, and initial HKD budget."],
  ];

  timeline.forEach(([time, action], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 239 : 248, idx % 2 === 0 ? 246 : 250, idx % 2 === 0 ? 255 : 252);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 11, "FD");
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text(time, 18, y + 6.8);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.7);
    doc.text(action, 54, y + 6.8);
    y += 11;
  });

  // ==========================================
  // PAGE 6: OFFICIAL SOURCES & MBA WIZARD SUPPORT
  // ==========================================
  doc.addPage();
  addHeaderFooter(6, "6. Official Sources to Bookmark & MBA Wizard Advising");

  y = 30;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Primary & Official Sources to Verify Before Applying", 14, y);

  y += 6;
  const sources = [
    "• Hong Kong Government GFCI 40 Release (Sept 2026): info.gov.hk (Financial centre & Fintech rankings)",
    "• Z/Yen Group & China Development Institute: GFCI 40 Global Financial Centres Index release",
    "• Hong Kong Immigration Department (IANG): immd.gov.hk/eng/services/visas/IANG.html",
    "• CityUHK Postgraduate Programme P11: cityu.edu.hk/pg/programme/P11 (Official tuition & intake rules)",
    "• CityUHK MBA Admissions & FAQ: mba.cb.cityu.edu.hk (Duration, deadlines & 1-on-1 consultations)",
  ];

  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 46, 2, 2, "FD");
  let srcY = y + 8;
  sources.forEach((s) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.text(s, 18, srcY);
    srcY += 7.5;
  });

  // Transparency Note
  y += 52;
  doc.setFillColor(238, 242, 255);
  doc.setDrawColor(199, 210, 254);
  doc.roundedRect(14, y, 182, 22, 1.5, 1.5, "FD");
  doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("EDITORIAL TRANSPARENCY:", 18, y + 7);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.6);
  doc.text(
    "MBA Wizard partners with CityUHK to support prospective MBA applicants. All rankings, fees, durations, and immigration\nfacts in this guide were verified against official primary sources on December 2, 2026.",
    18,
    y + 13
  );

  // Mentorship CTA Card
  y = 122;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.roundedRect(14, y, 182, 148, 2.5, 2.5, "F");

  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Plan Your 2027 Hong Kong MBA Journey with MBA Wizard", 20, y + 12);

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  const ctaText =
    "Choosing between Hong Kong, Singapore, the UK, or the US is one of the highest-stakes career decisions you will make. Book a free counselling call with an MBA Wizard advisor to evaluate your profile, GMAT/GRE readiness, and CityUHK fit.";
  doc.text(doc.splitTextToSize(ctaText, 170), 20, y + 20);

  const pillars = [
    { title: "Profile & Destination Mapping", desc: "Side-by-side ROI and career alignment for Hong Kong, APAC, and global MBAs." },
    { title: "GMAT Focus & GRE Mentorship", desc: "Structured 685–735+ score coaching with IIT & IIM alumni mentors." },
    { title: "Application & Essay Storytelling", desc: "Crafting clear, authentic narratives tailored for CityUHK and leading global programmes." },
    { title: "1-on-1 Interview Preparation", desc: "AI-powered and human mock interviews to articulate your Asia-Pacific goals clearly." },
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
  doc.line(20, py + 3, 190, py + 3);

  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("Book Your Free Counselling & Profile Review Session:", 20, py + 10);

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("• Website: https://www.mbawizards.co.in", 20, py + 17);
  doc.text("• Call / WhatsApp: +91 98115 66490", 20, py + 23);
  doc.text("• Centres: Delhi NCR (Gurgaon, Noida, Delhi) & Live Online Worldwide", 20, py + 29);

  // Output paths
  const outputDir = path.join(__dirname, "../public/lead-magnets");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const p1Path = path.join(outputDir, "why-consider-an-mba-in-hong-kong-guide.pdf");
  const p2Path = path.join(outputDir, "why-consider-an-mba-in-hong-kong.pdf");

  const pdfData = doc.output();
  fs.writeFileSync(p1Path, Buffer.from(pdfData, "binary"));
  fs.writeFileSync(p2Path, Buffer.from(pdfData, "binary"));

  console.log("Generated Hong Kong MBA PDFs successfully:");
  console.log(" - " + p1Path);
  console.log(" - " + p2Path);
}

createHongKongMbaPdf();
