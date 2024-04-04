# Project Title / Description
Top Songs Around the World  -   By: RickRolls

Our project was about popular songs on spotify and which countries they were popular in. We chose this topic becasue of our shared interest in music.

## Directions to Run 

### Run Front-End 
navigate to the RickRollsFrontEnd folder and run this command  - npm run dev

### Run Express Server 

navigate to the express server folder and run this command - node server.js

## Technology Stack

- **Backend Framework**: [Node.js](https://nodejs.org/) with [Express](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Frontend Framework**: [React](https://reactjs.org/)
- **Database Population**: [Python](https://www.python.org)

We chose this technology stack because we were familiar with these technologies and wanted more experience in using them.
## Process

### Database Loading

We took all the CSV file data from our source and selected only the data points that we were going to use. Then, we connected to a mongoDB database called MusicDB, and using pandas dataframes, extracted the necissary information and exported those dataframes into the DB as seperate collections. 

## Volume

### Database Document Counts

- countries - 521377 Documents (data from: countries.csv)
- locations - 245 Documents (data from: locations.csv)
- Music - 9999 Documents (data from: 10000songs.csv)

### Issues with the data
- Loading the data was time consuming becasue our data started with a lot of unnecissary columns.
- We had to handpick the column numbers and load that data into dataframes (pandas) that we could export into our DB.

### Database Relations
    Music["Track Name"] -Relates-> Countries["name"] 
    -AND- 
    Countries["country"] -Relates-> Locations["country_code"]

## Variety

### Search Terms

- Term 1: Riptide 
- Term 2: Without
- Term 3: Without me
- Term 4: Sunflower

## Bells and Whistles

- The components of our database were a challenge to create, but we ended up really liking the result.
- We ran accross chalegens while creating geospacial queries and when trying to optomize the run time of the Track Name search (search()). 
- User Feedback / Comments are written into the music collection under an array called comments. 
