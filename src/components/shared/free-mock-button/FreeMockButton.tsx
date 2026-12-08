import styles from "./FreeMockButton.module.css";

interface FreeMockButtonProps {
  href: string;
  label?: string;
}

export default function FreeMockButton({
  href,
  label = "Free Mock Test",
}: FreeMockButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.mockBtn}
    >
      <span className={styles.blinkDot} aria-hidden="true" />
      <span className={styles.labelText}>{label}</span>
      <span className={styles.arrow} aria-hidden="true">↗</span>
    </a>
  );
}
