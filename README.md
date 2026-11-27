# herdr-mods

Mods for the [Herdr](https://herdr.dev) desktop app. Each folder is one mod,
and its page says what it does, what it needs and how to install it.

## Mods

### no-wrap-navigation

Non-wrapping space and tab navigation for `alt-h/j/k/l`: at the first or last
space/tab the key does nothing instead of jumping to the other end. Settled
tabs are skipped, like the native commands.

Read ~/.config/herdr-app/AGENTS.md, then add this mod: https://github.com/kimiellen/herdr-mods/tree/main/no-wrap-navigation

## Install by hand

Copy a mod's `mods/<name>` folder (or symlink it) into
`~/.config/herdr-app/mods/` and check it loads:

```sh
herdr-app check ~/.config/herdr-app/mods/no-wrap-navigation
```

Then merge the keys from that mod's `keys.json` into your
`~/.config/herdr-app/keys.json`. Each folder has a README with the full
details for that mod.

## Hacking

Mods hot reload on save. Check a change with `herdr-app check` and confirm the
running window has no errors with `herdr-app status`.
