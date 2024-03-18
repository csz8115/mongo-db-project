import pandas as pd

# Path to the csv files 
# song_path = 
# country_path = 
# location_path = 

# Import csv and delimit using ","
songs_df = pd.read_csv(song_path, delimiter = ',' ) 
country_df = pd.read_csv(country_path, delimiter = ',' ) 
location_df = pd.read_csv(location_path, delimiter = ',' ) 

# Pull out needed columns in dataframe
songs = songs_df.iloc[:, [1, 3, 5, 8, 9, 12, 15, 19, 33]]
countries = country_df.iloc[:, [1, 2, 6]]
locations = location_df.iloc[:, [0, 1, 2, 3]]

# Print dataframe
print(songs)
print(countries)
print(locations)
