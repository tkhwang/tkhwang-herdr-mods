<p align="center"><b>English</b> · <a href="./README.ko.md">한국어</a></p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="tkhwang-herdr-mods: a schematic of the Herdr app window that config/layouts/tkhwang-herdr.json builds, each block tagged with the mod that fills it (better-spaces and agents-dev in the sidebar, better-tabs as the tab bar, file-icons, better-changes and git-graph sharing the side panel, tkhwang-update's pill over the status bar), and a terminal running ./sync.sh apply">
</p>

<p align="center">
  <a href="https://herdr.dev/core/"><img src="./assets/readme/badge-herdr.svg" height="28" alt="Herdr app 0.1.21"></a>
  <a href="./sources.json"><img src="./assets/readme/badge-mods.svg" height="28" alt="18 mods, 11 patched"></a>
  <a href="https://github.com/MarcozVD/herdr-layout-catppuccin"><img src="./assets/readme/badge-theme.svg" height="28" alt="Theme: Catppuccin Mocha and Latte"></a>
</p>

My [Herdr app](https://herdr.dev/core/) window, as files: my layout and config, the Herdr and open-source mods it uses kept exactly as their authors ship them, my changes to each kept apart as one patch per mod, and the few files I wrote myself. `sync.sh` puts them together and installs them. Moved here from [tkhwang-dotfiles](https://github.com/tkhwang/tkhwang-dotfiles).

## <img src="./assets/readme/section-01.svg" height="28" align="top" alt="01">What it changes

| Where | What you get |
| --- | --- |
| **Orchestrator list**<br>`tkhwang-orchestrator` | the first list, above Spaces: the terminals work is handed out and kept track of from. `+` starts a terminal or an installed agent, or takes in the focused terminal, and a click on a row goes to it |
| **Spaces list**<br>`better-spaces` | branch, PR status and dev server ports per space, nested worktrees, workbranch tasks named after their repo or task folder, and one status mark per space: ▶ working, ❚❚ needs you, ■ done |
| **Agents list**<br>`agents-dev` | agents grouped under their space with dev server ports shown once per space, each row what its agent does (its kind when it has no title) beside its icon on a tile in the agent's color, with its own branch when they differ and its repo in a multi-repo task; the current space and agent each marked with a bar |
| **The lists' places, and folding them**<br>Orchestrator, Spaces, Agents | Orchestrator at the top and Agents at the bottom are each as tall as their rows (Agents grows upward), and Spaces has what is between. A click on a list's name (it has a chevron after it) folds the list to its header, and another opens it again; a folded header keeps the most urgent status mark under it |
| **Tab bar**<br>`better-tabs` | tabs that wrap onto more lines and drag to reorder, then `+`, the window switch, and **Files**, **Changes** and **Git** buttons that drag too or tuck into a ⋮ menu |
| **Window switch**<br>`tkhwang-view-mode` | [1] \| [1\|2] \| [1\|2/3]: the shown tab's main window alone, with one window beside it, or with two stacked beside it |
| **Side panel**<br>`file-icons`, `better-changes`, `git-graph` | Files, Changes and Git show one folder, the tab's main window's or one picked in the banner at their top, and the focus no longer moves them; the banner names the project, then `repo │ branch` with its git state |
| **Side panel, Files**<br>`file-icons` | that folder as a tree with VS Code's Material Icon Theme icons and git letters; a click opens the file in the file tab |
| **Side panel, Changes**<br>`better-changes` | staged and unstaged changes as a tree, diffs in syntax colors, discard buttons, AI commit messages, a Push button and the Files panel's icons |
| **Side panel, Git**<br>`git-graph` | a commit graph, or a Manygit list in a folder of repos |
| **Port badges**<br>`tkhwang-ports` | the dev servers of a space, found by themselves; a click on one opens it in the browser or shares it with your phone over Tailscale |
| **Phone button**<br>`tkhwang-phone` | at the right of the status bar: what the Herdr app on a phone needs to take over this Mac's terminals, the address to give it, and a switch that keeps the Mac awake while you're off desk |
| **Side panel, font**<br>`tkhwang-panel-font` | Files, Changes and Git in one font, text size and line height, set in Mod settings (**⌘⌥,**) |
| **Center, file tab**<br>`tkhwang-markdown` | a file clicked in Files (or a Markdown file in Changes) in a tab of its own: **View**, **Diff** since the last commit, or **Edit**, saved as you type |
| **Update pill**<br>`tkhwang-update` | a pill when `main` here has commits the app doesn't: **What changed** lists them, **Update** installs them |
| **Mod settings**<br>`better-config` | **⌘⌥,** opens every installed mod's settings in one dialog, drawn like Herdr's own Settings; `./sync.sh backup` keeps them in `config/mod-settings.json` |
| **Terminal**<br>copy-on-select | copies a selection on mouse release |
| **Theme**<br>Catppuccin | Mocha in dark mode, Latte in light mode, a `#60b9fc` accent |

Each mod's whole story is under **Mods**, below.

<details>
<summary>Fallbacks: <code>tabs-dev</code>, <code>spaces-dev</code>, <code>changes-dev</code>, <code>files-dev</code></summary>

`tabs-dev`, `spaces-dev`, `changes-dev` and `files-dev` stay installed as fallbacks: put one back in the layout's tabs, spaces, changes or files block to switch. `files-dev` was the Files panel before `file-icons`; back in the files block, Files shows the folder Changes and Git show, with the banner, as `file-icons` does. `tabs-dev` was the tab bar before `better-tabs`, and what only it opens isn't reachable from `better-tabs`: the **Open with Zed** `+` menu (`herdr-open-with-zed`) and the Markdown icon, which opens the file tab on the Markdown file `files-dev` or Changes is on. Its window switch moved out into `tkhwang-view-mode`; with `tabs-dev` back, take the layout's `view-mode` block out, or both switches fold windows.

</details>

## <img src="./assets/readme/section-02.svg" height="28" align="top" alt="02">Quick start

```bash
git clone https://github.com/tkhwang/tkhwang-herdr-mods.git
cd tkhwang-herdr-mods
./sync.sh apply
```

After a first `apply`, restart Herdr (it sees new mod folders at start) and pick the `tkhwang-herdr` layout with ⌘⇧L, or run `herdr-app do layout.switch '{"name":"tkhwang-herdr"}'`. Every file `apply` replaces is moved to `~/.config/herdr-app.bak-<time>-<pid>/` first. From then on, a pill at the bottom of the window says when `main` here has moved on, and installs it (`tkhwang-update`, below).

Read **Before you apply**, below, first: what runs, and what reaches the network.

## <img src="./assets/readme/section-03.svg" height="28" align="top" alt="03">How this repo is organized

Other people's code and mine are kept apart, so it is always clear what I changed, and an upstream release can be taken without redoing my changes by hand.

| Folder | Whose | What |
| --- | --- | --- |
| `upstream/<mod>/` | theirs | the mod as its source ships it, at the commit `sources.json` pins; never edited by hand |
| `upstream/<mod>.extra/` | theirs | single files taken into that mod from another repo (`navigation.js` from filipores/herdr-spaces-status; `lookup.js` and `icons.js` from file-icons) |
| `patches/<mod>.patch` | mine | everything I changed in that mod, as one diff against its upstream |
| `own/shared/` | mine | files several mods carry the same copy of: `panel-folder.js`, `panel-font.js`, `markdown.js`, `syntax.js`, `ports.js`, `listeners.js`, `tailscale.js`, `section-fold.js`, `play.svg`, `pause.svg`, `stop.svg` |
| `own/mods/<mod>/` | mine | mods written from scratch: `tkhwang-view-mode`, `tkhwang-markdown`, `tkhwang-update`, `tkhwang-panel-font`, `tkhwang-orchestrator`, `tkhwang-ports`, `tkhwang-phone` |
| `config/` | mine | `layouts/tkhwang-herdr.json`, `settings.json`, `keys.json`; `mod-settings.json`, each mod's `settings` (below) |
| `licenses/<source>/` | theirs | each source's `LICENSE` and `NOTICE`, as shipped at the pinned commit; `NOTICE-<commit>` beside it while mods from one source are pinned at different commits |
| `sources.json` | | where each mod comes from: repo, path, commit (and tag), license, extra files, shared files |

<p align="center">
  <img src="./assets/readme/sync-flow.svg" width="100%" alt="How sync.sh puts the mods together: their code (upstream/&lt;mod&gt;/, upstream/&lt;mod&gt;.extra/) and my changes (patches/&lt;mod&gt;.patch, own/shared/&lt;file&gt;, own/mods/&lt;mod&gt;/, config/) kept apart; build puts them together in build/mods/&lt;mod&gt;/, apply installs that into ~/.config/herdr-app/, backup takes the app's changes back into patches/, own/ and config/, and update takes a new release from their repos, merged three ways with my patch">
</p>

Each mod in `sources.json` has a `kind`:

- `herdr`: a clone of one of Herdr's own mods, from [herdrdev/herdr-app](https://github.com/herdrdev/herdr-app)'s `defaults/mods/` at the version it was cloned from (`cloned_from` in its `mod.json`).
- `oss`: someone else's open-source mod, kept here with its license.
- `fetch`: an open-source mod with no license, so not kept here: `apply` downloads it at the pinned commit.
- `own`: a mod in `own/mods/`.

The themes have no license either: `apply` downloads them at the pinned commit and checks each one's sha256.

## <img src="./assets/readme/section-04.svg" height="28" align="top" alt="04">Commands

```bash
./sync.sh status                   # each mod: where it's from, my patch's size, whether the app has this build; what the last apply installed
./sync.sh backup                   # ~/.config/herdr-app -> patches/, own/, config/
./sync.sh apply                    # build, then install into ~/.config/herdr-app
./sync.sh build                    # only put the mods together, into build/mods
./sync.sh update                   # every upstream to its newest version, keeping my patches; one my patch doesn't go onto is left as it is, and it says why
./sync.sh update --dry-run         # the same, writing nothing but the fetches into work/.cache
./sync.sh update <name> [<ref>]    # one mod or themes/<file>, to <ref> (a tag, a branch or a full commit) or its newest; a merge that needs a hand waits in work/<name>/
./sync.sh update <name> --continue # finish it after fixing what waits in work/<name>/
./sync.sh update <name> --abort    # drop it
```

**Day to day.** Change a mod or the layout in the app, which reloads at once, then `./sync.sh backup` and commit. The commit shows my change and nothing else: `backup` rewrites each mod's patch against its upstream and puts the shared files back in `own/shared/`. It stops, changing nothing, if the copies of a shared file in the app differ.

<details>
<summary><b>Mod settings</b>: kept in <code>config/mod-settings.json</code>, never in a patch</summary>

A mod's settings are the values in its installed `mod.json` under `settings`: only what I changed, the mod's code has the defaults. `better-config` (⌘⌥,) edits them in the app. They're kept in `config/mod-settings.json`, one entry per mod, and never in `patches/` or `own/`: `backup` takes each mod's `settings` block out into that file and, when the rest of the `mod.json` is what the build had (better-config rewrites the whole file in its own layout), puts back the built text, so the patch holds only code; `build` writes each entry into the mod's built `mod.json` after its patch and shared files. So an upstream release that changes its `mod.json` merges without my values in the way, and a reset in better-config (which drops the key, or the whole block) leaves the entry out at the next `backup`. Fetched mods (copy-on-select) take no settings here.

</details>

<details>
<summary><b>Taking upstream releases</b>: <code>./sync.sh update</code> merges each new release with my patch</summary>

`./sync.sh update` takes every upstream in `sources.json` to its newest version, one at a time, and moves only the ones my changes still go onto; the others stay exactly as they were, and it says why. The newest version is, for a Herdr clone, the version of Herdr installed here (`herdr-app --version`; Herdr's newest release when it isn't installed), since that is the app the clone runs in; for a mod pinned at a tag, the newest release tag; for any other, the head of its repo's default branch. A mod whose folder upstream didn't change keeps its pin.

For each mod it merges three ways, file by file: the old upstream, the old upstream with my patch, and the new upstream. A Herdr clone's two upstreams first get what Herdr's `mod.clone` does to a clone, which my patch carries: its own asset paths and overlay names renamed (`mods/agents/…` to `mods/agents-dev/…`) and `cloned_from` in `mod.json`. So the merge sees only my changes, new code from Herdr names the clone's own files, and `cloned_from` takes the new version. The mod moves when every file merges, my patch against the new upstream builds exactly the merged files, and `herdr-app check` passes the mod with its shared files. Then `upstream/<mod>/` and its extra files, the patch and the pins in `sources.json` are written together. A mod's extra files (`upstream/<mod>.extra/`) follow the head of their own repos in the same merge. A fetched mod or a theme only moves its pin, and a theme its sha256, once its files are there and check out.

A mod stays as it is, and the update says why, when:
- my patch and upstream changed the same place in a file, or upstream deleted a file I changed, or changed one I deleted; it names the files;
- `herdr-app check` rejects the merged mod; its errors are shown;
- upstream moved the mod's folder: it names the new one, and setting `path` in `sources.json` to it follows it;
- upstream removed the folder, or the newest version isn't ahead of the pinned one (Herdr installed here is older than the clone, say);
- `upstream/<mod>/` isn't what upstream shipped at the pinned commit: the merge starts from it, so put back what upstream ships and keep the change in the patch.

It ends with what moved, what stayed and what was already up to date, and exits with 1 when something stayed. Under each mod that moved it lists the upstream commits that came in, the README lines that still name the old version, and a `LICENSE` or `NOTICE` the source changed (`licenses/` keeps them as shipped at the pinned commit). Then `./sync.sh apply`, check the app, and commit `upstream/`, `patches/` and `sources.json`, a mod to a commit. The update starts from `patches/`, so back up first (`./sync.sh backup`) when the app has changes of its own.

To take one that stayed by hand, `./sync.sh update agents-dev` (or with a ref: `./sync.sh update git-graph v0.4.0`) merges the same way but leaves what needs a hand in `work/agents-dev/`, with conflict markers: fix it there, then `./sync.sh update agents-dev --continue` checks it again and takes it, or `--abort` drops it; `--continue` refuses when the patch or the mod's entry in `sources.json` changed since the merge (a `backup` meanwhile), since taking it would write over that change. Nothing in `upstream/`, `patches/` or `sources.json` changes before that. Upstream repositories are kept in `work/.cache/` as blobless clones (their history, a file's contents downloaded only when read), fetched once a run.

