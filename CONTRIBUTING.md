# Contributing

Thanks for contributing to qbt-bulk-trackers-manager.

## Scope

This project is a browser extension that augments qBittorrent WebUI with a tracker management toolbox.

## Setup

1. Clone the repository.
2. Load the extension as unpacked in your browser.
3. Open qBittorrent WebUI and verify the Tools > Trackers Toolbox entry is present.

## Development Guidelines

- Keep code easy to debug.
- Prefer small functions and explicit error messages.
- Avoid hidden side effects.
- Keep UI behavior deterministic.
- Preserve compatibility with qBittorrent API variants where possible.

## Pull Request Checklist

- Describe the functional change clearly.
- Include reproduction steps and expected behavior.
- Include manual test steps.
- Confirm Preview mode still prevents write actions.
- Confirm Logs tab still records meaningful diagnostics.
- Confirm no regression on add, remove, replace, deduplicate operations.

## Commit Style

- Use concise and descriptive commit messages.
- Keep unrelated changes in separate commits.

## Reporting Issues

When opening an issue, include:

- Browser and version.
- qBittorrent version.
- Steps to reproduce.
- Expected result.
- Actual result.
- Sanitized log export from the Logs tab if relevant.

## Security

Do not include private tracker URLs, credentials, or sensitive local data in issues or pull requests.
