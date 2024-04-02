/*
    Create a search function that takes in a string.
    Regex searching for the title of the song. 
    Return a JSON document with the results.
*/

function search(input){
    // Connect to database 
    const conn = new Mongo('localhost:27017'),
        db     = conn.getDB('MusicDB'),
        music = db.getCollection('music'),
        locations = db.getCollection('locations'),
        countries = db.getCollection('countries');

    // Create array to hold search results
    let j = new Array();

    /*
        Match the music - "Track Name" -> 
        countries - "name" , countries - "country" -> 
        locations - "country_code" , locations "longitude" & "lattitude"
    */

    music.aggregate([
        { $match: { 'Track Name': new RegExp('.*'+ input +'.*', 'i') } },
        { $match: {'Popularity': { $gt: 0 }}},
        { $lookup: {
            from: "countries",
            localField: "Track Name", 
            foreignField: "name", 
            as: "countryInfo"
        }},
        { $unwind: {
            path: "$countryInfo"
        }}, 
        { $lookup: {
            from: "locations",
            localField: "countryInfo.country", 
            foreignField: "country_code", 
            as: "locational"
        }},
        { $unwind: {
            path: "$locational"
        }},
        {$group: {
            _id: "$Artist Name(s)", // Group by Track Name to ensure distinctness
            doc: { $first: "$$ROOT" }, // Use the first document encountered in each group for subsequent stages
            Popularity: { $first: "$Popularity" }, // Keep the first Popularity encountered
            countryCodes: { $addToSet: "$countryInfo.country" }, // Accumulate all unique country codes into a list
            locationalInfo: { $addToSet: "$locational" }, // Accumulate all locational info into a list
          }}
    ]).forEach(doc => {
        j.push(JSON.stringify(doc));
    })

    conn.close()    // Close connection to DB

    return j; 
}

export default search; 