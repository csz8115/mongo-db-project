import * as conn from '/conn.mjs'

// Regex searching for the title of the song / album / artitst. 
// Return a JSON document with the results.
export function search(){
    conn.connect()

    cursor = music.find(
    { 'Track Name': new RegExp('.*'+ input +'.*', 'i') }
    ).forEach(doc => {
        print(doc);
    });
}
