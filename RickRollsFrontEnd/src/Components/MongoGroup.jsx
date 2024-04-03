import React from "react";
import MongoModal from "./MongoModal";
import { Container } from "@mui/material";

const MongoGroup = ({ data }) => { // Destructure 'data' from props
    const style = {
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
        justifyContent: 'center',
        backgroundColor: '#1ED760',
        padding: '2rem',
        color: 'black',
        fontSize: '20px',
        fontWeight: "bold"
      }

    console.log("Data" + data);
    return (
        <Container sx={style}>
            {/* Map through data and render a div for each data point */}
            {data.map((item, index) => 
                <div key={index}> {/* Use index as key */}
                    <p>Track Name: {item["doc"]["Track Name"]}</p>
                    <p>Artist Name: {item["doc"]["Artist Name(s)"]}</p>
                    <MongoModal {...item} />
                </div>
            )}
        </Container>
    );
};

export default MongoGroup;
