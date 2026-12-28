interface ProgressBarProps {
  /** Valeur entre 0 et 100. */
  value: number;
  label: string;
  tone?: 'indigo' | 'gold' | 'green';
  showValue?: boolean;
}

/** Barre de progression accessible (role progressbar). */
export function ProgressBar({
  value,
  label,
  tone = 'indigo',
  showValue = false,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="progress">
      <div
        className={`progress-track progress-track--${tone}`}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
      >
        <span className="progress-fill" style={{ width: `${clamped}%` }} />
      </div>
      {showValue && <span className="progress-value">{clamped} %</span>}
    </div>
  );
}
