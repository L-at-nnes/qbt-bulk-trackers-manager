# qbt-bulk-trackers-manager

Language: English | [Français](README_fr.md)

![Manifest V3](https://img.shields.io/badge/Manifest-V3-2563eb)
![qBittorrent](https://img.shields.io/badge/qBittorrent-WebUI-16a34a)
![License](https://img.shields.io/badge/License-MIT-111827)

Professional tracker toolbox for qBittorrent WebUI.

This extension injects a dedicated toolbox in qBittorrent so you can manage trackers in bulk with a safe preview flow, detailed batch-by-batch progress, operation presets, and actionable logs.

## Features

- Bulk operations: add, remove, replace, deduplicate trackers.
- Advanced targeting: filter by category, tag, and tracker substring.
- Live updates: category/tag/filter changes refresh targeted scope and preview in real time.
- Preview mode: inspect impact before any write action.
- Batch progress panel: detailed preview and execution progression.
- Logs tab: structured logs with export and clear actions.
- Presets: save and reuse recurring operation templates.
- Backward-compatible API handling for older qBittorrent variants.

## Requirements

- qBittorrent WebUI enabled and reachable in your browser.
- Active authenticated session in qBittorrent WebUI.

## Installation

### Chromium Browsers (Chrome, Edge, Brave, Vivaldi)

1. Open your browser extensions page.
2. Enable Developer mode.
3. Click Load unpacked.
4. Select the project folder qbt-bulk-trackers-manager.
5. Open qBittorrent WebUI.
6. Go to Tools > Trackers Toolbox.

### Gecko Browsers (Firefox)

Development and temporary install:

1. Open about:debugging.
2. Click This Firefox.
3. Click Load Temporary Add-on.
4. Select manifest.json from this project.
5. Open qBittorrent WebUI.
6. Go to Tools > Trackers Toolbox.

Permanent installation note:

- For a persistent Firefox installation, package and sign the extension according to Mozilla Add-on policies.

## Usage Workflow

1. Open Tools > Trackers Toolbox in qBittorrent WebUI.
2. Click Refresh catalog.
3. Select an operation.
4. Apply optional filters.
5. Fill tracker fields when required.
6. Click Build preview and inspect impacted torrents.
7. Keep Preview mode enabled to simulate, or disable it to run changes.
8. Click Execute current operation.

## Batch Progress Indicators

The Actions tab includes a dedicated Batch progress card with two channels:

- Preview: shows how analysis batches progress while preparing impact data.
- Execution: shows write batches progress during add, remove, replace, or deduplicate runs.

For each channel, the UI displays:

- Batch counter in the format done/total.
- Visual progress bar.
- Current phase, processed items, and elapsed time.
- Last processed batch summary.

Each execution batch is also logged in the Logs tab with global and local batch indexes for easier diagnosis.

Live filter updates are also reflected in this panel. When required tracker fields are missing, preview switches to a pending-input state instead of failing hard.

## Operation Inputs

- Add: requires New trackers.
- Remove: requires Old trackers.
- Replace: requires Old trackers and New trackers.
- Deduplicate: no tracker input required.

Validation behavior:

- Build preview is tolerant: it updates targeted scope live and reports pending required inputs when fields are incomplete.
- Execute operation is strict: it aborts with a clear error if required fields are missing.

Supported tracker URL schemes:

- http://
- https://
- udp://
- ws://
- wss://

## Debugging and Logs

- Use the Logs tab for live operation traces.
- Export logs to a text file for issue analysis.
- Keep Preview mode enabled when validating filters at scale.
- Use batch progress details to pinpoint long or failing phases.

## Security Notes

- Do not disable Preview mode on unknown filters without checking impact first.
- Avoid sharing private tracker URLs in exported logs.
- Keep qBittorrent WebUI behind trusted local or protected network access.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution workflow and quality rules.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
