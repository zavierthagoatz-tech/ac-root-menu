//@ts-nocheck
// ii's Quest Menu, by @goldentrophy / @crimsoncauldron
// Warning: Ugly code. I hate TypeScript.

declare const Il2Cpp: any;
declare const console: any;
declare const System: any;
declare const XRNode: any;
declare const Random: any;



const strobecooldown = 1000;
const destroycooldown = 750;
const lootspawncooldown = 250;
let lastRunTime = 0;
const killallcooldown = 1000;
let hearsoundboard: boolean = true;
let soundboardLoopRunning = false;

const gamepathlol = "file:///storage/emulated/0/Android/data/com.ContinuumXR.UG/files/"


let buttonClickDelay = 0.0;
let menu = null;
let reference = null;
let referenceCollider = null;

let leftPrimary = false;
let leftSecondary = false;

let rightPrimary = false;
let rightSecondary = false;

let leftGrab = false;
let rightGrab = false;

let leftTrigger = false;
let rightTrigger = false;

let deltaTime = 0.0;
let time = 0.0;

let previousGhostKey = false;
let previousInvisKey = false;
let previousNoclipKey = false;
let perviousTeleportKey = false;

let closePosition = null;
let tagGunDelay = 0.0;

let leftPlatform = null;
let rightPlatform = null;

let lvT = null;
let rvT = null;

let NetworkPlayer = null

let buttonNotifications: boolean = true;

// Settings toggle - read by the PlayerDataManager.AddDinosaur hook.
let lvl100OnSpawn: boolean = false;
const SPAWN_LEVEL = 100;

let bgColor: [number, number, number, number] = [0.07, 0.005, 0.005, 1.0];
let textColor: [number, number, number, number] = [1.0, 0.25, 0.25, 1.0];

let buttonColor: [number, number, number, number] = [0.40, 0.02, 0.02, 1.0];
let buttonPressedColor: [number, number, number, number] = [1.0, 0.08, 0.08, 1.0];

let menuName: string = "Just <b>GOOSES</b> Menu ";
let currentNotification: string = "";
let notifactionResetTime: number = 0;
let themeIndex = 0;


// Logical controller id -> UnityEngine.XR.XRNode value
const XR_NODE = { 1: 4 /* LeftHand */, 2: 5 /* RightHand */ };

class XRInputHandler {
  private InputDevices: any;
  private tryGetFeatureValue: any;
  private getDeviceAtXRNode: any;
  private isDeviceValid: any;
  private deviceIds: Map<number, any>;
  private buttonStates: Map<string, boolean>;

  constructor() {
    this.buttonStates = new Map();
    this.deviceIds = new Map();

    try {
      this.InputDevices = Il2Cpp.domain
        .assembly("UnityEngine.XRModule")
        .image.class("UnityEngine.XR.InputDevices");

      this.tryGetFeatureValue = this.InputDevices.method("TryGetFeatureValue_bool", 3);
      this.getDeviceAtXRNode = this.InputDevices.method("GetDeviceAtXRNode", 1);
      this.isDeviceValid = this.InputDevices.method("IsDeviceValid", 1);
    } catch (e) {
      // No XRModule in this build - inputs stay false instead of taking the script down.
      console.log("[UG] XR input unavailable: " + e);
      this.InputDevices = null;
      this.tryGetFeatureValue = null;
    }
  }

  update() {
    this.updateControllerStates(1); // left controller
    this.updateControllerStates(2); // right controller
  }

  // The XR API wants a real device handle (InputDevice.m_DeviceId), not 1/2. Which
  // handle a controller gets is assigned by the runtime, so look it up by XRNode and
  // re-resolve whenever it goes invalid (controller asleep, reconnected, etc).
  private getDeviceId(controllerId: number): any {
    if (!this.getDeviceAtXRNode) return null;

    const cached = this.deviceIds.get(controllerId);
    if (cached != null) {
      try {
        if (this.isDeviceValid.invoke(cached)) return cached;
      } catch (_) {}
      this.deviceIds.delete(controllerId);
    }

    try {
      const device = this.getDeviceAtXRNode.invoke(XR_NODE[controllerId]);
      const id = device.field("m_DeviceId").value;
      if (id != null && id.toString() !== "0" && this.isDeviceValid.invoke(id)) {
        this.deviceIds.set(controllerId, id);
        console.log(`[UG] ${controllerId === 1 ? "left" : "right"} controller -> device ${id}`);
        return id;
      }
    } catch (_) {}
    return null;
  }

  private updateControllerStates(controllerId: number) {
    const features = [
      "PrimaryButton",
      "SecondaryButton",
      "GripButton",
      "TriggerButton",
      "MenuButton"
    ];

    const deviceId = this.getDeviceId(controllerId);

    features.forEach(feature => {
      const key = `${controllerId}_${feature}`;
      this.buttonStates.set(key, this.getButtonState(deviceId, feature));
    });
  }

  private getButtonState(deviceId: any, featureName: string): boolean {
    if (!this.tryGetFeatureValue || deviceId == null) return false;
    try {
      const valuePtr = Il2Cpp.alloc(1);
      const feature = Il2Cpp.string(featureName);
      const success = this.tryGetFeatureValue.invoke(deviceId, feature, valuePtr);
      if (success) {
        return valuePtr.readU8() !== 0;
      }
    } catch (_) {}
    return false;
  }

  isButtonPressed(controllerId: number, feature: string): boolean {
    return this.buttonStates.get(`${controllerId}_${feature}`) || false;
  }

