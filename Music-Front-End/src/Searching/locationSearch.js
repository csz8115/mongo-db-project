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
        coords = new Array();
        coords.push(coordinates.longitude);
        coords.push(coordinates.latitude);
    } else {
        return 'Country not found';
    }

    /*
        Match the music - "Track Name" -> 
        countries - "name" , countries - "country" -> 
        locations - "country_code" , locations "longitude" & "lattitude"
    */
    const temporary_location = db.getCollection('temporary_location');
    music.aggregate([
        // Might need to uncomment, but not sure if this works yet
        {
            $lookup: {
                from: 'countries',
                localField: 'country',
                foreignField: ' country_code',
                as: 'countryInfo'
            }
        },
        {
            $unwind: {
                path: "$countryInfo"
            }
        },
        { $match: { 'country': new RegExp('.*' + input + '.*', 'i') } },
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
                    $cond: {
                    if: { $or: [
                      { $eq: [ "$longitude", ""] },
                      { $eq: [ "$latitude", ""] }
                    ]},
                    then: null,
                    else: {
                      type: "Point",
                      coordinates: [ "$longitude", "$latitude" ] // not longitude is first
                    }
                  }
                
                
                // {
                //     type: "Point",
                //     coordinates: [`$locational.longitude`, `$locational.latitude`]
                // }
                }
            }
        },
        {
            $group: {
                _id: {
                    TrackName: "$Track Name",
                    ArtistName: "$Artist Name(s)"
                },
            }
        },
        {   
            // Put aggregation into a temp collection
            $out: "$temporary_location"
        }
    ]);

    // Get the temp collection
    temporary_location.createIndex({ location: "2dsphere" });
    print(temporary_location.findOne());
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
    // temporary_location.deleteMany( {} );
    temporary_location.drop();
    conn.close()    // Close connection to DB

    return musicNearCountry;
}

export default searchCountry;