---
"deemix-webui": patch
---

Make the `/api/newReleases` feed resilient to individual channels failing. An empty or unavailable Deezer channel (e.g. `channels/house` returning `Page "..." without content`) previously rejected the whole `Promise.all` and made the endpoint return a 500 — which broke the Lidarr indexer test. Each channel is now fetched independently and skipped (with a warning) on error, so the feed returns the releases from the channels that did succeed. Also guards against the music section being absent in the explore page.
