import { Button } from '../../../../components/ui/Button/Button.jsx';
import { ChevronLeft } from '../../../../components/icons/ChevronLeft.jsx';
import { ChevronRight } from '../../../../components/icons/ChevronRight.jsx';
import { Frame } from '../../Frame/Frame.jsx';
import styles from './ButtonSection.module.css';

const VARIANTS = [
  { variant: 'primary', name: 'Primary Button' },
  { variant: 'secondary', name: 'Secondary Button' },
  { variant: 'text', name: 'Text Button' },
];
const COLORS = [
  { color: 'blue', name: 'Primary Color' },
  { color: 'dark', name: 'Secondary Color' },
];
const SIZES = ['xs', 'sm', 'md', 'lg'];
const STATES = [{}, { disabled: true }, { loading: true }];

export function ButtonSection() {
  return (
    <section className={styles.showcase}>
      <h2>Button</h2>

      <div className={styles.grid}>
        {VARIANTS.flatMap(({ variant, name }) =>
          COLORS.map(({ color, name: colorName }) => (
            <Frame key={`${variant}-${color}`} title={`${name}/${colorName}`}>
              <div className={styles.table}>
                {STATES.map((state, i) =>
                  SIZES.map((size) => (
                    <Button
                      key={`${i}-${size}`}
                      variant={variant}
                      color={color}
                      size={size}
                      startIcon={<ChevronLeft />}
                      endIcon={<ChevronRight />}
                      {...state}
                    >
                      Button
                    </Button>
                  )),
                )}
              </div>
            </Frame>
          )),
        )}

        {VARIANTS.flatMap(({ variant, name }) =>
          COLORS.map(({ color, name: colorName }) => (
            <Frame key={`icon-${variant}-${color}`} title={`${name}/${colorName} · iconOnly`}>
              <div className={styles.table}>
                {[{}, { disabled: true }].map((state, i) =>
                  SIZES.map((size) => (
                    <Button
                      key={`${i}-${size}`}
                      variant={variant}
                      color={color}
                      size={size}
                      iconOnly
                      aria-label="Далі"
                      {...state}
                    >
                      <ChevronRight />
                    </Button>
                  )),
                )}
              </div>
            </Frame>
          )),
        )}
      </div>
    </section>
  );
}
