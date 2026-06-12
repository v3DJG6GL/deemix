---
"deezer-sdk": patch
---

`GWAPIError` no longer overwrites its message with a fixed `"Track unavailable on Deezer"` string. The real error detail passed by the GW API call is now preserved (falling back to the old string only when no message is given), so failures are actually diagnosable instead of all looking like an unavailable track.
