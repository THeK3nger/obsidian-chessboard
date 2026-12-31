# Changelog

## [Unreleased]

## v0.29.0

### New

- The board menu can now copy the current position as FEN. On interactive PGN diagrams, it can also copy the whole game as PGN.

### Behind the Scenes

- Upgraded the build to Rollup 5, added type and lint checks to the release workflow, and did some more code cleanup.

## v0.28.0

### New

- I realized the new "open on Lichess" menu was unavailable on mobile. So, now, you can tap the three-dot board menu to open a position on Lichess or jump to the current move of an interactive PGN game. Like on Desktop!

### Fixes

- `chessboard` blocks now accept `fen`, `strict`, `orientation`, and `annotations` keys regardless of capitalization, with no space or extra space after the colon. This was already the case for PGN, so it is a matter of uniformity.

## v0.27.3

### Fixes

- Only recognize `ply` options when the whole line is valid, preventing partial option values from being parsed.

### Behind the Scenes

- A bunch of refactoring to improve and clean up the codebase. *cheff kiss*

## v0.27.2

### Behind the Scenes

- Render pieces using their SVG viewBox, supporting different coordinate systems and aspect ratios while preserving the current artwork's size and placement.
- Replace regex-based piece recoloring with semantic SVG colors, preserving fixed-color artwork and allowing exact black and white palettes without color substitutions.

## v0.27.1

### Behind the Scenes

- Update third party dependencies to patch security issues.

## v0.27.0

### New

- Good news, everyone! You can now right-click a board to open its position on Lichess. On interactive PGN boards you can also open the whole game, at the move you are viewing.

## v0.26.0

### New

- Add a "Show coordinates" setting to show or hide the coordinates on the board. If you want.

### Fixes

- Annotations with an invalid square (e.g. `Hz9`) now report a clear error, and repeated whitespace in annotation lines is tolerated.

### Behind the Scenes

- Small internal refactors.
- Update the TypeScript `lib` setting to ES2022.

## v0.25.1

### Behind the Scenes

- Bump dependencies.

## v0.25.0

### New

- Add the advanced technology of showing L-shaped arrows for knight moves. This happens automatically when an arrow describes a knight jump.

### Improvements

- Make arrows easier to read with shorter, wider arrowheads and reduced opacity.

## v0.24.1

### Fixes

- PGN games with custom FEN positions now honor the FEN move indicator.

## v0.24.0

### New

- Show which color moves next beside each chessboard. The indicator can be hidden in the plugin settings.

### Fixes

- Remove the handcrafted FEN parser. Now I use chess.js "non-validating" FEN parsing whenever FEN validation is disabled with `strict: false`.

## v0.23.2

### Fixes

- Automatically refresh chessboards when plugin settings change.

## v0.23.0

### New

- ⭐ New settings for customizing the annotation colors! Some of you told me that the default colors were hard to see with particular chessboard colors. Now, you can change the colors of the annotations to match whatever you like.

## v0.22.0

### New

- Rework the settings tab to support searchable settings. This bumps the minimum required Obsidian version to 1.13.0.

### Behind the Scenes

- Preliminary refactoring of the annotations code to allow custom annotation colors.

## v0.21.0

### New

- Add `annotations:` support to `chessboard-pgn` blocks (arrows, highlights, icons, shapes), matching FEN mode. Annotations render at the target ply and hide when navigating away in interactive mode. (Thanks to @ByteJuggler for the PR)

### Fixes

- Fix CRLF-safe splitting when parsing PGN options.
- Handle edge cases in directive matching for PGN options.

## v0.20.0

### New

- Add checkmate annotation icons. You can now use `#W` for a white checkmate icon and `#B` for a black checkmate icon.
- Automatically detect and annotate checkmate moves in the PGN viewer.

### Behind the Scenes

- I reduced the size of the bundle by a whopping 70% by removing inline source maps from the production build and by minimizing the output.

## v0.19.0

### New

- Add keyboard navigation for interactive PGN diagrams. Use the left/right arrow keys to step backward and forward through moves when a board is focused.

### Behind the Scenes

- Move inline styles from TypeScript code into `styles.css`.
- Update packages.

## v0.18.0

### New

- Add optional `move-list: true` for `chessboard-pgn` blocks: shows a scrollable SAN move list beside the board (with wrapping on narrow layouts). Click a move to jump to that position. If `move-list` is enabled without `interactive: true`, interactive navigation is turned on automatically. (Thanks to @christianwannerstedt for the PR).

