'use client';

import { createCarAction } from '@/app/actions';
import { useState } from 'react';
import Link from 'next/link';
import styles from './createCar.module.css';

export default function CreateCarPage() {
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(formData: FormData) {
        setLoading(true);
        setError(null);
        const result = await createCarAction(formData);
        if (result?.error) {
            setError(result.error);
            setLoading(false);
        }
    }
    return (
        <div className={styles.container}>
            <Link href="/cars" className={styles.backLink}> ← Назад до списку</Link>

            <h2 className={styles.title}>Створення об’єкта car</h2>

            <form action={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Марка авто:</label>
                    <input type="text" name="brand" required maxLength={20} className={styles.input}/>
                </div>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Рік випуску (1990 - 2026):</label>
                    <input type="number" name="year" min={1990} max={2026} required className={styles.input}/>
                </div>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Ціна ($):</label>
                    <input type="number" name="price" min={0} max={1000000} required className={styles.input}/>
                </div>

                {error && <p className={styles.errorText}>{error}</p>}

                <button type="submit" disabled={loading} className={styles.submitButton}>{loading ? 'Збереження...' : 'Зберегти'}</button>
            </form>
        </div>
    );
}