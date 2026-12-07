"use client";

interface OpenDemoButtonProps {
  label: string;
  className?: string;
}

export default function OpenDemoButton({ label, className }: OpenDemoButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("open-book-demo"))}
      className={className}
    >
      {label}
    </button>
  );
}
