# AC Root Menu — ac.ts

`ac.ts` is the Frida script with the N5O menu and every new mod — it is the only
script in the repo (`fridaimgui-1.ts` was removed).

The N5O menu in `ac.ts` carries the new categories in the main menu: Spawning,
Bots, ESP, WAV Soundboard, Fly & Cam and RPC Extra, plus "Menu Latch On/Off" and
"Spawn Bot" on the main page. The spawn engine, random/fixed hue/sat/scale on
every spawn, the chat command hook (`.spawn`, `.bot`, `.scale`, `.rand`, `.esp`,
`.sound`, ...), the invisible-rig fix and the full RPC guard / lag gun / crash
gun are all here.

Opening the menu: hold either secondary button (B/Y), or latch it open —
double-tap secondary, hold both primary buttons for 0.35s, raise your left hand
to your face (no buttons at all), "Menu Latch On/Off" on the main page, or
`acMenu()` in the REPL. If XR `InputDevices` reads dead, input falls back to
`OVRInput` so the menu and buttons keep working.

Bots are networked Fusion players (visible to you and the room), spawned from
the main "Spawn Bot" button or the Bots tab, placed on the ground 1.8 m in front
of you (never on top of the player), spawned with **no input authority** so the
game never mistakes the bot for you, posed from your rig on spawn and every
0.15 s, moved through the game's `RPC_Teleport` (throttled), and given a voice:
their own Photon Voice recorder plays the selected `.wav` (or a generated tone
when none is found). The bot prefab is resolved from the local/remote players'
`NetworkObject` prefab first (`get_Prefab`), then a scored `NetworkedPlayer`
prefab-table match; the look (equipped animal + cosmetics) is copied from your
own `NetPlayer` in Fusion's `OnBeforeSpawned` and again after spawn, the game's
own rig/cosmetic methods are called on the bot, and its renderers are forced
on — "Bot Status" shows the prefab name, the bot's child/renderer counts, the
clone's renderer count and whether the mic is live, "Bot Look Refresh"
re-applies it. Because the game gives a non-player NetPlayer no animal body, a
real player's visible model (a remote player's if someone else is in the room,
otherwise your own) is copied onto the bot as a stand-in: it is parented to the
bot, posed with it, has its scripts/colliders removed and is only visible on
your screen until the networked avatar shows up. The bot's own player components cannot steal the
`GorillaLocomotion` / `PlayerController` singletons from the local player (the
previous value is restored, which is what used to lift the player up), its
colliders are off for the first 1.2 s and any spawn velocity is cleared.
The bot also hears your real microphone: Photon Voice's Recorder
`IsCurrentlyTransmitting` / level meter is watched while "Bot Hears Mic
(voice)" is ticked — when you finish talking the bot turns to you, answers out
loud (its own voice reply) and waves or nods.
One press of "Spawn Bot" spawns one bot: the rebuilt menu cannot fire the same
button again until the hand leaves the button (the hand reference's collider is
a trigger, and every label cube's collider is destroyed, which is what made the
menu shove the player around). Chat
messages from you are answered by the bot — every message gets a reply
(questions, greetings, commands), spoken with a synthesized bot voice and
written back into chat when the chat sender can be captured (HUD toast
otherwise); the chat hook looks at every chat/message class in the assembly and
picks the message parameter (not the sender name). Commands like "can you spawn this item", "spawn a bot", "bot come
here", "go do something", "bot wave", "make it jump" run the action and the bot
answers "On it." Idle bots have their own mind (Bot Mind toggle): after a short
greet delay they wander a step at a time, wave, jump, spin or talk on their own;
"Bot Go Do Something" sends them off immediately. The bot joins a new lobby only
when you arm "Bot Join Lobby" (or say "bot join").

The soundboard needs no dedicated folder: it scans **Download**
(`/storage/emulated/0/Download` and `/sdcard/Download`), Music, Documents and
the app's files folder (plus the old `.../files/sounds` fallback) for `*.wav`
and `*.mp3`. WAVs are decoded in the script (PCM 8/16/24/32, float32,
WAVE_FORMAT_EXTENSIBLE, up to 8 channels); MP3s go through
`UnityWebRequestMultimedia.GetAudioClip(file://…, MPEG)` with
`DownloadHandlerAudioClip.GetContent` (async, polled each frame) — the game
stripped `DownloadHandlerAudioClip`, so a build without it reports
"stripped" and WAV is the way. Clips play through the local Photon Voice
recorder so the room hears them, with loop, local monitor (toggle really stops
the monitor), a "Test Voice Tone" button and automatic mic restore.

Checked against the bundled `frida-il2cpp-bridge (13).js` and fixed the API
misuse it showed: method objects from `.overloads()` / `Class.methods` are
unbound, so every invoke binds its object or passes the raw handle (XR
thumbstick, RPC guard, chat hook, anti-RPC hooks); null delegate/arg params are
real null pointers (`ptr(0)`), not `Il2Cpp.reference(...)` pointer-to-slot;
spawn/mob delegates are built with `Il2Cpp.delegate(...)`, and out buffers
(e.g. `RaycastHit`) are read as `Il2Cpp.ValueType`; `mscorlib` lookups go
through `Il2Cpp.corlib`; audio clips and file reads use
`Il2Cpp.corlib.class("System.Single" / "System.IO.File")`; enum static fields
are read through `value__` (OVRInput button / hand masks, so the fallback uses
the real flags instead of 0).

