/*
    This page houses the functions to connect to the mongo database.  
*/
export function connect(){
    const conn = new Mongo('localhost:27017'),
      db     = conn.getDB('MusicDB'),
      music = db.getCollection('Music'),
      locations = db.getCollection('locations'),
      countries = db.getCollection('countries');

}