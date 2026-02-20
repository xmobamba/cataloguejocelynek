'use client';
import useCart from '@/hooks/useCart';
import Image from 'next/image';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import WhatsAppButton from '@/components/features/WhatsAppButton';
import { Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import styles from './page.module.css';

export default function CartPage() {
    const { cart, removeFromCart } = useCart();

    const total = cart.reduce((acc, item) => acc + item.price, 0);

    if (cart.length === 0) {
        return (
            <div className={styles.emptyContainer}>
                <ShoppingBag size={64} className={styles.emptyIcon} />
                <h2>Votre panier est vide</h2>
                <p>Découvrez nos articles et commencez votre shopping.</p>
                <Link href="/">
                    <Button variant="primary">Retour à la boutique</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Link href="/" className={styles.backLink}>
                    <ArrowLeft size={24} />
                </Link>
                <h1 className={styles.title}>Mon Panier</h1>
            </header>

            <div className={styles.itemsList}>
                {cart.map((item, index) => (
                    <Card key={`${item.id}-${index}`} className={styles.itemCard} glass>
                        <div className={styles.itemImage}>
                            <Image src={item.images[0]} alt={item.name} width={80} height={80} />
                        </div>
                        <div className={styles.itemInfo}>
                            <h3 className={styles.itemName}>{item.name}</h3>
                            <p className={styles.itemPrice}>{item.price.toLocaleString()} FCFA</p>
                        </div>
                        <button
                            className={styles.removeButton}
                            onClick={() => removeFromCart(item.id)}
                        >
                            <Trash2 size={20} />
                        </button>
                    </Card>
                ))}
            </div>

            <footer className={styles.footer}>
                <div className={styles.summary}>
                    <span>Total</span>
                    <span className={styles.totalAmount}>{total.toLocaleString()} FCFA</span>
                </div>
                <WhatsAppButton cart={cart} type="cart" />
            </footer>
        </div>
    );
}
