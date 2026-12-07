const { jsPDF } = require("jspdf");
const fs = require("fs");
const path = require("path");

const OUTPUT_DIR = path.join(__dirname, "../public/lead-magnets");
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const primary = [15, 23, 42];
const brandBlue = [29, 78, 216];
const accentGold = [212, 175, 55];
const textDark = [30, 41, 59];
const textMuted = [100, 116, 139];
const borderLight = [203, 213, 225];
const bgLight = [248, 250, 252];

function drawHeaderFooter(doc, headerTitle, pageNum, totalPages, sectionTitle) {
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.rect(0, 0, 210, 14, "F");
  doc.setFillColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.rect(0, 14, 210, 1.2, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text(headerTitle, 14, 9.5);

  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.text(`Page ${pageNum} of ${totalPages}`, 196, 9.5, { align: "right" });

  doc.setFillColor(248, 250, 252);
  doc.rect(0, 285, 210, 12, "F");
  doc.setFillColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.rect(0, 285, 210, 0.5, "F");

  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.text("MBA Wizards | https://www.mbawizards.co.in | +91 98115 66490", 14, 292);
  doc.text("Independent Guidance — Verify Details on Official University Pages", 196, 292, { align: "right" });

  if (sectionTitle) {
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(sectionTitle, 14, 23);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.setLineWidth(0.4);
    doc.line(14, 25, 196, 25);
  }
}

function saveBoth(doc, slug) {
  const p1 = path.join(OUTPUT_DIR, `${slug}-guide.pdf`);
  const p2 = path.join(OUTPUT_DIR, `${slug}.pdf`);
  const data = doc.output();
  fs.writeFileSync(p1, Buffer.from(data, "binary"));
  fs.writeFileSync(p2, Buffer.from(data, "binary"));
  console.log("Generated:", p1);
}

// =====================================================================
// 1. KOWLOON TONG STUDENT PLANNING KIT (4 PAGES)
// =====================================================================
function generateKowloonTongKit() {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const TOTAL = 4;

  // Page 1: Campus Snapshot & Arrival Checklist
  drawHeaderFooter(doc, "MBA WIZARDS | KOWLOON TONG STUDENT PLANNING KIT", 1, TOTAL, "1. CityUHK Campus Snapshot & Arrival Checklist");

  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.roundedRect(14, 28, 182, 34, 2.5, 2.5, "F");
  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Kowloon Tong Student Planning Kit (CityUHK MBA)", 20, 38);
  doc.setTextColor(241, 245, 249);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(
    "Campus visit checklist, housing comparison sheet, monthly HKD budget template,\nand first-week travel & India-student arrival checklist.",
    20,
    45
  );
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.text("ADDRESS: 83 Tat Chee Avenue, Kowloon Tong, Kowloon, Hong Kong SAR | MBA Office: LAU Level 14", 20, 57);

  let y = 68;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("First-Week Travel & Arrival Checklist", 14, y);
  y += 5;
  const arrivalItems = [
    "[  ] Save campus address (83 Tat Chee Avenue, Kowloon Tong) & offline map on phone.",
    "[  ] Test MTR route (East Rail / Kwun Tong line -> Kowloon Tong -> Festival Walk LG1 subway).",
    "[  ] Allow extra time from HKIA (university estimates ~30 mins ride; traffic/luggage vary).",
    "[  ] Set up Octopus card / transport payment method & note last train times home.",
    "[  ] Keep digital & physical copies of passport, visa/NOL documents, and university offer.",
    "[  ] Budget in HKD with an exchange rate buffer; confirm banking & local SIM setup.",
    "[  ] Save emergency numbers, Indian consulate contact, and typhoon/weather alert apps.",
  ];
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 64, 2, 2, "FD");
  let ay = y + 8;
  arrivalItems.forEach((it) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(it, 18, ay);
    ay += 8.2;
  });

  y += 72;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Campus Visit Checklist (Before, During & After)", 14, y);
  y += 5;
  const visitBlocks = [
    ["Before Visit", "Register via official admissions event/contact (ID entry control 07:00–23:00). Confirm meeting point."],
    ["During Visit", "Time walk from Kowloon Tong MTR via Festival Walk. Locate LAU Level 14, Library & food options."],
    ["After Visit", "Log what matched expectations, note questions on case room booking, or attend online info session."],
  ];
  visitBlocks.forEach(([k, v], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 239 : 248, idx % 2 === 0 ? 246 : 250, idx % 2 === 0 ? 255 : 252);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 13, "FD");
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text(k, 18, y + 8);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.text(doc.splitTextToSize(v, 132), 52, y + 6.5);
    y += 13;
  });

  // Page 2: Housing Comparison Sheet
  doc.addPage();
  drawHeaderFooter(doc, "MBA WIZARDS | KOWLOON TONG STUDENT PLANNING KIT", 2, TOTAL, "2. Housing Comparison Sheet (Hall vs Private)");

  y = 32;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.rect(14, y, 182, 9.5, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("Housing Question", 17, y + 6.3);
  doc.text("University Hall", 92, y + 6.3);
  doc.text("Private Flat / Shared", 144, y + 6.3);
  y += 9.5;
  const housingQs = [
    "Are MBA students eligible? / Lease named?",
    "Monthly rent + utilities included?",
    "Deposit & agency fee required?",
    "Door-to-door MTR commute time to CityUHK",
    "Application deadline & contract length",
    "Room size, study desk & quietness fit",
    "Exit terms & landlord verification check",
  ];
  housingQs.forEach((q, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 75, 16, "FD");
    doc.rect(89, y, 52, 16, "FD");
    doc.rect(141, y, 55, 16, "FD");
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.6);
    doc.text(doc.splitTextToSize(q, 70), 17, y + 7);
    y += 16;
  });

  y += 8;
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(253, 230, 138);
  doc.roundedRect(14, y, 182, 24, 1.5, 1.5, "FD");
  doc.setTextColor(180, 83, 9);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("SAFETY RULE:", 18, y + 8);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.text("Never send money for a room you have not verified. Check landlord/agent identity, read the full lease, and avoid pressure to pay immediately.", 18, y + 15);

  // Page 3: Monthly Budget Template & Location Fit Scorecard
  doc.addPage();
  drawHeaderFooter(doc, "MBA WIZARDS | KOWLOON TONG STUDENT PLANNING KIT", 3, TOTAL, "3. Monthly Budget Template & Location Fit Scorecard");

  y = 32;
  const budgetRows = [
    ["Tuition (2027/28 Weekday Non-local Estimate)", "HK$560,000 (verify mode/year)", "________________"],
    ["Rent & Utilities (Monthly x Months)", "Compare Kowloon Tong vs MTR", "________________"],
    ["Food & Groceries (On-campus vs Festival Walk)", "Set weekly limit", "________________"],
    ["MTR, Bus & Mobile / Data Plan", "Octopus + monthly SIM", "________________"],
    ["Health Insurance, Visa & Flights", "Upfront + annual buffer", "________________"],
    ["Emergency Reserve & FX Buffer", "Recommended 10–15%", "________________"],
  ];
  doc.setFillColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.rect(14, y, 182, 9, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("Expense Category", 17, y + 6);
  doc.text("Planning Note", 100, y + 6);
  doc.text("Your Estimate (HKD)", 155, y + 6);
  y += 9;
  budgetRows.forEach(([c, n, est], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 11, "FD");
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.6);
    doc.text(c, 17, y + 7);
    doc.text(n, 100, y + 7);
    doc.text(est, 155, y + 7);
    y += 11;
  });

  y += 10;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Location Fit Scorecard (Rate 1–5)", 14, y);
  y += 5;
  const scorecard = [
    ["Commute", "Can I sustain this daily journey?", "[  / 5 ]"],
    ["Cost", "Can I afford housing and daily expenses?", "[  / 5 ]"],
    ["Study Space", "Does the campus support how I learn?", "[  / 5 ]"],
    ["Professional Goals", "Is Hong Kong relevant to my target field?", "[  / 5 ]"],
    ["Daily Life", "Can I manage food, language and wellbeing?", "[  / 5 ]"],
  ];
  scorecard.forEach(([f, q, s], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 11, "FD");
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text(f, 17, y + 7);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.text(q, 58, y + 7);
    doc.text(s, 168, y + 7);
    y += 11;
  });

  // Page 4: Questions & Contact
  doc.addPage();
  drawHeaderFooter(doc, "MBA WIZARDS | KOWLOON TONG STUDENT PLANNING KIT", 4, TOTAL, "4. Questions for Admissions & Next Steps");
  y = 32;
  const adQs = [
    "1. Where will classes for my chosen mode (Weekday vs Weekend/PT) normally be held?",
    "2. How are MBA case study rooms on LAU Level 14 booked and prioritized?",
    "3. Which Run Run Shaw Library databases & facilities are accessible outside class hours?",
    "4. What support exists for non-local students finding accommodation?",
    "5. What orientation activities help international students settle into Kowloon Tong?",
  ];
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 52, 2, 2, "FD");
  let qy = y + 9;
  adQs.forEach((q) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(q, 18, qy);
    qy += 9;
  });

  y = 98;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.roundedRect(14, y, 182, 72, 2.5, 2.5, "F");
  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Talk to MBA Wizards", 20, y + 12);
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(
    "Have questions about whether a Hong Kong MBA fits your career plan, budget, and timeline?\nBook a free consultation with MBA Wizards.",
    20,
    y + 21
  );
  doc.text("• Book Online: https://www.mbawizards.co.in/contact-us", 20, y + 36);
  doc.text("• Call / WhatsApp: +91 98115 66490  |  Website: https://www.mbawizards.co.in", 20, y + 43);
  doc.setTextColor(148, 163, 184);
  doc.setFontSize(7.2);
  doc.text("Details checked against CityUHK pages in Dec 2026 and may change. Does not imply partnership/endorsement.", 20, y + 60);

  saveBoth(doc, "cityuhk-campus-kowloon-tong-location");
}

