import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

import AppStore from '../../../assets/Footer/AppStore.svg';
import GooglePlay from '../../../assets/Footer/GooglePlay.svg';

import Facebook from '../../../assets/Footer/Facebook.svg';
import Instagram from '../../../assets/Footer/Instagram.svg';
import Youtube from '../../../assets/Footer/Youtube.svg';
import Twitter from '../../../assets/Footer/Twitter.svg';

import Visa from '../../../assets/Footer/Visa.svg';
import Mastercard from '../../../assets/Footer/Mastercard.svg';
import PayPal from '../../../assets/Footer/PayPal.svg';
import GooglePay from '../../../assets/Footer/GooglePay.svg';
import ApplePay from '../../../assets/Footer/ApplePay.svg';
import FooterLogo from '../../../assets/Footer/FooterLogo.svg';
import DinersClub from '../../../assets/Footer/DinersClub.svg';
import Stripe from '../../../assets/Footer/Stripe.svg';


const exploreLinks = [
    'Trending Destinations',
    'Summer Hotspots',
    'Winter Getaways',
    'Weekend Deals',
    'Family-Friendly Stays',
];

const propertyLinks = [
    'Hotels',
    'Apartments',
    'Villas',
    'Cabins',
    'Glamping',
    'Domes',
];

const supportLinks = [
    'Help Centre',
    'Live Chat Support',
    'FAQs',
    'Contact Us',
];

function AppStoreBadges() {
  return (
      <div className={styles.appBadges}>
          <a href="https://www.apple.com/app-store/">
              <img src={AppStore} alt="Download on App Store" />
          </a>

          <a href="https://play.google.com/store">
              <img src={GooglePlay} alt="Get it on Google Play" />
          </a>
      </div>
  );
}

function FooterLinks({ title, links }) {
    return (
        <div className={styles.column}>
            <h3>{title}</h3>

            <ul>
                {links.map((link) => (
                    <li key={link}>
                        <Link to="/search">{link}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function SocialLinks() {
  return (
      <div className={styles.socials}>
          <a href="https://facebook.com/">
              <img src={Facebook} alt="Facebook" />
          </a>

          <a href="https://instagram.com/">
              <img src={Instagram} alt="Instagram" />
          </a>

          <a href="https://youtube.com/">
              <img src={Youtube} alt="YouTube" />
          </a>

          <a href="https://twitter.com/">
              <img src={Twitter} alt="Twitter" />
          </a>
      </div>
  );
}

function PaymentMethods() {
  return (
      <div className={styles.payments}>
          <img src={Visa} alt="Visa" />
          <img src={DinersClub} alt="Diners Club" />
          <img src={Mastercard} alt="Mastercard" />
          <img src={Stripe} alt="Stripe" />
          <img src={PayPal} alt="PayPal" />
          <img src={GooglePay} alt="Google Pay" />
          <img src={ApplePay} alt="Apple Pay" />
      </div>
  );
}

export function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>

                <div className={styles.footerTop}>

                    <div className={styles.brandColumn}>
                    <Link to="/" className={styles.logo}>
                        <img src={FooterLogo} alt="Tripto" />
                    </Link>

                        <p className={styles.description}>
                            We help you find and book the perfect stay
                            from cozy guesthouses to top hotels-with
                            ease, trust, and the best deals.
                        </p>

                        <h3 className={styles.downloadTitle}>
                            Download Our App
                        </h3>

                        <AppStoreBadges />
                    </div>

                    <FooterLinks
                        title="Explore"
                        links={exploreLinks}
                    />

                    <FooterLinks
                        title="Property Types"
                        links={propertyLinks}
                    />

                    <FooterLinks
                        title="Support"
                        links={supportLinks}
                    />

                    <div className={styles.column}>
                        <h3>Get In Touch</h3>

                        <a href="tel:+1800123456">
                            +1 (800) 123-456
                        </a>

                        <a href="mailto:support@tripto.com">
                            support@tripto.com
                        </a><SocialLinks />
                    </div>
                </div>

                <div className={styles.footerBottom}>
                    <p>© 2027 Tripto. All rights reserved.</p>

                    <PaymentMethods />
                </div>

            </div>
        </footer>
    );
}
