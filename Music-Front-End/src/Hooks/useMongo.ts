import { useEffect, useState } from 'react';
import { MongoClient } from 'mongodb';

interface Props {
    collection: string;
    queryType: 'find' | 'aggregate' | 'update';
    query: string;
}

interface Data {
    status: string;
    data: any;
    isLoading: boolean;
    isSuccess: boolean;
    Error: any;
}


const useMongo = (prop: Props) => {

    const [data, setData] = useState<Data>({
        status: 'loading',
        data: null,
        isLoading: true,
        isSuccess: false,
        Error: null
    });

    useEffect(() => {
        setData({...data, isLoading: true});

        MongoClient.connect('mongodb://mongoapp:huMONGOu5@localhost:27017').then((client) => {
            const db  = client.db('music');
            const collection = db.collection(prop.collection);
            if (prop.queryType === 'find') {
                collection.find(JSON.parse(prop.query)).toArray().then((res) => {
                    setData({
                        status: 'success',
                        data: res,
                        isLoading: false,
                        isSuccess: true,
                        Error: null
                    });
                });
            } else if (prop.queryType === 'aggregate') {
                collection.aggregate(JSON.parse(prop.query)).toArray().then((res) => {
                    setData({
                        status: 'success',
                        data: res,
                        isLoading: false,
                        isSuccess: true,
                        Error: null
                    });
                });
                //contents of aggregate
            } else {
                // contents of update
            }
        }).catch((err) => {
            setData({
                status: 'error',
                data: null,
                isLoading: false,
                isSuccess: false,
                Error: err
            });
        });
    });

    return data;

    }

export default useMongo;