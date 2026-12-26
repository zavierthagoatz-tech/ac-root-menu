(() => {
  var __defProp2 = Object.defineProperty;
  var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames2 = Object.getOwnPropertyNames;
  var __hasOwnProp2 = Object.prototype.hasOwnProperty;
  var __esm2 = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames2(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS2 = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames2(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps2 = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames2(from))
        if (!__hasOwnProp2.call(to, key) && key !== except)
          __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);

  // ../../../tmp/frida_mod/node_modules/frida-il2cpp-bridge/dist/index.js
  var dist_exports2 = {};
  function raise2(message) {
    const error = new Error(message);
    error.name = "Il2CppError";
    error.stack = error.stack?.replace(/^(Il2Cpp)?Error/, "\x1B[0m\x1B[38;5;9mil2cpp\x1B[0m")?.replace(/\n    at (.+) \((.+):(.+)\)/, "\x1B[3m\x1B[2m")?.concat("\x1B[0m");
    throw error;
  }
  function warn2(message) {
    globalThis.console.log(`\x1B[38;5;11mil2cpp\x1B[0m: ${message}`);
  }
  function inform2(message) {
    globalThis.console.log(`\x1B[38;5;12mil2cpp\x1B[0m: ${message}`);
  }
  function decorate2(target, decorator, descriptors = Object.getOwnPropertyDescriptors(target)) {
    for (const key in descriptors) {
      descriptors[key] = decorator(target, key, descriptors[key]);
    }
    Object.defineProperties(target, descriptors);
    return target;
  }
  function getter2(target, key, get, decorator) {
    globalThis.Object.defineProperty(target, key, decorator?.(target, key, { get, configurable: true }) ?? { get, configurable: true });
  }
  function lazy2(_, propertyKey, descriptor) {
    const getter3 = descriptor.get;
    if (!getter3) {
      throw new Error("@lazy can only be applied to getter accessors");
    }
    descriptor.get = function() {
      const value = getter3.call(this);
      Object.defineProperty(this, propertyKey, {
        value,
        configurable: descriptor.configurable,
        enumerable: descriptor.enumerable,
        writable: false
      });
      return value;
    };
    return descriptor;
  }
  function addFlippedEntries2(obj) {
    return Object.keys(obj).reduce((obj2, key) => (obj2[obj2[key]] = key, obj2), obj);
  }
  function readNativeIterator2(block) {
    const array = [];
    const iterator = Memory.alloc(Process.pointerSize);
    let handle = block(iterator);
    while (!handle.isNull()) {
      array.push(handle);
      handle = block(iterator);
    }
    return array;
  }
  function readNativeList2(block) {
    const lengthPointer = Memory.alloc(Process.pointerSize);
    const startPointer = block(lengthPointer);
    if (startPointer.isNull()) {
      return [];
    }
    const array = new Array(lengthPointer.readInt());
    for (let i = 0; i < array.length; i++) {
      array[i] = startPointer.add(i * Process.pointerSize).readPointer();
    }
    return array;
  }
  function recycle2(Class) {
    return new Proxy(Class, {
      cache: /* @__PURE__ */ new Map(),
      construct(Target, argArray) {
        const handle = argArray[0].toUInt32();
        if (!this.cache.has(handle)) {
          this.cache.set(handle, new Target(argArray[0]));
        }
        return this.cache.get(handle);
      }
    });
  }
  var __decorate2, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Android2, NativeStruct2, UnityVersion2, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3, Il2Cpp3;
  var init_dist2 = __esm2({
    "../../../tmp/frida_mod/node_modules/frida-il2cpp-bridge/dist/index.js"() {
      "use strict";
      __decorate2 = function(decorators, target, key, desc) {
        var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
        if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
        else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
        return c > 3 && r && Object.defineProperty(target, key, r), r;
      };
      (function(Il2Cpp4) {
        Il2Cpp4.application = {
          /**
           * Gets the data path name of the current application, e.g.
           * `/data/emulated/0/Android/data/com.example.application/files`
           * on Android.
           *
           * **This information is not guaranteed to exist.**
           *
           * ```ts
           * Il2Cpp.perform(() => {
           *     // prints /data/emulated/0/Android/data/com.example.application/files
           *     console.log(Il2Cpp.application.dataPath);
           * });
           * ```
           */
          get dataPath() {
            return unityEngineCall("get_persistentDataPath");
          },
          /**
           * Gets the identifier name of the current application, e.g.
           * `com.example.application` on Android.
           *
           * In case the identifier cannot be retrieved, the main module name is
           * returned instead, which typically is the process name.
           *
           * ```ts
           * Il2Cpp.perform(() => {
           *     // prints com.example.application
           *     console.log(Il2Cpp.application.identifier);
           * });
           * ```
           */
          get identifier() {
            return unityEngineCall("get_identifier") ?? unityEngineCall("get_bundleIdentifier") ?? Process.mainModule.name;
          },
          /**
           * Gets the version name of the current application, e.g. `4.12.8`.
           *
           * In case the version cannot be retrieved, an hash of the IL2CPP
           * module is returned instead.
           *
           * ```ts
           * Il2Cpp.perform(() => {
           *     // prints 4.12.8
           *     console.log(Il2Cpp.application.version);
           * });
           * ```
           */
          get version() {
            return unityEngineCall("get_version") ?? Il2Cpp4.module.enumerateSections().reduce((checksum, section) => {
              return [".text", "__text"].includes(section.name) ? checksum.update(ArrayBuffer.wrap(section.address, section.size)) : checksum;
            }, new Checksum("md5")).getString();
          }
        };
        getter2(Il2Cpp4, "unityVersion", () => {
          try {
            const unityVersion = Il2Cpp4.$config.unityVersion ?? unityEngineCall("get_unityVersion");
            if (unityVersion != null) {
              return unityVersion;
            }
          } catch (_) {
          }
          const rangeProvider = function* () {
            yield* Il2Cpp4.module.enumerateSections().filter((_) => _.name == ".rodata" || _.name == ".rdata" || _.name == "__TEXT").map((_) => ({ base: _.address, size: _.size }));
            yield* Il2Cpp4.module.enumerateRanges("r--");
            yield* Process.enumerateRanges("r--").filter((_) => _.file != void 0 && _.file.path != Il2Cpp4.module.path);
          };
          for (const range of rangeProvider()) {
            let matches;
            try {
              matches = Memory.scanSync(range.base, range.size, "69 6c 32 63 70 70");
            } catch (_) {
              continue;
            }
            for (let { address } of matches) {
              while (address.readU8() != 0) {
                address = address.sub(1);
              }
              const match = UnityVersion2.find(address.add(1).readCString());
              if (match != void 0) {
                return match;
              }
            }
          }
          raise2("couldn't determine the Unity version, please specify it manually");
        }, lazy2);
        function unityEngineCall(method) {
          const icallHandle = Il2Cpp4.exports.resolveInternalCall(Memory.allocUtf8String("UnityEngine.Application::" + method));
          return (icallHandle.isNull() ? Il2Cpp4.domain.tryAssembly("UnityEngine.CoreModule")?.image?.tryClass("UnityEngine.Application")?.tryMethod(method)?.invoke() : new Il2Cpp4.String(new NativeFunction(icallHandle, "pointer", [])()))?.asNullable()?.content ?? null;
        }
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        function boxed(value, type) {
          const mapping = {
            int8: "System.SByte",
            uint8: "System.Byte",
            int16: "System.Int16",
            uint16: "System.UInt16",
            int32: "System.Int32",
            uint32: "System.UInt32",
            int64: "System.Int64",
            uint64: "System.UInt64",
            char: "System.Char",
            intptr: "System.IntPtr",
            uintptr: "System.UIntPtr"
          };
          const className = typeof value == "boolean" ? "System.Boolean" : typeof value == "number" ? mapping[type ?? "int32"] : value instanceof Int64 ? "System.Int64" : value instanceof UInt64 ? "System.UInt64" : value instanceof NativePointer ? mapping[type ?? "intptr"] : raise2(`Cannot create boxed primitive using value of type '${typeof value}'`);
          const object = Il2Cpp4.corlib.class(className ?? raise2(`Unknown primitive type name '${type}'`)).alloc();
          (object.tryField("m_value") ?? object.tryField("_pointer") ?? raise2(`Could not find primitive field in class '${className}'`)).value = value;
          return object;
        }
        Il2Cpp4.boxed = boxed;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        Il2Cpp4.$config = {
          moduleName: void 0,
          unityVersion: void 0,
          exports: void 0
        };
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        function installExceptionListener(targetThread = "current") {
          const currentThread = Il2Cpp4.exports.threadGetCurrent();
          return Interceptor.attach(Il2Cpp4.module.getExportByName("__cxa_throw"), function(args) {
            if (targetThread == "current" && !Il2Cpp4.exports.threadGetCurrent().equals(currentThread)) {
              return;
            }
            inform2(new Il2Cpp4.Object(args[0].readPointer()));
          });
        }
        Il2Cpp4.installExceptionListener = installExceptionListener;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        Il2Cpp4.exports = {
          get alloc() {
            return r("il2cpp_alloc", "pointer", ["size_t"]);
          },
          get arrayGetLength() {
            return r("il2cpp_array_length", "uint32", ["pointer"]);
          },
          get arrayNew() {
            return r("il2cpp_array_new", "pointer", ["pointer", "uint32"]);
          },
          get assemblyGetImage() {
            return r("il2cpp_assembly_get_image", "pointer", ["pointer"]);
          },
          get classForEach() {
            return r("il2cpp_class_for_each", "void", ["pointer", "pointer"]);
          },
          get classFromName() {
            return r("il2cpp_class_from_name", "pointer", ["pointer", "pointer", "pointer"]);
          },
          get classFromObject() {
            return r("il2cpp_class_from_system_type", "pointer", ["pointer"]);
          },
          get classGetArrayClass() {
            return r("il2cpp_array_class_get", "pointer", ["pointer", "uint32"]);
          },
          get classGetArrayElementSize() {
            return r("il2cpp_class_array_element_size", "int", ["pointer"]);
          },
          get classGetAssemblyName() {
            return r("il2cpp_class_get_assemblyname", "pointer", ["pointer"]);
          },
          get classGetBaseType() {
            return r("il2cpp_class_enum_basetype", "pointer", ["pointer"]);
          },
          get classGetDeclaringType() {
            return r("il2cpp_class_get_declaring_type", "pointer", ["pointer"]);
          },
          get classGetElementClass() {
            return r("il2cpp_class_get_element_class", "pointer", ["pointer"]);
          },
          get classGetFieldFromName() {
            return r("il2cpp_class_get_field_from_name", "pointer", ["pointer", "pointer"]);
          },
          get classGetFields() {
            return r("il2cpp_class_get_fields", "pointer", ["pointer", "pointer"]);
          },
          get classGetFlags() {
            return r("il2cpp_class_get_flags", "int", ["pointer"]);
          },
          get classGetImage() {
            return r("il2cpp_class_get_image", "pointer", ["pointer"]);
          },
          get classGetInstanceSize() {
            return r("il2cpp_class_instance_size", "int32", ["pointer"]);
          },
          get classGetInterfaces() {
            return r("il2cpp_class_get_interfaces", "pointer", ["pointer", "pointer"]);
          },
          get classGetMethodFromName() {
            return r("il2cpp_class_get_method_from_name", "pointer", ["pointer", "pointer", "int"]);
          },
          get classGetMethods() {
            return r("il2cpp_class_get_methods", "pointer", ["pointer", "pointer"]);
          },
          get classGetName() {
            return r("il2cpp_class_get_name", "pointer", ["pointer"]);
          },
          get classGetNamespace() {
            return r("il2cpp_class_get_namespace", "pointer", ["pointer"]);
          },
          get classGetNestedClasses() {
            return r("il2cpp_class_get_nested_types", "pointer", ["pointer", "pointer"]);
          },
          get classGetParent() {
            return r("il2cpp_class_get_parent", "pointer", ["pointer"]);
          },
          get classGetStaticFieldData() {
            return r("il2cpp_class_get_static_field_data", "pointer", ["pointer"]);
          },
          get classGetValueTypeSize() {
            return r("il2cpp_class_value_size", "int32", ["pointer", "pointer"]);
          },
          get classGetType() {
            return r("il2cpp_class_get_type", "pointer", ["pointer"]);
          },
          get classHasReferences() {
            return r("il2cpp_class_has_references", "bool", ["pointer"]);
          },
          get classInitialize() {
            return r("il2cpp_runtime_class_init", "void", ["pointer"]);
          },
          get classIsAbstract() {
            return r("il2cpp_class_is_abstract", "bool", ["pointer"]);
          },
          get classIsAssignableFrom() {
            return r("il2cpp_class_is_assignable_from", "bool", ["pointer", "pointer"]);
          },
          get classIsBlittable() {
            return r("il2cpp_class_is_blittable", "bool", ["pointer"]);
          },
          get classIsEnum() {
            return r("il2cpp_class_is_enum", "bool", ["pointer"]);
          },
          get classIsGeneric() {
            return r("il2cpp_class_is_generic", "bool", ["pointer"]);
          },
          get classIsInflated() {
            return r("il2cpp_class_is_inflated", "bool", ["pointer"]);
          },
          get classIsInterface() {
            return r("il2cpp_class_is_interface", "bool", ["pointer"]);
          },
          get classIsSubclassOf() {
            return r("il2cpp_class_is_subclass_of", "bool", ["pointer", "pointer", "bool"]);
          },
          get classIsValueType() {
            return r("il2cpp_class_is_valuetype", "bool", ["pointer"]);
          },
          get domainGetAssemblyFromName() {
            return r("il2cpp_domain_assembly_open", "pointer", ["pointer", "pointer"]);
          },
          get domainGet() {
            return r("il2cpp_domain_get", "pointer", []);
          },
          get domainGetAssemblies() {
            return r("il2cpp_domain_get_assemblies", "pointer", ["pointer", "pointer"]);
          },
          get fieldGetClass() {
            return r("il2cpp_field_get_parent", "pointer", ["pointer"]);
          },
          get fieldGetFlags() {
            return r("il2cpp_field_get_flags", "int", ["pointer"]);
          },
          get fieldGetName() {
            return r("il2cpp_field_get_name", "pointer", ["pointer"]);
          },
          get fieldGetOffset() {
            return r("il2cpp_field_get_offset", "int32", ["pointer"]);
          },
          get fieldGetStaticValue() {
            return r("il2cpp_field_static_get_value", "void", ["pointer", "pointer"]);
          },
          get fieldGetType() {
            return r("il2cpp_field_get_type", "pointer", ["pointer"]);
          },
          get fieldSetStaticValue() {
            return r("il2cpp_field_static_set_value", "void", ["pointer", "pointer"]);
          },
          get free() {
            return r("il2cpp_free", "void", ["pointer"]);
          },
          get gcCollect() {
            return r("il2cpp_gc_collect", "void", ["int"]);
          },
          get gcCollectALittle() {
            return r("il2cpp_gc_collect_a_little", "void", []);
          },
          get gcDisable() {
            return r("il2cpp_gc_disable", "void", []);
          },
          get gcEnable() {
            return r("il2cpp_gc_enable", "void", []);
          },
          get gcForEachHeap() {
            return r("il2cpp_gc_foreach_heap", "void", ["pointer", "pointer"]);
          },
          get gcGetHeapSize() {
            return r("il2cpp_gc_get_heap_size", "int64", []);
          },
          get gcGetMaxTimeSlice() {
            return r("il2cpp_gc_get_max_time_slice_ns", "int64", []);
          },
          get gcGetUsedSize() {
            return r("il2cpp_gc_get_used_size", "int64", []);
          },
          get gcHandleGetTarget() {
            return r("il2cpp_gchandle_get_target", "pointer", ["uint32"]);
          },
          get gcHandleFree() {
            return r("il2cpp_gchandle_free", "void", ["uint32"]);
          },
          get gcHandleNew() {
            return r("il2cpp_gchandle_new", "uint32", ["pointer", "bool"]);
          },
          get gcHandleNewWeakRef() {
            return r("il2cpp_gchandle_new_weakref", "uint32", ["pointer", "bool"]);
          },
          get gcIsDisabled() {
            return r("il2cpp_gc_is_disabled", "bool", []);
          },
          get gcIsIncremental() {
            return r("il2cpp_gc_is_incremental", "bool", []);
          },
          get gcSetMaxTimeSlice() {
            return r("il2cpp_gc_set_max_time_slice_ns", "void", ["int64"]);
          },
          get gcStartIncrementalCollection() {
            return r("il2cpp_gc_start_incremental_collection", "void", []);
          },
          get gcStartWorld() {
            return r("il2cpp_start_gc_world", "void", []);
          },
          get gcStopWorld() {
            return r("il2cpp_stop_gc_world", "void", []);
          },
          get getCorlib() {
            return r("il2cpp_get_corlib", "pointer", []);
          },
          get imageGetAssembly() {
            return r("il2cpp_image_get_assembly", "pointer", ["pointer"]);
          },
          get imageGetClass() {
            return r("il2cpp_image_get_class", "pointer", ["pointer", "uint"]);
          },
          get imageGetClassCount() {
            return r("il2cpp_image_get_class_count", "uint32", ["pointer"]);
          },
          get imageGetName() {
            return r("il2cpp_image_get_name", "pointer", ["pointer"]);
          },
          get initialize() {
            return r("il2cpp_init", "void", ["pointer"]);
          },
          get livenessAllocateStruct() {
            return r("il2cpp_unity_liveness_allocate_struct", "pointer", ["pointer", "int", "pointer", "pointer", "pointer"]);
          },
          get livenessCalculationBegin() {
            return r("il2cpp_unity_liveness_calculation_begin", "pointer", ["pointer", "int", "pointer", "pointer", "pointer", "pointer"]);
          },
          get livenessCalculationEnd() {
            return r("il2cpp_unity_liveness_calculation_end", "void", ["pointer"]);
          },
          get livenessCalculationFromStatics() {
            return r("il2cpp_unity_liveness_calculation_from_statics", "void", ["pointer"]);
          },
          get livenessFinalize() {
            return r("il2cpp_unity_liveness_finalize", "void", ["pointer"]);
          },
          get livenessFreeStruct() {
            return r("il2cpp_unity_liveness_free_struct", "void", ["pointer"]);
          },
          get memorySnapshotCapture() {
            return r("il2cpp_capture_memory_snapshot", "pointer", []);
          },
          get memorySnapshotFree() {
            return r("il2cpp_free_captured_memory_snapshot", "void", ["pointer"]);
          },
          get memorySnapshotGetClasses() {
            return r("il2cpp_memory_snapshot_get_classes", "pointer", ["pointer", "pointer"]);
          },
          get memorySnapshotGetObjects() {
            return r("il2cpp_memory_snapshot_get_objects", "pointer", ["pointer", "pointer"]);
          },
          get methodGetClass() {
            return r("il2cpp_method_get_class", "pointer", ["pointer"]);
          },
          get methodGetFlags() {
            return r("il2cpp_method_get_flags", "uint32", ["pointer", "pointer"]);
          },
          get methodGetName() {
            return r("il2cpp_method_get_name", "pointer", ["pointer"]);
          },
          get methodGetObject() {
            return r("il2cpp_method_get_object", "pointer", ["pointer", "pointer"]);
          },
          get methodGetParameterCount() {
            return r("il2cpp_method_get_param_count", "uint8", ["pointer"]);
          },
          get methodGetParameterName() {
            return r("il2cpp_method_get_param_name", "pointer", ["pointer", "uint32"]);
          },
          get methodGetParameters() {
            return r("il2cpp_method_get_parameters", "pointer", ["pointer", "pointer"]);
          },
          get methodGetParameterType() {
            return r("il2cpp_method_get_param", "pointer", ["pointer", "uint32"]);
          },
          get methodGetReturnType() {
            return r("il2cpp_method_get_return_type", "pointer", ["pointer"]);
          },
          get methodIsGeneric() {
            return r("il2cpp_method_is_generic", "bool", ["pointer"]);
          },
          get methodIsInflated() {
            return r("il2cpp_method_is_inflated", "bool", ["pointer"]);
          },
          get methodIsInstance() {
            return r("il2cpp_method_is_instance", "bool", ["pointer"]);
          },
          get monitorEnter() {
            return r("il2cpp_monitor_enter", "void", ["pointer"]);
          },
          get monitorExit() {
            return r("il2cpp_monitor_exit", "void", ["pointer"]);
          },
          get monitorPulse() {
            return r("il2cpp_monitor_pulse", "void", ["pointer"]);
          },
          get monitorPulseAll() {
            return r("il2cpp_monitor_pulse_all", "void", ["pointer"]);
          },
          get monitorTryEnter() {
            return r("il2cpp_monitor_try_enter", "bool", ["pointer", "uint32"]);
          },
          get monitorTryWait() {
            return r("il2cpp_monitor_try_wait", "bool", ["pointer", "uint32"]);
          },
          get monitorWait() {
            return r("il2cpp_monitor_wait", "void", ["pointer"]);
          },
          get objectGetClass() {
            return r("il2cpp_object_get_class", "pointer", ["pointer"]);
          },
          get objectGetVirtualMethod() {
            return r("il2cpp_object_get_virtual_method", "pointer", ["pointer", "pointer"]);
          },
          get objectInitialize() {
            return r("il2cpp_runtime_object_init_exception", "void", ["pointer", "pointer"]);
          },
          get objectNew() {
            return r("il2cpp_object_new", "pointer", ["pointer"]);
          },
          get objectGetSize() {
            return r("il2cpp_object_get_size", "uint32", ["pointer"]);
          },
          get objectUnbox() {
            return r("il2cpp_object_unbox", "pointer", ["pointer"]);
          },
          get resolveInternalCall() {
            return r("il2cpp_resolve_icall", "pointer", ["pointer"]);
          },
          get stringGetChars() {
            return r("il2cpp_string_chars", "pointer", ["pointer"]);
          },
          get stringGetLength() {
            return r("il2cpp_string_length", "int32", ["pointer"]);
          },
          get stringNew() {
            return r("il2cpp_string_new", "pointer", ["pointer"]);
          },
          get valueTypeBox() {
            return r("il2cpp_value_box", "pointer", ["pointer", "pointer"]);
          },
          get threadAttach() {
            return r("il2cpp_thread_attach", "pointer", ["pointer"]);
          },
          get threadDetach() {
            return r("il2cpp_thread_detach", "void", ["pointer"]);
          },
          get threadGetAttachedThreads() {
            return r("il2cpp_thread_get_all_attached_threads", "pointer", ["pointer"]);
          },
          get threadGetCurrent() {
            return r("il2cpp_thread_current", "pointer", []);
          },
          get threadIsVm() {
            return r("il2cpp_is_vm_thread", "bool", ["pointer"]);
          },
          get typeEquals() {
            return r("il2cpp_type_equals", "bool", ["pointer", "pointer"]);
          },
          get typeGetClass() {
            return r("il2cpp_class_from_type", "pointer", ["pointer"]);
          },
          get typeGetName() {
            return r("il2cpp_type_get_name", "pointer", ["pointer"]);
          },
          get typeGetObject() {
            return r("il2cpp_type_get_object", "pointer", ["pointer"]);
          },
          get typeGetTypeEnum() {
            return r("il2cpp_type_get_type", "int", ["pointer"]);
          }
        };
        decorate2(Il2Cpp4.exports, lazy2);
        getter2(Il2Cpp4, "memorySnapshotExports", () => new CModule("#include <stdint.h>\n#include <string.h>\n\ntypedef struct Il2CppManagedMemorySnapshot Il2CppManagedMemorySnapshot;\ntypedef struct Il2CppMetadataType Il2CppMetadataType;\n\nstruct Il2CppManagedMemorySnapshot\n{\n  struct Il2CppManagedHeap\n  {\n    uint32_t section_count;\n    void * sections;\n  } heap;\n  struct Il2CppStacks\n  {\n    uint32_t stack_count;\n    void * stacks;\n  } stacks;\n  struct Il2CppMetadataSnapshot\n  {\n    uint32_t type_count;\n    Il2CppMetadataType * types;\n  } metadata_snapshot;\n  struct Il2CppGCHandles\n  {\n    uint32_t tracked_object_count;\n    void ** pointers_to_objects;\n  } gc_handles;\n  struct Il2CppRuntimeInformation\n  {\n    uint32_t pointer_size;\n    uint32_t object_header_size;\n    uint32_t array_header_size;\n    uint32_t array_bounds_offset_in_header;\n    uint32_t array_size_offset_in_header;\n    uint32_t allocation_granularity;\n  } runtime_information;\n  void * additional_user_information;\n};\n\nstruct Il2CppMetadataType\n{\n  uint32_t flags;\n  void * fields;\n  uint32_t field_count;\n  uint32_t statics_size;\n  uint8_t * statics;\n  uint32_t base_or_element_type_index;\n  char * name;\n  const char * assembly_name;\n  uint64_t type_info_address;\n  uint32_t size;\n};\n\nuintptr_t\nil2cpp_memory_snapshot_get_classes (\n    const Il2CppManagedMemorySnapshot * snapshot, Il2CppMetadataType ** iter)\n{\n  const int zero = 0;\n  const void * null = 0;\n\n  if (iter != NULL && snapshot->metadata_snapshot.type_count > zero)\n  {\n    if (*iter == null)\n    {\n      *iter = snapshot->metadata_snapshot.types;\n      return (uintptr_t) (*iter)->type_info_address;\n    }\n    else\n    {\n      Il2CppMetadataType * metadata_type = *iter + 1;\n\n      if (metadata_type < snapshot->metadata_snapshot.types +\n                              snapshot->metadata_snapshot.type_count)\n      {\n        *iter = metadata_type;\n        return (uintptr_t) (*iter)->type_info_address;\n      }\n    }\n  }\n  return 0;\n}\n\nvoid **\nil2cpp_memory_snapshot_get_objects (\n    const Il2CppManagedMemorySnapshot * snapshot, uint32_t * size)\n{\n  *size = snapshot->gc_handles.tracked_object_count;\n  return snapshot->gc_handles.pointers_to_objects;\n}\n"), lazy2);
        function r(exportName, retType, argTypes) {
          const handle = Il2Cpp4.$config.exports?.[exportName]?.() ?? Il2Cpp4.module.findExportByName(exportName) ?? Il2Cpp4.memorySnapshotExports[exportName];
          const target = new NativeFunction(handle ?? NULL, retType, argTypes);
          return target.isNull() ? new Proxy(target, {
            get(value, name) {
              const property = value[name];
              return typeof property === "function" ? property.bind(value) : property;
            },
            apply() {
              if (handle == null) {
                raise2(`couldn't resolve export ${exportName}`);
              } else if (handle.isNull()) {
                raise2(`export ${exportName} points to NULL IL2CPP library has likely been stripped, obfuscated, or customized`);
              }
            }
          }) : target;
        }
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        function is(klass) {
          return (element) => {
            if (element instanceof Il2Cpp4.Class) {
              return klass.isAssignableFrom(element);
            } else {
              return klass.isAssignableFrom(element.class);
            }
          };
        }
        Il2Cpp4.is = is;
        function isExactly(klass) {
          return (element) => {
            if (element instanceof Il2Cpp4.Class) {
              return element.equals(klass);
            } else {
              return element.class.equals(klass);
            }
          };
        }
        Il2Cpp4.isExactly = isExactly;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        Il2Cpp4.gc = {
          /**
           * Gets the allocated heap sections managed by IL2CPP.
           */
          get heapSections() {
            const ranges = [];
            Il2Cpp4.exports.gcForEachHeap(new NativeCallback((data, _) => {
              ranges.push({
                base: data.readPointer(),
                size: data.add(Process.pointerSize).readU32()
              });
            }, "void", ["pointer", "pointer"]), NULL);
            return ranges;
          },
          /**
           * Gets the heap size in bytes.
           */
          get heapSize() {
            return Il2Cpp4.exports.gcGetHeapSize();
          },
          /**
           * Determines whether the garbage collector is enabled.
           */
          get isEnabled() {
            return !Il2Cpp4.exports.gcIsDisabled();
          },
          /**
           * Determines whether the garbage collector is incremental
           * ([source](https://docs.unity3d.com/Manual/performance-incremental-garbage-collection.html)).
           */
          get isIncremental() {
            return !!Il2Cpp4.exports.gcIsIncremental();
          },
          /**
           * Gets the number of nanoseconds the garbage collector can spend in a
           * collection step.
           */
          get maxTimeSlice() {
            return Il2Cpp4.exports.gcGetMaxTimeSlice();
          },
          /**
           * Gets the used heap size in bytes.
           */
          get usedHeapSize() {
            return Il2Cpp4.exports.gcGetUsedSize();
          },
          /**
           * Enables or disables the garbage collector.
           */
          set isEnabled(value) {
            value ? Il2Cpp4.exports.gcEnable() : Il2Cpp4.exports.gcDisable();
          },
          /**
           *  Sets the number of nanoseconds the garbage collector can spend in
           * a collection step.
           */
          set maxTimeSlice(nanoseconds) {
            Il2Cpp4.exports.gcSetMaxTimeSlice(nanoseconds);
          },
          /**
           * Returns the heap allocated objects of the specified class. \
           * This variant reads GC descriptors.
           */
          choose(klass) {
            const matches = [];
            const callback = (objects, size) => {
              for (let i = 0; i < size; i++) {
                matches.push(new Il2Cpp4.Object(objects.add(i * Process.pointerSize).readPointer()));
              }
            };
            const chooseCallback = new NativeCallback(callback, "void", ["pointer", "int", "pointer"]);
            if (!Il2Cpp4.exports.livenessCalculationBegin.isNull()) {
              const onWorld = new NativeCallback(() => {
              }, "void", []);
              const state = Il2Cpp4.exports.livenessCalculationBegin(klass, 0, chooseCallback, NULL, onWorld, onWorld);
              Il2Cpp4.exports.livenessCalculationFromStatics(state);
              Il2Cpp4.exports.livenessCalculationEnd(state);
            } else {
              const realloc = (handle, size) => {
                if (!handle.isNull() && size.compare(0) == 0) {
                  Il2Cpp4.free(handle);
                  return NULL;
                } else {
                  return Il2Cpp4.alloc(size);
                }
              };
              const reallocCallback = new NativeCallback(realloc, "pointer", ["pointer", "size_t", "pointer"]);
              this.stopWorld();
              const state = Il2Cpp4.exports.livenessAllocateStruct(klass, 0, chooseCallback, NULL, reallocCallback);
              Il2Cpp4.exports.livenessCalculationFromStatics(state);
              Il2Cpp4.exports.livenessFinalize(state);
              this.startWorld();
              Il2Cpp4.exports.livenessFreeStruct(state);
            }
            return matches;
          },
          /**
           * Forces a garbage collection of the specified generation.
           */
          collect(generation) {
            Il2Cpp4.exports.gcCollect(generation < 0 ? 0 : generation > 2 ? 2 : generation);
          },
          /**
           * Forces a garbage collection.
           */
          collectALittle() {
            Il2Cpp4.exports.gcCollectALittle();
          },
          /**
           *  Resumes all the previously stopped threads.
           */
          startWorld() {
            return Il2Cpp4.exports.gcStartWorld();
          },
          /**
           * Performs an incremental garbage collection.
           */
          startIncrementalCollection() {
            return Il2Cpp4.exports.gcStartIncrementalCollection();
          },
          /**
           * Stops all threads which may access the garbage collected heap, other
           * than the caller.
           */
          stopWorld() {
            return Il2Cpp4.exports.gcStopWorld();
          }
        };
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Android3) {
        getter2(Android3, "apiLevel", () => {
          const value = getProperty("ro.build.version.sdk");
          return value ? parseInt(value) : null;
        }, lazy2);
        function getProperty(name) {
          const handle = Process.findModuleByName("libc.so")?.findExportByName("__system_property_get");
          if (handle) {
            const __system_property_get = new NativeFunction(handle, "void", ["pointer", "pointer"]);
            const value = Memory.alloc(92).writePointer(NULL);
            __system_property_get(Memory.allocUtf8String(name), value);
            return value.readCString() ?? void 0;
          }
        }
      })(Android2 || (Android2 = {}));
      NativeStruct2 = class {
        handle;
        constructor(handleOrWrapper) {
          if (handleOrWrapper instanceof NativePointer) {
            this.handle = handleOrWrapper;
          } else {
            this.handle = handleOrWrapper.handle;
          }
        }
        equals(other) {
          return this.handle.equals(other.handle);
        }
        isNull() {
          return this.handle.isNull();
        }
        asNullable() {
          return this.isNull() ? null : this;
        }
      };
      NativePointer.prototype.offsetOf = function(condition, depth) {
        depth ??= 512;
        for (let i = 0; depth > 0 ? i < depth : i < -depth; i++) {
          if (condition(depth > 0 ? this.add(i) : this.sub(i))) {
            return i;
          }
        }
        return null;
      };
      (function(UnityVersion3) {
        const pattern = /(6\d{3}|20\d{2}|\d)\.(\d)\.(\d{1,2})(?:[abcfp]|rc){0,2}\d?/;
        function find(string) {
          return string?.match(pattern)?.[0];
        }
        UnityVersion3.find = find;
        function gte(a, b) {
          return compare(a, b) >= 0;
        }
        UnityVersion3.gte = gte;
        function lt(a, b) {
          return compare(a, b) < 0;
        }
        UnityVersion3.lt = lt;
        function compare(a, b) {
          const aMatches = a.match(pattern);
          const bMatches = b.match(pattern);
          for (let i = 1; i <= 3; i++) {
            const a2 = Number(aMatches?.[i] ?? -1);
            const b2 = Number(bMatches?.[i] ?? -1);
            if (a2 > b2)
              return 1;
            else if (a2 < b2)
              return -1;
          }
          return 0;
        }
      })(UnityVersion2 || (UnityVersion2 = {}));
      (function(Il2Cpp4) {
        function alloc(size = Process.pointerSize) {
          return Il2Cpp4.exports.alloc(size);
        }
        Il2Cpp4.alloc = alloc;
        function free(pointer) {
          return Il2Cpp4.exports.free(pointer);
        }
        Il2Cpp4.free = free;
        function read(pointer, type) {
          switch (type.enumValue) {
            case Il2Cpp4.Type.Enum.BOOLEAN:
              return !!pointer.readS8();
            case Il2Cpp4.Type.Enum.BYTE:
              return pointer.readS8();
            case Il2Cpp4.Type.Enum.UBYTE:
              return pointer.readU8();
            case Il2Cpp4.Type.Enum.SHORT:
              return pointer.readS16();
            case Il2Cpp4.Type.Enum.USHORT:
              return pointer.readU16();
            case Il2Cpp4.Type.Enum.INT:
              return pointer.readS32();
            case Il2Cpp4.Type.Enum.UINT:
              return pointer.readU32();
            case Il2Cpp4.Type.Enum.CHAR:
              return pointer.readU16();
            case Il2Cpp4.Type.Enum.LONG:
              return pointer.readS64();
            case Il2Cpp4.Type.Enum.ULONG:
              return pointer.readU64();
            case Il2Cpp4.Type.Enum.FLOAT:
              return pointer.readFloat();
            case Il2Cpp4.Type.Enum.DOUBLE:
              return pointer.readDouble();
            case Il2Cpp4.Type.Enum.NINT:
            case Il2Cpp4.Type.Enum.NUINT:
              return pointer.readPointer();
            case Il2Cpp4.Type.Enum.POINTER:
              return new Il2Cpp4.Pointer(pointer.readPointer(), type.class.baseType);
            case Il2Cpp4.Type.Enum.VALUE_TYPE:
              return new Il2Cpp4.ValueType(pointer, type);
            case Il2Cpp4.Type.Enum.OBJECT:
            case Il2Cpp4.Type.Enum.CLASS:
              return new Il2Cpp4.Object(pointer.readPointer());
            case Il2Cpp4.Type.Enum.GENERIC_INSTANCE:
              return type.class.isValueType ? new Il2Cpp4.ValueType(pointer, type) : new Il2Cpp4.Object(pointer.readPointer());
            case Il2Cpp4.Type.Enum.STRING:
              return new Il2Cpp4.String(pointer.readPointer());
            case Il2Cpp4.Type.Enum.ARRAY:
            case Il2Cpp4.Type.Enum.NARRAY:
              return new Il2Cpp4.Array(pointer.readPointer());
          }
          raise2(`couldn't read the value from ${pointer} using an unhandled or unknown type ${type.name} (${type.enumValue}), please file an issue`);
        }
        Il2Cpp4.read = read;
        function write(pointer, value, type) {
          switch (type.enumValue) {
            case Il2Cpp4.Type.Enum.BOOLEAN:
              return pointer.writeS8(+value);
            case Il2Cpp4.Type.Enum.BYTE:
              return pointer.writeS8(value);
            case Il2Cpp4.Type.Enum.UBYTE:
              return pointer.writeU8(value);
            case Il2Cpp4.Type.Enum.SHORT:
              return pointer.writeS16(value);
            case Il2Cpp4.Type.Enum.USHORT:
              return pointer.writeU16(value);
            case Il2Cpp4.Type.Enum.INT:
              return pointer.writeS32(value);
            case Il2Cpp4.Type.Enum.UINT:
              return pointer.writeU32(value);
            case Il2Cpp4.Type.Enum.CHAR:
              return pointer.writeU16(value);
            case Il2Cpp4.Type.Enum.LONG:
              return pointer.writeS64(value);
            case Il2Cpp4.Type.Enum.ULONG:
              return pointer.writeU64(value);
            case Il2Cpp4.Type.Enum.FLOAT:
              return pointer.writeFloat(value);
            case Il2Cpp4.Type.Enum.DOUBLE:
              return pointer.writeDouble(value);
            case Il2Cpp4.Type.Enum.NINT:
            case Il2Cpp4.Type.Enum.NUINT:
            case Il2Cpp4.Type.Enum.POINTER:
            case Il2Cpp4.Type.Enum.STRING:
            case Il2Cpp4.Type.Enum.ARRAY:
            case Il2Cpp4.Type.Enum.NARRAY:
              return pointer.writePointer(value);
            case Il2Cpp4.Type.Enum.VALUE_TYPE:
              return Memory.copy(pointer, value, type.class.valueTypeSize), pointer;
            case Il2Cpp4.Type.Enum.OBJECT:
            case Il2Cpp4.Type.Enum.CLASS:
            case Il2Cpp4.Type.Enum.GENERIC_INSTANCE:
              return value instanceof Il2Cpp4.ValueType ? (Memory.copy(pointer, value, type.class.valueTypeSize), pointer) : pointer.writePointer(value);
          }
          raise2(`couldn't write value ${value} to ${pointer} using an unhandled or unknown type ${type.name} (${type.enumValue}), please file an issue`);
        }
        Il2Cpp4.write = write;
        function fromFridaValue(value, type) {
          if (globalThis.Array.isArray(value)) {
            const handle = Memory.alloc(type.class.valueTypeSize);
            const fields = type.class.fields.filter((_) => !_.isStatic);
            for (let i = 0; i < fields.length; i++) {
              const convertedValue = fromFridaValue(value[i], fields[i].type);
              write(handle.add(fields[i].offset).sub(Il2Cpp4.Object.headerSize), convertedValue, fields[i].type);
            }
            return new Il2Cpp4.ValueType(handle, type);
          } else if (value instanceof NativePointer) {
            if (type.isByReference) {
              return new Il2Cpp4.Reference(value, type);
            }
            switch (type.enumValue) {
              case Il2Cpp4.Type.Enum.POINTER:
                return new Il2Cpp4.Pointer(value, type.class.baseType);
              case Il2Cpp4.Type.Enum.STRING:
                return new Il2Cpp4.String(value);
              case Il2Cpp4.Type.Enum.CLASS:
              case Il2Cpp4.Type.Enum.GENERIC_INSTANCE:
              case Il2Cpp4.Type.Enum.OBJECT:
                return new Il2Cpp4.Object(value);
              case Il2Cpp4.Type.Enum.ARRAY:
              case Il2Cpp4.Type.Enum.NARRAY:
                return new Il2Cpp4.Array(value);
              default:
                return value;
            }
          } else if (type.enumValue == Il2Cpp4.Type.Enum.BOOLEAN) {
            return !!value;
          } else if (type.enumValue == Il2Cpp4.Type.Enum.VALUE_TYPE && type.class.isEnum) {
            return fromFridaValue([value], type);
          } else {
            return value;
          }
        }
        Il2Cpp4.fromFridaValue = fromFridaValue;
        function toFridaValue(value) {
          if (typeof value == "boolean") {
            return +value;
          } else if (value instanceof Il2Cpp4.ValueType) {
            if (value.type.class.isEnum) {
              return value.field("value__").value;
            } else {
              const _ = value.type.class.fields.filter((_2) => !_2.isStatic).map((_2) => toFridaValue(_2.bind(value).value));
              return _.length == 0 ? [0] : _;
            }
          } else {
            return value;
          }
        }
        Il2Cpp4.toFridaValue = toFridaValue;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        getter2(Il2Cpp4, "module", () => {
          return tryModule() ?? raise2("Could not find IL2CPP module");
        });
        async function initialize(blocking = false) {
          const module2 = tryModule() ?? await new Promise((resolve) => {
            const [moduleName, fallbackModuleName] = getExpectedModuleNames();
            const timeout = setTimeout(() => {
              warn2(`after 10 seconds, IL2CPP module '${moduleName}' has not been loaded yet, is the app running?`);
            }, 1e4);
            const moduleObserver = Process.attachModuleObserver({
              onAdded(module3) {
                if (module3.name == moduleName || fallbackModuleName && module3.name == fallbackModuleName) {
                  clearTimeout(timeout);
                  setImmediate(() => {
                    resolve(module3);
                    moduleObserver.detach();
                  });
                }
              }
            });
          });
          Reflect.defineProperty(Il2Cpp4, "module", { value: module2 });
          if (Il2Cpp4.exports.getCorlib().isNull()) {
            return await new Promise((resolve) => {
              const timeout = setTimeout(() => {
                if (!Il2Cpp4.exports.getCorlib().isNull()) {
                  warn2(`resuming execution despite IL2CPP initialization not being captured in time, please open an issue as this is suboptimal`);
                  interceptor.detach();
                  resolve(false);
                }
              }, 1e3);
              const interceptor = Interceptor.attach(Il2Cpp4.exports.initialize, {
                onEnter() {
                  clearTimeout(timeout);
                },
                onLeave() {
                  interceptor.detach();
                  blocking ? resolve(true) : setImmediate(() => resolve(false));
                }
              });
            });
          }
          return false;
        }
        Il2Cpp4.initialize = initialize;
        function tryModule() {
          const [moduleName, fallback] = getExpectedModuleNames();
          return Process.findModuleByName(moduleName) ?? Process.findModuleByName(fallback ?? moduleName) ?? (Process.platform == "darwin" ? Process.findModuleByAddress(DebugSymbol.fromName("il2cpp_init").address) : void 0) ?? void 0;
        }
        function getExpectedModuleNames() {
          if (Il2Cpp4.$config.moduleName) {
            return [Il2Cpp4.$config.moduleName];
          }
          switch (Process.platform) {
            case "linux":
              return [Android2.apiLevel ? "libil2cpp.so" : "GameAssembly.so"];
            case "windows":
              return ["GameAssembly.dll"];
            case "darwin":
              return ["UnityFramework", "GameAssembly.dylib"];
          }
          raise2(`${Process.platform} is not supported yet`);
        }
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        function nullable(valueOrNull, klass) {
          const actualClass = typeof valueOrNull == "boolean" ? Il2Cpp4.corlib.class("System.Boolean") : typeof valueOrNull == "number" ? klass ?? Il2Cpp4.corlib.class("System.Int32") : valueOrNull instanceof Int64 ? Il2Cpp4.corlib.class("System.Int64") : valueOrNull instanceof UInt64 ? Il2Cpp4.corlib.class("System.UInt64") : valueOrNull instanceof NativePointer ? klass ?? Il2Cpp4.corlib.class("System.IntPtr") : valueOrNull instanceof Il2Cpp4.ValueType ? valueOrNull.type.class : klass ?? raise2(`A class must be specified when constructing a nullable for value '${valueOrNull}'`);
          if (actualClass.isValueType == false) {
            raise2(`Cannot create nullable value type out of a reference type '${actualClass.type.name}'`);
          }
          const inflatedClass = Il2Cpp4.corlib.class("System.Nullable`1").inflate(actualClass);
          const struct = new Il2Cpp4.ValueType(Memory.alloc(inflatedClass.valueTypeSize), inflatedClass.type);
          (struct.tryField("hasValue") ?? struct.field("has_value")).value = valueOrNull != null;
          if (valueOrNull != null) {
            struct.field("value").value = valueOrNull;
          }
          return struct;
        }
        Il2Cpp4.nullable = nullable;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        async function perform(block, flag = "bind") {
          let attachedThread = null;
          try {
            const isInMainThread = await Il2Cpp4.initialize(flag == "main");
            if (flag == "main" && !isInMainThread) {
              return perform(() => Il2Cpp4.mainThread.schedule(block), "free");
            }
            if (Il2Cpp4.currentThread == null) {
              attachedThread = Il2Cpp4.domain.attach();
            }
            if (flag == "bind" && attachedThread != null) {
              Script.bindWeak(globalThis, () => attachedThread?.detach());
            }
            const result = block();
            return result instanceof Promise ? await result : result;
          } catch (error) {
            Script.nextTick((_) => {
              throw _;
            }, error);
            return Promise.reject(error);
          } finally {
            if (flag == "free" && attachedThread != null) {
              attachedThread.detach();
            }
          }
        }
        Il2Cpp4.perform = perform;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        class Tracer {
          /** @internal */
          #state = {
            depth: 0,
            buffer: [],
            history: /* @__PURE__ */ new Set(),
            flush: () => {
              if (this.#state.depth == 0) {
                const message = `
${this.#state.buffer.join("\n")}
`;
                if (this.#verbose) {
                  inform2(message);
                } else {
                  const hash = Checksum.compute("md5", message);
                  if (!this.#state.history.has(hash)) {
                    this.#state.history.add(hash);
                    inform2(message);
                  }
                }
                this.#state.buffer.length = 0;
              }
            }
          };
          /** @internal */
          #threadId = Il2Cpp4.mainThread.id;
          /** @internal */
          #verbose = false;
          /** @internal */
          #applier;
          /** @internal */
          #targets = [];
          /** @internal */
          #domain;
          /** @internal */
          #assemblies;
          /** @internal */
          #classes;
          /** @internal */
          #methods;
          /** @internal */
          #assemblyFilter;
          /** @internal */
          #classFilter;
          /** @internal */
          #methodFilter;
          /** @internal */
          #parameterFilter;
          constructor(applier) {
            this.#applier = applier;
          }
          /** */
          thread(thread) {
            this.#threadId = thread.id;
            return this;
          }
          /** Determines whether print duplicate logs. */
          verbose(value) {
            this.#verbose = value;
            return this;
          }
          /** Sets the application domain as the place where to find the target methods. */
          domain() {
            this.#domain = Il2Cpp4.domain;
            return this;
          }
          /** Sets the passed `assemblies` as the place where to find the target methods. */
          assemblies(...assemblies) {
            this.#assemblies = assemblies;
            return this;
          }
          /** Sets the passed `classes` as the place where to find the target methods. */
          classes(...classes) {
            this.#classes = classes;
            return this;
          }
          /** Sets the passed `methods` as the target methods. */
          methods(...methods) {
            this.#methods = methods;
            return this;
          }
          /** Filters the assemblies where to find the target methods. */
          filterAssemblies(filter) {
            this.#assemblyFilter = filter;
            return this;
          }
          /** Filters the classes where to find the target methods. */
          filterClasses(filter) {
            this.#classFilter = filter;
            return this;
          }
          /** Filters the target methods. */
          filterMethods(filter) {
            this.#methodFilter = filter;
            return this;
          }
          /** Filters the target methods. */
          filterParameters(filter) {
            this.#parameterFilter = filter;
            return this;
          }
          /** Commits the current changes by finding the target methods. */
          and() {
            const filterMethod = (method) => {
              if (this.#parameterFilter == void 0) {
                this.#targets.push(method);
                return;
              }
              for (const parameter of method.parameters) {
                if (this.#parameterFilter(parameter)) {
                  this.#targets.push(method);
                  break;
                }
              }
            };
            const filterMethods = (values) => {
              for (const method of values) {
                filterMethod(method);
              }
            };
            const filterClass = (klass) => {
              if (this.#methodFilter == void 0) {
                filterMethods(klass.methods);
                return;
              }
              for (const method of klass.methods) {
                if (this.#methodFilter(method)) {
                  filterMethod(method);
                }
              }
            };
            const filterClasses = (values) => {
              for (const klass of values) {
                filterClass(klass);
              }
            };
            const filterAssembly = (assembly) => {
              if (this.#classFilter == void 0) {
                filterClasses(assembly.image.classes);
                return;
              }
              for (const klass of assembly.image.classes) {
                if (this.#classFilter(klass)) {
                  filterClass(klass);
                }
              }
            };
            const filterAssemblies = (assemblies) => {
              for (const assembly of assemblies) {
                filterAssembly(assembly);
              }
            };
            const filterDomain = (domain) => {
              if (this.#assemblyFilter == void 0) {
                filterAssemblies(domain.assemblies);
                return;
              }
              for (const assembly of domain.assemblies) {
                if (this.#assemblyFilter(assembly)) {
                  filterAssembly(assembly);
                }
              }
            };
            this.#methods ? filterMethods(this.#methods) : this.#classes ? filterClasses(this.#classes) : this.#assemblies ? filterAssemblies(this.#assemblies) : this.#domain ? filterDomain(this.#domain) : void 0;
            this.#assemblies = void 0;
            this.#classes = void 0;
            this.#methods = void 0;
            this.#assemblyFilter = void 0;
            this.#classFilter = void 0;
            this.#methodFilter = void 0;
            this.#parameterFilter = void 0;
            return this;
          }
          /** Starts tracing. */
          attach() {
            for (const target of this.#targets) {
              if (!target.virtualAddress.isNull()) {
                try {
                  this.#applier(target, this.#state, this.#threadId);
                } catch (e) {
                  switch (e.message) {
                    case /unable to intercept function at \w+; please file a bug/.exec(e.message)?.input:
                    case "already replaced this function":
                      break;
                    default:
                      throw e;
                  }
                }
              }
            }
          }
        }
        Il2Cpp4.Tracer = Tracer;
        function trace(parameters = false) {
          const applier = () => (method, state, threadId) => {
            const paddedVirtualAddress = method.relativeVirtualAddress.toString(16).padStart(8, "0");
            Interceptor.attach(method.virtualAddress, {
              onEnter() {
                if (this.threadId == threadId) {
                  state.buffer.push(`\x1B[2m0x${paddedVirtualAddress}\x1B[0m ${`\u2502 `.repeat(state.depth++)}\u250C\u2500\x1B[35m${method.class.type.name}::\x1B[1m${method.name}\x1B[0m\x1B[0m`);
                }
              },
              onLeave() {
                if (this.threadId == threadId) {
                  state.buffer.push(`\x1B[2m0x${paddedVirtualAddress}\x1B[0m ${`\u2502 `.repeat(--state.depth)}\u2514\u2500\x1B[33m${method.class.type.name}::\x1B[1m${method.name}\x1B[0m\x1B[0m`);
                  state.flush();
                }
              }
            });
          };
          const applierWithParameters = () => (method, state, threadId) => {
            const paddedVirtualAddress = method.relativeVirtualAddress.toString(16).padStart(8, "0");
            const parameterStartIndex = +method.nativeSignatureHasInstanceSlot;
            const callback = function(...args) {
              if (this.threadId == threadId) {
                const thisParameter = method.isStatic ? void 0 : new Il2Cpp4.Parameter("this", -1, method.class.type);
                const parameters2 = thisParameter ? [thisParameter].concat(method.parameters) : method.parameters;
                state.buffer.push(`\x1B[2m0x${paddedVirtualAddress}\x1B[0m ${`\u2502 `.repeat(state.depth++)}\u250C\u2500\x1B[35m${method.class.type.name}::\x1B[1m${method.name}\x1B[0m\x1B[0m(${parameters2.map((e) => `\x1B[32m${e.name}\x1B[0m = \x1B[31m${Il2Cpp4.fromFridaValue(args[e.position + parameterStartIndex], e.type)}\x1B[0m`).join(", ")})`);
              }
              const returnValue = method.nativeFunction(...args);
              if (this.threadId == threadId) {
                state.buffer.push(`\x1B[2m0x${paddedVirtualAddress}\x1B[0m ${`\u2502 `.repeat(--state.depth)}\u2514\u2500\x1B[33m${method.class.type.name}::\x1B[1m${method.name}\x1B[0m\x1B[0m${returnValue == void 0 ? "" : ` = \x1B[36m${Il2Cpp4.fromFridaValue(returnValue, method.returnType)}`}\x1B[0m`);
                state.flush();
              }
              return returnValue;
            };
            method.revert();
            const nativeCallback = new NativeCallback(callback, method.returnType.fridaAlias, method.fridaSignature);
            Interceptor.replace(method.virtualAddress, nativeCallback);
          };
          return new Il2Cpp4.Tracer(parameters ? applierWithParameters() : applier());
        }
        Il2Cpp4.trace = trace;
        function backtrace(mode) {
          const methods = Il2Cpp4.domain.assemblies.flatMap((_) => _.image.classes.flatMap((_2) => _2.methods.filter((_3) => !_3.virtualAddress.isNull()))).sort((_, __) => _.virtualAddress.compare(__.virtualAddress));
          const searchInsert = (target) => {
            let left = 0;
            let right = methods.length - 1;
            while (left <= right) {
              const pivot = Math.floor((left + right) / 2);
              const comparison = methods[pivot].virtualAddress.compare(target);
              if (comparison == 0) {
                return methods[pivot];
              } else if (comparison > 0) {
                right = pivot - 1;
              } else {
                left = pivot + 1;
              }
            }
            return methods[right];
          };
          const applier = () => (method, state, threadId) => {
            Interceptor.attach(method.virtualAddress, function() {
              if (this.threadId == threadId) {
                const handles = globalThis.Thread.backtrace(this.context, mode);
                handles.unshift(method.virtualAddress);
                for (const handle of handles) {
                  if (handle.compare(Il2Cpp4.module.base) > 0 && handle.compare(Il2Cpp4.module.base.add(Il2Cpp4.module.size)) < 0) {
                    const method2 = searchInsert(handle);
                    if (method2) {
                      const offset = handle.sub(method2.virtualAddress);
                      if (offset.compare(4095) < 0) {
                        state.buffer.push(`\x1B[2m0x${method2.relativeVirtualAddress.toString(16).padStart(8, "0")}\x1B[0m\x1B[2m+0x${offset.toString(16).padStart(3, `0`)}\x1B[0m ${method2.class.type.name}::\x1B[1m${method2.name}\x1B[0m`);
                      }
                    }
                  }
                }
                state.flush();
              }
            });
          };
          return new Il2Cpp4.Tracer(applier());
        }
        Il2Cpp4.backtrace = backtrace;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        class Array2 extends NativeStruct2 {
          /** Gets the Il2CppArray struct size, possibly equal to `Process.pointerSize * 4`. */
          static get headerSize() {
            return Il2Cpp4.corlib.class("System.Array").instanceSize;
          }
          /** @internal Gets a pointer to the first element of the current array. */
          get elements() {
            const array2 = Il2Cpp4.string("vfsfitvnm").object.method("ToCharArray", 0).invoke();
            const offset = Memory.scanSync(array2.handle, 255, "76 00 66 00 73 00 66 00 69 00 74 00 76 00 6e 00 6d 00")[0]?.address?.sub(array2.handle) ?? raise2("couldn't find the elements offset in the native array struct");
            getter2(Il2Cpp4.Array.prototype, "elements", function() {
              return new Il2Cpp4.Pointer(this.handle.add(offset), this.elementType);
            }, lazy2);
            return this.elements;
          }
          /** Gets the size of the object encompassed by the current array. */
          get elementSize() {
            return this.elementType.class.arrayElementSize;
          }
          /** Gets the type of the object encompassed by the current array. */
          get elementType() {
            return this.object.class.type.class.baseType;
          }
          /** Gets the total number of elements in all the dimensions of the current array. */
          get length() {
            return Il2Cpp4.exports.arrayGetLength(this);
          }
          /** Gets the encompassing object of the current array. */
          get object() {
            return new Il2Cpp4.Object(this);
          }
          /** Gets the element at the specified index of the current array. */
          get(index) {
            if (index < 0 || index >= this.length) {
              raise2(`cannot get element at index ${index} as the array length is ${this.length}`);
            }
            return this.elements.get(index);
          }
          /** Sets the element at the specified index of the current array. */
          set(index, value) {
            if (index < 0 || index >= this.length) {
              raise2(`cannot set element at index ${index} as the array length is ${this.length}`);
            }
            this.elements.set(index, value);
          }
          /** */
          toString() {
            return this.isNull() ? "null" : `[${this.elements.read(this.length, 0)}]`;
          }
          /** Iterable. */
          *[Symbol.iterator]() {
            for (let i = 0; i < this.length; i++) {
              yield this.elements.get(i);
            }
          }
        }
        __decorate2([
          lazy2
        ], Array2.prototype, "elementSize", null);
        __decorate2([
          lazy2
        ], Array2.prototype, "elementType", null);
        __decorate2([
          lazy2
        ], Array2.prototype, "length", null);
        __decorate2([
          lazy2
        ], Array2.prototype, "object", null);
        __decorate2([
          lazy2
        ], Array2, "headerSize", null);
        Il2Cpp4.Array = Array2;
        function array(klass, lengthOrElements) {
          const length = typeof lengthOrElements == "number" ? lengthOrElements : lengthOrElements.length;
          const array2 = new Il2Cpp4.Array(Il2Cpp4.exports.arrayNew(klass, length));
          if (globalThis.Array.isArray(lengthOrElements)) {
            array2.elements.write(lengthOrElements);
          }
          return array2;
        }
        Il2Cpp4.array = array;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        let Assembly = class Assembly extends NativeStruct2 {
          /** Gets the image of this assembly. */
          get image() {
            if (Il2Cpp4.exports.assemblyGetImage.isNull()) {
              const runtimeModule = this.object.tryMethod("GetType", 1)?.invoke(Il2Cpp4.string("<Module>"))?.asNullable()?.tryMethod("get_Module")?.invoke() ?? this.object.tryMethod("GetModules", 1)?.invoke(false)?.get(0) ?? raise2(`couldn't find the runtime module object of assembly ${this.name}`);
              return new Il2Cpp4.Image(runtimeModule.field("_impl").value);
            }
            return new Il2Cpp4.Image(Il2Cpp4.exports.assemblyGetImage(this));
          }
          /** Gets the name of this assembly. */
          get name() {
            return this.image.name.replace(".dll", "");
          }
          /** Gets the encompassing object of the current assembly. */
          get object() {
            for (const _ of Il2Cpp4.domain.object.method("GetAssemblies", 1).invoke(false)) {
              if (_.field("_mono_assembly").value.equals(this)) {
                return _;
              }
            }
            raise2("couldn't find the object of the native assembly struct");
          }
        };
        __decorate2([
          lazy2
        ], Assembly.prototype, "name", null);
        __decorate2([
          lazy2
        ], Assembly.prototype, "object", null);
        Assembly = __decorate2([
          recycle2
        ], Assembly);
        Il2Cpp4.Assembly = Assembly;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        let Class = class Class extends NativeStruct2 {
          /** Gets the actual size of the instance of the current class. */
          get actualInstanceSize() {
            const SystemString = Il2Cpp4.corlib.class("System.String");
            const offset = SystemString.handle.offsetOf((_) => _.readInt() == SystemString.instanceSize - 2) ?? raise2("couldn't find the actual instance size offset in the native class struct");
            getter2(Il2Cpp4.Class.prototype, "actualInstanceSize", function() {
              return this.handle.add(offset).readS32();
            }, lazy2);
            return this.actualInstanceSize;
          }
          /** Gets the array class which encompass the current class. */
          get arrayClass() {
            return new Il2Cpp4.Class(Il2Cpp4.exports.classGetArrayClass(this, 1));
          }
          /** Gets the size of the object encompassed by the current array class. */
          get arrayElementSize() {
            return Il2Cpp4.exports.classGetArrayElementSize(this);
          }
          /** Gets the name of the assembly in which the current class is defined. */
          get assemblyName() {
            return Il2Cpp4.exports.classGetAssemblyName(this).readUtf8String().replace(".dll", "");
          }
          /** Gets the class that declares the current nested class. */
          get declaringClass() {
            return new Il2Cpp4.Class(Il2Cpp4.exports.classGetDeclaringType(this)).asNullable();
          }
          /** Gets the encompassed type of this array, reference, pointer or enum type. */
          get baseType() {
            return new Il2Cpp4.Type(Il2Cpp4.exports.classGetBaseType(this)).asNullable();
          }
          /** Gets the class of the object encompassed or referred to by the current array, pointer or reference class. */
          get elementClass() {
            return new Il2Cpp4.Class(Il2Cpp4.exports.classGetElementClass(this)).asNullable();
          }
          /** Gets the fields of the current class. */
          get fields() {
            return readNativeIterator2((_) => Il2Cpp4.exports.classGetFields(this, _)).map((_) => new Il2Cpp4.Field(_));
          }
          /** Gets the flags of the current class. */
          get flags() {
            return Il2Cpp4.exports.classGetFlags(this);
          }
          /** Gets the full name (namespace + name) of the current class. */
          get fullName() {
            return this.namespace ? `${this.namespace}.${this.name}` : this.name;
          }
          /** Gets the generic class of the current class if the current class is inflated. */
          get genericClass() {
            const klass = this.image.tryClass(this.fullName)?.asNullable();
            return klass?.equals(this) ? null : klass ?? null;
          }
          /** Gets the generics parameters of this generic class. */
          get generics() {
            if (!this.isGeneric && !this.isInflated) {
              return [];
            }
            const types = this.type.object.method("GetGenericArguments").invoke();
            return globalThis.Array.from(types).map((_) => new Il2Cpp4.Class(Il2Cpp4.exports.classFromObject(_)));
          }
          /** Determines whether the GC has tracking references to the current class instances. */
          get hasReferences() {
            return !!Il2Cpp4.exports.classHasReferences(this);
          }
          /** Determines whether ther current class has a valid static constructor. */
          get hasStaticConstructor() {
            const staticConstructor = this.tryMethod(".cctor");
            return staticConstructor != null && !staticConstructor.virtualAddress.isNull();
          }
          /** Gets the image in which the current class is defined. */
          get image() {
            return new Il2Cpp4.Image(Il2Cpp4.exports.classGetImage(this));
          }
          /** Gets the size of the instance of the current class. */
          get instanceSize() {
            return Il2Cpp4.exports.classGetInstanceSize(this);
          }
          /** Determines whether the current class is abstract. */
          get isAbstract() {
            return !!Il2Cpp4.exports.classIsAbstract(this);
          }
          /** Determines whether the current class is blittable. */
          get isBlittable() {
            return !!Il2Cpp4.exports.classIsBlittable(this);
          }
          /** Determines whether the current class is an enumeration. */
          get isEnum() {
            return !!Il2Cpp4.exports.classIsEnum(this);
          }
          /** Determines whether the current class is a generic one. */
          get isGeneric() {
            return !!Il2Cpp4.exports.classIsGeneric(this);
          }
          /** Determines whether the current class is inflated. */
          get isInflated() {
            return !!Il2Cpp4.exports.classIsInflated(this);
          }
          /** Determines whether the current class is an interface. */
          get isInterface() {
            return !!Il2Cpp4.exports.classIsInterface(this);
          }
          /** Determines whether the current class is a struct. */
          get isStruct() {
            return this.isValueType && !this.isEnum;
          }
          /** Determines whether the current class is a value type. */
          get isValueType() {
            return !!Il2Cpp4.exports.classIsValueType(this);
          }
          /** Gets the interfaces implemented or inherited by the current class. */
          get interfaces() {
            return readNativeIterator2((_) => Il2Cpp4.exports.classGetInterfaces(this, _)).map((_) => new Il2Cpp4.Class(_));
          }
          /** Gets the methods implemented by the current class. */
          get methods() {
            return readNativeIterator2((_) => Il2Cpp4.exports.classGetMethods(this, _)).map((_) => new Il2Cpp4.Method(_));
          }
          /** Gets the name of the current class. */
          get name() {
            return Il2Cpp4.exports.classGetName(this).readUtf8String();
          }
          /** Gets the namespace of the current class. */
          get namespace() {
            return Il2Cpp4.exports.classGetNamespace(this).readUtf8String() || void 0;
          }
          /** Gets the classes nested inside the current class. */
          get nestedClasses() {
            return readNativeIterator2((_) => Il2Cpp4.exports.classGetNestedClasses(this, _)).map((_) => new Il2Cpp4.Class(_));
          }
          /** Gets the class from which the current class directly inherits. */
          get parent() {
            return new Il2Cpp4.Class(Il2Cpp4.exports.classGetParent(this)).asNullable();
          }
          /** Gets the pointer class of the current class. */
          get pointerClass() {
            return new Il2Cpp4.Class(Il2Cpp4.exports.classFromObject(this.type.object.method("MakePointerType").invoke()));
          }
          /** Gets the rank (number of dimensions) of the current array class. */
          get rank() {
            let rank = 0;
            const name = this.name;
            for (let i = this.name.length - 1; i > 0; i--) {
              const c = name[i];
              if (c == "]")
                rank++;
              else if (c == "[" || rank == 0)
                break;
              else if (c == ",")
                rank++;
              else
                break;
            }
            return rank;
          }
          /** Gets a pointer to the static fields of the current class. */
          get staticFieldsData() {
            return Il2Cpp4.exports.classGetStaticFieldData(this);
          }
          /** Gets the size of the instance - as a value type - of the current class. */
          get valueTypeSize() {
            return Il2Cpp4.exports.classGetValueTypeSize(this, NULL);
          }
          /** Gets the type of the current class. */
          get type() {
            return new Il2Cpp4.Type(Il2Cpp4.exports.classGetType(this));
          }
          /** Allocates a new object of the current class. */
          alloc() {
            return new Il2Cpp4.Object(Il2Cpp4.exports.objectNew(this));
          }
          /** Gets the field identified by the given name. */
          field(name) {
            return this.tryField(name) ?? raise2(`couldn't find field ${name} in class ${this.type.name}`);
          }
          /** Gets the hierarchy of the current class. */
          *hierarchy(options) {
            let klass = options?.includeCurrent ?? true ? this : this.parent;
            while (klass) {
              yield klass;
              klass = klass.parent;
            }
          }
          /** Builds a generic instance of the current generic class. */
          inflate(...classes) {
            if (!this.isGeneric) {
              raise2(`cannot inflate class ${this.type.name} as it has no generic parameters`);
            }
            if (this.generics.length != classes.length) {
              raise2(`cannot inflate class ${this.type.name} as it needs ${this.generics.length} generic parameter(s), not ${classes.length}`);
            }
            const types = classes.map((_) => _.type.object);
            const typeArray = Il2Cpp4.array(Il2Cpp4.corlib.class("System.Type"), types);
            const inflatedType = this.type.object.method("MakeGenericType", 1).invoke(typeArray);
            return new Il2Cpp4.Class(Il2Cpp4.exports.classFromObject(inflatedType));
          }
          /** Calls the static constructor of the current class. */
          initialize() {
            Il2Cpp4.exports.classInitialize(this);
            return this;
          }
          /** Determines whether an instance of `other` class can be assigned to a variable of the current type. */
          isAssignableFrom(other) {
            return !!Il2Cpp4.exports.classIsAssignableFrom(this, other);
          }
          /** Determines whether the current class derives from `other` class. */
          isSubclassOf(other, checkInterfaces) {
            return !!Il2Cpp4.exports.classIsSubclassOf(this, other, +checkInterfaces);
          }
          /** Gets the method identified by the given name and parameter count. */
          method(name, parameterCount = -1) {
            return this.tryMethod(name, parameterCount) ?? raise2(`couldn't find method ${name} in class ${this.type.name}`);
          }
          /** Gets the nested class with the given name. */
          nested(name) {
            return this.tryNested(name) ?? raise2(`couldn't find nested class ${name} in class ${this.type.name}`);
          }
          /** Allocates a new object of the current class and calls its default constructor. */
          new() {
            const object = this.alloc();
            const exceptionArray = Memory.alloc(Process.pointerSize);
            Il2Cpp4.exports.objectInitialize(object, exceptionArray);
            const exception = exceptionArray.readPointer();
            if (!exception.isNull()) {
              raise2(new Il2Cpp4.Object(exception).toString());
            }
            return object;
          }
          /** Gets the field with the given name. */
          tryField(name) {
            return new Il2Cpp4.Field(Il2Cpp4.exports.classGetFieldFromName(this, Memory.allocUtf8String(name))).asNullable();
          }
          /** Gets the method with the given name and parameter count. */
          tryMethod(name, parameterCount = -1) {
            return new Il2Cpp4.Method(Il2Cpp4.exports.classGetMethodFromName(this, Memory.allocUtf8String(name), parameterCount)).asNullable();
          }
          /** Gets the nested class with the given name. */
          tryNested(name) {
            return this.nestedClasses.find((_) => _.name == name);
          }
          /** */
          toString() {
            const inherited = [this.parent].concat(this.interfaces);
            return `// ${this.assemblyName}
${this.isEnum ? `enum` : this.isStruct ? `struct` : this.isInterface ? `interface` : `class`} ${this.type.name}${inherited ? ` : ${inherited.map((_) => _?.type.name).join(`, `)}` : ``}
{
    ${this.fields.join(`
    `)}
    ${this.methods.join(`
    `)}
}`;
          }
          /** Executes a callback for every defined class. */
          static enumerate(block) {
            const callback = new NativeCallback((_) => block(new Il2Cpp4.Class(_)), "void", ["pointer", "pointer"]);
            return Il2Cpp4.exports.classForEach(callback, NULL);
          }
        };
        __decorate2([
          lazy2
        ], Class.prototype, "arrayClass", null);
        __decorate2([
          lazy2
        ], Class.prototype, "arrayElementSize", null);
        __decorate2([
          lazy2
        ], Class.prototype, "assemblyName", null);
        __decorate2([
          lazy2
        ], Class.prototype, "declaringClass", null);
        __decorate2([
          lazy2
        ], Class.prototype, "baseType", null);
        __decorate2([
          lazy2
        ], Class.prototype, "elementClass", null);
        __decorate2([
          lazy2
        ], Class.prototype, "fields", null);
        __decorate2([
          lazy2
        ], Class.prototype, "flags", null);
        __decorate2([
          lazy2
        ], Class.prototype, "fullName", null);
        __decorate2([
          lazy2
        ], Class.prototype, "generics", null);
        __decorate2([
          lazy2
        ], Class.prototype, "hasReferences", null);
        __decorate2([
          lazy2
        ], Class.prototype, "hasStaticConstructor", null);
        __decorate2([
          lazy2
        ], Class.prototype, "image", null);
        __decorate2([
          lazy2
        ], Class.prototype, "instanceSize", null);
        __decorate2([
          lazy2
        ], Class.prototype, "isAbstract", null);
        __decorate2([
          lazy2
        ], Class.prototype, "isBlittable", null);
        __decorate2([
          lazy2
        ], Class.prototype, "isEnum", null);
        __decorate2([
          lazy2
        ], Class.prototype, "isGeneric", null);
        __decorate2([
          lazy2
        ], Class.prototype, "isInflated", null);
        __decorate2([
          lazy2
        ], Class.prototype, "isInterface", null);
        __decorate2([
          lazy2
        ], Class.prototype, "isValueType", null);
        __decorate2([
          lazy2
        ], Class.prototype, "interfaces", null);
        __decorate2([
          lazy2
        ], Class.prototype, "methods", null);
        __decorate2([
          lazy2
        ], Class.prototype, "name", null);
        __decorate2([
          lazy2
        ], Class.prototype, "namespace", null);
        __decorate2([
          lazy2
        ], Class.prototype, "nestedClasses", null);
        __decorate2([
          lazy2
        ], Class.prototype, "parent", null);
        __decorate2([
          lazy2
        ], Class.prototype, "pointerClass", null);
        __decorate2([
          lazy2
        ], Class.prototype, "rank", null);
        __decorate2([
          lazy2
        ], Class.prototype, "staticFieldsData", null);
        __decorate2([
          lazy2
        ], Class.prototype, "valueTypeSize", null);
        __decorate2([
          lazy2
        ], Class.prototype, "type", null);
        Class = __decorate2([
          recycle2
        ], Class);
        Il2Cpp4.Class = Class;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        function delegate(klass, block) {
          const SystemDelegate = Il2Cpp4.corlib.class("System.Delegate");
          const SystemMulticastDelegate = Il2Cpp4.corlib.class("System.MulticastDelegate");
          if (!SystemDelegate.isAssignableFrom(klass)) {
            raise2(`cannot create a delegate for ${klass.type.name} as it's a non-delegate class`);
          }
          if (klass.equals(SystemDelegate) || klass.equals(SystemMulticastDelegate)) {
            raise2(`cannot create a delegate for neither ${SystemDelegate.type.name} nor ${SystemMulticastDelegate.type.name}, use a subclass instead`);
          }
          const delegate2 = klass.alloc();
          const key = delegate2.handle.toString();
          const Invoke = delegate2.tryMethod("Invoke") ?? raise2(`cannot create a delegate for ${klass.type.name}, there is no Invoke method`);
          delegate2.method(".ctor").invoke(delegate2, Invoke.handle);
          const callback = Invoke.wrap(block);
          delegate2.field("method_ptr").value = callback;
          delegate2.field("invoke_impl").value = callback;
          Il2Cpp4._callbacksToKeepAlive[key] = callback;
          return delegate2;
        }
        Il2Cpp4.delegate = delegate;
        Il2Cpp4._callbacksToKeepAlive = {};
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        let Domain = class Domain extends NativeStruct2 {
          /** Gets the assemblies that have been loaded into the execution context of the application domain. */
          get assemblies() {
            let handles = readNativeList2((_) => Il2Cpp4.exports.domainGetAssemblies(this, _));
            if (handles.length == 0) {
              const assemblyObjects = this.object.method("GetAssemblies").overload().invoke();
              handles = globalThis.Array.from(assemblyObjects).map((_) => _.field("_mono_assembly").value);
            }
            return handles.map((_) => new Il2Cpp4.Assembly(_));
          }
          /** Gets the encompassing object of the application domain. */
          get object() {
            return Il2Cpp4.corlib.class("System.AppDomain").method("get_CurrentDomain").invoke();
          }
          /** Opens and loads the assembly with the given name. */
          assembly(name) {
            return this.tryAssembly(name) ?? raise2(`couldn't find assembly ${name}`);
          }
          /** Attached a new thread to the application domain. */
          attach() {
            return new Il2Cpp4.Thread(Il2Cpp4.exports.threadAttach(this));
          }
          /** Opens and loads the assembly with the given name. */
          tryAssembly(name) {
            return new Il2Cpp4.Assembly(Il2Cpp4.exports.domainGetAssemblyFromName(this, Memory.allocUtf8String(name))).asNullable();
          }
        };
        __decorate2([
          lazy2
        ], Domain.prototype, "assemblies", null);
        __decorate2([
          lazy2
        ], Domain.prototype, "object", null);
        Domain = __decorate2([
          recycle2
        ], Domain);
        Il2Cpp4.Domain = Domain;
        getter2(Il2Cpp4, "domain", () => {
          return new Il2Cpp4.Domain(Il2Cpp4.exports.domainGet());
        }, lazy2);
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        class Field extends NativeStruct2 {
          /** Gets the class in which this field is defined. */
          get class() {
            return new Il2Cpp4.Class(Il2Cpp4.exports.fieldGetClass(this));
          }
          /** Gets the flags of the current field. */
          get flags() {
            return Il2Cpp4.exports.fieldGetFlags(this);
          }
          /** Determines whether this field value is known at compile time. */
          get isLiteral() {
            return (this.flags & 64) != 0;
          }
          /** Determines whether this field is static. */
          get isStatic() {
            return (this.flags & 16) != 0;
          }
          /** Determines whether this field is thread static. */
          get isThreadStatic() {
            const offset = Il2Cpp4.corlib.class("System.AppDomain").field("type_resolve_in_progress").offset;
            getter2(Il2Cpp4.Field.prototype, "isThreadStatic", function() {
              return this.offset == offset;
            }, lazy2);
            return this.isThreadStatic;
          }
          /** Gets the access modifier of this field. */
          get modifier() {
            switch (this.flags & 7) {
              case 1:
                return "private";
              case 2:
                return "private protected";
              case 3:
                return "internal";
              case 4:
                return "protected";
              case 5:
                return "protected internal";
              case 6:
                return "public";
            }
          }
          /** Gets the name of this field. */
          get name() {
            return Il2Cpp4.exports.fieldGetName(this).readUtf8String();
          }
          /** Gets the offset of this field, calculated as the difference with its owner virtual address. */
          get offset() {
            return Il2Cpp4.exports.fieldGetOffset(this);
          }
          /** Gets the type of this field. */
          get type() {
            return new Il2Cpp4.Type(Il2Cpp4.exports.fieldGetType(this));
          }
          /** Gets the value of this field. */
          get value() {
            if (!this.isStatic) {
              raise2(`cannot access instance field ${this.class.type.name}::${this.name} from a class, use an object instead`);
            }
            const handle = Memory.alloc(Process.pointerSize);
            Il2Cpp4.exports.fieldGetStaticValue(this.handle, handle);
            return Il2Cpp4.read(handle, this.type);
          }
          /** Sets the value of this field. Thread static or literal values cannot be altered yet. */
          set value(value) {
            if (!this.isStatic) {
              raise2(`cannot access instance field ${this.class.type.name}::${this.name} from a class, use an object instead`);
            }
            if (this.isThreadStatic || this.isLiteral) {
              raise2(`cannot write the value of field ${this.name} as it's thread static or literal`);
            }
            const handle = (
              // pointer-like values should be passed as-is, but boxed
              // value types (primitives included) must be unboxed first
              value instanceof Il2Cpp4.Object && this.type.class.isValueType ? value.unbox() : value instanceof NativeStruct2 ? value.handle : value instanceof NativePointer ? value : Il2Cpp4.write(Memory.alloc(this.type.class.valueTypeSize), value, this.type)
            );
            Il2Cpp4.exports.fieldSetStaticValue(this.handle, handle);
          }
          /** */
          toString() {
            return `${this.isThreadStatic ? `[ThreadStatic] ` : ``}${this.isStatic ? `static ` : ``}${this.type.name} ${this.name}${this.isLiteral ? ` = ${this.type.class.isEnum ? Il2Cpp4.read(this.value.handle, this.type.class.baseType) : this.value}` : ``};${this.isThreadStatic || this.isLiteral ? `` : ` // 0x${this.offset.toString(16)}`}`;
          }
          /**
           * @internal
           * Binds the current field to a {@link Il2Cpp.Object} or a
           * {@link Il2Cpp.ValueType} (also known as *instances*), so that it is
           * possible to retrieve its value - see {@link Il2Cpp.Field.value} for
           * details. \
           * Binding a static field is forbidden.
           */
          bind(instance) {
            if (this.isStatic) {
              raise2(`cannot bind static field ${this.class.type.name}::${this.name} to an instance`);
            }
            const offset = this.offset - (instance instanceof Il2Cpp4.ValueType ? Il2Cpp4.Object.headerSize : 0);
            return new Proxy(this, {
              get(target, property) {
                if (property == "value") {
                  return Il2Cpp4.read(instance.handle.add(offset), target.type);
                }
                return Reflect.get(target, property);
              },
              set(target, property, value) {
                if (property == "value") {
                  Il2Cpp4.write(instance.handle.add(offset), value, target.type);
                  return true;
                }
                return Reflect.set(target, property, value);
              }
            });
          }
        }
        __decorate2([
          lazy2
        ], Field.prototype, "class", null);
        __decorate2([
          lazy2
        ], Field.prototype, "flags", null);
        __decorate2([
          lazy2
        ], Field.prototype, "isLiteral", null);
        __decorate2([
          lazy2
        ], Field.prototype, "isStatic", null);
        __decorate2([
          lazy2
        ], Field.prototype, "isThreadStatic", null);
        __decorate2([
          lazy2
        ], Field.prototype, "modifier", null);
        __decorate2([
          lazy2
        ], Field.prototype, "name", null);
        __decorate2([
          lazy2
        ], Field.prototype, "offset", null);
        __decorate2([
          lazy2
        ], Field.prototype, "type", null);
        Il2Cpp4.Field = Field;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        class GCHandle {
          handle;
          /** @internal */
          constructor(handle) {
            this.handle = handle;
          }
          /** Gets the object associated to this handle. */
          get target() {
            return new Il2Cpp4.Object(Il2Cpp4.exports.gcHandleGetTarget(this.handle)).asNullable();
          }
          /** Frees this handle. */
          free() {
            return Il2Cpp4.exports.gcHandleFree(this.handle);
          }
        }
        Il2Cpp4.GCHandle = GCHandle;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        let Image = class Image extends NativeStruct2 {
          /** Gets the assembly in which the current image is defined. */
          get assembly() {
            return new Il2Cpp4.Assembly(Il2Cpp4.exports.imageGetAssembly(this));
          }
          /** Gets the amount of classes defined in this image. */
          get classCount() {
            if (Il2Cpp4.exports.imageGetClassCount.isNull()) {
              return this.classes.length;
            } else {
              return Il2Cpp4.exports.imageGetClassCount(this);
            }
          }
          /** Gets the classes defined in this image. */
          get classes() {
            if (Il2Cpp4.exports.imageGetClass.isNull()) {
              const types = this.assembly.object.method("GetTypes").invoke(false);
              const classes = globalThis.Array.from(types, (_) => new Il2Cpp4.Class(Il2Cpp4.exports.classFromObject(_)));
              const Module2 = this.tryClass("<Module>");
              if (Module2) {
                classes.unshift(Module2);
              }
              return classes;
            } else {
              return globalThis.Array.from(globalThis.Array(this.classCount), (_, i) => new Il2Cpp4.Class(Il2Cpp4.exports.imageGetClass(this, i)));
            }
          }
          /** Gets the name of this image. */
          get name() {
            return Il2Cpp4.exports.imageGetName(this).readUtf8String();
          }
          /** Gets the class with the specified name defined in this image. */
          class(name) {
            return this.tryClass(name) ?? raise2(`couldn't find class ${name} in assembly ${this.name}`);
          }
          /** Gets the class with the specified name defined in this image. */
          tryClass(name) {
            const dotIndex = name.lastIndexOf(".");
            const classNamespace = Memory.allocUtf8String(dotIndex == -1 ? "" : name.slice(0, dotIndex));
            const className = Memory.allocUtf8String(name.slice(dotIndex + 1));
            return new Il2Cpp4.Class(Il2Cpp4.exports.classFromName(this, classNamespace, className)).asNullable();
          }
        };
        __decorate2([
          lazy2
        ], Image.prototype, "assembly", null);
        __decorate2([
          lazy2
        ], Image.prototype, "classCount", null);
        __decorate2([
          lazy2
        ], Image.prototype, "classes", null);
        __decorate2([
          lazy2
        ], Image.prototype, "name", null);
        Image = __decorate2([
          recycle2
        ], Image);
        Il2Cpp4.Image = Image;
        getter2(Il2Cpp4, "corlib", () => {
          return new Il2Cpp4.Image(Il2Cpp4.exports.getCorlib());
        }, lazy2);
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        class MemorySnapshot extends NativeStruct2 {
          /** Captures a memory snapshot. */
          static capture() {
            return new Il2Cpp4.MemorySnapshot();
          }
          /** Creates a memory snapshot with the given handle. */
          constructor(handle = Il2Cpp4.exports.memorySnapshotCapture()) {
            super(handle);
          }
          /** Gets any initialized class. */
          get classes() {
            return readNativeIterator2((_) => Il2Cpp4.exports.memorySnapshotGetClasses(this, _)).map((_) => new Il2Cpp4.Class(_));
          }
          /** Gets the objects tracked by this memory snapshot. */
          get objects() {
            return readNativeList2((_) => Il2Cpp4.exports.memorySnapshotGetObjects(this, _)).filter((_) => !_.isNull()).map((_) => new Il2Cpp4.Object(_));
          }
          /** Frees this memory snapshot. */
          free() {
            Il2Cpp4.exports.memorySnapshotFree(this);
          }
        }
        __decorate2([
          lazy2
        ], MemorySnapshot.prototype, "classes", null);
        __decorate2([
          lazy2
        ], MemorySnapshot.prototype, "objects", null);
        Il2Cpp4.MemorySnapshot = MemorySnapshot;
        function memorySnapshot(block) {
          const memorySnapshot2 = Il2Cpp4.MemorySnapshot.capture();
          const result = block(memorySnapshot2);
          memorySnapshot2.free();
          return result;
        }
        Il2Cpp4.memorySnapshot = memorySnapshot;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        class Method extends NativeStruct2 {
          /** Gets the class in which this method is defined. */
          get class() {
            return new Il2Cpp4.Class(Il2Cpp4.exports.methodGetClass(this));
          }
          /** Gets the flags of the current method. */
          get flags() {
            return Il2Cpp4.exports.methodGetFlags(this, NULL);
          }
          /** Gets the implementation flags of the current method. */
          get implementationFlags() {
            const implementationFlagsPointer = Memory.alloc(Process.pointerSize);
            Il2Cpp4.exports.methodGetFlags(this, implementationFlagsPointer);
            return implementationFlagsPointer.readU32();
          }
          /** */
          get fridaSignature() {
            const types = [];
            for (const parameter of this.parameters) {
              types.push(parameter.type.fridaAlias);
            }
            if (this.nativeSignatureHasInstanceSlot) {
              types.unshift("pointer");
            }
            if (this.isInflated) {
              types.push("pointer");
            }
            return types;
          }
          /** Gets the generic parameters of this generic method. */
          get generics() {
            if (!this.isGeneric) {
              return [];
            }
            const types = this.object.method("GetGenericArguments").invoke();
            return globalThis.Array.from(types).map((_) => new Il2Cpp4.Class(Il2Cpp4.exports.classFromObject(_)));
          }
          /** Determines whether this method is external. */
          get isExternal() {
            return (this.implementationFlags & 4096) != 0;
          }
          /** Determines whether this method is generic. */
          get isGeneric() {
            return !!Il2Cpp4.exports.methodIsGeneric(this);
          }
          /** Determines whether this method is inflated (generic with a concrete type parameter). */
          get isInflated() {
            return !!Il2Cpp4.exports.methodIsInflated(this);
          }
          /** Determines whether this method is static. */
          get isStatic() {
            return !Il2Cpp4.exports.methodIsInstance(this);
          }
          /** Determines whether this method is synchronized. */
          get isSynchronized() {
            return (this.implementationFlags & 32) != 0;
          }
          /** Gets the access modifier of this method. */
          get modifier() {
            switch (this.flags & 7) {
              case 1:
                return "private";
              case 2:
                return "private protected";
              case 3:
                return "internal";
              case 4:
                return "protected";
              case 5:
                return "protected internal";
              case 6:
                return "public";
            }
          }
          /** Gets the name of this method. */
          get name() {
            return Il2Cpp4.exports.methodGetName(this).readUtf8String();
          }
          /** @internal */
          get nativeFunction() {
            return new NativeFunction(this.virtualAddress, this.returnType.fridaAlias, this.fridaSignature);
          }
          /** @internal */
          get nativeSignatureHasInstanceSlot() {
            return !this.isStatic || staticMethodsRequireInstanceParam();
          }
          /** Gets the encompassing object of the current method. */
          get object() {
            return new Il2Cpp4.Object(Il2Cpp4.exports.methodGetObject(this, NULL));
          }
          /** Gets the amount of parameters of this method. */
          get parameterCount() {
            return Il2Cpp4.exports.methodGetParameterCount(this);
          }
          /** Gets the parameters of this method. */
          get parameters() {
            return globalThis.Array.from(globalThis.Array(this.parameterCount), (_, i) => {
              const parameterName = Il2Cpp4.exports.methodGetParameterName(this, i).readUtf8String();
              const parameterType = Il2Cpp4.exports.methodGetParameterType(this, i);
              return new Il2Cpp4.Parameter(parameterName, i, new Il2Cpp4.Type(parameterType));
            });
          }
          /** Gets the relative virtual address (RVA) of this method. */
          get relativeVirtualAddress() {
            return this.virtualAddress.sub(Il2Cpp4.module.base);
          }
          /** Gets the return type of this method. */
          get returnType() {
            return new Il2Cpp4.Type(Il2Cpp4.exports.methodGetReturnType(this));
          }
          /** Gets the virtual address (VA) of this method. */
          get virtualAddress() {
            const offset = virtualAddressOffset();
            getter2(Il2Cpp4.Method.prototype, "virtualAddress", function() {
              return this.handle.add(offset).readPointer();
            }, lazy2);
            Il2Cpp4.corlib.class("System.Reflection.Module").method(".cctor").invoke();
            return this.virtualAddress;
          }
          /** Replaces the body of this method. */
          set implementation(block) {
            try {
              Interceptor.replace(this.virtualAddress, this.wrap(block));
            } catch (e) {
              switch (e.message) {
                case "access violation accessing 0x0":
                  raise2(`couldn't set implementation for method ${this.name} as it has a NULL virtual address`);
                case /unable to intercept function at \w+; please file a bug/.exec(e.message)?.input:
                  warn2(`couldn't set implementation for method ${this.name} as it may be a thunk`);
                  break;
                case "already replaced this function":
                  warn2(`couldn't set implementation for method ${this.name} as it has already been replaced by a thunk`);
                  break;
                default:
                  throw e;
              }
            }
          }
          /** Creates a generic instance of the current generic method. */
          inflate(...classes) {
            if (!this.isGeneric || this.generics.length != classes.length) {
              for (const method of this.overloads()) {
                if (method.isGeneric && method.generics.length == classes.length) {
                  return method.inflate(...classes);
                }
              }
              raise2(`could not find inflatable signature of method ${this.name} with ${classes.length} generic parameter(s)`);
            }
            const types = classes.map((_) => _.type.object);
            const typeArray = Il2Cpp4.array(Il2Cpp4.corlib.class("System.Type"), types);
            const inflatedMethodObject = this.object.method("MakeGenericMethod", 1).invoke(typeArray);
            return new Il2Cpp4.Method(inflatedMethodObject.field("mhandle").value);
          }
          /** Invokes this method. */
          invoke(...parameters) {
            if (!this.isStatic) {
              raise2(`cannot invoke non-static method ${this.name} as it must be invoked throught a Il2Cpp.Object, not a Il2Cpp.Class`);
            }
            return this.invokeRaw(NULL, ...parameters);
          }
          /** @internal */
          invokeRaw(instance, ...parameters) {
            const allocatedParameters = parameters.map(Il2Cpp4.toFridaValue);
            if (this.nativeSignatureHasInstanceSlot) {
              allocatedParameters.unshift(instance);
            }
            if (this.isInflated) {
              allocatedParameters.push(this.handle);
            }
            try {
              const returnValue = this.nativeFunction(...allocatedParameters);
              return Il2Cpp4.fromFridaValue(returnValue, this.returnType);
            } catch (e) {
              if (e == null) {
                raise2("an unexpected native invocation exception occurred, this is due to parameter types mismatch");
              }
              switch (e.message) {
                case "bad argument count":
                  raise2(`couldn't invoke method ${this.name} as it needs ${this.parameterCount} parameter(s), not ${parameters.length}`);
                case "expected a pointer":
                case "expected number":
                case "expected array with fields":
                  raise2(`couldn't invoke method ${this.name} using incorrect parameter types`);
              }
              throw e;
            }
          }
          /** Gets the overloaded method with the given parameter types. */
          overload(...typeNamesOrClasses) {
            const method = this.tryOverload(...typeNamesOrClasses);
            return method ?? raise2(`couldn't find overloaded method ${this.name}(${typeNamesOrClasses.map((_) => _ instanceof Il2Cpp4.Class ? _.type.name : _)})`);
          }
          /** @internal */
          *overloads() {
            for (const klass of this.class.hierarchy()) {
              for (const method of klass.methods) {
                if (this.name == method.name) {
                  yield method;
                }
              }
            }
          }
          /** Gets the parameter with the given name. */
          parameter(name) {
            return this.tryParameter(name) ?? raise2(`couldn't find parameter ${name} in method ${this.name}`);
          }
          /** Restore the original method implementation. */
          revert() {
            Interceptor.revert(this.virtualAddress);
            Interceptor.flush();
          }
          /** Gets the overloaded method with the given parameter types. */
          tryOverload(...typeNamesOrClasses) {
            const minScore = typeNamesOrClasses.length * 1;
            const maxScore = typeNamesOrClasses.length * 2;
            let candidate = void 0;
            loop: for (const method of this.overloads()) {
              if (method.parameterCount != typeNamesOrClasses.length)
                continue;
              let score = 0;
              let i = 0;
              for (const parameter of method.parameters) {
                const desiredTypeNameOrClass = typeNamesOrClasses[i];
                if (desiredTypeNameOrClass instanceof Il2Cpp4.Class) {
                  if (parameter.type.is(desiredTypeNameOrClass.type)) {
                    score += 2;
                  } else if (parameter.type.class.isAssignableFrom(desiredTypeNameOrClass)) {
                    score += 1;
                  } else {
                    continue loop;
                  }
                } else if (parameter.type.name == desiredTypeNameOrClass) {
                  score += 2;
                } else {
                  continue loop;
                }
                i++;
              }
              if (score < minScore) {
                continue;
              } else if (score == maxScore) {
                return method;
              } else if (candidate == void 0 || score > candidate[0]) {
                candidate = [score, method];
              } else if (score == candidate[0]) {
                let i2 = 0;
                for (const parameter of candidate[1].parameters) {
                  if (parameter.type.class.isAssignableFrom(method.parameters[i2].type.class)) {
                    candidate = [score, method];
                    continue loop;
                  }
                  i2++;
                }
              }
            }
            return candidate?.[1];
          }
          /** Gets the parameter with the given name. */
          tryParameter(name) {
            return this.parameters.find((_) => _.name == name);
          }
          /** */
          toString() {
            return `${this.isStatic ? `static ` : ``}${this.returnType.name} ${this.name}${this.generics.length > 0 ? `<${this.generics.map((_) => _.type.name).join(",")}>` : ""}(${this.parameters.join(`, `)});${this.virtualAddress.isNull() ? `` : ` // 0x${this.relativeVirtualAddress.toString(16).padStart(8, `0`)}`}`;
          }
          /**
           * @internal
           * Binds the current method to a {@link Il2Cpp.Object} or a
           * {@link Il2Cpp.ValueType} (also known as *instances*), so that it is
           * possible to invoke it - see {@link Il2Cpp.Method.invoke} for
           * details. \
           * Binding a static method is forbidden.
           */
          bind(instance) {
            if (this.isStatic) {
              raise2(`cannot bind static method ${this.class.type.name}::${this.name} to an instance`);
            }
            return new Proxy(this, {
              get(target, property, receiver) {
                switch (property) {
                  case "invoke":
                    const handle = instance instanceof Il2Cpp4.ValueType ? target.class.isValueType ? instance.handle.sub(structMethodsRequireObjectInstances() ? Il2Cpp4.Object.headerSize : 0) : raise2(`cannot invoke method ${target.class.type.name}::${target.name} against a value type, you must box it first`) : target.class.isValueType ? instance.handle.add(structMethodsRequireObjectInstances() ? 0 : Il2Cpp4.Object.headerSize) : instance.handle;
                    return target.invokeRaw.bind(target, handle);
                  case "overloads":
                    return function* () {
                      for (const method of target[property]()) {
                        if (!method.isStatic) {
                          yield method;
                        }
                      }
                    };
                  case "inflate":
                  case "overload":
                  case "tryOverload":
                    const member = Reflect.get(target, property).bind(receiver);
                    return function(...args) {
                      return member(...args)?.bind(instance);
                    };
                }
                return Reflect.get(target, property);
              }
            });
          }
          /** @internal */
          wrap(block) {
            const parameterStartIndex = +this.nativeSignatureHasInstanceSlot;
            return new NativeCallback((...args) => {
              const thisObject = this.isStatic ? this.class : this.class.isValueType ? new Il2Cpp4.ValueType(args[0].add(structMethodsRequireObjectInstances() ? Il2Cpp4.Object.headerSize : 0), this.class.type) : new Il2Cpp4.Object(args[0]);
              const parameters = this.parameters.map((_, i) => Il2Cpp4.fromFridaValue(args[i + parameterStartIndex], _.type));
              const result = block.call(thisObject, ...parameters);
              return Il2Cpp4.toFridaValue(result);
            }, this.returnType.fridaAlias, this.fridaSignature);
          }
          /**
           * Attempts to find a {@link Il2Cpp.Method} given its virtual address, that is, the native
           * function's first instruction address.
           *
           * Please note that different generic methods (or methods belonging to generic classes) may
           * share the same virtual address due to IL2CPP generic sharing: as a consequence, an
           * unexpected `Il2Cpp.Method` might be returned. However, such shared virtual addresses are
           * not actually invocable, so any address taken from runtime execution (e.g. from tracing)
           * is not affected.
           *
           * To resolve a method from any address within the native function body, use
           * {@link Il2Cpp.Method.fromAnyAddress}.
           * ```ts
           * const virtualAddress: NativePointer = ...;
           * Il2Cpp.Method.fromVirtualAddress(virtualAddress);
           * ```
           */
          static fromVirtualAddress(virtualAddress) {
            return this.tryFromVirtualAddress(virtualAddress) ?? raise2(`couldn't find method at virtual address ${virtualAddress}`);
          }
          /**
           * Just like {@link Il2Cpp.Method.fromVirtualAddress}, but returns `undefined` if no method
           * is found.
           * ```ts
           * const virtualAddress: NativePointer = ...;
           * Il2Cpp.Method.tryFromVirtualAddress(virtualAddress);
           * ```
           */
          static tryFromVirtualAddress(virtualAddress) {
            if (virtualAddress.isNull()) {
              raise2("method virtual address cannot be null");
            }
            const rangeProvider = function* () {
              yield* rangesHavingMethodDefinitionsCache.values();
              yield* Process.enumerateRanges("rw-").filter((_) => _.file == void 0);
            };
            for (const range of rangeProvider()) {
              let matches;
              try {
                matches = Memory.scanSync(range.base, range.size, virtualAddress.toMatchPattern());
              } catch (_) {
                continue;
              }
              for (const { address } of matches) {
                const method = new Il2Cpp4.Method(address.sub(virtualAddressOffset()));
                try {
                  if (method.name == null) {
                    continue;
                  }
                } catch (_) {
                  continue;
                }
                const currentRange = rangesHavingMethodDefinitionsCache.get(range.base.toInt32());
                if (currentRange == void 0 || currentRange.size != range.size) {
                  rangesHavingMethodDefinitionsCache.set(range.base.toInt32(), range);
                }
                return method;
              }
            }
          }
          /**
           * Attempts to find a {@link Il2Cpp.Method} given its relative virtual address, that is,
           * the native function's first instruction offset from the IL2CPP module base.
           * ```ts
           * Il2Cpp.Method.fromRelativeVirtualAddress("0x004ac1e");
           * ```
           */
          static fromRelativeVirtualAddress(relativeVirtualAddress) {
            return this.tryFromRelativeVirtualAddress(relativeVirtualAddress) ?? raise2(`couldn't find method with RVA 0x${relativeVirtualAddress.toString(16)}`);
          }
          /**
           * Just like {@link Il2Cpp.Method.fromRelativeVirtualAddress}, but returns `undefined`
           * if no method is found.
           * ```ts
           * Il2Cpp.Method.tryFromVirtualAddress("0x004ac1e");
           * ```
           */
          static tryFromRelativeVirtualAddress(relativeVirtualAddress) {
            return this.tryFromVirtualAddress(Il2Cpp4.module.base.add(ptr(relativeVirtualAddress)));
          }
          /**
           * Attempts to find the {@link Il2Cpp.Method} whose native function contains the given
           * address.
           * Unlike {@link Il2Cpp.Method.fromVirtualAddress}, this accepts any address within the
           * native function body, not only its first instruction address.
           *
           * This combines {@link Process.findFunctionRange} and
           * {@link Il2Cpp.Method.fromVirtualAddress}.
           * ```ts
           * const address: NativePointer = ...;
           * Il2Cpp.Method.fromAnyAddress(address);
           * ```
           */
          static fromAnyAddress(address) {
            return this.tryFromAnyAddress(address) ?? raise2(`couldn't find method containing address ${address}`);
          }
          /**
           * Just like {@link Il2Cpp.Method.fromAnyAddress}, but returns `undefined` if no method
           * is found.
           * ```ts
           * const address: NativePointer = ...;
           * Il2Cpp.Method.tryFromAnyAddress(address);
           * ```
           */
          static tryFromAnyAddress(address) {
            const range = Process.findFunctionRange(address);
            return range == null ? void 0 : this.tryFromVirtualAddress(range.base);
          }
        }
        __decorate2([
          lazy2
        ], Method.prototype, "class", null);
        __decorate2([
          lazy2
        ], Method.prototype, "flags", null);
        __decorate2([
          lazy2
        ], Method.prototype, "implementationFlags", null);
        __decorate2([
          lazy2
        ], Method.prototype, "fridaSignature", null);
        __decorate2([
          lazy2
        ], Method.prototype, "generics", null);
        __decorate2([
          lazy2
        ], Method.prototype, "isExternal", null);
        __decorate2([
          lazy2
        ], Method.prototype, "isGeneric", null);
        __decorate2([
          lazy2
        ], Method.prototype, "isInflated", null);
        __decorate2([
          lazy2
        ], Method.prototype, "isStatic", null);
        __decorate2([
          lazy2
        ], Method.prototype, "isSynchronized", null);
        __decorate2([
          lazy2
        ], Method.prototype, "modifier", null);
        __decorate2([
          lazy2
        ], Method.prototype, "name", null);
        __decorate2([
          lazy2
        ], Method.prototype, "nativeFunction", null);
        __decorate2([
          lazy2
        ], Method.prototype, "object", null);
        __decorate2([
          lazy2
        ], Method.prototype, "parameterCount", null);
        __decorate2([
          lazy2
        ], Method.prototype, "parameters", null);
        __decorate2([
          lazy2
        ], Method.prototype, "relativeVirtualAddress", null);
        __decorate2([
          lazy2
        ], Method.prototype, "returnType", null);
        Il2Cpp4.Method = Method;
        let staticMethodsRequireInstanceParam = () => {
          const SystemObject = Il2Cpp4.corlib.class("System.Object");
          const Equals = new NativeFunction(SystemObject.method("Equals", 2).virtualAddress, "bool", ["pointer", "pointer"]);
          const sentinel = SystemObject.new();
          const equality = Equals(sentinel, sentinel);
          const result = !equality;
          return (staticMethodsRequireInstanceParam = () => result)();
        };
        let structMethodsRequireObjectInstances = () => {
          const object = Il2Cpp4.corlib.class("System.Int64").alloc();
          object.field("m_value").value = 3735928559;
          const result = object.method("Equals", 1).overload(object.class).invokeRaw(object, 3735928559);
          return (structMethodsRequireObjectInstances = () => result)();
        };
        let virtualAddressOffset = () => {
          const FilterTypeName = Il2Cpp4.corlib.class("System.Reflection.Module").initialize().field("FilterTypeName").value;
          const FilterTypeNameMethodPointer = FilterTypeName.field("method_ptr").value;
          const FilterTypeNameMethod = FilterTypeName.field("method").value;
          const offset = FilterTypeNameMethod.offsetOf((_) => _.readPointer().equals(FilterTypeNameMethodPointer)) ?? raise2("couldn't find the virtual address offset in the native method struct");
          return (virtualAddressOffset = () => offset)();
        };
        const rangesHavingMethodDefinitionsCache = /* @__PURE__ */ new Map();
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        class Object2 extends NativeStruct2 {
          /** Gets the Il2CppObject struct size, possibly equal to `Process.pointerSize * 2`. */
          static get headerSize() {
            return Il2Cpp4.corlib.class("System.Object").instanceSize;
          }
          /**
           * Returns the same object, but having its parent class as class.
           * It basically is the C# `base` keyword, so that parent members can be
           * accessed.
           *
           * **Example** \
           * Consider the following classes:
           * ```csharp
           * class Foo
           * {
           *     int foo()
           *     {
           *          return 1;
           *     }
           * }
           * class Bar : Foo
           * {
           *     new int foo()
           *     {
           *          return 2;
           *     }
           * }
           * ```
           * then:
           * ```ts
           * const Bar: Il2Cpp.Class = ...;
           * const bar = Bar.new();
           *
           * console.log(bar.foo()); // 2
           * console.log(bar.base.foo()); // 1
           * ```
           */
          get base() {
            if (this.class.parent == null) {
              raise2(`class ${this.class.type.name} has no parent`);
            }
            return new Proxy(this, {
              get(target, property, receiver) {
                if (property == "class") {
                  return Reflect.get(target, property).parent;
                } else if (property == "base") {
                  return Reflect.getOwnPropertyDescriptor(Il2Cpp4.Object.prototype, property).get.bind(receiver)();
                }
                return Reflect.get(target, property);
              }
            });
          }
          /** Gets the class of this object. */
          get class() {
            return new Il2Cpp4.Class(Il2Cpp4.exports.objectGetClass(this));
          }
          /** Returns a monitor for this object. */
          get monitor() {
            return new Il2Cpp4.Object.Monitor(this);
          }
          /** Gets the size of the current object. */
          get size() {
            return Il2Cpp4.exports.objectGetSize(this);
          }
          /** Gets the non-static field with the given name of the current class hierarchy. */
          field(name) {
            return this.tryField(name) ?? raise2(`couldn't find non-static field ${name} in hierarchy of class ${this.class.type.name}`);
          }
          /** Gets the non-static method with the given name (and optionally parameter count) of the current class hierarchy. */
          method(name, parameterCount = -1) {
            return this.tryMethod(name, parameterCount) ?? raise2(`couldn't find non-static method ${name} in hierarchy of class ${this.class.type.name}`);
          }
          /** Creates a reference to this object. */
          ref(pin) {
            return new Il2Cpp4.GCHandle(Il2Cpp4.exports.gcHandleNew(this, +pin));
          }
          /** Gets the correct virtual method from the given virtual method. */
          virtualMethod(method) {
            return new Il2Cpp4.Method(Il2Cpp4.exports.objectGetVirtualMethod(this, method)).bind(this);
          }
          /** Gets the non-static field with the given name of the current class hierarchy, if it exists. */
          tryField(name) {
            const field = this.class.tryField(name);
            if (field?.isStatic) {
              for (const klass of this.class.hierarchy({ includeCurrent: false })) {
                for (const field2 of klass.fields) {
                  if (field2.name == name && !field2.isStatic) {
                    return field2.bind(this);
                  }
                }
              }
              return void 0;
            }
            return field?.bind(this);
          }
          /** Gets the non-static method with the given name (and optionally parameter count) of the current class hierarchy, if it exists. */
          tryMethod(name, parameterCount = -1) {
            const method = this.class.tryMethod(name, parameterCount);
            if (method?.isStatic) {
              for (const klass of this.class.hierarchy()) {
                for (const method2 of klass.methods) {
                  if (method2.name == name && !method2.isStatic && (parameterCount < 0 || method2.parameterCount == parameterCount)) {
                    return method2.bind(this);
                  }
                }
              }
              return void 0;
            }
            return method?.bind(this);
          }
          /** */
          toString() {
            return this.isNull() ? "null" : this.method("ToString", 0).invoke().content ?? "null";
          }
          /** Unboxes the value type (either a primitive, a struct or an enum) out of this object. */
          unbox() {
            return this.class.isValueType ? new Il2Cpp4.ValueType(Il2Cpp4.exports.objectUnbox(this), this.class.type) : raise2(`couldn't unbox instances of ${this.class.type.name} as they are not value types`);
          }
          /** Creates a weak reference to this object. */
          weakRef(trackResurrection) {
            return new Il2Cpp4.GCHandle(Il2Cpp4.exports.gcHandleNewWeakRef(this, +trackResurrection));
          }
        }
        __decorate2([
          lazy2
        ], Object2.prototype, "class", null);
        __decorate2([
          lazy2
        ], Object2.prototype, "size", null);
        __decorate2([
          lazy2
        ], Object2, "headerSize", null);
        Il2Cpp4.Object = Object2;
        (function(Object3) {
          class Monitor {
            handle;
            /** @internal */
            constructor(handle) {
              this.handle = handle;
            }
            /** Acquires an exclusive lock on the current object. */
            enter() {
              return Il2Cpp4.exports.monitorEnter(this.handle);
            }
            /** Release an exclusive lock on the current object. */
            exit() {
              return Il2Cpp4.exports.monitorExit(this.handle);
            }
            /** Notifies a thread in the waiting queue of a change in the locked object's state. */
            pulse() {
              return Il2Cpp4.exports.monitorPulse(this.handle);
            }
            /** Notifies all waiting threads of a change in the object's state. */
            pulseAll() {
              return Il2Cpp4.exports.monitorPulseAll(this.handle);
            }
            /** Attempts to acquire an exclusive lock on the current object. */
            tryEnter(timeout) {
              return !!Il2Cpp4.exports.monitorTryEnter(this.handle, timeout);
            }
            /** Releases the lock on an object and attempts to block the current thread until it reacquires the lock. */
            tryWait(timeout) {
              return !!Il2Cpp4.exports.monitorTryWait(this.handle, timeout);
            }
            /** Releases the lock on an object and blocks the current thread until it reacquires the lock. */
            wait() {
              return Il2Cpp4.exports.monitorWait(this.handle);
            }
          }
          Object3.Monitor = Monitor;
        })(Object2 = Il2Cpp4.Object || (Il2Cpp4.Object = {}));
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        class Parameter {
          /** Name of this parameter. */
          name;
          /** Position of this parameter. */
          position;
          /** Type of this parameter. */
          type;
          constructor(name, position, type) {
            this.name = name;
            this.position = position;
            this.type = type;
          }
          /** */
          toString() {
            return `${this.type.name} ${this.name}`;
          }
        }
        Il2Cpp4.Parameter = Parameter;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        class Pointer extends NativeStruct2 {
          type;
          constructor(handle, type) {
            super(handle);
            this.type = type;
          }
          /** Gets the element at the given index. */
          get(index) {
            return Il2Cpp4.read(this.handle.add(index * this.type.class.arrayElementSize), this.type);
          }
          /** Reads the given amount of elements starting at the given offset. */
          read(length, offset = 0) {
            const values = new globalThis.Array(length);
            for (let i = 0; i < length; i++) {
              values[i] = this.get(i + offset);
            }
            return values;
          }
          /** Sets the given element at the given index */
          set(index, value) {
            Il2Cpp4.write(this.handle.add(index * this.type.class.arrayElementSize), value, this.type);
          }
          /** */
          toString() {
            return this.handle.toString();
          }
          /** Writes the given elements starting at the given index. */
          write(values, offset = 0) {
            for (let i = 0; i < values.length; i++) {
              this.set(i + offset, values[i]);
            }
          }
        }
        Il2Cpp4.Pointer = Pointer;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        class Reference extends NativeStruct2 {
          type;
          constructor(handle, type) {
            super(handle);
            this.type = type;
          }
          /** Gets the element referenced by the current reference. */
          get value() {
            return Il2Cpp4.read(this.handle, this.type);
          }
          /** Sets the element referenced by the current reference. */
          set value(value) {
            Il2Cpp4.write(this.handle, value, this.type);
          }
          /** */
          toString() {
            return this.isNull() ? "null" : `->${this.value}`;
          }
        }
        Il2Cpp4.Reference = Reference;
        function reference(value, type) {
          const handle = Memory.alloc(Process.pointerSize);
          switch (typeof value) {
            case "boolean":
              return new Il2Cpp4.Reference(handle.writeS8(+value), Il2Cpp4.corlib.class("System.Boolean").type);
            case "number":
              switch (type?.enumValue) {
                case Il2Cpp4.Type.Enum.UBYTE:
                  return new Il2Cpp4.Reference(handle.writeU8(value), type);
                case Il2Cpp4.Type.Enum.BYTE:
                  return new Il2Cpp4.Reference(handle.writeS8(value), type);
                case Il2Cpp4.Type.Enum.CHAR:
                case Il2Cpp4.Type.Enum.USHORT:
                  return new Il2Cpp4.Reference(handle.writeU16(value), type);
                case Il2Cpp4.Type.Enum.SHORT:
                  return new Il2Cpp4.Reference(handle.writeS16(value), type);
                case Il2Cpp4.Type.Enum.UINT:
                  return new Il2Cpp4.Reference(handle.writeU32(value), type);
                case Il2Cpp4.Type.Enum.INT:
                  return new Il2Cpp4.Reference(handle.writeS32(value), type);
                case Il2Cpp4.Type.Enum.ULONG:
                  return new Il2Cpp4.Reference(handle.writeU64(value), type);
                case Il2Cpp4.Type.Enum.LONG:
                  return new Il2Cpp4.Reference(handle.writeS64(value), type);
                case Il2Cpp4.Type.Enum.FLOAT:
                  return new Il2Cpp4.Reference(handle.writeFloat(value), type);
                case Il2Cpp4.Type.Enum.DOUBLE:
                  return new Il2Cpp4.Reference(handle.writeDouble(value), type);
              }
            case "object":
              if (value instanceof Il2Cpp4.ValueType || value instanceof Il2Cpp4.Pointer) {
                return new Il2Cpp4.Reference(value.handle, value.type);
              } else if (value instanceof Il2Cpp4.Object) {
                return new Il2Cpp4.Reference(handle.writePointer(value), value.class.type);
              } else if (value instanceof Il2Cpp4.String || value instanceof Il2Cpp4.Array) {
                return new Il2Cpp4.Reference(handle.writePointer(value), value.object.class.type);
              } else if (value instanceof NativePointer) {
                switch (type?.enumValue) {
                  case Il2Cpp4.Type.Enum.NUINT:
                  case Il2Cpp4.Type.Enum.NINT:
                    return new Il2Cpp4.Reference(handle.writePointer(value), type);
                }
              } else if (value instanceof Int64) {
                return new Il2Cpp4.Reference(handle.writeS64(value), Il2Cpp4.corlib.class("System.Int64").type);
              } else if (value instanceof UInt64) {
                return new Il2Cpp4.Reference(handle.writeU64(value), Il2Cpp4.corlib.class("System.UInt64").type);
              }
            default:
              raise2(`couldn't create a reference to ${value} using an unhandled type ${type?.name}`);
          }
        }
        Il2Cpp4.reference = reference;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        class String2 extends NativeStruct2 {
          /** Gets the content of this string. */
          get content() {
            return Il2Cpp4.exports.stringGetChars(this).readUtf16String(this.length);
          }
          /** @unsafe Sets the content of this string - it may write out of bounds! */
          set content(value) {
            const offset = Il2Cpp4.string("vfsfitvnm").handle.offsetOf((_) => _.readInt() == 9) ?? raise2("couldn't find the length offset in the native string struct");
            globalThis.Object.defineProperty(Il2Cpp4.String.prototype, "content", {
              set(value2) {
                Il2Cpp4.exports.stringGetChars(this).writeUtf16String(value2 ?? "");
                this.handle.add(offset).writeS32(value2?.length ?? 0);
              }
            });
            this.content = value;
          }
          /** Gets the length of this string. */
          get length() {
            return Il2Cpp4.exports.stringGetLength(this);
          }
          /** Gets the encompassing object of the current string. */
          get object() {
            return new Il2Cpp4.Object(this);
          }
          /** */
          toString() {
            return this.isNull() ? "null" : `"${this.content}"`;
          }
        }
        Il2Cpp4.String = String2;
        function string(content) {
          return new Il2Cpp4.String(Il2Cpp4.exports.stringNew(Memory.allocUtf8String(content ?? "")));
        }
        Il2Cpp4.string = string;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        class Thread extends NativeStruct2 {
          /**
           * Gets the managed thread associated with the given native thread id (if any).
           *
           * This is an alternative to {@link Il2Cpp.attachedThreads}:
           * ```ts
           * async function findAllThreads() {
           *     const promises = Process.enumerateThreads().map(thread => Il2Cpp.Thread.fromId(thread.id));
           *     return (await Promise.all(promises)).filter(thread => thread != null);
           * }
           * ```
           */
          static fromId(threadId) {
            return Process.runOnThread(threadId, () => Il2Cpp4.currentThread);
          }
          /**
           * Gets the native (operative system) thread id of this thread, or a negative number if
           * it's not available.
           */
          get id() {
            let get = function() {
              return this.internal.field("thread_id").value.toNumber();
            };
            if (Process.platform != "windows") {
              const currentThreadId = Process.getCurrentThreadId();
              const currentPosixThread = ptr(get.apply(Il2Cpp4.currentThread));
              const offset = currentPosixThread.offsetOf((_) => _.readS32() == currentThreadId, 1024) ?? raise2(`couldn't find the offset for determining the kernel id of a posix thread`);
              const getPosixThreadHandle = get;
              get = function() {
                const handle = ptr(getPosixThreadHandle.apply(this));
                if (handle.isNull()) {
                  warn2(`couldn't find thread id for ${this.handle}; returning a negative number, expect breakage`);
                  return -1;
                }
                return handle.add(offset).readS32();
              };
            }
            getter2(Il2Cpp4.Thread.prototype, "id", get, lazy2);
            return this.id;
          }
          /**
           * Gets the internal managed thread (`System.Threading.InternalThread`) of this thread - actually a
           * [`MonoInternalThread`](https://github.com/mono/mono/blob/0f53e9e151d92944cacab3e24ac359410c606df6/mono/metadata/object-internals.h#L575).
           */
          get internal() {
            return this.object.tryField("internal_thread")?.value ?? // in older Unity versions, `System.Threading.Thread` already was a `MonoInternalThread`
            this.object;
          }
          /** Determines whether the current thread is the garbage collector finalizer one. */
          get isFinalizer() {
            return !Il2Cpp4.exports.threadIsVm(this);
          }
          /** Gets the managed id of the current thread. */
          get managedId() {
            return this.object.method("get_ManagedThreadId").invoke();
          }
          /** Gets the encompassing object of the current thread. */
          get object() {
            return new Il2Cpp4.Object(this);
          }
          /** @internal */
          get staticData() {
            return this.internal.field("static_data").value;
          }
          /** @internal */
          get synchronizationContext() {
            const get_ExecutionContext = this.object.tryMethod("GetMutableExecutionContext") ?? this.object.method("get_ExecutionContext");
            const executionContext = get_ExecutionContext.invoke();
            const synchronizationContext = executionContext.tryField("_syncContext")?.value ?? executionContext.tryMethod("get_SynchronizationContext")?.invoke() ?? this.tryLocalValue(Il2Cpp4.corlib.class("System.Threading.SynchronizationContext"));
            return synchronizationContext?.asNullable() ?? null;
          }
          /** Detaches the thread from the application domain. */
          detach() {
            return Il2Cpp4.exports.threadDetach(this);
          }
          /** Schedules a callback on the current thread. */
          schedule(block) {
            const Post = this.synchronizationContext?.tryMethod("Post");
            if (Post == null) {
              return Process.runOnThread(this.id, block);
            }
            return new Promise((resolve) => {
              const delegate = Il2Cpp4.delegate(Il2Cpp4.corlib.class("System.Threading.SendOrPostCallback"), () => {
                const result = block();
                setImmediate(() => resolve(result));
              });
              Script.bindWeak(globalThis, () => {
                delegate.field("method_ptr").value = delegate.field("invoke_impl").value = Il2Cpp4.exports.domainGet;
              });
              Post.invoke(delegate, NULL);
            });
          }
          /** @internal */
          tryLocalValue(klass) {
            for (let i = 0; i < 16; i++) {
              const base = this.staticData.add(i * Process.pointerSize).readPointer();
              if (!base.isNull()) {
                const object = new Il2Cpp4.Object(base.readPointer()).asNullable();
                if (object?.class?.isSubclassOf(klass, false)) {
                  return object;
                }
              }
            }
          }
        }
        __decorate2([
          lazy2
        ], Thread.prototype, "internal", null);
        __decorate2([
          lazy2
        ], Thread.prototype, "isFinalizer", null);
        __decorate2([
          lazy2
        ], Thread.prototype, "managedId", null);
        __decorate2([
          lazy2
        ], Thread.prototype, "object", null);
        __decorate2([
          lazy2
        ], Thread.prototype, "staticData", null);
        __decorate2([
          lazy2
        ], Thread.prototype, "synchronizationContext", null);
        Il2Cpp4.Thread = Thread;
        getter2(Il2Cpp4, "attachedThreads", () => {
          if (Il2Cpp4.exports.threadGetAttachedThreads.isNull()) {
            const currentThread = Il2Cpp4.currentThread ?? raise2("current thread is not attached to IL2CPP");
            const pattern = currentThread.handle.toMatchPattern();
            const rangeProvider = function* () {
              try {
                yield* Il2Cpp4.gc.heapSections;
              } catch (_) {
              }
              yield Process.getRangeByAddress(Il2Cpp4.corlib.assembly.object);
              yield Process.getRangeByAddress(Il2Cpp4.corlib.class("System.Threading.Thread").staticFieldsData);
              yield* Process.enumerateRanges("rw-").filter((_) => _.file == void 0);
            };
            for (const range of rangeProvider()) {
              let matches = [];
              try {
                matches = Memory.scanSync(range.base, range.size, pattern);
              } catch (_) {
              }
              if (matches.length == 1) {
                const threads = [];
                const iter = (index) => {
                  const handle = matches[0].address.add(index * Process.pointerSize).readPointer();
                  if (!handle.isNull() && Process.findRangeByAddress(handle) != null) {
                    const thread = new Il2Cpp4.Thread(handle);
                    if (thread.object.class.equals(currentThread.object.class)) {
                      return threads.push(thread);
                    }
                  }
                };
                for (let i = 0; iter(i); i--)
                  ;
                threads.reverse();
                for (let i = 1; iter(i); i++)
                  ;
                return threads;
              }
            }
            raise2("couldn't collect attached threads");
          }
          return readNativeList2(Il2Cpp4.exports.threadGetAttachedThreads).map((_) => new Il2Cpp4.Thread(_));
        });
        getter2(Il2Cpp4, "currentThread", () => {
          return new Il2Cpp4.Thread(Il2Cpp4.exports.threadGetCurrent()).asNullable();
        });
        getter2(Il2Cpp4, "mainThread", () => {
          return Il2Cpp4.attachedThreads[0];
        });
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        let Type = class Type extends NativeStruct2 {
          /** */
          static get Enum() {
            const _ = (_2, block = (_3) => _3) => block(Il2Cpp4.corlib.class(_2)).type.enumValue;
            const initial = {
              VOID: _("System.Void"),
              BOOLEAN: _("System.Boolean"),
              CHAR: _("System.Char"),
              BYTE: _("System.SByte"),
              UBYTE: _("System.Byte"),
              SHORT: _("System.Int16"),
              USHORT: _("System.UInt16"),
              INT: _("System.Int32"),
              UINT: _("System.UInt32"),
              LONG: _("System.Int64"),
              ULONG: _("System.UInt64"),
              NINT: _("System.IntPtr"),
              NUINT: _("System.UIntPtr"),
              FLOAT: _("System.Single"),
              DOUBLE: _("System.Double"),
              POINTER: _("System.IntPtr", (_2) => _2.field("m_value")),
              VALUE_TYPE: _("System.Decimal"),
              OBJECT: _("System.Object"),
              STRING: _("System.String"),
              CLASS: _("System.Array"),
              ARRAY: _("System.Void", (_2) => _2.arrayClass),
              NARRAY: _("System.Void", (_2) => new Il2Cpp4.Class(Il2Cpp4.exports.classGetArrayClass(_2, 2))),
              GENERIC_INSTANCE: _("System.Int32", (_2) => _2.interfaces.find((_3) => _3.name.endsWith("`1")))
            };
            Reflect.defineProperty(this, "Enum", { value: initial });
            return addFlippedEntries2({
              ...initial,
              VAR: _("System.Action`1", (_2) => _2.generics[0]),
              MVAR: _("System.Array", (_2) => _2.method("AsReadOnly", 1).generics[0])
            });
          }
          /** Gets the class of this type. */
          get class() {
            return new Il2Cpp4.Class(Il2Cpp4.exports.typeGetClass(this));
          }
          /** */
          get fridaAlias() {
            function getValueTypeFields(type) {
              const instanceFields = type.class.fields.filter((_) => !_.isStatic);
              return instanceFields.length == 0 ? ["char"] : instanceFields.map((_) => _.type.fridaAlias);
            }
            if (this.isByReference) {
              return "pointer";
            }
            switch (this.enumValue) {
              case Il2Cpp4.Type.Enum.VOID:
                return "void";
              case Il2Cpp4.Type.Enum.BOOLEAN:
                return "bool";
              case Il2Cpp4.Type.Enum.CHAR:
                return "uchar";
              case Il2Cpp4.Type.Enum.BYTE:
                return "int8";
              case Il2Cpp4.Type.Enum.UBYTE:
                return "uint8";
              case Il2Cpp4.Type.Enum.SHORT:
                return "int16";
              case Il2Cpp4.Type.Enum.USHORT:
                return "uint16";
              case Il2Cpp4.Type.Enum.INT:
                return "int32";
              case Il2Cpp4.Type.Enum.UINT:
                return "uint32";
              case Il2Cpp4.Type.Enum.LONG:
                return "int64";
              case Il2Cpp4.Type.Enum.ULONG:
                return "uint64";
              case Il2Cpp4.Type.Enum.FLOAT:
                return "float";
              case Il2Cpp4.Type.Enum.DOUBLE:
                return "double";
              case Il2Cpp4.Type.Enum.NINT:
              case Il2Cpp4.Type.Enum.NUINT:
              case Il2Cpp4.Type.Enum.POINTER:
              case Il2Cpp4.Type.Enum.STRING:
              case Il2Cpp4.Type.Enum.ARRAY:
              case Il2Cpp4.Type.Enum.NARRAY:
                return "pointer";
              case Il2Cpp4.Type.Enum.VALUE_TYPE:
                return this.class.isEnum ? this.class.baseType.fridaAlias : getValueTypeFields(this);
              case Il2Cpp4.Type.Enum.CLASS:
              case Il2Cpp4.Type.Enum.OBJECT:
              case Il2Cpp4.Type.Enum.GENERIC_INSTANCE:
                return this.class.isStruct ? getValueTypeFields(this) : this.class.isEnum ? this.class.baseType.fridaAlias : "pointer";
              default:
                return "pointer";
            }
          }
          /** Determines whether this type is passed by reference. */
          get isByReference() {
            return this.name.endsWith("&");
          }
          /** Determines whether this type is primitive. */
          get isPrimitive() {
            switch (this.enumValue) {
              case Il2Cpp4.Type.Enum.BOOLEAN:
              case Il2Cpp4.Type.Enum.CHAR:
              case Il2Cpp4.Type.Enum.BYTE:
              case Il2Cpp4.Type.Enum.UBYTE:
              case Il2Cpp4.Type.Enum.SHORT:
              case Il2Cpp4.Type.Enum.USHORT:
              case Il2Cpp4.Type.Enum.INT:
              case Il2Cpp4.Type.Enum.UINT:
              case Il2Cpp4.Type.Enum.LONG:
              case Il2Cpp4.Type.Enum.ULONG:
              case Il2Cpp4.Type.Enum.FLOAT:
              case Il2Cpp4.Type.Enum.DOUBLE:
              case Il2Cpp4.Type.Enum.NINT:
              case Il2Cpp4.Type.Enum.NUINT:
                return true;
              default:
                return false;
            }
          }
          /** Gets the name of this type. */
          get name() {
            const handle = Il2Cpp4.exports.typeGetName(this);
            try {
              return handle.readUtf8String();
            } finally {
              Il2Cpp4.free(handle);
            }
          }
          /** Gets the encompassing object of the current type. */
          get object() {
            return new Il2Cpp4.Object(Il2Cpp4.exports.typeGetObject(this));
          }
          /** Gets the {@link Il2Cpp.Type.Enum} value of the current type. */
          get enumValue() {
            return Il2Cpp4.exports.typeGetTypeEnum(this);
          }
          is(other) {
            if (Il2Cpp4.exports.typeEquals.isNull()) {
              return this.object.method("Equals").invoke(other.object);
            }
            return !!Il2Cpp4.exports.typeEquals(this, other);
          }
          /** */
          toString() {
            return this.name;
          }
        };
        __decorate2([
          lazy2
        ], Type.prototype, "class", null);
        __decorate2([
          lazy2
        ], Type.prototype, "fridaAlias", null);
        __decorate2([
          lazy2
        ], Type.prototype, "isByReference", null);
        __decorate2([
          lazy2
        ], Type.prototype, "isPrimitive", null);
        __decorate2([
          lazy2
        ], Type.prototype, "name", null);
        __decorate2([
          lazy2
        ], Type.prototype, "object", null);
        __decorate2([
          lazy2
        ], Type.prototype, "enumValue", null);
        __decorate2([
          lazy2
        ], Type, "Enum", null);
        Type = __decorate2([
          recycle2
        ], Type);
        Il2Cpp4.Type = Type;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      (function(Il2Cpp4) {
        class ValueType extends NativeStruct2 {
          type;
          constructor(handle, type) {
            super(handle);
            this.type = type;
          }
          /** Boxes the current value type in a object. */
          box() {
            return new Il2Cpp4.Object(Il2Cpp4.exports.valueTypeBox(this.type.class, this));
          }
          /** Gets the non-static field with the given name of the current class hierarchy. */
          field(name) {
            return this.tryField(name) ?? raise2(`couldn't find non-static field ${name} in hierarchy of class ${this.type.name}`);
          }
          /** Gets the non-static method with the given name (and optionally parameter count) of the current class hierarchy. */
          method(name, parameterCount = -1) {
            return this.tryMethod(name, parameterCount) ?? raise2(`couldn't find non-static method ${name} in hierarchy of class ${this.type.name}`);
          }
          /** Gets the non-static field with the given name of the current class hierarchy, if it exists. */
          tryField(name) {
            const field = this.type.class.tryField(name);
            if (field?.isStatic) {
              for (const klass of this.type.class.hierarchy()) {
                for (const field2 of klass.fields) {
                  if (field2.name == name && !field2.isStatic) {
                    return field2.bind(this);
                  }
                }
              }
              return void 0;
            }
            return field?.bind(this);
          }
          /** Gets the non-static method with the given name (and optionally parameter count) of the current class hierarchy, if it exists. */
          tryMethod(name, parameterCount = -1) {
            const method = this.type.class.tryMethod(name, parameterCount);
            if (method?.isStatic) {
              for (const klass of this.type.class.hierarchy()) {
                for (const method2 of klass.methods) {
                  if (method2.name == name && !method2.isStatic && (parameterCount < 0 || method2.parameterCount == parameterCount)) {
                    return method2.bind(this);
                  }
                }
              }
              return void 0;
            }
            return method?.bind(this);
          }
          /** */
          toString() {
            const ToString = this.method("ToString", 0);
            return this.isNull() ? "null" : (
              // If ToString is defined within a value type class, we can
              // avoid a boxing operation.
              ToString.class.isValueType ? ToString.invoke().content ?? "null" : this.box().toString() ?? "null"
            );
          }
        }
        Il2Cpp4.ValueType = ValueType;
      })(Il2Cpp3 || (Il2Cpp3 = {}));
      globalThis.Il2Cpp = Il2Cpp3;
    }
  });

  // src/keysystem.js
  var require_keysystem = __commonJS2({
    "src/keysystem.js"(exports2, module2) {
      "use strict";
      var ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
      var PREFIX = "ISKEY";
      var GROUP = 4;
      var GROUPS = 5;
      var PAYLOAD_CHARS = GROUP * (GROUPS - 1);
      var CHECK_CHARS = GROUP;
      var SHA256_K = new Uint32Array([
        1116352408,
        1899447441,
        3049323471,
        3921009573,
        961987163,
        1508970993,
        2453635748,
        2870763221,
        3624381080,
        310598401,
        607225278,
        1426881987,
        1925078388,
        2162078206,
        2614888103,
        3248222580,
        3835390401,
        4022224774,
        264347078,
        604807628,
        770255983,
        1249150122,
        1555081692,
        1996064986,
        2554220882,
        2821834349,
        2952996808,
        3210313671,
        3336571891,
        3584528711,
        113926993,
        338241895,
        666307205,
        773529912,
        1294757372,
        1396182291,
        1695183700,
        1986661051,
        2177026350,
        2456956037,
        2730485921,
        2820302411,
        3259730800,
        3345764771,
        3516065817,
        3600352804,
        4094571909,
        275423344,
        430227734,
        506948616,
        659060556,
        883997877,
        958139571,
        1322822218,
        1537002063,
        1747873779,
        1955562222,
        2024104815,
        2227730452,
        2361852424,
        2428436474,
        2756734187,
        3204031479,
        3329325298
      ]);
      function utf8Bytes(str) {
        str = String(str);
        var out = [];
        for (var i = 0; i < str.length; i++) {
          var c = str.charCodeAt(i);
          if (c < 128) {
            out.push(c);
          } else if (c < 2048) {
            out.push(192 | c >> 6, 128 | c & 63);
          } else if (c >= 55296 && c <= 56319 && i + 1 < str.length) {
            var lo = str.charCodeAt(++i);
            var cp = 65536 + (c - 55296 << 10) + (lo - 56320);
            out.push(
              240 | cp >> 18,
              128 | cp >> 12 & 63,
              128 | cp >> 6 & 63,
              128 | cp & 63
            );
          } else {
            out.push(224 | c >> 12, 128 | c >> 6 & 63, 128 | c & 63);
          }
        }
        return out;
      }
      function rotr(x, n) {
        return x >>> n | x << 32 - n;
      }
      function bytesToHex(bytes) {
        var s = "";
        for (var i = 0; i < bytes.length; i++) s += ("0" + (bytes[i] & 255).toString(16)).slice(-2);
        return s;
      }
      function concatBytes(a, b) {
        var out = new Array(a.length + b.length), i;
        for (i = 0; i < a.length; i++) out[i] = a[i];
        for (i = 0; i < b.length; i++) out[a.length + i] = b[i];
        return out;
      }
      function sha256Raw(bytes) {
        var bitLen = bytes.length * 8;
        bytes = bytes.slice();
        bytes.push(128);
        while (bytes.length % 64 !== 56) bytes.push(0);
        bytes.push(
          0,
          0,
          0,
          0,
          bitLen >>> 24 & 255,
          bitLen >>> 16 & 255,
          bitLen >>> 8 & 255,
          bitLen & 255
        );
        var h = new Uint32Array([
          1779033703,
          3144134277,
          1013904242,
          2773480762,
          1359893119,
          2600822924,
          528734635,
          1541459225
        ]);
        var w = new Uint32Array(64);
        for (var off = 0; off < bytes.length; off += 64) {
          var i;
          for (i = 0; i < 16; i++) {
            var j = off + i * 4;
            w[i] = (bytes[j] << 24 | bytes[j + 1] << 16 | bytes[j + 2] << 8 | bytes[j + 3]) >>> 0;
          }
          for (i = 16; i < 64; i++) {
            var s0 = (rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ w[i - 15] >>> 3) >>> 0;
            var s1 = (rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ w[i - 2] >>> 10) >>> 0;
            w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
          }
          var a = h[0], b = h[1], c = h[2], d = h[3];
          var e = h[4], f = h[5], g = h[6], hh = h[7];
          for (i = 0; i < 64; i++) {
            var S1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
            var ch = (e & f ^ ~e & g) >>> 0;
            var t1 = hh + S1 + ch + SHA256_K[i] + w[i] >>> 0;
            var S0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
            var maj = (a & b ^ a & c ^ b & c) >>> 0;
            var t2 = S0 + maj >>> 0;
            hh = g;
            g = f;
            f = e;
            e = d + t1 >>> 0;
            d = c;
            c = b;
            b = a;
            a = t1 + t2 >>> 0;
          }
          h[0] = h[0] + a >>> 0;
          h[1] = h[1] + b >>> 0;
          h[2] = h[2] + c >>> 0;
          h[3] = h[3] + d >>> 0;
          h[4] = h[4] + e >>> 0;
          h[5] = h[5] + f >>> 0;
          h[6] = h[6] + g >>> 0;
          h[7] = h[7] + hh >>> 0;
        }
        var out = new Array(32);
        for (var k = 0; k < 8; k++) {
          out[k * 4] = h[k] >>> 24 & 255;
          out[k * 4 + 1] = h[k] >>> 16 & 255;
          out[k * 4 + 2] = h[k] >>> 8 & 255;
          out[k * 4 + 3] = h[k] & 255;
        }
        return out;
      }
      function sha256Hex(str) {
        return bytesToHex(sha256Raw(utf8Bytes(str)));
      }
      function hmacSha256Hex(secret, message) {
        var k = utf8Bytes(String(secret));
        if (k.length > 64) k = sha256Raw(k);
        var ipad = [], opad = [], i;
        for (i = 0; i < 64; i++) {
          var b = i < k.length ? k[i] : 0;
          ipad.push(b ^ 54);
          opad.push(b ^ 92);
        }
        var inner = sha256Raw(concatBytes(ipad, utf8Bytes(String(message))));
        return bytesToHex(sha256Raw(concatBytes(opad, inner)));
      }
      function randomChars(n, rng) {
        rng = rng || Math.random;
        var out = "";
        for (var i = 0; i < n; i++) out += ALPHABET[Math.floor(rng() * ALPHABET.length) % 32];
        return out;
      }
      function checksum(payload) {
        var h = 2166136261;
        for (var i = 0; i < payload.length; i++) {
          h ^= payload.charCodeAt(i);
          h = Math.imul(h, 16777619) >>> 0;
        }
        h ^= 1364413273;
        h = Math.imul(h, 16777619) >>> 0;
        var out = "";
        for (var k = 0; k < CHECK_CHARS; k++) out += ALPHABET[h >>> k * 5 & 31];
        return out;
      }
      function formatKey(payload, check) {
        var s = payload + (check === void 0 ? checksum(payload) : check);
        var groups = [];
        for (var i = 0; i < s.length; i += GROUP) groups.push(s.slice(i, i + GROUP));
        return PREFIX + "-" + groups.join("-");
      }
      function normalize(raw) {
        if (raw === null || raw === void 0) return null;
        var s = String(raw).toUpperCase().trim().replace(/[^A-Z0-9]/g, "");
        var idx = s.indexOf(PREFIX);
        if (idx >= 0) s = s.slice(idx + PREFIX.length);
        s = s.replace(/O/g, "0").replace(/[IL]/g, "1");
        return s.length ? s : null;
      }
      function parseKey(raw) {
        var n = normalize(raw);
        if (!n) return { ok: false, err: "empty" };
        var want = PAYLOAD_CHARS + CHECK_CHARS;
        if (n.length !== want) return { ok: false, err: "length " + n.length + " (want " + want + ")" };
        for (var i = 0; i < n.length; i++) {
          if (ALPHABET.indexOf(n[i]) < 0) return { ok: false, err: "illegal char " + n[i] };
        }
        var payload = n.slice(0, PAYLOAD_CHARS);
        var check = n.slice(PAYLOAD_CHARS);
        if (checksum(payload) !== check) return { ok: false, err: "checksum" };
        return { ok: true, id: keyIdOf(payload), payload, canonical: formatKey(payload, check) };
      }
      function issue(rng) {
        return formatKey(randomChars(PAYLOAD_CHARS, rng));
      }
      function keyIdOf(payload) {
        return sha256Hex("ISKEY-ID/v1|" + payload).slice(0, 32);
      }
      function keyId(raw) {
        var r = parseKey(raw);
        return r.ok ? r.id : null;
      }
      function newDeviceId(rng) {
        return randomChars(PAYLOAD_CHARS, rng);
      }
      function canonicalize(v2) {
        if (v2 === null || typeof v2 !== "object") return JSON.stringify(v2 === void 0 ? null : v2);
        if (Array.isArray(v2)) return "[" + v2.map(canonicalize).join(",") + "]";
        return "{" + Object.keys(v2).sort().map(function(k) {
          return JSON.stringify(k) + ":" + canonicalize(v2[k]);
        }).join(",") + "}";
      }
      function registryBody(reg) {
        var clone2 = {};
        for (var k in reg) if (k !== "sig" && Object.prototype.hasOwnProperty.call(reg, k)) clone2[k] = reg[k];
        return canonicalize(clone2);
      }
      function signRegistry(reg, secret) {
        if (!secret) return reg;
        var copy = {};
        for (var k in reg) copy[k] = reg[k];
        copy.sig = hmacSha256Hex(secret, registryBody(reg));
        return copy;
      }
      function verifyRegistry(reg, secret) {
        if (!reg || typeof reg !== "object" || !reg.sig) return false;
        if (!secret) return false;
        var want = String(reg.sig).toLowerCase();
        var got = hmacSha256Hex(secret, registryBody(reg));
        if (want.length !== got.length) return false;
        var diff = 0;
        for (var i = 0; i < want.length; i++) diff |= want.charCodeAt(i) ^ got.charCodeAt(i);
        return diff === 0;
      }
      function emptyLocal(deviceSeed) {
        return {
          v: 1,
          key: null,
          device: deviceSeed || null,
          maxGen: 0,
          registry: null,
          lastSync: 0,
          lastCheckedAt: 0,
          denials: {},
          // keyId -> { until, why, gen }
          deviceBan: null
          // { until, why, gen }
        };
      }
      function parseLocal(text, deviceSeed) {
        var local = null;
        if (text) {
          try {
            local = JSON.parse(text);
          } catch (e) {
            local = null;
          }
        }
        if (!local || typeof local !== "object") {
          var fresh = emptyLocal(deviceSeed);
          fresh.device = deviceSeed || null;
          return fresh;
        }
        local.v = 1;
        local.key = typeof local.key === "string" && local.key ? local.key : null;
        local.device = local.device || deviceSeed || null;
        local.maxGen = typeof local.maxGen === "number" ? local.maxGen : 0;
        local.lastSync = typeof local.lastSync === "number" ? local.lastSync : 0;
        local.lastCheckedAt = typeof local.lastCheckedAt === "number" ? local.lastCheckedAt : 0;
        local.denials = local.denials && typeof local.denials === "object" ? local.denials : {};
        local.registry = local.registry && typeof local.registry === "object" ? local.registry : null;
        local.deviceBan = local.deviceBan && typeof local.deviceBan === "object" ? local.deviceBan : null;
        return local;
      }
      function clone(v2) {
        return JSON.parse(JSON.stringify(v2));
      }
      function mergeRegistry(local, reg, now, secret) {
        var out = clone(local);
        if (!reg || typeof reg !== "object") return { ok: false, local: out, note: "empty" };
        if (typeof reg.gen !== "number" || reg.gen < 0) return { ok: false, local: out, note: "no gen" };
        if (reg.gen < out.maxGen) {
          return { ok: false, local: out, note: "stale gen " + reg.gen + " < " + out.maxGen };
        }
        if (!verifyRegistry(reg, secret)) return { ok: false, local: out, note: "bad signature" };
        out.maxGen = reg.gen;
        out.registry = clone(reg);
        out.lastSync = now;
        out.lastCheckedAt = now;
        var revoked = reg.revoked || {};
        var id;
        for (id in revoked) {
          if (!Object.prototype.hasOwnProperty.call(revoked, id)) continue;
          var r = revoked[id] || {};
          var until = typeof r.until === "number" ? r.until : null;
          if (until !== null && until <= now) {
            delete out.denials[id];
          } else {
            out.denials[id] = { until, why: r.why || "revoked", gen: reg.gen };
          }
        }
        for (id in out.denials) {
          if (!Object.prototype.hasOwnProperty.call(out.denials, id)) continue;
          var rec = out.denials[id] || {};
          if (revoked[id]) continue;
          if ((rec.gen || 0) < reg.gen) delete out.denials[id];
          else if (typeof rec.until === "number" && rec.until <= now) delete out.denials[id];
        }
        var bans = reg.bans || {};
        var mine = out.device && bans[out.device];
        if (mine) {
          var b = mine || {};
          var bUntil = typeof b.until === "number" ? b.until : null;
          out.deviceBan = bUntil === null || bUntil > now ? { until: bUntil, why: b.why || "banned", gen: reg.gen } : null;
        } else if (out.deviceBan && (out.deviceBan.gen || 0) < reg.gen && !bans[out.device]) {
          out.deviceBan = null;
        }
        return { ok: true, local: out, note: "accepted gen " + reg.gen };
      }
      function evaluate(local, now, opts) {
        opts = opts || {};
        var graceMs = typeof opts.graceMs === "number" ? opts.graceMs : 72 * 3600 * 1e3;
        function res(allowed, code2, why, until2) {
          return { allowed: !!allowed, code: code2, why: why || "", until: until2 === void 0 ? null : until2 };
        }
        if (!local || !local.key) return res(false, "NO_KEY", "No key entered");
        var parsed = parseKey(local.key);
        if (!parsed.ok) return res(false, "BAD_KEY", "Key is not valid (" + parsed.err + ")");
        var denial = local.denials && local.denials[parsed.id];
        if (denial && (denial.until === null || denial.until > now)) {
          return res(false, "KEY_REVOKED", denial.why || "Key revoked", denial.until);
        }
        if (local.deviceBan && (local.deviceBan.until === null || local.deviceBan.until > now)) {
          return res(
            false,
            "DEVICE_BANNED",
            local.deviceBan.why || "This device is banned",
            local.deviceBan.until
          );
        }
        var reg = local.registry;
        if (!reg) return res(false, "NO_REGISTRY", "Not checked against GitLab yet");
        if (local.lastSync && now - local.lastSync > graceMs) {
          return res(false, "STALE", "Cannot reach GitLab to check the key");
        }
        var revoked = (reg.revoked || {})[parsed.id];
        if (revoked) {
          var until = typeof revoked.until === "number" ? revoked.until : null;
          if (until === null || until > now) return res(false, "KEY_REVOKED", revoked.why || "Key revoked", until);
        }
        if (!(reg.issued || {})[parsed.id]) return res(false, "NOT_ISSUED", "Key was not issued by us");
        var deviceBan = local.device && (reg.bans || {})[local.device];
        if (deviceBan) {
          var dUntil = typeof deviceBan.until === "number" ? deviceBan.until : null;
          if (dUntil === null || dUntil > now) {
            return res(false, "DEVICE_BANNED", deviceBan.why || "This device is banned", dUntil);
          }
        }
        var note = (reg.issued[parsed.id] || {}).note;
        return res(true, "OK", note ? String(note) : "Key active");
      }
      function summarize(decision) {
        if (decision.allowed) return "ALLOW " + (decision.why || "active");
        var s = "BLOCKED [" + decision.code + "] " + (decision.why || "");
        if (decision.until) s += " until " + new Date(decision.until).toISOString();
        return s;
      }
      var ISSKey = {
        ALPHABET,
        PREFIX,
        PAYLOAD_CHARS,
        CHECK_CHARS,
        ALG: "sha256/v1",
        sha256Hex,
        sha256Raw,
        hmacSha256Hex,
        canonicalize,
        issue,
        formatKey,
        checksum,
        normalize,
        parseKey,
        keyId,
        newDeviceId,
        signRegistry,
        verifyRegistry,
        registryBody,
        emptyLocal,
        parseLocal,
        mergeRegistry,
        evaluate,
        summarize
      };
      if (typeof globalThis !== "undefined") globalThis.ISSKey = ISSKey;
      if (typeof module2 !== "undefined" && module2.exports) module2.exports = ISSKey;
    }
  });

  // src/game_enums.js
  var require_game_enums = __commonJS2({
    "src/game_enums.js"(exports2, module2) {
      "use strict";
      var SkillType_BY_ID = ["None", "KeenEye", "WeightedBolts", "BodkinPoints", "RapidFire", "LongShot", "PerfectHit", "PowerShot", "FullQuiver", "HitAndRun", "BlastAway", "", "", "", "", "", "", "", "", "", "", "BurstFire", "ExplosiveArrows", "SniperShot", "SeekingShot", "PoisonArrows", "HuntersMark", "StormArrows", "ShadowArrow", "", "", "", "", "", "", "", "", "", "", "", "", "ShadowStep", "Lightfoot", "Dash", "OldSmoke", "Shift", "Sprint", "TeleportArrow", "Blinding", "Barrier", "Caltrops", "QuickDash", "Slowfall", "Slippery", "ReflexReload", "SmokeBombs", "", "", "", "", "", "Combo", "ArmorPiercing", "CoupDeGrace", "ChargeupStrike", "Shockwave", "QuickHit", "FirstImpression", "Berserk", "DeliberateStrike", "ShiningLight", "RageStrike", "", "", "", "", "", "", "", "", "", "OffBalance", "Riposte", "BounceAround", "LoomingDeath", "PowerLeap", "Charge", "Vengeance", "", "", "", "", "", "", "", "", "", "", "", "", "", "Toughness", "Mettle", "Deflect", "Sturdy", "SweetRevenge", "Regeneration", "Invictus", "PhantomBlock", "Stagger", "", "", "", "", "", "", "", "", "", "", "", "SoulReaper", "ArcaneThrift", "TunedEnergies", "CrystalFocus", "SpiritSiphon", "ManaReserve", "Concentration", "EnergyLeech", "", "", "", "", "", "", "", "", "", "", "", "", "EarthMagic", "StormMagic", "FireMagic", "IceMagic", "LightMagic", "AlchemicalMagic", "ForestMagic", "StarMagic", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "ShadowMagic", "DivineMagic", "LuckMagic", "IronMagic", "MirrorMagic", "WindMagic", "LifeMagic", "CrystalMagic", "", "", "", "", "", "", "", "", "", "", "", "LowerSpellCooldowns", "HigherSpellDurations", "HigherSpellDamage", "LowerBuffCooldowns", "LowerCurseCooldowns", "LowerMinorAttackCooldowns", "LowerMajorAttackCooldowns", "HigherBuffDurations", "HigherCurseDurations", "BiggerManaPool", "GrowingDamageBonus", "Unlimited", "EnchantmentBoost", "", "", "", "", "", "", "", "SlowingProjectiles", "TeccaSkills", "EkarraSkills", "AncereSkills", "NymSkills", "VhassSkills", "MinibossSkills", "OgreSkills", "AssassinSkills", "VampireSkills", "CommanderSkills", "EndlessSkills"];
      var SkillType_MIN = 0;
      var SkillType_MAX = 231;
      function skilltype_name(id) {
        if (typeof id !== "number" || !isFinite(id)) return "?";
        var i = Math.round(id) - SkillType_MIN;
        if (i < 0 || i > SkillType_MAX) return "?" + id;
        return SkillType_BY_ID[i] || "?" + id;
      }
      var WeaponType_BY_ID = ["Uninitialized", "None", "TestSword", "TestShield", "TestLight1hSword", "TestMedium1hSword", "TestHeavy1hSword", "Test1hMace", "Test2hGreatsword", "Test2hLightPolearm", "Test2hWarhammer", "Test2hStaff", "TestShort1hSword", "TestWand", "TestRanged", "TestRangedInvis", "T1KnightlySword", "T1HeaterShield", "T1Katana", "T1Glaive", "T1ShortBow", "T1BasicWand", "T2Katana", "T2ShortSword", "T2KnightlySword", "T2HeaterShield", "T2Glaive", "T2Battleaxe", "T2Quarterstaff", "T2FlangedMace", "T2SmallRoundShield", "T2ShortBow", "T2Longbow", "T2HandCrossbow", "T2HeavyCrossbow", "T2NobleWand", "T2ElegantWand", "T2TwistedWand", "T2ClaspedOrb", "T2Staff", "T3Scepter", "T3CasterShield", "T3ShortBow", "T3Longbow", "T3SiegeBow", "T3DualWristCrossbows", "T3HeavyRepeatingCrossbow", "T3Arbalest", "T3Katana", "T3Quarterstaff", "T3Glaive", "T3KnightlySword", "T3HeaterShield", "T3Greatsword", "T3Scythe", "T3Maul", "T3Greataxe", "T3Rapier", "T3Buckler", "T3WarAxe", "T3MediumRoundShield", "T3Mace", "T3HugeRectangularShield", "T3Spear", "T3Aspis", "T3Scimitar", "EnemyHammer", "EnemyGlaive", "EnemyKnightlySword", "EnemyShortSword", "T3NobleWandAttack", "T3NobleWandBuffs", "T3NobleWandCurses", "T3ElegantWandAttack", "T3ElegantWandBuffs", "T3ElegantWandCurses", "T3TwistedWandAttack", "T3TwistedWandBuffs", "T3TwistedWandCurses", "T3ClaspedOrbAttack", "T3ClaspedOrbBuffs", "T3ClaspedOrbCurses", "T3MagicStaffAttack", "T3MagicStaffBuffs", "T3MagicStaffCurses", "EnemyGreatsword", "EnemyMace", "EnemyBattleaxe", "PhantomWeapon", "T3Halberd", "T3Ikakalaka", "T3Flamberge", "T2MagicOrb", "T3MagicOrbAttack", "T3MagicOrbBuffs", "T3MagicOrbCurses", "T1LightCrossbow", "T2Macuahuitl", "T3Macuahuitl", "T3AztecShield", "T3Kanabo", "EnemyAnceresRod", "EnemyEkarrasScythe", "EnemyTeccasHammer", "EnemyVhasssKatana", "EnemyNymsRapier", "EnemyKanabo", "EnemyKnife", "EnemyMarotte", "EnemySickle", "EnemyBishopMace", "T3PalmAxe", "T3Saber", "T3Sickle", "T3Shieldbow", "T2Grimoire", "T3GrimoireAttack", "T3GrimoireBuffs", "T3GrimoireCurses", "GrimoireCaster", "GrimoireCasterAttack", "GrimoireCasterBuffs", "GrimoireCasterCurses", "xxNeverUseThisType", "xxNeverUseThisType2"];
      var WeaponType_MIN = 0;
      var WeaponType_MAX = 124;
      function weapontype_name(id) {
        if (typeof id !== "number" || !isFinite(id)) return "?";
        var i = Math.round(id) - WeaponType_MIN;
        if (i < 0 || i > WeaponType_MAX) return "?" + id;
        return WeaponType_BY_ID[i] || "?" + id;
      }
      var SkillClass_BY_ID = ["Ranger", "Fighter", "Caster"];
      var SkillClass_MIN = 0;
      var SkillClass_MAX = 2;
      function skillclass_name(id) {
        if (typeof id !== "number" || !isFinite(id)) return "?";
        var i = Math.round(id) - SkillClass_MIN;
        if (i < 0 || i > SkillClass_MAX) return "?" + id;
        return SkillClass_BY_ID[i] || "?" + id;
      }
      var SkillCategory_BY_ID = ["Technique", "Infusion", "Agility", "Valor", "Tactics", "Fortitude", "Mana", "Evocation", "Enchantment", "BonusCurrency", "Special"];
      var SkillCategory_MIN = 0;
      var SkillCategory_MAX = 10;
      function skillcategory_name(id) {
        if (typeof id !== "number" || !isFinite(id)) return "?";
        var i = Math.round(id) - SkillCategory_MIN;
        if (i < 0 || i > SkillCategory_MAX) return "?" + id;
        return SkillCategory_BY_ID[i] || "?" + id;
      }
      var Faction_BY_ID = ["Uninitialized", "LocalPlayer", "Allies", "EnemyBots"];
      var Faction_MIN = 0;
      var Faction_MAX = 3;
      function faction_name(id) {
        if (typeof id !== "number" || !isFinite(id)) return "?";
        var i = Math.round(id) - Faction_MIN;
        if (i < 0 || i > Faction_MAX) return "?" + id;
        return Faction_BY_ID[i] || "?" + id;
      }
      var WeaponSetType_BY_ID = ["None", "SorcericWand", "DivineWand", "RoyalWand", "SagesWand", "SorcericStaff", "WarlocksWand", "BattlemageScepter", "DivineEmeraldWand", "DivineRubyWand", "DivineSapphireWand", "EmeraldStaff", "RubyStaff", "SapphireStaff", "RoyalEmeraldWand", "RoyalRubyWand", "RoyalSapphireWand", "SagesEmeraldWand", "SagesRubyWand", "SagesSapphireWand", "WarlocksEmeraldWand", "WarlocksRubyWand", "WarlocksSapphireWand", "FangBlade", "KnightsBroadsword", "LantianGlaive", "DerovishShortswords", "HeavyBattleaxe", "KaivannMace", "PaladinsBroadsword", "ScholarsQuarterstaff", "SentinelsVoulge", "TalonKatana", "AeonicGreatsword", "ArbitersWarhammer", "ArchangelsBroadsword", "CelestialGuandao", "EkarranScythe", "GavelOfTecca", "MyrmidonSpear", "NymianRapier", "RavangianAxe", "ScimitarsOfDaermon", "StaffOfAncere", "TitansGreataxe", "VhassicKatana", "SwiftShortbow", "EagleLongbow", "HeavyCrossbow", "KestrelShortbow", "LightCrossbow", "Arballista", "AssassinsHandbows", "FalconShortbow", "GryphonSiegebow", "PhoenixLongbow", "ZhukenuCrossbow", "FireweaveLongsword", "ArchonsClaw", "SkywingHalberd", "T3Macuahuitl", "T2Macuahuitl", "T3Kanabo", "HandCrossbow", "MagicOrb", "EmeraldMagicOrb", "RubyMagicOrb", "SapphireMagicOrb", "T3PalmAxe", "T3Saber", "T3Sickles", "T3Shieldbow", "Grimoire", "EmeraldGrimoire", "SapphireGrimoire", "RubyGrimoire"];
      var WeaponSetType_MIN = 0;
      var WeaponSetType_MAX = 75;
      function weaponsettype_name(id) {
        if (typeof id !== "number" || !isFinite(id)) return "?";
        var i = Math.round(id) - WeaponSetType_MIN;
        if (i < 0 || i > WeaponSetType_MAX) return "?" + id;
        return WeaponSetType_BY_ID[i] || "?" + id;
      }
      var ArmorSetType_BY_ID = ["Aquarius", "Ashigaru", "Balor", "Beaumonde", "Dreadnought", "Duellist", "Dwarven", "Guardian", "Knight", "Layered", "LichKing", "Lithe", "Ninja", "Noble", "Paladin", "Rival", "Ronin", "Samurai", "Sentinel", "Spiked", "Medium", "EnemyHealer", "EnemyLightMelee", "EnemyMediumMelee", "EnemyHeavyMelee", "EnemyMage", "Base", "EnemyMediumElite", "EnemyHeavyElite", "Feminine", "Bowman", "Chieftan", "Savant", "Archmage", "Sage", "Seraph", "Ekarra", "Tecca", "Ancere", "Vhass", "Nym", "None", "Scout", "Leaf", "Butterfly", "Arctic", "Rhino", "Winged", "Nature", "Caster4", "EnemyRonin", "EnemyArctic", "EnemyKnight", "EnemyWinged", "EnemyNoble", "EnemyAshigaru", "EnemyRhino", "EnemyNinja", "EnemyCaster4", "EnemySage", "EnemyLichKing", "EnemyLeaf", "EnemyCommander", "EnemyLightElite", "EnemyMageElite", "Blade", "Dominion", "Deco", "Gossamer", "Wraith"];
      var ArmorSetType_MIN = 0;
      var ArmorSetType_MAX = 69;
      function cn(id) {
        if (typeof id !== "number" || !isFinite(id)) return "?";
        var i = Math.round(id) - ArmorSetType_MIN;
        if (i < 0 || i > ArmorSetType_MAX) return "?" + id;
        return ArmorSetType_BY_ID[i] || "?" + id;
      }
      var HelmType_BY_ID = ["Armet", "Bladed", "Champion", "Demon", "Frogmouth", "Ninja", "Phrygian", "Roman", "Samurai", "Scale", "Visored", "EnemyHealer", "EnemyLightMelee", "EnemyMediumMelee", "EnemyHeavyMelee", "EnemyMage", "EnemyMediumElite", "EnemyHeavyElite", "Winged", "EnemyLightWinged", "EnemyMediumWinged", "EnemyMediumEliteWinged", "EnemyHeavyWinged", "EnemyHeavyEliteWinged", "EnemyLightHorned", "EnemyMediumHorned", "EnemyMediumEliteHorned", "EnemyHeavyHorned", "EnemyHeavyEliteHorned", "Jingasa", "Bucket", "Dragon", "FoxMask", "Crown", "Swept", "Teutonic", "Soldier", "Bull", "SkullMask", "Barbuta", "Ekarran", "Teccan", "Nymian", "Anceran", "Vhassic", "Ancestor", "Feather", "Headdress", "Sorcerer", "Warlock", "Mage", "Bird", "Healer", "Braid", "Archmage", "Assassin", "Jester", "Ram", "TallSpikeCrown", "SpikeMask", "WideSpiked", "EnemyTeutonic", "EnemyBull", "EnemyBird", "EnemySorcerer", "EnemyHeaddress", "EnemyWarlock", "EnemyAssassin", "EnemyJester", "EnemyRam", "EnemyTallSpikeCrown", "EnemySpikeMask", "EnemyWideSpiked", "PlayerEkarran", "PlayerTeccan", "PlayerNymian", "PlayerVhassic", "PlayerAnceran", "EnemyCommander", "EnemyMageElite", "EnemyLightElite", "Blade", "Dominion", "Deco", "Gossamer", "Wraith"];
      var HelmType_MIN = 0;
      var HelmType_MAX = 85;
      function un(id) {
        if (typeof id !== "number" || !isFinite(id)) return "?";
        var i = Math.round(id) - HelmType_MIN;
        if (i < 0 || i > HelmType_MAX) return "?" + id;
        return HelmType_BY_ID[i] || "?" + id;
      }
      var ArmorTintType_BY_ID = ["Adamantium", "Alabaster", "Amber", "Amethyst", "Ancient", "Aquamarine", "BlackenedIron", "Blue", "BlueGreen", "Brass", "Bronze", "Burnished", "Carbon", "Charcoal", "Cobalt", "Copper", "Coral", "Crimson", "ElectricBlue", "Emerald", "Forest", "Fuchsia", "Gold", "Green", "Gunmetal", "Iceberg", "Iodine", "Iridium", "Iron", "Jade", "LapisLazuli", "Lavender", "Lime", "Marble", "Midnight", "None", "Obsidian", "Olive", "Onyx", "Orange", "Pearl", "Pink", "Platinum", "Pumpkin", "Purple", "Red", "Ruby", "Salmon", "Sapphire", "Silver", "Spring", "Steel", "SteelBlue", "SteelGreen", "SteelOrange", "SteelPurple", "SteelRed", "SteelYellow", "Teal", "Topaz", "Verdigris", "White", "Yellow", "EasyEnemyVar1", "EasyEnemyVar2", "MedEnemyVar1", "MedEnemyVar2", "HardEnemyVar1", "HardEnemyVar2", "Nacre", "Jasper", "TigersEye", "Peridot", "Malachite", "Ivory", "Sand", "Sulfur", "Stone", "Moonstone", "Chalcedony", "Cerise", "Amaranth", "Flame", "Mandarin", "Chestnut", "Seafoam", "Moss", "Cornflower", "Cerulean", "RobinsEgg", "Frost", "Indigo", "Canary", "Aegean", "Heather", "Ash", "Eclipse", "Inferno", "Bloom", "Tidal", "Mystic", "zzLast1", "zzLast2"];
      var ArmorTintType_MIN = 0;
      var ArmorTintType_MAX = 102;
      function fn(id) {
        if (typeof id !== "number" || !isFinite(id)) return "?";
        var i = Math.round(id) - ArmorTintType_MIN;
        if (i < 0 || i > ArmorTintType_MAX) return "?" + id;
        return ArmorTintType_BY_ID[i] || "?" + id;
      }
      function _exportTable(name, byId, min, max, fn) {
        var rows = [];
        for (var i = min; i <= max; i++) {
          var n = byId[i - min];
          if (n) rows.push([i, n]);
        }
        return {
          min,
          max,
          count: rows.length,
          rows,
          nameOf: fn
        };
      }
      var GameEnums2 = {
        SkillType: _exportTable("SkillType", SkillType_BY_ID, SkillType_MIN, SkillType_MAX, skilltype_name),
        WeaponType: _exportTable("WeaponType", WeaponType_BY_ID, WeaponType_MIN, WeaponType_MAX, weapontype_name),
        SkillClass: _exportTable("SkillClass", SkillClass_BY_ID, SkillClass_MIN, SkillClass_MAX, skillclass_name),
        SkillCategory: _exportTable("SkillCategory", SkillCategory_BY_ID, SkillCategory_MIN, SkillCategory_MAX, skillcategory_name),
        Faction: _exportTable("Faction", Faction_BY_ID, Faction_MIN, Faction_MAX, faction_name),
        WeaponSetType: _exportTable("WeaponSetType", WeaponSetType_BY_ID, WeaponSetType_MIN, WeaponSetType_MAX, weaponsettype_name),
        ArmorSetType: _exportTable("ArmorSetType", ArmorSetType_BY_ID, ArmorSetType_MIN, ArmorSetType_MAX, cn),
        HelmType: _exportTable("HelmType", HelmType_BY_ID, HelmType_MIN, HelmType_MAX, un),
        ArmorTintType: _exportTable("ArmorTintType", ArmorTintType_BY_ID, ArmorTintType_MIN, ArmorTintType_MAX, fn)
      };
      globalThis.GameEnums = GameEnums2;
      if (typeof module2 !== "undefined" && module2.exports) module2.exports = GameEnums2;
    }
  });

  // src/data_menu.js
  var require_data_menu = __commonJS2({
    "src/data_menu.js"() {
      "use strict";
      var MENU_DATA2 = (function() {
        var MNCOLORS2 = [
          { n: "White", c: [1, 1, 1] },
          { n: "Red", c: [1, 0.25, 0.25] },
          { n: "Orange", c: [1, 0.6, 0.1] },
          { n: "Yellow", c: [1, 1, 0.25] },
          { n: "Lime", c: [0.5, 1, 0.3] },
          { n: "Green", c: [0.25, 1, 0.45] },
          { n: "Cyan", c: [0.3, 1, 1] },
          { n: "Blue", c: [0.35, 0.55, 1] },
          { n: "Purple", c: [0.75, 0.4, 1] },
          { n: "Pink", c: [1, 0.45, 0.8] },
          { n: "Gold", c: [1, 0.84, 0.3] },
          { n: "Black", c: [0.1, 0.1, 0.1] }
        ];
        var MNNAMES2 = ["Ironstrike", "Seralyth", "Bighead", "Cheese", "Void", "Gamer", "Zer0", "Xx_Noob_xX", "Sigma", "Pepe", "Shadow", "Neon", "Spiff123.on.Tiktok", "🟪", "😀", "🖕"];
        var THEMEPRE2 = [
          { n: "Galaxy", c: [0.55, 0.32, 1] },
          { n: "Green", c: [0.3, 1, 0.45] },
          { n: "Cyan", c: [0.25, 0.85, 1] },
          { n: "Blue", c: [0.3, 0.55, 1] },
          { n: "Purple", c: [0.68, 0.42, 1] },
          { n: "Magenta", c: [1, 0.38, 0.85] },
          { n: "Red", c: [1, 0.28, 0.25] },
          { n: "Orange", c: [1, 0.58, 0.15] },
          { n: "Yellow", c: [1, 0.9, 0.25] },
          { n: "White", c: [0.92, 0.95, 1] }
        ];
        var MN2 = {
          0: "Spiffy client",
          1: "--- FLIGHT ---",
          2: "--- HEALTH ---",
          3: "--- GRAVITY ---",
          4: "--- TELEPORT ---",
          5: "--- FUN ---",
          6: "--- LEVEL / MAP ---",
          7: "--- WEAPONS ---",
          8: "--- SOUNDBOARD ---",
          9: "--- SKILLS ---",
          10: "--- MY SKILLS ---",
          11: "--- CURRENCY ---",
          12: "--- SIZE / HEIGHT ---",
          13: "--- GM CHEATS ---",
          14: "--- ENEMIES / BOTS ---",
          15: "--- RPC ---",
          16: "--- NAME / COLOUR ---",
          17: "--- SETTINGS ---",
          18: "--- SAVED VALUES ---",
          19: "--- MOVEMENT / JUMP ---",
          30: "--- RIG MODS ---",
          24: "--- RPC PARAM EDITOR ---",
          25: "--- RANDOM / CHAOS ---",
          26: "--- DIAGNOSTICS ---",
          27: "--- CLASS SCANNER ---"
        };
        var MCHEATS2 = [
          ["CheatHighDamage", "High damage"],
          ["CheatFastRegen", "Fast regen"],
          ["CheatLowCooldowns", "Low cooldowns"],
          ["CheatAllIronstrikes", "All ironstrikes"],
          ["CheatDontSpawnIronstrikes", "No ironstrikes"],
          ["CheatNoHealthbars", "Hide healthbars"],
          ["CheatNoDamageNumbers", "Hide dmg numbers"],
          ["CheatNoStatusEffecs", "Hide status FX"],
          // instance flags on the GM component
          ["extraSkillChoice", "Extra skill choice"],
          ["guaranteedEnhanced", "Guaranteed enhanced"],
          ["doubleHealing", "Double healing"],
          ["needsFreeWeaponUpgrade", "Free weapon upgrade"],
          ["currentlyGonnaGetSecondSkill", "Second skill pending"]
        ];
        var MCHEAT_NAMES2 = MCHEATS2.map(function(c) {
          return c[0];
        });
        return {
          MNCOLORS: MNCOLORS2,
          MNNAMES: MNNAMES2,
          THEMEPRE: THEMEPRE2,
          MN: MN2,
          MCHEATS: MCHEATS2,
          MCHEAT_NAMES: MCHEAT_NAMES2
        };
      })();
      if (typeof globalThis !== "undefined") globalThis.MENU_DATA = MENU_DATA2;
    }
  });

  // src/unity_icall.js
  var require_unity_icall = __commonJS2({
    "src/unity_icall.js"() {
      "use strict";
      var UnityIcall2 = /* @__PURE__ */ (function() {
        var il2 = null, resolve = null, cache = {}, F = {};
        function ensure() {
          if (il2) return;
          il2 = Process.getModuleByName("libil2cpp.so");
          resolve = new NativeFunction(il2.getExportByName("il2cpp_resolve_icall"), "pointer", ["pointer"]);
          F.classGetType = new NativeFunction(il2.getExportByName("il2cpp_class_get_type"), "pointer", ["pointer"]);
          F.typeGetObject = new NativeFunction(il2.getExportByName("il2cpp_type_get_object"), "pointer", ["pointer"]);
          F.classGetMethod = new NativeFunction(il2.getExportByName("il2cpp_class_get_method_from_name"), "pointer", ["pointer", "pointer", "int"]);
          F.runtimeInvoke = new NativeFunction(il2.getExportByName("il2cpp_runtime_invoke"), "pointer", ["pointer", "pointer", "pointer", "pointer"]);
          F.stringNew = new NativeFunction(il2.getExportByName("il2cpp_string_new"), "pointer", ["pointer"]);
        }
        function fn(name, ret, args) {
          if (name in cache) return cache[name];
          ensure();
          var p = resolve(Memory.allocUtf8String(name));
          if (p.isNull()) {
            console.log("[icall] UNRESOLVED " + name);
            cache[name] = null;
            return null;
          }
          cache[name] = new NativeFunction(p, ret, args);
          return cache[name];
        }
        var V3IN = ["pointer", "pointer", "pointer"];
        return {
          resolveFor: function(name) {
            ensure();
            var p = resolve(Memory.allocUtf8String(name));
            return p;
          },
          // ---- il2cpp reflection bits that still work in this build ----
          // NOTE: il2cpp_class_from_name and il2cpp_domain_get_assemblies both
          // fault here, so classes come from the bridge and we only use these two
          // to turn a class handle into the System.Type the icalls expect.
          typeObjectFor: function(clsHandle) {
            ensure();
            try {
              return F.typeGetObject(F.classGetType(clsHandle));
            } catch (e) {
              return ptr(0);
            }
          },
          invoke: function(clsHandle, objPtr, method, argv) {
            ensure();
            var mi = F.classGetMethod(clsHandle, Memory.allocUtf8String(method), argv.length);
            if (mi.isNull()) return ptr(0);
            var arr = Memory.alloc(argv.length * 8);
            for (var i = 0; i < argv.length; i++) arr.add(i * 8).writePointer(argv[i]);
            var exc = Memory.alloc(8);
            exc.writePointer(ptr(0));
            return F.runtimeInvoke(mi, objPtr, argv.length ? arr : ptr(0), exc);
          },
          newString: function(s) {
            ensure();
            return F.stringNew(Memory.allocUtf8String(s));
          },
          // ---- scene enumeration (needs a System.Type) ----
          findObjectsByType: function(sysType, inactiveMode) {
            var f = fn(
              "UnityEngine.Object::FindObjectsByType(System.Type,UnityEngine.FindObjectsInactive,UnityEngine.FindObjectsSortMode)",
              "pointer",
              ["pointer", "int", "int", "pointer"]
            );
            if (!f) return ptr(0);
            try {
              return f(sysType, inactiveMode === void 0 ? 1 : inactiveMode, 0, ptr(0));
            } catch (e) {
              console.log("[icall] findObjectsByType threw " + e);
              return ptr(0);
            }
          },
          arrayLength: function(arr) {
            if (!arr || arr.isNull()) return -1;
            try {
              return arr.add(24).readU64().toNumber();
            } catch (e) {
              return -1;
            }
          },
          arrayAt: function(arr, i) {
            try {
              return arr.add(32).add(i * 8).readPointer();
            } catch (e) {
              return ptr(0);
            }
          },
          // Enumerating 15k GameObjects costs ~128ms, which is a visible hitch if
          // it happens every few seconds. Build the name -> pointer index once and
          // serve later lookups from it; the caller decides when to rebuild.
          _nameIndex: null,
          _nameIndexAt: 0,
          buildNameIndex: function(sysType) {
            var idx = {};
            var arr = this.findObjectsByType(sysType, 1);
            var n = this.arrayLength(arr);
            for (var i = 0; i < n; i++) {
              var o = this.arrayAt(arr, i);
              var nm = this.readName(o);
              if (nm && !(nm in idx)) idx[nm] = o;
            }
            this._nameIndex = idx;
            this._nameIndexAt = Date.now();
            return idx;
          },
          lookup: function(sysType, name) {
            if (!this._nameIndex) this.buildNameIndex(sysType);
            return this._nameIndex[name] || ptr(0);
          },
          invalidateNameIndex: function() {
            this._nameIndex = null;
          },
          findByName: function(sysType, want, inactiveMode) {
            var arr = this.findObjectsByType(sysType, inactiveMode);
            var n = this.arrayLength(arr);
            for (var i = 0; i < n; i++) {
              var o = this.arrayAt(arr, i);
              if (this.readName(o) === want) return o;
            }
            return ptr(0);
          },
          getActiveBool: function(goPtr) {
            var f = this.getActiveSelf();
            if (!f) return false;
            try {
              return !!f(goPtr, ptr(0));
            } catch (e) {
              return false;
            }
          },
          // First component of the given class on a GameObject.
          //
          // This used to FindObjectsByType() the whole component type and walk every
          // instance comparing gameObject pointers. Measured in a public lobby:
          // 3582 Images, 1630 TMP_Text, and one lookupComponent(Image) cost 50 ms.
          // wrist_ui.js calls this from 8 places while building a panel, so a single
          // menu build burned ~400 ms in this function alone -- that was the lag
          // spike on opening the menu and on every rebuild.
          //
          // GameObject::GetComponent(System.Type) is the native equivalent: it looks
          // at this one object's component list. Same answer, same "first match"
          // semantics, but 1000 calls take 4 ms instead of one call taking 50 ms.
          _getCompFn: null,
          _compTypeCache: {},
          lookupComponent: function(goPtr, clsHandle) {
            try {
              if (!goPtr || goPtr.isNull()) return ptr(0);
              if (!this._getCompFn) {
                var gp = this.resolveFor("UnityEngine.GameObject::GetComponent(System.Type)");
                if (!gp || gp.isNull()) return this._lookupComponentSlow(goPtr, clsHandle);
                this._getCompFn = new NativeFunction(gp, "pointer", ["pointer", "pointer", "pointer"]);
              }
              var t = this._compTypeCache[clsHandle];
              if (t === void 0) {
                t = this.typeObjectFor(clsHandle);
                this._compTypeCache[clsHandle] = t;
              }
              if (!t || t.isNull()) return ptr(0);
              return this._getCompFn(goPtr, t, ptr(0));
            } catch (e) {
              console.log("[icall] lookupComponent: " + e);
              return ptr(0);
            }
          },
          // Fallback for the (unexpected) case where GetComponent does not resolve.
          _lookupComponentSlow: function(goPtr, clsHandle) {
            try {
              var t = this.typeObjectFor(clsHandle);
              if (!t || t.isNull()) return ptr(0);
              var arr = this.findObjectsByType(t, 1);
              var n = this.arrayLength(arr);
              for (var i = 0; i < n; i++) {
                var c = this.arrayAt(arr, i);
                if (this.getGameObject()(c, ptr(0)).equals(goPtr)) return c;
              }
            } catch (e) {
              console.log("[icall] lookupComponent: " + e);
            }
            return ptr(0);
          },
          // Component of the given class on this object or any descendant. Same
          // native fast path; used to find a row's label without a scene walk.
          lookupComponentInChildren: function(goPtr, clsHandle) {
            try {
              if (!goPtr || goPtr.isNull()) return ptr(0);
              var gp = this._getCompChildFn || this.resolveFor("UnityEngine.GameObject::GetComponentInChildren(System.Type)");
              if (!gp || gp.isNull()) return ptr(0);
              if (!this._getCompChildFn)
                this._getCompChildFn = new NativeFunction(gp, "pointer", ["pointer", "pointer", "pointer"]);
              var t = this._compTypeCache[clsHandle];
              if (t === void 0) {
                t = this.typeObjectFor(clsHandle);
                this._compTypeCache[clsHandle] = t;
              }
              if (!t || t.isNull()) return ptr(0);
              return this._getCompChildFn(goPtr, t, ptr(0));
            } catch (e) {
              return ptr(0);
            }
          },
          // Unity moved most component state to native C++ and exposes it through
          // property setters, so there is no m_ field to poke. Go through
          // il2cpp_runtime_invoke on the setter instead.
          _prop: function(clsHandle, objPtr, setter, bytes, kind) {
            var mi = F.classGetMethod(clsHandle, Memory.allocUtf8String(setter), 1);
            if (mi.isNull()) {
              console.log("[icall] no setter " + setter);
              return false;
            }
            var buf = Memory.alloc(bytes);
            if (kind === "f") buf.writeFloat(0);
            if (kind === "i") buf.writeS32(0);
            var arr = Memory.alloc(8);
            arr.writePointer(buf);
            var exc = Memory.alloc(8);
            exc.writePointer(ptr(0));
            F.runtimeInvoke(mi, objPtr, arr, exc);
            if (!exc.readPointer().isNull()) {
              console.log("[icall] " + setter + " threw");
              return false;
            }
            return true;
          },
          setFloatProp: function(clsHandle, objPtr, setter, x, y, z, w) {
            ensure();
            var mi = F.classGetMethod(clsHandle, Memory.allocUtf8String(setter), 1);
            if (mi.isNull()) {
              console.log("[icall] no setter " + setter);
              return false;
            }
            var n = w === void 0 ? y === void 0 ? 4 : 3 : 4;
            var buf = Memory.alloc(16);
            buf.writeFloat(x || 0);
            buf.add(4).writeFloat(y || 0);
            buf.add(8).writeFloat(z || 0);
            buf.add(12).writeFloat(w || 0);
            var arr = Memory.alloc(8);
            arr.writePointer(buf);
            var exc = Memory.alloc(8);
            exc.writePointer(ptr(0));
            F.runtimeInvoke(mi, objPtr, arr, exc);
            if (!exc.readPointer().isNull()) {
              console.log("[icall] " + setter + " threw");
              return false;
            }
            return true;
          },
          setIntProp: function(clsHandle, objPtr, setter, v2) {
            ensure();
            var mi = F.classGetMethod(clsHandle, Memory.allocUtf8String(setter), 1);
            if (mi.isNull()) {
              console.log("[icall] no setter " + setter);
              return false;
            }
            var buf = Memory.alloc(4);
            buf.writeS32(v2);
            var arr = Memory.alloc(8);
            arr.writePointer(buf);
            var exc = Memory.alloc(8);
            exc.writePointer(ptr(0));
            F.runtimeInvoke(mi, objPtr, arr, exc);
            if (!exc.readPointer().isNull()) {
              console.log("[icall] " + setter + " threw");
              return false;
            }
            return true;
          },
          setStringProp: function(clsHandle, objPtr, setter, str) {
            ensure();
            var mi = F.classGetMethod(clsHandle, Memory.allocUtf8String(setter), 1);
            if (mi.isNull()) {
              console.log("[icall] no setter " + setter);
              return false;
            }
            var s = this.newString(str);
            var arr = Memory.alloc(8);
            arr.writePointer(s);
            var exc = Memory.alloc(8);
            exc.writePointer(ptr(0));
            F.runtimeInvoke(mi, objPtr, arr, exc);
            if (!exc.readPointer().isNull()) {
              console.log("[icall] " + setter + " threw");
              return false;
            }
            return true;
          },
          setWorldPos: function(tr, x, y, z) {
            var f = fn("UnityEngine.Transform::set_position_Injected(UnityEngine.Vector3&)", "void", ["pointer", "pointer", "pointer"]);
            if (!f) return false;
            var b = Memory.alloc(12);
            b.writeFloat(x);
            b.add(4).writeFloat(y);
            b.add(8).writeFloat(z);
            f(tr, b, ptr(0));
            return true;
          },
          worldRotation: function(tr) {
            var f = fn("UnityEngine.Transform::get_rotation_Injected(UnityEngine.Quaternion&)", "void", ["pointer", "pointer", "pointer"]);
            if (!f) return { x: 0, y: 0, z: 0, w: 1 };
            var b = Memory.alloc(16);
            f(tr, b, ptr(0));
            return { x: b.readFloat(), y: b.add(4).readFloat(), z: b.add(8).readFloat(), w: b.add(12).readFloat() };
          },
          // This build has no get_forward/get_right/get_up icalls, so rotate the
          // basis vectors by the transform's quaternion instead.
          quatBasis: function(q) {
            function rot(vx, vy, vz) {
              var tx = 2 * (q.y * vz - q.z * vy);
              var ty = 2 * (q.z * vx - q.x * vz);
              var tz = 2 * (q.x * vy - q.y * vx);
              return {
                x: vx + q.w * tx + (q.y * tz - q.z * ty),
                y: vy + q.w * ty + (q.z * tx - q.x * tz),
                z: vz + q.w * tz + (q.x * ty - q.y * tx)
              };
            }
            return { forward: rot(0, 0, 1), right: rot(1, 0, 0), up: rot(0, 1, 0) };
          },
          deltaTime: function() {
            var f = fn("UnityEngine.Time::get_deltaTime()", "float", ["pointer"]);
            if (!f) return 0.02;
            try {
              var d = f(ptr(0));
              return d > 0 ? d : 0.02;
            } catch (e) {
              return 0.02;
            }
          },
          worldPosition: function(tr) {
            var f = this.getWorldPos();
            if (!f) return { x: 0, y: 0, z: 0 };
            var b = Memory.alloc(12);
            f(tr, b, ptr(0));
            return this.readVec3(b);
          },
          getWorldPos: function() {
            return fn("UnityEngine.Transform::get_position_Injected(UnityEngine.Vector3&)", "void", ["pointer", "pointer", "pointer"]);
          },
          getForward: function() {
            var f = fn("UnityEngine.Transform::get_forward_Injected(UnityEngine.Vector3&)", "void", ["pointer", "pointer", "pointer"]);
            if (f) {
              var b = Memory.alloc(12);
              f(ptr(0), b, ptr(0));
              return this.readVec3(b);
            }
            return { x: 0, y: 0, z: 1 };
          },
          // world point -> the transform's own local space. Used to test whether
          // a hand ray is actually pointing at a given UI rect.
          inversePoint: function(tr, x, y, z) {
            var f = fn("UnityEngine.Transform::InverseTransformPoint_Injected(UnityEngine.Vector3&)", "void", ["pointer", "pointer", "pointer", "pointer"]);
            if (!f) return null;
            var pin = Memory.alloc(12);
            pin.writeFloat(x);
            pin.add(4).writeFloat(y);
            pin.add(8).writeFloat(z);
            var pout = Memory.alloc(12);
            f(tr, pin, pout, ptr(0));
            return this.readVec3(pout);
          },
          setParentT: function(childTr, parentTr, worldPos) {
            var f = this.setParent();
            if (!f || !parentTr || parentTr.isNull()) return;
            f(childTr, parentTr, worldPos ? 1 : 0, ptr(0));
          },
          // UnityEngine.Object::Destroy. Deactivating a panel is not enough: every
          // script reload built a fresh one and left the old GameObject sitting in
          // the scene, so after a few deploys you had a stack of dead menus
          // overlapping on the same wrist.
          destroy: function(objPtr) {
            if (!objPtr || objPtr.isNull()) return false;
            var f = fn("UnityEngine.Object::Destroy(UnityEngine.Object)", "void", ["pointer", "pointer"]);
            if (!f) return false;
            try {
              f(objPtr, ptr(0));
              return true;
            } catch (e) {
              return false;
            }
          },
          setActiveBool: function(goPtr, on) {
            var f = this.setActive();
            if (!f) return false;
            f(goPtr, on ? 1 : 0, ptr(0));
            return true;
          },
          // ---- GameObject ----
          setActive: function() {
            return fn("UnityEngine.GameObject::SetActive(System.Boolean)", "void", ["pointer", "uint8", "pointer"]);
          },
          getTransform: function() {
            return fn("UnityEngine.GameObject::get_transform()", "pointer", ["pointer", "pointer"]);
          },
          getActiveSelf: function() {
            return fn("UnityEngine.GameObject::get_activeSelf()", "uint8", ["pointer", "pointer"]);
          },
          getLayer: function() {
            return fn("UnityEngine.GameObject::get_layer()", "int", ["pointer", "pointer"]);
          },
          setLayer: function() {
            return fn("UnityEngine.GameObject::set_layer(System.Int32)", "void", ["pointer", "int", "pointer"]);
          },
          getTag: function() {
            return fn("UnityEngine.GameObject::get_tag()", "pointer", ["pointer", "pointer"]);
          },
          findWithTag: function() {
            return fn("UnityEngine.GameObject::FindGameObjectsWithTag(System.String)", "pointer", ["pointer", "pointer", "pointer"]);
          },
          // ---- Component ----
          getGameObject: function() {
            return fn("UnityEngine.Component::get_gameObject()", "pointer", ["pointer", "pointer"]);
          },
          getCompTransform: function() {
            return fn("UnityEngine.Component::get_transform()", "pointer", ["pointer", "pointer"]);
          },
          getCompTag: function() {
            return fn("UnityEngine.Component::get_tag()", "pointer", ["pointer", "pointer"]);
          },
          // ---- Transform ----
          getChildCount: function() {
            return fn("UnityEngine.Transform::get_childCount()", "int", ["pointer", "pointer"]);
          },
          getChild: function() {
            return fn("UnityEngine.Transform::GetChild(System.Int32)", "pointer", ["pointer", "int", "pointer"]);
          },
          getParent: function() {
            return fn("UnityEngine.Transform::GetParent()", "pointer", ["pointer", "pointer"]);
          },
          getLocalPos: function() {
            return fn("UnityEngine.Transform::get_localPosition_Injected(UnityEngine.Vector3&)", "void", V3IN);
          },
          setLocalPos: function() {
            return fn("UnityEngine.Transform::set_localPosition_Injected(UnityEngine.Vector3&)", "void", V3IN);
          },
          getLocalScale: function() {
            return fn("UnityEngine.Transform::get_localScale_Injected(UnityEngine.Vector3&)", "void", V3IN);
          },
          setLocalScale: function() {
            return fn("UnityEngine.Transform::set_localScale_Injected(UnityEngine.Vector3&)", "void", V3IN);
          },
          getLocalRot: function() {
            return fn("UnityEngine.Transform::get_localRotation_Injected(UnityEngine.Quaternion&)", "void", ["pointer", "pointer", "pointer"]);
          },
          setLocalRot: function() {
            return fn("UnityEngine.Transform::set_localRotation_Injected(UnityEngine.Quaternion&)", "void", ["pointer", "pointer", "pointer"]);
          },
          // Unity composes euler angles in ZXY order. Doing the maths here means the
          // panel can be given an explicit facing instead of inheriting the wrist
          // bone's axes -- which mirror the text on one hand and not the other.
          quatFromEuler: function(x, y, z) {
            var h = Math.PI / 360;
            var sx = Math.sin(x * h), cx = Math.cos(x * h);
            var sy = Math.sin(y * h), cy = Math.cos(y * h);
            var sz = Math.sin(z * h), cz = Math.cos(z * h);
            return {
              x: sy * cx * cz + cy * sx * sz,
              y: cy * sx * cz - sy * cx * sz,
              z: cy * cx * sz - sy * sx * cz,
              w: cy * cx * cz + sy * sx * sz
            };
          },
          setLocalEulerV: function(trPtr, x, y, z) {
            var q = this.quatFromEuler(x, y, z);
            var b = Memory.alloc(16);
            b.writeFloat(q.x);
            b.add(4).writeFloat(q.y);
            b.add(8).writeFloat(q.z);
            b.add(12).writeFloat(q.w);
            this.setLocalRot()(trPtr, b, ptr(0));
          },
          setParent: function() {
            return fn("UnityEngine.Transform::SetParent(UnityEngine.Transform,System.Boolean)", "void", ["pointer", "pointer", "uint8", "pointer"]);
          },
          // ---- Object ----
          _getName: function() {
            return fn("UnityEngine.Object::GetName(UnityEngine.Object)", "pointer", ["pointer", "pointer"]);
          },
          setName: function() {
            return fn("UnityEngine.Object::SetName(UnityEngine.Object,System.String)", "void", ["pointer", "pointer", "pointer"]);
          },
          // ---- helpers ----
          readName: function(objPtr) {
            if (!objPtr || objPtr.isNull()) return "<null>";
            var s = this._getName()(objPtr, ptr(0));
            if (s.isNull()) return "<null>";
            var len = s.add(16).readS32();
            if (len < 0 || len > 4096) return "<bad:" + len + ">";
            return s.add(20).readUtf16String(len);
          },
          readVec3: function(outPtr) {
            return { x: outPtr.readFloat(), y: outPtr.add(4).readFloat(), z: outPtr.add(8).readFloat() };
          },
          localPos: function(trPtr) {
            var b = Memory.alloc(12);
            this.getLocalPos()(trPtr, b, ptr(0));
            return this.readVec3(b);
          },
          localScale: function(trPtr) {
            var b = Memory.alloc(12);
            this.getLocalScale()(trPtr, b, ptr(0));
            return this.readVec3(b);
          },
          setLocalPosV: function(trPtr, x, y, z) {
            var b = Memory.alloc(12);
            b.writeFloat(x);
            b.add(4).writeFloat(y);
            b.add(8).writeFloat(z);
            this.setLocalPos()(trPtr, b, ptr(0));
          },
          setLocalScaleV: function(trPtr, x, y, z) {
            var b = Memory.alloc(12);
            b.writeFloat(x);
            b.add(4).writeFloat(y);
            b.add(8).writeFloat(z);
            this.setLocalScale()(trPtr, b, ptr(0));
          }
        };
      })();
      if (typeof globalThis !== "undefined") globalThis.UnityIcall = UnityIcall2;
    }
  });

  // src/wrist_ui.js
  var require_wrist_ui = __commonJS2({
    "src/wrist_ui.js"() {
      "use strict";
      // Galaxy default: deep-space indigo, nebula violet, icy-blue pointer,
      // and bright white-lavender type. Applied automatically to new panels.
      var THEME = {
        rowBg: [0.09, 0.045, 0.27, 0.96],
        rowHover: [0.24, 0.095, 0.62, 1],
        rowClick: [0.62, 0.34, 1, 1],
        title: [0.82, 0.75, 1, 1],
        label: [0.98, 0.97, 1, 1],
        dot: [0.4, 0.82, 1, 1],
        ring: [1, 0.43, 0.88, 1]
      };
      // Compact defaults; single-line TMP labels auto-shrink to fit their buttons.
      var METRICS = { font: 18, titleFont: 24, rowH: 42, rowGap: 48, panel: 9e-4, opacity: 1 };
      var METRIC_LIMITS = {
        font: [14, 60],
        titleFont: [18, 72],
        rowH: [30, 90],
        rowGap: [34, 110],
        panel: [4e-4, 4e-3],
        opacity: [0.15, 1]
      };
      var THEME_DEFAULTS = JSON.parse(JSON.stringify(THEME));
      var METRIC_DEFAULTS = JSON.parse(JSON.stringify(METRICS));
      var PREFS_PATH = "/sdcard/Android/data/com.emcneill.ironstrike/files/.is_ui_pos.json";
      var posPrefs = null;
      function prefsLoad() {
        if (posPrefs) return posPrefs;
        posPrefs = {};
        try {
          if (typeof File.readAllText === "function") {
            var raw = File.readAllText(PREFS_PATH);
            if (raw) posPrefs = JSON.parse(raw);
          } else {
            var f = new File(PREFS_PATH, "r");
            var t = f.readText();
            f.close();
            if (t) posPrefs = JSON.parse(t);
          }
        } catch (e) {
          posPrefs = {};
        }
        return posPrefs;
      }
      function prefsSaveOffset(key, pos) {
        try {
          var all = prefsLoad();
          all[key] = { x: +pos[0] || 0, y: +pos[1] || 0, z: +pos[2] || 0 };
          var json = JSON.stringify(all);
          if (typeof File.writeAllText === "function") {
            File.writeAllText(PREFS_PATH, json);
            return true;
          }
          var f = new File(PREFS_PATH, "w");
          f.write(json);
          f.close();
          return true;
        } catch (e) {
          return false;
        }
      }
      function prefsOffset(key) {
        var all = prefsLoad();
        var p = all[key];
        if (p && typeof p === "object") return [p.x || 0, p.y || 0, p.z || 0];
        return null;
      }
      function themeReset() {
        for (var k in THEME_DEFAULTS) THEME[k] = THEME_DEFAULTS[k].slice();
        for (var m in METRIC_DEFAULTS) METRICS[m] = METRIC_DEFAULTS[m];
      }
      function themedAlpha(c) {
        var o = METRICS.opacity === void 0 ? 1 : METRICS.opacity;
        return c[3] * o;
      }
      function tmpHasSetter(textClass, setter) {
        try { return textClass.methods.some(function(m) { return m.name === setter && m.parameterCount === 1; }); } catch (e) { return false; }
      }
      function centerAlignmentValue(textClass) {
        try {
          var setter = textClass.methods.find(function(m) { return m.name === "set_alignment" && m.parameterCount === 1; });
          var enumType = setter && setter.parameters && setter.parameters[0] ? setter.parameters[0].type : null;
          var enumClass = enumType && enumType.class;
          if (enumClass) {
            var fields = enumClass.fields;
            var field = fields.find(function(f) { return f.isStatic && /^(middlecenter|center)$/i.test(f.name); });
            if (field) {
              var raw = field.value;
              if (raw && raw.field) raw = raw.field("value__").value;
              var value = Number(raw);
              if (Number.isFinite(value)) return value;
            }
          }
        } catch (e) { }
        return 514;
      }
      function styleTMPLabel(textClass, cmp, fontSize) {
        try {
          UnityIcall.setFloatProp(textClass.handle, cmp, "set_fontSize", fontSize);
          UnityIcall.setIntProp(textClass.handle, cmp, "set_alignment", centerAlignmentValue(textClass));
          if (tmpHasSetter(textClass, "set_enableWordWrapping")) UnityIcall.setIntProp(textClass.handle, cmp, "set_enableWordWrapping", 0);
          if (tmpHasSetter(textClass, "set_enableAutoSizing")) {
            UnityIcall.setIntProp(textClass.handle, cmp, "set_enableAutoSizing", 1);
            if (tmpHasSetter(textClass, "set_fontSizeMin")) UnityIcall.setFloatProp(textClass.handle, cmp, "set_fontSizeMin", 12);
            if (tmpHasSetter(textClass, "set_fontSizeMax")) UnityIcall.setFloatProp(textClass.handle, cmp, "set_fontSizeMax", fontSize);
          }
        } catch (e) { }
      }
      var MENU_PREFIXES = [
        "ISWristMenu",
        "ISPlayersMenu",
        "ISRow_",
        "ISLab_",
        "ISPointDot",
        "ISUlt"
      ];
      var SWEEP_COOLDOWN_MS = 400;
      var lastSweepAt = 0;
      var lastSweepCount = 0;
      var lastSweepMs = 0;
      function _isMineName(nm, prefixes) {
        if (!nm) return false;
        for (var p = 0; p < prefixes.length; p++) {
          if (nm.indexOf(prefixes[p]) === 0) return true;
        }
        return false;
      }
      function _isKept(go, keep) {
        for (var k = 0; k < keep.length; k++) {
          if (keep[k] && !keep[k].isNull() && keep[k].equals(go)) return true;
        }
        return false;
      }
      function _killAll(kill) {
        var n = 0;
        for (var j = 0; j < kill.length; j++) {
          try {
            UnityIcall.setActiveBool(kill[j], 0);
          } catch (e) {
          }
          try {
            UnityIcall.destroy(kill[j]);
            n++;
          } catch (e) {
          }
        }
        return n;
      }
      function sweepStale2(prefixes, keep, deep) {
        keep = keep || [];
        var n = 0;
        try {
          var now = Date.now();
          if (now - lastSweepAt < SWEEP_COOLDOWN_MS) return 0;
          lastSweepAt = now;
          var t0 = Date.now();
          var kill = [];
          var i, o, nm;
          if (deep) {
            var goCls = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.GameObject");
            var sysT = UnityIcall.typeObjectFor(goCls.handle);
            var arr = UnityIcall.findObjectsByType(sysT, 1);
            var count = UnityIcall.arrayLength(arr);
            for (i = 0; i < count; i++) {
              o = UnityIcall.arrayAt(arr, i);
              if (o.isNull()) continue;
              nm = UnityIcall.readName(o);
              if (!_isMineName(nm, prefixes)) continue;
              if (!_isKept(o, keep)) kill.push(o);
            }
          } else {
            var canvasCls = Il2Cpp.domain.assembly("UnityEngine.UIModule").image.class("UnityEngine.Canvas");
            var ct = UnityIcall.typeObjectFor(canvasCls.handle);
            if (ct && !ct.isNull()) {
              var carr = UnityIcall.findObjectsByType(ct, 1);
              var cn = UnityIcall.arrayLength(carr);
              for (i = 0; i < cn; i++) {
                o = UnityIcall.arrayAt(carr, i);
                if (o.isNull()) continue;
                nm = UnityIcall.readName(o);
                if (!_isMineName(nm, prefixes)) continue;
                if (!_isKept(o, keep)) kill.push(o);
              }
            }
          }
          n = _killAll(kill);
          lastSweepCount = n;
          lastSweepMs = Date.now() - t0;
        } catch (e) {
          if (typeof console !== "undefined") console.log("[IS] sweepStale failed: " + e.message);
        }
        return n;
      }
      function createPanel(o) {
        var C = {};
        var root = ptr(0), canvasPtr = ptr(0), titleCmp = ptr(0), titleBaseText = "";
        var dot = ptr(0), dotImg = ptr(0), dotTr = ptr(0);
        var rip = ptr(0), ripImg = ptr(0), ripTr = ptr(0);
        var scrollTrack = ptr(0), scrollTrackTr = ptr(0), scrollTrackImg = ptr(0);
        var scrollThumb = ptr(0), scrollThumbTr = ptr(0), scrollThumbImg = ptr(0);
        var scrollTrackH = 0;
        var scrollInput = null;
        var ripFrame = -1;
        var FLASH_FRAMES = 30;
        var RIP_FRAMES = 20;
        var boneTr = ptr(0);
        var buttons = [];
        var visible = false, hovered = -1;
        var rootState = false;
        var lastClickFrame = -1, lastTrig = false, lastGrab = false;
        var held = false, floating = false, dotOn = true;
        var navSel = -1, navBaseY = null, navFrom = 0, lastA = false;
        var S = {
          built: false,
          count: 0,
          err: "",
          hovered: -1,
          visible: false,
          clicks: 0,
          held: false,
          floating: false,
          docked: "left",
          dot: true
        };
        function il2() {
          return Process.getModuleByName("libil2cpp.so");
        }
        function E(n) {
          return il2().getExportByName(n);
        }
        function classes() {
          if (C.go) return C;
          var Core = Il2Cpp.domain.assembly("UnityEngine.CoreModule");
          var UIM = Il2Cpp.domain.assembly("UnityEngine.UIModule");
          var UGI = Il2Cpp.domain.assembly("UnityEngine.UI");
          var TMP = Il2Cpp.domain.assembly("Unity.TextMeshPro");
          C.go = Core.image.class("UnityEngine.GameObject");
          C.rt = Core.image.class("UnityEngine.RectTransform");
          C.canvas = UIM.image.class("UnityEngine.Canvas");
          C.cr = UIM.image.class("UnityEngine.CanvasRenderer");
          C.image = UGI.image.class("UnityEngine.UI.Image");
          C.tmpUGUI = TMP.image.class("TMPro.TextMeshProUGUI");
          C.tmpText = TMP.image.class("TMPro.TMP_Text");
          C.typeCls = UnityIcall.typeObjectFor(C.go.handle).readPointer();
          C.ctor2 = new NativeFunction(E("il2cpp_class_get_method_from_name"), "pointer", ["pointer", "pointer", "int"])(
            C.go.handle,
            Memory.allocUtf8String(".ctor"),
            2
          );
          C.arrayNew = new NativeFunction(E("il2cpp_array_new"), "pointer", ["pointer", "size_t"]);
          C.objNew = new NativeFunction(E("il2cpp_object_new"), "pointer", ["pointer"]);
          C.runtime = new NativeFunction(E("il2cpp_runtime_invoke"), "pointer", ["pointer", "pointer", "pointer", "pointer"]);
          return C;
        }
        function T(c) {
          return UnityIcall.typeObjectFor(c.handle);
        }
        function newGo(name, typeList) {
          classes();
          var arr = C.arrayNew(C.typeCls, typeList.length);
          for (var i = 0; i < typeList.length; i++) arr.add(32).add(i * 8).writePointer(T(typeList[i]));
          var s = UnityIcall.newString(name);
          var args = Memory.alloc(16);
          args.writePointer(s);
          args.add(8).writePointer(arr);
          var go = C.objNew(C.go.handle);
          var exc = Memory.alloc(8);
          exc.writePointer(ptr(0));
          C.runtime(C.ctor2, go, args, exc);
          if (go.isNull() || go.add(16).readPointer().isNull()) return ptr(0);
          return go;
        }
        function makeDot(handTr2) {
          try {
            if (!dot.isNull()) UnityIcall.destroy(dot);
            dot = ptr(0);
            dotImg = ptr(0);
            dotTr = ptr(0);
            if (!handTr2 || handTr2.isNull() || !dotOn) return;
            var g = newGo("ISPointDot", [C.rt, C.canvas, C.cr, C.image]);
            if (g.isNull()) return;
            var cv = UnityIcall.lookupComponent(g, C.canvas.handle);
            UnityIcall.setIntProp(C.canvas.handle, cv, "set_renderMode", 2);
            UnityIcall.setIntProp(C.canvas.handle, cv, "set_sortingOrder", 140);
            var tr = UnityIcall.getTransform()(g, ptr(0));
            dotTr = tr;
            UnityIcall.setParentT(tr, handTr2, 0);
            UnityIcall.setLocalPosV(tr, 0, 0, 0.03);
            UnityIcall.setLocalScaleV(tr, 0.01, 0.01, 0.01);
            UnityIcall.setFloatProp(C.rt.handle, tr, "set_sizeDelta", 1.6, 1.6);
            var img = UnityIcall.lookupComponent(g, C.image.handle);
            if (!img.isNull()) {
              var dc = THEME.dot;
              UnityIcall.setFloatProp(C.image.handle, img, "set_color", dc[0], dc[1], dc[2], 0.3 * (METRICS.opacity === void 0 ? 1 : METRICS.opacity));
              dotImg = img;
            }
            dot = g;
            lastDot = -1;
            makeRipple(handTr2);
          } catch (e) {
            S.err = "dot:" + e.message;
          }
        }
        function makeRipple(handTr2) {
          try {
            if (!rip.isNull()) UnityIcall.destroy(rip);
            rip = ptr(0);
            ripImg = ptr(0);
            ripTr = ptr(0);
            ripFrame = -1;
            if (!handTr2 || handTr2.isNull() || !dotOn) return;
            var rg = newGo("ISPointDotRing", [C.rt, C.canvas, C.cr, C.image]);
            if (rg.isNull()) return;
            var rcv = UnityIcall.lookupComponent(rg, C.canvas.handle);
            UnityIcall.setIntProp(C.canvas.handle, rcv, "set_renderMode", 2);
            UnityIcall.setIntProp(C.canvas.handle, rcv, "set_sortingOrder", 141);
            var rtr = UnityIcall.getTransform()(rg, ptr(0));
            ripTr = rtr;
            UnityIcall.setParentT(rtr, handTr2, 0);
            UnityIcall.setLocalPosV(rtr, 0, 0, 0.03);
            UnityIcall.setLocalScaleV(rtr, 4e-3, 4e-3, 4e-3);
            UnityIcall.setFloatProp(C.rt.handle, rtr, "set_sizeDelta", 1.6, 1.6);
            var rimg = UnityIcall.lookupComponent(rg, C.image.handle);
            if (!rimg.isNull()) {
              var rc0 = THEME.ring;
              UnityIcall.setFloatProp(C.image.handle, rimg, "set_color", rc0[0], rc0[1], rc0[2], 0);
              ripImg = rimg;
            }
            rip = rg;
          } catch (e) {
            S.err = "rip:" + e.message;
          }
        }
        function pulseRipple(frame2) {
          ripFrame = frame2;
        }
        function stepRipple(frame2) {
          if (ripImg.isNull() || ripTr.isNull()) {
            ripFrame = -1;
            return false;
          }
          if (ripFrame < 0 || frame2 - ripFrame >= RIP_FRAMES) {
            if (ripFrame >= 0) {
              try {
                var rz = THEME.ring;
                UnityIcall.setFloatProp(C.image.handle, ripImg, "set_color", rz[0], rz[1], rz[2], 0);
              } catch (e) {
              }
              ripFrame = -1;
            }
            return false;
          }
          try {
            var t = (frame2 - ripFrame) / RIP_FRAMES;
            var s = 4e-3 + 0.016 * t;
            UnityIcall.setLocalScaleV(ripTr, s, s, s);
            var rc = THEME.ring;
            UnityIcall.setFloatProp(C.image.handle, ripImg, "set_color", rc[0], rc[1], rc[2], 1 - t);
          } catch (e) {
          }
          return true;
        }
        var lastDot = -1;
        function paintDot(state) {
          if (state === lastDot) return;
          lastDot = state;
          if (dotImg.isNull()) return;
          try {
            var d = THEME.dot;
            var k = state === 2 ? 1 : state === 1 ? 0.45 : 0.15;
            var op = METRICS.opacity === void 0 ? 1 : METRICS.opacity;
            var a = (state === 2 ? 1 : state === 1 ? 0.8 : 0.3) * op;
            UnityIcall.setFloatProp(
              C.image.handle,
              dotImg,
              "set_color",
              d[0] + (1 - d[0]) * k,
              d[1] + (1 - d[1]) * k,
              d[2] + (1 - d[2]) * k,
              a
            );
            if (dotTr.isNull()) return;
            var s = state === 2 ? 0.018 : state === 1 ? 0.011 : 7e-3;
            UnityIcall.setLocalScaleV(dotTr, s, s, s);
          } catch (e) {
          }
        }
        var stats = { builds: 0, relayouts: 0, destroys: 0, sweepCalls: 0, swept: 0 };
        var statsGo = ptr(0);
        function publishStats() {
          try {
            var nm = "ISBuildStats_" + stats.builds + "_" + stats.relayouts + "_" + stats.destroys + "_" + stats.sweepCalls + "_" + stats.swept;
            if (!statsGo || statsGo.isNull()) statsGo = newGo(nm, [C.rt]);
            else UnityIcall.setName()(statsGo, UnityIcall.newString(nm), ptr(0));
          } catch (e) {
          }
        }
        function relayout(items) {
          try {
            stats.relayouts++;
            if (!root || root.isNull() || !buttons.length) return false;
            if (items.length !== buttons.length) return false;
            classes();
            var rt = UnityIcall.getTransform()(root, ptr(0));
            var psc = METRICS.panel;
            UnityIcall.setLocalScaleV(rt, psc, psc, psc);
            var mRH = METRICS.rowH, mGap = METRICS.rowGap;
            UnityIcall.setFloatProp(
              C.rt.handle,
              rt,
              "set_sizeDelta",
              o.rowW + 40,
              mRH * items.length + 120
            );
            if (titleCmp && !titleCmp.isNull()) {
              var ttr = UnityIcall.getTransform()(
                UnityIcall.getGameObject(titleCmp, ptr(0)),
                ptr(0)
              );
              UnityIcall.setLocalPosV(ttr, 0, items.length * mGap / 2 + 30, 0);
              UnityIcall.setFloatProp(C.rt.handle, ttr, "set_sizeDelta", o.rowW, 46);
              styleTMPLabel(C.tmpText, titleCmp, METRICS.titleFont);
            }
            var top = (items.length - 1) * (mGap / 2);
            for (var i = 0; i < buttons.length; i++) {
              var b = buttons[i];
              if (!b || b.tr.isNull()) continue;
              UnityIcall.setLocalPosV(b.tr, 0, top - i * mGap, 0);
              UnityIcall.setFloatProp(C.rt.handle, b.tr, "set_sizeDelta", o.rowW, mRH);
              if (b.lab && !b.lab.isNull()) {
                var ltr = UnityIcall.getTransform()(
                  UnityIcall.getGameObject(b.lab, ptr(0)),
                  ptr(0)
                );
                UnityIcall.setLocalPosV(ltr, 0, 0, -1);
                UnityIcall.setFloatProp(C.rt.handle, ltr, "set_sizeDelta", o.rowW, mRH);
                styleTMPLabel(C.tmpText, b.lab, METRICS.font);
              }
              b.w = o.rowW;
              b.h = mRH;
              var it = items[i];
              if (it && b.lab && !b.lab.isNull()) {
                try {
                  UnityIcall.setStringProp(
                    C.tmpText.handle,
                    b.lab,
                    "set_text",
                    typeof it.label === "function" ? it.label() : it.label
                  );
                } catch (e) {
                }
              }
            }
            S.count = buttons.length;
            return true;
          } catch (e) {
            S.err = "relayout:" + e.message;
            return false;
          }
        }
        function build(items) {
          stats.builds++;
          publishStats();
          classes();
          destroy();
          stats.sweepCalls++;
          var swept = sweepStale2([o.name, "ISPointDot", "ISPointDotRing"]);
          stats.swept += swept;
          publishStats();
          try {
            root = newGo(o.name, [C.rt, C.canvas]);
            if (root.isNull()) {
              S.err = "root ctor failed";
              return false;
            }
            try {
              rootState = !!UnityIcall.getActiveSelf()(root, ptr(0));
            } catch (e) {
              rootState = true;
            }
            canvasPtr = UnityIcall.lookupComponent(root, C.canvas.handle);
            UnityIcall.setIntProp(C.canvas.handle, canvasPtr, "set_renderMode", 2);
            UnityIcall.setIntProp(C.canvas.handle, canvasPtr, "set_sortingOrder", o.sortOrder);
            var rt = UnityIcall.getTransform()(root, ptr(0));
            var psc = METRICS.panel;
            UnityIcall.setLocalScaleV(rt, psc, psc, psc);
            var mRH = METRICS.rowH, mGap = METRICS.rowGap;
            UnityIcall.setFloatProp(C.rt.handle, rt, "set_sizeDelta", o.rowW + 40, mRH * items.length + 120);
            var title = newGo(o.name + "Title", [C.rt, C.cr, C.tmpUGUI]);
            if (!title.isNull()) {
              var tt = UnityIcall.getTransform()(title, ptr(0));
              UnityIcall.setParentT(tt, rt, 0);
              UnityIcall.setLocalPosV(tt, 0, items.length * mGap / 2 + 30, 0);
              UnityIcall.setLocalScaleV(tt, 1, 1, 1);
              UnityIcall.setFloatProp(C.rt.handle, tt, "set_sizeDelta", o.rowW, 46);
              var tc = UnityIcall.lookupComponent(title, C.tmpUGUI.handle);
              titleCmp = tc;
              if (!tc.isNull()) {
                titleBaseText = String(o.title || "");
                UnityIcall.setStringProp(C.tmpText.handle, tc, "set_text", titleBaseText);
                styleTMPLabel(C.tmpText, tc, METRICS.titleFont);
                paint(C.tmpText.handle, tc, "title");
              }
            }
            // Slim side scrollbar track/thumb for paged wrist menus.
            try {
              scrollTrackH = Math.max(100, mGap * (items.length - 2));
              scrollTrack = newGo(o.name + "ScrollTrack", [C.rt, C.cr, C.image]);
              if (!scrollTrack.isNull()) {
                scrollTrackTr = UnityIcall.getTransform()(scrollTrack, ptr(0));
                UnityIcall.setParentT(scrollTrackTr, rt, 0);
                UnityIcall.setLocalPosV(scrollTrackTr, o.rowW / 2 + 10, 0, -2);
                UnityIcall.setLocalScaleV(scrollTrackTr, 1, 1, 1);
                UnityIcall.setFloatProp(C.rt.handle, scrollTrackTr, "set_sizeDelta", 5, scrollTrackH);
                scrollTrackImg = UnityIcall.lookupComponent(scrollTrack, C.image.handle);
                if (!scrollTrackImg.isNull()) UnityIcall.setFloatProp(C.image.handle, scrollTrackImg, "set_color", 0.24, 0.29, 0.38, 0.65);
                scrollThumb = newGo(o.name + "ScrollThumb", [C.rt, C.cr, C.image]);
                if (!scrollThumb.isNull()) {
                  scrollThumbTr = UnityIcall.getTransform()(scrollThumb, ptr(0));
                  UnityIcall.setParentT(scrollThumbTr, rt, 0);
                  UnityIcall.setLocalPosV(scrollThumbTr, o.rowW / 2 + 10, 0, -3);
                  UnityIcall.setLocalScaleV(scrollThumbTr, 1, 1, 1);
                  UnityIcall.setFloatProp(C.rt.handle, scrollThumbTr, "set_sizeDelta", 5, scrollTrackH);
                  scrollThumbImg = UnityIcall.lookupComponent(scrollThumb, C.image.handle);
                  if (!scrollThumbImg.isNull()) UnityIcall.setFloatProp(C.image.handle, scrollThumbImg, "set_color", 0.35, 0.78, 1, 0.95);
                }
              }
            } catch (scrollErr) { S.err = "scrollbar:" + scrollErr.message; }
            var top = (items.length - 1) * (mGap / 2);
            for (var i = 0; i < items.length; i++) {
              var it = items[i];
              var row = newGo("ISRow_" + it.id, [C.rt, C.cr, C.image]);
              if (row.isNull()) continue;
              var rtr = UnityIcall.getTransform()(row, ptr(0));
              UnityIcall.setParentT(rtr, rt, 0);
              UnityIcall.setLocalPosV(rtr, 0, top - i * mGap, 0);
              UnityIcall.setLocalScaleV(rtr, 1, 1, 1);
              UnityIcall.setFloatProp(C.rt.handle, rtr, "set_sizeDelta", o.rowW, mRH);
              var img = UnityIcall.lookupComponent(row, C.image.handle);
              if (!img.isNull()) paint(C.image.handle, img, "rowBg");
              var rowLabel = ptr(0);
              var lab = newGo("ISLab_" + it.id, [C.rt, C.cr, C.tmpUGUI]);
              if (!lab.isNull()) {
                var lt = UnityIcall.getTransform()(lab, ptr(0));
                UnityIcall.setParentT(lt, rtr, 0);
                UnityIcall.setLocalPosV(lt, 0, 0, -1);
                UnityIcall.setLocalScaleV(lt, 1, 1, 1);
                UnityIcall.setFloatProp(C.rt.handle, lt, "set_sizeDelta", o.rowW - 20, mRH - 8);
                var lc = UnityIcall.lookupComponent(lab, C.tmpUGUI.handle);
                if (!lc.isNull()) rowLabel = lc;
                if (!lc.isNull()) {
                  UnityIcall.setStringProp(C.tmpText.handle, lc, "set_text", it.label);
                  styleTMPLabel(C.tmpText, lc, METRICS.font);
                  paint(C.tmpText.handle, lc, "label");
                }
              }
              buttons.push({
                id: it.id,
                label: it.label,
                tr: rtr,
                img,
                lab: rowLabel,
                action: it.action,
                w: o.rowW,
                h: mRH
              });
            }
            var goSys = UnityIcall.typeObjectFor(C.go.handle);
            var bone = UnityIcall.lookup(goSys, o.bone);
            if (bone.isNull() && o.altBone) bone = UnityIcall.lookup(goSys, o.altBone);
            if (!bone.isNull()) {
              dock(UnityIcall.getTransform()(bone, ptr(0)));
            } else S.err = "no bone " + o.bone;
            UnityIcall.setActiveBool(root, visible ? 1 : 0);
            S.built = true;
            S.count = buttons.length;
            return true;
          } catch (e) {
            S.err = e.message;
            return false;
          }
        }
        var faceYaw = 0, facePitch = 0, faceRoll = 0;
        function applyFacing() {
          try {
            if (root.isNull()) return false;
            var rtt = UnityIcall.getTransform()(root, ptr(0));
            var yaw = faceYaw + (S.docked === "right" ? 180 : 0);
            UnityIcall.setLocalEulerV(rtt, facePitch, yaw, faceRoll);
            return true;
          } catch (e) {
            S.err = "facing:" + e.message;
            return false;
          }
        }
        function nudgeFace(axis, d) {
          if (axis === 0) facePitch = Math.max(-180, Math.min(180, facePitch + d));
          if (axis === 1) faceYaw = Math.max(-180, Math.min(180, faceYaw + d));
          if (axis === 2) faceRoll = Math.max(-180, Math.min(180, faceRoll + d));
          applyFacing();
          return { pitch: facePitch, yaw: faceYaw, roll: faceRoll };
        }
        function faceState() {
          return { pitch: facePitch, yaw: faceYaw, roll: faceRoll, docked: S.docked };
        }
        function resetFace() {
          faceYaw = 0;
          facePitch = 0;
          faceRoll = 0;
          applyFacing();
          return faceState();
        }
        function dock(tr) {
          try {
            if (root.isNull() || !tr || tr.isNull()) return false;
            var rtt = UnityIcall.getTransform()(root, ptr(0));
            UnityIcall.setParentT(rtt, tr, 0);
            var saved = prefsOffset(o.name);
            var px = saved ? saved[0] : o.pos[0];
            var py = saved ? saved[1] : o.pos[1];
            var pz = saved ? saved[2] : o.pos[2];
            UnityIcall.setLocalPosV(rtt, px, py, pz);
            boneTr = tr;
            floating = false;
            S.floating = false;
            S.docked = tr && S.rightBone && tr.equals(S.rightBone) ? "right" : "left";
            applyFacing();
            return true;
          } catch (e) {
            S.err = "dock:" + e.message;
            return false;
          }
        }
        function rememberPlacement() {
          try {
            if (root.isNull()) return false;
            var rtt = UnityIcall.getTransform()(root, ptr(0));
            var lp = UnityIcall.localPos(rtt);
            if (!lp) return false;
            return prefsSaveOffset(o.name, [lp.x, lp.y, lp.z]);
          } catch (e) {
            S.err = "remember:" + e.message;
            return false;
          }
        }
        function forgetPlacement() {
          try {
            var all = prefsLoad();
            delete all[o.name];
            if (typeof File.writeAllText === "function") {
              File.writeAllText(PREFS_PATH, JSON.stringify(all));
            }
            return true;
          } catch (e) {
            return false;
          }
        }
        function placement() {
          var off = prefsOffset(o.name);
          return off ? { x: off[0], y: off[1], z: off[2] } : null;
        }
        function undock() {
          try {
            if (root.isNull()) return false;
            var rtt = UnityIcall.getTransform()(root, ptr(0));
            UnityIcall.setParentT(rtt, ptr(0), 1);
            boneTr = ptr(0);
            floating = true;
            S.floating = true;
            return true;
          } catch (e) {
            S.err = "undock:" + e.message;
            return false;
          }
        }
        function snapTo(which) {
          var tr = which === "right" ? S.rightBone : S.leftBone;
          if (tr && !tr.isNull()) {
            dock(tr);
            return true;
          }
          return false;
        }
        function destroy() {
          stats.destroys++;
          buttons = [];
          hovered = -1;
          S.hovered = -1;
          navSel = -1;
          S.navSel = -1;
          if (root && !root.isNull()) {
            try {
              UnityIcall.setActiveBool(root, 0);
            } catch (e) {
            }
            try {
              UnityIcall.destroy(root);
            } catch (e) {
            }
          }
          if (dot && !dot.isNull()) {
            try {
              UnityIcall.destroy(dot);
            } catch (e) {
            }
          }
          if (rip && !rip.isNull()) {
            try {
              UnityIcall.destroy(rip);
            } catch (e) {
            }
          }
          root = ptr(0);
          canvasPtr = ptr(0);
          scrollTrack = ptr(0); scrollTrackTr = ptr(0); scrollTrackImg = ptr(0);
          scrollThumb = ptr(0); scrollThumbTr = ptr(0); scrollThumbImg = ptr(0);
          scrollTrackH = 0;
          titleCmp = ptr(0);
          rootState = false;
          dot = ptr(0);
          dotImg = ptr(0);
          dotTr = ptr(0);
          boneTr = ptr(0);
          rip = ptr(0);
          ripImg = ptr(0);
          ripTr = ptr(0);
          ripFrame = -1;
          lastDot = -1;
          held = false;
          floating = false;
          S.held = false;
          S.floating = false;
          S.built = false;
          S.count = 0;
        }
        function setVisible(v2) {
          if (v2 && !visible) {
            introStartFrame = -1;
            buttonColorStartFrame = -1;
          }
          visible = !!v2;
          S.visible = visible;
          if (!root.isNull() && rootState !== visible) {
            UnityIcall.setActiveBool(root, visible ? 1 : 0);
            rootState = visible;
          }
          if (!visible) {
            setHover(-1);
            paintDot(0);
            if (flashRowIdx >= 0 && buttons[flashRowIdx] && !buttons[flashRowIdx].tr.isNull()) {
              try {
                UnityIcall.setLocalScaleV(buttons[flashRowIdx].tr, 1, 1, 1);
              } catch (e) {
              }
            }
            flashRowIdx = -1;
          }
        }
        var flashRowIdx = -1, flashFrame = 0;
        var introStartFrame = -2;
        var buttonColorStartFrame = -1;
        function animateEntrance(frame2) {
          if (introStartFrame === -2) return;
          if (introStartFrame === -1) introStartFrame = frame2;
          var elapsed = frame2 - introStartFrame;
          var duration = 18;
          var panelT = Math.max(0, Math.min(1, elapsed / duration));
          var panelEase = 1 - Math.pow(1 - panelT, 3);
          try {
            var rt = UnityIcall.getTransform()(root, ptr(0));
            var ps = METRICS.panel * (0.88 + 0.12 * panelEase);
            UnityIcall.setLocalScaleV(rt, ps, ps, ps);
          } catch (e) { }
          for (var i = 0; i < buttons.length; i++) {
            var b = buttons[i];
            if (!b || !b.tr || b.tr.isNull() || i === flashRowIdx) continue;
            var rowT = Math.max(0, Math.min(1, (elapsed - i * 2) / duration));
            var rowEase = 1 - Math.pow(1 - rowT, 3);
            var rowScale = 0.84 + 0.16 * rowEase;
            try { UnityIcall.setLocalScaleV(b.tr, rowScale, rowScale, rowScale); } catch (e) { }
          }
          if (elapsed >= duration + buttons.length * 2) {
            try {
              var rt2 = UnityIcall.getTransform()(root, ptr(0));
              UnityIcall.setLocalScaleV(rt2, METRICS.panel, METRICS.panel, METRICS.panel);
            } catch (e) { }
            for (var j = 0; j < buttons.length; j++) {
              var bj = buttons[j];
              if (bj && bj.tr && !bj.tr.isNull()) {
                try { UnityIcall.setLocalScaleV(bj.tr, 1, 1, 1); } catch (e) { }
              }
            }
            introStartFrame = -2;
          }
        }
        function animateHoverPulse(frame2) {
          if (hovered < 0 || flashRowIdx >= 0 || frame2 % 3 !== 0) return;
          var b = buttons[hovered];
          if (!b || !b.tr || b.tr.isNull()) return;
          var pulse = 1.025 + 0.025 * (0.5 + 0.5 * Math.sin(frame2 * 0.12));
          try { UnityIcall.setLocalScaleV(b.tr, pulse, pulse, pulse); } catch (e) { }
        }
        function animateButtonColors(frame2) {
          if (buttonColorStartFrame < 0) buttonColorStartFrame = frame2;
          if (frame2 % 3 !== 0) return;
          var cycleFrames = 900;
          var phase = ((frame2 - buttonColorStartFrame) % cycleFrames) / cycleFrames;
          var towardBlack = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
          var c = THEME.rowBg, alpha = themedAlpha(c);
          var r = c[0] * (1 - towardBlack), g = c[1] * (1 - towardBlack), b = c[2] * (1 - towardBlack);
          for (var i = 0; i < buttons.length; i++) {
            if (i === hovered || i === flashRowIdx) continue;
            var img = buttons[i] && buttons[i].img;
            if (!img || img.isNull()) continue;
            try { UnityIcall.setFloatProp(C.image.handle, img, "set_color", r, g, b, alpha); } catch (e) { }
          }
        }
        function escapeTmpTextChar(ch) {
          return String(ch).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        }
        function animateTitle(frame2) {
          if (!titleCmp || titleCmp.isNull() || !C.tmpText || !titleBaseText || frame2 % 2 !== 0) return;
          var chars = Array.from(titleBaseText);
          if (!chars.length) return;
          var cursor = (frame2 / 6) % chars.length;
          var out = [];
          for (var i = 0; i < chars.length; i++) {
            var dist = Math.abs(i - cursor);
            dist = Math.min(dist, chars.length - dist);
            var lift = 0.42 * Math.exp(-(dist * dist) / (2 * 0.4 * 0.4));
            out.push("<voffset=" + lift.toFixed(2) + "em>" + escapeTmpTextChar(chars[i]) + "</voffset>");
          }
          try { UnityIcall.setStringProp(C.tmpText.handle, titleCmp, "set_text", out.join("")); } catch (e) { }
        }
        function flashRow(i, frame2) {
          flashRowIdx = i;
          flashFrame = frame2;
          try {
            var b = buttons[i];
            if (b && !b.img.isNull()) paint(C.image.handle, b.img, "rowClick");
            if (b && !b.tr.isNull()) UnityIcall.setLocalScaleV(b.tr, 1.12, 1.12, 1.12);
          } catch (e) {
          }
        }
        function stepFlash(frame2) {
          if (flashRowIdx < 0) return false;
          var b = buttons[flashRowIdx];
          var age = frame2 - flashFrame;
          if (age >= FLASH_FRAMES) {
            try {
              if (b && !b.tr.isNull()) UnityIcall.setLocalScaleV(b.tr, 1, 1, 1);
              if (b && !b.img.isNull()) {
                paint(C.image.handle, b.img, flashRowIdx === hovered ? "rowHover" : "rowBg");
              }
            } catch (e) {
            }
            flashRowIdx = -1;
            paintDot(hovered >= 0 ? 1 : 0);
            return false;
          }
          try {
            if (b && !b.img.isNull()) {
              var c = THEME.rowClick, hot = age < 10 ? 1 - age / 10 : 0;
              UnityIcall.setFloatProp(
                C.image.handle,
                b.img,
                "set_color",
                c[0] + (1 - c[0]) * hot,
                c[1] + (1 - c[1]) * hot,
                c[2] + (1 - c[2]) * hot,
                themedAlpha(c)
              );
            }
            if (b && !b.tr.isNull()) {
              var g = age < 10 ? 1.12 - 0.012 * age : 1;
              UnityIcall.setLocalScaleV(b.tr, g, g, g);
            }
          } catch (e) {
          }
          return true;
        }
        function setHover(i) {
          if (i === hovered) return;
          if (hovered >= 0 && buttons[hovered]) {
            if (!buttons[hovered].img.isNull()) paint(C.image.handle, buttons[hovered].img, "rowBg");
            try {
              if (!buttons[hovered].tr.isNull() && flashRowIdx !== hovered) UnityIcall.setLocalScaleV(buttons[hovered].tr, 1, 1, 1);
            } catch (e) { }
          }
          hovered = i;
          S.hovered = i;
          paintDot(i >= 0 ? 1 : 0);
          if (i >= 0 && buttons[i] && !buttons[i].img.isNull()) {
            paint(C.image.handle, buttons[i].img, "rowHover");
          }
        }
        function tick(ctl) {
          if (!ctl) return;
          var hand = ctl.hand;
          var frame2 = ctl.frame;
          var nav = !!ctl.nav;
          if (nav) {
            if (held) {
              held = false;
              S.held = false;
            }
            lastGrab = ctl.grab;
          } else {
            if (ctl.grab && !lastGrab) {
              if (!held) {
                held = true;
                S.held = true;
                undock();
                makeDot(hand);
              }
            } else if (!ctl.grab && lastGrab) {
              held = false;
              S.held = false;
              if (floating && hand) {
                var p = hand ? UnityIcall.worldPosition(hand) : null;
                if (p) {
                  if (snapNear(p, S.rightBone)) S.docked = "right";
                  else if (snapNear(p, S.leftBone)) S.docked = "left";
                }
              }
              rememberPlacement();
            }
            lastGrab = ctl.grab;
          }
          if (held && hand && !hand.isNull() && !root.isNull()) {
            try {
              var rtt = UnityIcall.getTransform()(root, ptr(0));
              var hp = UnityIcall.worldPosition(hand);
              UnityIcall.setWorldPos(rtt, hp.x, hp.y, hp.z);
              var q = UnityIcall.worldRotation(hand);
              if (q && !q.isNull()) UnityIcall.setLocalRot()(rtt, q, ptr(0));
            } catch (e) {
            }
          }
          stepRipple(frame2);
          if (!visible || root.isNull() || !buttons.length) {
            lastTrig = ctl.trig;
            return;
          }
          animateEntrance(frame2);
          animateTitle(frame2);
          var hit = -1;
          var hp2 = hand && !hand.isNull() ? UnityIcall.worldPosition(hand) : null;
          var scrollHit = false, scrollProgress = 0;
          if (hp2 && !held && scrollInput && !scrollTrack.isNull()) {
            try {
              var sl = UnityIcall.inversePoint(scrollTrackTr, hp2.x, hp2.y, hp2.z);
              if (sl && sl.z > 5e-4 && Math.abs(sl.x) <= 18 && Math.abs(sl.y) <= scrollTrackH / 2 + 10) {
                scrollHit = true;
                scrollProgress = Math.max(0, Math.min(1, 0.5 - sl.y / scrollTrackH));
              }
            } catch (scrollHitErr) { S.err = "scroll hit:" + scrollHitErr.message; }
          }
          if (hp2 && !held) {
            for (var i = 0; i < buttons.length; i++) {
              var l = UnityIcall.inversePoint(buttons[i].tr, hp2.x, hp2.y, hp2.z);
              if (!l) continue;
              if (l.z <= 5e-4) continue;
              if (Math.abs(l.x) <= buttons[i].w / 2 && Math.abs(l.y) <= buttons[i].h / 2) {
                hit = i;
                break;
              }
            }
          }
          setHover(hit);
          animateButtonColors(frame2);
          animateHoverPulse(frame2);
          // Scrollbar shares the hand-selector hit test: trigger scrubs/drag-scrolls;
          // in nav mode, A jumps directly to the selected track position.
          if (scrollHit) {
            try {
              if (scrollTrackImg && !scrollTrackImg.isNull()) UnityIcall.setFloatProp(C.image.handle, scrollTrackImg, "set_color", 0.38, 0.45, 0.56, 0.9);
              if (scrollThumbImg && !scrollThumbImg.isNull()) UnityIcall.setFloatProp(C.image.handle, scrollThumbImg, "set_color", 0.55, 0.88, 1, 1);
              var scrollActivate = nav ? (ctl.a && !lastA) : (ctl.trig && !lastTrig);
              if (ctl.trig || scrollActivate) scrollInput(scrollProgress);
              if (scrollActivate) {
                lastTrig = ctl.trig;
                lastA = ctl.a;
                return;
              }
            } catch (scrollInputErr) { S.err = "scroll input:" + scrollInputErr.message; }
          } else if (scrollTrackImg && !scrollTrackImg.isNull()) {
            try { UnityIcall.setFloatProp(C.image.handle, scrollTrackImg, "set_color", 0.24, 0.29, 0.38, 0.65); } catch (e) { }
          }
          if (nav) {
            var hw = hand && !hand.isNull() ? UnityIcall.worldPosition(hand) : null;
            if (ctl.grab) {
              if (navBaseY === null && hw) {
                navBaseY = hw.y;
                navFrom = navSel >= 0 ? navSel : 0;
              }
              if (hw && navBaseY !== null) {
                var steps = Math.round((navBaseY - hw.y) / 0.035);
                var want = navFrom + steps;
                var cl = Math.max(0, Math.min(buttons.length - 1, want));
                if (cl !== want) navBaseY = hw.y;
                if (cl !== navSel) {
                  navSel = cl;
                  S.navSel = cl;
                  setHover(cl);
                  flashRow(cl, frame2);
                }
              }
            } else {
              navBaseY = null;
              var aEdge = ctl.a && !lastA;
              lastA = ctl.a;
              if (hit >= 0 && hit !== navSel) {
                navSel = hit;
                S.navSel = hit;
                setHover(hit);
              }
              if (aEdge && navSel >= 0 && lastClickFrame !== frame2) {
                lastClickFrame = frame2;
                S.clicks++;
                flashRow(navSel, frame2);
                pulseRipple(frame2);
                paintDot(2);
                try {
                  if (buttons[navSel].action) buttons[navSel].action();
                } catch (e) {
                  S.err = "navAction:" + e.message;
                }
              }
            }
            return;
          }
          lastA = false;
          var edge = ctl.trig && !lastTrig;
          lastTrig = ctl.trig;
          if (hit >= 0 && edge && lastClickFrame !== frame2) {
            lastClickFrame = frame2;
            S.clicks++;
            flashRow(hit, frame2);
            pulseRipple(frame2);
            paintDot(2);
            try {
              if (buttons[hit].action) buttons[hit].action();
            } catch (e) {
              S.err = "action:" + e.message;
            }
          } else {
            if (flashRowIdx >= 0) {
              stepFlash(frame2);
              paintDot(2);
            } else paintDot(hovered >= 0 ? 1 : 0);
          }
        }
        function snapNear(p, boneTr2) {
          if (!boneTr2 || boneTr2.isNull()) return false;
          try {
            var b = UnityIcall.worldPosition(boneTr2);
            var dx = b.x - p.x, dy = b.y - p.y, dz = b.z - p.z;
            return dx * dx + dy * dy + dz * dz < 0.09;
          } catch (e) {
            return false;
          }
        }
        function clickRow(i) {
          if (i < 0 || i >= buttons.length) return false;
          S.clicks++;
          try {
            if (buttons[i].action) buttons[i].action();
          } catch (e) {
            S.err = "click:" + e.message;
            return false;
          }
          return true;
        }
        function setScrollInput(fn) {
          scrollInput = typeof fn === "function" ? fn : null;
          return true;
        }
        function setScrollBar(progress, visibleFraction, show) {
          try {
            if (scrollTrack.isNull() || scrollThumb.isNull()) return false;
            var on = !!show;
            UnityIcall.setActiveBool(scrollTrack, on ? 1 : 0);
            UnityIcall.setActiveBool(scrollThumb, on ? 1 : 0);
            if (!on) return true;
            var frac = Math.max(0.12, Math.min(1, Number(visibleFraction) || 1));
            var thumbH = scrollTrackH * frac;
            var travel = Math.max(0, scrollTrackH - thumbH);
            var pos = Math.max(0, Math.min(1, Number(progress) || 0));
            UnityIcall.setFloatProp(C.rt.handle, scrollThumbTr, "set_sizeDelta", 5, thumbH);
            UnityIcall.setLocalPosV(scrollThumbTr, o.rowW / 2 + 10, travel / 2 - pos * travel, -3);
            return true;
          } catch (e) { S.err = "scrollbar:" + e.message; return false; }
        }
        function setHeader(text) {
          titleBaseText = String(text === void 0 || text === null ? "" : text);
          if (titleCmp.isNull() || !C.tmpText) return false;
          try {
            UnityIcall.setStringProp(C.tmpText.handle, titleCmp, "set_text", titleBaseText);
            return true;
          } catch (e) {
            return false;
          }
        }
        function setAction(id, fn) {
          for (var i = 0; i < buttons.length; i++) {
            if (buttons[i].id !== id) continue;
            buttons[i].action = fn;
            return true;
          }
          return false;
        }
        function setLabel(id, text) {
          for (var i = 0; i < buttons.length; i++) {
            var b = buttons[i];
            if (b.id !== id) continue;
            if (b.label === text) return true;
            try {
              var lc = b.lab;
              if (!lc || lc.isNull()) return false;
              UnityIcall.setStringProp(C.tmpText.handle, lc, "set_text", text);
              b.label = text;
              return true;
            } catch (e) {
              S.err = "label:" + e.message;
              return false;
            }
          }
          return false;
        }
        function paint(handle, cmp, name) {
          if (!cmp || cmp.isNull()) return;
          var c = THEME[name] || THEME.rowBg;
          UnityIcall.setFloatProp(handle, cmp, "set_color", c[0], c[1], c[2], themedAlpha(c));
        }
        function repaintAll() {
          try {
            if (!titleCmp.isNull()) paint(C.tmpText.handle, titleCmp, "title");
            for (var i = 0; i < buttons.length; i++) {
              var b = buttons[i];
              if (!b.img.isNull()) {
                if (i === flashRowIdx) paint(C.image.handle, b.img, "rowClick");
                else if (i === hovered) paint(C.image.handle, b.img, "rowHover");
                else paint(C.image.handle, b.img, "rowBg");
              }
              if (!b.lab.isNull()) paint(C.tmpText.handle, b.lab, "label");
            }
            if (!dotImg.isNull()) {
              lastDot = -1;
              paintDot(hovered >= 0 ? 1 : 0);
            }
          } catch (e) {
            S.err = "repaint:" + e.message;
          }
        }
        function applyTheme(kind, name, value) {
          try {
            if (kind === "color") {
              if (!THEME[name]) return false;
              if (Array.isArray(value)) THEME[name] = value.slice(0, 4);
              else if (typeof value === "number") {
                var c = THEME[name];
                THEME[name] = [(value >> 16 & 255) / 255, (value >> 8 & 255) / 255, (value & 255) / 255, c[3]];
              } else return false;
              repaintAll();
              return true;
            }
            if (kind === "metric") {
              if (!(name in METRICS)) return false;
              METRICS[name] = value;
              return "rebuild";
            }
            if (kind === "opacity") {
              METRICS.opacity = value;
              repaintAll();
              return true;
            }
            if (kind === "reset") {
              themeReset();
              repaintAll();
              return "rebuild";
            }
            return false;
          } catch (e) {
            S.err = "theme:" + e.message;
            return false;
          }
        }
        function themeDump() {
          var c = {}, k;
          for (k in THEME) c[k] = THEME[k].slice();
          return { colors: c, metrics: JSON.parse(JSON.stringify(METRICS)) };
        }
        function setDot(on) {
          dotOn = !!on;
          if (!dotOn) {
            if (!dot.isNull()) {
              try {
                UnityIcall.destroy(dot);
              } catch (e) {
              }
            }
            if (!rip.isNull()) {
              try {
                UnityIcall.destroy(rip);
              } catch (e) {
              }
            }
            dot = ptr(0);
            dotImg = ptr(0);
            dotTr = ptr(0);
            rip = ptr(0);
            ripImg = ptr(0);
            ripTr = ptr(0);
            ripFrame = -1;
            lastDot = -1;
          }
          S.dot = dotOn;
        }
        function isDotOn() {
          return dotOn;
        }
        return {
          build,
          relayout,
          destroy,
          setVisible,
          tick,
          // The panel's GameObject prefix. Callers use it to decide whether a
          // cached row tree is still valid: switching TABS keeps the same
          // panel and can relayout in place, but switching SIDES or styles
          // builds a different one, and reusing the old tree across that
          // boundary is what produced duplicate panels on the wrists.
          name: o.name,
          setDot,
          isDotOn,
          setLabel,
          setAction,
          setHeader,
          setScrollBar,
          setScrollInput,
          applyTheme,
          themeDump,
          repaintAll,
          clickRow,
          snapTo,
          dockBone: dock,
          undock,
          state: S,
          rememberPlacement,
          forgetPlacement,
          placement,
          nudgeFace,
          resetFace,
          faceState,
          setNav: function(on) {
            navSel = -1;
            S.navSel = -1;
            S.nav = !!on;
            if (!on) {
              navBaseY = null;
              lastA = false;
            }
            return !!on;
          },
          isNav: function() {
            return !!S.nav;
          },
          isVisible: function() {
            return visible;
          },
          stats: function() {
            return { builds: stats.builds, relayouts: stats.relayouts, destroys: stats.destroys, sweepCalls: stats.sweepCalls, swept: stats.swept };
          },
          get root() {
            return root;
          }
        };
      }
      var WRIST_PANEL_DEFAULTS = {
        name: "ISWristMenu",
        bone: "LeftAngleAdjustment",
        altBone: "Left Hand Driver",
        pos: [-0.09, -0.07, -0.11],
        scale: 9e-4,
        sortOrder: 120,
        rowW: 280,
        rowH: 42,
        rowGap: 48,
        title: "Spiffy client"
      };
      function createWristPanel2(options) {
        var o = {}, k;
        for (k in WRIST_PANEL_DEFAULTS) o[k] = WRIST_PANEL_DEFAULTS[k];
        for (k in options || {}) o[k] = options[k];
        return createPanel(o);
      }
      function rightPanel2() {
        try {
          return typeof globalThis !== "undefined" && globalThis.WristRight ? globalThis.WristRight : null;
        } catch (e) {
          return null;
        }
      }
      var WristUI2 = createWristPanel2({});
      var WristTheme2 = {
        apply: function(kind, name, value) {
          var r = WristUI2.applyTheme(kind, name, value);
          var rp = rightPanel2();
          if (rp && rp.applyTheme) rp.applyTheme(kind, name, value);
          return r;
        },
        dump: function() {
          return WristUI2.themeDump();
        },
        repaint: function() {
          WristUI2.repaintAll();
          var rp2 = rightPanel2();
          if (rp2 && rp2.repaintAll) rp2.repaintAll();
        },
        // o is only in scope inside createWristPanel, so the panel name has to be
        // published there (see the returned object), not out here.
        metrics: METRICS,
        limits: METRIC_LIMITS,
        keys: Object.keys(THEME),
        reset: function() {
          return WristTheme2.apply("reset");
        }
      };
      if (typeof globalThis !== "undefined") {
        globalThis.WristUI = WristUI2;
        globalThis.WristTheme = WristTheme2;
        globalThis.createWristPanel = createWristPanel2;
        globalThis.sweepStale = sweepStale2;
        globalThis.MENU_PREFIXES = MENU_PREFIXES;
      }
    }
  });

  // src/ISUnified.js
  var require_ISUnified2 = __commonJS2({
    "src/ISUnified.js"(exports, module) {
      (() => {
        var __defProp = Object.defineProperty;
        var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
        var __getOwnPropNames = Object.getOwnPropertyNames;
        var __hasOwnProp = Object.prototype.hasOwnProperty;
        var __esm = (fn, res, err) => function __init() {
          if (err) throw err[0];
          try {
            return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
          } catch (e) {
            throw err = [e], e;
          }
        };
        var __commonJS = (cb, mod) => function __require() {
          try {
            return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
          } catch (e) {
            throw mod = 0, e;
          }
        };
        var __copyProps = (to, from, except, desc) => {
          if (from && typeof from === "object" || typeof from === "function") {
            for (let key of __getOwnPropNames(from))
              if (!__hasOwnProp.call(to, key) && key !== except)
                __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
          }
          return to;
        };
        var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
        var dist_exports = {};
        function raise(message) {
          const error = new Error(message);
          error.name = "Il2CppError";
          error.stack = error.stack?.replace(/^(Il2Cpp)?Error/, "\x1B[0m\x1B[38;5;9mil2cpp\x1B[0m")?.replace(/\n    at (.+) \((.+):(.+)\)/, "\x1B[3m\x1B[2m")?.concat("\x1B[0m");
          throw error;
        }
        function warn(message) {
          globalThis.console.log(`\x1B[38;5;11mil2cpp\x1B[0m: ${message}`);
        }
        function inform(message) {
          globalThis.console.log(`\x1B[38;5;12mil2cpp\x1B[0m: ${message}`);
        }
        function decorate(target, decorator, descriptors = Object.getOwnPropertyDescriptors(target)) {
          for (const key in descriptors) {
            descriptors[key] = decorator(target, key, descriptors[key]);
          }
          Object.defineProperties(target, descriptors);
          return target;
        }
        function getter(target, key, get, decorator) {
          globalThis.Object.defineProperty(target, key, decorator?.(target, key, { get, configurable: true }) ?? { get, configurable: true });
        }
        function lazy(_, propertyKey, descriptor) {
          const getter22 = descriptor.get;
          if (!getter22) {
            throw new Error("@lazy can only be applied to getter accessors");
          }
          descriptor.get = function() {
            const value = getter22.call(this);
            Object.defineProperty(this, propertyKey, {
              value,
              configurable: descriptor.configurable,
              enumerable: descriptor.enumerable,
              writable: false
            });
            return value;
          };
          return descriptor;
        }
        function addFlippedEntries(obj) {
          return Object.keys(obj).reduce((obj2, key) => (obj2[obj2[key]] = key, obj2), obj);
        }
        function readNativeIterator(block) {
          const array = [];
          const iterator = Memory.alloc(Process.pointerSize);
          let handle = block(iterator);
          while (!handle.isNull()) {
            array.push(handle);
            handle = block(iterator);
          }
          return array;
        }
        function readNativeList(block) {
          const lengthPointer = Memory.alloc(Process.pointerSize);
          const startPointer = block(lengthPointer);
          if (startPointer.isNull()) {
            return [];
          }
          const array = new Array(lengthPointer.readInt());
          for (let i = 0; i < array.length; i++) {
            array[i] = startPointer.add(i * Process.pointerSize).readPointer();
          }
          return array;
        }
        function recycle(Class) {
          return new Proxy(Class, {
            cache: /* @__PURE__ */ new Map(),
            construct(Target, argArray) {
              const handle = argArray[0].toUInt32();
              if (!this.cache.has(handle)) {
                this.cache.set(handle, new Target(argArray[0]));
              }
              return this.cache.get(handle);
            }
          });
        }
        var __decorate, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Android, NativeStruct, UnityVersion, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2, Il2Cpp2;
        var init_dist = __esm({
          "node_modules/frida-il2cpp-bridge/dist/index.js"() {
            "use strict";
            __decorate = function(decorators, target, key, desc) {
              var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
              if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
              else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
              return c > 3 && r && Object.defineProperty(target, key, r), r;
            };
            (function(Il2Cpp32) {
              Il2Cpp32.application = {
                /**
                 * Gets the data path name of the current application, e.g.
                 * `/data/emulated/0/Android/data/com.example.application/files`
                 * on Android.
                 *
                 * **This information is not guaranteed to exist.**
                 *
                 * ```ts
                 * Il2Cpp.perform(() => {
                 *     // prints /data/emulated/0/Android/data/com.example.application/files
                 *     console.log(Il2Cpp.application.dataPath);
                 * });
                 * ```
                 */
                get dataPath() {
                  return unityEngineCall("get_persistentDataPath");
                },
                /**
                 * Gets the identifier name of the current application, e.g.
                 * `com.example.application` on Android.
                 *
                 * In case the identifier cannot be retrieved, the main module name is
                 * returned instead, which typically is the process name.
                 *
                 * ```ts
                 * Il2Cpp.perform(() => {
                 *     // prints com.example.application
                 *     console.log(Il2Cpp.application.identifier);
                 * });
                 * ```
                 */
                get identifier() {
                  return unityEngineCall("get_identifier") ?? unityEngineCall("get_bundleIdentifier") ?? Process.mainModule.name;
                },
                /**
                 * Gets the version name of the current application, e.g. `4.12.8`.
                 *
                 * In case the version cannot be retrieved, an hash of the IL2CPP
                 * module is returned instead.
                 *
                 * ```ts
                 * Il2Cpp.perform(() => {
                 *     // prints 4.12.8
                 *     console.log(Il2Cpp.application.version);
                 * });
                 * ```
                 */
                get version() {
                  return unityEngineCall("get_version") ?? Il2Cpp32.module.enumerateSections().reduce((checksum, section) => {
                    return [".text", "__text"].includes(section.name) ? checksum.update(ArrayBuffer.wrap(section.address, section.size)) : checksum;
                  }, new Checksum("md5")).getString();
                }
              };
              getter(Il2Cpp32, "unityVersion", () => {
                try {
                  const unityVersion = Il2Cpp32.$config.unityVersion ?? unityEngineCall("get_unityVersion");
                  if (unityVersion != null) {
                    return unityVersion;
                  }
                } catch (_) {
                }
                const rangeProvider = function* () {
                  yield* Il2Cpp32.module.enumerateSections().filter((_) => _.name == ".rodata" || _.name == ".rdata" || _.name == "__TEXT").map((_) => ({ base: _.address, size: _.size }));
                  yield* Il2Cpp32.module.enumerateRanges("r--");
                  yield* Process.enumerateRanges("r--").filter((_) => _.file != void 0 && _.file.path != Il2Cpp32.module.path);
                };
                for (const range of rangeProvider()) {
                  let matches;
                  try {
                    matches = Memory.scanSync(range.base, range.size, "69 6c 32 63 70 70");
                  } catch (_) {
                    continue;
                  }
                  for (let { address } of matches) {
                    while (address.readU8() != 0) {
                      address = address.sub(1);
                    }
                    const match = UnityVersion.find(address.add(1).readCString());
                    if (match != void 0) {
                      return match;
                    }
                  }
                }
                raise("couldn't determine the Unity version, please specify it manually");
              }, lazy);
              function unityEngineCall(method) {
                const icallHandle = Il2Cpp32.exports.resolveInternalCall(Memory.allocUtf8String("UnityEngine.Application::" + method));
                return (icallHandle.isNull() ? Il2Cpp32.domain.tryAssembly("UnityEngine.CoreModule")?.image?.tryClass("UnityEngine.Application")?.tryMethod(method)?.invoke() : new Il2Cpp32.String(new NativeFunction(icallHandle, "pointer", [])()))?.asNullable()?.content ?? null;
              }
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              function boxed(value, type) {
                const mapping = {
                  int8: "System.SByte",
                  uint8: "System.Byte",
                  int16: "System.Int16",
                  uint16: "System.UInt16",
                  int32: "System.Int32",
                  uint32: "System.UInt32",
                  int64: "System.Int64",
                  uint64: "System.UInt64",
                  char: "System.Char",
                  intptr: "System.IntPtr",
                  uintptr: "System.UIntPtr"
                };
                const className = typeof value == "boolean" ? "System.Boolean" : typeof value == "number" ? mapping[type ?? "int32"] : value instanceof Int64 ? "System.Int64" : value instanceof UInt64 ? "System.UInt64" : value instanceof NativePointer ? mapping[type ?? "intptr"] : raise(`Cannot create boxed primitive using value of type '${typeof value}'`);
                const object = Il2Cpp32.corlib.class(className ?? raise(`Unknown primitive type name '${type}'`)).alloc();
                (object.tryField("m_value") ?? object.tryField("_pointer") ?? raise(`Could not find primitive field in class '${className}'`)).value = value;
                return object;
              }
              Il2Cpp32.boxed = boxed;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              Il2Cpp32.$config = {
                moduleName: void 0,
                unityVersion: void 0,
                exports: void 0
              };
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              function installExceptionListener(targetThread = "current") {
                const currentThread = Il2Cpp32.exports.threadGetCurrent();
                return Interceptor.attach(Il2Cpp32.module.getExportByName("__cxa_throw"), function(args) {
                  if (targetThread == "current" && !Il2Cpp32.exports.threadGetCurrent().equals(currentThread)) {
                    return;
                  }
                  inform(new Il2Cpp32.Object(args[0].readPointer()));
                });
              }
              Il2Cpp32.installExceptionListener = installExceptionListener;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              Il2Cpp32.exports = {
                get alloc() {
                  return r("il2cpp_alloc", "pointer", ["size_t"]);
                },
                get arrayGetLength() {
                  return r("il2cpp_array_length", "uint32", ["pointer"]);
                },
                get arrayNew() {
                  return r("il2cpp_array_new", "pointer", ["pointer", "uint32"]);
                },
                get assemblyGetImage() {
                  return r("il2cpp_assembly_get_image", "pointer", ["pointer"]);
                },
                get classForEach() {
                  return r("il2cpp_class_for_each", "void", ["pointer", "pointer"]);
                },
                get classFromName() {
                  return r("il2cpp_class_from_name", "pointer", ["pointer", "pointer", "pointer"]);
                },
                get classFromObject() {
                  return r("il2cpp_class_from_system_type", "pointer", ["pointer"]);
                },
                get classGetArrayClass() {
                  return r("il2cpp_array_class_get", "pointer", ["pointer", "uint32"]);
                },
                get classGetArrayElementSize() {
                  return r("il2cpp_class_array_element_size", "int", ["pointer"]);
                },
                get classGetAssemblyName() {
                  return r("il2cpp_class_get_assemblyname", "pointer", ["pointer"]);
                },
                get classGetBaseType() {
                  return r("il2cpp_class_enum_basetype", "pointer", ["pointer"]);
                },
                get classGetDeclaringType() {
                  return r("il2cpp_class_get_declaring_type", "pointer", ["pointer"]);
                },
                get classGetElementClass() {
                  return r("il2cpp_class_get_element_class", "pointer", ["pointer"]);
                },
                get classGetFieldFromName() {
                  return r("il2cpp_class_get_field_from_name", "pointer", ["pointer", "pointer"]);
                },
                get classGetFields() {
                  return r("il2cpp_class_get_fields", "pointer", ["pointer", "pointer"]);
                },
                get classGetFlags() {
                  return r("il2cpp_class_get_flags", "int", ["pointer"]);
                },
                get classGetImage() {
                  return r("il2cpp_class_get_image", "pointer", ["pointer"]);
                },
                get classGetInstanceSize() {
                  return r("il2cpp_class_instance_size", "int32", ["pointer"]);
                },
                get classGetInterfaces() {
                  return r("il2cpp_class_get_interfaces", "pointer", ["pointer", "pointer"]);
                },
                get classGetMethodFromName() {
                  return r("il2cpp_class_get_method_from_name", "pointer", ["pointer", "pointer", "int"]);
                },
                get classGetMethods() {
                  return r("il2cpp_class_get_methods", "pointer", ["pointer", "pointer"]);
                },
                get classGetName() {
                  return r("il2cpp_class_get_name", "pointer", ["pointer"]);
                },
                get classGetNamespace() {
                  return r("il2cpp_class_get_namespace", "pointer", ["pointer"]);
                },
                get classGetNestedClasses() {
                  return r("il2cpp_class_get_nested_types", "pointer", ["pointer", "pointer"]);
                },
                get classGetParent() {
                  return r("il2cpp_class_get_parent", "pointer", ["pointer"]);
                },
                get classGetStaticFieldData() {
                  return r("il2cpp_class_get_static_field_data", "pointer", ["pointer"]);
                },
                get classGetValueTypeSize() {
                  return r("il2cpp_class_value_size", "int32", ["pointer", "pointer"]);
                },
                get classGetType() {
                  return r("il2cpp_class_get_type", "pointer", ["pointer"]);
                },
                get classHasReferences() {
                  return r("il2cpp_class_has_references", "bool", ["pointer"]);
                },
                get classInitialize() {
                  return r("il2cpp_runtime_class_init", "void", ["pointer"]);
                },
                get classIsAbstract() {
                  return r("il2cpp_class_is_abstract", "bool", ["pointer"]);
                },
                get classIsAssignableFrom() {
                  return r("il2cpp_class_is_assignable_from", "bool", ["pointer", "pointer"]);
                },
                get classIsBlittable() {
                  return r("il2cpp_class_is_blittable", "bool", ["pointer"]);
                },
                get classIsEnum() {
                  return r("il2cpp_class_is_enum", "bool", ["pointer"]);
                },
                get classIsGeneric() {
                  return r("il2cpp_class_is_generic", "bool", ["pointer"]);
                },
                get classIsInflated() {
                  return r("il2cpp_class_is_inflated", "bool", ["pointer"]);
                },
                get classIsInterface() {
                  return r("il2cpp_class_is_interface", "bool", ["pointer"]);
                },
                get classIsSubclassOf() {
                  return r("il2cpp_class_is_subclass_of", "bool", ["pointer", "pointer", "bool"]);
                },
                get classIsValueType() {
                  return r("il2cpp_class_is_valuetype", "bool", ["pointer"]);
                },
                get domainGetAssemblyFromName() {
                  return r("il2cpp_domain_assembly_open", "pointer", ["pointer", "pointer"]);
                },
                get domainGet() {
                  return r("il2cpp_domain_get", "pointer", []);
                },
                get domainGetAssemblies() {
                  return r("il2cpp_domain_get_assemblies", "pointer", ["pointer", "pointer"]);
                },
                get fieldGetClass() {
                  return r("il2cpp_field_get_parent", "pointer", ["pointer"]);
                },
                get fieldGetFlags() {
                  return r("il2cpp_field_get_flags", "int", ["pointer"]);
                },
                get fieldGetName() {
                  return r("il2cpp_field_get_name", "pointer", ["pointer"]);
                },
                get fieldGetOffset() {
                  return r("il2cpp_field_get_offset", "int32", ["pointer"]);
                },
                get fieldGetStaticValue() {
                  return r("il2cpp_field_static_get_value", "void", ["pointer", "pointer"]);
                },
                get fieldGetType() {
                  return r("il2cpp_field_get_type", "pointer", ["pointer"]);
                },
                get fieldSetStaticValue() {
                  return r("il2cpp_field_static_set_value", "void", ["pointer", "pointer"]);
                },
                get free() {
                  return r("il2cpp_free", "void", ["pointer"]);
                },
                get gcCollect() {
                  return r("il2cpp_gc_collect", "void", ["int"]);
                },
                get gcCollectALittle() {
                  return r("il2cpp_gc_collect_a_little", "void", []);
                },
                get gcDisable() {
                  return r("il2cpp_gc_disable", "void", []);
                },
                get gcEnable() {
                  return r("il2cpp_gc_enable", "void", []);
                },
                get gcForEachHeap() {
                  return r("il2cpp_gc_foreach_heap", "void", ["pointer", "pointer"]);
                },
                get gcGetHeapSize() {
                  return r("il2cpp_gc_get_heap_size", "int64", []);
                },
                get gcGetMaxTimeSlice() {
                  return r("il2cpp_gc_get_max_time_slice_ns", "int64", []);
                },
                get gcGetUsedSize() {
                  return r("il2cpp_gc_get_used_size", "int64", []);
                },
                get gcHandleGetTarget() {
                  return r("il2cpp_gchandle_get_target", "pointer", ["uint32"]);
                },
                get gcHandleFree() {
                  return r("il2cpp_gchandle_free", "void", ["uint32"]);
                },
                get gcHandleNew() {
                  return r("il2cpp_gchandle_new", "uint32", ["pointer", "bool"]);
                },
                get gcHandleNewWeakRef() {
                  return r("il2cpp_gchandle_new_weakref", "uint32", ["pointer", "bool"]);
                },
                get gcIsDisabled() {
                  return r("il2cpp_gc_is_disabled", "bool", []);
                },
                get gcIsIncremental() {
                  return r("il2cpp_gc_is_incremental", "bool", []);
                },
                get gcSetMaxTimeSlice() {
                  return r("il2cpp_gc_set_max_time_slice_ns", "void", ["int64"]);
                },
                get gcStartIncrementalCollection() {
                  return r("il2cpp_gc_start_incremental_collection", "void", []);
                },
                get gcStartWorld() {
                  return r("il2cpp_start_gc_world", "void", []);
                },
                get gcStopWorld() {
                  return r("il2cpp_stop_gc_world", "void", []);
                },
                get getCorlib() {
                  return r("il2cpp_get_corlib", "pointer", []);
                },
                get imageGetAssembly() {
                  return r("il2cpp_image_get_assembly", "pointer", ["pointer"]);
                },
                get imageGetClass() {
                  return r("il2cpp_image_get_class", "pointer", ["pointer", "uint"]);
                },
                get imageGetClassCount() {
                  return r("il2cpp_image_get_class_count", "uint32", ["pointer"]);
                },
                get imageGetName() {
                  return r("il2cpp_image_get_name", "pointer", ["pointer"]);
                },
                get initialize() {
                  return r("il2cpp_init", "void", ["pointer"]);
                },
                get livenessAllocateStruct() {
                  return r("il2cpp_unity_liveness_allocate_struct", "pointer", ["pointer", "int", "pointer", "pointer", "pointer"]);
                },
                get livenessCalculationBegin() {
                  return r("il2cpp_unity_liveness_calculation_begin", "pointer", ["pointer", "int", "pointer", "pointer", "pointer", "pointer"]);
                },
                get livenessCalculationEnd() {
                  return r("il2cpp_unity_liveness_calculation_end", "void", ["pointer"]);
                },
                get livenessCalculationFromStatics() {
                  return r("il2cpp_unity_liveness_calculation_from_statics", "void", ["pointer"]);
                },
                get livenessFinalize() {
                  return r("il2cpp_unity_liveness_finalize", "void", ["pointer"]);
                },
                get livenessFreeStruct() {
                  return r("il2cpp_unity_liveness_free_struct", "void", ["pointer"]);
                },
                get memorySnapshotCapture() {
                  return r("il2cpp_capture_memory_snapshot", "pointer", []);
                },
                get memorySnapshotFree() {
                  return r("il2cpp_free_captured_memory_snapshot", "void", ["pointer"]);
                },
                get memorySnapshotGetClasses() {
                  return r("il2cpp_memory_snapshot_get_classes", "pointer", ["pointer", "pointer"]);
                },
                get memorySnapshotGetObjects() {
                  return r("il2cpp_memory_snapshot_get_objects", "pointer", ["pointer", "pointer"]);
                },
                get methodGetClass() {
                  return r("il2cpp_method_get_class", "pointer", ["pointer"]);
                },
                get methodGetFlags() {
                  return r("il2cpp_method_get_flags", "uint32", ["pointer", "pointer"]);
                },
                get methodGetName() {
                  return r("il2cpp_method_get_name", "pointer", ["pointer"]);
                },
                get methodGetObject() {
                  return r("il2cpp_method_get_object", "pointer", ["pointer", "pointer"]);
                },
                get methodGetParameterCount() {
                  return r("il2cpp_method_get_param_count", "uint8", ["pointer"]);
                },
                get methodGetParameterName() {
                  return r("il2cpp_method_get_param_name", "pointer", ["pointer", "uint32"]);
                },
                get methodGetParameters() {
                  return r("il2cpp_method_get_parameters", "pointer", ["pointer", "pointer"]);
                },
                get methodGetParameterType() {
                  return r("il2cpp_method_get_param", "pointer", ["pointer", "uint32"]);
                },
                get methodGetReturnType() {
                  return r("il2cpp_method_get_return_type", "pointer", ["pointer"]);
                },
                get methodIsGeneric() {
                  return r("il2cpp_method_is_generic", "bool", ["pointer"]);
                },
                get methodIsInflated() {
                  return r("il2cpp_method_is_inflated", "bool", ["pointer"]);
                },
                get methodIsInstance() {
                  return r("il2cpp_method_is_instance", "bool", ["pointer"]);
                },
                get monitorEnter() {
                  return r("il2cpp_monitor_enter", "void", ["pointer"]);
                },
                get monitorExit() {
                  return r("il2cpp_monitor_exit", "void", ["pointer"]);
                },
                get monitorPulse() {
                  return r("il2cpp_monitor_pulse", "void", ["pointer"]);
                },
                get monitorPulseAll() {
                  return r("il2cpp_monitor_pulse_all", "void", ["pointer"]);
                },
                get monitorTryEnter() {
                  return r("il2cpp_monitor_try_enter", "bool", ["pointer", "uint32"]);
                },
                get monitorTryWait() {
                  return r("il2cpp_monitor_try_wait", "bool", ["pointer", "uint32"]);
                },
                get monitorWait() {
                  return r("il2cpp_monitor_wait", "void", ["pointer"]);
                },
                get objectGetClass() {
                  return r("il2cpp_object_get_class", "pointer", ["pointer"]);
                },
                get objectGetVirtualMethod() {
                  return r("il2cpp_object_get_virtual_method", "pointer", ["pointer", "pointer"]);
                },
                get objectInitialize() {
                  return r("il2cpp_runtime_object_init_exception", "void", ["pointer", "pointer"]);
                },
                get objectNew() {
                  return r("il2cpp_object_new", "pointer", ["pointer"]);
                },
                get objectGetSize() {
                  return r("il2cpp_object_get_size", "uint32", ["pointer"]);
                },
                get objectUnbox() {
                  return r("il2cpp_object_unbox", "pointer", ["pointer"]);
                },
                get resolveInternalCall() {
                  return r("il2cpp_resolve_icall", "pointer", ["pointer"]);
                },
                get stringGetChars() {
                  return r("il2cpp_string_chars", "pointer", ["pointer"]);
                },
                get stringGetLength() {
                  return r("il2cpp_string_length", "int32", ["pointer"]);
                },
                get stringNew() {
                  return r("il2cpp_string_new", "pointer", ["pointer"]);
                },
                get valueTypeBox() {
                  return r("il2cpp_value_box", "pointer", ["pointer", "pointer"]);
                },
                get threadAttach() {
                  return r("il2cpp_thread_attach", "pointer", ["pointer"]);
                },
                get threadDetach() {
                  return r("il2cpp_thread_detach", "void", ["pointer"]);
                },
                get threadGetAttachedThreads() {
                  return r("il2cpp_thread_get_all_attached_threads", "pointer", ["pointer"]);
                },
                get threadGetCurrent() {
                  return r("il2cpp_thread_current", "pointer", []);
                },
                get threadIsVm() {
                  return r("il2cpp_is_vm_thread", "bool", ["pointer"]);
                },
                get typeEquals() {
                  return r("il2cpp_type_equals", "bool", ["pointer", "pointer"]);
                },
                get typeGetClass() {
                  return r("il2cpp_class_from_type", "pointer", ["pointer"]);
                },
                get typeGetName() {
                  return r("il2cpp_type_get_name", "pointer", ["pointer"]);
                },
                get typeGetObject() {
                  return r("il2cpp_type_get_object", "pointer", ["pointer"]);
                },
                get typeGetTypeEnum() {
                  return r("il2cpp_type_get_type", "int", ["pointer"]);
                }
              };
              decorate(Il2Cpp32.exports, lazy);
              getter(Il2Cpp32, "memorySnapshotExports", () => new CModule("#include <stdint.h>\n#include <string.h>\n\ntypedef struct Il2CppManagedMemorySnapshot Il2CppManagedMemorySnapshot;\ntypedef struct Il2CppMetadataType Il2CppMetadataType;\n\nstruct Il2CppManagedMemorySnapshot\n{\n  struct Il2CppManagedHeap\n  {\n    uint32_t section_count;\n    void * sections;\n  } heap;\n  struct Il2CppStacks\n  {\n    uint32_t stack_count;\n    void * stacks;\n  } stacks;\n  struct Il2CppMetadataSnapshot\n  {\n    uint32_t type_count;\n    Il2CppMetadataType * types;\n  } metadata_snapshot;\n  struct Il2CppGCHandles\n  {\n    uint32_t tracked_object_count;\n    void ** pointers_to_objects;\n  } gc_handles;\n  struct Il2CppRuntimeInformation\n  {\n    uint32_t pointer_size;\n    uint32_t object_header_size;\n    uint32_t array_header_size;\n    uint32_t array_bounds_offset_in_header;\n    uint32_t array_size_offset_in_header;\n    uint32_t allocation_granularity;\n  } runtime_information;\n  void * additional_user_information;\n};\n\nstruct Il2CppMetadataType\n{\n  uint32_t flags;\n  void * fields;\n  uint32_t field_count;\n  uint32_t statics_size;\n  uint8_t * statics;\n  uint32_t base_or_element_type_index;\n  char * name;\n  const char * assembly_name;\n  uint64_t type_info_address;\n  uint32_t size;\n};\n\nuintptr_t\nil2cpp_memory_snapshot_get_classes (\n    const Il2CppManagedMemorySnapshot * snapshot, Il2CppMetadataType ** iter)\n{\n  const int zero = 0;\n  const void * null = 0;\n\n  if (iter != NULL && snapshot->metadata_snapshot.type_count > zero)\n  {\n    if (*iter == null)\n    {\n      *iter = snapshot->metadata_snapshot.types;\n      return (uintptr_t) (*iter)->type_info_address;\n    }\n    else\n    {\n      Il2CppMetadataType * metadata_type = *iter + 1;\n\n      if (metadata_type < snapshot->metadata_snapshot.types +\n                              snapshot->metadata_snapshot.type_count)\n      {\n        *iter = metadata_type;\n        return (uintptr_t) (*iter)->type_info_address;\n      }\n    }\n  }\n  return 0;\n}\n\nvoid **\nil2cpp_memory_snapshot_get_objects (\n    const Il2CppManagedMemorySnapshot * snapshot, uint32_t * size)\n{\n  *size = snapshot->gc_handles.tracked_object_count;\n  return snapshot->gc_handles.pointers_to_objects;\n}\n"), lazy);
              function r(exportName, retType, argTypes) {
                const handle = Il2Cpp32.$config.exports?.[exportName]?.() ?? Il2Cpp32.module.findExportByName(exportName) ?? Il2Cpp32.memorySnapshotExports[exportName];
                const target = new NativeFunction(handle ?? NULL, retType, argTypes);
                return target.isNull() ? new Proxy(target, {
                  get(value, name) {
                    const property = value[name];
                    return typeof property === "function" ? property.bind(value) : property;
                  },
                  apply() {
                    if (handle == null) {
                      raise(`couldn't resolve export ${exportName}`);
                    } else if (handle.isNull()) {
                      raise(`export ${exportName} points to NULL IL2CPP library has likely been stripped, obfuscated, or customized`);
                    }
                  }
                }) : target;
              }
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              function is(klass) {
                return (element) => {
                  if (element instanceof Il2Cpp32.Class) {
                    return klass.isAssignableFrom(element);
                  } else {
                    return klass.isAssignableFrom(element.class);
                  }
                };
              }
              Il2Cpp32.is = is;
              function isExactly(klass) {
                return (element) => {
                  if (element instanceof Il2Cpp32.Class) {
                    return element.equals(klass);
                  } else {
                    return element.class.equals(klass);
                  }
                };
              }
              Il2Cpp32.isExactly = isExactly;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              Il2Cpp32.gc = {
                /**
                 * Gets the allocated heap sections managed by IL2CPP.
                 */
                get heapSections() {
                  const ranges = [];
                  Il2Cpp32.exports.gcForEachHeap(new NativeCallback((data, _) => {
                    ranges.push({
                      base: data.readPointer(),
                      size: data.add(Process.pointerSize).readU32()
                    });
                  }, "void", ["pointer", "pointer"]), NULL);
                  return ranges;
                },
                /**
                 * Gets the heap size in bytes.
                 */
                get heapSize() {
                  return Il2Cpp32.exports.gcGetHeapSize();
                },
                /**
                 * Determines whether the garbage collector is enabled.
                 */
                get isEnabled() {
                  return !Il2Cpp32.exports.gcIsDisabled();
                },
                /**
                 * Determines whether the garbage collector is incremental
                 * ([source](https://docs.unity3d.com/Manual/performance-incremental-garbage-collection.html)).
                 */
                get isIncremental() {
                  return !!Il2Cpp32.exports.gcIsIncremental();
                },
                /**
                 * Gets the number of nanoseconds the garbage collector can spend in a
                 * collection step.
                 */
                get maxTimeSlice() {
                  return Il2Cpp32.exports.gcGetMaxTimeSlice();
                },
                /**
                 * Gets the used heap size in bytes.
                 */
                get usedHeapSize() {
                  return Il2Cpp32.exports.gcGetUsedSize();
                },
                /**
                 * Enables or disables the garbage collector.
                 */
                set isEnabled(value) {
                  value ? Il2Cpp32.exports.gcEnable() : Il2Cpp32.exports.gcDisable();
                },
                /**
                 *  Sets the number of nanoseconds the garbage collector can spend in
                 * a collection step.
                 */
                set maxTimeSlice(nanoseconds) {
                  Il2Cpp32.exports.gcSetMaxTimeSlice(nanoseconds);
                },
                /**
                 * Returns the heap allocated objects of the specified class. \
                 * This variant reads GC descriptors.
                 */
                choose(klass) {
                  const matches = [];
                  const callback = (objects, size) => {
                    for (let i = 0; i < size; i++) {
                      matches.push(new Il2Cpp32.Object(objects.add(i * Process.pointerSize).readPointer()));
                    }
                  };
                  const chooseCallback = new NativeCallback(callback, "void", ["pointer", "int", "pointer"]);
                  if (!Il2Cpp32.exports.livenessCalculationBegin.isNull()) {
                    const onWorld = new NativeCallback(() => {
                    }, "void", []);
                    const state = Il2Cpp32.exports.livenessCalculationBegin(klass, 0, chooseCallback, NULL, onWorld, onWorld);
                    Il2Cpp32.exports.livenessCalculationFromStatics(state);
                    Il2Cpp32.exports.livenessCalculationEnd(state);
                  } else {
                    const realloc = (handle, size) => {
                      if (!handle.isNull() && size.compare(0) == 0) {
                        Il2Cpp32.free(handle);
                        return NULL;
                      } else {
                        return Il2Cpp32.alloc(size);
                      }
                    };
                    const reallocCallback = new NativeCallback(realloc, "pointer", ["pointer", "size_t", "pointer"]);
                    this.stopWorld();
                    const state = Il2Cpp32.exports.livenessAllocateStruct(klass, 0, chooseCallback, NULL, reallocCallback);
                    Il2Cpp32.exports.livenessCalculationFromStatics(state);
                    Il2Cpp32.exports.livenessFinalize(state);
                    this.startWorld();
                    Il2Cpp32.exports.livenessFreeStruct(state);
                  }
                  return matches;
                },
                /**
                 * Forces a garbage collection of the specified generation.
                 */
                collect(generation) {
                  Il2Cpp32.exports.gcCollect(generation < 0 ? 0 : generation > 2 ? 2 : generation);
                },
                /**
                 * Forces a garbage collection.
                 */
                collectALittle() {
                  Il2Cpp32.exports.gcCollectALittle();
                },
                /**
                 *  Resumes all the previously stopped threads.
                 */
                startWorld() {
                  return Il2Cpp32.exports.gcStartWorld();
                },
                /**
                 * Performs an incremental garbage collection.
                 */
                startIncrementalCollection() {
                  return Il2Cpp32.exports.gcStartIncrementalCollection();
                },
                /**
                 * Stops all threads which may access the garbage collected heap, other
                 * than the caller.
                 */
                stopWorld() {
                  return Il2Cpp32.exports.gcStopWorld();
                }
              };
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Android22) {
              getter(Android22, "apiLevel", () => {
                const value = getProperty("ro.build.version.sdk");
                return value ? parseInt(value) : null;
              }, lazy);
              function getProperty(name) {
                const handle = Process.findModuleByName("libc.so")?.findExportByName("__system_property_get");
                if (handle) {
                  const __system_property_get = new NativeFunction(handle, "void", ["pointer", "pointer"]);
                  const value = Memory.alloc(92).writePointer(NULL);
                  __system_property_get(Memory.allocUtf8String(name), value);
                  return value.readCString() ?? void 0;
                }
              }
            })(Android || (Android = {}));
            NativeStruct = class {
              handle;
              constructor(handleOrWrapper) {
                if (handleOrWrapper instanceof NativePointer) {
                  this.handle = handleOrWrapper;
                } else {
                  this.handle = handleOrWrapper.handle;
                }
              }
              equals(other) {
                return this.handle.equals(other.handle);
              }
              isNull() {
                return this.handle.isNull();
              }
              asNullable() {
                return this.isNull() ? null : this;
              }
            };
            NativePointer.prototype.offsetOf = function(condition, depth) {
              depth ??= 512;
              for (let i = 0; depth > 0 ? i < depth : i < -depth; i++) {
                if (condition(depth > 0 ? this.add(i) : this.sub(i))) {
                  return i;
                }
              }
              return null;
            };
            (function(UnityVersion22) {
              const pattern = /(6\d{3}|20\d{2}|\d)\.(\d)\.(\d{1,2})(?:[abcfp]|rc){0,2}\d?/;
              function find(string) {
                return string?.match(pattern)?.[0];
              }
              UnityVersion22.find = find;
              function gte(a, b) {
                return compare(a, b) >= 0;
              }
              UnityVersion22.gte = gte;
              function lt(a, b) {
                return compare(a, b) < 0;
              }
              UnityVersion22.lt = lt;
              function compare(a, b) {
                const aMatches = a.match(pattern);
                const bMatches = b.match(pattern);
                for (let i = 1; i <= 3; i++) {
                  const a2 = Number(aMatches?.[i] ?? -1);
                  const b2 = Number(bMatches?.[i] ?? -1);
                  if (a2 > b2)
                    return 1;
                  else if (a2 < b2)
                    return -1;
                }
                return 0;
              }
            })(UnityVersion || (UnityVersion = {}));
            (function(Il2Cpp32) {
              function alloc(size = Process.pointerSize) {
                return Il2Cpp32.exports.alloc(size);
              }
              Il2Cpp32.alloc = alloc;
              function free(pointer) {
                return Il2Cpp32.exports.free(pointer);
              }
              Il2Cpp32.free = free;
              function read(pointer, type) {
                switch (type.enumValue) {
                  case Il2Cpp32.Type.Enum.BOOLEAN:
                    return !!pointer.readS8();
                  case Il2Cpp32.Type.Enum.BYTE:
                    return pointer.readS8();
                  case Il2Cpp32.Type.Enum.UBYTE:
                    return pointer.readU8();
                  case Il2Cpp32.Type.Enum.SHORT:
                    return pointer.readS16();
                  case Il2Cpp32.Type.Enum.USHORT:
                    return pointer.readU16();
                  case Il2Cpp32.Type.Enum.INT:
                    return pointer.readS32();
                  case Il2Cpp32.Type.Enum.UINT:
                    return pointer.readU32();
                  case Il2Cpp32.Type.Enum.CHAR:
                    return pointer.readU16();
                  case Il2Cpp32.Type.Enum.LONG:
                    return pointer.readS64();
                  case Il2Cpp32.Type.Enum.ULONG:
                    return pointer.readU64();
                  case Il2Cpp32.Type.Enum.FLOAT:
                    return pointer.readFloat();
                  case Il2Cpp32.Type.Enum.DOUBLE:
                    return pointer.readDouble();
                  case Il2Cpp32.Type.Enum.NINT:
                  case Il2Cpp32.Type.Enum.NUINT:
                    return pointer.readPointer();
                  case Il2Cpp32.Type.Enum.POINTER:
                    return new Il2Cpp32.Pointer(pointer.readPointer(), type.class.baseType);
                  case Il2Cpp32.Type.Enum.VALUE_TYPE:
                    return new Il2Cpp32.ValueType(pointer, type);
                  case Il2Cpp32.Type.Enum.OBJECT:
                  case Il2Cpp32.Type.Enum.CLASS:
                    return new Il2Cpp32.Object(pointer.readPointer());
                  case Il2Cpp32.Type.Enum.GENERIC_INSTANCE:
                    return type.class.isValueType ? new Il2Cpp32.ValueType(pointer, type) : new Il2Cpp32.Object(pointer.readPointer());
                  case Il2Cpp32.Type.Enum.STRING:
                    return new Il2Cpp32.String(pointer.readPointer());
                  case Il2Cpp32.Type.Enum.ARRAY:
                  case Il2Cpp32.Type.Enum.NARRAY:
                    return new Il2Cpp32.Array(pointer.readPointer());
                }
                raise(`couldn't read the value from ${pointer} using an unhandled or unknown type ${type.name} (${type.enumValue}), please file an issue`);
              }
              Il2Cpp32.read = read;
              function write(pointer, value, type) {
                switch (type.enumValue) {
                  case Il2Cpp32.Type.Enum.BOOLEAN:
                    return pointer.writeS8(+value);
                  case Il2Cpp32.Type.Enum.BYTE:
                    return pointer.writeS8(value);
                  case Il2Cpp32.Type.Enum.UBYTE:
                    return pointer.writeU8(value);
                  case Il2Cpp32.Type.Enum.SHORT:
                    return pointer.writeS16(value);
                  case Il2Cpp32.Type.Enum.USHORT:
                    return pointer.writeU16(value);
                  case Il2Cpp32.Type.Enum.INT:
                    return pointer.writeS32(value);
                  case Il2Cpp32.Type.Enum.UINT:
                    return pointer.writeU32(value);
                  case Il2Cpp32.Type.Enum.CHAR:
                    return pointer.writeU16(value);
                  case Il2Cpp32.Type.Enum.LONG:
                    return pointer.writeS64(value);
                  case Il2Cpp32.Type.Enum.ULONG:
                    return pointer.writeU64(value);
                  case Il2Cpp32.Type.Enum.FLOAT:
                    return pointer.writeFloat(value);
                  case Il2Cpp32.Type.Enum.DOUBLE:
                    return pointer.writeDouble(value);
                  case Il2Cpp32.Type.Enum.NINT:
                  case Il2Cpp32.Type.Enum.NUINT:
                  case Il2Cpp32.Type.Enum.POINTER:
                  case Il2Cpp32.Type.Enum.STRING:
                  case Il2Cpp32.Type.Enum.ARRAY:
                  case Il2Cpp32.Type.Enum.NARRAY:
                    return pointer.writePointer(value);
                  case Il2Cpp32.Type.Enum.VALUE_TYPE:
                    return Memory.copy(pointer, value, type.class.valueTypeSize), pointer;
                  case Il2Cpp32.Type.Enum.OBJECT:
                  case Il2Cpp32.Type.Enum.CLASS:
                  case Il2Cpp32.Type.Enum.GENERIC_INSTANCE:
                    return value instanceof Il2Cpp32.ValueType ? (Memory.copy(pointer, value, type.class.valueTypeSize), pointer) : pointer.writePointer(value);
                }
                raise(`couldn't write value ${value} to ${pointer} using an unhandled or unknown type ${type.name} (${type.enumValue}), please file an issue`);
              }
              Il2Cpp32.write = write;
              function fromFridaValue(value, type) {
                if (globalThis.Array.isArray(value)) {
                  const handle = Memory.alloc(type.class.valueTypeSize);
                  const fields = type.class.fields.filter((_) => !_.isStatic);
                  for (let i = 0; i < fields.length; i++) {
                    const convertedValue = fromFridaValue(value[i], fields[i].type);
                    write(handle.add(fields[i].offset).sub(Il2Cpp32.Object.headerSize), convertedValue, fields[i].type);
                  }
                  return new Il2Cpp32.ValueType(handle, type);
                } else if (value instanceof NativePointer) {
                  if (type.isByReference) {
                    return new Il2Cpp32.Reference(value, type);
                  }
                  switch (type.enumValue) {
                    case Il2Cpp32.Type.Enum.POINTER:
                      return new Il2Cpp32.Pointer(value, type.class.baseType);
                    case Il2Cpp32.Type.Enum.STRING:
                      return new Il2Cpp32.String(value);
                    case Il2Cpp32.Type.Enum.CLASS:
                    case Il2Cpp32.Type.Enum.GENERIC_INSTANCE:
                    case Il2Cpp32.Type.Enum.OBJECT:
                      return new Il2Cpp32.Object(value);
                    case Il2Cpp32.Type.Enum.ARRAY:
                    case Il2Cpp32.Type.Enum.NARRAY:
                      return new Il2Cpp32.Array(value);
                    default:
                      return value;
                  }
                } else if (type.enumValue == Il2Cpp32.Type.Enum.BOOLEAN) {
                  return !!value;
                } else if (type.enumValue == Il2Cpp32.Type.Enum.VALUE_TYPE && type.class.isEnum) {
                  return fromFridaValue([value], type);
                } else {
                  return value;
                }
              }
              Il2Cpp32.fromFridaValue = fromFridaValue;
              function toFridaValue(value) {
                if (typeof value == "boolean") {
                  return +value;
                } else if (value instanceof Il2Cpp32.ValueType) {
                  if (value.type.class.isEnum) {
                    return value.field("value__").value;
                  } else {
                    const _ = value.type.class.fields.filter((_2) => !_2.isStatic).map((_2) => toFridaValue(_2.bind(value).value));
                    return _.length == 0 ? [0] : _;
                  }
                } else {
                  return value;
                }
              }
              Il2Cpp32.toFridaValue = toFridaValue;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              getter(Il2Cpp32, "module", () => {
                return tryModule() ?? raise("Could not find IL2CPP module");
              });
              async function initialize(blocking = false) {
                const module2 = tryModule() ?? await new Promise((resolve) => {
                  const [moduleName, fallbackModuleName] = getExpectedModuleNames();
                  const timeout = setTimeout(() => {
                    warn(`after 10 seconds, IL2CPP module '${moduleName}' has not been loaded yet, is the app running?`);
                  }, 1e4);
                  const moduleObserver = Process.attachModuleObserver({
                    onAdded(module22) {
                      if (module22.name == moduleName || fallbackModuleName && module22.name == fallbackModuleName) {
                        clearTimeout(timeout);
                        setImmediate(() => {
                          resolve(module22);
                          moduleObserver.detach();
                        });
                      }
                    }
                  });
                });
                Reflect.defineProperty(Il2Cpp32, "module", { value: module2 });
                if (Il2Cpp32.exports.getCorlib().isNull()) {
                  return await new Promise((resolve) => {
                    const timeout = setTimeout(() => {
                      if (!Il2Cpp32.exports.getCorlib().isNull()) {
                        warn(`resuming execution despite IL2CPP initialization not being captured in time, please open an issue as this is suboptimal`);
                        interceptor.detach();
                        resolve(false);
                      }
                    }, 1e3);
                    const interceptor = Interceptor.attach(Il2Cpp32.exports.initialize, {
                      onEnter() {
                        clearTimeout(timeout);
                      },
                      onLeave() {
                        interceptor.detach();
                        blocking ? resolve(true) : setImmediate(() => resolve(false));
                      }
                    });
                  });
                }
                return false;
              }
              Il2Cpp32.initialize = initialize;
              function tryModule() {
                const [moduleName, fallback] = getExpectedModuleNames();
                return Process.findModuleByName(moduleName) ?? Process.findModuleByName(fallback ?? moduleName) ?? (Process.platform == "darwin" ? Process.findModuleByAddress(DebugSymbol.fromName("il2cpp_init").address) : void 0) ?? void 0;
              }
              function getExpectedModuleNames() {
                if (Il2Cpp32.$config.moduleName) {
                  return [Il2Cpp32.$config.moduleName];
                }
                switch (Process.platform) {
                  case "linux":
                    return [Android.apiLevel ? "libil2cpp.so" : "GameAssembly.so"];
                  case "windows":
                    return ["GameAssembly.dll"];
                  case "darwin":
                    return ["UnityFramework", "GameAssembly.dylib"];
                }
                raise(`${Process.platform} is not supported yet`);
              }
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              function nullable(valueOrNull, klass) {
                const actualClass = typeof valueOrNull == "boolean" ? Il2Cpp32.corlib.class("System.Boolean") : typeof valueOrNull == "number" ? klass ?? Il2Cpp32.corlib.class("System.Int32") : valueOrNull instanceof Int64 ? Il2Cpp32.corlib.class("System.Int64") : valueOrNull instanceof UInt64 ? Il2Cpp32.corlib.class("System.UInt64") : valueOrNull instanceof NativePointer ? klass ?? Il2Cpp32.corlib.class("System.IntPtr") : valueOrNull instanceof Il2Cpp32.ValueType ? valueOrNull.type.class : klass ?? raise(`A class must be specified when constructing a nullable for value '${valueOrNull}'`);
                if (actualClass.isValueType == false) {
                  raise(`Cannot create nullable value type out of a reference type '${actualClass.type.name}'`);
                }
                const inflatedClass = Il2Cpp32.corlib.class("System.Nullable`1").inflate(actualClass);
                const struct = new Il2Cpp32.ValueType(Memory.alloc(inflatedClass.valueTypeSize), inflatedClass.type);
                (struct.tryField("hasValue") ?? struct.field("has_value")).value = valueOrNull != null;
                if (valueOrNull != null) {
                  struct.field("value").value = valueOrNull;
                }
                return struct;
              }
              Il2Cpp32.nullable = nullable;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              async function perform(block, flag = "bind") {
                let attachedThread = null;
                try {
                  const isInMainThread = await Il2Cpp32.initialize(flag == "main");
                  if (flag == "main" && !isInMainThread) {
                    return perform(() => Il2Cpp32.mainThread.schedule(block), "free");
                  }
                  if (Il2Cpp32.currentThread == null) {
                    attachedThread = Il2Cpp32.domain.attach();
                  }
                  if (flag == "bind" && attachedThread != null) {
                    Script.bindWeak(globalThis, () => attachedThread?.detach());
                  }
                  const result = block();
                  return result instanceof Promise ? await result : result;
                } catch (error) {
                  Script.nextTick((_) => {
                    throw _;
                  }, error);
                  return Promise.reject(error);
                } finally {
                  if (flag == "free" && attachedThread != null) {
                    attachedThread.detach();
                  }
                }
              }
              Il2Cpp32.perform = perform;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              class Tracer {
                /** @internal */
                #state = {
                  depth: 0,
                  buffer: [],
                  history: /* @__PURE__ */ new Set(),
                  flush: () => {
                    if (this.#state.depth == 0) {
                      const message = `
${this.#state.buffer.join("\n")}
`;
                      if (this.#verbose) {
                        inform(message);
                      } else {
                        const hash = Checksum.compute("md5", message);
                        if (!this.#state.history.has(hash)) {
                          this.#state.history.add(hash);
                          inform(message);
                        }
                      }
                      this.#state.buffer.length = 0;
                    }
                  }
                };
                /** @internal */
                #threadId = Il2Cpp32.mainThread.id;
                /** @internal */
                #verbose = false;
                /** @internal */
                #applier;
                /** @internal */
                #targets = [];
                /** @internal */
                #domain;
                /** @internal */
                #assemblies;
                /** @internal */
                #classes;
                /** @internal */
                #methods;
                /** @internal */
                #assemblyFilter;
                /** @internal */
                #classFilter;
                /** @internal */
                #methodFilter;
                /** @internal */
                #parameterFilter;
                constructor(applier) {
                  this.#applier = applier;
                }
                /** */
                thread(thread) {
                  this.#threadId = thread.id;
                  return this;
                }
                /** Determines whether print duplicate logs. */
                verbose(value) {
                  this.#verbose = value;
                  return this;
                }
                /** Sets the application domain as the place where to find the target methods. */
                domain() {
                  this.#domain = Il2Cpp32.domain;
                  return this;
                }
                /** Sets the passed `assemblies` as the place where to find the target methods. */
                assemblies(...assemblies) {
                  this.#assemblies = assemblies;
                  return this;
                }
                /** Sets the passed `classes` as the place where to find the target methods. */
                classes(...classes) {
                  this.#classes = classes;
                  return this;
                }
                /** Sets the passed `methods` as the target methods. */
                methods(...methods) {
                  this.#methods = methods;
                  return this;
                }
                /** Filters the assemblies where to find the target methods. */
                filterAssemblies(filter) {
                  this.#assemblyFilter = filter;
                  return this;
                }
                /** Filters the classes where to find the target methods. */
                filterClasses(filter) {
                  this.#classFilter = filter;
                  return this;
                }
                /** Filters the target methods. */
                filterMethods(filter) {
                  this.#methodFilter = filter;
                  return this;
                }
                /** Filters the target methods. */
                filterParameters(filter) {
                  this.#parameterFilter = filter;
                  return this;
                }
                /** Commits the current changes by finding the target methods. */
                and() {
                  const filterMethod = (method) => {
                    if (this.#parameterFilter == void 0) {
                      this.#targets.push(method);
                      return;
                    }
                    for (const parameter of method.parameters) {
                      if (this.#parameterFilter(parameter)) {
                        this.#targets.push(method);
                        break;
                      }
                    }
                  };
                  const filterMethods = (values) => {
                    for (const method of values) {
                      filterMethod(method);
                    }
                  };
                  const filterClass = (klass) => {
                    if (this.#methodFilter == void 0) {
                      filterMethods(klass.methods);
                      return;
                    }
                    for (const method of klass.methods) {
                      if (this.#methodFilter(method)) {
                        filterMethod(method);
                      }
                    }
                  };
                  const filterClasses = (values) => {
                    for (const klass of values) {
                      filterClass(klass);
                    }
                  };
                  const filterAssembly = (assembly) => {
                    if (this.#classFilter == void 0) {
                      filterClasses(assembly.image.classes);
                      return;
                    }
                    for (const klass of assembly.image.classes) {
                      if (this.#classFilter(klass)) {
                        filterClass(klass);
                      }
                    }
                  };
                  const filterAssemblies = (assemblies) => {
                    for (const assembly of assemblies) {
                      filterAssembly(assembly);
                    }
                  };
                  const filterDomain = (domain) => {
                    if (this.#assemblyFilter == void 0) {
                      filterAssemblies(domain.assemblies);
                      return;
                    }
                    for (const assembly of domain.assemblies) {
                      if (this.#assemblyFilter(assembly)) {
                        filterAssembly(assembly);
                      }
                    }
                  };
                  this.#methods ? filterMethods(this.#methods) : this.#classes ? filterClasses(this.#classes) : this.#assemblies ? filterAssemblies(this.#assemblies) : this.#domain ? filterDomain(this.#domain) : void 0;
                  this.#assemblies = void 0;
                  this.#classes = void 0;
                  this.#methods = void 0;
                  this.#assemblyFilter = void 0;
                  this.#classFilter = void 0;
                  this.#methodFilter = void 0;
                  this.#parameterFilter = void 0;
                  return this;
                }
                /** Starts tracing. */
                attach() {
                  for (const target of this.#targets) {
                    if (!target.virtualAddress.isNull()) {
                      try {
                        this.#applier(target, this.#state, this.#threadId);
                      } catch (e) {
                        switch (e.message) {
                          case /unable to intercept function at \w+; please file a bug/.exec(e.message)?.input:
                          case "already replaced this function":
                            break;
                          default:
                            throw e;
                        }
                      }
                    }
                  }
                }
              }
              Il2Cpp32.Tracer = Tracer;
              function trace(parameters = false) {
                const applier = () => (method, state, threadId) => {
                  const paddedVirtualAddress = method.relativeVirtualAddress.toString(16).padStart(8, "0");
                  Interceptor.attach(method.virtualAddress, {
                    onEnter() {
                      if (this.threadId == threadId) {
                        state.buffer.push(`\x1B[2m0x${paddedVirtualAddress}\x1B[0m ${`\u2502 `.repeat(state.depth++)}\u250C\u2500\x1B[35m${method.class.type.name}::\x1B[1m${method.name}\x1B[0m\x1B[0m`);
                      }
                    },
                    onLeave() {
                      if (this.threadId == threadId) {
                        state.buffer.push(`\x1B[2m0x${paddedVirtualAddress}\x1B[0m ${`\u2502 `.repeat(--state.depth)}\u2514\u2500\x1B[33m${method.class.type.name}::\x1B[1m${method.name}\x1B[0m\x1B[0m`);
                        state.flush();
                      }
                    }
                  });
                };
                const applierWithParameters = () => (method, state, threadId) => {
                  const paddedVirtualAddress = method.relativeVirtualAddress.toString(16).padStart(8, "0");
                  const parameterStartIndex = +method.nativeSignatureHasInstanceSlot;
                  const callback = function(...args) {
                    if (this.threadId == threadId) {
                      const thisParameter = method.isStatic ? void 0 : new Il2Cpp32.Parameter("this", -1, method.class.type);
                      const parameters2 = thisParameter ? [thisParameter].concat(method.parameters) : method.parameters;
                      state.buffer.push(`\x1B[2m0x${paddedVirtualAddress}\x1B[0m ${`\u2502 `.repeat(state.depth++)}\u250C\u2500\x1B[35m${method.class.type.name}::\x1B[1m${method.name}\x1B[0m\x1B[0m(${parameters2.map((e) => `\x1B[32m${e.name}\x1B[0m = \x1B[31m${Il2Cpp32.fromFridaValue(args[e.position + parameterStartIndex], e.type)}\x1B[0m`).join(", ")})`);
                    }
                    const returnValue = method.nativeFunction(...args);
                    if (this.threadId == threadId) {
                      state.buffer.push(`\x1B[2m0x${paddedVirtualAddress}\x1B[0m ${`\u2502 `.repeat(--state.depth)}\u2514\u2500\x1B[33m${method.class.type.name}::\x1B[1m${method.name}\x1B[0m\x1B[0m${returnValue == void 0 ? "" : ` = \x1B[36m${Il2Cpp32.fromFridaValue(returnValue, method.returnType)}`}\x1B[0m`);
                      state.flush();
                    }
                    return returnValue;
                  };
                  method.revert();
                  const nativeCallback = new NativeCallback(callback, method.returnType.fridaAlias, method.fridaSignature);
                  Interceptor.replace(method.virtualAddress, nativeCallback);
                };
                return new Il2Cpp32.Tracer(parameters ? applierWithParameters() : applier());
              }
              Il2Cpp32.trace = trace;
              function backtrace(mode) {
                const methods = Il2Cpp32.domain.assemblies.flatMap((_) => _.image.classes.flatMap((_2) => _2.methods.filter((_3) => !_3.virtualAddress.isNull()))).sort((_, __) => _.virtualAddress.compare(__.virtualAddress));
                const searchInsert = (target) => {
                  let left = 0;
                  let right = methods.length - 1;
                  while (left <= right) {
                    const pivot = Math.floor((left + right) / 2);
                    const comparison = methods[pivot].virtualAddress.compare(target);
                    if (comparison == 0) {
                      return methods[pivot];
                    } else if (comparison > 0) {
                      right = pivot - 1;
                    } else {
                      left = pivot + 1;
                    }
                  }
                  return methods[right];
                };
                const applier = () => (method, state, threadId) => {
                  Interceptor.attach(method.virtualAddress, function() {
                    if (this.threadId == threadId) {
                      const handles = globalThis.Thread.backtrace(this.context, mode);
                      handles.unshift(method.virtualAddress);
                      for (const handle of handles) {
                        if (handle.compare(Il2Cpp32.module.base) > 0 && handle.compare(Il2Cpp32.module.base.add(Il2Cpp32.module.size)) < 0) {
                          const method2 = searchInsert(handle);
                          if (method2) {
                            const offset = handle.sub(method2.virtualAddress);
                            if (offset.compare(4095) < 0) {
                              state.buffer.push(`\x1B[2m0x${method2.relativeVirtualAddress.toString(16).padStart(8, "0")}\x1B[0m\x1B[2m+0x${offset.toString(16).padStart(3, `0`)}\x1B[0m ${method2.class.type.name}::\x1B[1m${method2.name}\x1B[0m`);
                            }
                          }
                        }
                      }
                      state.flush();
                    }
                  });
                };
                return new Il2Cpp32.Tracer(applier());
              }
              Il2Cpp32.backtrace = backtrace;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              class Array2 extends NativeStruct {
                /** Gets the Il2CppArray struct size, possibly equal to `Process.pointerSize * 4`. */
                static get headerSize() {
                  return Il2Cpp32.corlib.class("System.Array").instanceSize;
                }
                /** @internal Gets a pointer to the first element of the current array. */
                get elements() {
                  const array2 = Il2Cpp32.string("vfsfitvnm").object.method("ToCharArray", 0).invoke();
                  const offset = Memory.scanSync(array2.handle, 255, "76 00 66 00 73 00 66 00 69 00 74 00 76 00 6e 00 6d 00")[0]?.address?.sub(array2.handle) ?? raise("couldn't find the elements offset in the native array struct");
                  getter(Il2Cpp32.Array.prototype, "elements", function() {
                    return new Il2Cpp32.Pointer(this.handle.add(offset), this.elementType);
                  }, lazy);
                  return this.elements;
                }
                /** Gets the size of the object encompassed by the current array. */
                get elementSize() {
                  return this.elementType.class.arrayElementSize;
                }
                /** Gets the type of the object encompassed by the current array. */
                get elementType() {
                  return this.object.class.type.class.baseType;
                }
                /** Gets the total number of elements in all the dimensions of the current array. */
                get length() {
                  return Il2Cpp32.exports.arrayGetLength(this);
                }
                /** Gets the encompassing object of the current array. */
                get object() {
                  return new Il2Cpp32.Object(this);
                }
                /** Gets the element at the specified index of the current array. */
                get(index) {
                  if (index < 0 || index >= this.length) {
                    raise(`cannot get element at index ${index} as the array length is ${this.length}`);
                  }
                  return this.elements.get(index);
                }
                /** Sets the element at the specified index of the current array. */
                set(index, value) {
                  if (index < 0 || index >= this.length) {
                    raise(`cannot set element at index ${index} as the array length is ${this.length}`);
                  }
                  this.elements.set(index, value);
                }
                /** */
                toString() {
                  return this.isNull() ? "null" : `[${this.elements.read(this.length, 0)}]`;
                }
                /** Iterable. */
                *[Symbol.iterator]() {
                  for (let i = 0; i < this.length; i++) {
                    yield this.elements.get(i);
                  }
                }
              }
              __decorate([
                lazy
              ], Array2.prototype, "elementSize", null);
              __decorate([
                lazy
              ], Array2.prototype, "elementType", null);
              __decorate([
                lazy
              ], Array2.prototype, "length", null);
              __decorate([
                lazy
              ], Array2.prototype, "object", null);
              __decorate([
                lazy
              ], Array2, "headerSize", null);
              Il2Cpp32.Array = Array2;
              function array(klass, lengthOrElements) {
                const length = typeof lengthOrElements == "number" ? lengthOrElements : lengthOrElements.length;
                const array2 = new Il2Cpp32.Array(Il2Cpp32.exports.arrayNew(klass, length));
                if (globalThis.Array.isArray(lengthOrElements)) {
                  array2.elements.write(lengthOrElements);
                }
                return array2;
              }
              Il2Cpp32.array = array;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              let Assembly = class Assembly extends NativeStruct {
                /** Gets the image of this assembly. */
                get image() {
                  if (Il2Cpp32.exports.assemblyGetImage.isNull()) {
                    const runtimeModule = this.object.tryMethod("GetType", 1)?.invoke(Il2Cpp32.string("<Module>"))?.asNullable()?.tryMethod("get_Module")?.invoke() ?? this.object.tryMethod("GetModules", 1)?.invoke(false)?.get(0) ?? raise(`couldn't find the runtime module object of assembly ${this.name}`);
                    return new Il2Cpp32.Image(runtimeModule.field("_impl").value);
                  }
                  return new Il2Cpp32.Image(Il2Cpp32.exports.assemblyGetImage(this));
                }
                /** Gets the name of this assembly. */
                get name() {
                  return this.image.name.replace(".dll", "");
                }
                /** Gets the encompassing object of the current assembly. */
                get object() {
                  for (const _ of Il2Cpp32.domain.object.method("GetAssemblies", 1).invoke(false)) {
                    if (_.field("_mono_assembly").value.equals(this)) {
                      return _;
                    }
                  }
                  raise("couldn't find the object of the native assembly struct");
                }
              };
              __decorate([
                lazy
              ], Assembly.prototype, "name", null);
              __decorate([
                lazy
              ], Assembly.prototype, "object", null);
              Assembly = __decorate([
                recycle
              ], Assembly);
              Il2Cpp32.Assembly = Assembly;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              let Class = class Class extends NativeStruct {
                /** Gets the actual size of the instance of the current class. */
                get actualInstanceSize() {
                  const SystemString = Il2Cpp32.corlib.class("System.String");
                  const offset = SystemString.handle.offsetOf((_) => _.readInt() == SystemString.instanceSize - 2) ?? raise("couldn't find the actual instance size offset in the native class struct");
                  getter(Il2Cpp32.Class.prototype, "actualInstanceSize", function() {
                    return this.handle.add(offset).readS32();
                  }, lazy);
                  return this.actualInstanceSize;
                }
                /** Gets the array class which encompass the current class. */
                get arrayClass() {
                  return new Il2Cpp32.Class(Il2Cpp32.exports.classGetArrayClass(this, 1));
                }
                /** Gets the size of the object encompassed by the current array class. */
                get arrayElementSize() {
                  return Il2Cpp32.exports.classGetArrayElementSize(this);
                }
                /** Gets the name of the assembly in which the current class is defined. */
                get assemblyName() {
                  return Il2Cpp32.exports.classGetAssemblyName(this).readUtf8String().replace(".dll", "");
                }
                /** Gets the class that declares the current nested class. */
                get declaringClass() {
                  return new Il2Cpp32.Class(Il2Cpp32.exports.classGetDeclaringType(this)).asNullable();
                }
                /** Gets the encompassed type of this array, reference, pointer or enum type. */
                get baseType() {
                  return new Il2Cpp32.Type(Il2Cpp32.exports.classGetBaseType(this)).asNullable();
                }
                /** Gets the class of the object encompassed or referred to by the current array, pointer or reference class. */
                get elementClass() {
                  return new Il2Cpp32.Class(Il2Cpp32.exports.classGetElementClass(this)).asNullable();
                }
                /** Gets the fields of the current class. */
                get fields() {
                  return readNativeIterator((_) => Il2Cpp32.exports.classGetFields(this, _)).map((_) => new Il2Cpp32.Field(_));
                }
                /** Gets the flags of the current class. */
                get flags() {
                  return Il2Cpp32.exports.classGetFlags(this);
                }
                /** Gets the full name (namespace + name) of the current class. */
                get fullName() {
                  return this.namespace ? `${this.namespace}.${this.name}` : this.name;
                }
                /** Gets the generic class of the current class if the current class is inflated. */
                get genericClass() {
                  const klass = this.image.tryClass(this.fullName)?.asNullable();
                  return klass?.equals(this) ? null : klass ?? null;
                }
                /** Gets the generics parameters of this generic class. */
                get generics() {
                  if (!this.isGeneric && !this.isInflated) {
                    return [];
                  }
                  const types = this.type.object.method("GetGenericArguments").invoke();
                  return globalThis.Array.from(types).map((_) => new Il2Cpp32.Class(Il2Cpp32.exports.classFromObject(_)));
                }
                /** Determines whether the GC has tracking references to the current class instances. */
                get hasReferences() {
                  return !!Il2Cpp32.exports.classHasReferences(this);
                }
                /** Determines whether ther current class has a valid static constructor. */
                get hasStaticConstructor() {
                  const staticConstructor = this.tryMethod(".cctor");
                  return staticConstructor != null && !staticConstructor.virtualAddress.isNull();
                }
                /** Gets the image in which the current class is defined. */
                get image() {
                  return new Il2Cpp32.Image(Il2Cpp32.exports.classGetImage(this));
                }
                /** Gets the size of the instance of the current class. */
                get instanceSize() {
                  return Il2Cpp32.exports.classGetInstanceSize(this);
                }
                /** Determines whether the current class is abstract. */
                get isAbstract() {
                  return !!Il2Cpp32.exports.classIsAbstract(this);
                }
                /** Determines whether the current class is blittable. */
                get isBlittable() {
                  return !!Il2Cpp32.exports.classIsBlittable(this);
                }
                /** Determines whether the current class is an enumeration. */
                get isEnum() {
                  return !!Il2Cpp32.exports.classIsEnum(this);
                }
                /** Determines whether the current class is a generic one. */
                get isGeneric() {
                  return !!Il2Cpp32.exports.classIsGeneric(this);
                }
                /** Determines whether the current class is inflated. */
                get isInflated() {
                  return !!Il2Cpp32.exports.classIsInflated(this);
                }
                /** Determines whether the current class is an interface. */
                get isInterface() {
                  return !!Il2Cpp32.exports.classIsInterface(this);
                }
                /** Determines whether the current class is a struct. */
                get isStruct() {
                  return this.isValueType && !this.isEnum;
                }
                /** Determines whether the current class is a value type. */
                get isValueType() {
                  return !!Il2Cpp32.exports.classIsValueType(this);
                }
                /** Gets the interfaces implemented or inherited by the current class. */
                get interfaces() {
                  return readNativeIterator((_) => Il2Cpp32.exports.classGetInterfaces(this, _)).map((_) => new Il2Cpp32.Class(_));
                }
                /** Gets the methods implemented by the current class. */
                get methods() {
                  return readNativeIterator((_) => Il2Cpp32.exports.classGetMethods(this, _)).map((_) => new Il2Cpp32.Method(_));
                }
                /** Gets the name of the current class. */
                get name() {
                  return Il2Cpp32.exports.classGetName(this).readUtf8String();
                }
                /** Gets the namespace of the current class. */
                get namespace() {
                  return Il2Cpp32.exports.classGetNamespace(this).readUtf8String() || void 0;
                }
                /** Gets the classes nested inside the current class. */
                get nestedClasses() {
                  return readNativeIterator((_) => Il2Cpp32.exports.classGetNestedClasses(this, _)).map((_) => new Il2Cpp32.Class(_));
                }
                /** Gets the class from which the current class directly inherits. */
                get parent() {
                  return new Il2Cpp32.Class(Il2Cpp32.exports.classGetParent(this)).asNullable();
                }
                /** Gets the pointer class of the current class. */
                get pointerClass() {
                  return new Il2Cpp32.Class(Il2Cpp32.exports.classFromObject(this.type.object.method("MakePointerType").invoke()));
                }
                /** Gets the rank (number of dimensions) of the current array class. */
                get rank() {
                  let rank = 0;
                  const name = this.name;
                  for (let i = this.name.length - 1; i > 0; i--) {
                    const c = name[i];
                    if (c == "]")
                      rank++;
                    else if (c == "[" || rank == 0)
                      break;
                    else if (c == ",")
                      rank++;
                    else
                      break;
                  }
                  return rank;
                }
                /** Gets a pointer to the static fields of the current class. */
                get staticFieldsData() {
                  return Il2Cpp32.exports.classGetStaticFieldData(this);
                }
                /** Gets the size of the instance - as a value type - of the current class. */
                get valueTypeSize() {
                  return Il2Cpp32.exports.classGetValueTypeSize(this, NULL);
                }
                /** Gets the type of the current class. */
                get type() {
                  return new Il2Cpp32.Type(Il2Cpp32.exports.classGetType(this));
                }
                /** Allocates a new object of the current class. */
                alloc() {
                  return new Il2Cpp32.Object(Il2Cpp32.exports.objectNew(this));
                }
                /** Gets the field identified by the given name. */
                field(name) {
                  return this.tryField(name) ?? raise(`couldn't find field ${name} in class ${this.type.name}`);
                }
                /** Gets the hierarchy of the current class. */
                *hierarchy(options) {
                  let klass = options?.includeCurrent ?? true ? this : this.parent;
                  while (klass) {
                    yield klass;
                    klass = klass.parent;
                  }
                }
                /** Builds a generic instance of the current generic class. */
                inflate(...classes) {
                  if (!this.isGeneric) {
                    raise(`cannot inflate class ${this.type.name} as it has no generic parameters`);
                  }
                  if (this.generics.length != classes.length) {
                    raise(`cannot inflate class ${this.type.name} as it needs ${this.generics.length} generic parameter(s), not ${classes.length}`);
                  }
                  const types = classes.map((_) => _.type.object);
                  const typeArray = Il2Cpp32.array(Il2Cpp32.corlib.class("System.Type"), types);
                  const inflatedType = this.type.object.method("MakeGenericType", 1).invoke(typeArray);
                  return new Il2Cpp32.Class(Il2Cpp32.exports.classFromObject(inflatedType));
                }
                /** Calls the static constructor of the current class. */
                initialize() {
                  Il2Cpp32.exports.classInitialize(this);
                  return this;
                }
                /** Determines whether an instance of `other` class can be assigned to a variable of the current type. */
                isAssignableFrom(other) {
                  return !!Il2Cpp32.exports.classIsAssignableFrom(this, other);
                }
                /** Determines whether the current class derives from `other` class. */
                isSubclassOf(other, checkInterfaces) {
                  return !!Il2Cpp32.exports.classIsSubclassOf(this, other, +checkInterfaces);
                }
                /** Gets the method identified by the given name and parameter count. */
                method(name, parameterCount = -1) {
                  return this.tryMethod(name, parameterCount) ?? raise(`couldn't find method ${name} in class ${this.type.name}`);
                }
                /** Gets the nested class with the given name. */
                nested(name) {
                  return this.tryNested(name) ?? raise(`couldn't find nested class ${name} in class ${this.type.name}`);
                }
                /** Allocates a new object of the current class and calls its default constructor. */
                new() {
                  const object = this.alloc();
                  const exceptionArray = Memory.alloc(Process.pointerSize);
                  Il2Cpp32.exports.objectInitialize(object, exceptionArray);
                  const exception = exceptionArray.readPointer();
                  if (!exception.isNull()) {
                    raise(new Il2Cpp32.Object(exception).toString());
                  }
                  return object;
                }
                /** Gets the field with the given name. */
                tryField(name) {
                  return new Il2Cpp32.Field(Il2Cpp32.exports.classGetFieldFromName(this, Memory.allocUtf8String(name))).asNullable();
                }
                /** Gets the method with the given name and parameter count. */
                tryMethod(name, parameterCount = -1) {
                  return new Il2Cpp32.Method(Il2Cpp32.exports.classGetMethodFromName(this, Memory.allocUtf8String(name), parameterCount)).asNullable();
                }
                /** Gets the nested class with the given name. */
                tryNested(name) {
                  return this.nestedClasses.find((_) => _.name == name);
                }
                /** */
                toString() {
                  const inherited = [this.parent].concat(this.interfaces);
                  return `// ${this.assemblyName}
${this.isEnum ? `enum` : this.isStruct ? `struct` : this.isInterface ? `interface` : `class`} ${this.type.name}${inherited ? ` : ${inherited.map((_) => _?.type.name).join(`, `)}` : ``}
{
    ${this.fields.join(`
    `)}
    ${this.methods.join(`
    `)}
}`;
                }
                /** Executes a callback for every defined class. */
                static enumerate(block) {
                  const callback = new NativeCallback((_) => block(new Il2Cpp32.Class(_)), "void", ["pointer", "pointer"]);
                  return Il2Cpp32.exports.classForEach(callback, NULL);
                }
              };
              __decorate([
                lazy
              ], Class.prototype, "arrayClass", null);
              __decorate([
                lazy
              ], Class.prototype, "arrayElementSize", null);
              __decorate([
                lazy
              ], Class.prototype, "assemblyName", null);
              __decorate([
                lazy
              ], Class.prototype, "declaringClass", null);
              __decorate([
                lazy
              ], Class.prototype, "baseType", null);
              __decorate([
                lazy
              ], Class.prototype, "elementClass", null);
              __decorate([
                lazy
              ], Class.prototype, "fields", null);
              __decorate([
                lazy
              ], Class.prototype, "flags", null);
              __decorate([
                lazy
              ], Class.prototype, "fullName", null);
              __decorate([
                lazy
              ], Class.prototype, "generics", null);
              __decorate([
                lazy
              ], Class.prototype, "hasReferences", null);
              __decorate([
                lazy
              ], Class.prototype, "hasStaticConstructor", null);
              __decorate([
                lazy
              ], Class.prototype, "image", null);
              __decorate([
                lazy
              ], Class.prototype, "instanceSize", null);
              __decorate([
                lazy
              ], Class.prototype, "isAbstract", null);
              __decorate([
                lazy
              ], Class.prototype, "isBlittable", null);
              __decorate([
                lazy
              ], Class.prototype, "isEnum", null);
              __decorate([
                lazy
              ], Class.prototype, "isGeneric", null);
              __decorate([
                lazy
              ], Class.prototype, "isInflated", null);
              __decorate([
                lazy
              ], Class.prototype, "isInterface", null);
              __decorate([
                lazy
              ], Class.prototype, "isValueType", null);
              __decorate([
                lazy
              ], Class.prototype, "interfaces", null);
              __decorate([
                lazy
              ], Class.prototype, "methods", null);
              __decorate([
                lazy
              ], Class.prototype, "name", null);
              __decorate([
                lazy
              ], Class.prototype, "namespace", null);
              __decorate([
                lazy
              ], Class.prototype, "nestedClasses", null);
              __decorate([
                lazy
              ], Class.prototype, "parent", null);
              __decorate([
                lazy
              ], Class.prototype, "pointerClass", null);
              __decorate([
                lazy
              ], Class.prototype, "rank", null);
              __decorate([
                lazy
              ], Class.prototype, "staticFieldsData", null);
              __decorate([
                lazy
              ], Class.prototype, "valueTypeSize", null);
              __decorate([
                lazy
              ], Class.prototype, "type", null);
              Class = __decorate([
                recycle
              ], Class);
              Il2Cpp32.Class = Class;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              function delegate(klass, block) {
                const SystemDelegate = Il2Cpp32.corlib.class("System.Delegate");
                const SystemMulticastDelegate = Il2Cpp32.corlib.class("System.MulticastDelegate");
                if (!SystemDelegate.isAssignableFrom(klass)) {
                  raise(`cannot create a delegate for ${klass.type.name} as it's a non-delegate class`);
                }
                if (klass.equals(SystemDelegate) || klass.equals(SystemMulticastDelegate)) {
                  raise(`cannot create a delegate for neither ${SystemDelegate.type.name} nor ${SystemMulticastDelegate.type.name}, use a subclass instead`);
                }
                const delegate2 = klass.alloc();
                const key = delegate2.handle.toString();
                const Invoke = delegate2.tryMethod("Invoke") ?? raise(`cannot create a delegate for ${klass.type.name}, there is no Invoke method`);
                delegate2.method(".ctor").invoke(delegate2, Invoke.handle);
                const callback = Invoke.wrap(block);
                delegate2.field("method_ptr").value = callback;
                delegate2.field("invoke_impl").value = callback;
                Il2Cpp32._callbacksToKeepAlive[key] = callback;
                return delegate2;
              }
              Il2Cpp32.delegate = delegate;
              Il2Cpp32._callbacksToKeepAlive = {};
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              let Domain = class Domain extends NativeStruct {
                /** Gets the assemblies that have been loaded into the execution context of the application domain. */
                get assemblies() {
                  let handles = readNativeList((_) => Il2Cpp32.exports.domainGetAssemblies(this, _));
                  if (handles.length == 0) {
                    const assemblyObjects = this.object.method("GetAssemblies").overload().invoke();
                    handles = globalThis.Array.from(assemblyObjects).map((_) => _.field("_mono_assembly").value);
                  }
                  return handles.map((_) => new Il2Cpp32.Assembly(_));
                }
                /** Gets the encompassing object of the application domain. */
                get object() {
                  return Il2Cpp32.corlib.class("System.AppDomain").method("get_CurrentDomain").invoke();
                }
                /** Opens and loads the assembly with the given name. */
                assembly(name) {
                  return this.tryAssembly(name) ?? raise(`couldn't find assembly ${name}`);
                }
                /** Attached a new thread to the application domain. */
                attach() {
                  return new Il2Cpp32.Thread(Il2Cpp32.exports.threadAttach(this));
                }
                /** Opens and loads the assembly with the given name. */
                tryAssembly(name) {
                  return new Il2Cpp32.Assembly(Il2Cpp32.exports.domainGetAssemblyFromName(this, Memory.allocUtf8String(name))).asNullable();
                }
              };
              __decorate([
                lazy
              ], Domain.prototype, "assemblies", null);
              __decorate([
                lazy
              ], Domain.prototype, "object", null);
              Domain = __decorate([
                recycle
              ], Domain);
              Il2Cpp32.Domain = Domain;
              getter(Il2Cpp32, "domain", () => {
                return new Il2Cpp32.Domain(Il2Cpp32.exports.domainGet());
              }, lazy);
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              class Field extends NativeStruct {
                /** Gets the class in which this field is defined. */
                get class() {
                  return new Il2Cpp32.Class(Il2Cpp32.exports.fieldGetClass(this));
                }
                /** Gets the flags of the current field. */
                get flags() {
                  return Il2Cpp32.exports.fieldGetFlags(this);
                }
                /** Determines whether this field value is known at compile time. */
                get isLiteral() {
                  return (this.flags & 64) != 0;
                }
                /** Determines whether this field is static. */
                get isStatic() {
                  return (this.flags & 16) != 0;
                }
                /** Determines whether this field is thread static. */
                get isThreadStatic() {
                  const offset = Il2Cpp32.corlib.class("System.AppDomain").field("type_resolve_in_progress").offset;
                  getter(Il2Cpp32.Field.prototype, "isThreadStatic", function() {
                    return this.offset == offset;
                  }, lazy);
                  return this.isThreadStatic;
                }
                /** Gets the access modifier of this field. */
                get modifier() {
                  switch (this.flags & 7) {
                    case 1:
                      return "private";
                    case 2:
                      return "private protected";
                    case 3:
                      return "internal";
                    case 4:
                      return "protected";
                    case 5:
                      return "protected internal";
                    case 6:
                      return "public";
                  }
                }
                /** Gets the name of this field. */
                get name() {
                  return Il2Cpp32.exports.fieldGetName(this).readUtf8String();
                }
                /** Gets the offset of this field, calculated as the difference with its owner virtual address. */
                get offset() {
                  return Il2Cpp32.exports.fieldGetOffset(this);
                }
                /** Gets the type of this field. */
                get type() {
                  return new Il2Cpp32.Type(Il2Cpp32.exports.fieldGetType(this));
                }
                /** Gets the value of this field. */
                get value() {
                  if (!this.isStatic) {
                    raise(`cannot access instance field ${this.class.type.name}::${this.name} from a class, use an object instead`);
                  }
                  const handle = Memory.alloc(Process.pointerSize);
                  Il2Cpp32.exports.fieldGetStaticValue(this.handle, handle);
                  return Il2Cpp32.read(handle, this.type);
                }
                /** Sets the value of this field. Thread static or literal values cannot be altered yet. */
                set value(value) {
                  if (!this.isStatic) {
                    raise(`cannot access instance field ${this.class.type.name}::${this.name} from a class, use an object instead`);
                  }
                  if (this.isThreadStatic || this.isLiteral) {
                    raise(`cannot write the value of field ${this.name} as it's thread static or literal`);
                  }
                  const handle = (
                    // pointer-like values should be passed as-is, but boxed
                    // value types (primitives included) must be unboxed first
                    value instanceof Il2Cpp32.Object && this.type.class.isValueType ? value.unbox() : value instanceof NativeStruct ? value.handle : value instanceof NativePointer ? value : Il2Cpp32.write(Memory.alloc(this.type.class.valueTypeSize), value, this.type)
                  );
                  Il2Cpp32.exports.fieldSetStaticValue(this.handle, handle);
                }
                /** */
                toString() {
                  return `${this.isThreadStatic ? `[ThreadStatic] ` : ``}${this.isStatic ? `static ` : ``}${this.type.name} ${this.name}${this.isLiteral ? ` = ${this.type.class.isEnum ? Il2Cpp32.read(this.value.handle, this.type.class.baseType) : this.value}` : ``};${this.isThreadStatic || this.isLiteral ? `` : ` // 0x${this.offset.toString(16)}`}`;
                }
                /**
                 * @internal
                 * Binds the current field to a {@link Il2Cpp.Object} or a
                 * {@link Il2Cpp.ValueType} (also known as *instances*), so that it is
                 * possible to retrieve its value - see {@link Il2Cpp.Field.value} for
                 * details. \
                 * Binding a static field is forbidden.
                 */
                bind(instance) {
                  if (this.isStatic) {
                    raise(`cannot bind static field ${this.class.type.name}::${this.name} to an instance`);
                  }
                  const offset = this.offset - (instance instanceof Il2Cpp32.ValueType ? Il2Cpp32.Object.headerSize : 0);
                  return new Proxy(this, {
                    get(target, property) {
                      if (property == "value") {
                        return Il2Cpp32.read(instance.handle.add(offset), target.type);
                      }
                      return Reflect.get(target, property);
                    },
                    set(target, property, value) {
                      if (property == "value") {
                        Il2Cpp32.write(instance.handle.add(offset), value, target.type);
                        return true;
                      }
                      return Reflect.set(target, property, value);
                    }
                  });
                }
              }
              __decorate([
                lazy
              ], Field.prototype, "class", null);
              __decorate([
                lazy
              ], Field.prototype, "flags", null);
              __decorate([
                lazy
              ], Field.prototype, "isLiteral", null);
              __decorate([
                lazy
              ], Field.prototype, "isStatic", null);
              __decorate([
                lazy
              ], Field.prototype, "isThreadStatic", null);
              __decorate([
                lazy
              ], Field.prototype, "modifier", null);
              __decorate([
                lazy
              ], Field.prototype, "name", null);
              __decorate([
                lazy
              ], Field.prototype, "offset", null);
              __decorate([
                lazy
              ], Field.prototype, "type", null);
              Il2Cpp32.Field = Field;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              class GCHandle {
                handle;
                /** @internal */
                constructor(handle) {
                  this.handle = handle;
                }
                /** Gets the object associated to this handle. */
                get target() {
                  return new Il2Cpp32.Object(Il2Cpp32.exports.gcHandleGetTarget(this.handle)).asNullable();
                }
                /** Frees this handle. */
                free() {
                  return Il2Cpp32.exports.gcHandleFree(this.handle);
                }
              }
              Il2Cpp32.GCHandle = GCHandle;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              let Image = class Image extends NativeStruct {
                /** Gets the assembly in which the current image is defined. */
                get assembly() {
                  return new Il2Cpp32.Assembly(Il2Cpp32.exports.imageGetAssembly(this));
                }
                /** Gets the amount of classes defined in this image. */
                get classCount() {
                  if (Il2Cpp32.exports.imageGetClassCount.isNull()) {
                    return this.classes.length;
                  } else {
                    return Il2Cpp32.exports.imageGetClassCount(this);
                  }
                }
                /** Gets the classes defined in this image. */
                get classes() {
                  if (Il2Cpp32.exports.imageGetClass.isNull()) {
                    const types = this.assembly.object.method("GetTypes").invoke(false);
                    const classes = globalThis.Array.from(types, (_) => new Il2Cpp32.Class(Il2Cpp32.exports.classFromObject(_)));
                    const Module2 = this.tryClass("<Module>");
                    if (Module2) {
                      classes.unshift(Module2);
                    }
                    return classes;
                  } else {
                    return globalThis.Array.from(globalThis.Array(this.classCount), (_, i) => new Il2Cpp32.Class(Il2Cpp32.exports.imageGetClass(this, i)));
                  }
                }
                /** Gets the name of this image. */
                get name() {
                  return Il2Cpp32.exports.imageGetName(this).readUtf8String();
                }
                /** Gets the class with the specified name defined in this image. */
                class(name) {
                  return this.tryClass(name) ?? raise(`couldn't find class ${name} in assembly ${this.name}`);
                }
                /** Gets the class with the specified name defined in this image. */
                tryClass(name) {
                  const dotIndex = name.lastIndexOf(".");
                  const classNamespace = Memory.allocUtf8String(dotIndex == -1 ? "" : name.slice(0, dotIndex));
                  const className = Memory.allocUtf8String(name.slice(dotIndex + 1));
                  return new Il2Cpp32.Class(Il2Cpp32.exports.classFromName(this, classNamespace, className)).asNullable();
                }
              };
              __decorate([
                lazy
              ], Image.prototype, "assembly", null);
              __decorate([
                lazy
              ], Image.prototype, "classCount", null);
              __decorate([
                lazy
              ], Image.prototype, "classes", null);
              __decorate([
                lazy
              ], Image.prototype, "name", null);
              Image = __decorate([
                recycle
              ], Image);
              Il2Cpp32.Image = Image;
              getter(Il2Cpp32, "corlib", () => {
                return new Il2Cpp32.Image(Il2Cpp32.exports.getCorlib());
              }, lazy);
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              class MemorySnapshot extends NativeStruct {
                /** Captures a memory snapshot. */
                static capture() {
                  return new Il2Cpp32.MemorySnapshot();
                }
                /** Creates a memory snapshot with the given handle. */
                constructor(handle = Il2Cpp32.exports.memorySnapshotCapture()) {
                  super(handle);
                }
                /** Gets any initialized class. */
                get classes() {
                  return readNativeIterator((_) => Il2Cpp32.exports.memorySnapshotGetClasses(this, _)).map((_) => new Il2Cpp32.Class(_));
                }
                /** Gets the objects tracked by this memory snapshot. */
                get objects() {
                  return readNativeList((_) => Il2Cpp32.exports.memorySnapshotGetObjects(this, _)).filter((_) => !_.isNull()).map((_) => new Il2Cpp32.Object(_));
                }
                /** Frees this memory snapshot. */
                free() {
                  Il2Cpp32.exports.memorySnapshotFree(this);
                }
              }
              __decorate([
                lazy
              ], MemorySnapshot.prototype, "classes", null);
              __decorate([
                lazy
              ], MemorySnapshot.prototype, "objects", null);
              Il2Cpp32.MemorySnapshot = MemorySnapshot;
              function memorySnapshot(block) {
                const memorySnapshot2 = Il2Cpp32.MemorySnapshot.capture();
                const result = block(memorySnapshot2);
                memorySnapshot2.free();
                return result;
              }
              Il2Cpp32.memorySnapshot = memorySnapshot;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              class Method extends NativeStruct {
                /** Gets the class in which this method is defined. */
                get class() {
                  return new Il2Cpp32.Class(Il2Cpp32.exports.methodGetClass(this));
                }
                /** Gets the flags of the current method. */
                get flags() {
                  return Il2Cpp32.exports.methodGetFlags(this, NULL);
                }
                /** Gets the implementation flags of the current method. */
                get implementationFlags() {
                  const implementationFlagsPointer = Memory.alloc(Process.pointerSize);
                  Il2Cpp32.exports.methodGetFlags(this, implementationFlagsPointer);
                  return implementationFlagsPointer.readU32();
                }
                /** */
                get fridaSignature() {
                  const types = [];
                  for (const parameter of this.parameters) {
                    types.push(parameter.type.fridaAlias);
                  }
                  if (this.nativeSignatureHasInstanceSlot) {
                    types.unshift("pointer");
                  }
                  if (this.isInflated) {
                    types.push("pointer");
                  }
                  return types;
                }
                /** Gets the generic parameters of this generic method. */
                get generics() {
                  if (!this.isGeneric) {
                    return [];
                  }
                  const types = this.object.method("GetGenericArguments").invoke();
                  return globalThis.Array.from(types).map((_) => new Il2Cpp32.Class(Il2Cpp32.exports.classFromObject(_)));
                }
                /** Determines whether this method is external. */
                get isExternal() {
                  return (this.implementationFlags & 4096) != 0;
                }
                /** Determines whether this method is generic. */
                get isGeneric() {
                  return !!Il2Cpp32.exports.methodIsGeneric(this);
                }
                /** Determines whether this method is inflated (generic with a concrete type parameter). */
                get isInflated() {
                  return !!Il2Cpp32.exports.methodIsInflated(this);
                }
                /** Determines whether this method is static. */
                get isStatic() {
                  return !Il2Cpp32.exports.methodIsInstance(this);
                }
                /** Determines whether this method is synchronized. */
                get isSynchronized() {
                  return (this.implementationFlags & 32) != 0;
                }
                /** Gets the access modifier of this method. */
                get modifier() {
                  switch (this.flags & 7) {
                    case 1:
                      return "private";
                    case 2:
                      return "private protected";
                    case 3:
                      return "internal";
                    case 4:
                      return "protected";
                    case 5:
                      return "protected internal";
                    case 6:
                      return "public";
                  }
                }
                /** Gets the name of this method. */
                get name() {
                  return Il2Cpp32.exports.methodGetName(this).readUtf8String();
                }
                /** @internal */
                get nativeFunction() {
                  return new NativeFunction(this.virtualAddress, this.returnType.fridaAlias, this.fridaSignature);
                }
                /** @internal */
                get nativeSignatureHasInstanceSlot() {
                  return !this.isStatic || staticMethodsRequireInstanceParam();
                }
                /** Gets the encompassing object of the current method. */
                get object() {
                  return new Il2Cpp32.Object(Il2Cpp32.exports.methodGetObject(this, NULL));
                }
                /** Gets the amount of parameters of this method. */
                get parameterCount() {
                  return Il2Cpp32.exports.methodGetParameterCount(this);
                }
                /** Gets the parameters of this method. */
                get parameters() {
                  return globalThis.Array.from(globalThis.Array(this.parameterCount), (_, i) => {
                    const parameterName = Il2Cpp32.exports.methodGetParameterName(this, i).readUtf8String();
                    const parameterType = Il2Cpp32.exports.methodGetParameterType(this, i);
                    return new Il2Cpp32.Parameter(parameterName, i, new Il2Cpp32.Type(parameterType));
                  });
                }
                /** Gets the relative virtual address (RVA) of this method. */
                get relativeVirtualAddress() {
                  return this.virtualAddress.sub(Il2Cpp32.module.base);
                }
                /** Gets the return type of this method. */
                get returnType() {
                  return new Il2Cpp32.Type(Il2Cpp32.exports.methodGetReturnType(this));
                }
                /** Gets the virtual address (VA) of this method. */
                get virtualAddress() {
                  const offset = virtualAddressOffset();
                  getter(Il2Cpp32.Method.prototype, "virtualAddress", function() {
                    return this.handle.add(offset).readPointer();
                  }, lazy);
                  Il2Cpp32.corlib.class("System.Reflection.Module").method(".cctor").invoke();
                  return this.virtualAddress;
                }
                /** Replaces the body of this method. */
                set implementation(block) {
                  try {
                    Interceptor.replace(this.virtualAddress, this.wrap(block));
                  } catch (e) {
                    switch (e.message) {
                      case "access violation accessing 0x0":
                        raise(`couldn't set implementation for method ${this.name} as it has a NULL virtual address`);
                      case /unable to intercept function at \w+; please file a bug/.exec(e.message)?.input:
                        warn(`couldn't set implementation for method ${this.name} as it may be a thunk`);
                        break;
                      case "already replaced this function":
                        warn(`couldn't set implementation for method ${this.name} as it has already been replaced by a thunk`);
                        break;
                      default:
                        throw e;
                    }
                  }
                }
                /** Creates a generic instance of the current generic method. */
                inflate(...classes) {
                  if (!this.isGeneric || this.generics.length != classes.length) {
                    for (const method of this.overloads()) {
                      if (method.isGeneric && method.generics.length == classes.length) {
                        return method.inflate(...classes);
                      }
                    }
                    raise(`could not find inflatable signature of method ${this.name} with ${classes.length} generic parameter(s)`);
                  }
                  const types = classes.map((_) => _.type.object);
                  const typeArray = Il2Cpp32.array(Il2Cpp32.corlib.class("System.Type"), types);
                  const inflatedMethodObject = this.object.method("MakeGenericMethod", 1).invoke(typeArray);
                  return new Il2Cpp32.Method(inflatedMethodObject.field("mhandle").value);
                }
                /** Invokes this method. */
                invoke(...parameters) {
                  if (!this.isStatic) {
                    raise(`cannot invoke non-static method ${this.name} as it must be invoked throught a Il2Cpp.Object, not a Il2Cpp.Class`);
                  }
                  return this.invokeRaw(NULL, ...parameters);
                }
                /** @internal */
                invokeRaw(instance, ...parameters) {
                  const allocatedParameters = parameters.map(Il2Cpp32.toFridaValue);
                  if (this.nativeSignatureHasInstanceSlot) {
                    allocatedParameters.unshift(instance);
                  }
                  if (this.isInflated) {
                    allocatedParameters.push(this.handle);
                  }
                  try {
                    const returnValue = this.nativeFunction(...allocatedParameters);
                    return Il2Cpp32.fromFridaValue(returnValue, this.returnType);
                  } catch (e) {
                    if (e == null) {
                      raise("an unexpected native invocation exception occurred, this is due to parameter types mismatch");
                    }
                    switch (e.message) {
                      case "bad argument count":
                        raise(`couldn't invoke method ${this.name} as it needs ${this.parameterCount} parameter(s), not ${parameters.length}`);
                      case "expected a pointer":
                      case "expected number":
                      case "expected array with fields":
                        raise(`couldn't invoke method ${this.name} using incorrect parameter types`);
                    }
                    throw e;
                  }
                }
                /** Gets the overloaded method with the given parameter types. */
                overload(...typeNamesOrClasses) {
                  const method = this.tryOverload(...typeNamesOrClasses);
                  return method ?? raise(`couldn't find overloaded method ${this.name}(${typeNamesOrClasses.map((_) => _ instanceof Il2Cpp32.Class ? _.type.name : _)})`);
                }
                /** @internal */
                *overloads() {
                  for (const klass of this.class.hierarchy()) {
                    for (const method of klass.methods) {
                      if (this.name == method.name) {
                        yield method;
                      }
                    }
                  }
                }
                /** Gets the parameter with the given name. */
                parameter(name) {
                  return this.tryParameter(name) ?? raise(`couldn't find parameter ${name} in method ${this.name}`);
                }
                /** Restore the original method implementation. */
                revert() {
                  Interceptor.revert(this.virtualAddress);
                  Interceptor.flush();
                }
                /** Gets the overloaded method with the given parameter types. */
                tryOverload(...typeNamesOrClasses) {
                  const minScore = typeNamesOrClasses.length * 1;
                  const maxScore = typeNamesOrClasses.length * 2;
                  let candidate = void 0;
                  loop: for (const method of this.overloads()) {
                    if (method.parameterCount != typeNamesOrClasses.length)
                      continue;
                    let score = 0;
                    let i = 0;
                    for (const parameter of method.parameters) {
                      const desiredTypeNameOrClass = typeNamesOrClasses[i];
                      if (desiredTypeNameOrClass instanceof Il2Cpp32.Class) {
                        if (parameter.type.is(desiredTypeNameOrClass.type)) {
                          score += 2;
                        } else if (parameter.type.class.isAssignableFrom(desiredTypeNameOrClass)) {
                          score += 1;
                        } else {
                          continue loop;
                        }
                      } else if (parameter.type.name == desiredTypeNameOrClass) {
                        score += 2;
                      } else {
                        continue loop;
                      }
                      i++;
                    }
                    if (score < minScore) {
                      continue;
                    } else if (score == maxScore) {
                      return method;
                    } else if (candidate == void 0 || score > candidate[0]) {
                      candidate = [score, method];
                    } else if (score == candidate[0]) {
                      let i2 = 0;
                      for (const parameter of candidate[1].parameters) {
                        if (parameter.type.class.isAssignableFrom(method.parameters[i2].type.class)) {
                          candidate = [score, method];
                          continue loop;
                        }
                        i2++;
                      }
                    }
                  }
                  return candidate?.[1];
                }
                /** Gets the parameter with the given name. */
                tryParameter(name) {
                  return this.parameters.find((_) => _.name == name);
                }
                /** */
                toString() {
                  return `${this.isStatic ? `static ` : ``}${this.returnType.name} ${this.name}${this.generics.length > 0 ? `<${this.generics.map((_) => _.type.name).join(",")}>` : ""}(${this.parameters.join(`, `)});${this.virtualAddress.isNull() ? `` : ` // 0x${this.relativeVirtualAddress.toString(16).padStart(8, `0`)}`}`;
                }
                /**
                 * @internal
                 * Binds the current method to a {@link Il2Cpp.Object} or a
                 * {@link Il2Cpp.ValueType} (also known as *instances*), so that it is
                 * possible to invoke it - see {@link Il2Cpp.Method.invoke} for
                 * details. \
                 * Binding a static method is forbidden.
                 */
                bind(instance) {
                  if (this.isStatic) {
                    raise(`cannot bind static method ${this.class.type.name}::${this.name} to an instance`);
                  }
                  return new Proxy(this, {
                    get(target, property, receiver) {
                      switch (property) {
                        case "invoke":
                          const handle = instance instanceof Il2Cpp32.ValueType ? target.class.isValueType ? instance.handle.sub(structMethodsRequireObjectInstances() ? Il2Cpp32.Object.headerSize : 0) : raise(`cannot invoke method ${target.class.type.name}::${target.name} against a value type, you must box it first`) : target.class.isValueType ? instance.handle.add(structMethodsRequireObjectInstances() ? 0 : Il2Cpp32.Object.headerSize) : instance.handle;
                          return target.invokeRaw.bind(target, handle);
                        case "overloads":
                          return function* () {
                            for (const method of target[property]()) {
                              if (!method.isStatic) {
                                yield method;
                              }
                            }
                          };
                        case "inflate":
                        case "overload":
                        case "tryOverload":
                          const member = Reflect.get(target, property).bind(receiver);
                          return function(...args) {
                            return member(...args)?.bind(instance);
                          };
                      }
                      return Reflect.get(target, property);
                    }
                  });
                }
                /** @internal */
                wrap(block) {
                  const parameterStartIndex = +this.nativeSignatureHasInstanceSlot;
                  return new NativeCallback((...args) => {
                    const thisObject = this.isStatic ? this.class : this.class.isValueType ? new Il2Cpp32.ValueType(args[0].add(structMethodsRequireObjectInstances() ? Il2Cpp32.Object.headerSize : 0), this.class.type) : new Il2Cpp32.Object(args[0]);
                    const parameters = this.parameters.map((_, i) => Il2Cpp32.fromFridaValue(args[i + parameterStartIndex], _.type));
                    const result = block.call(thisObject, ...parameters);
                    return Il2Cpp32.toFridaValue(result);
                  }, this.returnType.fridaAlias, this.fridaSignature);
                }
                /**
                 * Attempts to find a {@link Il2Cpp.Method} given its virtual address, that is, the native
                 * function's first instruction address.
                 *
                 * Please note that different generic methods (or methods belonging to generic classes) may
                 * share the same virtual address due to IL2CPP generic sharing: as a consequence, an
                 * unexpected `Il2Cpp.Method` might be returned. However, such shared virtual addresses are
                 * not actually invocable, so any address taken from runtime execution (e.g. from tracing)
                 * is not affected.
                 *
                 * To resolve a method from any address within the native function body, use
                 * {@link Il2Cpp.Method.fromAnyAddress}.
                 * ```ts
                 * const virtualAddress: NativePointer = ...;
                 * Il2Cpp.Method.fromVirtualAddress(virtualAddress);
                 * ```
                 */
                static fromVirtualAddress(virtualAddress) {
                  return this.tryFromVirtualAddress(virtualAddress) ?? raise(`couldn't find method at virtual address ${virtualAddress}`);
                }
                /**
                 * Just like {@link Il2Cpp.Method.fromVirtualAddress}, but returns `undefined` if no method
                 * is found.
                 * ```ts
                 * const virtualAddress: NativePointer = ...;
                 * Il2Cpp.Method.tryFromVirtualAddress(virtualAddress);
                 * ```
                 */
                static tryFromVirtualAddress(virtualAddress) {
                  if (virtualAddress.isNull()) {
                    raise("method virtual address cannot be null");
                  }
                  const rangeProvider = function* () {
                    yield* rangesHavingMethodDefinitionsCache.values();
                    yield* Process.enumerateRanges("rw-").filter((_) => _.file == void 0);
                  };
                  for (const range of rangeProvider()) {
                    let matches;
                    try {
                      matches = Memory.scanSync(range.base, range.size, virtualAddress.toMatchPattern());
                    } catch (_) {
                      continue;
                    }
                    for (const { address } of matches) {
                      const method = new Il2Cpp32.Method(address.sub(virtualAddressOffset()));
                      try {
                        if (method.name == null) {
                          continue;
                        }
                      } catch (_) {
                        continue;
                      }
                      const currentRange = rangesHavingMethodDefinitionsCache.get(range.base.toInt32());
                      if (currentRange == void 0 || currentRange.size != range.size) {
                        rangesHavingMethodDefinitionsCache.set(range.base.toInt32(), range);
                      }
                      return method;
                    }
                  }
                }
                /**
                 * Attempts to find a {@link Il2Cpp.Method} given its relative virtual address, that is,
                 * the native function's first instruction offset from the IL2CPP module base.
                 * ```ts
                 * Il2Cpp.Method.fromRelativeVirtualAddress("0x004ac1e");
                 * ```
                 */
                static fromRelativeVirtualAddress(relativeVirtualAddress) {
                  return this.tryFromRelativeVirtualAddress(relativeVirtualAddress) ?? raise(`couldn't find method with RVA 0x${relativeVirtualAddress.toString(16)}`);
                }
                /**
                 * Just like {@link Il2Cpp.Method.fromRelativeVirtualAddress}, but returns `undefined`
                 * if no method is found.
                 * ```ts
                 * Il2Cpp.Method.tryFromVirtualAddress("0x004ac1e");
                 * ```
                 */
                static tryFromRelativeVirtualAddress(relativeVirtualAddress) {
                  return this.tryFromVirtualAddress(Il2Cpp32.module.base.add(ptr(relativeVirtualAddress)));
                }
                /**
                 * Attempts to find the {@link Il2Cpp.Method} whose native function contains the given
                 * address.
                 * Unlike {@link Il2Cpp.Method.fromVirtualAddress}, this accepts any address within the
                 * native function body, not only its first instruction address.
                 *
                 * This combines {@link Process.findFunctionRange} and
                 * {@link Il2Cpp.Method.fromVirtualAddress}.
                 * ```ts
                 * const address: NativePointer = ...;
                 * Il2Cpp.Method.fromAnyAddress(address);
                 * ```
                 */
                static fromAnyAddress(address) {
                  return this.tryFromAnyAddress(address) ?? raise(`couldn't find method containing address ${address}`);
                }
                /**
                 * Just like {@link Il2Cpp.Method.fromAnyAddress}, but returns `undefined` if no method
                 * is found.
                 * ```ts
                 * const address: NativePointer = ...;
                 * Il2Cpp.Method.tryFromAnyAddress(address);
                 * ```
                 */
                static tryFromAnyAddress(address) {
                  const range = Process.findFunctionRange(address);
                  return range == null ? void 0 : this.tryFromVirtualAddress(range.base);
                }
              }
              __decorate([
                lazy
              ], Method.prototype, "class", null);
              __decorate([
                lazy
              ], Method.prototype, "flags", null);
              __decorate([
                lazy
              ], Method.prototype, "implementationFlags", null);
              __decorate([
                lazy
              ], Method.prototype, "fridaSignature", null);
              __decorate([
                lazy
              ], Method.prototype, "generics", null);
              __decorate([
                lazy
              ], Method.prototype, "isExternal", null);
              __decorate([
                lazy
              ], Method.prototype, "isGeneric", null);
              __decorate([
                lazy
              ], Method.prototype, "isInflated", null);
              __decorate([
                lazy
              ], Method.prototype, "isStatic", null);
              __decorate([
                lazy
              ], Method.prototype, "isSynchronized", null);
              __decorate([
                lazy
              ], Method.prototype, "modifier", null);
              __decorate([
                lazy
              ], Method.prototype, "name", null);
              __decorate([
                lazy
              ], Method.prototype, "nativeFunction", null);
              __decorate([
                lazy
              ], Method.prototype, "object", null);
              __decorate([
                lazy
              ], Method.prototype, "parameterCount", null);
              __decorate([
                lazy
              ], Method.prototype, "parameters", null);
              __decorate([
                lazy
              ], Method.prototype, "relativeVirtualAddress", null);
              __decorate([
                lazy
              ], Method.prototype, "returnType", null);
              Il2Cpp32.Method = Method;
              let staticMethodsRequireInstanceParam = () => {
                const SystemObject = Il2Cpp32.corlib.class("System.Object");
                const Equals = new NativeFunction(SystemObject.method("Equals", 2).virtualAddress, "bool", ["pointer", "pointer"]);
                const sentinel = SystemObject.new();
                const equality = Equals(sentinel, sentinel);
                const result = !equality;
                return (staticMethodsRequireInstanceParam = () => result)();
              };
              let structMethodsRequireObjectInstances = () => {
                const object = Il2Cpp32.corlib.class("System.Int64").alloc();
                object.field("m_value").value = 3735928559;
                const result = object.method("Equals", 1).overload(object.class).invokeRaw(object, 3735928559);
                return (structMethodsRequireObjectInstances = () => result)();
              };
              let virtualAddressOffset = () => {
                const FilterTypeName = Il2Cpp32.corlib.class("System.Reflection.Module").initialize().field("FilterTypeName").value;
                const FilterTypeNameMethodPointer = FilterTypeName.field("method_ptr").value;
                const FilterTypeNameMethod = FilterTypeName.field("method").value;
                const offset = FilterTypeNameMethod.offsetOf((_) => _.readPointer().equals(FilterTypeNameMethodPointer)) ?? raise("couldn't find the virtual address offset in the native method struct");
                return (virtualAddressOffset = () => offset)();
              };
              const rangesHavingMethodDefinitionsCache = /* @__PURE__ */ new Map();
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              class Object2 extends NativeStruct {
                /** Gets the Il2CppObject struct size, possibly equal to `Process.pointerSize * 2`. */
                static get headerSize() {
                  return Il2Cpp32.corlib.class("System.Object").instanceSize;
                }
                /**
                 * Returns the same object, but having its parent class as class.
                 * It basically is the C# `base` keyword, so that parent members can be
                 * accessed.
                 *
                 * **Example** \
                 * Consider the following classes:
                 * ```csharp
                 * class Foo
                 * {
                 *     int foo()
                 *     {
                 *          return 1;
                 *     }
                 * }
                 * class Bar : Foo
                 * {
                 *     new int foo()
                 *     {
                 *          return 2;
                 *     }
                 * }
                 * ```
                 * then:
                 * ```ts
                 * const Bar: Il2Cpp.Class = ...;
                 * const bar = Bar.new();
                 *
                 * console.log(bar.foo()); // 2
                 * console.log(bar.base.foo()); // 1
                 * ```
                 */
                get base() {
                  if (this.class.parent == null) {
                    raise(`class ${this.class.type.name} has no parent`);
                  }
                  return new Proxy(this, {
                    get(target, property, receiver) {
                      if (property == "class") {
                        return Reflect.get(target, property).parent;
                      } else if (property == "base") {
                        return Reflect.getOwnPropertyDescriptor(Il2Cpp32.Object.prototype, property).get.bind(receiver)();
                      }
                      return Reflect.get(target, property);
                    }
                  });
                }
                /** Gets the class of this object. */
                get class() {
                  return new Il2Cpp32.Class(Il2Cpp32.exports.objectGetClass(this));
                }
                /** Returns a monitor for this object. */
                get monitor() {
                  return new Il2Cpp32.Object.Monitor(this);
                }
                /** Gets the size of the current object. */
                get size() {
                  return Il2Cpp32.exports.objectGetSize(this);
                }
                /** Gets the non-static field with the given name of the current class hierarchy. */
                field(name) {
                  return this.tryField(name) ?? raise(`couldn't find non-static field ${name} in hierarchy of class ${this.class.type.name}`);
                }
                /** Gets the non-static method with the given name (and optionally parameter count) of the current class hierarchy. */
                method(name, parameterCount = -1) {
                  return this.tryMethod(name, parameterCount) ?? raise(`couldn't find non-static method ${name} in hierarchy of class ${this.class.type.name}`);
                }
                /** Creates a reference to this object. */
                ref(pin) {
                  return new Il2Cpp32.GCHandle(Il2Cpp32.exports.gcHandleNew(this, +pin));
                }
                /** Gets the correct virtual method from the given virtual method. */
                virtualMethod(method) {
                  return new Il2Cpp32.Method(Il2Cpp32.exports.objectGetVirtualMethod(this, method)).bind(this);
                }
                /** Gets the non-static field with the given name of the current class hierarchy, if it exists. */
                tryField(name) {
                  const field = this.class.tryField(name);
                  if (field?.isStatic) {
                    for (const klass of this.class.hierarchy({ includeCurrent: false })) {
                      for (const field2 of klass.fields) {
                        if (field2.name == name && !field2.isStatic) {
                          return field2.bind(this);
                        }
                      }
                    }
                    return void 0;
                  }
                  return field?.bind(this);
                }
                /** Gets the non-static method with the given name (and optionally parameter count) of the current class hierarchy, if it exists. */
                tryMethod(name, parameterCount = -1) {
                  const method = this.class.tryMethod(name, parameterCount);
                  if (method?.isStatic) {
                    for (const klass of this.class.hierarchy()) {
                      for (const method2 of klass.methods) {
                        if (method2.name == name && !method2.isStatic && (parameterCount < 0 || method2.parameterCount == parameterCount)) {
                          return method2.bind(this);
                        }
                      }
                    }
                    return void 0;
                  }
                  return method?.bind(this);
                }
                /** */
                toString() {
                  return this.isNull() ? "null" : this.method("ToString", 0).invoke().content ?? "null";
                }
                /** Unboxes the value type (either a primitive, a struct or an enum) out of this object. */
                unbox() {
                  return this.class.isValueType ? new Il2Cpp32.ValueType(Il2Cpp32.exports.objectUnbox(this), this.class.type) : raise(`couldn't unbox instances of ${this.class.type.name} as they are not value types`);
                }
                /** Creates a weak reference to this object. */
                weakRef(trackResurrection) {
                  return new Il2Cpp32.GCHandle(Il2Cpp32.exports.gcHandleNewWeakRef(this, +trackResurrection));
                }
              }
              __decorate([
                lazy
              ], Object2.prototype, "class", null);
              __decorate([
                lazy
              ], Object2.prototype, "size", null);
              __decorate([
                lazy
              ], Object2, "headerSize", null);
              Il2Cpp32.Object = Object2;
              (function(Object3) {
                class Monitor {
                  handle;
                  /** @internal */
                  constructor(handle) {
                    this.handle = handle;
                  }
                  /** Acquires an exclusive lock on the current object. */
                  enter() {
                    return Il2Cpp32.exports.monitorEnter(this.handle);
                  }
                  /** Release an exclusive lock on the current object. */
                  exit() {
                    return Il2Cpp32.exports.monitorExit(this.handle);
                  }
                  /** Notifies a thread in the waiting queue of a change in the locked object's state. */
                  pulse() {
                    return Il2Cpp32.exports.monitorPulse(this.handle);
                  }
                  /** Notifies all waiting threads of a change in the object's state. */
                  pulseAll() {
                    return Il2Cpp32.exports.monitorPulseAll(this.handle);
                  }
                  /** Attempts to acquire an exclusive lock on the current object. */
                  tryEnter(timeout) {
                    return !!Il2Cpp32.exports.monitorTryEnter(this.handle, timeout);
                  }
                  /** Releases the lock on an object and attempts to block the current thread until it reacquires the lock. */
                  tryWait(timeout) {
                    return !!Il2Cpp32.exports.monitorTryWait(this.handle, timeout);
                  }
                  /** Releases the lock on an object and blocks the current thread until it reacquires the lock. */
                  wait() {
                    return Il2Cpp32.exports.monitorWait(this.handle);
                  }
                }
                Object3.Monitor = Monitor;
              })(Object2 = Il2Cpp32.Object || (Il2Cpp32.Object = {}));
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              class Parameter {
                /** Name of this parameter. */
                name;
                /** Position of this parameter. */
                position;
                /** Type of this parameter. */
                type;
                constructor(name, position, type) {
                  this.name = name;
                  this.position = position;
                  this.type = type;
                }
                /** */
                toString() {
                  return `${this.type.name} ${this.name}`;
                }
              }
              Il2Cpp32.Parameter = Parameter;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              class Pointer extends NativeStruct {
                type;
                constructor(handle, type) {
                  super(handle);
                  this.type = type;
                }
                /** Gets the element at the given index. */
                get(index) {
                  return Il2Cpp32.read(this.handle.add(index * this.type.class.arrayElementSize), this.type);
                }
                /** Reads the given amount of elements starting at the given offset. */
                read(length, offset = 0) {
                  const values = new globalThis.Array(length);
                  for (let i = 0; i < length; i++) {
                    values[i] = this.get(i + offset);
                  }
                  return values;
                }
                /** Sets the given element at the given index */
                set(index, value) {
                  Il2Cpp32.write(this.handle.add(index * this.type.class.arrayElementSize), value, this.type);
                }
                /** */
                toString() {
                  return this.handle.toString();
                }
                /** Writes the given elements starting at the given index. */
                write(values, offset = 0) {
                  for (let i = 0; i < values.length; i++) {
                    this.set(i + offset, values[i]);
                  }
                }
              }
              Il2Cpp32.Pointer = Pointer;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              class Reference extends NativeStruct {
                type;
                constructor(handle, type) {
                  super(handle);
                  this.type = type;
                }
                /** Gets the element referenced by the current reference. */
                get value() {
                  return Il2Cpp32.read(this.handle, this.type);
                }
                /** Sets the element referenced by the current reference. */
                set value(value) {
                  Il2Cpp32.write(this.handle, value, this.type);
                }
                /** */
                toString() {
                  return this.isNull() ? "null" : `->${this.value}`;
                }
              }
              Il2Cpp32.Reference = Reference;
              function reference(value, type) {
                const handle = Memory.alloc(Process.pointerSize);
                switch (typeof value) {
                  case "boolean":
                    return new Il2Cpp32.Reference(handle.writeS8(+value), Il2Cpp32.corlib.class("System.Boolean").type);
                  case "number":
                    switch (type?.enumValue) {
                      case Il2Cpp32.Type.Enum.UBYTE:
                        return new Il2Cpp32.Reference(handle.writeU8(value), type);
                      case Il2Cpp32.Type.Enum.BYTE:
                        return new Il2Cpp32.Reference(handle.writeS8(value), type);
                      case Il2Cpp32.Type.Enum.CHAR:
                      case Il2Cpp32.Type.Enum.USHORT:
                        return new Il2Cpp32.Reference(handle.writeU16(value), type);
                      case Il2Cpp32.Type.Enum.SHORT:
                        return new Il2Cpp32.Reference(handle.writeS16(value), type);
                      case Il2Cpp32.Type.Enum.UINT:
                        return new Il2Cpp32.Reference(handle.writeU32(value), type);
                      case Il2Cpp32.Type.Enum.INT:
                        return new Il2Cpp32.Reference(handle.writeS32(value), type);
                      case Il2Cpp32.Type.Enum.ULONG:
                        return new Il2Cpp32.Reference(handle.writeU64(value), type);
                      case Il2Cpp32.Type.Enum.LONG:
                        return new Il2Cpp32.Reference(handle.writeS64(value), type);
                      case Il2Cpp32.Type.Enum.FLOAT:
                        return new Il2Cpp32.Reference(handle.writeFloat(value), type);
                      case Il2Cpp32.Type.Enum.DOUBLE:
                        return new Il2Cpp32.Reference(handle.writeDouble(value), type);
                    }
                  case "object":
                    if (value instanceof Il2Cpp32.ValueType || value instanceof Il2Cpp32.Pointer) {
                      return new Il2Cpp32.Reference(value.handle, value.type);
                    } else if (value instanceof Il2Cpp32.Object) {
                      return new Il2Cpp32.Reference(handle.writePointer(value), value.class.type);
                    } else if (value instanceof Il2Cpp32.String || value instanceof Il2Cpp32.Array) {
                      return new Il2Cpp32.Reference(handle.writePointer(value), value.object.class.type);
                    } else if (value instanceof NativePointer) {
                      switch (type?.enumValue) {
                        case Il2Cpp32.Type.Enum.NUINT:
                        case Il2Cpp32.Type.Enum.NINT:
                          return new Il2Cpp32.Reference(handle.writePointer(value), type);
                      }
                    } else if (value instanceof Int64) {
                      return new Il2Cpp32.Reference(handle.writeS64(value), Il2Cpp32.corlib.class("System.Int64").type);
                    } else if (value instanceof UInt64) {
                      return new Il2Cpp32.Reference(handle.writeU64(value), Il2Cpp32.corlib.class("System.UInt64").type);
                    }
                  default:
                    raise(`couldn't create a reference to ${value} using an unhandled type ${type?.name}`);
                }
              }
              Il2Cpp32.reference = reference;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              class String2 extends NativeStruct {
                /** Gets the content of this string. */
                get content() {
                  return Il2Cpp32.exports.stringGetChars(this).readUtf16String(this.length);
                }
                /** @unsafe Sets the content of this string - it may write out of bounds! */
                set content(value) {
                  const offset = Il2Cpp32.string("vfsfitvnm").handle.offsetOf((_) => _.readInt() == 9) ?? raise("couldn't find the length offset in the native string struct");
                  globalThis.Object.defineProperty(Il2Cpp32.String.prototype, "content", {
                    set(value2) {
                      Il2Cpp32.exports.stringGetChars(this).writeUtf16String(value2 ?? "");
                      this.handle.add(offset).writeS32(value2?.length ?? 0);
                    }
                  });
                  this.content = value;
                }
                /** Gets the length of this string. */
                get length() {
                  return Il2Cpp32.exports.stringGetLength(this);
                }
                /** Gets the encompassing object of the current string. */
                get object() {
                  return new Il2Cpp32.Object(this);
                }
                /** */
                toString() {
                  return this.isNull() ? "null" : `"${this.content}"`;
                }
              }
              Il2Cpp32.String = String2;
              function string(content) {
                return new Il2Cpp32.String(Il2Cpp32.exports.stringNew(Memory.allocUtf8String(content ?? "")));
              }
              Il2Cpp32.string = string;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              class Thread extends NativeStruct {
                /**
                 * Gets the managed thread associated with the given native thread id (if any).
                 *
                 * This is an alternative to {@link Il2Cpp.attachedThreads}:
                 * ```ts
                 * async function findAllThreads() {
                 *     const promises = Process.enumerateThreads().map(thread => Il2Cpp.Thread.fromId(thread.id));
                 *     return (await Promise.all(promises)).filter(thread => thread != null);
                 * }
                 * ```
                 */
                static fromId(threadId) {
                  return Process.runOnThread(threadId, () => Il2Cpp32.currentThread);
                }
                /**
                 * Gets the native (operative system) thread id of this thread, or a negative number if
                 * it's not available.
                 */
                get id() {
                  let get = function() {
                    return this.internal.field("thread_id").value.toNumber();
                  };
                  if (Process.platform != "windows") {
                    const currentThreadId = Process.getCurrentThreadId();
                    const currentPosixThread = ptr(get.apply(Il2Cpp32.currentThread));
                    const offset = currentPosixThread.offsetOf((_) => _.readS32() == currentThreadId, 1024) ?? raise(`couldn't find the offset for determining the kernel id of a posix thread`);
                    const getPosixThreadHandle = get;
                    get = function() {
                      const handle = ptr(getPosixThreadHandle.apply(this));
                      if (handle.isNull()) {
                        warn(`couldn't find thread id for ${this.handle}; returning a negative number, expect breakage`);
                        return -1;
                      }
                      return handle.add(offset).readS32();
                    };
                  }
                  getter(Il2Cpp32.Thread.prototype, "id", get, lazy);
                  return this.id;
                }
                /**
                 * Gets the internal managed thread (`System.Threading.InternalThread`) of this thread - actually a
                 * [`MonoInternalThread`](https://github.com/mono/mono/blob/0f53e9e151d92944cacab3e24ac359410c606df6/mono/metadata/object-internals.h#L575).
                 */
                get internal() {
                  return this.object.tryField("internal_thread")?.value ?? // in older Unity versions, `System.Threading.Thread` already was a `MonoInternalThread`
                  this.object;
                }
                /** Determines whether the current thread is the garbage collector finalizer one. */
                get isFinalizer() {
                  return !Il2Cpp32.exports.threadIsVm(this);
                }
                /** Gets the managed id of the current thread. */
                get managedId() {
                  return this.object.method("get_ManagedThreadId").invoke();
                }
                /** Gets the encompassing object of the current thread. */
                get object() {
                  return new Il2Cpp32.Object(this);
                }
                /** @internal */
                get staticData() {
                  return this.internal.field("static_data").value;
                }
                /** @internal */
                get synchronizationContext() {
                  const get_ExecutionContext = this.object.tryMethod("GetMutableExecutionContext") ?? this.object.method("get_ExecutionContext");
                  const executionContext = get_ExecutionContext.invoke();
                  const synchronizationContext = executionContext.tryField("_syncContext")?.value ?? executionContext.tryMethod("get_SynchronizationContext")?.invoke() ?? this.tryLocalValue(Il2Cpp32.corlib.class("System.Threading.SynchronizationContext"));
                  return synchronizationContext?.asNullable() ?? null;
                }
                /** Detaches the thread from the application domain. */
                detach() {
                  return Il2Cpp32.exports.threadDetach(this);
                }
                /** Schedules a callback on the current thread. */
                schedule(block) {
                  const Post = this.synchronizationContext?.tryMethod("Post");
                  if (Post == null) {
                    return Process.runOnThread(this.id, block);
                  }
                  return new Promise((resolve) => {
                    const delegate = Il2Cpp32.delegate(Il2Cpp32.corlib.class("System.Threading.SendOrPostCallback"), () => {
                      const result = block();
                      setImmediate(() => resolve(result));
                    });
                    Script.bindWeak(globalThis, () => {
                      delegate.field("method_ptr").value = delegate.field("invoke_impl").value = Il2Cpp32.exports.domainGet;
                    });
                    Post.invoke(delegate, NULL);
                  });
                }
                /** @internal */
                tryLocalValue(klass) {
                  for (let i = 0; i < 16; i++) {
                    const base = this.staticData.add(i * Process.pointerSize).readPointer();
                    if (!base.isNull()) {
                      const object = new Il2Cpp32.Object(base.readPointer()).asNullable();
                      if (object?.class?.isSubclassOf(klass, false)) {
                        return object;
                      }
                    }
                  }
                }
              }
              __decorate([
                lazy
              ], Thread.prototype, "internal", null);
              __decorate([
                lazy
              ], Thread.prototype, "isFinalizer", null);
              __decorate([
                lazy
              ], Thread.prototype, "managedId", null);
              __decorate([
                lazy
              ], Thread.prototype, "object", null);
              __decorate([
                lazy
              ], Thread.prototype, "staticData", null);
              __decorate([
                lazy
              ], Thread.prototype, "synchronizationContext", null);
              Il2Cpp32.Thread = Thread;
              getter(Il2Cpp32, "attachedThreads", () => {
                if (Il2Cpp32.exports.threadGetAttachedThreads.isNull()) {
                  const currentThread = Il2Cpp32.currentThread ?? raise("current thread is not attached to IL2CPP");
                  const pattern = currentThread.handle.toMatchPattern();
                  const rangeProvider = function* () {
                    try {
                      yield* Il2Cpp32.gc.heapSections;
                    } catch (_) {
                    }
                    yield Process.getRangeByAddress(Il2Cpp32.corlib.assembly.object);
                    yield Process.getRangeByAddress(Il2Cpp32.corlib.class("System.Threading.Thread").staticFieldsData);
                    yield* Process.enumerateRanges("rw-").filter((_) => _.file == void 0);
                  };
                  for (const range of rangeProvider()) {
                    let matches = [];
                    try {
                      matches = Memory.scanSync(range.base, range.size, pattern);
                    } catch (_) {
                    }
                    if (matches.length == 1) {
                      const threads = [];
                      const iter = (index) => {
                        const handle = matches[0].address.add(index * Process.pointerSize).readPointer();
                        if (!handle.isNull() && Process.findRangeByAddress(handle) != null) {
                          const thread = new Il2Cpp32.Thread(handle);
                          if (thread.object.class.equals(currentThread.object.class)) {
                            return threads.push(thread);
                          }
                        }
                      };
                      for (let i = 0; iter(i); i--)
                        ;
                      threads.reverse();
                      for (let i = 1; iter(i); i++)
                        ;
                      return threads;
                    }
                  }
                  raise("couldn't collect attached threads");
                }
                return readNativeList(Il2Cpp32.exports.threadGetAttachedThreads).map((_) => new Il2Cpp32.Thread(_));
              });
              getter(Il2Cpp32, "currentThread", () => {
                return new Il2Cpp32.Thread(Il2Cpp32.exports.threadGetCurrent()).asNullable();
              });
              getter(Il2Cpp32, "mainThread", () => {
                return Il2Cpp32.attachedThreads[0];
              });
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              let Type = class Type extends NativeStruct {
                /** */
                static get Enum() {
                  const _ = (_2, block = (_3) => _3) => block(Il2Cpp32.corlib.class(_2)).type.enumValue;
                  const initial = {
                    VOID: _("System.Void"),
                    BOOLEAN: _("System.Boolean"),
                    CHAR: _("System.Char"),
                    BYTE: _("System.SByte"),
                    UBYTE: _("System.Byte"),
                    SHORT: _("System.Int16"),
                    USHORT: _("System.UInt16"),
                    INT: _("System.Int32"),
                    UINT: _("System.UInt32"),
                    LONG: _("System.Int64"),
                    ULONG: _("System.UInt64"),
                    NINT: _("System.IntPtr"),
                    NUINT: _("System.UIntPtr"),
                    FLOAT: _("System.Single"),
                    DOUBLE: _("System.Double"),
                    POINTER: _("System.IntPtr", (_2) => _2.field("m_value")),
                    VALUE_TYPE: _("System.Decimal"),
                    OBJECT: _("System.Object"),
                    STRING: _("System.String"),
                    CLASS: _("System.Array"),
                    ARRAY: _("System.Void", (_2) => _2.arrayClass),
                    NARRAY: _("System.Void", (_2) => new Il2Cpp32.Class(Il2Cpp32.exports.classGetArrayClass(_2, 2))),
                    GENERIC_INSTANCE: _("System.Int32", (_2) => _2.interfaces.find((_3) => _3.name.endsWith("`1")))
                  };
                  Reflect.defineProperty(this, "Enum", { value: initial });
                  return addFlippedEntries({
                    ...initial,
                    VAR: _("System.Action`1", (_2) => _2.generics[0]),
                    MVAR: _("System.Array", (_2) => _2.method("AsReadOnly", 1).generics[0])
                  });
                }
                /** Gets the class of this type. */
                get class() {
                  return new Il2Cpp32.Class(Il2Cpp32.exports.typeGetClass(this));
                }
                /** */
                get fridaAlias() {
                  function getValueTypeFields(type) {
                    const instanceFields = type.class.fields.filter((_) => !_.isStatic);
                    return instanceFields.length == 0 ? ["char"] : instanceFields.map((_) => _.type.fridaAlias);
                  }
                  if (this.isByReference) {
                    return "pointer";
                  }
                  switch (this.enumValue) {
                    case Il2Cpp32.Type.Enum.VOID:
                      return "void";
                    case Il2Cpp32.Type.Enum.BOOLEAN:
                      return "bool";
                    case Il2Cpp32.Type.Enum.CHAR:
                      return "uchar";
                    case Il2Cpp32.Type.Enum.BYTE:
                      return "int8";
                    case Il2Cpp32.Type.Enum.UBYTE:
                      return "uint8";
                    case Il2Cpp32.Type.Enum.SHORT:
                      return "int16";
                    case Il2Cpp32.Type.Enum.USHORT:
                      return "uint16";
                    case Il2Cpp32.Type.Enum.INT:
                      return "int32";
                    case Il2Cpp32.Type.Enum.UINT:
                      return "uint32";
                    case Il2Cpp32.Type.Enum.LONG:
                      return "int64";
                    case Il2Cpp32.Type.Enum.ULONG:
                      return "uint64";
                    case Il2Cpp32.Type.Enum.FLOAT:
                      return "float";
                    case Il2Cpp32.Type.Enum.DOUBLE:
                      return "double";
                    case Il2Cpp32.Type.Enum.NINT:
                    case Il2Cpp32.Type.Enum.NUINT:
                    case Il2Cpp32.Type.Enum.POINTER:
                    case Il2Cpp32.Type.Enum.STRING:
                    case Il2Cpp32.Type.Enum.ARRAY:
                    case Il2Cpp32.Type.Enum.NARRAY:
                      return "pointer";
                    case Il2Cpp32.Type.Enum.VALUE_TYPE:
                      return this.class.isEnum ? this.class.baseType.fridaAlias : getValueTypeFields(this);
                    case Il2Cpp32.Type.Enum.CLASS:
                    case Il2Cpp32.Type.Enum.OBJECT:
                    case Il2Cpp32.Type.Enum.GENERIC_INSTANCE:
                      return this.class.isStruct ? getValueTypeFields(this) : this.class.isEnum ? this.class.baseType.fridaAlias : "pointer";
                    default:
                      return "pointer";
                  }
                }
                /** Determines whether this type is passed by reference. */
                get isByReference() {
                  return this.name.endsWith("&");
                }
                /** Determines whether this type is primitive. */
                get isPrimitive() {
                  switch (this.enumValue) {
                    case Il2Cpp32.Type.Enum.BOOLEAN:
                    case Il2Cpp32.Type.Enum.CHAR:
                    case Il2Cpp32.Type.Enum.BYTE:
                    case Il2Cpp32.Type.Enum.UBYTE:
                    case Il2Cpp32.Type.Enum.SHORT:
                    case Il2Cpp32.Type.Enum.USHORT:
                    case Il2Cpp32.Type.Enum.INT:
                    case Il2Cpp32.Type.Enum.UINT:
                    case Il2Cpp32.Type.Enum.LONG:
                    case Il2Cpp32.Type.Enum.ULONG:
                    case Il2Cpp32.Type.Enum.FLOAT:
                    case Il2Cpp32.Type.Enum.DOUBLE:
                    case Il2Cpp32.Type.Enum.NINT:
                    case Il2Cpp32.Type.Enum.NUINT:
                      return true;
                    default:
                      return false;
                  }
                }
                /** Gets the name of this type. */
                get name() {
                  const handle = Il2Cpp32.exports.typeGetName(this);
                  try {
                    return handle.readUtf8String();
                  } finally {
                    Il2Cpp32.free(handle);
                  }
                }
                /** Gets the encompassing object of the current type. */
                get object() {
                  return new Il2Cpp32.Object(Il2Cpp32.exports.typeGetObject(this));
                }
                /** Gets the {@link Il2Cpp.Type.Enum} value of the current type. */
                get enumValue() {
                  return Il2Cpp32.exports.typeGetTypeEnum(this);
                }
                is(other) {
                  if (Il2Cpp32.exports.typeEquals.isNull()) {
                    return this.object.method("Equals").invoke(other.object);
                  }
                  return !!Il2Cpp32.exports.typeEquals(this, other);
                }
                /** */
                toString() {
                  return this.name;
                }
              };
              __decorate([
                lazy
              ], Type.prototype, "class", null);
              __decorate([
                lazy
              ], Type.prototype, "fridaAlias", null);
              __decorate([
                lazy
              ], Type.prototype, "isByReference", null);
              __decorate([
                lazy
              ], Type.prototype, "isPrimitive", null);
              __decorate([
                lazy
              ], Type.prototype, "name", null);
              __decorate([
                lazy
              ], Type.prototype, "object", null);
              __decorate([
                lazy
              ], Type.prototype, "enumValue", null);
              __decorate([
                lazy
              ], Type, "Enum", null);
              Type = __decorate([
                recycle
              ], Type);
              Il2Cpp32.Type = Type;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            (function(Il2Cpp32) {
              class ValueType extends NativeStruct {
                type;
                constructor(handle, type) {
                  super(handle);
                  this.type = type;
                }
                /** Boxes the current value type in a object. */
                box() {
                  return new Il2Cpp32.Object(Il2Cpp32.exports.valueTypeBox(this.type.class, this));
                }
                /** Gets the non-static field with the given name of the current class hierarchy. */
                field(name) {
                  return this.tryField(name) ?? raise(`couldn't find non-static field ${name} in hierarchy of class ${this.type.name}`);
                }
                /** Gets the non-static method with the given name (and optionally parameter count) of the current class hierarchy. */
                method(name, parameterCount = -1) {
                  return this.tryMethod(name, parameterCount) ?? raise(`couldn't find non-static method ${name} in hierarchy of class ${this.type.name}`);
                }
                /** Gets the non-static field with the given name of the current class hierarchy, if it exists. */
                tryField(name) {
                  const field = this.type.class.tryField(name);
                  if (field?.isStatic) {
                    for (const klass of this.type.class.hierarchy()) {
                      for (const field2 of klass.fields) {
                        if (field2.name == name && !field2.isStatic) {
                          return field2.bind(this);
                        }
                      }
                    }
                    return void 0;
                  }
                  return field?.bind(this);
                }
                /** Gets the non-static method with the given name (and optionally parameter count) of the current class hierarchy, if it exists. */
                tryMethod(name, parameterCount = -1) {
                  const method = this.type.class.tryMethod(name, parameterCount);
                  if (method?.isStatic) {
                    for (const klass of this.type.class.hierarchy()) {
                      for (const method2 of klass.methods) {
                        if (method2.name == name && !method2.isStatic && (parameterCount < 0 || method2.parameterCount == parameterCount)) {
                          return method2.bind(this);
                        }
                      }
                    }
                    return void 0;
                  }
                  return method?.bind(this);
                }
                /** */
                toString() {
                  const ToString = this.method("ToString", 0);
                  return this.isNull() ? "null" : (
                    // If ToString is defined within a value type class, we can
                    // avoid a boxing operation.
                    ToString.class.isValueType ? ToString.invoke().content ?? "null" : this.box().toString() ?? "null"
                  );
                }
              }
              Il2Cpp32.ValueType = ValueType;
            })(Il2Cpp2 || (Il2Cpp2 = {}));
            globalThis.Il2Cpp = Il2Cpp2;
          }
        });
        var require_ISUnified = __commonJS({
          "ISUnified.js"() {
            "use strict";
            var gm;
            var lpfd;
            var fighter;
            var GA;
            var V3;
            var gmReady = false;
            var perf = { fps: 0, cost: 0, worst: 0, sweepMs: 0, sweepN: 0, n: 0, _t: 0 };
            function perfSample(t0) {
              var now = Date.now();
              var cost = now - t0;
              perf.n++;
              perf.cost = perf.cost ? perf.cost * 0.9 + cost * 0.1 : cost;
              if (cost > perf.worst) perf.worst = cost;
              if (!perf._t) {
                perf._t = now;
                return;
              }
              if (perf.n % 60 !== 0) return;
              var dt = (now - perf._t) / 1e3;
              perf._t = now;
              if (dt > 0) {
                var inst = 60 / dt;
                perf.fps = perf.fps ? perf.fps * 0.5 + inst * 0.5 : inst;
              }
              perf.worst = 0;
            }
            var frame = 0;
            var AUTO_HEALTH = { active: false, index: 0, lastFrame: -3, values: [1, 10, 100, 100000, 10000000] };
            var lpfdH;
            var yOff;
            var aOff;
            var bOff;
            var rTrigOff, lTrigOff, rGripOff, lGripOff;
            var rHandOff, lHandOff;
            var raOff;
            var laOff;
            var velOff;
            var gvOff;
            function initRefs() {
              try {
                GA = Il2Cpp.domain.assembly("GameAssembly");
                gm = GA.image.class("GM").field("instance").value;
                if (!gm || gm.isNull()) return false;
                lpfd = gm.field("LocalPlayerFD").value;
                fighter = gm.field("LocalPlayerFighter").value;
                V3 = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.Vector3");
                gmReady = !(!lpfd || lpfd.isNull() || !fighter || fighter.isNull());
                return gmReady;
              } catch (e) {
                return false;
              }
            }
            function v3(x, y, z) {
              const v2 = new Il2Cpp.ValueType(Memory.alloc(12), V3.type);
              v2.field("x").value = x;
              v2.field("y").value = y;
              v2.field("z").value = z;
              return v2;
            }
            function getTransform() {
              return fighter && !fighter.isNull() ? fighter.method("get_transform").invoke() : null;
            }
            function getPos() {
              const t = getTransform();
              return t ? t.method("get_position").invoke() : null;
            }
            function numOr(v2, dflt) {
              const n = Number(v2);
              return Number.isFinite(n) ? n : Number(dflt);
            }
            function clampFloat(v2, min, max) {
              return Math.max(min, Math.min(max, Number(v2) || 0));
            }
            function cacheOffsets() {
              if (!lpfd || lpfd.isNull()) return;
              lpfdH = lpfd.handle;
              const d = lpfd.class;
              yOff = d.field("LeftBButton").offset;
              aOff = d.field("RightAButton").offset;
              bOff = d.field("RightBButton").offset;
              rTrigOff = d.field("RightTriggerButton").offset;
              lTrigOff = d.field("LeftTriggerButton").offset;
              rGripOff = d.field("RightGripButton").offset;
              lGripOff = d.field("LeftGripButton").offset;
              raOff = d.field("RightAxes").offset;
              laOff = d.field("LeftAxes").offset;
              rHandOff = d.field("RightHandInput").offset;
              lHandOff = d.field("LeftHandInput").offset;
              velOff = d.field("Velocity").offset;
              gvOff = d.field("GravityVector").offset;
            }
            function readBtn(off) {
              try {
                if (!lpfdH || off === void 0 || off < 0) return false;
                const obj = lpfdH.add(off).readPointer();
                if (obj.isNull()) return false;
                return obj.add(16).readU8() !== 0;
              } catch (e) {
                return false;
              }
            }
            function readDown(off) {
              try {
                if (!lpfdH || off === void 0 || off < 0) return false;
                const obj = lpfdH.add(off).readPointer();
                if (obj.isNull()) return false;
                return obj.add(18).readU8() !== 0;
              } catch (e) {
                return false;
              }
            }
            function handTr(off) {
              try {
                if (!lpfdH || off === void 0 || off < 0) return null;
                const o = lpfdH.add(off).readPointer();
                if (o.isNull()) return null;
                return o;
              } catch (e) {
                return null;
              }
            }
            function handPos(off) {
              const t = handTr(off);
              if (!t) return null;
              try {
                return UnityIcall.worldPosition(t);
              } catch (e) {
                return null;
              }
            }
            function readAxisC(off, comp) {
              try {
                if (!lpfdH || off === void 0) return 0;
                const obj = lpfdH.add(off).readPointer();
                if (obj.isNull()) return 0;
                const v2 = new Il2Cpp.Object(obj).field(comp).value;
                return typeof v2 === "number" ? v2 : 0;
              } catch (e) {
                return 0;
              }
            }
            function readAxis(idx) {
              try {
                const off = idx === 0 ? raOff : laOff;
                const obj = lpfdH.add(off).readPointer();
                if (obj.isNull()) return 0;
                return new Il2Cpp.Object(obj).field(idx === 0 ? "x" : "y").value;
              } catch (e) {
                return 0;
              }
            }
            var CFG = {
              flightEnabled: false,
              gravityKeep: false,
              sfxWorld: true,
              flightSpeed: 8,
              flightVerticalSpeed: 5,
              healthOverride: 1500,
              maxHealthOverride: 1500,
              invulnerable: false,
              gravityEnabled: false,
              gravityStrength: -9.81,
              teleportDistance: 10,
              megaJump: false,
              megaJumpForce: 20,
              selectedMainWeapon: 16,
              uiMode: 1,
              menuTitle: "Spiffy client",
              selectedOffWeapon: 23,
              dualWield: false
            };
            var savedName = "";
            function getPP() {
              try {
                return Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.PlayerPrefs");
              } catch (e) {
                return null;
              }
            }
            function pps(key) {
              try {
                return Il2Cpp.string(key);
              } catch (e) {
                return null;
              }
            }
            var KS_DEVICE = null;
            try {
              if (typeof globalThis !== "undefined") {
                globalThis.ISSKEY_HOOKS = {
                  device: function() {
                    return KS_DEVICE;
                  },
                  setDevice: function(v2) {
                    if (!v2 || KS_DEVICE) return KS_DEVICE;
                    KS_DEVICE = String(v2);
                    try {
                      saveCfg();
                    } catch (e) {
                    }
                    return KS_DEVICE;
                  }
                };
              }
            } catch (e) {
            }
            function saveCfg() {
              try {
                const PP = getPP();
                if (!PP) return false;
                const data = JSON.stringify({ name: savedName, cfg: CFG, device: KS_DEVICE });
                PP.method("SetString", 2).invoke(pps("ISUltimateCfg"), Il2Cpp.string(data));
                try {
                  PP.method("Save", 0).invoke();
                } catch (e) {
                }
                console.log("[IS] Config saved: " + data);
                return true;
              } catch (e) {
                console.log("[IS] saveCfg err: " + e.message);
                return false;
              }
            }
            function loadCfg() {
              let PP = null;
              try {
                PP = getPP();
                if (!PP) return;
                const hasKey = PP.method("HasKey", 1).invoke(pps("ISUltimateCfg"));
                if (!hasKey) return;
                const raw = PP.method("GetString", 2).invoke(pps("ISUltimateCfg"), Il2Cpp.string("{}"));
                const text = raw.toString();
                let data = null;
                try {
                  data = JSON.parse(text);
                } catch (pe) {
                  console.log("[IS] loadCfg: corrupt PlayerPrefs, len=" + text.length + " raw=[" + text.slice(0, 120) + "] -> resetting");
                  try {
                    PP.method("SetString", 2).invoke(pps("ISUltimateCfg"), Il2Cpp.string('{"name":"","cfg":{}}'));
                    PP.method("Save", 0).invoke();
                    console.log("[IS] loadCfg: PlayerPrefs ISUltimateCfg reset OK");
                  } catch (we) {
                    console.log("[IS] loadCfg: reset failed: " + we.message);
                  }
                  return;
                }
                if (data.name) savedName = data.name;
                if (data.device && typeof data.device === "string") KS_DEVICE = data.device;
                if (data.cfg) {
                  for (const k in data.cfg) {
                    if (k in CFG) CFG[k] = data.cfg[k];
                  }
                }
                if (!KS_DEVICE && typeof globalThis !== "undefined" && globalThis.ISSKey) {
                  KS_DEVICE = globalThis.ISSKey.newDeviceId();
                  try {
                    saveCfg();
                  } catch (e) {
                  }
                }
                console.log("[IS] Config loaded: name=" + savedName + " device=" + (KS_DEVICE || "none"));
              } catch (e) {
                console.log("[IS] loadCfg err: " + e.message);
              }
            }
            function makeIl2CppString(v2) {
              try {
                return Il2Cpp.string(String(v2));
              } catch (e) {
                return null;
              }
            }
            var MLIVE = {
              objCount: 0,
              fighterCount: 0,
              cachedVersion: "",
              cur: { gems: 0, animus: 0, essence: 0, manaShards: 0, geodes: 0 },
              cheats: {},
              skills: [],
              enemies: 0,
              players: 0,
              height: 1.8,
              psize: 1,
              esize: 1,
              weaponName: "#1",
              sceneName: "-",
              buildIndex: 0,
              banBanned: false,
              banInGM: false,
              hasMain: false,
              hasOff: false,
              freeSkills: 0,
              oneShot: false
            };
            var MCUR = "gems";
            var MWEAPCAT = 0;
            var MSKCAT = 0;
            var MSKIDX = 0;
            var MSKLEVEL = 1;
            var MRPCCUR = 0;
            var MSCENECUR = 0;
            var SCENECACHE = null;
            var FALLBACK_SCENES = [
              { name: "Haven", id: 1 },
              { name: "Meadow", id: 2 },
              { name: "Oasis", id: 3 },
              { name: "Sequoia", id: 4 },
              { name: "Island", id: 5 },
              { name: "Mountainside", id: 6 },
              { name: "Highland", id: 7 },
              { name: "Canyon", id: 8 },
              { name: "Glade", id: 9 },
              { name: "Wasteland", id: 10 },
              { name: "Endelai", id: 11 },
              { name: "Cave", id: 13 },
              { name: "Snowstorm", id: 14 }
            ];
            var MSKILLPICK = 0;
            var MBOTTYPE = 0;
            var MBOT_TYPE_NAMES = ["Med sword / Easy", "Med sword / Hard", "Polearm / Easy", "Greatsword / Hard"];
            var SPAWN_GUN_LAST = 0;
            var FRIENDLY_FIRE_OVERRIDE = { enabled: false, originalFaction: null };
            var MSCAN = { filter: "", pick: 0, field: 0, cls: null, fields: [], list: [], shown: 0, err: "" };
            var MSCAN_PRESETS = [
              "GM",
              "LocalPlayerFighterDriver",
              "NetworkPlayerFighterDriver",
              "SavedValues",
              "Fighter",
              "SkillManager",
              "ArmoryManager",
              "EventManager",
              "NetworkGameMaster",
              "WeaponSetDatabase"
            ];
            function mscanRun() {
              try {
                const all = rpc.exports.scanAllClasses(MSCAN.filter || null) || [];
                const f = (MSCAN.filter || "").toLowerCase();
                const list = f ? all.filter((c) => c.name.toLowerCase().indexOf(f) >= 0) : all;
                MSCAN.shown = list.length;
                if (MSCAN.pick >= list.length) MSCAN.pick = Math.max(0, list.length - 1);
                MSCAN.list = list;
                MSCAN.cls = list.length ? list[MSCAN.pick] : null;
                MSCAN.err = "";
              } catch (e) {
                MSCAN.list = [];
                MSCAN.cls = null;
                MSCAN.err = e.message;
              }
              return MSCAN.list;
            }
            function mscanFields() {
              if (!MSCAN.cls) {
                MSCAN.fields = [];
                return [];
              }
              try {
                MSCAN.fields = rpc.exports.scanClassFields(MSCAN.cls.name) || [];
              } catch (e) {
                MSCAN.fields = [];
              }
              if (MSCAN.field >= MSCAN.fields.length) MSCAN.field = Math.max(0, MSCAN.fields.length - 1);
              return MSCAN.fields;
            }
            var WPNAMES = null;
            var WPN_ENEMY = null;
            var WPN_SCAN_META = { found: 0, missing: 0, errors: 0, excluded: 0, scannedAt: null };
            var MSND = [];
            var MSNDI = 0;
            function bumpFreeSkills(dir) {
              const next = (Number(MLIVE.freeSkills) || 0) + dir;
              const r = rpc.exports.setFreeSkills(next);
              try {
                const j = typeof r === "string" ? JSON.parse(r) : r;
                if (j && j.ok) MLIVE.freeSkills = j.freeSkills;
              } catch (e) {
                MLIVE.freeSkills = next;
              }
              return MLIVE.freeSkills;
            }
            function mbool(v2) {
              return v2 ? "ON" : "OFF";
            }
            function mnum(v2, d) {
              return Number(v2).toFixed(d === void 0 ? 0 : d);
            }
            var mAllowNeg = true;
            function mstep(v2, step, min, max) {
              var n = Number(v2) + step;
              var hi = max === void 0 || max === null ? Infinity : Number(max);
              var lo;
              if (mAllowNeg && min !== void 0 && min !== null && Number(min) > 0) {
                lo = -hi;
              } else {
                lo = min === void 0 || min === null ? -Infinity : Number(min);
              }
              if (n < lo) n = lo;
              if (n > hi) n = hi;
              return n;
            }
            function gmCheatField(name) {
              try {
                const GMcls = GA.image.class("GM");
                if (!GMcls) return null;
                const f = GMcls.field(name);
                return f || null;
              } catch (e) {
                return null;
              }
            }
            function gmCheatRead(name) {
              const f = gmCheatField(name);
              if (!f) return null;
              try {
                return f.isStatic ? !!f.value : !!gm.field(name).value;
              } catch (e) {
                return null;
              }
            }
            function gmCheatWrite(name, on) {
              const f = gmCheatField(name);
              if (!f) return { ok: false, err: "no such GM field: " + name };
              try {
                if (f.isStatic) f.value = !!on;
                else gm.field(name).value = !!on;
                return { ok: true, static: !!f.isStatic, field: name, value: !!on };
              } catch (e) {
                return { ok: false, err: e.message };
              }
            }
            var MNCOLORS = MENU_DATA.MNCOLORS;
            var MNNAMES = MENU_DATA.MNNAMES;
            var THEMEPRE = MENU_DATA.THEMEPRE;
            var MN = MENU_DATA.MN;
            var MCHEATS = MENU_DATA.MCHEATS;
            var MCHEAT_NAMES = MENU_DATA.MCHEAT_NAMES;
            function gameFieldInstance(owner) {
              try {
                if (!initRefs()) return ptr(0);
                switch (owner) {
                  case "Fighter":
                    return fighter;
                  case "LocalPlayerFighterDriver":
                    return lpfd;
                  case "NetworkPlayerFighterDriver":
                    return localNetworkDriver(false);
                  case "GM":
                    return gm;
                  case "SavedValues": {
                    const sv = GA.image.class("SavedValues").field("instance").value;
                    return sv;
                  }
                  case "MainWeapon": {
                    const w = fighter.field("MainWeapon").value;
                    return w && !w.isNull() ? w : ptr(0);
                  }
                  default:
                    return ptr(0);
                }
              } catch (e) {
                return ptr(0);
              }
            }
            function gameFieldRead(owner, field) {
              try {
                const inst = gameFieldInstance(owner);
                if (!inst || inst.isNull()) return { ok: false, err: "no instance: " + owner };
                let v2 = inst.field(field).value;
                try {
                  if (v2 && !v2.isNull() && v2.class && v2.class.field("value")) v2 = v2.field("value").value;
                } catch (e) {
                }
                return { ok: true, value: v2, type: inst.class.field(field).type.name };
              } catch (e) {
                return { ok: false, err: field + ": " + e.message };
              }
            }
            function gameFieldWrite(owner, field, value) {
              try {
                const inst = gameFieldInstance(owner);
                if (!inst || inst.isNull()) return { ok: false, err: "no instance: " + owner };
                const f = inst.class.field(field);
                if (!f || f.offset < 0) return { ok: false, err: "no field " + field + " in class " + owner };
                inst.field(field).value = gameFieldCoerce(f.type.name, value);
              } catch (e) {
                return { ok: false, err: field + ": " + e.message };
              }
              const back = gameFieldRead(owner, field);
              return {
                ok: !!back.ok,
                owner,
                field,
                wrote: value,
                readBack: back.value,
                type: back.type,
                err: back.err
              };
            }
            function gameFieldCoerce(typeName, v2) {
              try {
                if (typeName === "System.Boolean") return !!v2;
                if (typeName === "System.String") return makeIl2CppString(String(v2));
                if (typeName === "System.Int32" || typeName === "System.UInt32" || typeName === "System.Int16" || typeName == "System.Byte") return Math.trunc(Number(v2));
                if (typeName === "System.Single" || typeName === "System.Double") return Number(v2);
                return v2;
              } catch (e) {
                return v2;
              }
            }
            var MNFD = {
              cached: ptr(0),
              scanned: 0,
              found: 0,
              err: "",
              locked: "",
              lastScanAt: 0
            };
            var MNFD_RETRY_MS = 750;
            function findNetworkDrivers() {
              const out = [];
              try {
                const c = Il2Cpp.domain.assembly("GameAssembly").image.tryClass("NetworkPlayerFighterDriver");
                if (!c) {
                  MNFD.err = "no class";
                  return out;
                }
                const t = UnityIcall.typeObjectFor(c.handle);
                if (!t || t.isNull()) {
                  MNFD.err = "no type";
                  return out;
                }
                const arr = UnityIcall.findObjectsByType(t, 1);
                const n = UnityIcall.arrayLength(arr);
                MNFD.scanned = n;
                for (let i = 0; i < n; i++) {
                  const raw = UnityIcall.arrayAt(arr, i);
                  if (raw && !raw.isNull()) {
                    out.push(new Il2Cpp.Object(raw));
                  }
                }
                MNFD.found = out.length;
              } catch (e) {
                MNFD.err = "scan:" + e.message;
              }
              return out;
            }
            function localNetworkDriver(force) {
              try {
                if (!force && MNFD.cached && !MNFD.cached.isNull()) return MNFD.cached;
                if (!force && MNFD.cached && MNFD.cached.isNull() && Date.now() - MNFD.lastScanAt < MNFD_RETRY_MS) {
                  return ptr(0);
                }
                MNFD.lastScanAt = Date.now();
                const list = findNetworkDrivers();
                if (!list.length) {
                  MNFD.cached = ptr(0);
                  return ptr(0);
                }
                let myIdx = 0;
                try {
                  if (lpfd && !lpfd.isNull()) myIdx = lpfd.field("playerIndex").value;
                } catch (e) {
                }
                let pick = list[0];
                for (let i = 0; i < list.length; i++) {
                  try {
                    if (list[i].field("playerIndex").value === myIdx) {
                      pick = list[i];
                      break;
                    }
                  } catch (e) {
                  }
                }
                MNFD.cached = pick;
                return pick;
              } catch (e) {
                MNFD.err = "local:" + e.message;
                return ptr(0);
              }
            }
            const NAME_FIELDS = ["_DisplayName", "savedDisplayName", "cache_DisplayName"];
            function readDriverName(d) {
              if (!d || d.isNull()) return "";
              for (let i = 0; i < NAME_FIELDS.length; i++) {
                try {
                  const v2 = d.field(NAME_FIELDS[i]).value;
                  if (v2 && !v2.isNull()) {
                    const t = v2.toString();
                    if (t) return t;
                  }
                } catch (e) {
                }
              }
              return "";
            }
            function writeDriverName(d, str) {
              const res = { wrote: [], errs: [] };
              if (!d || d.isNull()) {
                res.errs.push("driver null");
                return res;
              }
              const is = makeIl2CppString(str);
              if (!is) {
                res.errs.push("makeIl2CppString failed");
                return res;
              }
              for (let i = 0; i < NAME_FIELDS.length; i++) {
                const f = NAME_FIELDS[i];
                try {
                  d.field(f).value = is;
                  res.wrote.push(f);
                } catch (e) {
                  res.errs.push(f + ": " + e.message);
                }
              }
              try {
                d.method("set_DisplayName", 1).invoke(is);
                res.wrote.push("set_DisplayName");
              } catch (e) {
                res.errs.push("set_DisplayName: " + e.message);
              }
              for (const m of ["CopyBackingFieldsToState", "CopyStateToBackingFields"]) {
                try {
                  const cand = d.class.methods.filter((x) => x.name === m);
                  if (!cand.length) {
                    res.errs.push(m + ":absent");
                    continue;
                  }
                  const argc = cand[0].parameterCount || 0;
                  if (argc === 1) d.method(m, 1).invoke(true);
                  else if (argc === 0) d.method(m, 0).invoke();
                  else {
                    res.errs.push(m + ":argc" + argc);
                    continue;
                  }
                  res.wrote.push(m);
                } catch (e) {
                  res.errs.push(m + ": " + e.message);
                }
              }
              return res;
            }
            function syncPhotonNickname(name) {
              try {
                const pn = findClassAny("Photon.Pun.PhotonNetwork") || findClassAny("PhotonNetwork");
                if (!pn) return { ok: false, err: "PhotonNetwork class not found" };
                const getter = pn.methods.find((m) => m.name === "get_LocalPlayer" && m.isStatic && m.parameterCount === 0);
                if (!getter) return { ok: false, err: "Photon LocalPlayer getter not found" };
                const player = getter.invoke(null);
                if (!player || player.isNull()) return { ok: false, err: "Photon LocalPlayer unavailable" };
                const setter = player.class.methods.find((m) => m.name === "set_NickName" && m.parameterCount === 1);
                if (!setter) return { ok: false, err: "Photon NickName setter not found" };
                player.method("set_NickName", 1).invoke(makeIl2CppString(name));
                let readBack = null;
                try {
                  const getterName = player.class.methods.find((m) => m.name === "get_NickName" && m.parameterCount === 0);
                  if (getterName) {
                    const v = player.method("get_NickName", 0).invoke();
                    readBack = v && !v.isNull() ? v.toString() : "";
                  }
                } catch (e) {
                }
                return { ok: true, nickname: readBack || name };
              } catch (e) {
                return { ok: false, err: e.message };
              }
            }
            function nameAutoApply() {
              if (!savedName) return;
              try {
                const d = localNetworkDriver(false);
                if (!d || d.isNull()) return;
                if (readDriverName(d) === savedName) return;
                writeDriverName(d, savedName);
                syncPhotonNickname(savedName);
              } catch (e) {
                MNFD.err = "auto:" + e.message;
              }
            }
            function nameTick() {
              if (!MNFD.locked) return;
              try {
                const d = localNetworkDriver(false);
                if (!d || d.isNull()) return;
                if (readDriverName(d) === MNFD.locked) return;
                writeDriverName(d, MNFD.locked);
                syncPhotonNickname(MNFD.locked);
              } catch (e) {
                MNFD.err = "tick:" + e.message;
              }
            }
            var MPN = { scanned: 0, seen: 0, own: 0, err: "", swept: 0, n1: 0, n2: 0 };
            var MPR = { pending: null, plates: [], tinted: 0, wrote: 0, color: "White", at: 0 };
            function queueJob(fn) {
              MPR.pending = fn;
            }
            function drainJobs() {
              if (!MPR.pending) return;
              const fn = MPR.pending;
              MPR.pending = null;
              try {
                fn();
              } catch (e) {
                MPN.err = "job:" + e.message;
              }
            }
            const SWEEP_PREFIXES = [
              "ISWristMenu",
              "ISPlayersMenu",
              "ISRow_",
              "ISLab_",
              "ISPointDot",
              "ISUlt",
              "ISMenuTitle",
              "ISPlayersMenuTitle"
            ];
            function sweepOldMenus() {
              let n = 0;
              try {
                const canvasCls = Il2Cpp.domain.assembly("UnityEngine.UIModule").image.class("UnityEngine.Canvas");
                const ct = UnityIcall.typeObjectFor(canvasCls.handle);
                const arr = UnityIcall.findObjectsByType(ct, 1);
                const count = UnityIcall.arrayLength(arr);
                const kill = [];
                for (let i = 0; i < count; i++) {
                  const go = UnityIcall.arrayAt(arr, i);
                  if (go.isNull()) continue;
                  const nm = UnityIcall.readName(go);
                  let mine = false;
                  for (let p = 0; p < SWEEP_PREFIXES.length; p++) {
                    if (nm && nm.indexOf(SWEEP_PREFIXES[p]) === 0) {
                      mine = true;
                      break;
                    }
                  }
                  if (mine) kill.push(go);
                }
                for (let i = 0; i < kill.length; i++) {
                  try {
                    UnityIcall.setActiveBool(kill[i], 0);
                    UnityIcall.destroy(kill[i]);
                    n++;
                  } catch (e) {
                  }
                }
              } catch (e) {
                MPN.err = "sweep:" + e.message;
              }
              MPN.swept = n;
              if (n) console.log("[IS] swept " + n + " leftover menu objects");
              return n;
            }
            var MNcolor = 0;
            var MNname = 0;
            var MNNAME = "";
            function looksLikeNameplate(goName) {
              return /playername|playercard|nameplate/i.test(goName || "");
            }
            function looksLikeNameText(t) {
              if (!t) return false;
              const s = String(t).trim();
              if (!s || s.length > 32) return false;
              return !/^[\d\s./:%+-]+$/.test(s);
            }
            function isDescendantOf(go, ancestorGo) {
              try {
                let cur = go;
                for (let d = 0; d < 12; d++) {
                  if (cur.equals(ancestorGo)) return true;
                  const tr = UnityIcall.getTransform()(cur, ptr(0));
                  if (!tr || tr.isNull()) return false;
                  const p = UnityIcall.getParent()(tr, ptr(0));
                  if (!p || p.isNull()) return false;
                  cur = UnityIcall.getGameObject()(p, ptr(0));
                  if (!cur || cur.isNull()) return false;
                }
              } catch (e) {
              }
              return false;
            }
            function localFighterGo() {
              try {
                if (!fighter || fighter.isNull()) return ptr(0);
                return UnityIcall.getGameObject()(fighter.handle, ptr(0));
              } catch (e) {
              }
              return ptr(0);
            }
            function nameplateTargets() {
              const out = [];
              try {
                const TAsm = Il2Cpp.domain.assembly("Unity.TextMeshPro");
                const tCls = TAsm.image.class("TMPro.TMP_Text");
                const t = UnityIcall.typeObjectFor(tCls.handle);
                if (!t || t.isNull()) return out;
                const arr = UnityIcall.findObjectsByType(t, 1);
                const n = UnityIcall.arrayLength(arr);
                MPN.scanned = n;
                const myGo = localFighterGo();
                MPN.myGo = myGo.toString();
                for (let i = 0; i < n; i++) {
                  const c = UnityIcall.arrayAt(arr, i);
                  if (c.isNull()) {
                    MPN.n1++;
                    continue;
                  }
                  const go = UnityIcall.getGameObject()(c, ptr(0));
                  if (go.isNull()) {
                    MPN.n2++;
                    continue;
                  }
                  const own = UnityIcall.readName(go);
                  MPN.seen++;
                  if (own && own.indexOf("IS") === 0) {
                    MPN.own++;
                    continue;
                  }
                  let cur = go, name = own, hit = looksLikeNameplate(name);
                  for (let d = 0; d < 4 && !hit && !cur.isNull(); d++) {
                    const tr = UnityIcall.getTransform()(cur, ptr(0));
                    if (!tr || tr.isNull()) break;
                    const p = UnityIcall.getParent()(tr, ptr(0));
                    if (!p || p.isNull()) break;
                    const pgo = UnityIcall.getGameObject()(p, ptr(0));
                    if (pgo.isNull()) break;
                    name = UnityIcall.readName(pgo);
                    hit = looksLikeNameplate(name);
                    cur = pgo;
                  }
                  if (hit) {
                    const txt = tmpTextOf(c);
                    out.push({
                      cmp: c,
                      go,
                      name,
                      text: txt,
                      named: looksLikeNameText(txt),
                      mine: !myGo.isNull() && isDescendantOf(go, myGo)
                    });
                  }
                }
              } catch (e) {
                MPN.err = "scan:" + e.message;
              }
              MPR.plates = out;
              return out;
            }
            function tmpTextOf(cmp) {
              try {
                const TMP = Il2Cpp.domain.assembly("Unity.TextMeshPro");
                const g = new NativeFunction(TMP.image.class("TMPro.TMP_Text").method("get_text", 0).virtualAddress, "pointer", ["pointer"]);
                const sp = g(cmp);
                if (!sp || sp.isNull()) return "";
                return sp.add(20).readUtf16String(sp.add(16).readS32());
              } catch (e) {
                return "";
              }
            }
            function setTmpText(cmp, s) {
              try {
                const TMP = Il2Cpp.domain.assembly("Unity.TextMeshPro");
                const tCls = TMP.image.class("TMPro.TMP_Text");
                UnityIcall.setStringProp(tCls.handle, cmp, "set_text", s);
                return true;
              } catch (e) {
                return false;
              }
            }
            function applyNameColor(r, g, b, all) {
              const targets = nameplateTargets();
              const TMP = Il2Cpp.domain.assembly("Unity.TextMeshPro");
              const tCls = TMP.image.class("TMPro.TMP_Text");
              let list = targets.filter((t) => t.named);
              if (!all) {
                const mine = list.filter((t) => t.mine);
                if (mine.length) list = mine;
              }
              if (!list.length) list = targets;
              let n = 0;
              for (const t of list) {
                try {
                  UnityIcall.setFloatProp(tCls.handle, t.cmp, "set_color", r, g, b, 1);
                  n++;
                } catch (e) {
                }
              }
              return n;
            }
            function writeNameToPlates(name) {
              const targets = nameplateTargets();
              let list = targets.filter((t) => t.named);
              const mine = list.filter((t) => t.mine);
              if (mine.length) list = mine;
              if (!list.length) list = targets;
              let n = 0;
              for (const t of list) {
                if (setTmpText(t.cmp, name)) n++;
              }
              return n;
            }
            function currentNameText() {
              try {
                return rpc.exports.getName();
              } catch (e) {
                return null;
              }
            }
            var MNpre = 0;
            function applyThemePreset(i) {
              MNpre = (i % THEMEPRE.length + THEMEPRE.length) % THEMEPRE.length;
              var a = THEMEPRE[MNpre].c;
              WristTheme.apply("color", "dot", [a[0], a[1], a[2], 1]);
              WristTheme.apply("color", "rowClick", [a[0], a[1], a[2], 1]);
              WristTheme.apply("color", "title", [a[0], a[1], a[2], 1]);
              WristTheme.apply("color", "rowHover", [a[0] * 0.4, a[1] * 0.4, a[2] * 0.55, 1]);
              WristTheme.apply("color", "rowBg", [a[0] * 0.16, a[1] * 0.16, a[2] * 0.22, 0.92]);
              WristTheme.apply(
                "color",
                "label",
                [
                  Math.min(1, a[0] * 0.35 + 0.62),
                  Math.min(1, a[1] * 0.35 + 0.62),
                  Math.min(1, a[2] * 0.35 + 0.62),
                  1
                ]
              );
              WristTheme.repaint();
              return THEMEPRE[MNpre].n;
            }
            function bumpMetric(name, dir) {
              var lim = WristTheme.limits[name];
              if (!lim) return null;
              var span = lim[1] - lim[0];
              var v2 = WristTheme.metrics[name] + dir * span / 20;
              v2 = Math.max(lim[0], Math.min(lim[1], v2));
              WristTheme.apply("metric", name, v2);
              return v2;
            }
            function bumpOpacity(dir) {
              var cur = WristTheme.metrics.opacity === void 0 ? 1 : WristTheme.metrics.opacity;
              var v2 = Math.max(0.15, Math.min(1, cur + dir * 0.1));
              WristTheme.apply("opacity", null, v2);
              return v2;
            }
            function mMetric(name, dp) {
              var v2 = WristTheme.metrics[name];
              if (v2 === void 0) return "?";
              return dp ? mnum(v2, dp) : mnum(v2, 0);
            }
            function metricAction(name, dir) {
              return function() {
                try {
                  bumpMetric(name, dir);
                  if (!tryRelayout()) uiBuildPending = true;
                } catch (e) {
                  wristIcall.err = "metric:" + e.message;
                }
              };
            }
            function tryRelayout() {
              var ok = false;
              try {
                if (WristUI && WristUI.relayout) {
                  var leftItems = [];
                  for (var r = 0; r < BTN_ROWS; r++) {
                    leftItems.push({ id: "i" + r, label: "", action: function() {
                    } });
                  }
                  if (WristUI.relayout(leftItems)) {
                    ok = true;
                    syncButtons();
                  }
                }
                var rp = rightPanel();
                if (rp && rp.relayout && rightRows) {
                  if (rp.relayout(rightRows)) ok = true;
                }
              } catch (e) {
                wristIcall.err = "relayout:" + e.message;
              }
              return ok;
            }
            function svRows() {
              try {
                return savedPageRows().rows;
              } catch (e) {
                return [];
              }
            }
            function svPage() {
              try {
                return savedPageRows();
              } catch (e) {
                return { page: 0, pages: 1, total: 0, step: 1 };
              }
            }
            function svRow(i) {
              const r = svRows()[i];
              if (!r) return "-- empty --";
              const v2 = typeof r.value === "number" ? mnum(r.value, 3) : String(r.value);
              return r.name + ": " + v2;
            }
            var MI = {
              // Grouped, and every destination appears exactly once. The old page
              // listed "Height/Size", "Movement / Jump / Gravity" and a separate
              // "Flight" page, while gravity ALSO had its own page 3 with a
              // different setter -- so the same knob lived in three places and the
              // two gravity setters fought each other.
              0: [
                { l: "-- PLAYER --" },
                { l: "Health & survival", s: 2 },
                { l: "Size & height", s: 12 },
                { l: "Armor, helm & colors", s: 20 },
                { l: "Rig Mods", s: 30 },
                { l: "Movement, gravity & flight", s: 19 },
                { l: "-- COMBAT --" },
                { l: "Weapons", s: 7 },
                { l: "Skills", s: 9 },
                { l: "Enemies & bots", s: 14 },
                { l: "-- WORLD --" },
                { l: "Teleport", s: 4 },
                { l: "Level, map & skipping", s: 6 },
                { l: "-- ONLINE --" },
                { l: "RPC control", s: 15 },
                { l: "-- ACCOUNT & MISC --" },
                { l: "Currency", s: 11 },
                { l: "GM cheats", s: 13 },
                { l: "Soundboard", s: 8 },
                { l: "Name & colour", s: 16 },
                { l: "Fun", s: 5 },
                { l: "Random", s: 25 },
                { l: "-- SYSTEM --" },
                { l: "Saved values (editable)", s: 18 },
                { l: "Class scanner (filter)", s: 27 },
                { l: "Diagnostics & version", s: 26 },
                { l: "Settings", s: 17 },
                { l: "REVERSE ALL CHANGES", a: () => {
                  rpc.exports.reverseAll();
                } },
                { l: "Close menu", a: () => {
                  closeMenus();
                } }
              ],
              2: [
                { l: () => "HP: " + mnum(CFG.healthOverride) + "  [-500]", a: () => {
                  CFG.healthOverride = mstep(CFG.healthOverride, -500, 1, 21e8);
                } },
                { l: () => "HP: " + mnum(CFG.healthOverride) + "  [+500]", a: () => {
                  CFG.healthOverride = mstep(CFG.healthOverride, 500, 1, 21e8);
                } },
                { l: () => "Max HP: " + mnum(CFG.maxHealthOverride) + "  [-500]", a: () => {
                  CFG.maxHealthOverride = mstep(CFG.maxHealthOverride, -500, 1, 21e8);
                } },
                { l: () => "Max HP: " + mnum(CFG.maxHealthOverride) + "  [+500]", a: () => {
                  CFG.maxHealthOverride = mstep(CFG.maxHealthOverride, 500, 1, 21e8);
                } },
                { l: () => "Invulnerable: " + mbool(CFG.invulnerable), a: () => {
                  CFG.invulnerable = !CFG.invulnerable;
                  rpc.exports.setInvulnerable(CFG.invulnerable);
                } },
                { l: "Apply HP now", a: () => {
                  applyHealth();
                } },
                { l: () => "Auto health cycle: " + (AUTO_HEALTH.active ? "ON (tap to stop)" : "OFF (tap to start)"), a: () => {
                  AUTO_HEALTH.active = !AUTO_HEALTH.active;
                  AUTO_HEALTH.index = 0;
                  AUTO_HEALTH.lastFrame = frame - 3;
                  menuToast(AUTO_HEALTH.active ? "auto health cycle started" : "auto health cycle stopped");
                } },
                { l: "Set HP & Max HP to 1,000,000", a: () => {
                  const hp = 1000000;
                  CFG.healthOverride = hp;
                  CFG.maxHealthOverride = hp;
                  rpc.exports.setMaxHealth(hp);
                  rpc.exports.setHealth(hp);
                  menuToast("HP and max HP set to 1,000,000");
                } },
                { l: "Set HP & Max HP to 1,000,000,000", a: () => {
                  const hp = 1000000000;
                  CFG.healthOverride = hp;
                  CFG.maxHealthOverride = hp;
                  rpc.exports.setMaxHealth(hp);
                  rpc.exports.setHealth(hp);
                  menuToast("HP and max HP set to 1,000,000,000");
                } },
                { l: "Set HP to 2,147,483,647", a: () => {
                  const hp = 2147483647;
                  CFG.healthOverride = hp;
                  CFG.maxHealthOverride = hp;
                  rpc.exports.setMaxHealth(hp);
                  rpc.exports.setHealth(hp);
                  menuToast("HP and max HP set to 2147483647");
                } },
                { l: "Heal to full", a: () => {
                  rpc.exports.heal();
                } },
                { l: "Kill me", a: () => {
                  rpc.exports.kill();
                } },
                { l: "Save HP to file (survive reset)", a: () => {
                  rpc.exports.setPersistentHealth(CFG.healthOverride, CFG.maxHealthOverride, CFG.invulnerable);
                } },
                { l: "< Back", s: 0 }
              ],
              4: [
                { l: () => "Dist: " + mnum(CFG.teleportDistance) + "m  [-5]", a: () => {
                  CFG.teleportDistance = mstep(CFG.teleportDistance, -5, 1, 500);
                } },
                { l: () => "Dist: " + mnum(CFG.teleportDistance) + "m  [+5]", a: () => {
                  CFG.teleportDistance = mstep(CFG.teleportDistance, 5, 1, 500);
                } },
                { l: ">> Forward", a: () => {
                  tp(0);
                } },
                { l: ">> Up", a: () => {
                  tp(1);
                } },
                { l: ">> Down", a: () => {
                  tp(2);
                } },
                { l: ">> Back to start", a: () => {
                  rpc.exports.teleport(0, 1.7, 0);
                } },
                { l: ">> High in the sky", a: () => {
                  rpc.exports.teleport(0, 60, 0);
                } },
                { l: "Resync body", a: () => {
                  rpc.exports.syncBody();
                } },
                { l: "Re-attach body", a: () => {
                  rpc.exports.attachBody();
                } },
                { l: "< Back", s: 0 }
              ],
              5: [
                { l: () => "Player ESP red boxes: " + (PLAYER_ESP.enabled ? "ON" : "OFF"), a: () => {
                  PLAYER_ESP.enabled = !PLAYER_ESP.enabled;
                  if (!PLAYER_ESP.enabled) espHideAll();
                  menuToast("player ESP " + (PLAYER_ESP.enabled ? "enabled" : "disabled"));
                } },
                { l: () => "ESP targets: other players only", a: () => {
                } },
                { l: () => "Friendly fire: " + (FRIENDLY_FIRE_OVERRIDE.enabled ? "ON (faction override)" : "OFF"), a: () => {
                  if (!FRIENDLY_FIRE_OVERRIDE.enabled) {
                    const current = rpc.exports.getLocalFaction();
                    if (!current || !current.ok || !Number.isInteger(current.faction)) {
                      menuToast("friendly-fire override unavailable: could not read faction");
                      return;
                    }
                    FRIENDLY_FIRE_OVERRIDE.originalFaction = current.faction;
                    const changed = rpc.exports.setFaction(3); // EnemyBots
                    if (!changed || !changed.ok) {
                      FRIENDLY_FIRE_OVERRIDE.originalFaction = null;
                      menuToast("faction override failed: " + (changed && changed.err || "unknown error"));
                      return;
                    }
                    FRIENDLY_FIRE_OVERRIDE.enabled = true;
                    menuToast("local faction set to EnemyBots; toggle off to restore");
                  } else {
                    const restored = rpc.exports.setFaction(FRIENDLY_FIRE_OVERRIDE.originalFaction);
                    if (!restored || !restored.ok) {
                      menuToast("restore failed: " + (restored && restored.err || "unknown error"));
                      return;
                    }
                    FRIENDLY_FIRE_OVERRIDE.enabled = false;
                    FRIENDLY_FIRE_OVERRIDE.originalFaction = null;
                    menuToast("original local faction restored");
                  }
                } },
                { l: () => "Changes your faction locally; may make others hostile", a: () => {
                } },
                { l: () => "MegaJump: " + mbool(CFG.megaJump), a: () => {
                  CFG.megaJump = !CFG.megaJump;
                } },
                { l: () => "Jump force: " + mnum(CFG.megaJumpForce) + "  [+5]", a: () => {
                  CFG.megaJumpForce = mstep(CFG.megaJumpForce, 5, 1, 200);
                } },
                { l: () => "Free skill picks: " + mnum(MLIVE.freeSkills) + "  [+1]", a: () => {
                  menuToast("free skills: " + bumpFreeSkills(1));
                } },
                { l: () => "Free skill picks: " + mnum(MLIVE.freeSkills) + "  [-1]", a: () => {
                  menuToast("free skills: " + bumpFreeSkills(-1));
                } },
                { l: () => "Free skill picks: " + mnum(MLIVE.freeSkills) + "  [+10]", a: () => {
                  menuToast("free skills: " + bumpFreeSkills(10));
                } },
                { l: "Freeze locomotion", a: () => {
                  rpc.exports.freezeLocomotion(true);
                } },
                { l: "Unfreeze locomotion", a: () => {
                  rpc.exports.freezeLocomotion(false);
                } },
                { l: "MASSIVE damage (10x)", a: () => {
                  rpc.exports.setFaction(3);
                } },
                { l: "Back to own faction", a: () => {
                  rpc.exports.setFaction(1);
                } },
                { l: "< Back", s: 0 }
              ],
              6: [
                { l: () => "Map: " + MLIVE.sceneName, a: () => {
                  MSCENECUR = (MSCENECUR + 1) % Math.max(1, rpc.exports.getSceneList().length);
                } },
                { l: () => "Map: " + MLIVE.sceneName + "  [<]", a: () => {
                  MSCENECUR = (MSCENECUR - 1 + rpc.exports.getSceneList().length) % Math.max(1, rpc.exports.getSceneList().length);
                } },
                { l: "Load selected map", a: () => {
                  const s = rpc.exports.getSceneList()[MSCENECUR];
                  if (s) rpc.exports.setScene(s.id);
                } },
                { l: () => "Build index: " + MLIVE.buildIndex, a: () => {
                  rpc.exports.setLevelAbsolute(MLIVE.buildIndex + 1);
                } },
                { l: "Level  +1", a: () => {
                  rpc.exports.setLevel(1);
                } },
                { l: "Level  -1", a: () => {
                  rpc.exports.setLevel(-1);
                } },
                { l: "Level +10", a: () => {
                  rpc.exports.setLevel(10);
                } },
                { l: "Set level absolute", a: () => {
                  rpc.exports.setLevelAbsolute(MLIVE.buildIndex);
                } },
                { l: "Endless level", a: () => {
                  rpc.exports.setLevelAbsolute(9999);
                } },
                { l: "< Back", s: 0 }
              ],
              7: [
                { l: () => "Weapon: " + MLIVE.weaponName + "  [<]", a: () => {
                  stepWeapon(-1);
                } },
                { l: () => "Weapon: " + MLIVE.weaponName + "  [>]", a: () => {
                  stepWeapon(1);
                } },
                { l: "GIVE this weapon", a: () => {
                  giveSelectedWeapon();
                } },
                { l: "-- ARMOR / HELM --" },
                { l: () => "Scan armor + enemy/hidden IDs", a: () => {
                  const r = rpc.exports.scanArmorCatalog();
                  menuToast(r.ok ? "armor scan: " + r.count + " enum entries | " + r.enumTypes + " armor/helm types" : "armor scan failed: " + (r.err || "no entries"));
                } },
                { l: () => armorSelectionLabel("[<]"), a: () => {
                  armorSelectionStep(-1);
                } },
                { l: () => armorSelectionLabel("[>]"), a: () => {
                  armorSelectionStep(1);
                } },
                { l: "Apply selected (networked)", a: () => {
                  const r = rpc.exports.applyNetworkArmor();
                  menuToast(r && r.ok ? "appearance RPC invoked (#" + r.id + "); verify in lobby" : "armor not applied: " + (r && r.err || "unknown error"));
                } },
                { l: () => "Networked weapon orbit: " + (WEAPON_ORBIT.active ? "ON (tap to stop)" : "OFF (tap to start)"), a: () => {
                  const r = rpc.exports.setWeaponOrbit(!WEAPON_ORBIT.active);
                  menuToast(r && r.ok ? (r.on ? "networked weapon orbit started" : r.restored ? "weapon orbit stopped; pose restored" : "weapon orbit stopped" + (r.err ? "; restore warning: " + r.err : "")) : "orbit refused: " + (r && r.err || "unknown error"));
                } },
                {
                  l: () => "Scan weapon assets (" + (WPNAMES && WPNAMES.length || "?") + ")",
                  a: () => {
                    const l = rpc.exports.weaponList(true);
                    const d = rpc.exports.weaponScanReport();
                    menuToast("assets " + l.length + " | missing " + d.missing + " | skipped " + d.excluded + " | errors " + d.errors);
                  }
                },
                {
                  l: () => "Scan enemy types (" + (WPN_ENEMY ? WPN_ENEMY.length : "?") + ")",
                  a: () => {
                    const l = rpc.exports.enemyWeaponList(true);
                    menuToast("enemy WeaponTypes found: " + l.length + " (IDs kept separate from weapon sets)");
                  }
                },
                { l: () => "Jump to id  [" + CFG.selectedMainWeapon + "]", a: () => {
                  CFG.selectedMainWeapon = CFG.selectedMainWeapon % 75 + 1;
                  MLIVE.weaponName = GameEnums.WeaponSetType.nameOf(CFG.selectedMainWeapon);
                } },
                { l: () => {
                  const w = weaponRecord(CFG.selectedMainWeapon);
                  return w ? "Scan: #" + w.id + " " + w.category : "Scan: choose Scan weapon assets";
                }, a: () => {
                  const w = weaponRecord(CFG.selectedMainWeapon);
                  menuToast(w ? w.enum + " → " + w.name + " | " + w.assetClass : "scan weapon assets first");
                } },
                { l: () => {
                  const w = weaponRecord(CFG.selectedMainWeapon);
                  return w ? "Asset fields: " + w.fieldCount + "  (tap for list)" : "Asset fields: not scanned";
                }, a: () => {
                  const w = weaponRecord(CFG.selectedMainWeapon);
                  menuToast(w ? (w.fields.length ? w.fields.slice(0, 6).map((f) => f.name + ":" + f.type).join(", ") + (w.fieldCount > 6 ? " +" + (w.fieldCount - 6) + " more" : "") : "no instance fields") : "scan weapon assets first");
                } },
                { l: () => "Has main: " + mbool(MLIVE.hasMain), a: () => {
                } },
                { l: () => "Dual wield: " + mbool(CFG.dualWield), a: () => {
                  CFG.dualWield = !CFG.dualWield;
                } },
                { l: "Weapon set (safe)", a: () => {
                  rpc.exports.setWeaponSetSafe(CFG.selectedMainWeapon);
                } },
                { l: "Give ALL weapons (visuals)", a: () => {
                  rpc.exports.giveWeaponVisuals(CFG.selectedMainWeapon);
                } },
                { l: "Set arrows fired per shot: 10", a: () => {
                  const r = rpc.exports.setArrowsPerShot(10);
                  menuToast(r && r.ok ? "arrows per shot set to " + r.count + " via " + r.via : "shot count not changed: " + (r && r.err || "unknown error"));
                } },
                { l: "Offhand: DISABLED (crashes)", a: () => {
                } },
                { l: "< Back", s: 0 }
              ],
              8: [
                { l: () => "Clip: " + (MSND[MSNDI] || "(none loaded)"), a: () => {
                  MSNDI = (MSNDI + 1) % Math.max(1, safeClips().length);
                } },
                { l: () => "Clip: " + (MSND[MSNDI] || "?").slice(0, 22) + "  [<]", a: () => {
                  const n = Math.max(1, safeClips().length);
                  MSNDI = (MSNDI - 1 + n) % n;
                } },
                { l: () => "Clip: " + (MSND[MSNDI] || "?").slice(0, 22) + "  [>]", a: () => {
                  const n = Math.max(1, safeClips().length);
                  MSNDI = (MSNDI + 1) % n;
                } },
                {
                  l: () => "Heard by others: " + (sfxMode ? "YES (world)" : "no (local only)"),
                  a: () => {
                    const r = setSfxMode(sfxMode ? "local" : "world");
                    menuToast("soundboard: " + r.mode);
                  }
                },
                {
                  l: () => ">> PLAY #" + MSNDI + "  (" + (MSND[MSNDI] || "?").slice(0, 14) + ")",
                  a: () => {
                    const r = playSound(MSNDI);
                    menuToast(r.ok ? "played: " + r.mode : "fail: " + r.err);
                  }
                },
                { l: "Play 5 random clips", a: () => {
                  const c = safeClips();
                  for (let i = 0; i < 5 && c.length; i++) playSound(Math.floor(Math.random() * c.length));
                } },
                {
                  l: () => "SPAM sounds: " + mbool(sfxSpam.on) + " (" + sfxSpam.played + ")",
                  a: () => {
                    if (sfxSpam.on) stopSfxSpam();
                    else startSfxSpam(sfxSpam.ms);
                  }
                },
                { l: () => "Spam rate: " + sfxSpam.ms + "ms  [-]", a: () => {
                  startSfxSpam(sfxSpam.ms - 50);
                } },
                { l: () => "Spam rate: " + sfxSpam.ms + "ms  [+]", a: () => {
                  startSfxSpam(sfxSpam.ms + 50);
                } },
                { l: () => "Live clips: " + safeClips().length + (sfxSpam.err ? "  !! " + sfxSpam.err : ""), a: () => {
                } },
                { l: "Rescan clips", a: () => {
                  sfxClips = null;
                  MSND = safeClips();
                  menuToast("clips: " + MSND.length);
                } },
                { l: "Stop", a: () => {
                  playSound(-1);
                } },
                { l: "< Back", s: 0 }
              ],
              9: [
                { l: () => "Skill level: " + MSKLEVEL + "  [-1]", a: () => {
                  MSKLEVEL = Math.max(1, MSKLEVEL - 1);
                } },
                { l: () => "Skill level: " + MSKLEVEL + "  [+1]", a: () => {
                  MSKLEVEL = MSKLEVEL + 1;
                } },
                { l: () => "Skill level: " + MSKLEVEL + "  [max 9999]", a: () => {
                  MSKLEVEL = 9999;
                } },
                { l: () => "Category: " + skCatName(), a: () => {
                  MSKCAT = (MSKCAT + 1) % Math.max(1, rpc.exports.getSkillCategories().length);
                  MSKIDX = 0;
                } },
                { l: () => "Skill: " + GameEnums.SkillType.nameOf(skCatId(MSKIDX)) + "  [<]", a: () => {
                  MSKIDX = mstep(MSKIDX, -1, 0, Math.max(0, skCatIds().length - 1));
                } },
                { l: () => "Skill: " + GameEnums.SkillType.nameOf(skCatId(MSKIDX)) + "  [>]", a: () => {
                  MSKIDX = mstep(MSKIDX, 1, 0, Math.max(0, skCatIds().length - 1));
                } },
                { l: () => "Give skill L" + MSKLEVEL, a: () => {
                  rpc.exports.giveSkill(skCatId(MSKIDX), MSKLEVEL);
                } },
                { l: () => "Remove " + GameEnums.SkillType.nameOf(skCatId(MSKIDX)), a: () => {
                  rpc.exports.removeSkill(skCatId(MSKIDX));
                } },
                { l: () => "Free skill picks: " + mnum(MLIVE.freeSkills) + "  [+1]", a: () => {
                  menuToast("free skills: " + bumpFreeSkills(1));
                } },
                { l: () => "Free skill picks: " + mnum(MLIVE.freeSkills) + "  [-1]", a: () => {
                  menuToast("free skills: " + bumpFreeSkills(-1));
                } },
                { l: () => "Free skill picks: " + mnum(MLIVE.freeSkills) + "  [+10]", a: () => {
                  menuToast("free skills: " + bumpFreeSkills(10));
                } },
                { l: () => BULK_SKILLS.active
                    ? "Granting max skills " + BULK_SKILLS.index + "/" + BULK_SKILLS.ids.length
                    : "Give ALL skills (MAX Lv10)", a: () => {
                  if (BULK_SKILLS.active) {
                    menuToast("skill grant already running");
                    return;
                  }
                  const r = rpc.exports.giveAllSkills(10);
                  menuToast(r && r.ok
                    ? "max-level skill grant queued: " + r.queued + (r.skipped ? " | already max: " + r.skipped : "")
                    : "give all skills failed: " + (r && r.err || "unknown error"));
                } },
                { l: () => BULK_ALL_SKILLS.active
                    ? "Granting to players " + BULK_ALL_SKILLS.index + "/" + BULK_ALL_SKILLS.jobs.length
                    : "Network: Give all skills to all players (Lv10)", a: () => {
                  if (BULK_ALL_SKILLS.active) {
                    menuToast("all-player skill grant already running");
                    return;
                  }
                  const r = rpc.exports.giveAllSkillsToAllPlayers(10);
                  menuToast(r && r.ok
                    ? "queued " + r.queued + " grants for " + r.players + " players"
                    : "all-player grant refused: " + (r && r.err || "unknown error"));
                } },
                { l: "Cancel all-player grant", a: () => {
                  const r = rpc.exports.cancelGiveAllSkillsToAll();
                  menuToast(r && r.cancelled ? "all-player skill grant cancelled" : "no all-player grant running");
                } },
                { l: "Cancel all-skills grant", a: () => {
                  const r = rpc.exports.cancelGiveAllSkills();
                  menuToast(r && r.cancelled ? "skill grant cancelled" : "no skill grant running");
                } },
                { l: "Remove ALL skills", a: () => {
                  rpc.exports.removeAllSkills();
                } },
                { l: () => "My skills (" + MLIVE.skills.length + ")", s: 10 },
                { l: "< Back", s: 0 }
              ],
              10: [
                { l: () => "Pick: " + (MLIVE.skills.length ? skPickName() : "(no skills)"), a: () => {
                  MSKILLPICK = (MSKILLPICK + 1) % Math.max(1, MLIVE.skills.length);
                } },
                { l: () => "Give picked L" + MSKLEVEL, a: () => {
                  const s = MLIVE.skills[MSKILLPICK];
                  if (s) rpc.exports.giveSkill(s.id, MSKLEVEL);
                } },
                { l: () => "Remove picked", a: () => {
                  const s = MLIVE.skills[MSKILLPICK];
                  if (s) rpc.exports.removeSkill(s.id);
                } },
                { l: "Refresh list", a: () => {
                  refreshLive(true);
                } },
                { l: "< Back", s: 9 }
              ],
              11: [
                { l: () => "Editing: " + MCUR, a: () => {
                  const o = ["gems", "animus", "essence", "manaShards", "geodes"];
                  MCUR = o[(o.indexOf(MCUR) + 1) % o.length];
                } },
                { l: () => MCUR + ": " + mnum(MLIVE.cur[MCUR]) + "  [-1000]", a: () => {
                  rpc.exports.setFullCurrency(MCUR, (MLIVE.cur[MCUR] || 0) - 1e3);
                } },
                { l: () => MCUR + ": " + mnum(MLIVE.cur[MCUR]) + "  [+1000]", a: () => {
                  rpc.exports.setFullCurrency(MCUR, (MLIVE.cur[MCUR] || 0) + 1e3);
                } },
                { l: () => MCUR + ": " + mnum(MLIVE.cur[MCUR]) + "  [MAX]", a: () => {
                  rpc.exports.setFullCurrency(MCUR, 999999999);
                } },
                { l: "Add 1000 to ALL", a: () => {
                  rpc.exports.addAllCurrency(1e3);
                } },
                { l: "MAX everything", a: () => {
                  ["gems", "animus", "essence", "manaShards", "geodes"].forEach((c) => rpc.exports.setFullCurrency(c, 999999999));
                } },
                { l: "Zero everything", a: () => {
                  ["gems", "animus", "essence", "manaShards", "geodes"].forEach((c) => rpc.exports.setFullCurrency(c, 0));
                } },
                { l: "< Back", s: 0 }
              ],
              12: [
                { l: () => "Height: " + mnum(MLIVE.height, 2) + "m  [-0.5]", a: () => {
                  rpc.exports.setPlayerHeight(mstep(MLIVE.height, -0.5, -1e5, 1e5));
                } },
                { l: () => "Height: " + mnum(MLIVE.height, 2) + "m  [+0.5]", a: () => {
                  rpc.exports.setPlayerHeight(mstep(MLIVE.height, 0.5, -1e5, 1e5));
                } },
                { l: "Height 0 (flatten)", a: () => {
                  rpc.exports.setPlayerHeight(0);
                } },
                { l: "Height 0.1 (tiny)", a: () => {
                  rpc.exports.setPlayerHeight(0.1);
                } },
                { l: "Height 1.8 (normal)", a: () => {
                  rpc.exports.setPlayerHeight(1.8);
                } },
                { l: "Height 10 (giant)", a: () => {
                  rpc.exports.setPlayerHeight(10);
                } },
                { l: "Height -5 (inverted)", a: () => {
                  rpc.exports.setPlayerHeight(-5);
                } },
                { l: () => "Player size: " + mnum(MLIVE.psize, 2) + "x  [-]", a: () => {
                  rpc.exports.setPlayerSize(mstep(MLIVE.psize, -0.1, 0.1, 20));
                } },
                { l: () => "Player size: " + mnum(MLIVE.psize, 2) + "x  [+]", a: () => {
                  rpc.exports.setPlayerSize(mstep(MLIVE.psize, 0.1, 0.1, 20));
                } },
                { l: () => "Enemy size: " + mnum(MLIVE.esize, 2) + "x  [-]", a: () => {
                  rpc.exports.setEnemySize(mstep(MLIVE.esize, -0.1, 0.1, 20));
                } },
                { l: () => "Enemy size: " + mnum(MLIVE.esize, 2) + "x  [+]", a: () => {
                  rpc.exports.setEnemySize(mstep(MLIVE.esize, 0.1, 0.1, 20));
                } },
                { l: "Reset all sizes", a: () => {
                  rpc.exports.setPlayerHeight(1.8);
                  rpc.exports.setPlayerSize(1);
                  rpc.exports.setEnemySize(1);
                } },
                { l: "< Back", s: 0 }
              ],
              13: MCHEATS.reduce(function(acc, c) {
                acc.push({
                  l: () => c[1] + ": " + (MLIVE.cheats[c[0]] === null ? "?" : mbool(MLIVE.cheats[c[0]])),
                  a: () => {
                    const r = rpc.exports.setCheatFlag(c[0], !MLIVE.cheats[c[0]]);
                    if (!r || !r.ok) menuToast("fail: " + (r && r.err || "?"));
                  }
                });
                return acc;
              }, []).concat([
                { l: () => "Ban flag (GM): " + mbool(MLIVE.banInGM), a: () => {
                  rpc.exports.setCheatFlag("BanBu", !MLIVE.banInGM);
                } },
                { l: "De-ban me", a: () => {
                  rpc.exports.deban();
                } },
                { l: "ALL cheats ON", a: () => {
                  MCHEATS.forEach((c) => rpc.exports.setCheatFlag(c[0], true));
                } },
                { l: "ALL cheats OFF", a: () => {
                  MCHEATS.forEach((c) => rpc.exports.setCheatFlag(c[0], false));
                } },
                { l: "< Back", s: 0 }
              ]),
              // One page for everything that moves you. Pages 1 (flight) and 3
              // (gravity) used to duplicate half of this AND used a different
              // gravity setter, so "set gravity to 0" here and "zero G" there fought
              // each other. setGravityKeep(true) re-asserts every frame so the game
              // cannot silently put it back.
              19: [
                { l: "-- SPEED --" },
                { l: () => "Move speed: " + mnum(speedMult, 1) + "x  [-]", a: () => {
                  speedMult = mstep(speedMult, -0.25, null, null);
                  rpc.exports.setSpeed(speedMult);
                } },
                { l: () => "Move speed: " + mnum(speedMult, 1) + "x  [+]", a: () => {
                  speedMult = mstep(speedMult, 0.25, null, null);
                  rpc.exports.setSpeed(speedMult);
                } },
                { l: "Move speed: normal (1x)", a: () => {
                  speedMult = 1;
                  rpc.exports.setSpeed(1);
                } },
                { l: "Move speed: MAX (no cap)", a: () => {
                  speedMult = 1e9;
                  rpc.exports.setSpeed(speedMult);
                } },
                { l: "-- JUMP --" },
                { l: () => "Jump height: " + mnum(moveMods.jump, 2) + "x  [-]", a: () => {
                  rpc.exports.setJumpMult(mstep(moveMods.jump, -0.25, 0.1, 10));
                } },
                { l: () => "Jump height: " + mnum(moveMods.jump, 2) + "x  [+]", a: () => {
                  rpc.exports.setJumpMult(mstep(moveMods.jump, 0.25, 0.1, 10));
                } },
                { l: () => "No jump cooldown: " + mbool(moveMods.noCooldown), a: () => {
                  rpc.exports.setNoCooldown(!moveMods.noCooldown);
                } },
                { l: () => "Air control: " + mnum(moveMods.air, 2) + "x  [-]", a: () => {
                  rpc.exports.setAirMult(mstep(moveMods.air, -0.25, null, null));
                } },
                { l: () => "Air control: " + mnum(moveMods.air, 2) + "x  [+]", a: () => {
                  rpc.exports.setAirMult(mstep(moveMods.air, 0.25, null, null));
                } },
                { l: "Air control: normal (1x)", a: () => {
                  rpc.exports.setAirMult(1);
                  moveMods.air = 1;
                } },
                { l: "Air control: MAX (no cap)", a: () => {
                  rpc.exports.setAirMult(1e9);
                  moveMods.air = 1e9;
                } },
                { l: "-- GRAVITY --" },
                { l: () => "Gravity: " + mnum(moveMods.gravity, 2) + "x  [-0.5]", a: () => {
                  rpc.exports.setGravityMod(mstep(moveMods.gravity, -0.5, -3, 6));
                } },
                { l: () => "Gravity: " + mnum(moveMods.gravity, 2) + "x  [+0.5]", a: () => {
                  rpc.exports.setGravityMod(mstep(moveMods.gravity, 0.5, -3, 6));
                } },
                { l: "Gravity: normal (1x)", a: () => {
                  rpc.exports.setGravityMod(1);
                  moveMods.gravity = 1;
                } },
                { l: "Gravity: float (0x)", a: () => {
                  rpc.exports.setGravityMod(0);
                  moveMods.gravity = 0;
                } },
                { l: "Gravity: reverse up (-2x)", a: () => {
                  rpc.exports.setGravityMod(-2);
                  moveMods.gravity = -2;
                } },
                { l: "Gravity: heavy (2x)", a: () => {
                  rpc.exports.setGravityMod(2);
                  moveMods.gravity = 2;
                } },
                {
                  l: () => "Lock gravity each frame: " + mbool(CFG.gravityKeep),
                  a: () => {
                    CFG.gravityKeep = !CFG.gravityKeep;
                    rpc.exports.setGravityKeep(CFG.gravityKeep);
                  }
                },
                { l: "-- FLIGHT --" },
                {
                  l: () => "Flight: " + mbool(CFG.flightEnabled),
                  a: () => {
                    CFG.flightEnabled = !CFG.flightEnabled;
                    rpc.exports.setFlight(CFG.flightEnabled);
                  }
                },
                { l: () => "Fly speed: " + mnum(CFG.flightSpeed) + "  [-2]", a: () => {
                  CFG.flightSpeed = mstep(CFG.flightSpeed, -2, null, null);
                } },
                { l: () => "Fly speed: " + mnum(CFG.flightSpeed) + "  [+2]", a: () => {
                  CFG.flightSpeed = mstep(CFG.flightSpeed, 2, null, null);
                } },
                { l: () => "Fly up/down: " + mnum(CFG.flightVerticalSpeed) + "  [-2]", a: () => {
                  CFG.flightVerticalSpeed = mstep(CFG.flightVerticalSpeed, -2, null, null);
                } },
                { l: () => "Fly up/down: " + mnum(CFG.flightVerticalSpeed) + "  [+2]", a: () => {
                  CFG.flightVerticalSpeed = mstep(CFG.flightVerticalSpeed, 2, null, null);
                } },
                { l: "Launch me up 20m", a: () => {
                  rpc.exports.launchVertical(20);
                } },
                {
                  l: () => "Stick readout: " + mnum(FLIGHTDBG.fwd, 2) + " / " + mnum(FLIGHTDBG.str, 2) + " / " + mnum(FLIGHTDBG.vert, 2),
                  a: () => {
                    rpc.exports.debugStickOnce();
                  }
                },
                { l: "-- REVERSE --" },
                { l: "REVERSE: reset all movement", a: () => {
                  rpc.exports.resetMove();
                } },
                { l: "REVERSE: flight off + gravity 1x", a: () => {
                  CFG.flightEnabled = false;
                  rpc.exports.setFlight(false);
                  rpc.exports.setGravityMod(1);
                  moveMods.gravity = 1;
                } },
                { l: "< Back", s: 0 }
              ],
              25: [
                { l: () => "Random action: " + (RANDLAST || "(pick one)"), a: () => {
                  doRandomThing();
                } },
                { l: "Surprise me x5", a: () => {
                  for (let i = 0; i < 5; i++) doRandomThing();
                } },
                { l: "-- SOUND --" },
                { l: "Random sound (world)", a: () => {
                  const c = safeClips();
                  if (c.length) {
                    const i = Math.floor(Math.random() * c.length);
                    menuToast("sound: " + i);
                    rpc.exports.playSound(i);
                  }
                } },
                { l: "-- LOOK --" },
                { l: "Random colour", a: () => {
                  rpc.exports.setNameColour(Math.random(), Math.random(), Math.random());
                } },
                { l: "Random size 0.5x-3x", a: () => {
                  const v2 = 0.5 + Math.random() * 2.5;
                  rpc.exports.setPlayerSize(v2);
                  MLIVE.psize = v2;
                } },
                { l: "Random gravity -2..3", a: () => {
                  const v2 = -2 + Math.random() * 5;
                  rpc.exports.setGravityMod(v2);
                  moveMods.gravity = v2;
                } },
                { l: "-- CHAOS --" },
                { l: "Chaos: 10 random cheats", a: () => {
                  chaosPreset(10);
                } },
                { l: "ALL cheats ON", a: () => {
                  MCHEAT_NAMES.forEach((c) => rpc.exports.setCheatFlag(c, true));
                } },
                { l: "ALL cheats OFF", a: () => {
                  rpc.exports.disableAllCheats();
                } },
                { l: "REVERSE: undo chaos", a: () => {
                  rpc.exports.reverseAll();
                } },
                { l: "< Back", s: 0 }
              ],
              26: [
                { l: () => "Menu version: " + (CFG.version || "?"), a: () => {
                } },
                { l: () => "Local build: " + (MENU_BUILD || "?"), a: () => {
                } },
                { l: () => "Injector: " + (globalThis.INJECTOR ? globalThis.INJECTOR.state : "not chained"), a: () => {
                  rpc.exports.checkForUpdates();
                } },
                { l: "Check gitlab for updates", a: () => {
                  rpc.exports.checkForUpdates();
                  menuToast("checking gitlab...");
                } },
                { l: () => "Cached version: " + (MLIVE.cachedVersion || "?"), a: () => {
                } },
                { l: "-- RUNTIME --" },
                { l: () => "FPS: " + (perf.fps ? perf.fps.toFixed(1) : "?") + "  menu " + mnum(perf.cost, 2) + "ms", a: () => {
                } },
                { l: () => "Last sweep: " + mnum(perf.sweepMs, 1) + "ms (" + (perf.sweepN || 0) + " reaped)", a: () => {
                } },
                { l: () => "IS objects: " + (MLIVE.objCount || "?"), a: () => {
                  rpc.exports.countMenuObjects();
                } },
                { l: () => "Fighters seen: " + (MLIVE.fighterCount || "?"), a: () => {
                } },
                { l: "-- FLOATING (MELON) STYLE --" },
                {
                  l: () => "Style 3 state: " + (MELON.built ? "built" : MELON.err ? "FAILED" : "not built"),
                  a: () => {
                    MELON.err = "reset by user";
                  }
                },
                {
                  l: () => MELON.err ? "!! " + MELON.err : "no error (checked " + (MELON.checks || 0) + "x)",
                  a: () => {
                    melonFrame();
                    MELON.checks = (MELON.checks || 0) + 1;
                  }
                },
                {
                  l: () => "Force rebuild floating menu (" + (MELON.rebuilds || 0) + "x)",
                  a: () => {
                    MELON.built = false;
                    MELON.err = "";
                    MELON.rebuilds = (MELON.rebuilds || 0) + 1;
                    melonFrame();
                  }
                },
                { l: "-- GAMES --" },
                { l: "Skip encounter", a: () => {
                  rpc.exports.completeEncounter();
                  menuToast("encounter complete");
                } },
                { l: "Win the run", a: () => {
                  rpc.exports.winRun();
                  menuToast("win run fired");
                } },
                { l: "Start next level", a: () => {
                  rpc.exports.nextLevel();
                } },
                { l: () => "Level index: " + MLIVE.buildIndex + "  [+1]", a: () => {
                  rpc.exports.setLevelAbsolute(MLIVE.buildIndex + 2);
                } },
                { l: "REVERSE: reset diagnostics", a: () => {
                  rpc.exports.resetMove();
                } },
                { l: "< Back", s: 0 }
              ],
              18: [
                {
                  l: () => svPage().err ? "!! " + svPage().err : "Saved values  p" + (svPage().page + 1) + "/" + svPage().pages + "  (" + svPage().total + ")",
                  a: () => {
                    const p = svPage();
                    rpc.exports.savedSetPage((p.page + 1) % p.pages);
                  }
                },
                {
                  l: () => "Step: " + mnum(svPage().step, 2) + "  [cycle]",
                  a: () => {
                    const st = svPage().step;
                    rpc.exports.savedSetStep(st === 1 ? 10 : st === 10 ? 0.1 : st === 0.1 ? 100 : 1);
                  }
                },
                { l: () => svRow(0), a: () => {
                  const r = svRows()[0];
                  if (r) rpc.exports.savedNudge(r.name, 1);
                } },
                { l: () => svRow(1), a: () => {
                  const r = svRows()[1];
                  if (r) rpc.exports.savedNudge(r.name, 1);
                } },
                { l: () => svRow(2), a: () => {
                  const r = svRows()[2];
                  if (r) rpc.exports.savedNudge(r.name, 1);
                } },
                { l: () => svRow(3), a: () => {
                  const r = svRows()[3];
                  if (r) rpc.exports.savedNudge(r.name, 1);
                } },
                { l: () => svRow(4), a: () => {
                  const r = svRows()[4];
                  if (r) rpc.exports.savedNudge(r.name, 1);
                } },
                { l: () => svRow(5), a: () => {
                  const r = svRows()[5];
                  if (r) rpc.exports.savedNudge(r.name, 1);
                } },
                { l: "REVERSE: restore saved values", a: () => {
                  rpc.exports.savedReverse();
                } },
                { l: "< Back", s: 0 }
              ],
              14: [
                { l: () => "Enemies alive: " + MLIVE.enemies, a: () => {
                } },
                { l: "-- NETWORK SPAWN GUN --" },
                { l: () => "Ammo: " + (MBOT_TYPE_NAMES[MBOTTYPE] || MBOT_TYPE_NAMES[0]) + "  [cycle]", a: () => {
                  MBOTTYPE = (MBOTTYPE + 1) % MBOT_TYPE_NAMES.length;
                } },
                { l: "FIRE: spawn enemy (networked)", a: () => {
                  const now = Date.now();
                  if (now - SPAWN_GUN_LAST < 650) {
                    menuToast("spawn gun recharging");
                    return;
                  }
                  SPAWN_GUN_LAST = now;
                  const result = rpc.exports.spawnBot(MBOTTYPE);
                  menuToast(result && result.ok
                    ? "network spawn fired: " + MBOT_TYPE_NAMES[MBOTTYPE]
                    : "spawn gun failed: " + (result && result.err || "unknown error"));
                } },
                { l: () => "Network: SpawnBot RPC  |  cooldown 0.65s", a: () => {
                } },
                { l: "Despawn all bots", a: () => {
                  rpc.exports.despawnBots();
                } },
                { l: "One-shot enemies: " + mbool(MLIVE.oneShot), a: () => {
                  MLIVE.oneShot = !MLIVE.oneShot;
                  if (MLIVE.oneShot) rpc.exports.oneShotEnemies();
                } },
                { l: "Kill all enemies", a: () => {
                  rpc.exports.killAllEnemies();
                } },
                { l: "Damage all enemies", a: () => {
                  rpc.exports.damageAllEnemies();
                } },
                { l: "Heal all enemies", a: () => {
                  rpc.exports.healAllEnemies();
                } },
                { l: "Set all to one faction", a: () => {
                  rpc.exports.setAllFaction("Enemy");
                } },
                { l: "< Back", s: 0 }
              ],
              16: [
                { l: () => "Colour: " + MNCOLORS[MNcolor].n, a: () => {
                  MNcolor = (MNcolor + 1) % MNCOLORS.length;
                } },
                { l: "Apply colour to MY plate", a: () => {
                  applyNameColor(MNCOLORS[MNcolor].c[0], MNCOLORS[MNcolor].c[1], MNCOLORS[MNcolor].c[2], false);
                } },
                { l: "Apply colour to ALL plates", a: () => {
                  applyNameColor(MNCOLORS[MNcolor].c[0], MNCOLORS[MNcolor].c[1], MNCOLORS[MNcolor].c[2], true);
                } },
                { l: () => "Name: " + (currentNameText() || "(none)"), a: () => {
                } },
                { l: "Pick name  [<]", a: () => {
                  MNname = (MNname - 1 + MNNAMES.length) % MNNAMES.length;
                } },
                { l: "Pick name  [>]", a: () => {
                  MNname = (MNname + 1) % MNNAMES.length;
                } },
                { l: () => 'Use "' + MNNAMES[MNname] + '"', a: () => {
                  const r = rpc.exports.setName(MNNAMES[MNname]);
                  writeNameToPlates(MNNAMES[MNname]);
                  menuToast(r && r.networked ? "name synced to Photon" : "name set locally; network sync unavailable");
                } },
                { l: "Use my saved name", a: () => {
                  rpc.exports.setName(savedName || MNNAMES[MNname]);
                } },
                { l: () => "Lock name: " + (MNFD.locked ? mbool(true) : mbool(false)), a: () => {
                  const on = !MNFD.locked;
                  rpc.exports.setNameLock(on ? savedName || MNNAMES[MNname] : "");
                  if (on) rpc.exports.setName(savedName || MNNAMES[MNname]);
                } },
                { l: "Name diagnostics", a: () => {
                  const d = rpc.exports.nameDiag();
                  menuToast("drivers " + d.found + " | mine " + (d.mine || "?") + (d.err ? " | " + d.err : ""));
                } },
                { l: "Scan nameplates (diag)", a: () => {
                  const t = nameplateTargets();
                  menuToast("nameplates: " + t.length);
                } },
                { l: "< Back", s: 0 }
              ],
              17: [
                // These used to live on page 0, which made the main list twice as
                // long as it needed to be and mixed appearance settings in with
                // gameplay ones. They belong here.
                { l: "-- PANEL & STYLE --" },
                {
                  l: () => "Title: " + (CFG.menuTitle || "(none)") + "  (tap=cycle)",
                  a: () => {
                    const r = applyMenuTitle(TITLE_PRESETS[(TITLE_PRESET_I + 1) % TITLE_PRESETS.length]);
                    menuToast("title: " + r.title);
                  }
                },
                { l: "Type a custom title...", a: () => {
                  const r = promptForTitle();
                  if (!r.ok) menuToast("title: " + r.err);
                } },
                {
                  l: () => "Reset title  (currently: " + TITLE_PRESET_I + "/" + TITLE_PRESETS.length + ")",
                  a: () => {
                    const r = applyMenuTitle("hamburbur client");
                    menuToast("title: " + r.title);
                  }
                },
                { l: () => "Menu style: " + UINAME[uiMode], a: () => {
                  setUiMode((uiMode + 1) % 4);
                } },
                { l: () => "Pointer dots: " + mbool(WristUI.isDotOn()), a: () => {
                  const on = !WristUI.isDotOn();
                  WristUI.setDot(on);
                  menuToast("pointer dots: " + (on ? "on" : "off"));
                } },
                { l: "Dock: left menu=left wrist", a: () => {
                  wristBones();
                  WristUI.snapTo("left");
                  if (WristRight) WristRight.snapTo("right");
                } },
                { l: "Dock: swapped", a: () => {
                  wristBones();
                  WristUI.snapTo("right");
                  if (WristRight) WristRight.snapTo("left");
                } },
                { l: () => "Players panel: " + mbool(rightPanelWanted), a: () => {
                  rightPanelWanted = !rightPanelWanted;
                  mVisApplied = null;
                } },
                { l: () => "Allow negative values: " + mbool(mAllowNeg), a: () => {
                  mAllowNeg = !mAllowNeg;
                } },
                { l: "Face: turn left 15", a: () => {
                  WristUI.nudgeFace(1, -15);
                } },
                { l: "Face: turn right 15", a: () => {
                  WristUI.nudgeFace(1, 15);
                } },
                { l: "-- APPEARANCE --" },
                { l: () => "Theme: " + THEMEPRE[MNpre].n, a: () => {
                  applyThemePreset(MNpre + 1);
                } },
                { l: "Theme: [<]", a: () => {
                  applyThemePreset(MNpre - 1);
                } },
                { l: "Theme: [>]", a: () => {
                  applyThemePreset(MNpre + 1);
                } },
                { l: () => "Opacity " + mMetric("opacity", 2) + "  [-]", a: () => {
                  bumpOpacity(-1);
                } },
                { l: () => "Opacity " + mMetric("opacity", 2) + "  [+]", a: () => {
                  bumpOpacity(1);
                } },
                { l: () => "Text size " + mMetric("font", 0) + "  [-]", a: metricAction("font", -1) },
                { l: () => "Text size " + mMetric("font", 0) + "  [+]", a: metricAction("font", 1) },
                { l: () => "Title size " + mMetric("titleFont", 0) + "  [-]", a: metricAction("titleFont", -1) },
                { l: () => "Title size " + mMetric("titleFont", 0) + "  [+]", a: metricAction("titleFont", 1) },
                { l: () => "Row height " + mMetric("rowH", 0) + "  [-]", a: metricAction("rowH", -1) },
                { l: () => "Row height " + mMetric("rowH", 0) + "  [+]", a: metricAction("rowH", 1) },
                { l: () => "Panel size " + mMetric("panel", 4) + "  [-]", a: metricAction("panel", -1) },
                { l: () => "Panel size " + mMetric("panel", 4) + "  [+]", a: metricAction("panel", 1) },
                { l: () => {
                  const i = typeof globalThis !== "undefined" ? globalThis.INJECTOR : null;
                  return "Update: " + (i ? i.state : "not chained");
                }, a: () => {
                  rpc.exports.checkForUpdates();
                } },
                { l: "CHECK FOR UPDATES NOW", a: () => {
                  rpc.exports.checkForUpdates();
                } },
                { l: "Reset appearance", a: () => {
                  WristTheme.reset();
                  if (!tryRelayout()) uiBuildPending = true;
                } },
                // Placement is remembered automatically on every rebuild (see
                // prefsOffset in wrist_ui.js). These make it explicit and give a way
                // back to the built-in offset.
                { l: "Save menu position", a: () => {
                  try {
                    WristUI.rememberPlacement();
                    menuToast("position saved");
                  } catch (e) {
                    menuToast("save failed");
                  }
                } },
                { l: "Reset menu position", a: () => {
                  try {
                    WristUI.forgetPlacement();
                    WristUI.snapTo("left");
                    menuToast("position reset");
                  } catch (e) {
                    menuToast("reset failed");
                  }
                } },
                { l: "-- KEY --" },
                // Pure readouts -- deliberately inert, like the other status rows.
                { l: () => {
                  const ks = typeof globalThis !== "undefined" ? globalThis.KS : null;
                  if (!ks) return "Key: (not loaded)";
                  if (!ks.decision) return "Key: (checking...)";
                  if (ks.decision.code === "NO_KEY") return "Key: not entered";
                  if (ks.allow) return "Key: active";
                  return "Key: BLOCKED " + ks.decision.code;
                }, a: () => {
                } },
                { l: () => "Device id: " + (typeof globalThis !== "undefined" && globalThis.KS && globalThis.KS.local ? String(globalThis.KS.local.device || "?").slice(0, 8) : "?"), a: () => {
                } },
                { l: "Enter key (VR keyboard)", a: () => {
                  const r = promptForKey();
                  if (!r.ok) menuToast("key: " + r.err);
                } },
                { l: "Check gitlab for key", a: () => {
                  try {
                    rpc.exports.checkKey();
                  } catch (e) {
                  }
                  menuToast("checking gitlab...");
                } },
                { l: "< Back", s: 0 }
              ],
              15: [
                // Mirrors IronstrikeMods RPC.cs RpcListItems/RpcCfgItems: a list
                // where [OK] means "we have seen this one fire" and [S] means it
                // has spoof overrides. Without the seen-count the list looked
                // identical whether or not anything was actually being recorded.
                { l: () => "[>] " + rpcNameAt(MRPCCUR), a: () => {
                  const n = Math.max(1, rpc.exports.getRpcNames().length);
                  MRPCCUR = (MRPCCUR + 1) % n;
                } },
                { l: () => "[<] " + rpcNameAt(MRPCCUR), a: () => {
                  const n = Math.max(1, rpc.exports.getRpcNames().length);
                  MRPCCUR = (MRPCCUR - 1 + n) % n;
                } },
                { l: () => "   seen x" + rpcSeenText(rpcNameAt(MRPCCUR)), a: () => {
                } },
                { l: () => "   last: " + rpcLastText(rpcNameAt(MRPCCUR)), a: () => {
                } },
                { l: ">>> FIRE (last params) <<<", a: () => {
                  const r = rpc.exports.fireRpc(rpcNameAt(MRPCCUR), []);
                  menuToast(r && r.ok ? "fired" : "failed: " + (r && r.err || "?"));
                } },
                { l: ">>> FIRE (with spoofs) <<<", a: () => {
                  const r = rpc.exports.fireRpc(rpcNameAt(MRPCCUR), null, true);
                  menuToast(r && r.ok ? "fired" : "failed: " + (r && r.err || "?"));
                } },
                { l: ">>> PARAM EDITOR <<<", s: 24 },
                { l: "Spoof first param +1", a: () => {
                  rpc.exports.spoofParam(rpcNameAt(MRPCCUR), 0, 1);
                } },
                { l: "Load last -> spoofs", a: () => {
                  rpc.exports.loadLastIntoSpoofs(rpcNameAt(MRPCCUR));
                } },
                { l: "REVERT this RPC", a: () => {
                  rpc.exports.revertRpc(rpcNameAt(MRPCCUR));
                  menuToast("reverted");
                } },
                { l: "Clear spoofs (all)", a: () => {
                  rpc.exports.clearSpoofs();
                  menuToast("cleared");
                } },
                { l: "< Back", s: 0 }
              ],
              // Per-parameter editor. Mirrors RpcSpoofParamItems: step the value,
              // set it, or clear it back to whatever the game last sent.
              // NOTE: every row whose label shows a live value MUST use the lazy
              // `l: () => ...` form. An eager `l: "x " + f()` is evaluated once when
              // the MI literal is built, so the text freezes at its startup value while
              // the action underneath keeps working -- the row looks completely dead.
              // The six metric rows below shipped that way; the offline suite caught it.
              20: [
                { l: "-- ARMOR / HELM / TINT --" },
                { l: () => "Piece: " + (MARM.kind === "helm" ? "HELM" : "ARMOR"), a: () => { MARM.kind = MARM.kind === "helm" ? "armor" : "helm"; MARM.list = null; } },
                { l: () => (MARM.kind === "helm" ? "Helm" : "Armor") + ": " + marmName() + "  [<]", a: () => { stepMarm(-1); } },
                { l: () => (MARM.kind === "helm" ? "Helm" : "Armor") + ": " + marmName() + "  [>]", a: () => { stepMarm(1); } },
                { l: () => "GIVE " + (MARM.kind === "helm" ? "helm" : "armor"), a: () => {
                  const r = rpc.exports.giveArmorKit(MARM.kind, marmId());
                  menuToast(r && r.ok ? "gave " + (r.enum || marmName()) : "failed: " + (r && r.err || "unknown error"));
                } },
                { l: () => "Real asset names: " + mbool(MARM.assetNames), a: () => {
                  MARM.assetNames = !MARM.assetNames; MARM.list = null;
                  const count = marmRows().length;
                  menuToast(count + " " + (MARM.kind === "helm" ? "helms" : "armor sets") + (MARM.assetNames ? " -- reading game assets" : " -- enum names"));
                } },
                { l: "-- COLOUR PER PLATE --" },
                { l: () => "Body tint: " + GameEnums.ArmorTintType.nameOf(MARM.body) + "  [<]", a: () => { MARM.body = mstep(MARM.body, -1, GameEnums.ArmorTintType.min, GameEnums.ArmorTintType.max); } },
                { l: () => "Body tint: " + GameEnums.ArmorTintType.nameOf(MARM.body) + "  [>]", a: () => { MARM.body = mstep(MARM.body, 1, GameEnums.ArmorTintType.min, GameEnums.ArmorTintType.max); } },
                { l: () => "Trim tint: " + GameEnums.ArmorTintType.nameOf(MARM.trim) + "  [<]", a: () => { MARM.trim = mstep(MARM.trim, -1, GameEnums.ArmorTintType.min, GameEnums.ArmorTintType.max); } },
                { l: () => "Trim tint: " + GameEnums.ArmorTintType.nameOf(MARM.trim) + "  [>]", a: () => { MARM.trim = mstep(MARM.trim, 1, GameEnums.ArmorTintType.min, GameEnums.ArmorTintType.max); } },
                { l: () => "Pin tints (reapply every frame): " + mbool(ARMOR_TINT_LOCK.active), a: () => {
                  ARMOR_TINT_LOCK.active = !ARMOR_TINT_LOCK.active;
                  ARMOR_TINT_LOCK.lastFrame = -1;
                  menuToast(ARMOR_TINT_LOCK.active ? "per-frame local tint reapply ON" : "per-frame tint reapply OFF");
                } },
                { l: "Apply tints (lobby sync)", a: () => {
                  const local = rpc.exports.applyArmorTints(MARM.body, MARM.trim);
                  if (!local || !local.ok) { menuToast("local tint failed: " + (local && local.err || "unknown error")); return; }
                  const network = rpc.exports.applyNetworkArmor({ startBodyMat: MARM.body, startTrimMat: MARM.trim });
                  menuToast(network && network.ok
                    ? "tints applied + appearance sync invoked: " + local.body + " / " + local.trim
                    : "local tint applied, but lobby sync failed: " + (network && network.err || "unknown error"));
                } },
                { l: "-- REVERT --" },
                { l: "Remove armor only", a: () => { const r = rpc.exports.clearArmorKit("armor"); menuToast("cleared " + JSON.stringify(r && r.cleared || [])); } },
                { l: "Remove helm only", a: () => { const r = rpc.exports.clearArmorKit("helm"); menuToast("cleared " + JSON.stringify(r && r.cleared || [])); } },
                { l: "Remove ALL armor + helm", a: () => { const r = rpc.exports.clearArmorKit("both"); menuToast("cleared " + JSON.stringify(r && r.cleared || [])); } },
                { l: "< Back", s: 0 }
              ],
              24: [
                { l: () => "Param for " + rpcNameAt(MRPCCUR), a: () => {
                } },
                ...(() => {
                  const rows = [];
                  let sch = [];
                  try {
                    sch = rpc.exports.getRpcSchema && rpc.exports.getRpcSchema()[rpcNameAt(MRPCCUR)] || [];
                  } catch (e) {
                  }
                  for (let i = 0; i < sch.length; i++) {
                    const pi = i, spec = sch[i] || {};
                    rows.push({ l: () => (spec.n || "arg" + pi) + " (" + (spec.t || "?") + ")  [-1]", a: () => {
                      rpc.exports.bumpSpoof(rpcNameAt(MRPCCUR), pi, -1);
                    } });
                    rows.push({ l: () => (spec.n || "arg" + pi) + " (" + (spec.t || "?") + ")  [+1]", a: () => {
                      rpc.exports.bumpSpoof(rpcNameAt(MRPCCUR), pi, 1);
                    } });
                  }
                  rows.push({ l: "REVERT this RPC's spoofs", a: () => {
                    rpc.exports.revertRpc(rpcNameAt(MRPCCUR));
                    menuToast("reverted");
                  } });
                  rows.push({ l: "< Back", s: 15 });
                  return rows;
                })()
              ],
              30: [
                { l: "-- LOCAL RIG PRESETS --" },
                { l: "Spas rig (1.35x shoulders)", a: () => { const r = rpc.exports.setLocalRigPreset("spas"); menuToast(r && r.ok ? "Spas rig applied locally" : "rig preset failed: " + (r && r.err || "unknown error")); } },
                { l: "Long arms (1.75x shoulders)", a: () => { const r = rpc.exports.setLocalRigPreset("long"); menuToast(r && r.ok ? "long arms applied locally" : "rig preset failed: " + (r && r.err || "unknown error")); } },
                { l: "Really long arms (2.5x shoulders)", a: () => { const r = rpc.exports.setLocalRigPreset("reallylong"); menuToast(r && r.ok ? "really long arms applied locally" : "rig preset failed: " + (r && r.err || "unknown error")); } },
                { l: "Restore original rig", a: () => { const r = rpc.exports.resetLocalRigPreset(); menuToast(r && r.ok ? "original local rig restored" : "restore failed: " + (r && r.err || "no saved rig baseline")); } },
                { l: "< Back", s: 0 }
              ],
              27: [
                {
                  l: () => 'Filter: "' + (MSCAN.filter || "(none)") + '"',
                  a: () => {
                    promptForText("Class filter", MSCAN.filter || "", function(t) {
                      MSCAN.filter = t;
                      MSCAN.pick = 0;
                      mscanRun();
                      render();
                    });
                  }
                },
                { l: "Clear filter", a: () => {
                  MSCAN.filter = "";
                  MSCAN.pick = 0;
                  mscanRun();
                  render();
                } },
                { l: () => "Matches: " + MSCAN.shown + (MSCAN.err ? "  !! " + MSCAN.err : ""), a: () => {
                } },
                { l: "-- QUICK TARGETS --" },
                { l: () => "Go to: " + (MSCAN_PRESETS[MSCAN.field] || "-"), a: () => {
                  MSCAN.field = (MSCAN.field + 1) % MSCAN_PRESETS.length;
                } },
                { l: "Open quick target", a: () => {
                  const want = MSCAN_PRESETS[(MSCAN.field - 1 + MSCAN_PRESETS.length) % MSCAN_PRESETS.length];
                  MSCAN.filter = want;
                  MSCAN.pick = 0;
                  mscanRun();
                  render();
                  menuToast("scanning " + want);
                } },
                { l: "-- CLASSES --" },
                {
                  l: () => "Class  [" + (MSCAN.shown ? MSCAN.pick + 1 : 0) + "/" + MSCAN.shown + "]  [<]",
                  a: () => {
                    mscanRun();
                    MSCAN.pick = mstep(MSCAN.pick, -1, 0, Math.max(0, MSCAN.shown - 1));
                    mscanFields();
                    render();
                  }
                },
                {
                  l: () => "Class  [" + (MSCAN.shown ? MSCAN.pick + 1 : 0) + "/" + MSCAN.shown + "]  [>]",
                  a: () => {
                    mscanRun();
                    MSCAN.pick = mstep(MSCAN.pick, 1, 0, Math.max(0, MSCAN.shown - 1));
                    mscanFields();
                    render();
                  }
                },
                { l: () => "Selected: " + (MSCAN.cls ? MSCAN.cls.name : "(none)"), a: () => {
                } },
                { l: () => "Rescan", a: () => {
                  mscanRun();
                  mscanFields();
                  menuToast("classes: " + MSCAN.shown);
                } },
                { l: "-- FIELDS --" },
                { l: () => "Field  [<]", a: () => {
                  const f = mscanFields();
                  MSCAN.field = mstep(MSCAN.field, -1, 0, Math.max(0, f.length - 1));
                  render();
                } },
                { l: () => "Field  [>]", a: () => {
                  const f = mscanFields();
                  MSCAN.field = mstep(MSCAN.field, 1, 0, Math.max(0, f.length - 1));
                  render();
                } },
                { l: () => {
                  const f = mscanFields();
                  const c = f[MSCAN.field];
                  return c ? "  " + c.name + " : " + c.type + "  @" + c.offset : "  (no fields)";
                }, a: () => {
                } },
                {
                  l: () => {
                    const f = mscanFields();
                    const c = f[MSCAN.field];
                    return c ? "Copy: " + c.name : "Copy: -";
                  },
                  a: () => {
                    const c = mscanFields()[MSCAN.field];
                    if (c) menuToast(c.type + " " + c.name + " = " + c.offset);
                  }
                },
                { l: "Show methods instead", a: () => {
                  if (!MSCAN.cls) {
                    menuToast("no class");
                    return;
                  }
                  const ms = rpc.exports.scanClassMethods(MSCAN.cls.name) || [];
                  menuToast(MSCAN.cls.name + ": " + ms.length + " methods");
                } },
                { l: "< Back", s: 0 }
              ]
            };
            function skCatIds() {
              try {
                const c = rpc.exports.getSkillCategories()[MSKCAT];
                return c && c.ids ? c.ids : [1];
              } catch (e) {
                return [1];
              }
            }
            function skCatId(i) {
              const a = skCatIds();
              return a[Math.max(0, Math.min(a.length - 1, i))];
            }
            function skCatName() {
              try {
                return rpc.exports.getSkillCategories()[MSKCAT].name;
              } catch (e) {
                return "?";
              }
            }
            function skPickName() {
              const s = MLIVE.skills[MSKILLPICK];
              if (!s) return "(none)";
              return s.name + (s.level === null ? "" : " Lv" + s.level) + (s.enhanced ? "+" : "");
            }
            function rpcNameAt(i) {
              try {
                const n = rpc.exports.getRpcNames();
                return n[Math.max(0, Math.min(n.length - 1, i))] || "?";
              } catch (e) {
                return "?";
              }
            }
            function rpcSeenText(name) {
              try {
                return String(rpc.exports.getRpcSeenCount ? rpc.exports.getRpcSeenCount(name) : 0);
              } catch (e) {
                return "0";
              }
            }
            function rpcLastText(name) {
              try {
                const l = rpc.exports.getRpcLastParams()[name];
                if (!l) return "(never fired)";
                const parts = [];
                for (const k in l) {
                  let v2 = l[k];
                  if (typeof v2 === "string" && v2.length > 12) v2 = v2.slice(0, 12) + "...";
                  parts.push(k + "=" + v2);
                }
                return parts.length ? parts.slice(0, 3).join(" ") : "(none)";
              } catch (e) {
                return "?";
              }
            }
            function safeClips() {
              try {
                return rpc.exports.getSoundClips() || [];
              } catch (e) {
                return [];
              }
            }
            function weaponRecord(id) {
              const list = WPNAMES;
              if (!list) return null;
              for (let i = 0; i < list.length; i++) {
                if (list[i].id === Number(id)) return list[i];
              }
              return null;
            }
            function stepWeapon(dir) {
              try {
                const list = rpc.exports.weaponList(false);
                if (!list || !list.length) {
                  MLIVE.weaponName = "(none found)";
                  return;
                }
                let idx = 0;
                for (let i = 0; i < list.length; i++) if (list[i].id === CFG.selectedMainWeapon) idx = i;
                idx = (idx + dir + list.length) % list.length;
                CFG.selectedMainWeapon = list[idx].id;
                MLIVE.weaponName = list[idx].name;
                try {
                  saveCfg();
                } catch (e) {
                }
              } catch (e) {
                MLIVE.weaponName = "err: " + e.message;
              }
            }
            function giveSelectedWeapon() {
              rpc.exports.giveWeaponSafe(CFG.selectedMainWeapon);
            }
            function menuToast(msg) {
              wristIntentText = String(msg);
            }
            function refreshLive(force) {
              try {
                const c = rpc.exports.getFullCurrency();
                if (c) MLIVE.cur = c;
              } catch (e) {
              }
              try {
                MLIVE.cheats = rpc.exports.getCheatFlags() || {};
              } catch (e) {
              }
              try {
                MLIVE.skills = fighter && !fighter.isNull() ? fighterSkills(fighter) : [];
              } catch (e) {
              }
              try {
                const e2 = rpc.exports.getEnemies();
                MLIVE.enemies = e2 && e2.count !== void 0 ? e2.count : Array.isArray(e2) ? e2.length : 0;
              } catch (e) {
              }
              try {
                MLIVE.freeSkills = rpc.exports.getStatus().freeSkills;
              } catch (e) {
              }
              try {
                const w = rpc.exports.getWeapons();
                MLIVE.hasMain = !!w.main;
                MLIVE.hasOff = !!w.off;
              } catch (e) {
              }
              try {
                const h = rpc.exports.getHeight();
                if (h && h.height !== void 0) MLIVE.height = h.height;
              } catch (e) {
              }
              try {
                const s = rpc.exports.getScale();
                if (s) MLIVE.psize = s.x;
              } catch (e) {
              }
              try {
                const sl = rpc.exports.getSceneList();
                if (sl && sl[MSCENECUR]) MLIVE.sceneName = sl[MSCENECUR].name;
              } catch (e) {
              }
              try {
                const b = rpc.exports.getCurrentBuildIndex();
                if (b !== null && b !== void 0) MLIVE.buildIndex = b;
              } catch (e) {
              }
              if (!MSND.length) {
                try {
                  MSND = safeClips();
                } catch (e) {
                }
              }
            }
            var MENU_BUILD = "20261004-gmlw";
            var lastTitleApplied = null;
            var TITLE_PRESETS = ["Spiffy client", "hamburbur client", "IRONSTRIKE", "debug"];
            var TITLE_PRESET_I = 0;
            function applyMenuTitle(text) {
              const t = String(text === void 0 || text === null ? "" : text).slice(0, 40);
              CFG.menuTitle = t;
              for (let i = 0; i < TITLE_PRESETS.length; i++) if (TITLE_PRESETS[i] === t) TITLE_PRESET_I = i;
              try {
                saveCfg();
              } catch (e) {
              }
              lastTitleApplied = null;
              return { ok: true, title: t };
            }
            var kbDelegates = null;
            var kbPending = null;
            function actionStringClass() {
              try {
                return Il2Cpp.corlib.class("System.Action`1").inflate(Il2Cpp.corlib.class("System.String"));
              } catch (e) {
                return null;
              }
            }
            function promptForText(title, initial, done) {
              if (!GA) {
                menuToast("not ready");
                return { ok: false, err: "no assembly" };
              }
              try {
                const kb = GA.image.class("VRKeyboard");
                const inst = kb.field("<Instance>k__BackingField").value;
                if (!inst || inst.isNull()) return { ok: false, err: "no VRKeyboard" };
                const A1 = actionStringClass();
                if (!A1) return { ok: false, err: "no Action<string>" };
                if (!kbDelegates) {
                  const A0 = Il2Cpp.corlib.class("System.Action");
                  kbDelegates = {
                    finish: Il2Cpp.delegate(A1, function(s) {
                      let txt = "";
                      try {
                        txt = Il2Cpp.stringNew(s).toString();
                      } catch (e) {
                      }
                      const cb = kbPending;
                      kbPending = null;
                      if (cb) {
                        try {
                          cb(txt);
                        } catch (e) {
                          menuToast("prompt: " + e.message);
                        }
                      }
                    }),
                    back: Il2Cpp.delegate(A0, function() {
                      kbPending = null;
                    })
                  };
                }
                kbPending = done;
                inst.method("Show", 3).invoke(
                  Il2Cpp.string(title + (initial ? " (" + initial + ")" : "")),
                  kbDelegates.finish,
                  kbDelegates.back
                );
                return { ok: true };
              } catch (e) {
                kbPending = null;
                return { ok: false, err: e.message };
              }
            }
            function promptForTitle() {
              return promptForText("Set menu title", CFG.menuTitle || "", function(txt) {
                applyMenuTitle(txt.trim() || "hamburbur client");
                menuToast("title: " + CFG.menuTitle);
              });
            }
            var kbKeyDelegates = null;
            function promptForKey() {
              if (!GA) {
                menuToast("not ready");
                return { ok: false, err: "no assembly" };
              }
              try {
                const kb = GA.image.class("VRKeyboard");
                const inst = kb.field("<Instance>k__BackingField").value;
                if (!inst || inst.isNull()) return { ok: false, err: "no VRKeyboard" };
                const A1 = actionStringClass();
                if (!A1) return { ok: false, err: "no Action<string>" };
                if (!kbKeyDelegates) {
                  const A0 = Il2Cpp.corlib.class("System.Action");
                  kbKeyDelegates = {
                    finish: Il2Cpp.delegate(A1, function(sv) {
                      let txt = "";
                      try {
                        txt = Il2Cpp.stringNew(sv).toString();
                      } catch (e) {
                      }
                      let r = null;
                      try {
                        const ks = typeof globalThis !== "undefined" ? globalThis.KS : null;
                        if (ks && typeof ks.setKey === "function") r = ks.setKey(txt.trim());
                      } catch (e) {
                        r = { ok: false, err: e.message };
                      }
                      if (r) menuToast(r.ok ? "key saved: " + String(r.key || "") : "bad key: " + r.err);
                    }),
                    back: Il2Cpp.delegate(A0, function() {
                    })
                  };
                }
                inst.method("Show", 3).invoke(
                  Il2Cpp.string("Enter mod key"),
                  kbKeyDelegates.finish,
                  kbKeyDelegates.back
                );
                return { ok: true };
              } catch (e) {
                return { ok: false, err: e.message };
              }
            }
            var FLIGHTDBG = { fwd: 0, str: 0, vert: 0, ticks: 0, moves: 0 };
            var RANDLAST = "";
            function doRandomThing() {
              const acts = [
                ["gravity", () => {
                  const v2 = -2 + Math.random() * 5;
                  rpc.exports.setGravityMod(v2);
                  moveMods.gravity = v2;
                  return "gravity " + mnum(v2, 2) + "x";
                }],
                ["size", () => {
                  const v2 = 0.5 + Math.random() * 2.5;
                  rpc.exports.setPlayerSize(v2);
                  MLIVE.psize = v2;
                  return "size " + mnum(v2, 2) + "x";
                }],
                ["height", () => {
                  const v2 = -2 + Math.random() * 8;
                  rpc.exports.setPlayerHeight(v2);
                  MLIVE.height = v2;
                  return "height " + mnum(v2, 2) + "m";
                }],
                ["teleport", () => {
                  rpc.exports.teleportRandom();
                  return "teleported";
                }],
                ["sound", () => {
                  const c = safeClips();
                  if (!c.length) return "no clips";
                  const i = Math.floor(Math.random() * c.length);
                  rpc.exports.playSound(i);
                  return "sound #" + i;
                }],
                ["cheat", () => {
                  const c = MCHEAT_NAMES[Math.floor(Math.random() * MCHEAT_NAMES.length)];
                  const on = Math.random() < 0.5;
                  rpc.exports.setCheatFlag(c, on);
                  return c + "=" + on;
                }],
                ["speed", () => {
                  speedMult = mstep(1 + Math.random() * 4, -0.25, 0.1, 10);
                  rpc.exports.setSpeed(speedMult);
                  return "speed " + mnum(speedMult, 2) + "x";
                }],
                ["colour", () => {
                  rpc.exports.setNameColour(Math.random(), Math.random(), Math.random());
                  return "colour changed";
                }]
              ];
              const a = acts[Math.floor(Math.random() * acts.length)];
              try {
                RANDLAST = a[1]();
              } catch (e) {
                RANDLAST = a[0] + " failed: " + e.message;
              }
              try {
                saveCfg();
              } catch (e) {
              }
              menuToast(RANDLAST);
              return RANDLAST;
            }
            function chaosPreset(n) {
              const picked = [];
              for (let i = 0; i < (n || 10); i++) {
                const c = MCHEAT_NAMES[Math.floor(Math.random() * MCHEAT_NAMES.length)];
                if (picked.indexOf(c) < 0) picked.push(c);
              }
              picked.forEach((c) => {
                try {
                  rpc.exports.setCheatFlag(c, true);
                } catch (e) {
                }
              });
              RANDLAST = "chaos: " + picked.length + " cheats";
              menuToast(RANDLAST);
              return picked;
            }
            var curM = 0;
            var selI = 0;
            var mVis = false;
            var yW = false;
            var aW = false;
            var bW = false;
            var lastWristText = "";
            var wristLastWritten = null;
            var navDirLast = 0;
            var navRepeat = 0;
            function menuStep(dir) {
              const it = MI[curM];
              if (!it || !it.length) return;
              const vis = Math.min(MENU_VISIBLE_ROWS, it.length);
              const n = Math.max(0, Math.min(Math.max(0, it.length - vis), uiScroll + dir));
              if (n === uiScroll) return;
              uiScroll = n;
              selI = n;
              navRepeat = 0;
              render();
              if (uiMode >= 1) syncButtons();
            }
            var wristIntentText = null;
            var wristIntentVisible = false;
            function updateWrist(text) {
              wristIntentText = String(text === void 0 || text === null ? "" : text);
              lastWristText = wristIntentText;
              wristIntentVisible = wristIntentText.length > 0;
            }
            var sfxManager = null;
            var SFX_CLIPS_OFF = 24;
            function findSFX() {
              if (sfxManager && !sfxManager.isNull()) return sfxManager;
              try {
                const SFxM = GA.image.class("SoundFXManager");
                if (SFxM) {
                  const inst = SFxM.field("<Instance>k__BackingField").value;
                  if (inst && !inst.isNull()) {
                    sfxManager = inst;
                    return inst;
                  }
                }
              } catch (e) {
              }
              return null;
            }
            var sfxPlayMethod = null;
            var sfxPlayAtLoc = null;
            var sfxClips = null;
            function allAudioClips() {
              if (sfxClips) return sfxClips;
              sfxClips = [];
              try {
                const SFX = GA.image.class("SoundFX");
                const t = UnityIcall.typeObjectFor(SFX.handle);
                if (t && !t.isNull()) {
                  const arr = UnityIcall.findObjectsByType(t, 1);
                  const n = UnityIcall.arrayLength(arr);
                  const clipOff = SFX.field("clips").offset;
                  for (let i = 0; i < n; i++) {
                    const o = UnityIcall.arrayAt(arr, i);
                    if (o.isNull()) continue;
                    let owner = "";
                    try {
                      owner = UnityIcall.readName(o);
                    } catch (e) {
                    }
                    const list = o.add(clipOff).readPointer();
                    if (list.isNull()) continue;
                    const len = list.add(24).readU64().toNumber();
                    for (let k = 0; k < len && k < 16; k++) {
                      const c = list.add(32 + k * 8).readPointer();
                      if (c.isNull()) continue;
                      let nm = "?";
                      try {
                        nm = UnityIcall.readName(c);
                      } catch (e) {
                      }
                      sfxClips.push({ ptr: c, name: nm, group: owner });
                    }
                  }
                }
              } catch (e) {
              }
              try {
                const holders = ["FX", "GestureMagicSystem", "LocalPlayerFighterDriver", "Pointer"];
                for (let h = 0; h < holders.length; h++) {
                  let cls = null;
                  try {
                    cls = GA.image.tryClass(holders[h]);
                  } catch (e) {
                    continue;
                  }
                  if (!cls) continue;
                  const sfxFields = cls.fields.filter((f) => f.type.name === "SoundFX");
                  if (!sfxFields.length) continue;
                  const t = UnityIcall.typeObjectFor(cls.handle);
                  if (!t || t.isNull()) continue;
                  const arr = UnityIcall.findObjectsByType(t, 1);
                  const n = UnityIcall.arrayLength(arr);
                  for (let i = 0; i < n; i++) {
                    const o = UnityIcall.arrayAt(arr, i);
                    if (o.isNull()) continue;
                    for (let c = 0; c < sfxFields.length; c++) {
                      const asset = o.add(sfxFields[c].offset).readPointer();
                      if (asset.isNull()) continue;
                      const list = asset.add(SFX_CLIPS_OFF).readPointer();
                      if (list.isNull()) continue;
                      const len = list.add(24).readU64().toNumber();
                      for (let k = 0; k < len && k < 16; k++) {
                        const clip = list.add(32 + k * 8).readPointer();
                        if (clip.isNull()) continue;
                        if (sfxClips.some((x) => x.ptr.equals(clip))) continue;
                        let nm = "?";
                        try {
                          nm = UnityIcall.readName(clip);
                        } catch (e) {
                        }
                        sfxClips.push({
                          ptr: clip,
                          name: nm,
                          group: holders[h] + "." + sfxFields[c].name,
                          // Keep the asset so world playback can go through
                          // SoundFX.PlayAtLocation, which other players hear.
                          sfx: asset
                        });
                      }
                    }
                  }
                }
              } catch (e) {
              }
              try {
                const holders = ["Music", "DialogueLine", "GodTotem"];
                for (let h = 0; h < holders.length; h++) {
                  let cls = null;
                  try {
                    cls = GA.image.class(holders[h]);
                  } catch (e) {
                    continue;
                  }
                  if (!cls) continue;
                  const clipFields = cls.fields.filter((f) => f.type.name === "UnityEngine.AudioClip");
                  if (!clipFields.length) continue;
                  const t = UnityIcall.typeObjectFor(cls.handle);
                  const arr = UnityIcall.findObjectsByType(t, 1);
                  const n = UnityIcall.arrayLength(arr);
                  for (let i = 0; i < n; i++) {
                    const o = UnityIcall.arrayAt(arr, i);
                    if (o.isNull()) continue;
                    for (let c = 0; c < clipFields.length; c++) {
                      const cp = o.add(clipFields[c].offset).readPointer();
                      if (cp.isNull()) continue;
                      if (sfxClips.some((x) => x.ptr.equals(cp))) continue;
                      let nm = "?";
                      try {
                        nm = UnityIcall.readName(cp);
                      } catch (e) {
                      }
                      sfxClips.push({ ptr: cp, name: holders[h] + "." + clipFields[c].name + " (" + nm + ")", group: holders[h] });
                    }
                  }
                }
              } catch (e) {
              }
              try {
                const AM = Il2Cpp.domain.assembly("UnityEngine.AudioModule");
                const clip = AM.image.class("UnityEngine.AudioClip");
                const t = UnityIcall.typeObjectFor(clip.handle);
                if (!t || t.isNull()) return sfxClips;
                const arr = UnityIcall.findObjectsByType(t, 1);
                const n = UnityIcall.arrayLength(arr);
                for (let i = 0; i < n && i < 300; i++) {
                  const c = UnityIcall.arrayAt(arr, i);
                  if (c.isNull()) continue;
                  if (sfxClips.some((x) => x.ptr.equals(c))) continue;
                  let nm = "<null>";
                  try {
                    nm = UnityIcall.readName(c);
                  } catch (e) {
                  }
                  sfxClips.push({ ptr: c, name: nm, group: "raw" });
                }
                try {
                  const AS = AM.image.class("UnityEngine.AudioSource");
                  const t2 = UnityIcall.typeObjectFor(AS.handle);
                  if (t2 && !t2.isNull()) {
                    const aArr = UnityIcall.findObjectsByType(t2, 1);
                    const aN = UnityIcall.arrayLength(aArr);
                    for (let i = 0; i < aN && i < 400; i++) {
                      const src = UnityIcall.arrayAt(aArr, i);
                      if (src.isNull()) continue;
                      let cp = ptr(0);
                      try {
                        const f = AS.field("m_audioClip");
                        if (f && f.offset >= 0) cp = src.add(f.offset).readPointer();
                      } catch (e) {
                      }
                      if (cp.isNull()) continue;
                      if (sfxClips.some((x) => x.ptr.equals(cp))) continue;
                      let nm = "<null>";
                      try {
                        nm = UnityIcall.readName(cp);
                      } catch (e) {
                      }
                      sfxClips.push({ ptr: cp, name: nm });
                    }
                  }
                } catch (e) {
                }
              } catch (e) {
              }
              return sfxClips;
            }
            var sfxSpam = { on: false, ms: 250, timer: null, played: 0, last: null, err: null };
            function startSfxSpam(ms) {
              stopSfxSpam();
              const n = Number(ms);
              sfxSpam.ms = isFinite(n) && n >= 20 && n <= 5e3 ? n : 250;
              sfxSpam.on = true;
              sfxSpam.timer = setInterval(function() {
                const c = safeClips();
                if (!c.length) {
                  sfxSpam.err = "no live clips yet";
                  return;
                }
                const i = Math.floor(Math.random() * c.length);
                const r = playSound(i);
                if (r && r.ok) {
                  sfxSpam.played++;
                  sfxSpam.last = c[i] ? (c[i].group ? c[i].group + "/" : "") + c[i].name : "?" + i;
                  sfxSpam.err = null;
                } else {
                  sfxSpam.err = r && r.err || "play failed";
                }
              }, sfxSpam.ms);
              return sfxSpamState();
            }
            function stopSfxSpam() {
              if (sfxSpam.timer) {
                clearInterval(sfxSpam.timer);
                sfxSpam.timer = null;
              }
              sfxSpam.on = false;
              return sfxSpamState();
            }
            function sfxSpamState() {
              return {
                on: sfxSpam.on,
                ms: sfxSpam.ms,
                played: sfxSpam.played,
                last: sfxSpam.last,
                err: sfxSpam.err,
                clips: safeClips().length,
                mode: sfxMode ? "world" : "local"
              };
            }
            var sfxMode = CFG.sfxWorld !== false;
            function fighterWorldPos() {
              try {
                if (!fighter || fighter.isNull()) return null;
                const t = fighter.method("get_transform").invoke();
                if (!t || t.isNull()) return null;
                return UnityIcall.worldPosition(t);
              } catch (e) {
                return null;
              }
            }
            function playSound(idx, mode) {
              try {
                if (idx === -1) return { ok: false, err: "stop-all marker" };
                const sfx = findSFX();
                if (!sfx) return { ok: false, err: "no SoundFXManager" };
                const clips = allAudioClips();
                const c = clips[idx];
                if (!c) return { ok: false, err: "no clip #" + idx + " (have " + clips.length + ")" };
                const m = mode || (sfxMode ? "world" : "local");
                if (m === "world" && c.sfx && !c.sfx.isNull()) {
                  const pos = fighterWorldPos();
                  const v2 = pos ? [pos.x, pos.y, pos.z] : [0, 0, 0];
                  if (!sfxPlayAtLoc) {
                    sfxPlayAtLoc = GA.image.class("SoundFX").method("PlayAtLocation", 3);
                  }
                  sfxPlayAtLoc.invokeRaw(c.sfx, v2, 1, 1);
                  return {
                    ok: true,
                    mode: "world-sfx",
                    clip: c.name,
                    group: c.group,
                    at: pos ? [pos.x, pos.y, pos.z] : null
                  };
                }
                if (m === "world") {
                  const pos = fighterWorldPos();
                  const v2 = pos ? [pos.x, pos.y, pos.z] : [0, 0, 0];
                  sfx.method("PlaySoundAtLocation", 5).invoke(c.ptr, v2, ptr(0), 1, 1);
                  return {
                    ok: true,
                    mode: "world",
                    clip: c.name,
                    group: c.group,
                    at: pos ? [pos.x, pos.y, pos.z] : null
                  };
                }
                if (!sfxPlayMethod) {
                  const m2 = GA.image.class("SoundFXManager").method("PlaySound", 3);
                  sfxPlayMethod = new NativeFunction(
                    m2.virtualAddress,
                    "void",
                    ["pointer", "pointer", "float", "float"]
                  );
                }
                sfxPlayMethod(sfx.handle, c.ptr, 1, 1);
                return { ok: true, mode: "local", clip: c.name, group: c.group };
              } catch (e) {
                return { ok: false, err: e.message };
              }
            }
            function setSfxMode(mode) {
              sfxMode = mode === "local" ? false : true;
              CFG.sfxWorld = sfxMode;
              saveCfg();
              return { ok: true, mode: sfxMode ? "world" : "local" };
            }
            function applyHealth() {
              try {
                fighter.field("CurrentHealth").value = CFG.healthOverride;
                fighter.field("MaxHealth").value = CFG.maxHealthOverride;
                fighter.field("invulnerable").value = false;
              } catch (e) {
              }
            }
            function camPose() {
              try {
                const cam = gm.field("MainCamera").value;
                if (!cam || cam.isNull()) return null;
                const ctr = cam.method("get_transform").invoke();
                const p = ctr.method("get_position").invoke();
                const f = ctr.method("get_forward").invoke();
                return {
                  px: p.field("x").value,
                  py: p.field("y").value,
                  pz: p.field("z").value,
                  fx: f.field("x").value,
                  fy: f.field("y").value,
                  fz: f.field("z").value
                };
              } catch (e) {
                return null;
              }
            }
            function eyeHeight() {
              try {
                const cap = heightCapsule();
                return cap.h / 2;
              } catch (e) {
                return 0.9;
              }
            }
            function movePlayerTo(x, y, z) {
              let moved = false;
              try {
                if (lpfd && !lpfd.isNull() && lpfd.method("TeleportTo", 1)) {
                  lpfd.method("TeleportTo", 1).invoke(v3(x, y, z));
                  moved = true;
                }
              } catch (e) {
                moved = false;
              }
              if (!moved) {
                try {
                  const cc = lpfd.field("cc").value;
                  if (cc && !cc.isNull()) {
                    const was = cc.method("get_enabled").invoke();
                    cc.method("set_enabled", 1).invoke(false);
                    const t = fighter.method("get_transform").invoke();
                    t.method("set_position", 1).invoke(v3(x, y, z));
                    cc.method("set_enabled", 1).invoke(was);
                    moved = true;
                  }
                } catch (e) {
                  moved = false;
                }
              }
              return moved;
            }
            function tp(dir) {
              try {
                const d = CFG.teleportDistance;
                const pose = camPose();
                let x, y, z;
                if (pose) {
                  x = pose.px;
                  y = pose.py - eyeHeight();
                  z = pose.pz;
                  if (dir === 0) {
                    x += pose.fx * d;
                    y += pose.fy * d;
                    z += pose.fz * d;
                  } else if (dir === 1) y += d;
                  else y -= d;
                } else {
                  const t = fighter.method("get_transform").invoke();
                  const p = t.method("get_position").invoke();
                  x = p.field("x").value;
                  y = p.field("y").value;
                  z = p.field("z").value;
                  if (dir === 0) {
                    const f = t.method("get_forward").invoke();
                    x += f.field("x").value * d;
                    y += f.field("y").value * d;
                    z += f.field("z").value * d;
                  } else if (dir === 1) y += d;
                  else y -= d;
                }
                const ok = movePlayerTo(x, y, z);
                if (!ok) MPN.tpErr = "no teleport path";
                return ok;
              } catch (e) {
                MPN.tpErr = "tp:" + e.message;
                return false;
              }
            }
            var MENU_VISIBLE_ROWS = 6;
            function decorateMenuStars(text) {
              const source = String(text).split("\n");
              const lines = source.slice(0, source[source.length - 1] === "" ? -1 : source.length);
              const width = lines.reduce((n, line) => Math.max(n, line.length), 0);
              const tick = Math.floor(frame / 4);
              const glyphs = ["\u25AA", "\u25AB", "\u00B7", "\u25AA"];
              // A slim double rail frames the menu without altering any labels.
              const top = "  \u256d" + "\u2500".repeat(Math.max(8, width - 2)) + "\u256e";
              const bottom = "  \u2570" + "\u2500".repeat(Math.max(8, width - 2)) + "\u256f";
              const framed = lines.map((line, i) => {
                const pad = " ".repeat(Math.max(0, width - line.length));
                const left = i === 0 ? "\u25c6" : (i % 3 === 0 ? "\u2502" : "\u2506");
                const right = i === 0 ? "\u25c6" : (i % 3 === 0 ? "\u2502" : "\u2506");
                return "  " + left + " " + line + pad + " " + right;
              });
              // Tiny square motes drift down both margins; their positions animate with the game frame.
              const count = Math.max(1, framed.length);
              const motes = [{ phase: 0, side: "left" }, { phase: 4, side: "right" }, { phase: 8, side: "left" }, { phase: 2, side: "right" }];
              for (const mote of motes) {
                const row = (tick + mote.phase) % count;
                const line = framed[row];
                const glyph = glyphs[(tick + mote.phase) % glyphs.length];
                if (mote.side === "left") framed[row] = "  " + glyph + line.slice(3);
                else framed[row] = line.slice(0, -1) + glyph;
              }
              return [top, ...framed, bottom, ""].join("\n");
            }
            function render() {
              const items = MI[curM];
              if (!items) return;
              const total = items.length;
              const vis = Math.min(MENU_VISIBLE_ROWS, total);
              let start = 0;
              if (total > vis) {
                start = Math.max(0, Math.min(uiScroll, total - vis));
                uiScroll = start;
              }
              const title = String(MN[curM] || "MENU").toUpperCase();
              const shimmer = ["\u2726", "\u2727", "\u2726", "\u00B7"][Math.floor(frame / 8) % 4];
              let t = shimmer + "  Spiffy client  " + shimmer + "\n";
              t += "\u2500\u2500 " + title + " ";
              t += "\u2500".repeat(Math.max(3, 18 - Math.min(15, title.length))) + "\n";
              t += "\n";
              for (let i = start; i < start + vis; i++) {
                const label = typeof items[i].l === "function" ? items[i].l() : items[i].l;
                const number = String(i + 1).padStart(2, "0");
                const marker = i === selI ? "\u25B8" : "\u00B7";
                t += marker + "  " + number + "  " + label + "\n";
              }
              t += "\n";
              if (total > vis) t += "PAGE  " + (start + 1) + "-" + (start + vis) + " / " + total + "\n";
              t += "A  SELECT     B  BACK\n";
              updateWrist(decorateMenuStars(t));
              if ((frame & 7) === 0) console.log("[IS] " + t.replace(/\n/g, " | "));
            }
            var gravityKeeperOn = false;
            var flightKeeperOn = false;
            var flightMoves = 0;
            var hookLastErr = "";
            var flightSpeed = 8;
            var flightVerticalSpeed = 5;
            var speedKeeperOn = false;
            var speedMult = 2;
            var baseMoveSpeed = 6;
            var MOVE_SCALE_FIELDS = [
              "MoveSpeed",
              "slowSpeed",
              "fastSpeed",
              "filteredMoveAccel",
              "sheatheAccelSpeed",
              "unsheatheBrakeSpeed"
            ];
            var MOVE_PASSTHROUGH_FIELDS = ["airFrictionMultiplier"];
            var moveBases = null;
            function captureMoveBases() {
              if (moveBases) return moveBases;
              moveBases = {};
              var all = MOVE_SCALE_FIELDS.concat(MOVE_PASSTHROUGH_FIELDS);
              for (var i = 0; i < all.length; i++) {
                var n = all[i];
                try {
                  var f = lpfd.class.field(n);
                  moveBases[n] = lpfd.handle.add(f.offset).readFloat();
                } catch (e) {
                  moveBases[n] = null;
                }
              }
              if (moveBases.MoveSpeed > 0) baseMoveSpeed = moveBases.MoveSpeed;
              return moveBases;
            }
            function applyMoveBundle() {
              if (!speedKeeperOn) return;
              var b = captureMoveBases();
              for (var i = 0; i < MOVE_SCALE_FIELDS.length; i++) {
                var n = MOVE_SCALE_FIELDS[i];
                if (b[n] === null || b[n] === void 0) continue;
                try {
                  lpfd.handle.add(lpfd.class.field(n).offset).writeFloat(b[n] * speedMult);
                } catch (e) {
                }
              }
              if (b.airFrictionMultiplier !== null && b.airFrictionMultiplier !== void 0) {
                try {
                  lpfd.handle.add(lpfd.class.field("airFrictionMultiplier").offset).writeFloat(b.airFrictionMultiplier);
                } catch (e) {
                }
              }
            }
            function restoreMoveBundle() {
              if (!moveBases) return;
              var all = MOVE_SCALE_FIELDS.concat(MOVE_PASSTHROUGH_FIELDS);
              for (var i = 0; i < all.length; i++) {
                var n = all[i];
                if (moveBases[n] === null || moveBases[n] === void 0) continue;
                try {
                  lpfd.handle.add(lpfd.class.field(n).offset).writeFloat(moveBases[n]);
                } catch (e) {
                }
              }
            }
            var heightKeeperOn = false;
            var heightValue = 1.6;
            var HEIGHT_EPS = 0.05;
            var HEIGHT_MAX = 1e3;
            function heightCapsule() {
              var raw = heightValue;
              var h = Math.max(HEIGHT_EPS, Math.min(HEIGHT_MAX, Math.abs(raw)));
              return { h, cy: raw < 0 ? -h / 2 : h / 2, raw };
            }
            function applyHeightNow() {
              if (!lpfd || lpfd.isNull()) return false;
              const cc = lpfd.field("cc").value;
              if (!cc || cc.isNull()) return false;
              const cap = heightCapsule();
              cc.method("set_height", 1).invoke(cap.h);
              const c = cc.method("get_center", 0).invoke();
              const vt = new Il2Cpp.ValueType(Memory.alloc(12), V3.type);
              vt.field("x").value = c.handle.readFloat();
              vt.field("y").value = cap.cy;
              vt.field("z").value = c.handle.add(8).readFloat();
              cc.method("set_center", 1).invoke(vt);
              return true;
            }
            function readHeight() {
              try {
                if (!lpfd || lpfd.isNull()) return null;
                const cc = lpfd.field("cc").value;
                if (!cc || cc.isNull()) return null;
                const h = cc.method("get_height", 0).invoke().toFloat32();
                const c = cc.method("get_center", 0).invoke();
                const cy = c.handle.add(4).readFloat();
                return {
                  height: cy < 0 ? -h : h,
                  // recover the sign we applied
                  centerY: cy,
                  capsule: h,
                  requested: heightValue,
                  clamped: Math.abs(heightValue) > HEIGHT_MAX || heightValue !== 0 && Math.abs(heightValue) < HEIGHT_EPS
                };
              } catch (e) {
                return null;
              }
            }
            var heightCamBase = null;
            var heightCamErr = null;
            var HEIGHT_CAM_CLAMP = 100;
            function applyCameraHeight(signedH) {
              try {
                const cam = lpfd.field("MainCamera").value;
                if (!cam || cam.isNull()) {
                  heightCamErr = "MainCamera is null";
                  return;
                }
                const tr = UnityIcall.getCompTransform()(cam, ptr(0));
                const lp = UnityIcall.localPos(tr);
                if (heightCamBase === null) heightCamBase = lp.y;
                let y = heightCamBase * (signedH / 1.8);
                if (y > HEIGHT_CAM_CLAMP) y = HEIGHT_CAM_CLAMP;
                if (y < -HEIGHT_CAM_CLAMP) y = -HEIGHT_CAM_CLAMP;
                UnityIcall.setLocalPosV(tr, lp.x, y, lp.z);
                heightCamErr = null;
              } catch (e) {
                heightCamErr = "camera height: " + e.message;
              }
            }
            function heightTick() {
              if (!heightKeeperOn || !lpfd || lpfd.isNull()) return;
              try {
                applyHeightNow();
                applyCameraHeight(heightValue);
                // Do not write levitationTargetHeight or extraHeightBoost here:
                // they are locomotion/dash state, not player capsule height.
              } catch (e) {
                heightCamErr = "heightTick: " + e.message;
              }
            }
            var savedSnap = null;
            var savedErr = null;
            var savedStep = 1;
            var savedPage = 0;
            var SAVED_PER_PAGE = 6;
            var savedMetaCache = null, savedMetaInst = null;
            function savedMeta() {
              try {
                const sv = GA.image.class("SavedValues");
                const inst = sv.field("instance").value;
                if (!inst || inst.isNull()) {
                  savedErr = "SavedValues.instance is null";
                  return [];
                }
                if (savedMetaCache && savedMetaInst) {
                  try {
                    if (savedMetaInst.equals(inst)) return savedMetaCache;
                  } catch (e) {
                  }
                }
                const fl = sv.fields, out = [];
                for (let i = 0; i < fl.length; i++) {
                  const n = fl[i].name;
                  if (n === "instance") continue;
                  const m = /SavedField<(.+)>$/.exec(fl[i].type.name || "");
                  if (!m) continue;
                  out.push({ name: n, kind: m[1] });
                }
                savedMetaCache = out;
                savedMetaInst = inst;
                return out;
              } catch (e) {
                savedErr = "savedMeta: " + e.message;
                return [];
              }
            }
            function savedMetaDrop() {
              savedMetaCache = null;
              savedMetaInst = null;
            }
            var savedListCache = null;
            function savedListDrop() {
              savedListCache = null;
            }
            function savedList(filter) {
              if (!filter && savedListCache) return savedListCache;
              const out = [];
              try {
                const sv = GA.image.class("SavedValues");
                const inst = sv.field("instance").value;
                if (!inst || inst.isNull()) {
                  savedErr = "SavedValues.instance is null";
                  return out;
                }
                const meta = savedMeta();
                const re = filter ? new RegExp(filter, "i") : null;
                for (let i = 0; i < meta.length; i++) {
                  const n = meta[i].name;
                  if (re && !re.test(n)) continue;
                  let v2 = null;
                  try {
                    v2 = inst.field(n).value.field("value").value;
                  } catch (e) {
                    v2 = "ERR:" + e.message;
                  }
                  out.push({ name: n, kind: meta[i].kind, value: v2 });
                }
              } catch (e) {
                savedErr = "savedList: " + e.message;
              }
              if (!filter) savedListCache = out;
              return out;
            }
            function savedListFresh(filter) {
              savedListDrop();
              return savedList(filter);
            }
            function savedWrite(name, value) {
              const list = savedListFresh(null);
              const meta = null;
              for (let i = 0; i < list.length; i++) if (list[i].name === name) return savedApply(list[i], value);
              return { ok: false, err: "no SavedField named " + name };
            }
            function savedApply(meta, value) {
              try {
                const sv = GA.image.class("SavedValues");
                const inst = sv.field("instance").value;
                if (!inst || inst.isNull()) return { ok: false, err: "instance null" };
                if (!savedSnap) savedSnap = {};
                if (!(meta.name in savedSnap)) {
                  try {
                    savedSnap[meta.name] = inst.field(meta.name).value.field("value").value;
                  } catch (e) {
                    return { ok: false, err: "snapshot " + meta.name + ": " + e.message };
                  }
                }
                let v2 = value;
                if (meta.kind === "System.Int32") v2 = Math.round(Number(value)) | 0;
                else if (meta.kind === "System.Single") v2 = Number(value);
                else if (meta.kind === "System.Boolean") v2 = !!value;
                else return { ok: false, err: "unsupported kind " + meta.kind };
                if (!isFinite(v2) && meta.kind !== "System.Boolean") return { ok: false, err: "not finite: " + value };
                inst.field(meta.name).value.field("value").value = v2;
                savedListDrop();
                savedErr = null;
                return { ok: true, name: meta.name, kind: meta.kind, value: v2 };
              } catch (e) {
                savedErr = "savedApply: " + e.message;
                return { ok: false, err: e.message };
              }
            }
            function savedNudge(name, dir) {
              const list = savedListFresh(null);
              for (let i = 0; i < list.length; i++) {
                if (list[i].name !== name) continue;
                const cur = list[i].value;
                if (list[i].kind === "System.Boolean") return savedApply(list[i], dir > 0);
                const step = list[i].kind === "System.Int32" ? savedStep : savedStep / 10;
                return savedApply(list[i], Number(cur) + dir * step);
              }
              return { ok: false, err: "no SavedField named " + name };
            }
            function savedReverse() {
              if (!savedSnap) return { ok: true, note: "nothing changed yet" };
              const done = [], failed = [];
              try {
                const sv = GA.image.class("SavedValues");
                const inst = sv.field("instance").value;
                for (const n in savedSnap) {
                  try {
                    inst.field(n).value.field("value").value = savedSnap[n];
                    done.push(n);
                  } catch (e) {
                    failed.push(n + ": " + e.message);
                  }
                }
              } catch (e) {
                return { ok: false, err: e.message };
              }
              savedSnap = null;
              savedListDrop();
              return { ok: failed.length === 0, restored: done.length, failed };
            }
            function savedPageRows() {
              const list = savedList(null);
              const pages = Math.max(1, Math.ceil(list.length / SAVED_PER_PAGE));
              if (savedPage >= pages) savedPage = pages - 1;
              if (savedPage < 0) savedPage = 0;
              const start = savedPage * SAVED_PER_PAGE;
              return {
                rows: list.slice(start, start + SAVED_PER_PAGE),
                page: savedPage,
                pages,
                total: list.length,
                step: savedStep
              };
            }
            var MOVE_BASE = null;
            var moveMods = { jump: 1, gravity: 1, air: 1, noCooldown: false, bhop: false };
            var moveErr = null;
            function moveBase() {
              if (!lpfd || lpfd.isNull()) return null;
              if (MOVE_BASE) return MOVE_BASE;
              MOVE_BASE = {};
              ["BasicJumpCooldown", "JumpVelocity", "airControl", "airFrictionMultiplier", "GravityMod"].forEach(function(n) {
                try {
                  MOVE_BASE[n] = lpfd.field(n).value;
                } catch (e) {
                  MOVE_BASE[n] = null;
                  moveErr = "base " + n + ": " + e.message;
                }
              });
              return MOVE_BASE;
            }
            var moveRestorePending = false;
            function applyMove() {
              if (!lpfd || lpfd.isNull()) {
                moveErr = "no local driver";
                return false;
              }
              const touched = gravityKeeperOn || moveMods.jump !== 1 || moveMods.gravity !== 1 || moveMods.air !== 1 || moveMods.noCooldown;
              if (!touched && !moveRestorePending) {
                moveErr = null;
                return true;
              }
              const b = moveBase();
              if (!b) return false;
              try {
                let w = function(name, v2) {
                  lpfd.handle.add(lpfd.class.field(name).offset).writeFloat(v2);
                };
                const jb = b.JumpVelocity === null ? 4 : b.JumpVelocity;
                const gb = b.GravityMod === null ? 1 : b.GravityMod;
                const ab = b.airControl === null ? 1 : b.airControl;
                const cb = b.BasicJumpCooldown === null ? 0.25 : b.BasicJumpCooldown;
                const gscale = gravityKeeperOn ? 0 : gb * moveMods.gravity;
                w("JumpVelocity", jb * moveMods.jump);
                w("GravityMod", gscale);
                w("airControl", ab * moveMods.air);
                w("BasicJumpCooldown", moveMods.noCooldown ? 0 : cb);
                moveRestorePending = !!touched;
                moveErr = null;
                return true;
              } catch (e) {
                moveErr = "applyMove: " + e.message;
                return false;
              }
            }
            function resetMove() {
              moveMods.jump = 1;
              moveMods.gravity = 1;
              moveMods.air = 1;
              moveMods.noCooldown = false;
              moveMods.bhop = false;
              moveRestorePending = true;
              applyMove();
              return getMove();
            }
            function getMove() {
              const b = moveBase();
              const live = {};
              ["BasicJumpCooldown", "JumpVelocity", "airControl", "GravityMod"].forEach(function(n) {
                try {
                  live[n] = lpfd.field(n).value;
                } catch (e) {
                  live[n] = "ERR";
                }
              });
              return {
                base: b,
                live,
                mods: moveMods,
                err: moveErr,
                gravityKeeper: gravityKeeperOn,
                flight: CFG.flightEnabled
              };
            }
            var __reentrancy = /* @__PURE__ */ Object.create(null);
            function enterGuard(key, threadId) {
              var id = key + ":" + threadId;
              if (__reentrancy[id]) return false;
              __reentrancy[id] = true;
              return true;
            }
            function exitGuard(key, threadId) {
              delete __reentrancy[key + ":" + threadId];
            }
            function guard(key, threadId, fn) {
              if (!enterGuard(key, threadId)) return;
              try {
                fn();
              } finally {
                exitGuard(key, threadId);
              }
            }
            function installKeepers() {
              const loco = lpfd.class.method("FixedUpdateLocomotion2");
              if (!loco) return false;
              Interceptor.attach(loco.virtualAddress, {
                // WHY THIS RUNS IN onLeave AND NOT onEnter
                //
                // This is the single most important thing to know about the movement
                // hooks. FixedUpdateLocomotion2 IS the function that integrates
                // movement: it reads GravityMod / GravityVector / Velocity and
                // writes the result into the transform. Every gravity, flight,
                // speed and height override used to be applied in onEnter, i.e.
                // BEFORE that integration ran -- so the game immediately recomputed
                // and overwrote exactly the values we had just written.
                //
                // That is why "set gravity to 0" left you falling at normal speed,
                // why gravity fought back no matter how many times it was set, and
                // why flight read as doing nothing at all: the writes were correct
                // and were being discarded within the same frame, every frame.
                // On writes in onLeave, the values we set are the ones the next
                // physics step integrates from.
                onEnter() {
                  if (!enterGuard("loco", this.threadId)) return;
                },
                onLeave() {
                  try {
                    try {
                      nameAutoApply();
                      nameTick();
                    } catch (e) {
                    }
                    applyMove();
                    if (gravityKeeperOn) {
                      lpfd.handle.add(lpfd.class.field("GravityMod").offset).writeFloat(0);
                      lpfd.handle.add(lpfd.class.field("GravityVector").offset).add(4).writeFloat(0);
                      lpfd.handle.add(lpfd.class.field("Velocity").offset).add(4).writeFloat(0);
                    }
                    if (CFG.flightEnabled && fighter && !fighter.isNull()) {
                      const fwdIn = readAxisC(laOff, "y");
                      const strIn = readAxisC(raOff, "x");
                      const vertIn = readAxisC(raOff, "y");
                      FLIGHTDBG.fwd = fwdIn;
                      FLIGHTDBG.str = strIn;
                      FLIGHTDBG.vert = vertIn;
                      FLIGHTDBG.ticks++;
                      if (Math.abs(fwdIn) > 0.08 || Math.abs(strIn) > 0.08 || Math.abs(vertIn) > 0.08) {
                        const tr = UnityIcall.getTransform()(fighter.handle, ptr(0));
                        if (tr && !tr.isNull()) {
                          const pos = UnityIcall.worldPosition(tr);
                          const basis = UnityIcall.quatBasis(UnityIcall.worldRotation(tr));
                          const dt = UnityIcall.deltaTime();
                          const sp = CFG.flightSpeed, vsp = CFG.flightVerticalSpeed;
                          lpfd.handle.add(lpfd.class.field("GravityMod").offset).writeFloat(0);
                          lpfd.handle.add(lpfd.class.field("GravityVector").offset).add(4).writeFloat(0);
                          lpfd.handle.add(lpfd.class.field("Velocity").offset).add(4).writeFloat(0);
                          UnityIcall.setWorldPos(
                            tr,
                            pos.x + basis.forward.x * fwdIn * sp * dt + basis.right.x * strIn * sp * dt,
                            pos.y + basis.forward.y * fwdIn * sp * dt + basis.right.y * strIn * sp * dt + vertIn * vsp * dt,
                            pos.z + basis.forward.z * fwdIn * sp * dt + basis.right.z * strIn * sp * dt
                          );
                          flightMoves = (flightMoves || 0) + 1;
                        }
                      }
                    }
                    if (speedKeeperOn) {
                      applyMoveBundle();
                    }
                    if (heightKeeperOn) {
                      // Maintain only the CharacterController capsule; preserve the game's
                      // levitation and dash boost values instead of pinning them to height.
                      applyHeightNow();
                    }
                    try {
                      applyWristOnGameThread();
                    } catch (e) {
                      wristLastErr = e.message;
                    }
                    if (wristCaptureRequest) {
                      wristCaptureRequest = false;
                      try {
                        wristCaptureResult = captureWristOnGameThread();
                      } catch (e) {
                        wristCaptureResult = { err: e.message };
                      }
                    }
                    try {
                      if (axisWatch) tickAxisWatch();
                    } catch (e) {
                    }
                    var perfT0 = Date.now();
                    try {
                      if (frame > 0) menuTick();
                    } catch (e) {
                      hookLastErr = "menuTick:" + (e && e.message ? e.message : e);
                    }
                    perfSample(perfT0);
                    frame++;
                  } catch (e) {
                    hookLastErr = e && e.message ? e.message : String(e);
                  } finally {
                    exitGuard("loco", this.threadId);
                  }
                }
              });
              return true;
            }
            var wristHookInstalled = false;
            var wristApplyCount = 0;
            var wristActivateTick = 0;
            var wristActivated = false;
            var wristCaptureRequest = false;
            var wristCaptureResult = null;
            var goMethodVA = null;
            function resolveGoMethodVA(component) {
              if (goMethodVA) return goMethodVA;
              let cls = component.class;
              for (let d = 0; cls && d < 12; d++) {
                let m = null;
                try {
                  m = cls.methods.find((x) => x.name === "get_gameObject");
                } catch (e) {
                  m = null;
                }
                if (m) {
                  goMethodVA = m.virtualAddress;
                  return goMethodVA;
                }
                try {
                  cls = cls.parent;
                } catch (e) {
                  break;
                }
              }
              return null;
            }
            function callRawGameObject(component) {
              if (!goMethodVA) return null;
              const go = new NativeFunction(goMethodVA, "pointer", ["pointer"])(component.handle);
              return go && !go.isNull() ? go : null;
            }
            function rawGameObject(component) {
              if (!resolveGoMethodVA(component)) return null;
              return callRawGameObject(component);
            }
            function vec3Of(v2) {
              try {
                return { x: v2.handle.readFloat(), y: v2.handle.add(4).readFloat(), z: v2.handle.add(8).readFloat() };
              } catch (e) {
                return null;
              }
            }
            function safe(label, fn) {
              try {
                return { v: fn() };
              } catch (e) {
                return { err: e.message };
              }
            }
            function captureWristOnGameThread() {
              const out = { steps: [] };
              const step = (label, fn) => {
                const r = safe(label, fn);
                if (r.err) out.steps.push({ label, err: r.err });
                return r.v;
              };
              try {
                const lwm = step("LeftWristMenu", () => fighter.field("LeftWristMenu").value);
                if (!lwm || lwm.isNull()) return { err: "no LeftWristMenu", steps: out.steps };
                out.progress = step("progress", () => lwm.field("progress").value).v;
                const va = step("goVA", () => resolveGoMethodVA(lwm));
                out.goMethodVA = va ? va.toString() : null;
                if (!va) return { err: "get_gameObject not found on class chain", steps: out.steps };
                const goPtr = step("goCall", () => callRawGameObject(lwm));
                out.goPtr = goPtr ? goPtr.toString() : null;
                if (!goPtr) return { err: "no gameObject", steps: out.steps };
                const go = step("wrapGO", () => new Il2Cpp.Object(goPtr));
                if (!go) return { err: "could not wrap GameObject", steps: out.steps };
                out.activeSelf = step("activeSelf", () => go.method("get_activeSelf").invoke().value).v;
                out.activeInHierarchy = step("activeInHierarchy", () => go.method("get_activeInHierarchy").invoke().value).v;
                out.goName = step("goName", () => go.method("get_name").invoke().toString()).v;
                out.layer = step("layer", () => go.method("get_layer").invoke().toInt32()).v;
                const tr = step("goTransform", () => go.method("get_transform").invoke());
                if (tr) {
                  out.trPos = step("trPos", () => vec3Of(tr.method("get_position").invoke())).v;
                  out.trScale = step("trScale", () => vec3Of(tr.method("get_localScale").invoke())).v;
                  out.chain = [];
                  let cur = tr;
                  for (let d = 0; d < 12; d++) {
                    const par = step("parent" + d, () => cur.method("get_parent").invoke());
                    if (!par) break;
                    if (par.isNull()) {
                      out.chain.push({ d, name: "<root>" });
                      break;
                    }
                    const pgo = step("pgo" + d, () => par.method("get_gameObject").invoke());
                    const entry = { d, cls: par.class.name };
                    if (pgo && !pgo.isNull()) {
                      entry.name = step("pname" + d, () => pgo.method("get_name").invoke().toString()).v;
                      entry.activeSelf = step("pactive" + d, () => pgo.method("get_activeSelf").invoke().value).v;
                      entry.activeInHierarchy = step("pah" + d, () => pgo.method("get_activeInHierarchy").invoke().value).v;
                      entry.layer = step("player" + d, () => pgo.method("get_layer").invoke().toInt32()).v;
                    }
                    entry.localScale = step("pscale" + d, () => vec3Of(par.method("get_localScale").invoke())).v;
                    if (par.class.name === "Canvas") {
                      entry.canvas = step("canvas", () => ({
                        renderMode: par.field("m_RenderMode").value,
                        sortingOrder: par.field("m_SortingOrder").value,
                        sortingLayerID: par.field("m_SortingLayerID").value
                      })).v || step("canvasErr", () => par.field("m_RenderMode").value && null);
                    }
                    out.chain.push(entry);
                    cur = par;
                  }
                }
                const cam = step("MainCamera", () => gm.field("MainCamera").value);
                if (cam && !cam.isNull()) {
                  const mask = step("cullingMask", () => cam.method("get_cullingMask").invoke().toInt32()).v;
                  out.camera = {
                    name: step("camName", () => cam.method("get_name").invoke().toString()).v,
                    enabled: step("camEnabled", () => cam.method("get_enabled").invoke().value).v,
                    cullingMask: mask,
                    farClip: step("farClip", () => cam.method("get_farClipPlane").invoke().toFloat()).v
                  };
                  if (typeof mask === "number" && typeof out.layer === "number") out.cameraSeesWristLayer = (mask & 1 << out.layer) !== 0;
                }
                return out;
              } catch (e) {
                out.fatal = e.message;
                return out;
              }
            }
            var wristSetTextMethod = null;
            var wristSetTextOwner = null;
            function resolveSetTextMethod(body) {
              if (wristSetTextMethod) return wristSetTextMethod;
              try {
                let cls = body.class;
                for (let depth = 0; cls && depth < 8; depth++) {
                  let m = null;
                  try {
                    m = cls.methods.find((x) => x.name === "set_text");
                  } catch (e) {
                    m = null;
                  }
                  if (m) {
                    wristSetTextMethod = m;
                    wristSetTextOwner = cls.name;
                    return m;
                  }
                  try {
                    cls = cls.parent;
                  } catch (e) {
                    break;
                  }
                }
                const viaBridge = body.method("set_text", 1);
                if (viaBridge) {
                  wristSetTextMethod = viaBridge;
                  return viaBridge;
                }
                wristLastErr = "set_text not found";
              } catch (e) {
                wristLastErr = e.message;
              }
              return null;
            }
            var wristLastErr = "";
            var wristGoCache = {};
            var wristGoCachedAt = 0;
            var wristIcall = {
              found: false,
              active: false,
              scaler: false,
              texts: "",
              err: "",
              lastMs: 0,
              resolves: 0,
              calls: 0,
              lastOpen: null,
              panelNull: false,
              listFound: false
            };
            var wristSysTypeCache = null;
            function wristSysType() {
              if (wristSysTypeCache && !wristSysTypeCache.isNull()) return wristSysTypeCache;
              try {
                const Core = Il2Cpp.domain.assembly("UnityEngine.CoreModule");
                const goCls = Core.image.class("UnityEngine.GameObject");
                wristSysTypeCache = UnityIcall.typeObjectFor(goCls.handle);
                return wristSysTypeCache;
              } catch (e) {
                wristIcall.err = "type:" + e.message;
                return ptr(0);
              }
            }
            function wristResolveGo(sysType, name) {
              if (wristGoCache[name] && !wristGoCache[name].isNull()) {
                try {
                  UnityIcall.getActiveSelf()(wristGoCache[name], ptr(0));
                  return wristGoCache[name];
                } catch (e) {
                  wristGoCache[name] = null;
                  UnityIcall.invalidateNameIndex();
                }
              }
              wristIcall.resolves++;
              wristGoCachedAt = Date.now();
              try {
                let go = UnityIcall.lookup(sysType, name);
                if (!go || go.isNull()) {
                  UnityIcall.invalidateNameIndex();
                  go = UnityIcall.lookup(sysType, name);
                }
                if (go && !go.isNull()) wristGoCache[name] = go;
                return go || ptr(0);
              } catch (e) {
                wristIcall.err = "find:" + e.message;
                return ptr(0);
              }
            }
            var wristPanelCache = {};
            function wristPanel(name, sysType) {
              var p = wristPanelCache[name];
              if (p) {
                try {
                  if (!p.go.isNull()) {
                    UnityIcall.getActiveSelf()(p.go, ptr(0));
                    return p;
                  }
                } catch (e) {
                  wristPanelCache[name] = null;
                }
              }
              const go = wristResolveGo(sysType, name);
              if (!go || go.isNull()) return null;
              p = {
                go,
                scaler: ptr(0),
                scalerTr: ptr(0),
                list: ptr(0),
                listTr: ptr(0),
                comp: ptr(0),
                progressOff: -1,
                unclampedOff: -1,
                tmpTextClass: ptr(0)
              };
              try {
                const tr = UnityIcall.getTransform()(go, ptr(0));
                const cc = UnityIcall.getChildCount()(tr, ptr(0));
                for (let i = 0; i < cc; i++) {
                  const ch = UnityIcall.getChild()(tr, i, ptr(0));
                  if (ch.isNull()) continue;
                  const cgo = UnityIcall.getGameObject()(ch, ptr(0));
                  const nm = UnityIcall.readName(cgo);
                  if (nm === "Scaler") {
                    p.scaler = cgo;
                    p.scalerTr = ch;
                    continue;
                  }
                  if (nm === "CurrentList") {
                    p.list = cgo;
                    p.listTr = ch;
                    continue;
                  }
                  if (!p.list.isNull()) continue;
                }
                if (p.list.isNull() && !p.scaler.isNull()) {
                  const st = UnityIcall.getTransform()(p.scaler, ptr(0));
                  const sc = UnityIcall.getChildCount()(st, ptr(0));
                  for (let i = 0; i < sc; i++) {
                    const ch = UnityIcall.getChild()(st, i, ptr(0));
                    if (ch.isNull()) continue;
                    const cgo = UnityIcall.getGameObject()(ch, ptr(0));
                    if (UnityIcall.readName(cgo) === "CurrentList") {
                      p.list = cgo;
                      p.listTr = ch;
                      break;
                    }
                  }
                }
              } catch (e) {
                wristIcall.err = "children:" + e.message;
              }
              try {
                const TAsm = Il2Cpp.domain.assembly("Unity.TextMeshPro");
                const tCls = TAsm.image.class("TMPro.TMP_Text");
                p.tmpTextClass = tCls.handle;
                p.centerAlignment = centerAlignmentValue(tCls);
                p.setText = new NativeFunction(tCls.method("set_text", 1).virtualAddress, "void", ["pointer", "pointer"]);
                const t = UnityIcall.typeObjectFor(tCls.handle);
                const byGo = {};
                if (t && !t.isNull()) {
                  const arr = UnityIcall.findObjectsByType(t, 1);
                  const n = UnityIcall.arrayLength(arr);
                  for (let i = 0; i < n; i++) {
                    const c = UnityIcall.arrayAt(arr, i);
                    try {
                      byGo[UnityIcall.getGameObject()(c, ptr(0)).toString()] = c;
                    } catch (e) {
                    }
                  }
                }
                p.texts = [];
                (function scan(g, depth) {
                  if (depth > 6) return;
                  const hit = byGo[g.toString()];
                  if (hit) p.texts.push({ go: g, ptr: hit, name: UnityIcall.readName(g) });
                  const t2 = UnityIcall.getTransform()(g, ptr(0));
                  const c2 = UnityIcall.getChildCount()(t2, ptr(0));
                  for (let i = 0; i < c2 && i < 20; i++) {
                    const ch2 = UnityIcall.getChild()(t2, i, ptr(0));
                    if (ch2.isNull()) continue;
                    scan(UnityIcall.getGameObject()(ch2, ptr(0)), depth + 1);
                  }
                })(go, 0);
                wristIcall.texts = p.texts.map(function(t2) {
                  return t2.name;
                }).join(",");
              } catch (e) {
                wristIcall.err = "tmp:" + e.message;
              }
              try {
                const WM = Il2Cpp.domain.assembly("GameAssembly").image.class("WristMenu");
                p.progressOff = WM.field("progress").offset;
                p.unclampedOff = WM.field("unclampedProgress").offset;
                const t = UnityIcall.typeObjectFor(WM.handle);
                if (t && !t.isNull()) {
                  const arr = UnityIcall.findObjectsByType(t, 1);
                  const n = UnityIcall.arrayLength(arr);
                  for (let i = 0; i < n; i++) {
                    const c = UnityIcall.arrayAt(arr, i);
                    if (UnityIcall.getGameObject()(c, ptr(0)).equals(go)) {
                      p.comp = c;
                      break;
                    }
                  }
                }
              } catch (e) {
                wristIcall.err = "comp:" + e.message;
              }
              wristPanelCache[name] = p;
              wristIcall.resolves++;
              return p;
            }
            function applyWristIcall(open) {
              const sysType = wristSysType();
              if (!sysType || sysType.isNull()) return false;
              const textOn = !!open && uiMode === 0;
              wristIcall.calls++;
              wristIcall.lastOpen = !!open;
              let any = false;
              wristIcall.panelNull = true;
              for (const side of ["LeftWristMenu"]) {
                try {
                  const p = wristPanel(side, sysType);
                  if (!p) continue;
                  wristIcall.panelNull = false;
                  wristIcall.listFound = !p.list.isNull();
                  const wantGo = !!textOn;
                  const haveGo = !!UnityIcall.getActiveSelf()(p.go, ptr(0));
                  if (haveGo !== wantGo) {
                    UnityIcall.setActiveBool(p.go, textOn);
                  }
                  if (!p.scaler.isNull()) {
                    const haveS = !!UnityIcall.getActiveSelf()(p.scaler, ptr(0));
                    if (haveS !== wantGo) {
                      UnityIcall.setActiveBool(p.scaler, textOn);
                    }
                    if (!p.scalerTr.isNull()) UnityIcall.setLocalScaleV(p.scalerTr, textOn ? 0.88 : 0, textOn ? 0.88 : 0, textOn ? 0.88 : 0);
                  }
                  if (!p.list.isNull()) {
                    const haveL = !!UnityIcall.getActiveSelf()(p.list, ptr(0));
                    if (haveL !== wantGo) UnityIcall.setActiveBool(p.list, textOn);
                  }
                  if (textOn && !p.comp.isNull()) {
                    if (p.progressOff >= 0) p.comp.add(p.progressOff).writeFloat(1);
                    if (p.unclampedOff >= 0) p.comp.add(p.unclampedOff).writeFloat(1);
                  }
                  if (side === "LeftWristMenu") {
                    wristIcall.found = true;
                    wristIcall.active = textOn;
                    wristIcall.scaler = textOn;
                  }
                  any = true;
                } catch (e) {
                  wristIcall.err = "set:" + e.message;
                }
              }
              return any;
            }
            var uiMode = 1;
            var UINAME = ["TEXT", "WRIST", "FLOATING", "MELON"];
            var uiCurM = 0;
            var uiBuilt = false;
            var rightHandGo = null;
            function handWorldPos() {
              try {
                if (rightHandGo === null) {
                  const goCls = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.GameObject");
                  rightHandGo = UnityIcall.lookup(UnityIcall.typeObjectFor(goCls.handle), "Right Hand Driver");
                }
                if (!rightHandGo || rightHandGo.isNull()) {
                  rightHandGo = null;
                  return null;
                }
                return UnityIcall.worldPosition(UnityIcall.getTransform()(rightHandGo, ptr(0)));
              } catch (e) {
                rightHandGo = null;
                return null;
              }
            }
            function refreshButtonLabels() {
              syncButtons();
            }
            var BTN_ROWS = 9;
            var uiScroll = 0;
            var uiScrollTarget = 0;
            var uiScrollMotion = 0;
            var uiScrollLastDrawn = 0;
            function uiBody() {
              return BTN_ROWS;
            }
            function uiMaxScroll(total) {
              return Math.max(0, total - uiBody());
            }
            var btnDirty = 0;
            function btnSrc() {
              return MI[uiCurM] || [];
            }
            function btnScroll(dir) {
              return function() {
                try {
                  const total = (btnSrc() || []).length;
                  if (!total) return;
                  const n = Math.max(0, Math.min(uiMaxScroll(total), uiScroll + dir));
                  if (n === uiScroll) return;
                  uiScroll = n;
                  curM = uiCurM;
                  if (uiMode === 0) render();
                  btnDirty = frame;
                  syncButtons();
                } catch (e) {
                  wristIcall.err = "scroll:" + e.message;
                }
              };
            }
            function btnAction(it) {
              return function() {
                try {
                  if (it.s !== void 0) {
                    uiCurM = it.s;
                    curM = it.s;
                    selI = 0;
                    uiScroll = 0;
                    uiScrollTarget = 0;
                    uiScrollMotion = 0;
                    uiScrollLastDrawn = 0;
                    rebuildButtons();
                  } else if (it.a) {
                    it.a();
                    refreshButtonLabels();
                  }
                } catch (e) {
                  wristIcall.err = "btn:" + e.message;
                }
              };
            }
            WristUI.setScrollInput(function(progress) {
              const src = btnSrc();
              const max = uiMaxScroll(src.length);
              uiScrollTarget = Math.round(Math.max(0, Math.min(1, progress)) * max);
              curM = uiCurM;
            });
            function tickSmoothScroll() {
              const src = btnSrc();
              const max = uiMaxScroll(src.length);
              uiScrollTarget = Math.max(0, Math.min(max, uiScrollTarget));
              const delta = uiScrollTarget - uiScrollMotion;
              if (Math.abs(delta) < 0.025) uiScrollMotion = uiScrollTarget;
              else uiScrollMotion += delta * 0.24;
              // Advance visible rows in eased, one-row increments while the thumb glides.
              const nextVisible = Math.max(0, Math.min(max, Math.round(uiScrollMotion)));
              if (nextVisible !== uiScroll) {
                uiScroll = nextVisible;
                uiScrollLastDrawn = uiScroll;
                curM = uiCurM;
                btnDirty = frame;
                if (uiMode === 0) render();
                else syncButtons();
              } else if (uiScrollMotion === uiScrollTarget && uiScrollLastDrawn !== uiScroll) {
                uiScrollLastDrawn = uiScroll;
                if (uiMode === 0) render();
                else syncButtons();
              }
            }
            function syncButtons() {
              const src = btnSrc();
              const total = src.length;
              const BODY = uiBody();
              const start = Math.max(0, Math.min(uiScroll, uiMaxScroll(total)));
              for (let r = 0; r < BODY; r++) {
                const i = start + r;
                const id = "i" + (r + 1);
                if (i < total) {
                  const it = src[i];
                  const label = typeof it.l === "function" ? it.l() : it.l;
                  WristUI.setLabel(id, String(i + 1).padStart(2, "0") + "  " + label);
                  WristUI.setAction(id, btnAction(it));
                } else {
                  WristUI.setLabel(id, "");
                  WristUI.setAction(id, function() {
                  });
                }
              }
              const maxScroll = uiMaxScroll(total);
              WristUI.setScrollBar(maxScroll > 0 ? Math.max(0, Math.min(1, uiScrollMotion / maxScroll)) : 0, total ? BODY / total : 1, maxScroll > 0);
              WristUI.setHeader("Spiffy client  /  " + (MN[uiCurM] || "MENU").toUpperCase() + "  " + (total ? start + 1 + "-" + Math.min(start + BODY, total) + "/" + total : "0/0"));
            }
            var uiRowSignature = null;
            function rebuildButtons() {
              const src = btnSrc();
              const items = [];
              for (let r = 0; r < BTN_ROWS; r++) {
                items.push({ id: "i" + r, label: "", action: function() {
                } });
              }
              const sig = uiMode + ":" + items.length + ":" + (WristUI.name || "");
              if (uiBuilt && uiRowSignature === sig) {
                if (WristUI.relayout(items)) {
                  uiScroll = Math.max(0, Math.min(uiScroll, uiMaxScroll(src.length)));
                  uiScrollTarget = uiScroll;
                  uiScrollMotion = uiScroll;
                  uiScrollLastDrawn = uiScroll;
                  syncButtons();
                  return;
                }
              }
              uiBuilt = !!WristUI.build(items);
              if (!uiBuilt) {
                wristIcall.err = "lbuild:" + WristUI.state.err;
                return;
              }
              uiRowSignature = sig;
              uiScroll = Math.max(0, Math.min(uiScroll, uiMaxScroll(btnSrc().length)));
              uiScrollTarget = uiScroll;
              uiScrollMotion = uiScroll;
              uiScrollLastDrawn = uiScroll;
              syncButtons();
            }
            var uiBuildPending = false;
            var rightBuildPending = false;
            function ensureButtons() {
              if (!uiBuilt) uiBuildPending = true;
            }
            function setUiMode(m) {
              m = Number(m);
              var next = m >= 0 && m <= 3 ? m | 0 : 1;
              var prev = uiMode;
              uiMode = next;
              try {
                CFG.uiMode = next;
                saveCfg();
              } catch (e) {
              }
              try {
                WristUI.setNav(uiMode === 2 || uiMode === 3);
              } catch (e) {
                wristIcall.err = "navMode:" + e.message;
              }
              wristIntentVisible = false;
              mVisApplied = null;
              try {
                if (typeof CFG.uiMode === "number") uiMode = CFG.uiMode;
              } catch (e) {
              }
              var canvasBacked = prev !== 0 && prev !== 3;
              var nextCanvasBacked = uiMode !== 0 && uiMode !== 3;
              if (canvasBacked && nextCanvasBacked && uiBuilt) {
                try {
                  applyWristIcall(wristIntentVisible);
                } catch (e) {
                }
                if (uiMode === 2) {
                  try {
                    WristUI.undock && WristUI.undock();
                  } catch (e) {
                  }
                } else {
                  try {
                    WristUI.snapTo && WristUI.snapTo("left");
                  } catch (e) {
                  }
                }
                return uiMode;
              }
              uiBuilt = false;
              uiBuildPending = true;
              return uiMode;
            }
            var MELON = {
              go: ptr(0),
              cmp: ptr(0),
              built: false,
              last: "",
              scale: 6e-3,
              dist: 1.1,
              font: 36,
              pageLen: 16,
              err: ""
            };
            function melonClasses() {
              if (MELON.C) return MELON.C;
              try {
                var il2 = Process.getModuleByName("libil2cpp.so");
                var E = function(n) {
                  return il2.getExportByName(n);
                };
                var Core = Il2Cpp.domain.assembly("UnityEngine.CoreModule");
                var TR = Il2Cpp.domain.assembly("UnityEngine.TextRenderingModule");
                MELON.C = {
                  go: Core.image.class("UnityEngine.GameObject"),
                  tr: Core.image.class("UnityEngine.Transform"),
                  mr: TR.image.class("UnityEngine.MeshRenderer"),
                  tm: TR.image.class("UnityEngine.TextMesh"),
                  typeCls: UnityIcall.typeObjectFor(Core.image.class("UnityEngine.GameObject").handle),
                  ctor2: new NativeFunction(
                    E("il2cpp_class_get_method_from_name"),
                    "pointer",
                    ["pointer", "pointer", "int"]
                  ),
                  arrayNew: new NativeFunction(E("il2cpp_array_new"), "pointer", ["pointer", "size_t"]),
                  objNew: new NativeFunction(E("il2cpp_object_new"), "pointer", ["pointer"]),
                  runtime: new NativeFunction(
                    E("il2cpp_runtime_invoke"),
                    "pointer",
                    ["pointer", "pointer", "pointer", "pointer"]
                  )
                };
              } catch (e) {
                MELON.err = "classes:" + e.message;
              }
              return MELON.C;
            }
            function melonNewGo(name, types) {
              var C = melonClasses();
              if (!C) return ptr(0);
              var arr = C.arrayNew(C.typeCls, types.length);
              for (var i = 0; i < types.length; i++) {
                arr.add(32).add(i * 8).writePointer(UnityIcall.typeObjectFor(types[i].handle));
              }
              var args = Memory.alloc(16);
              args.writePointer(UnityIcall.newString(name));
              args.add(8).writePointer(arr);
              var go = C.objNew(C.go.handle);
              var exc = Memory.alloc(8);
              exc.writePointer(ptr(0));
              C.runtime(C.ctor2, go, args, exc);
              if (go.isNull() || go.add(16).readPointer().isNull()) return ptr(0);
              return go;
            }
            function melonDestroy() {
              if (MELON.go && !MELON.go.isNull()) {
                try {
                  UnityIcall.setActiveBool(MELON.go, 0);
                } catch (e) {
                }
                try {
                  UnityIcall.destroy(MELON.go);
                } catch (e) {
                }
              }
              MELON.go = ptr(0);
              MELON.cmp = ptr(0);
              MELON.built = false;
              MELON.last = "";
            }
            function melonEnsure() {
              if (MELON.built && !MELON.go.isNull()) return true;
              var C = melonClasses();
              if (!C) return false;
              sweepStale(["ISUlt"]);
              try {
                var go = melonNewGo("ISUlt", [C.tr, C.mr, C.tm]);
                if (go.isNull()) {
                  MELON.err = "ctor failed";
                  return false;
                }
                MELON.go = go;
                var tr = UnityIcall.getTransform()(go, ptr(0));
                UnityIcall.setLocalScaleV(tr, MELON.scale, MELON.scale, MELON.scale);
                var cmp = UnityIcall.lookupComponent(go, C.tm.handle);
                MELON.cmp = cmp;
                if (!cmp.isNull()) {
                  try {
                    cmp.method("set_fontSize").invoke(MELON.font);
                  } catch (e) {
                  }
                  try {
                    cmp.method("set_alignment").invoke(1);
                  } catch (e) {
                  }
                  try {
                    cmp.method("set_color").invoke([1, 1, 1, 1]);
                  } catch (e) {
                    MELON.err = "colour:" + e.message;
                  }
                }
                var rend = UnityIcall.lookupComponent(go, C.mr.handle);
                if (!rend.isNull()) {
                  try {
                    rend.method("set_sortingOrder").invoke(500);
                  } catch (e) {
                  }
                }
                MELON.built = true;
                return true;
              } catch (e) {
                MELON.err = "build:" + e.message;
                return false;
              }
            }
            function melonPlace() {
              try {
                var pose = camPose();
                if (!pose) return false;
                var tr = UnityIcall.getTransform()(MELON.go, ptr(0));
                var p = Memory.alloc(12);
                p.writeFloat(pose.px + pose.fx * MELON.dist);
                p.add(4).writeFloat(pose.py + pose.fy * MELON.dist);
                p.add(8).writeFloat(pose.pz + pose.fz * MELON.dist);
                var sp = UnityIcall.getWorldPos();
                var setPos = UnityIcall.resolveFor("UnityEngine.Transform::set_position_Injected(UnityEngine.Vector3&)");
                if (setPos && !setPos.isNull()) new NativeFunction(setPos, "void", ["pointer", "pointer", "pointer"])(tr, p, ptr(0));
                else UnityIcall.setPosV(tr, pose.px + pose.fx * MELON.dist, pose.py + pose.fy * MELON.dist, pose.pz + pose.fz * MELON.dist);
                try {
                  var cam = gm.field("MainCamera").value;
                  var ctr = cam.method("get_transform").invoke();
                  var rot = ctr.method("get_rotation").invoke();
                  var q = Memory.alloc(16);
                  q.writeFloat(rot.field("x").value);
                  q.add(4).writeFloat(rot.field("y").value);
                  q.add(8).writeFloat(rot.field("z").value);
                  q.add(12).writeFloat(rot.field("w").value);
                  var setRot = UnityIcall.resolveFor("UnityEngine.Transform::set_rotation_Injected(UnityEngine.Quaternion&)");
                  if (setRot && !setRot.isNull()) new NativeFunction(setRot, "void", ["pointer", "pointer", "pointer"])(tr, q, ptr(0));
                } catch (e) {
                }
                return true;
              } catch (e) {
                MELON.err = "place:" + e.message;
                return false;
              }
            }
            var MELONIN = { cd: 0, lG: false, rG: false, lT: false, rT: false, a: false, b: false, stick: 0 };
            function melonMove(dir) {
              var it = MI[curM];
              if (!it || !it.length) return;
              var n = Math.max(0, Math.min(Math.max(0, it.length - 1), selI + dir));
              if (n === selI) return;
              selI = n;
              if (selI < uiScroll) uiScroll = selI;
              if (selI >= uiScroll + MELON.pageLen) uiScroll = selI - MELON.pageLen + 1;
              MELON.last = "";
            }
            function melonActivate() {
              var it = MI[curM];
              if (!it || !it.length) return;
              var row = it[selI];
              if (!row) return;
              try {
                if (row.s !== void 0) {
                  uiCurM = row.s;
                  curM = row.s;
                  selI = 0;
                  uiScroll = 0;
                  rebuildButtons();
                } else if (row.a) {
                  row.a();
                  refreshButtonLabels();
                }
              } catch (e) {
                wristIcall.err = "melonAct:" + e.message;
              }
            }
            function melonBack() {
              if (curM !== 0) {
                uiCurM = 0;
                curM = 0;
                selI = 0;
                uiScroll = 0;
                rebuildButtons();
              } else closeMenus();
            }
            function melonInput() {
              if (uiMode !== 3 || !mVis) {
                MELONIN.lG = MELONIN.rG = MELONIN.lT = MELONIN.rT = false;
                MELONIN.a = MELONIN.b = false;
                return;
              }
              var g = readBtn(lGripOff), G = readBtn(rGripOff);
              var t = readBtn(lTrigOff), T = readBtn(rTrigOff);
              var a = readBtn(aOff), b = readBtn(bOff);
              MELONIN.cd = Math.max(0, MELONIN.cd - 1);
              var moved = false;
              if (g && !MELONIN.lG && MELONIN.cd === 0) {
                melonMove(-1);
                moved = true;
              }
              if (G && !MELONIN.rG && MELONIN.cd === 0) {
                melonMove(1);
                moved = true;
              }
              MELONIN.lG = g;
              MELONIN.rG = G;
              try {
                var ax = 0;
                if (raOff !== void 0 && raOff >= 0 && lpfdH) {
                  var axObj = lpfdH.add(raOff).readPointer();
                  if (!axObj.isNull()) ax = axObj.add(24).readFloat();
                }
                var dy = ax > 0.55 ? 1 : ax < -0.55 ? -1 : 0;
                if (dy !== 0) {
                  if (MELONIN.stick === 0) {
                    melonMove(dy);
                    moved = true;
                    MELONIN.stick = 14;
                  } else MELONIN.stick--;
                } else MELONIN.stick = 0;
              } catch (e) {
              }
              if (moved) MELONIN.cd = 8;
              if (a && !MELONIN.a || T && !MELONIN.rT) {
                melonActivate();
                MELONIN.cd = 10;
              }
              if (t && !MELONIN.lT) {
                var it = MI[curM], row = it && it[selI];
                if (row && row.a) {
                  try {
                    row.a();
                    refreshButtonLabels();
                  } catch (e) {
                  }
                }
              }
              if (b && !MELONIN.b) {
                melonBack();
                MELONIN.cd = 10;
              }
              MELONIN.a = a;
              MELONIN.b = b;
              MELONIN.lT = t;
              MELONIN.rT = T;
            }
            function melonText() {
              var items = MI[curM] || [];
              var total = items.length, out = [];
              out.push(curM === 0 ? (MN[curM] || "Spiffy client") : "=== " + (MN[curM] || "IRONSTRIKE") + " ===");
              out.push("");
              var start = Math.max(0, Math.min(uiScroll, Math.max(0, total - MELON.pageLen)));
              var end = Math.min(start + MELON.pageLen, total);
              if (start > 0) out.push("  ^^^ " + start + " above");
              for (var i = start; i < end; i++) {
                var l = typeof items[i].l === "function" ? items[i].l() : items[i].l;
                out.push((i === selI ? ">> " : "   ") + l);
              }
              if (end < total) out.push("  vvv " + (total - end) + " below");
              out.push("");
              out.push("X=Up G=Dn A=OK RG=Alt B=Back Y=Toggle");
              return out.join("\n");
            }
            function melonFrame() {
              if (uiMode !== 3) {
                if (MELON.built && !MELON.go.isNull()) UnityIcall.setActiveBool(MELON.go, 0);
                return;
              }
              if (!mVis) {
                if (MELON.built && !MELON.go.isNull()) UnityIcall.setActiveBool(MELON.go, 0);
                return;
              }
              if (!melonEnsure()) return;
              UnityIcall.setActiveBool(MELON.go, 1);
              try {
                WristUI.setVisible(false);
              } catch (e) {
              }
              var tot = (MI[curM] || []).length;
              if (selI < uiScroll) uiScroll = selI;
              if (selI >= uiScroll + MELON.pageLen) uiScroll = selI - MELON.pageLen + 1;
              melonPlace();
              var want = melonText();
              if (want !== MELON.last) {
                try {
                  UnityIcall.setStringProp(melonClasses().tm.handle, MELON.cmp, "set_text", want);
                  MELON.last = want;
                } catch (e) {
                  MELON.err = "text:" + e.message;
                }
              }
            }
            var WristRight = null;
            var rightBuilt = false;
            var rightPanelWanted = true;
            var rightSel = 0;
            var rightRows = [];
            var rightSk = null;
            var wristHandR = null, wristHandL = null;
            var serverTrigEdge = false;
            var wristBoneL = null, wristBoneR = null;
            function wristBones() {
              try {
                if (wristBoneL !== null && wristBoneR !== null) return;
                const goCls = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.GameObject");
                const sysT = UnityIcall.typeObjectFor(goCls.handle);
                const l = UnityIcall.lookup(sysT, "LeftAngleAdjustment");
                const r = UnityIcall.lookup(sysT, "RightAngleAdjustment");
                wristBoneL = l.isNull() ? ptr(0) : UnityIcall.getTransform()(l, ptr(0));
                wristBoneR = r.isNull() ? ptr(0) : UnityIcall.getTransform()(r, ptr(0));
                WristUI.state.leftBone = wristBoneL;
                WristUI.state.rightBone = wristBoneR;
                if (WristRight) {
                  WristRight.state.leftBone = wristBoneL;
                  WristRight.state.rightBone = wristBoneR;
                  if (!wristBoneR.isNull()) WristRight.state.docked = "right";
                }
              } catch (e) {
              }
            }
            var rightPage = 0;
            function ensureRightPanel() {
              if (WristRight) return WristRight;
              WristRight = createWristPanel({
                name: "ISPlayersMenu",
                bone: "RightAngleAdjustment",
                altBone: "Right Hand Driver",
                pos: [0.09, -0.07, -0.11],
                scale: 9e-4,
                sortOrder: 121,
                rowW: 275,
                rowH: 40,
                rowGap: 46,
                title: "PLAYERS"
              });
              try {
                if (typeof globalThis !== "undefined") globalThis.WristRight = WristRight;
              } catch (e) {
              }
              return WristRight;
            }
            function fighterName(f) {
              try {
                const nfd = f.field("nfd").value;
                if (nfd && !nfd.isNull()) {
                  const nm = nfd.method("get_DisplayName", 0).invoke();
                  if (nm && !nm.isNull()) {
                    const s = nm.toString();
                    if (s && s.trim()) return s;
                  }
                }
              } catch (e) {
              }
              try {
                const go = UnityIcall.getGameObject()(f.handle, ptr(0));
                if (go && !go.isNull()) {
                  const nm = UnityIcall.readName(go);
                  if (nm && nm !== "<null>" && !/^(Fighter|Player|NetworkPlayer)\d*$/.test(nm)) return nm;
                }
              } catch (e) {
              }
              return null;
            }
            function fighterLabel(f, i) {
              let n = fighterName(f);
              if (n) {
                n = String(n).replace(/^\s*["']+|["']+\s*$/g, "").trim();
                if (n && n.length > 24) n = n.slice(0, 24);
              }
              if (n) return n;
              if (i === 0) return "You (offline)";
              return "Fighter " + i;
            }
            function fighterHP(f) {
              try {
                return Math.round(Number(f.handle.add(f.class.field("CurrentHealth").offset).readFloat()));
              } catch (e) {
                return null;
              }
            }
            function fighterWeapon(f) {
              try {
                const ws = f.field("currentWeaponSet").value;
                if (ws && !ws.isNull()) {
                  const n = UnityIcall.readName(ws.handle);
                  if (n && n !== "<null>") return n;
                }
              } catch (e) {
              }
              try {
                const mw = f.field("MainWeapon").value;
                if (mw && !mw.isNull()) return mw.class.name;
              } catch (e) {
              }
              return "none";
            }
            const SKILL_LEVEL_OFF = 72;
            const SKILL_NAME_OFF = 64;
            const SKILL_ENHANCED_OFF = 105;
            function readManagedString(p) {
              try {
                if (!p || p.isNull()) return null;
                const len = p.add(16).readS32();
                if (len < 0 || len > 512) return null;
                return p.add(20).readUtf16String(len);
              } catch (e) {
                return null;
              }
            }
            function fighterSkills(f) {
              const out = [];
              try {
                if (!f || f.isNull()) return out;
                const d = f.handle.add(f.class.field("skills").offset).readPointer();
                if (d.isNull()) return out;
                const entries = d.add(24).readPointer();
                const count = d.add(32).readS32();
                if (entries.isNull() || count <= 0) return out;
                for (let i = 0; i < count && i < 64; i++) {
                  const e = entries.add(32 + i * 24);
                  const hash = e.readU32();
                  if (hash === 4294967295) continue;
                  const id = e.add(8).readS32();
                  const vp = e.add(16).readPointer();
                  let level = null, enhanced = false, disp = null;
                  if (vp && !vp.isNull()) {
                    try {
                      level = vp.add(SKILL_LEVEL_OFF).readS32();
                    } catch (e2) {
                    }
                    try {
                      enhanced = vp.add(SKILL_ENHANCED_OFF).readU8() !== 0;
                    } catch (e2) {
                    }
                    try {
                      disp = readManagedString(vp.add(SKILL_NAME_OFF).readPointer());
                    } catch (e2) {
                    }
                  }
                  out.push({
                    id,
                    // name is what the menu shows. Never the raw id.
                    name: GameEnums.SkillType.nameOf(id),
                    display: disp || void 0,
                    level,
                    enhanced
                  });
                }
              } catch (e) {
              }
              return out;
            }
            function skillsByName(f) {
              return fighterSkills(f).filter(function(s) {
                return s.id !== 0;
              }).sort(function(a, b) {
                return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
              }).map(function(s) {
                return s.name + (s.level === null ? "" : " Lv" + s.level) + (s.enhanced ? "+" : "");
              });
            }
            function fighterSkillsBrief(f) {
              const sk = fighterSkills(f).filter(function(s) {
                return s.id !== 0;
              });
              if (!sk.length) return "(no skills)";
              return sk.length + ": " + sk.slice(0, 4).map(function(s) {
                return s.name;
              }).join(", ") + (sk.length > 4 ? " +" + (sk.length - 4) : "");
            }
            function liveFighters() {
              const out = [];
              try {
                if (!gm || gm.isNull()) return out;
                const listH = gm.handle.add(gm.class.field("Fighters").offset).readPointer();
                if (listH.isNull()) return out;
                const items = listH.add(16).readPointer();
                const size = listH.add(24).readS32();
                if (items.isNull() || size <= 0) return out;
                const n = Math.min(size, 32);
                for (let i = 0; i < n; i++) {
                  const el = items.add(32 + i * 8).readPointer();
                  if (!el.isNull()) out.push(new Il2Cpp.Object(el));
                }
              } catch (e) {
              }
              return out;
            }
            function rightPlayerRows() {
              const rows = [];
              const fs = liveFighters();
              if (rightSel >= fs.length) rightSel = 0;
              for (let i = 0; i < fs.length && i < 8; i++) {
                const f = fs[i];
                const hp = fighterHP(f);
                const mark = i === rightSel ? "\u25B6 " : "   ";
                rows.push({ kind: "p", label: mark + fighterLabel(f, i) + (hp === null ? "" : "  " + hp + "hp"), idx: i });
              }
              if (!fs.length) rows.push({ kind: "p", label: "   (no players in this lobby)", idx: -1 });
              return { rows, fighters: fs };
            }
            function rebuildRight() {
              wristBones();
              ensureRightPanel();
              const { rows, fighters } = rightPlayerRows();
              rightSk = null;
              const sel = fighters[rightSel];
              if (sel) rightSk = fighterSkills(sel);
              const items = [];
              if (rightPage === 0) {
                items.push({ id: "rh", label: "PLAYERS (" + fighters.length + ") - tap a name", action: function() {
                } });
                for (let i = 0; i < rows.length; i++) {
                  (function(r) {
                    items.push({
                      id: "p" + i,
                      label: r.label,
                      action: function() {
                        try {
                          if (r.idx < 0) return;
                          rightSel = r.idx;
                          rightPage = 1;
                          rebuildRight();
                        } catch (e) {
                          wristIcall.err = "rsel:" + e.message;
                        }
                      }
                    });
                  })(rows[i]);
                }
                items.push({ id: "rclose", label: "Hide player panel", action: function() {
                  setRightPanel(false);
                } });
                rightRows = items;
                rightBuilt = !!WristRight.build(items);
                if (!rightBuilt) wristIcall.err = "rbuild:" + WristRight.state.err;
                return;
              }
              const hp = sel ? fighterHP(sel) : null;
              items.push({ id: "rh", label: "\u25C0 " + fighterLabel(sel, rightSel) + "  " + (hp === null ? "" : hp + "hp"), action: function() {
                rightPage = 0;
                rebuildRight();
              } });
              items.push({ id: "rw", label: "Weapon: " + (sel ? fighterWeapon(sel) : "?"), action: function() {
              } });
              items.push({ id: "rcls", label: "Class: " + (sel ? sel.class.name : "?"), action: function() {
              } });
              if (rightSk && rightSk.length) {
                items.push({ id: "hdr", label: "-- SKILLS (" + rightSk.length + ") --", action: function() {
                } });
                for (let i = 0; i < rightSk.length && i < 10; i++) {
                  (function(sk, id) {
                    items.push({
                      id,
                      // fighterSkills() returns {id, name, display, level, enhanced}.
                      // sk.key did not survive that reshape, so both the label and
                      // the giveSkill() call were operating on undefined.
                      label: "  " + (sk.name || sk.display || "#" + sk.id) + "  Lv" + (sk.level === null ? "?" : sk.level),
                      action: function() {
                        try {
                          if (rightSel !== 0) {
                            wristIcall.err = "remote skills are view-only";
                            return;
                          }
                          const lv = (Number(sk.level) || 0) + 1;
                          const use = lv > 10 ? 1 : lv;
                          rpc.exports.giveSkill(sk.id, use, false);
                          sk.level = use;
                          refreshRightLabels();
                        } catch (e) {
                          wristIcall.err = "rskl:" + e.message;
                        }
                      }
                    });
                  })(rightSk[i], "s" + i);
                  items[items.length - 1].skill = i;
                }
              } else {
                items.push({ id: "hdr", label: "-- no skills --", action: function() {
                } });
              }
              items.push({ id: "close", label: "Close menus", action: function() {
                closeMenus();
              } });
              rightRows = items;
              rightBuilt = !!WristRight.build(items);
              if (!rightBuilt) wristIcall.err = "rbuild:" + WristRight.state.err;
            }
            function refreshRightLabels() {
              if (!rightBuilt || !WristRight) return;
              for (let i = 0; i < rightRows.length; i++) {
                const r = rightRows[i];
                if (!r) continue;
                if (r.kind === "p") {
                  try {
                    const fs = liveFighters();
                    const f = fs[r.idx];
                    if (!f) continue;
                    const nm = fighterName(f) || "Fighter " + r.idx;
                    let hp = "?";
                    try {
                      hp = Math.round(Number(f.field("CurrentHealth").value));
                    } catch (e) {
                    }
                    const mark = r.idx === rightSel ? "\u25B6 " : "   ";
                    const want = mark + nm + "  " + hp + "hp";
                    if (r.label !== want) {
                      r.label = want;
                      WristRight.setLabel("p" + i, want);
                    }
                  } catch (e) {
                  }
                } else if (r.skill !== void 0) {
                  if (rightSk && rightSk[r.skill]) {
                    const sk = rightSk[r.skill];
                    r.label = "  " + (sk.name || sk.display || "#" + sk.id) + "  Lv" + (sk.level === null ? "?" : sk.level);
                    WristRight.setLabel("s" + r.skill, r.label);
                  }
                }
              }
            }
            function ensureRightButtons() {
              if (!rightBuilt) rightBuildPending = true;
            }
            var axisWatch = null;
            function startAxisWatch() {
              axisWatch = {};
              try {
                lpfd.class.fields.forEach(function(f) {
                  var tn = f.type.name;
                  if (tn === "System.Single") {
                    axisWatch[f.name] = { o: f.offset, min: 1e9, max: -1e9 };
                  } else if (tn === "UnityEngine.Vector3" || tn === "UnityEngine.Vector2") {
                    axisWatch[f.name + ".x"] = { o: f.offset, min: 1e9, max: -1e9 };
                    axisWatch[f.name + ".y"] = { o: f.offset + 4, min: 1e9, max: -1e9 };
                    axisWatch[f.name + ".z"] = { o: f.offset + 8, min: 1e9, max: -1e9 };
                  }
                });
              } catch (e) {
                axisWatch = null;
              }
              return axisWatch ? Object.keys(axisWatch).length : 0;
            }
            function tickAxisWatch() {
              if (!axisWatch) return;
              for (const k in axisWatch) {
                const w = axisWatch[k];
                try {
                  const v2 = lpfd.handle.add(w.o).readFloat();
                  if (v2 < w.min) w.min = v2;
                  if (v2 > w.max) w.max = v2;
                } catch (e) {
                }
              }
            }
            function axisWatchResult() {
              if (!axisWatch) return { err: "not started" };
              const moved = [];
              for (const k in axisWatch) {
                const w = axisWatch[k];
                if (w.max - w.min > 0.15) moved.push({ name: k, min: +w.min.toFixed(3), max: +w.max.toFixed(3) });
              }
              return { watched: Object.keys(axisWatch).length, moved };
            }
            var BULK_SKILLS = { active: false, ids: [], index: 0, given: 0, failed: 0, skipped: 0, level: 10, lastFrame: 0 };
            var BULK_ALL_SKILLS = { active: false, jobs: [], index: 0, given: 0, failed: 0, skipped: 0, level: 10, players: 0, lastFrame: 0, lastErr: "" };
            var ARMOR_CATALOG = { rows: [], selected: 0, enumTypes: [], candidates: [], scannedAt: 0 };
            var ARMOR_CACHE = {};
            var MARM = { kind: "armor", idx: 0, body: 22, trim: 0, list: null, assetNames: true };
            var ARMOR_TINT_LOCK = { active: false, lastFrame: -1, lastError: "" };
            var LOCAL_RIG_PRESET = { rig: null, rigKey: "", originalShoulderScale: null };
            function marmTable() { return MARM.kind === "helm" ? GameEnums.HelmType : GameEnums.ArmorSetType; }
            function marmRows() { if (!MARM.list) try { MARM.list = rpc.exports.armorList(MARM.kind); } catch (e) { MARM.list = []; } return MARM.list || []; }
            function marmId() { const t = marmTable(); if (MARM.idx < t.min || MARM.idx > t.max) MARM.idx = t.min; return MARM.idx; }
            function marmName() {
              const enumName = marmTable().nameOf(marmId());
              if (!MARM.assetNames) return enumName;
              const row = marmRows().find((r) => r.id === marmId());
              return row && row.name && row.name !== row.enum ? row.name : enumName;
            }
            function stepMarm(delta) { const t = marmTable(); MARM.idx = mstep(marmId(), delta, t.min, t.max); }
            function armorSelectionLabel(direction) {
              const row = ARMOR_CATALOG.rows[ARMOR_CATALOG.selected];
              if (!row) return "Armor: scan first (0 found)  " + (direction || "");
              return (row.kind === "helm" ? "Helm" : "Armor") + ": " + row.name + " #" + row.id + " [" + ARMOR_CATALOG.selected + "/" + ARMOR_CATALOG.rows.length + "] " + (direction || "");
            }
            function armorSelectionStep(delta) {
              if (!ARMOR_CATALOG.rows.length) {
                menuToast("scan armor first");
                return;
              }
              const n = ARMOR_CATALOG.rows.length;
              ARMOR_CATALOG.selected = (ARMOR_CATALOG.selected + delta + n) % n;
            }
            function scanArmorCatalogInternal() {
              const rows = [], typeNames = [], seen = {};
              const namePattern = /armor|armour|helm|helmet/i;
              for (const asm of Il2Cpp.domain.assemblies) {
                let classes = [];
                try { classes = asm.image.classes; } catch (e) { continue; }
                for (const cls of classes) {
                  try {
                    const typeName = cls.type && cls.type.name ? cls.type.name : cls.name;
                    if (!cls.type || !cls.type.isEnum) continue;
                    const relevantType = namePattern.test(typeName) && !/tint/i.test(typeName);
                    let relevantMembers = false;
                    if (!relevantType) {
                      try { relevantMembers = cls.fields.some((f) => f.isStatic && namePattern.test(f.name)); } catch (e) { }
                    }
                    if (!relevantType && !relevantMembers) continue;
                    typeNames.push(typeName);
                    for (const field of cls.fields) {
                      if (!field.isStatic || field.name === "value__" || (!relevantType && !namePattern.test(field.name))) continue;
                      let raw;
                      try { raw = field.value; } catch (e) { continue; }
                      let id = NaN;
                      try {
                        if (raw && raw.field) id = Number(raw.field("value__").value);
                        else if (raw && raw.toInt32) id = raw.toInt32();
                        else id = Number(raw);
                      } catch (e) { id = Number(raw); }
                      if (!Number.isFinite(id) || Math.floor(id) !== id) continue;
                      const kind = /helm|helmet/i.test(typeName + " " + field.name) ? "helm" : "armor";
                      const key = typeName + "|" + field.name + "|" + id;
                      if (seen[key]) continue;
                      seen[key] = true;
                      rows.push({ type: typeName, name: field.name, id, kind, source: asm.name });
                    }
                  } catch (e) {
                  }
                }
              }
              rows.sort((a, b) => a.kind.localeCompare(b.kind) || a.type.localeCompare(b.type) || a.id - b.id || a.name.localeCompare(b.name));
              const nfdClass = findClassAny("NetworkPlayerFighterDriver");
              const candidates = [];
              if (nfdClass) {
                for (const m of nfdClass.methods) {
                  if (!m.name.startsWith("RPC_")) continue;
                  const params = paramTypesOf(m);
                  const paramNames = (m.parameters || []).map((p) => p.name || "");
                  if (/armor|armour|helm|helmet|appearance/i.test(m.name + " " + paramNames.join(" ")) || m.name === "RPC_InitNetworkPlayerFighter") {
                    candidates.push({ name: m.name, params: params.map((t, i) => ({ name: paramNames[i] || "arg" + i, type: t.name || "?" })) });
                  }
                }
              }
              ARMOR_CATALOG.rows = rows;
              ARMOR_CATALOG.enumTypes = Array.from(new Set(typeNames));
              ARMOR_CATALOG.candidates = candidates;
              ARMOR_CATALOG.scannedAt = Date.now();
              if (ARMOR_CATALOG.selected >= rows.length) ARMOR_CATALOG.selected = 0;
              return { ok: rows.length > 0, count: rows.length, enumTypes: ARMOR_CATALOG.enumTypes.length, candidates: candidates.length, types: ARMOR_CATALOG.enumTypes, networkMethods: candidates };
            }
            function armorLiveValue(nfd, name) {
              const aliases = {
                mainType: ["mainType", "startMainType", "mainWeaponType"],
                offType: ["offType", "startOffType", "offWeaponType"],
                leftHanded: ["leftHanded"],
                startHelmType: ["startHelmType", "helmType", "selectedHelmType"],
                startArmorType: ["startArmorType", "armorType", "selectedArmorType"],
                startBodyMat: ["startBodyMat", "bodyMat", "bodyMaterial"],
                startTrimMat: ["startTrimMat", "trimMat", "trimMaterial"],
                startWeaponBodyMat: ["startWeaponBodyMat", "weaponBodyMat"],
                startWeaponTrimMat: ["startWeaponTrimMat", "weaponTrimMat"],
                displayname: ["displayname", "savedDisplayName", "displayName"],
                adultAccount: ["adultAccount"],
                wantsNoKidsMode: ["wantsNoKidsMode"],
                score: ["score"],
                animusScore: ["animusScore"]
              }[name] || [name];
              const last = rpcLastParams.RPC_InitNetworkPlayerFighter || {};
              if (last[name] !== void 0) return { found: true, value: last[name], via: "captured init RPC" };
              for (const obj of [nfd, fighter, lpfd]) {
                if (!obj || obj.isNull()) continue;
                for (const alias of aliases) {
                  try {
                    const f = obj.class.fields.find((x) => !x.isStatic && x.name.toLowerCase() === alias.toLowerCase());
                    if (!f) continue;
                    let value = obj.field(f.name).value;
                    if (value && value.isNull && value.isNull()) continue;
                    if (value && value.toString && /String/.test(f.type.name)) value = value.toString();
                    return { found: true, value, via: obj.class.name + "." + f.name };
                  } catch (e) {
                  }
                }
              }
              return { found: false };
            }
            var WEAPON_ORBIT = { active: false, weapon: null, transform: null, parentLocal: null, radius: 1.0, height: 1.15, angle: 0, speed: 2.4, lastErr: "" };
            function stopWeaponOrbit() {
              if (!WEAPON_ORBIT.active) return { ok: true, on: false, restored: false };
              let restored = false;
              try {
                if (WEAPON_ORBIT.transform && !WEAPON_ORBIT.transform.isNull() && WEAPON_ORBIT.parentLocal) {
                  UnityIcall.setLocalPosV(WEAPON_ORBIT.transform.handle, WEAPON_ORBIT.parentLocal.x, WEAPON_ORBIT.parentLocal.y, WEAPON_ORBIT.parentLocal.z);
                  restored = true;
                }
              } catch (e) {
                WEAPON_ORBIT.lastErr = e.message;
              }
              WEAPON_ORBIT.active = false;
              WEAPON_ORBIT.weapon = null;
              WEAPON_ORBIT.transform = null;
              WEAPON_ORBIT.parentLocal = null;
              return { ok: true, on: false, restored, err: WEAPON_ORBIT.lastErr || "" };
            }
            function tickWeaponOrbit() {
              if (!WEAPON_ORBIT.active) return;
              try {
                const weapon = WEAPON_ORBIT.weapon, tr = WEAPON_ORBIT.transform;
                if (!weapon || weapon.isNull() || !tr || tr.isNull() || !fighter || fighter.isNull()) {
                  WEAPON_ORBIT.lastErr = "weapon/player transform was destroyed";
                  stopWeaponOrbit();
                  menuToast("weapon orbit stopped: target unavailable");
                  return;
                }
                const centerTr = fighter.method("get_transform").invoke();
                const center = UnityIcall.worldPosition(centerTr.handle);
                const dt = Math.max(0.001, Math.min(0.1, UnityIcall.deltaTime()));
                WEAPON_ORBIT.angle = (WEAPON_ORBIT.angle + WEAPON_ORBIT.speed * dt) % (Math.PI * 2);
                UnityIcall.setWorldPos(tr.handle,
                  center.x + Math.cos(WEAPON_ORBIT.angle) * WEAPON_ORBIT.radius,
                  center.y + WEAPON_ORBIT.height,
                  center.z + Math.sin(WEAPON_ORBIT.angle) * WEAPON_ORBIT.radius);
              } catch (e) {
                WEAPON_ORBIT.lastErr = e.message;
                stopWeaponOrbit();
                menuToast("weapon orbit stopped: " + e.message);
              }
            }
            function tickBulkSkills() {
              if (!BULK_SKILLS.active || frame - BULK_SKILLS.lastFrame < 10) return;
              BULK_SKILLS.lastFrame = frame;
              const id = BULK_SKILLS.ids[BULK_SKILLS.index];
              if (id === void 0) {
                BULK_SKILLS.active = false;
                refreshLive(true);
                menuToast("max-level skills done: " + BULK_SKILLS.given + (BULK_SKILLS.failed ? " | failed: " + BULK_SKILLS.failed : ""));
                return;
              }
              try {
                const r = rpc.exports.giveSkill(id, BULK_SKILLS.level, false);
                if (r && r.ok) BULK_SKILLS.given++;
                else BULK_SKILLS.failed++;
              } catch (e) {
                BULK_SKILLS.failed++;
              }
              BULK_SKILLS.index++;
              if (BULK_SKILLS.index >= BULK_SKILLS.ids.length) {
                BULK_SKILLS.active = false;
                refreshLive(true);
                menuToast("max-level skills done: " + BULK_SKILLS.given + (BULK_SKILLS.failed ? " | failed: " + BULK_SKILLS.failed : ""));
              }
            }
            function tickBulkAllPlayerSkills() {
              if (!BULK_ALL_SKILLS.active || frame - BULK_ALL_SKILLS.lastFrame < 10) return;
              BULK_ALL_SKILLS.lastFrame = frame;
              const job = BULK_ALL_SKILLS.jobs[BULK_ALL_SKILLS.index];
              if (!job) {
                BULK_ALL_SKILLS.active = false;
                menuToast("network RPC calls invoked: " + BULK_ALL_SKILLS.given + (BULK_ALL_SKILLS.failed ? " | failed: " + BULK_ALL_SKILLS.failed + (BULK_ALL_SKILLS.lastErr ? " (" + BULK_ALL_SKILLS.lastErr + ")" : "") : "") + (BULK_ALL_SKILLS.skipped ? " | already max: " + BULK_ALL_SKILLS.skipped : ""));
                refreshLive(true);
                return;
              }
              try {
                const r = rpc.exports.sendNetworkSkillGrant(job.networkId, job.id, BULK_ALL_SKILLS.level);
                if (r && r.ok) BULK_ALL_SKILLS.given++;
                else {
                  BULK_ALL_SKILLS.failed++;
                  BULK_ALL_SKILLS.lastErr = r && r.err || "network RPC invoke failed";
                }
              } catch (e) {
                BULK_ALL_SKILLS.failed++;
                BULK_ALL_SKILLS.lastErr = e.message;
              }
              BULK_ALL_SKILLS.index++;
              if (BULK_ALL_SKILLS.index >= BULK_ALL_SKILLS.jobs.length) {
                BULK_ALL_SKILLS.active = false;
                menuToast("network RPC calls invoked: " + BULK_ALL_SKILLS.given + (BULK_ALL_SKILLS.failed ? " | failed: " + BULK_ALL_SKILLS.failed + (BULK_ALL_SKILLS.lastErr ? " (" + BULK_ALL_SKILLS.lastErr + ")" : "") : "") + (BULK_ALL_SKILLS.skipped ? " | already max: " + BULK_ALL_SKILLS.skipped : ""));
                refreshLive(true);
              }
            }
            function applyWristOnGameThread() {
              if (fighter && !fighter.isNull()) {
                try {
                  if (applyWristIcall(wristIntentVisible)) wristActivated = wristIntentVisible;
                } catch (e) {
                  wristLastErr = "icall: " + e.message;
                }
              }
              applyMenuState();
              if (mVis && frame % 120 === 0) {
                try {
                  refreshLive();
                } catch (e) {
                }
              }
              if (frame > 0 && CFG.menuTitle && CFG.menuTitle !== lastTitleApplied) {
                try {
                  if (WristUI && WristUI.setHeader(CFG.menuTitle)) lastTitleApplied = CFG.menuTitle;
                } catch (e) {
                }
              }
              if (frame % 240 === 0 && frame > 0) {
                try {
                  isStatus("perf fps=" + (perf.fps ? perf.fps.toFixed(1) : "?") + " menuCostMs=" + perf.cost.toFixed(2) + " worstMs=" + perf.worst.toFixed(1) + " sweepMs=" + (perf.sweepMs || 0).toFixed(1) + " vis=" + (mVis ? 1 : 0));
                } catch (e) {
                }
              }
              drainJobs();
              try {
                tickBulkSkills();
                tickBulkAllPlayerSkills();
              } catch (e) {
                BULK_SKILLS.active = false;
                BULK_ALL_SKILLS.active = false;
                menuToast("skill grant stopped: " + e.message);
              }
              try {
                tickWeaponOrbit();
              } catch (e) {
                WEAPON_ORBIT.lastErr = e.message;
                stopWeaponOrbit();
              }
              if (uiBuildPending) {
                uiBuildPending = false;
                try {
                  rebuildButtons();
                } catch (e) {
                  wristIcall.err = "lbuild:" + e.message;
                }
              }
              if (rightBuildPending) {
                rightBuildPending = false;
                try {
                  rebuildRight();
                } catch (e) {
                  wristIcall.err = "rbuild:" + e.message;
                }
              }
              if (frame % 2 === 0) {
                wristHandR = handTr(rHandOff);
                wristHandL = handTr(lHandOff);
              }
              if (uiMode === 3) {
                try {
                  melonInput();
                } catch (e) {
                  wristIcall.err = "melonIn:" + e.message;
                }
              }
              try {
                melonFrame();
              } catch (e) {
                MELON.err = "frame:" + e.message;
              }
              if (uiMode >= 1) {
                try {
                  ensureButtons();
                  if (mVis) {
                    WristUI.tick({
                      hand: wristHandR,
                      trig: readBtn(rTrigOff),
                      grab: readBtn(rGripOff),
                      a: readBtn(aOff),
                      nav: uiMode === 2,
                      frame
                    });
                    if (frame % 15 === 0) refreshButtonLabels();
                  } else {
                    WristUI.setVisible(false);
                  }
                } catch (e) {
                  wristIcall.err = "tick:" + e.message;
                }
              }
              if (WristRight) {
                try {
                  wristIcall.rticks = (wristIcall.rticks || 0) + 1;
                  if (mVis && rightPanelWanted) {
                    WristRight.setVisible(true);
                    WristRight.tick({
                      hand: wristHandL,
                      trig: readBtn(lTrigOff),
                      grab: readBtn(lGripOff),
                      frame
                    });
                    if (frame % 20 === 0) refreshRightLabels();
                  } else if (WristRight.isVisible()) {
                    WristRight.setVisible(false);
                  }
                } catch (e) {
                  wristIcall.err = "rtick:" + e.message;
                }
              }
              if (uiMode === 0) try {
                const sysType = wristSysType();
                const p = sysType && !sysType.isNull() ? wristPanel("LeftWristMenu", sysType) : null;
                if (p && p.texts && p.texts.length && p.setText) {
                  const want = wristIntentVisible ? wristIntentText || "" : "";
                  if (want !== wristLastWritten) {
                    const str = UnityIcall.newString(want);
                    if (str && !str.isNull()) {
                      for (const t of p.texts) {
                        try { UnityIcall.setIntProp(p.tmpTextClass, t.ptr, "set_alignment", p.centerAlignment); } catch (e) { }
                        p.setText(t.ptr, str);
                      }
                      wristLastWritten = want;
                      wristApplyCount++;
                    }
                  }
                }
              } catch (e) {
                wristLastErr = "liveText:" + e.message;
              }
            }
            function installWristHook() {
              if (wristHookInstalled) return;
              try {
                const WM = GA.image.class("WristMenu");
                const upd = WM.method("Update", 0);
                if (!upd) {
                  console.log("[IS] No WristMenu.Update");
                  return;
                }
                Interceptor.attach(upd.virtualAddress, {
                  onLeave() {
                    guard("wrist", this.threadId, function() {
                      try {
                        applyWristOnGameThread();
                      } catch (e) {
                        wristLastErr = e.message;
                      }
                    });
                  }
                });
                wristHookInstalled = true;
                console.log("[IS] WristMenu.Update hooked (game-thread writer ON)");
              } catch (e) {
                console.log("[IS] wrist hook err: " + e.message);
              }
            }
            var RPC_SCHEMA = {
              "RPC_ReadyEncounter": [{ t: "int", n: "tick" }, { t: "int", n: "encounterIndex" }, { n: "info" }],
              "RPC_ActivateEncounter": [{ t: "int", n: "tick" }, { t: "int", n: "encounterIndex" }, { n: "info" }],
              "RPC_CompleteEncounter": [{ t: "int", n: "tick" }, { t: "int", n: "encounterIndex" }, { t: "int", n: "reward1" }, { t: "int", n: "reward2" }, { t: "int", n: "reward3" }, { t: "int", n: "reward4" }, { n: "info" }],
              "RPC_StartLevel": [{ t: "int", n: "tick" }, { n: "info" }],
              "RPC_SpawnEncounterWave": [{ t: "int", n: "tick" }, { n: "center" }, { n: "info" }],
              "RPC_GiveSkillToPlayer": [{ t: "uint", n: "target" }, { t: "byte", n: "skillType" }, { t: "int", n: "level" }, { n: "info" }],
              "RPC_ShowWeaponChoice": [{ t: "bool", n: "upgrade" }, { n: "info" }],
              "RPC_WinRun": [{ t: "int", n: "tick" }, { n: "info" }],
              "RPC_KickVote": [{ t: "uint", n: "voter" }, { t: "uint", n: "votedFor" }, { t: "byte", n: "vote" }, { n: "info" }],
              "RPC_KickVoteResult": [{ t: "uint", n: "votedFor" }, { n: "info" }],
              "RPC_HealPlayer": [{ t: "uint", n: "caster" }, { t: "uint", n: "target" }, { t: "float", n: "amount" }, { n: "info" }],
              "RPC_SetRevives": [{ t: "byte", n: "numRevives" }, { n: "info" }],
              "RPC_SetBossEncounterIndexes": [{ t: "byte", n: "e3" }, { t: "byte", n: "e4" }, { t: "byte", n: "e5" }, { t: "byte", n: "e6" }, { t: "byte", n: "e7" }, { n: "info" }],
              "RPC_InitNetworkPlayerFighter": [{ t: "int", n: "mainType" }, { t: "int", n: "offType" }, { t: "int", n: "leftHanded" }, { t: "int", n: "startHelmType" }, { t: "int", n: "startArmorType" }, { t: "int", n: "startBodyMat" }, { t: "int", n: "startTrimMat" }, { t: "int", n: "startWeaponBodyMat" }, { t: "int", n: "startWeaponTrimMat" }, { t: "string", n: "displayname" }, { n: "playerID" }, { t: "bool", n: "adultAccount" }, { t: "bool", n: "wantsNoKidsMode" }, { t: "int", n: "score" }, { t: "int", n: "animusScore" }, { n: "info" }]
            };
            var rpcSpoofs = {};
            var rpcLastParams = {};
            var rpcSeenCount = {};
            var rpcSeenOrder = [];
            var rpcSpoofHooks = {};
            function writeArg(m, args, idx, val, base) {
              const p = m[idx];
              if (!p || !p.t) return;
              const a = args[idx + (base === void 0 ? 1 : base)];
              if (!a) return;
              try {
                if (p.t === "int") a.writeS32(parseInt(val, 10) || 0);
                else if (p.t === "uint") a.writeU32(parseInt(val, 10) >>> 0);
                else if (p.t === "byte") a.writeU8(parseInt(val, 10) || 0);
                else if (p.t === "bool") a.writeU8(val === true || val === "true" || val === 1 || val === "1" ? 1 : 0);
                else if (p.t === "float") a.writeFloat(parseFloat(val) || 0);
                else if (p.t === "string") a.writePointer(Il2Cpp.string(String(val)).handle);
              } catch (e) {
              }
            }
            function setSpoof(name, key, value) {
              const sch = RPC_SCHEMA[name];
              if (!sch) return { ok: false, err: "unknown rpc " + name };
              let idx = -1;
              if (typeof key === "number") idx = key;
              else for (let i = 0; i < sch.length; i++) if (sch[i].n === key) {
                idx = i;
                break;
              }
              if (idx < 0 || idx >= sch.length) return { ok: false, err: "no param " + key };
              if (!rpcSpoofs[name]) rpcSpoofs[name] = {};
              rpcSpoofs[name][idx] = value;
              if (!rpcSpoofHooks[name]) installRpcSpoofHooks();
              return { ok: true, rpc: name, idx, param: sch[idx].n, value };
            }
            function clearSpoofs(name) {
              if (name) delete rpcSpoofs[name];
              else rpcSpoofs = {};
              return { ok: true };
            }
            function bumpSpoof(name, idx, delta) {
              const sch = RPC_SCHEMA[name];
              if (!sch || !sch[idx]) return { ok: false, err: "bad param" };
              const key = sch[idx].n;
              let cur = rpcSpoofs[name] && rpcSpoofs[name][idx] !== void 0 ? Number(rpcSpoofs[name][idx]) : rpcLastParams[name] && rpcLastParams[name][key] !== void 0 ? Number(rpcLastParams[name][key]) : 0;
              if (isNaN(cur)) cur = 0;
              const step = sch[idx].t === "float" ? 0.1 : 1;
              const next = cur + delta * step;
              return setSpoof(name, idx, sch[idx].t === "float" ? next : Math.round(next));
            }
            function loadLastIntoSpoofs(name) {
              const last = rpcLastParams[name];
              if (!last) return { ok: false, err: "never seen this RPC fire" };
              let n = 0;
              for (const k in last) {
                const r = setSpoof(name, k, last[k]);
                if (r.ok) n++;
              }
              return { ok: true, copied: n };
            }
            function readArg(p, args, idx, base) {
              if (!p || !p.t) return null;
              const a = args[idx + (base === void 0 ? 1 : base)];
              if (!a) return null;
              try {
                if (p.t === "int") return a.readS32();
                if (p.t === "uint") return a.readU32();
                if (p.t === "byte") return a.readU8();
                if (p.t === "bool") return a.readU8() !== 0;
                if (p.t === "float") return a.readFloat();
                if (p.t === "string") {
                  const sp = a.readPointer();
                  if (sp.isNull()) return null;
                  const len = sp.add(16).readS32();
                  if (len < 0 || len > 4096) return null;
                  return sp.add(20).readUtf16String(len);
                }
              } catch (e) {
              }
              return null;
            }
            function installRpcSpoofHooks() {
              try {
                const classes = ["EventManager", "NetworkPlayerFighterDriver", "NetworkGameMaster"];
                for (const cn of classes) {
                  const cls = GA.image.tryClass(cn);
                  if (!cls) continue;
                  for (const m of cls.methods) {
                    if (!m.name.startsWith("RPC_")) continue;
                    if (m.name.endsWith("@Invoker")) continue;
                    if (!RPC_SCHEMA[m.name]) continue;
                    if (rpcSpoofHooks[m.name]) continue;
                    const base = 1;
                    try {
                      Interceptor.attach(m.virtualAddress, {
                        onEnter(args) {
                          const schema = RPC_SCHEMA[m.name];
                          if (!schema) return;
                          const seen = {};
                          for (let i = 0; i < schema.length; i++) {
                            const v2 = readArg(schema[i], args, i, base);
                            if (v2 !== null && v2 !== void 0) seen[schema[i].n] = v2;
                          }
                          if (Object.keys(seen).length) {
                            rpcLastParams[m.name] = seen;
                            rpcSeenCount[m.name] = (rpcSeenCount[m.name] || 0) + 1;
                            rpcSeenOrder.push(m.name);
                            if (rpcSeenOrder.length > 64) rpcSeenOrder.shift();
                          }
                          const spoof = rpcSpoofs[m.name];
                          if (!spoof) return;
                          for (let i = 0; i < schema.length; i++) {
                            if (spoof[i] !== void 0 && spoof[i] !== null && spoof[i] !== "") {
                              writeArg(schema, args, i, spoof[i], base);
                            }
                          }
                        }
                      });
                      rpcSpoofHooks[m.name] = true;
                    } catch (e) {
                    }
                  }
                }
                console.log("[IS] RPC spoof hooks installed: " + Object.keys(rpcSpoofHooks).length);
              } catch (e) {
                console.log("[IS] rpc hook err: " + e.message);
              }
            }
            var PLAYER_ESP = { enabled: false, canvas: ptr(0), edges: [], lastErr: "" };
            function espEnsureOverlay() {
              if (PLAYER_ESP.canvas && !PLAYER_ESP.canvas.isNull()) return true;
              try {
                const Core = Il2Cpp.domain.assembly("UnityEngine.CoreModule");
                const UIM = Il2Cpp.domain.assembly("UnityEngine.UIModule");
                const UGI = Il2Cpp.domain.assembly("UnityEngine.UI");
                const goCls = Core.image.class("UnityEngine.GameObject");
                const rtCls = Core.image.class("UnityEngine.RectTransform");
                const canvasCls = UIM.image.class("UnityEngine.Canvas");
                const crCls = UIM.image.class("UnityEngine.CanvasRenderer");
                const imageCls = UGI.image.class("UnityEngine.UI.Image");
                const root = melonNewGo("ISEspOverlay", [rtCls, canvasCls]);
                if (!root || root.isNull()) throw new Error("overlay canvas creation failed");
                const canvas = UnityIcall.lookupComponent(root, canvasCls.handle);
                UnityIcall.setIntProp(canvasCls.handle, canvas, "set_renderMode", 0); // ScreenSpaceOverlay
                UnityIcall.setIntProp(canvasCls.handle, canvas, "set_sortingOrder", 32000);
                PLAYER_ESP.canvas = root;
                const rootTr = UnityIcall.getTransform()(root, ptr(0));
                // Create a bounded pool: 8 players x 4 edges. Unused outlines are hidden.
                for (let i = 0; i < 32; i++) {
                  const line = melonNewGo("ISEspRedBox_" + i, [rtCls, crCls, imageCls]);
                  if (!line || line.isNull()) throw new Error("overlay edge creation failed");
                  const tr = UnityIcall.getTransform()(line, ptr(0));
                  UnityIcall.setParentT(tr, rootTr, 0);
                  UnityIcall.setLocalScaleV(tr, 1, 1, 1);
                  const img = UnityIcall.lookupComponent(line, imageCls.handle);
                  UnityIcall.setFloatProp(imageCls.handle, img, "set_color", 1, 0.04, 0.04, 0.98);
                  UnityIcall.setActiveBool(line, 0);
                  PLAYER_ESP.edges.push({ go: line, tr });
                }
                return true;
              } catch (e) {
                PLAYER_ESP.lastErr = e && e.message ? e.message : String(e);
                return false;
              }
            }
            function espHideAll() {
              for (const edge of PLAYER_ESP.edges) {
                try { UnityIcall.setActiveBool(edge.go, 0); } catch (e) { }
              }
            }
            function espProject(cam, x, y, z) {
              const p = cam.method("WorldToScreenPoint", 1).invoke(v3(x, y, z));
              return { x: p.field("x").value, y: p.field("y").value, z: p.field("z").value };
            }
            function espSetEdge(edge, x, y, w, h) {
              UnityIcall.setActiveBool(edge.go, 1);
              UnityIcall.setLocalPosV(edge.tr, x, y, 0);
              UnityIcall.setFloatProp(Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.RectTransform").handle, edge.tr, "set_sizeDelta", Math.max(2, w), Math.max(2, h));
            }
            function espTick() {
              if (!PLAYER_ESP.enabled) return;
              try {
                if (!espEnsureOverlay()) return;
                const cam = gm && !gm.isNull() ? gm.field("MainCamera").value : null;
                if (!cam || cam.isNull()) { espHideAll(); return; }
                const Screen = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.Screen");
                const sw = Screen.method("get_width", 0).invoke().toInt32();
                const sh = Screen.method("get_height", 0).invoke().toInt32();
                const rootTr = UnityIcall.getTransform()(PLAYER_ESP.canvas, ptr(0));
                const fighters = liveFighters();
                let box = 0;
                for (const f of fighters) {
                  if (box >= 8) break;
                  if (!f || f.isNull() || fighter && !fighter.isNull() && f.handle.equals(fighter.handle)) continue;
                  const tr = UnityIcall.getTransform()(f.handle, ptr(0));
                  if (!tr || tr.isNull()) continue;
                  const pos = UnityIcall.worldPosition(tr);
                  if (!pos) continue;
                  const top = espProject(cam, pos.x, pos.y + 1.8, pos.z);
                  const bottom = espProject(cam, pos.x, pos.y - 0.9, pos.z);
                  if (top.z <= 0 || bottom.z <= 0) continue;
                  const x1 = Math.min(top.x, bottom.x), x2 = Math.max(top.x, bottom.x);
                  const y1 = Math.min(top.y, bottom.y), y2 = Math.max(top.y, bottom.y);
                  const height = Math.max(12, y2 - y1);
                  const width = Math.max(8, height * 0.42);
                  const cx = (x1 + x2) / 2;
                  const cy = (y1 + y2) / 2;
                  const base = box * 4;
                  const left = cx - width / 2 - sw / 2;
                  const right = cx + width / 2 - sw / 2;
                  const bottomY = cy - height / 2 - sh / 2;
                  const topY = cy + height / 2 - sh / 2;
                  espSetEdge(PLAYER_ESP.edges[base], (cx - sw / 2), topY, width, 3);
                  espSetEdge(PLAYER_ESP.edges[base + 1], (cx - sw / 2), bottomY, width, 3);
                  espSetEdge(PLAYER_ESP.edges[base + 2], left, cy - sh / 2, 3, height);
                  espSetEdge(PLAYER_ESP.edges[base + 3], right, cy - sh / 2, 3, height);
                  box++;
                }
                for (let i = box * 4; i < PLAYER_ESP.edges.length; i++) UnityIcall.setActiveBool(PLAYER_ESP.edges[i].go, 0);
              } catch (e) {
                PLAYER_ESP.lastErr = e && e.message ? e.message : String(e);
                espHideAll();
              }
            }
            var mVisApplied = null;
            function playMenuOpenSound() {
              try {
                const clips = allAudioClips();
                if (!clips.length) return;
                // Prefer a clip explicitly named for the menu or UI; use the
                // first available clip only when the game exposes no such name.
                let index = clips.findIndex((clip) => /menu|open|ui|select/i.test(String(clip.name || "")));
                if (index < 0) index = 0;
                playSound(index, "local");
              } catch (e) {
              }
            }
            function applyMenuState() {
              if (mVis === mVisApplied) return;
              mVisApplied = mVis;
              if (mVis) {
                playMenuOpenSound();
                curM = 0;
                selI = 0;
                uiCurM = 0;
                wristBones();
                if (uiMode === 1) {
                  ensureButtons();
                  WristUI.setVisible(true);
                  wristIntentVisible = false;
                } else {
                  render();
                }
                if (rightPanelWanted) {
                  ensureRightPanel();
                  ensureRightButtons();
                }
              } else {
                closeMenus();
              }
            }
            function reassertMovementAfterMenuClose() {
              try {
                if (moveMods.jump !== 1 || moveMods.gravity !== 1 || moveMods.air !== 1 || moveMods.noCooldown || gravityKeeperOn || moveRestorePending) applyMove();
              } catch (e) { }
              try {
                if (speedKeeperOn) applyMoveBundle();
              } catch (e) { }
            }
            function closeMenus() {
              mVis = false;
              // The menu is only UI: keep active movement overrides applied when it hides.
              reassertMovementAfterMenuClose();
              wristIntentVisible = false;
              wristIntentText = null;
              if (WristRight) WristRight.setVisible(false);
              WristUI.setVisible(false);
              try {
                const lwm = fighter.field("LeftWristMenu").value;
                if (lwm && !lwm.isNull()) {
                  lwm.field("progress").value = 0;
                  lwm.field("unclampedProgress").value = 0;
                }
              } catch (e) {
              }
            }
            function tickAutoHealth() {
              if (!AUTO_HEALTH.active || frame - AUTO_HEALTH.lastFrame < 3) return;
              AUTO_HEALTH.lastFrame = frame;
              try {
                if (!initRefs()) throw new Error("player refs unavailable");
                const value = AUTO_HEALTH.values[AUTO_HEALTH.index];
                fighter.field("CurrentHealth").value = value;
                AUTO_HEALTH.index = (AUTO_HEALTH.index + 1) % AUTO_HEALTH.values.length;
              } catch (e) {
                AUTO_HEALTH.active = false;
                menuToast("auto health stopped: " + e.message);
              }
            }
            function tickArmorTintLock() {
              if (!ARMOR_TINT_LOCK.active || ARMOR_TINT_LOCK.lastFrame === frame) return;
              ARMOR_TINT_LOCK.lastFrame = frame;
              try {
                if (!gm || gm.isNull() || !fighter || fighter.isNull()) throw new Error("player refs unavailable");
                const manager = gm.field("armoryManager").value;
                if (!manager || manager.isNull()) throw new Error("ArmoryManager unavailable");
                manager.method("ApplyArmorTints", 3).invoke(MARM.body, MARM.trim, fighter);
                ARMOR_TINT_LOCK.lastError = "";
              } catch (e) {
                ARMOR_TINT_LOCK.active = false;
                ARMOR_TINT_LOCK.lastError = e.message || String(e);
                menuToast("per-frame tint stopped: " + ARMOR_TINT_LOCK.lastError);
              }
            }
            function menuTick() {
              if ((frame & 127) === 0) {
                initRefs();
                cacheOffsets();
              }
              try {
                if (MP.enabled) mpTick();
              } catch (e) {
              }
              tickAutoHealth();
              tickArmorTintLock();
              espTick();
              if (uiMode >= 1 && mVis) tickSmoothScroll();
              // Refresh the text menu periodically so the square particles fall.
              if (mVis && uiMode === 0 && frame % 8 === 0) render();
              const yH = readBtn(yOff);
              if (yH && !yW) mVis = !mVis;
              yW = yH;
              if (mVis) {
                let nav = 0;
                const rx = readAxisC(raOff, "x");
                const lx = readAxisC(laOff, "x");
                if (Math.abs(rx) > 0.5) nav = rx > 0 ? -1 : 1;
                else if (Math.abs(lx) > 0.5) nav = lx > 0 ? -1 : 1;
                else {
                  const ly = readAxisC(laOff, "y");
                  if (Math.abs(ly) > 0.6) nav = ly > 0 ? 1 : -1;
                }
                if (nav !== navDirLast) {
                  navDirLast = nav;
                  navRepeat = 0;
                  if (nav !== 0) menuStep(nav);
                } else if (nav !== 0) {
                  navRepeat++;
                  if (navRepeat > 18 && navRepeat % 5 === 0) menuStep(nav);
                }
                const aH = readBtn(aOff);
                if (uiMode === 0 && aH && !aW) {
                  const it = MI[curM];
                  if (it && it[selI]) {
                    const i = it[selI];
                    if (i.s !== void 0) {
                      curM = i.s;
                      selI = 0;
                      render();
                    } else if (i.a) {
                      i.a();
                      render();
                    }
                  }
                }
                aW = aH;
                const bH = readBtn(bOff);
                if (bH && !bW && curM !== 0) {
                  curM = 0;
                  selI = 0;
                  render();
                }
                bW = bH;
              }
              if (CFG.invulnerable && frame & 1) try {
                fighter.field("invulnerable").value = true;
              } catch (e) {
              }
              if (CFG.gravityEnabled) {
                try {
                  lpfdH.add(gvOff).add(4).writeFloat(CFG.gravityStrength);
                  lpfdH.add(velOff).add(4).writeFloat(CFG.gravityStrength);
                } catch (e) {
                }
              }
              if (CFG.megaJump) {
                try {
                  if (lpfdH.add(lpfd.class.field("groundedLastTick").offset).readByte())
                    lpfdH.add(velOff).add(4).writeFloat(CFG.megaJumpForce);
                } catch (e) {
                }
              }
            }
            function findClassAny(name) {
              if (!name) return null;
              try {
                const direct = GA.image.tryClass(name);
                if (direct) return direct;
              } catch (e) {
              }
              const short = name.indexOf(".") >= 0 ? name.substring(name.lastIndexOf(".") + 1) : name;
              let asms = [];
              try {
                asms = Il2Cpp.domain.assemblies;
              } catch (e) {
                return null;
              }
              for (let i = 0; i < asms.length; i++) {
                try {
                  const c = asms[i].image.tryClass(name);
                  if (c) return c;
                } catch (e) {
                }
              }
              for (let i = 0; i < asms.length; i++) {
                try {
                  const c = asms[i].image.tryClass(short);
                  if (c) return c;
                } catch (e) {
                }
              }
              return null;
            }
            function instanceOf(cls) {
              if (!cls) return null;
              const statics = ["instance", "Instance", "_instance", "s_instance", "<Instance>k__BackingField"];
              for (let i = 0; i < statics.length; i++) {
                try {
                  const f = cls.field(statics[i]);
                  if (!f || !f.isStatic) continue;
                  const v2 = f.value;
                  if (v2 && !v2.isNull()) return v2;
                } catch (e) {
                }
              }
              return null;
            }
            function forEachFighter(cb) {
              const out = [];
              if (!gm || gm.isNull()) return out;
              let fs = null;
              try {
                fs = gm.field("Fighters").value;
              } catch (e) {
                return out;
              }
              if (!fs || fs.isNull()) return out;
              let count = 0;
              try {
                count = fs.method("get_Count").invoke().toInt32();
              } catch (e) {
                return out;
              }
              for (let i = 0; i < count; i++) {
                try {
                  const f = fs.method("get_Item").invoke(i);
                  if (!f || f.isNull()) continue;
                  out.push(f);
                  if (cb) cb(f, i);
                } catch (e) {
                }
              }
              return out;
            }
            const RPC_CLASS = {
              RPC_ReadyEncounter: "EventManager",
              RPC_ActivateEncounter: "EventManager",
              RPC_CompleteEncounter: "EventManager",
              RPC_StartLevel: "EventManager",
              RPC_SpawnEncounterWave: "EventManager",
              RPC_GiveSkillToPlayer: "EventManager",
              RPC_ShowWeaponChoice: "EventManager",
              RPC_WinRun: "EventManager",
              RPC_KickVote: "EventManager",
              RPC_KickVoteResult: "EventManager",
              RPC_InitNetworkPlayerFighter: "NetworkPlayerFighterDriver",
              RPC_SetRevives: "NetworkPlayerFighterDriver",
              RPC_SetBossEncounterIndexes: "NetworkGameMaster",
              RPC_HealPlayer: "EventManager"
            };
            function rpcInstanceFor(cn) {
              try {
                if (cn === "EventManager") {
                  const v2 = gm.field("Events").value;
                  if (v2 && !v2.isNull()) return v2;
                } else if (cn === "NetworkGameMaster") {
                  const v2 = gm.field("NetGameMaster").value;
                  if (v2 && !v2.isNull()) return v2;
                } else if (cn === "NetworkPlayerFighterDriver") {
                  const v2 = localNfd();
                  if (v2 && !v2.isNull()) return v2;
                }
              } catch (e) {
              }
              return instanceOf(findClassAny(cn));
            }
            function isInternalParam(tn) {
              return tn.indexOf("RpcInfo") >= 0 || tn.indexOf("NetworkRunner") >= 0 || tn.indexOf("PlayerRef") >= 0 || tn.indexOf("RpcParams") >= 0;
            }
            function defaultForParam(pt) {
              const tn = pt && pt.name ? pt.name : String(pt);
              if (isInternalParam(tn)) return null;
              if (pt && pt.isValueType) {
                switch (tn) {
                  case "Boolean":
                    return false;
                  case "Single":
                    return 0;
                  case "Double":
                    return 0;
                  case "Int64":
                  case "UInt64":
                    return 0;
                  default:
                    return 0;
                }
              }
              if (tn === "String") return "";
              return null;
            }
            function paramTypesOf(m) {
              if (!m) return [];
              try {
                if (Array.isArray(m.parameters)) {
                  return m.parameters.map(function(p) {
                    return p && p.type ? p.type : { name: "?" };
                  });
                }
              } catch (e) {
              }
              try {
                if (Array.isArray(m.parameterTypes)) return m.parameterTypes;
              } catch (e2) {
              }
              return [];
            }
            function paramCountOf(m) {
              return paramTypesOf(m).length;
            }
            function buildRpcArgs(method, schema, overrides, useSpoof) {
              const args = [];
              const types = paramTypesOf(method);
              const overridesArr = Array.isArray(overrides) ? overrides : null;
              const overridesObj = overridesArr ? null : overrides;
              for (let i = 0; i < types.length; i++) {
                const pt = types[i];
                const tn = pt && pt.name ? pt.name : String(pt);
                const pname = method.parameters && method.parameters[i] ? method.parameters[i].name : "";
                if (isInternalParam(tn)) {
                  args.push(null);
                  continue;
                }
                let spec = null;
                for (let k = 0; k < schema.length; k++) {
                  if (schema[k].n === pname) {
                    spec = schema[k];
                    break;
                  }
                }
                if (!spec && i < schema.length) spec = schema[i];
                const key = spec ? spec.n : pname || "arg" + i;
                let val = null;
                let got = false;
                if (overridesArr && i < overridesArr.length && overridesArr[i] !== void 0) {
                  val = overridesArr[i];
                  got = true;
                } else if (overridesObj && overridesObj[key] !== void 0) {
                  val = overridesObj[key];
                  got = true;
                } else if (useSpoof && rpcSpoofs[method.name] && rpcSpoofs[method.name][key] !== void 0) {
                  val = rpcSpoofs[method.name][key];
                  got = true;
                } else if (rpcLastParams[method.name] && rpcLastParams[method.name][key] !== void 0) {
                  val = rpcLastParams[method.name][key];
                  got = true;
                }
                if (!got) {
                  args.push(defaultForParam(pt));
                  continue;
                }
                if (tn === "String") args.push(String(val));
                else if (tn === "Boolean") args.push(val === true || val === "true" || val === 1 || val === "1");
                else if (tn === "Single" || tn === "Double") args.push(Number(val) || 0);
                else if (/NetworkId$/.test(tn) || /NetworkBool$/.test(tn)) args.push(Number(val) || 0);
                else if (/^(System\.(U?Int|Byte|SByte|Int16|UInt16|Int64|UInt64))$/.test(tn)) args.push(parseInt(val, 10) || 0);
                else if (/Type$/.test(tn) || /Tint$/.test(tn) || /Mat$/.test(tn)) args.push(parseInt(val, 10) || 0);
                else args.push(parseInt(val, 10) || 0);
              }
              return args;
            }
            function findRpcMethod(name) {
              const schema = RPC_SCHEMA[name];
              if (!schema) return null;
              const cls = findClassAny(RPC_CLASS[name]);
              if (!cls) return null;
              const cands = cls.methods.filter((m) => m.name === name);
              if (!cands.length) return null;
              for (let i = 0; i < cands.length; i++) {
                if (paramCountOf(cands[i]) === schema.length) return cands[i];
              }
              let best = cands[0], bestDelta = Infinity;
              for (let i = 0; i < cands.length; i++) {
                const d = Math.abs(paramCountOf(cands[i]) - schema.length);
                if (d < bestDelta) {
                  bestDelta = d;
                  best = cands[i];
                }
              }
              return best;
            }
            const MP_SYNC = "ISU_Sync";
            const MP_ACTION = "ISU_Action";
            const MP_ADMIN = "ISU_Admin";
            const MP_PING = "ISU_Ping";
            const MP_EVENT_CODE = 99;
            const MP_PROP_KEY = "ISU_Data";
            const MP_PROP_EVENT = "isu";
            const MP = {
              enabled: false,
              broadcast: true,
              visible: true,
              isAdmin: true,
              color: "#00FF00",
              syncInterval: 2,
              lastSync: 0,
              lastBroadcast: "",
              users: {},
              log: [],
              bans: {},
              selfId: "",
              selfName: "",
              photonReady: false,
              photonError: "",
              receiveQueue: [],
              hookInstalled: false,
              lastEventSeen: 0
            };
            function mpLog(msg) {
              const d = /* @__PURE__ */ new Date();
              const hh = String(d.getHours()).padStart(2, "0");
              const mm = String(d.getMinutes()).padStart(2, "0");
              const ss = String(d.getSeconds()).padStart(2, "0");
              MP.log.unshift("[" + hh + ":" + mm + ":" + ss + "] " + msg);
              if (MP.log.length > 200) MP.log.length = 200;
              console.log("[MP] " + msg);
            }
            function mpSerialize(data) {
              const parts = [];
              for (const k in data) {
                let v2 = data[k];
                v2 = v2 === null || v2 === void 0 ? "" : String(v2);
                v2 = v2.split("||").join("__PIPE__").split("=").join("__EQ__");
                parts.push(k + "=" + v2);
              }
              return parts.join("||");
            }
            function mpDeserialize(s) {
              const out = {};
              if (!s) return out;
              const pairs = String(s).split("||");
              for (let i = 0; i < pairs.length; i++) {
                const p = pairs[i];
                if (!p) continue;
                const eq = p.indexOf("=");
                if (eq < 0) continue;
                const k = p.substring(0, eq);
                let v2 = p.substring(eq + 1);
                v2 = v2.split("__PIPE__").join("||").split("__EQ__").join("=");
                out[k] = v2;
              }
              return out;
            }
            function photonClass(shortName) {
              const full = findClassAny("Photon.Pun." + shortName) || findClassAny(shortName);
              return full || null;
            }
            function photonHashtable() {
              const htC = findClassAny("ExitGames.Client.Photon.Hashtable") || findClassAny("Hashtable");
              if (!htC) return null;
              try {
                return htC.new();
              } catch (e) {
                return null;
              }
            }
            function htPut(ht, key, val) {
              try {
                const add = ht.method("Add", 2);
                add.invoke(ht, Il2Cpp.string(key), Il2Cpp.string(String(val)));
                return true;
              } catch (e) {
                try {
                  ht.method("set_Item", 2).invoke(ht, Il2Cpp.string(key), Il2Cpp.string(String(val)));
                  return true;
                } catch (e2) {
                  return false;
                }
              }
            }
            function htGet(ht, key) {
              try {
                const v2 = ht.method("get_Item", 1).invoke(ht, Il2Cpp.string(key));
                if (v2 && !v2.isNull()) return v2.toString();
              } catch (e) {
              }
              return null;
            }
            function buildRaiseOpts() {
              const reoC = findClassAny("Photon.Realtime.RaiseEventOptions") || findClassAny("RaiseEventOptions");
              const soC = findClassAny("ExitGames.Client.Photon.SendOptions") || findClassAny("SendOptions");
              let reo = null;
              let so = null;
              if (reoC) {
                try {
                  reo = reoC.new();
                  const f = reoC.field("Receivers");
                  if (f) reo.handle.add(f.offset).writeU8(1);
                } catch (e) {
                  reo = null;
                }
              }
              if (soC) {
                try {
                  so = soC.new();
                  const f = soC.field("SendReliable");
                  if (f) so.handle.add(f.offset).writeU8(1);
                } catch (e) {
                  so = null;
                }
              }
              return { reo, so };
            }
            function mpRaise(payloadObj) {
              const net = photonClass("PhotonNetwork");
              if (!net) {
                MP.photonError = "PhotonNetwork not found";
                return false;
              }
              const raise3 = net.method("RaiseEvent", 4);
              if (!raise3) {
                MP.photonError = "RaiseEvent not found";
                return false;
              }
              const payload = mpSerialize(payloadObj);
              const ht = photonHashtable();
              if (!ht) {
                MP.photonError = "Hashtable not found";
                return false;
              }
              if (!htPut(ht, MP_PROP_EVENT, payload)) {
                MP.photonError = "Hashtable.Add failed";
                return false;
              }
              const o = buildRaiseOpts();
              try {
                if (o.reo && o.so) raise3.invoke(MP_EVENT_CODE, ht, o.reo, o.so);
                else if (o.reo) raise3.invoke(MP_EVENT_CODE, ht, o.reo, null);
                else if (o.so) raise3.invoke(MP_EVENT_CODE, ht, null, o.so);
                else raise3.invoke(MP_EVENT_CODE, ht, null, null);
                MP.photonError = "";
                MP.lastBroadcast = (/* @__PURE__ */ new Date()).toISOString();
                return true;
              } catch (e) {
                MP.photonError = "RaiseEvent: " + e.message;
                return false;
              }
            }
            function mpSetProp(payloadObj) {
              const net = photonClass("PhotonNetwork");
              if (!net) return false;
              try {
                const lp = net.field("LocalPlayer").value;
                if (!lp || lp.isNull()) return false;
                const ht = photonHashtable();
                if (!ht) return false;
                if (!htPut(ht, MP_PROP_KEY, mpSerialize(payloadObj))) return false;
                lp.method("SetCustomProperties", 1).invoke(lp, ht);
                return true;
              } catch (e) {
                return false;
              }
            }
            function mpSend(payloadObj, useProp) {
              if (useProp) return mpSetProp(payloadObj);
              if (mpRaise(payloadObj)) return true;
              return mpSetProp(payloadObj);
            }
            function installPhotonHook() {
              if (MP.hookInstalled) return true;
              const lbc = findClassAny("Photon.Realtime.LoadBalancingClient") || findClassAny("LoadBalancingClient");
              if (!lbc) {
                MP.photonError = "LoadBalancingClient not found";
                return false;
              }
              const m = lbc.methods.find((x) => x.name === "OnEvent" && paramCountOf(x) === 1);
              if (!m) {
                MP.photonError = "OnEvent not found";
                return false;
              }
              try {
                Interceptor.attach(m.virtualAddress, {
                  onEnter(args) {
                    try {
                      const ed = args[1];
                      if (ed.isNull()) return;
                      MP.receiveQueue.push(ed.toString());
                      if (MP.receiveQueue.length > 64) MP.receiveQueue.shift();
                    } catch (e) {
                    }
                  }
                });
                MP.hookInstalled = true;
                MP.photonError = "";
                console.log("[MP] Photon OnEvent hooked");
                return true;
              } catch (e) {
                MP.photonError = "hook: " + e.message;
                return false;
              }
            }
            function mpDrainQueue() {
              if (!MP.receiveQueue.length) return;
              const batch = MP.receiveQueue.splice(0, MP.receiveQueue.length);
              for (let i = 0; i < batch.length; i++) {
                try {
                  const ed = new Il2Cpp.Object(ptr(batch[i]));
                  const codeProp = ed.class.methods.find((m) => m.name === "get_Code");
                  if (!codeProp) continue;
                  const code2 = codeProp.invoke(ed).toInt32() & 255;
                  if (code2 !== MP_EVENT_CODE) continue;
                  let data = null;
                  try {
                    data = ed.method("get_CustomData").invoke(ed);
                  } catch (e) {
                    try {
                      data = ed.method("get_Parameters").invoke(ed);
                    } catch (e2) {
                      continue;
                    }
                  }
                  if (!data || data.isNull()) continue;
                  const raw = htGet(data, MP_PROP_EVENT);
                  if (raw) {
                    MP.lastEventSeen = Date.now();
                    mpHandleMessage(raw);
                  }
                } catch (e) {
                }
              }
            }
            function mpPollProps() {
              const net = photonClass("PhotonNetwork");
              if (!net) return;
              try {
                const list = net.field("PlayerList").value;
                if (!list || list.isNull()) return;
                const n = list.method("get_Length").invoke().toInt32();
                for (let i = 0; i < n; i++) {
                  try {
                    const p = list.method("get_Item").invoke(i);
                    if (!p || p.isNull()) continue;
                    const cp = p.method("get_CustomProperties").invoke(p);
                    if (!cp || cp.isNull()) continue;
                    const raw = htGet(cp, MP_PROP_KEY);
                    if (raw) {
                      MP.lastEventSeen = Date.now();
                      mpHandleMessage(raw);
                    }
                  } catch (e) {
                  }
                }
              } catch (e) {
              }
            }
            function localPlayerId() {
              const net = photonClass("PhotonNetwork");
              if (!net) return "local";
              try {
                const lp = net.field("LocalPlayer").value;
                if (!lp || lp.isNull()) return "local";
                const a = lp.method("get_ActorNumber").invoke(lp).toInt32();
                return "a" + a;
              } catch (e) {
              }
              return "local";
            }
            var CURRENCY_FIELDS = ["Gems", "ManaShards", "Essence", "Animus", "Geodes"];
            var CURRENCY_ALIASES = {
              gems: "Gems",
              gold: "Essence",
              essence: "Essence",
              shards: "ManaShards",
              manaShards: "ManaShards",
              crystals: "Geodes",
              geode: "Geodes",
              geodes: "Geodes",
              essences: "Animus",
              animus: "Animus"
            };
            function resolveCurrencyField(key) {
              if (CURRENCY_ALIASES[key]) return CURRENCY_ALIASES[key];
              var k = String(key || "");
              return k ? k.charAt(0).toUpperCase() + k.slice(1) : k;
            }
            function savedValuesInstance() {
              const sv = GA.image.class("SavedValues");
              const inst = sv.field("instance").value;
              if (!inst || inst.isNull()) return null;
              return inst;
            }
            function unwrapSaved(inst, field) {
              const raw = inst.field(field).value;
              if (!raw || raw.isNull || raw.isNull()) return { wrapper: null, value: raw };
              try {
                if (raw.class && raw.class.field("value")) {
                  return { wrapper: raw, value: raw.field("value").value };
                }
              } catch (e) {
              }
              return { wrapper: null, value: raw };
            }
            function readSavedNumber(inst, field) {
              try {
                const u = unwrapSaved(inst, field);
                if (u.wrapper) {
                  let retrieved = null;
                  try {
                    retrieved = !!u.wrapper.field("retrievedValue").value;
                  } catch (e) {
                  }
                  return { n: u.value, retrieved };
                }
                return { n: u.value, retrieved: null };
              } catch (e) {
                return { n: null, err: e.message };
              }
            }
            function writeSavedNumber(inst, field, amount) {
              const n = parseInt(amount, 10);
              if (isNaN(n)) return { ok: false, err: "not a number: " + amount };
              try {
                const u = unwrapSaved(inst, field);
                if (u.wrapper) {
                  u.wrapper.field("value").value = n;
                  try {
                    u.wrapper.field("retrievedValue").value = true;
                  } catch (e) {
                  }
                  try {
                    u.wrapper.field("forceNextSet").value = true;
                  } catch (e) {
                  }
                } else {
                  try {
                    inst.field(field).value = n;
                  } catch (e) {
                    inst.field(field).value.field("value").value = n;
                  }
                }
                const back = readSavedNumber(inst, field);
                return { ok: back.n === n, wrote: n, readBack: back.n, retrieved: back.retrieved };
              } catch (e) {
                return { ok: false, err: e.message };
              }
            }
            function localNfd() {
              try {
                if (fighter && !fighter.isNull()) {
                  const v2 = fighter.field("nfd").value;
                  if (v2 && !v2.isNull()) return v2;
                }
              } catch (e) {
              }
              try {
                if (lpfd && !lpfd.isNull()) {
                  const f = lpfd.field("fighter").value;
                  if (f && !f.isNull()) {
                    const v2 = f.field("nfd").value;
                    if (v2 && !v2.isNull()) return v2;
                  }
                }
              } catch (e) {
              }
              return null;
            }
            function localPlayerName() {
              try {
                const nfd = localNfd();
                if (nfd) {
                  for (const f of ["savedDisplayName", "cache_DisplayName", "_DisplayName"]) {
                    try {
                      const v2 = nfd.field(f).value;
                      if (v2) {
                        const str = v2.toString();
                        if (str) return str;
                      }
                    } catch (e) {
                    }
                  }
                }
              } catch (e) {
              }
              return "Me";
            }
            function mpEnsureUser(id, name) {
              if (!MP.users[id]) {
                MP.users[id] = { playerId: id, playerName: name || id, modVersion: "?", displayColor: "#FFFFFF", isVisible: true, isAdminUser: false, lastSeen: Date.now(), recentActions: [], frozen: false, muted: false, exposedValues: {} };
                mpLog("Joined: " + (name || id));
              }
              return MP.users[id];
            }
            function mpHandleMessage(raw) {
              const d = mpDeserialize(raw);
              if (!d || !d.type) return;
              const sender = d.id || "?";
              if (MP.bans[sender]) return;
              if (d.type === MP_SYNC) {
                const u = mpEnsureUser(sender, d.name);
                u.lastSeen = Date.now();
                if (d.name) u.playerName = d.name;
                if (d.ver) u.modVersion = d.ver;
                if (d.color) u.displayColor = d.color;
                if (d.visible !== void 0) u.isVisible = d.visible === "True" || d.visible === "true";
                if (d.admin !== void 0) u.isAdminUser = d.admin === "True" || d.admin === "true";
              } else if (d.type === MP_ACTION) {
                const u = MP.users[sender];
                if (!u || !u.isVisible) return;
                u.lastSeen = Date.now();
                const act = d.action || "?";
                const hh = (/* @__PURE__ */ new Date()).toISOString().substring(11, 19);
                u.recentActions.unshift("[" + hh + "] " + act);
                if (u.recentActions.length > 50) u.recentActions.length = 50;
                if (act === "STATE_DUMP" && d.payload) {
                  try {
                    const pv = JSON.parse(d.payload);
                    for (const k in pv) u.exposedValues[k] = pv[k];
                  } catch (e) {
                  }
                }
              } else if (d.type === MP_ADMIN) {
                mpHandleAdmin(sender, d);
              } else if (d.type === MP_PING) {
                const u = mpEnsureUser(sender, d.name);
                u.lastSeen = Date.now();
              }
            }
            function mpHandleAdmin(sender, d) {
              const u = MP.users[sender];
              if (!u) return;
              u.lastSeen = Date.now();
              const cmd = d.cmd || "";
              const argStr = d.val === void 0 ? "" : String(d.val);
              const num = parseInt(argStr, 10) || 0;
              const flt = parseFloat(argStr) || 0;
              const exp = rpc.exports;
              try {
                switch (cmd) {
                  case "heal":
                    exp.setHealth(fighter.field("MaxHealth").value);
                    mpLog("ADMIN: healed to " + fighter.field("MaxHealth").value);
                    break;
                  case "kill":
                    exp.kill();
                    mpLog("ADMIN: killed");
                    break;
                  case "sethp":
                    exp.setHealth(flt);
                    mpLog("ADMIN: HP=" + flt);
                    break;
                  case "setfaction":
                    exp.setFaction(num);
                    mpLog("ADMIN: faction=" + num);
                    break;
                  case "resize":
                    exp.setPlayerSize(flt);
                    mpLog("ADMIN: size=" + flt);
                    break;
                  case "giveskill":
                    exp.giveSkill(num, parseInt(d.val2, 10) || 1, d.enh === "True" || d.enh === "true");
                    mpLog("ADMIN: skill=" + num);
                    break;
                  case "removeskills":
                    exp.removeAllSkills();
                    mpLog("ADMIN: skills removed");
                    break;
                  case "setlevel":
                    exp.setLevel(num);
                    mpLog("ADMIN: level=" + num);
                    break;
                  case "setcurrency":
                    exp.setCurrency(num, parseInt(d.val2, 10) || 0);
                    mpLog("ADMIN: currency[" + num + "]=" + d.val2);
                    break;
                  case "scene":
                    exp.setScene(num);
                    mpLog("ADMIN: scene=" + num);
                    break;
                  case "freeze":
                    exp.freezeLocomotion(true);
                    u.frozen = true;
                    mpLog("ADMIN: frozen");
                    break;
                  case "unfreeze":
                    exp.freezeLocomotion(false);
                    u.frozen = false;
                    mpLog("ADMIN: unfrozen");
                    break;
                  case "getstate":
                    mpSendStateDump(sender);
                    break;
                }
              } catch (e) {
                mpLog("ADMIN " + cmd + " failed: " + e.message);
              }
            }
            function mpSendStateDump(targetId) {
              let payload = {};
              try {
                payload = {
                  hp: fighter.field("CurrentHealth").value,
                  maxHp: fighter.field("MaxHealth").value,
                  level: rpc.exports.getCurrentLevel(),
                  pos: rpc.exports.getPosition(),
                  name: localPlayerName()
                };
              } catch (e) {
              }
              mpSend({ type: MP_ACTION, id: MP.selfId, name: MP.selfName, action: "STATE_DUMP", payload: JSON.stringify(payload) });
              mpLog("Sent state dump to " + targetId);
            }
            function mpPrune() {
              const now = Date.now();
              for (const id in MP.users) {
                if (now - MP.users[id].lastSeen > 15e3) {
                  mpLog("Disconnected: " + MP.users[id].playerName);
                  delete MP.users[id];
                }
              }
            }
            function mpBroadcastPresence() {
              if (!MP.enabled || !MP.broadcast) return;
              MP.selfId = localPlayerId();
              MP.selfName = localPlayerName();
              mpSend({ type: MP_SYNC, id: MP.selfId, name: MP.selfName, ver: "ISU-FRIDA-1", color: MP.color, visible: MP.visible, admin: MP.isAdmin });
            }
            function mpTick() {
              if (!MP.enabled) return;
              if (!MP.photonReady) {
                MP.photonReady = !!photonClass("PhotonNetwork");
                if (MP.photonReady && !MP.hookInstalled) installPhotonHook();
              }
              if (!MP.photonReady) return;
              mpDrainQueue();
              const now = Date.now();
              if (now - MP.lastSync >= MP.syncInterval * 1e3) {
                MP.lastSync = now;
                mpBroadcastPresence();
                mpPollProps();
                mpPrune();
              }
            }
            const PRESETS = [];
            function presetsPath() {
              return "ISPresets.txt";
            }
            function presetLoad() {
              PRESETS.length = 0;
              try {
                const PP = getPP();
                if (!PP) return PRESETS;
                if (!PP.method("HasKey", 1).invoke(pps("ISUltimatePresets"))) return PRESETS;
                const raw = PP.method("GetString", 2).invoke(pps("ISUltimatePresets"), Il2Cpp.string("")).toString();
                const lines = raw.split("\n");
                let cur = null;
                for (let i = 0; i < lines.length; i++) {
                  const ln = lines[i].trim();
                  if (ln.indexOf("PRESET:") === 0) {
                    cur = { name: ln.substring(7), items: [] };
                    PRESETS.push(cur);
                  } else if (cur && ln.indexOf("ITEM:") === 0) {
                    const ps = ln.substring(5).split("|");
                    if (ps.length >= 3) {
                      const it = { type: ps[0], key: ps[1], display: ps[2], params: {} };
                      for (let k = 3; k < ps.length; k++) {
                        const kv = ps[k].split("=");
                        if (kv.length === 2) it.params[kv[0]] = kv[1];
                      }
                      cur.items.push(it);
                    }
                  }
                }
              } catch (e) {
              }
              return PRESETS;
            }
            function presetSave() {
              try {
                const out = [];
                for (let i = 0; i < PRESETS.length; i++) {
                  out.push("PRESET:" + PRESETS[i].name);
                  const its = PRESETS[i].items;
                  for (let k = 0; k < its.length; k++) {
                    let line = "ITEM:" + its[k].type + "|" + its[k].key + "|" + its[k].display;
                    for (const pk in its[k].params) line += "|" + pk + "=" + its[k].params[pk];
                    out.push(line);
                  }
                }
                const PP = getPP();
                if (!PP) return;
                PP.method("SetString", 2).invoke(pps("ISUltimatePresets"), Il2Cpp.string(out.join("\n")));
                PP.method("Save", 0).invoke();
              } catch (e) {
              }
            }
            rpc.exports = {
              // Self-description of the menu's own tables.
              //
              // MI/MN live in this closure, so nothing outside the bundle can see
              // what rows exist or what pressing one does. That made the menu
              // effectively untestable offline: the static checker in
              // tools/check_menu.js has to re-parse the source with regexes to
              // learn the same thing, and it cannot tell whether a row's action
              // actually WORKS -- only that it is shaped correctly.
              //
              // With this export the offline suite can enumerate every screen and
              // row and invoke the real closures, which is how "the row runs clean
              // and changes nothing" gets caught before the headset. The server UI
              // uses it to render the menu without duplicating the tables.
              menuSchema() {
                const screens = {};
                for (const k of Object.keys(MI)) {
                  const key = Number(k);
                  screens[key] = (MI[key] || []).map((row, i) => ({
                    i,
                    label: (() => {
                      try {
                        return typeof row.l === "function" ? row.l() : row.l;
                      } catch (e) {
                        return "<label threw: " + e.message + ">";
                      }
                    })(),
                    nav: row.s === void 0 ? null : row.s,
                    hasAction: typeof row.a === "function",
                    // What the action actually calls, as text. Lets an offline test
                    // distinguish "invokes a named action" from "does nothing at all"
                    // without having to execute it.
                    actionCalls: typeof row.a === "function" ? String(row.a) : null
                  }));
                }
                return { titles: MN, screens, cur: curM, uiMode, style: UINAME[uiMode] };
              },
              // Press a row by (screen, rowIndex) using the same closure the
              // controller would. Returns what happened so a caller -- the test
              // suite or the server UI -- can confirm rather than assume.
              menuPress(screen, rowIndex) {
                const items = MI[screen];
                if (!items || !items[rowIndex]) return { ok: false, err: "no such row" };
                const row = items[rowIndex];
                const read = () => {
                  try {
                    return typeof row.l === "function" ? row.l() : row.l;
                  } catch (e) {
                    return "<label threw>";
                  }
                };
                const labelBefore = read();
                try {
                  if (row.s !== void 0) {
                    curM = row.s;
                    uiCurM = row.s;
                    selI = 0;
                    uiScroll = 0;
                    return { ok: true, label: labelBefore, labelBefore, nav: row.s };
                  }
                  if (typeof row.a === "function") {
                    row.a();
                    const label = read();
                    return {
                      ok: true,
                      label,
                      labelBefore,
                      acted: true,
                      changed: label !== labelBefore
                    };
                  }
                  return { ok: false, label: labelBefore, labelBefore, err: "row is inert" };
                } catch (e) {
                  return { ok: false, label: labelBefore, labelBefore, err: e.message };
                }
              },
              // Jump straight to a screen, using the same four lines the nav row
              // handler runs. Lets a caller (the server UI, the offline perf probe)
              // drive a tab switch without having to find the nav row first.
              // Build vs relayout counters for BOTH wrist panels. This is the
              // on-device proof that tab switches stopped reconstructing the panel:
              // builds should stay at 1-2 while relayouts climbs with every tab.
              wristStats() {
                const out = {};
                try {
                  out.left = WristUI.stats();
                } catch (e) {
                  out.left = null;
                }
                try {
                  const rp = typeof globalThis !== "undefined" ? globalThis.WristRight : null;
                  out.right = rp && rp.stats ? rp.stats() : null;
                } catch (e) {
                  out.right = null;
                }
                return out;
              },
              menuGoto(screen) {
                const key = Number(screen);
                if (!MI[key]) return { ok: false, err: "no such screen" };
                curM = key;
                uiCurM = key;
                selI = 0;
                uiScroll = 0;
                rebuildButtons();
                return { ok: true, cur: curM };
              },
              // Where does the wrist panel actually live? Transforms are CoreModule
              // and readable, unlike the icall-backed GameObject accessors.
              wristGeometry() {
                if (!initRefs()) return { connected: false };
                const out = {};
                try {
                  const lwm = fighter.field("LeftWristMenu").value;
                  if (!lwm || lwm.isNull()) return { err: "no LeftWristMenu" };
                  const scaler = lwm.field("canvasScaler").value;
                  out.hasCanvasScaler = !!(scaler && !scaler.isNull());
                  if (!out.hasCanvasScaler) return out;
                  out.scalerCls = scaler.class.name;
                  out.scalerPos = vec3Of(scaler.method("get_position").invoke());
                  out.scalerLocalScale = vec3Of(scaler.method("get_localScale").invoke());
                  out.scalerParentName = (() => {
                    try {
                      const par = scaler.method("get_parent").invoke();
                      return par.isNull() ? null : par.class.name;
                    } catch (e) {
                      return "err:" + e.message;
                    }
                  })();
                  const cam = gm.field("MainCamera").value;
                  if (cam && !cam.isNull()) {
                    const ctr = cam.method("get_transform").invoke();
                    out.camPos = vec3Of(ctr.method("get_position").invoke());
                    out.camFwd = vec3Of(ctr.method("get_forward").invoke());
                    if (out.scalerPos && out.camPos) {
                      out.deltaFromCam = { x: out.scalerPos.x - out.camPos.x, y: out.scalerPos.y - out.camPos.y, z: out.scalerPos.z - out.camPos.z };
                      out.distanceFromCam = Math.hypot(out.deltaFromCam.x, out.deltaFromCam.y, out.deltaFromCam.z).toFixed(3);
                    }
                  }
                  for (const h of ["LeftHandInput", "RightHandInput", "LeftHandT", "RightHandT"]) {
                    try {
                      const t = fighter.field(h).value;
                      if (t && !t.isNull()) out[h] = vec3Of(t.method("get_position").invoke());
                    } catch (e) {
                    }
                  }
                  return out;
                } catch (e) {
                  return { err: e.message };
                }
              },
              // Finds the wrist panel's GameObject by name. get_gameObject() is a
              // Unity internal call and aborts through the bridge, so we locate the
              // object by scanning the scene instead. GameObject is a CoreModule
              // type, which the bridge does handle.
              findSceneObjects(filter, wantActive) {
                if (!initRefs()) return { connected: false };
                const q = String(filter || "").toLowerCase();
                const onlyActive = wantActive !== false;
                const out = { err: null, objects: [] };
                try {
                  const CORE = Il2Cpp.domain.assembly("UnityEngine.CoreModule");
                  const Res = CORE.image.class("UnityEngine.Resources");
                  const GO = CORE.image.class("UnityEngine.GameObject");
                  const arr = Res.method("FindObjectsOfTypeAll", 1).invoke(GO.type);
                  if (!arr || arr.isNull()) return { err: "null array" };
                  const n = arr.method("get_Length").invoke().toInt32();
                  out.total = n;
                  for (let i = 0; i < n; i++) {
                    try {
                      const go = arr.method("get_Item").invoke(i);
                      if (!go || go.isNull()) continue;
                      const active = go.method("get_activeSelf").invoke().value;
                      if (onlyActive && !active) continue;
                      const name = go.method("get_name").invoke().toString();
                      if (q && name.toLowerCase().indexOf(q) < 0) continue;
                      if (out.objects.length >= 300) break;
                      const tr = go.method("get_transform").invoke();
                      out.objects.push({
                        name,
                        active,
                        layer: go.method("get_layer").invoke().toInt32(),
                        tag: (() => {
                          try {
                            return go.method("get_tag").invoke().toString();
                          } catch (e) {
                            return "?";
                          }
                        })(),
                        pos: vec3Of(tr.method("get_position").invoke())
                      });
                    } catch (e) {
                    }
                  }
                } catch (e) {
                  out.err = e.message;
                }
                return out;
              },
              // Two-phase on purpose. The per-frame hook is a JS callback on the same
              // single-threaded JS runtime as this export, so blocking here waiting
              // for it would deadlock - it could never run. Request on one call,
              // read on the next.
              wristSnapshotRequest() {
                if (!initRefs()) return { connected: false };
                wristCaptureResult = null;
                wristCaptureRequest = true;
                return { requested: true };
              },
              wristSnapshotRead() {
                if (!wristCaptureResult) return { err: "not captured yet - request, wait ~200ms, then read" };
                return wristCaptureResult;
              },
              bodyDiag() {
                if (!initRefs()) return { connected: false };
                const out = {};
                try {
                  const lwm = fighter.field("LeftWristMenu").value;
                  if (!lwm || lwm.isNull()) return { err: "no LeftWristMenu" };
                  const body = lwm.field("body").value;
                  if (!body || body.isNull()) return { err: "body is null" };
                  out.bodyClass = body.class.name;
                  out.bodyPtr = body.handle.toString();
                  const chain = [];
                  let cls = body.class;
                  for (let d = 0; cls && d < 10; d++) {
                    let names = [];
                    try {
                      names = cls.methods.map((m) => m.name);
                    } catch (e) {
                      names = ["<err:" + e.message + ">"];
                    }
                    chain.push({ depth: d, name: cls.name, methodCount: names.length, setText: names.filter((n) => /SetText|set_text/.test(n)) });
                    let up = null;
                    try {
                      up = cls.parent;
                    } catch (e) {
                      up = null;
                    }
                    out["hasParent" + d] = !!up;
                    cls = up;
                  }
                  out.chain = chain;
                  try {
                    const m1 = body.method("SetText", 1);
                    if (m1) {
                      out.bridgeSetText = {
                        name: m1.name,
                        paramCount: paramCountOf(m1),
                        paramTypes: paramTypesOf(m1).map((t) => t.name),
                        isStatic: m1.isStatic
                      };
                    } else {
                      out.bridgeSetText = null;
                    }
                  } catch (e) {
                    out.bridgeSetTextErr = e.message;
                  }
                  try {
                    const m0 = body.method("get_text", 0);
                    out.bridgeGetText = !!m0;
                  } catch (e) {
                    out.bridgeGetTextErr = e.message;
                  }
                  return out;
                } catch (e) {
                  return { err: e.message };
                }
              },
              wristDiag() {
                if (!initRefs()) return { connected: false };
                let bodyText = null;
                let progress = null;
                try {
                  const lwm = fighter.field("LeftWristMenu").value;
                  if (lwm && !lwm.isNull()) {
                    progress = lwm.field("progress").value;
                    const body = lwm.field("body").value;
                    if (body && !body.isNull()) bodyText = body.method("get_text").invoke().toString();
                  }
                } catch (e) {
                  return { err: e.message, applyCount: wristApplyCount };
                }
                return {
                  hookInstalled: wristHookInstalled,
                  applyCount: wristApplyCount,
                  activated: wristActivated,
                  intentVisible: wristIntentVisible,
                  intentLen: wristIntentText ? wristIntentText.length : 0,
                  mVis,
                  progress,
                  liveText: bodyText,
                  setTextOwner: wristSetTextOwner,
                  lastErr: wristLastErr,
                  icall: {
                    found: wristIcall.found,
                    active: wristIcall.active,
                    scaler: wristIcall.scaler,
                    texts: wristIcall.texts,
                    err: wristIcall.err,
                    lastMs: wristIcall.lastMs,
                    resolves: wristIcall.resolves,
                    calls: wristIcall.calls,
                    rticks: wristIcall.rticks || 0,
                    lastOpen: wristIcall.lastOpen,
                    panelNull: wristIcall.panelNull,
                    listFound: wristIcall.listFound,
                    cachedLeft: wristGoCache["LeftWristMenu"] ? wristGoCache["LeftWristMenu"].toString() : null
                  }
                };
              },
              // Diagnostic: get a genuine dlopen handle for libil2cpp.so and hand it
              // to BNM. BNM resolves il2cpp_init from it, so the handle must be real.
              diagDlopen() {
                const out = { steps: [] };
                try {
                  const il2 = Process.findModuleByName("libil2cpp.so");
                  if (!il2) return { err: "libil2cpp.so not found" };
                  out.base = il2.base.toString();
                  out.path = il2.path;
                  const candidates = [il2.path, "/libil2cpp.so", "libil2cpp.so"];
                  const dlPtr = (() => {
                    for (const mn of ["libc.so", "libdl.so"]) {
                      try {
                        const m = Process.findModuleByName(mn);
                        const e = m && m.getExportByName("dlopen");
                        if (e) return { ptr: e, from: mn };
                      } catch (e) {
                      }
                    }
                    return null;
                  })();
                  if (!dlPtr) return Object.assign(out, { err: "dlopen not found" });
                  out.dlopenFrom = dlPtr.from;
                  out.dlopenAddr = dlPtr.ptr.toString();
                  const dlfn = new NativeFunction(dlPtr.ptr, "pointer", ["pointer", "int32"]);
                  const dlsymPtr = (() => {
                    for (const mn of ["libc.so", "libdl.so"]) {
                      try {
                        const m = Process.findModuleByName(mn);
                        const e = m && m.getExportByName("dlsym");
                        if (e) return e;
                      } catch (e) {
                      }
                    }
                    return null;
                  })();
                  for (const c of candidates) {
                    try {
                      const h = dlfn(
                        Memory.allocUtf8String(c),
                        2
                        /* RTLD_NOW */
                      );
                      const hs = h.toString();
                      const rec = { candidate: c, handle: hs, null: h.isNull() };
                      if (dlsymPtr && !h.isNull()) {
                        try {
                          const sym = new NativeFunction(dlsymPtr, "pointer", ["pointer", "pointer"]);
                          const init2 = sym(h, Memory.allocUtf8String("il2cpp_init"));
                          rec.il2cpp_init = init2.toString();
                          rec.handleValid = !init2.isNull();
                        } catch (e) {
                          rec.dlsymErr = e.message;
                        }
                      }
                      out.steps.push(rec);
                    } catch (e) {
                      out.steps.push({ candidate: c, err: e.message });
                    }
                  }
                  return out;
                } catch (e) {
                  return { err: e.message };
                }
              },
              loadCz() {
                const diag = rpc.exports.diagDlopen();
                const res = { diag };
                if (diag.err) return res;
                const good = (diag.steps || []).find((s) => s.handleValid);
                if (!good) {
                  res.err = "no valid dlopen handle";
                  return res;
                }
                const load = rpc.exports.loadNativeWithHandle("/data/local/tmp/libcz_imgui.so", good.candidate, good.handle);
                res.load = load;
                return res;
              },
              loadNativeWithHandle(path, libPath, handleHex) {
                const p = String(path || "/data/local/tmp/libcz_imgui.so");
                const out = { path: p, libPath, handle: handleHex, steps: [] };
                let mod = null;
                try {
                  mod = Module.load(p);
                  out.base = mod.base.toString();
                  out.loaded = true;
                } catch (e) {
                  out.err = "Module.load: " + e.message;
                  return out;
                }
                const syms = mod.enumerateSymbols();
                const byName = (n) => {
                  for (let i = 0; i < syms.length; i++) if (syms[i].name.indexOf(n) >= 0) return syms[i];
                  return null;
                };
                const isLoadedF = byName("_ZN3BNM8IsLoadedEv");
                const byHandleF = byName("_ZN3BNM7Loading20TryLoadByDlfcnHandleEPv");
                const lateInitF = byName("_ZN3BNM7Loading17AllowLateInitHookEv");
                const isLoaded = () => {
                  try {
                    return isLoadedF ? !!new NativeFunction(isLoadedF.address, "bool", [])() : null;
                  } catch (e) {
                    return null;
                  }
                };
                out.bnmBefore = isLoaded();
                if (lateInitF) {
                  try {
                    new NativeFunction(lateInitF.address, "void", [])();
                    out.steps.push("AllowLateInitHook (config bit1 set)");
                  } catch (e) {
                    out.steps.push("AllowLateInitHook: " + e.message);
                  }
                } else {
                  out.steps.push("AllowLateInitHook symbol missing");
                }
                if (byHandleF) {
                  try {
                    const rv = new NativeFunction(byHandleF.address, "bool", ["pointer"])(ptr(handleHex));
                    out.hookInstalled = !!rv;
                    out.steps.push("TryLoadByDlfcnHandle returned " + !!rv);
                  } catch (e) {
                    out.steps.push("TryLoadByDlfcnHandle: " + e.message);
                  }
                } else {
                  out.steps.push("TryLoadByDlfcnHandle symbol missing");
                }
                out.bnmAfterHooks = isLoaded();
                out.bnmAfter = isLoaded();
                out.ok = !!out.bnmAfter;
                return out;
              },
              // ── Native module loading (libcz_imgui.so / BNM) ────────────
              // Resolves BNM entry points by symbol name rather than hardcoded
              // offsets, so a rebuilt .so still works.
              loadNative(path) {
                const p = String(path || "/data/local/tmp/libcz_imgui.so");
                const out = { path: p, steps: [] };
                let mod = null;
                try {
                  mod = Module.load(p);
                  out.base = mod.base.toString();
                  out.size = mod.size;
                  out.loaded = true;
                  out.steps.push("dlopen ok");
                } catch (e) {
                  out.loaded = false;
                  out.err = "Module.load: " + e.message;
                  return out;
                }
                let syms = [];
                try {
                  syms = mod.enumerateSymbols();
                } catch (e) {
                }
                out.symbolCount = syms.length;
                const byName = (needle) => {
                  for (let i = 0; i < syms.length; i++) {
                    if (syms[i].name.indexOf(needle) >= 0) return syms[i];
                  }
                  return null;
                };
                const isLoadedFn = byName("_ZN3BNM8IsLoadedEv");
                const usersFinder = byName("_ZN3BNM7Loading20TryLoadByUsersFinderEv");
                const byHandle = byName("_ZN3BNM7Loading20TryLoadByDlfcnHandleEPv");
                const internalLoad = byName("_ZN3BNM8Internal4LoadEv");
                out.found = {
                  isLoaded: !!isLoadedFn,
                  tryLoadByUsersFinder: !!usersFinder,
                  tryLoadByDlfcnHandle: !!byHandle,
                  internalLoad: !!internalLoad
                };
                const isLoaded = () => {
                  try {
                    return isLoadedFn ? !!new NativeFunction(isLoadedFn.address, "bool", [])() : null;
                  } catch (e) {
                    return null;
                  }
                };
                out.bnmLoadedBefore = isLoaded();
                if (usersFinder) {
                  try {
                    new NativeFunction(usersFinder.address, "bool", [])();
                    out.steps.push("TryLoadByUsersFinder called");
                  } catch (e) {
                    out.steps.push("TryLoadByUsersFinder threw: " + e.message);
                  }
                }
                out.bnmLoadedAfterUsersFinder = isLoaded();
                if (!out.bnmLoadedAfterUsersFinder && byHandle) {
                  const tried = [];
                  for (const modName of ["libc.so", "libdl.so"]) {
                    try {
                      const m = Process.findModuleByName(modName);
                      if (!m) {
                        tried.push(modName + ":absent");
                        continue;
                      }
                      const dlopen = m.getExportByName("dlopen");
                      if (!dlopen) {
                        tried.push(modName + ":no-export");
                        continue;
                      }
                      const dlfn = new NativeFunction(dlopen, "pointer", ["pointer", "int32"]);
                      const handle = dlfn(
                        Memory.allocUtf8String("libil2cpp.so"),
                        2
                        /* RTLD_NOW */
                      );
                      const hs = handle.toString();
                      const plausible = !handle.isNull() && /0x[0-9a-f]{6,16}$/.test(hs) && !/^0x[0-9a-f]{1,5}$/.test(hs);
                      tried.push(modName + ":" + hs + (plausible ? "" : "(implausible)"));
                      if (plausible) {
                        out.dlfcnHandle = hs;
                        out.dlfcnFrom = modName;
                        new NativeFunction(byHandle.address, "bool", ["pointer"])(handle);
                        out.steps.push("TryLoadByDlfcnHandle called via " + modName);
                        break;
                      }
                    } catch (e) {
                      tried.push(modName + ":" + e.message);
                    }
                  }
                  out.dlopenAttempts = tried;
                  if (!out.dlfcnHandle) out.steps.push("no plausible dlopen handle");
                }
                out.bnmLoaded = isLoaded();
                out.bnmLoadedFinal = out.bnmLoaded;
                out.ok = !!out.bnmLoadedFinal;
                return out;
              },
              nativeStatus() {
                try {
                  const mods = Process.enumerateModules().filter((m) => m.name.indexOf("cz") >= 0 || m.name.indexOf("il2cpp") >= 0);
                  return mods.map((m) => ({ name: m.name, base: m.base.toString(), size: m.size }));
                } catch (e) {
                  return { err: e.message };
                }
              },
              nativeSymbols(filter) {
                const out = [];
                const want = String(filter || "BNM");
                try {
                  const mod = Process.findModuleByName("libcz_imgui.so");
                  if (!mod) return [{ err: "not loaded" }];
                  const syms = mod.enumerateSymbols();
                  for (let i = 0; i < syms.length; i++) {
                    if (syms[i].name.indexOf(want) >= 0) out.push({ name: syms[i].name, address: syms[i].address.toString() });
                  }
                } catch (e) {
                  return [{ err: e.message }];
                }
                return out.slice(0, 200);
              },
              // ── STATS (C# main-menu "Stats" screen) ──────────────────────
              getPlayerStats() {
                if (!initRefs()) return null;
                try {
                  return {
                    revives: fighter.field("RevivesLeftThisRun").value,
                    rerolls: fighter.field("SkillRerolls").value,
                    freeSkills: fighter.field("FreeSkillsRemaining").value,
                    hp: fighter.field("CurrentHealth").value,
                    maxHp: fighter.field("MaxHealth").value,
                    baseHp: fighter.field("BaseHealth").value,
                    invuln: !!fighter.field("invulnerable").value,
                    dead: !!fighter.field("dead").value
                  };
                } catch (e) {
                  return { err: e.message };
                }
              },
              setRevives(v2) {
                if (!initRefs()) return { ok: false };
                const n = numOr(v2, 0);
                try {
                  fighter.field("RevivesLeftThisRun").value = n;
                  return { ok: true, revives: n };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              setRerolls(v2) {
                if (!initRefs()) return { ok: false };
                const n = numOr(v2, 0);
                try {
                  fighter.field("SkillRerolls").value = n;
                  return { ok: true, rerolls: n };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              setFreeSkills(v2) {
                if (!initRefs()) return { ok: false };
                const n = numOr(v2, 0);
                try {
                  fighter.field("FreeSkillsRemaining").value = n;
                  return { ok: true, freeSkills: n };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // ── Weapons (Combat.cs GiveWeapon) ──────────────────────────
              // Shields (63-70) in the main hand crash the game, so they are
              // refused here rather than passed to GivePlayerWeaponSet.
              isShieldId(id) {
                const n = parseInt(id, 10) || 0;
                return n >= 63 && n <= 70;
              },
              setMainWeapon(id) {
                return rpc.exports.giveWeaponSafe(id);
              },
              setWeaponSetSafe(id) {
                return rpc.exports.giveWeaponSafe(id);
              },
              setOffWeapon(id) {
                return { ok: false, err: "offhand weapon setting is disabled - it crashes the game", refused: true, id };
              },
              giveBothWeapons(mainId, offId) {
                const a = rpc.exports.giveWeaponSafe(mainId);
                const b = rpc.exports.setOffWeapon(offId);
                return { ok: a.ok, main: a, off: b };
              },
              giveWeaponVisuals(id) {
                return rpc.exports.giveWeaponSafe(id);
              },
              weaponDbInfo() {
                const out = { found: false, instance: false, ids: [] };
                try {
                  const WSDB = findClassAny("WeaponSetDatabase");
                  if (!WSDB) return out;
                  out.found = true;
                  const inst = instanceOf(WSDB);
                  if (inst && !inst.isNull()) {
                    out.instance = true;
                    out.methods = WSDB.methods.filter((m) => m.name === "GetWeaponSet").map((m) => paramTypesOf(m).map((t) => t.name));
                  }
                } catch (e) {
                  out.err = e.message;
                }
                return out;
              },
              // ── Menu state ───────────────────────────────────────────────
              getMenuState() {
                if (!initRefs()) return { connected: false };
                const out = { visible: mVis, current: curM, selected: selI, frame };
                try {
                  out.yHeld = readBtn(yOff);
                  out.aHeld = readBtn(aOff);
                  out.bHeld = readBtn(bOff);
                  out.rightAxisY = readAxis(0);
                  out.leftAxisY = readAxis(1);
                } catch (e) {
                }
                try {
                  const lwm = fighter.field("LeftWristMenu").value;
                  if (lwm && !lwm.isNull()) {
                    out.wristFound = true;
                    out.wristProgress = lwm.field("progress").value;
                    out.wristBody = lwm.field("body").value ? lwm.field("body").value.toString() : null;
                  } else {
                    out.wristFound = false;
                  }
                } catch (e) {
                  out.wristFound = false;
                }
                return out;
              },
              // ── PlayerPrefs access (scanner + preset debugging) ─────────
              readPlayerPref(key) {
                try {
                  const PP = getPP();
                  if (!PP) return { ok: false, err: "no PlayerPrefs" };
                  const has = PP.method("HasKey", 1).invoke(pps(String(key)));
                  if (!has) return { ok: true, exists: false };
                  return { ok: true, exists: true, value: PP.method("GetString", 2).invoke(pps(String(key)), Il2Cpp.string("")).toString() };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              writePlayerPref(key, value) {
                try {
                  const PP = getPP();
                  if (!PP) return { ok: false, err: "no PlayerPrefs" };
                  PP.method("SetString", 2).invoke(pps(String(key)), Il2Cpp.string(String(value)));
                  PP.method("Save", 0).invoke();
                  return { ok: true, key, value: String(value) };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // ── Diagnostic probes (menu + input debugging) ──────────────
              // ButtonState is a managed reference type: read the pointer at the
              // field offset, then read Held on the pointed-to object.
              readButtonState(fieldName) {
                if (!initRefs()) return null;
                try {
                  const off = lpfd.class.field(fieldName).offset;
                  const ptr2 = lpfd.handle.add(off).readPointer();
                  if (ptr2.isNull()) return { field: fieldName, offset: off, present: false };
                  const bs = new Il2Cpp.Object(ptr2);
                  const held = bs.field("Held");
                  let down = null;
                  try {
                    down = bs.field("_down").value;
                  } catch (e) {
                  }
                  return { field: fieldName, offset: off, present: true, held: held.offset, heldValue: !!held.value, down };
                } catch (e) {
                  return { field: fieldName, err: e.message };
                }
              },
              probeAllButtons() {
                if (!initRefs()) return { connected: false };
                const names = ["LeftBButton", "RightAButton", "RightBButton", "LeftGripButton", "RightGripButton", "LeftTriggerButton", "RightTriggerButton", "MenuButton", "LeftAButton"];
                const out = {};
                for (let i = 0; i < names.length; i++) out[names[i]] = rpc.exports.readButtonState(names[i]);
                return out;
              },
              probeMenuButton() {
                const b = rpc.exports.readButtonState("MenuButton");
                if (!b || !b.present) return { present: false, note: "MenuButton field not resolved" };
                try {
                  const ptr2 = lpfd.handle.add(lpfd.class.field("MenuButton").offset).readPointer();
                  const bs = new Il2Cpp.Object(ptr2);
                  const kc = bs.class.fields.map((f) => ({ n: f.name, t: f.type ? f.type.name : "?", o: f.offset }));
                  return { present: true, held: !!bs.field("Held").value, fields: kc };
                } catch (e) {
                  return { present: true, err: e.message };
                }
              },
              probeMenuRaw() {
                if (!initRefs()) return { connected: false };
                try {
                  const off = lpfd.class.field("MenuButton").offset;
                  const raw = lpfd.handle.add(off).readPointer();
                  const out = { offset: off, ptr: raw.toString(), null: raw.isNull(), bytes: [] };
                  for (let i = 0; i < 32; i++) out.bytes.push(raw.add(i).readU8());
                  return out;
                } catch (e) {
                  return { err: e.message };
                }
              },
              deepButtonProbe() {
                if (!initRefs()) return { connected: false };
                const out = { lpfdFields: [], results: {} };
                try {
                  for (let i = 0; i < lpfd.class.fields.length; i++) {
                    const f = lpfd.class.fields[i];
                    if (f.type && f.type.name && f.type.name.indexOf("ButtonState") >= 0) {
                      out.lpfdFields.push({ name: f.name, offset: f.offset, type: f.type.name });
                      out.results[f.name] = rpc.exports.readButtonState(f.name);
                    }
                  }
                } catch (e) {
                  out.err = e.message;
                }
                return out;
              },
              deepButtonProbe2() {
                const d = rpc.exports.deepButtonProbe();
                if (d) {
                  try {
                    const BS = findClassAny("ButtonState");
                    if (BS) d.buttonStateFields = BS.fields.map((f) => ({ name: f.name, offset: f.offset, type: f.type ? f.type.name : "?" }));
                  } catch (e) {
                  }
                }
                return d;
              },
              probeNfdType() {
                if (!initRefs()) return { connected: false };
                try {
                  const nfd = localNfd();
                  if (!nfd || nfd.isNull()) return { present: false };
                  const fields = nfd.class.fields.map((f) => ({ name: f.name, offset: f.offset, type: f.type ? f.type.name : "?" }));
                  const nameish = fields.filter((f) => /name/i.test(f.name));
                  return { present: true, className: nfd.class.name, fields, nameFields: nameish };
                } catch (e) {
                  return { err: e.message };
                }
              },
              probeWristMenu() {
                if (!initRefs()) return { connected: false };
                try {
                  const lwm = fighter.field("LeftWristMenu").value;
                  if (!lwm || lwm.isNull()) return { present: false };
                  const rwm = fighter.field("RightWristMenu").value;
                  const info = { present: true, progress: lwm.field("progress").value, unclamped: lwm.field("unclampedProgress").value, rightHand: !!lwm.field("rightHand").value };
                  try {
                    const body = lwm.field("body").value;
                    if (body && !body.isNull()) {
                      info.bodyText = body.method("get_text").invoke().toString();
                      info.bodyActive = body.method("get_gameObject").invoke().method("get_activeSelf").invoke().value;
                      let tr = body.method("get_transform").invoke();
                      const ls = tr.method("get_localScale", 0).invoke();
                      info.localScale = { x: ls.field("x").value, y: ls.field("y").value, z: ls.field("z").value };
                      let p = tr.method("get_parent").invoke();
                      let hops = 0;
                      while (p && !p.isNull() && hops < 12) {
                        const c = new Il2Cpp.Object(p.handle);
                        const cname = c.class.name;
                        if (cname === "Canvas") {
                          info.canvas = { name: cname, renderMode: c.field("m_RenderMode").value, sortingOrder: c.field("m_SortingOrder").value };
                          break;
                        }
                        p = p.method("get_parent").invoke();
                        hops++;
                      }
                    }
                  } catch (e) {
                    info.bodyErr = e.message;
                  }
                  info.rightPresent = !!(rwm && !rwm.isNull());
                  return info;
                } catch (e) {
                  return { err: e.message };
                }
              },
              probeXRInput() {
                if (!initRefs()) return { connected: false };
                return {
                  leftHand: getTransform().method("get_position").invoke().field("x").value,
                  buttons: rpc.exports.probeAllButtons(),
                  axes: { right: readAxis(0), left: readAxis(1) }
                };
              },
              // ═══════════════════════════════════════════════════════════════
              // PORTED FROM MELONLOADER C# — previously-missing subsystems
              // ═══════════════════════════════════════════════════════════════
              // ── RPC firing (RPC.cs FireRPC) ───────────────────────────────
              fireRpc(name, params, useSpoof) {
                const n = String(name || "");
                if (!RPC_SCHEMA[n]) return { ok: false, err: "unknown rpc: " + n };
                const m = findRpcMethod(n);
                if (!m) return { ok: false, err: "method not found: " + n };
                const target = m.isStatic ? null : rpcInstanceFor(RPC_CLASS[n]);
                if (!m.isStatic && (!target || target.isNull())) return { ok: false, err: "no instance for " + RPC_CLASS[n] };
                const overrides = params && typeof params === "object" ? params : {};
                const spoof = useSpoof === void 0 ? true : !!useSpoof;
                const argv = buildRpcArgs(m, RPC_SCHEMA[n], overrides, spoof);
                try {
                  if (m.isStatic) {
                    m.invoke.apply(m, argv);
                  } else {
                    m.bind(target).invoke.apply(m.bind(target), argv);
                  }
                  console.log("[FIRE OK] " + n);
                  if (rpcSpoofs[n]) {
                    rpcSpoofs[n] = {};
                  }
                  return { ok: true, rpc: n, args: argv.length };
                } catch (e) {
                  console.log("[FIRE ERR] " + n + ": " + e.message);
                  return { ok: false, err: e.message };
                }
              },
              rpcClasses() {
                const out = {};
                for (const k in RPC_CLASS) {
                  const c = findClassAny(RPC_CLASS[k]);
                  let resolved = null;
                  if (c) {
                    for (const mm of c.methods) {
                      if (mm.name === k) resolved = { paramCount: paramCountOf(mm), isStatic: mm.isStatic };
                    }
                  }
                  out[k] = { className: RPC_CLASS[k], classFound: !!c, instance: !!(c && !c.isAbstract && rpcInstanceFor(RPC_CLASS[k])), method: resolved };
                }
                return out;
              },
              rpcInstances() {
                const out = {};
                for (const k in RPC_CLASS) {
                  const inst = rpcInstanceFor(RPC_CLASS[k]);
                  out[k] = !!(inst && !inst.isNull());
                }
                return out;
              },
              // ── Scenes (UI.cs SCENE screen) ──────────────────────────────
              setScene(id) {
                if (!initRefs()) return { ok: false, err: "refs" };
                const idx = parseInt(id, 10);
                if (isNaN(idx)) return { ok: false, err: "bad id" };
                try {
                  const m = gm.method("LoadSceneByBuildIndex", 1);
                  if (!m) return { ok: false, err: "LoadSceneByBuildIndex missing" };
                  m.invoke(idx);
                  console.log("[SCENE] -> " + idx);
                  return { ok: true, id: idx };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              getCurrentBuildIndex() {
                if (!initRefs()) return null;
                try {
                  const SC = Il2Cpp.domain.assembly("UnityEngine.CoreModule");
                  const active = SC.image.class("UnityEngine.SceneManagement.SceneManager").method("GetActiveScene", 0).invoke();
                  return Number(active.method("get_buildIndex").invoke());
                } catch (e) {
                  return null;
                }
              },
              // ── Endless / level (Currency.cs ModLvl) ─────────────────────
              setLevel(delta) {
                if (!initRefs()) return { ok: false, err: "refs" };
                const d = parseInt(delta, 10) || 0;
                try {
                  const SV = findClassAny("SavedValues");
                  if (!SV) return { ok: false, err: "SavedValues missing" };
                  const inst = SV.field("instance").value;
                  if (!inst || inst.isNull()) return { ok: false, err: "SavedValues.instance null" };
                  const wrap = inst.field("FurthestLevelReached").value;
                  if (!wrap || wrap.isNull()) return { ok: false, err: "FurthestLevelReached missing" };
                  const cur = wrap.field("value").value | 0;
                  const next = Math.max(0, cur + d);
                  wrap.field("value").value = next;
                  try {
                    wrap.method("set_Value", 1).invoke(wrap, next);
                  } catch (e) {
                  }
                  console.log("[LEVEL] " + cur + " -> " + next);
                  return { ok: true, from: cur, to: next };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              setLevelAbsolute(v2) {
                if (!initRefs()) return { ok: false, err: "refs" };
                try {
                  const SV = findClassAny("SavedValues");
                  const inst = SV.field("instance").value;
                  if (!inst || inst.isNull()) return { ok: false, err: "instance null" };
                  const wrap = inst.field("FurthestLevelReached").value;
                  const next = Math.max(0, parseInt(v2, 10) || 0);
                  wrap.field("value").value = next;
                  try {
                    wrap.method("set_Value", 1).invoke(wrap, next);
                  } catch (e) {
                  }
                  return { ok: true, to: next };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              getEndlessLevel() {
                if (!initRefs()) return null;
                try {
                  const SV = findClassAny("SavedValues");
                  const inst = SV.field("instance").value;
                  if (!inst || inst.isNull()) return null;
                  const wrap = inst.field("FurthestLevelReached").value;
                  return wrap && !wrap.isNull() ? wrap.field("value").value | 0 : null;
                } catch (e) {
                  return null;
                }
              },
              // ── Skills (SkillManager) ────────────────────────────────────
              removeSkill(id) {
                if (!initRefs()) return { ok: false, err: "refs" };
                const sid = parseInt(id, 10) || 0;
                try {
                  const sm = instanceOf(findClassAny("SkillManager"));
                  if (!sm) return { ok: false, err: "SkillManager instance null" };
                  const ST = findClassAny("SkillType");
                  if (!ST) return { ok: false, err: "SkillType missing" };
                  const ev = new Il2Cpp.ValueType(Memory.alloc(4), ST.type);
                  ev.field("value__").value = sid;
                  sm.method("RemoveSkillFromFighter", 2).invoke(sm, ev, fighter);
                  return { ok: true, removed: sid };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              removeAllSkills() {
                if (!initRefs()) return { ok: false, err: "refs" };
                const ids = [];
                for (let cat = 0; cat < 5; cat++) {
                  const cats = rpc.exports.getSkillCategories();
                  if (cats && cats[cat] && cats[cat].ids) {
                    cats[cat].ids.forEach((i) => ids.push(i));
                  }
                }
                let n = 0;
                for (let i = 0; i < ids.length; i++) {
                  try {
                    rpc.exports.removeSkill(ids[i]);
                    n++;
                  } catch (e) {
                  }
                }
                return { ok: true, removed: n };
              },
              giveAllSkills(level) {
                if (BULK_SKILLS.active || BULK_ALL_SKILLS.active) return { ok: false, err: "another skill grant is already running" };
                const lv = Math.max(1, Math.min(10, parseInt(level, 10) || 10));
                const cats = rpc.exports.getSkillCategories();
                const ids = new Set();
                for (let c = 0; c < cats.length; c++) {
                  for (const id of cats[c].ids || []) ids.add(id);
                }
                const current = new Map();
                try {
                  for (const sk of fighterSkills(fighter)) current.set(sk.id, sk.level);
                } catch (e) {
                }
                const pending = [];
                let skipped = 0;
                for (const id of ids) {
                  const name = GameEnums.SkillType.nameOf(id);
                  if (!name || name.charAt(0) === "?" || name === "None") continue;
                  if ((Number(current.get(id)) || 0) >= lv) {
                    skipped++;
                    continue;
                  }
                  pending.push(id);
                }
                BULK_SKILLS.ids = pending;
                BULK_SKILLS.index = 0;
                BULK_SKILLS.given = 0;
                BULK_SKILLS.failed = 0;
                BULK_SKILLS.skipped = skipped;
                BULK_SKILLS.level = lv;
                BULK_SKILLS.lastFrame = frame;
                BULK_SKILLS.active = pending.length > 0;
                if (!BULK_SKILLS.active) return { ok: true, queued: 0, skipped, level: lv };
                return { ok: true, queued: pending.length, skipped, level: lv };
              },
              scanArmorCatalog() {
                if (!initRefs()) return { ok: false, err: "game refs unavailable" };
                try { return scanArmorCatalogInternal(); } catch (e) { return { ok: false, err: e.message }; }
              },
              getArmorCatalog() {
                return { rows: ARMOR_CATALOG.rows.slice(), selected: ARMOR_CATALOG.selected, types: ARMOR_CATALOG.enumTypes.slice(), networkMethods: ARMOR_CATALOG.candidates.slice(), scannedAt: ARMOR_CATALOG.scannedAt };
              },
              armorList(kind, force) {
                const key = "armor:" + kind;
                if (!force && ARMOR_CACHE[key]) return ARMOR_CACHE[key];
                const table = kind === "helm" ? GameEnums.HelmType : kind === "tint" ? GameEnums.ArmorTintType : GameEnums.ArmorSetType;
                const databaseField = kind === "helm" ? "helmetDatabase" : kind === "tint" ? "armorTintDatabase" : "armorDatabase";
                const rows = table.rows.map((entry) => ({ id: entry[0], enum: entry[1], name: entry[1] }));
                try {
                  const manager = gm.field("armoryManager").value;
                  if (manager && !manager.isNull()) {
                    const database = manager.field(databaseField).value;
                    if (database && !database.isNull()) {
                      if (kind === "tint") {
                        const getTint = database.method("GetArmorTint", 1);
                        for (const row of rows) try {
                          const asset = getTint.invoke(row.id);
                          if (asset && !asset.isNull()) { const name = UnityIcall.readName(asset.handle); if (name) row.name = name; }
                        } catch (e) { }
                      } else {
                        for (const row of rows) try {
                          const asset = database.field(row.enum).value;
                          if (asset && !asset.isNull()) { const name = UnityIcall.readName(asset.handle); if (name) row.name = name; }
                        } catch (e) { }
                      }
                    }
                  }
                } catch (e) { }
                ARMOR_CACHE[key] = rows;
                return rows;
              },
              giveArmorKit(kind, id) {
                if (!initRefs()) return { ok: false, err: "refs" };
                const type = kind === "helm" ? "helm" : "armor";
                const table = type === "helm" ? GameEnums.HelmType : GameEnums.ArmorSetType;
                const value = parseInt(id, 10);
                if (isNaN(value)) return { ok: false, err: "bad id: " + id };
                if (value < table.min || value > table.max) return { ok: false, err: "id " + value + " is outside " + type + " range " + table.min + "-" + table.max, refused: true, id: value };
                const enumName = table.nameOf(value);
                if (enumName.charAt(0) === "?") return { ok: false, err: "no such " + type + ": " + value, refused: true, id: value };
                try {
                  const manager = gm.field("armoryManager").value;
                  if (!manager || manager.isNull()) return { ok: false, err: "no ArmoryManager" };
                  const methodName = type === "helm" ? "SpawnHelmet" : "SpawnArmor";
                  const spawn = manager.method(methodName, 1);
                  const go = spawn.invoke(value);
                  if (!go || go.isNull()) return { ok: false, err: type + " " + value + " spawned null" };
                  const componentClass = findClassAny(type === "helm" ? "HelmSet" : "ArmorSet");
                  if (!componentClass) return { ok: false, err: "no " + type + " class" };
                  const component = go.method("GetComponent", 1).invoke(componentClass.type);
                  if (!component || component.isNull()) {
                    UnityIcall.destroy(go.handle);
                    return { ok: false, err: type + " " + value + " prefab has no " + (type === "helm" ? "HelmSet" : "ArmorSet") + " component" };
                  }
                  component.method("AttachToFighter", 1).invoke(fighter);
                  ARMOR_CACHE["live:" + type] = go;
                  return { ok: true, id: value, enum: enumName, name: enumName, via: "Spawn+AttachToFighter" };
                } catch (e) { return { ok: false, err: e.message, id: value, enum: enumName }; }
              },
              applyArmorTints(body, trim) {
                if (!initRefs()) return { ok: false, err: "refs" };
                const b = parseInt(body, 10), t = parseInt(trim, 10), table = GameEnums.ArmorTintType;
                if (isNaN(b) || b < table.min || b > table.max) return { ok: false, err: "bad body tint: " + body, refused: true };
                if (isNaN(t) || t < table.min || t > table.max) return { ok: false, err: "bad trim tint: " + trim, refused: true };
                try {
                  const manager = gm.field("armoryManager").value;
                  if (!manager || manager.isNull()) return { ok: false, err: "no ArmoryManager" };
                  manager.method("ApplyArmorTints", 3).invoke(b, t, fighter);
                  return { ok: true, body: table.nameOf(b), trim: table.nameOf(t) };
                } catch (e) { return { ok: false, err: e.message }; }
              },
              clearArmorKit(kind) {
                if (!initRefs()) return { ok: false, err: "refs" };
                const target = kind === "helm" || kind === "armor" ? kind : "both", cleared = [];
                const clearOne = (piece, methodName) => {
                  if (target !== "both" && target !== piece) return;
                  try { fighter.method(methodName, 0).invoke(); cleared.push(piece); } catch (e) { }
                  const go = ARMOR_CACHE["live:" + piece];
                  if (go && !go.isNull()) try { UnityIcall.destroy(go.handle); } catch (e) { }
                  ARMOR_CACHE["live:" + piece] = null;
                };
                clearOne("armor", "ClearArmorSet");
                clearOne("helm", "ClearHelmSet");
                return { ok: cleared.length > 0, cleared };
              },
              applyNetworkArmor(appearanceOverrides) {
                if (!initRefs()) return { ok: false, err: "game refs unavailable" };
                const overrides = appearanceOverrides && typeof appearanceOverrides === "object" ? appearanceOverrides : {};
                const hasTintOverride = Object.keys(overrides).some((k) => /^(start)?(bodymat|bodymaterial|trimmat|trimmaterial)$/i.test(k));
                const choice = hasTintOverride ? null : ARMOR_CATALOG.rows[ARMOR_CATALOG.selected];
                if (!choice && !hasTintOverride) return { ok: false, err: "scan armor first; no enum entries found" };
                const nfd = localNfd();
                if (!nfd || nfd.isNull()) return { ok: false, err: "local NetworkPlayerFighterDriver unavailable" };
                try {
                  const method = findRpcMethod("RPC_InitNetworkPlayerFighter");
                  const schema = RPC_SCHEMA.RPC_InitNetworkPlayerFighter;
                  if (!method || !schema || paramCountOf(method) !== schema.length) return { ok: false, err: "networked appearance-init RPC signature unavailable" };
                  const params = method.parameters || [];
                  const idxArmor = params.findIndex((p) => String(p.name).toLowerCase() === "startarmortype");
                  const idxHelm = params.findIndex((p) => String(p.name).toLowerCase() === "starthelmtype");
                  if (idxArmor < 0 || idxHelm < 0) return { ok: false, err: "RPC has no verified armor and helm fields" };
                  const expectedIndex = choice ? (choice.kind === "helm" ? idxHelm : idxArmor) : -1;
                  if (choice) {
                    const expectedType = paramTypesOf(method)[expectedIndex];
                    if (!expectedType || !/(Int32|System\.Int32)$/.test(expectedType.name || "")) return { ok: false, err: "selected appearance RPC field is not Int32" };
                  }
                  const args = [];
                  for (let i = 0; i < params.length; i++) {
                    const pname = String(params[i].name || "");
                    const ptype = paramTypesOf(method)[i];
                    const tn = ptype && ptype.name || "?";
                    if (choice && i === expectedIndex) {
                      args.push(choice.id);
                      continue;
                    }
                    const overrideKey = Object.keys(overrides).find((k) => {
                      const key = k.toLowerCase().replace(/[^a-z]/g, "");
                      const param = pname.toLowerCase().replace(/[^a-z]/g, "");
                      return key === param || (key === "bodymat" && /^(start)?body(material|mat)$/.test(param)) || (key === "trimmat" && /^(start)?trim(material|mat)$/.test(param));
                    });
                    if (overrideKey !== void 0) {
                      const value = Number(overrides[overrideKey]);
                      if (!Number.isFinite(value)) return { ok: false, err: "invalid override for " + pname };
                      if (/Int32$/.test(tn) && Math.floor(value) !== value) return { ok: false, err: "override for " + pname + " must be an integer" };
                      if (ptype && ptype.class && ptype.class.isEnum) {
                        const mem = Memory.alloc(4);
                        const enumValue = new Il2Cpp.ValueType(mem, ptype);
                        enumValue.field("value__").value = value;
                        args.push(enumValue);
                      } else args.push(value);
                      continue;
                    }
                    if (/RpcInfo$/.test(tn)) {
                      if (!ptype.class || !ptype.class.isValueType || ptype.class.valueTypeSize < 1 || ptype.class.valueTypeSize > 256) return { ok: false, err: "RpcInfo layout could not be verified" };
                      const mem = Memory.alloc(ptype.class.valueTypeSize);
                      mem.writeByteArray(new Uint8Array(ptype.class.valueTypeSize));
                      args.push(new Il2Cpp.ValueType(mem, ptype));
                      continue;
                    }
                    if (/PlayerRef$/.test(tn) && pname.toLowerCase() === "playerid") {
                      let netObj = null;
                      for (const getterName of ["get_Object", "get_NetworkObject"]) {
                        try {
                          const gmeth = nfd.class.methods.find((m) => m.name === getterName && m.parameterCount === 0);
                          if (gmeth) { netObj = nfd.method(getterName, 0).invoke(); if (netObj && !netObj.isNull()) break; }
                        } catch (e) { }
                      }
                      if (!netObj || netObj.isNull()) return { ok: false, err: "player NetworkObject unavailable for PlayerRef" };
                      const authGetter = netObj.class.methods.find((m) => m.name === "get_InputAuthority" && m.parameterCount === 0);
                      if (!authGetter) return { ok: false, err: "Fusion InputAuthority getter unavailable" };
                      const playerRef = netObj.method("get_InputAuthority", 0).invoke();
                      if (!playerRef || !playerRef.type || !/PlayerRef$/.test(playerRef.type.name || "")) return { ok: false, err: "InputAuthority type mismatch: expected " + tn };
                      args.push(playerRef);
                      continue;
                    }
                    const value = armorLiveValue(nfd, pname);
                    if (!value.found) return { ok: false, err: "current init value unavailable for " + pname + "; refusing to reset player data" };
                    if (/String$/.test(tn) && typeof value.value !== "string") return { ok: false, err: "captured " + pname + " is not a string" };
                    if (/Boolean$/.test(tn) && typeof value.value !== "boolean") return { ok: false, err: "captured " + pname + " is not boolean" };
                    if (/Int32$/.test(tn) && !Number.isFinite(Number(value.value))) return { ok: false, err: "captured " + pname + " is not an integer" };
                    args.push(value.value);
                  }
                  const bound = method.bind(nfd);
                  const result = bound.invoke.apply(bound, args);
                  let sendResult = null;
                  try {
                    if (result && result.class) {
                      sendResult = {};
                      for (const f of result.class.fields) if (!f.isStatic) try { sendResult[f.name] = String(result.field(f.name).value); } catch (e) { }
                    }
                  } catch (e) { }
                  return { ok: true, id: choice ? choice.id : null, name: choice ? choice.name : "armor tint", kind: choice ? choice.kind : "tints", enumType: choice ? choice.type : null, rpc: method.name, sendResult, note: "appearance RPC invoked; confirm the synced appearance in the lobby" };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              setWeaponOrbit(on) {
                if (!on) return stopWeaponOrbit();
                if (!initRefs()) return { ok: false, on: false, err: "game refs unavailable" };
                if (WEAPON_ORBIT.active) return { ok: true, on: true };
                try {
                  const weapon = fighter.field("MainWeapon").value;
                  if (!weapon || weapon.isNull()) return { ok: false, on: false, err: "no equipped main weapon" };
                  const transform = weapon.method("get_transform", 0).invoke();
                  if (!transform || transform.isNull()) return { ok: false, on: false, err: "weapon has no Transform" };
                  const go = weapon.method("get_gameObject", 0).invoke();
                  if (!go || go.isNull()) return { ok: false, on: false, err: "weapon GameObject unavailable" };
                  const ntClass = findClassAny("Fusion.NetworkTransform") || findClassAny("NetworkTransform");
                  if (!ntClass) return { ok: false, on: false, err: "Fusion NetworkTransform type not found; cannot guarantee other players see it" };
                  const getComp = go.class.methods.find((m) => m.name === "GetComponent" && m.parameterCount === 1 && /Type$/.test(paramTypesOf(m)[0] && paramTypesOf(m)[0].name || ""));
                  if (!getComp) return { ok: false, on: false, err: "GameObject.GetComponent(Type) unavailable" };
                  const sync = getComp.bind(go).invoke(ntClass.type.object);
                  if (!sync || sync.isNull()) return { ok: false, on: false, err: "equipped weapon has no NetworkTransform; local-only orbit refused" };
                  let hasAuthority = null;
                  try { hasAuthority = !!sync.method("get_HasStateAuthority", 0).invoke(); } catch (e) { }
                  if (hasAuthority !== true) return { ok: false, on: false, err: hasAuthority === false ? "run from the weapon's State Authority/host" : "cannot verify weapon State Authority" };
                  const local = UnityIcall.localPos(transform.handle);
                  if (!local || !Number.isFinite(local.x) || !Number.isFinite(local.y) || !Number.isFinite(local.z)) return { ok: false, on: false, err: "could not capture original weapon pose" };
                  WEAPON_ORBIT.active = true;
                  WEAPON_ORBIT.weapon = weapon;
                  WEAPON_ORBIT.transform = transform;
                  WEAPON_ORBIT.parentLocal = { x: local.x, y: local.y, z: local.z };
                  WEAPON_ORBIT.angle = 0;
                  WEAPON_ORBIT.lastErr = "";
                  tickWeaponOrbit();
                  return { ok: true, on: true, replicated: true, radius: WEAPON_ORBIT.radius, speed: WEAPON_ORBIT.speed };
                } catch (e) {
                  return { ok: false, on: false, err: e.message };
                }
              },
              sendNetworkSkillGrant(networkId, skillId, level) {
                if (!initRefs()) return { ok: false, err: "game refs unavailable" };
                const sid = parseInt(skillId, 10);
                const lv = Math.max(1, Math.min(10, parseInt(level, 10) || 10));
                if (isNaN(sid) || sid < 0 || sid > 255) return { ok: false, err: "skill id does not fit RPC byte" };
                const skillName = GameEnums.SkillType.nameOf(sid);
                if (!skillName || skillName.charAt(0) === "?" || skillName === "None") return { ok: false, err: "invalid SkillType " + sid };
                try {
                  const method = findRpcMethod("RPC_GiveSkillToPlayer");
                  if (!method || paramCountOf(method) !== 4) return { ok: false, err: "RPC_GiveSkillToPlayer signature unavailable" };
                  const params = paramTypesOf(method);
                  const targetType = params[0];
                  const skillType = params[1];
                  const levelType = params[2];
                  const infoType = params[3];
                  if (!/(^|\.)NetworkId$/.test(targetType.name || "")) return { ok: false, err: "RPC target is not NetworkId: " + targetType.name };
                  if (!/(^|\.)(Byte|System.Byte)$/.test(skillType.name || "")) return { ok: false, err: "RPC skill parameter is not Byte: " + skillType.name };
                  if (!/(^|\.)Int32$/.test(levelType.name || "")) return { ok: false, err: "RPC level parameter is not Int32: " + levelType.name };
                  if (!/(^|\.)RpcInfo$/.test(infoType.name || "")) return { ok: false, err: "RPC metadata parameter is not RpcInfo: " + infoType.name };
                  if (!networkId || !(networkId instanceof Il2Cpp.ValueType) || !/(^|\.)NetworkId$/.test(networkId.type.name || "")) return { ok: false, err: "target NetworkId value is invalid" };
                  const rawId = Number(networkId.field("Raw").value) >>> 0;
                  if (!rawId) return { ok: false, err: "target NetworkId is invalid/zero" };
                  const instance = rpcInstanceFor("EventManager");
                  if (!instance || instance.isNull()) return { ok: false, err: "EventManager network instance unavailable" };
                  // Fusion's RpcInfo is optional metadata. Build its all-zero default
                  // value as a real struct; passing JS null to a value-type parameter
                  // can invoke the RPC incorrectly or fail marshalling.
                  let info = null;
                  if (infoType.class && infoType.class.isValueType) {
                    const size = infoType.class.valueTypeSize;
                    if (!size || size > 256) return { ok: false, err: "unexpected RpcInfo struct size " + size };
                    const memory = Memory.alloc(size);
                    memory.writeByteArray(new Uint8Array(size));
                    info = new Il2Cpp.ValueType(memory, infoType);
                  }
                  const result = method.bind(instance).invoke(networkId, sid, lv, info);
                  let sendResult = null;
                  try {
                    const resultClass = result && result.type && result.type.class ? result.type.class : result && result.class;
                    if (resultClass) {
                      sendResult = {};
                      for (const f of resultClass.fields) {
                        if (f.isStatic) continue;
                        try { sendResult[f.name] = String(result.field(f.name).value); } catch (e) { }
                      }
                    }
                  } catch (e) {
                  }
                  return { ok: true, id: sid, name: skillName, level: lv, target: rawId, sendResult };
                } catch (e) {
                  return { ok: false, err: e.message, id: sid };
                }
              },
              giveAllSkillsToAllPlayers(level) {
                if (!initRefs()) return { ok: false, err: "game refs unavailable" };
                if (BULK_SKILLS.active || BULK_ALL_SKILLS.active) return { ok: false, err: "another skill grant is already running" };
                try {
                  const method = findRpcMethod("RPC_GiveSkillToPlayer");
                  if (!method || paramCountOf(method) !== 4) return { ok: false, err: "RPC_GiveSkillToPlayer signature unavailable" };
                  const ptypes = paramTypesOf(method);
                  if (!/(^|\.)NetworkId$/.test(ptypes[0].name || "") || !/(^|\.)(Byte|System.Byte)$/.test(ptypes[1].name || "") || !/(^|\.)Int32$/.test(ptypes[2].name || "") || !/(^|\.)RpcInfo$/.test(ptypes[3].name || "")) {
                    return { ok: false, err: "RPC signature mismatch: " + ptypes.map((t) => t.name).join(", ") };
                  }
                  if (!ptypes[0].class.isValueType || !ptypes[3].class.isValueType) return { ok: false, err: "NetworkId/RpcInfo are not value types in this build" };
                  const fs = gm.field("Fighters").value;
                  if (!fs || fs.isNull()) return { ok: false, err: "fighter list unavailable" };
                  const count = fs.method("get_Count").invoke().toInt32();
                  const players = [];
                  const seen = {};
                  for (let i = 0; i < count; i++) {
                    try {
                      const f = fs.method("get_Item").invoke(i);
                      if (!f || f.isNull()) continue;
                      const nfd = f.field("nfd").value;
                      if (!nfd || nfd.isNull()) continue; // exclude NPC/enemy fighters
                      let networkObject = null;
                      for (const candidate of [nfd, f]) {
                        try {
                          const getter = candidate.class.methods.find((m) => (m.name === "get_Object" || m.name === "get_NetworkObject") && m.parameterCount === 0);
                          if (getter) {
                            networkObject = candidate.method(getter.name, 0).invoke();
                            if (networkObject && !networkObject.isNull()) break;
                          }
                        } catch (e) {
                        }
                      }
                      if (!networkObject || networkObject.isNull()) continue;
                      let networkId = null;
                      try {
                        const getId = networkObject.class.methods.find((m) => m.name === "get_Id" && m.parameterCount === 0);
                        if (getId) networkId = networkObject.method("get_Id", 0).invoke();
                      } catch (e) {
                      }
                      if (!networkId || !(networkId instanceof Il2Cpp.ValueType) || !/(^|\.)NetworkId$/.test(networkId.type.name || "")) continue;
                      const rawId = Number(networkId.field("Raw").value) >>> 0;
                      if (!rawId || seen[rawId]) continue;
                      seen[rawId] = true;
                      players.push({ fighter: f, networkId, name: fighterName(f) || "Player " + i });
                    } catch (e) {
                    }
                  }
                  if (!players.length) return { ok: false, err: "no player NetworkIds found on fighter drivers" };
                  const ids = new Set();
                  for (const cat of rpc.exports.getSkillCategories()) for (const id of cat.ids || []) ids.add(id);
                  const lv = Math.max(1, Math.min(10, parseInt(level, 10) || 10));
                  const jobs = [];
                  let skipped = 0;
                  for (const player of players) {
                    const current = new Map();
                    for (const sk of fighterSkills(player.fighter)) current.set(sk.id, Number(sk.level) || 0);
                    for (const id of ids) {
                      const nm = GameEnums.SkillType.nameOf(id);
                      if (!nm || nm.charAt(0) === "?" || nm === "None") continue;
                      if ((current.get(id) || 0) >= lv) {
                        skipped++;
                        continue;
                      }
                      jobs.push({ id, fighter: player.fighter, networkId: player.networkId, player: player.name });
                    }
                  }
                  BULK_ALL_SKILLS.jobs = jobs;
                  BULK_ALL_SKILLS.index = 0;
                  BULK_ALL_SKILLS.given = 0;
                  BULK_ALL_SKILLS.failed = 0;
                  BULK_ALL_SKILLS.skipped = skipped;
                  BULK_ALL_SKILLS.lastErr = "";
                  BULK_ALL_SKILLS.level = lv;
                  BULK_ALL_SKILLS.players = players.length;
                  BULK_ALL_SKILLS.lastFrame = frame - 10;
                  BULK_ALL_SKILLS.active = jobs.length > 0;
                  if (!jobs.length) return { ok: true, queued: 0, players: players.length, skipped, level: lv };
                  return { ok: true, queued: jobs.length, players: players.length, skipped, level: lv };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              cancelGiveAllSkillsToAll() {
                const cancelled = BULK_ALL_SKILLS.active;
                BULK_ALL_SKILLS.active = false;
                BULK_ALL_SKILLS.jobs = [];
                BULK_ALL_SKILLS.index = 0;
                return { ok: true, cancelled };
              },
              cancelGiveAllSkills() {
                const cancelled = BULK_SKILLS.active;
                BULK_SKILLS.active = false;
                BULK_SKILLS.ids = [];
                BULK_SKILLS.index = 0;
                return { ok: true, cancelled };
              },
              getPlayerSkills() {
                if (!initRefs()) return [];
                try {
                  const sk = fighter.field("skills").value;
                  if (!sk || sk.isNull()) return [];
                  const out = [];
                  const cnt = sk.method("get_Count").invoke().toInt32();
                  for (let i = 0; i < cnt; i++) {
                    try {
                      const kv = sk.method("get_Item", 1).invoke(i);
                      const k = kv.method("get_Key").invoke(kv);
                      const v2 = kv.method("get_Value").invoke(kv);
                      out.push({ key: k && !k.isNull() ? k.toString() : "?", skill: v2 && !v2.isNull() ? v2.toString() : "?" });
                    } catch (e) {
                    }
                  }
                  return out;
                } catch (e) {
                  return [];
                }
              },
              // ── Enemy helpers (Combat.cs) ────────────────────────────────
              oneShotEnemies() {
                if (!initRefs()) return { ok: false };
                let n = 0;
                const es = forEachFighter((f) => {
                  if (f === fighter) return;
                  try {
                    f.field("MaxHealth").value = 1;
                    f.field("CurrentHealth").value = 1;
                    n++;
                  } catch (e) {
                  }
                });
                return { ok: true, count: n, total: es.length };
              },
              healAllEnemies() {
                if (!initRefs()) return { ok: false };
                let n = 0;
                forEachFighter((f) => {
                  if (f === fighter) return;
                  try {
                    f.field("CurrentHealth").value = f.field("MaxHealth").value;
                    n++;
                  } catch (e) {
                  }
                });
                return { ok: true, count: n };
              },
              setAllFaction(faction) {
                if (!initRefs()) return { ok: false, err: "refs" };
                const fc = parseInt(faction, 10) || 0;
                let n = 0;
                forEachFighter((f) => {
                  if (f === fighter) return;
                  try {
                    const FA = findClassAny("Faction");
                    const ev = new Il2Cpp.ValueType(Memory.alloc(4), FA.type);
                    ev.field("value__").value = fc;
                    f.method("SetFaction", 1).invoke(f, ev);
                    n++;
                  } catch (e) {
                  }
                });
                return { ok: true, count: n, faction: fc };
              },
              healPlayerByName(name) {
                if (!initRefs()) return { ok: false };
                let found = null;
                forEachFighter((f) => {
                  if (found) return;
                  try {
                    if (f.field("Name").value && f.field("Name").value.toString() === name) found = f;
                  } catch (e) {
                  }
                });
                if (!found) return { ok: false, err: "not found" };
                found.field("CurrentHealth").value = found.field("MaxHealth").value;
                return { ok: true, name };
              },
              // ── Locomotion freeze (Multiplayer.cs AdminFreeze) ───────────
              // There is no class called "Locomotion" or "PlayerLocomotion" anywhere in
              // the game's metadata, so this used to always report via:"none" and do
              // nothing.  Locomotion lives on LocalPlayerFighterDriver itself
              // (FixedUpdateLocomotion2 / FixedUpdate / ManualFixedUpdate) and the
              // driver exposes a `disableMovementControls` flag that is exactly the
              // "player input does not move me" switch we want.
              freezeLocomotion(freeze) {
                if (!initRefs()) return { ok: false, err: "refs" };
                const want = freeze ? true : false;
                const via = [];
                try {
                  lpfd.field("disableMovementControls").value = want;
                  via.push("disableMovementControls=" + want);
                } catch (e) {
                  via.push("flag-failed:" + e.message);
                }
                if (freeze) {
                  try {
                    const off = lpfd.class.field("Velocity").offset;
                    lpfd.handle.add(off).add(4).writeFloat(0);
                    via.push("velocity=0");
                  } catch (e) {
                  }
                }
                const cls = findClassAny("Locomotion") || findClassAny("PlayerLocomotion");
                if (cls) {
                  try {
                    const inst = instanceOf(cls);
                    if (inst && !inst.isNull()) {
                      inst.method("set_enabled", 1).invoke(!freeze);
                      via.push("legacy:" + cls.name);
                    }
                  } catch (e) {
                  }
                }
                return { ok: true, frozen: freeze, via };
              },
              // ── Generic method invoke (Scanner.cs InvokeScan) ────────────
              invokeMethod(className, methodName, paramsJson, instanceSpec) {
                const cls = findClassAny(className);
                if (!cls) return { ok: false, err: "class not found: " + className };
                let cands = cls.methods.filter((m2) => m2.name === methodName);
                if (!cands.length) return { ok: false, err: "method not found: " + methodName };
                const wantArgs = Array.isArray(paramsJson) ? paramsJson.length : 0;
                let m = cands[0];
                for (let i = 0; i < cands.length; i++) {
                  if (paramCountOf(cands[i]) === wantArgs) m = cands[i];
                }
                let target = null;
                if (!m.isStatic) {
                  target = rpcInstanceFor(className);
                  if ((!target || target.isNull()) && instanceSpec) {
                    const cls2 = findClassAny(instanceSpec);
                    target = instanceOf(cls2);
                  }
                  if (!target || target.isNull()) return { ok: false, err: "no instance for " + className };
                }
                const argv = buildRpcArgs(m, [], paramsJson, false);
                try {
                  let ret = null;
                  if (m.isStatic) ret = m.invoke.apply(m, argv);
                  else ret = m.invoke.apply(m, [target].concat(argv));
                  let rv = null;
                  try {
                    rv = ret && !ret.isNull && !ret.isNull() ? ret.toString() : null;
                  } catch (e) {
                  }
                  return { ok: true, method: className + "." + methodName, args: argv.length, ret: rv };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              listMethods(className, filter) {
                const cls = findClassAny(className);
                if (!cls) return [];
                const q = (filter || "").toLowerCase();
                const out = [];
                for (let i = 0; i < cls.methods.length; i++) {
                  const m = cls.methods[i];
                  if (q && m.name.toLowerCase().indexOf(q) < 0) continue;
                  const ps = paramTypesOf(m).map((t) => t.name);
                  out.push({ name: m.name, isStatic: m.isStatic, params: ps, paramCount: ps.length, ret: m.returnType ? m.returnType.name : "?" });
                }
                return out;
              },
              listStaticFields(className) {
                const cls = findClassAny(className);
                if (!cls) return [];
                const out = [];
                for (let i = 0; i < cls.fields.length; i++) {
                  const f = cls.fields[i];
                  if (!f.isStatic) continue;
                  let v2 = null;
                  try {
                    v2 = f.value;
                    v2 = v2 && v2.isNull && v2.isNull() ? null : v2.toString();
                  } catch (e) {
                  }
                  out.push({ name: f.name, type: f.type ? f.type.name : "?", value: v2 });
                }
                return out;
              },
              readStaticField(className, fieldName) {
                const cls = findClassAny(className);
                if (!cls) return { ok: false, err: "class not found" };
                try {
                  const f = cls.field(fieldName);
                  if (!f) return { ok: false, err: "field not found" };
                  const v2 = f.value;
                  return { ok: true, value: v2 && v2.isNull && v2.isNull() ? null : v2.toString() };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              writeStaticField(className, fieldName, value) {
                const cls = findClassAny(className);
                if (!cls) return { ok: false, err: "class not found" };
                try {
                  const f = cls.field(fieldName);
                  if (!f) return { ok: false, err: "field not found" };
                  const tn = f.type ? f.type.name : "";
                  if (tn === "Boolean") f.value = value === true || value === "true" || value === 1 || value === "1";
                  else if (tn === "Single" || tn === "Double") f.value = Number(value) || 0;
                  else if (tn === "String") f.value = Il2Cpp.string(String(value));
                  else f.value = parseInt(value, 10) || 0;
                  return { ok: true, name: fieldName, value: f.value.toString() };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // ── Presets (Presets.cs) ─────────────────────────────────────
              listPresets() {
                presetLoad();
                return PRESETS.map((p, i) => ({ index: i, name: p.name, items: p.items.length }));
              },
              savePreset(name, items) {
                if (!name) return { ok: false, err: "no name" };
                presetLoad();
                const entry = { name: String(name), items: Array.isArray(items) ? items : [] };
                const at = PRESETS.findIndex((p) => p.name === entry.name);
                if (at >= 0) PRESETS[at] = entry;
                else PRESETS.push(entry);
                presetSave();
                return { ok: true, name: entry.name, count: entry.items.length };
              },
              deletePreset(idx) {
                presetLoad();
                const i = parseInt(idx, 10);
                if (i < 0 || i >= PRESETS.length) return { ok: false, err: "bad index" };
                const nm = PRESETS[i].name;
                PRESETS.splice(i, 1);
                presetSave();
                return { ok: true, deleted: nm };
              },
              execPreset(idx) {
                presetLoad();
                const i = parseInt(idx, 10);
                if (i < 0 || i >= PRESETS.length) return { ok: false, err: "bad index" };
                const items = PRESETS[i].items;
                const done = [];
                for (let k = 0; k < items.length; k++) {
                  const it = items[k];
                  try {
                    if (it.type === "RPC") {
                      rpc.exports.fireRpc(it.key, it.params);
                      done.push("RPC:" + it.key);
                    } else if (it.type === "Weapon") {
                      rpc.exports.giveWeaponSafe(parseInt(it.key, 10) || 0);
                      done.push("Weapon:" + it.key);
                    } else if (it.type === "Skill") {
                      rpc.exports.giveSkill(parseInt(it.params.id, 10) || 0, parseInt(it.params.level, 10) || 1, it.params.enhanced === "True");
                      done.push("Skill:" + it.key);
                    } else if (it.type === "Config") {
                      for (const pk in it.params) rpc.exports.setConfig(pk, it.params[pk]);
                      done.push("Config:" + it.key);
                    } else if (it.type === "Action") {
                      const fn = rpc.exports[it.key];
                      if (typeof fn === "function") {
                        fn.apply(null, Array.isArray(it.params.args) ? it.params.args : []);
                        done.push("Action:" + it.key);
                      }
                    }
                  } catch (e) {
                  }
                }
                return { ok: true, name: PRESETS[i].name, ran: done };
              },
              // ── Photon multiplayer (Multiplayer.cs) ──────────────────────
              mpStatus() {
                return {
                  enabled: MP.enabled,
                  broadcast: MP.broadcast,
                  visible: MP.visible,
                  isAdmin: MP.isAdmin,
                  color: MP.color,
                  syncInterval: MP.syncInterval,
                  photonReady: MP.photonReady,
                  hookInstalled: MP.hookInstalled,
                  photonError: MP.photonError,
                  selfId: MP.selfId,
                  selfName: MP.selfName,
                  queued: MP.receiveQueue.length,
                  lastEventAgo: MP.lastEventSeen ? Math.round((Date.now() - MP.lastEventSeen) / 1e3) : -1,
                  userCount: Object.keys(MP.users).length
                };
              },
              mpSetConfig(cfg) {
                if (cfg && typeof cfg === "object") {
                  if (cfg.enabled !== void 0) MP.enabled = !!cfg.enabled;
                  if (cfg.broadcast !== void 0) MP.broadcast = !!cfg.broadcast;
                  if (cfg.visible !== void 0) MP.visible = !!cfg.visible;
                  if (cfg.isAdmin !== void 0) MP.isAdmin = !!cfg.isAdmin;
                  if (cfg.color !== void 0) MP.color = String(cfg.color);
                  if (cfg.syncInterval !== void 0) MP.syncInterval = clampFloat(cfg.syncInterval, 0.2, 30);
                }
                if (MP.enabled && !MP.hookInstalled) installPhotonHook();
                return rpc.exports.mpStatus();
              },
              mpUsers() {
                const now = Date.now();
                return Object.keys(MP.users).map((id) => {
                  const u = MP.users[id];
                  return { playerId: u.playerId, playerName: u.playerName, modVersion: u.modVersion, displayColor: u.displayColor, isVisible: u.isVisible, isAdminUser: u.isAdminUser, frozen: u.frozen, muted: u.muted, ageSec: Math.round((now - u.lastSeen) / 1e3), recentActions: u.recentActions.slice(0, 10), exposedValues: u.exposedValues };
                });
              },
              mpLog() {
                return MP.log.slice(0, 100);
              },
              mpSend(payload) {
                if (!payload || typeof payload !== "object") return { ok: false, err: "bad payload" };
                const ok = mpSend(payload, false);
                return { ok, err: MP.photonError };
              },
              mpAction(action, payload) {
                return rpc.exports.mpSend({ type: MP_ACTION, id: MP.selfId || localPlayerId(), name: MP.selfName || localPlayerName(), action: String(action), payload: payload ? JSON.stringify(payload) : "" });
              },
              mpAdmin(targetId, cmd, val, val2, enh) {
                return rpc.exports.mpSend({ type: MP_ADMIN, id: MP.selfId || localPlayerId(), name: MP.selfName || localPlayerName(), target: String(targetId || ""), cmd: String(cmd), val: val === void 0 ? "" : String(val), val2: val2 === void 0 ? "" : String(val2), enh: !!enh });
              },
              mpKick(targetId) {
                return rpc.exports.mpAdmin(targetId, "kick");
              },
              mpBan(targetId) {
                const id = String(targetId || "");
                if (id) MP.bans[id] = true;
                return rpc.exports.mpAdmin(id, "ban");
              },
              mpUnban(targetId) {
                const id = String(targetId || "");
                delete MP.bans[id];
                return { ok: true, unbanned: id };
              },
              mpBans() {
                return Object.keys(MP.bans);
              },
              mpPing(targetId) {
                return rpc.exports.mpSend({ type: MP_PING, id: MP.selfId || localPlayerId(), name: MP.selfName || localPlayerName(), target: String(targetId || "") });
              },
              mpRequestState(targetId) {
                return rpc.exports.mpAdmin(targetId, "getstate");
              },
              mpLeaveRoom() {
                const net = photonClass("PhotonNetwork");
                if (!net) return { ok: false, err: "PhotonNetwork missing" };
                try {
                  net.method("LeaveRoom", 1).invoke(true);
                  return { ok: true };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              mpLocalId() {
                return { id: localPlayerId(), name: localPlayerName() };
              },
              mpPhotonClasses() {
                const names = ["PhotonNetwork", "LoadBalancingClient", "Hashtable", "RaiseEventOptions", "SendOptions", "Player"];
                const out = {};
                for (let i = 0; i < names.length; i++) {
                  const c = findClassAny(names[i]);
                  out[names[i]] = c ? c.assembly ? c.assembly.name : "found" : null;
                }
                return out;
              },
              mpTick() {
                mpTick();
                return { ok: true, users: Object.keys(MP.users).length };
              },
              getStatus() {
                if (!initRefs()) return { connected: false };
                const pos = getPos();
                const weapons = {};
                try {
                  const mw = fighter.field("MainWeapon").value;
                  weapons.main = mw && !mw.isNull();
                } catch (e) {
                  weapons.main = false;
                }
                try {
                  const ow = fighter.field("OffWeapon").value;
                  weapons.off = ow && !ow.isNull();
                } catch (e) {
                  weapons.off = false;
                }
                let ec = 0;
                try {
                  const fs = gm.field("Fighters").value;
                  if (fs && !fs.isNull()) ec = Math.max(0, fs.method("get_Count").invoke().toInt32() - 1);
                } catch (e) {
                }
                return {
                  connected: true,
                  hp: fighter.field("CurrentHealth").value,
                  maxHp: fighter.field("MaxHealth").value,
                  baseHp: fighter.field("BaseHealth").value,
                  invuln: fighter.field("invulnerable").value,
                  dead: fighter.field("dead").value,
                  position: pos ? { x: pos.field("x").value, y: pos.field("y").value, z: pos.field("z").value } : null,
                  revives: fighter.field("RevivesLeftThisRun").value,
                  rerolls: fighter.field("SkillRerolls").value,
                  freeSkills: fighter.field("FreeSkillsRemaining").value,
                  enemyCount: ec,
                  weapons
                };
              },
              setHealth(h) {
                if (initRefs()) fighter.field("CurrentHealth").value = h;
              },
              setMaxHealth(mhp) {
                if (initRefs()) fighter.field("MaxHealth").value = mhp;
              },
              setBaseHealth(bhp) {
                if (initRefs()) fighter.field("BaseHealth").value = bhp;
              },
              setInvulnerable(v2) {
                if (initRefs()) fighter.field("invulnerable").value = v2;
              },
              heal() {
                if (initRefs()) fighter.field("CurrentHealth").value = fighter.field("MaxHealth").value;
              },
              kill() {
                if (initRefs()) {
                  fighter.field("CurrentHealth").value = 0;
                  fighter.field("dead").value = true;
                }
              },
              getPosition() {
                if (!initRefs()) return null;
                const pos = getPos();
                return pos ? { x: pos.field("x").value, y: pos.field("y").value, z: pos.field("z").value } : null;
              },
              teleport(x, y, z) {
                if (!initRefs()) return { ok: false, err: "refs" };
                try {
                  lpfd.method("TeleportTo", 1).invoke(v3(x, y, z));
                  return { ok: true };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              resetChar() {
                if (!initRefs()) return { ok: false };
                try {
                  lpfd.method("TeleportTo", 1).invoke(v3(0, 1.7, -0.39));
                  lpfd.handle.add(lpfd.class.field("GravityMod").offset).writeFloat(1);
                  lpfd.handle.add(lpfd.class.field("GravityVector").offset).add(4).writeFloat(-9.81);
                  lpfd.handle.add(lpfd.class.field("Velocity").offset).writeFloat(0);
                  lpfd.handle.add(lpfd.class.field("Velocity").offset).add(4).writeFloat(0);
                  lpfd.handle.add(lpfd.class.field("Velocity").offset).add(8).writeFloat(0);
                  return { ok: true };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              setGravity(s) {
                if (!initRefs()) return;
                try {
                  lpfd.handle.add(lpfd.class.field("GravityMod").offset).writeFloat(1);
                  lpfd.handle.add(lpfd.class.field("GravityVector").offset).add(4).writeFloat(s);
                  lpfd.handle.add(lpfd.class.field("Velocity").offset).add(4).writeFloat(0);
                } catch (e) {
                }
              },
              setGravityKeep(on) {
                if (!initRefs()) return { ok: false, err: "refs" };
                try {
                  gravityKeeperOn = !!on;
                  const d = lpfd.class;
                  if (on) {
                    lpfd.handle.add(d.field("GravityMod").offset).writeFloat(0);
                    lpfd.handle.add(d.field("GravityVector").offset).add(4).writeFloat(0);
                    lpfd.handle.add(d.field("Velocity").offset).add(4).writeFloat(0);
                  } else {
                    lpfd.handle.add(d.field("GravityMod").offset).writeFloat(1);
                    lpfd.handle.add(d.field("GravityVector").offset).add(4).writeFloat(-9.81);
                    lpfd.handle.add(d.field("Velocity").offset).add(4).writeFloat(0);
                  }
                  return { ok: true, on: gravityKeeperOn };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              getGravity() {
                if (!initRefs()) return 0;
                try {
                  return lpfd.handle.add(lpfd.class.field("GravityVector").offset).add(4).readFloat();
                } catch (e) {
                  return 0;
                }
              },
              setVelocity(x, y, z) {
                if (!initRefs()) return;
                try {
                  const vp = lpfd.handle.add(lpfd.class.field("Velocity").offset);
                  vp.add(0).writeFloat(x);
                  vp.add(4).writeFloat(y);
                  vp.add(8).writeFloat(z);
                } catch (e) {
                }
              },
              setScale(s) {
                if (!initRefs()) return;
                const t = getTransform();
                if (t) t.method("set_localScale").invoke(v3(s, s, s));
              },
              attachBody() {
                if (!initRefs()) return { ok: false };
                try {
                  const ft = fighter.method("get_transform").invoke();
                  const GO = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.GameObject");
                  const rigGo = GO.method("Find").invoke(Il2Cpp.string("XRRig-LPFighterDriver"));
                  if (!rigGo || rigGo.isNull()) return { ok: false, err: "no-rig" };
                  const rig = rigGo.method("get_transform").invoke();
                  ft.method("set_parent").invoke(rig);
                  ft.method("set_localPosition").invoke(v3(0, 0, 0));
                  const R = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.Quaternion");
                  const rq = new Il2Cpp.ValueType(Memory.alloc(16), R.type);
                  rq.field("x").value = 0;
                  rq.field("y").value = 0;
                  rq.field("z").value = 0;
                  rq.field("w").value = 1;
                  ft.method("set_localRotation").invoke(rq);
                  return { ok: true };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              setFlight(on, speed, verticalSpeed) {
                if (!initRefs()) return { ok: false, err: "refs" };
                flightKeeperOn = !!on;
                flightSpeed = numOr(speed, 8);
                flightVerticalSpeed = numOr(verticalSpeed, 5);
                CFG.flightEnabled = on;
                CFG.flightSpeed = flightSpeed;
                CFG.flightVerticalSpeed = flightVerticalSpeed;
                return { ok: true, on: flightKeeperOn, speed: flightSpeed, vert: flightVerticalSpeed };
              },
              getFlight() {
                return { on: flightKeeperOn, speed: flightSpeed, vert: flightVerticalSpeed, moves: flightMoves };
              },
              setSpeed(mult) {
                if (!initRefs()) return { ok: false, err: "refs" };
                try {
                  speedMult = numOr(mult, 1);
                  captureMoveBases();
                  if (speedMult === 1) {
                    speedKeeperOn = false;
                    restoreMoveBundle();
                    return {
                      ok: true,
                      mult: 1,
                      restored: true,
                      base: baseMoveSpeed,
                      current: baseMoveSpeed
                    };
                  }
                  speedKeeperOn = true;
                  applyMoveBundle();
                  return {
                    ok: true,
                    mult: speedMult,
                    base: baseMoveSpeed,
                    current: baseMoveSpeed * speedMult,
                    caps: {
                      slow: (moveBases.slowSpeed || 0) * speedMult,
                      fast: (moveBases.fastSpeed || 0) * speedMult
                    },
                    accel: (moveBases.filteredMoveAccel || 0) * speedMult,
                    fields: MOVE_SCALE_FIELDS.length
                  };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              getSpeed() {
                return {
                  mult: speedMult,
                  base: baseMoveSpeed,
                  current: baseMoveSpeed * speedMult,
                  keeperOn: speedKeeperOn,
                  // Report what the bundle is actually driving so the UI can
                  // show accel/friction instead of pretending it is one knob.
                  bundle: {
                    scaled: MOVE_SCALE_FIELDS,
                    passthrough: MOVE_PASSTHROUGH_FIELDS,
                    bases: moveBases,
                    slowSpeed: (moveBases && moveBases.slowSpeed || 0) * speedMult,
                    fastSpeed: (moveBases && moveBases.fastSpeed || 0) * speedMult,
                    accel: (moveBases && moveBases.filteredMoveAccel || 0) * speedMult,
                    airFriction: moveBases && moveBases.airFrictionMultiplier
                  }
                };
              },
              // Drop every captured base and let the game own these fields again.
              resetMoveBundle() {
                try {
                  restoreMoveBundle();
                } catch (e) {
                }
                moveBases = null;
                speedKeeperOn = false;
                speedMult = 1;
                return { ok: true };
              },
              setPlayerHeight(h) {
                if (!initRefs()) return { ok: false, err: "refs" };
                h = Number(h);
                if (isNaN(h)) h = 1.6;
                heightValue = h;
                heightKeeperOn = true;
                heightTick();
                return { ok: true, requested: h, applied: readHeight() };
              },
              stopPlayerHeightOverride() {
                heightKeeperOn = false;
                return { ok: true, keeperOn: false, current: readHeight() };
              },
              getMove() {
                return getMove();
              },
              setJumpMult(v2) {
                const n = Number(v2);
                if (!isFinite(n)) return JSON.stringify({ ok: false, err: "not a number: " + v2 });
                moveMods.jump = Math.max(0.1, Math.min(10, n));
                applyMove();
                return JSON.stringify(getMove());
              },
              setGravityMod(v2) {
                const n = Number(v2);
                if (!isFinite(n)) return JSON.stringify({ ok: false, err: "not a number: " + v2 });
                moveMods.gravity = Math.max(-3, Math.min(6, n));
                gravityKeeperOn = false;
                applyMove();
                return JSON.stringify(getMove());
              },
              setAirMult(v2) {
                const n = Number(v2);
                if (!isFinite(n)) return JSON.stringify({ ok: false, err: "not a number: " + v2 });
                moveMods.air = n;
                applyMove();
                return JSON.stringify(getMove());
              },
              setNoCooldown(on) {
                moveMods.noCooldown = !!on;
                applyMove();
                return JSON.stringify(getMove());
              },
              resetMove() {
                return JSON.stringify(resetMove());
              },
              setHeight(h) {
                return rpc.exports.setPlayerHeight(h);
              },
              getHeight() {
                let camY = null;
                try {
                  const cam = lpfd.field("MainCamera").value;
                  if (cam && !cam.isNull()) {
                    camY = UnityIcall.localPos(UnityIcall.getCompTransform()(cam, ptr(0))).y;
                  }
                } catch (e) {
                  camY = "err:" + e.message;
                }
                return {
                  height: heightValue,
                  keeperOn: heightKeeperOn,
                  actual: readHeight(),
                  camBase: heightCamBase,
                  camY,
                  camErr: heightCamErr
                };
              },
              readCharController() {
                if (!initRefs()) return null;
                try {
                  const cc = lpfd.field("cc").value;
                  if (!cc || cc.isNull()) return { error: "cc-null" };
                  const r = { className: cc.class.name, handle: cc.handle.toString() };
                  try {
                    r.height = Number(cc.method("get_height", 0).invoke());
                  } catch (e) {
                  }
                  try {
                    const c = cc.method("get_center", 0).invoke();
                    r.centerX = c.handle.readFloat();
                    r.centerY = c.handle.add(4).readFloat();
                    r.centerZ = c.handle.add(8).readFloat();
                  } catch (e) {
                  }
                  return r;
                } catch (e) {
                  return { error: e.message };
                }
              },
              getEnemies() {
                if (!initRefs()) return [];
                try {
                  const fs = gm.field("Fighters").value;
                  if (!fs || fs.isNull()) return [];
                  const count = fs.method("get_Count").invoke().toInt32();
                  const out = [];
                  for (let i = 0; i < count; i++) {
                    const f = fs.method("get_Item").invoke(i);
                    if (f && !f.isNull() && f !== fighter) {
                      out.push({ index: i, className: f.class.name, hp: f.field("CurrentHealth").value, maxHp: f.field("MaxHealth").value, dead: f.field("dead").value });
                    }
                  }
                  return out;
                } catch (e) {
                  return [];
                }
              },
              // SavedValues has no gold/gems/shards/crystals/essences -- those names
              // came from a guess and every read threw, so the currency page was
              // always blank.  Real field names, from the game's own metadata:
              //   Gems, ManaShards, Essence, Animus, Geodes (+ IsBanned next to them)
              getCurrency() {
                if (!initRefs()) return null;
                try {
                  const inst = savedValuesInstance();
                  if (!inst) return null;
                  const out = {};
                  for (const key of CURRENCY_FIELDS) {
                    const r = readSavedNumber(inst, key);
                    out[key] = r.n;
                    out[key + "Retrieved"] = r.retrieved;
                  }
                  return out;
                } catch (e) {
                  return null;
                }
              },
              setCurrency(type, amount) {
                if (!initRefs()) return { ok: false };
                try {
                  const inst = savedValuesInstance();
                  if (!inst) return { ok: false, err: "no SavedValues instance" };
                  const field = resolveCurrencyField(type);
                  if (CURRENCY_FIELDS.indexOf(field) < 0) {
                    return { ok: false, err: "unknown currency '" + type + "' (have: " + CURRENCY_FIELDS.join(", ") + ")" };
                  }
                  const w = writeSavedNumber(inst, field, amount);
                  return { ok: w.ok, field, readBack: w.readBack, err: w.err };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              getWeaponCategories() {
                return [
                  { name: "Wands", ids: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22] },
                  { name: "Swords", ids: [23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35] },
                  { name: "Axes", ids: [36, 37, 38, 39, 40, 41, 42] },
                  { name: "Polearms", ids: [43, 44, 45, 46, 47, 48, 49, 50] },
                  { name: "Bows", ids: [51, 52, 53, 54, 55, 56] },
                  { name: "Crossbows", ids: [57, 58, 59, 60, 61, 62] },
                  { name: "Shields", ids: [63, 64, 65, 66, 67, 68, 69, 70] },
                  { name: "Special", ids: [71, 72, 73, 74, 75] }
                ];
              },
              // Set the firing volley size, not quiver ammo. Resolve only clearly
              // named per-shot/volley counters on the local player and equipped weapon.
              // If the build has no unique target, refuse rather than touch ammo.
              setArrowsPerShot(count) {
                if (!initRefs()) return { ok: false, err: "game refs unavailable" };
                const targetCount = Math.max(1, Math.min(64, parseInt(count, 10) || 10));
                const shotNames = new Set(["arrowsPerShot", "arrowCountPerShot", "projectilesPerShot", "projectileCountPerShot", "arrowsToFire", "numArrowsPerShot", "numArrowsToFire", "burstCount", "volleyArrowCount", "volleyCount", "multiShotCount"].map((x) => x.toLowerCase()));
                const integerType = /^(?:System\.)?(?:S?Byte|U?Int16|U?Int32)$/;
                const refs = [{ obj: fighter, path: "Fighter", depth: 0 }, { obj: lpfd, path: "LocalPlayerFighterDriver", depth: 0 }];
                const queue = refs.slice(), seen = Object.create(null), methods = [], fields = [];
                function seenCount(map) { return Object.keys(map).length; }
                function normalize(name) {
                  return String(name || "").replace(/^set_/i, "").replace(/[^a-z0-9]/gi, "").toLowerCase().replace(/^set/, "");
                }
                for (let qi = 0; qi < queue.length && seenCount(seen) < 48; qi++) {
                  const item = queue[qi], obj = item.obj;
                  if (!obj || obj.isNull()) continue;
                  let key;
                  try { key = obj.handle.toString(); } catch (e) { key = item.path; }
                  if (seen[key]) continue;
                  seen[key] = true;
                  let objClass;
                  try { objClass = obj.class; } catch (e) { continue; }
                  try {
                    for (const m of objClass.methods) {
                      const methodKey = normalize(m.name);
                      if (!shotNames.has(methodKey) || m.isStatic || paramCountOf(m) !== 1) continue;
                      const pt = paramTypesOf(m)[0];
                      if (pt && integerType.test(pt.name || "")) methods.push({ obj, path: item.path, name: m.name });
                    }
                  } catch (e) { }
                  try {
                    for (const f of objClass.fields) {
                      if (f.isStatic || f.isLiteral || f.isInitOnly) continue;
                      const fieldName = String(f.name || "");
                      const typeName = String(f.type && f.type.name || "");
                      if (integerType.test(typeName) && shotNames.has(normalize(fieldName))) fields.push({ obj, path: item.path, name: fieldName });
                      if (item.depth >= 3 || !/(weapon|bow|crossbow|arrow|ammo|quiver|bolt|projectile|shot)/i.test(fieldName + " " + typeName)) continue;
                      try {
                        if (f.type && f.type.isValueType) continue;
                        const child = obj.field(fieldName).value;
                        if (child && !child.isNull()) queue.push({ obj: child, path: item.path + "." + fieldName, depth: item.depth + 1 });
                      } catch (e) { }
                    }
                  } catch (e) { }
                }
                if (methods.length === 1) {
                  const m = methods[0];
                  try {
                    m.obj.method(m.name, 1).invoke(targetCount);
                    return { ok: true, count: targetCount, via: m.path + "." + m.name };
                  } catch (e) { return { ok: false, err: m.path + "." + m.name + " failed: " + e.message }; }
                }
                if (methods.length > 1) return { ok: false, err: "ambiguous arrows-per-shot setters: " + methods.map((m) => m.path + "." + m.name).join(", ") };
                if (fields.length === 1) {
                  const f = fields[0];
                  try {
                    f.obj.field(f.name).value = targetCount;
                    const updated = Number(f.obj.field(f.name).value);
                    if (updated !== targetCount) return { ok: false, err: "shot count did not read back as " + targetCount };
                    return { ok: true, count: updated, via: f.path + "." + f.name };
                  } catch (e) { return { ok: false, err: "shot-count write failed: " + e.message }; }
                }
                if (fields.length > 1) return { ok: false, err: "ambiguous arrows-per-shot fields: " + fields.map((f) => f.path + "." + f.name).join(", ") };
                return { ok: false, err: "no verified arrows-per-shot setting found; nothing changed" };
              },
              // GIVE A WEAPON, PROPERLY.
              //
              // Two things were wrong. First, the lookup goes through
              // GM.armoryManager.GetWeaponSet(WeaponSet.Type) -- an enum that runs
              // 0..75 -- not WeaponType (0..124, what you HOLD) and not a
              // WeaponSetDatabase, which the old code went looking for. Passing ids
              // from the wrong enum is why the weapon you got was never the weapon
              // the menu said. Second, an out-of-range id does not return null:
              // GetWeaponSet(88) calls abort(), which kills the process. That is the
              // crash from "I tried to give myself a weapon and it crashed". Every
              // id is now range-checked before the call.
              giveWeaponSafe(id) {
                if (!initRefs()) return { ok: false, err: "refs" };
                const wid = parseInt(id, 10);
                if (isNaN(wid)) return { ok: false, err: "bad weapon id: " + id };
                const name = GameEnums.WeaponSetType.nameOf(wid);
                if (name.charAt(0) === "?") {
                  return {
                    ok: false,
                    err: "no such WeaponSet.Type: " + wid,
                    refused: true,
                    id: wid,
                    hint: "valid range is " + GameEnums.WeaponSetType.min + "-" + GameEnums.WeaponSetType.max
                  };
                }
                if (wid >= 63 && wid <= 70) {
                  return {
                    ok: false,
                    err: "shields crash the game in the main hand",
                    refused: true,
                    id: wid,
                    name
                  };
                }
                try {
                  const am = gm.field("armoryManager").value;
                  if (!am || am.isNull()) return { ok: false, err: "no ArmoryManager", id: wid };
                  const ws = am.method("GetWeaponSet", 1).invoke(wid);
                  if (!ws || ws.isNull()) return { ok: false, err: "no WeaponSet for " + wid, id: wid, name };
                  let real = name;
                  try {
                    real = UnityIcall.readName(ws.handle) || name;
                  } catch (e) {
                  }
                  const give = gm.method("GivePlayerWeaponSet", 1);
                  if (give) {
                    give.invoke(ws);
                    return { ok: true, id: wid, name: real, via: "GivePlayerWeaponSet" };
                  }
                  fighter.field("MainWeapon").value = ws;
                  return { ok: true, id: wid, name: real, via: "field" };
                } catch (e) {
                  return { ok: false, err: e.message, id: wid, name };
                }
              },
              // Every weapon set the game has, by its real name. Built by asking
              // ArmoryManager for each valid WeaponSet.Type and reading the asset
              // name back; cached because it is 76 calls into the game.
              weaponList(refresh) {
                if (WPNAMES && !refresh) return WPNAMES;
                WPNAMES = [];
                WPN_SCAN_META = { found: 0, missing: 0, errors: 0, excluded: 0, scannedAt: Date.now() };
                try {
                  const am = gm.field("armoryManager").value;
                  if (!am || am.isNull()) return WPNAMES;
                  const get = am.method("GetWeaponSet", 1);
                  const cats = rpc.exports.getWeaponCategories();
                  for (const row of GameEnums.WeaponSetType.rows) {
                    if (row[0] === 0) continue;
                    // Shields are deliberately excluded from the main-hand selector:
                    // the current game's equip path can crash when they are used there.
                    if (row[0] >= 63 && row[0] <= 70) {
                      WPN_SCAN_META.excluded++;
                      continue;
                    }
                    try {
                      const ws = get.invoke(row[0]);
                      if (!ws || ws.isNull()) {
                        WPN_SCAN_META.missing++;
                        continue;
                      }
                      let real = row[1];
                      try {
                        real = UnityIcall.readName(ws.handle) || row[1];
                      } catch (e) {
                      }
                      const fields = [];
                      try {
                        for (const f of ws.class.fields) {
                          if (f.isStatic) continue;
                          fields.push({ name: f.name, type: f.type ? f.type.name : "?" });
                        }
                      } catch (e) {
                        WPN_SCAN_META.errors++;
                      }
                      let category = "Other";
                      for (const c of cats) {
                        if ((c.ids || []).indexOf(row[0]) >= 0) {
                          category = c.name;
                          break;
                        }
                      }
                      WPNAMES.push({
                        id: row[0],
                        enum: row[1],
                        name: real,
                        category,
                        assetClass: ws.class ? ws.class.name : "?",
                        fieldCount: fields.length,
                        fields: fields.slice(0, 24),
                        safeForMain: true
                      });
                      WPN_SCAN_META.found++;
                    } catch (e) {
                      WPN_SCAN_META.errors++;
                    }
                  }
                } catch (e) {
                  WPN_SCAN_META.errors++;
                }
                return WPNAMES;
              },
              weaponScanReport() {
                return Object.assign({}, WPN_SCAN_META, {
                  cached: !!WPNAMES,
                  count: WPNAMES ? WPNAMES.length : 0,
                  enemyTypeCount: WPN_ENEMY ? WPN_ENEMY.length : 0
                });
              },
              // Enemy weapons are WeaponType enum entries, not WeaponSet.Type IDs.
              // Keep them in their own pool so they can never be passed to GetWeaponSet.
              enemyWeaponList(refresh) {
                if (WPN_ENEMY && !refresh) return WPN_ENEMY;
                WPN_ENEMY = [];
                try {
                  for (const row of GameEnums.WeaponType.rows) {
                    if (!/^Enemy/.test(row[1]) && row[1] !== "PhantomWeapon") continue;
                    WPN_ENEMY.push({
                      id: row[0],
                      enum: row[1],
                      name: row[1],
                      category: "Enemy",
                      assetClass: "WeaponType enum",
                      fieldCount: 0,
                      fields: [],
                      source: "WeaponType",
                      safeForMain: null
                    });
                  }
                } catch (e) {
                  console.log("[IS] enemy weapon scan: " + e.message);
                }
                return WPN_ENEMY;
              },
              giveEnemyWeaponSafe(id) {
                if (!initRefs()) return { ok: false, err: "refs" };
                const wid = parseInt(id, 10);
                if (isNaN(wid)) return { ok: false, err: "bad enemy weapon id" };
                const name = GameEnums.WeaponType.nameOf(wid);
                if (!/^Enemy/.test(name) && name !== "PhantomWeapon") {
                  return { ok: false, err: "not an enemy WeaponType", refused: true, id: wid };
                }
                // Discover the game's actual player-facing equip API at runtime.
                // Candidate names are tightly allow-listed; parameters must be a
                // WeaponType enum or an integer on a player-give method. This avoids
                // sending a WeaponType ID into GetWeaponSet(WeaponSet.Type).
                try {
                  const targets = [];
                  const addTarget = (label, obj, priority) => {
                    if (!obj || obj.isNull()) return;
                    if (!targets.some((t) => t.obj.handle.equals(obj.handle))) targets.push({ label, obj, priority });
                  };
                  addTarget("GM", gm, 0);
                  addTarget("Fighter", fighter, 1);
                  addTarget("LocalPlayerFighterDriver", lpfd, 2);
                  try {
                    const nfd = localNfd();
                    addTarget("NetworkPlayerFighterDriver", nfd, 3);
                  } catch (e) {
                  }
                  for (const cn of ["Combat", "CombatManager", "WeaponManager", "PlayerWeaponManager"]) {
                    try {
                      const c = findClassAny(cn);
                      if (c) addTarget(cn, instanceOf(c), 4);
                    } catch (e) {
                    }
                  }
                  const allowed = {
                    giveplayerweapon: true,
                    giveplayerweapontype: true,
                    giveweapon: true,
                    equipplayerweapon: true,
                    equipweapon: true,
                    setplayerweapon: true,
                    setmainweapon: true
                  };
                  const candidates = [];
                  const inspected = [];
                  for (const t of targets) {
                    for (const m of t.obj.class.methods) {
                      const mn = String(m.name || "").toLowerCase();
                      if (!allowed[mn] || m.isStatic) continue;
                      const ps = paramTypesOf(m);
                      if (ps.length !== 1) continue;
                      const pt = String(ps[0].name || "");
                      const enumArg = /(^|\.)WeaponType$/.test(pt);
                      const intArg = /^(System\.)?(U?Int32)$/.test(pt);
                      inspected.push(t.label + "." + m.name + "(" + pt + ")");
                      // Integer arguments are accepted only on methods whose name
                      // explicitly says player/weapon giving, never on generic getters.
                      if (!enumArg && !(intArg && /^(giveplayerweapon|giveplayerweapontype|giveweapon)$/.test(mn))) continue;
                      candidates.push({ target: t, method: m, priority: t.priority, enumArg });
                    }
                  }
                  candidates.sort((a, b) => a.priority - b.priority);
                  if (!candidates.length) {
                    return {
                      ok: false,
                      err: "no supported player weapon-give overload found",
                      refused: true,
                      id: wid,
                      name,
                      inspected
                    };
                  }
                  const best = candidates.filter((c) => c.priority === candidates[0].priority);
                  if (best.length !== 1) {
                    return { ok: false, err: "ambiguous player weapon-give overload", refused: true, id: wid, name, candidates: best.map((c) => c.target.label + "." + c.method.name) };
                  }
                  const c = best[0];
                  c.target.obj.method(c.method.name, 1).invoke(wid);
                  return { ok: true, id: wid, name, via: c.target.label + "." + c.method.name };
                } catch (e) {
                  return { ok: false, err: e.message, id: wid, name };
                }
              },
              getSkillCategories() {
                return [
                  { name: "Attack", ids: [1, 2, 3, 4, 5, 6, 7, 8, 21, 22, 23, 24, 25, 26, 27, 28, 41, 42, 43, 44, 45, 46, 47, 48] },
                  { name: "Buff", ids: [61, 62, 63, 64, 65, 66, 67, 68, 81, 82, 83, 84, 85, 86, 87, 88] },
                  { name: "Curse", ids: [101, 102, 103, 104, 105, 106, 107, 108] },
                  { name: "Shield", ids: [101, 102, 103, 104, 105, 106, 107, 108, 109] },
                  { name: "Magic", ids: [121, 122, 123, 124, 125, 126, 127, 128, 141, 142, 143, 144, 145, 146, 147, 148, 181, 182, 183, 184, 185, 186, 187, 188] },
                  { name: "Passive", ids: [200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211] }
                ];
              },
              // Give a skill to a fighter.
              //
              // The old version called RPC_GiveSkillToPlayer, which is
              // (NetworkId target, byte skillType, int level, RpcInfo info) -- four
              // parameters -- with only two arguments, and it also passed a skill id
              // above 255 as a byte. Both are wrong, and it is an RPC meant to be
              // driven by the host's network layer, not something a client should
              // poke directly.
              //
              // The game's own path is SkillManager.GiveSkillToFighter
              // (SkillType, Fighter, int) -- dump.cs TypeDefIndex 2033. SkillManager
              // is a MonoBehaviour with a public *static* instance, so it is reached
              // off the class, not off GM.
              giveSkill(id, level, targetFighter) {
                if (!initRefs()) return { ok: false };
                const sid = parseInt(id, 10);
                if (isNaN(sid)) return { ok: false, err: "bad skill id: " + id };
                const name = GameEnums.SkillType.nameOf(sid);
                if (name.charAt(0) === "?") return { ok: false, err: "no such SkillType: " + sid };
                const lv = Math.max(1, Math.min(10, parseInt(level, 10) || 5));
                const who = targetFighter || fighter;
                try {
                  if (!who || who.isNull()) return { ok: false, err: "no target fighter" };
                  const SM = GA.image.class("SkillManager");
                  if (!SM) return { ok: false, err: "no SkillManager class" };
                  const inst = SM.field("instance").value;
                  if (!inst || inst.isNull()) return { ok: false, err: "SkillManager.instance is null" };
                  inst.method("GiveSkillToFighter", 3).invoke(sid, who, lv);
                  return { ok: true, id: sid, name, level: lv };
                } catch (e) {
                  return { ok: false, err: e.message, id: sid, name };
                }
              },
              // Every skill the game knows about, by name, straight from the
              // generated enum table. Drives the skill picker so nothing is ever
              // shown as a bare integer.
              allSkillNames() {
                return GameEnums.SkillType.rows.map(function(r) {
                  return { id: r[0], name: r[1] };
                }).filter(function(r) {
                  return r.id !== 0;
                });
              },
              allWeaponNames() {
                return GameEnums.WeaponType.rows.map(function(r) {
                  return { id: r[0], name: r[1] };
                });
              },
              // Local player's skills, by name, with real levels.
              mySkills() {
                try {
                  if (!fighter || fighter.isNull()) return { ok: false, err: "no fighter" };
                  const sk = fighterSkills(fighter);
                  return {
                    ok: true,
                    count: sk.length,
                    skills: sk,
                    lines: skillsByName(fighter)
                  };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // Every fighter in the lobby with their skills BY NAME. This is what
              // the players panel was missing -- it used to show levels from the
              // wrong offset, so the numbers were meaningless.
              everyoneSkills() {
                try {
                  const fs = liveFighters();
                  const out = [];
                  for (let i = 0; i < fs.length; i++) {
                    out.push({
                      idx: i,
                      label: fighterLabel(fs[i], i),
                      skills: fighterSkillsBrief(fs[i]),
                      names: skillsByName(fs[i])
                    });
                  }
                  MLIVE.fighterCount = fs.length;
                  return { ok: true, count: out.length, players: out };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              getRpcNames() {
                return ["RPC_ReadyEncounter", "RPC_ActivateEncounter", "RPC_CompleteEncounter", "RPC_StartLevel", "RPC_SpawnEncounterWave", "RPC_GiveSkillToPlayer", "RPC_ShowWeaponChoice", "RPC_WinRun", "RPC_KickVote", "RPC_KickVoteResult", "RPC_InitNetworkPlayerFighter", "RPC_SetRevives", "RPC_SetBossEncounterIndexes", "RPC_HealPlayer"];
              },
              scanAllClasses(pattern) {
                const pat = (pattern || "").toLowerCase();
                const out = [];
                try {
                  for (const asm of Il2Cpp.domain.assemblies) {
                    try {
                      for (const cls of asm.image.classes) {
                        if (!pat || cls.name.toLowerCase().includes(pat)) {
                          out.push({ assembly: asm.name, name: cls.name, fields: cls.fields.length, methods: cls.methods.length });
                          if (out.length > 500) return out;
                        }
                      }
                    } catch (e) {
                    }
                  }
                } catch (e) {
                }
                return out;
              },
              scanClassFieldsAny(asm, cls) {
                const out = [];
                try {
                  for (const a of Il2Cpp.domain.assemblies) {
                    if (!a.name.includes(asm)) continue;
                    try {
                      const c = a.image.tryClass(cls);
                      if (!c) continue;
                      for (const f of c.fields) {
                        if (!f.isStatic) out.push({ name: f.name, type: f.type.name, offset: f.offset });
                      }
                    } catch (e) {
                    }
                  }
                } catch (e) {
                }
                return out;
              },
              scanAssemblies() {
                const r = [];
                for (const asm of Il2Cpp.domain.assemblies) r.push(asm.name);
                return r;
              },
              // --- newly added helpers, used by the Movement / Random / Diagnostics
              // pages. Kept next to fireRpc because most of them are thin wrappers
              // over an RPC so there is exactly one place that knows how to build
              // the argument list.
              // Fires an RPC with explicit arguments. `overrides` is matched against
              // the RPC's schema by name, so callers do not have to know the arity.
              fireNamed(name, overrides) {
                return rpc.exports.fireRpc(name, overrides || {}, true);
              },
              // RPC_WinRun(Int32, RpcInfo) -- ends the run where you are.
              winRun() {
                return rpc.exports.fireNamed("RPC_WinRun", {});
              },
              // RPC_StartLevel(Int32, RpcInfo) -- jump straight to a level index.
              startLevel(idx) {
                const n = parseInt(idx, 10);
                if (isNaN(n)) return { ok: false, err: "bad level index" };
                return rpc.exports.fireNamed("RPC_StartLevel", { levelIndex: n });
              },
              nextLevel() {
                let cur = 0;
                try {
                  cur = rpc.exports.getCurrentBuildIndex();
                } catch (e) {
                }
                if (cur === null || cur === void 0) cur = 0;
                return rpc.exports.startLevel((cur | 0) + 1);
              },
              // RPC_CompleteEncounter(Int32 x6, RpcInfo). The six ints are the
              // encounter bookkeeping the server uses; replaying the captured values
              // is safer than inventing them, so this goes through fireRpc's spoof
              // path.
              completeEncounter() {
                return rpc.exports.fireNamed("RPC_CompleteEncounter", {});
              },
              launchVertical(metres) {
                if (!initRefs()) return { ok: false, err: "refs" };
                try {
                  const tr = UnityIcall.getTransform()(fighter.handle, ptr(0));
                  if (!tr || tr.isNull()) return { ok: false, err: "no fighter transform" };
                  const p = UnityIcall.worldPosition(tr);
                  const up = Number(metres) || 20;
                  UnityIcall.setWorldPos(tr, p.x, p.y + up, p.z);
                  return { ok: true, up, from: [p.x, p.y, p.z] };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              teleportRandom() {
                if (!initRefs()) return { ok: false, err: "refs" };
                try {
                  const tr = UnityIcall.getTransform()(fighter.handle, ptr(0));
                  if (!tr || tr.isNull()) return { ok: false, err: "no fighter transform" };
                  const p = UnityIcall.worldPosition(tr);
                  const a = Math.random() * Math.PI * 2;
                  const r = 15 + Math.random() * 35;
                  UnityIcall.setWorldPos(tr, p.x + Math.cos(a) * r, p.y + 3 + Math.random() * 6, p.z + Math.sin(a) * r);
                  return { ok: true, metres: Math.round(r) };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              setNameColour(r, g, b) {
                if (!initRefs()) return { ok: false, err: "refs" };
                try {
                  const m = fighter.class.methods.find((x) => x.name === "SetBodyColor" || x.name === "SetColor" || x.name === "SetTint");
                  if (m) {
                    const rgb = [Number(r), Number(g), Number(b)];
                    if (m.parameterCount === 1) {
                      const Col = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.Color");
                      const cv = new Il2Cpp.ValueType(Memory.alloc(16), Col.type);
                      cv.field("r").value = rgb[0];
                      cv.field("g").value = rgb[1];
                      cv.field("b").value = rgb[2];
                      cv.field("a").value = 1;
                      m.invoke(cv);
                    } else {
                      m.invoke.apply(m, rgb.slice(0, Math.max(1, m.parameterCount)));
                    }
                    return { ok: true, via: m.name };
                  }
                  const t = fighter.field("currentBodyMat").value;
                  if (t && !t.isNull()) {
                    const p = t.method("SetColor").invoke(Number(r), Number(g), Number(b));
                    return { ok: true, via: "ArmorTintObject.SetColor" };
                  }
                  return { ok: false, err: "no colour entry point on Fighter" };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // Samples the stick axes the flight code reads and stores them, so the
              // Movement page can show whether they are live. If these stay at 0 the
              // flight branch never executes and that is the bug.
              debugStickOnce() {
                try {
                  FLIGHTDBG.fwd = readAxisC(laOff, "y");
                  FLIGHTDBG.str = readAxisC(raOff, "x");
                  FLIGHTDBG.vert = readAxisC(raOff, "y");
                  FLIGHTDBG.ticks++;
                  return {
                    ok: true,
                    fwd: FLIGHTDBG.fwd,
                    str: FLIGHTDBG.str,
                    vert: FLIGHTDBG.vert,
                    leftY: laOff,
                    rightX: raOff,
                    rightY: raOff
                  };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // Counts our own scene objects. Uses the Canvas-filtered scan rather
              // than walking all 30k+ GameObjects -- see the perf notes in
              // GADGET_APK_FINDINGS.md.
              countMenuObjects() {
                try {
                  const c = Il2Cpp.domain.assembly("UnityEngine.UIModule").image.class("UnityEngine.Canvas");
                  const t = UnityIcall.typeObjectFor(c.handle);
                  const arr = UnityIcall.findObjectsByType(t, 1);
                  const n = UnityIcall.arrayLength(arr);
                  let mine = 0;
                  for (let i = 0; i < n; i++) {
                    const o = UnityIcall.arrayAt(arr, i);
                    if (o.isNull()) continue;
                    const nm = UnityIcall.readName(o);
                    if (nm && nm.indexOf("IS") === 0) mine++;
                  }
                  MLIVE.objCount = mine;
                  return { ok: true, canvases: n, isObjects: mine };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              cachedVersion() {
                try {
                  const f = new File("/sdcard/Android/data/com.emcneill.ironstrike/files/.is_version", "r");
                  const v2 = f.readUtf8String();
                  f.close();
                  MLIVE.cachedVersion = (v2 || "").trim();
                  return { ok: true, version: MLIVE.cachedVersion };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              setMenuTitle(text) {
                return applyMenuTitle(text);
              },
              promptMenuTitle() {
                return promptForTitle();
              },
              getMenuTitle() {
                return { ok: true, title: CFG.menuTitle, applied: lastTitleApplied };
              },
              playSound(index) {
                return playSound(index);
              },
              soundDiag() {
                const out = { sfx: !!findSFX(), fields: [], clips: [], errors: [] };
                try {
                  const SFxM = GA.image.class("SoundFXManager");
                  out.fields = SFxM.fields.map((f) => f.name + ":" + f.type.name);
                  out.methods = SFxM.methods.map((m) => m.name).filter((n) => /play|sound|sfx/i.test(n));
                } catch (e) {
                  out.errors.push("cls:" + e.message);
                }
                try {
                  const c = rpc.exports.getSoundClips() || [];
                  out.clips = c.slice(0, 40);
                  out.clipCount = c.length;
                } catch (e) {
                  out.errors.push("clips:" + e.message);
                }
                try {
                  const inst = GA.image.class("SoundFXManager").field("<Instance>k__BackingField").value;
                  const pool = inst.field("pool").value;
                  out.poolNull = !pool || pool.isNull();
                  if (!out.poolNull) {
                    const ph = pool.handle;
                    const pItems = ph.add(16).readPointer();
                    const pSize = ph.add(24).readS32();
                    out.poolSize = pSize;
                    const SRC = GA.image.class("SFXSource");
                    out.sfxSourceFields = SRC ? SRC.fields.map((f) => f.name + ":" + f.type.name) : [];
                    out.poolClips = [];
                    for (let i = 0; i < pSize && i < 40; i++) {
                      const s = pItems.add(32 + i * 8).readPointer();
                      if (s.isNull()) continue;
                      let nm = "?";
                      try {
                        nm = UnityIcall.readName(s);
                      } catch (e) {
                      }
                      let clip = "null";
                      try {
                        const cf = SRC.field("clip");
                        if (cf) {
                          const cp = s.add(cf.offset).readPointer();
                          if (!cp.isNull()) clip = UnityIcall.readName(cp);
                        }
                      } catch (e) {
                        clip = "err";
                      }
                      out.poolClips.push(nm + " -> " + clip);
                    }
                  }
                } catch (e) {
                  out.errors.push("pool:" + e.message);
                }
                try {
                  const Core = Il2Cpp.domain.assembly("UnityEngine.CoreModule");
                  const AS = Core.image.class("UnityEngine.AudioSource");
                  const t = UnityIcall.typeObjectFor(AS.handle);
                  const arr = UnityIcall.findObjectsByType(t, 1);
                  out.audioSources = UnityIcall.arrayLength(arr);
                  out.hasPlayOneShot = !!AS.method("PlayOneShot", 2);
                  out.hasPlay = !!AS.method("Play", 0);
                } catch (e) {
                  out.errors.push("as:" + e.message);
                }
                return out;
              },
              getSoundClips() {
                try {
                  return allAudioClips().map((c) => c.group + "/" + c.name);
                } catch (e) {
                  return [];
                }
              },
              getSoundClipsOld() {
                try {
                  const ASClass = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.AudioSource");
                  const ResourceC = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.Resources");
                  if (!ResourceC) return [];
                  const findMethod = ResourceC.methods.find((m) => m.name === "FindObjectsOfTypeAll");
                  if (!findMethod) return [];
                  const arr = findMethod.invoke(ASClass.type);
                  if (!arr || arr.isNull()) return [];
                  const clips = [];
                  for (let i = 0; i < Math.min(arr.length, 50); i++) {
                    try {
                      const src = arr.get(i);
                      const clip = src.field("m Clip").value;
                      if (clip && !clip.isNull()) {
                        clips.push({ name: clip.field("m_Name").value.toString(), index: i });
                      }
                    } catch (e) {
                    }
                  }
                  return clips;
                } catch (e) {
                  return [];
                }
              },
              startSfxSpam(ms) {
                return JSON.stringify(startSfxSpam(ms));
              },
              stopSfxSpam() {
                return JSON.stringify(stopSfxSpam());
              },
              sfxSpamState() {
                return JSON.stringify(sfxSpamState());
              },
              startAxisWatch() {
                if (!initRefs()) return { err: "refs" };
                return { watching: startAxisWatch() };
              },
              axisWatchResult() {
                return axisWatchResult();
              },
              inputLive() {
                const h = handWorldPos();
                return JSON.stringify({
                  rTrig: readBtn(rTrigOff),
                  lTrig: readBtn(lTrigOff),
                  rGrip: readBtn(rGripOff),
                  lGrip: readBtn(lGripOff),
                  rDown: readDown(rTrigOff),
                  lDown: readDown(lTrigOff),
                  a: readBtn(aOff),
                  b: readBtn(bOff),
                  y: readBtn(yOff),
                  rTrigOff,
                  lTrigOff,
                  rGripOff,
                  lGripOff,
                  rHandOff,
                  lHandOff,
                  rHand: handPos(rHandOff),
                  lHand: handPos(lHandOff),
                  cachedR: wristHandR ? wristHandR.toString() : null,
                  cachedL: wristHandL ? wristHandL.toString() : null,
                  hand: h,
                  ui: { left: WristUI.state, right: WristRight ? WristRight.state : null }
                });
              },
              inputState() {
                return {
                  frame,
                  leftX: readAxisC(laOff, "x"),
                  leftY: readAxisC(laOff, "y"),
                  rightX: readAxisC(raOff, "x"),
                  rightY: readAxisC(raOff, "y"),
                  yBtn: readBtn(yOff),
                  aBtn: readBtn(aOff),
                  bBtn: readBtn(bOff),
                  laOff,
                  raOff,
                  flightOn: CFG.flightEnabled,
                  moves: flightMoves,
                  hookErr: hookLastErr,
                  fighter: !!(fighter && !fighter.isNull()),
                  lpfd: !!(lpfd && !lpfd.isNull())
                };
              },
              uiState() {
                return JSON.stringify({
                  mode: uiMode,
                  menuVisible: mVis,
                  curMenu: uiCurM,
                  built: uiBuilt,
                  buttons: WristUI.state.count,
                  hovered: WristUI.state.hovered,
                  clicks: WristUI.state.clicks,
                  visible: WristUI.state.visible,
                  err: WristUI.state.err,
                  // the two panels plus the game's own text panel, so an overlap
                  // is visible from the server instead of only in the headset
                  right: {
                    wanted: rightPanelWanted,
                    built: rightBuilt,
                    visible: WristRight ? WristRight.isVisible() : false,
                    count: WristRight ? WristRight.state.count : 0,
                    hovered: WristRight ? WristRight.state.hovered : -1,
                    clicks: WristRight ? WristRight.state.clicks : 0,
                    sel: rightSel,
                    err: WristRight ? WristRight.state.err : "not created"
                  },
                  textPanel: {
                    active: wristIcall.active,
                    scaler: wristIcall.scaler,
                    // true only when it is supposed to be rendering; the game
                    // re-activates it on its own so this is the expected value
                    expected: mVis && uiMode === 0
                  },
                  hand: handWorldPos()
                });
              },
              rightState() {
                try {
                  ensureRightPanel();
                } catch (e) {
                }
                return JSON.stringify({
                  wanted: rightPanelWanted,
                  built: rightBuilt,
                  visible: WristRight ? WristRight.isVisible() : false,
                  count: WristRight ? WristRight.state.count : 0,
                  hovered: WristRight ? WristRight.state.hovered : -1,
                  sel: rightSel,
                  skills: rightSk || [],
                  page: rightPage,
                  rows: rightRows.map(function(r) {
                    return r.label;
                  }),
                  players: liveFighters().map(function(f, i) {
                    let hp = null;
                    try {
                      hp = Math.round(Number(f.handle.add(f.class.field("CurrentHealth").offset).readFloat()));
                    } catch (e) {
                    }
                    return { index: i, name: fighterLabel(f, i), weapon: fighterWeapon(f), hp, local: i === 0 };
                  }),
                  err: WristRight ? WristRight.state.err : "not created"
                });
              },
              setNameColor(r, g, b) {
                const cr = Number(r) || 0, cg = Number(g) || 0, cb = Number(b) || 0;
                queueJob(function() {
                  MPR.tinted = applyNameColor(cr, cg, cb, false);
                  MPR.at = Date.now();
                });
                return JSON.stringify({ ok: true, queued: true, color: MNCOLORS[MNcolor].n, tinted: MPR.tinted });
              },
              cycleNameColor() {
                MNcolor = (MNcolor + 1) % MNCOLORS.length;
                const c = MNCOLORS[MNcolor].c;
                MPR.color = MNCOLORS[MNcolor].n;
                queueJob(function() {
                  MPR.tinted = applyNameColor(c[0], c[1], c[2], false);
                  MPR.at = Date.now();
                });
                return JSON.stringify({ ok: true, queued: true, color: MNCOLORS[MNcolor].n, tinted: MPR.tinted });
              },
              rescanNameplates() {
                queueJob(function() {
                  nameplateTargets();
                  MPR.at = Date.now();
                });
                return JSON.stringify({ ok: true, queued: true });
              },
              writeName(name) {
                const s = String(name || "");
                savedName = s;
                queueJob(function() {
                  MPR.wrote = writeNameToPlates(s);
                  MPR.at = Date.now();
                });
                return JSON.stringify({ ok: true, queued: true, name: s, wrote: MPR.wrote });
              },
              sweepMenus() {
                queueJob(function() {
                  sweepOldMenus();
                });
                return JSON.stringify({ ok: true, queued: true, swept: MPN.swept });
              },
              nameColorList() {
                return JSON.stringify({ index: MNcolor, current: MNCOLORS[MNcolor], all: MNCOLORS.map((c) => c.n) });
              },
              scanNameplates() {
                const t = MPR.plates || [];
                const hist = {};
                for (const x of t) hist[x.name] = (hist[x.name] || 0) + 1;
                return JSON.stringify({
                  count: t.length,
                  diag: MPN,
                  byName: hist,
                  items: t.slice(0, 40).map((x) => {
                    let txt = "";
                    try {
                      const TMP = Il2Cpp.domain.assembly("Unity.TextMeshPro");
                      const g = new NativeFunction(TMP.image.class("TMPro.TMP_Text").method("get_text", 0).virtualAddress, "pointer", ["pointer"]);
                      const sp = g(x.cmp);
                      if (sp && !sp.isNull()) txt = sp.add(20).readUtf16String(sp.add(16).readS32());
                    } catch (e) {
                    }
                    return { nameplate: x.name, text: txt || x.text, mine: !!x.mine, named: !!x.named };
                  })
                });
              },
              setMenuVisible(v2) {
                const want = !!v2;
                if (want === !!mVis) return JSON.stringify({ visible: mVis, already: true });
                const yH = readBtn(yOff);
                if (yH) yW = true;
                mVis = want;
                mVisApplied = null;
                return JSON.stringify({ visible: mVis, pending: true });
              },
              // Force an update check right now, ignoring the 15 minute interval.
              // This is the "check for updates" button: while iterating on the menu
              // the next build is published to the dist repo and this pulls it in
              // without waiting and without restarting the game.
              checkForUpdates() {
                const inj = typeof globalThis !== "undefined" ? globalThis.INJECTOR : null;
                if (inj && typeof inj.check === "function") {
                  try {
                    return JSON.stringify({ ok: true, owner: "injector", result: inj.check() });
                  } catch (x) {
                    return JSON.stringify({ ok: false, err: x.message });
                  }
                }
                const su = typeof globalThis !== "undefined" ? globalThis.SU : null;
                if (!su || typeof su.check !== "function")
                  return JSON.stringify({ ok: false, err: "no updater available (listen-mode fallback only)" });
                su.lastTry = 0;
                su.busy = false;
                try {
                  su.check();
                } catch (x) {
                  return JSON.stringify({ ok: false, err: x.message });
                }
                return JSON.stringify({ ok: true, owner: "menu-fallback", state: su.state, logs: su.logs || [] });
              },
              updateStatus() {
                const inj = typeof globalThis !== "undefined" ? globalThis.INJECTOR : null;
                if (inj)
                  return JSON.stringify({ owner: "injector", state: inj.state, logs: inj.logs || [] });
                const su = typeof globalThis !== "undefined" ? globalThis.SU : null;
                if (!su) return JSON.stringify({ err: "no updater" });
                return JSON.stringify({
                  owner: "menu-fallback",
                  state: su.state,
                  lastTry: su.lastTry,
                  busy: su.busy,
                  logs: su.logs || []
                });
              },
              setPointerDot(on) {
                const v2 = !!on;
                WristUI.setDot(v2);
                if (WristRight && WristRight.setDot) WristRight.setDot(v2);
                return JSON.stringify({ dot: v2 });
              },
              setRightPanel(on) {
                rightPanelWanted = !!on;
                mVisApplied = null;
                return JSON.stringify({ wanted: rightPanelWanted });
              },
              selectRightPlayer(i) {
                const n = liveFighters().length;
                if (!n) return JSON.stringify({ ok: false, err: "no players" });
                rightSel = Math.max(0, Math.min(n - 1, parseInt(i, 10) || 0));
                rightPage = 0;
                rightBuildPending = true;
                return JSON.stringify({ ok: true, sel: rightSel });
              },
              setUiMode(m) {
                return JSON.stringify({ mode: setUiMode(m) });
              },
              uiTick() {
                if (WristUI && wristHandR) {
                  WristUI.tick({
                    hand: wristHandR,
                    trig: !serverTrigEdge,
                    grab: false,
                    frame
                  });
                  if (serverTrigEdge) serverTrigEdge = false;
                }
                return JSON.stringify({ hovered: WristUI.state.hovered, clicks: WristUI.state.clicks });
              },
              uiClick(row) {
                const r = Math.max(0, Math.min(WristUI.state.count - 1, parseInt(row, 10) || 0));
                const c = serverTrigEdge;
                serverTrigEdge = true;
                serverTrigEdge = false;
                try {
                  if (c !== void 0) {
                  }
                } catch (e) {
                }
                WristUI.clickRow(r);
                return JSON.stringify({ clicked: r, clicks: WristUI.state.clicks });
              },
              rightClick(row) {
                if (!WristRight) return JSON.stringify({ err: "no panel" });
                const r = Math.max(0, Math.min(WristRight.state.count - 1, parseInt(row, 10) || 0));
                WristRight.clickRow(r);
                return JSON.stringify({ clicked: r, clicks: WristRight.state.clicks, page: rightPage });
              },
              toggleMenu() {
                mVis = !mVis;
                if (mVis) {
                  curM = 0;
                  selI = 0;
                  render();
                } else updateWrist("Menu closed.");
              },
              toggleFlight() {
                CFG.flightEnabled = !CFG.flightEnabled;
                flightKeeperOn = CFG.flightEnabled;
              },
              setConfig(k, v2) {
                if (k in CFG) {
                  CFG[k] = v2;
                  console.log("[IS] " + k + "=" + v2);
                }
              },
              getConfig() {
                return JSON.stringify(CFG);
              },
              // ============================================================
              //  NEW FEATURES (ported from C# MelonLoader mod)
              // ============================================================
              // --- Full Currency Control ---
              getFullCurrency() {
                if (!initRefs()) return null;
                try {
                  const sv = GA.image.class("SavedValues");
                  const inst = sv.field("instance").value;
                  if (!inst || inst.isNull()) return null;
                  const readSV = (name) => {
                    try {
                      return inst.field(name).value.field("value").value;
                    } catch (e) {
                      return null;
                    }
                  };
                  return {
                    gems: readSV("Gems"),
                    animus: readSV("Animus"),
                    essence: readSV("Essence"),
                    manaShards: readSV("ManaShards"),
                    geodes: readSV("Geodes")
                  };
                } catch (e) {
                  return null;
                }
              },
              setFullCurrency(type, amount) {
                if (!initRefs()) return { ok: false, err: "refs" };
                const field = resolveCurrencyField(type);
                const inst = savedValuesInstance();
                if (!inst) return { ok: false, err: "no SavedValues.instance" };
                const r = writeSavedNumber(inst, field, amount);
                if (r && r.ok === false) return { ok: false, err: r.err || "write failed" };
                return { ok: true, field, value: r && r.n !== void 0 ? r.n : amount };
              },
              addAllCurrency(amount) {
                if (!initRefs()) return { ok: false };
                try {
                  const sv = GA.image.class("SavedValues");
                  const inst = sv.field("instance").value;
                  if (!inst || inst.isNull()) return { ok: false };
                  const done = [];
                  const failed = [];
                  for (const k of CURRENCY_FIELDS) {
                    try {
                      const cur = readSavedNumber(inst, k);
                      const base = cur && typeof cur.n === "number" ? cur.n : 0;
                      const r = writeSavedNumber(inst, k, base + Number(amount));
                      if (r && r.ok === false) failed.push(k);
                      else done.push(k);
                    } catch (e) {
                      failed.push(k);
                    }
                  }
                  return { ok: failed.length === 0, done, failed };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // --- Account Settings ---
              getAccountSettings() {
                if (!initRefs()) return null;
                try {
                  const sv = GA.image.class("SavedValues");
                  const inst = sv.field("instance").value;
                  if (!inst || inst.isNull()) return null;
                  const readSV = (n) => {
                    try {
                      return inst.field(n).value.field("value").value;
                    } catch (e) {
                      return null;
                    }
                  };
                  return {
                    baseHealth: readSV("BaseHealth"),
                    revives: readSV("Revives"),
                    skillRerolls: readSV("SkillUpgradeRerolls"),
                    freeSkillCount: readSV("FreeSkillCount"),
                    enhancedSkillChance: readSV("EnhancedSkillChance"),
                    guaranteedEnhanced: readSV("GuaranteedEnhanced"),
                    fourSkillOptions: readSV("FourSkillOptions"),
                    doubleHealing: readSV("DoubleHealing"),
                    unlimited: readSV("Unlimited"),
                    growingDamageBonus: readSV("GrowingDamageBonus"),
                    isBanned: readSV("IsBanned"),
                    furthestLevel: readSV("FurthestLevelReached")
                  };
                } catch (e) {
                  return null;
                }
              },
              setAccountSetting(type, value) {
                if (!initRefs()) return { ok: false };
                try {
                  const sv = GA.image.class("SavedValues");
                  const inst = sv.field("instance").value;
                  if (!inst || inst.isNull()) return { ok: false };
                  const wrapper = inst.field(type).value;
                  wrapper.field("value").value = value;
                  return { ok: true };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // --- Cheat Flags ---
              // These are plain bool FIELDS on the GM singleton, not properties.
              // There is no get_CheatHighDamage / set_CheatHighDamage in this build,
              // so the property lookup always came back empty and every toggle in
              // the menu silently did nothing.
              getCheatFlags() {
                if (!initRefs()) return {};
                const cheats = MCHEAT_NAMES.concat(["banbu"]);
                const r = {};
                for (const c of cheats) {
                  const v2 = gmCheatRead(c);
                  if (v2 === null) {
                    try {
                      const g2 = GA.image.class("GM").methods.find((m) => m.name === "get_" + c);
                      r[c] = g2 ? !!g2.invoke(null) : null;
                    } catch (e) {
                      r[c] = null;
                    }
                  } else r[c] = v2;
                }
                return r;
              },
              themeGet() {
                try {
                  return JSON.stringify(WristTheme.dump());
                } catch (e) {
                  return JSON.stringify({ err: e.message });
                }
              },
              themeApply(spec) {
                const q = spec || {};
                queueJob(function() {
                  try {
                    if (q.reset) WristTheme.reset();
                    if (q.preset !== void 0 && q.preset !== null) applyThemePreset(q.preset);
                    if (q.colors) {
                      for (const k in q.colors) WristTheme.apply("color", k, q.colors[k]);
                    }
                    if (q.opacity !== void 0 && q.opacity !== null) WristTheme.apply("opacity", null, q.opacity);
                    let structural = false;
                    if (q.metrics) {
                      for (const m in q.metrics) {
                        WristTheme.apply("metric", m, q.metrics[m]);
                        structural = true;
                      }
                    }
                    WristTheme.repaint();
                    if ((structural || q.reset) && !tryRelayout()) uiBuildPending = true;
                  } catch (e) {
                    MPN.err = "themeApply:" + e.message;
                  }
                });
                return JSON.stringify({ ok: true, queued: true });
              },
              // Enumerate every FighterIKRig in the scene. `isVisuals` (@25) is the
              // discriminator: the local player is driven by VR tracking, and a
              // separate "visuals" rig is what gets replicated to other clients.
              // That second one is the invisibility target.
              rigScan() {
                if (!initRefs()) return { err: "refs" };
                const out = { rigs: [], err: "" };
                try {
                  const c = Il2Cpp.domain.assembly("GameAssembly").image.tryClass("FighterIKRig");
                  if (!c) return { err: "no FighterIKRig class" };
                  const t = UnityIcall.typeObjectFor(c.handle);
                  const arr = UnityIcall.findObjectsByType(t, 1);
                  const n = UnityIcall.arrayLength(arr);
                  out.scanned = n;
                  const PROBE = [
                    "isVisuals",
                    "shadowed",
                    "shoulderscale",
                    "shoulderHeightOffset",
                    "breathingDepth",
                    "headBackDist",
                    "torsoPitchScalar"
                  ];
                  for (let i = 0; i < n; i++) {
                    const raw = UnityIcall.arrayAt(arr, i);
                    if (!raw || raw.isNull()) continue;
                    const o = new Il2Cpp.Object(raw);
                    const rec = { i, vals: {}, errs: [], tf: {} };
                    for (let k = 0; k < PROBE.length; k++) {
                      try {
                        rec.vals[PROBE[k]] = o.field(PROBE[k]).value;
                      } catch (e) {
                        rec.errs.push(PROBE[k] + ":" + e.message);
                      }
                    }
                    const T = [
                      "Head",
                      "UpperBody",
                      "LowerBody",
                      "BodyCenterNode",
                      "FeetNode",
                      "RightHand",
                      "LeftHand"
                    ];
                    for (let k = 0; k < T.length; k++) {
                      try {
                        const tr = o.field(T[k]).value;
                        if (!tr || tr.isNull()) {
                          rec.tf[T[k]] = null;
                          continue;
                        }
                        const p = tr.method("get_position").invoke();
                        rec.tf[T[k]] = {
                          x: +p.field("x").value.toFixed(2),
                          y: +p.field("y").value.toFixed(2),
                          z: +p.field("z").value.toFixed(2)
                        };
                      } catch (e) {
                        rec.tf[T[k]] = "err:" + e.message;
                      }
                    }
                    try {
                      rec.isLocalFighter = o.field("fighter").value.equals(fighter);
                    } catch (e) {
                      rec.isLocalFighter = "?";
                    }
                    out.rigs.push(rec);
                  }
                } catch (e) {
                  out.err = e.message;
                }
                return out;
              },
              setLocalRigPreset(name) {
                if (!initRefs()) return { ok: false, err: "player refs unavailable" };
                const presets = { spas: 1.35, long: 1.75, reallylong: 2.5 };
                const multiplier = presets[String(name || "").toLowerCase()];
                if (!multiplier) return { ok: false, err: "unknown rig preset" };
                try {
                  const cls = Il2Cpp.domain.assembly("GameAssembly").image.tryClass("FighterIKRig");
                  if (!cls) return { ok: false, err: "FighterIKRig class not found" };
                  const arr = UnityIcall.findObjectsByType(UnityIcall.typeObjectFor(cls.handle), 1);
                  let localRig = null;
                  for (let i = 0; i < UnityIcall.arrayLength(arr); i++) try {
                    const raw = UnityIcall.arrayAt(arr, i);
                    if (!raw || raw.isNull()) continue;
                    const candidate = new Il2Cpp.Object(raw);
                    const owner = candidate.field("fighter").value;
                    if (owner && !owner.isNull() && owner.equals(fighter)) { localRig = candidate; break; }
                  } catch (e) { }
                  if (!localRig) return { ok: false, err: "local FighterIKRig not found; try after the rig loads" };
                  const field = localRig.field("shoulderscale"), current = Number(field.value);
                  if (!Number.isFinite(current) || current <= 0) return { ok: false, err: "invalid shoulderscale value" };
                  const key = String(localRig.handle);
                  if (LOCAL_RIG_PRESET.rigKey !== key || !Number.isFinite(LOCAL_RIG_PRESET.originalShoulderScale)) {
                    LOCAL_RIG_PRESET.rig = localRig;
                    LOCAL_RIG_PRESET.rigKey = key;
                    LOCAL_RIG_PRESET.originalShoulderScale = current;
                  }
                  const target = LOCAL_RIG_PRESET.originalShoulderScale * multiplier;
                  field.value = target;
                  const readback = Number(localRig.field("shoulderscale").value);
                  if (!Number.isFinite(readback) || Math.abs(readback - target) > Math.max(0.001, Math.abs(target) * 0.001)) return { ok: false, err: "shoulderscale write did not read back" };
                  return { ok: true, preset: name, baseline: LOCAL_RIG_PRESET.originalShoulderScale, value: readback, localOnly: true };
                } catch (e) { return { ok: false, err: e.message }; }
              },
              resetLocalRigPreset() {
                const rig = LOCAL_RIG_PRESET.rig, original = LOCAL_RIG_PRESET.originalShoulderScale;
                if (!rig || !Number.isFinite(original)) return { ok: false, err: "no saved rig baseline" };
                try {
                  if (rig.isNull()) return { ok: false, err: "saved rig is no longer valid; reload rig and reapply preset first" };
                  rig.field("shoulderscale").value = original;
                  const readback = Number(rig.field("shoulderscale").value);
                  if (!Number.isFinite(readback) || Math.abs(readback - original) > Math.max(0.001, Math.abs(original) * 0.001)) return { ok: false, err: "restore did not read back" };
                  LOCAL_RIG_PRESET.rig = null; LOCAL_RIG_PRESET.rigKey = ""; LOCAL_RIG_PRESET.originalShoulderScale = null;
                  return { ok: true, value: readback, localOnly: true };
                } catch (e) { return { ok: false, err: e.message }; }
              },
              // ---- generic verified field access -----------------------------
              // 89 of the 111 field names in the cz analysis map were confirmed to
              // exist on the live game. This writes any of them BY OWNING CLASS and
              // then READS THE VALUE BACK, so a write that silently does nothing
              // reports ok:false instead of looking like it worked -- which is
              // exactly how the gravity setter failed unnoticed for a whole session.
              gameFieldRead(owner, field) {
                return gameFieldRead(owner, field);
              },
              gameFieldWrite(owner, field, value) {
                return gameFieldWrite(owner, field, value);
              },
              gameFieldProbe(owner, field) {
                return gameFieldRead(owner, field);
              },
              setCheatFlag(name, value) {
                if (!initRefs()) return { ok: false, err: "refs" };
                const on = !!value;
                const field = { BanBu: "banbu", banBu: "banbu", Ban: "banbu" }[name] || name;
                const w = gmCheatWrite(field, on);
                if (w.ok) return w;
                try {
                  const setter = GA.image.class("GM").methods.find((m) => m.name === "set_" + field);
                  if (setter) {
                    setter.invoke(null, on);
                    return { ok: true, via: "setter", field, value: on };
                  }
                } catch (e) {
                  return { ok: false, err: e.message };
                }
                return w;
              },
              // --- Bot Spawning ---
              spawnBot(type) {
                if (!initRefs()) return { ok: false, err: "refs" };
                try {
                  const NGM = GA.image.class("NetworkGameMaster");
                  const ngm = gm.field("NetGameMaster").value;
                  if (!ngm || ngm.isNull()) return { ok: false, err: "no-ngm" };
                  const botFields = ["botMedSwordEasy", "botMedSwordHard", "botPolearmEasy", "botGreatswordHard"];
                  const idx = Math.max(0, Math.min(type || 0, 3));
                  const bf = gm.class.fields.find((f) => f.name === botFields[idx]);
                  if (!bf) return { ok: false, err: "no-bot-field" };
                  const prefab = gm.field(bf.name).value;
                  if (!prefab || prefab.isNull()) return { ok: false, err: "no-prefab" };
                  const pos = getPos();
                  if (!pos) return { ok: false, err: "no-pos" };
                  const tp2 = v3(pos.field("x").value + 1.5, pos.field("y").value, pos.field("z").value + 1.5);
                  const spawnM = ngm.class.methods.find((m) => m.name === "SpawnBot");
                  if (spawnM) {
                    const params = spawnM.parameters;
                    const args = [];
                    for (const p of params) {
                      if (p.type.name.includes("PrefabRef")) {
                        args.push(gm.field(bf.name).value);
                      } else if (p.type.name.includes("GameObject")) args.push(prefab);
                      else if (p.type.name.includes("Vector3")) args.push(tp2);
                      else if (p.type.name.includes("int")) args.push(0);
                      else if (p.type.name.includes("float")) args.push(0);
                      else if (p.type.name.includes("bool")) args.push(false);
                      else args.push(null);
                    }
                    spawnM.invoke(ngm, ...args);
                    return { ok: true, type: botFields[idx] };
                  }
                  return { ok: false, err: "no-spawn-method" };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              despawnBots() {
                if (!initRefs()) return { ok: false };
                try {
                  gm.method("DespawnAllBots", 0).invoke();
                  return { ok: true };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // --- Enemy Manipulation ---
              killAllEnemies() {
                if (!initRefs()) return { ok: false };
                try {
                  const enemies = rpc.exports.getEnemies();
                  for (const e of enemies) {
                    const idx = e.index;
                    const fs = gm.field("Fighters").value;
                    const f = fs.method("get_Item").invoke(idx);
                    if (f && !f.isNull()) {
                      f.field("CurrentHealth").value = 0;
                      f.field("dead").value = true;
                    }
                  }
                  return { ok: true, count: enemies.length };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              damageAllEnemies(amount) {
                if (!initRefs()) return { ok: false };
                try {
                  const enemies = rpc.exports.getEnemies();
                  for (const e of enemies) {
                    const fs = gm.field("Fighters").value;
                    const f = fs.method("get_Item").invoke(e.index);
                    if (f && !f.isNull()) {
                      f.field("CurrentHealth").value = Math.max(0, f.field("CurrentHealth").value - amount);
                    }
                  }
                  return { ok: true };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // --- Faction Control ---
              getLocalFaction() {
                if (!initRefs()) return { ok: false, err: "refs" };
                try {
                  const field = fighter.class.field("faction");
                  return { ok: true, faction: fighter.handle.add(field.offset).readS32() };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              setFaction(factionId) {
                if (!initRefs()) return { ok: false };
                const fid = parseInt(factionId, 10) || 0;
                try {
                  const Faction = GA.image.class("Faction");
                  const method = fighter.class.methods.find((m) => m.name === "SetFaction");
                  if (method && Faction) {
                    const ev = new Il2Cpp.ValueType(Memory.alloc(4), Faction.type);
                    ev.field("value__").value = fid;
                    method.invoke(ev);
                    return { ok: true, faction: fid, via: "SetFaction" };
                  }
                  fighter.field("faction").value = fid;
                  return { ok: true, faction: fid, via: "field" };
                } catch (e) {
                  try {
                    fighter.field("faction").value = fid;
                    return { ok: true, faction: fid, via: "field-fallback" };
                  } catch (e2) {
                    return { ok: false, err: e2.message };
                  }
                }
              },
              // --- Player Size ---
              setPlayerSize(mult) {
                if (!initRefs()) return { ok: false };
                try {
                  const t = getTransform();
                  if (!t) return { ok: false };
                  const s = v3(mult, mult, mult);
                  t.method("set_localScale").invoke(s);
                  return { ok: true, mult };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              setEnemySize(mult) {
                if (!initRefs()) return { ok: false };
                try {
                  const enemies = rpc.exports.getEnemies();
                  for (const e of enemies) {
                    const fs = gm.field("Fighters").value;
                    const f = fs.method("get_Item").invoke(e.index);
                    if (f && !f.isNull()) {
                      const t = f.method("get_transform").invoke();
                      if (t) t.method("set_localScale").invoke(v3(mult, mult, mult));
                    }
                  }
                  return { ok: true, mult, count: enemies.length };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // --- Scene Switching ---
              // Real scene list, read from the game's build settings.
              //
              // This used to be a hardcoded guess (Haven=1, Meadow=2, ...). The
              // numbers were never verified against the actual build settings, so
              // "load map" sent the wrong build index and the scene either did
              // nothing or loaded something unexpected.
              //
              // SceneManager.GetScenePathByBuildIndex(int) returns a string, which
              // avoids handing a by-value Scene struct around. SceneManager lives
              // in UnityEngine.CoreModule here -- there is no
              // UnityEngine.SceneManagementModule.
              getSceneList() {
                if (SCENECACHE) return SCENECACHE;
                SCENECACHE = [];
                try {
                  const SC = Il2Cpp.domain.assembly("UnityEngine.CoreModule");
                  const SM = SC.image.class("UnityEngine.SceneManagement.SceneManager");
                  const n = Number(SM.method("get_sceneCountInBuildSettings", 0).invoke());
                  const SU = SC.image.tryClass("UnityEngine.SceneManagement.SceneUtility");
                  const byPath = SU ? SU.method("GetScenePathByBuildIndex", 1) : null;
                  for (let i = 0; i < n; i++) {
                    let path = "";
                    try {
                      if (byPath) path = String(byPath.invoke(i).toString());
                    } catch (e) {
                      continue;
                    }
                    if (!path) continue;
                    const raw = path.split("/").pop().replace(/\.unity$/i, "");
                    const nm = raw.replace(/\d+$/, "");
                    if (!nm) continue;
                    SCENECACHE.push({ name: nm, asset: raw, id: i, path });
                  }
                } catch (e) {
                  SCENECACHE = null;
                  return FALLBACK_SCENES;
                }
                if (!SCENECACHE.length) return FALLBACK_SCENES;
                return SCENECACHE;
              },
              // --- RPC Spoofing ---
              spoofedParams: {},
              spoofedRpcs: {},
              lastSeenParams: {},
              spoofParam(rpcName, paramName, value) {
                const r = setSpoof(rpcName, paramName, value);
                if (r.ok) {
                  this.spoofedParams[rpcName] = this.spoofedParams[rpcName] || {};
                  this.spoofedParams[rpcName][r.param] = value;
                  this.spoofedRpcs[rpcName] = true;
                }
                return r;
              },
              clearSpoofs(rpcName) {
                const r = clearSpoofs(rpcName);
                if (rpcName) {
                  delete this.spoofedParams[rpcName];
                  delete this.spoofedRpcs[rpcName];
                } else {
                  this.spoofedParams = {};
                  this.spoofedRpcs = {};
                }
                return r;
              },
              // --- Helper: Read SavedField ---
              listSavedValues(filter) {
                const list = savedList(filter || null);
                return JSON.stringify({ count: list.length, items: list, err: savedErr });
              },
              savedPage(filter) {
                const list = savedList(filter || null);
                const pages = Math.max(1, Math.ceil(list.length / SAVED_PER_PAGE));
                if (savedPage >= pages) savedPage = pages - 1;
                if (savedPage < 0) savedPage = 0;
                const start = savedPage * SAVED_PER_PAGE;
                return JSON.stringify({
                  rows: list.slice(start, start + SAVED_PER_PAGE),
                  page: savedPage,
                  pages,
                  total: list.length,
                  step: savedStep,
                  err: savedErr
                });
              },
              savedSetPage(p) {
                savedPage = Math.max(0, Number(p) || 0);
                return rpc.exports.savedPage();
              },
              savedSetStep(v2) {
                savedStep = Math.max(0.01, Math.min(1e3, Number(v2) || 1));
                return rpc.exports.savedPage();
              },
              savedNudge(name, dir) {
                return JSON.stringify(savedNudge(name, Number(dir) || 1));
              },
              savedWrite(name, value) {
                return JSON.stringify(savedWrite(name, value));
              },
              savedReverse() {
                return JSON.stringify(savedReverse());
              },
              readSavedField(fieldName) {
                const why = savedList(new RegExp("^" + String(fieldName).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$"));
                if (savedErr) return { error: savedErr };
                if (!why.length) return { error: "no SavedField named " + fieldName };
                return why[0].value;
              },
              writeSavedField(fieldName, value) {
                if (!initRefs()) return { ok: false };
                try {
                  const sv = GA.image.class("SavedValues");
                  const inst = sv.field("instance").value;
                  inst.field(fieldName).value.field("value").value = value;
                  return { ok: true };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // --- Height (from C# mod) ---
              getHeightInfo() {
                if (!initRefs()) return null;
                try {
                  const cc = lpfd.field("cc").value;
                  if (!cc || cc.isNull()) return null;
                  const h = cc.method("get_height", 0).invoke();
                  const c = cc.method("get_center", 0).invoke();
                  return {
                    ccHeight: Number(h),
                    centerY: c.handle.add(4).readFloat(),
                    levTarget: lpfd.handle.add(lpfd.class.field("levitationTargetHeight").offset).readFloat(),
                    extraBoost: lpfd.handle.add(lpfd.class.field("extraHeightBoost").offset).readFloat()
                  };
                } catch (e) {
                  return null;
                }
              },
              // --- Quick Actions (from Methods.cs) ---
              healAllPlayers() {
                if (!initRefs()) return { ok: false };
                try {
                  const fs = gm.field("Fighters").value;
                  if (!fs || fs.isNull()) return { ok: false };
                  const count = fs.method("get_Count").invoke().toInt32();
                  for (let i = 0; i < count; i++) {
                    const f = fs.method("get_Item").invoke(i);
                    if (f && !f.isNull()) {
                      f.field("CurrentHealth").value = f.field("MaxHealth").value;
                    }
                  }
                  return { ok: true, count };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              skipEncounter() {
                if (!initRefs()) return { ok: false };
                try {
                  const ngm = gm.field("NetGameMaster").value;
                  if (!ngm || ngm.isNull()) return { ok: false };
                  const m = ngm.class.methods.find((m2) => m2.name === "SkipEncounter");
                  if (m) {
                    m.invoke(ngm);
                    return { ok: true };
                  }
                  return { ok: false, err: "no-method" };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              enableAllCheats() {
                if (!initRefs()) return { ok: false };
                try {
                  const cheats = ["CheatHighDamage", "CheatFastRegen", "CheatLowCooldowns", "CheatAllIronstrikes", "CheatDontSpawnIronstrikes", "CheatNoHealthbars", "CheatNoDamageNumbers", "CheatNoStatusEffecs"];
                  for (const c of cheats) {
                    try {
                      const setter = gm.class.methods.find((m) => m.name === "set_" + c);
                      if (setter) setter.invoke(null, true);
                    } catch (e) {
                    }
                  }
                  return { ok: true };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // One button that puts everything back. Each step reports what it did,
              // so a partial failure is visible instead of looking like success.
              reverseAll() {
                const done = [], failed = [];
                function step(label, fn) {
                  try {
                    const r = fn();
                    done.push(label + (r && r.err ? " (warn: " + r.err + ")" : ""));
                  } catch (e) {
                    failed.push(label + ": " + e.message);
                  }
                }
                step("saved values", () => rpc.exports.savedReverse());
                step("movement", () => {
                  resetMove();
                  return null;
                });
                step("gravity keeper", () => {
                  gravityKeeperOn = false;
                  return null;
                });
                step("flight", () => {
                  CFG.flightEnabled = false;
                  rpc.exports.setFlight(false);
                  return null;
                });
                step("move speed", () => {
                  rpc.exports.setSpeed(1);
                  speedMult = 1;
                  return null;
                });
                step("height", () => {
                  heightKeeperOn = false;
                  heightValue = 1.8;
                  rpc.exports.setPlayerHeight(1.8);
                  return null;
                });
                step("player size", () => {
                  rpc.exports.setPlayerSize(1);
                  return null;
                });
                step("enemy size", () => {
                  rpc.exports.setEnemySize(1);
                  return null;
                });
                step("gm cheats", () => rpc.exports.disableAllCheats());
                step("health", () => {
                  CFG.healthOverride = null;
                  CFG.maxHealthOverride = null;
                  CFG.invulnerable = false;
                  rpc.exports.setInvulnerable(false);
                  return null;
                });
                step("name", () => {
                  rpc.exports.setPlayerName(savedName || "");
                  return null;
                });
                step("ban flags", () => {
                  try {
                    rpc.exports.setCheatFlag("banbu", false);
                  } catch (e) {
                  }
                  return null;
                });
                step("rpc spoofs", () => {
                  rpc.exports.clearRpcSpoof();
                  return null;
                });
                saveCfg();
                return JSON.stringify({ ok: failed.length === 0, done, failed });
              },
              disableAllCheats() {
                if (!initRefs()) return { ok: false };
                const failed = [];
                for (const c of MCHEAT_NAMES) {
                  const w = gmCheatWrite(c, false);
                  if (!w.ok) failed.push(c + ": " + w.err);
                }
                try {
                  gmCheatWrite("banbu", false);
                } catch (e) {
                }
                return { ok: failed.length === 0, cleared: MCHEAT_NAMES.length, failed };
              },
              applyCheat(name) {
                if (!initRefs()) return { ok: false };
                try {
                  const cheatClass = GA.image.class(name);
                  if (cheatClass) {
                    const m = cheatClass.methods.find((m2) => m2.name === "Apply");
                    if (m) {
                      m.invoke(null);
                      return { ok: true, name };
                    }
                  }
                  return { ok: false, err: "no-cheat" };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              getEnemyCount() {
                if (!initRefs()) return 0;
                try {
                  const fs = gm.field("Fighters").value;
                  if (!fs || fs.isNull()) return 0;
                  return Math.max(0, fs.method("get_Count").invoke().toInt32() - 1);
                } catch (e) {
                  return 0;
                }
              },
              getPlayers() {
                if (!initRefs()) return [];
                try {
                  const fs = gm.field("Fighters").value;
                  if (!fs || fs.isNull()) return [];
                  const count = fs.method("get_Count").invoke().toInt32();
                  const out = [];
                  for (let i = 0; i < count; i++) {
                    const f = fs.method("get_Item").invoke(i);
                    if (f && !f.isNull()) out.push({ index: i, className: f.class.name, hp: f.field("CurrentHealth").value, player: f === fighter });
                  }
                  return out;
                } catch (e) {
                  return [];
                }
              },
              getScale() {
                if (!initRefs()) return null;
                try {
                  const t = getTransform();
                  if (!t) return null;
                  const s = t.method("get_localScale").invoke();
                  return { x: s.field("x").value, y: s.field("y").value, z: s.field("z").value };
                } catch (e) {
                  return null;
                }
              },
              getCurrentLevel() {
                if (!initRefs()) return null;
                try {
                  return gm.field("currentLevel").value ? gm.field("currentLevel").value.toString() : null;
                } catch (e) {
                  return null;
                }
              },
              getWeapons() {
                if (!initRefs()) return { main: false, off: false };
                const r = { main: false, off: false };
                try {
                  const mw = fighter.field("MainWeapon").value;
                  r.main = mw && !mw.isNull();
                } catch (e) {
                }
                try {
                  const ow = fighter.field("OffWeapon").value;
                  r.off = ow && !ow.isNull();
                } catch (e) {
                }
                try {
                  r.mainClass = fighter.field("MainWeapon").value ? fighter.field("MainWeapon").value.class.name : null;
                } catch (e) {
                }
                try {
                  r.offClass = fighter.field("OffWeapon").value ? fighter.field("OffWeapon").value.class.name : null;
                } catch (e) {
                }
                return r;
              },
              scanClasses(pattern) {
                const out = [];
                try {
                  const all = rpc.exports.scanAllClasses(pattern);
                  for (const c of all) out.push(c.name);
                  return out;
                } catch (e) {
                  return [];
                }
              },
              scanClassFields(className) {
                const out = [];
                try {
                  const cls = GA.image.class(className);
                  for (const f of cls.fields) out.push({ name: f.name, type: f.type.name, offset: f.offset });
                } catch (e) {
                }
                return out;
              },
              scanClassMethods(className) {
                const out = [];
                try {
                  const cls = GA.image.class(className);
                  for (const m of cls.methods) out.push({ name: m.name, params: m.parameterCount, address: m.virtualAddress.toString() });
                } catch (e) {
                }
                return out;
              },
              scanEnemyTypes() {
                if (!initRefs()) return [];
                try {
                  const fs = gm.field("Fighters").value;
                  if (!fs || fs.isNull()) return [];
                  const count = fs.method("get_Count").invoke().toInt32();
                  const out = [];
                  for (let i = 0; i < count; i++) {
                    const f = fs.method("get_Item").invoke(i);
                    if (f && !f.isNull() && f !== fighter) {
                      out.push({ className: f.class.name, hp: f.field("CurrentHealth").value, maxHp: f.field("MaxHealth").value, dead: f.field("dead").value });
                    }
                  }
                  return out;
                } catch (e) {
                  return [];
                }
              },
              syncBody() {
                if (!initRefs()) return { ok: false };
                try {
                  const lp = lpfd.field("lastGroundedPosition").value;
                  const t = getTransform();
                  if (!t) return { ok: false, err: "no-transform" };
                  t.method("set_position").invoke(v3(lp.field("x").value, lp.field("y").value, lp.field("z").value));
                  return { ok: true };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              setAllCurrency(amount) {
                if (!initRefs()) return { ok: false };
                try {
                  const sv = GA.image.class("SavedValues");
                  const inst = sv.field("instance").value;
                  if (!inst || inst.isNull()) return { ok: false };
                  for (const k of ["gold", "gems", "shards", "crystals", "essences"]) {
                    try {
                      inst.field(k).value.field("value").value = amount;
                    } catch (e) {
                    }
                  }
                  return { ok: true };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // ============================================================
              // ANTI-BAN — GM.banbu @64, GM.gotBanlists @444, SavedValues.IsBanned
              // ============================================================
              getBanStatus() {
                if (!initRefs()) return null;
                try {
                  const sv = GA.image.class("SavedValues");
                  const inst = sv.field("instance").value;
                  let isBanned = null, banbu = null, gotBanlists = null;
                  try {
                    isBanned = inst.field("IsBanned").value.field("value").value;
                  } catch (e) {
                  }
                  try {
                    banbu = gm.handle.add(64).readU8();
                  } catch (e) {
                  }
                  try {
                    gotBanlists = gm.handle.add(444).readU8();
                  } catch (e) {
                  }
                  return { banbu: !!banbu, gotBanlists: !!gotBanlists, isBanned: !!isBanned };
                } catch (e) {
                  return { error: e.message };
                }
              },
              deban() {
                if (!initRefs()) return { ok: false, err: "refs" };
                try {
                  gm.handle.add(64).writeU8(0);
                  gm.handle.add(444).writeU8(1);
                  const sv = GA.image.class("SavedValues");
                  const inst = sv.field("instance").value;
                  if (inst && !inst.isNull()) {
                    const w = inst.field("IsBanned").value;
                    try {
                      w.field("value").value = false;
                    } catch (e) {
                    }
                    try {
                      const setv = w.class.methods.find((m) => m.name === "set_Value");
                      if (setv) setv.invoke(w, false);
                    } catch (e) {
                    }
                  }
                  console.log("[IS] DEBAN applied");
                  return { ok: true };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              // ============================================================
              // SCANNER — curated common classes + quick scan
              // ============================================================
              scanCommon() {
                const targets = ["GM", "Fighter", "LocalPlayerFighterDriver", "NetworkPlayerFighterDriver", "NetworkGameMaster", "SavedValues", "SkillManager", "ArmoryManager", "WeaponSetDatabase", "EventManager", "SoundFXManager", "SoundFX", "WristMenu", "CharacterController", "FighterIKRig", "Faction", "SkillType", "Weapon", "WeaponSet"];
                const out = [];
                for (const name of targets) {
                  try {
                    const cls = GA.image.tryClass(name);
                    if (cls) out.push({ name, fields: cls.fields.length, methods: cls.methods.length });
                    else out.push({ name, missing: true });
                  } catch (e) {
                    out.push({ name, err: e.message });
                  }
                }
                return out;
              },
              quickScan(target) {
                const t = (target || "").toLowerCase();
                const map = {
                  "gm": "GM",
                  "localplayer": "GM",
                  "localplayerfighterdriver": "LocalPlayerFighterDriver",
                  "lpfd": "LocalPlayerFighterDriver",
                  "fighter": "Fighter",
                  "networkplayerfighterdriver": "NetworkPlayerFighterDriver",
                  "savedvalues": "SavedValues",
                  "sv": "SavedValues",
                  "networkgamemaster": "NetworkGameMaster",
                  "ngm": "NetworkGameMaster",
                  "skillmanager": "SkillManager",
                  "armory": "ArmoryManager",
                  "armorymanager": "ArmoryManager",
                  "weaponsetdatabase": "WeaponSetDatabase",
                  "wsdb": "WeaponSetDatabase",
                  "eventmanager": "EventManager",
                  "em": "EventManager",
                  "soundfxmanager": "SoundFXManager",
                  "soundfx": "SoundFX",
                  "wristmenu": "WristMenu",
                  "charactercontroller": "CharacterController",
                  "cc": "CharacterController",
                  "faction": "Faction",
                  "skilltype": "SkillType",
                  "weapon": "Weapon",
                  "weaponset": "WeaponSet",
                  "fighters": "Fighter",
                  "maincamera": "Camera",
                  "xrrig": "GameObject"
                };
                const className = map[t] || target;
                let cls = null;
                for (const asm of Il2Cpp.domain.assemblies) {
                  try {
                    cls = asm.image.tryClass(className);
                    if (cls) break;
                  } catch (e) {
                  }
                }
                if (!cls) return { error: "Class not found: " + className };
                const fields = [];
                for (const f of cls.fields) fields.push({ name: f.name, type: f.type.name, offset: f.offset, static: f.isStatic });
                const methods = [];
                for (const m of cls.methods) methods.push({ name: m.name, params: m.parameterCount, static: m.isStatic });
                return { className, fields, methods };
              },
              scanRpcExtended() {
                const known = Object.keys(RPC_SCHEMA).map((name) => ({
                  name,
                  schema: RPC_SCHEMA[name].map((p) => p.n + ":" + p.t),
                  spoofed: !!(rpcSpoofs[name] && Object.keys(rpcSpoofs[name]).length),
                  hooked: !!rpcSpoofHooks[name],
                  // seen = how many times this RPC has actually fired since init,
                  // last = the real argument values captured on the most recent
                  // call. Before this existed rpcLastParams was never written, so
                  // "fire with last params" silently fell back to all-defaults.
                  seen: rpcSeenCount[name] || 0,
                  last: rpcLastParams[name] || null
                }));
                const classes = ["EventManager", "NetworkPlayerFighterDriver", "NetworkGameMaster"];
                const discovered = [];
                for (const cn of classes) {
                  const cls = GA.image.tryClass(cn);
                  if (!cls) continue;
                  for (const m of cls.methods) {
                    if (m.name.startsWith("RPC_")) {
                      discovered.push({ className: cn, name: m.name, params: m.parameterCount, hooked: !!rpcSpoofHooks[m.name] });
                    }
                  }
                }
                return { known, discovered };
              },
              // ---- RPC param editing BEFORE fire ----
              setRpcSpoof(name, paramIdx, value) {
                const r = setSpoof(name, paramIdx, value);
                if (r.ok) console.log("[IS] spoof " + name + "[" + r.idx + "] " + r.param + " = " + value);
                return r;
              },
              clearRpcSpoof(name) {
                return clearSpoofs(name);
              },
              bumpSpoof(name, idx, delta) {
                return bumpSpoof(name, Number(idx) || 0, Number(delta) || 0);
              },
              loadLastIntoSpoofs(name) {
                return loadLastIntoSpoofs(name);
              },
              revertRpc(name) {
                delete rpcSpoofs[name];
                return { ok: true, rpc: name, reverted: true };
              },
              getRpcSpoofs() {
                return rpcSpoofs;
              },
              getRpcSchema() {
                return RPC_SCHEMA;
              },
              getRpcLastParams() {
                return rpcLastParams;
              },
              getRpcSeenCount(name) {
                return rpcSeenCount[name] || 0;
              },
              getRpcSeenOrder() {
                return rpcSeenOrder.slice().reverse();
              },
              enableRpcSpoofing() {
                installRpcSpoofHooks();
                return { ok: true, hooked: Object.keys(rpcSpoofHooks).length };
              },
              // ============================================================
              // SAVING — persistent health/upgrades + run config
              // ============================================================
              setPersistentHealth(hp, maxHp, invuln) {
                if (!initRefs()) return { ok: false, err: "refs" };
                try {
                  let hpVal = hp;
                  if (hp !== void 0 && hp !== null && !isNaN(hp)) {
                    hpVal = Number(hp);
                    fighter.field("CurrentHealth").value = hpVal;
                    fighter.field("BaseHealth").value = hpVal;
                    try {
                      fighter.field("MaxHealth").value = hpVal;
                    } catch (e) {
                    }
                  }
                  if (maxHp !== void 0 && maxHp !== null && !isNaN(maxHp)) {
                    fighter.field("MaxHealth").value = Number(maxHp);
                  }
                  if (invuln !== void 0) fighter.field("invulnerable").value = !!invuln;
                  const sv = GA.image.class("SavedValues");
                  const inst = sv.field("instance").value;
                  if (inst && !inst.isNull()) {
                    try {
                      inst.field("BaseHealth").value.field("value").value = hpVal;
                    } catch (e) {
                    }
                    try {
                      const w = inst.field("BaseHealth").value;
                      const setv = w.class.methods.find((m) => m.name === "set_Value");
                      if (setv) setv.invoke(w, hpVal);
                    } catch (e) {
                    }
                  }
                  console.log("[IS] Persistent health hp=" + hpVal + " max=" + maxHp + " invuln=" + invuln);
                  return { ok: true };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              setPersistentUpgrade(fieldName, value) {
                if (!initRefs()) return { ok: false, err: "refs" };
                try {
                  const sv = GA.image.class("SavedValues");
                  const inst = sv.field("instance").value;
                  if (!inst || inst.isNull()) return { ok: false, err: "no-sv" };
                  const wrapper = inst.field(fieldName).value;
                  wrapper.field("value").value = value;
                  try {
                    const setv = wrapper.class.methods.find((m) => m.name === "set_Value");
                    if (setv) setv.invoke(wrapper, value);
                  } catch (e) {
                  }
                  console.log("[IS] Persistent upgrade " + fieldName + " = " + value);
                  return { ok: true, field: fieldName, value };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              getPersistentStats() {
                if (!initRefs()) return null;
                try {
                  const sv = GA.image.class("SavedValues");
                  const inst = sv.field("instance").value;
                  const read = (n) => {
                    try {
                      return inst.field(n).value.field("value").value;
                    } catch (e) {
                      return null;
                    }
                  };
                  return {
                    baseHealth: read("BaseHealth"),
                    revives: read("Revives"),
                    skillRerolls: read("SkillUpgradeRerolls"),
                    freeSkillCount: read("FreeSkillCount"),
                    enhancedSkillChance: read("EnhancedSkillChance")
                  };
                } catch (e) {
                  return null;
                }
              },
              menuSetVisible(v2) {
                mVis = !!v2;
                if (mVis) {
                  curM = 0;
                  selI = 0;
                  render();
                } else updateWrist("Menu closed.");
                return { ok: true, vis: mVis };
              },
              // ============================================================
              // NAME CHANGER
              // ============================================================
              setName(name) {
                if (!initRefs()) return { ok: false, err: "refs" };
                name = String(name || "");
                savedName = name;
                const d = localNetworkDriver(true);
                const before = readDriverName(d);
                const res = writeDriverName(d, name);
                const after = readDriverName(d);
                const network = syncPhotonNickname(name);
                try {
                  if (typeof MP !== "undefined") {
                    MP.selfName = name;
                    mpBroadcastPresence();
                  }
                } catch (e) {
                }
                saveCfg();
                console.log("[IS] setName '" + before + "' -> '" + after + "' wrote=" + res.wrote.join("|") + " photon=" + !!network.ok + (res.errs.length ? " ERR=" + res.errs.join("|") : ""));
                return {
                  ok: res.wrote.length > 0 || !!network.ok,
                  name,
                  previous: before,
                  now: after,
                  networked: !!network.ok,
                  networkName: network.nickname || null,
                  networkErr: network.err || null,
                  driversFound: MNFD.found,
                  scanned: MNFD.scanned,
                  wrote: res.wrote,
                  errs: res.errs,
                  err: MNFD.err || (res.errs[0] || "")
                };
              },
              // Re-asserts the name every frame, because the network overwrites it.
              setNameLock(name) {
                const v2 = String(name === void 0 || name === null ? "" : name);
                MNFD.locked = v2;
                return { ok: true, locked: v2 };
              },
              getNameLock() {
                return { locked: MNFD.locked };
              },
              nameDiag() {
                const d = localNetworkDriver(true);
                const all = findNetworkDrivers().map((o, i) => {
                  const rec = { i };
                  try {
                    rec.cls = o.class.name;
                  } catch (e) {
                    rec.cls = "?";
                  }
                  try {
                    rec.full = o.class.fullName;
                  } catch (e) {
                    rec.full = "?";
                  }
                  rec.reads = {};
                  rec.errs = [];
                  const probe = [
                    "playerIndex",
                    "_DisplayName",
                    "savedDisplayName",
                    "cache_DisplayName",
                    "_PlayerID",
                    "cache_PlayerID"
                  ];
                  for (let k = 0; k < probe.length; k++) {
                    const fn = probe[k];
                    try {
                      const f = o.class.field(fn);
                      if (!f || f.offset < 0) {
                        rec.errs.push(fn + ":no-field");
                        continue;
                      }
                      const v2 = o.field(fn).value;
                      rec.reads[fn] = v2 && v2.isNull && v2.isNull() ? null : String(v2);
                    } catch (e) {
                      rec.errs.push(fn + ":" + e.message);
                    }
                  }
                  try {
                    rec.mine = d && !d.isNull() && o.equals(d);
                  } catch (e) {
                    rec.mine = false;
                  }
                  rec.name = rec.reads._DisplayName || rec.reads.savedDisplayName || "";
                  return rec;
                });
                return {
                  scanned: MNFD.scanned,
                  found: MNFD.found,
                  err: MNFD.err,
                  locked: MNFD.locked,
                  mine: d && !d.isNull() ? readDriverName(d) : null,
                  drivers: all
                };
              },
              setPlayerName(index, name) {
                if (!initRefs()) return { ok: false, err: "refs" };
                name = String(name || "");
                const s = makeIl2CppString(name);
                try {
                  const fs = gm.field("Fighters").value;
                  if (!fs || fs.isNull()) return { ok: false, err: "no-fighters" };
                  const count = fs.method("get_Count").invoke().toInt32();
                  if (index < 0 || index >= count) return { ok: false, err: "bad-index" };
                  const f = fs.method("get_Item").invoke(index);
                  if (!f || f.isNull() || f === fighter) return { ok: false, err: "skip-local-or-null" };
                  const nfd = f.field("nfd").value;
                  if (nfd && !nfd.isNull() && s) {
                    try {
                      nfd.field("savedDisplayName").value = s;
                    } catch (e) {
                    }
                    try {
                      nfd.field("_DisplayName").value = s;
                    } catch (e) {
                    }
                    try {
                      nfd.field("cache_DisplayName").value = s;
                    } catch (e) {
                    }
                    try {
                      const sm = nfd.class.methods.find((m) => m.name === "set_DisplayName");
                      if (sm) sm.invoke(s);
                    } catch (e) {
                    }
                  }
                  try {
                    const sm = f.class.methods.find((m) => m.name === "set_Name");
                    if (sm) sm.invoke(f, s);
                  } catch (e) {
                  }
                  console.log("[IS] Fighter[" + index + "] name set to: " + name);
                  return { ok: true, index, name };
                } catch (e) {
                  return { ok: false, err: e.message };
                }
              },
              getName() {
                if (!initRefs()) return null;
                try {
                  const nfd = localNfd();
                  if (nfd && !nfd.isNull()) {
                    const nm = nfd.method("get_DisplayName", 0).invoke();
                    if (nm && !nm.isNull()) return nm.toString();
                  }
                } catch (e) {
                }
                return savedName || null;
              },
              saveAllSettings() {
                saveCfg();
                return { ok: true };
              },
              // Generic passthrough for the host injector daemon. Evaluates JS in
              // THIS script's own scope, so every cached class, resolved field
              // offset and helper above is directly reachable -- that is what makes
              // live scanning possible without shipping a new bundle per probe.
              // Wrapped in an IIFE so "return" works. Errors come back as text.
              run(code) {
                try {
                  const v = eval("(function(){" + String(code) + "\n})()");
                  if (v === void 0) return "undefined";
                  try {
                    return JSON.stringify(v);
                  } catch (e) {
                    return String(v);
                  }
                } catch (e) {
                  return "ERR: " + (e && e.message ? e.message : String(e));
                }
              },
              // Metadata-only probes can use run() -- assembly/class/field/method
              // enumeration is a native metadata call and needs no thread attached.
              //
              // Anything that READS A LIVE VALUE or INVOKES A METHOD needs the
              // calling thread attached to the IL2CPP domain, which only
              // Il2Cpp.perform() does. perform() returns a Promise, so run() would
              // JSON.stringify that Promise and hand back "{}" -- which is exactly
              // why the value-reading scanners looked broken while the dumps worked.
              //
              // Frida awaits an rpc export that returns a Promise, so this is the
              // one that all read/write probes should target. "free" detaches the
              // gum-js-loop thread when the block finishes instead of leaving it
              // bound for the rest of the session.
              async runAsync(code) {
                try {
                  const v = await Il2Cpp.perform(function() {
                    return eval("(function(){" + String(code) + "\n})()");
                  }, "free");
                  if (v === void 0) return "undefined";
                  try {
                    return JSON.stringify(v);
                  } catch (e) {
                    return String(v);
                  }
                } catch (e) {
                  return "ERR: " + (e && e.message ? e.message : String(e));
                }
              }
            };
            function init() {
              isStatus("init() entered");
              console.log("[IS] === IRONSTRIKE UNIFIED v4.2 ===");
              Il2Cpp.perform(() => {
                if (!initRefs()) {
                  console.log("[IS] Refs null");
                  return;
                }
                cacheOffsets();
                console.log("[IS] Offsets cached. Installing keepers...");
                const ok = installKeepers();
                if (!ok) {
                  console.log("[IS] Failed to install keepers");
                  return;
                }
                try {
                  installWristHook();
                } catch (e) {
                }
                try {
                  installRpcSpoofHooks();
                } catch (e) {
                }
                try {
                  findSFX();
                } catch (e) {
                }
                try {
                  loadCfg();
                  applyMenuTitle("Spiffy client");
                  if (savedName && lpfd && !lpfd.isNull()) {
                    const nfd = localNfd();
                    const s = makeIl2CppString(savedName);
                    if (nfd && !nfd.isNull() && s) {
                      try {
                        nfd.field("savedDisplayName").value = s;
                      } catch (e) {
                      }
                      try {
                        nfd.field("_DisplayName").value = s;
                      } catch (e) {
                      }
                      try {
                        nfd.field("cache_DisplayName").value = s;
                      } catch (e) {
                      }
                      try {
                        const sm = nfd.class.methods.find((m) => m.name === "set_DisplayName");
                        if (sm) sm.invoke(s);
                      } catch (e) {
                      }
                      console.log("[IS] Re-applied saved name: " + savedName);
                    }
                  }
                } catch (e) {
                }
                try {
                  gm.handle.add(64).writeU8(0);
                  gm.handle.add(444).writeU8(1);
                } catch (e) {
                }
                try {
                  sweepOldMenus();
                } catch (e) {
                }
                console.log("[IS] v4.3 ready. Hold Y for menu.");
                var SU = {
                  manifest: "https://gitlab.com/liam.krulik/ironstrike-dist/-/raw/main/manifest.json",
                  base: "https://gitlab.com/liam.krulik/ironstrike-dist/-/raw/main/",
                  busy: false,
                  state: "idle",
                  lastTry: 0,
                  nextTry: 0,
                  intervalMs: 15 * 60 * 1e3,
                  enabled: true,
                  tick: 0
                };
                try {
                  if (typeof globalThis !== "undefined") globalThis.SU = SU;
                } catch (e) {
                }
                SU.logs = [];
                function SU_log(m) {
                  console.log("[SU] " + m);
                  SU.logs.push(String(m));
                  if (SU.logs.length > 14) SU.logs.shift();
                  try {
                    if (typeof isStatus === "function") isStatus("SU: " + m);
                  } catch (e) {
                  }
                }
                var SU_SELF = "/sdcard/Android/data/com.emcneill.ironstrike/files/gadget.js";
                var SU_MARKER = "/sdcard/Android/data/com.emcneill.ironstrike/files/.is_version";
                function SU_read(path) {
                  try {
                    if (!File.exists(path)) return null;
                    var f = new File(path, "r");
                    var t = f.readText();
                    f.close();
                    return t;
                  } catch (e) {
                    return null;
                  }
                }
                function SU_write(path, text) {
                  var tmp = path + ".part";
                  var f = new File(tmp, "w");
                  f.write(text);
                  f.flush();
                  f.close();
                  var r = new File(tmp, "r");
                  var body = r.readText();
                  r.close();
                  if (body !== text) throw new Error("short write to " + tmp);
                  var del = new File(tmp, "r");
                  void del;
                  var g = new File(path, "w");
                  g.write(text);
                  g.flush();
                  g.close();
                  var chk = SU_read(path);
                  if (chk !== text) throw new Error("verify failed for " + path);
                  try {
                    var rm = new File(tmp, "w");
                    rm.close();
                  } catch (e) {
                  }
                }
                var SU_uwr = null;
                function SU_resolveUwr() {
                  if (SU_uwr) return SU_uwr;
                  try {
                    var asm = Il2Cpp.domain.assembly("UnityEngine.UnityWebRequestModule");
                    if (!asm || !asm.image) throw new Error("no UnityWebRequestModule");
                    SU_uwr = asm.image.class("UnityEngine.Networking.UnityWebRequest");
                    if (!SU_uwr) throw new Error("no UnityWebRequest class");
                    SU_log("UnityWebRequest resolved");
                  } catch (e) {
                    SU_uwr = null;
                    SU_log("UnityWebRequest unavailable: " + e.message);
                  }
                  return SU_uwr;
                }
                function SU_get(url) {
                  var C = SU_resolveUwr();
                  if (!C) return null;
                  var req = null;
                  try {
                    req = C.method("Get", 1).invoke(Il2Cpp.string(url));
                  } catch (e) {
                    try {
                      req = new C(Il2Cpp.string(url), Il2Cpp.string("GET"));
                    } catch (e2) {
                      SU_log("cannot build request: " + e2.message);
                      return null;
                    }
                  }
                  if (!req) return null;
                  try {
                    req.set_timeout(20);
                  } catch (e) {
                  }
                  return req;
                }
                function SU_text(req) {
                  try {
                    var dh = req.get_downloadHandler();
                    if (!dh || dh.isNull()) return null;
                    var t = dh.get_text();
                    return t ? t.toString() : null;
                  } catch (e) {
                    return null;
                  }
                }
                function SU_ok(req) {
                  try {
                    var res = req.get_result();
                    return res !== null && res.valueOf() === 1;
                  } catch (e) {
                    return false;
                  }
                }
                SU.get = SU_get;
                SU.ok = SU_ok;
                SU.text = SU_text;
                SU.resolve = SU_resolveUwr;
                SU.req = null;
                SU.reqKind = null;
                SU.reqVersion = null;
                SU.reqStarted = 0;
                SU.begin = function() {
                  if (!SU.enabled || SU.busy) return;
                  if (Date.now() < SU.nextTry) return;
                  SU.busy = true;
                  SU.lastTry = Date.now();
                  SU.state = "checking";
                  SU.reqKind = "manifest";
                  try {
                    SU.req = SU_get(SU.manifest);
                  } catch (e) {
                    SU.req = null;
                    SU.fail("begin threw: " + e.message);
                    return;
                  }
                  if (!SU.req) {
                    SU.fail("could not create request");
                    return;
                  }
                  try {
                    SU.req.SendWebRequest();
                    SU.reqStarted = Date.now();
                    SU_log("manifest request sent");
                  } catch (e) {
                    SU.req = null;
                    SU.fail("SendWebRequest threw: " + e.message);
                  }
                };
                SU.poll = function() {
                  if (!SU.busy || !SU.req) return;
                  var done = false;
                  try {
                    done = !!SU.req.get_isDone();
                  } catch (e) {
                    SU.fail("isDone threw: " + e.message);
                    return;
                  }
                  if (!done) {
                    if (Date.now() - SU.reqStarted > 45e3) SU.fail("timed out after 45s");
                    return;
                  }
                  var code2 = 0;
                  try {
                    code2 = SU.req.get_responseCode();
                  } catch (e) {
                  }
                  if (!SU_ok(SU.req)) {
                    var err = "";
                    try {
                      err = SU.req.get_error();
                      if (err) err = err.toString();
                    } catch (e) {
                    }
                    SU.dispose();
                    SU.fail("HTTP " + code2 + (err ? " " + err : ""));
                    return;
                  }
                  var body = SU_text(SU.req);
                  SU.dispose();
                  if (!body) {
                    SU.fail("empty body");
                    return;
                  }
                  try {
                    if (SU.reqKind === "manifest") SU.onManifest(body);
                    else SU.onBundle(body);
                  } catch (e) {
                    SU.fail("handler threw: " + e.message);
                  }
                };
                SU.dispose = function() {
                  try {
                    if (SU.req) {
                      SU.req.Dispose();
                    }
                  } catch (e) {
                  }
                  SU.req = null;
                  SU.reqKind = null;
                };
                SU.fail = function(msg) {
                  SU.dispose();
                  SU.busy = false;
                  SU.state = "error";
                  SU.nextTry = Date.now() + Math.min(SU.intervalMs, 6e4 * (1 << Math.min(SU.failN = (SU.failN || 0) + 1, 5)));
                  SU_log("FAILED: " + msg + " (retry in " + Math.round((SU.nextTry - Date.now()) / 1e3) + "s)");
                };
                SU.succeed = function(state) {
                  SU.busy = false;
                  SU.failN = 0;
                  SU.state = state;
                  SU.nextTry = Date.now() + SU.intervalMs;
                };
                function SU_field(obj, key) {
                  var m = new RegExp('"' + key + '"\\s*:\\s*"([^"]*)"').exec(obj);
                  return m ? m[1] : null;
                }
                function SU_intField(obj, key) {
                  var m = new RegExp('"' + key + '"\\s*:\\s*([0-9]+)').exec(obj);
                  return m ? parseInt(m[1], 10) : null;
                }
                SU.onManifest = function(text) {
                  var version = SU_field(text, "version");
                  if (!version) {
                    SU.fail("manifest has no version");
                    return;
                  }
                  var game = SU_field(text, "game") || "com.emcneill.ironstrike";
                  if (game !== "com.emcneill.ironstrike") {
                    SU_log("manifest targets " + game + ", not us - skipping");
                    SU.succeed("wrong-build");
                    return;
                  }
                  var local = (SU_read(SU_MARKER) || "").trim();
                  SU_log("remote " + version + "  local " + (local || "none"));
                  if (local === version) {
                    SU.succeed("current");
                    SU_log("already current, nothing downloaded");
                    return;
                  }
                  var url = SU_field(text, "url");
                  if (!url) {
                    var m = /"name"\s*:\s*"([^"]*)"[\s\S]{0,400}?"url"\s*:\s*"([^"]*)"/.exec(text);
                    if (m) url = m[2];
                  }
                  if (!url) url = SU.base + "menu.js";
                  SU.reqVersion = version;
                  SU.reqKind = "bundle";
                  SU.busy = true;
                  SU.req = SU_get(url);
                  if (!SU.req) {
                    SU.fail("could not create bundle request");
                    return;
                  }
                  SU.req.SendWebRequest();
                  SU.reqStarted = Date.now();
                  SU_log("downloading " + url);
                };
                SU.onBundle = function(text) {
                  var version = SU.reqVersion;
                  if (text.indexOf("rpc.exports") < 0) {
                    SU.fail("downloaded script has no rpc.exports - refusing");
                    return;
                  }
                  if (text.length < 1e4) {
                    SU.fail("downloaded script is implausibly small (" + text.length + " B)");
                    return;
                  }
                  try {
                    SU_write(SU_MARKER, version);
                  } catch (e) {
                    SU.fail("marker write failed: " + e.message);
                    return;
                  }
                  try {
                    SU_write(SU_SELF, text);
                  } catch (e) {
                    SU.fail("install failed: " + e.message);
                    return;
                  }
                  SU.succeed("updated");
                  SU_log("UPDATED to " + version + " (" + text.length + " B) - gadget reloading");
                };
                SU.check = function() {
                  try {
                    Il2Cpp.perform(SU.begin);
                  } catch (e) {
                    SU_log("begin dispatch failed: " + e.message);
                  }
                };
                SU.pump = function() {
                  SU.tick++;
                  try {
                    SU.poll();
                  } catch (e) {
                    if (SU.busy) SU.fail("poll threw: " + e.message);
                  }
                };
                SU.start = function() {
                  SU_log("self-update armed (UnityWebRequest, every " + Math.round(SU.intervalMs / 6e4) + " min)");
                  setTimeout(function() {
                    try {
                      SU.check();
                    } catch (e) {
                      SU_log("initial check threw: " + e.message);
                    }
                  }, 8e3);
                  setInterval(function() {
                    try {
                      SU.check();
                    } catch (e) {
                      SU_log("interval check threw: " + e.message);
                    }
                  }, 6e4);
                };
              });
            }
            var IS_STATUS_PATH = "/sdcard/Android/data/com.emcneill.ironstrike/files/.is_status";
            function isStatus(msg) {
              try {
                const f = new File(IS_STATUS_PATH, "w");
                f.write((/* @__PURE__ */ new Date()).toISOString() + "  " + msg + "\n");
                f.close();
              } catch (e) {
              }
            }
            function initWhenReady(deadlineMs) {
              const t0 = Date.now();
              isStatus("script evaluated");
              function attempt() {
                isStatus("waited " + Math.round((Date.now() - t0) / 1e3) + "s");
                const waited = Date.now() - t0;
                let ready = false;
                try {
                  ready = initRefs();
                } catch (e) {
                  ready = false;
                }
                if (ready && waited > 8e3) {
                  isStatus("game ready, initialising");
                  init();
                  return;
                }
                if (waited > deadlineMs) {
                  isStatus("gave up waiting for GM.instance");
                  console.log("[IS] gave up waiting for GM.instance (" + Math.round(waited / 1e3) + "s); nothing installed");
                  return;
                }
                setTimeout(attempt, 400);
              }
              console.log("[IS] script loaded, waiting for IL2CPP...");
              attempt();
            }
            initWhenReady(15e4);
          }
        });
        init_dist();
        require_ISUnified();
      })();
      (function() {
        "use strict";
        if (typeof globalThis === "undefined" || !globalThis.ISSKey) return;
        var K = globalThis.ISSKey;
        var ISKEY_SECRET = "";
        var FILES = "/sdcard/Android/data/com.emcneill.ironstrike/files/";
        var STATE_PATH = FILES + ".is_key";
        var REGISTRY_URL = "https://gitlab.com/liam.krulik/ironstrike-dist/-/raw/main/registry.json";
        var GRACE_MS = 72 * 3600 * 1e3;
        var FETCH_MS = 15 * 60 * 1e3;
        var DENY_MIN_INTERVAL = 1500;
        function log(m) {
          try {
            console.log("[KS] " + m);
          } catch (e) {
          }
        }
        function status(m) {
          try {
            if (typeof isStatus === "function") isStatus("KS: " + m);
          } catch (e) {
          }
        }
        function read(path) {
          try {
            if (!File.exists(path)) return null;
            var f = new File(path, "r");
            var t = f.readText();
            f.close();
            return t;
          } catch (e) {
            return null;
          }
        }
        function write(path, text) {
          try {
            var tmp = path + ".part";
            var f = new File(tmp, "w");
            f.write(text);
            f.flush();
            f.close();
            var g = new File(path, "w");
            g.write(text);
            g.flush();
            g.close();
            try {
              var h = new File(tmp, "w");
              h.close();
            } catch (e) {
            }
            return read(path) === text;
          } catch (e) {
            log("write failed: " + e.message);
            return false;
          }
        }
        function hooks() {
          return globalThis.ISSKEY_HOOKS || null;
        }
        function ensureDevice() {
          var h = hooks();
          if (h && h.device && h.device()) return h.device();
          var seed = K.newDeviceId();
          if (h && h.setDevice) {
            var got = h.setDevice(seed);
            if (got) return got;
          }
          return seed;
        }
        var KS = {
          local: null,
          decision: null,
          allow: true,
          applied: true,
          // start as "not denied" so the first deny transitions
          lastDenyApply: 0,
          state: "idle",
          req: null,
          reqStarted: 0,
          lastTry: 0,
          nextTry: 0,
          logs: [],
          loaded: false
        };
        try {
          globalThis.KS = KS;
        } catch (e) {
        }
        function KS_log(m) {
          log(m);
          KS.logs.push(String(m));
          if (KS.logs.length > 14) KS.logs.shift();
          status(m);
        }
        KS.load = function() {
          var seed = ensureDevice();
          var text = read(STATE_PATH);
          KS.local = K.parseLocal(text, seed);
          if (!KS.local.device) KS.local.device = seed;
          if (!text || !K.parseLocal(text, seed).device) {
            try {
              KS.save();
            } catch (e) {
            }
          }
          KS.loaded = true;
          KS_log("state loaded (gen " + (KS.local.maxGen || 0) + ", key " + (KS.local.key ? "present" : "none") + ")");
          return KS.local;
        };
        KS.save = function() {
          if (!KS.local) return false;
          return write(STATE_PATH, JSON.stringify(KS.local));
        };
        KS.setKey = function(raw) {
          if (!raw) {
            KS.local.key = null;
          } else {
            var parsed = K.parseKey(raw);
            if (!parsed.ok) return { ok: false, err: parsed.err };
            KS.local.key = parsed.canonical;
          }
          try {
            KS.save();
          } catch (e) {
          }
          return { ok: true, key: KS.local.key, id: K.keyId(KS.local.key) };
        };
        KS.evaluate = function() {
          if (!KS.local) KS.load();
          var d = K.evaluate(KS.local, Date.now(), { graceMs: GRACE_MS });
          var changed = !KS.decision || KS.decision.code !== d.code || KS.decision.allowed !== d.allowed;
          KS.decision = d;
          KS.allow = !!d.allowed;
          try {
            globalThis.ISKEY_ALLOW = KS.allow;
          } catch (e) {
          }
          if (changed) KS_log(K.summarize(d));
          KS.enforce(d);
          return d;
        };
        KS.enforce = function(d) {
          if (!d || d.allowed) return;
          var now = Date.now();
          if (now - KS.lastDenyApply < DENY_MIN_INTERVAL) return;
          KS.lastDenyApply = now;
          var R = globalThis.rpc && globalThis.rpc.exports || null;
          if (!R) return;
          var tried = [];
          try {
            if (R.disableAllCheats) {
              R.disableAllCheats();
              tried.push("cheats");
            }
          } catch (e) {
          }
          try {
            if (R.resetMove) {
              R.resetMove();
              tried.push("move");
            }
          } catch (e) {
          }
          try {
            if (R.setFlight) {
              R.setFlight(false);
            }
          } catch (e) {
          }
          try {
            if (R.setGravityMod) {
              R.setGravityMod(1);
            }
          } catch (e) {
          }
          try {
            if (R.setSpeed) {
              R.setSpeed(1);
            }
          } catch (e) {
          }
          try {
            // Denial handling must not change the user's capsule height on menu load.
            // It only stops a persistent height override; dash state is left alone.
            if (R.stopPlayerHeightOverride) R.stopPlayerHeightOverride();
          } catch (e) {
          }
          try {
            if (R.disableGravKeeper) {
              R.disableGravKeeper();
            }
          } catch (e) {
          }
          if (tried.length) KS_log("enforced denial (" + tried.join(",") + ")");
        };
        KS.begin = function() {
          if (!KS.local) KS.load();
          if (KS.req) return false;
          var now = Date.now();
          if (now < KS.nextTry) return false;
          KS.state = "checking";
          KS.lastTry = now;
          var SU = globalThis.SU;
          if (!SU || typeof SU.get !== "function") {
            KS.fail("no UnityWebRequest helper");
            return false;
          }
          try {
            KS.req = SU.get(REGISTRY_URL);
          } catch (e) {
            KS.fail("get threw: " + e.message);
            return false;
          }
          if (!KS.req) {
            KS.fail("could not build request");
            return false;
          }
          try {
            KS.req.SendWebRequest();
            KS.reqStarted = now;
            KS_log("registry request sent (gen held " + (KS.local.maxGen || 0) + ")");
            return true;
          } catch (e) {
            KS.req = null;
            KS.fail("SendWebRequest threw: " + e.message);
            return false;
          }
        };
        KS.poll = function() {
          if (!KS.req) return;
          var SU = globalThis.SU;
          var done = false;
          try {
            done = !!KS.req.get_isDone();
          } catch (e) {
            KS.fail("isDone threw: " + e.message);
            return;
          }
          if (!done) {
            if (Date.now() - KS.reqStarted > 45e3) KS.fail("timed out after 45s");
            return;
          }
          var code2 = 0;
          try {
            code2 = KS.req.get_responseCode();
          } catch (e) {
          }
          if (!SU.ok(KS.req)) {
            var err = "";
            try {
              var er = KS.req.get_error();
              if (er) err = er.toString();
            } catch (e) {
            }
            KS.dispose();
            KS.fail("HTTP " + code2 + (err ? " " + err : ""));
            return;
          }
          var body = SU.text(KS.req);
          KS.dispose();
          if (!body) {
            KS.fail("empty body");
            return;
          }
          var reg = null;
          try {
            reg = JSON.parse(body);
          } catch (e) {
            KS.fail("registry is not JSON: " + e.message);
            return;
          }
          var res = K.mergeRegistry(KS.local, reg, Date.now(), ISKEY_SECRET);
          if (!res.ok) {
            KS.fail("registry rejected: " + res.note);
            KS.evaluate();
            return;
          }
          KS.local = res.local;
          try {
            KS.save();
          } catch (e) {
            KS.fail("state save failed: " + e.message);
          }
          KS.state = "ok";
          KS.nextTry = Date.now() + FETCH_MS;
          KS_log("registry accepted: " + res.note + " (issued " + Object.keys((reg.issued || {}).length ? reg.issued : {}).length + ", revoked " + Object.keys(reg.revoked || {}).length + ")");
          KS.evaluate();
        };
        KS.dispose = function() {
          try {
            if (KS.req) KS.req.Dispose();
          } catch (e) {
          }
          KS.req = null;
        };
        KS.fail = function(msg) {
          KS.dispose();
          KS.state = "error";
          var n = KS.failN = (KS.failN || 0) + 1;
          KS.nextTry = Date.now() + Math.min(FETCH_MS, 6e4 * (1 << Math.min(n, 5)));
          KS_log("FAILED: " + msg + " (retry in " + Math.round((KS.nextTry - Date.now()) / 1e3) + "s)");
          KS.evaluate();
        };
        KS.check = function() {
          try {
            var Il2Cpp4 = globalThis.Il2Cpp;
            if (Il2Cpp4 && typeof Il2Cpp4.perform === "function") {
              Il2Cpp4.perform(function() {
                try {
                  KS.begin();
                } catch (e) {
                  KS.fail(e.message);
                }
              });
            } else {
              KS.begin();
            }
          } catch (e) {
            KS.fail("check threw: " + e.message);
          }
        };
        try {
          KS.load();
          KS.evaluate();
          KS_check_initial();
          setInterval(function() {
            try {
              KS.poll();
            } catch (e) {
              KS.fail("poll threw: " + e.message);
            }
          }, 750);
          setInterval(function() {
            try {
              KS.evaluate();
            } catch (e) {
            }
          }, 5e3);
          setInterval(function() {
            try {
              KS.check();
            } catch (e) {
            }
          }, 6e4);
          setTimeout(function() {
            try {
              KS.check();
            } catch (e) {
            }
          }, 12e3);
        } catch (e) {
          log("boot failed: " + e.message);
          try {
            KS.allow = false;
            globalThis.ISKEY_ALLOW = false;
          } catch (e2) {
          }
        }
        function KS_check_initial() {
          setTimeout(function() {
            try {
              KS.check();
            } catch (e) {
            }
          }, 4e3);
        }
        var X = globalThis.rpc && globalThis.rpc.exports || null;
        if (X) {
          X.keyStatus = function() {
            if (!KS.local) KS.load();
            if (!KS.decision) KS.evaluate();
            var d = KS.decision || {};
            return JSON.stringify({
              hasKey: !!KS.local.key,
              keyId: K.keyId(KS.local.key),
              key: KS.local.key,
              // so the owner can see/rotate it
              allow: KS.allow,
              code: d.code || "?",
              why: d.why || "",
              until: d.until || null,
              device: KS.local.device || null,
              gen: KS.local.maxGen || 0,
              lastSync: KS.local.lastSync || 0,
              age: KS.local.lastSync ? Math.round((Date.now() - KS.local.lastSync) / 1e3) : null,
              graceHours: Math.round(GRACE_MS / 36e5),
              state: KS.state,
              url: REGISTRY_URL,
              logs: KS.logs.slice(-8)
            });
          };
          X.setKey = function(raw) {
            var r = KS.setKey(raw);
            if (r.ok) {
              KS.evaluate();
              try {
                KS.check();
              } catch (e) {
              }
            }
            return JSON.stringify(r);
          };
          X.checkKey = function() {
            KS.nextTry = 0;
            KS.check();
            return JSON.stringify({ ok: true, state: KS.state });
          };
          X.keyDevice = function() {
            return JSON.stringify({ device: (KS.local || {}).device || null });
          };
          X.setKeyRegistryUrl = function(u) {
            if (typeof u !== "string" || u.indexOf("http") !== 0) return JSON.stringify({ ok: false, err: "bad url" });
            REGISTRY_URL = u;
            KS.nextTry = 0;
            KS.check();
            return JSON.stringify({ ok: true, url: u });
          };
        }
      })();
    }
  });

  // src/entry_unified.js
  if (!(typeof globalThis !== "undefined" && globalThis.Il2Cpp && globalThis.Il2Cpp.domain)) {
    init_dist2();
  }
  require_keysystem();
  require_game_enums();
  require_data_menu();
  require_unity_icall();
  require_wrist_ui();
  require_ISUnified2();
})();
