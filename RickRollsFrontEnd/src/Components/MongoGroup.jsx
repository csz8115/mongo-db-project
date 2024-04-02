import React from "react";
import MongoModal from "./MongoModal";

const MongoGroup = ({ data }) => { // Destructure 'data' from props

    console.log("Data" + data);
    return (
        <div>
            {/* Map through data and render a div for each data point */}
            {data.map((item, index) => 
                <div key={index}> {/* Use index as key */}
                    <p>Track Name: {item["Track Name"]}</p>
                    <p>Artist Name: {item["Artist Name(s)"]}</p>
                    <MongoModal {...item} />
                </div>
            )}
        </div>
    );
};

export default MongoGroup;
