'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './UniTracker.module.css';

const CYCLE_CARDS = [
  {
    tag: 'Dashboard',
    title: 'Per-Tracker Progress & Outcomes',
    image: '/images/unitracker/dashboard.png',
    alt: 'UniTracker Student Dashboard showing Milestones, Tasks, Deadlines and Colleges progress',
    desc: 'Track Milestones, Tasks, Deadlines, and Colleges at a glance: total, done, in progress, blocked, overdue, due in 14 days, and completion percentage.',
  },
  {
    tag: 'Milestones',
    title: 'Auto-Generated Milestones & Gates',
    image: '/images/unitracker/milestones.png',
    alt: 'UniTracker Milestones and Gates screen with M1 and M2 targets',
    desc: 'Auto-generated and manual milestones (M1..M12) with phase, gate flag, target vs actual dates, pass criteria, owner, status, and days left.',
  },
  {
    tag: 'WBS Tasks',
    title: 'Natural-Sorted WBS & Dependencies',
    image: '/images/unitracker/tasks.png',
    alt: 'UniTracker WBS Tasks screen with sub-tasks, effort hours and dependencies',
    desc: 'Structured WBS tasks (1.1, 1.2) with sub-tasks, owner, internal target vs official deadline, dependencies, effort hours, % complete, and archived toggle.',
  },
  {
    tag: 'Deadlines',
    title: 'Cycle-Aware Deadlines & IST Sync',
    image: '/images/unitracker/deadlines.jpg',
    alt: 'UniTracker Deadlines and Time Zones screen with Previous Cycle vs Upcoming Cycle',
    desc: 'Intake-aware Previous vs Upcoming cycle mapping, IANA timezone + IST conversion, 30/14/7/2-day reminders, and Official / Expected / Verified tags.',
  },
];

const PLATFORM_PILLARS = [
  {
    title: 'Verified Global University Research',
    text: 'Search any UG, MBA, or PG university across the USA, UK, India, Australia, Germany & beyond — get 8-section reports with official deadlines, eligibility, tuition in local currency & INR, scholarships, and verified source links.',
  },
  {
    title: 'All-in-One Application Workspace',
    text: 'Manage your shortlisted Reach, Target & Likely colleges, auto-generated milestones, step-by-step tasks, cycle-aware deadlines with IST alerts, subject grades, and weekly progress reviews in one place.',
  },
  {
    title: 'Smart Net-Price & Scholarship Clarity',
    text: 'Compare up to 4 universities side by side, track merit scholarships and need-based grants, calculate your true Year-1 net price against your budget, and export clean Excel workbooks anytime.',
  },
  {
    title: 'Built for Students, Parents & Counselors',
    text: 'Collaborate securely with invite-only family and counselor access, automated 30/14/7/2-day deadline reminders, and counselor-guided reviews so every application stays on schedule.',
  },
];

