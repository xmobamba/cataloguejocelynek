import styles from './Navbar.module.css';
import Link from 'next/link';

export default function Navbar() {
    return (
        <header className={styles.header}>
            <Link href="/" className={styles.logo}>
                Jocelyne K
            </Link>
        </header>
    );
}
