import Logo from '../../../assets/Logo.svg';
import AvatarImage from '../../../assets/Avatar.svg';
import styles from './Header.module.css';
import { Link } from 'react-router-dom';

const FLAG = 'https://flagcdn.com/w40/us.png';

function SupportIcon() {
    return (
        <svg viewBox="0 0 24 24" className={styles.supportIcon} fill="none">
            <path d="M4 13V11a8 8 0 0 1 16 0v2"
                stroke="currentColor" strokeWidth="1.7" />
            <rect x="2.5" y="12" width="4" height="7" rx="2"
                stroke="currentColor" strokeWidth="1.7" />
            <rect x="17.5" y="12" width="4" height="7" rx="2"
                stroke="currentColor" strokeWidth="1.7" />
        </svg>
    );
}

function SearchIcon() {
    return (
        <svg viewBox="0 0 24 24" className={styles.searchIcon} fill="none">
            <circle cx="10.5" cy="10.5" r="6.5"
                stroke="currentColor" strokeWidth="1.8" />
            <path d="m15.5 15.5 5 5"
                stroke="currentColor" strokeWidth="1.8" />
        </svg>
    );
}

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

function HeaderRow({ search = false, loggedIn = false }) {
    return (
        <header className={styles.header}>
            <Brand />

            <Navigation />

            {search && <SearchBar />}

            <Actions loggedIn={loggedIn} />
        </header>
    );
}

export function Header() {
    return (
        <div className={styles.headerList}>
            <HeaderRow />
            <HeaderRow loggedIn />
            <HeaderRow search />
            <HeaderRow search loggedIn />
        </div>
    );
}