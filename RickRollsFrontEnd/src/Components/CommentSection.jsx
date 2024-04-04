const CommentSection = ({comments}) => {
    return (
        <section>
        <h3>Comments:</h3>
        {comments.map((comment, index) => {
            return (
                    <p key={index}>{comment}</p>
                    )
        })}
        </section>
    )
}

export default CommentSection;