// =====================================================================
// 2. MBA DECISION SCORECARD (4 PAGES)
// =====================================================================
function generateMbaDecisionScorecard() {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const TOTAL = 4;

  drawHeaderFooter(doc, "MBA WIZARDS | MBA DECISION SCORECARD", 1, TOTAL, "1. Five-Question MBA Worksheet");
  let y = 32;
  const qs = [
    ["Q1. Why Now?", "In 3–5 years I want to: _______________________. Today I cannot because: _______________________."],
    ["Q2. Which Format?", "Weekday FT vs Weekend/PT: How many hrs/week can I study without burnout? _______ hrs/wk"],
    ["Q3. What Will I Learn?", "3 missing skills from job descriptions: 1) ___________ 2) ___________ 3) ___________"],
    ["Q4. Full Cost & Funding", "Tuition + Rent + Living + Visa + Lost Salary - Scholarships = Total Risk Check"],
    ["Q5. Evidence & Outcomes", "Employment coverage %, career support, alumni talks, and post-study work rights verified? [  ] Yes"],
  ];
  qs.forEach(([title, prompt]) => {
    doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.roundedRect(14, y, 182, 26, 1.5, 1.5, "FD");
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text(title, 18, y + 8);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.text(doc.splitTextToSize(prompt, 172), 18, y + 15);
    y += 30;
  });

  // Page 2: Weighted Scorecard
  doc.addPage();
  drawHeaderFooter(doc, "MBA WIZARDS | MBA DECISION SCORECARD", 2, TOTAL, "2. Weighted Programme Comparison Scorecard");
  y = 32;
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.text("Lock your weights BEFORE scoring each school (1 to 5). Multiply Score x Weight for objective comparison.", 14, y);
  y += 6;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.rect(14, y, 182, 9.5, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.8);
  doc.text("Factor", 17, y + 6.2);
  doc.text("Weight", 54, y + 6.2);
  doc.text("School A", 82, y + 6.2);
  doc.text("School B", 112, y + 6.2);
  doc.text("Evidence / Date Checked", 142, y + 6.2);
  y += 9.5;
  const weights = [
    ["Fit with goal", "25%"],
    ["Format", "20%"],
    ["Total cost", "20%"],
    ["Learning approach", "15%"],
    ["Career support", "10%"],
    ["Location", "10%"],
    ["WEIGHTED TOTAL", "100%"],
  ];
  weights.forEach(([f, w], idx) => {
    const isTotal = idx === 6;
    doc.setFillColor(isTotal ? 238 : idx % 2 === 0 ? 248 : 255, isTotal ? 242 : idx % 2 === 0 ? 250 : 255, isTotal ? 255 : idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 13, "FD");
    doc.setTextColor(isTotal ? brandBlue[0] : primary[0], isTotal ? brandBlue[1] : primary[1], isTotal ? brandBlue[2] : primary[2]);
    doc.setFont("helvetica", isTotal ? "bold" : "normal");
    doc.setFontSize(8);
    doc.text(f, 17, y + 8);
    doc.text(w, 54, y + 8);
    y += 13;
  });

  // Page 3: 3-Scenario Cost Calculator
  doc.addPage();
  drawHeaderFooter(doc, "MBA WIZARDS | MBA DECISION SCORECARD", 3, TOTAL, "3. Full Cost & 3-Scenario Stress Test");
  y = 32;
  const costLines = [
    "• Tuition Fee (e.g., CityUHK 2027/28 Weekday Non-local est. HK$560,000): ____________",
    "• Rent, Utilities, Food & MTR Transit: ____________",
    "• Visa, Travel, Health Insurance, Books & Study Trips: ____________",
    "• Lost Salary During Study + Loan Interest + FX Buffer: ____________",
    "• LESS Scholarships / Sponsorship: ( - ) ____________",
  ];
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 54, 2, 2, "FD");
  let cy = y + 9;
  costLines.forEach((cl) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(cl, 18, cy);
    cy += 9;
  });

  y += 62;
  const scenarios = [
    ["Expected Case", "Normal job search timeline & expected post-MBA compensation."],
    ["Slower Case", "3–6 months extra job search; modest compensation growth."],
    ["Difficult Case", "Longer search + NO immediate salary increase — can you still pay loans safely?"],
  ];
  scenarios.forEach(([s, d]) => {
    doc.setFillColor(239, 246, 255);
    doc.setDrawColor(191, 219, 254);
    doc.roundedRect(14, y, 182, 16, 1.5, 1.5, "FD");
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text(s, 18, y + 7);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.text(d, 52, y + 7);
    y += 20;
  });

  // Page 4: 30-Day Plan & CTA
  doc.addPage();
  drawHeaderFooter(doc, "MBA WIZARDS | MBA DECISION SCORECARD", 4, TOTAL, "4. 30-Day Action Plan & Next Steps");
  y = 32;
  const plan = [
    "• Days 1–7: Write your career goal & read 5–10 target job descriptions.",
    "• Days 8–14: Speak with professionals in target roles & shortlist programmes.",
    "• Days 15–21: Compare curriculum, format, eligibility, and full 3-scenario cost.",
    "• Days 22–30: Attend info sessions, speak with alumni, and score each option.",
  ];
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 44, 2, 2, "FD");
  let py = y + 9;
  plan.forEach((p) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.text(p, 18, py);
    py += 9;
  });

  y = 92;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.roundedRect(14, y, 182, 70, 2.5, 2.5, "F");
  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Plan Your Next Step with MBA Wizards", 20, y + 12);
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text("Bring your answers to these five questions and talk them through with MBA Wizards.", 20, y + 21);
  doc.text("• Book Online: https://www.mbawizards.co.in/contact-us", 20, y + 32);
  doc.text("• Call / WhatsApp: +91 98115 66490  |  Website: https://www.mbawizards.co.in", 20, y + 39);
  doc.setTextColor(148, 163, 184);
  doc.setFontSize(7.2);
  doc.text("Programme details checked against CityUHK pages in Dec 2026. Does not imply partnership or endorsement.", 20, y + 58);

  saveBoth(doc, "five-questions-before-choosing-an-mba");
}

