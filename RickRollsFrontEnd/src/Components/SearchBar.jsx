import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState, useEffect } from "react";
import test from "./Components/Test";

const SearchBar = () => {
  const [search, setSearch] = useState("");
  const [submit, setSubmit] = useState(false);
        

  return (
    <div>
        
      <Button variant="contained" color="primary" onClick={setSubmit(true)}/>
      <Test path={search} />
    </div>
  );
};

export default SearchBar;
