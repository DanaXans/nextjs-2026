interface CommentPageProps {
    params: Promise<{ id: string }>;
}

interface Comment {
    postId: number;
    name: string;
    email: string;
    body: string;
}

export default async function CommentDetailPage({params}: CommentPageProps) {
    const {id} = await params;
    const res = await fetch(`https://jsonplaceholder.typicode.com/comments/${id}`);
    const comment: Comment = await res.json();
    return (
        <div style={{border: '1px solid', padding: '15px', borderRadius: '3px', maxWidth: '500px', fontSize: '18px'}}>
            <h2>{comment.name}</h2>
            <p style={{color: 'darkviolet'}}>Від: {comment.email}</p>
            <hr/>

            <p>{comment.body}</p>
            <p style={{marginTop: '10px'}}>До поста №: {comment.postId}</p>
        </div>
    );
}