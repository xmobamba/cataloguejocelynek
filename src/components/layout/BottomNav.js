import styles from './BottomNav.module.css';
import { Home, Grid, ShoppingBag, User } from 'lucide-react';
import Link from 'next/link';

export default function BottomNav() {
    return (
        <nav className={styles.bottomNav}>
            <Link href="/" className={styles.navItem}>
                <Home size={24} />
                <span>Accueil</span>
            </Link>
            <Link href="/categories" className={styles.navItem}>
                <Grid size={24} />
                <span>Catégories</span>
            </Link>
            <Link href="/cart" className={styles.navItem}>
                <div className={styles.cartIconWrapper}>
                    <ShoppingBag size={24} />
                    <span className={styles.badge}>0</span>
                </div>
                <span>Panier</span>
            </Link>
            <Link href="/profile" className={styles.navItem}>
                <User size={24} />
                <span>Compte</span>
            </Link>
        </nav>
    );
}
