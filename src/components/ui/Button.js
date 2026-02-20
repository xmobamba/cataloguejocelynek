import styles from './Button.module.css';

export default function Button({ children, variant = 'primary', icon, onClick, className = '', ...props }) {
    return (
        <button
            className={`${styles.button} ${styles[variant]} ${className}`}
            onClick={onClick}
            {...props}
        >
            {icon && <span className={styles.icon}>{icon}</span>}
            {children}
        </button>
    );
}
