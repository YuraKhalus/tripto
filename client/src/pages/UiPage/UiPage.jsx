import { FormSection } from './sections/FormSection.jsx';
import styles from './UiPage.module.css';

export function UiPage() {
    return (
        <div className={styles.page}>
            <FormSection />
        </div>
    );
}
