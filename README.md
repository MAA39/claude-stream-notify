# Claude Stream Notify

Chrome extension that shows Claude.ai's response generation status in the browser tab.

## What it does

| State | Tab indicator |
|-------|--------------|
| Idle | Normal Claude favicon + title |
| Generating | ⏳ title prefix + animated purple spinner favicon |
| Done | ✅ title prefix (reverts after 5 seconds) |

## Install

1. Clone or download this repo
2. Open `chrome://extensions/`
3. Enable **Developer mode** (top right)
4. Click **Load unpacked** → select this folder
5. **Enable** the `https://claude.ai/*` site access toggle
6. Reload your Claude.ai tab

## How it works

A content script watches for the appearance of the "Stop response" button (`aria-label` based detection) using a `MutationObserver`. When streaming starts, it replaces the favicon with a canvas-rendered animated spinner and adds a ⏳ prefix to the tab title.

## Detection strategy

Uses `aria-label` attributes (more stable than hashed CSS class names):

```
button[aria-label="応答を停止"]   // Japanese
button[aria-label="Stop response"] // English
```

## Files

```
claude-stream-notify/
├── manifest.json   # MV3 manifest
├── content.js      # DOM observer + favicon/title logic
└── icons/
    └── icon-128.png
```

## Limitations

- Claude.ai's DOM structure is not public and may change without notice
- The `aria-label` text may change with UI updates
- Favicon replacement may be overridden by Claude.ai's own favicon management on some pages

## License

MIT
