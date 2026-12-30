// Sisters, Oregon, 1990s, squished. Draw with characters; every row is the same length.
//   .  dirt          T  ponderosa       =  road
//   H  Luke's house  B  Bryon's house   C  Tollgate clubhouse
//   S  school        R  Ray's           F  track and football field
//   1  a dungeon entrance
// S, R and F are big pictures, stretched over the block you draw. Keep their sizes.
const WORLD = {
  entrances: { "1": "luke" }, // entrance character -> whose dungeon is behind it
  labels: [ // [text, column, row]
    ["Luke's", 8, 0], ["Bryon's", 5, 4], ["Hwy 20", 17, 3], ["McKenzie Hwy", 2, 16],
  ],
  map: `
T.=.T..T...==..T.TT..T.T
..=..T..H...==....T.....
T.=T....=..T.==.T....T..
..=======..T..==...T...T
.T=.===........==.T.....
..=..B===.C.....==...T..
T.=..T..===========..T..
.T=....T.......T..==...T
..=.T...FFFT.......==...
T.=.....FFF....T....==.T
..=..T..FFF..T.......==.
.T=.....FFF........RRR==
T.=...T....SSS.....RRR.T
===........SSS...T....T.
..===....SSSSSSS....T...
.T..===..SSS1SSS..T....T
......===...=.......T...
T....T..================
`,
};
