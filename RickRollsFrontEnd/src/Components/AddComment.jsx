import axios from "axios";
import { useState } from "react";

const AddComment = ({ id }) => {
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = { id, comment };
    axios
      .post("http://localhost:5050/comment/add", body)
      .then(
        (() => console.log("Comment added successfully")).catch((err) =>
          console.log(err)
        )
      );
  };
  return (
    <form onSubmit={handleSubmit}>
      <textarea
        placeholder="Add a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default AddComment;
