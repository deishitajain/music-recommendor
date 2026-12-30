# Vibe Matcher

Tap how you feel on a map of energy and mood, and get the five closest songs.

Every song is a point: how energetic it is, and how happy it sounds. Your tap is a point too. The app measures the straight-line distance from your point to every song and shows the nearest five, which is the k-nearest-neighbours idea with k = 5.

The first version had seven mood buttons with a fixed list behind each one. A map can answer "calm but a bit sad", which a button couldn't.

Open `index.html` in a browser to run it. The songs are in `songs.js`. Their positions are rough guesses, so move any you disagree with.
