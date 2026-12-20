import { Header } from '../../../../components/layout/Header/Header.jsx';
import { Frame } from '../../Frame/Frame.jsx';
import styles from './HeaderSection.module.css';

// Варіанти хедера з макета: з пошуком чи без, гість чи залогінений
const VARIANTS = [
  { title: 'Header', props: {} },
  { title: 'Header/Logged in', props: { loggedIn: true } },
  { title: 'Header/Search', props: { search: true } },
  { title: 'Header/Search/Logged in', props: { search: true, loggedIn: true } },
];

export function HeaderSection() {
  return (
    <section className={styles.showcase}>
      <h2>Header</h2>
      {VARIANTS.map(({ title, props }) => (
        <Frame key={title} title={title}>
          <div className={styles.full}>
            <Header {...props} />
          </div>
        </Frame>
      ))}
    </section>
  );
}
