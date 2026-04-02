# Claude Limits Status

A Chrome browser extension that shows whether you are currently inside Claude's reduced token limits window.

**Mon–Fri 13:00–19:00 UTC** = reduced limits (red X)
**All other times** = full limits available (green checkmark)

## Installation

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode** (toggle in the top right)
4. Click **Load unpacked** and select the folder containing this repository
5. The icon will appear in your toolbar

Pin it for easy visibility: click the puzzle piece icon in the toolbar → pin **Claude Limits Status**.

## How it works

The extension checks the current UTC time every minute using Chrome's alarm API. No network requests are made — it is entirely time-based logic running locally.

## Reduced limits window

Claude's API enforces reduced token availability during peak hours:

- **Days:** Monday – Friday
- **Time:** 13:00 – 19:00 UTC

Outside this window, full token limits apply.

## License

MIT
