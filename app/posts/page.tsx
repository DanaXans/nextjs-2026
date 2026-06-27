import Link from 'next/link';

interface Post {
    id: number;
    title: string;
}

export default async function PostsPage() {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts: Post[] = await res.json();

    return (
        <div>
            <h1>Список постів</h1>
            <ul>
                {posts.map((post) => (
                    <li key={post.id} style={{fontSize: '18px'}}>
                        <Link href={`/posts/${post.id}`}>{post.title}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}