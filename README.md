# Wreck Room

**Two basements. One pane of glass. Every disaster there is.**

![The front page of Wreck Room, with a neighbor in a plaid shirt standing in a wood-paneled basement](pictures/front-page.jpg)

## Download

| | |
| --- | --- |
| **Windows** | [WreckRoom-Windows.zip](https://github.com/Scariac2801/wreck-room-downloads/releases/latest/download/WreckRoom-Windows.zip) |
| **Steam Deck and Linux** | [WreckRoom-SteamDeck-Linux.zip](https://github.com/Scariac2801/wreck-room-downloads/releases/latest/download/WreckRoom-SteamDeck-Linux.zip) |

You only have to do this once. After that the game updates itself.

## What it is

You and your neighbor are each riding out the storm of the century in your own basement, with a wall of glass in between. Each basement has a display, a big red button and a yellow one.

- **Red calls a card.** It could be a tornado, a plague of frogs or something from space, and it happens to you, in your basement, right now if you want it to.
- **Yellow ends your turn.** Press it before anything else and you skip the whole thing, but you only get three of those.
- **Press red again if you dare.** Every extra card hits harder. Live through it and you take one of your neighbor's skips.
- **Last one standing gets out.** You've each got 10 health, and the storm keeps getting worse until somebody doesn't make it.

You'll see everything that happens on the other side of the glass. You'll never see their cards.

| | |
| --- | --- |
| ![A card on the display next to the red and yellow buttons](pictures/your-display.jpg) | ![A tornado throwing boxes and bowling pins around the basement](pictures/tornado.jpg) |
| ![Looking through the glass at the neighbor's basement](pictures/through-the-glass.jpg) | ![A big green blob with eyes sliding across the carpet](pictures/the-goo.jpg) |
| ![A moose standing in the basement with its antlers up by the window](pictures/the-moose.jpg) | ![A rubber duck the size of a couch sitting on the carpet](pictures/the-duck.jpg) |

There are 68 cards. Some are natural, some really aren't, and a few are actually good for you. You can save one for later. Sit on a bad one and it gets worse. Sit on a good one and it gets better.

## Ways to play

- **Play the neighbor:** you against the computer, easygoing to storm chaser.
- **Play online:** one of you gets a six-letter code, the other types it in. Steam Deck and Windows can play each other.
- **Pass it around:** two people, one screen. The cards get covered up when you hand it over.

## Setting it up

**Windows**

1. Right-click the zip and pick **Extract All**.
2. Open the WreckRoom folder and run **Wreck Room.exe**.
3. Windows may say it doesn't know who made this. Pick **More info**, then **Run anyway**.

**Steam Deck**

1. In Desktop Mode, right-click the zip and pick **Extract**.
2. Open the WreckRoom folder, right-click **wreck-room.sh** and pick **Add to Steam**.
3. Go back to Gaming Mode. It's in your library under **Non-Steam**.

## Controls

| | Controller | Keyboard |
| --- | --- | --- |
| Red button | B | Space |
| Yellow button | Y | Q |
| Play a card | A | Enter |
| Look up at the glass | X | F |
| Knock on the glass | L1 | G |
| Pause | Menu | Esc |

The mouse works too. Just click the buttons.

## Good to know

- **Updates:** the game looks here when it starts, brings down what's new and checks it before using it. You can have it ask first under **Settings, Updates**.
- **Playing online:** the two games find each other through [ntfy.sh](https://ntfy.sh), a free message service, with sealed notes that only somebody with your code can read. Then they talk straight to each other. You both need the same version.
- **Your settings** stay on your own machine, in `%APPDATA%\Wreck Room` on Windows and `~/.config/Wreck Room` on Linux.
- **Made with** [Electron](https://www.electronjs.org), [three.js](https://threejs.org) and [Rapier](https://rapier.rs), and the fonts Archivo and Shrikhand. Their licenses come with the game. Every picture, model and sound in it was made for it.
