interface PostPageProps {
    params: Promise<{ id: string }>;
}

interface Post {
    userId: number;
    title: string;
    body: string;
}

export default async function PostDetailPage({params}: PostPageProps) {
    const {id} = await params;

    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const post: Post = await res.json();

    return (
        <div style={{maxWidth: '600px', fontSize: '18px'}}>
            <h1>{post.title}</h1>
            <p>Автор (User ID): {post.userId}</p>
            <p style={{lineHeight: '1.5', marginTop: '15px'}}>{post.body}</p>
        </div>
    );
}