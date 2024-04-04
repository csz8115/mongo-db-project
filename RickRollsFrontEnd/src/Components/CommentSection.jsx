const CommentSection = ({comments}) => {
    return (
        <section>
        {comments.map((comment, index) => {
            return (
                <div key={index}>
                    <p>{comment}</p>
                </div>)
        })}
        </section>
    )
}

export default CommentSection;