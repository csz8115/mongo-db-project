# Project Title

Our project was about the top 10000 popular songs on spotify and what countries they were popular in.

## Directions to Run 

### Run Front-End 
navigate to the RickRollsFrontEnd folder (loacted on the desktop) and run this command  - **npm run dev**

### Run Express Server 

navigate to the express server folder (loacted on the desktop) and run this command - **node server.js**

## Technology Stack

- **Backend Framework**: [Node.js](https://nodejs.org/) with [Express](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Frontend Framework**: [React](https://reactjs.org/)

For the Backend Framework we decided on Node.js and Express since this option provides a simple and efficient way to create a RESTful API. Node.js also has MongoClient which is the offical MongoDB driver for Node making querying very simple. Express also requires minimal setup and can easily be configured to a wide variety of needs. This API allows us to send JSON data that can be consumed by our React Application. We decided upon React for our frontend because of its many useful features and due to the fact that we have prior experience working with react.  
## Process

### Database Loading

We took all the CSV file data from our source and selected only the data points that we were going to use.We did this by creating a python script that would only select the indexes we wanted and load those indexes into our Mongo Database.

## Volume

### Database Document Counts

- countries - 521377 Documents 
- locations - 245 Documents 
- Music - 9999 Documents 

## Variety

### Search Terms

- Term 1: Riptide 
- Term 2: Without
- Term 3: Without Me
- Term 4: Sunflower

## Bells and Whistles

No further add on were made since we had difficultys with other parts of our system.
