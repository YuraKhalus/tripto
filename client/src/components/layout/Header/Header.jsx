import { Link } from 'react-router-dom';
import Logo from '../../../assets/Logo.svg';
import AvatarImage from '../../../assets/Avatar.svg';
import UsFlag from '../../../assets/flags/us.svg';
import { Button } from '../../ui/Button/Button.jsx';
import { SupportIcon } from '../../icons/SupportIcon.jsx';
import { SearchIcon } from '../../icons/SearchIcon.jsx';
import styles from './Header.module.css';

function Brand() {
  return (
    <Link to="/" className={styles.brand}>
      <img src={Logo} alt="Tripto" />
    </Link>
  );
}

function Actions({ loggedIn }) {
  return (
    <div className={styles.actions}>
      <div className={styles.currency}>
        <img src={UsFlag} alt="" />
        <span>USD</span>
      </div>

      <div className={styles.support}>
        <SupportIcon />
      </div>

      {loggedIn ? (
        <div className={styles.avatar}>
          <img src={AvatarImage} alt="Профіль" />
        </div>
      ) : (
        <Button size="xs">Login</Button>
      )}
    </div>
  );
}

// Поки що лише розмітка: справжній пошук (стан, календар, гості) — окремий компонент SearchBar
function SearchBar() {
  return (
    <div className={styles.searchBar}>
      <input placeholder="Location" aria-label="Location" />
      <input placeholder="Check In - Check Out" aria-label="Check In - Check Out" />
      <input placeholder="Add Guest" aria-label="Add Guest" />

      <Button size="xs" iconOnly aria-label="Пошук" className={styles.searchButton}>
        <SearchIcon size={20} />
      </Button>
    </div>
  );
}

export function Header({ search = false, loggedIn = false }) {
  return (
    <header className={styles.header}>
      <Brand />
      {search && <SearchBar />}
      <Actions loggedIn={loggedIn} />
    </header>
  );
}
