/**
 * Search function to fund popular music in the serached country.
 * @param input  Search value for the country
 * @returns Array of top music in that country
 */
function searchCountry(input) {
    const conn = new Mongo('localhost:27017'),
        db = conn.getDB('MusicDB'),
        music = db.getCollection('music'),
        locations = db.getCollection('locations'),
        countries = db.getCollection('countries');

    let result;
    let joined = new Array();

    // Left out the data for the US_States becuase the music only does countries.
    result = music.aggregate([
        {
            $lookup: {
                from: 'countries',
                localField: 'country',
                foreignField: ' country_code',
                as: 'countryData'
            }
        },
        {
            $unwind: '$countryData'
        },
        { $match: { '$countryData.country': input } },
        {
            $project: {
                _id: 1,
                spotify_id: 1,
                name: 1,
                artists: 1,
                daily_rank: 1,
                daily_movement: 1,
                weekly_movement: 1,
                country: 1,
                countryName: '$countryData.country',
                snapshot_date: 1,
                popularity: 1,
                is_explicit: 1,
                latitude: '$countryData.latitude',
                longitude: '$countryData.longitude',
            }
        }
    ]).forEach(doc => {
        joined.push(JSON.stringify(doc));
    });
    
    return joined;
} 
export default searchCountry;