import Card from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import AddComment from "./AddComment";
import CommentSection from "./CommentSection";
import { useState, useEffect } from "react";
import axios from "axios";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
  color: "black",
};

export default function MongoModal(props) {
  const [open, setOpen] = useState(false);
  const [comments, setComments] = useState([]); // [comment1, comment2, ...
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    if (props["doc"]["comments"]) {
      setComments(props["doc"]["comments"]);
    }
  }, []);

  // useEffect(() => {
  //   if (comments > 0) {
  //     axios.get("http://localhost:5050/search/comments/" + props["doc"]["_id"]).then((res) => {setComments(res.data.comments);}); // [comment1, comment2, ...
  //   }
  // }, [comments]);

  return (
    <div>
      <Button onClick={handleOpen}>
        <img src={props["doc"]["Album Image URL"]} alt="Album Art" />
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Card sx={style}>
          <Typography id="modal-modal-title" variant="h4" component="h4">
            {props["doc"]["Track Name"]}
          </Typography>
          <Typography id="modal-modal-description" sx={{ fontWeight: 'light', fontSize: 14, mt:0 }}>
          {props["doc"]["Album Name"]}
          <br/>
          {props["doc"]["Artist Name(s)"]}
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 1 }}>
          <p>Release Date: {props["doc"]["Album Release Date"]} </p>
            <p>Track Duration: {props["doc"]["Track Duration (ms)"]} ms </p>
            <p>Popularity: {props["doc"]["Popularity"]} </p>
            <p>Genres: {props["doc"]["Artist Genres"]} </p>
            <p>Label: {props["doc"]["Label"]} </p>
            <p>Country: {props["doc"]["locational"][0]["country"]} </p>
            <p>Coordinates: {props["doc"]["locational"][0]["longitude"]} , {props["doc"]["locational"][0]["latitude"]} </p>
          </Typography>
          {comments && <CommentSection comments={comments} />}
          <AddComment id={props["doc"]["_id"]} />
        </Card>
      </Modal>
    </div>
  );
}
