import { useEffect, useState } from 'react';
import useQuery from '../Hooks/useQuery'; 
import MongoGroup from './MongoGroup'; 

const Test = () => {
    const { data, isLoading, error } = useQuery("/search/song/riptide");
    const [dataObj, setDataObj] = useState();
    
    useEffect(() => {
        if (!isLoading && !error && data && data.length > 0) {
            // If data is fetched successfully and there is no error
            // Assuming the "Track Name" is in the first index
            setDataObj(data[0]);
        }
    }, []);

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;
    return (
        {data}
        // <div>
        //     {/* Pass aboutObj as props to MongoGroup component */}
        //     <MongoGroup data={dataObj} />
        // </div>
    );
}

export default Test;
