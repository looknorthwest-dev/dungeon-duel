// Sisters, Oregon, 1990s, squished. Draw with characters; every row is the same length.
//   .  dirt          T  ponderosa       =  road
//   H  Luke's house  B  Bryon's house   J  Jon's house
//   C  clubhouse     P  swimming pool   N  tennis court
//   S  school        R  Ray's           F  track and football field
//   1  a dungeon entrance
// C, P, N, S, R and F are big pictures, stretched over the block you draw. Keep their sizes.
const WORLD = {
  entrances: { "1": "luke" }, // entrance character -> whose dungeon is behind it
  labels: [ // [text, column, row]
    ["Luke's", 8, 0], ["Bryon's", 4, 3], ["Tollgate", 12, 5], ["Jon's House", 7, 10],
    ["Hwy 20", 20, 3], ["McKenzie Hwy", 3, 18],
  ],
  map: `
T=.T.T.....T..==.....T.T
.=......H......==.T.....
.=.T..======.T..==......
.=....T.=........==...T.
T=..B...=..T....T.==....
.=.======NN........==...
.=......=NNCCC......==.T
.=T..T..=..CCCPP..T..==.
.=......=.....PP.....T==
T=.=================...=
.=......=............T.=
.=..T..J=..T.....T.....=
T=......=.T...T....RRR..
.=.T.FFF...........RRR..
.=...FFF.SSSSSSS......T.
==...FFF.SSSSSSS.T......
.==..FFF.SSSSSSS........
.====....SSS1SSS....T..T
....====....=...........
..T....=================
`,
};
