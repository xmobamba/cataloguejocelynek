import styles from "./page.module.css";
import Image from "next/image";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { products } from "@/lib/data";

export default function Home() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1 className={styles.title}>L'Élégance à votre portée</h1>
        <p className={styles.subtitle}>Découvrez notre collection exclusive d'accessoires de mode.</p>
        <Link href="/categories">
          <Button variant="primary">Découvrir la collection</Button>
        </Link>
      </section>

      <section className={styles.featured}>
        <h2 className={styles.sectionTitle}>Nouveautés</h2>
        <div className={styles.productGrid}>
          {products.slice(0, 4).map((product) => (
            <Link href={`/product/${product.id}`} key={product.id} className={styles.link}>
              <Card className={styles.productCard}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    width={200}
                    height={200}
                    className={styles.productImage}
                  />
                </div>
                <h3 className={styles.productName}>{product.name}</h3>
                <p className={styles.productPrice}>{product.price.toLocaleString()} FCFA</p>
                <Button variant="secondary" className={styles.fullWidth}>Détails</Button>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
