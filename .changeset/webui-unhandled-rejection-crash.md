---
"deemix-webui": patch
---

Prevent the server from crashing on unhandled async errors. Route handlers are now wrapped so a rejected promise (e.g. a Deezer GW error from `/api/newReleases` or `/api/album-search`) is forwarded to a new Express error handler that returns a 500 instead of taking down the process. Winston is set to `exitOnError: false` so a caught unhandled rejection no longer exits the process. The download queue is also hardened: a failed download is logged and marked `failed` instead of rejecting the detached `startQueue` task and leaving `currentJob` set (which permanently stalled the queue). This fixes the intermittent "Connection refused" seen by API clients (e.g. the Lidarr indexer) when a feed item is unavailable on Deezer, as well as the stuck-queue crash loop.
