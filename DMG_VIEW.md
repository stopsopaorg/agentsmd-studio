# How the window of the .dmg is arranged

What the user sees after opening the `.dmg` in Finder: the app, the link to Applications, a dashed arrow between
them and `README.txt` below. This document describes how it is done in this project and why, so that the same can
be repeated in another project packaged with electron-builder (checked with `dmg-builder` 26.18.0).

Files involved:

| File                   | Role                                                                             |
| ---------------------- | -------------------------------------------------------------------------------- |
| `electron-builder.yml` | section `dmg`: background, positions of the icons                                |
| `scripts/build.ts`     | `writeDmgBackground()` and `writeDmgReadme()`: generate the files put in the dmg |
| `xx.ts`                | command `dmg`: build only the dmg and open it, to see the result of a change     |

## The problems we started with

1. `README.txt` was below the visible part of the window.
2. The window had a vertical scrollbar.
3. Extra faded icons were visible (`.background.tiff`, `.VolumeIcon.icns`).

## Causes (the non-obvious part)

### `dmg.window` is ignored when the dmg has a background picture

`node_modules/dmg-builder/out/dmgUtil.js`, `customizeDmg()`:

- with `backgroundColor` (no picture): the size of the window is taken from `dmg.window`,
- with a background picture: the size of the window is **the size of the picture**, `dmg.window.width` and
  `dmg.window.height` are not used at all.

When neither `dmg.background` nor `dmg.backgroundColor` is set, dmg-builder uses its own template
`node_modules/dmg-builder/templates/background.tiff`, which is 540x380. So our `window: { height: 440 }` did
nothing: the window was 380 high and the README placed at `y: 310` didn't fit.

Conclusion: **to change the size of the window, change the size of the background picture.**

### The window is lower than its declared height

The declared height includes what Finder adds: title bar, and the path bar and the status bar when the user has
them turned on (View > Show Path Bar / Show Status Bar). With all of them about 90 points are lost. Finder also
wants some margin below the label of the lowest icon, otherwise it shows a scrollbar.

Measured in this project, window 500 high, icons 80 (default):

- README at `y: 320`: scrollbar (with path bar and status bar visible),
- README at `y: 290`: no scrollbar.

Rule of thumb: `y` of the lowest icon at most `height of the window - 210`.

### Hidden files in the root of the dmg

Finder with "show hidden files" turned on (Cmd+Shift+.) shows them as faded icons. They are not positioned by
anything, so Finder places them in a free spot, also outside of the visible part, which causes a scrollbar.

| File               | Where it comes from                       | How to get rid of it                           |
| ------------------ | ----------------------------------------- | ---------------------------------------------- |
| `.VolumeIcon.icns` | `dmg.icon`, by default the icon of the app | `icon: null`                                   |
| `.background.tiff` | the background picture                    | only by having no picture (`backgroundColor`)  |

`.background.tiff` can't be moved or positioned: dmg-builder always writes it to the root, and `dmg.contents`
accepts only `type: file | dir | link` (no way to give coordinates to a file which is already in the image).
So the choice is: the arrow and one faded icon for the users showing hidden files, or no arrow and no extra file.
We chose the arrow: Finder hides these files by default, an ordinary user sees 3 icons.

## The solution

### 1. Own background picture, generated during the build

`scripts/build.ts`, `writeDmgBackground()`:

1. writes `release/background.svg`: a rectangle 540x500 filled with `#ececec` and a dashed arrow, the root
   element has `width`/`height` twice as big as the `viewBox` (1080x1000),
2. `sips -s format png background.svg --out background@2x.png` (retina, 1080x1000),
3. `sips -z 500 540 background@2x.png --out background.png` (540x500).

electron-builder is given `background.png`; when a file with the same name and `@2x` exists next to it, it joins
both into one tiff with `tiffutil` by itself.

`sips` is a tool of macOS, so `build.ts` has to run on a mac (true also for our CI runners). `release/` is not
committed, the picture is always generated, the same way as `release/README.txt`.

The arrow in the svg, centered at x 272, y 130 (between the icons):

```svg
<path d="M 242 118 H 272 V 100 L 302 130 L 272 160 V 142 H 242 Z" fill="none" stroke="#555555"
      stroke-width="1.5" stroke-dasharray="5 4" stroke-linejoin="round"/>
```

### 2. `electron-builder.yml`

```yaml
dmg:
  background: release/background.png
  # no icon of the volume: it would be the next hidden file (.VolumeIcon.icns)
  icon: null
  contents:
    - { x: 130, y: 130 } # the app
    - { x: 410, y: 130, type: link, path: /Applications }
    - { x: 270, y: 290, type: file, path: release/README.txt }
```

- no `window`: it would be ignored, the size comes from the picture,
- `x`, `y` are the **center** of the icon, in points, from the top left corner of the content of the window,
- `background` is resolved relative to the directory of build resources (`build/`) and then to the root of the
  project,
- `y: 130` of the app and of Applications has to match the `y` of the arrow in the svg.

### 3. Preview: `xx dmg`

```sh
node scripts/build.ts
APP="release/mac-arm64/AgentsMD Studio.app"
if [ -d "${APP}" ]; then
  node_modules/.bin/electron-builder --prepackaged "${APP}" --mac dmg --arm64 --publish never
else
  /bin/bash electron/matcher/compile.sh
  node_modules/.bin/electron-builder --mac dmg --arm64 --publish never
fi
VERSION="$(node -p "require('./package.json').version")"
hdiutil detach "/Volumes/AgentsMD Studio ${VERSION}-arm64" > /dev/null 2>&1 || true
open "release/AgentsMD-Studio-${VERSION}-arm64.dmg"
```

- `--mac dmg`: only the dmg target, no zip,
- `--prepackaged`: reuses the app already packaged by `xx dist`, so one round takes seconds,
- `hdiutil detach`: unmounts the previous version of the image, otherwise Finder keeps showing the old one.

Loop of work: change `electron-builder.yml` or the svg in `scripts/build.ts` -> `xx dmg` -> look at the window.

## Applying it to another project

1. Decide: arrow (background picture, `.background.tiff` visible with hidden files shown) or plain color
   (`backgroundColor: "#ececec"` + `window: { width, height }`, no extra file at all).
2. With the picture: generate it in the size the window should have, with the `@2x` variant. Height: `y` of the
   lowest icon + 210.
3. `icon: null`, unless the icon of the mounted volume matters more than one more hidden file.
4. Put the positions in `dmg.contents`, the upper row at the `y` of the arrow.
5. Add a preview command like `xx dmg` and check with the path bar, the status bar and hidden files turned on:
   that is the worst case.
