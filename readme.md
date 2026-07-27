# The Internet's Top 5 Emojis

This is my project for the Polygon YSWS. 

I’ve always thought it’s cool how we communicate using emojis, so I built a 3D scene to highlight the top 5 reactions we all use way too much. Instead of just following the standard tutorials, I wanted to try out some custom geometry and interaction logic.

### How it works
- **The Shapes:** I used `SphereGeometry` for the emojis and a custom `ExtrudeGeometry` for the heart. 
- **The Tech:** Everything is done with vanilla JavaScript, CSS, and Three.js. No frameworks, no extra junk.
- **The "Feel":** I added a Raycaster so when you click an emoji, it pops up a card with a description. I also used the Canvas API to handle the textures, which made the whole thing feel a bit more dynamic.

### Why I made this
Honestly, I just wanted to see if I could make a 3D interface that doesn't feel like a standard "hello world" tutorial. Dealing with the camera angles and getting the lighting right took me a while, but it was fun to get it all working smoothly in the browser. 

Hope you like it!