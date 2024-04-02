import { useState } from "react";
import Test from "./test";
import { TextField } from "@mui/material";
import {Button} from "@mui/material";

const SearchBar = () => {
  const [currentInput, setCurrentInput] = useState('');
  const [inputToSend, setInputToSend] = useState('');
  const [buttonClicked, setButtonClicked] = useState(false); // Added state to track button click

  const handleInputChange = (e) => {
    setCurrentInput(e.target.value);
    if(buttonClicked) { // Reset buttonClicked if user types again after clicking
      setButtonClicked(false);
    }
  };

  const handleButtonClick = () => {
    setInputToSend(currentInput);
    setButtonClicked(true); // Update state to indicate button has been clicked
    console.log("Clicked");
  };

  return (
    <div>
      <TextField // Assuming you want to use MUI TextField
        type="text"
        value={currentInput}
        onChange={handleInputChange}
        variant="outlined"
        label="Search"
      />
      <Button // Using MUI Button
        variant="contained"
        color="primary"
        onClick={handleButtonClick}
      >
        Search
      </Button>
      {buttonClicked && <Test path={inputToSend} />} {/* Conditionally render Test component */}
    </div>
  );
};

export default SearchBar;