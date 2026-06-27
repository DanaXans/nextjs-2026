import Link from 'next/link';

export default function Home() {
    return (
        <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
            <h1>Вітаємо у додатку Cars!</h1>
            <p style={{ margin: '20px 0', color: '#b6b6b6' }}>Перейдіть до списку автомобілів, щоб розпочати роботу.</p>
            <Link href="/cars" style={{ padding: '12px 24px', background: '#0070f3', color: '#fff', borderRadius: '5px', textDecoration: 'none' }}>Перейти до списку авто</Link>
        </div>
    );
}