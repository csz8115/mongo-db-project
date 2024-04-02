const { useEffect, useState } = require('react');
const { MongoClient } = require('mongodb');

const useMongo = (prop) => {
    const [data, setData] = useState({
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
    }, []);

    return data;
};

module.exports = useMongo;
