const { jsPDF } = require("jspdf");
const fs = require("fs");
const path = require("path");

function createHkBusinessHubPdf() {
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
  const TOTAL_PAGES = 4;

  function addHeaderFooter(pageNum, title) {
    // Top Bar
    doc.setFillColor(primary[0], primary[1], primary[2]);
    doc.rect(0, 0, 210, 14, "F");

    doc.setFillColor(accentGold[0], accentGold[1], accentGold[2]);
    doc.rect(0, 14, 210, 1.2, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text("MBA WIZARDS | HONG KONG INTERNATIONAL BUSINESS HUB BRIEFING (2026–2027)", 14, 9.5);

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
    doc.text("MBA Wizards x CityUHK Awareness Series | Verified Dec 3, 2026 | mbawizards.co.in", 14, 292);
    doc.text("Global Financial Centre & Business Career Briefing", 196, 292, { align: "right" });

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
  // PAGE 1: EXECUTIVE BRIEFING & GFCI 40 + IPO SURGE
  // ==========================================
  addHeaderFooter(1, "1. Why Hong Kong Is an International Business Hub");

  // Hero Card
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.roundedRect(14, 28, 182, 34, 2.5, 2.5, "F");

  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Hong Kong International Business Hub: 2026–2027 Briefing", 20, 38);

  doc.setTextColor(241, 245, 249);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(
    "Verified macro data on GFCI 40 rankings, HKEX record IPO activity, 8.25% two-tiered tax,\nHKD-USD currency peg, HK$42.2T AUM, and how CityUHK trains global business leaders.",
    20,
    45
  );

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.text("DATA AS OF DEC 2026 | Sources: Z/Yen GFCI 40, HKSAR Gov, KPMG, InvestHK, HKMA, CityUHK", 20, 57);

  // Pillar 1 & 2
  let y = 68;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Pillar 1: Top-Three Global Financial Centre (GFCI 40, Sept 2026)", 14, y);

  y += 5;
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 34, 1.5, 1.5, "FD");
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("• Global Rank: #3 worldwide (756 points) out of 117 centres — 1 point behind London, 5 behind New York.", 18, y + 7);
  doc.text("• Asia-Pacific Rank: #1 in Asia-Pacific for the fourth consecutive year, ahead of Singapore.", 18, y + 14);
  doc.text("• #1 Worldwide Categories: Ranked 1st globally for Fintech offerings & Financial Sector Development.", 18, y + 21);
  doc.text("• #2 Worldwide Categories: Ranked 2nd globally for Human Capital, Business Environment & Infrastructure.", 18, y + 28);

  // Pillar 2: Capital Markets & IPOs
  y += 42;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Pillar 2: World-Class Capital Markets & Record IPO Activity (HKEX)", 14, y);

  y += 5;
  doc.setFillColor(239, 246, 255);
  doc.setDrawColor(191, 219, 254);
  doc.roundedRect(14, y, 182, 42, 1.5, 1.5, "FD");
  doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("2025–2026 IPO Momentum (KPMG & Fortune Data):", 18, y + 7);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("• 2025 Full Year: #1 global IPO chart position — HK$272.1B (~US$34.3B), ~3x the 2024 total.", 18, y + 14);
  doc.text("• 2026 Q1–Q3 (First 9 Months): Strongest on record — 116 listings raising >HK$388 billion (#2 globally).", 18, y + 21);
  doc.text("• Growth Engine: A+H dual listings & high-tech sectors (AI, semiconductors, robotics = >50% of proceeds).", 18, y + 28);
  doc.text("• MBA Career Relevance: Deep pipeline in Investment Banking, Equity Research, Compliance & Corp Finance.", 18, y + 35);

  // Pillar 3 & 4 Summary
  y += 50;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Pillars 3 & 4: Tax Certainty & Currency Stability", 14, y);

  y += 5;
  doc.setFillColor(240, 253, 244);
  doc.setDrawColor(187, 247, 208);
  doc.roundedRect(14, y, 182, 38, 1.5, 1.5, "FD");
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("• Two-Tiered Profits Tax (InvestHK / IRD): 8.25% on first HK$2M of profits; 16.5% above that.", 18, y + 7);
  doc.text("• Zero Hidden Taxes: No capital gains tax, no tax on dividends, no estate tax, no VAT/sales tax.", 18, y + 14);
  doc.text("• Duty-Free Port: Streamlined cross-border trade and regional headquarters operations.", 18, y + 21);
  doc.text("• USD Currency Peg (Since Oct 17, 1983): HKMA Linked Exchange Rate System holds HK$7.75–7.85 per USD.", 18, y + 28);

  // ==========================================
  // PAGE 2: SUPER-CONNECTOR, WEALTH MANAGEMENT & CHALLENGES
  // ==========================================
  doc.addPage();
  addHeaderFooter(2, "2. Super-Connector Role, Wealth Management & Risks");

  y = 30;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Pillar 5: The 'Super-Connector' Between Mainland China & Global Markets", 14, y);

  y += 5;
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 38, 1.5, 1.5, "FD");
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  const superText =
    "Hong Kong operates under a common-law legal tradition with its own courts and regulators while sitting adjacent to the world's second-largest economy. Mainland firms list in Hong Kong for global expansion, while multinationals use Hong Kong as their gateway into Mainland China and APAC. CityUHK Dean Prof. Stephen Shum notes this 'super-connector' role requires agile, tech-savvy, globally minded leaders.";
  doc.text(doc.splitTextToSize(superText, 174), 18, y + 8);

  y += 46;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Pillar 6: Wealth Management (HK$42.2T AUM) & Institutional Confidence", 14, y);

  y += 5;
  doc.setFillColor(238, 242, 255);
  doc.setDrawColor(199, 210, 254);
  doc.roundedRect(14, y, 182, 34, 1.5, 1.5, "FD");
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("• Record Assets Under Management (2025): Rose 20% YoY to HK$42.2 trillion (HKSAR Gov release).", 18, y + 8);
  doc.text("• Institutional Expansion: Asian Infrastructure Investment Bank (AIIB) setting up HK office in 2026.", 18, y + 16);
  doc.text("• Digital Finance & Assets: Fintech leadership driving regtech, digital assets, and cross-border payments.", 18, y + 24);

  y += 42;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Balanced View: Competitive Challenges to Monitor", 14, y);

  y += 5;
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(253, 230, 138);
  doc.roundedRect(14, y, 182, 36, 1.5, 1.5, "FD");
  doc.setTextColor(180, 83, 9);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("Key Realities for Business Professionals & MBA Applicants:", 18, y + 7);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.text("• Razor-Thin GFCI Lead: Hong Kong sits just 1 point ahead of Singapore in GFCI 40.", 18, y + 14);
  doc.text("• Global IPO Competition: Nasdaq led global IPO proceeds in Q1–Q3 2026 after mega US tech listings.", 18, y + 21);
  doc.text("• Living & Housing Costs: High urban density and residential costs require disciplined ROI budgeting.", 18, y + 28);

  // ==========================================
  // PAGE 3: CITYUHK TALENT ECOSYSTEM & 2027 RANKINGS
  // ==========================================
  doc.addPage();
  addHeaderFooter(3, "3. Talent & Education: How CityUHK Trains Business Leaders");

  y = 30;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("City University of Hong Kong (CityUHK) — 2027 Verified Highlights", 14, y);

  y += 5;
  const cityuHighlights = [
    ["QS World University Rankings 2027", "Rose 11 places to #52 Globally."],
    ["THE World University Rankings 2027", "Advanced to #70 Globally."],
    ["International Outlook (THE)", "Named World's Most International University for 3 consecutive years; #1 in HK."],
    ["QS 2027 Business Rankings", "CityUHK MBA ranked #86 Globally & #14 in Asia; all 5 CoB Master's in Asia Top 10."],
    ["MSc Finance & Supply Chain", "MSc Finance and MSc Operations & Supply Chain Management (#2 in Asia)."],
    ["QS International Trade 2027", "CityUHK MBA ranked #27 Globally and #1 in Hong Kong."],
    ["Global Accreditations", "College of Business holds dual AACSB and EQUIS accreditation."],
  ];

  cityuHighlights.forEach(([k, v], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(14, y, 182, 11, "FD");
    doc.setTextColor(brandBlue[0], brandBlue[1], brandBlue[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.text(k, 17, y + 6.8);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.text(v, 68, y + 6.8);
    y += 11;
  });

  y += 10;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Three Practical Advantages for MBA & Business Master's Candidates", 14, y);

  y += 5;
  const advs = [
    "1. Concentrated Industry Access: Investment banks, fintechs, logistics hubs, and consultancies operate within a compact city.",
    "2. Deeply International Classrooms: Highly diverse cohorts prepare you for cross-border leadership across APAC.",
    "3. Career Bridge to Asia: Hong Kong work experience carries immediate credibility across Mainland China, ASEAN, and global HQs.",
  ];
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 34, 1.5, 1.5, "FD");
  let ay = y + 8;
  advs.forEach((a) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(a, 18, ay);
    ay += 8.5;
  });

  // ==========================================
  // PAGE 4: OFFICIAL SOURCES & MBA WIZARDS ADVISORY
  // ==========================================
  doc.addPage();
  addHeaderFooter(4, "4. Official Sources & Plan Your MBA with MBA Wizards");

  y = 30;
  doc.setTextColor(primary[0], primary[1], primary[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Primary Sources Verified (December 2026)", 14, y);

  y += 5;
  const srcList = [
    "• Z/Yen & Long Finance: Global Financial Centres Index 40 (longfinance.net)",
    "• HKSAR Government: GFCI 40 & HK$42.2T AUM Releases (info.gov.hk / news.gov.hk)",
    "• KPMG China & Fortune: 2025 Global IPO Top Rank & 2026 Q3 Review (kpmg.com)",
    "• InvestHK & Inland Revenue Dept: Two-Tiered Profits Tax 8.25% / 16.5% (investhk.gov.hk)",
    "• HKMA: Linked Exchange Rate System HK$7.75–7.85 (hkma.gov.hk)",
    "• CityUHK: QS WUR #52, THE WUR #70, QS Intl Trade #27, AACSB/EQUIS (cityu.edu.hk)",
  ];

  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(14, y, 182, 48, 1.5, 1.5, "FD");
  let sy = y + 8;
  srcList.forEach((s) => {
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.6);
    doc.text(s, 18, sy);
    sy += 6.8;
  });

  // CTA Card
  y = 92;
  doc.setFillColor(primary[0], primary[1], primary[2]);
  doc.roundedRect(14, y, 182, 160, 2.5, 2.5, "F");

  doc.setTextColor(accentGold[0], accentGold[1], accentGold[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Shortlist Top Asian & Global MBAs with MBA Wizards", 20, y + 12);

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  const ctaDesc =
    "Choosing the right business hub, programme, and intake requires rigorous ROI planning. Speak with MBA Wizards' IIT & IIM alumni mentors to evaluate CityUHK, prepare for GMAT/GRE, and craft a standout application.";
  doc.text(doc.splitTextToSize(ctaDesc, 170), 20, y + 20);

  const pillars = [
    { title: "Destination & School Shortlisting", desc: "Compare Hong Kong, Singapore, Europe, and US programs on career ROI and visa fit." },
    { title: "CityUHK MBA Admissions Support", desc: "Profile evaluation, study mode selection, and scholarship positioning guidance." },
    { title: "GMAT Focus & GRE Coaching", desc: "Personalized mentoring to hit competitive 685–735+ scores if required for your track." },
    { title: "Essays & Mock Interviews", desc: "Structured career storytelling and 1-on-1 interview simulations with alumni mentors." },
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
  doc.text("Talk to MBA Wizards Today:", 20, py + 11);

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("• Website: https://www.mbawizards.co.in", 20, py + 18);
  doc.text("• Call / WhatsApp: +91 98115 66490", 20, py + 24);
  doc.text("• Centres: DLF Phase 4 & Sector 50 Gurgaon | Delhi NCR & Live Online", 20, py + 30);

  // Output paths
  const outputDir = path.join(__dirname, "../public/lead-magnets");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const p1Path = path.join(outputDir, "what-makes-hong-kong-an-international-business-hub-guide.pdf");
  const p2Path = path.join(outputDir, "what-makes-hong-kong-an-international-business-hub.pdf");

  const pdfData = doc.output();
  fs.writeFileSync(p1Path, Buffer.from(pdfData, "binary"));
  fs.writeFileSync(p2Path, Buffer.from(pdfData, "binary"));

  console.log("Generated HK Business Hub PDFs successfully:");
  console.log(" - " + p1Path);
  console.log(" - " + p2Path);
}

createHkBusinessHubPdf();
