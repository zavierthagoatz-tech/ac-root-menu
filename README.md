# AC Root Menu — merged into fridaimgui-1.ts

`fridaimgui-1.ts` is the single Frida script: the imgui menu framework
(Crimson theme, tabs, wrist/floating anchoring, plugins) plus the Animal
Company mod suite from `ac.ts`, rewritten on top of it. `ac.ts` is left as
the reference for game class and method names — and now carries the same
overhaul in its own N5O menu: new Spawning, Bots, ESP, WAV Soundboard,
Fly & Cam and RPC Extra categories (buttons in the main menu), the fixed
spawn engine with random/fixed hue/sat/scale on every spawn, the chat
command hook (`.spawn`, `.bot`, `.scale`, `.rand`, `.esp`, `.sound`, ...),
the invisible-rig fix and the full RPC guard / lag gun / crash gun.
`get_IsMine` → `getIsMine` is fixed throughout `ac.ts`.

Opening the N5O menu in `ac.ts`: hold either secondary button (B/Y), or
latch it open — double-tap secondary, hold both primary buttons for 0.35s,
raise your left hand to your face (no buttons at all), or toggle
"Menu Latch On/Off" on the main page. `acMenu()` in the REPL toggles the
latch too. If XR `InputDevices` comes back dead, input falls back to
`OVRInput` so the menu and buttons keep working.

Bots in `ac.ts` are networked Fusion players (visible to you and the room),
posed from your rig on spawn and every 0.15 s, moved through the game's
`RPC_Teleport`, and given a voice: their own Photon Voice recorder plays
the selected `.wav` (or a generated tone when the folder is empty). Chat
messages from you are answered by the bot — every message gets a reply
(questions, greetings, commands), spoken with a synthesized bot voice and
written back into chat when the chat sender can be captured (HUD toast
otherwise); commands like "can you spawn this item", "spawn a bot", "bot
come here", "go do something", "bot wave", "make it jump" run the action
and the bot answers "On it." Awake bots have their own mind: when idle they
wander around (walking a step at a time, not teleporting), wave, jump,
spin or talk on their own (Bot Mind toggle); "go do something" sends them
off to do exactly that. Soundboard has a local monitor, "Play Locally" and
"Test Voice Tone" buttons so the decode and the voice pipe can be checked;
the old `createSolidPlatform` stub and the dead "Block RPCs" button are
fixed (the guard now arms every `RPC_*` method).

Checked against the bundled `frida-il2cpp-bridge (13).js` and fixed the
API misuse it showed: method objects from `.overloads()` / `Class.methods`
are unbound, so the XR thumbstick read (`vec2Method.invoke.call(...)`, which
always threw) now binds the device first (joystick fly / free cam axes work
again); null delegate params were `Il2Cpp.reference(...)` (pointer-to-slot)
and are now real null pointers (`ptr(0)`), and the spawn/mob delegates are
built with `Il2Cpp.delegate(...)`; `NULL2` is a null pointer instead of a
slot; `mscorlib` lookups go through `Il2Cpp.corlib`; audio clips and file
reads use `Il2Cpp.corlib.class("System.Single" / "System.IO.File")`.

## Tabs

Home, Spawn, Mobs, Bots, Guns, RPC, Move, Player, Visual, Looks, Sound,
More, All, Info + Settings and Plugins.

- **Spawn** — item picker + combo, count, spawn at hand / feet / N in front,
  world prefab picker and spawn, mob picker and spawn, spreads
  (ring / line / sphere / grid / rain for items, prefab ring, mob ring) and
  the spawn / prefab / mob guns. Spreads queue jobs; the tick drains 4 per
  frame, so large rings actually land instead of being dropped.
- **Spawning engine** — `spawnItem` resolves the prefab across every name
  spelling the game accepts, tries the typed `SpawnItem` overload (returns
  the object), the 4-arg fallbacks and the `SpawnItemAsync` string overload.
  Prefab and mob prefab lookups are cached. Mobs use `MobID` + `SpawnMob`
  with a `NetworkObjectSpawnDelegate` plus `MobSpawnValidator` bypass and
  `AddAllowMob`, falling back to the Fusion prefab table via
  `MobDataUtility.GetMobPrefabName`.
- **Look on every spawn** — fixed or random hue / saturation / scale
  (`LOOK`) is rolled per spawn and applied to items (GBO), world prefabs and
  mobs (transform scale fallback). Prefab and mob spawns honour it too.
- **Mobs** — MobID picker, spawn at hand, `Force spawned mobs stay`.
- **Bots** — real networked NetPlayers spawned through Fusion's 6-arg
  `Spawn` with the runner's player prefab, so the room sees them as players.
  They copy your rig pose (`rigData`, `playerVolume`, head / hands), and can
  follow, orbit, freeze, teleport, rename, scale, and spawn items.
- **Commands** — in-menu virtual keyboard and game chat with a `.` / `!` /
  `/` prefix (chat senders are hooked when a chat class matches):
  `spawn <item> [xN] [scale S]`, `scale/hue/sat <n>`, `rand on/off`,
  `bot add|clear|follow|orbit|freeze|idle|tp|scale <n>|say <name>|item <item>|list`,
  `fly on/off`, `stick on/off`, `esp on/off`, `invisible on/off`,
  `sound <clip>`, `stop`, `speed <n>`, `noclip`, `help`.