</details>

<details>
<summary><b>What apply does</b>: copies, checks, keeps what it replaces, records what it installed</summary>

It copies, never links: the app rewrites the layout file as the window is used. Each changed mod is staged beside the app folder, so the app never loads a partial mod, and checked with `herdr-app check` before any goes in; if one fails, nothing is installed. Every file it replaces is moved to `~/.config/herdr-app.bak-<time>-<pid>/` first. Last, it records what it installed in `~/.config/herdr-app/tkhwang-herdr-mods.json`: the commit, that commit's tree, the branch and whether the checkout had uncommitted changes, which `tkhwang-update` compares with GitHub; a run that stops part way keeps the record of the install before it. Mods that `sources.json` doesn't name are left alone by every command. `sync.sh` needs `jq`, `git`, `rsync`, `curl`, `shasum` and `perl`, all on macOS.

For port badges, `apply` follows the order in `sources.json` and installs both Spaces mods before `agents-dev`. If an update stops partway through, run `./sync.sh apply` again from the intended revision. For a rollback, restore `better-spaces`, `spaces-dev` and `agents-dev` together. An older Spaces mod cannot refresh the ports shown in a newer Agents list.

</details>

## <img src="./assets/readme/section-05.svg" height="28" align="top" alt="05">Before you apply

