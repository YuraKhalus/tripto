import Logo from '../../../assets/Logo.svg';
import AvatarImage from '../../../assets/Avatar.svg';
import styles from './Header.module.css';
import { Link } from 'react-router-dom';
import { SupportIcon } from '../../icons/SupportIcon';
import { SearchIcon } from '../../icons/SearchIcon';

const FLAG = 'https://flagcdn.com/w40/us.png';

function Brand() {
  return (
    <Link to="/" className={styles.brand}>
      <img src={Logo} alt="Tripto" />
    </Link>
  );
}

function Navigation() {
    return (
        <nav className={styles.navigation}>
            <Link to="/">Home</Link>
            <Link to="/search">Search</Link>
        </nav>
    );
}

function Actions({ loggedIn }) {
  return (
    <div className={styles.actions}>
      <div className={styles.currency}>
        <img src={FLAG} alt="USA" />
        <span>USD</span>
      </div>

      <div className={styles.support}>
        <SupportIcon />
      </div>

      {loggedIn ? (
        <div className={styles.avatar}>
          <img src={AvatarImage} alt="User profile" />
        </div>
      ) : (
        <button className={styles.login}>Login</button>
      )}
    </div>
  );
}

function SearchBar() {
  return (
    <div className={styles.searchBar}>
      <input placeholder="Location" />

      <input placeholder="Check In - Check Out" />

      <input placeholder="Add Guest" />

      <button className={styles.searchButton}>
        <SearchIcon />
      </button>
    </div>
  );
}

export function Header({ search = false, loggedIn = false }) {
  return (
    <header className={styles.header}>
      <Brand />

            <Navigation />

      {search && <SearchBar />}

      <Actions loggedIn={loggedIn} />
    </header>
  );
}
