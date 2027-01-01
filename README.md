# Dungeon Duel

Sisters, Oregon, 1990s. Walk to the old high school, head down to the boiler
room, grab the mixtape and get out. Then build a nastier dungeon for the other guy.

## Play

**https://looknorthwest-dev.github.io/dungeon-duel/**

Arrows or WASD move, Space waits, F lights oil, M mutes the music. Nothing moves until you do.

## Your character

Redraw `characters/bryon.js`, then pick B$ above the map.
Jon: same deal with `characters/jon.js`. The game remembers your choice.

## Build your dungeon

1. Copy `dungeons/luke.js` to `dungeons/bryon.js` and change `DUNGEONS.luke` to `DUNGEONS.bryon`.
2. Redraw the room. The key is at the top of the file.
3. In `index.html`, add `<script src="dungeons/bryon.js"></script>` under Luke's.
4. In `world.js`, add `"2": "bryon"` to `entrances` and draw a `2` somewhere on the map.

Street shapes © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

The code was written with Claude. The bad ideas are our own.
