import Link from 'next/link';

interface Comment {
    id: number;
    name: string;
}

export default async function CommentsPage() {
    const res = await fetch('https://jsonplaceholder.typicode.com/comments');
    const comments: Comment[] = await res.json();
    const shortList = comments.slice(0, 30);
    return (
        <div>
            <h1>Список коментарів (перші 30)</h1>
            <ul>
                {shortList.map((comment) => (
                    <li key={comment.id} style={{fontSize: '18px'}}>
                        <Link href={`/comments/${comment.id}`}>{comment.name}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}