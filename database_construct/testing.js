/**
 * Join all 3 collections - music has lat and long 
 * Country lat and long
 * GeoSpacial query to get music in a 1000m
 * 
 * Search function to fund popular music in the serached country.
 * @param input  Search value for the country name
 * @returns Array of top music in that country
 */
// async function searchCountry(input) {
//     // Connect to database 
//     const conn = new Mongo('localhost:27017'),
//         db = conn.getDB('MusicDB'),
//         music = db.getCollection('music'),
//         locations = db.getCollection('locations'),
//         countries = db.getCollection('countries');

//     // Create array to hold search results
//     let musicNearCountry = new Array();

//     let coordinates = locations.findOne(
//         { country: input }
//     );
//     if (coordinates) {
//         coords = new Array();
//         coords.push(coordinates.longitude);
//         coords.push(coordinates.latitude);
//     } else {
//         return 'Country not found';
//     }

//     const locSearch = db.getCollection('locSearch');
    // await music.aggregate([
    //     // { $match: { 'Track Name': new RegExp('.*' + input + '.*', 'i') } },
    //     // { $match: { 'Popularity': { $gt: 0 } } },
    //     {
    //         $lookup: {
    //             from: "countries",
    //             localField: "Track Name",
    //             foreignField: "name",
    //             as: "countryInfo"
    //         }
    //     },
    //     {
    //         $unwind: {
    //             path: "$countryInfo"
    //         }
    //     },
    //     {
    //         $lookup: {
    //             from: "locations",
    //             localField: "countryInfo.country",
    //             foreignField: "country_code",
    //             as: "locational"
    //         }
    //     },
    //     {
    //         $unwind: {
    //             path: "$locational"
    //         }
    //     },
    //     {
    //         $addFields: {
    //             "location": {
    //                 $cond: {
    //                     if: {
    //                         $or: [
    //                             { $eq: ["$locational.longitude", ""] },
    //                             { $eq: ["$locational.latitude", ""] },
    //                             { $eq: ["$locational.longitude", null] },
    //                             { $eq: ["$locational.latitude", null] }
    //                         ]
    //                     },
    //                     then: null,
    //                     else: {
    //                         type: "Point",
    //                         coordinates: [
    //                             { $ifNull: ["$locational.longitude", 0] },
    //                             { $ifNull: ["$locational.latitude", 0] }
    //                         ]
    //                     }
    //                 }
    //             }
    //         }
    //     },
    //     {
    //         $group: {
    //             _id: "$Artist Name(s)", // Group by Track Name to ensure distinctness
    //             doc: { $first: "$$ROOT" }, // Use the first document encountered in each group for subsequent stages
    //             Popularity: { $first: "$Popularity" }, // Keep the first Popularity encountered
    //             countryCodes: { $addToSet: "$countryInfo.country" }, // Accumulate all unique country codes into a list
    //             locationalInfo: { $addToSet: "$locational" }, // Accumulate all locational info into a list
    //         }
    //     }
    // ]).forEach(doc => {
    //     locSearch.insertOne(doc);
    // })

    // // locSearch.locational.updateMany(
    // //     {},
    // //     [
    // //         {
    // //             $set: {
    // //                 location: {
    // //                     $cond: {
    // //                         if: {
    // //                             $or: [
    // //                                 { $eq: ["$doc.locational.longitude", null] },
    // //                                 { $eq: ["$doc.locational.latitude", null] }
    // //                             ]
    // //                         },
    // //                         then: null,
    // //                         else: {
    // //                             type: "Point",
    // //                             coordinates: [
    // //                                 { $arrayElemAt: ["$doc.locational.longitude", 0] },
    // //                                 { $arrayElemAt: ["$doc.locational.latitude", 0] }
    // //                             ]
    // //                         }
    // //                     }
    // //                 }
    // //             }
    // //         },
    // //         {
    // //             $unset: ["longitude", "latitude"] // remove original properties
    // //         }
    // //     ]
    // // );

//     locSearch.createIndex({ "doc.location": "2dsphere" });
//     locSearch.find(
//         {
//             "doc.location": {
//                 $near: {
//                     $geometry: {
//                         type: "Point",
//                         coordinates: coords
//                     },
//                     $maxDistance: 100000 // in meters
//                 }
//             }
//         }
//     ).forEach(doc => {
//         musicNearCountry.push(JSON.stringify(doc));
//         print(doc["_id"]);
//     });

//     // Drop the temp collection
//     conn.close();
//     return musicNearCountry;
// }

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

// searchCountry("United States");
searchTitle("riptide");