- **Guns** — kill, fling, void, tp-to-me, grab, jelly, stinky, poor, rich,
  colour, lag, crash + whitespace-proof target whitelist.
- **RPC** — RPC guard hooks every `RPC_*` method on `NetPlayer` and blocks
  by rule (teleport, buff/scale/stun, colour, jelly, knockback, hit,
  money, name, item). Outgoing RPC mods: TP all to me, give all nuts,
  jelly all, stun all, void all, plus the lag gun and crash gun (rate
  limited, no single press can flood the room).
- **Move** — Fly (hold right primary), Joystick fly (left stick, triggers
  up/down, stays on until unticked), Hover (never falls when you let go;
  right secondary drops you), Free cam (detached camera, right stick look,
  snap back), Invisible rig (renderers off; rig and camera are never
  moved), noclip, platforms, size changer, checkpoint.
- **Player** — invincible, ammo / cooldown / laser hooks, sell value, stash
  and backpack dupe, unlock all, money, wallet read, head size, jelly,
  name presets.
- **Visual** — ESP + name tags through walls (names, distance, box
  brackets, whitelist filter, refresh Hz cap, max distance), fullbright,
  item / player tracers, local button sounds and notifications.
- **Looks** — random or fixed hue / saturation / scale applied to every
  spawn (items, prefabs, mobs, bots, spreads), apply-to-room and reset.
- **Soundboard** — no dedicated folder needed: it scans **Download**
  (`/storage/emulated/0/Download`), Music, Documents and the app's files
  folder (plus the old `.../files/sounds` fallback) for `*.wav` and `*.mp3`.
  WAVs are decoded here (PCM 8/16/24/32, float32, extensible, any channels);
  MP3s go through `UnityWebRequestMultimedia.GetAudioClip(file://…, MPEG)`
  with `DownloadHandlerAudioClip.GetContent` (async, polled each frame) when
  that module exists in the build. Clips play through the local Photon Voice
  recorder so the room hears them, with loop, local monitor, a "Test Voice
  Tone" button, and automatic mic restore.
- **More (from ac.ts)** — raid / truss / nuke / orbital / egg-from-above /
  crazy sphere buttons, hand spam list (22 items), Iron Man (hollow purple),
  long arms, speed boost, weird rotation, noclip v2, stinky / kill guns,
  fling near machines, item in stash, flaregun shots, ding, hand position,
  XrInput name, grab player, teleport all, nuts, mic echo, good mic,
  prefab shapes (cross / DNA / sphere) and scale, FPS caps (72 / 60 / 45),
  name changers (GRANNY / GRANOLA / TOMOHAWK), wallet dumps.
- **All (from ac.ts)** — one page with every remaining ac.ts mod: stick
  movement, trigger fly, trigger up + grip down, low / zero / high gravity,
  teleport gun, legit long arms (1.08), rig gun, grab rig, use item gun,
  get ID gun, ban / kick / ground / void / gay / blind / break game guns,
  jelly held item, held scale / hue / sat sliders, bypass adding to
  containers, grab anywhere in held item, rainbow all items, prefab orbit
  (1–8 copies), left / right hand launchers (RPG, spear, egg, shoe, dog,
  flare, grenade, explosive egg), give money 100M, set CC / Nuts 10M, set
  RP 4, dump wallet, unban all, stun all, no gravity all, give
  masterclient, dump IL2CPP, activate all robo-monkes, grind ores, explode
  / recover all machines.
- **Info** — what resolved, spawn counters, bot / ESP / guard state, chat
  hook, diagnostics to log.

## Performance

- XR feature-value out buffers are allocated once, not per button per frame.
- Player list cache (0.25 s), tracer / mob / orbit loops rate limited,
  ESP refresh capped, bots driven at 20 Hz, spawn queue capped at 4/frame.
- Look jobs are applied a frame or two after spawn and dropped if the
  object never appears; ESP labels are hidden, not destroyed, when out of
  range.

## Not verified in-game

There is no terminal in the app. `package.json`, `tsconfig.check.json` and
`.github/workflows/typecheck.yml` are there so a push runs `tsc --noEmit`.
Game-side names that are guessed with try/catch fallbacks (`_playerRigidBody`,
`get_attachedRigidbody`, `set_useGravity` / `get_constraints`, the chat
class match, `_cameraTransform`) should be checked against a fresh dump if a
toggle does nothing.

Not fully carried over from ac.ts: the 15 separate "Right Hand X | Left
Hand Y" launcher buttons (the All tab has one left / right launcher
selector instead), the whitelist launcher guns (WL RPG / Egg / Boomspear /
Flare / Bootzooka), the two VFX tester guns (BulletTraceTester,
HealthBurstVFX), the name-changer list's other presets, and a couple of
one-off room buttons. Ban Gun tries the game's ban call and falls back to
kicking; Stun All / No Gravity All send `RPC_ApplyBuff(1)`.
