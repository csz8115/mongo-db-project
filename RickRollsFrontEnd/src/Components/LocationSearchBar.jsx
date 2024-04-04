import { useState } from "react";
import Test from "./test";
import { TextField } from "@mui/material";
import { Button, Container } from "@mui/material";

const style = {
    margin: '1rem',
}

const LocationSearchBar = () => {
    const [currentInput, setCurrentInput] = useState('');
    const [inputToSend, setInputToSend] = useState('');
    const [buttonClicked, setButtonClicked] = useState(false); // Added state to track button click

    const handleInputChange = (e) => {
        setCurrentInput(e.target.value);
        if (buttonClicked) { // Reset buttonClicked if user types again after clicking
            setButtonClicked(false);
        }
    };

    const handleButtonClick = () => {
        if (currentInput === "") {
            alert("Please enter a search term");
            return;
        }
        setInputToSend(currentInput);
        setButtonClicked(true); // Update state to indicate button has been clicked
        console.log("Clicked");
    };

    return (
        <Container>
            <TextField // Assuming you want to use MUI TextField
                type="text"
                value={currentInput}
                onChange={handleInputChange}
                variant="outlined"
                label="Search Country"
            />
            <Button // Using MUI Button
                variant="contained"
                color="primary"
                onClick={handleButtonClick}
                sx={style}
            >
                Search
            </Button>
            {buttonClicked && <Test val={"location"} path={inputToSend}></Test>} {/* Conditionally render Test component */}
        </Container>
    );
};

export default LocationSearchBar;