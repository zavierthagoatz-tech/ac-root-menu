# AC Root Menu — merged into fridaimgui-1.ts

`fridaimgui-1.ts` is the single Frida script: the imgui menu framework
(Crimson theme, tabs, wrist/floating anchoring, plugins) plus the Animal
Company mod suite from `ac.ts`, rewritten on top of it. `ac.ts` is left
untouched as the reference for game class and method names.

## Tabs

Home, Spawn, Mobs, Bots, Guns, RPC, Move, Player, Visual, Looks, Sound,
Info + Settings and Plugins.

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
- **Soundboard** — files from
  `/sdcard/Android/data/woosterGames.animalCompany/files/sounds`, lists
  `*.wav`, decodes RIFF/WAVE (PCM 8/16/24/32, float32, extensible, any
  channel count) to an `AudioClip` via `AudioClip.Create` + `SetData`, and
  pushes it through the local Photon Voice recorder so the room hears it.
  Loop, local monitor, and automatic mic restore are included.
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
