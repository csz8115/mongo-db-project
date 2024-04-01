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
        {country: input}
    );
    if( coordinates ) {
        coords = `[${ coordinates.longitude }, ${ coordinates.latitude }]`;
    } else {
        return 'Country not found';
    }

    /*
        Match the music - "Track Name" -> 
        countries - "name" , countries - "country" -> 
        locations - "country_code" , locations "longitude" & "lattitude"
    */

    music.aggregate([
        // { $match: { 'Track Name': new RegExp('.*' + input + '.*', 'i') } },
        // { $match: { 'Popularity': { $gt: 0 } } },
        {
            $lookup: {
                from: 'countries',
                localField: 'country',
                foreignField: ' country_code',
                as: 'countryData'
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
            $addFields: {
                "location": {
                    type: "Point",
                    coordinates: [
                        "$locational.longitude",
                        "$locational.latitude"
                    ]
                }
            }
        }
    ]).find(
        {
            location: {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates: [coordinates.longitude, coordinates.latitude]
                    },
                    $maxDistance: 10000 // in meters
                }
            }
        },
        { _id: 0, id: 1, fromUserName: 1, location: 1, text: 1 }
    ).forEach(doc => {
        musicNearCountry.push(JSON.stringify(doc));
    });
    conn.close()    // Close connection to DB

    return musicNearCountry;
}

export default searchCountry;