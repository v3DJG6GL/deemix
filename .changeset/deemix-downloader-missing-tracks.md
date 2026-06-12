---
"deemix": patch
---

Guard the downloader against a collection with no tracks. A malformed or empty `collection` previously threw `Cannot read properties of undefined (reading 'tracks')` in `Downloader.start`, which crashed the process and stalled the download queue. The track list is now accessed defensively so the download finishes gracefully instead.
