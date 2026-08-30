import './lesson-panel.css';

export type PanelHand = 'right' | 'left';

export interface LessonPanelProps {
  /** Key or scale name, e.g. "C Major". */
  keyName: string;
  /** One or both hands. Order is respected: ['left','right'] reads L→R. */
  hands: PanelHand[];
  /** Anchor note label, e.g. "Middle C". */
  anchorNote: string;
  /** Optional short line under the title, e.g. the lesson name. */
  subtitle?: string;
  onStart?: () => void;
  startLabel?: string;
  disabled?: boolean;
}

/**
 * A deliberately simple palm: the four fingers vary only slightly in height,
 * so it reads as a friendly symbol instead of an anatomical drawing.
 */
const HandIcon = ({ mirrored }: { mirrored: boolean }) => (
  <svg
    viewBox="0 0 146 158"
    className="lp-hand__icon"
    style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
    fill="none"
    stroke="currentColor"
    strokeWidth="3.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      className="lp-hand__silhouette"
      d="M43 96 31 84c-6-6-15-6-21 0-6 6-6 15 0 22l24 30c8 10 18 15 32 15h21c32 0 51-20 51-54V43c0-7-5-12-12-12s-12 5-12 12v31-38c0-7-5-12-12-12s-12 5-12 12v34-40c0-7-5-12-12-12s-12 5-12 12v40-34c0-7-5-12-12-12s-12 5-12 12v63"
    />
  </svg>
);

/**
 * The pre-drill card. Reading order is key → hand → starting note → Start.
 * The hand is the dominant visual cue and its name sits inside the palm.
 */
export function LessonPanel({
  keyName,
  hands,
  anchorNote,
  subtitle,
  onStart,
  startLabel = 'Start',
  disabled = false,
}: LessonPanelProps) {
  const bothHands = hands.length > 1;
  const handLabel = bothHands
    ? 'Both Hands'
    : hands[0] === 'left'
      ? 'Left Hand'
      : 'Right Hand';

  return (
    <section className="lp" aria-label={`${keyName}, ${handLabel}, start on ${anchorNote}`}>
      <header className="lp__head">
        <span className="lp__eyebrow">Key</span>
        <h1 className="lp__title">{keyName}</h1>
        {subtitle ? <p className="lp__subtitle">{subtitle}</p> : null}
      </header>

      <div className={`lp-placement${bothHands ? ' lp-placement--pair' : ''}`}>
        <div className="lp-placement__figures" aria-hidden="true">
          {hands.map((hand) => (
            <span
              key={hand}
              className={`lp-placement__figure lp-placement__figure--${hand}`}
            >
              <HandIcon mirrored={hand === 'left'} />
              <span className="lp-placement__figure-label">
                {hand === 'left' ? 'Left Hand' : 'Right Hand'}
              </span>
            </span>
          ))}
        </div>

        <div className="lp-placement__copy">
          <span className="lp-placement__anchor">
            <span>Start on</span>
            <b>{anchorNote}</b>
          </span>
        </div>
      </div>

      {onStart ? (
        <button type="button" className="lp__start" onClick={onStart} disabled={disabled}>
          <span className="lp__start-dot" aria-hidden="true" />
          {startLabel}
        </button>
      ) : null}
    </section>
  );
}

export default LessonPanel;
