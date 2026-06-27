interface UserPageProps {
    params: Promise<{ id: string }>; // В Next.js 15 params — это Promise
}

interface User {
    name: string;
    username: string;
    email: string;
    phone: string;
}

export default async function UserDetailPage({params}: UserPageProps) {
    const {id} = await params;
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    const user: User = await res.json();
    return (
        <div style={{fontSize: '20px'}}>
            <h1>Деталі користувача (ID: {id})</h1>
            <p>Ім'я: {user.name}</p>
            <p>Username:{user.username}</p>
            <p>Email: {user.email}</p>
            <p>Телефон: {user.phone}</p>
        </div>
    );
}