import { getAllCars } from '@/services/cars';
import Link from 'next/link';
import styles from './cars.module.css';

export default async function CarsPage() {
    const cars = await getAllCars();
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Всі автівки</h1>
                <Link href="/cars/create" className={styles.addButton}>Додати автівку</Link>
            </div>
            <hr className={styles.divider} />

            {cars.length === 0 ? (
                <p className={styles.emptyText}>Список порожній.</p>) : (
                    <div className={styles.grid}>
                    {cars.map((car) => (
                        <div key={car.id} className={styles.card}>
                            <h3 className={styles.cardTitle}>{car.brand}</h3>
                            <p className={styles.cardYear}>Рік випуску: {car.year}</p>
                            <p className={styles.cardPrice}>Ціна: ${car.price}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}