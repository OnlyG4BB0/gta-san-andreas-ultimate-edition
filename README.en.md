# GTA San Andreas Ultimate Edition

[Italiano](README.md) | **English**

A GTA San Andreas modpack for PC with its own launcher: 66 mods already optimised to work together, installed in the right order. It converts the game to version 1.0 by itself and leaves your original untouched.

**Free, unofficial fan project.** Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.

**[Go to the site](https://onlyg4bb0.github.io/gta-san-andreas-ultimate-edition/en/)** (English, Italian, French, German, Spanish)

![The launcher](docs/img/en/launcher1.webp)

## How to use it

1. Download `San-Andreas-Ultimate-Edition.exe` from the [Releases](../../releases/latest) page.
2. Show the launcher where your game is. The original is not modified.
3. Download the mods: the launcher opens each author's page and recognises the files as soon as you save them.
4. Press **Install**.

The launcher speaks English, Italian, French, German and Spanish. It starts in the language of Windows and you can change it at the top right.

## Requirements

| | Minimum (estimated) | Recommended (tested) |
|---|---|---|
| System | Windows 10 64-bit, version 1903 or later | Windows 11 64-bit |
| Processor | Intel Core i5-8400 or AMD Ryzen 5 2600 | AMD Ryzen 5 5600X |
| Graphics card | NVIDIA GTX 1060 6 GB or AMD RX 580 8 GB | NVIDIA RTX 3060 12 GB |
| Memory | 8 GB | 16 GB |
| Disk | 13 GB free, plus 2.5 GB for the downloads | The same, but on an SSD |
| Profile | Smooth, 1920×1080 | Ultimate, 1920×1080 |
| What to expect | About 30 fps | 59.6 fps on average, measured |

You need the original GTA San Andreas for PC, not the Definitive Edition, already installed. It was tested with the copy from the Rockstar Games Launcher. The minimum specs are an estimate and have not been tested yet.

## What this repository contains

The site, the credits, the licences and the public certificate used to sign the launcher. The source code is not public.

The launcher contains no game files and no mods by others. The artwork it shows is read from the user's own copy of the game.

## Check that it is the original

The launcher is digitally signed by **OnlyG4BB0**, with a DigiCert timestamp. Download it only from here or from the site.

- Certificate fingerprint: `4527AD68C36B9D8800A20DC596CA1E8BDF4CE863`
- SHA-256 of version 1.3.0: `eba271a32f4bfb3f956012214f200f775c94ef23a1c14c25c0030c7899f66518`
- From 1.2.0 on, the launcher tells you when a new version is out and updates itself when you press Update. It only accepts files signed by OnlyG4BB0. You can turn the check off in Settings.

If someone modifies the file, the launcher notices and warns you. The signature is self-made: Windows does not know the publisher yet and asks for confirmation on first start.

## HD textures

From the HD textures page the launcher enlarges the textures of the map and interiors up to four times with artificial intelligence, **on the user's own PC**. The images come from their copy of the game: there are none to download here or on the site.

| | Full | Quick |
|---|---|---|
| What it improves | The whole map and interiors | The textures that cover most of the map, such as roads and walls |
| Time with an RTX 3060 | About an hour | About a quarter of an hour |
| Free space | 17 GB, then takes up 9 | 7 GB |

The work can be stopped and resumed, and the textures can be removed from the same page. You need a graphics card with at least 4 GB of memory. The AI is [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN): the launcher downloads it from its official page and checks its fingerprint. Original colours, grain and transparency are put back by our own process.

## Known issues

- The game shows an error when you quit. It does not affect your saves.
- The fastman92 limit adjuster window appears at every start: close it.
- The Stowaway mission can crash the game.
- VehDeform can be unstable in crashes: turn it off on the Mods page.

## Credits and licence

The authors of the mods are listed in [CREDITI.md](CREDITI.md).

© 2026 OnlyG4BB0, all rights reserved on the launcher and the site: you may use them for free, but not copy, modify or republish them. The full terms are in [LICENSE](LICENSE). 7-Zip is included under the GNU LGPL licence ([text](licenze/7-Zip.txt)).

Grand Theft Auto and San Andreas are trademarks of their respective owners.
