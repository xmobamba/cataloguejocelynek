import Button from '../ui/Button';
import { MessageCircle } from 'lucide-react';
import styles from './WhatsAppButton.module.css';

export default function WhatsAppButton({ product, cart = [], type = 'product' }) {
    const phoneNumber = '2250100000000'; // Numéro à configurer

    const generateMessage = () => {
        if (type === 'product') {
            return `Bonjour Jocelyne K, je souhaite commander l'article suivant : 
- ${product.name} (${product.price.toLocaleString()} FCFA)
 Boutique souhaitée : ${product.boutique}`;
        } else {
            const items = cart.map(item => `- ${item.name} (${item.price.toLocaleString()} FCFA)`).join('\n');
            const total = cart.reduce((acc, item) => acc + item.price, 0);
            return `Bonjour Jocelyne K, je souhaite commander mon panier :
${items}
Total : ${total.toLocaleString()} FCFA`;
        }
    };

    const handleClick = () => {
        const message = encodeURIComponent(generateMessage());
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    };

    return (
        <Button
            variant="whatsapp"
            icon={<MessageCircle size={20} />}
            onClick={handleClick}
            className={styles.waButton}
        >
            {type === 'product' ? 'Commander sur WhatsApp' : 'Finaliser ma commande'}
        </Button>
    );
}