// =====================================================================
// 3. MBA SKILLS GAP PLANNER (4 PAGES)
// =====================================================================
function generateMbaSkillsPlanner() {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const TOTAL = 4;

  drawHeaderFooter(doc, "MBA WIZARDS | MBA SKILLS GAP PLANNER", 1, TOTAL, "1. MBA Core Skills Self-Rating Grid");
  let y = 32;
  const skills = [
    "Finance & Capital Budgeting",
    "Financial Accounting & Statements",
    "Marketing & Customer Segmentation",
    "Corporate & Competitive Strategy",
    "Operations & Supply Chain",
    "Business Analytics & Decision Modelling",
    "Artificial Intelligence & Info Systems",
    "Leadership, Teamwork & Communication",
    "Ethics, Governance & Sustainability (ESG)",
  ];
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.rect(14, y, 182, 9, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("MBA Skill Domain", 17, y + 6);
  doc.text("Current (1–5)", 106, y + 6);
  doc.text("Target (1–5)", 138, y + 6);
  doc.text("Priority (H/M/L)", 168, y + 6);
  y += 9;
  skills.forEach((sk, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 11.5, "FD");
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(sk, 17, y + 7.5);
    doc.text("[  / 5 ]", 108, y + 7.5);
    doc.text("[  / 5 ]", 140, y + 7.5);
    doc.text("[     ]", 172, y + 7.5);
    y += 11.5;
  });

  // Page 2: Course Mapping Grid (Max 3 Goals)
  doc.addPage();
  drawHeaderFooter(doc, "MBA WIZARDS | MBA SKILLS GAP PLANNER", 2, TOTAL, "2. Personal Learning Plan & Course Mapping (Top 3 Goals)");
  y = 32;
  for (let g = 1; g <= 3; g++) {
    doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.roundedRect(14, y, 182, 54, 2, 2, "FD");
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text(`Learning Goal #${g}: ___________________________________________________________`, 18, y + 9);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text("• Starting Evidence (where I struggle today): ______________________________________", 18, y + 18);
    doc.text("• Course / Elective (e.g., Corporate Finance / AI in Business): ________________________", 18, y + 27);
    doc.text("• Practice Opportunity & Feedback Partner: _________________________________________", 18, y + 36);
    doc.text("• Proof of Progress (project / 1-page memo / model): ________________________________", 18, y + 45);
    y += 60;
  }

  // Page 3: Decision Record & Monthly Review Prompts
  doc.addPage();
  drawHeaderFooter(doc, "MBA WIZARDS | MBA SKILLS GAP PLANNER", 3, TOTAL, "3. Decision Record & Monthly Review Prompts");
  y = 32;
  const prompts = [
    "1. What decision must be made, and by when?",
    "2. What do we know vs what are we assuming?",
    "3. What is the main risk, and what would change our mind?",
    "4. Which peer feedback did I ask for this month, and what one behaviour will I change?",
    "5. Which concept from class did I apply directly at work?",
  ];
  doc.setFillColor(239, 246, 255);
  doc.setDrawColor(191, 219, 254);
  doc.roundedRect(14, y, 182, 60, 2, 2, "FD");
  let py = y + 10;
  prompts.forEach((p) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.text(p, 18, py);
    py += 10;
  });

  // Page 4: Next Steps
  doc.addPage();
  drawHeaderFooter(doc, "MBA WIZARDS | MBA SKILLS GAP PLANNER", 4, TOTAL, "4. Matching Your Goals to MBA Options");
  y = 34;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.roundedRect(14, y, 182, 72, 2.5, 2.5, "F");
  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Talk to MBA Wizards", 20, y + 12);
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(
    "If you want help matching your learning goals to MBA programmes (including CityUHK MBA\nand global business schools), contact MBA Wizards.",
    20,
    y + 21
  );
  doc.text("• Book Online: https://www.mbawizards.co.in/contact-us", 20, y + 36);
  doc.text("• Call / WhatsApp: +91 98115 66490  |  Website: https://www.mbawizards.co.in", 20, y + 43);
  doc.setTextColor(148, 163, 184);
  doc.setFontSize(7.2);
  doc.text("No shortcuts, no guarantees. Programme details checked in Dec 2026 and may change.", 20, y + 60);

  saveBoth(doc, "what-does-an-mba-help-you-learn");
}

generateKowloonTongKit();
generateMbaDecisionScorecard();
generateMbaSkillsPlanner();