### Fixes

- The UI now uses sentence-case text as prescribed by Obsidian guidelines.

## v0.17.1

### Behind the Scene

- Bump TypeScript target to `es2018`
- Add more artifact checks to improve Obsidian Community score 

## v0.17.0

### Fixes

- This version doesn't add anything new but fixes **a lot** of warnings shown in the new [Obsidian Community](https://community.obsidian.md/plugins/obsidian-chessboard) page. The plugin now should follow almost perfectly the official guidelines. 🎉

## v0.16.0

### New

- ⭐ Add `orientation` parameter for PGN diagrams. Similar to FEN boards, you can now flip the board's point of view. Thanks to Mario Mui (@mariomui) for this PR.

### Fixes

- Fix a possible race condition when rendering boards with shared settings.
- Add safeguards to handle malformed content more gracefully.

## v0.15.0

### New

- ⭐ Add support for custom starting positions in PGN diagrams. Thanks to Isabelle Basso (@bellebasso) for this PR. 

### Fixes

- 🚀 Improve the performance of moving back and forward in PGN diagrams.

## v0.14.0

### New

- ⭐ Add `strict: false` option for FEN code blocks to disable chess.js validation. This allows rendering non-standard positions for chess variants, puzzles, and other use cases where standard chess rules don't apply.

### Updates

- Improved arrow design with rounded start and refined proportions.

## v0.13.0

### New 

- ⭐ Add new Shape annotations. It is now possible to highlight a square with a **square** (e.g., `Se4`), a **circle** (e.g., `Ce4`) and a **squircle** (e.g., `Qe4`). These new annotations support the same color modifiers of other annotations.
- ⭐ Add optional interactive mode for PGN diagrams. If you specify `interactive: true` in the code block you will now get Next/Previous buttons to navigate the PGN game.

## v0.12.0

### New

- ⭐ Add a "Reset to default" button in the settings to quickly revert all settings to their default values.
- The settings page now uses the new `SettingGroup` API. The new min version of Obsidian is 1.11.0

### Updates

- Chess.js has been updated to 1.4.0

## v0.11.1

### Fix

- Now the chessboard scales properly on smaller screens, making the plugin more viable on mobile devices. In the settings the "board size" option has been renamed to "maximum board size" to better reflect its purpose.

## v0.11.0

### New

- ⭐ In PGN mode, it is now possible to specify which move to display by adding the `ply` field. You can also specify how to highlight the move with the `show-move` field. See the README for more details.

### Fix

- Now the pieces are properly centered in each square.

## v0.10.0

## New

- ⭐ Added support for annotation icons. Now you can specify annotations such as `!!e2` to add a "brilliant move" icon to `e2`. Look at the README for all the supported icons.

## v0.9.0

### New

- ⭐ I moved most of the chessboard internal representation to the external library `chess.js`. The drawback is that now the plugin is 4 times bigger (from ~60Kb to ~250Kb). However, we now have a much more robust FEN validation and chessboard representation. Moreover, this will make way easier to implement more features in the future. I think it is worth the increased size.
- ⭐ The first feature enabled by this migration: PGN support. Now you can render positions via the PGN format. The feature is still very **experimental** and has several limitations.

### Fix

- Changing colors in the settings now refresh the rendering in preview mode (not in edit mode, unfortunately).

## v0.8.0

### New

- Now, if you write an invalid FEN string, you'll get a red error message in the preview explaining what's wrong. That's way better than before: the plugin just didn't render anything. Improvements!

## v0.7.0

### New

- Added the possibility to configure the color for the set pieces.
- I finally added the actual color picker UI for color picking. No more typing hex codes!

## v0.6.1

### Fixed

- Fix the parsing of colors in annotations (thanks to [@SimoneRota83](https://github.com/SimoneRota83))

## v0.6.0

### New

- Added the possibility to set annotation color (thanks to [@DekuD2](https://github.com/DekuD2))
- Added a setting to set the board size in pixels (thanks to [@advait](https://github.com/advait))

## v0.3.0

### New

I added the possibility to annotate the chessboard with arrows and and square highlighting. This feature is still in alpha but works in this way:

````
```chessboard
fen: r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R
annotations: Af8-b4 Hf8
```
````

You add an `annotations` field and you write the annotations. The format is explained in the README.

Ah, did you note that the FEN string now starts with `fen:`? This is optional but it ensure compatibility with the other chess plugin for Obsidian: Chesser.
