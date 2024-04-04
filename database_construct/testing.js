/**
 * Join all 3 collections - music has lat and long 
 * Country lat and long
 * GeoSpacial query to get music in a 1000m
 * 
 * Search function to fund popular music in the serached country.
 * @param input  Search value for the country name
 * @returns Array of top music in that country
 */
async function searchCountry(input) {
    // Connect to database 
    const conn = new Mongo('localhost:27017'),
        db = conn.getDB('MusicDB'),
        music = db.getCollection('music'),
        locations = db.getCollection('locations'),
        countries = db.getCollection('countries');

    // Create array to hold search results
    let musicNearCountry = new Array();

    let coordinates = locations.findOne(
        { country: new RegExp(".*" + input + ".*", "i") }
    );
    if (coordinates) {
        coords = new Array();
        coords.push(coordinates.longitude);
        coords.push(coordinates.latitude);
    } else {
        return 'Country not found';
    }

    const locSearch = db.getCollection('locSearch');
    locSearch.createIndex({ "doc.location": "2dsphere" });
    locSearch.find(
        {
            "doc.location": {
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
        print(doc["_id"]);
    });

    // Drop the temp collection
    conn.close();
    return musicNearCountry;
}

function searchTitle(input) {
    const conn = new Mongo('localhost:27017'),
        db = conn.getDB('MusicDB'),
        music = db.getCollection('music'),
        locations = db.getCollection('locations'),
        countries = db.getCollection('countries');

    if (db.getCollection('locSearch')) {
        tempColl = db.getCollection('locSearch');
        tempColl.find(
            { "doc.Track Name": new RegExp(".*" + input + ".*", "i") }
        ).forEach(doc => {
            print(doc);
        });
    } else {
        print("collection doesn't exist");
    }
}

searchCountry("");
// searchTitle("riptide");