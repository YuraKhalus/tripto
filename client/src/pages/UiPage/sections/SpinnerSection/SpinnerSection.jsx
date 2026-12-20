import { Spinner } from '../../../../components/ui/Spinner/Spinner.jsx';
import { Frame } from '../../Frame/Frame.jsx';
import styles from './SpinnerSection.module.css';

// У макеті 20 — у 6 кольорах; колір задаємо обгортці, Spinner бере його як currentColor
const SMALL_COLORS = [
  'var(--color-primary-800)',
  'var(--color-neutral-900)',
  'var(--color-neutral-400)',
  'var(--color-primary-700)',
  'var(--color-neutral-700)',
  'var(--color-neutral-500)',
];

export function SpinnerSection() {
  return (
    <section className={styles.showcase}>
      <h2>Spinner</h2>

      <div className={styles.grid}>
        <Frame title="Spinner-Round/60">
          <span className={styles.blue}>
            <Spinner size={60} />
          </span>
        </Frame>

        <Frame title="Spinner-Round/40">
          <span className={styles.blue}>
            <Spinner size={40} />
          </span>
        </Frame>

        <Frame title="Spinner-Round/20">
          {SMALL_COLORS.map((color) => (
            <span key={color} style={{ color }}>
              <Spinner size={20} />
            </span>
          ))}
        </Frame>
      </div>
    </section>
  );
}