  // Renamed getters
  get leftControllerPrimaryButton(): boolean { return this.isButtonPressed(1, "PrimaryButton"); }
  get leftControllerSecondaryButton(): boolean { return this.isButtonPressed(1, "SecondaryButton"); }
  get rightControllerPrimaryButton(): boolean { return this.isButtonPressed(2, "PrimaryButton"); }
  get rightControllerSecondaryButton(): boolean { return this.isButtonPressed(2, "SecondaryButton"); }
  get leftGrab(): boolean { return this.isButtonPressed(1, "GripButton"); }
  get rightGrab(): boolean { return this.isButtonPressed(2, "GripButton"); }
  get leftControllerTriggerButton(): boolean { return this.isButtonPressed(1, "TriggerButton"); }
  get rightControllerTriggerButton(): boolean { return this.isButtonPressed(2, "TriggerButton"); }
  get controllerMenuButton(): boolean { 
    return this.isButtonPressed(1, "MenuButton") || this.isButtonPressed(2, "MenuButton"); 
  }
}
Il2Cpp.perform(() => {
  
  // Il2Cpp.domain.assembly() throws if the assembly isn't in the build, which killed
  // the whole script. Look them up defensively instead: required ones fail loudly,
  // optional ones just come back null.
  const tryImage = (name: string) => {
    try {
      return Il2Cpp.domain.assembly(name).image;
    } catch (_) {
      return null;
    }
  };

  const requireImage = (name: string) => {
    const image = tryImage(name);
    if (!image) {
      throw new Error(`[UG] required assembly "${name}" not found in this build`);
    }
    return image;
  };

  const images = {
    // do not delete
    "Assembly-CSharp": requireImage("Assembly-CSharp"),
    "UnityEngine.CoreModule": requireImage("UnityEngine.CoreModule"),
    "UnityEngine.PhysicsModule": requireImage("UnityEngine.PhysicsModule"),
    "UnityEngine.UIModule": requireImage("UnityEngine.UIModule"),
    "UnityEngine.UI": requireImage("UnityEngine.UI"),
    "UnityEngine.TextRenderingModule": requireImage("UnityEngine.TextRenderingModule"),
    // optional - may be absent depending on the build's XR/input backend
    "UnityEngine.InputModule": tryImage("UnityEngine.InputModule"),
    "Unity.InputSystem": tryImage("Unity.InputSystem"),
    "UnityEngine.XRModule": tryImage("UnityEngine.XRModule"),
    // this build ships OpenXR, not the Oculus XR plugin
    "Unity.XR.OpenXR": tryImage("Unity.XR.OpenXR"),
    "Unity.XR.Interaction.Toolkit": tryImage("Unity.XR.Interaction.Toolkit"),
    "Oculus.VR": tryImage("Oculus.VR"),
    "UnityEngine.InputLegacyModule": tryImage("UnityEngine.InputLegacyModule"),
    "PhotonRealtime": tryImage("PhotonRealtime"),
    "Unity.XR.CoreUtils": tryImage("Unity.XR.CoreUtils"),
    "Unity.XR.Management": tryImage("Unity.XR.Management")         // random ass shit
  };

  const AssemblyCSharp = images["Assembly-CSharp"];
  const UnityEngineCore = images["UnityEngine.CoreModule"];
  const UnityEnginePhysics = images["UnityEngine.PhysicsModule"];
  const UnityEngineUI = images["UnityEngine.UI"];
  const UnityEngineUIModule = images["UnityEngine.UIModule"];
  const UnityEngineTextRendering = images["UnityEngine.TextRenderingModule"];


  const BoxColliderClass = UnityEnginePhysics.class("UnityEngine.BoxCollider");
  const GTPlayerClass = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.MovementController"); // replace with the Gorilla locomotion Player
  const GorillaReportButton = AssemblyCSharp.class("ContinuumXR.Ug.UgTactileButton"); // replace with a random button in the dump
  const TradeStation = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.TradeStation");
  const GTPlayer = GTPlayerClass.method("get_Instance").invoke();

  const GameObject = UnityEngineCore.class("UnityEngine.GameObject");
  const Component = UnityEngineCore.class("UnityEngine.Component");
  const Object = UnityEngineCore.class("UnityEngine.Object");
  const Transform = UnityEngineCore.class("UnityEngine.Transform");
  const Vector3 = UnityEngineCore.class("UnityEngine.Vector3");
  const Quaternion = UnityEngineCore.class("UnityEngine.Quaternion");
  const Time = UnityEngineCore.class("UnityEngine.Time");
  const Resources = UnityEngineCore.class("UnityEngine.Resources");
  const Material = UnityEngineCore.class("UnityEngine.Material");
  const Renderer = UnityEngineCore.class("UnityEngine.Renderer");
  const Shader = UnityEngineCore.class("UnityEngine.Shader");
  const Color = UnityEngineCore.class("UnityEngine.Color");
  const RectTransform = UnityEngineCore.class("UnityEngine.RectTransform");
  const LineRenderer = UnityEngineCore.class("UnityEngine.LineRenderer");
  const PlayerPrefs = UnityEngineCore.class("UnityEngine.PlayerPrefs");

  const MeshCollider = UnityEnginePhysics.class("UnityEngine.MeshCollider");
  const BoxCollider = UnityEnginePhysics.class("UnityEngine.BoxCollider");
  const Collider = UnityEnginePhysics.class("UnityEngine.Collider");
  const rigidbody = UnityEnginePhysics.class("UnityEngine.Rigidbody");
  const Physics = UnityEnginePhysics.class("UnityEngine.Physics");
  const Ray = UnityEngineCore.class("UnityEngine.Ray");
  const RaycastHit = UnityEnginePhysics.class("UnityEngine.RaycastHit");

  const Canvas = UnityEngineUIModule.class("UnityEngine.Canvas");
  const CanvasScaler = UnityEngineUI.class("UnityEngine.UI.CanvasScaler");
  const GraphicRaycaster = UnityEngineUI.class("UnityEngine.UI.GraphicRaycaster");
  const Text = UnityEngineUI.class("UnityEngine.UI.Text");
  const Font = UnityEngineTextRendering.class("UnityEngine.Font");

  const GorillaTagger = GTPlayer


  const UberShader = Shader.method("Find").invoke(Il2Cpp.string("Universal Render Pipeline/Lit"));
  const TextShader = Shader.method("Find").invoke(Il2Cpp.string("GUI/Text Shader"));

  const zeroVector = Vector3.field("zeroVector").value;
  const oneVector = Vector3.field("oneVector").value;
  const identityQuaternion = Quaternion.field("identityQuaternion").value;

  const leftHandTransform = GorillaTagger.field("_leftHandTransform").value;
  const rightHandTransform = GorillaTagger.field("_rightHandTransform").value;
  const headCollider = GorillaTagger.field("_headCollider").value;
  const bodyCollider = GorillaTagger.field("_bodyCollider").value;

  const NetHealthBar = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.DamageSystem.NetHealthbar")
  const MovementController = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.MovementController");
  const StatManager = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Utils.Stats.StatManager");
  const WeaponSO = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Inventory.DerivedClasses.WeaponSO");
  const CurrencySO = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Inventory.DerivedClasses.CurrencySO");
  const TechItemSO = AssemblyCSharp.class("ContinuumXR.Ug.TechItemSO");
  const PlayerDataManager = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.PlayerData.PlayerDataManager");
  const NetworkedPlayerData = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Net.NetworkedPlayerData");
  const PlayerEggData = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Inventory.DerivedClasses.PlayerEggData");
  const DinosaurSO = AssemblyCSharp.class("ContinuumXR.Ug.DinosaurSO");
  const Resource = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Inventory.Resource")
  const NugStation = AssemblyCSharp.class("ContinuumXR.Ug.NugStation")
  const HutController = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Housing.HutController")
  const LocalDino = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.PuppetStuff.LocalDino")
  const EggSO = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Inventory.DerivedClasses.EggSO")

  const HutControllerInstance = Object.method("FindObjectOfType").inflate(HutController).invoke();
  const NugStationInstance = Object.method("FindObjectOfType").inflate(NugStation).invoke();
  const ResourceInstance = Object.method("FindObjectOfType").inflate(Resource).invoke();
  const statManagerInstance = Object.method("FindObjectOfType").inflate(StatManager).invoke();
  const MovementControllerInstance = Object.method("FindObjectOfType").inflate(MovementController).invoke();
  const NetHealthBarInstance = Object.method("FindObjectOfType").inflate(NetHealthBar).invoke();
  const TechItemSOInstance = Object.method("FindObjectOfType").inflate(TechItemSO).invoke();
  const PlayerDataManagerInstance = Object.method("FindObjectOfType").inflate(PlayerDataManager).invoke();
  const NetworkedPlayerDataInstance = Object.method("FindObjectOfType").inflate(NetworkedPlayerData).invoke();
  const managerInstance = Object.method("FindObjectOfType").inflate(PlayerDataManager).invoke();


  const weapons = Resources.method("FindObjectsOfTypeAll").inflate(WeaponSO).invoke();

  const OVRInputHandler = new XRInputHandler();

  const arial = Resources
    .method("GetBuiltinResource", 1) 
    .inflate(Font)                   
    .invoke(Il2Cpp.string("Arial.ttf"));
   
  function Destroy(object){
    Object.method("Destroy", 1).invoke(object);
  }

  function getComponent(obj: any, type) {
    return obj.method("GetComponent", 1).inflate(type).invoke();
  }

  function addComponent(obj: any, type) {
    return obj.method("AddComponent", 1).inflate(type).invoke();
  }

  function getComponentInParent(obj: any, type) {
    return obj.method("GetComponentInParent", 0).inflate(type).invoke();
  }

  function getOrAddComponent(obj: any, type) {
    let returnType = getComponent(obj, type);
    if (returnType != null && returnType != undefined){
      return returnType
    }
    return addComponent(obj, type);
  }

function vectorSubstraction(vector1: any, vector2: any) {
  return Vector3.method("op_Addition", 2).invoke(vector1, Vector3.method("op_Multiply").invoke(vector2, -1))
}

function getLocalPlayer() {
    let NetworkRunner: any = null;

    for (const assembly of Il2Cpp.domain.assemblies) {
        try {
            const klass = assembly.image.class("Fusion.NetworkRunner");

            if (klass) {
                NetworkRunner = klass;
                console.log("[UG] Found NetworkRunner in:", assembly.name);
                break;
            }
        } catch (_) {}
    }

    if (!NetworkRunner) {
        console.log("[UG] Fusion.NetworkRunner not found");
        return null;
    }

    const runners = Object.method("FindObjectsOfType")
        .inflate(NetworkRunner)
        .invoke();

    for (let i = 0; i < runners.length; i++) {
        return runners.get(i)
            .method("get_LocalPlayer")
            .invoke();
    }

    return null;
}

function changeLocalName(newName: string) {
  try {
    const nameStr = Il2Cpp.string(newName);

    try {
      const npd = Object.method("FindObjectOfType")
        .inflate(NetworkedPlayerData)
        .invoke();
      if (npd && !npd.isNull()) {
        try { npd.method("set_PlayerName").invoke(nameStr); } catch (_) {}
        try { npd.method("SetPlayerName").invoke(nameStr); } catch (_) {}
        try { npd.field("PlayerName").value = nameStr; } catch (_) {}
        try { npd.field("_playerName").value = nameStr; } catch (_) {}
        try { npd.field("DisplayName").value = nameStr; } catch (_) {}
      }
    } catch (e) {
      console.log("[UG] NetworkedPlayerData name set failed:", e);
    }

    try {
      const pdm = Object.method("FindObjectOfType")
        .inflate(PlayerDataManager)
        .invoke();
      if (pdm && !pdm.isNull()) {
        try { pdm.method("SetDisplayName").invoke(nameStr); } catch (_) {}
        try { pdm.method("set_DisplayName").invoke(nameStr); } catch (_) {}
        try { pdm.field("DisplayName").value = nameStr; } catch (_) {}
      }
    } catch (e) {
      console.log("[UG] PlayerDataManager name set failed:", e);
    }

    try {
      const local = getLocalPlayer();
      if (local && !local.isNull()) {
        try { local.method("set_Name").invoke(nameStr); } catch (_) {}
        try { local.field("Name").value = nameStr; } catch (_) {}
      }
    } catch (_) {}

    sendNotification(`Name set to: ${newName}`);
    console.log(`[UG] Attempted name change to "${newName}"`);
  } catch (e) {
    sendNotification("Name change failed – see console");
    console.log("[UG] changeLocalName error:", e);
  }
}

  function getTransform(obj: any){
    return obj.method("get_transform").invoke();
  }

  function world2Player(position){
    position = Vector3.method("op_Subtraction", 2).invoke(position, getTransform(bodyCollider).method("get_position").invoke());
    position = Vector3.method("op_Addition", 2).invoke(position, getTransform(GorillaTagger).method("get_position").invoke());
    return position;
  }

  function teleportPlayer(position){
    GTPlayer.method("TeleportTo", 3).invoke(world2Player(position), getTransform(GTPlayer).method("get_rotation").invoke(), false);
  }

function hsl2Rgb(h, s, l) {
    s /= 100;
    l /= 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [
        Math.round(255 * f(0)),
        Math.round(255 * f(8)),
        Math.round(255 * f(4))
    ];
}



// Some asset names contain others ("Glider01 Egg" is inside "TitanGlider01 Egg"), so
// an exact name always wins before falling back to a loose contains-match.
function findAssetByName(assets: any, wantedName: string) {
  const wanted = wantedName.toLowerCase();
  let loose = null;

  for (let i = 0; i < assets.length; i++) {
    const asset = assets.get(i);
    const name = asset.method("get_name").invoke().toString().toLowerCase();

    if (name === wanted) return asset;
    if (loose == null && name.includes(wanted)) loose = asset;
  }

  return loose;
}

function spawnDino(dinoName: string, amount: number = 1) {
    const managerInstance = Object.method("FindObjectOfType").inflate(PlayerDataManager).invoke();
    
    if (!managerInstance) {
      console.log("PlayerDataManager not found!");
      return false;
    }

    const allDinosaurs = Resources.method("FindObjectsOfTypeAll").inflate(DinosaurSO).invoke();
    
    const targetDino = findAssetByName(allDinosaurs, dinoName);

    if (!targetDino) {
      console.log(`Dino "${dinoName}" not found!`);
      return false;
    }

    for (let count = 0; count < amount; count++) {
      const eggData = PlayerEggData.new();
      // AddDinosaur(DinosaurSO definition, PlayerEggData eggData, bool isBetaEgg, bool skipImmediateSave)
      managerInstance.method("AddDinosaur", 4).invoke(targetDino, eggData, false, false);
    }

    return true;
  }

 
function spawnEggByName(dinoName: string, count: number = 1): boolean {
  try {
    const EggSO = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Inventory.DerivedClasses.EggSO");
    
    if (managerInstance == null) {
      console.log("PlayerDataManager instance not found");
      return false;
    }
    
    const allEggs = Resources.method("FindObjectsOfTypeAll").inflate(EggSO).invoke();
    
    const targetEgg = findAssetByName(allEggs, dinoName);

    if (targetEgg == null) {
      console.log(`Egg "${dinoName}" not found!`);
      return false;
    }
    
    console.log("Spawning " + count + " Eggs: " + dinoName);
    let successCount = 0;
    
    for (let i = 0; i < count; i++) {
      try {
        // AddEgg(EggSO definition, int guaranteedSkindex, bool skipImmediateSave)
        const newEgg = managerInstance.method("AddEgg", 3).invoke(targetEgg, -1, false);
        
        if (newEgg != null) {
          successCount++;
        }
      } catch (e) {
        console.log("Failed to spawn egg " + e);
      }
    }

    return successCount > 0;

  } catch (e) {
    console.log("Spawning Eggs didnt work " + e);
    console.log("" + e.stack);
    sendNotification("Error spawning eggs");
    return false;
  }
}

// ---- Force Trade -----------------------------------------------------------
// TradeStation runs a strict handshake: both sides pull their lever (lock in,
// which streams that side's seated items to the partner as "pending" items),
// both sides then hold their confirm button, and finally whoever holds state
// authority calls RPC_ExecuteTrade to settle it. Force Trade walks that exact
// sequence itself and drives *both* sides, spread over a few frames so the
// chunked item transfer has actually landed before the trade is executed.

const FusionRuntime = tryImage("Fusion.Runtime");
const NetworkBoolClass = FusionRuntime ? FusionRuntime.class("Fusion.NetworkBool") : null;
const RpcInfoClass = FusionRuntime ? FusionRuntime.class("Fusion.RpcInfo") : null;

// NetworkBool has two 1-arg op_Implicit overloads; the one that *returns* a
// NetworkBool is the bool -> NetworkBool direction, which is the one we want.
const boolToNetworkBool = NetworkBoolClass
  ? NetworkBoolClass.methods.find(
      m => m.name === "op_Implicit" && m.returnType.name === "Fusion.NetworkBool")
  : null;

function networkBool(value: boolean) {
  return boolToNetworkBool ? boolToNetworkBool.invoke(value) : value;
}

// Fusion fills RpcInfo in on the receiving end - senders just pass default(RpcInfo).
function defaultRpcInfo() {
  try {
    return RpcInfoClass ? RpcInfoClass.alloc().unbox() : null;
  } catch (_) {
    return null;
  }
}

const PlayerDataTradeExtension = AssemblyCSharp.class("ContinuumXR.Ug._Scripts.PlayerDataTradeExtension");

const TRADE_SIDE_A = 0;
const TRADE_SIDE_B = 1;

let forceTradeStage = 0;        // 0 = idle, 1..4 = the steps in forceTradeTick()
let forceTradeAt = 0;           // Time.time the next step is allowed to run
let forceTradeStation = null;
let forceTradeTheirItems = [];  // TradeItemData grabbed off their side before it despawns
let forceTradeMySide = -1;

function getTradeStation() {
  try {
    const instance = TradeStation.method("get_Instance").invoke();
    if (instance != null && !instance.isNull()) return instance;
  } catch (_) {}

  // Instance is only set once the station spawns, and the station hides itself
  // by deactivating _visibleObjects - which makes FindObjectOfType miss it. So
  // scan all of them, inactive included, and prefer one that has items seated.
  try {
    const all = Resources.method("FindObjectsOfTypeAll").inflate(TradeStation).invoke();
    let fallback = null;

    for (let i = 0; i < all.length; i++) {
      const candidate = all.get(i);
      if (candidate == null || candidate.isNull()) continue;
      if (fallback == null) fallback = candidate;

      if (sideItemCount(candidate, "_aSlots").filled > 0 ||
          sideItemCount(candidate, "_bSlots").filled > 0)
        return candidate;
    }

    return fallback;
  } catch (e) {
    console.log(`[UG] force trade: station scan failed ${e}`);
  }

  return null;
}

// The station calls SetSlotsInteractive() to disable the sockets you do not own,
// and a disabled XRSocketInteractor reports no selection - which is why asking
// the sockets was only ever going to see our own side. So for each slot, fall
// back to sweeping for whatever is physically sitting in it.
//
// ExtractItemData() is the station's own transform -> TradeItemData reader, so
// using it as the "is this a trade item" test means we agree with the game
// about what counts, and we get the item payload out in the same pass.
function extractItemsAtSlot(station, slot) {
  const found = [];

  const tryExtract = (transform) => {
    if (transform == null || transform.isNull()) return;
    try {
      const data = station.method("ExtractItemData").invoke(transform);
      if (data != null && !data.isNull()) found.push(data);
    } catch (_) {}
  };

  // Fast path: our own side's sockets are live, so just read the selection.
  try {
    if (slot.method("get_hasSelection").invoke()) {
      const selected = slot.method("get_interactablesSelected").invoke();
      const count = selected.method("get_Count").invoke();
      for (let i = 0; i < count; i++)
        tryExtract(selected.method("get_Item").invoke(i).method("get_transform").invoke());
    }
  } catch (_) {}

  if (found.length > 0) return found;

  // Their side: sweep the socket volume instead. The seated item is parented to
  // the socket, so check its own children before widening to a physics overlap.
  try {
    const slotTransform = getTransform(slot);

    const childCount = slotTransform.method("get_childCount").invoke();
    for (let i = 0; i < childCount; i++)
      tryExtract(slotTransform.method("GetChild").invoke(i));

    if (found.length === 0) {
      const hits = Physics.method("OverlapSphere", 2)
        .invoke(slotTransform.method("get_position").invoke(), 0.25);

      for (let i = 0; i < hits.length && found.length === 0; i++) {
        const collider = hits.get(i);
        if (collider == null || collider.isNull()) continue;

        const colliderTransform = getTransform(collider);
        tryExtract(colliderTransform);
        if (found.length === 0) tryExtract(colliderTransform.method("get_parent").invoke());
        if (found.length === 0) tryExtract(colliderTransform.method("get_root").invoke());
      }
    }
  } catch (_) {}

  return found;
}

// Everything sitting on one side of the table, deduped by cloud id (an item can
// be picked up by both the child walk and the overlap sweep).
function collectSideItems(station, slotsField: string) {
  const result = { items: [], total: 0, gameSaysSeated: false, error: "" };
  const seen = new Set<string>();

  let slots = null;
  try {
    slots = station.field(slotsField).value;
  } catch (e) {
    result.error = `no ${slotsField} field: ${e}`;
    return result;
  }

  if (slots == null || slots.isNull()) {
    result.error = `${slotsField} is null`;
    return result;
  }

  result.total = slots.length;

  for (let i = 0; i < slots.length; i++) {
    try {
      const slot = slots.get(i);
      if (slot == null || slot.isNull()) continue;

      for (const item of extractItemsAtSlot(station, slot)) {
        let cloudId = "";
        try {
          const raw = item.field("CloudId").value;
          if (raw != null && !raw.isNull()) cloudId = raw.content;
        } catch (_) {}

        const key = cloudId !== "" ? cloudId : `slot${i}#${result.items.length}`;
        if (seen.has(key)) continue;
        seen.add(key);
        result.items.push(item);
      }
    } catch (e) {
      if (result.error === "") result.error = `slot ${i}: ${e}`;
    }
  }

  try {
    result.gameSaysSeated = !!station.method("SideHasSeatedItems").invoke(slots);
  } catch (e) {
    if (result.error === "") result.error = `SideHasSeatedItems: ${e}`;
  }

  return result;
}

function sideItemCount(station, slotsField: string) {
  const side = collectSideItems(station, slotsField);
  return { filled: side.items.length, total: side.total, gameSaysSeated: side.gameSaysSeated, error: side.error };
}

function sideHasItems(station, slotsField: string): boolean {
  const count = sideItemCount(station, slotsField);
  return count.filled > 0 || count.gameSaysSeated;
}

// The only step that reliably puts their dino in *our* inventory. The normal
// path needs their client to have locked in and streamed us the item data; this
// reads it straight off the object on the table instead.
function grantItemsLocally(items): number {
  let granted = 0;

  for (const item of items) {
    try {
      if (PlayerDataTradeExtension.method("AddItemToInventory").invoke(item, true))
        granted++;
      else
        console.log(`[UG] force trade: AddItemToInventory refused ${item}`);
    } catch (e) {
      console.log(`[UG] force trade: AddItemToInventory threw ${e}`);
    }
  }

  return granted;
}

function pendingReceivedCount(station): number {
  try {
    const pending = station.field("_pendingReceivedItems").value;
    if (pending != null && !pending.isNull()) return pending.method("get_Count").invoke();
  } catch (_) {}
  return 0;
}

function dumpTradeStationState() {
  const station = getTradeStation();
  if (station == null) {
    console.log("[UG] trade debug: no TradeStation found at all");
    sendNotification("Trade debug: no station");
    return;
  }

  const a = collectSideItems(station, "_aSlots");
  const b = collectSideItems(station, "_bSlots");

  const describeSide = (label: string, side) => {
    console.log(`  side ${label}: ${side.items.length} item(s) found across ${side.total} slots, ` +
                `SideHasSeatedItems=${side.gameSaysSeated}${side.error ? `, error: ${side.error}` : ""}`);
    for (const item of side.items) {
      try {
        console.log(`      ${item.method("ToString").invoke()}`);
      } catch (e) {
        console.log(`      <unreadable item: ${e}>`);
      }
    }
  };

  console.log("--- trade station ---");
  console.log(`  handle: ${station.handle}`);
  describeSide("A", a);
  describeSide("B", b);
  console.log(`  pendingReceivedItems: ${pendingReceivedCount(station)}`);

  const report = (label: string, read: () => any) => {
    try {
      console.log(`  ${label}: ${read()}`);
    } catch (e) {
      console.log(`  ${label}: <${e}>`);
    }
  };

  report("IOwnSideA", () => station.method("get_IOwnSideA").invoke());
  report("IOwnSideB", () => station.method("get_IOwnSideB").invoke());
  report("OwnerAName", () => readStationString(station, "_OwnerAName"));
  report("OwnerBName", () => readStationString(station, "_OwnerBName"));
  report("PlayerALockedIn", () => station.method("get_PlayerALockedIn").invoke());
  report("PlayerBLockedIn", () => station.method("get_PlayerBLockedIn").invoke());
  report("PlayerAConfirmed", () => station.method("get_PlayerAConfirmed").invoke());
  report("PlayerBConfirmed", () => station.method("get_PlayerBConfirmed").invoke());
  report("HasValidStateAuthority", () => station.method("get_HasValidStateAuthority").invoke());
  report("ValidObject", () => station.method("get_ValidObject").invoke());
  report("currentTradeId", () => readStationString(station, "_currentTradeId"));
  console.log("--- end ---");

  sendNotification(`Trade debug: A ${a.items.length}, B ${b.items.length} items - see console`);
}

function readStationString(station, fieldName: string): string {
  try {
    const value = station.field(fieldName).value;
    if (value != null && !value.isNull()) return value.content;
  } catch (_) {}
  return "";
}

// skipChecks runs the sequence even when the table looks empty to us, for when
// the occupancy read is what is broken rather than the trade itself.
function startForceTrade(skipChecks: boolean = false) {
  if (forceTradeStage !== 0) {
    sendNotification("Force trade already running");
    return;
  }

  const station = getTradeStation();
  if (station == null) {
    console.log("[UG] force trade: no TradeStation in the scene");
    sendNotification("No trade station found");
    return;
  }

  const a = collectSideItems(station, "_aSlots");
  const b = collectSideItems(station, "_bSlots");

  console.log(`[UG] force trade: A ${a.items.length}/${a.total} seated=${a.gameSaysSeated} ${a.error}` +
              ` | B ${b.items.length}/${b.total} seated=${b.gameSaysSeated} ${b.error}`);

  if (!skipChecks && !(a.items.length > 0 || a.gameSaysSeated) ||
      !skipChecks && !(b.items.length > 0 || b.gameSaysSeated)) {
    sendNotification(`Table looks empty (A ${a.items.length}/${a.total}, B ${b.items.length}/${b.total}) - use Force Trade (No Checks)`);
    return;
  }

  // Which side is ours decides whose items we take. Default to A if the station
  // will not tell us, so we at least grab the opposite side of something.
  forceTradeMySide = TRADE_SIDE_A;
  try {
    if (station.method("get_IOwnSideB").invoke()) forceTradeMySide = TRADE_SIDE_B;
  } catch (_) {}

  // Grab their item payloads now, while the objects are still on the table -
  // RPC_DespawnAllItems removes them long before we could read them at the end.
  forceTradeTheirItems = forceTradeMySide === TRADE_SIDE_A ? b.items : a.items;

  console.log(`[UG] force trade: I am side ${forceTradeMySide === TRADE_SIDE_A ? "A" : "B"},` +
              ` captured ${forceTradeTheirItems.length} item(s) from their side`);

  forceTradeStation = station;
  forceTradeStage = 1;
  forceTradeAt = 0;
  sendNotification(`Force trading (${forceTradeTheirItems.length} incoming)...`);
}

function forceTradeTick() {
  if (forceTradeStage === 0 || time < forceTradeAt) return;

  const station = forceTradeStation;
  if (station == null || station.isNull()) {
    forceTradeStage = 0;
    forceTradeStation = null;
    forceTradeTheirItems = [];
    sendNotification("Force trade aborted, station gone");
    return;
  }

  // Any single step can be rejected (no state authority, RPC source checks, a
  // side that already locked in). Keep going - the later steps still land.
  const step = (label: string, action: () => void) => {
    try {
      action();
    } catch (e) {
      console.log(`[UG] force trade step "${label}" failed: ${e}`);
    }
  };

  switch (forceTradeStage) {
    case 1:
      // Every networked flag below is authority gated, so grab the object first.
      step("request authority", () => {
        station.method("get_Object").invoke().method("RequestStateAuthority").invoke();
      });
      forceTradeStage = 2;
      forceTradeAt = time + 0.5;   // authority transfer is a round trip
      break;

    case 2:
      // Lock both levers. The networked bools are what each client's change
      // detector reacts to; the RPCs cover the case where authority never came.
      step("lock A", () => station.method("set_PlayerALockedIn").invoke(networkBool(true)));
      step("lock B", () => station.method("set_PlayerBLockedIn").invoke(networkBool(true)));
      step("rpc lock A", () => station.method("RPC_PlayerLockedIn").invoke(TRADE_SIDE_A, true));
      step("rpc lock B", () => station.method("RPC_PlayerLockedIn").invoke(TRADE_SIDE_B, true));
      // These are what actually stream each side's seated items to the partner.
      step("lock in A", () => station.method("LockInTradesForSideA").invoke());
      step("lock in B", () => station.method("LockInTradesForSideB").invoke());
      // Belt and braces: push our items at them directly too, since this is the
      // only half of the swap their client can possibly learn about from us.
      step("send my items", () => {
        const theirRef = forceTradeMySide === TRADE_SIDE_A
          ? station.method("get_OwnerB").invoke()
          : station.method("get_OwnerA").invoke();
        station.method("SendMyItemsAsPending").invoke(theirRef);
      });
      forceTradeStage = 3;
      forceTradeAt = time + 1.0;   // each item goes out as a header plus N chunks
      break;

    case 3: {
      const info = defaultRpcInfo();

      step("confirm A", () => station.method("set_PlayerAConfirmed").invoke(networkBool(true)));
      step("confirm B", () => station.method("set_PlayerBConfirmed").invoke(networkBool(true)));

      if (info != null) {
        step("rpc confirm A", () => station.method("RPC_PlayerConfirmed").invoke(
          TRADE_SIDE_A,
          Il2Cpp.string(readStationString(station, "_playerAPlayFabId")),
          Il2Cpp.string(readStationString(station, "_playerAUserId")),
          info));
        step("rpc confirm B", () => station.method("RPC_PlayerConfirmed").invoke(
          TRADE_SIDE_B,
          Il2Cpp.string(readStationString(station, "_playerBPlayFabId")),
          Il2Cpp.string(readStationString(station, "_playerBUserId")),
          info));
      } else {
        console.log("[UG] force trade: no Fusion.RpcInfo, skipping the confirm RPCs");
      }

      forceTradeStage = 4;
      forceTradeAt = time + 0.5;
      break;
    }

    case 4: {
      // Read the ids back now - RPC_PlayerConfirmed is what fills them in, so
      // they are only populated after step 3 has round tripped.
      let tradeId = readStationString(station, "_currentTradeId");
      if (tradeId === "") tradeId = `force-${Math.floor(time * 1000)}`;

      step("execute trade", () => station.method("RPC_ExecuteTrade").invoke(
        station.method("get_OwnerA").invoke(),
        station.method("get_OwnerB").invoke(),
        Il2Cpp.string(readStationString(station, "_playerAPlayFabId")),
        Il2Cpp.string(readStationString(station, "_playerBPlayFabId")),
        Il2Cpp.string(readStationString(station, "_playerAUserId")),
        Il2Cpp.string(readStationString(station, "_playerBUserId")),
        Il2Cpp.string(tradeId)));

      forceTradeStage = 5;
      forceTradeAt = time + 1.0;   // give the normal settlement a chance first
      break;
    }

    case 5: {
      // Nothing arrived through the handshake, so put their items in our
      // inventory directly from what we scraped off the table in step 0.
      const pending = pendingReceivedCount(station);
      let granted = 0;

      if (pending === 0 && forceTradeTheirItems.length > 0)
        granted = grantItemsLocally(forceTradeTheirItems);

      console.log(`[UG] force trade done: pendingReceived=${pending}, granted locally=${granted}`);

      forceTradeStage = 0;
      forceTradeStation = null;
      forceTradeTheirItems = [];

      if (granted > 0)
        sendNotification(`Force trade: got ${granted} item(s)`);
      else if (pending > 0)
        sendNotification("Force trade settled normally");
      else
        sendNotification("Force trade: nothing to grant - see console");
      break;
    }
  }
}

function giveLevelsToEquippedDino(amount: number) {
  try {
    // LocalDino.Instance is the dino you currently have out - FindObjectOfType
    // would just grab whichever StatManager the scene lists first, including
    // other players' dinos.
    const localDino = LocalDino.method("get_Instance").invoke();

    if (localDino == null || localDino.isNull()) {
      sendNotification("No dino equipped!");
      return;
    }

    const notNull = (obj) => obj != null && !obj.isNull();

    let statManager = localDino.method("get_StatManager").invoke();
    const rig = localDino.method("get_DinoRig").invoke();

    if (!notNull(statManager) && notNull(rig))
      statManager = rig.method("get_StatManager").invoke();

    // The level that actually counts lives in the saved PlayerDinoData, reached
    // through the rig's ItemInfo (or the StatManager's deployer). StatManager's
    // own CurrentStats reads as a default 0/0 when it isn't bound to that data,
    // which is why leveling appeared to do nothing.
    let dinoInfo = null;

    if (notNull(rig))
      dinoInfo = rig.field("_dinoInfo").value;

    if (dinoInfo == null && notNull(statManager)) {
      const deployer = statManager.field("_deployer").value;
      if (notNull(deployer))
        dinoInfo = deployer.field("_dinoInfo").value;
    }

    if (dinoInfo == null) {
      sendNotification("Couldn't find dino data!");
      console.log("No ItemInfo on the local dino's rig or deployer");
      return;
    }

    const dinoData = dinoInfo.field("CloudData").value;

    if (!notNull(dinoData)) {
      sendNotification("Couldn't find dino data!");
      return;
    }

    const stats = dinoData.field("CurrentStats").value;
    const before = stats.field("Level").value;
    const target = before + amount;

    stats.field("Level").value = target;

    // keep the XP bar consistent with the new level instead of leaving it mid-bar
    try {
      stats.field("XP").value = statManager.method("CalculateXpRequirement", 1).invoke(target);
    } catch (_) {}

    // let the game re-derive health/size/modifiers and play its level-up feedback
    try { statManager.method("InitHealthValues_OnLevelUp").invoke(); } catch (_) {}
    try { statManager.method("DebounceModifierCalculations").invoke(); } catch (_) {}
    try {
      rig.method("OnLevelUp", 1).invoke(statManager.method("get_Size").invoke());
    } catch (_) {}

    // persist it - ShelfItemProgressed (16) is the save flag for item progression
    try {
      const manager = Object.method("FindObjectOfType").inflate(PlayerDataManager).invoke();
      const cloudKey = dinoInfo.field("CloudKey").value;
      manager.method("AddOrUpdateDinosaur", 5).invoke(cloudKey, dinoData, 16, true, true);
    } catch (e) {
      console.log("Level applied but saving failed " + e);
    }

    const after = stats.field("Level").value;

    console.log(`Level ${before} -> ${after}`);
    sendNotification(`Level ${before} -> ${after}`);
  } catch (e) {
    sendNotification("Error leveling dino");
    console.log("Level didnt work", e);
  }
}


  function renderMenuText(
    canvasObject,
    text: string = "",
    color: [number, number, number, number] = [1, 1, 1, 1],
    pos = zeroVector,
    size = oneVector
  ){
    const textObject = createObject(zeroVector, identityQuaternion, oneVector, 3, [0, 0, 0, 0], getTransform(canvasObject));
    Destroy(getComponent(textObject, BoxCollider)); // text labels are invisible primitives - drop the collider

    const title = addComponent(textObject, Text);
    title.method("set_text").invoke(Il2Cpp.string(text));
    title.method("set_font").invoke(arial);
    title.method("set_fontSize").invoke(1);
    title.method("set_color").invoke(color);
    title.method("set_fontStyle").invoke(2);
    title.method("set_alignment").invoke(4);
    title.method("set_resizeTextForBestFit").invoke(true);
    title.method("set_resizeTextMinSize").invoke(0);

    const rectTransform = getComponent(title, RectTransform);
    rectTransform.method("set_sizeDelta").invoke(size);
    rectTransform.method("set_position").invoke(pos);
    rectTransform.method("set_rotation").invoke(Quaternion.method("Euler").invoke(180.0, 90.0, 90.0))
  }

  function createObject(
    pos = zeroVector, 
    rot = identityQuaternion, 
    scale = oneVector, 
    primitiveType: number = 3,
    colorArr: [number, number, number, number] = [1, 1, 1, 1],
    parent = null,
    layer: number = 2 // Ignore Raycast - keeps menu geometry out of the player's physics queries
  ) {
    const obj = GameObject.method("CreatePrimitive").invoke(primitiveType);
    obj.method("set_layer").invoke(layer);

    const renderer = getComponent(obj, Renderer);
    
    if (colorArr[3] == 0){
      renderer.method("set_enabled").invoke(false);
    } else {
      const material = renderer.method("get_material").invoke();
      material.method("set_shader").invoke(UberShader);
      material.method("set_color").invoke(colorArr); 
    }
    
    const transform = getTransform(obj); 
    if (parent != null){
      transform.method("SetParent", 2).invoke(parent, false);
    }

    transform.method("set_position").invoke(pos);
    transform.method("set_rotation").invoke(rot);
    transform.method("set_localScale").invoke(scale);

    return obj;
  }

  function sendNotification(NotificationText: string = "", requiresReload: boolean = true, clearTime: number = 5){
    const isOld = (currentNotification == NotificationText);
    notifactionResetTime = time + clearTime;
    currentNotification = NotificationText;
    if (requiresReload && !isOld)
      reloadMenu();
  }

function renderMenu(){
    menu = createObject(zeroVector, identityQuaternion, [0.1, 0.3, 0.3825], 3, [0, 0, 0, 0]);
    Destroy(getComponent(menu, BoxCollider))

    const menuBackground = createObject([0.1, 0, 0], identityQuaternion, [0.1, 1, 1], 3, bgColor, getTransform(menu))
    Destroy(getComponent(menuBackground, BoxCollider))

    const canvasObject = createObject(zeroVector, identityQuaternion, oneVector, 3, [0, 0, 0, 0], getTransform(menu));
    const canvas = addComponent(canvasObject, Canvas);
    Destroy(getComponent(canvasObject, BoxCollider))

    const canvasScaler = addComponent(canvasObject, CanvasScaler);
    addComponent(canvasObject, GraphicRaycaster);
    canvas.method("set_renderMode").invoke(2);
    canvasScaler.method("set_dynamicPixelsPerUnit").invoke(1000.0);

    renderMenuText(canvasObject, menuName + `<color=grey>[</color><color=white>${currentPage + 1}</color><color=grey>]</color>`, textColor, [0.11, 0, 0.175], [1, 0.1]);

    if (time > notifactionResetTime)
      currentNotification = "";
    renderMenuText(canvasObject, currentNotification, textColor, [0.11, 0, 0.275], [1, 0.1]);

    const disconnectButton = createObject([0.1, 0.0, 0.225], identityQuaternion, [0.09, 0.9, 0.08], 3, buttonColor, getTransform(menu));
    disconnectButton.method("set_name").invoke(Il2Cpp.string("@Disconnect"));
    
    addComponent(disconnectButton, GorillaReportButton);
    getComponent(disconnectButton, BoxCollider).method("set_isTrigger").invoke(true);
    renderMenuText(canvasObject, "Disconnect", textColor, [0.11, 0, 0.225], [1, 0.1]);

    {
      const pageButton = createObject([0.1, 0.2, 0], identityQuaternion, [0.09, 0.2, 0.4], 3, buttonColor, getTransform(menu));
      pageButton.method("set_name").invoke(Il2Cpp.string("@PreviousPage"));

      addComponent(pageButton, GorillaReportButton);
      getComponent(pageButton, BoxCollider).method("set_isTrigger").invoke(true);
      renderMenuText(canvasObject, "<", textColor, [0.11, 0.2, 0], [1, 0.1]);
    }

    {
      const pageButton = createObject([0.1, -0.2, 0], identityQuaternion, [0.09, 0.2, 0.4], 3, buttonColor, getTransform(menu));
      pageButton.method("set_name").invoke(Il2Cpp.string("@NextPage"));

      addComponent(pageButton, GorillaReportButton);
      getComponent(pageButton, BoxCollider).method("set_isTrigger").invoke(true);
      renderMenuText(canvasObject, ">", textColor, [0.11, -0.2, 0], [1, 0.1]);
    }

    let i = 0;
    const targetMods = buttons[currentCategory]
      .slice(currentPage * 8)
      .slice(0, 8);

    targetMods.forEach((buttonData, index) => {
      const button = createObject([0.105, 0, 0.13 - (i * 0.04)], identityQuaternion, [0.09, 0.9, 0.08], 3, buttonColor, getTransform(menu));
      button.method("set_name").invoke(Il2Cpp.string("@" + buttonData.buttonText));

      addComponent(button, GorillaReportButton);
      getComponent(button, BoxCollider).method("set_isTrigger").invoke(true);
      renderMenuText(canvasObject, buttonData.buttonText, textColor, [0.11, 0, 0.13 - (i * 0.04)], [1, 0.1]);
      updateButtonColor(button, buttonData);
      i++;
    });

    recenterMenu();
  }

  function renderReference(){
    reference = createObject(zeroVector, identityQuaternion, [0.01, 0.01, 0.01], 0, bgColor, rightHandTransform)
    referenceCollider = getComponent(reference, Collider);

    getTransform(reference).method("set_localPosition").invoke([0.01, -0.027, 0.2]);
    reference.method("set_layer").invoke(2);
    addComponent(reference, rigidbody).method("set_isKinematic").invoke(true);
  }

  let gunLocked = false;
  let lockTarget = null;
  let GunPointer = null;
  let GunLine = null;
 function renderGun(overrideLayerMask = null) {
    const StartPosition = rightHandTransform.method("get_position").invoke();
    const Direction = rightHandTransform.method("get_forward").invoke();

    const DirectionDivided = Vector3.method("op_Division").invoke(Direction, 4);
    const rayStartPosition = Vector3.method("op_Addition").invoke(StartPosition, DirectionDivided);
    
    const layerMask = overrideLayerMask || -3180559;

    const hits =  Physics.method("RaycastAll", 4).invoke(
      rayStartPosition,  // origin (Vector3)
      Direction,         // direction (Vector3)
      512.0,            // maxDistance (float)
      layerMask         // layerMask (int)
    );

    let finalDistance = Infinity;
    let finalRay = null;
    for (const hit of hits){
      const distance = Vector3.method("Distance").invoke(hit.method("get_point").invoke(), StartPosition);
      if (distance < finalDistance){
        finalRay = hit;
        finalDistance = distance;
      }
    }
    
    let EndPosition;
    if (gunLocked) {
      EndPosition = getTransform(lockTarget).method("get_position").invoke();
    } else {
      EndPosition = finalRay.method("get_point").invoke();
    }

    if (Vector3.method("op_Equality").invoke(EndPosition, zeroVector)) {
      const farDirection = Vector3.method("op_Multiply").invoke(Direction, 512);
      EndPosition = Vector3.method("op_Addition").invoke(StartPosition, farDirection);
    }

    if (GunPointer == null) {
      GunPointer = createObject(EndPosition, identityQuaternion, [0.1, 0.1, 0.1], 0, [1, 1, 1, 1]);
    } 

    GunPointer.method("SetActive").invoke(true);
    const pointerTransform = getTransform(GunPointer);
    pointerTransform.method("set_position").invoke(EndPosition);
    
    const PointerRenderer = getComponent(GunPointer, Renderer);
    const material = PointerRenderer.method("get_material").invoke();

    material.method("set_shader").invoke(TextShader);
    
    const pointerColor = (gunLocked || rightTrigger) ? buttonPressedColor : buttonColor;
    material.method("set_color").invoke(pointerColor);

    const collider = getComponent(GunPointer, Collider);
    if (collider != null) {
      Destroy(collider);
    }

    const lineWidth = 0.025;

    if (rightTrigger || gunLocked) {
        const Step = 10;
        for (let i = 1; i < (Step - 1); i++) {
            const t = i / (Step - 1);
            const Position = Vector3.method("Lerp").invoke(StartPosition, EndPosition, t);
            
            const randomValue = Math.random();
            let offset = zeroVector;
            
            if (randomValue > 0.75) {
                offset = [
                    (Math.random() * 0.2) - 0.1,
                    (Math.random() * 0.2) - 0.1,
                    (Math.random() * 0.2) - 0.1
                ];
            }
            
            const finalPosition = Vector3.method("op_Addition").invoke(Position, offset);
        }
        
    }
    
    return { ray: finalRay, gunPointer: GunPointer };
  }

  function recenterMenu(){
    let menuPosition = leftHandTransform.method("get_position").invoke();
    let menuRotation = leftHandTransform.method("get_rotation").invoke();
    
    menuRotation = Quaternion.method("op_Multiply", 2).invoke(menuRotation, Quaternion.method("Euler").invoke(-45, 0, 0))

    const menuTransform = getTransform(menu);
    menuTransform.method("set_position").invoke(menuPosition);
    menuTransform.method("set_rotation").invoke(menuRotation);
  }

  function reloadMenu(){
    if (menu != null){
      Object.method("Destroy", 1).invoke(menu);
      menu = null;
    }
  }

  function updateButtonColor(button, buttonData) {
    const RendererClass = Il2Cpp.domain
        .assembly("UnityEngine.CoreModule")
        .image
        .class("UnityEngine.Renderer");

    const renderer = getComponent(button, RendererClass);
    if (!renderer) {
        return;
    }

    const material = renderer.method("get_material").invoke();
    material.method("set_color").invoke(buttonData.enabled ? buttonPressedColor : buttonColor); 
  }

  function playButtonSound(){
    //LocalRig.method("PlayHandTapLocal").invoke(8, false, 0.3 );
    //GorillaTagger.method("StartVibration").invoke(false, 0.5, 0.075);
  }

  function toggleColliders(enabled){
    const meshColliders = Object.method("FindObjectsOfType").inflate(MeshCollider).invoke();

    for (let i = 0; i < meshColliders.length; i++) {
        const meshCollider = meshColliders.get(i);
        meshCollider.method("set_enabled").invoke(enabled);
    }
  }

  interface ButtonInfoConfig {
    buttonText: string;
    method?: () => void;
    enableMethod?: () => void;
    disableMethod?: () => void;
    isTogglable?: boolean;
    toolTip?: string;
    enabled?: boolean;
  }

  class ButtonInfo {
    buttonText: string;
    method?: () => void;
    enableMethod?: () => void;
    disableMethod?: () => void;
    isTogglable: boolean;
    toolTip?: string;
    enabled: boolean;

    constructor(config: ButtonInfoConfig) {
      this.buttonText = config.buttonText;
      this.method = config.method;
      this.enableMethod = config.enableMethod;
      this.disableMethod = config.disableMethod;
      this.isTogglable = config.isTogglable ?? true;
      this.toolTip = config.toolTip ?? null;
      this.enabled = config.enabled ?? false;
    }
  }


  let currentCategory = 0;
  let currentPage = 0;
  
  const buttons: ButtonInfo[][] = [
    [ // Main [0]
      new ButtonInfo({
        buttonText: "Settings",
        method: () => currentCategory = 2,
        isTogglable: false,
        toolTip: "Opens the settings category."
      }),
      new ButtonInfo({
        buttonText: "Movement",
        method: () => currentCategory = 3,
        isTogglable: false,
        toolTip: "Opens the movement category."
      }),
      new ButtonInfo({
        buttonText: "Fun Mods",
        method: () => currentCategory = 4,
        isTogglable: false,
        toolTip: "Opens the fun category."
      }),

      new ButtonInfo({
        buttonText: "Advantage Mods",
        method: () => currentCategory = 5,
        isTogglable: false,
        toolTip: "Opens the fun category."
      }),
      new ButtonInfo({
        buttonText: "Spawn Dinos",
        method: () => currentCategory = 7,
        isTogglable: false,
        toolTip: "Opens the fun category."
      }),
      new ButtonInfo({
        buttonText: "Currency Mods",
        method: () => currentCategory = 6,
        isTogglable: false,
        toolTip: "Opens the advantage category."
      }),
            new ButtonInfo({
        buttonText: "Spawn Eggs",
        method: () => currentCategory = 8,
        isTogglable: false,
        toolTip: "Opens the advantage category."
      }),
    ],

    [ // Hidden [1]
      new ButtonInfo({
        buttonText: "Disconnect",
        method: () => console.log(""),
        isTogglable: false,
        toolTip: "Disconnects you from the room."
      }),
      new ButtonInfo({
        buttonText: "PreviousPage",
        method: () => {
          const lastPage = Math.ceil(buttons[currentCategory].length / 8) - 1;

          currentPage--;
          if (currentPage < 0)
            currentPage = lastPage;
        },
        isTogglable: false
      }),
      new ButtonInfo({
        buttonText: "NextPage",
        method: () => {
          const lastPage = Math.ceil(buttons[currentCategory].length / 8) - 1;
          
          currentPage++;
          currentPage %= lastPage + 1;
        },
        isTogglable: false
      })
    ],

    [ // Settings [2]
      new ButtonInfo({
        buttonText: "Exit Settings",
        method: () => currentCategory = 0,
        isTogglable: false,
        toolTip: "Returns you back to the main category."
      }),

      new ButtonInfo({
    buttonText: "Mic Boost + Distortion",
    method: () => {
        try {
            const LipSync = AssemblyCSharp.class(
                "ContinuumXR.Ug._Scripts.LipSync"
            );

            const players = Object
                .method("FindObjectsOfType")
                .inflate(LipSync)
                .invoke();

            let found = false;

            for (let i = 0; i < players.length; i++) {
                const lipSync = players.get(i);

                if (!lipSync.field("_isOwner").value)
                    continue;

                const recorder = lipSync
                    .field("_voiceRecorder")
                    .value;

                if (!recorder)
                    continue;

                found = true;

                console.log("[Mic FX] Local voice recorder found");

                try {
                    recorder.field("volume").value = 2.0;
                    console.log("[Mic FX] Volume = 2.0");
                } catch (_) {
                    try {
                        recorder.method("set_Volume").invoke(2.0);
                        console.log("[Mic FX] set_Volume(2.0)");
                    } catch (_) {
                        console.log("[Mic FX] No volume property found");
                    }
                }

                try {
                    const AudioSource = UnityEngineCore.class(
                        "UnityEngine.AudioSource"
                    );

                    const source = recorder
                        .method("GetComponent")
                        .inflate(AudioSource)
                        .invoke();

                    if (source) {
                        try {
                            source.method("set_volume").invoke(2.0);
                        } catch (_) {}

                        console.log("[Mic FX] AudioSource found");
                    }
                } catch (e) {
                    console.log("[Mic FX] AudioSource lookup:", e);
                }

                try {
                    recorder
                        .method("RestartRecording")
                        .invoke();
                } catch (_) {}

                sendNotification("Mic boost enabled");
            }

            if (!found) {
                console.log("[Mic FX] Local voice recorder not found");
                sendNotification("Mic recorder not found");
            }

        } catch (e) {
            console.log("[Mic FX] ERROR:", e);
            sendNotification("Mic FX failed");
        }
    },

    isTogglable: false,
    toolTip: "Boosts the local microphone output for testing."
}),

      new ButtonInfo({
    buttonText: "Play Sound uhhhclip",
    method: () => {
        try {
            const LipSync = AssemblyCSharp.class(
                "ContinuumXR.Ug._Scripts.LipSync"
            );

            const staffcontroller = Object
                .method("FindObjectsOfType")
                .inflate(LipSync)
                .invoke();

            console.log("[Soundboard] Found LipSync objects:", staffcontroller.length);

            for (let i = 0; i < staffcontroller.length; i++) {
                try {
                    const staffcontrol = staffcontroller.get(i);

                    const isOwner = staffcontrol
                        .field("_isOwner")
                        .value;

                    if (!isOwner)
                        continue;

                    const recorder = staffcontrol
                        .field("_voiceRecorder")
                        .value;

                    const clip = staffcontrol
                        .field("_uhhhClip")
                        .value;

                    if (!recorder) {
                        console.log("[Soundboard] Voice recorder is null");
                        continue;
                    }

                    if (!clip) {
                        console.log("[Soundboard] _uhhhClip is null");
                        continue;
                    }

                    recorder
                        .field("sourceType")
                        .value
                        .field("value__").value = 1;

                    recorder
                        .field("audioClip")
                        .value = clip;

                    recorder
                        .method("RestartRecording")
                        .invoke();

                    recorder
                        .method("set_DebugEchoMode")
                        .invoke(hearsoundboard);

                    console.log("[Soundboard] Enabled");
                } catch (e) {
                    console.log("[Soundboard] Player error:", e);
                }
            }
        } catch (e) {
            console.log("[Soundboard] ERROR:", e);
        }
    },

    isTogglable: false,

    toolTip: "Uses the game's built-in soundboard audio clip."
}),

new ButtonInfo({
    buttonText: "Stop Sound",
    method: () => {
        try {
            const LipSync = AssemblyCSharp.class(
                "ContinuumXR.Ug._Scripts.LipSync"
            );

            const staffcontroller = Object
                .method("FindObjectsOfType")
                .inflate(LipSync)
                .invoke();

            for (let i = 0; i < staffcontroller.length; i++) {
                try {
                    const staffcontrol = staffcontroller.get(i);

                    if (!staffcontrol.field("_isOwner").value)
                        continue;

                    const recorder = staffcontrol
                        .field("_voiceRecorder")
                        .value;

                    recorder
                        .field("sourceType")
                        .value
                        .field("value__").value = 0;

                    recorder
                        .method("RestartRecording")
                        .invoke();

                    recorder
                        .method("set_DebugEchoMode")
                        .invoke(false);

                } catch (e) {
                    console.log("[Soundboard] Stop error:", e);
                }
            }

            console.log("[Soundboard] Stopped");
        } catch (e) {
            console.log("[Soundboard] Stop ERROR:", e);
        }
    },

    isTogglable: false,

    toolTip: "Restores the normal microphone."
}),

new ButtonInfo({
    buttonText: "Hear Sound",

    method: () => {
        hearsoundboard = true;
    },

    disableMethod: () => {
        hearsoundboard = false;
    },

    enabled: true,
    isTogglable: true,

    toolTip: "Lets you hear the soundboard locally."
}),

new ButtonInfo({
    buttonText: "Force Mod Controls",

    method: () => {
        try {
            const image = Il2Cpp.domain
                .assembly("Assembly-CSharp")
                .image;

            let MenuController: any = null;

            for (const cls of image.classes) {
                if (cls.name === "MenuController") {
                    MenuController = cls;
                    break;
                }
            }

            if (!MenuController) return;

            const menu = MenuController
                .field("<Instance>k__BackingField")
                .value;

            if (!menu) return;

            const playersPage = menu
                .field("_playersPageController")
                .value;

            if (!playersPage) return;

            const slots = playersPage
                .field("_playerSlots")
                .value;

            if (!slots || slots.length === 0) return;

            const slot = slots.get(0);

            if (!slot) return;

            // Tell the slot to show moderation controls
            slot.field("_showModControls").value = true;

            // Enable the actual GameObjects
            const root = slot.field("_modControlsRoot").value;
            const mute = slot.field("_modMuteButton").value;
            const kick = slot.field("_modKickButton").value;

            if (root) {
                root.method("SetActive", 1).invoke(true);
                console.log("[Mod Controls] Root enabled");
            }

            if (mute) {
                mute.method("SetActive", 1).invoke(true);
                console.log("[Mod Controls] Mute enabled");
            }

            if (kick) {
                kick.method("SetActive", 1).invoke(true);
                console.log("[Mod Controls] Kick enabled");
            }

            // Refresh the button states
            slot
                .method("UpdateModMuteButtonState")
                .invoke();

            slot
                .method("UpdateModKickButtonState")
                .invoke();

            console.log(
                "[Mod Controls] Forced UI active!"
            );

        } catch (e) {
            console.log(
                "[Mod Controls] ERROR:",
                e
            );
        }
    },

    disableMethod: () => {},

    enabled: false,
    isTogglable: false,

    toolTip: "Forces the mod control UI to be visible."
}),

new ButtonInfo({
    buttonText: "Check Mod Kick",

    method: () => {
        try {
            const image = Il2Cpp.domain
                .assembly("Assembly-CSharp")
                .image;

            let MenuController: any = null;

            for (const cls of image.classes) {
                if (cls.name === "MenuController") {
                    MenuController = cls;
                    break;
                }
            }

            if (!MenuController) return;

            const menu = MenuController
                .field("<Instance>k__BackingField")
                .value;

            if (!menu) return;

            const playersPage = menu
                .field("_playersPageController")
                .value;

            if (!playersPage) return;

            const slots = playersPage
                .field("_playerSlots")
                .value;

            const slot = slots.get(0);

            if (!slot) return;

            const showControls = slot
                .field("_showModControls")
                .value;

            const kick = slot
                .field("_modKickButton")
                .value;

            const kickRenderer = slot
                .field("_modKickButtonRenderer")
                .value;

            console.log(
                "========== MOD KICK =========="
            );

            console.log(
                "_showModControls:",
                showControls
            );

            console.log(
                "_modKickButton:",
                kick
            );

            console.log(
                "_modKickButtonRenderer:",
                kickRenderer
            );

            if (kick) {
                console.log(
                    "Kick active:",
                    kick
                        .method("get_activeSelf")
                        .invoke()
                );

                console.log(
                    "Kick activeInHierarchy:",
                    kick
                        .method("get_activeInHierarchy")
                        .invoke()
                );
            }

            console.log(
                "=============================="
            );

        } catch (e) {
            console.log(
                "[Mod Kick] ERROR:",
                e
            );
        }
    },

    disableMethod: () => {},

    enabled: false,
    isTogglable: false,

    toolTip: "Checks the local mod kick button state."
}),

      new ButtonInfo({
        buttonText: "Lvl 100 On Spawn",
        enableMethod: () => {
          lvl100OnSpawn = true;
          sendNotification("New dinos will spawn at level 100");
        },
        disableMethod: () => {
          lvl100OnSpawn = false;
          sendNotification("New dinos spawn at their normal level");
        },
        isTogglable: true,
        toolTip: "While on, every dino added to your inventory comes in at level 100."
      }),

        new ButtonInfo({
    buttonText: "Change Name",
    method: () => {
        try {
            const NetworkedPlayerData = AssemblyCSharp.class(
                "ContinuumXR.Ug._Scripts.Net.NetworkedPlayerData"
            );

            const players = Il2Cpp.gc.choose(NetworkedPlayerData);

            const currentName = "．ＴＣＧ．";
            const newName = "poopy but";

            console.log("[CHANGE NAME] Searching " + players.length + " players...");

            for (let i = 0; i < players.length; i++) {
                try {
                    const nameObj = players[i]
                        .method("get_PlayerDisplayName")
                        .invoke();

                    const name = nameObj
                        ? nameObj.content
                        : "";

                    console.log(
                        `Player[${i}] = "${name}"`
                    );

                    if (name === currentName) {
                        players[i]
                            .method("set_PlayerDisplayName")
                            .invoke(Il2Cpp.string(newName));

                        console.log(
                            `[CHANGE NAME] Changed "${currentName}" -> "${newName}"`
                        );

                        return;
                    }
                } catch (e) {
                    console.log(
                        `[CHANGE NAME] Player[${i}] error: ${e}`
                    );
                }
            }

            console.log(
                `[CHANGE NAME] Couldn't find "${currentName}".`
            );
        } catch (e) {
            console.log("[CHANGE NAME ERROR] " + e);
        }
    }
}),

new ButtonInfo({
    buttonText: "Inspect Nickname",
    method: () => {
        try {
            const PlayerDataManager = AssemblyCSharp.class(
                "ContinuumXR.Ug._Scripts.PlayerData.PlayerDataManager"
            );

            const method = PlayerDataManager.method(
                "NicknameDinosaur"
            );

            console.log("========== NICKNAME METHOD ==========");
            console.log("Name: " + method.name);
            console.log("Params: " + method.parameterCount);

            try {
                console.log("Method object:", method);
            } catch (_) {}

            try {
                console.log("Handle: " + method.handle);
            } catch (_) {}

            try {
                console.log("Pointer: " + method.virtualAddress);
            } catch (_) {}

            console.log("======================================");
        } catch (e) {
            console.log("[NICKNAME INSPECT ERROR] " + e);
        }
    }
}),

new ButtonInfo({
    buttonText: "Dump Unlisted Dinos",
    method: () => {
        const str = (
            obj: any,
            getter: string,
            fallback: string = "?"
        ) => {
            try {
                const value = obj.method(getter).invoke();

                if (value != null && !value.isNull())
                    return value.toString();
            } catch (_) {}

            return fallback;
        };

        try {
            // Dinos already present in your spawn buttons
            const listedDinos = new Set([
                "Dino_Hunter01",
                "Dino_Hunter02",
                "Dino_Hunter03",
                "Dino_Hunter04",
                "Dino_Hunter05",
                "Dino_Hunter06",
                "Dino_Hunter07",
                "Dino_Hunter08",
                "Dino_Hunter09",
                "Dino_Hunter10",
                "Dino_Hunter11",
                "Dino_Hunter12",
                "Dino_Hunter13",

                "Dino_Tank01",
                "Dino_Tank02",
                "Dino_Tank03",
                "Dino_Tank04",
                "Dino_Tank05",
                "Dino_Tank06",
                "Dino_Tank07",
                "Dino_Tank08",
                "Dino_Tank09",
                "Dino_Tank10",
                "Dino_Tank11",

                "Dino_Glider01",
                "Dino_Glider02",
                "Dino_Glider03",
                "Dino_Glider04",
                "Dino_Glider05",
                "Dino_Glider06",

                "Dino_Hydro01",
                "Dino_Hydro03",
                "Dino_Hydro04",
                "Dino_Hydro05",

                "Dino_Hybrid01",
                "Dino_Hybrid02",
                "Dino_Hybrid03",
                "Dino_Hybrid04",
                "Dino_Hybrid05",
                "Dino_Hybrid06",
                "Dino_Hybrid07",
                "Dino_Hybrid08",
                "Dino_Hybrid09",
                "Dino_Hybrid10",
                "Dino_Hybrid11",
                "Dino_Hybrid12",

                "Dino_Titan01",
                "Dino_Titan02",
                "Dino_Titan03",
                "Dino_Titan04",
                "Dino_Titan05",

                "Dino_TitanGlider01",
                "Dino_TitanGlider02",

                "Dino_TitanHydro02",
                "Dino_TitanSuper01",

                "Dino_Climber01",
                "Dino_Tutorial"
            ]);

            const allDinosaurs =
                Resources
                    .method("FindObjectsOfTypeAll")
                    .inflate(DinosaurSO)
                    .invoke();

            const allEggs =
                Resources
                    .method("FindObjectsOfTypeAll")
                    .inflate(EggSO)
                    .invoke();

            // Match eggs to their resulting dinosaur
            const eggsByDino = new Map<string, any[]>();

            for (let i = 0; i < allEggs.length; i++) {
                const egg = allEggs.get(i);

                try {
                    const resulting =
                        egg.method("get_ResultingDino").invoke();

                    if (
                        resulting == null ||
                        resulting.isNull()
                    ) {
                        continue;
                    }

                    const key =
                        resulting.handle.toString();

                    if (!eggsByDino.has(key)) {
                        eggsByDino.set(key, []);
                    }

                    eggsByDino.get(key)!.push(egg);
                } catch (_) {}
            }

            console.log("");
            console.log("========================================");
            console.log("========== UNLISTED DINOS ==============");
            console.log("========================================");

            let found = 0;

            for (let i = 0; i < allDinosaurs.length; i++) {
                const dino = allDinosaurs.get(i);

                let assetName = "?";

                try {
                    assetName = dino
                        .method("get_name")
                        .invoke()
                        .toString()
                        // Remove quotes returned by the getter
                        .replace(/^"|"$/g, "")
                        .trim();
                } catch (_) {}

                // Skip dinos already on the button list
                if (listedDinos.has(assetName)) {
                    continue;
                }

                found++;

                const displayName =
                    str(dino, "get_DisplayName")
                        .replace(/^"|"$/g, "");

                const uniqueId =
                    str(dino, "get_UniqueId")
                        .replace(/^"|"$/g, "");

                console.log("");
                console.log(`[UNLISTED DINO ${found}]`);
                console.log(`  Asset Name : "${assetName}"`);
                console.log(`  Display    : "${displayName}"`);
                console.log(`  Unique ID  : "${uniqueId}"`);

                const eggs =
                    eggsByDino.get(
                        dino.handle.toString()
                    );

                if (!eggs || eggs.length === 0) {
                    console.log("  Egg        : none");
                    continue;
                }

                for (const egg of eggs) {
                    let eggAsset = "?";

                    try {
                        eggAsset = egg
                            .method("get_name")
                            .invoke()
                            .toString()
                            .replace(/^"|"$/g, "")
                            .trim();
                    } catch (_) {}

                    const eggDisplay =
                        str(egg, "get_DisplayName")
                            .replace(/^"|"$/g, "");

                    const eggId =
                        str(egg, "get_UniqueId")
                            .replace(/^"|"$/g, "");

                    let bonks = "?";

                    try {
                        bonks = egg
                            .method("get_BonksToCrack")
                            .invoke()
                            .toString();
                    } catch (_) {}

                    console.log(
                        `  Egg        : "${eggAsset}" (${eggDisplay})`
                    );

                    console.log(
                        `  Egg ID     : "${eggId}"`
                    );

                    console.log(
                        `  Bonks      : ${bonks}`
                    );
                }
            }

            console.log("");
            console.log("========================================");
            console.log(`Found ${found} unlisted dinos`);
            console.log("========================================");

            sendNotification(
                `Found ${found} unlisted dinos`
            );

        } catch (e) {
            console.log(
                "Unlisted dino dump failed: " + e
            );

            sendNotification(
                "Error dumping unlisted dinos"
            );
        }
    },

    isTogglable: false,

    toolTip:
        "Finds and dumps dinos that are not already on the spawn button list."
}),

    ],

    [ // Movement Mods [3]
      new ButtonInfo({
        buttonText: "Exit Movement",
        method: () => currentCategory = 0,
        isTogglable: false,
        toolTip: "Returns you back to the main category."
      }),

           new ButtonInfo({
    buttonText: "Fly super fast",
    method: () => {  
        if (rightPrimary){
            try {
               const rb = GorillaTagger.field("_playerRigidbody").value;                
                if (!rb || rb.isNull()) {
                    return;
                }
                
                const zeroVector = Vector3.method("get_zero").invoke();
                
                rb.method("set_linearVelocity").invoke(zeroVector);
                
                const transform = getTransform(GorillaTagger);
                if (!transform || transform.isNull()) {
                    return;
                }
                
                let forward = getTransform(rightHandTransform).method("get_forward").invoke();
                let position = transform.method("get_position").invoke();
                forward = Vector3.method("op_Multiply", 2).invoke(forward, 100.0 * deltaTime);
                position = Vector3.method("op_Addition", 2).invoke(position, forward);
                transform.method("set_position").invoke(position);
            } catch (e) {
                console.log("", e);
            }
        }
    },
      isTogglable: true,
      toolTip: "Returns you back to the main category."
  }),
  new ButtonInfo({
    buttonText: "Fly",
    method: () => {  
        if (rightPrimary){
            try {
                const rb = GorillaTagger.field("_playerRigidbody").value;                
                if (!rb || rb.isNull()) {
                    return;
                }
                
                const zeroVector = Vector3.method("get_zero").invoke();
                rb.method("set_linearVelocity").invoke(zeroVector);
                
                const transform = getTransform(GorillaTagger);
                if (!transform || transform.isNull()) {
                    return;
                }
                
                let forward = getTransform(rightHandTransform).method("get_forward").invoke();
                let position = transform.method("get_position").invoke();

                forward = Vector3.method("op_Multiply", 2).invoke(
                    forward,
                    50.0 * deltaTime
                );

                position = Vector3.method("op_Addition", 2).invoke(position, forward);
                transform.method("set_position").invoke(position);

            } catch (e) {
                console.log("", e);
            }
        }
    },
    isTogglable: true,
    toolTip: "Slow flying movement."
}),
  new ButtonInfo({
    buttonText: "Fly slow",
    method: () => {  
        if (rightPrimary){
            try {
                const rb = GorillaTagger.field("_playerRigidbody").value;                
                if (!rb || rb.isNull()) {
                    return;
                }
                
                const zeroVector = Vector3.method("get_zero").invoke();
                rb.method("set_linearVelocity").invoke(zeroVector);
                
                const transform = getTransform(GorillaTagger);
                if (!transform || transform.isNull()) {
                    return;
                }
                
                let forward = getTransform(rightHandTransform).method("get_forward").invoke();
                let position = transform.method("get_position").invoke();

                forward = Vector3.method("op_Multiply", 2).invoke(
                    forward,
                    20.0 * deltaTime
                );

                position = Vector3.method("op_Addition", 2).invoke(position, forward);
                transform.method("set_position").invoke(position);

            } catch (e) {
                console.log("", e);
            }
        }
    },
    isTogglable: true,
    toolTip: "Slow flying movement."
}),
  new ButtonInfo({
    buttonText: "Fly super slow",
    method: () => {  
        if (rightPrimary){
            try {
                const rb = GorillaTagger.field("_playerRigidbody").value;                
                if (!rb || rb.isNull()) {
                    return;
                }
                
                const zeroVector = Vector3.method("get_zero").invoke();
                rb.method("set_linearVelocity").invoke(zeroVector);
                
                const transform = getTransform(GorillaTagger);
                if (!transform || transform.isNull()) {
                    return;
                }
                
                let forward = getTransform(rightHandTransform).method("get_forward").invoke();
                let position = transform.method("get_position").invoke();

                forward = Vector3.method("op_Multiply", 2).invoke(
                    forward,
                    5.0 * deltaTime
                );

                position = Vector3.method("op_Addition", 2).invoke(position, forward);
                transform.method("set_position").invoke(position);

            } catch (e) {
                console.log("", e);
            }
        }
    },
    isTogglable: true,
    toolTip: "Slow flying movement."
}),
      new ButtonInfo({
        buttonText: "Iron Man",
        method: () => {
           if (leftPrimary){
            const leftRightVector = leftHandTransform.method("get_right").invoke();
            const leftForce = Vector3.method("op_Multiply", 2).invoke(leftRightVector, -15.0 * deltaTime);
            rigidbody.method("AddForce", 2).invoke(leftForce, 2);
          }
          if (rightPrimary){
            const leftRightVector = rightHandTransform.method("get_right").invoke();
            const leftForce = Vector3.method("op_Multiply", 2).invoke(leftRightVector, 15.0 * deltaTime);
            rigidbody.method("AddForce", 2).invoke(leftForce, 2);
          }
        },
        toolTip: "Turns you into iron man. Use A and X to fly."
      }),

new ButtonInfo({
    buttonText: "Noclip",
    method: () => {  
            if (rightTrigger && !previousNoclipKey){
            toggleColliders(false);
          }

          if (!rightTrigger && previousNoclipKey){
            toggleColliders(true);
          }

          previousNoclipKey = rightTrigger;
    },
    isTogglable: true,
    toolTip: "Returns you back to the main category."
}),

new ButtonInfo({
    buttonText: "Arms On Head",
    method: () => {
        try {
            const headTransform = getTransform(camera);

            if (!headTransform || headTransform.isNull())
                return;

            const headPos = headTransform.method("get_position").invoke();
            const headRight = headTransform.method("get_right").invoke();

            const leftOffset = Vector3.method("op_Multiply", 2)
                .invoke(headRight, -0.25);

            const rightOffset = Vector3.method("op_Multiply", 2)
                .invoke(headRight, 0.25);

            const leftPos = Vector3.method("op_Addition", 2)
                .invoke(headPos, leftOffset);

            const rightPos = Vector3.method("op_Addition", 2)
                .invoke(headPos, rightOffset);

            leftHandTransform.method("set_position").invoke(leftPos);
            rightHandTransform.method("set_position").invoke(rightPos);

        } catch (e) {
            console.log("[Arms On Head] " + e);
        }
    },

    isTogglable: true,
    toolTip: "Attaches both hands to the head."
}),

new ButtonInfo({
    buttonText: "Dump Network Prefabs",
    method: () => {
        try {
            console.log("========================================");
            console.log("====== FUSION NETWORK PREFAB DUMP ======");
            console.log("========================================");

            const unity = Il2Cpp.domain
                .assembly("UnityEngine.CoreModule")
                .image;

            const fusion = Il2Cpp.domain
                .assembly("Fusion.Runtime")
                .image;

            const GameObject = unity.class("UnityEngine.GameObject");
            const Resources = unity.class("UnityEngine.Resources");
            const NetworkObject = fusion.class("Fusion.NetworkObject");

            const findAll = Resources
                .method("FindObjectsOfTypeAll")
                .inflate(GameObject);

            const objects = findAll.invoke();

            if (!objects) {
                console.log("[FUSION] No GameObjects found");
                return;
            }

            console.log(
                "[FUSION] Loaded GameObjects: " +
                objects.length
            );

            let count = 0;

            for (let i = 0; i < objects.length; i++) {
                try {
                    const go = objects.get(i);

                    if (!go) continue;

                    // Get Fusion NetworkObject component
                    const networkObject = go
                        .method("GetComponent")
                        .inflate(NetworkObject)
                        .invoke();

                    if (!networkObject) continue;

                    const name = go
                        .method("get_name")
                        .invoke()
                        .toString();

                    count++;

                    console.log(
                        "[NETWORK PREFAB " +
                        count +
                        "] " +
                        name
                    );

                } catch (_) {
                    // Ignore objects that cannot be inspected
                }
            }

            console.log("----------------------------------------");
            console.log(
                "[FUSION] NetworkObjects found: " +
                count
            );
            console.log("========================================");
            console.log("============= DUMP COMPLETE ===========");
            console.log("========================================");

        } catch (e) {
            console.log("[FUSION DUMP ERROR] " + e);
        }
    },

    isTogglable: false,
    toolTip: "Dump Fusion network objects"
}),

    ],

    [ // Fun Mods [4]
      new ButtonInfo({
        buttonText: "Exit",
        method: () => currentCategory = 0,
        isTogglable: false,
        toolTip: "Returns you back to the main category."
      }),

new ButtonInfo({
  buttonText: "No Fog",
  enableMethod: () => {
    try {
      const RenderSettings = UnityEngineCore.class("UnityEngine.RenderSettings");
      RenderSettings.method("set_fog").invoke(false);
    } catch (e) {}
    
    const Light = UnityEngineCore.class("UnityEngine.Light");
    const allLights = Object.method("FindObjectsOfType")
      .inflate(Light)
      .invoke();
    
    for (const light of allLights) {
      light.method("set_shadowStrength").invoke(0.0);
    }
    
    sendNotification("Fog disabled!");
  },
  disableMethod: () => {
    try {
      const RenderSettings = UnityEngineCore.class("UnityEngine.RenderSettings");
      RenderSettings.method("set_fog").invoke(true);
    } catch (e) {}
    
    const Light = UnityEngineCore.class("UnityEngine.Light");
    const allLights = Object.method("FindObjectsOfType")
      .inflate(Light)
      .invoke();
    
    for (const light of allLights) {
      light.method("set_shadowStrength").invoke(1.0);
    }
      },
  isTogglable: true,
  toolTip: "Disables all shadows"
}),

new ButtonInfo({
        buttonText: "Spam Kill all players [M]",
        method: () => {
    const now = Date.now();
    if (now - lastRunTime >= killallcooldown) {
        lastRunTime = now;
          const chickens = Object.method("FindObjectsOfType").inflate(AssemblyCSharp.class("ContinuumXR.Ug._Scripts.DamageSystem.NetDamageableUg")).invoke();
          for (let i = 0; i < chickens.length; i++) {
              const chicken = chickens.get(i);
              
              chicken.method("RPC_TakeDamage").invoke(900, [0.0, 999.0, 0.0], 100, [0.0, 999.0, 0.0], Il2Cpp.string(""));
          }
}
        },
        isTogglable: true,
        toolTip: "Use Grips to spawn platforms under your hands."
      }),

      new ButtonInfo({
    buttonText: "Test Damageable Dump",
    method: () => {
        try {
            const damageables = Object
                .method("FindObjectsOfType")
                .inflate(AssemblyCSharp.class("ContinuumXR.Ug._Scripts.DamageSystem.NetDamageableUg"))
                .invoke();

            console.log("[Damageable Dump] Found: " + damageables.length);

            for (let i = 0; i < damageables.length; i++) {
                console.log("[Damageable " + i + "] " + damageables.get(i));
            }
        } catch (e) {
            console.log("[Damageable Dump] ERROR: " + e);
        }
    },
    isTogglable: false,
    toolTip: "Dumps loaded NetDamageableUg objects."
}),

new ButtonInfo({
  buttonText: "Dump All Dino Names",
  method: () => {
    // reads a System.String getter without blowing up on a null / missing one
    const str = (obj, getter: string, fallback: string = "?") => {
      try {
        const value = obj.method(getter).invoke();
        if (value != null && !value.isNull())
          return value.toString();
      } catch (_) {}
      return fallback;
    };

    try {
      const allDinosaurs = Resources.method("FindObjectsOfTypeAll").inflate(DinosaurSO).invoke();
      const allEggs = Resources.method("FindObjectsOfTypeAll").inflate(EggSO).invoke();

      // EggSO._resultingDino points at the dino it hatches into, so index the eggs
      // by that dino to pair them up.
      const eggsByDino = new Map<string, any[]>();

      for (let i = 0; i < allEggs.length; i++) {
        const egg = allEggs.get(i);
        try {
          const resulting = egg.method("get_ResultingDino").invoke();
          if (resulting == null || resulting.isNull()) continue;

          const key = resulting.handle.toString();
          if (!eggsByDino.has(key)) eggsByDino.set(key, []);
          eggsByDino.get(key).push(egg);
        } catch (_) {}
      }

      console.log(`--- Dinos (${allDinosaurs.length}) / Eggs (${allEggs.length}) ---`);

      for (let i = 0; i < allDinosaurs.length; i++) {
        const dino = allDinosaurs.get(i);

        // asset name is what spawnDino() matches on, display name is what the game shows
        const assetName = dino.method("get_name").invoke().toString();

        console.log(`${assetName} (${str(dino, "get_DisplayName")})`);
        console.log(`    id: ${str(dino, "get_UniqueId")}`);

        const eggs = eggsByDino.get(dino.handle.toString());

        if (!eggs) {
          console.log("    egg: none");
          continue;
        }

        for (const egg of eggs) {
          const eggAsset = egg.method("get_name").invoke().toString();

          let bonks = "?";
          try {
            bonks = egg.method("get_BonksToCrack").invoke().toString();
          } catch (_) {}

          // egg asset name is what spawnEggByName() matches on
          console.log(`    egg: ${eggAsset} (${str(egg, "get_DisplayName")})`);
          console.log(`         id: ${str(egg, "get_UniqueId")}  bonks to crack: ${bonks}`);
        }
      }

      console.log("--- end ---");
      sendNotification(`Dumped ${allDinosaurs.length} dinos to console`);
    } catch (e) {
      console.log("Dumping dino names failed " + e);
      sendNotification("Error dumping dino names");
    }
  },
  isTogglable: false,
  toolTip: "Prints every dino's asset name, display name, id and matching egg to the console."
}),

new ButtonInfo({
  buttonText: "Force Trade",
  method: () => startForceTrade(false),
  isTogglable: false,
  toolTip: "Once both you and the other player have something on the trade table, locks in, confirms and settles the trade for both sides."
}),

new ButtonInfo({
  buttonText: "Force Trade (No Checks)",
  method: () => startForceTrade(true),
  isTogglable: false,
  toolTip: "Same as Force Trade but skips the 'both sides have an item' check."
}),

new ButtonInfo({
  buttonText: "Trade Debug",
  method: () => dumpTradeStationState(),
  isTogglable: false,
  toolTip: "Prints the trade station's slot occupancy, owners and lock/confirm state to the console."
}),

new ButtonInfo({
  buttonText: "Give 10 Level To Equipped Dino",
  method: () => giveLevelsToEquippedDino(10),
  isTogglable: false,
  toolTip: "Levels up the dino you currently have out by ten."
}),

new ButtonInfo({
  buttonText: "Give 25 Level To Equipped Dino",
  method: () => giveLevelsToEquippedDino(25),
  isTogglable: false,
  toolTip: "Levels up the dino you currently have out by twenty five."
}),

new ButtonInfo({
  buttonText: "Give 50 Level To Equipped Dino",
  method: () => giveLevelsToEquippedDino(50),
  isTogglable: false,
  toolTip: "Levels up the dino you currently have out by fifty."
}),

    ],
    [ // Advantage Mods [5]
      new ButtonInfo({
        buttonText: "Exit",
        method: () => currentCategory = 0,
        isTogglable: false,
        toolTip: "Returns you back to the main category."
      }),

new ButtonInfo({
  buttonText: "Buff All Weapons",
  method: () => {
    const allWeapons = Resources.method("FindObjectsOfTypeAll").inflate(WeaponSO).invoke();
    
    for (const weapon of allWeapons) {
      try {
        weapon.field("_damage").value = 9999999.0;
        weapon.field("_knockback").value = 500.0;
        weapon.field("_knockbackUpwardMultiplier").value = 10.0;
        weapon.field("_stun").value = 999.0;
        weapon.field("_poiseDamage").value = 9999.0;
        weapon.field("_range").value = 100.0;
        weapon.field("_cooldown").value = 0.01;
      } catch (e) {
        console.log(`Failed to buff weapon ${e}`);
      }
    }
    
    sendNotification(`Buffed All weapons!`);
  },
  isTogglable: false,
  toolTip: "Maxes out all weapon stats"
}),

new ButtonInfo({
        buttonText: "Despawn all enemies [M]",
        method: () => {
          const chickens = Object.method("FindObjectsOfType").inflate(AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Enemies.EnemyRespawner")).invoke();
          for (let i = 0; i < chickens.length; i++) {
              const chicken = chickens.get(i);
              
              chicken.method("HandleEnemyKilled").invoke(false);
          }
        },
        isTogglable: false,
        toolTip: "Use Grips to spawn platforms under your hands."
      }),
      new ButtonInfo({
        buttonText: "Force respawn all enemies [M]",
        method: () => {
          const chickens = Object.method("FindObjectsOfType").inflate(AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Enemies.EnemyRespawner")).invoke();
          for (let i = 0; i < chickens.length; i++) {
              const chicken = chickens.get(i);
              
              chicken.method("StartRespawnCountdown").invoke();
          }
        },
        isTogglable: false,
        toolTip: "Use Grips to spawn platforms under your hands."
      }),

      new ButtonInfo({
    buttonText: "Log My Cosmetics",
    method: () => {
        try {
            console.log("========== MY EQUIPPED COSMETICS ==========");

            const PlayerDataClass = AssemblyCSharp.class(
                "ContinuumXR.Ug._Scripts.PlayerData.PlayerData"
            );

            // Find the PlayerData instance
            const players = Il2Cpp.gc.choose(PlayerDataClass);

            console.log(
                "[Cosmetics] PlayerData objects:",
                players.length
            );

            if (players.length === 0) {
                console.log("[Cosmetics] No PlayerData instance found!");
                return;
            }

            let playerData: any = null;

            for (let i = 0; i < players.length; i++) {
                try {
                    const p = players[i];

                    // Prefer the object belonging to the local player.
                    // If there is only one, use it.
                    playerData = p;
                    break;
                } catch (_) {}
            }

            if (!playerData) {
                console.log("[Cosmetics] PlayerData is null!");
                return;
            }

            const equipped = playerData
                .method("get_EquippedCosmetics")
                .invoke();

            if (!equipped) {
                console.log("[Cosmetics] EquippedCosmetics is null!");
                return;
            }

            console.log(
                "[Cosmetics] Equipped collection:",
                equipped.toString()
            );

            console.log("------------------------------------------");

            // IEnumerable<string> -> IEnumerator
            const enumerator = equipped
                .method("GetEnumerator")
                .invoke();

            let index = 0;

            while (
                enumerator
                    .method("MoveNext")
                    .invoke()
            ) {
                try {
                    const current = enumerator
                        .method("get_Current")
                        .invoke();

                    if (current) {
                        console.log(
                            `[Cosmetic ${index}] ${current.toString()}`
                        );
                    } else {
                        console.log(
                            `[Cosmetic ${index}] <null>`
                        );
                    }

                    index++;

                } catch (e) {
                    console.log(
                        `[Cosmetic ${index}] ERROR:`,
                        e
                    );
                    break;
                }
            }

            console.log("------------------------------------------");
            console.log(
                "[Cosmetics] Total equipped:",
                index
            );

            console.log("========== END COSMETICS ==========");

            sendNotification(
                `Logged ${index} equipped cosmetics`
            );

        } catch (e) {
            console.log(
                "[Cosmetics] ERROR:",
                e
            );

            sendNotification(
                "Cosmetic dump failed"
            );
        }
    },

    isTogglable: false,

    toolTip:
        "Logs the IDs of cosmetics currently equipped by you."
}),

new ButtonInfo({
    buttonText: "Clear all huts [M]",
    method: () => {
        const StatManager = Object.method("FindObjectsOfType")
            .inflate(AssemblyCSharp.class("ContinuumXR.Ug._Scripts.Housing.HutController"))
            .invoke();

        for (let i = 0; i < StatManager.length; i++) {
            AssemblyCSharp.class("ContinuumXR.Ug._Scripts.ZoneManager")
                .field("<Instance>k__BackingField")
                .value
                .method("RPC_ClearHutSlot")
                .invoke(i);
        }
    },
    isTogglable: false,
    toolTip: "Clears all hut slots."
}),

      new ButtonInfo({
    buttonText: "Claim all huts [TM]",

    method: () => {
        try {
            const HutController = AssemblyCSharp.class(
                "ContinuumXR.Ug._Scripts.Housing.HutController"
            );

            const huts = Object
                .method("FindObjectsOfType")
                .inflate(HutController)
                .invoke();

            const ZoneManager = AssemblyCSharp.class(
                "ContinuumXR.Ug._Scripts.ZoneManager"
            );

            const zoneInstance = ZoneManager
                .field("<Instance>k__BackingField")
                .value;

            if (!zoneInstance) {
                console.log("[UG] ZoneManager instance is null");
                return;
            }

            const localPlayer = getLocalPlayer();

            if (!localPlayer) {
                console.log("[UG] LocalPlayer is null");
                return;
            }

            // Get YOUR actual PlayFab ID
            const GameSessionManager = AssemblyCSharp.class(
                "ContinuumXR.Ug._Scripts.GameSessionManager"
            );

            const myPlayFabId = GameSessionManager
                .field("PlayFabID")
                .value;

            if (!myPlayFabId) {
                console.log("[UG] Local PlayFabID is null");
                return;
            }

            // Get YOUR local name from the local player slot
            const MenuController = AssemblyCSharp.class(
                "ContinuumXR.Ug._Scripts.MenuController"
            );

            const menu = MenuController
                .field("<Instance>k__BackingField")
                .value;

            if (!menu) {
                console.log("[UG] MenuController instance is null");
                return;
            }

            const playersPage = menu
                .field("_playersPageController")
                .value;

            const slots = playersPage
                .field("_playerSlots")
                .value;

            const localSlot = slots.get(0);

            const myPlayerName = localSlot
                .field("_playerName")
                .value;

            const groupByte = zoneInstance
                .method("ResolveLocalGroupMask")
                .invoke();

            console.log(
                "[UG] Local PlayerName:",
                myPlayerName
            );

            console.log(
                "[UG] Local PlayFabID:",
                myPlayFabId
            );

            console.log(
                "[UG] GroupByte:",
                groupByte
            );

            let successCount = 0;

            for (let i = 0; i < huts.length; i++) {
                try {
                    zoneInstance
                        .method("RPC_HutGranted")
                        .invoke(
                            i,
                            myPlayerName,
                            localPlayer,
                            groupByte,
                            myPlayFabId
                        );

                    successCount++;

                    console.log(
                        "[UG] Claimed hut:",
                        i
                    );

                } catch (e) {
                    console.log(
                        "[UG] Hut",
                        i,
                        "failed:",
                        e
                    );
                }
            }

            console.log(
                "[UG] Successfully processed:",
                successCount,
                "/",
                huts.length
            );

        } catch (e) {
            console.log(
                "[UG] Claim all huts ERROR:",
                e
            );
        }
    },

    isTogglable: false,

    toolTip: "Claims all hut slots for the local player."
}),

new ButtonInfo({
    buttonText: "Find PlayFab ID",

    method: () => {
        try {
            const image = Il2Cpp.domain
                .assembly("Assembly-CSharp")
                .image;

            console.log("========== PLAYFAB ID REFERENCES ==========");

            for (const c of image.classes) {
                try {
                    for (const f of c.fields) {
                        try {
                            if (
                                f.name.toLowerCase().includes("playfab") ||
                                f.type.name.toLowerCase().includes("playfab")
                            ) {
                                console.log(
                                    "[FIELD]",
                                    c.name,
                                    "::",
                                    f.name,
                                    "type:",
                                    f.type.name,
                                    "static:",
                                    f.isStatic
                                );
                            }
                        } catch {}
                    }
                } catch {}
            }

            console.log("============================================");

        } catch (e) {
            console.log(
                "[PlayFab Search] ERROR:",
                e
            );
        }
    },

    isTogglable: false,

    toolTip: "Finds classes containing PlayFab ID data."
}),

new ButtonInfo({
    buttonText: "Unlock Staff",
    method: () => {
        const BaseItemSO = AssemblyCSharp.class(
            "ContinuumXR.Ug.BaseItemSO"
        );

        const Resources = Il2Cpp.domain
            .assembly("UnityEngine.CoreModule")
            .image
            .class("UnityEngine.Resources");

        const items = Resources
            .method("FindObjectsOfTypeAll")
            .inflate(BaseItemSO)
            .invoke();

        for (let i = 0; i < items.length; i++) {
            const item = items.get(i);

            try {
                const id = item.method("get_Id").invoke().toString();

                if (id === "Body_PalmR_ShamanStaff") {
                    console.log("[UG] Found Shaman Staff");

                    const PDMClass = AssemblyCSharp.class(
                        "ContinuumXR.Ug._Scripts.PlayerData.PlayerDataManager"
                    );

                    const PDM = PDMClass
                        .method("get_Instance")
                        .invoke();

                    const result = PDM
                        .method("UnlockCosmetic")
                        .invoke(
                            item,
                            Il2Cpp.string("Body_PalmR_ShamanStaff"),
                            Il2Cpp.string("Body")
                        );

                    console.log("[UG] Unlock result:", result);
                    return;
                }
            } catch (_) {}
        }

        console.log("[UG] Shaman Staff BaseItemSO not found");
    },
    isTogglable: false,
    toolTip: "Unlocks the Shaman Staff."
}),

new ButtonInfo({
    buttonText: "Unlock Everything",
    method: () => {
        const BaseItemSO = AssemblyCSharp.class(
            "ContinuumXR.Ug.BaseItemSO"
        );

        const Resources = Il2Cpp.domain
            .assembly("UnityEngine.CoreModule")
            .image
            .class("UnityEngine.Resources");

        const items = Resources
            .method("FindObjectsOfTypeAll")
            .inflate(BaseItemSO)
            .invoke();

        const PDMClass = AssemblyCSharp.class(
            "ContinuumXR.Ug._Scripts.PlayerData.PlayerDataManager"
        );

        const PDM = PDMClass
            .method("get_Instance")
            .invoke();

        if (!PDM) {
            console.log("[UG] PlayerDataManager is null");
            return;
        }

        let unlocked = 0;

        for (let i = 0; i < items.length; i++) {
            try {
                const item = items.get(i);
                const id = item.method("get_Id").invoke();

                if (!id) {
                    continue;
                }

                const result = PDM
                    .method("UnlockCosmetic")
                    .invoke(id);

                if (result) {
                    unlocked++;
                }
            } catch (_) {}
        }

        console.log(
            "[UG] Unlock Everything finished. Successful:",
            unlocked,
            " / ",
            items.length
        );
    },
    isTogglable: false,
    toolTip: "Attempts to unlock every loaded cosmetic."
}),

new ButtonInfo({
    buttonText: "Loot spawner",
    method: () => {
        if (rightTrigger) {
            const staffcontroller = Object.method("FindObjectsOfType")
                .inflate(
                    AssemblyCSharp.class(
                        "ContinuumXR.Ug._Scripts.Inventory.LootSpawner"
                    )
                )
                .invoke();

            const targetTransform = rightHandTransform;
            const targetPosition = rightHandTransform
                .method("get_position")
                .invoke();

            for (let i = 0; i < staffcontroller.length; i++) {
                const staffcontrol = staffcontroller.get(i);

                staffcontrol
                    .method("SpawnLoot")
                    .invoke(targetTransform, targetPosition);
            }
        }

        previousTeleportKey = rightTrigger;
    },
    isTogglable: true,
    toolTip: "Spawns loot at your right hand."
}),

new ButtonInfo({
    buttonText: "Loot Gun",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const gunPointer = gunData.gunPointer;

            if (rightTrigger && !perviousTeleportKey) {
                const targetTransform = getTransform(gunPointer);
                const targetPosition = targetTransform
                    .method("get_position")
                    .invoke();

                const staffcontroller = Object.method("FindObjectsOfType")
                    .inflate(
                        AssemblyCSharp.class(
                            "ContinuumXR.Ug._Scripts.Inventory.LootSpawner"
                        )
                    )
                    .invoke();

                for (let i = 0; i < staffcontroller.length; i++) {
                    const staffcontrol = staffcontroller.get(i);

                    staffcontrol
                        .method("SpawnLoot")
                        .invoke(targetTransform, targetPosition);
                }
            }
        }

        perviousTeleportKey = rightTrigger;
    },
    toolTip: "Spawns loot where your gun aims."
}),

new ButtonInfo({
        buttonText: "Kill all players [M]",
        method: () => {
          const chickens = Object.method("FindObjectsOfType").inflate(AssemblyCSharp.class("ContinuumXR.Ug._Scripts.DamageSystem.NetDamageableUg")).invoke();
          for (let i = 0; i < chickens.length; i++) {
              const chicken = chickens.get(i);
              
              chicken.method("RPC_TakeDamage").invoke(900, [0.0, 999.0, 0.0], 100, [0.0, 999.0, 0.0], Il2Cpp.string(""));
          }
        },
        isTogglable: false,
        toolTip: "Use Grips to spawn platforms under your hands."
      }),

new ButtonInfo({
  buttonText: "Give 1 Level To Equipped Dino",
  method: () => giveLevelsToEquippedDino(1),
  isTogglable: false,
  toolTip: "Levels up the dino you currently have out by one."
}),

    ],

    [ // OP Mods [4]
      new ButtonInfo({
        buttonText: "Exit",
        method: () => currentCategory = 0,
        isTogglable: false,
        toolTip: "Returns you back to the main category."
      }),
      
      new ButtonInfo({
  buttonText: "Add 10000 On Each Currency",
  method: () => {
    const allCurrencies = Resources.method("FindObjectsOfTypeAll").inflate(CurrencySO).invoke();

    if (NugStationInstance != null) {
      for (const currency of allCurrencies) {
        const name = currency.method("get_name").invoke();
        NugStationInstance.method("TryGrantCurrency").invoke(currency, 10000);
        console.log("Found these Currencys:", name)
      }
      sendNotification("All currencies maxed!");
    }
  },
  isTogglable: false,
  toolTip: "Gives you max of all currencies"
}),

new ButtonInfo({
    buttonText: "Give self 1000 nuggets",
    method: () => {
        const PlayerDataManager = AssemblyCSharp.class(
            "ContinuumXR.Ug._Scripts.PlayerData.PlayerDataManager"
        );

        const instance = PlayerDataManager
            .field("<Instance>k__BackingField")
            .value;

        instance.method("AddCurrency").invoke(
            Il2Cpp.string("nugs"),
            1000,
            0
        );
    },
    isTogglable: false,
    toolTip: "Adds 1000 nuggets."
}),

new ButtonInfo({
    buttonText: "Give self 1000000 nuggets",
    method: () => {
        const PlayerDataManager = AssemblyCSharp.class(
            "ContinuumXR.Ug._Scripts.PlayerData.PlayerDataManager"
        );

        const instance = PlayerDataManager
            .field("<Instance>k__BackingField")
            .value;

        instance.method("AddCurrency").invoke(
            Il2Cpp.string("nugs"),
            1000000,
            0
        );
    },
    isTogglable: false,
    toolTip: "Adds 1000 nuggets."
}),

    ],
    [ // Spawner Mods [4]
      new ButtonInfo({
        buttonText: "Exit",
        method: () => currentCategory = 0,
        isTogglable: false,
        toolTip: "Returns you back to the main category."
      }),

      new ButtonInfo({
    buttonText: "Give Every Dino",
    method: () => {
        console.log("yuup");

        // Titans
        spawnDino("Dino_Titan01", 1); // Magmadon
        spawnDino("Dino_Titan02", 1); // Triskelitops
        spawnDino("Dino_Titan03", 1); // Cryodon
        spawnDino("Dino_Titan04", 1); // Crystadon
        spawnDino("Dino_Titan05", 1); // Skeledon

        // Titan Gliders
        spawnDino("Dino_TitanGlider01", 1); // Flaptor
        spawnDino("Dino_TitanGlider02", 1); // Ballrug

        // Titan Hydro
        spawnDino("Dino_TitanHydro02", 1); // Mosasugus

        // Super Titan
        spawnDino("Dino_TitanSuper01", 1); // Skelemagmon

        // Hunters
        spawnDino("Dino_Hunter01", 1); // Newbiesaurus
        spawnDino("Dino_Hunter02", 1); // Razorclaw
        spawnDino("Dino_Hunter03", 1); // Chadalodon
        spawnDino("Dino_Hunter04", 1); // Chompasaurus
        spawnDino("Dino_Hunter05", 1); // Beastasaur
        spawnDino("Dino_Hunter06", 1); // Raptoe
        spawnDino("Dino_Hunter07", 1); // Tyrugosaurus
        spawnDino("Dino_Hunter08", 1); // Chilladon
        spawnDino("Dino_Hunter09", 1); // Dilophosugus
        spawnDino("Dino_Hunter10", 1); // Unkylosaurus
        spawnDino("Dino_Hunter11", 1); // Cryolophosugus
        spawnDino("Dino_Hunter12", 1); // Prugator
        spawnDino("Dino_Hunter13", 1); // Tuffaluffagus

        // Tanks
        spawnDino("Dino_Tank01", 1); // Torknash
        spawnDino("Dino_Tank02", 1); // Mammothor
        spawnDino("Dino_Tank03", 1); // Gertiesaur
        spawnDino("Dino_Tank04", 1); // Shelldon
        spawnDino("Dino_Tank05", 1); // Grugadon
        spawnDino("Dino_Tank06", 1); // Uglisaur
        spawnDino("Dino_Tank07", 1); // Aurasaur
        spawnDino("Dino_Tank08", 1); // Uguanadon
        spawnDino("Dino_Tank09", 1); // Xenodon
        spawnDino("Dino_Tank10", 1); // TheRizzosaurus
        spawnDino("Dino_Tank11", 1); // Parabonk

        // Gliders
        spawnDino("Dino_Glider01", 1); // Swoopjaw
        spawnDino("Dino_Glider02", 1); // Terrordactyl
        spawnDino("Dino_Glider03", 1); // Dragadon
        spawnDino("Dino_Glider04", 1); // Diemorphugon
        spawnDino("Dino_Glider05", 1); // Eagladon
        spawnDino("Dino_Glider06", 1); // Kragosoar

        // Hydro
        spawnDino("Dino_Hydro01", 1); // Spinosugus
        spawnDino("Dino_Hydro03", 1); // Hammerhug
        spawnDino("Dino_Hydro04", 1); // Kronosugus
        spawnDino("Dino_Hydro05", 1); // Grogfin

        // Hybrids
        spawnDino("Dino_Hybrid01", 1); // Chugadon
        spawnDino("Dino_Hybrid02", 1); // Chomamasaur
        spawnDino("Dino_Hybrid03", 1); // Gertie Rex
        spawnDino("Dino_Hybrid04", 1); // UGlitoe
        spawnDino("Dino_Hybrid05", 1); // Swoopclaw
        spawnDino("Dino_Hybrid06", 1); // Sugnash
        spawnDino("Dino_Hybrid07", 1); // Shelladactyl
        spawnDino("Dino_Hybrid08", 1); // Xugator
        spawnDino("Dino_Hybrid09", 1); // Spinybeast
        spawnDino("Dino_Hybrid10", 1); // Aurasuffagus
        spawnDino("Dino_Hybrid11", 1); // Hammerhunk
        spawnDino("Dino_Hybrid12", 1); // Finasoar

        // Climber
        spawnDino("Dino_Climber01", 1); // Varugtyl

        // Tutorial
        spawnDino("Dino_Tutorial", 1); // Tutorial Razorclaw

        console.log("========== 57 DINOS GIVEN ==========");
        sendNotification("Gave 1 of every dino!");
    },
    isTogglable: false,
    toolTip: "Gives you 1 of every dinosaur."
}),

new ButtonInfo({
    buttonText: "Give 100 Of Every Dino",
    method: () => {
        spawnDino("Dino_Titan01", 100);
        spawnDino("Dino_Titan02", 100);
        spawnDino("Dino_Titan03", 100);
        spawnDino("Dino_Titan04", 100);
        spawnDino("Dino_Titan05", 100);

        spawnDino("Dino_TitanGlider01", 100);
        spawnDino("Dino_TitanGlider02", 100);
        spawnDino("Dino_TitanHydro02", 100);
        spawnDino("Dino_TitanSuper01", 100);

        spawnDino("Dino_Hunter01", 100);
        spawnDino("Dino_Hunter02", 100);
        spawnDino("Dino_Hunter03", 100);
        spawnDino("Dino_Hunter04", 100);
        spawnDino("Dino_Hunter05", 100);
        spawnDino("Dino_Hunter06", 100);
        spawnDino("Dino_Hunter07", 100);
        spawnDino("Dino_Hunter08", 100);
        spawnDino("Dino_Hunter09", 100);
        spawnDino("Dino_Hunter10", 100);
        spawnDino("Dino_Hunter11", 100);
        spawnDino("Dino_Hunter12", 100);
        spawnDino("Dino_Hunter13", 100);

        spawnDino("Dino_Tank01", 100);
        spawnDino("Dino_Tank02", 100);
        spawnDino("Dino_Tank03", 100);
        spawnDino("Dino_Tank04", 100);
        spawnDino("Dino_Tank05", 100);
        spawnDino("Dino_Tank06", 100);
        spawnDino("Dino_Tank07", 100);
        spawnDino("Dino_Tank08", 100);
        spawnDino("Dino_Tank09", 100);
        spawnDino("Dino_Tank10", 100);
        spawnDino("Dino_Tank11", 100);

        spawnDino("Dino_Glider01", 100);
        spawnDino("Dino_Glider02", 100);
        spawnDino("Dino_Glider03", 100);
        spawnDino("Dino_Glider04", 100);
        spawnDino("Dino_Glider05", 100);
        spawnDino("Dino_Glider06", 100);

        spawnDino("Dino_Hydro01", 100);
        spawnDino("Dino_Hydro03", 100);
        spawnDino("Dino_Hydro04", 100);
        spawnDino("Dino_Hydro05", 100);

        spawnDino("Dino_Hybrid01", 100);
        spawnDino("Dino_Hybrid02", 100);
        spawnDino("Dino_Hybrid03", 100);
        spawnDino("Dino_Hybrid04", 100);
        spawnDino("Dino_Hybrid05", 100);
        spawnDino("Dino_Hybrid06", 100);
        spawnDino("Dino_Hybrid07", 100);
        spawnDino("Dino_Hybrid08", 100);
        spawnDino("Dino_Hybrid09", 100);
        spawnDino("Dino_Hybrid10", 100);
        spawnDino("Dino_Hybrid11", 100);
        spawnDino("Dino_Hybrid12", 100);

        spawnDino("Dino_Climber01", 100);
        spawnDino("Dino_Tutorial", 100);

        console.log("========== 100 OF EVERY DINO ==========");
        sendNotification("Gave 100 of every dino!");
    },
    isTogglable: false,
    toolTip: "Gives 100 of every dinosaur."
}),

      new ButtonInfo({
    buttonText: "Spawn Newbiesaurus",
    method: () => { spawnDino("Dino_Hunter01", 1); },
    isTogglable: false,
    toolTip: "Spawns a Newbiesaurus."
}),

new ButtonInfo({
    buttonText: "Spawn Razorclaw",
    method: () => { spawnDino("Dino_Hunter02", 1); },
    isTogglable: false,
    toolTip: "Spawns a Razorclaw."
}),

new ButtonInfo({
    buttonText: "Spawn Chadalodon",
    method: () => { spawnDino("Dino_Hunter03", 1); },
    isTogglable: false,
    toolTip: "Spawns a Chadalodon."
}),

new ButtonInfo({
    buttonText: "Spawn Chompasaurus",
    method: () => { spawnDino("Dino_Hunter04", 1); },
    isTogglable: false,
    toolTip: "Spawns a Chompasaurus."
}),

new ButtonInfo({
    buttonText: "Spawn Beastasaur",
    method: () => { spawnDino("Dino_Hunter05", 1); },
    isTogglable: false,
    toolTip: "Spawns a Beastasaur."
}),

new ButtonInfo({
    buttonText: "Spawn Raptoe",
    method: () => { spawnDino("Dino_Hunter06", 1); },
    isTogglable: false,
    toolTip: "Spawns a Raptoe."
}),

new ButtonInfo({
    buttonText: "Spawn Tyrugosaurus",
    method: () => { spawnDino("Dino_Hunter07", 1); },
    isTogglable: false,
    toolTip: "Spawns a Tyrugosaurus."
}),

new ButtonInfo({
    buttonText: "Spawn Chilladon",
    method: () => { spawnDino("Dino_Hunter08", 1); },
    isTogglable: false,
    toolTip: "Spawns a Chilladon."
}),

new ButtonInfo({
    buttonText: "Spawn Dilophosugus",
    method: () => { spawnDino("Dino_Hunter09", 1); },
    isTogglable: false,
    toolTip: "Spawns a Dilophosugus."
}),

new ButtonInfo({
    buttonText: "Spawn Unkylosaurus",
    method: () => { spawnDino("Dino_Hunter10", 1); },
    isTogglable: false,
    toolTip: "Spawns a Unkylosaurus."
}),

new ButtonInfo({
    buttonText: "Spawn Cryolophosugus",
    method: () => { spawnDino("Dino_Hunter11", 1); },
    isTogglable: false,
    toolTip: "Spawns a Cryolophosugus."
}),

new ButtonInfo({
    buttonText: "Spawn Prugator",
    method: () => { spawnDino("Dino_Hunter12", 1); },
    isTogglable: false,
    toolTip: "Spawns a Prugator."
}),

new ButtonInfo({
    buttonText: "Spawn Tuffaluffagus",
    method: () => { spawnDino("Dino_Hunter13", 1); },
    isTogglable: false,
    toolTip: "Spawns a Tuffaluffagus."
}),


new ButtonInfo({
    buttonText: "Spawn Torknash",
    method: () => { spawnDino("Dino_Tank01", 1); },
    isTogglable: false,
    toolTip: "Spawns a Torknash."
}),

new ButtonInfo({
    buttonText: "Spawn Mammothor",
    method: () => { spawnDino("Dino_Tank02", 1); },
    isTogglable: false,
    toolTip: "Spawns a Mammothor."
}),

new ButtonInfo({
    buttonText: "Spawn Gertiesaur",
    method: () => { spawnDino("Dino_Tank03", 1); },
    isTogglable: false,
    toolTip: "Spawns a Gertiesaur."
}),

new ButtonInfo({
    buttonText: "Spawn Shelldon",
    method: () => { spawnDino("Dino_Tank04", 1); },
    isTogglable: false,
    toolTip: "Spawns a Shelldon."
}),

new ButtonInfo({
    buttonText: "Spawn Grugadon",
    method: () => { spawnDino("Dino_Tank05", 1); },
    isTogglable: false,
    toolTip: "Spawns a Grugadon."
}),

new ButtonInfo({
    buttonText: "Spawn Uglisaur",
    method: () => { spawnDino("Dino_Tank06", 1); },
    isTogglable: false,
    toolTip: "Spawns a Uglisaur."
}),

new ButtonInfo({
    buttonText: "Spawn Aurasaur",
    method: () => { spawnDino("Dino_Tank07", 1); },
    isTogglable: false,
    toolTip: "Spawns an Aurasaur."
}),

new ButtonInfo({
    buttonText: "Spawn Uguanadon",
    method: () => { spawnDino("Dino_Tank08", 1); },
    isTogglable: false,
    toolTip: "Spawns a Uguanadon."
}),

new ButtonInfo({
    buttonText: "Spawn Xenodon",
    method: () => { spawnDino("Dino_Tank09", 1); },
    isTogglable: false,
    toolTip: "Spawns a Xenodon."
}),

new ButtonInfo({
    buttonText: "Spawn TheRizzosaurus",
    method: () => { spawnDino("Dino_Tank10", 1); },
    isTogglable: false,
    toolTip: "Spawns a TheRizzosaurus."
}),

new ButtonInfo({
    buttonText: "Spawn Parabonk",
    method: () => { spawnDino("Dino_Tank11", 1); },
    isTogglable: false,
    toolTip: "Spawns a Parabonk."
}),


new ButtonInfo({
    buttonText: "Spawn Swoopjaw",
    method: () => { spawnDino("Dino_Glider01", 1); },
    isTogglable: false,
    toolTip: "Spawns a Swoopjaw."
}),

new ButtonInfo({
    buttonText: "Spawn Terrordactyl",
    method: () => { spawnDino("Dino_Glider02", 1); },
    isTogglable: false,
    toolTip: "Spawns a Terrordactyl."
}),

new ButtonInfo({
    buttonText: "Spawn Dragadon",
    method: () => { spawnDino("Dino_Glider03", 1); },
    isTogglable: false,
    toolTip: "Spawns a Dragadon."
}),

new ButtonInfo({
    buttonText: "Spawn Diemorphugon",
    method: () => { spawnDino("Dino_Glider04", 1); },
    isTogglable: false,
    toolTip: "Spawns a Diemorphugon."
}),

new ButtonInfo({
    buttonText: "Spawn Eagladon",
    method: () => { spawnDino("Dino_Glider05", 1); },
    isTogglable: false,
    toolTip: "Spawns an Eagladon."
}),

new ButtonInfo({
    buttonText: "Spawn Kragosoar",
    method: () => { spawnDino("Dino_Glider06", 1); },
    isTogglable: false,
    toolTip: "Spawns a Kragosoar."
}),


new ButtonInfo({
    buttonText: "Spawn Spinosugus",
    method: () => { spawnDino("Dino_Hydro01", 1); },
    isTogglable: false,
    toolTip: "Spawns a Spinosugus."
}),

new ButtonInfo({
    buttonText: "Spawn Hammerhug",
    method: () => { spawnDino("Dino_Hydro03", 1); },
    isTogglable: false,
    toolTip: "Spawns a Hammerhug."
}),

new ButtonInfo({
    buttonText: "Spawn Kronosugus",
    method: () => { spawnDino("Dino_Hydro04", 1); },
    isTogglable: false,
    toolTip: "Spawns a Kronosugus."
}),

new ButtonInfo({
    buttonText: "Spawn Grogfin",
    method: () => { spawnDino("Dino_Hydro05", 1); },
    isTogglable: false,
    toolTip: "Spawns a Grogfin."
}),


new ButtonInfo({
    buttonText: "Spawn Chugadon",
    method: () => { spawnDino("Dino_Hybrid01", 1); },
    isTogglable: false,
    toolTip: "Spawns a Chugadon."
}),

new ButtonInfo({
    buttonText: "Spawn Chomamasaur",
    method: () => { spawnDino("Dino_Hybrid02", 1); },
    isTogglable: false,
    toolTip: "Spawns a Chomamasaur."
}),

new ButtonInfo({
    buttonText: "Spawn Gertie Rex",
    method: () => { spawnDino("Dino_Hybrid03", 1); },
    isTogglable: false,
    toolTip: "Spawns a Gertie Rex."
}),

new ButtonInfo({
    buttonText: "Spawn UGlitoe",
    method: () => { spawnDino("Dino_Hybrid04", 1); },
    isTogglable: false,
    toolTip: "Spawns a UGlitoe."
}),

new ButtonInfo({
    buttonText: "Spawn Swoopclaw",
    method: () => { spawnDino("Dino_Hybrid05", 1); },
    isTogglable: false,
    toolTip: "Spawns a Swoopclaw."
}),

new ButtonInfo({
    buttonText: "Spawn Sugnash",
    method: () => { spawnDino("Dino_Hybrid06", 1); },
    isTogglable: false,
    toolTip: "Spawns a Sugnash."
}),

new ButtonInfo({
    buttonText: "Spawn Shelladactyl",
    method: () => { spawnDino("Dino_Hybrid07", 1); },
    isTogglable: false,
    toolTip: "Spawns a Shelladactyl."
}),

new ButtonInfo({
    buttonText: "Spawn Xugator",
    method: () => { spawnDino("Dino_Hybrid08", 1); },
    isTogglable: false,
    toolTip: "Spawns a Xugator."
}),

new ButtonInfo({
    buttonText: "Spawn Spinybeast",
    method: () => { spawnDino("Dino_Hybrid09", 1); },
    isTogglable: false,
    toolTip: "Spawns a Spinybeast."
}),

new ButtonInfo({
    buttonText: "Spawn Aurasuffagus",
    method: () => { spawnDino("Dino_Hybrid10", 1); },
    isTogglable: false,
    toolTip: "Spawns an Aurasuffagus."
}),

new ButtonInfo({
    buttonText: "Spawn Hammerhunk",
    method: () => { spawnDino("Dino_Hybrid11", 1); },
    isTogglable: false,
    toolTip: "Spawns a Hammerhunk."
}),

new ButtonInfo({
    buttonText: "Spawn Finasoar",
    method: () => { spawnDino("Dino_Hybrid12", 1); },
    isTogglable: false,
    toolTip: "Spawns a Finasoar."
}),


new ButtonInfo({
    buttonText: "Spawn Magmadon",
    method: () => { spawnDino("Dino_Titan01", 1); },
    isTogglable: false,
    toolTip: "Spawns a Magmadon."
}),

new ButtonInfo({
    buttonText: "Spawn Triskelitops",
    method: () => { spawnDino("Dino_Titan02", 1); },
    isTogglable: false,
    toolTip: "Spawns a Triskelitops."
}),

new ButtonInfo({
    buttonText: "Spawn Cryodon",
    method: () => { spawnDino("Dino_Titan03", 1); },
    isTogglable: false,
    toolTip: "Spawns a Cryodon."
}),

new ButtonInfo({
    buttonText: "Spawn Crystadon",
    method: () => { spawnDino("Dino_Titan04", 1); },
    isTogglable: false,
    toolTip: "Spawns a Crystadon."
}),

new ButtonInfo({
    buttonText: "Spawn Skeledon",
    method: () => { spawnDino("Dino_Titan05", 1); },
    isTogglable: false,
    toolTip: "Spawns a Skeledon."
}),


new ButtonInfo({
    buttonText: "Spawn Flaptor",
    method: () => { spawnDino("Dino_TitanGlider01", 1); },
    isTogglable: false,
    toolTip: "Spawns a Flaptor."
}),

new ButtonInfo({
    buttonText: "Spawn Ballrug",
    method: () => { spawnDino("Dino_TitanGlider02", 1); },
    isTogglable: false,
    toolTip: "Spawns a Ballrug."
}),

new ButtonInfo({
    buttonText: "Spawn Mosasugus",
    method: () => { spawnDino("Dino_TitanHydro02", 1); },
    isTogglable: false,
    toolTip: "Spawns a Mosasugus."
}),

new ButtonInfo({
    buttonText: "Spawn Skelemagmon",
    method: () => { spawnDino("Dino_TitanSuper01", 1); },
    isTogglable: false,
    toolTip: "Spawns a Skelemagmon."
}),

new ButtonInfo({
    buttonText: "Give 100 Skelemagmon",
    method: () => {
        spawnEggByName("Dino_TitanSuper01", 100);
    },
    isTogglable: false,
    toolTip: "Gives you 100 Xenodon eggs."
}),

new ButtonInfo({
    buttonText: "Give 1000 Skelemagmon",
    method: () => {
        spawnEggByName("Dino_TitanSuper01", 1000);
    },
    isTogglable: false,
    toolTip: "Gives you 100 Xenodon eggs."
}),

new ButtonInfo({
    buttonText: "Give 10000 Skelemagmon",
    method: () => {
        spawnEggByName("Dino_TitanSuper01", 10000);
    },
    isTogglable: false,
    toolTip: "Gives you 100 Xenodon eggs."
}),


new ButtonInfo({
    buttonText: "Spawn Varugtyl",
    method: () => { spawnDino("Dino_Climber01", 1); },
    isTogglable: false,
    toolTip: "Spawns a Varugtyl."
}),

new ButtonInfo({
    buttonText: "Spawn Tutorial Razorclaw",
    method: () => { spawnDino("Dino_Tutorial", 1); },
    isTogglable: false,
    toolTip: "Spawns the Tutorial Razorclaw."
}),

   ],
   [
       new ButtonInfo({
        buttonText: "Exit",
        method: () => currentCategory = 0,
        isTogglable: false,
        toolTip: "Returns you back to the main category."
      }),

new ButtonInfo({
  buttonText: "Spawn Newbiesaurus Egg",
  method: () => { spawnEggByName("Hunter01 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Newbiesaurus egg (Hunter01 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Razorclaw Egg",
  method: () => { spawnEggByName("Hunter02 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Razorclaw egg (Hunter02 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Chadalodon Egg",
  method: () => { spawnEggByName("Hunter03 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Chadalodon egg (Hunter03 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Chompasaurus Egg",
  method: () => { spawnEggByName("Hunter04 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Chompasaurus egg (Hunter04 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Beastasaur Egg",
  method: () => { spawnEggByName("Hunter05 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Beastasaur egg (Hunter05 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Raptoe Egg",
  method: () => { spawnEggByName("Hunter06 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Raptoe egg (Hunter06 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Tyrugosaurus Egg",
  method: () => { spawnEggByName("Hunter07 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Tyrugosaurus egg (Hunter07 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Chilladon Egg",
  method: () => { spawnEggByName("Hunter08 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Chilladon egg (Hunter08 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Dilophosugus Egg",
  method: () => { spawnEggByName("Hunter09 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Dilophosugus egg (Hunter09 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Unkylosaurus Egg",
  method: () => { spawnEggByName("Hunter10 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Unkylosaurus egg (Hunter10 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Cryolophosugus Egg",
  method: () => { spawnEggByName("Hunter11 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Cryolophosugus egg (Hunter11 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Prugator Egg",
  method: () => { spawnEggByName("Hunter12 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Prugator egg (Hunter12 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Tuffaluffagus Egg",
  method: () => { spawnEggByName("Hunter13 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Tuffaluffagus egg (Hunter13 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Torknash Egg",
  method: () => { spawnEggByName("Tank01 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Torknash egg (Tank01 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Mammothor Egg",
  method: () => { spawnEggByName("Tank02 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Mammothor egg (Tank02 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Gertiesaur Egg",
  method: () => { spawnEggByName("Tank03 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Gertiesaur egg (Tank03 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Shelldon Egg",
  method: () => { spawnEggByName("Tank04 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Shelldon egg (Tank04 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Grugadon Egg",
  method: () => { spawnEggByName("Tank05 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Grugadon egg (Tank05 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Uglisaur Egg",
  method: () => { spawnEggByName("Tank06 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Uglisaur egg (Tank06 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Aurasaur Egg",
  method: () => { spawnEggByName("Tank07 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Aurasaur egg (Tank07 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Uguanadon Egg",
  method: () => { spawnEggByName("Tank08 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Uguanadon egg (Tank08 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Xenodon Egg",
  method: () => { spawnEggByName("Tank09 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Xenodon egg (Tank09 Egg)."
}),

new ButtonInfo({
    buttonText: "Give 100 Xenodon Eggs",
    method: () => {
        spawnEggByName("Tank09 Egg", 100);
        sendNotification("Gave 100 Xenodon Eggs!");
    },
    isTogglable: false,
    toolTip: "Gives you 100 Xenodon eggs."
}),

new ButtonInfo({
    buttonText: "Give 1000 Xenodon Eggs",
    method: () => {
        spawnEggByName("Tank09 Egg", 1000);
        sendNotification("Gave 100 Xenodon Eggs!");
    },
    isTogglable: false,
    toolTip: "Gives you 100 Xenodon eggs."
}),

new ButtonInfo({
    buttonText: "Give 10000 Xenodon Eggs",
    method: () => {
        spawnEggByName("Tank09 Egg", 10000);
        sendNotification("Gave 100 Xenodon Eggs!");
    },
    isTogglable: false,
    toolTip: "Gives you 100 Xenodon eggs."
}),

new ButtonInfo({
  buttonText: "Spawn TheRizzosaurus Egg",
  method: () => { spawnEggByName("Tank10 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a TheRizzosaurus egg (Tank10 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Swoopjaw Egg",
  method: () => { spawnEggByName("Glider01 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Swoopjaw egg (Glider01 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Terrordactyl Egg",
  method: () => { spawnEggByName("Glider02 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Terrordactyl egg (Glider02 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Dragadon Egg",
  method: () => { spawnEggByName("Glider03 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Dragadon egg (Glider03 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Diemorphugon Egg",
  method: () => { spawnEggByName("Glider04 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Diemorphugon egg (Glider04 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Eagladon Egg",
  method: () => { spawnEggByName("Glider05 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Eagladon egg (Glider05 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Kragosoar Egg",
  method: () => { spawnEggByName("Glider06 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Kragosoar egg (Glider06 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Spinosugus Egg",
  method: () => { spawnEggByName("Hydro01 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Spinosugus egg (Hydro01 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Hammerhug Egg",
  method: () => { spawnEggByName("Hydro03 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Hammerhug egg (Hydro03 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Kronosugus Egg",
  method: () => { spawnEggByName("Hydro04 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Kronosugus egg (Hydro04 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Grogfin Egg",
  method: () => { spawnEggByName("Hydro05 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Grogfin egg (Hydro05 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Chugadon Egg",
  method: () => { spawnEggByName("Hybrid01 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Chugadon egg (Hybrid01 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Chomamasaur Egg",
  method: () => { spawnEggByName("Hybrid02 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Chomamasaur egg (Hybrid02 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Gertie Rex Egg",
  method: () => { spawnEggByName("Hybrid03 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Gertie Rex egg (Hybrid03 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn UGlitoe Egg",
  method: () => { spawnEggByName("Hybrid04 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a UGlitoe egg (Hybrid04 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Swoopclaw Egg",
  method: () => { spawnEggByName("Hybrid05 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Swoopclaw egg (Hybrid05 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Sugnash Egg",
  method: () => { spawnEggByName("Hybrid06 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Sugnash egg (Hybrid06 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Shelladactyl Egg",
  method: () => { spawnEggByName("Hybrid07 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Shelladactyl egg (Hybrid07 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Xugator Egg",
  method: () => { spawnEggByName("Hybrid08 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Xugator egg (Hybrid08 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Spinybeast Egg",
  method: () => { spawnEggByName("Hybrid09 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Spinybeast egg (Hybrid09 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Aurasuffagus Egg",
  method: () => { spawnEggByName("Hybrid10 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Aurasuffagus egg (Hybrid10 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Hammerhunk Egg",
  method: () => { spawnEggByName("Hybrid11 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Hammerhunk egg (Hybrid11 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Finasoar Egg",
  method: () => { spawnEggByName("Hybrid12 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Finasoar egg (Hybrid12 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Magmadon Egg",
  method: () => { spawnEggByName("Titan01 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Magmadon egg (Titan01 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Triskelitops Egg",
  method: () => { spawnEggByName("Titan02 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Triskelitops egg (Titan02 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Cryodon Egg",
  method: () => { spawnEggByName("Titan03 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Cryodon egg (Titan03 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Crystadon Egg",
  method: () => { spawnEggByName("Titan04 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Crystadon egg (Titan04 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Skeledon Egg",
  method: () => { spawnEggByName("Titan05 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Skeledon egg (Titan05 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Flaptor Egg",
  method: () => { spawnEggByName("TitanGlider01 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Flaptor egg (TitanGlider01 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Ballrug Egg",
  method: () => { spawnEggByName("TitanGlider02 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Ballrug egg (TitanGlider02 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Mosasugus Egg",
  method: () => { spawnEggByName("TitanHydro02 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Mosasugus egg (TitanHydro02 Egg)."
}),

new ButtonInfo({
  buttonText: "Spawn Skelemagmon Egg",
  method: () => { spawnEggByName("TitanSuper01 Egg", 1); },
  isTogglable: false,
  toolTip: "Spawns a Skelemagmon egg (TitanSuper01 Egg)."
}),

new ButtonInfo({
    buttonText: "Spawn TRex Egg",
    method: () => {
        spawnEggByName("crafted01", 1);
    },
    isTogglable: false,
    toolTip: "Spawns a TRex egg."
}),


   ],
  ];

  let buttonMap: Map<string, ButtonInfo> = new Map();
  buttons.flat().forEach(button => {
    buttonMap.set(button.buttonText, button);
  });

  function getIndex(buttonText: string): ButtonInfo {
    return buttonMap.get(buttonText); 
  }

  // Every dino that reaches your inventory - spawn buttons, hatched eggs, trades -
  // goes through AddDinosaur, so hooking it here is what makes "Lvl 100 On Spawn"
  // cover all of them instead of just the Spawn Dinos category.
  PlayerDataManager.method("AddDinosaur", 4).implementation = function (definition, eggData, isBetaEgg, skipImmediateSave) {
    const dinoData = this.method("AddDinosaur", 4).invoke(definition, eggData, isBetaEgg, skipImmediateSave);

    if (!lvl100OnSpawn || dinoData == null || dinoData.isNull())
      return dinoData;

    try {
      const stats = dinoData.field("CurrentStats").value;
      stats.field("Level").value = SPAWN_LEVEL;

      // Leave XP sitting at the requirement for the level so the bar reads full
      // rather than empty, matching what the level up path does.
      try {
        stats.field("XP").value = statManagerInstance
          .method("CalculateXpRequirement", 1)
          .invoke(SPAWN_LEVEL);
      } catch (_) {}

      // AddDinosaur already saved the dino at its original level, so write it
      // back out - ShelfItemProgressed (16) is the item progression save flag.
      try {
        const cloudId = dinoData.field("InstanceData").value.field("CloudId").value;
        this.method("AddOrUpdateDinosaur", 5).invoke(cloudId, dinoData, 16, true, true);
      } catch (e) {
        console.log("[UG] lvl 100 on spawn: applied but saving failed " + e);
      }
    } catch (e) {
      console.log("[UG] lvl 100 on spawn failed " + e);
    }

    return dinoData;
  };

  const ButtonActivation = GorillaReportButton.method("OnTriggerEnter");
  ButtonActivation.implementation = function (collider) {
    const rawName = this.method("get_name").invoke().toString();

    if (rawName.length > 1 && rawName[1] == "@"){
      if (collider.handle.equals(referenceCollider.handle)){
        const goName = rawName.substring(2, rawName.length - 1);
        const _time = Time.method("get_time").invoke();
        
        if (_time > buttonClickDelay){
          buttonClickDelay = _time + 0.2;

          const button = getIndex(goName)
          if (button) {
            if (button.isTogglable){
              button.enabled = !button.enabled;

              if (button?.enabled) {
                button.enableMethod?.();
              } else {
                button?.disableMethod?.();
              }

            } else{
              button?.method?.();
            }
            
            reloadMenu();
            playButtonSound();
          }
        }
      }

      return;
    }

    return this.method("OnTriggerEnter").invoke(collider);
  };

  const LateUpdate = GTPlayer.method("Update");

  let updateHookLogged = false;

  LateUpdate.implementation = function () {

    if (!updateHookLogged) {
      updateHookLogged = true;
      console.log("[UG] Update hook is live");
    }

    OVRInputHandler.update();
    
    leftPrimary = OVRInputHandler.leftControllerPrimaryButton
    leftSecondary = OVRInputHandler.leftControllerSecondaryButton;

    rightPrimary = OVRInputHandler.rightControllerPrimaryButton;
    rightSecondary = OVRInputHandler.rightControllerSecondaryButton;

    leftGrab = OVRInputHandler.leftGrab;
    rightGrab = OVRInputHandler.rightGrab;

    leftTrigger = OVRInputHandler.leftControllerTriggerButton;
    rightTrigger = OVRInputHandler.rightControllerTriggerButton; // XR INPUT DONT DELETE

    deltaTime = Time.method("get_deltaTime").invoke();
    time = Time.method("get_time").invoke();

    if (leftPrimary)
    {
      if (currentNotification != "" && time > notifactionResetTime)
        reloadMenu();

      if (menu == null)
      {
        renderMenu();
      } else {
        recenterMenu();
      }
    } else {
      if (menu != null){
        Destroy(menu);
        menu = null;
      }
    } 

    if (menu == null){
      if (reference != null){
        Destroy(reference);
        reference = null;
      }
    } else {
      if (reference == null){
        renderReference();
      }
    }

    try {
      if (GunPointer != null){
        if (!(GunPointer.method("get_activeSelf").invoke())){
          Destroy(GunPointer);
          GunPointer = null;
        }
        else
          GunPointer.method("SetActive").invoke(false);
      }
      
      let lineObj = GunLine.method("get_gameObject").invoke();
      if (lineObj != null){
        if (!(lineObj.method("get_activeSelf").invoke())){
          Destroy(lineObj);
          GunLine = null;
        }
        else
          lineObj.method("SetActive").invoke(false);
      }
    } catch {}

    // Force Trade is a one shot button but the sequence it kicks off is spread
    // over several frames, so it needs a tick of its own.
    try {
      forceTradeTick();
    } catch (error) {
      forceTradeStage = 0;
      forceTradeStation = null;
      forceTradeTheirItems = [];
      console.error("[UG] force trade tick blew up:", error);
    }

    buttons.flat()
      .filter(button => button.enabled)
      .forEach(button => {
        if (button.method) {
          try {
            button.method();
          } catch (error) {
            console.error(`Error executing method for button '${button.buttonText || 'unnamed'}':`, error); 
            console.error('Error stack:', error.stack);
            console.error('Button object:', button);

            if (error.stack) {
              const stackLines = error.stack.split('\n');
              if (stackLines.length > 1) {
                console.error('Error occurred at:', stackLines[1].trim());
              }
            }
          }
        }
      });

    return LateUpdate.invoke();
  };

  console.log(`
 
     Skids UG Menu loaded!
     
`);

}, "main");