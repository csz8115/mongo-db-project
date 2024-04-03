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
        { $lookup: {
            from: "countries",
            let: { trackName: "$Track Name" },
            pipeline: [
                { $match: { $expr: { $eq: ["$name", "$$trackName"] } } }
            ],
            as: "countryInfo"
        }},
        { $unwind: { path: "$countryInfo" }},
        { $lookup: {
            from: "locations",
            let: { countryCode: "$countryInfo.country" },
            pipeline: [
                { $match: { $expr: { $eq: ["$country_code", "$$countryCode"] } } }
            ],
            as: "locational"
        }},
        { $unwind: { path: "$locational" }},
        { $group: {
            _id: "$Artist Name(s)",
            doc: { $first: "$$ROOT" },
            Popularity: { $first: "$Popularity" },
            countryCodes: { $addToSet: "$countryInfo.country" },
            locationalInfo: { $addToSet: "$locational" }
        }}
    ]).forEach(doc => {
        j.push(JSON.stringify(doc));
    });
    
    conn.close(); // Close connection to DB
    
    return j;
}        
print(search("without"));
// export default search; 