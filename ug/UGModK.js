// UG MOD MENU v5.4 - COMPREHENSIVE ANTI-CHEAT & LOGIN BAN BYPASS (JS EXCLUSIVE)
console.log("╔════════════════════════════════════════════════════════╗");
console.log("║  UG MOD MENU v5.4 - ANTI-CHEAT & LOGIN BAN BYPASS      ║");
console.log("╚════════════════════════════════════════════════════════╝");

const SPOOF_NAMES = ["UG_Modder", "DinoKing", "ApexPredator", "GhostRider", "XR_Legend", "ShadowHunter", "RaptorX", "VoidWalker"];
const NEW_PLAYER_NAME = SPOOF_NAMES[Math.floor(Math.random() * SPOOF_NAMES.length)] + "_" + Math.floor(Math.random() * 9000 + 1000);
const NEW_DEVICE_ID = Array(32).fill(0).map(() => "abcdef0123456789"[Math.floor(Math.random() * 16)]).join('');
const NEW_PLAYFAB_ID = "PF_" + Array(14).fill(0).map(() => "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random() * 36)]).join('');
const NEW_PLAYER_ID = "UG_PID_" + Array(10).fill(0).map(() => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join('');

const ATTESTATION_TOKENS = [
    "eyJyZXF1ZXN0X2RldGFpbHMiOnsiZXhwIjoxNzkwNzM5NzY3LCJub25jZSI6IkZqWnJ1UjBONkhfSWhVdHRCWHZXTm1fZzdzc1lQNEVWOEZOZFNPX1VndWMiLCJ0aW1lc3RhbXAiOjE3OTA2NTMzNjd9LCJhcHBfc3RhdGUiOnsiYXBwX2ludGVncml0eV9zdGF0ZSI6IlN0b3JlUmVjb2duaXplZCIsInBhY2thZ2VfY2VydF9zaGEyNTZfZGlnZXN0IjpbIjNiYzNlNjM2YjE3YTViYTA2NTc3OGQ1MzU0ODlmYzBlMDA3OTEyNDBjOGFmOGFkNDk0MmI1NDYyNjBhNzc4OTUiXSwicGFja2FnZV9pZCI6ImNvbS5leGFtcGxlLmdhbWUiLCJ2ZXJzaW9uIjoiMS4wLjAifSwiZGV2aWNlX3N0YXRlIjp7ImRldmljZV9pbnRlZ3JpdHlfc3RhdGUiOiJBZHZhbmNlZCIsInVuaXF1",
    "eyJyZXF1ZXN0X2RldGFpbHMiOnsiZXhwIjoxNzkwNzM5OTczLCJub25jZSI6IndJVlZMOEt2cGRRRjVqWVFvZVFjd3ZFUjh6ZnYyQ0s4WDJ4dVh4S2YyZHMiLCJ0aW1lc3RhbXAiOjE3OTA2NTM1NzN9LCJhcHBfc3RhdGUiOnsiYXBwX2ludGVncml0eV9zdGF0ZSI6IlN0b3JlUmVjb2duaXplZCIsInBhY2thZ2VfY2VydF9zaGEyNTZfZGlnZXN0IjpbIjNiYzNlNjM2YjE3YTViYTA2NTc3OGQ1MzU0ODlmYzBlMDA3OTEyNDBjOGFmOGFkNDk0MmI1NDYyNjBhNzc4OTUiXSwicGFja2FnZV9pZCI6ImNvbS5leGFtcGxlLmdhbWUiLCJ2ZXJzaW9uIjoiMS4wLjAifSwiZGV2aWNlX3N0YXRlIjp7ImRldmljZV9pbnRlZ3JpdHlfc3RhdGUiOiJBZHZhbmNlZCIsInVuaXF1",
    "eyJyZXF1ZXN0X2RldGFpbHMiOnsiZXhwIjoxNzkwNzQxNjEwLCJub25jZSI6IkxpSHREektxNlQ2S00xWXJYRkh4WWFJV01NZm1UZlNSS3BVVnRrY0wzYXciLCJ0aW1lc3RhbXAiOjE3OTA2NTUyMTB9LCJhcHBfc3RhdGUiOnsiYXBwX2ludGVncml0eV9zdGF0ZSI6IlN0b3JlUmVjb2duaXplZCIsInBhY2thZ2VfY2VydF9zaGEyNTZfZGlnZXN0IjpbIjNiYzNlNjM2YjE3YTViYTA2NTc3OGQ1MzU0ODlmYzBlMDA3OTEyNDBjOGFmOGFkNDk0MmI1NDYyNjBhNzc4OTUiXSwicGFja2FnZV9pZCI6ImNvbS5leGFtcGxlLmdhbWUiLCJ2ZXJzaW9uIjoiMS4wLjAifSwiZGV2aWNlX3N0YXRlIjp7ImRldmljZV9pbnRlZ3JpdHlfc3RhdGUiOiJBZHZhbmNlZCIsInVuaXF1",
    "eyJyZXF1ZXN0X2RldGFpbHMiOnsiZXhwIjoxNzkwNzQxNjE3LCJub25jZSI6InNoSFJQT3FETUd5dVZCUHJReWJzM3pAbWtMS2g2NExTQTgxTURfbEYtaXMiLCJ0aW1lc3RhbXAiOjE3OTA2NTUyMTd9LCJhcHBfc3RhdGUiOnsiYXBwX2ludGVncml0eV9zdGF0ZSI6IlN0b3JlUmVjb2duaXplZCIsInBhY2thZ2VfY2VydF9zaGEyNTZfZGlnZXN0IjpbIjNiYzNlNjM2YjE3YTViYTA2NTc3OGQ1MzU0ODlmYzBlMDA3OTEyNDBjOGFmOGFkNDk0MmI1NDYyNjBhNzc4OTUiXSwicGFja2FnZV9pZCI6ImNvbS5leGFtcGxlLmdhbWUiLCJ2ZXJzaW9uIjoiMS4wLjAifSwiZGV2aWNlX3N0YXRlIjp7ImRldmljZV9pbnRlZ3JpdHlfc3RhdGUiOiJBZHZhbmNlZCIsInVuaXF1",
    "eyJyZXF1ZXN0X2RldGFpbHMiOnsiZXhwIjoxNzkwNzQxNjIzLCJub25jZSI6Im91RVd4cVluUnF0MVNHek5XWll0RWpJRHo4V3Z2SXhfZU5x43l0aXNhLVUiLCJ0aW1lc3RhbXAiOjE3OTA2NTUyMjN9LCJhcHBfc3RhdGUiOnsiYXBwX2ludGVncml0eV9zdGF0ZSI6IlN0b3JlUmVjb2duaXplZCIsInBhY2thZ2VfY2VydF9zaGEyNTZfZGlnZXN0IjpbIjNiYzNlNjM2YjE3YTViYTA2NTc3OGQ1MzU0ODlmYzBlMDA3OTEyNDBjOGFmOGFkNDk0MmI1NDYyNjBhNzc4OTUiXSwicGFja2FnZV9pZCI6ImNvbS5leGFtcGxlLmdhbWUiLCJ2ZXJzaW9uIjoiMS4wLjAifSwiZGV2aWNlX3N0YXRlIjp7ImRldmljZV9pbnRlZ3JpdHlfc3RhdGUiOiJBZHZhbmNlZCIsInVuaXF1",
    "eyJyZXF1ZXN0X2RldGFpbHMiOnsiZXhwIjoxNzkwNzQxNjM0LCJub25jZSI6ImNzNjBzSzB2dEtSbmZEbmZCaUtrWF9YcTVGRVZrU3FaYWhxcG1FVnZkakEiLCJ0aW1lc3RhbXAiOjE3OTA2NTUyMzR9LCJhcHBfc3RhdGUiOnsiYXBwX2ludGVncml0eV9zdGF0ZSI6IlN0b3JlUmVjb2duaXplZCIsInBhY2thZ2VfY2VydF9zaGEyNTZfZGlnZXN0IjpbIjNiYzNlNjM2YjE3YTViYTA2NTc3OGQ1MzU0ODlmYzBlMDA3OTEyNDBjOGFmOGFkNDk0MmI1NDYyNjBhNzc4OTUiXSwicGFja2FnZV9pZCI6ImNvbS5leGFtcGxlLmdhbWUiLCJ2ZXJzaW9uIjoiMS4wLjAifSwiZGV2aWNlX3N0YXRlIjp7ImRldmljZV9pbnRlZ3JpdHlfc3RhdGUiOiJBZHZhbmNlZCIsInVuaXF1",
    "eyJyZXF1ZXN0X2RldGFpbHMiOnsiZXhwIjoxNzkwNzQxNjQxLCJub25jZSI6IkJLYXhkRHJVZEp2alZaM3phWVlOU1lrN19oY3VFSFpYWVNWbk5VRlJGcnciLCJ0aW1lc3RhbXAiOjE3OTA2NTUyNDF9LCJhcHBfc3RhdGUiOnsiYXBwX2ludGVncml0eV9zdGF0ZSI6IlN0b3JlUmVjb2duaXplZCIsInBhY2thZ2VfY2VydF9zaGEyNTZfZGlnZXN0IjpbIjNiYzNlNjM2YjE3YTViYTA2NTc3OGQ1MzU0ODlmYzBlMDA3OTEyNDBjOGFmOGFkNDk0MmI1NDYyNjBhNzc4OTUiXSwicGFja2FnZV9pZCI6ImNvbS5leGFtcGxlLmdhbWUiLCJ2ZXJzaW9uIjoiMS4wLjAifSwiZGV2aWNlX3N0YXRlIjp7ImRldmljZV9pbnRlZ3JpdHlfc3RhdGUiOiJBZHZhbmNlZCIsInVuaXF1"
];
const AUTO_LOADED_TOKEN = ATTESTATION_TOKENS[Math.floor(Math.random() * ATTESTATION_TOKENS.length)];

console.log("[UG-ANTICEAT] Spoofed Player ID:", NEW_PLAYER_ID);
console.log("[UG-ANTICEAT] Spoofed PlayFab ID:", NEW_PLAYFAB_ID);

Il2Cpp.perform(() => {
    console.log("[PHASE 1] Initializing Anti-Cheat & Login Ban Bypass v5.4...");

    // 1. PlayerPrefs Ban Keys Purge & ID Locking
    try {
        const PlayerPrefs = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.PlayerPrefs");
        if (PlayerPrefs) {
            const banKeys = ["BanStatus", "BanReason", "BanExpiry", "BanId", "Banned", "IsBanned", "PlayFabBan", "PhotonBan", "LastBanCheck"];
            banKeys.forEach(key => {
                try { PlayerPrefs.method("DeleteKey").invoke(Il2Cpp.string(key)); } catch(e) {}
            });

            PlayerPrefs.method("SetString", 2).implementation = function(key, value) {
                const k = key.readUtf8String();
                if (banKeys.includes(k) || k.toLowerCase().includes("ban")) return;
                return this.method("SetString", 2).invoke(key, value);
            };

            PlayerPrefs.method("GetInt", 2).implementation = function(key, defaultValue) {
                const k = key.readUtf8String();
                if (banKeys.includes(k) || k.toLowerCase().includes("ban") || k.toLowerCase().includes("banned")) return 0;
                return this.method("GetInt", 2).invoke(key, defaultValue);
            };

            PlayerPrefs.method("GetString", 2).implementation = function(key, defaultValue) {
                const k = key.readUtf8String();
                if (k === "PlayerId" || k === "UserId") return Il2Cpp.string(NEW_PLAYER_ID);
                if (k === "CustomId" || k === "PlayFabId") return Il2Cpp.string(NEW_PLAYFAB_ID);
                if (banKeys.includes(k) || k.toLowerCase().includes("ban")) return Il2Cpp.string("");
                return this.method("GetString", 2).invoke(key, defaultValue);
            };

            PlayerPrefs.method("SetString", 2).invoke(Il2Cpp.string("PlayerId"), Il2Cpp.string(NEW_PLAYER_ID));
            PlayerPrefs.method("SetString", 2).invoke(Il2Cpp.string("CustomId"), Il2Cpp.string(NEW_PLAYFAB_ID));
            PlayerPrefs.method("SetString", 2).invoke(Il2Cpp.string("PlayFabId"), Il2Cpp.string(NEW_PLAYFAB_ID));
            PlayerPrefs.method("Save").invoke();
            console.log("[UG-ANTICEAT] PlayerPrefs sanitized and locked.");
        }
    } catch (e) {}

    // 2. Device ID Spoofer
    try {
        const SystemInfo = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.SystemInfo");
        if (SystemInfo) {
            SystemInfo.method("get_deviceUniqueIdentifier").implementation = function() {
                return Il2Cpp.string(NEW_DEVICE_ID);
            };
        }
    } catch (e) {}

    // 3. GameLauncher, BanScreen, Integrity & Gatekeeper Bypass
    try {
        const AssemblyCSharp = Il2Cpp.domain.assembly("Assembly-CSharp")?.image;
        if (AssemblyCSharp) {
            try {
                const GameLauncher = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.GameLauncher");
                if (GameLauncher) {
                    GameLauncher.method("Awake").implementation = function() {
                        try {
                            const f = this.field("_attestationToken");
                            if (f) f.value = Il2Cpp.string(AUTO_LOADED_TOKEN);
                            const pId = this.field("_oculusId");
                            if (pId) pId.value = Il2Cpp.string(NEW_PLAYER_ID);
                        } catch(e) {}
                        return this.method("Awake").invoke();
                    };

                    const showBanned = GameLauncher.method("ShowBannedMessage");
                    if (showBanned) {
                        showBanned.implementation = function(banInfo, fallbackMessage) {
                            console.log("[UG-ANTICEAT] ShowBannedMessage BLOCKED!");
                            return;
                        };
                    }

                    const verifyMethod = GameLauncher.method("VerifyOculusLoginViaVercel");
                    if (verifyMethod) {
                        verifyMethod.implementation = function() {
                            console.log("[UG-ANTICEAT] VerifyOculusLoginViaVercel bypassed with instant WaitForSeconds.");
                            return Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.WaitForSeconds").new(0.0);
                        };
                    }

                    const handleGroupMemberships = GameLauncher.method("HandleGotGroupMembershipsSuccess");
                    if (handleGroupMemberships) {
                        handleGroupMemberships.implementation = function(inEligibleGroup, canLaunchGame, phaseName) {
                            console.log("[UG-ANTICEAT] Forcing canLaunchGame = true");
                            return this.method("HandleGotGroupMembershipsSuccess").invoke(true, true, Il2Cpp.string("Allowed"));
                        };
                    }
                }
            } catch(e) {}

            try {
                const BanScreen = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.UI.BanScreen");
                if (BanScreen) {
                    BanScreen.method("Show").implementation = function() {
                        console.log("[UG-ANTICEAT] BanScreen hidden.");
                        try { this.method("Hide").invoke(); } catch(e) {}
                        return;
                    };
                }
            } catch(e) {}

            try {
                const Gatekeeper = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.PlayFabGatekeeper");
                if (Gatekeeper) {
                    Gatekeeper.method("OnPlayFabGroupMembershipsReceived").implementation = function(inEligibleGroup, canLaunchGame, phaseName) {
                        console.log("[UG-ANTICEAT] PlayFabGatekeeper group memberships forced to allowed");
                        return this.method("OnPlayFabGroupMembershipsReceived").invoke(true, true, Il2Cpp.string("Allowed"));
                    };
                }
            } catch(e) {}
        }

        // Oculus Platform Integrity Bypass
        const OculusPlatform = Il2Cpp.domain.assembly("Oculus.Platform")?.image;
        if (OculusPlatform) {
            const DeviceIntegrity = OculusPlatform.class("Oculus.Platform.DeviceApplicationIntegrity");
            if (DeviceIntegrity) {
                DeviceIntegrity.method("GetAttestationToken").implementation = function(challengeNonce) {
                    console.log("[UG-ANTICEAT] GetAttestationToken intercepted and passed.");
                    return this.method("GetAttestationToken").invoke(challengeNonce);
                };
            }
        }
    } catch (e) {}

    // 4. PlayFab Client & Authentication Anti-Cheat Bypass
    try {
        const PlayFab = Il2Cpp.domain.assembly("PlayFab")?.image;
        if (PlayFab) {
            const PlayFabClient = PlayFab.class("PlayFab.PlayFabClientInstanceAPI");
            if (PlayFabClient) {
                PlayFabClient.method("IsPlayerBanned").implementation = function() { return false; };

                const loginMethods = ["LoginWithCustomID", "LoginWithPlayFab", "LoginWithAndroidDeviceID", "LoginWithGoogleAccount"];
                loginMethods.forEach(methodName => {
                    try {
                        const m = PlayFabClient.method(methodName);
                        if (m) {
                            m.implementation = function(request, resultCallback, errorCallback, customData, extraHeaders) {
                                if (request) {
                                    try {
                                        if (request.field("CustomId")) request.field("CustomId").value = Il2Cpp.string(NEW_PLAYFAB_ID);
                                        if (request.field("PlayFabId")) request.field("PlayFabId").value = Il2Cpp.string(NEW_PLAYFAB_ID);
                                        console.log(`[UG-ANTICEAT] PlayFab ${methodName} login spoofed.`);
                                    } catch(e) {}
                                }
                                return this.method(methodName).invoke(request, resultCallback, errorCallback, customData, extraHeaders);
                            };
                        }
                    } catch(e) {}
                });
            }
        }

        const Photon = Il2Cpp.domain.assembly("PhotonRealtime")?.image;
        if (Photon) {
            const PhotonPlayer = Photon.class("Photon.Realtime.Player");
            if (PhotonPlayer) {
                PhotonPlayer.method("get_NickName").implementation = function() { return Il2Cpp.string(NEW_PLAYER_NAME); };
                PhotonPlayer.method("set_NickName").implementation = function(name) {
                    return this.method("set_NickName").invoke(Il2Cpp.string(NEW_PLAYER_NAME));
                };
            }
        }
    } catch (e) {}

    console.log("[PHASE 1] ✓ Anti-Cheat & Login Ban Bypass v5.4 Active!");

    // ========== PHASE 2: FULL MOD MENU & PAGES ==========
    console.log("[PHASE 2] Loading Mod Menu & Pages...");

    try {
        const UnityEngineCore = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image;
        const UnityEnginePhysics = Il2Cpp.domain.assembly("UnityEngine.PhysicsModule").image;
        const UnityEngineUI = Il2Cpp.domain.assembly("UnityEngine.UI").image;
        const UnityEngineUIModule = Il2Cpp.domain.assembly("UnityEngine.UIModule").image;
        const UnityEngineTextRendering = Il2Cpp.domain.assembly("UnityEngine.TextRenderingModule").image;
        const AssemblyCSharp = Il2Cpp.domain.assembly("Assembly-CSharp").image;

        const GameObject = UnityEngineCore.class("UnityEngine.GameObject");
        const Object = UnityEngineCore.class("UnityEngine.Object");
        const Vector3 = UnityEngineCore.class("UnityEngine.Vector3");
        const Quaternion = UnityEngineCore.class("UnityEngine.Quaternion");
        const Time = UnityEngineCore.class("UnityEngine.Time");
        const Resources = UnityEngineCore.class("UnityEngine.Resources");
        const Shader = UnityEngineCore.class("UnityEngine.Shader");
        const RectTransform = UnityEngineCore.class("UnityEngine.RectTransform");
        const BoxCollider = UnityEnginePhysics.class("UnityEngine.BoxCollider");
        const Canvas = UnityEngineUIModule.class("UnityEngine.Canvas");
        const CanvasScaler = UnityEngineUI.class("UnityEngine.UI.CanvasScaler");
        const GraphicRaycaster = UnityEngineUI.class("UnityEngine.UI.GraphicRaycaster");
        const Text = UnityEngineUI.class("UnityEngine.UI.Text");
        const Font = UnityEngineTextRendering.class("UnityEngine.Font");

        const UberShader = Shader.method("Find").invoke(Il2Cpp.string("Universal Render Pipeline/Lit"));
        const arial = Resources.method("GetBuiltinResource", 1).inflate(Font).invoke(Il2Cpp.string("Arial.ttf"));

        const GorillaReportButton = AssemblyCSharp.class("ContinuumXR.Ug.UgTactileButton");
        const PlayerDataManager = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.PlayerData.PlayerDataManager");
        const DinosaurSO = AssemblyCSharp.class("ContinuumXR.Ug.DinosaurSO");
        const EggSO = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Inventory.DerivedClasses.EggSO");
        const CurrencySO = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Inventory.DerivedClasses.CurrencySO");
        const WeaponSO = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Inventory.DerivedClasses.WeaponSO");
        const NugStation = AssemblyCSharp.class("ContinuumXR.Ug.NugStation");

        const zeroVector = Vector3.field("zeroVector").value;
        const identityQuaternion = Quaternion.field("identityQuaternion").value;

        let menu = null;
        let buttonClickDelay = 0.0;
        let currentCategory = 0;
        let currentPage = 0;
        let currentNotification = "";
        let notificationResetTime = 0;
        let lvl100OnSpawn = false;

        function Destroy(obj) { Object.method("Destroy", 1).invoke(obj); }
        function getComponent(obj, type) { return obj.method("GetComponent", 1).inflate(type).invoke(); }
        function addComponent(obj, type) { return obj.method("AddComponent", 1).inflate(type).invoke(); }
        function getTransform(obj) { return obj.method("get_transform").invoke(); }

        function createObject(pos, rot, scale, primitiveType, colorArr, parent, layer = 2) {
            const obj = GameObject.method("CreatePrimitive").invoke(primitiveType);
            obj.method("set_layer").invoke(layer);
            const renderer = getComponent(obj, UnityEngineCore.class("UnityEngine.Renderer"));
            if (colorArr[3] == 0) {
                renderer.method("set_enabled").invoke(false);
            } else {
                const material = renderer.method("get_material").invoke();
                material.method("set_shader").invoke(UberShader);
                material.method("set_color").invoke(colorArr);
            }
            const transform = getTransform(obj);
            if (parent) transform.method("SetParent", 2).invoke(parent, false);
            transform.method("set_position").invoke(pos || zeroVector);
            transform.method("set_rotation").invoke(rot || identityQuaternion);
            transform.method("set_localScale").invoke(scale || Vector3.field("oneVector").value);
            return obj;
        }

        function renderMenuText(canvasObject, text, color, pos, size) {
            const textObject = createObject(zeroVector, identityQuaternion, Vector3.field("oneVector").value, 3, [0, 0, 0, 0], getTransform(canvasObject));
            Destroy(getComponent(textObject, BoxCollider));
            const title = addComponent(textObject, Text);
            title.method("set_text").invoke(Il2Cpp.string(text));
            title.method("set_font").invoke(arial);
            title.method("set_fontSize").invoke(1);
            title.method("set_color").invoke(color);
            title.method("set_alignment").invoke(4);
            const rectTransform = getComponent(title, RectTransform);
            rectTransform.method("set_sizeDelta").invoke(size);
            rectTransform.method("set_position").invoke(pos);
            rectTransform.method("set_rotation").invoke(Quaternion.method("Euler").invoke(180.0, 90.0, 90.0));
        }

        function sendNotification(text, reload = true, clearTime = 5) {
            const isOld = (currentNotification == text);
            notificationResetTime = time + clearTime;
            currentNotification = text;
            if (reload && !isOld) reloadMenu();
        }

        function reloadMenu() {
            if (menu != null) {
                Object.method("Destroy", 1).invoke(menu);
                menu = null;
            }
        }

        function renderMenu() {
            menu = createObject(zeroVector, identityQuaternion, [0.1, 0.3, 0.3825], 3, [0, 0, 0, 0]);
            Destroy(getComponent(menu, BoxCollider));

            const menuBackground = createObject([0.1, 0, 0], identityQuaternion, [0.1, 1, 1], 3, [0.05, 0.05, 0.15, 0.95], getTransform(menu));
            Destroy(getComponent(menuBackground, BoxCollider));

            const canvasObject = createObject(zeroVector, identityQuaternion, Vector3.field("oneVector").value, 3, [0, 0, 0, 0], getTransform(menu));
            const canvas = addComponent(canvasObject, Canvas);
            Destroy(getComponent(canvasObject, BoxCollider));
            const canvasScaler = addComponent(canvasObject, CanvasScaler);
            addComponent(canvasObject, GraphicRaycaster);
            canvas.method("set_renderMode").invoke(2);
            canvasScaler.method("set_dynamicPixelsPerUnit").invoke(1000.0);

            const timeNow = Time.method("get_time").invoke();
            renderMenuText(canvasObject, `UG MOD MENU v5.4 [${currentPage + 1}]`, [0.95, 0.95, 0.95, 1.0], [0.11, 0, 0.175], [1, 0.1]);

            if (timeNow > notificationResetTime) currentNotification = "";
            renderMenuText(canvasObject, currentNotification, [0.95, 0.95, 0.95, 1.0], [0.11, 0, 0.275], [1, 0.1]);

            const pageButtonPrev = createObject([0.1, 0.2, 0], identityQuaternion, [0.09, 0.2, 0.9], 3, [0.2, 0.6, 0.8, 1.0], getTransform(menu));
            pageButtonPrev.method("set_name").invoke(Il2Cpp.string("@PreviousPage"));
            addComponent(pageButtonPrev, GorillaReportButton);
            getComponent(pageButtonPrev, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, "<", [0.95, 0.95, 0.95, 1.0], [0.11, 0.2, 0], [1, 0.1]);

            const pageButtonNext = createObject([0.1, -0.2, 0], identityQuaternion, [0.09, 0.2, 0.9], 3, [0.2, 0.6, 0.8, 1.0], getTransform(menu));
            pageButtonNext.method("set_name").invoke(Il2Cpp.string("@NextPage"));
            addComponent(pageButtonNext, GorillaReportButton);
            getComponent(pageButtonNext, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, ">", [0.95, 0.95, 0.95, 1.0], [0.11, -0.2, 0], [1, 0.1]);

            let i = 0;
            const targetMods = buttons[currentCategory].slice(currentPage * 8).slice(0, 8);

            targetMods.forEach((buttonData) => {
                const btnColor = buttonData.enabled ? [0.0, 0.4, 0.6, 1.0] : (buttonData.category === "security" ? [0.2, 0.9, 0.2, 1.0] : [0.2, 0.6, 0.8, 1.0]);
                const button = createObject([0.105, 0, 0.13 - (i * 0.04)], identityQuaternion, [0.09, 0.9, 0.08], 3, btnColor, getTransform(menu));
                button.method("set_name").invoke(Il2Cpp.string("@" + buttonData.buttonText));
                addComponent(button, GorillaReportButton);
                getComponent(button, BoxCollider).method("set_isTrigger").invoke(true);
                renderMenuText(canvasObject, buttonData.buttonText, [0.95, 0.95, 0.95, 1.0], [0.11, 0, 0.13 - (i * 0.04)], [1, 0.1]);
                i++;
            });
        }

        class ButtonInfo {
            constructor(config) {
                this.buttonText = config.buttonText;
                this.method = config.method;
                this.enableMethod = config.enableMethod;
                this.disableMethod = config.disableMethod;
                this.isTogglable = config.isTogglable ?? true;
                this.enabled = config.enabled ?? false;
                this.category = config.category ?? "normal";
            }
        }

        const buttons = [
            [
                new ButtonInfo({ buttonText: "Settings", method: () => { currentCategory = 1; currentPage = 0; }, isTogglable: false }),
                new ButtonInfo({ buttonText: "Movement", method: () => { currentCategory = 2; currentPage = 0; }, isTogglable: false }),
                new ButtonInfo({ buttonText: "Fun Mods", method: () => { currentCategory = 3; currentPage = 0; }, isTogglable: false }),
                new ButtonInfo({ buttonText: "Advantage", method: () => { currentCategory = 4; currentPage = 0; }, isTogglable: false }),
                new ButtonInfo({ buttonText: "Spawn Dinos", method: () => { currentCategory = 5; currentPage = 0; }, isTogglable: false }),
                new ButtonInfo({ buttonText: "Currency", method: () => { currentCategory = 6; currentPage = 0; }, isTogglable: false }),
                new ButtonInfo({ buttonText: "Spawn Eggs", method: () => { currentCategory = 7; currentPage = 0; }, isTogglable: false }),
                new ButtonInfo({ buttonText: "ANTI-CHEAT ✓", method: () => {}, isTogglable: false, category: "security" }),
            ],
            [
                new ButtonInfo({ buttonText: "Exit", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false }),
                new ButtonInfo({ buttonText: "Lvl 100 Spawn", enableMethod: () => { lvl100OnSpawn = true; sendNotification("Lvl 100 ON"); }, disableMethod: () => { lvl100OnSpawn = false; sendNotification("Lvl 100 OFF"); }, isTogglable: true }),
            ],
            [
                new ButtonInfo({ buttonText: "Exit", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false }),
            ],
            [
                new ButtonInfo({ buttonText: "Exit", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false }),
                new ButtonInfo({ buttonText: "No Fog", enableMethod: () => { try { UnityEngineCore.class("UnityEngine.RenderSettings").method("set_fog").invoke(false); } catch(e){} sendNotification("Fog OFF"); }, disableMethod: () => { try { UnityEngineCore.class("UnityEngine.RenderSettings").method("set_fog").invoke(true); } catch(e){} }, isTogglable: true }),
            ],
            [
                new ButtonInfo({ buttonText: "Exit", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false }),
                new ButtonInfo({ buttonText: "Buff Weapons", method: () => { try { const allWeapons = Resources.method("FindObjectsOfTypeAll").inflate(WeaponSO).invoke(); for (const w of allWeapons) { w.field("_damage").value = 9999999.0; w.field("_cooldown").value = 0.01; } sendNotification("Weapons Buffed!"); } catch(e) { sendNotification("Buff failed"); } }, isTogglable: false }),
            ],
            [
                new ButtonInfo({ buttonText: "Exit", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false }),
                new ButtonInfo({ buttonText: "Newbiesaurus", method: () => spawnDino("Dino_Hunter01"), isTogglable: false }),
                new ButtonInfo({ buttonText: "Razorclaw", method: () => spawnDino("Dino_Hunter02"), isTogglable: false }),
                new ButtonInfo({ buttonText: "Chadalodon", method: () => spawnDino("Dino_Hunter03"), isTogglable: false }),
                new ButtonInfo({ buttonText: "Chompasaurus", method: () => spawnDino("Dino_Hunter04"), isTogglable: false }),
            ],
            [
                new ButtonInfo({ buttonText: "Exit", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false }),
                new ButtonInfo({ buttonText: "+10000 Currency", method: () => {
                    try {
                        const nugStation = Object.method("FindObjectOfType").inflate(NugStation).invoke();
                        const allCurrencies = Resources.method("FindObjectsOfTypeAll").inflate(CurrencySO).invoke();
                        if (nugStation) {
                            for (const cur of allCurrencies) {
                                nugStation.method("TryGrantCurrency").invoke(cur, 10000);
                            }
                            sendNotification("+10000 Currency Added!");
                        }
                    } catch(e) { sendNotification("Currency fail"); }
                }, isTogglable: false }),
            ],
            [
                new ButtonInfo({ buttonText: "Exit", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false }),
                new ButtonInfo({ buttonText: "Newbie Egg", method: () => spawnEgg("Hunter01 Egg"), isTogglable: false }),
                new ButtonInfo({ buttonText: "Razor Egg", method: () => spawnEgg("Hunter02 Egg"), isTogglable: false }),
            ],
        ];

        const buttonMap = new Map();
        buttons.flat().forEach(b => buttonMap.set(b.buttonText, b));

        function spawnDino(name) {
            try {
                const manager = Object.method("FindObjectOfType").inflate(PlayerDataManager).invoke();
                const allDinos = Resources.method("FindObjectsOfTypeAll").inflate(DinosaurSO).invoke();
                let target = null;
                for (let i = 0; i < allDinos.length; i++) {
                    const dino = allDinos.get(i);
                    if (dino.method("get_name").invoke().toString().toLowerCase().includes(name.toLowerCase())) {
                        target = dino;
                        break;
                    }
                }
                if (target && manager) {
                    const eggData = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Inventory.DerivedClasses.PlayerEggData").new();
                    manager.method("AddDinosaur", 4).invoke(target, eggData, false, false);
                    sendNotification(`Spawned ${name}`);
                }
            } catch(e) { sendNotification("Spawn failed"); }
        }

        function spawnEgg(name) {
            try {
                const manager = Object.method("FindObjectOfType").inflate(PlayerDataManager).invoke();
                const allEggs = Resources.method("FindObjectsOfTypeAll").inflate(EggSO).invoke();
                let target = null;
                for (let i = 0; i < allEggs.length; i++) {
                    const egg = allEggs.get(i);
                    if (egg.method("get_name").invoke().toString().toLowerCase().includes(name.toLowerCase())) {
                        target = egg;
                        break;
                    }
                }
                if (target && manager) {
                    manager.method("AddEgg", 3).invoke(target, -1, false);
                    sendNotification(`Spawned ${name}`);
                }
            } catch(e) { sendNotification("Spawn failed"); }
        }

        GorillaReportButton.method("OnTriggerEnter").implementation = function(collider) {
            const rawName = this.method("get_name").invoke().toString();
            if (rawName.length > 1 && rawName[1] == "@") {
                const goName = rawName.substring(2);
                const _time = Time.method("get_time").invoke();
                if (_time > buttonClickDelay) {
                    buttonClickDelay = _time + 0.2;
                    if (goName === "NextPage") {
                        if ((currentPage + 1) * 8 < buttons[currentCategory].length) {
                            currentPage++;
                            reloadMenu();
                            renderMenu();
                        }
                    } else if (goName === "PreviousPage") {
                        if (currentPage > 0) {
                            currentPage--;
                            reloadMenu();
                            renderMenu();
                        }
                    } else {
                        const btn = buttonMap.get(goName);
                        if (btn) {
                            if (btn.isTogglable) {
                                btn.enabled = !btn.enabled;
                                if (btn.enabled) btn.enableMethod?.();
                                else btn.disableMethod?.();
                            } else {
                                btn.method?.();
                            }
                            reloadMenu();
                            renderMenu();
                        }
                    }
                }
                return;
            }
            return this.method("OnTriggerEnter").invoke(collider);
        };
    } catch (e) {
        console.log("[MENU] Mod Menu load warning:", e);
    }

    console.log("[PHASE 2] ✓ Anti-Cheat & Login Ban Bypass v5.4 Loaded Successfully!");
}, "main");
