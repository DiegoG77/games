# The family's games

Six games, each a Claude artifact and also a website here (GitHub Pages, branch `main`, root folder).

| Folder | Artifact slug |
|---|---|
| abicedario | 0770ff30-36f4-49ad-9b72-ce31a50dbc04 |
| momcabulary | e284380e-3465-479f-b42e-5992fcdd87cd |
| abcece | 9c44106a-d1b5-407a-8dd5-ee141f34a28f |
| diegocade | 9e7929e5-ae77-43ea-8449-b6a6376ffb4b |
| abucedario | 4576ff9e-1f8b-4702-bc63-bca6c351ade1 |
| gabbycedario | 7a263060-c0f0-4ecf-be9b-2e5dd786751b |

**Whenever an artifact is updated, its website is updated in the same turn** (Diego asked for this). The artifact is the source: never edit a game inside these folders by hand.

1. Make the change and try it. If it touches anything that is saved, do steps 3 and 5 with the new files before publishing the artifact. Then publish it.
2. Put all of its files in one folder (`list_files`, then `read_file` with `paths` for what isn't at hand).
3. `python3 _tools/build.py <folder name> <that folder>`
4. Open the game from a local server and try what changed, plus the cats and the 3D chess (they load `three.js` late).
5. `python3 _tools/check_saves.py`. **If it reports anything, the update does not go out**, neither here nor in the artifact, until it's fixed. Add new games' saved state to PLAY in that file.
6. Commit, push to `main`, wait about a minute, and check that the live address has the new version.

Things that must stay true:
- Nobody loses progress. Never rename a save key, a field of `s`, or the order of levels.
- The first time a new version opens, it sets the save aside untouched under `KEY-was`, in case something has to be recovered.
- `sw.js` gets a new version on every build, and that is what makes phones update. An open game waits until its player is on the menu.
- What only the websites have (install help, updates, offline) lives in `_tools/site.js`, `site.css` and `sw.js`.
- Gabbycedario's save key is `gabicedario-1` (the first spelling) and stays that way. The folder `gabicedario` only sends old links to `gabbycedario`.
