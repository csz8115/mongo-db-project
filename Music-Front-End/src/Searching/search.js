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

    // Create cursor and array to hold search results
    let cursor, aggregation;
    let j = new Array();

    /*
        Match the music - "Track Name" -> 
        countries - "name" , countries - "country" -> 
        locations - "country_code" , locations "longitude" & "lattitude"
    */

    cursor = music.find(
    { 'Track Name': new RegExp('.*'+ input +'.*', 'i') }
    ).forEach(doc => {
        j.push(JSON.stringify(doc));
    });

    aggregation = music.aggregate([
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
        }}
    ]).forEach(doc => {
        j.push(JSON.stringify(doc));
    })

    conn.close()    // Close connection to DB

    return j; 
}

print(search("Justified"))