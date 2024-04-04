import { useEffect, useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import useQuery from '../Hooks/useQuery'; 
import MongoGroup from './MongoGroup'; 
import beeMovie from '../assets/beeMovie.gif';

const Test = ({val} ,{path}) => {
    if(val === "location") {
        var { data, isLoading, error } = useQuery("/search/location/" + path);
    } else {
        var { data, isLoading, error } = useQuery("/search/song/" + path);
    }
    

    return (
        <>
        {isLoading && <><img src={beeMovie} alt='you missin out'/></>}
        {error && <p>Error: {error}</p>}
        {data && <MongoGroup data={data} />}
        </>
    );
}

export default Test;
