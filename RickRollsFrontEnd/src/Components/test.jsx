import { useEffect, useState } from 'react';
import useQuery from '../Hooks/useQuery'; 
import MongoGroup from './MongoGroup'; 

const Test = ({path}) => {
    const { data, isLoading, error } = useQuery("/search/song/" + path);

    return (
        <>
        {isLoading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        {data && <MongoGroup data={data} />}
        </>
    );
}

export default Test;
