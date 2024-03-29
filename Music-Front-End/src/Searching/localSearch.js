/*
    Create a search function that takes in a string.
    Regex searching for the title of the song. 
    Return a JSON document with the results.
*/

function search(input){

    const conn = new Mongo('localhost:27017'),
    db     = conn.getDB('MusicDB'),
    music = db.getCollection('music'),
    locations = db.getCollection('locations'),
    countries = db.getCollection('countries');

    let cursor;
    let j = new Array();

    conn.connect()

    cursor = music.find(
    { 'Track Name': new RegExp('.*'+ input +'.*', 'i') }
    ).forEach(doc => {
        j.push(JSON.stringify(doc));
    });

    conn.close()    // Close connection to DB

    return j; 
}

print(search("Justified"))