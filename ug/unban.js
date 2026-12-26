// UG UNBAN — gets a banned account past the login ban.
// Works the same for a temporary ban (days / weeks / months) and a permanent one.
//
// How UG bans you (from the game's dump and the API answer):
//   GameLauncher.VerifyOculusLoginViaVercel()  downloads
//       https://playfab-ug.vercel.app/api/verifyoculuslogin
//   which answers either   {"success":true, ...}
//   or, when you are banned,
//       {"success":false,"error":"AccountBanned","errorCode":1002,
//        "errorMessage":"Account is banned.",
//        "banInfo":{"reason":"Security Violation. ...","expiry":"6 days"}}
//   On success:false the launcher calls
//       GameLauncher.ShowBannedMessage(BanInfo banInfo, string fallbackMessage)
//   (BanInfo has the fields reason and expiry) and stops there — no PlayFab
//   login, no world.
//
// What this script does: it rewrites that answer to a successful one on its
// way out of UnityWebRequest, before the launcher reads it, and it keeps the
// ban popup from ever showing. Your real account (your ids, dinos, name)
// logs in normally — nothing is reset and nothing is sent to the server, so
// the ban record itself stays as it is: this is a client-side unban.
//
// Load (needs frida-il2cpp-bridge loaded first, same as the other UG menus):
//   frida -U -f com.ContinuumXR.UG -l frida-il2cpp-bridge.js -l unban.js
//   — or paste this file after the bridge in whatever menu script you use.

console.log("[UG-UNBAN] script loaded");

Il2Cpp.perform(function () {
    var log = function (m) { console.log("[UG-UNBAN] " + m); };
    var str = function (v) { try { return v == null ? "" : v.toString(); } catch (e) { return ""; } };
    var asm = Il2Cpp.domain.assembly("Assembly-CSharp").image;

    // ---- 1. rewrite the ban answer before the launcher reads it -------------
    // {"success":false,"error":"AccountBanned",...}  ->  {"success":true,...}
    var BAN_RX = /"AccountBanned"|"errorCode"\s*:\s*1002|Account is banned/i;

    var fixJson = function (text) {
        try {
            var o = JSON.parse(text);
            if (o.banInfo) log("ban info: " + JSON.stringify(o.banInfo));
            o.success = true;
            if (o.error !== undefined) o.error = "";
            if (o.errorCode !== undefined) o.errorCode = 0;
            if (o.errorMessage !== undefined) o.errorMessage = "";
            delete o.banInfo;
            return JSON.stringify(o);
        } catch (e) {
            return '{"success":true}';
        }
    };

    try {
        var wrm = Il2Cpp.domain.assembly("UnityEngine.UnityWebRequestModule").image;
        var DownloadHandler = wrm.tryClass("UnityEngine.Networking.DownloadHandler");
        var getText = DownloadHandler && DownloadHandler.tryMethod("get_text");
        if (getText) {
            getText.implementation = function () {
                var s = this.method("get_text").invoke();
                var t = str(s);
                if (t && BAN_RX.test(t)) {
                    log("ban answer rewritten: " + t.slice(0, 240));
                    return Il2Cpp.string(fixJson(t));
                }
                return s;
            };
            log("DownloadHandler.get_text hooked");
        } else {
            log("DownloadHandler.get_text not found");
        }
    } catch (e) {
        log("get_text hook failed: " + e.message);
    }

    // ---- 2. never show the ban screen --------------------------------------
    try {
        var GameLauncher = asm.tryClass("ContinuumXR.Ug._Scripts.GameLauncher");
        if (GameLauncher) {
            var showBannedMessage = GameLauncher.tryMethod("ShowBannedMessage");
            if (showBannedMessage) {
                showBannedMessage.implementation = function (banInfo, fallbackMessage) {
                    try {
                        var r = banInfo ? str(banInfo.field("reason").value) : "";
                        var ex = banInfo ? str(banInfo.field("expiry").value) : "";
                        log("ShowBannedMessage suppressed — reason: " + r + " | expiry: " + ex);
                    } catch (x) {}
                    return;
                };
                log("ShowBannedMessage hooked");
            }
            var showBanned = GameLauncher.tryMethod("ShowBanned");
            if (showBanned) {
                showBanned.implementation = function (message) {
                    log("ShowBanned suppressed: " + str(message));
                    return;
                };
            }
        } else {
            log("GameLauncher not found");
        }
    } catch (e) {
        log("ban screen hook failed: " + e.message);
    }

    // ---- 3. any other ban screen class (name matched at runtime) ------------
    try {
        var images = [asm, Il2Cpp.domain.assembly("Assembly-CSharp-firstpass") && Il2Cpp.domain.assembly("Assembly-CSharp-firstpass").image];
        for (var n = 0; n < images.length; n++) {
            var img = images[n];
            if (!img) continue;
            var classes = img.classes;
            for (var i = 0; i < classes.length; i++) {
                var c = classes[i];
                var name = "";
                try { name = c.name; } catch (e2) { continue; }
                if (!/ban/i.test(name)) continue;
                if (/^(BanInfo|.*BanInfo.*)$/.test(name)) continue;
                var show = c.tryMethod("Show");
                if (show) {
                    (function (klass, method) {
                        method.implementation = function () {
                            log("ban screen hidden: " + klass.name + ".Show");
                            return;
                        };
                    })(c, show);
                }
            }
        }
    } catch (e) {
        log("ban screen scan failed: " + e.message);
    }

    // ---- 4. PlayFab's own ban flags ----------------------------------------
    try {
        var pf = Il2Cpp.domain.assembly("PlayFab").image;
        var names = ["PlayFab.PlayFabClientInstanceAPI", "PlayFab.PlayFabClientAPI"];
        for (var k = 0; k < names.length; k++) {
            var api = pf.tryClass(names[k]);
            if (!api) continue;
            var ipb = api.tryMethod("IsPlayerBanned");
            if (ipb) {
                ipb.implementation = function () { return false; };
                log(names[k] + ".IsPlayerBanned -> false");
            }
        }
    } catch (e) {
        log("PlayFab hook failed: " + e.message);
    }

    log("ready — a banned account logs in like a normal one (temporary and permanent bans)");
}, "main");
