**KeyAtlas (键图)** is a SiYuan Note plugin that renders an **interactive visual keyboard shortcut map** inside documents. It inserts a native SiYuan custom block that the plugin renders directly as an interactive keyboard map, making it convenient to record and look up shortcuts for any application.

> Its key strength is **storing the shortcut map as a native data block inside the document**: data lives in the block's JSON without an external database, and can be edited, exported, and migrated. (If you want to avoid a data block affecting the original document data, create a sub-document, add the block there, and embed that sub-document in your document.)

This plugin is ported from **[Mamekokwai](https://github.com/Mamekokwai)** / **[MameKeyNote](https://github.com/Mamekokwai/MameKeyNote)** and adapted for SiYuan, with some additional ideas on top of the original design.

You can import configurations from the [MameKeyNote official website](https://mamekeynote.nywerya.xyz/) and its [online editor](https://mamekeynote.nywerya.xyz/editor/) in JSON and Markdown formats.

You can import layouts from the [keyboard-layout-editor](https://www.keyboard-layout-editor.com/) official website in JSON format.

A companion [Keyboard Layout Editor UI-in-Chinese userscript](https://raw.githubusercontent.com/SBHZDYSY/siyuan-KeyAtlas/main/docs/kle-zh-cn.user.js) is also available to localize the website UI before exporting layouts (Tampermonkey required; if the install page does not appear, copy the script into a new Tampermonkey script).

## Highlights

- **Edit directly on the keyboard map**: click a keycap to edit its action, short label, note, category, and modifiers; changes are written back to the block JSON immediately.
- **Good support for complex shortcut capture**: supports multi-main-key combinations such as `Alt+Backspace+C`, committed after all keys are released; conflicts offer Overwrite, Change layer, or Cancel; physical highlighting distinguishes left/right Ctrl, Shift, and Alt.
- **Clear layers and categories**: supports Ctrl, Shift, Alt, Meta, Fn, and custom modifier layers, and can overlay all layers on the same keyboard; categories have stable colors shared by keycaps and the shortcut list, with category filtering.
- **A practical shortcut list**: cards wrap based on content; supports text search, shortcut search, expand all, show invalid shortcuts, per-item delete, and undo last delete.
- **Broad layout compatibility**: built-in Win 60 / 80 / 100 and Mac 60 / Mac 100 layouts with Win / Mac key modes; imports KLE layouts from keyboard-layout-editor and lets you visually edit key values in the global custom layout library.
- **Bidirectional MameKeyNote data compatibility**: preserves `i18n`, `defaultLocale`, `categoryLabels`, `short`, and unknown extension fields; exported JSON can be used directly by MameKeyNote.
- **Complete export options**: SVG and PNG export with theme and CJK font support; choose all layers or shortcut lists only; keycaps and lists can optionally keep category-color styling.
- **Data safety and maintenance**: invalid-shortcut display after switching layouts, block format versioning and "Code block upgrade", JSON download and load-to-repair, workspace backup and restore; before uninstalling you can downgrade to a plain `keyatlas` code block to keep the original text.
- **Complete desktop experience**: Chinese / English UI, SiYuan light and dark themes, and insertion via slash command, command palette, or top bar button.
- **Mobile adaptation and per-block desktop lock**:
  - The whole toolbar is available in mobile apps and mobile browsers (edit/copy/import/merge JSON, Convert MD, export SVG/PNG, switch layouts, etc.).
  - The keyboard only shows the base layer of the current layout with no binding highlights, and the shortcut list stays read-only; selecting an item highlights all keycaps involved in that shortcut (including modifiers) by category color, and tapping a keycap filters the list to shortcuts across all layers and categories that use that key (tap again to clear).
  - On desktop, each visual keyboard block has its own default-locked state: while locked, keycaps and list items do not open editing dialogs; selecting a list item adds a high-contrast bold border to its keycap, and clicking a keycap filters all shortcuts across all layers and categories that use that key. Unlocking restores the original editing experience.

## Latest updates

- 2026-12-30: Listed on the SiYuan Marketplace.

<details>
<summary>Changelog (click to expand / collapse)</summary>


</details>

## Installation and enabling

### Installation

- Install and enable it from the SiYuan Marketplace.
- Or download `package.zip` from Releases, extract it to `<workspace>/data/plugins/siyuan-KeyAtlas/`, restart SiYuan, and enable it under "Downloaded".

### Quick start

- After the plugin is enabled, a keyboard icon button appears on the right side of the SiYuan top bar. Put the cursor at the target position in the document first, then click the button to insert a keyboard map after the currently focused block; if there is no active editor, a prompt is shown instead of guessing an insertion position.
- You can also run the command "Insert hotkey map" or use the `/快捷键可视图` slash command.

## Platform support and cloud sync

### Currently supported platforms

- **Desktop**: SiYuan desktop apps on Windows, macOS, and Linux (including separate `desktop-window`), and desktop browsers.
- **Mobile**: SiYuan apps on Android, iOS, and HarmonyOS, plus mobile browsers (using the simplified mobile view).
- **Server / container**: Docker deployments of SiYuan, accessible through SiYuan's network serve Web UI (opening it in a desktop browser is recommended).
- **Minimum SiYuan version**: 3.9.1.

### Mobile limitations

- The mobile block toolbar remains available (edit/copy/import/merge JSON, Convert MD, export SVG/PNG, switch custom layouts, Win/Mac, layout, etc.), but shortcut capture, direct keycap editing, list delete/undo, inserting new blocks, and the **plugin settings panel** are unavailable.
- The mobile keyboard only shows the base layer of the current layout with no binding highlights; the shortcut list is read-only.
- Selecting a list item highlights only the main key and modifiers (Ctrl, Shift, Alt, etc.) of that shortcut by category color, without adding shortcut description text; selecting the same item again cancels the selection.
- Tapping a keycap filters the list below to shortcuts across all layers and categories that use that key (including as a modifier); tapping the same keycap again clears the filter.
- Copy JSON prefers SiYuan's native mobile clipboard bridge and falls back to the browser clipboard/selection copy; SVG/PNG export uses the kernel `/api/export/exportAsFile` endpoint plus native `saveExportFile` inside the SiYuan mobile app, and falls back to the system share sheet or browser download in mobile browsers. These mobile interactions have not yet been verified on real mobile apps/browsers.
- **The full settings panel cannot currently be opened on mobile.** To change settings (default layout, default key layout, custom layout library, export options, backup and restore, etc.), use SiYuan's **network serve** Web UI (opening it in a desktop browser is recommended). Mobile block-toolbar controls such as Win/Mac and "Export shortcuts only" also write back to the shared settings.

### Cloud sync and notes

- **With cloud sync enabled, plugin settings and the custom layout library are synced.** The plugin uses `loadData/saveData` to store general settings in `data/storage/petal/siyuan-KeyAtlas/settings.json` and the custom layout library in `custom-layouts.json` in the same directory. These files are inside the synced `data/` workspace folder, so changes made on desktop are shared with mobile once sync completes.
- **Not synced with settings**: transient runtime states such as each visual keyboard block's locked/unlocked state, the currently selected list item, and the keycap filter state are neither written into the block JSON nor settings files. Shortcut data itself lives in document blocks and syncs normally with notes.
- **Sync timing**: cloud sync is snapshot-based, not real-time. In automatic mode it runs at startup, exit, and about 30 seconds after data stops changing; in manual mode it runs only at startup/exit or when manually triggered; in fully manual mode you control sync timing and direction entirely. Wait until sync completes on both ends before checking; if mobile still shows old values, reopen the document or restart SiYuan.
- **Plugin refresh after sync**: when sync updates the plugin's `petal` directory, SiYuan invokes the plugin's `onDataChanged`. This plugin does not override that method, so it relies on SiYuan's default automatic plugin reload. Plugin unload cleanup never writes in-memory old settings back to disk, so it will not overwrite newly synced settings.
- **Avoid concurrent edits**: do not modify the same settings on both devices before syncing; if conflicts occur, SiYuan resolves them according to its sync rules (one side may win and the conflicting version may be placed in data history). Keep the same plugin version on both ends where possible.

## Feature guide (by importance)

### 1. Visual keyboard block (core feature)

#### 1.1 Insertion and toolbar

With the cursor at the target block in the document, click the keyboard icon in the SiYuan top bar to insert; you can also use `/快捷键可视图` or the command palette's "Insert hotkey map".

The block toolbar runs from left to right as follows:

`Editable title` → `Edit JSON` → `Copy JSON` → `Import JSON` → `Merge JSON` → `Convert MD` → `Export shortcuts only` → `Export SVG` → `Export PNG` → `Custom layout toggle` → `Current custom layout name` (shown only when custom layout is on) → `Win / Mac` → `Layout`

Details:

- Click the title to edit it directly; press Enter or blur to save.
- "Import JSON" imports a complete MameKeyNote shortcut configuration and replaces the current data as a whole.
- "Copy JSON" generates data that can be passed directly to MameKeyNote.
- "Export shortcuts only" is a one-off export action that exports the shortcut lists of all layers without drawing the keyboard; it is off by default on newly created shortcut maps.

#### 1.2 Keycap editing and shortcut capture

- Click a normal keycap to open the edit dialog and modify **action, short label, note, category, and modifiers**.
- Click modifier keycaps or layer buttons to switch layers such as <kbd>Ctrl</kbd> / <kbd>Shift</kbd> / <kbd>Alt</kbd> / <kbd>Meta</kbd> / <kbd>Fn</kbd>.
- Supports "Capture shortcut", including multi-main-key combinations such as `Alt+Backspace+C`: committed after all keys are released, and more keys can be appended before release.
- **Lock editing**: sits to the right of "Capture shortcut". When editable, the button shows an open-lock icon and "Lock editing"; when locked, it shows a closed-lock icon and "Unlock editing". Lock state is per block, defaults to locked, and resets to locked after closing the document.
  - While locked, the UI and buttons stay as-is (nothing is hidden or disabled); clicking keycaps or list items no longer opens editing dialogs.
  - Selecting a shortcut in the list adds a bold border to its keycap (black on light themes, white on dark themes, with an inner contrasting ring so it stays visible on same-colored keycaps); selecting the same item again cancels it.
  - Clicking a keycap filters the list to shortcuts across all layers and categories that use that key (including as a modifier); clicking the same keycap again clears the filter.
  - On mobile: selecting a list item highlights only the main key and modifiers (Ctrl, Shift, Alt, etc.) by category color without adding action text; tapping a keycap similarly filters the list to shortcuts across all layers and categories that use that key, and tapping the same keycap again clears the filter; clicking the same selected list item again deselects it and clears the filter.
- If a new combination is already occupied, you are offered Overwrite / Change layer / Cancel instead of silently overwriting it.
- Left and right <kbd>Ctrl</kbd> / <kbd>Shift</kbd> / <kbd>Alt</kbd> share the same layer and bindings, but highlighting reflects the actual side selected: left, right, or both.
- For existing bindings outside the default layer, the edit dialog can recapture the combination with "Change shortcut" and offers a separate "Undo change" button.

#### 1.3 Layers, categories, and filtering

- The layer bar includes "Base layer", `Ctrl`, `Alt`, `Ctrl+Shift`, `Ctrl+Shift+Alt`, and so on; the Base layer button is always first.
- "Show all" is off by default; when on, bindings from every layer are overlaid on the same keyboard and the shortcut list also shows all layers.
- When not on the base layer, "Set as default layer" writes the current layer back as the block's default view.
- The category row shows "All (N)" and each category name with its count; clicking a category filters the keyboard and shortcut list, and clicking it again or choosing "All" clears the filter.
- Category colors are stable: existing categories keep their colors and new categories take an unused color; keycaps and category labels use the same color.

#### 1.4 Shortcut list

The shortcut list below the keyboard map is the main browsing and search entry point:

- Card width adapts to the shortcut name and action text and wraps when it does not fit.
- Click an item to edit it; the `×` on the right deletes it directly, with a confirmation dialog shown first by default.
- The search box searches text across action, note, category, key code, and keycap label.
- "Press shortcut to search" to the left of the search box searches by combination across all layers; when nothing matches, "+ Save this shortcut" appears.
- When the current layout has invalid shortcuts, "Show invalid shortcuts" appears: when enabled, invalid items are placed at the end of each layer and highlighted in light pink; the button is hidden when there are no invalid items.
- "Expand all shortcuts" shows all bindings grouped by layer; deleting after expanding does not collapse the list.
- "Undo delete" restores only the most recently deleted shortcut at its original position with its original content.

#### 1.5 Layouts and custom layouts

- Built-in layouts: Win `60` / `80` / `100` and Mac `60` / `100`.
- The toolbar "Layout" button cycles through layouts for the current key mode.
- Switching `Win` / `Mac` affects keycap legends, layer names, shortcut list, and exports together.
- The "Custom layout" toggle is per block; when on, the current custom layout name appears and clicking it cycles through custom layouts, while the "Layout" button is disabled.
- Custom layouts come from the global custom layout library in plugin settings and support importing KLE layouts and visual key editing.

#### 1.6 JSON editing and export

- "Edit JSON" views and repairs corrupted data, and supports downloading a JSON backup and loading from a file to restore.
- "Merge JSON" merges multiple shortcut datasets and detects conflicts.
- "Convert MD": in the dialog, paste a four-column Markdown table (`快捷键 | 功能操作 | 分类 | 说明`, i.e. shortcut / action / category / note) and click "MD → JSON" to generate Keymap JSON; paste JSON (including the full block data copied by "Copy JSON") and click "JSON → MD" to generate a four-column Markdown table; the result can be copied and never rewrites the current block automatically.
- Supports SVG and PNG export with timestamped filenames, CJK and theme options, and optional shortcut list and all modifier layers.
- Category colors can be controlled separately for keycaps and lists: when the list option is on, exported list items use a category-color border and matching action text color.
- Bidirectional compatibility with MameKeyNote: preserves `i18n`, `defaultLocale`, `categoryLabels`, `short`, and unknown extension fields.

### 2. Settings page (global configuration)

The settings page is grouped as General → Keyboard & layouts → Display & editing → Export → Advanced & About; changes are saved automatically.

#### 2.1 General

- **Language**: follow system, Chinese, or English.
- **Accent color**: sets the accent color used by the keyboard area and UI, with presets, custom color values, and reset to default.
- **Top bar control**: controls whether the top bar insert button is shown, on by default; when off, insertion is still available via slash command or command palette.

#### 2.2 Keyboard and layouts

- **Key mode and default layout for new maps**: choose `Win` / `Mac` key mode and the default layout used by newly created shortcut maps; choosing a custom layout as the default affects only new blocks, not existing ones.
- **Default layout**: choose the built-in layout for the current key mode, such as Win `60` / `80` / `100` or Mac `60` / `100`.
- **Import KLE layout**: paste or load JSON / Raw Data exported by [keyboard-layout-editor](https://www.keyboard-layout-editor.com/); this changes key arrangement only and does not change shortcut bindings.

  > keyboard-layout-editor is a free online keyboard layout editor that works directly in the browser.

- **Custom layout library**: the "New default layout" button sits to the left of "Import KLE layout". Click "New default layout", choose one of the five built-in default layouts (Win 60 / Win 80 / Win 100 / Mac 60 / Mac 100), and enter a new layout name; the new layout is added to the library as an independent custom layout (without changing the current "Default layout" setting or existing shortcut map blocks) and supports the same rename, visual per-key editing, delete, and reset (to the original built-in layout snapshot) actions as imported layouts. The library is shared globally; each shortcut map block separately records whether it uses a custom layout and which layout ID it selected.

  The main label is the primary legend on a keycap (such as `1` `2` `3`), and the sub label is the secondary legend (such as `!` `@` `#`).

#### 2.3 Display and editing

- **Show shortcut list in block**: on by default; when off, only the keyboard map is shown, and exports can still choose whether to include the list separately.
- **Confirm shortcut deletion**: on by default; when off, clicking `×` deletes immediately, which suits experienced users but carries higher risk.

#### 2.4 Export

- **Export theme**: follow SiYuan, light, or dark.
- **Include shortcut list**: controls whether exported images include the list.
- **Include all modifier layers in export**: when off, only the current layer is exported.
- **Keep keycap category colors in exports**: on by default.
- **Keep list category colors in exports**: on by default.

#### 2.5 Advanced and About

- **Code block language**: defaults to `keyatlas`; generally do not change it. Customize it only when compatibility with other tools requires it.
- **Data maintenance**:
  - "Back up / restore all shortcut maps": workspace-level backup and restore.
  - "Code block upgrade": use when the changelog indicates a block format change; scans plain `keyatlas` code blocks (downgraded or legacy format), legacy embedded layouts, and older-version blocks, then upgrades them after confirmation to the current `;;;siyuan-KeyAtlas/hotkey` format; blocks already up to date are not rewritten. Upgrading rewrites block content and does not back up automatically, so back up manually first.
  - "Downgrade current shortcut map": downgrades the current block to a plain `keyatlas` code block, keeping the raw JSON; useful before uninstalling.
- **Reset options**: the "Restore defaults" button at the bottom of settings expands a menu with "Restore preferences only (keep custom layout library)" and "Reset everything (including custom layout library; irreversible)".
- **About**:
  - Shows the plugin name;
  - Provides the upstream [MameKeyNote](https://github.com/Mamekokwai/MameKeyNote) project link;
  - Provides the [MameKeyNote](https://mamekeynote.nywerya.xyz/) official website link;
  - Provides the layout editor [keyboard-layout-editor](https://www.keyboard-layout-editor.com/) website link.

### 3. Other notes

- **Insertion entry points**: top bar keyboard icon, command palette "Insert hotkey map", and the `/快捷键可视图` slash command.
- **Block storage**: a native custom block inside the document whose data is KeyAtlas JSON; when disabled or uninstalled, SiYuan falls back to showing raw text. Data is not lost, but readability is poor. Mobile apps and mobile browsers render the mobile view (toolbar actions are available; the keyboard is a read-only base-layer view, and the list can select items to highlight the matching main key and modifiers by category color, while tapping a keycap filters shortcuts that use that key).
- **Before uninstalling**: run "Downgrade current shortcut map" or use "Edit JSON" → "Download JSON" to back up first; the downgraded block is a plain `keyatlas` code block that can be copied, exported, and deleted.
- **Data isolation**: the plugin only reads and writes settings, the custom layout library, and custom blocks under the `siyuan-KeyAtlas` package; it does not read or modify data from other plugins.
- **Save mechanism**: after saving, the block content is read back and verified, with three outcomes: confirmed save, explicit failure, or unable to verify; failures are reported instead of being shown as success.
- **Known limitations**:
  - **Sync pollution scope**: limited to KeyAtlas's own shared settings, custom layout library, in-block undo records, and automatic backups; regular notes and other plugins are not affected.
  - `Win` / `Mac` is a plugin-wide global mode, not a per-block setting;
  - There is no Mac 80 layout;
  - Rotated and irregular KLE keys use simplified display in the interactive view;
  - MameKeyNote's `file:` reference syntax is not supported;
  - See "Platform support and cloud sync → Mobile limitations" for mobile restrictions (no shortcut capture, direct keycap editing, list delete/undo, inserting new blocks, or plugin settings panel); not yet verified on real mobile apps/browsers.
  - Desktop lock state applies only to the currently open block instance and is not written into the block JSON; it resets to locked after closing or reopening the document.

## Data format

- The inserted block is a SiYuan native custom block (`minAppVersion` is **3.9.1**), with this Markdown form:

```markdown
;;;siyuan-KeyAtlas/hotkey
{ ... Keymap JSON ... }
;;;
```

- Inside the block is Keymap JSON with fields such as `app` / `layout` / `bindings` / `customModifiers` / `categoryColors` / `categoryLabels`.
- The block may also carry same-level wrapper fields:
  - `blockVersion`: block format version, currently 1, used by "Code block upgrade" to decide whether an upgrade is needed; legacy blocks default to 0, and the current version is written automatically on insert and save.
  - `view.layer`: default layer.
  - `customLayoutUse` / `customLayoutId`: whether a custom layout is used and the currently selected custom layout ID.
  - `lastDeleted`: undo record for the most recent deleted shortcut; used only for undo and excluded from Keymap / MameKeyNote export.
  - `lastModified`: array of undo-change records for shortcuts; each entry contains the pre-change binding, original index, and modified `modifiedMods` / `modifiedCode`; used only for undo change and excluded from Keymap / MameKeyNote export.
- Legacy embedded `customLayout` data inside blocks is still read for compatibility and can be imported into the layout library and rewritten to `customLayoutUse` / `customLayoutId` references by "Code block upgrade".
- Multi-main-key combinations can record keys pressed before the main key via `extraKeys`, and the shortcut list and exports show the full combination. For example `Alt+Backspace+C` corresponds to `mods: ["Alt"]`, `extraKeys: ["Backspace"]`, `code: "KeyC"`.

```json
{
  "version": 1,
  "app": "Example App",
  "layout": "ansi-87",
  "bindings": [
    { "mods": ["Ctrl"], "code": "KeyS", "action": "Save", "note": "", "category": "File" }
  ]
}
```

## Data loss in [import] and [export]

| Scenario | What is kept | Losses / limitations |
|---|---|---|
| **Import MameKeyNote JSON → this plugin** | `app`, `layout`, `bindings`, `i18n`, `customModifiers`, `categoryColors`, `categoryLabels`, and unknown fields are preserved | **Standard JSON loss ≈ 0%**. Verified with Blender 4.json (61 bindings) with an identical round trip. Only `file:` references are unsupported; standalone custom layout files are not included |
| **Import KLE JSON → this plugin** | Saved as a layout template: name, basic geometry, rotation data, main/sub labels, modifier recognition | Appearance styles (colors, fonts, font sizes, etc.) are **100% discarded**; the original KLE is not stored; there is no KLE export. Automatic recognition samples: simple layout 77/78 (≈99%), complex layout 103/132 (≈78%, plus 22 duplicate key groups), requiring manual `code` fixes; numpad digits can collide |
| **Export JSON → for this plugin** | "Copy JSON" and "Download JSON" can both be re-imported; within the same workspace, shortcuts, i18n, categories, etc. have **0% loss** | Custom layout definitions do not travel with JSON; without a layout library in another workspace, layouts fall back to built-ins and **layout geometry cannot travel**. Blocks with legacy embedded layouts should be upgraded before export |
| **Export JSON → for MameKeyNote** | Standard fields, i18n, category colors/labels have about **0% loss**; extra plugin fields are kept but ignored by MameKeyNote | ① Any `Fn` binding → **the whole import fails**; ② non-`ansi-87` layouts (`ansi-80/60`, `kbd-100`, Mac, custom) → MameKeyNote falls back to ANSI-87 uniformly, layout display loss ≈ 100%; ③ `extraKeys` and `modKeys` are preserved but not recognized by MameKeyNote, so multi-key/left-right side information is lost |

**One-sentence estimate:**
- MameKeyNote → this plugin: **0%**.
- This plugin → MameKeyNote: standard `ansi-87` data ≈ **0%**; with default `ansi-80` and similar layouts shortcuts are kept but the layout falls back; with `Fn` it cannot be imported.
- KLE → this plugin: geometry and labels are mostly kept, appearance is **100% lost**; automatic recognition is about **78%–99%**, with manual key fixes.
- Plugin JSON round trip: shortcut data has **0% loss**, but custom layouts cannot travel with shortcut JSON.

## Development

```bash
npm install
npm run typecheck
npm run test      # vitest: src/core pure TS unit tests
npm run ci        # typecheck + test
npm run build
npm run watch
npm run package   # generate package.zip
```

## Architecture

- `src/core/`: pure TypeScript core engine ported from MameKeyNote `packages/core` (key model, modifiers / layers, Keymap validation, KLE parsing, merge, JSON code block parsing, SVG rendering, search, filenames, etc.), independent of Obsidian / Tauri / React / DOM.
- `src/blockView.ts` / `src/controller.ts`: SiYuan native custom block rendering and interaction (`customBlockRenders` + `setContent` + read-back verification after writing).
- `src/document.ts` / `src/siyuanEnv.ts`: block body serialization, fence format, and active editor positioning.
- `src/ui/`: standard DOM dialogs (keycap editing and shortcut capture, JSON edit / backup / load, KLE import, merge, convert MD, code block upgrade confirmation, custom modifiers, export) and Canvas PNG export.
- `src/settings.ts` / `src/settingsPanel.ts`: plugin settings and the `Setting` panel.
- `tests/`: vitest unit tests for `src/core`, `document`, and `settings`.

## License

MIT. Core logic comes from [MameKeyNote](https://github.com/Mamekokwai/MameKeyNote).