export default function UniTrackerClient() {
  const [heroEntered, setHeroEntered] = useState(false);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setHeroEntered(true), 120);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const els = revealRefs.current.filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealVisible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const setRevealRef = (index: number) => (el: HTMLElement | null) => {
    revealRefs.current[index] = el;
  };

  return (
    <div className={styles.pageWrapper}>
      {/* ═══════════════ HERO SECTION ═══════════════ */}
      <section className={styles.heroSection} aria-label="UniTracker Hero">
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroContainer}>
          <span className={styles.heroBrand}>UniTracker • MBA Wizards AI Tools</span>
          <h1 className={styles.heroTitle}>
            Your Personal{' '}
            <span className={styles.heroTitleAccent}>AI University Application</span>{' '}
            Tracker
          </h1>
          <p className={styles.heroSubtitle}>
            Track official deadlines, tuition &amp; net-price math, scholarships,
            eligibility, WBS tasks, milestones, and grades for any UG/PG &amp; MBA
            university across the USA, UK, India, Australia, Germany &amp; beyond —
            built for students, parents, counselors, and admins.
          </p>

          <div className={styles.heroCtaRow}>
            <a
              href="https://uni-tracker.mbawizards.co.in/login"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryBtn}
            >
              Launch UniTracker →
            </a>
            <a href="#step-1" className={styles.secondaryBtn}>
              See 3-Step Workflow ↓
            </a>
          </div>

          {/* 4-Phone Curved Dotted Journey Stage with Bottom-to-Top Transition */}
          <div className={styles.journeyStage}>
            <svg
              className={styles.journeySvg}
              viewBox="0 0 1100 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M 110 345 C 210 420, 320 410, 395 230 C 460 85, 595 85, 675 185 C 765 290, 885 215, 975 75"
                stroke="#c9a84c"
                strokeOpacity="0.55"
                strokeWidth="4"
                strokeDasharray="10 10"
                strokeLinecap="round"
              />
              <circle cx="110" cy="345" r="10" fill="#c9a84c" fillOpacity="0.9" />
              <path
                d="M110 364C102.5 364 96.5 370 96.5 377.5C96.5 387.5 110 401 110 401C110 401 123.5 387.5 123.5 377.5C123.5 370 117.5 364 110 364ZM110 382.5C107.2 382.5 105 380.3 105 377.5C105 374.7 107.2 372.5 110 372.5C112.8 372.5 115 374.7 115 377.5C115 380.3 112.8 382.5 110 382.5Z"
                fill="#c9a84c"
              />
              <circle cx="975" cy="75" r="10" fill="#05164d" fillOpacity="0.9" />
            </svg>

            <div className={styles.journeyGrid}>
              {/* Step 1 Phone */}
              <div className={styles.journeyStepCol}>
                <div className={styles.journeyStepLabel}>
                  <span className={styles.journeyStepTitle}>Step 1</span>
                  <span className={styles.journeyStepSub}>Register &amp; Onboard</span>
                </div>
                <div
                  className={`${styles.heroPhoneFrame} ${styles.heroPhoneStart} ${styles.delay1} ${
                    heroEntered ? styles.heroPhoneVisible : ''
                  }`}
                >
                  <img
                    src="/images/unitracker/login.png"
                    alt="UniTracker Sign in for Student, Parent, Counselor and Admin Login"
                  />
                </div>
              </div>

              {/* Step 2 Two Phones */}
              <div className={styles.journeyStepCol}>
                <div className={styles.journeyStepLabel}>
                  <span className={styles.journeyStepTitle}>Step 2</span>
                  <span className={styles.journeyStepSub}>Research &amp; Track</span>
                </div>
                <div className={styles.step2PhonesRow}>
                  <div
                    className={`${styles.heroPhoneFrame} ${styles.heroPhoneStart} ${styles.delay2} ${
                      heroEntered ? styles.heroPhoneVisible : ''
                    }`}
                  >
                    <img
                      src="/images/unitracker/search.png"
                      alt="UniTracker University Search and Full AI Report"
                    />
                  </div>
                  <div
                    className={`${styles.heroPhoneFrame} ${styles.heroPhoneStart} ${styles.delay3} ${
                      heroEntered ? styles.heroPhoneVisible : ''
                    }`}
                  >
                    <img
                      src="/images/unitracker/dashboard.png"
                      alt="UniTracker Student Dashboard with Milestones, Tasks, Deadlines and Colleges"
                    />
                  </div>
                </div>
              </div>

              {/* Step 3 Phone */}
              <div className={styles.journeyStepCol}>
                <div className={styles.journeyStepLabel}>
                  <span className={styles.journeyStepTitle}>Step 3</span>
                  <span className={styles.journeyStepSub}>Compare &amp; Apply</span>
                </div>
                <div
                  className={`${styles.heroPhoneFrame} ${styles.heroPhoneStart} ${styles.delay4} ${
                    heroEntered ? styles.heroPhoneVisible : ''
                  }`}
                >
                  <img
                    src="/images/unitracker/colleges.jpg"
                    alt="UniTracker Colleges, Net Price and AI Research screen"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ STEP 1 SECTION ═══════════════ */}
      <section id="step-1" className={styles.stepSectionWhite}>
        <div
          ref={setRevealRef(0)}
          className={`${styles.stepContainer} ${styles.stepTwoCol} ${styles.revealUp}`}
        >
          <div>
            <div className={styles.stepBadgeWrap}>
              <span className={styles.stepBadgeWord}>Step</span>
              <span className={styles.stepBadgeNum}>1</span>
            </div>
            <h2 className={styles.stepHeading}>
              Admin-approved onboarding &amp; AI university research worldwide
            </h2>
            <p className={styles.stepDesc}>
              Students, Parents, and Counselors register with verified phone &amp; email,
              approved by Admin before access. Set your target country, degree (UG/PG/MBA),
              intake, curriculum, GMAT/GRE/SAT, English scores, and Year-1 net price target —
              then search any university worldwide even with short names or typos.
            </p>
            <ul className={styles.stepBulletList}>
              <li className={styles.stepBulletItem}>
                <span className={styles.stepBulletDot}>✓</span>
                <span>
                  <strong>8-Section AI Web Report:</strong> Overview, Eligibility,
                  Requirements, Deadlines, Cost (original currency + INR), Scholarships,
                  Financial Aid &amp; How to Apply.
                </span>
              </li>
              <li className={styles.stepBulletItem}>
                <span className={styles.stepBulletDot}>✓</span>
                <span>
                  <strong>Compare &amp; 1-Click Add:</strong> Compare up to 4 universities,
                  export PDFs, and add to your tracker with automatic deduplication.
                </span>
              </li>
              <li className={styles.stepBulletItem}>
                <span className={styles.stepBulletDot}>✓</span>
                <span>
                  <strong>Invite-Based Sharing:</strong> Approved students invite Parents or
                  Counselors via hashed, expiring, single-use links.
                </span>
              </li>
            </ul>
          </div>

          <div className={styles.compositeStage}>
            <div className={styles.compositeBlob} aria-hidden="true" />
            <div className={styles.laptopFrame}>
              <div className={styles.laptopTopBar}>
                <span className={styles.laptopDot} />
                <span className={styles.laptopDot} />
                <span className={styles.laptopDot} />
              </div>
              <div className={styles.laptopScreen}>
                <img
                  src="/images/unitracker/search.png"
                  alt="UniTracker AI University Search interface"
                />
              </div>
              <div className={styles.laptopBase} />
            </div>
            <div className={styles.overlayPhone}>
              <img
                src="/images/unitracker/login.png"
                alt="UniTracker mobile Sign in screen"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ STEP 2 SECTION (CIRCULAR CYCLE) ═══════════════ */}
      <section id="step-2" className={styles.stepSectionAlt}>
        <div
          ref={setRevealRef(1)}
          className={`${styles.stepContainer} ${styles.revealUp}`}
        >
          <div className={styles.cycleHeaderRow}>
            <div className={styles.stepBadgeWrap} style={{ marginBottom: 0 }}>
              <span className={styles.stepBadgeWord}>Step</span>
              <span className={styles.stepBadgeNum}>2</span>
            </div>
            <div className={styles.cycleLabelTop} style={{ marginBottom: 0 }}>
              Plan &amp; Track Deadlines ↻
            </div>
          </div>

          <div className={styles.cycleBoard}>
            <svg
              className={styles.cycleRingSvg}
              viewBox="0 0 600 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M 140 90 C 260 20, 380 25, 470 105"
                stroke="#05164d"
                strokeOpacity="0.18"
                strokeWidth="16"
                strokeLinecap="round"
              />
              <path
                d="M 465 320 C 350 400, 220 395, 130 315"
                stroke="#c9a84c"
                strokeOpacity="0.28"
                strokeWidth="16"
                strokeLinecap="round"
              />
            </svg>

            {CYCLE_CARDS.map((card) => (
              <div key={card.tag} className={styles.cycleItem}>
                <div className={styles.cycleThumb}>
                  <img src={card.image} alt={card.alt} />
                </div>
                <div className={styles.cycleTextCol}>
                  <span className={styles.cycleTag}>{card.tag}</span>
                  <span className={styles.cycleTitle}>{card.title}</span>
                  <p className={styles.cycleCopy}>{card.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.cycleCenterBanner}>
            <h2 className={styles.stepHeading} style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)', marginBottom: '10px' }}>
              Continuously track every milestone, WBS task, deadline &amp; grade
            </h2>
            <p className={styles.stepDesc} style={{ marginBottom: 0 }}>
              Switch any shortlisted university from the top navbar to filter your
              entire workspace by college. Official deadlines sync to IST with
              30/14/7/2-day reminders, while subject-wise grades (A* to U) track
              predicted vs final changes automatically.
            </p>
          </div>

          <div className={styles.cycleLabelBottom}>
            ↻ Develop Profile &amp; Stay Ahead
          </div>
        </div>
      </section>

      {/* ═══════════════ STEP 3 SECTION ═══════════════ */}
      <section id="step-3" className={styles.stepSectionWhite}>
        <div
          ref={setRevealRef(2)}
          className={`${styles.stepContainer} ${styles.stepTwoCol} ${styles.revealUp}`}
        >
          <div>
            <div className={styles.stepBadgeWrap}>
              <span className={styles.stepBadgeWord}>Step</span>
              <span className={styles.stepBadgeNum}>3</span>
            </div>
            <h2 className={styles.stepHeading}>
              Compare net price, log weekly reviews &amp; export Excel workbooks
            </h2>
            <p className={styles.stepDesc}>
              Organize Reach, Target, and Likely colleges with live Net Price math
              (Cost − Merit − Need Grant, showing &ldquo;Awaiting offer&rdquo; until
              aid is entered), log weekly progress reviews, and sync everything via
              formula-preserving Excel (.xlsx) import/export.
            </p>
            <ul className={styles.stepBulletList}>
              <li className={styles.stepBulletItem}>
                <span className={styles.stepBulletDot}>✓</span>
                <span>
                  <strong>Colleges &amp; Net Price:</strong> Track application, portfolio,
                  recommendations, school report, test scores, FAFSA/CSS status &amp;
                  credit policies.
                </span>
              </li>
              <li className={styles.stepBulletItem}>
                <span className={styles.stepBulletDot}>✓</span>
                <span>
                  <strong>Excel .xlsx Import &amp; Export:</strong> Upload existing
                  spreadsheets with instant preview &amp; validation, or download
                  formula-ready .xlsx workbooks anytime.
                </span>
              </li>
              <li className={styles.stepBulletItem}>
                <span className={styles.stepBulletDot}>✓</span>
                <span>
                  <strong>Weekly Review &amp; Grades:</strong> Log essays, portals,
                  wellbeing &amp; next action owners alongside A*–U grade eligibility checks.
                </span>
              </li>
            </ul>
          </div>

          <div className={styles.compositeStage}>
            <div className={styles.compositeBlob} aria-hidden="true" />
            <div className={styles.laptopFrame}>
              <div className={styles.laptopTopBar}>
                <span className={styles.laptopDot} />
                <span className={styles.laptopDot} />
                <span className={styles.laptopDot} />
              </div>
              <div className={styles.laptopScreen}>
                <img
                  src="/images/unitracker/colleges.jpg"
                  alt="UniTracker Colleges and Net Price comparison screen"
                />
              </div>
              <div className={styles.laptopBase} />
            </div>
            <div className={styles.overlayPhone}>
              <img
                src="/images/unitracker/excel-import-export.png"
                alt="UniTracker Excel Import and Export screen"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ WHAT UNITRACKER PROVIDES ═══════════════ */}
      <section className={styles.pillarsSection} aria-label="What UniTracker Provides">
        <div
          ref={setRevealRef(3)}
          className={`${styles.revealUp}`}
        >
          <div className={styles.pillarsHeader}>
            <span className={styles.pillarsEyebrow}>Everything You Need in One Place</span>
            <h2 className={styles.stepHeading}>
              What UniTracker Provides for Students, Parents &amp; Counselors
            </h2>
          </div>

          <div className={styles.pillarsGrid}>
            {PLATFORM_PILLARS.map((pillar) => (
              <div key={pillar.title} className={styles.pillarCard}>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarText}>{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ BOTTOM CTA ═══════════════ */}
      <section className={styles.bottomCtaSection}>
        <div className={styles.stepContainer}>
          <h2 className={styles.bottomCtaTitle}>Start Using UniTracker Today!</h2>
          <p className={styles.bottomCtaSub}>
            Get guided access for students, parents, and counselors — powered by
            verified university data and MBA Wizards admissions counseling.
          </p>
          <div className={styles.heroCtaRow} style={{ marginBottom: 0 }}>
            <a
              href="https://uni-tracker.mbawizards.co.in/login"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryBtn}
            >
              Launch UniTracker →
            </a>
            <Link href="/career-intelligence" className={styles.secondaryBtn}>
              Explore Career Intelligence
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