- **What runs, and what reaches the network.** `better-spaces` runs `git`, `hc` and `gh` (GitHub with your local `gh` login), and every 5 seconds `lsof` and `ps` to find dev servers on this computer. **Share on Tailscale** in a port badge's popup runs `tailscale serve`, which opens that one port to the devices your tailnet's access rules let in, over HTTPS; nothing is shared before that click, and never to the internet (no Funnel). `tkhwang-phone` only reads whether Tailscale, SSH and herdr-core are up, on this computer; it never turns SSH on, and its **Off desk** switch runs `caffeinate`. The first HTTPS visit makes Tailscale get a certificate, which puts this computer's `ts.net` name in the public certificate logs. The sparkle **Message** button in `better-changes` runs `claude -p`, so the staged diff goes to Anthropic through your Claude Code login, and its Push button runs `git push` with your git credentials. `git-graph` reaches the network only on Fetch, Pull, Push or deleting a remote branch, and asks GitHub's releases API once a day for a newer release. `tkhwang-update` asks GitHub's public API every 3 hours for this repository's newest commit on `main` (and, when that moved, for the commits since the installed one), with no token and nothing about you; its **Update** downloads that commit from GitHub and runs its `sync.sh apply`. `markdown-browser` uses no network. `file-icons` runs `sh` to list folders and `git` to read status, on the space's machine, and uses no network. `tkhwang-markdown` runs `git` only to read (the Diff view, on the file's machine), writes only the file you edit in it, and uses no network. `better-config` runs `sh` to list `mods/` and `mkdir` for `~/.config/herdr-mods/better-config/`, writes only the `mod.json` of a mod whose setting you change and its copy there, and uses no network.
- **Workbranch wrappers.** In a folder of repos that is not a repo itself, `better-changes` and `changes-dev` show a repo picker and `git-graph` shows a Manygit list (in the side panels, a workbranch task folder shows its repositories in the banner instead, and the first of them below it), and `better-spaces` and `agents-dev` name a workbranch task space (a `.workbranch.task` file beside its repos, or a folder of repos right under a project's `.workbranch.config` other than `_base`) after its repo with the branch under it when it holds one repo, and after its task folder when it holds several, since those repos are the same in every task; there `better-spaces` shows the project under the name and a repo's branch only when it isn't the task's (no PR status for a task folder). A plain folder of repos and a project's own folder keep their names.
- **Theme picks.** A theme picked in Settings > Look is kept per layout in `layouts/.state/`; pick the Catppuccin themes there again if one was picked before.
- **Command time limit.** Herdr stops a command after 30 s, so a slow fetch or push in `git-graph` can fail.

## <img src="./assets/readme/section-06.svg" height="28" align="top" alt="06">Mods

Each change is also marked with a comment in the code, so `grep -n "status mark" patches/better-spaces.patch` (or the same in `build/mods/better-spaces/`) finds every line of it.

### Mine: config, shared files and my own mods

In `config/` and `own/`.

<details>
<summary><b><code>config/layouts/tkhwang-herdr.json</code></b> · the window</summary>

Clone of the shipped `main` layout; the sidebar's lists (`sidebar-lists`) start with a block `orchestrator` that points to `tkhwang-orchestrator`, and the three list blocks have `min` 20, so each folds to its header's height (`section-fold.js` below); the lists size themselves (Orchestrator and Agents to their rows, Spaces to the rest), so `sidebar-lists` is `resizable: false` and their boundaries aren't dragged; its spaces block points to `better-spaces`, its agents block to `agents-dev`, its Files block to `file-icons`, its Changes slot to `better-changes`, its tab bar to `better-tabs` (its Files, Changes and Git buttons in the block's `props`), a 0px `view-mode` block at the bottom to `tkhwang-view-mode` and a 0px `panel-font` block to `tkhwang-panel-font` (beside copy-on-select's), its side panel (`panel-body`) has a third block, `graph`, for `git-graph`, and its `work` column floats a block, `mods-update`, at its bottom center for `tkhwang-update`. Its theme is Catppuccin: `herdr-catppuccin` (Mocha) in dark mode, `herdr-catppuccin-latte` in light mode.

</details>

<details>
<summary><b><code>config/settings.json</code>, <code>config/keys.json</code></b> · app look and keys</summary>

App look and keys; `keys.json` also carries markdown-browser's `mod:markdown-browser` section (`⌘⇧O`) and better-config's `cmd-alt-,` (`⌘⌥,`).

</details>

<details>
<summary><b><code>own/shared/panel-folder.js</code></b> · one folder for Files, Changes and Git</summary>

**Marker:** `panel folder`, in `file-icons`, `files-dev`, `better-changes` and `git-graph`

The shipped panels follow the focused pane, each on its own, so a click on a second or third pane, or the tab bar's view switch moving the focus, moved Files, Changes and Git to other folders. The three now show one folder for the shown tab, whatever has the focus: its main window's, the tab's first pane, which the tab bar's 1 shows.

A banner at the top of each panel, above its header, says what that is, coarse to fine and large enough to read at a glance when moving between projects, drawn the same way in every case. Its top row names what holds the repositories, in a tile of its color with its initials: in a workbranch task (`<project>/<task>/<repo>`, or the project's `_base`) the project's `PROJECT_NAME` from `.workbranch.config`, with the task and how many repositories it holds under it; anywhere else the folder the repository is in, with its path under it. Under the top row each repository has a row of its own, `repo │ branch` (every repository of a task, one elsewhere), the names in one column so the bars line up, each with `↑`/`↓` commits ahead of and behind its upstream, a dot with the number of files with uncommitted changes (one per file `git status` lists) and a badge for a rebase (`REBASE 3/7`), merge, cherry-pick, revert or bisect in progress. The row of the repository the panels show is lit; a click on another shows that one in all three panels for the tab. Four rows at most: the rest are in the menu. The branch is in the terminal font, its middle cut out when long, and the repository's name keeps its room. A repository outside a task goes by the folder holding its `.git`, so a linked worktree goes by its repository rather than its own folder; tooltips have whole paths. A detached HEAD shows its short commit, a folder outside a repository has its name over "Not a git repository", and a space on another machine carries the machine's name. A task folder is no repository: the panels show its first repository instead, as if it were picked, and the repository picker `better-changes` shows in a task folder no longer comes up in the side panel. The tile and the banner's tint take the space's avatar color and initials, the ones the Spaces and Agents lists on the left draw (`better-spaces` keeps it in the shared `space.colors`), so both sides of the window name the place in the same color; each repository row's square is a theme ansi color picked from the repository's name. Every space has its own side panel, so each panel keeps its banner state (menu, width) to itself. One `sh` call reads it all on the space's machine (`git rev-parse` and `git status` per repository, no optional locks, up to 8 repositories), at most every 15 s while a panel draws and again at once when a pane's branch moves; the result is kept in the shared `panel-folder.info` for the folder and for each repository of its task, so the three panels agree. A right click on a branch copies it.

A click on the banner's top row opens its menu, the same in every case: first where the panels are, under a heading (the project and task, else the folder the repository is in), every repository of the task (the ones past the fourth row too) or the repository shown, lit; then under **Other panes** a row for each folder the tab's other panes are in, numbered by the first pane there and with its branch; and always **Folder…**, which picks any folder on this machine in the system's folder picker (not in a space on another machine). A pick holds for that tab until another one: a picked pane is followed as it changes folder, and once it closes the main pane is back. Picks are kept by tab in the shared `panel-folder.picks` (a repository picked in a space on another machine with that machine). The Changes diff tab and the file tab keep the folder they were opened from, and their banner has no menu. The banner's text follows the panels' text size (`panel-font.js`, below), and so does its height.

Herdr can list an agent's terminal in a folder other than the one the agent works in; **Folder…** shows the right one then. It is one file, `own/shared/panel-folder.js`, that `sync.sh` copies into all four mods. Edit it in any of them in the app: `backup` takes it back, and stops if the copies differ.

</details>

<details>
<summary><b><code>own/mods/tkhwang-panel-font</code>, <code>own/shared/panel-font.js</code></b> · one font for Files, Changes and Git</summary>

**Marker:** `panel font`, in `file-icons`, `better-changes` and `git-graph`, and in `own/shared/panel-folder.js`

Files, Changes (its diff tab too) and Git are drawn in one font, text size and line height, set in Mod settings (`better-config`, ⌘⌥,) under **Side panel**:

- **Font** (`font`): the font family, by its name on this machine (`MonoLisa Nerd Font Mono` here, the interface font too, so the panels and their diffs match it). Empty, or a font this machine doesn't have: the interface font, and the terminals' font for code (a diff, and Git's labels and hashes), as shipped. It is a text box, not a list of the installed fonts: better-config draws choices only from a list a schema spells out.
- **Text size** (`font_size`, 9 to 24 px, 13 unless set, as here): the size of a panel's body text: a file's name in Files and Changes, a commit's description in Git, the code of a diff in Changes. Smaller text (counts, branch names, column heads, Git's labels and its diff) keeps its share of it.
- **Line height** (`line_height`, 100 to 220 %, 160 unless set; 130 here): a line's height as a share of the text size. A diff line is that tall; a row of files, folders or commits is 4 px taller, and never under 22 px. Text that runs over several lines in Changes and Git, such as a commit's message, is spaced by it too.

Headers, toolbars, buttons and icons keep their heights and sizes. In Git a label is as wide as its text at 0.6 of the text size a character, upstream's measure for a monospace font: a narrower font leaves room at a label's ends (its text sits in the middle), and a proportional one can be cut. Git's Date, Author and Commit columns keep the width they were dragged to as a share of the text size.

`tkhwang-panel-font` only holds the settings. It draws nothing and sits in a 0px block of the layout (`panel-font`). `mod.schema.json` beside its `mod.json` describes the three settings for better-config, which writes them to that `mod.json`. Herdr starts a mod again when one of its files is saved, and each start reads the `settings` block and publishes it as the shared `tkhwang-panel-font.look` (`{ font, font_size, line_height }`, each within its limits; a `mod.json` that can't be read leaves the look as it was). Every mod draws again when a shared value changes, and the panels read the look as they draw, so a change shows in all of them at once. The look is kept across restarts, so the panels have it before the mod's first start. `./sync.sh backup` keeps the values in `config/mod-settings.json` (Mod settings, above). It runs no programs and reaches no network; the only file it reads is its own `mod.json`.

`own/shared/panel-font.js` is what the panels read it with: `panelFont()` (the font, when this machine has it), `panelSize()`, `panelPx(px, base)` (a size with the share of the set size that `px` has of `base`, the body text size a panel was written around: 13 in Files, 12.5 in Git), `panelLeading()`, `panelLine(size)` and `panelRow(min)`. It is one file that `sync.sh` copies into `tkhwang-panel-font`, `file-icons`, `better-changes`, `git-graph` and `files-dev`: edit it in any of them in the app, and `backup` takes it back, and stops if the copies differ. `files-dev` carries it for the banner's text alone: its own tree, like `changes-dev`, keeps its shipped sizes.

These were the layout's `changes` block props (`font`, `font_size`, and `line_height` as a multiple), which only Changes read. Herdr's own font settings can't do this: the terminal and interface fonts and sizes are app-wide, and a `ui_font` on a block's node doesn't reach the mod.

</details>

<details>
<summary><b><code>own/shared/syntax.js</code></b> · code in syntax colors outside Herdr's editor</summary>

**Marker:** `syntax colors`, in `better-changes` and `tkhwang-markdown`

Herdr's editor (`EditorState`) colors a whole file with Sublime's syntaxes (its `syntax.rs`); a diff is rows a mod draws itself, so the Changes diff tab and the file tab's Diff color theirs with this file instead. It cuts each line into runs of a kind (keyword, string, comment, function, type, number, constant, variable, property, tag, attribute, heading), and the row draws each run in its theme color: the colors the file tab gives Herdr's editor too (`editorSyntax`: keywords `ansi5`, strings `ansi2`, comments `dim`, functions `ansi4`, types `ansi3`, numbers `ansi1`, constants `ansi6`), so a file reads the same in View, Edit and Diff. A comment, string, template `${…}`, heredoc or fenced block left open at a line's end carries into the next. Each side of a diff (context and removed lines, context and added lines) is read in its own order, and a hunk starts afresh, or inside a `/* */` comment when its first line looks like one (` * …`, ` */`).

It knows JavaScript (with JSX), TypeScript, JSON, Python, Ruby, Rust, Go, Java, Kotlin, Scala, Groovy and Gradle, Swift, Dart, C, C++, Objective-C, C#, PHP, Lua, Perl, R, Elixir, SQL, shell scripts, Makefiles, Dockerfiles, PowerShell, HCL (Terraform), Protocol Buffers, GraphQL, TOML, INI and `.env`, ignore files, YAML, CSS, SCSS and Less, HTML (its `<script>` and `<style>` too, and Vue and Svelte files), XML and SVG, and Markdown (code fences in their language), by file name and extension (`languageOf`). A line is colored up to 2,000 characters, in at most 240 runs. `editorLanguage` names what Herdr's editor is told a file is; its syntaxes have no TypeScript, TOML, Kotlin or Swift, so those get the nearest it has (JavaScript's, YAML's, Scala's, Rust's), and a file it has no table for keeps its own extension.

It makes no herdr calls, so it can be checked with plain node. It is one file that `sync.sh` copies into both mods: edit it in either in the app, and `backup` takes it back, and stops if the two copies differ.

</details>

<details>
<summary><b><code>own/mods/tkhwang-view-mode</code></b> · [1] | [1|2] | [1|2/3] window switch</summary>

What a switch for the shown tab's main window, its first pane, and its secondary windows does. It was `tabs-dev`'s `view mode` lines, moved out of the tab bar. The tab bar draws the switch, between `+` and Files (`better-tabs`' `view mode` lines, below): each button is a small picture of the windows it shows, numbered as the banner's menu numbers them, the mode you are in is lit, and a click sends the mode to this mod as `tkhwang-view-mode.1`, `2` or `3`. This mod draws nothing and sits in an empty 0px `view-mode` block at the bottom of the layout, as copy-on-select does. It does what `tabs-dev` did:

- **1** zooms the main window so the secondary ones fold away, still running, and the side panel keeps its room, also when switching tabs and when an agent starting or ending in the shown tab changes whether it folds. It folds a tab of main and one or two secondary windows, or one with more windows and an agent; one with more windows and no agent (`herdr-dev.sh`'s four-pane dev tab) keeps them all, on a click on 1 too.
- **2** shows main and one secondary window side by side; a click on 2 in a tab with only its main window splits it down the middle for a shell in main's folder. 2 puts a tab's third window away instead of closing it: its terminal keeps running without a pane (`terminal.park`), unless an agent runs there.
- **3** shows main and two secondary windows stacked on its right; a click on 3 makes the ones a tab lacks, and first puts back the shell 2 put away (`terminal.keep`), so 3 → 2 → 3 keeps its history. Closing a tab ends the shells put away from it.

On their own the modes never touch a zoom done by hand, and a pane split in while a tab is folded stays in view; a click on any button, the lit one too, puts the shown tab in that mode (2 and 3 unzoom any pane). `herdr-app do tkhwang-view-mode.1` (or `2`, `3`; also `mobile`, `desktop`, `triple`) does what a click does, so a key in `keys.json` can too; none is bound. Another tab bar can have the switch by sending the same commands and lighting the shared mode.

The mode, the panes 1 zoomed and the shells 2 put away are the shared `tkhwang-view-mode.view`, `tkhwang-view-mode.zoomed` and `tkhwang-view-mode.parked`; the first start takes over `tabs-dev`'s `tabs-dev.view*` once, so its mode and folds carry on. It looks at the shown tab right after each render instead of during it, so it never runs a command while the window draws.

</details>

<details>
<summary><b><code>own/mods/tkhwang-markdown</code></b> · the file tab: View | Diff | Edit</summary>

**Markers:** `markdown tab` and `file tab`, in `file-icons`, `better-changes`, `files-dev` and `tabs-dev`, with `own/shared/markdown.js`; `syntax colors`, with `own/shared/syntax.js`

A click on a file in Files (`file-icons`), or on a Markdown file (`.md`, `.mdx`, `.markdown`) in Changes (`better-changes`), shows it in the center, in a tab of its own named after the file, as a click on a file in Changes shows its diff: Files no longer previews a file in the side panel. Each space has one such tab, reused in place: a click on another file switches it to that file and selects it. It began as the Markdown tab and keeps that tab's mod name, shared keys and commands, so a tab open from before carries on. A file deleted in Changes still opens the diff tab, since there is nothing left to show or edit.

The header, 44 px under the pane's own, shows the file's Material icon (the one Files or Changes draws for it, which they pass along; a file reached through a link gets `.md`'s or a plain file's), its name over its folder (`~/…`, or `machine: folder` for a space on another machine), then **View** | **Diff** | **Edit** as one control with the shown mode lit, the saving state ("Edited", "Saving…", "Saved"; "Read only" for a file on another machine; "Too large to edit" past 400,000 characters), Read again and Close. A click in Files opens it on View, one in Changes on Diff; the header switches from there, as do `tkhwang-markdown.view`, `.diff`, `.edit` and `.save` (`herdr-app do`, or a key in `keys.json`; none is bound).

- **View** draws a Markdown file formatted with Herdr's `TextView.markdown`, at most 920 px wide, selectable; YAML front matter shows as a `yaml` code block and MDX's top-level `import`/`export` lines are left out. A link to another file opens it in the same tab; an `http(s)` link in the browser. Images and Mermaid aren't drawn (`TextView` doesn't). Any other file shows as its source in Herdr's editor, read only, with line numbers and folding, in syntax colors: Herdr's syntaxes, for the language `syntax.js` names (TypeScript in JavaScript's, and so on; `own/shared/syntax.js`, above), up to its first 400,000 characters. Either way it shows what is in Edit, saved or not.
- **Diff** is what changed since the last commit: `git diff HEAD` of the file, in its folder on its machine, as one column with both line numbers, the code in syntax colors (`syntax.js`) on a green band for an added line and a red one for a removed line, and `+N −M` with the repository over it; a file in a language `syntax.js` doesn't know has green and red text instead. A file Git doesn't have yet, or a repository with no commit, shows the whole file as added; a file outside a repository says there is nothing to compare it with. Cut to 3,000 lines of 4,000 characters.
- **Edit** opens the whole file in Herdr's editor, in its language (line numbers; soft wrap for Markdown, which code doesn't get). In Markdown its colors are partial: Herdr's editor (`syntax.rs`) turns only code scopes into colors, so the Markdown marks (`#`, `**`, `` ` ``, `-`, `>`, `[ ]( )`, fences) show in the theme's accent, a fence's language name and a link title in their own colors, and the text of headings, emphasis, inline and fenced code, and URLs plain. What you type is saved 0.7 s after you stop and on ⌘S (Ctrl+S elsewhere), with `writeTextFile` only over the file as it was last read; leaving Edit, showing another file and closing the tab save first. When the file changed on disk meanwhile (an agent wrote it), nothing is written: a bar says so, with **Keep mine** (writes yours over it) and **Take the file's** (drops yours); another file asked for meanwhile opens after you choose. A file on another machine can be read, not saved (`writeTextFile` writes here only).

The file is read again whenever its folder changes (`watchFolder`), and every 3 s on another machine, so an agent writing it shows up as it writes; while you have unsaved text the change waits for your choice as above.

`own/shared/markdown.js` opens the tab, and `file-icons`, `better-changes`, `files-dev` and `tabs-dev` carry the same copy: `showMarkdown({ file, on, cwd, mode, icon })` opens or reuses the space's tab with `tab.new {mod: "tkhwang-markdown"}`, records it in the shared `markdown-tab.tabs` (`{ space: { tab, slot, cwd, on } }`) and what it shows in `tkhwang-markdown.show` (`{ slot: { file, on, mode, at, icon } }`; a newer `at` is another click; `icon` is `{ dark, light }`, the file's icon in each theme lightness); `markdownTab(space)` and `markdownShown(space)` tell the panels which tab it is and which file it shows. While the tab is shown, Files, Changes and Git keep showing the folder the file was opened from (`cwd`), and Files lights the file's row.

</details>

<details>
<summary><b><code>own/mods/tkhwang-update</code></b> · the update pill: What changed | Update</summary>

What is installed is what `./sync.sh apply` recorded last in `~/.config/herdr-app/tkhwang-herdr-mods.json`: the commit it was built from, that commit's tree, the checkout's branch and whether it had uncommitted changes (a copy the pill downloaded has no `.git`; its commit and tree come in `TKHWANG_HERDR_MODS_COMMIT` and `TKHWANG_HERDR_MODS_TREE`). Every 3 hours the mod asks GitHub's public API for `main`'s newest commit (`commits/main`, no token), and when that commit or the installed one is new, for what `main` has over the installed commit (`compare`). The record is read every minute, so an `apply` from a checkout counts at once.

When `main` has something the app doesn't, a pill floats at the bottom center of the window, over the status bar (Herdr's own "Updated to …" pill takes its right end): `● Update for tkhwang-herdr-mods  3 new commits  What changed  Update  ×`. Nothing shows when the installed commit is `main`'s, has the same tree (a branch applied before its pull request was merged with a merge commit), or has everything `main` has (work on top of it, not merged yet). Nor does it when GitHub can't compare the two (it doesn't have the installed commit, applied from one never pushed, or it didn't answer): `main` may then be behind what is installed, and the window says so. × puts that commit off; the next commit on `main` brings the pill back. Like any floating block, it can be dragged to another edge.

**Update** downloads the commit (`codeload.github.com/tkhwang/tkhwang-herdr-mods/tar.gz/<commit>`) into a temporary folder and runs that copy's `./sync.sh apply` against the app folder. It runs detached, so it finishes even when it reloads this mod or Herdr restarts, and writes its output to a new `~/.config/herdr-app/tkhwang-herdr-mods.log` each time. The pill spins (`Updating tkhwang-herdr-mods…`) for as long as that process runs, so a second update can't start beside it; then it says `Updated tkhwang-herdr-mods to <commit>`, with "restart Herdr for the new mods" when `apply` made a mod folder that wasn't there (Herdr loads one at its next start), or `tkhwang-herdr-mods update failed` (`didn't finish` when the process ended without saying how: killed, or with the machine) with **Details** (what it printed) and **Retry**, until ×, which also puts that commit off. As with any `apply`, each file it replaces is moved to `~/.config/herdr-app.bak-<time>-<pid>/` first, so changes made in the app since the last `backup` end up there.

**What changed** opens a window with the pull requests (`#11` and the title from its merge commit) and their commits, newest first, each opening on GitHub at a click, and **Later** (as ×), **GitHub** (the compare page), **Stop checking** (no more requests) and **Update now**. `herdr-app do mod.open --name tkhwang-update` opens the window whatever it has to say (what is installed, when GitHub was asked, the last error), where **Check now** asks GitHub at once and starts checking again after Stop checking. While the pill shows, it also takes `tkhwang-update.open`, `tkhwang-update.check` and `tkhwang-update.update` (installs what is offered) from `herdr-app do` or a key in `keys.json`; none is bound.

Its state is the shared `tkhwang-update`. What it checks is `REPO` and `BRANCH` in `model.js`: a fork changes `REPO`.

</details>

<details>
<summary><b><code>own/mods/tkhwang-ports</code>, <code>own/shared/listeners.js</code>, <code>own/shared/tailscale.js</code></b> · dev servers found by themselves, and shared over Tailscale</summary>

**Marker:** `dev ports`, in `better-spaces`, `spaces-dev` and `agents-dev`, with `own/shared/ports.js`

**Found by themselves.** Besides the servers `herdr-dev.sh` announces (`FE 3011`, `BE 5010`), Spaces and Agents show the TCP ports programs in a space's terminals listen on, as `:5173`, up to three and then `+N`. `listeners.js` looks every 5 seconds (30 while the window is hidden) on this computer only, not on other machines. A port belongs to the terminal its program runs under, and the terminal to its space, to the space of the terminal it was started from (`hc run`), or to the space whose folder it is in. Left out: ports from 49152 up, where agents and tools listen on ports the system picks, and databases, brokers and debuggers.

**A click on a badge** opens a popup with the space's servers, **Open in browser**, and **Share on Tailscale**. The switch runs `tailscale serve --bg --https=<port> http://localhost:<port>`, so a phone on the same tailnet opens `https://<this computer>.<tailnet>.ts.net:<port>/`; **Copy** copies that address. A shared port has a dot on its badge. A port Tailscale already serves something else on is left alone.

**A share ends by itself** when its space has had no server on the port for 30 seconds (up to about a minute while the window is hidden), so a restart keeps it, or as soon as the scan finds the port in another space. Another server of the same space on that port counts as a restart. Only shares made here end that way, not one set up by hand (except the same one set up again by hand over one made here: Tailscale doesn't tell them apart). It needs Herdr open: with Herdr closed a share stays, over a reboot too, until Herdr starts again or `tailscale serve reset`.

**It needs** [Tailscale](https://tailscale.com/download/mac) on this computer and on the phone, signed in to the same tailnet, with HTTPS certificates and Serve on (the popup links to the page when Serve is off). A dev server may refuse the new host name: in Vite, add `.ts.net` to `server.allowedHosts`. A frontend that calls its API at `localhost` looks for it on the phone; share the API's port too and use its address, or proxy it through the frontend's server.

`node --test tests/*.test.mjs` runs the tests of all three; `tailscale.js` runs there against a stand-in `tailscale`.

</details>

<details>
<summary><b><code>own/mods/tkhwang-phone</code></b> · work on from the phone, in the same terminals</summary>

The terminals live in herdr-core, not in the window, so the [Herdr app](https://apps.apple.com/us/app/herdr/id6828898364) on a phone attaches to the very ones open here, over SSH and Tailscale. A shared port shows what a dev server serves; this is for the terminals and agents themselves.

**Phone**, at the right of the status bar (or `mod.open:tkhwang-phone` on a key), opens a popup that tells whether Tailscale is connected, SSH answers on port 22 and herdr-core runs, with a link to what turns on a missing one, and copies `<user>@<this computer>.<tailnet>.ts.net`. It looks again every 5 seconds while it is open.

**Once per Mac:**
1. **Turn on** next to SSH opens System Settings > General > Sharing. Turn on Remote Login, for your own user only.
2. Add the Mac in the phone's app with the copied address and pick **Sign in once**: the Mac's login password, once, puts the app's key into `~/.ssh/authorized_keys` here. The fingerprint it asks about is the one `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` prints on the Mac.

Remote Login answers on every network the Mac is on, not only on the tailnet. Once the key works, turn password logins off: `PasswordAuthentication no` and `KbdInteractiveAuthentication no` in a file in `/etc/ssh/sshd_config.d/`. On a company laptop, check first that its rules allow SSH and Tailscale.

**Off desk** keeps the Mac from sleeping when idle, with one `caffeinate` that ends by itself after 12 hours; the button has a dot meanwhile. It goes on when Herdr is closed, and a restart ends it. Closing the lid can still put the Mac to sleep, and so can an empty battery.

</details>

<details>
<summary><b><code>own/mods/tkhwang-orchestrator</code>, <code>own/shared/section-fold.js</code></b> · the Orchestrator list, and folding the sidebar's lists</summary>

**Marker:** `section fold`, in `better-spaces` and `agents-dev`

The first list of the sidebar. Spaces are where the work is and Agents who does it; an orchestrator is the terminal that work is handed out and kept track of from: the coding agent it is talked over with runs in it. For now it is a terminal like any other, and what more the list does is still to be decided.

A terminal is an orchestrator while it has the hc label `orchestrator`. herdr-core keeps the label with the terminal, so it is still one after a restart, and another program finds them with `hc ls --label orchestrator=1` (`hc label <terminal> orchestrator=1` sets it, `orchestrator=` takes it off). A row is drawn as a row of the Agents list is: the icon on a tile in the agent's color, what the agent does (the name of its pane, else the title the agent set, else its kind), a dim line under it with where it is (its space and branch), how long it has been in its state, and the status mark at the right end (`play.svg`, `pause.svg`, `stop.svg`, the files the Spaces and Agents lists have). A click goes to that terminal, and the pin a hovered row shows only takes the label off: the terminal goes on running where it is.

`+` opens a menu: **Terminal**, the installed agents (`knownAgents()`, as in Herdr's own `+` menu) and **Use the focused terminal**. The first two start in a new tab of the space named `orchestrator` (made in the focused terminal's folder when there is none), and the terminal gets the label once its pane is there. The last leaves the focused terminal where it is and only gives it the label. The menu is a popup (the same mod, with props `{ menu: true }`) that closes at the click, so it only leaves what was picked in the shared `tkhwang-orchestrator.request`, and the sidebar's copy does it.

The same can be asked for by name, from the **Orchestrator** group of the command palette (`palette` in `mod.json`) or a key in `keys.json`: `tkhwang-orchestrator.new` (the menu), `.terminal` (start a terminal), `.adopt` (take in the focused terminal) and `.focus` (go to an orchestrator: from one, to the next; from elsewhere, to the one that needs you most). No keys are bound, and they are heard only while the sidebar shows.

The list is as tall as its rows (up to 4, then it scrolls): when its rows change it sizes its own layout block (`orchestrator`) with `layout.resize`. The only program it runs is `hc label`, and it doesn't touch the network. An orchestrator's space and agent still show in the Spaces and Agents lists.

`own/shared/section-fold.js` is what folds the three lists (Orchestrator, Spaces, Agents), and `sync.sh` copies it into `tkhwang-orchestrator`, `better-spaces` and `agents-dev`. A list's name has a chevron after it (down while it is open, right while it is folded): a click on the name folds the list to its header, and another opens it again. A folded header keeps the most urgent status mark under it (and, for Agents, the number of agents), and in the narrow rail only the chevron and that mark are left. Folded is not a value of its own: a list is folded while its layout block is sized in px and no taller than its header (`isFolded`). `fold()` makes it so with `layout.resize {id, px}`, Herdr keeps that size with the layout's other clicks, so a folded list is still folded after a restart, and the room it gave up goes to the lists still open. The size it had before is kept in the shared `sidebar.unfolded` (`{ block id: { px } | { weight } }`) for `unfold()` to go back to. So the layout must let a block get as small as its header: the three blocks have `min` 20. `shares()` says how a list shares its column's room with the others (its own weight, and the weights of the other lists sized by weight, added up): `bottom up` in the Agents list uses it.

</details>

### Herdr's own mods, changed

`kind: herdr`: `upstream/<mod>/` is the shipped mod at the version it was cloned from, `patches/<mod>.patch` my change.

<details>
<summary><b><code>agents-dev</code></b> · Agents list · clone of Herdr's <code>agents</code> 0.1.11</summary>

**Markers:** `space headers`, `status mark`, `current highlight`, `current agent`, `current space`, `nested rows`, `wrapper repos`, `sidebar size`, `branch color`, `agent branch`, `space select`, `agent name`, `agent color`, `dev ports`, `section fold`, `bottom up`

"Grouped by space" headers with the space's colored initials (as the Spaces list draws them; marked `space initials`), bold name and separators, without ahead, behind or PRs (the Spaces list shows a space's git state, the Agents list who works where); patch marked `space headers`. Until a sort is picked it groups by space (the shipped default is Priority, which has no space headers); the pick is kept by the app, not in this repo. A click on a space header selects that space, as its row in the Spaces list does, instead of folding its agents away: a space's agents always show (marked `space select`). Priority's section headers still fold, and so does an agent's chevron its sub-terminals.

Agents shows running dev server ports even when Spaces is folded (marked `dev ports`). **Grouped by space** shows them once under the space name and branch. In **Priority**, or when all agents in a space are pinned, the ports appear under that space's first visible row. Each running server gets a badge such as `FE 3011` or `BE 5010`. The number uses the normal text color. The FE or BE label is purple for a server started by a person and teal for one started by an agent. When several tasks share a space, each gets a line with its name after the badges. Hover for the full task name, ports and who started each server. The Spaces list keeps reading the status files through `own/shared/ports.js` while folded and shares the result with Agents through `space.ports`. A server nobody announced shows as `:5173` (`tkhwang-ports`, above), and a click on any badge opens its popup.

Each agent row keeps Herdr's status at its right end, drawn as the Spaces list's media buttons (`play.svg`, `pause.svg`, `stop.svg`, the same files as in `better-spaces`): a still blue play ▶ while working, an orange pause ❚❚ that breathes when it needs you (Herdr wrote **Needs you**), a green stop ■ when done, and Herdr's ring when idle, in the Spaces list's colors: needs you orange (`#f97316`), done green (`#22c55e`) (marked `status mark`). Rows take the Spaces list's backgrounds (marked `current highlight`, `status mark`): an agent that needs you pale orange, a working agent's row pale blue; no outline on any row. In Grouped by space the current space's header and its agents sit in one pale neutral block (the text color at 10 %) with a 3 px bar in the text color down its left edge, and the current agent's row has a bold name, a pale tint of the theme's accent blue (`agentTint`; a deeper orange instead when it needs you) and its own bar in that blue (`currentBar`), stepped in under the space's: `|` white, the space; `|` blue, the agent; none when it is the space's only agent. A done agent's row is a pale green, and another space where an agent works sits in the same neutral block, without the bar. In Priority, pinned rows and the narrow rail, which have no space header, the agent's bar sits at the row's edge. The current agent is the focused agent, in a pane or a layout's terminal block; with the focus on no agent (Files, Changes, the file tab, a shell), the current space's agent last focused (kept per space in the mod's storage, a closed space's record dropped), else the agent in its shown tab, else its first (marked `current agent`; `current()`).

Inside the current space block, agent rows use a 22px left margin and a 6px right margin, so their background and focus bar sit inside the space. The block leaves 4px below its heading and 6px below its last row (both scaled by `row_scale`).

Under a space header each agent row, and its sub-terminal rows, steps in 22px (the header's avatar and gap, the depth the Spaces list nests a worktree at), so the space reads as the heading and its agents as the items under it; pinned and priority rows, which name their space themselves, stay at the edge (marked `nested rows`; the `NEST` constant sets the depth).

A workbranch task space's header is named and lettered as in the Spaces list: a task of one repo after the repo, a task of several after its task folder, with the task's branch on a line under the name (it says which task): a lone repo's, or several repos' when they are all on the same one (none when they differ), green, or yellow when a repo is off the task's branch, as in the Spaces list (marked `branch color`); in a task of several repos an agent's row names the repo its folder is in (`backend`; nothing at the task's own folder), read from `better-spaces`' shared `better-spaces.wrappers` (marked `wrapper repos`).

A space's header branch is the branch of the space (its first terminal's), so a space holding agents on other branches (tk-octo's `/start-task` opens a tab per branch in one space) read as if they all worked on it. Each agent's branch is read too: its pane's branch in a repo; where the pane has none, a `sh` script, `TASK_BRANCHES`, run in the folder on the space's machine (at once for a folder not read yet, then every 30 s), reads it: in a workbranch task folder its repos' branch when they are all on one, and in a repo (a detached HEAD, which Herdr gives no branch) the repo's, `detached` for none. When an agent whose branch is known is not on the header's branch, or a space's agents are on different branches, the header shows no branch and each of its agent rows shows its own after the name, with the branch mark, in the header's green; a row whose tab is named after its agent's branch (`feature-x` counts for `feature/x`) shows it the same way where nothing above or in the row says it: under a header that shows no branch, and on a row with no header (Priority, pinned) unless its space is named after the branch too (a branch is no longer a row's name: `agent name`). A space whose agents are all on its branch looks as before (marked `agent branch`).

Every agent's row reads the same way (marked `agent name`): what the agent does, and nothing about which agent it is, which its icon says. Herdr's rows went by the tab's name, so one row read as a branch (a tab tk-octo named after it), another as the agent's kind (a lone agent in a numbered tab) and others as `2` and `3` (several agents in numbered tabs). What an agent does is the name someone gave its pane, else the name someone gave its tab (when the tab holds that agent alone), else the title the agent set on its terminal (Claude Code's is its session's subject); each only when it says more than the row and its header already do (`echoes`: not the agent's kind, its space or task, a branch of either, its repo or its folder, which is all Codex's title is; nor a shell's path or `user@host`). An agent with none of them goes by its kind, its program's name (Claude Code, Codex, Grok). A hover shows a title the row cut short. A tab's number shows only as `#2` after the name, and only on rows of one space that would otherwise read the same (two Claude Codes without a title, in different tabs). A row with no space header above it (Priority, pinned) has its space for a name, then, dim, what the agent does, else its kind when the space has more agents than this one.

Each row's icon sits on a tile in its agent's color (marked `agent color`; `BRAND` at the top of `main.js`): Claude Code's orange and Codex's blue, their icons' own, and the text color, a gray tile, for an agent not listed (Grok, whose mark is black or white). Only the tile has the color, a pale fill with a line around it: the row's background and the mark at its right end stay its status's, where orange is needs you and blue is working. Herdr's program table gives every agent the same dark tile, so the colors are kept here; a terminal's frame can't carry them, since a layout frames every pane alike.

The layout's `agents` block props size the list the same way as the Spaces list's, in the interface font (marked `sidebar size`; `fs` and `rowPx` at the top of `main.js`): `font_size` stands for the 13 px the shipped list is drawn at and every text size scales with it (12 here), and `row_scale` multiplies every row and header height (0.85 here). Without them it keeps the shipped sizes, which don't follow the interface text size. The sort menu, an overlay with its own props, keeps them too.

A click on the list's name, **Agents**, folds it to its header, and another opens it again (marked `section fold`; `section-fold.js` above): the folded header keeps the number of agents and the most urgent status mark among them, and drops the sort button. In the narrow rail, which has no header, the chevron and that mark stay as one row.

The list sits at the bottom of the sidebar and grows upward (marked `bottom up`): its block is as tall as its header and rows, and the Spaces list has the rest. The block stays sized by weight, and the mod sets the weight that gives that height with `layout.resize`. The height is at most 60 % (`MOST`) of the room the lists sized by weight share, and past that the list scrolls; that room is worked out from the block's own height and the weights (`shares()` in `section-fold.js`; a mod isn't told its column's height). It is sized again when the rows or that room change, and when only the room changes, as while the window is being resized, once it has settled (150 ms, `SETTLE_MS`). When no other list shares the room (Spaces folded) the block has all of it, and the rows still sit at the bottom, under a spacer as tall as what is left over them.

</details>

<details>
<summary><b><code>tabs-dev</code></b> · fallback tab bar · clone of Herdr's <code>tabs</code> 0.1.11</summary>

**Markers:** `open with zed`, `tab width`, `tab kind`, `git graph`, `markdown browser`, `view mode`

Replaced in the layout by `better-tabs` and kept as the fallback: put `tabs-dev` back in the layout's `tabs` block to switch. Its `view mode` lines (the window switch below) also live on as `own/mods/tkhwang-view-mode`, under its own shared keys: with `tabs-dev` back, take the layout's `view-mode` block out.

Clone of the shipped tab bar whose `+` button opens `herdr-open-with-zed` (one row taller, 543px); patch marked `open with zed`. Each tab is at least 180px wide, so a short name is still easy to click, with the status dot and close button at its right edge (marked `tab width`).

A tab with an agent in any of its panes is tinted yellow (`#facc15`), the color that stands out most since agent tabs matter most, while other tabs keep the theme's grey and are always outlined in the theme's foreground at 25% (40% when active, also filled), since the shipped tab bar draws inactive tabs as bare text and the theme's own border color almost vanishes against the bar (marked `tab kind`).

A **Git** button beside Files and Changes opens `git-graph` in the same side panel (marked `git graph`; the panel's `graph` block is in `config/layouts/tkhwang-herdr.json`).

A Markdown icon after **Git**, past a thin line (an icon alone, since it is used less than Files, Changes and Git; its tooltip names it), shows the Markdown file the open panel is on (Files' preview, or the file picked in Changes) in the file tab in the center (`tkhwang-markdown`, above), one per space, switched in place on the next click and lit while that tab is shown; it stays dim until a Markdown file is picked (marked `markdown browser`; `markdown.js`, shared `markdown-tab.tabs` and `tkhwang-markdown.show`). The icon is `markdown-browser`'s.

Right of `+`, a [1] | [1|2] | [1|2/3] switch for a tab's main window, its first pane, and its secondary windows: each button is a small picture of the windows it shows, numbered as the banner's menu numbers them. 1 zooms the main window so the secondary ones fold away, still running, and the file panel keeps its room, also when switching tabs and when an agent starting or ending in the shown tab changes whether it folds. 2 shows them side by side, and a click on 2 in a tab with only its main window splits it down the middle for a secondary shell in main's folder. 3 shows main and two secondary windows stacked on its right, and a click on 3 makes the ones a tab lacks: main alone is split down the middle, then the second window is split across for a third, each a shell in main's folder; a tab of two gets only the third, under its second window. Neither 2 nor 3 moves the windows a tab already has, so 3 gives the pictured shape only to a tab of main alone or of main and one window on its right: two windows stacked one over the other become three stacked. 2 puts a tab's third window away instead of closing it: its terminal keeps running without a pane (`terminal.park`), and 3 puts that same shell back under the second window (`terminal.keep`), so 3 → 2 → 3 keeps its history; a new one is made only when there is none to put back. A third window running an agent stays in view, since put away its status would leave the tab and the agent lists. Like 1's folding, putting away and back also happens when switching tabs, never on a split or an agent starting; closing a tab ends the shells put away from it. 1 folds a tab of main and one or two secondary windows (what 2 and 3 make), or one with more windows and an agent; one with more windows and no agent (`herdr-dev.sh`'s four-pane dev tab) keeps them all, on a click on 1 too, and a zoom 1 left there comes undone when it is shown. On their own the modes never touch a zoom done by hand, and a pane split in while a tab is folded stays in view. A click on any button, the lit one too, puts the shown tab in that mode: 2 and 3 unzoom any pane, and 1 folds a tab it folds (above) to its main window, moving a zoom done by hand (marked `view mode`; shared `tabs-dev.view`, `tabs-dev.view-zoomed` and `tabs-dev.view-parked`).

</details>

<details>
<summary><b><code>files-dev</code></b> · fallback Files panel · clone of Herdr's <code>files</code> 0.1.13</summary>

**Markers:** `markdown tab`, `panel folder`

Replaced in the layout by `file-icons` and kept as the fallback: put `files-dev` back in the layout's `files` block to switch.

Clone of the shipped Files panel (0.1.13). It publishes the file its preview shows as the shared `files-dev.shown`, so `tabs-dev`'s Markdown icon can show it (unused with `better-tabs`), and while the file tab is the shown one it keeps listing the folder the file came from instead of jumping to the space folder (marked `markdown tab`; `markdown.js` is the same file as in `tabs-dev`).

It lists the folder Changes and Git show too, named in the banner above its header, instead of the focused pane's, and in the Changes diff tab it stays on the diff's repository (marked `panel folder`; `panel-folder.js`, above).

</details>

<details>
<summary><b><code>spaces-dev</code></b> · fallback Spaces list · clone of Herdr's <code>spaces</code> 0.1.11</summary>

**Markers:** `dev ports`

Dev server ports under each space (the same `FE 3011` and `BE 5010` badges as in Agents), read from the files `herdr-dev.sh watch` writes (see [`scripts/projects/fullstack-multi-repo/`](https://github.com/tkhwang/tkhwang-dotfiles/tree/main/scripts/projects/fullstack-multi-repo) in tkhwang-dotfiles); patch: `own/shared/ports.js` (`better-spaces` and `agents-dev` carry the same file) and lines marked `dev ports`. Replaced in the layout by `better-spaces` and kept as the fallback.

</details>

<details>
<summary><b><code>changes-dev</code></b> · fallback Changes panel · clone of Herdr's <code>changes</code> 0.1.11</summary>

**Markers:** `wrapper repos`

In a workbranch wrapper folder (not a repo, repos right under it such as `backend/` and `frontend/`) a repo picker with per-repo change counts; commits go to the picked repo; patch marked `wrapper repos`. Unlike `better-changes` it follows the focused pane, not the banner's pick.

</details>

### Open-source mods, changed

`kind: oss` with a patch.

<details>
<summary><b><code>better-spaces</code></b> · Spaces list · <a href="https://github.com/munza/herdr-mods/tree/main/better-spaces">munza/herdr-mods</a> at <code>77d94f7</code>, patched</summary>

**Markers:** `dev ports`, `space colors`, `status mark`, `current highlight`, `wrapper repos`, `sidebar size`, `section fold`

[munza/herdr-mods](https://github.com/munza/herdr-mods/tree/main/better-spaces) at `77d94f7` (branch right-aligned on the space row, worktrees nested, PR status from `gh`), in the spaces block. Patched with the same `dev ports` line (`ports.js` and lines marked `dev ports`), and `updateColors` waits up to 2 s after a start for the shared `space.colors` (marked `space colors`): without that its first tick recolored every space. It runs `git`, `hc` and `gh` (GitHub with your local `gh` login). A space whose first terminal is in a workbranch task folder (not a repo: a `.workbranch.task` file beside the repos it holds, such as `feature-login-task-a/backend` and `feature-login-task-a/frontend`, or, for a task made before that file, a folder of repos right under the project's `.workbranch.config` other than its `_base`), or in a repo right in one, takes the row's width (nothing beside the name) and one dim line under it. A task of one repo is named after the repo (`tkhwang-herdr-mods`), and the line shows the repo's branch (`feat/update-1105-part2`), ahead and behind: the repo first, then the branch that says which task. A task of several repos is named after the task folder (`feature-login-task-a`), since its repos are the same in every task, and the line shows the project (`PROJECT_NAME` in `.workbranch.config`) and only the repos with something to say, by name: a branch other than the task's, ahead and behind. A lone repo's branch is green (marked `branch color`, as in the Agents list), and a branch other than the task's is yellow in both: the task file's `REPO_BRANCH`, else the folder name with `-` read as `/`, which is how workbranch names the folder. Every repo's branch is in that line's tooltip; the project, task and folder in the name's. A space the person named keeps its name, with the repo's name before a lone repo's branch. The tasks are published as the shared `better-spaces.wrappers` for the Agents list (marked `wrapper repos`; `TASK_INFO`, `better-changes`' repo loop behind the task check, at most 6 repos, read every 15 s while the window is active and after a command ends in the space). No PR status for a task folder.

Also merged in: the navigation of [filipores/herdr-spaces-status](https://github.com/filipores/herdr-spaces-status) at `4881e68` (`navigation.js`; commands `better-spaces.first_done` and `better-spaces.next_working`, no keys bound; marked `status mark`), Apache-2.0 ([`licenses/herdr-spaces-status/LICENSE`](licenses/herdr-spaces-status/LICENSE), [`licenses/herdr-spaces-status/NOTICE`](licenses/herdr-spaces-status/NOTICE)). Its own `spaces-glow` mod isn't installed: it replaces the same Spaces block and would drop the branch, PR and port lines. Each space row ends in one status mark, for the most urgent of its agents as Herdr ranks them (marked `status mark`; `statusMark` in `main.js`): media buttons that read as one set (`play.svg`, `pause.svg` and `stop.svg`, the same files as in `agents-dev`, 12 px): needs you, an orange pause ❚❚ (`#f97316`) that breathes (stopped for you), on a pale orange row: the most urgent state gets the strongest mark, and it wins over working when a space has one agent of each (`rowState`); done, a green stop ■ (`#22c55e`); working, a play ▶ in the theme's working blue, still, and the row a pale working blue (`rowTint`), since a mark at the right end alone was easy to miss; idle, nothing. The slot is there on every row, so the branches line up. In the narrow rail the mark takes the PR badge's place. There is no outline or fill on a row: the current space alone has a background.

A space's avatar shows the first letters of its name's first and last words (`tkhwang-herdr-mods` TM, `feature-login-task-a` FA, `workbranch` W; marked `space initials`), as does its header in the Agents list: one letter came out the same for most spaces of one project or owner.

The active space row has a pale tint of the text color (18 %, stronger than a hover's 10 %, and shown in light themes too) a bold name and a 3 px bar on its left edge in the text color (marked `current highlight`; `currentBar`), so where you are reads at a glance whatever the background; when its agent needs you or works, the tint is a deeper orange or working blue instead. Rows are 3 px apart, so two rows with a background read as two, not one block. So the theme's working blue means working alone: before, the current row's cyan was the biggest blue area and drowned the working marks.

The layout's `spaces` block props size the list, in the interface font (marked `sidebar size`; `em` and `rowPx` in `typography.js`): `font_size` is the px every text size scales from (12 here; without it, the interface text size), and `row_scale` multiplies every row height (0.85 here; without it, 1: a space row 30 px, a worktree row 28 px, its PR, task and port lines). Icons and avatars keep their size.

A click on the list's name, **Spaces**, folds it to its header, and another opens it again (marked `section fold`; `section-fold.js` above): the folded header keeps the most urgent status mark among the spaces (`statusMark`) and `+`, and in the narrow rail only the chevron and that mark are left.

</details>

<details>
<summary><b><code>better-changes</code></b> · side panel, Changes · <a href="https://github.com/munza/herdr-mods/tree/main/better-changes">munza/herdr-mods</a> at <code>77d94f7</code>, patched</summary>

**Markers:** `wrapper repos`, `commit box`, `ai message`, `push button`, `markdown tab`, `panel folder`, `panel font`, `file icons`, `syntax colors`, `compact folders`, `discard`, `tree indent`

[munza/herdr-mods](https://github.com/munza/herdr-mods/tree/main/better-changes) at `77d94f7` (staged/unstaged groups with stage buttons, tree/flat list, inline/side-by-side diff in one reusable tab), in the Changes slot. Patched with the same `wrapper repos` repo picker (it commits staged changes of the picked repo only), and `mod.json` `place` is `none` so it doesn't also dock a second right sidebar. The commit message is a text area (3 to 8 rows) with the buttons under it, Message, Commit and Push filling the row 1 : 2 : 1 (marked `commit box`; `BUTTON_WEIGHTS` at the top of `main.js`). They keep their look while the panel rereads git (every 10 s and on every file change), and a press during that runs as soon as it ends (`whenLoaded`).

A sparkle **Message** button left of Commit asks an AI for the message from the staged diff and the last 8 commit messages, keeping the repo's prefix form and language (marked `ai message`; `sparkle.svg`, `AI_COMMAND` and `AI_EXAMPLES` at the top of `main.js`, `aiPrompt` and `aiMessage` in `model.js`): it runs `claude -p` with no tools and the `sonnet` model, so the staged diff goes to Anthropic through your Claude Code login; change `AI_COMMAND` for codex or grok. The message gets no AI attribution: the prompt asks for none, and below the subject a `Co-Authored-By` with an AI's own address (`noreply@anthropic.com`, OpenAI's, a Copilot, Claude, Codex or Gemini GitHub account) or a line starting "Generated with/by" an AI is dropped (marked `no ai trailer`, `AI_COAUTHOR` and `AI_GENERATED` in `model.js`); a person's `Co-Authored-By` stays, whatever the name or domain.

A **Push** button right of Commit sends HEAD to its upstream branch, showing how many commits it is ahead as of the last fetch (`Push ↑2`); a branch with no upstream goes to its remote (else `origin`, else the only remote) under its own name and is tracked from then on, and counts what that remote lacks: against its branch of the same name when it has one (pushed from a terminal without `-u`), else against every branch it has, so a branch just made off one of them has nothing to push (marked `push button`; `push.svg`, `pushTarget` and `pushHead` in `main.js`). It turns solid when there is something to push and nothing staged to commit. It never forces: a push the remote rejects shows git's reason as a note. It is off when nothing is ahead as of the last fetch, on a detached HEAD, with no remote, or when the upstream is another local branch. It runs `git push` with your git credentials, and Herdr stops it after 30 s like any command.

The panel and its diff tab are drawn in the side panels' font, text size and line height (marked `panel font`; `typography.js`, over `panel-font.js`, above): every size in the panel scales from the set text size (`em`), a diff line is one line at the set line height, and a file or folder row is 4 px taller (at least 22 px, for the stage button). The diff tab reads the same shared look, so it needs nothing passed to it.

The diff tab draws the code in syntax colors, inline and side by side (marked `syntax colors`; `syntax.js`, above): an added or removed line keeps its `+` or `−` in green or red and sits on a green or red band, stronger than upstream's since its text is no longer green or red itself. A file in a language `syntax.js` doesn't know keeps upstream's green and red text.

A click on a Markdown file that is still on disk shows it in the file tab (`tkhwang-markdown`, above) on Diff instead of the diff tab, its row lit as a pick; a deleted one keeps the diff tab. `markdown.js` (marked `markdown tab`, the same file as in `tkhwang-markdown`'s other users) opens it, and keeps the panel on the repo it was on while that tab is shown. `changes-dev` stays installed: put it back in the layout's `changes` block to switch.

It reads the folder Files and Git show too, named in the banner above its header, instead of the focused pane's; a workbranch task folder shows its first repository, picked in the banner like the others, so the repo picker comes up only in the diff tab's (marked `panel folder`; `panel-folder.js`, above).

The tree joins a folder holding only one folder into one row (`src/main/java`), so deep trees don't spend a row and an indent per level, its name cut off and whole in the tooltip (marked `compact folders`). A discard button on each unstaged file and on the Unstaged header takes two clicks, the second on a red **Discard?** or **Delete?** within 5 s: back to the staged copy, or an untracked or `git add -N` file deleted; what Git leaves in place is named in a note (marked `discard`).

File and folder rows, and the diff tab's header, show the Material Icon Theme icons of the Files panel, `file-icons`; a folder's icon opens with it (marked `file icons`). The lookup is file-icons' own `lookup.js` and `icons.js` at `eae0b91`, kept as they ship in `upstream/better-changes.extra/` (a mod can't import another mod's files), MIT ([`licenses/file-icons`](licenses/file-icons)); the SVGs are read from the installed `file-icons`, so it has to stay installed.

In the tree a file row leaves blank the column a folder row's chevron takes, as Files does, so a folder's files sit one step (14 px) in under it, icon under icon and name under name with the folders beside them (marked `tree indent`). Upstream started a file where a folder's chevron starts, so a folder's files lined up with the folder itself. The flat list is as it was.

</details>

<details>
<summary><b><code>better-tabs</code></b> · tab bar · <a href="https://github.com/munza/herdr-mods/tree/main/better-tabs">munza/herdr-mods</a> at <code>6e2ffe0</code> (3.0.0), patched</summary>

**Markers:** `new tab place`, `view mode`

[munza/herdr-mods](https://github.com/munza/herdr-mods/tree/main/better-tabs) at `6e2ffe0` (3.0.0 in its `mod.json`), in the layout's `tabs` block in place of `tabs-dev`. Tabs wrap onto more lines and the bar grows to hold them (`layout.resize` on `tabs`); a press held 400 ms and moved 12 px drags a tab, and a line in the gap shows where it lands. On the right, **Files**, **Changes** and **Git** open the side panel's `files`, `changes` and `graph` blocks; a button dragged onto ⋮ is hidden there, as are buttons that don't fit, and the arrangement is kept per layout in the shared `better-tabs.toolbar`. Each space's open panel is kept in the mod's own storage and opened again on returning to the space. A zoomed tab shows `Z` after its name.

Patched so the bar reads tabs … `+` [1] | [1|2] | [1|2/3] Files Changes Git ⋮, as `tabs-dev`'s did:
- `+` (Herdr's own `new-menu`) leads the buttons on the first row at the right instead of following the last tab; a tab dropped on it still goes last (marked `new tab place`).
- The window switch comes next (marked `view mode`; `views/view-switch.js`). It only draws: a click sends the mode to `tkhwang-view-mode` (above), and the lit button is the shared `tkhwang-view-mode.view`.

The buttons are the `tabs` block's `props.buttons` in `config/layouts/tkhwang-herdr.json`: the mod's two defaults, Files and Changes, plus Git with `mods/git-graph/icons/graph.svg`, the icon `tabs-dev` used. It runs no programs and reaches no network; the only file it reads is its own `mod.json`, for `settings`. Apache-2.0 ([`licenses/herdr-mods/LICENSE`](licenses/herdr-mods/LICENSE), [`licenses/herdr-mods/NOTICE-6e2ffe0`](licenses/herdr-mods/NOTICE-6e2ffe0)). `./sync.sh update` takes that repo's new commits to it.

</details>

<details>
<summary><b><code>git-graph</code></b> · side panel, Git · <a href="https://github.com/rabeeh-ta/herdr-git-graph">rabeeh-ta/herdr-git-graph</a> at <code>4a9cd1e</code> (v0.3.1), patched</summary>

**Markers:** `review fixes`, `panel folder`, `panel font`

[rabeeh-ta/herdr-git-graph](https://github.com/rabeeh-ta/herdr-git-graph) at `4a9cd1e` (v0.3.1): a commit graph of the focused terminal's repository after VS Code's Git Graph (colored lanes, branch/remote/tag labels, an uncommitted row, commit details and diffs; double-click a branch to check it out, right-click for checkout, merge, rebase, cherry pick, revert, reset, tag, branch, push, commit and stash, each asking first in a dialog), and in a folder of repositories (a workbranch wrapper) a Manygit list of them with branch, uncommitted count and ahead/behind. Opened from the tab bar's **Git** button into the side panel's `graph` block.

Patched with six fixes from this repo's review (marked `review fixes`):
- Non-ASCII file names stay raw (`core.quotePath=false` in `READ`), so their diffs open.
- A new, untracked file's diff shows its contents.
- A `git add` refreshes the uncommitted row, and with it the Commit dialog's "Stage every change" default.
- Fetch, pull and push from the menus run with prompts off, like its background fetch.
- A dialog stays open while its action runs.
- The menu's first item can't be started twice.

In the side panel it shows the folder Files and Changes show, named in the banner above its header, instead of the focused terminal's, and its hints for a folder without a repository point at that banner; opened as a pane with a folder it keeps that folder (marked `panel folder`; `panel-folder.js`, above).

It is drawn in the side panels' font, text size and line height (marked `panel font`; `fs`, `diffRowH`, `col` and `relabel` in `graph.js`, `labelsOf`'s `scale` in `git.js`, with `panel-font.js`): every text size keeps its share of the set one (the panel was written around 12.5 px), a commit row is a list row at the set line height (24 px as shipped), a diff line a line of the diff's smaller text (20 px as shipped), the set line height spaces the rest of its text too (a commit's message and details, which sit in no row of a fixed height), and the set font, when there is one, also draws the labels, hashes and diffs the terminals' font drew. A Manygit folder heading grows past its shipped 26 px when its line of text asks for more. Labels are made again when the text size changes, since a press is matched to a label by its width, and the Date, Author and Commit columns keep their dragged width as a share of the text size. Its menus, dialogs and settings popup keep their own sizes.

It runs `git`, and for Manygit `find` and `env`; git reaches the network only on Fetch, Fetch all, Pull, Push or deleting a remote branch, and the mod itself asks GitHub's public releases API once a day for a newer release (**Stop checking** in its update window, or `CHECK = false` in `update.js`, turns that off). Herdr stops a command after 30 s, so a slow fetch or push can fail there.

MIT ([`licenses/herdr-git-graph/LICENSE`](licenses/herdr-git-graph/LICENSE)); its icons follow Lucide, ISC (`upstream/git-graph/icons/LICENSE-lucide.txt`). `./sync.sh update` takes its newest release; then drop the `review fixes` hunks that release already covers.

</details>

<details>
<summary><b><code>markdown-browser</code></b> · center tab · <a href="https://github.com/ohneda/herdr-markdown-browser">ohneda/herdr-markdown-browser</a> at <code>bb1f3c7</code>, <code>place</code> changed</summary>

[ohneda/herdr-markdown-browser](https://github.com/ohneda/herdr-markdown-browser) at `bb1f3c7`: a native Markdown preview pane (Herdr's `TextView.markdown`, so no images or Mermaid), reloaded when the file changes, with a **Default app** button and `⌘⇧O` (its `mod:markdown-browser` section is merged into `keys.json`) for the system's default `.md` app. It was the viewer `tabs-dev`'s Markdown icon opened; the file tab (`tkhwang-markdown`) took that over, so nothing opens it now. It stays installed for `markdown.svg`, the icon `tabs-dev`'s Markdown button draws; its own Markdown list panel isn't in the layout. The one change: `mod.json` `place` is `none`, so it doesn't dock a column at the window's right edge.

It reads the previewed file and watches its folder; opening in the default app runs `sh` with `realpath` and `open`; its list (unused here) would run `git rev-parse`, `git ls-files` or `find`; no network. MIT ([`licenses/herdr-markdown-browser/LICENSE`](licenses/herdr-markdown-browser/LICENSE)). `./sync.sh update` takes that repo's new commits to it; the `place` change is its whole patch.

</details>

<details>
<summary><b><code>file-icons</code></b> · side panel, Files · <a href="https://github.com/LaiqianDS/herdr-mods/tree/main/file-icons">LaiqianDS/herdr-mods</a> at <code>eae0b91</code>, patched</summary>

**Markers:** `markdown tab`, `file tab`, `panel font`, `panel folder`

[LaiqianDS/herdr-mods](https://github.com/LaiqianDS/herdr-mods/tree/main/file-icons) at `eae0b91`; from [cybertron288/herdr-mods](https://github.com/cybertron288/herdr-mods/tree/main/file-icons), with its icon lookup moved into `lookup.js`. In the layout's `files` block in place of `files-dev`: Herdr's Files panel with the icons of VS Code's [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme) 5.40.0 (1,184 SVGs in `icons/`, about 5 MB; light themes get the light variants). It lists the focused pane's folder as a tree opened one folder at a time, folders first and `.git` left out, at most 500 entries a folder and 5,000 in all; changed files carry a git letter (`A`, `M`, `D`, `U`); a click on a file shows its text read-only, with syntax colors, until **←**. It refreshes every 10 s, and on a change under the folder when it is on this computer.

Patched so a click on a file shows it in the file tab in the center (`tkhwang-markdown`, above) on View, as a click in Changes shows a diff: a Markdown file formatted, any other as its source in syntax colors. The read-only preview in the panel, and its **←**, are gone, and the panel always shows its tree. The file's row is lit while that tab shows it, and while that tab is the shown one the tree stays on the folder the file came from instead of jumping to the space's folder (marked `markdown tab` and `file tab`; `markdown.js`, the same file as in `better-changes`). The click passes the file's icon in both theme lightnesses, which the tab draws in its header.

The tree is drawn in the side panels' font, text size and line height (marked `panel font`; `panel-font.js`): the set font and text size in place of the interface font at 13 px, and a row at the set line height in place of a fixed 28 px. The icons keep their 16 px.

It lists the folder Changes and Git show too, named in the banner above its header, instead of the focused pane's, and the banner's menu picks it for all three (marked `panel folder`; `panel-folder.js`, above).

Its icons also show in Changes (`better-changes`' `file icons` reads them from `mods/file-icons/icons/`), so keep it installed. It runs `sh` to list a folder (`powershell` on Windows) and `git rev-parse` and `git status` (no optional locks), on the space's machine, and uses no network; the file tab reads the files you click. Its folder must keep the name `file-icons`: the icon paths are `mods/file-icons/icons/…` (`DIR` in `main.js` and `lookup.js`). MIT, © cybertron288 ([`licenses/file-icons/LICENSE`](licenses/file-icons/LICENSE)); the icons MIT, © Material Extensions (`upstream/file-icons/LICENSE-material-icon-theme.txt`); the panel is based on Herdr's own `files` mod, Apache-2.0 ([`licenses/herdr`](licenses/herdr)). `./sync.sh update` takes that repo's new commits to it.

</details>

### Open-source mods as they are

`kind: oss` without a patch, and the `fetch` mod and themes, which aren't kept here.

<details>
<summary><b><code>better-config</code></b> · mod settings dialog · <a href="https://github.com/munza/herdr-mods/tree/main/better-config">munza/herdr-mods</a> at <code>1abf487</code> (0.2.0), unchanged</summary>

[munza/herdr-mods](https://github.com/munza/herdr-mods/tree/main/better-config) at `1abf487` (0.2.0 in its `mod.json`), unchanged: a dialog (`place: none`, so no block in the layout) that `cmd-alt-,` in `config/keys.json` opens (`mod.open:better-config`). On the left, each installed mod that has settings, in its `mod.json` or described by a `mod.schema.json` beside it (`better-tabs` and `tkhwang-panel-font` ship one); on the right, that mod's settings with a switch, choices, − and + or a text box each, checked before saving, a dot on what differs from the default, and **Reset**. **Installed mods** lists every folder in `mods/`, under Yours or Herdr's. A change is written to that mod's `mod.json` alone, and Herdr reloads the mod; `./sync.sh backup` then moves it into `config/mod-settings.json` (Mod settings, above). It also keeps a copy of what I changed in `~/.config/herdr-mods/better-config/<mod>.json`, outside the app folder, and when an `apply` or an update put a default back over one, a box at the top offers to restore it. It runs `/bin/sh` (`ls`) to list `mods/` and `mkdir` for that folder, reads `layout()` and `keys.json`, and reaches no network. Apache-2.0 ([`licenses/herdr-mods/LICENSE`](licenses/herdr-mods/LICENSE), [`licenses/herdr-mods/NOTICE-1abf487`](licenses/herdr-mods/NOTICE-1abf487)); `./sync.sh update` takes that repo's new commits to it. It has no patch here.

</details>

<details>
<summary><b><code>herdr-open-with-zed</code></b> · <code>+</code> menu · <a href="https://github.com/atleugim/herdr-open-with-zed">atleugim/herdr-open-with-zed</a> at <code>a15570e</code>, unchanged</summary>

[atleugim/herdr-open-with-zed](https://github.com/atleugim/herdr-open-with-zed) at `a15570e`, unchanged: Herdr's `+` menu (`new-menu` 0.1.11) with an **Open with Zed** row that opens the focused terminal's folder in Zed (`zed`, else `zeditor`, else `open -a Zed`). `tabs-dev`'s `+` opens it; `better-tabs`' `+` opens Herdr's own `new-menu`, so it isn't reachable while the layout uses `better-tabs`. Apache-2.0 ([`licenses/herdr-open-with-zed/LICENSE`](licenses/herdr-open-with-zed/LICENSE)); `./sync.sh update` takes that repo's new commits to it. It has no patch here.

</details>

<details>
<summary><b>copy-on-select</b> · terminal · downloaded by <code>apply</code></summary>

[jspoynor/herdr-copy-on-select](https://github.com/jspoynor/herdr-copy-on-select) copies a terminal selection on mouse release; it has no license, so `apply` downloads it at the commit `sources.json` pins instead of keeping a copy here.

</details>

<details>
<summary><b>Catppuccin themes</b> · theme · downloaded by <code>apply</code></summary>

[MarcozVD/herdr-layout-catppuccin](https://github.com/MarcozVD/herdr-layout-catppuccin): `themes/herdr-catppuccin.json` and `themes/herdr-catppuccin-latte.json`, with a sky-blue `#60b9fc` accent; no license, so `apply` downloads them at `b58f434` and checks each sha256. Only the themes: that repo's `catppuccin` layout swaps the tab bar, spaces, agents and changes blocks for its own mods, which would drop the patches above. A theme picked in Settings > Look is kept per layout in `layouts/.state/`; pick the Catppuccin themes there again if one was picked before.

</details>

## <img src="./assets/readme/section-07.svg" height="28" align="top" alt="07">Licenses

| Code | From | License |
| --- | --- | --- |
| `upstream/agents-dev`, `changes-dev`, `files-dev`, `spaces-dev`, `tabs-dev` | Herdr's own mods ([herdrdev/herdr-app](https://github.com/herdrdev/herdr-app)) | Apache-2.0, [`licenses/herdr`](licenses/herdr) |
| `upstream/better-spaces`, `better-changes`, `better-tabs`, `better-config` | [munza/herdr-mods](https://github.com/munza/herdr-mods) | Apache-2.0, [`licenses/herdr-mods`](licenses/herdr-mods) (`LICENSE`; `NOTICE` at `77d94f7` for `better-spaces` and `better-changes`, `NOTICE-6e2ffe0` for `better-tabs`, `NOTICE-1abf487` for `better-config`) |
| `upstream/better-spaces.extra/navigation.js` | [filipores/herdr-spaces-status](https://github.com/filipores/herdr-spaces-status) | Apache-2.0, [`licenses/herdr-spaces-status`](licenses/herdr-spaces-status) (`LICENSE`, `NOTICE`) |
| `upstream/better-changes.extra/lookup.js`, `icons.js` | [LaiqianDS/herdr-mods](https://github.com/LaiqianDS/herdr-mods)' file-icons | MIT, [`licenses/file-icons`](licenses/file-icons) |
| `upstream/herdr-open-with-zed` | [atleugim/herdr-open-with-zed](https://github.com/atleugim/herdr-open-with-zed) | Apache-2.0, [`licenses/herdr-open-with-zed`](licenses/herdr-open-with-zed) |
| `upstream/git-graph` | [rabeeh-ta/herdr-git-graph](https://github.com/rabeeh-ta/herdr-git-graph) | MIT, [`licenses/herdr-git-graph`](licenses/herdr-git-graph); icons Lucide, ISC |
| `upstream/markdown-browser` | [ohneda/herdr-markdown-browser](https://github.com/ohneda/herdr-markdown-browser) | MIT, [`licenses/herdr-markdown-browser`](licenses/herdr-markdown-browser) |
| `upstream/file-icons` | [LaiqianDS/herdr-mods](https://github.com/LaiqianDS/herdr-mods), from [cybertron288/herdr-mods](https://github.com/cybertron288/herdr-mods) | MIT, [`licenses/file-icons`](licenses/file-icons); icons Material Icon Theme, MIT (`upstream/file-icons/LICENSE-material-icon-theme.txt`); based on Herdr's `files` mod, Apache-2.0 |
| copy-on-select | [jspoynor/herdr-copy-on-select](https://github.com/jspoynor/herdr-copy-on-select) | none, so not kept here: `apply` downloads it |
| Catppuccin themes | [MarcozVD/herdr-layout-catppuccin](https://github.com/MarcozVD/herdr-layout-catppuccin) | none, so not kept here: `apply` downloads them |

A patch in `patches/` changes code under the license of the mod it applies to.
