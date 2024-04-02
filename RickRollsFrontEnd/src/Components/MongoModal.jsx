import { useState } from "react";
import Box from "@mui/material/Box";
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
        <img src={props["Album Image URL"]} alt="Album Art" />
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h3" component="h2">
            {props["Track Name"]}
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Artist Name(s): {props["Artist Name(s)"]} <br />
            Album Name: {props["Album Name"]} <br />
            Release Date:{props["Album Release Date"]} <br />
            Track Duration: {props["Track Duration (ms)"]} ms <br />
            Popularity: {props["Popularity"]} <br />
            Genres: {props["Artist Genres"]} <br />
            Label: {props["Label"]} <br />
            Country: {props["locational"][0]["country"]} <br />
            Coordinates: {props["locational"][0]["longitude"]} , {props["locational"][0]["latitude"]} <br />
          </Typography>
        </Box>
      </Modal>
    </div>
  );
}
