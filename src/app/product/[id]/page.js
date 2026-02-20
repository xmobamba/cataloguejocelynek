'use client';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/data';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import WhatsAppButton from '@/components/features/WhatsAppButton';
import useCart from '@/hooks/useCart';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import styles from './page.module.css';

export default function ProductDetail() {
    const { id } = useParams();
    const router = useRouter();
    const { addToCart } = useCart();

    const product = products.find(p => p.id === id);

    if (!product) {
        return (
            <div className={styles.container}>
                <p>Produit non trouvé.</p>
                <Button onClick={() => router.push('/')}>Retour à l'accueil</Button>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button onClick={() => router.back()} className={styles.backButton}>
                    <ArrowLeft size={24} />
                </button>
            </header>

            <div className={styles.imageContainer}>
                <Image
                    src={product.images[0]}
                    alt={product.name}
                    width={400}
                    height={400}
                    className={styles.productImage}
                    priority
                />
            </div>

            <Card className={styles.detailsCard} glass>
                <div className={styles.badge}>{product.category}</div>
                <h1 className={styles.name}>{product.name}</h1>
                <p className={styles.price}>{product.price.toLocaleString()} FCFA</p>

                <div className={styles.boutiqueInfo}>
                    Disponible chez : <strong>{product.boutique}</strong>
                </div>

                <p className={styles.description}>{product.description}</p>

                <div className={styles.actions}>
                    <Button
                        variant="primary"
                        className={styles.cartButton}
                        onClick={() => {
                            addToCart(product);
                            alert('Ajouté au panier !');
                        }}
                        icon={<ShoppingBag size={20} />}
                    >
                        Ajouter au panier
                    </Button>

                    <WhatsAppButton product={product} />
                </div>
            </Card>
        </div>
    );
}
