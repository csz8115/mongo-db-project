/**
 * Join all 3 collections - music has lat and long 
 * Country lat and long
 * GeoSpacial query to get music in a 1000m
 * 
 * Search function to fund popular music in the serached country.
 * @param input  Search value for the country name
 * @returns Array of top music in that country
 */
function searchCountry(input) {
    // Connect to database 
    const conn = new Mongo('localhost:27017'),
        db = conn.getDB('MusicDB'),
        music = db.getCollection('music'),
        locations = db.getCollection('locations'),
        countries = db.getCollection('countries');

    // Create array to hold search results
    let musicNearCountry = new Array();

    let coordinates = locations.findOne(
        { country: input }
    );
    if (coordinates) {
        coords = new Array();
        coords.push(coordinates.longitude);
        coords.push(coordinates.latitude);
    } else {
        return 'Country not found';
    }

    const temporary_location = db.getCollection('temporary_location');
    music.aggregate([
        // { $match: { 'Track Name': new RegExp('.*' + input + '.*', 'i') } },
        // { $match: { 'Popularity': { $gt: 0 } } },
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
            $group: {
                _id: "$Artist Name(s)", // Group by Track Name to ensure distinctness
                doc: { $first: "$$ROOT" }, // Use the first document encountered in each group for subsequent stages
                Popularity: { $first: "$Popularity" }, // Keep the first Popularity encountered
                countryCodes: { $addToSet: "$countryInfo.country" }, // Accumulate all unique country codes into a list
                locationalInfo: { $addToSet: "$locational" }, // Accumulate all locational info into a list
            }
        }
    ]).forEach(doc => {
        temporary_location.insertOne(doc);
    })

    temporary_location.locational.updateMany(
        {},
        [
            {
                $set: {
                    location: {
                        $cond: {
                            if: {
                                $or: [
                                    { $eq: ["$doc.locational.longitude", ""] },
                                    { $eq: ["$doc.locational.latitude", ""] }
                                ]
                            },
                            then: null,
                            else: {
                                type: "Point",
                                coordinates: [
                                    { $arrayElemAt: ["$doc.locational.longitude", 0] },
                                    { $arrayElemAt: ["$doc.locational.latitude", 0] }
                                ]
                            }
                        }
                    }
                }
            },
            {
                $unset: ["longitude", "latitude"] // remove original properties
            }
        ]
    );

    temporary_location.createIndex({ location: "2dsphere" });
    temporary_location.find(
        {
            location: {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates: coords
                    },
                    $maxDistance: 100000 // in meters
                }
            }
        }
    ).forEach(doc => {
        musicNearCountry.push(JSON.stringify(doc));
    });

    // Drop the temp collection
    temporary_location.deleteMany( {} );
    temporary_location.drop();
    conn.close();

    return musicNearCountry;
}

export default searchCountry;