Also fixed from the same audit: `Rigidbody.linearVelocity` only exists in
Unity 6 — Fly / Trigger Fly / Up And Down / freeze / teleport mods now use a
`velocity` ↔ `linearVelocity` helper so they work on either build; the
`IsMine` member is probed (`getIsMine` / `get_IsMine` / `IsMine` field) and
cached so the guard, whitelist, ESP and clone mods do not depend on one
spelling; XR `TryGetFeatureValue` picks the `Boolean` overload for buttons
(not an arbitrary 2-arg overload that could overrun the 1-byte bool buffer);
`RPC_StartItemSelling` / `RPC_AddPlayerMoneyToAll` pick the right overload with
typed zero args; ESP tags are scaled with distance and sit above the player's
head; the invisible rig never hides another player's renderers; the nearest-GBO
look scan is throttled.

## Categories in ac.ts

Main (with the new tabs), Settings, Movement, Fun, Advantage, Rig, Misc,
Visual, OP, Items, Prefab, Beta, Whitelist, Hand spam, RPC Mods, Mob, Name,
Credits, Room, Raid, VFX + the new Spawning, Bots, ESP, WAV Soundboard,
Fly & Cam and RPC Extra.

- **Spawning** — spawn the selected item in hand, 10 items, ring 12, line 16,
  sphere 48, 4x4 above head, rain 24, spawn prefab at aim, prefab ring 8, spawn
  mob, mob ring 6, Random Hue/Sat/Scale on spawn, Clear Spawn Queue, Spawn
  Status. Queue drains 4 per frame, retries failed jobs, and every spawn rolls
  the look.
- **Bots** — Spawn Bot (greets "What can I do for you?"), Bot Status (room,
  runner, prefab name, look/renderer counts), Bot Look Refresh, Bot Join Lobby
  (only follows into a new lobby when ticked), Bot Add (grip), Bot Ring 8, Bot
  Line 10, Follow / Orbit / Freeze, TP To Me, Scale Up/Down, Bot Spawn Item,
  Bot Speak, Bot Voice Loop, Bot Mind (auto), Bot Go Do Something, Jump / Wave
  / Spin / Dance / Nod / Crouch, Bots Clear, rename, Commands info.
- **ESP** — ESP + Name Tags, Names (on), Distance (on), Box Brackets,
  Whitelist Only, Max Distance ± (20–500 m, default 200), Clear Labels.
  World-space canvas labels through walls, updated at 10 Hz, hidden (not
  destroyed) out of range, bots included.
- **WAV Soundboard** — Rescan (Download etc), Play Selected (grip), Next, Prev,
  Stop + Restore Mic, Loop, Play Locally, Test Voice Tone, Monitor Locally
  (on), Status.
- **Fly & Cam** — Fly (hover, no fall), Joystick Fly, No Hover (drop on
  release), Fly Speed ±, Free Cam (right stick look, triggers up/down,
  snap back on exit), Free Cam Speed ±, Free Cam Snap Back, Invisible Rig.
- **RPC Extra** — RPC Guard (all RPCs), RPC Guard Status, Lag Gun (grip +
  trigger, 0.35 s), Crash Gun (1.5 s), TP All To Me, Stun All, Jelly All,
  Void All.

## Chat commands

Say them in game chat (`.help`) or call `acCmd("...")`:
`spawn <item> [xN|N] [scale S]`, `scale|hue|sat <n>`, `rand on/off`,
`bot add|clear|follow|orbit|freeze|idle|tp|goto <player>|scale <n>|name <n>|
say <clip>|voice on/off|jump|wave|spin|dance|nod|crouch|item <item>|list|join`,
`go [here|me|do something]|wander|explore`, `fly [stick] on/off`, `stick`,
`esp`, `invisible`, `speed <n>`, `sound <clip>`, `stop`, `noclip`, `help`.
Other players' chat only triggers real commands, not random questions.
Commands from other players only run when the chat hook sees a send/chat
method; `set_*` setters (displayName / text) are skipped so renames don't fire
commands.

## Performance

- XR feature-value out buffers are allocated once, not per button per frame.
- Spawn queue 4/frame, bot driving 20 Hz, ESP 10 Hz, look queue bounded with
  the nearest-GBO scan throttled to 5/s, lobby watcher cheap (handle compare).

## Not verified in-game

There is no terminal in the app. `package.json`, `tsconfig.check.json` and
`.github/workflows/typecheck.yml` syntax-check `ac.ts` with `tsc --noEmit` for
every push.
Game-side names that are guessed with try/catch fallbacks (`_playerRigidBody`,
`_recorder`, the chat class match, `_cameraTransform`, `MobID` field names)
should be checked against a fresh dump if a toggle does nothing; the menu's
Spawn Status / WAV Status / RPC Guard Status buttons and the log show what
resolved.
