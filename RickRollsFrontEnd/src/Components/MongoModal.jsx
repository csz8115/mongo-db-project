import { useState } from "react";
import Card from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";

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
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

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
            Release Date: {props["doc"]["Album Release Date"]} <br />
            Track Duration: {props["doc"]["Track Duration (ms)"]} ms <br />
            Popularity: {props["doc"]["Popularity"]} <br />
            Genres: {props["doc"]["Artist Genres"]} <br />
            Label: {props["doc"]["Label"]} <br />
            Country: {props["doc"]["locational"][0]["country"]} <br />
            Coordinates: {props["doc"]["locational"][0]["longitude"]} , {props["doc"]["locational"][0]["latitude"]} <br />
          </Typography>
        </Card>
      </Modal>
    </div>
  );
}
