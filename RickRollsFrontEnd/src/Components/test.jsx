import { useEffect, useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import useQuery from '../Hooks/useQuery'; 
import MongoGroup from './MongoGroup'; 

const Test = ({path}) => {
    const { data, isLoading, error } = useQuery("/search/song/" + path);

    return (
        <>
        {isLoading && <><br/><CircularProgress /></>}
        {error && <p>Error: {error}</p>}
        {data && <MongoGroup data={data} />}
        </>
    );
}

export default Test;
