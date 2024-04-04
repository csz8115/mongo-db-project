async function makeCollection() {
    // Connect to database 
    const conn = new Mongo('localhost:27017'),
        db = conn.getDB('MusicDB'),
        music = db.getCollection('music'),
        locations = db.getCollection('locations'),
        countries = db.getCollection('countries');

    const locSearch = db.getCollection('locSearch');
    await music.aggregate([
        {
            $lookup: {
                from: "countries",
                localField: "Track Name",
                foreignField: "name",
                as: "countryInfo"
            }
        },
        {
            $unwind: {
                path: "$countryInfo"
            }
        },
        {
            $lookup: {
                from: "locations",
                localField: "countryInfo.country",
                foreignField: "country_code",
                as: "locational"
            }
        },
        {
            $unwind: {
                path: "$locational"
            }
        },
        {
            $addFields: {
                "location": {
                    $cond: {
                        if: {
                            $or: [
                                { $eq: ["$locational.longitude", ""] },
                                { $eq: ["$locational.latitude", ""] },
                                { $eq: ["$locational.longitude", null] },
                                { $eq: ["$locational.latitude", null] }
                            ]
                        },
                        then: null,
                        else: {
                            type: "Point",
                            coordinates: [
                                { $ifNull: ["$locational.longitude", 0] },
                                { $ifNull: ["$locational.latitude", 0] }
                            ]
                        }
                    }
                }
            }
        },
        {
            $group: {
                _id: "$Artist Name(s)", // Group by Track Name to ensure distinctness
                doc: { $first: "$$ROOT" }, // Use the first document encountered in each group for subsequent stages
                Popularity: { $first: "$Popularity" }, // Keep the first Popularity encountered
                countryCodes: { $addToSet: "$countryInfo.country" }, // Accumulate all unique country codes into a list
                locationalInfo: { $addToSet: "$locational" }, // Accumulate all locational info into a list
            }
        }
    ]).forEach(doc => {
        locSearch.insertOne(doc);
    });
}

makeCollection();