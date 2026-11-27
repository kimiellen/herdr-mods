# no-wrap-navigation

Non-wrapping space and tab navigation for the Herdr desktop app. Herdr's
native `space.prev`, `space.next`, `tab.prev` and `tab.next` wrap around at
the ends; this mod replaces them so that reaching the first or last item does
nothing: no jump, no toast, no focus change.

## Keys

| Key | Command | Effect |
|---|---|---|
| `alt-k` | `no-wrap-navigation.space-prev` | Previous space (up); no-op on the first |
| `alt-j` | `no-wrap-navigation.space-next` | Next space (down); no-op on the last |
| `alt-h` | `no-wrap-navigation.tab-prev` | Previous tab (left) in the current space; no-op on the first |
| `alt-l` | `no-wrap-navigation.tab-next` | Next tab (right) in the current space; no-op on the last |
| `alt-0` | `no-wrap-navigation.first` | Jump to the first space and its first tab |

Tabs are navigated within the shown space only, in the order Herdr lists
them, skipping settled tabs exactly like the native commands. Spaces follow
the order `spaces()` reports, across machines.

## Install

Read ~/.config/herdr-app/AGENTS.md, then add this mod: https://github.com/kimiellen/herdr-mods/tree/main/no-wrap-navigation

By hand:

1. Copy `mods/no-wrap-navigation/` into `~/.config/herdr-app/mods/` and check
   it loads:

   ```sh
   herdr-app check ~/.config/herdr-app/mods/no-wrap-navigation
   ```

2. Merge `keys.json` into the `global` section of
   `~/.config/herdr-app/keys.json` (replacing the native
   `space.prev`/`space.next`/`tab.prev`/`tab.next` bindings for these four
   keys if they are there).

3. Give the mod a place to run. It is a `place: none` mod with no UI, and
   Herdr only delivers `<mod>.<command>` keys to a mod that has a running
   copy. Add one zero-size block to your layout
   (`~/.config/herdr-app/layouts/<name>.json`, a personal layout — clone a
   shipped one first) among the root's children:

   ```json
   { "id": "no-wrap-navigation", "type": "block",
     "size": { "px": 0 },
     "content": { "mod": "no-wrap-navigation" } }
   ```

   The block is invisible and takes no space, but it starts the mod's command
   loop and keeps it alive across hot reloads and layout switches.

4. Confirm nothing is broken: `herdr-app status` should show
   `"errors": []`.

## How it works

`mods/no-wrap-navigation/main.js` runs a `nextCommand()` loop. On every
command it re-reads `spaces()` (or the active space's `tabs`, filtered to
`settled === false`), finds the `active` item's index in the array and picks
the neighbor. No neighbor means a plain return. Otherwise it runs
`space.select { id }` or `tab.select { id }` with the target's stable id —
never the native wrapping commands.

Requires Herdr desktop app 0.1.18 (developed against its `herdr.d.ts`; check
yours matches before installing).
