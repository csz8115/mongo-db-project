import pandas as pd
from pymongo import MongoClient

# Connect to the database and authenticate
client = MongoClient('mongodb://UserAdmin:student@localhost:27017')
db = client['MusicDB']

# Connect to the database and collections
music_col = db["music"]
country_col = db["countries"]
location_col = db["locations"]

# Path to the csv files 
song_path = "data/top_10000_1960-now.csv"
country_path = "data/universal_top_spotify_songs.csv"
location_path = "data/world_country_and_usa_states_latitude_and_longitude_values.csv"

# Import csv and delimit using ","
songs_df = pd.read_csv(song_path, delimiter = ',' ) 
country_df = pd.read_csv(country_path, delimiter = ',' ) 
location_df = pd.read_csv(location_path, delimiter = ',' ) 

# Pull out needed columns in dataframe
songs = songs_df.iloc[:, [1, 3, 5, 8, 9, 12, 15, 19, 33]]
countries = country_df.iloc[:, [1, 2, 6]]
locations = location_df.iloc[:, [0, 1, 2, 3]]

# Drop the collections
result = music_col.delete_many({})
print(result, "\n1")
result = country_col.delete_many({})
print(result, "\n2")
result = location_col.delete_many({})
print(result, "\n3")

# Put the information into the database. 
result = music_col.insert_many(songs.to_dict('records'))
result = country_col.insert_many(countries.to_dict('records'))
result = location_col.insert_many(locations.to_dict('records'))

