import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html>
        <body>
        <nav style={{ display: 'flex', gap: '15px', padding: '10px', background: '#f0f0f0', fontSize: '20px' }}>
            <Link href="/users">Користувачі</Link>
            <Link href="/posts">Пости</Link>
            <Link href="/comments">Коментарі</Link>
        </nav>
        <main style={{ padding: '20px' }}>
            {children}
        </main>
        </body>
        </html>
    );
}