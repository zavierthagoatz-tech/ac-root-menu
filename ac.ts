// @ts-nocheck
declare const Il2Cpp: any;
declare const XRNode: any;
declare const AnimalCompany: any;

declare var Vector3: any;
declare var Time: any;
declare var NULL2: any;

declare function getInstance(): any;
declare function getGTPlayer(): any;
declare function getTransform(obj: any): any;
declare function getComponent(obj: any, type: any): any;
declare function safeField(obj: any, field: string): any;
declare function Destroy(obj: any): void;

declare var GBOClass: any;
declare var NetPlayer: any;

declare var console: {
	log: (...args: any[]) => void;
	error: (...args: any[]) => void;
	warn: (...args: any[]) => void;
	info: (...args: any[]) => void;
};

declare function setTimeout(handler: (...args: any[]) => void, timeout?: number, ...args: any[]): number;
declare function clearTimeout(id?: number): void;

var prevRightGrab: boolean = false;
var prevLeftGrab: boolean = false;

var prevLeftTrigger: boolean = false;
var prevRightTrigger: boolean = false;

const UnityEngine = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image;
const AssemblyCSharp = Il2Cpp.domain.assembly("AnimalCompany").image;

const Quaternion = UnityEngine.class("UnityEngine.Quaternion");
const identityQuaternion = Quaternion.field("identityQuaternion").value;

const PrefabGen = AssemblyCSharp.class("AnimalCompany.PrefabGenerator");
Il2Cpp.$config.exports = {
	il2cpp_init: () => Il2Cpp.module.findExportByName("RHPGdFlDpeV"),
	il2cpp_init_utf16: () => Il2Cpp.module.findExportByName("ZqZFrrMIfXn"),
	il2cpp_shutdown: () => Il2Cpp.module.findExportByName("POXtJdsJuQK"),
	il2cpp_set_config_dir: () => Il2Cpp.module.findExportByName("TuXePFsmDiA"),
	il2cpp_set_data_dir: () => Il2Cpp.module.findExportByName("QHZPrBeRdao"),
	il2cpp_set_temp_dir: () => Il2Cpp.module.findExportByName("NjFdAeBzOxq"),
	il2cpp_set_commandline_arguments: () => Il2Cpp.module.findExportByName("tMIHmzLnlgI"),
	il2cpp_set_commandline_arguments_utf16: () => Il2Cpp.module.findExportByName("AuDXxTrFDlS"),
	il2cpp_set_config_utf16: () => Il2Cpp.module.findExportByName("lsmMkgAXEaM"),
	il2cpp_set_config: () => Il2Cpp.module.findExportByName("SWAaedMSYDN"),
	il2cpp_set_memory_callbacks: () => Il2Cpp.module.findExportByName("ZnmrlVmf_Ea"),
	il2cpp_memory_pool_set_region_size: () => Il2Cpp.module.findExportByName("vcfRdiIzCLI"),
	il2cpp_memory_pool_get_region_size: () => Il2Cpp.module.findExportByName("b_iFVDCytGP"),
	il2cpp_get_corlib: () => Il2Cpp.module.findExportByName("TDRkWnR_tag"),
	il2cpp_add_internal_call: () => Il2Cpp.module.findExportByName("faYNgLgVDcY"),
	il2cpp_resolve_icall: () => Il2Cpp.module.findExportByName("zpcHS_oOppi"),
	il2cpp_alloc: () => Il2Cpp.module.findExportByName("rGcvFHBQZln"),
	il2cpp_free: () => Il2Cpp.module.findExportByName("sbUHv_DRTpo"),
	il2cpp_array_class_get: () => Il2Cpp.module.findExportByName("gEODLMbVNkP"),
	il2cpp_array_length: () => Il2Cpp.module.findExportByName("viVXFixSxtL"),
	il2cpp_array_get_byte_length: () => Il2Cpp.module.findExportByName("iozzewtdFch"),
	il2cpp_array_new: () => Il2Cpp.module.findExportByName("iOapR_HMljl"),
	il2cpp_array_new_specific: () => Il2Cpp.module.findExportByName("ltQNOPsFIoq"),
	il2cpp_array_new_full: () => Il2Cpp.module.findExportByName("xuFNbIhuvTc"),
	il2cpp_bounded_array_class_get: () => Il2Cpp.module.findExportByName("LwThkypufHW"),
	il2cpp_array_element_size: () => Il2Cpp.module.findExportByName("bismKiTOvty"),
	il2cpp_assembly_get_image: () => Il2Cpp.module.findExportByName("wG_UGRkxHpF"),
	il2cpp_class_enum_basetype: () => Il2Cpp.module.findExportByName("UUxQvBipEju"),
	il2cpp_class_from_system_type: () => Il2Cpp.module.findExportByName("ZovFufPkwov"),
	il2cpp_class_is_inited: () => Il2Cpp.module.findExportByName("wbbefInZWAS"),
	il2cpp_class_is_generic: () => Il2Cpp.module.findExportByName("EkFUUttwzPa"),
	il2cpp_class_is_inflated: () => Il2Cpp.module.findExportByName("UbcTVTZCmpR"),
	il2cpp_class_is_assignable_from: () => Il2Cpp.module.findExportByName("RcBtQMv_EHE"),
	il2cpp_class_is_subclass_of: () => Il2Cpp.module.findExportByName("ZwDvXNAfbGQ"),
	il2cpp_class_has_parent: () => Il2Cpp.module.findExportByName("dTRSqyPeJ_W"),
	il2cpp_class_from_il2cpp_type: () => Il2Cpp.module.findExportByName("iqazIHVLUm_"),
	il2cpp_class_from_name: () => Il2Cpp.module.findExportByName("BTxYOuzwabq"),
	il2cpp_class_get_element_class: () => Il2Cpp.module.findExportByName("jCRMlWtBHxP"),
	il2cpp_class_get_events: () => Il2Cpp.module.findExportByName("dehWmHZzjbx"),
	il2cpp_class_get_fields: () => Il2Cpp.module.findExportByName("DgldnWpTDaV"),
	il2cpp_class_get_nested_types: () => Il2Cpp.module.findExportByName("lFysAYimVXV"),
	il2cpp_class_get_interfaces: () => Il2Cpp.module.findExportByName("xmMePvnWrcN"),
	il2cpp_class_get_properties: () => Il2Cpp.module.findExportByName("UvgyBBRmmtA"),
	il2cpp_class_get_property_from_name: () => Il2Cpp.module.findExportByName("uFHLBJDENwt"),
	il2cpp_class_get_field_from_name: () => Il2Cpp.module.findExportByName("VXPcXSQazYM"),
	il2cpp_class_get_methods: () => Il2Cpp.module.findExportByName("nKJDqspSIRp"),
	il2cpp_class_get_method_from_name: () => Il2Cpp.module.findExportByName("MJPjA_DmwBw"),
	il2cpp_class_get_name: () => Il2Cpp.module.findExportByName("lLHJzAIaEJR"),
	il2cpp_class_get_namespace: () => Il2Cpp.module.findExportByName("ZAFNxXzHXrC"),
	il2cpp_class_get_parent: () => Il2Cpp.module.findExportByName("mPwhsYdqsD_"),
	il2cpp_class_get_declaring_type: () => Il2Cpp.module.findExportByName("ojnvKUIOlGm"),
	il2cpp_class_instance_size: () => Il2Cpp.module.findExportByName("QCTIQAaFtYS"),
	il2cpp_class_num_fields: () => Il2Cpp.module.findExportByName("jxsBYXjm_Xp"),
	il2cpp_class_is_valuetype: () => Il2Cpp.module.findExportByName("FaGumdRWmOO"),
	il2cpp_class_is_blittable: () => Il2Cpp.module.findExportByName("wLKGUmZWsU_"),
	il2cpp_class_value_size: () => Il2Cpp.module.findExportByName("weOaiHvnqGi"),
	il2cpp_class_get_flags: () => Il2Cpp.module.findExportByName("LQV_FzlmS_L"),
	il2cpp_class_is_abstract: () => Il2Cpp.module.findExportByName("Q_WuyBUhNgC"),
	il2cpp_class_is_interface: () => Il2Cpp.module.findExportByName("G_GgbeZskkb"),
	il2cpp_class_array_element_size: () => Il2Cpp.module.findExportByName("giMomUqEzJR"),
	il2cpp_class_from_type: () => Il2Cpp.module.findExportByName("FeJUrtOFIZd"),
	il2cpp_class_get_type: () => Il2Cpp.module.findExportByName("kCMOHmmHNHz"),
	il2cpp_class_get_type_token: () => Il2Cpp.module.findExportByName("MQQUKXluHmW"),
	il2cpp_class_has_attribute: () => Il2Cpp.module.findExportByName("XPnJ_WZVFLC"),
	il2cpp_class_has_references: () => Il2Cpp.module.findExportByName("OKkEgrEvoNk"),
	il2cpp_class_is_enum: () => Il2Cpp.module.findExportByName("sIFSJftppWQ"),
	il2cpp_class_get_image: () => Il2Cpp.module.findExportByName("LaLWUjxawhv"),
	il2cpp_class_get_assemblyname: () => Il2Cpp.module.findExportByName("GLiTCwZiNKp"),
	il2cpp_class_get_rank: () => Il2Cpp.module.findExportByName("RaqKKwzqUCS"),
	il2cpp_class_get_data_size: () => Il2Cpp.module.findExportByName("JarHjSfalCu"),
	il2cpp_class_get_static_field_data: () => Il2Cpp.module.findExportByName("kdGYrHsbXmW"),
	il2cpp_stats_dump_to_file: () => Il2Cpp.module.findExportByName("YRUUgv_FFxV"),
	il2cpp_stats_get_value: () => Il2Cpp.module.findExportByName("ibHTgzGgmT_"),
	il2cpp_domain_get: () => Il2Cpp.module.findExportByName("IazxvqieID_"),
	il2cpp_domain_assembly_open: () => Il2Cpp.module.findExportByName("GGbdxIapcVD"),
	il2cpp_domain_get_assemblies: () => Il2Cpp.module.findExportByName("jwsyQNrsnoS"),
	il2cpp_raise_exception: () => Il2Cpp.module.findExportByName("KqhGYMHB_wf"),
	il2cpp_exception_from_name_msg: () => Il2Cpp.module.findExportByName("aiCqdoczwkJ"),
	il2cpp_get_exception_argument_null: () => Il2Cpp.module.findExportByName("cYEaJzjpfqJ"),
	il2cpp_format_exception: () => Il2Cpp.module.findExportByName("KlzNOwhrOwr"),
	il2cpp_format_stack_trace: () => Il2Cpp.module.findExportByName("txIdwoQm_df"),
	il2cpp_unhandled_exception: () => Il2Cpp.module.findExportByName("xWmLEcxUvfc"),
	il2cpp_native_stack_trace: () => Il2Cpp.module.findExportByName("IAgrpnMTgAI"),
	il2cpp_field_get_name: () => Il2Cpp.module.findExportByName("SvojGzUOUif"),
	il2cpp_field_get_flags: () => Il2Cpp.module.findExportByName("dxHATAnDaZH"),
	il2cpp_field_get_from_reflection: () => Il2Cpp.module.findExportByName("cOmhNFZ_rov"),
	il2cpp_field_get_parent: () => Il2Cpp.module.findExportByName("CXdJYkCVBk_"),
	il2cpp_field_get_object: () => Il2Cpp.module.findExportByName("WIyRlaaiP_J"),
	il2cpp_field_get_offset: () => Il2Cpp.module.findExportByName("RrJcZzUYyeV"),
	il2cpp_field_get_type: () => Il2Cpp.module.findExportByName("JVbZkglacJv"),
	il2cpp_field_get_value: () => Il2Cpp.module.findExportByName("VMIEGfFnjtr"),
	il2cpp_field_get_value_object: () => Il2Cpp.module.findExportByName("NfKRvQIGClS"),
	il2cpp_field_has_attribute: () => Il2Cpp.module.findExportByName("MLl_QKspsGr"),
	il2cpp_field_set_value: () => Il2Cpp.module.findExportByName("svMpPpiAlKx"),
	il2cpp_field_set_value_object: () => Il2Cpp.module.findExportByName("iQQCRDofBIP"),
	il2cpp_field_static_get_value: () => Il2Cpp.module.findExportByName("gTNVm_PIxH_"),
	il2cpp_field_static_set_value: () => Il2Cpp.module.findExportByName("xilxOOmwiTH"),
	il2cpp_field_is_literal: () => Il2Cpp.module.findExportByName("yOigBebTgCg"),
	il2cpp_gc_collect: () => Il2Cpp.module.findExportByName("KDLSjGUTYII"),
	il2cpp_gc_collect_a_little: () => Il2Cpp.module.findExportByName("NgraCaPwXLw"),
	il2cpp_gc_start_incremental_collection: () => Il2Cpp.module.findExportByName("qvxoBfFUraZ"),
	il2cpp_gc_enable: () => Il2Cpp.module.findExportByName("qwgrhwPWwKC"),
	il2cpp_gc_disable: () => Il2Cpp.module.findExportByName("rZLIzvhsdPt"),
	il2cpp_gc_is_disabled: () => Il2Cpp.module.findExportByName("eKxEWFGNfYD"),
	il2cpp_gc_set_mode: () => Il2Cpp.module.findExportByName("KmHolOPLcCD"),
	il2cpp_gc_is_incremental: () => Il2Cpp.module.findExportByName("LJbTLOeEozX"),
	il2cpp_gc_get_max_time_slice_ns: () => Il2Cpp.module.findExportByName("jUx_DMAEJlo"),
	il2cpp_gc_set_max_time_slice_ns: () => Il2Cpp.module.findExportByName("xxWvpxcAGjW"),
	il2cpp_gc_get_used_size: () => Il2Cpp.module.findExportByName("WWjWeRmhhLq"),
	il2cpp_gc_get_heap_size: () => Il2Cpp.module.findExportByName("YwNyZTuSkXX"),
	il2cpp_gc_foreach_heap: () => Il2Cpp.module.findExportByName("OKBZWx_rghN"),
	il2cpp_stop_gc_world: () => Il2Cpp.module.findExportByName("ZiIpwSXHwlD"),
	il2cpp_start_gc_world: () => Il2Cpp.module.findExportByName("rxKiqQI_YYh"),
	il2cpp_gc_alloc_fixed: () => Il2Cpp.module.findExportByName("DMguMPYhXiW"),
	il2cpp_gc_free_fixed: () => Il2Cpp.module.findExportByName("WyWDlzPYZxZ"),
	il2cpp_gchandle_new: () => Il2Cpp.module.findExportByName("VIVgHcQhMUO"),
	il2cpp_gchandle_new_weakref: () => Il2Cpp.module.findExportByName("zkDirKT_Gst"),
	il2cpp_gchandle_get_target: () => Il2Cpp.module.findExportByName("KRTKudeiHFu"),
	il2cpp_gchandle_foreach_get_target: () => Il2Cpp.module.findExportByName("nOmxdjskcib"),
	il2cpp_gc_wbarrier_set_field: () => Il2Cpp.module.findExportByName("TevBuNPZCTr"),
	il2cpp_gc_has_strict_wbarriers: () => Il2Cpp.module.findExportByName("EsKJGvzgMiv"),
	il2cpp_gc_set_external_allocation_tracker: () => Il2Cpp.module.findExportByName("UgcCqeIfNkW"),
	il2cpp_gc_set_external_wbarrier_tracker: () => Il2Cpp.module.findExportByName("OvGGezaygrQ"),
	il2cpp_gchandle_free: () => Il2Cpp.module.findExportByName("CFJhZOMqZsq"),
	il2cpp_object_header_size: () => Il2Cpp.module.findExportByName("LwZXNlIeOGc"),
	il2cpp_array_object_header_size: () => Il2Cpp.module.findExportByName("WNXky_tNfd_"),
	il2cpp_offset_of_array_length_in_array_object_header: () => Il2Cpp.module.findExportByName("jVOzyqmC_Xl"),
	il2cpp_offset_of_array_bounds_in_array_object_header: () => Il2Cpp.module.findExportByName("upTLXHzoIqN"),
	il2cpp_allocation_granularity: () => Il2Cpp.module.findExportByName("UsAEgzTmpNp"),
	il2cpp_unity_liveness_allocate_struct: () => Il2Cpp.module.findExportByName("bctkfehopzE"),
	il2cpp_unity_liveness_calculation_from_root: () => Il2Cpp.module.findExportByName("nhivSNVDElg"),
	il2cpp_unity_liveness_calculation_from_statics: () => Il2Cpp.module.findExportByName("slXBpVqAKGe"),
	il2cpp_unity_liveness_finalize: () => Il2Cpp.module.findExportByName("ulhsYozYqwW"),
	il2cpp_unity_liveness_free_struct: () => Il2Cpp.module.findExportByName("gZLnbUpCIXG"),
	il2cpp_method_get_return_type: () => Il2Cpp.module.findExportByName("aavrgufy_hd"),
	il2cpp_method_get_from_reflection: () => Il2Cpp.module.findExportByName("uvfYCDEXxub"),
	il2cpp_method_get_object: () => Il2Cpp.module.findExportByName("nIyfagXTlVn"),
	il2cpp_method_get_name: () => Il2Cpp.module.findExportByName("AjhqOvkn_ZQ"),
	il2cpp_method_is_generic: () => Il2Cpp.module.findExportByName("oZgzwjUdFDa"),
	il2cpp_method_is_inflated: () => Il2Cpp.module.findExportByName("HFOFjPKUHfs"),
	il2cpp_method_is_instance: () => Il2Cpp.module.findExportByName("_CeXXqKiOcv"),
	il2cpp_method_get_param_count: () => Il2Cpp.module.findExportByName("_YTKMgk_oMt"),
	il2cpp_method_get_param: () => Il2Cpp.module.findExportByName("pmxKSoyfqKL"),
	il2cpp_method_get_class: () => Il2Cpp.module.findExportByName("IiVtHYGahJo"),
	il2cpp_method_has_attribute: () => Il2Cpp.module.findExportByName("ryYtVcqYINp"),
	il2cpp_method_get_declaring_type: () => Il2Cpp.module.findExportByName("uZvBGlzbDBp"),
	il2cpp_method_get_flags: () => Il2Cpp.module.findExportByName("OsKYhiWtndW"),
	il2cpp_method_get_token: () => Il2Cpp.module.findExportByName("C_iraOSLTdi"),
	il2cpp_method_get_param_name: () => Il2Cpp.module.findExportByName("KrPUWNcUUMT"),
	il2cpp_profiler_install: () => Il2Cpp.module.findExportByName("krhFpPpYLHW"),
	il2cpp_profiler_set_events: () => Il2Cpp.module.findExportByName("CUKFCugymIP"),
	il2cpp_profiler_install_enter_leave: () => Il2Cpp.module.findExportByName("rTYvNC_YWYV"),
	il2cpp_profiler_install_allocation: () => Il2Cpp.module.findExportByName("MHHSl_JDsRL"),
	il2cpp_profiler_install_gc: () => Il2Cpp.module.findExportByName("CqY_wexaagL"),
	il2cpp_profiler_install_fileio: () => Il2Cpp.module.findExportByName("iSnfqlIfVwv"),
	il2cpp_profiler_install_thread: () => Il2Cpp.module.findExportByName("YSeSwSfAcpR"),
	il2cpp_property_get_name: () => Il2Cpp.module.findExportByName("EDkar_omCmw"),
	il2cpp_property_get_get_method: () => Il2Cpp.module.findExportByName("GNSwVsKeuHR"),
	il2cpp_property_get_set_method: () => Il2Cpp.module.findExportByName("CPEzVK_igwQ"),
	il2cpp_property_get_parent: () => Il2Cpp.module.findExportByName("SiSDjjidzyy"),
	il2cpp_property_get_flags: () => Il2Cpp.module.findExportByName("bfeCWlXtDHF"),
	il2cpp_object_get_class: () => Il2Cpp.module.findExportByName("DOgQbnTfQJk"),
	il2cpp_object_get_size: () => Il2Cpp.module.findExportByName("BMGhbAdHbQD"),
	il2cpp_object_get_virtual_method: () => Il2Cpp.module.findExportByName("mWXRFHbJTYC"),
	il2cpp_object_new: () => Il2Cpp.module.findExportByName("doriSmGvojT"),
	il2cpp_object_unbox: () => Il2Cpp.module.findExportByName("yMKGQNdAHlR"),
	il2cpp_value_box: () => Il2Cpp.module.findExportByName("hYUrAnGdVdF"),
	il2cpp_monitor_enter: () => Il2Cpp.module.findExportByName("JwYScusxned"),
	il2cpp_monitor_try_enter: () => Il2Cpp.module.findExportByName("RmRSdqjVRPq"),
	il2cpp_monitor_exit: () => Il2Cpp.module.findExportByName("vkxzTnyeTWX"),
	il2cpp_monitor_pulse: () => Il2Cpp.module.findExportByName("wRDfDNlTxGE"),
	il2cpp_monitor_pulse_all: () => Il2Cpp.module.findExportByName("BnBwlspWTbT"),
	il2cpp_monitor_wait: () => Il2Cpp.module.findExportByName("lhEwpAVcsWh"),
	il2cpp_monitor_try_wait: () => Il2Cpp.module.findExportByName("gPVk_G_BtFM"),
	il2cpp_runtime_invoke_convert_args: () => Il2Cpp.module.findExportByName("GxhivcJKtmz"),
	il2cpp_runtime_invoke: () => Il2Cpp.module.findExportByName("zsrjRBECNJp"),
	il2cpp_runtime_class_init: () => Il2Cpp.module.findExportByName("NhwsmQERtSf"),
	il2cpp_runtime_object_init: () => Il2Cpp.module.findExportByName("ziuSrqwuKAM"),
	il2cpp_runtime_object_init_exception: () => Il2Cpp.module.findExportByName("ORHcpVRDTwY"),
	il2cpp_runtime_unhandled_exception_policy_set: () => Il2Cpp.module.findExportByName("JpPYmEovngd"),
	il2cpp_string_length: () => Il2Cpp.module.findExportByName("ZkoCJWTAUfO"),
	il2cpp_string_chars: () => Il2Cpp.module.findExportByName("GIzfZrdHMhU"),
	il2cpp_string_new: () => Il2Cpp.module.findExportByName("HRgkFOUyuMR"),
	il2cpp_string_new_wrapper: () => Il2Cpp.module.findExportByName("eAshRYoMBkZ"),
	il2cpp_string_new_utf16: () => Il2Cpp.module.findExportByName("SOiBrhiRfHd"),
	il2cpp_string_new_len: () => Il2Cpp.module.findExportByName("cQrGDkTXMeE"),
	il2cpp_string_intern: () => Il2Cpp.module.findExportByName("tMVOLUJpVnO"),
	il2cpp_string_is_interned: () => Il2Cpp.module.findExportByName("bsqsWQLgxLy"),
	il2cpp_thread_current: () => Il2Cpp.module.findExportByName("CGnuXoRFaet"),
	il2cpp_thread_attach: () => Il2Cpp.module.findExportByName("lUGHNrQkvfh"),
	il2cpp_thread_detach: () => Il2Cpp.module.findExportByName("mcVVcFP_ZUU"),
	il2cpp_is_vm_thread: () => Il2Cpp.module.findExportByName("SGoaPmofBcu"),
	il2cpp_current_thread_walk_frame_stack: () => Il2Cpp.module.findExportByName("hAcJJyaNLii"),
	il2cpp_thread_walk_frame_stack: () => Il2Cpp.module.findExportByName("uGMfKhkblkc"),
	il2cpp_current_thread_get_top_frame: () => Il2Cpp.module.findExportByName("oPXkTivzHdz"),
	il2cpp_thread_get_top_frame: () => Il2Cpp.module.findExportByName("KmWkkiQmrCT"),
	il2cpp_current_thread_get_frame_at: () => Il2Cpp.module.findExportByName("kZaELwweUVe"),
	il2cpp_thread_get_frame_at: () => Il2Cpp.module.findExportByName("EYIQWoLdKpr"),
	il2cpp_current_thread_get_stack_depth: () => Il2Cpp.module.findExportByName("VBVEwDpAJkW"),
	il2cpp_thread_get_stack_depth: () => Il2Cpp.module.findExportByName("GcmeVgZTARy"),
	il2cpp_set_default_thread_affinity: () => Il2Cpp.module.findExportByName("dLgfBovzXDc"),
	il2cpp_override_stack_backtrace: () => Il2Cpp.module.findExportByName("SzbMMAwKBsl"),
	il2cpp_type_get_object: () => Il2Cpp.module.findExportByName("TzeHEbEbhUC"),
	il2cpp_type_get_type: () => Il2Cpp.module.findExportByName("eFTifRxUjwI"),
	il2cpp_type_get_class_or_element_class: () => Il2Cpp.module.findExportByName("TFmkgepiftI"),
	il2cpp_type_get_name: () => Il2Cpp.module.findExportByName("ZgCmkZONTxM"),
	il2cpp_type_get_assembly_qualified_name: () => Il2Cpp.module.findExportByName("BdYckuUrOkK"),
	il2cpp_type_get_reflection_name: () => Il2Cpp.module.findExportByName("metRmZrrdpW"),
	il2cpp_type_is_byref: () => Il2Cpp.module.findExportByName("cVNwUJsphyK"),
	il2cpp_type_get_attrs: () => Il2Cpp.module.findExportByName("ztucUbpgICK"),
	il2cpp_type_equals: () => Il2Cpp.module.findExportByName("z_PIcVeqCuW"),
	il2cpp_type_is_static: () => Il2Cpp.module.findExportByName("DMQjbktcioz"),
	il2cpp_type_is_pointer_type: () => Il2Cpp.module.findExportByName("pcXJBtSqMHL"),
	il2cpp_image_get_assembly: () => Il2Cpp.module.findExportByName("GZJgBxRNmyI"),
	il2cpp_image_get_name: () => Il2Cpp.module.findExportByName("k_xnMlhFADn"),
	il2cpp_image_get_filename: () => Il2Cpp.module.findExportByName("laYrq_sS_wx"),
	il2cpp_image_get_entry_point: () => Il2Cpp.module.findExportByName("CkrzvzREfgp"),
	il2cpp_image_get_class_count: () => Il2Cpp.module.findExportByName("K_EFGljJRNU"),
	il2cpp_image_get_class: () => Il2Cpp.module.findExportByName("mRDTOgCkc_n"),
	il2cpp_capture_memory_snapshot: () => Il2Cpp.module.findExportByName("mTef_mlWgkA"),
	il2cpp_free_captured_memory_snapshot: () => Il2Cpp.module.findExportByName("WJgljedFKfo"),
	il2cpp_set_find_plugin_callback: () => Il2Cpp.module.findExportByName("wGbCcXIZxVu"),
	il2cpp_register_log_callback: () => Il2Cpp.module.findExportByName("iwVEmLIlCwD"),
	il2cpp_debugger_set_agent_options: () => Il2Cpp.module.findExportByName("CLvqkZoPuOh"),
	il2cpp_is_debugger_attached: () => Il2Cpp.module.findExportByName("UWtwIvjYgfJ"),
	il2cpp_register_debugger_agent_transport: () => Il2Cpp.module.findExportByName("n_AUhqpWwwU"),
	il2cpp_debug_foreach_method: () => Il2Cpp.module.findExportByName("gJNYeLLndiw"),
	il2cpp_debug_get_method_info: () => Il2Cpp.module.findExportByName("CrhHroaDOUp"),
	il2cpp_unity_install_unitytls_interface: () => Il2Cpp.module.findExportByName("ugVbzVPGARG"),
	il2cpp_custom_attrs_from_class: () => Il2Cpp.module.findExportByName("CmZaFnUcNTs"),
	il2cpp_custom_attrs_from_method: () => Il2Cpp.module.findExportByName("nASSsCFTSTG"),
	il2cpp_custom_attrs_from_field: () => Il2Cpp.module.findExportByName("_shPfQFxCUX"),
	il2cpp_custom_attrs_has_attr: () => Il2Cpp.module.findExportByName("QcfVB_CXYFW"),
	il2cpp_custom_attrs_get_attr: () => Il2Cpp.module.findExportByName("lxieCqreiOX"),
	il2cpp_custom_attrs_construct: () => Il2Cpp.module.findExportByName("CtqXDuKWvvW"),
	il2cpp_custom_attrs_free: () => Il2Cpp.module.findExportByName("iYNhpGnsKVF"),
	il2cpp_type_get_name_chunked: () => Il2Cpp.module.findExportByName("rDLvZUlmDFl"),
	il2cpp_class_set_userdata: () => Il2Cpp.module.findExportByName("zwqXRDiwkyv"),
	il2cpp_class_get_userdata_offset: () => Il2Cpp.module.findExportByName("JSZlhJqjnfr"),
	il2cpp_class_for_each: () => Il2Cpp.module.findExportByName("EUWwdtHsMHd"),
	il2cpp_unity_set_android_network_up_state_func: () => Il2Cpp.module.findExportByName("lfoe_jteYJq"),
};
const API_URL = "https://moonylabs.org"

const version = "1.6.5";
let boardMaterial = null;
let buttonClickDelay = 0.0;
let menu: any = null;
let reference: any = null;
let referenceCollider: any = null;

let ramVfxGunEnabled = true;
let vfxGunEnabled = false;
let sfxGunEnabled = false;
let killGunEnabled = false;
let flingGunEnabled = false;
let kickGunEnabled = false;
let teleportGunEnabled = false;
let colorGunEnabled = false;
let spazColorGunEnabled = false;
let prefabGunEnabled = false;
let spawnGunEnabled = false;
let telekinesisGunEnabled = false;

let leftPrimary = false;
let leftSecondary = false;

let rightPrimary = false;
let rightSecondary = false;

let leftGrab = false;
let rightGrab = false;

let leftTrigger = false;
let rightTrigger = false;

let leftStick = false;
let rightStick = false;

let leftStickX = 0.0;
let leftStickY = 0.0;
let rightStickX = 0.0;
let rightStickY = 0.0;

let flingNearMachinesEnabled = false;
let flingCooldown = new Map(); // player -> last fling time

let gunRenderedThisFrame = false;
let GunPointer: any = null;
let GunLine: any = null;

let lastFlingCheckTime = 0;
let cachedTargets: any[] = [];
let lastTargetCacheTime = 0;

let devEnabled = false;
let stashDupeEnabled = false;
let backpackDupeEnabled = false;
let flySpeed = 10.0;
let sellingmachineSpawns: any[] = [];
let QuiverClass: any = null;
let BackpackItemClass: any = null;
let stashAllowMoves = false;
let stashQOLFix = false;
let allowPutGBO = false;
let infAmmo = false;
let noShotgunCooldown = false;
let noLaserOverheat = false;
let infiniteLaserRange = false;
let jellyVal = 0;
let rapidFireEnabled = false;
let autoCockEnabled = false;
let gunColor: any = [0.08, 0.08, 0.08, 0.75];
let localButtonSounds = true;
let negativeHeadSize = false;

let deltaTime = 0.0;
let time = 0.0;
let frameCount = 0;
// pending spawns waiting for GBO to initialize
let pendingSpawnApply: Array<{obj: any, hue: number|null, sat: number|null, scale: number|null, frame: number}> = [];

let ejectDupeValues: any = [1, 2, 5, 10, 25, 64, 100, 128]
let ejectDupeAmount = 1;
let ejectDupeIndex = 0;

let buttonSound = 255;
let btnSoundsDisabled = true;
let LerpMenu = false;
let menuscale = 0.9;

let headSizeValues: any = [1, 2, 5, 10, 15, 20, 25, 50, 0]
let headSizeAmount = 1;
let headSizeIndex = 0;

let soundFileFiles = [
    "1/cust2.mp3",
    "1/vineboom.mp3",
    "1/eclipse.mp3",
    "1/do.mp3",
    "1/fart.mp3",
    "1/cust3.mp3",
    "1/daisybell.mp3",
    "1/16m.mp3",
    "1/feelgood.mp3",
    "1/cust1.mp3",
    "1/taunt.mp3",
    "1/stupid.mp3",
    "1/hl2amb.mp3"
]
let soundFileIndex = 0;

// ── Duplicate Own Rig state ──────────────────────────────────────────────────
const DUPE_RIG_RECORD_SECS  = 5;         // seconds to keep in the ring buffer
const DUPE_RIG_MAX_FRAMES   = 900;       // hard cap (180fps × 5s)
type DupeRigFrame = {
    headPos: any; headRot: any;
    lhPos: any;   lhRot: any;
    rhPos: any;   rhRot: any;
    micActive: boolean;
    timestamp: number;
};
let dupeRigBuffer: DupeRigFrame[] = [];  // ring buffer, newest at end
// DummyPlayerTarget is a real networked prefab (the player avatar mesh),
// so all players in the room can see it.
let dupeRigDummy: any        = null;     // the spawned DummyPlayerTarget NetworkObject
let dupeRigFrames: DupeRigFrame[] = [];  // snapshotted playback frames
let dupeRigPlayIdx: number   = 0;
let dupeRigActive: boolean   = false;
// ────────────────────────────────────────────────────────────────────────────

let previousGhostKey = false;

// Whitelist player selection
let whitelistTarget: any = null;
let whitelistTargetName: string = "None";
let whitelistPlayerIndex: number = 0;
let wlPissTarget: any = null;
let wlRpgTarget: any = null;
let wlEggTarget: any = null;
let wlBoomspearTarget: any = null;
let wlItemTarget: any = null;
let goopSpamDelay: number = 0;
let spamKickInterval: any = null;
let spamKickTimer: number = 0;
let roomLockTimer: number = 0;
let roomLockInterval: any = null;
let spawnedGoopObjects: any[] = [];
let rpcMoneyAllLoopDelay: number = 0;
let jellyTimers: Map<any, number> = new Map();
let previousInvisKey = false;
let previousSoundKey = false;
let previousNoclipKey = false;
let perviousTeleportKey = false;
let perviousShootKey = false;
let perviousSpawnKey = false;
let previoussaaakey = false;
let previousASCIIkey = false;

// Ghost follower state
let isGhostFollowingActive = false;
let currentPlayerIndex = 0;
let lastSwitchTime = 0;
let netPlayers: any[] = [];
//let previousGhostKey = false;
let roomJoinAttempted = false;
let waitingForRoom = false;
let roomCheckInterval: any = null;



let walkPos = null;
let walkNormal = null;

let cachedGhostPos = {
    head: null,
    leftHand: null,
    rightHand: null
};

let closePosition: any = null;
let tagGunDelay = 0.0;
let idGunDelay = 0.0;
let splashDelay = 0.0;
let lagGunDelay = 0.0;
let breakingGame = false;

let scaleVal = 0;
let hueVal = 0;
let satVal = 0;
let hue = 0.0;

let jellywowes = 5.0;

let lastTime = 0.0;
let oldSlide = null;

let leftPlatform: any = null;
let rightPlatform: any = null;
let movementPlatformLeft: any = null;
let movementPlatformRight: any = null;

let fullbirhgtobject: any = null;
let lightEnabled = false;

let checkpoint: any = null;

let visualizer: any[] = [];

let audioManager: any = null;

let mylittleSphere = null;

let lineRenderHolder: any = null;
let isLineRenderQueued = false;
let linePool: any[] = [];

let handTextObj: any = null;

let lvT = null;
let rvT = null;

let buttonNotifications: boolean = true;

let highPunchPower = false;

let bgColor: [number, number, number, number] = [0.2, 0.2, 0.2, 0.2];
let textColor: [number, number, number, number] = [1.0, 1.0, 1.0, 1.0];

let buttonColor: [number, number, number, number] = [0.555, 0.555, 0.555, 0.555];
let buttonPressedColor: [number, number, number, number] = [0.777, 0.777, 0.777, 0.777];

let menuName: string = "N5O menu";
let themeIndex = 0;
let buttonIndex = 0;

let currentNotification: string = "";
let notifactionResetTime: number = 0;

const itemIDs = [
    "item_ac_cola",
	"item_alien_cube",
	"item_precision_rifle",
	"item_rifle_ammo",
	"item_alienblaster",
	"item_alphablade",
	"item_ampbattery",
	"item_ampbattery_mega",
	"item_anti_gravity_grenade",
	"item_apescalibur",
	"item_apple",
	"item_arena_pistol",
	"item_arena_shotgun",
	"item_arrow",
	"item_arrow_bomb",
	"item_arrow_heart",
	"item_arrow_lightbulb",
	"item_arrow_teleport",
	"item_axe",
    "item_axe_blood",
	"item_backpack",
	"item_backpack_black",
	"item_backpack_dragon",
	"item_backpack_fish",
	"item_backpack_gold",
	"item_backpack_green",
	"item_backpack_large_base",
	"item_backpack_large_basketball",
	"item_backpack_large_clover",
	"item_backpack_monkey",
	"item_backpack_pink",
	"item_backpack_realistic",
	"item_backpack_small_base",
	"item_backpack_space",
	"item_backpack_white",
	"item_backpack_with_flashlight",
    "item_backpack_frog",
	"item_bait_beetle",
	"item_bait_fly",
	"item_bait_glowworm",
	"item_bait_magmar_ball",
	"item_bait_monke",
	"item_bait_mouse_trap",
	"item_bait_sardine",
	"item_bait_shell",
	"item_bait_starfish",
	"item_bait_wallet",
	"item_balloon",
	"item_balloon_heart",
	"item_balloon_smiley",
	"item_bamboo_fishing_rod",
	"item_banana",
	"item_banana_chips",
	"item_baseball_bat",
	"item_basic_fishing_rod",
	"item_batterycell_hydra",
	"item_beans",
	"item_big_cup",
	"item_bighead_larva",
	"item_bloodlust_vial",
	"item_blox_cube",
	"item_blox_moon",
	"item_blox_sphere",
	"item_blox_star",
	"item_blox_triangle",
	"item_boombox",
	"item_boombox_fishing",
	"item_boombox_neon",
	"item_boomerang",
	"item_box_fan",
	"item_brain_chunk",
	"item_brainslug_blue",
	"item_brainslug_green",
	"item_brainslug_pink",
	"item_brick",
	"item_broccoli_grenade",
	"item_broccoli_shrink_grenade",
	"item_broom",
	"item_broom_halloween",
	"item_bubble_gun",
	"item_bubble_staff",
	"item_burrito",
	"item_butcherpipe",
    "item_butcherpipe_blood",
	"item_butcherspear",
	"item_butchersword",
    "item_butchersword_blood",
	"item_calculator",
	"item_cardboard_box",
	"item_cardboard_dragon_body",
	"item_cardboard_dragon_head",
	"item_carrot",
	"item_castle_archway",
	"item_castle_awning",
	"item_castle_door",
	"item_castle_roof_topper",
	"item_castle_steps",
	"item_castle_tower",
	"item_castle_turret_topper",
	"item_castle_wall",
	"item_ceo_plaque",
	"item_chakra",
	"item_clapper",
	"item_cluster_grenade",
	"item_coconut_shell",
	"item_cola",
	"item_cola_large",
	"item_company_ration",
	"item_company_ration_heal",
	"item_cracker",
	"item_crate",
	"item_crossbow",
	"item_crossbow_heart",
    "item_crossbow_vampirehunter",
	"item_crowbar",
    "item_crowbar_blood",
	"item_crowbar_gold",
	"item_cube_frame",
	"item_cubetrident",
	"item_cutie_dead",
	"item_d20",
	"item_deadmans_draw",
	"item_deadmans_draw_card",
	"item_deadmans_draw_card_comedy_drama",
	"item_deadmans_draw_comedy_drama",
	"item_deck_of_chances",
	"item_deck_of_chances_card",
	"item_demon_sword",
	"item_disc",
	"item_disposable_camera",
	"item_dna_vial",
	"item_dragons_claw",
	"item_drill",
	"item_drill_fists",
	"item_drill_galaxy",
	"item_drill_neon",
	"item_dwarven_hammer",
    "item_dwarven_hammer_blood",
	"item_dynamite",
	"item_dynamite_cube",
	"item_easter_egg",
	"item_egg",
	"item_egg_easter_blue",
	"item_egg_easter_red",
	"item_egg_easter_yellow",
	"item_electrical_tape",
	"item_energy_axe",
	"item_energy_sword_dual",
	"item_energy_sword_green",
	"item_energy_sword_red",
	"item_eraser",
	"item_eye_googly",
	"item_film_reel",
	"item_finger_board",
	"item_fish_anglerfish",
	"item_fish_big_shark",
	"item_fish_boomfish",
	"item_fish_boot",
	"item_fish_bottled_message",
	"item_fish_carp",
	"item_fish_chewna",
	"item_fish_clam_hookshot",
	"item_fish_cowfish",
	"item_fish_crappie",
	"item_fish_crispie",
	"item_fish_cube",
	"item_fish_diamond_jade_koi",
	"item_fish_dollar_bill",
	"item_fish_dragonfish",
	"item_fish_fishsword",
	"item_fish_ghost_sword",
	"item_fish_gold_fish",
	"item_fish_hydracarp",
	"item_fish_irontusk",
	"item_fish_kissy",
	"item_fish_license_plate",
	"item_fish_magma_carp",
	"item_fish_nebula_fish",
	"item_fish_nutfish",
	"item_fish_pufferfish",
	"item_fish_rainbow_trout",
	"item_fish_redacted",
	"item_fish_rotten_fish",
	"item_fish_salmon",
	"item_fish_salmonster",
	"item_fish_scaldfish",
	"item_fish_seahorse",
	"item_fish_seamine",
	"item_fish_shellfish_shield",
	"item_fish_spicy_salmon",
	"item_fish_teeth",
	"item_fish_triclops",
	"item_fish_tuna",
	"item_fish_yellowcake",
	"item_fishing_terminal_bait_button",
	"item_flamethrower",
	"item_flamethrower_skull",
    "item_flamethrower_skull_blood",
	"item_flamethrower_skull_ruby",
	"item_flaregun",
	"item_flashbang",
	"item_flashlight",
	"item_flashlight_galaxy",
	"item_flashlight_mega",
	"item_flashlight_red",
	"item_flipflop_realistic",
	"item_floppy3",
	"item_floppy5",
	"item_football",
	"item_four_leaf_clover",
	"item_four_leaf_clover_gold",
	"item_four_leaf_radar",
	"item_friend_launcher",
	"item_frying_pan",
	"item_fungi_blue",
	"item_fungi_red",
	"item_gameboy",
	"item_glitched_banana",
	"item_glowing_fishing_rod",
	"item_glowstick",
	"item_goldbar",
	"item_goldcoin",
	"item_goop",
	"item_goopfish",
	"item_grappling_hook",
	"item_grapplinghook",
	"item_great_sword",
	"item_great_sword_galaxy",
	"item_grenade",
	"item_grenade_gold",
	"item_grenade_launcher",
	"item_grimstaff",
	"item_guided_boomerang",
	"item_hammer_candy_cane",
	"item_harddrive",
	"item_hatchet",
	"item_hawaiian_drum",
	"item_healpack",
	"item_heart_chunk",
	"item_heart_gun",
	"item_heartchocolatebox",
	"item_hermes_staff",
	"item_hh_key",
	"item_hookshot",
	"item_hookshot_clam",
	"item_hookshot_galaxy",
	"item_hookshot_gold",
	"item_hookshot_sword",
	"item_hot_cocoa",
	"item_hoverpad",
	"item_hoverpad_galaxy",
	"item_hydra",
	"item_impulse_grenade",
	"item_jetpack",
	"item_joystick",
	"item_joystick_inv_y",
	"item_katana_big",
	"item_katana_medium",
	"item_keycard",
	"item_lance",
	"item_landmine",
	"item_landmine_bee",
	"item_lantern_cny",
	"item_large_banana",
	"item_lava_fishing_rod",
	"item_love_grenade",
	"item_mage_pirate_sword",
	"item_mannequin_arm",
	"item_mannequin_arm_left",
	"item_mannequin_arm_right",
	"item_mannequin_head",
	"item_mannequin_leg",
	"item_mannequin_leg_left",
	"item_mannequin_leg_right",
	"item_mannequin_torso",
	"item_marshmallow_bunny_bomb",
	"item_megaphone",
	"item_metal_ball",
	"item_metal_ball_easter",
	"item_metal_ball_xmas",
	"item_metal_plate",
	"item_metal_plate_small",
	"item_metal_plate_xmas",
	"item_metal_rod",
	"item_metal_rod_curved",
	"item_metal_rod_easter",
	"item_metal_rod_small",
	"item_metal_rod_xmas",
	"item_metal_triangle",
	"item_midipad",
	"item_midipad_animal",
	"item_mining_laser",
    "item_mining_laser_blood",
	"item_mining_laser_orange",
	"item_module_blast_1",
	"item_module_blast_2",
	"item_module_blast_3",
	"item_module_boost_1",
	"item_module_boost_2",
	"item_module_boost_3",
	"item_module_gravity_1",
	"item_module_gun_1",
	"item_module_gun_2",
	"item_module_gun_3",
	"item_module_hull_1",
	"item_module_hull_2",
	"item_module_hull_3",
	"item_module_joust_1",
	"item_module_joust_2",
	"item_module_joust_3",
	"item_module_laser_1",
	"item_module_laser_2",
	"item_module_laser_3",
	"item_module_minigun_1",
	"item_module_minigun_2",
	"item_module_minigun_3",
	"item_module_stasis_1",
	"item_module_tractor_beam_1",
	"item_momboss_box",
	"item_moneygun",
	"item_moonhorror_key",
	"item_moonrock",
	"item_moonrock_cheesy",
	"item_moonrock_friend",
	"item_motor",
	"item_mountain_key",
	"item_mug",
	"item_needle",
	"item_nut",
	"item_nut_drop",
	"item_ogre_hands",
	"item_orange",
	"item_ore_copper_l",
	"item_ore_copper_m",
	"item_ore_copper_s",
	"item_ore_gold_l",
	"item_ore_gold_m",
	"item_ore_gold_s",
	"item_ore_hell",
	"item_ore_silver_l",
	"item_ore_silver_m",
	"item_ore_silver_s",
	"item_painting_canvas",
	"item_paperpack",
	"item_pelican_case",
	"item_pennant_spring",
	"item_pickaxe",
	"item_pickaxe_cny",
	"item_pickaxe_cube",
	"item_pickaxe_realistic",
	"item_pickaxe_realistic_galaxy",
	"item_pickaxe_spacedwarf",
    "item_pickaxe_spacedwarf_blood",
	"item_pinata_bat",
	"item_pineapple",
	"item_pipe",
	"item_pistol_dragon",
    "item_piston",
	"item_plank",
	"item_plank_easter",
	"item_plate_round",
	"item_plunger",
	"item_pogostick",
	"item_police_baton",
	"item_popcorn",
	"item_portable_safe_zone",
	"item_portable_teleporter",
	"item_prop_scanner",
	"item_prune_juice",
	"item_pumpkin_bomb",
	"item_pumpkin_pie",
	"item_pumpkinjack",
	"item_pumpkinjack_small",
	"item_quest_gy_skull",
	"item_quest_gy_skull_special",
	"item_quest_hlal_brain",
	"item_quest_hlal_eyeball",
	"item_quest_hlal_flesh",
	"item_quest_hlal_heart",
	"item_quest_key_graveyard",
	"item_quest_vhs",
	"item_quest_vhs_backlots",
	"item_quest_vhs_basement",
	"item_quest_vhs_cave",
	"item_quest_vhs_circus_day",
	"item_quest_vhs_circus_ext",
	"item_quest_vhs_circus_fac",
	"item_quest_vhs_dam_facility",
	"item_quest_vhs_dam_servers",
	"item_quest_vhs_dark_forest",
	"item_quest_vhs_eden",
	"item_quest_vhs_forest",
	"item_quest_vhs_foundation",
	"item_quest_vhs_graveyard",
	"item_quest_vhs_haunted_house",
	"item_quest_vhs_hell",
	"item_quest_vhs_lab",
	"item_quest_vhs_lake",
	"item_quest_vhs_lobby",
	"item_quest_vhs_megalodon",
	"item_quest_vhs_megalodon_lake",
	"item_quest_vhs_mines",
	"item_quest_vhs_moon",
	"item_quest_vhs_moon_horror_rocket",
	"item_quest_vhs_mountain",
	"item_quest_vhs_mountainbot",
	"item_quest_vhs_mountainshack",
	"item_quest_vhs_mountainvault",
	"item_quest_vhs_obsidianhalls",
	"item_quest_vhs_odd_core",
	"item_quest_vhs_office",
	"item_quest_vhs_office_basement",
	"item_quest_vhs_powerplant_microwave",
	"item_quest_vhs_powerplant_reactorcore",
	"item_quest_vhs_powerplant_security",
	"item_quest_vhs_powerplant_supportfacility",
	"item_quest_vhs_sandbox",
	"item_quest_vhs_sewers",
	"item_quest_vhs_vhs-core",
	"item_quiver",
	"item_quiver_heart",
	"item_radiation_gun",
	"item_radioactive_broccoli",
	"item_radioactive_fishing_rod",
	"item_radioative_fishing_rod",
	"item_randombox_mobloot_big",
	"item_randombox_mobloot_medium",
	"item_randombox_mobloot_small",
	"item_randombox_mobloot_weapons",
	"item_randombox_mobloot_weapons_big",
	"item_randombox_mobloot_zombie",
	"item_randombox_modules",
	"item_rare_card",
	"item_remote_controller",
	"item_repair_wrench",
	"item_revolver",
	"item_revolver_ammo",
	"item_revolver_gold",
	"item_ring_buoy",
	"item_ringmaster_staff",
	"item_robo_monke",
	"item_robot_arm_left",
	"item_robot_arm_left_galaxy",
	"item_robot_arm_right",
	"item_robot_arm_right_galaxy",
	"item_robot_head",
	"item_rope",
	"item_rpg",
	"item_rpg_ammo",
	"item_rpg_ammo_egg",
	"item_rpg_ammo_shoe",
	"item_rpg_ammo_spear",
	"item_rpg_cny",
	"item_rpg_easter",
	"item_rpg_shoe",
	"item_rpg_smshr",
	"item_rpg_spear",
	"item_rubberducky",
	"item_ruby",
	"item_saddle",
	"item_salmoncannon",
	"item_sawblade",
	"item_sawblade_launcher",
	"item_scanner",
	"item_scissors",
	"item_server_pad",
	"item_shadowboss_key",
	"item_shield",
	"item_shield_bones",
	"item_shield_candy_cane",
	"item_shield_galaxy",
	"item_shield_police",
	"item_shield_spartan",
	"item_shield_viking_1",
	"item_shield_viking_2",
	"item_shield_viking_3",
	"item_shield_viking_4",
	"item_shotgun",
	"item_shotgun_ammo",
    "item_shotgun_blood",
	"item_shotgun_gold",
	"item_shotgun_sawed",
	"item_shotgun_viper",
	"item_shovel",
	"item_shredder",
	"item_shrinking_broccoli",
	"item_skipole",
	"item_skishoe",
	"item_skishoe_2",
	"item_skishoe_3",
	"item_skishoe_4",
	"item_sludge",
	"item_snail_friend",
	"item_snowball",
	"item_snowboard",
	"item_snowboard_2",
	"item_snowboard_3",
	"item_snowboard_4",
	"item_snowboard_auto",
    "item_snowboard_blood",
	"item_snowboard_galaxy",
	"item_soccer_ball",
	"item_soccer_goalposts",
	"item_spear_candy_cane",
	"item_spear_spartan",
    "item_spear_spartan_blood",
	"item_special_fishing_rod",
	"item_special_fishing_rod_radar_part",
	"item_special_fishing_rod_with_radar",
	"item_squishy_angler",
	"item_squishy_armstrong",
	"item_squishy_bighead",
	"item_squishy_bomber",
	"item_squishy_chicken",
	"item_squishy_cutie",
	"item_squishy_edenzombie",
	"item_squishy_giantthrower",
	"item_squishy_gold_angler",
	"item_squishy_gold_armstrong",
	"item_squishy_gold_bighead",
	"item_squishy_gold_bomber",
	"item_squishy_gold_chicken",
	"item_squishy_gold_cutie",
	"item_squishy_gold_edenzombie",
	"item_squishy_gold_giantthrower",
	"item_squishy_gold_murderbunny",
	"item_squishy_gold_puppet",
	"item_squishy_gold_redgreen",
	"item_squishy_gold_segway",
	"item_squishy_gold_smiley",
	"item_squishy_murderbunny",
	"item_squishy_puppet",
	"item_squishy_redgreen",
	"item_squishy_segway",
	"item_squishy_smiley",
	"item_squishy_template",
	"item_stapler",
	"item_stash_grenade",
    "item_stake",
	"item_steampunk_clip",
	"item_steampunk_coils_00",
	"item_steampunk_coils_01",
	"item_steampunk_coils_big",
	"item_steampunk_coils_small",
	"item_steampunk_gear_00",
	"item_steampunk_gear_big",
	"item_steampunk_gear_open_big",
	"item_steampunk_gear_open_small",
	"item_steampunk_gear_small",
	"item_steampunk_gear_spikes_big",
	"item_steampunk_gear_spikes_small",
	"item_steampunk_gear_wheels",
	"item_steampunk_lamp",
	"item_steampunk_lightbulb",
	"item_steampunk_redgreen_hand",
	"item_steampunk_scaffolding",
	"item_steampunk_smokestack",
	"item_steampunk_wings",
	"item_steel_beam",
	"item_steel_beam_xmas",
    "item_steelchair",
	"item_stellarsword_blue",
	"item_stellarsword_gold",
	"item_stick_armbones",
	"item_stick_bone",
	"item_sticker_dispenser",
	"item_sticky_dynamite",
	"item_sticky_dynamite_gold",
	"item_stinky_cheese",
	"item_stopwatch",
	"item_tablet",
	"item_tapedispenser",
	"item_tele_grenade",
	"item_tele_pearl",
	"item_teleport_dagger",
	"item_teleport_gun",
	"item_teleport_gun_galaxy",
	"item_theremin",
	"item_timebomb",
	"item_toilet_paper",
	"item_toilet_paper_mega",
	"item_toilet_paper_roll_empty",
	"item_token_circus",
	"item_token_canopy",
	"item_canopy_token",
	"item_token_jackpot",
	"item_jackpot_token",
	"item_canopy_jackpot_token",
	"item_tomato",
	"item_trampoline",
	"item_treestick",
	"item_tripwire_explosive",
	"item_trophy",
	"item_truss",
	"item_truss_easter",
	"item_truss_small",
	"item_truss_xmas",
	"item_turkey_leg",
	"item_turkey_whole",
	"item_ukulele",
	"item_ukulele_gold",
	"item_umbrella",
	"item_umbrella_clover",
	"item_umbrella_squirrel",
	"item_unidentified",
	"item_upsidedown_loot",
	"item_uranium_chunk_l",
	"item_uranium_chunk_m",
	"item_uranium_chunk_s",
	"item_viking_hammer",
	"item_viking_hammer_twilight",
	"item_vuvuzela",
	"item_war_fan",
	"item_water_balloon_blue",
	"item_water_balloon_red",
	"item_water_gun_blue",
	"item_water_gun_red",
	"item_water_massive_super_soaker",
	"item_water_supersoaker_blue",
	"item_water_supersoaker_red",
	"item_wheelhandle",
	"item_wheelhandle_big",
	"item_whoopie",
	"item_wireframe_cube",
	"item_wireframe_gun",
	"item_wireframe_gun_ammo",
	"item_wood_log",
	"item_wood_pallet",
	"item_wood_pallet_easter",
	"item_wyrmpiercer",
	"item_zipline_gun",
	"item_zombie_meat"
];

const prefabIDs: string[] = [
    "RPGRocketShoe",
    "InflatedSmileyBalloon",
    "RaceTrack_Circle",
    "RaceTrack_DAA",
    "Vehicle_Spacebike_B",
    "Vehicle_Spaceship_1",
    "Vehicle_Spaceship_2",
    "Vehicle_Spaceship_3",
    "Vehicle_Spaceship_4",
    "Vehicle_Spaceship_5",
    "Vehicle_Spaceship_6",
    "Vehicle_Spaceship_7",
    "UFO_Easy",
    "UFO_Medium",
    "UFO_Hard",
    "SteamJumpScareManager",
    "AnomalySpawner",
    "Blackhole",
    "Shipwheel",
    "TeleportMachine",
    "FourLeafQuest_FourLeafSpawner",
    "EasterEgg_QuestSpawner",
    "RadarPartSpawner",
    "SimpleKeypadDoor",
    "GiantController_GraveyardBoss_backup",
    "MetaCameraControls",
    "GrenadeProjectile",
    "LaserMirror",
    "mom_pillow",
    "RiggedPlank",
    "SharkScareTriggerObject",
    "Uvula",
    "BaitShopButton_Spawner",
    "NetworkedLever_SecretLeft",
    "CoreTeleporter",
    "LaserSource",
    "LaserSink",
    "grababble_fish_paper_message",
    "AutoDestroyItem_OilSplatter",
    "AutoDestroyItem_Splash0",
    "AutoDestroyItem_Splash1",
    "AutoDestroyItem_Splash2",
    "AutoDestroyItem_Splash3",
    "AutoDestroyItem_Splash4",
    "AutoDestroyItem_Splash5",
    "BarrelBeansDynamic",
    "BarrelBeansStatic",
    "BarrelExplodingDynamic",
    "BarrelExplodingStatic",
    "BarrelOilDynamic",
    "BarrelOilStatic",
    "Basketball",
    "BigBanana",
    "BigHatchdoorNetObject",
    "BigWheelhandleSpawner",
    "BonfireController",
    "BrainPowerPlug",
    "ChoppableTreeManager",
    "ChristmasBox",
    "ChristmasBoxManager",
    "ClawMachineNetObject",
    "DiggableGrave",
    "DummyPlayerTarget",
    "DummyTarget",
    "Duplicator",
    "EscherToyBlockObject",
    "ExplosiveEgg",
    "ExplosiveEggClustered",
    "FlareGunProjectile",
    "FortuneTellerNet",
    "FuelCanisterNetObject",
    "FuelCanisterSpawner",
    "GenericWorldItemSpawner",
    "GiantRockObject",
    "GiantRockObject_Fire",
    "GreenscreenNET",
    "HatchdoorGrabHandle",
    "HatchdoorNetObject",
    "HellAltar",
    "HH_LockedDoor",
    "HingedDoorNetworked",
    "HordeMobController",
    "HordeMobLobbyHandler",
    "InflatedBalloon",
    "InflatedHeartBalloon",
    "ItemSellingMachineController",
    "KeypadDoorNetObject",
    "LakePineapple_Spawner",
    "Landmine",
    "LeaderBoardMonsterKill",
    "LockedDoor_KeySpawner",
    "LockedShippingContainer_Quest",
    "LogQuestItemSpawner",
    "LootLantern",
    "Mausoleum_01",
    "MazeManager",
    "MimicSpawner_CemeteryTile1",
    "MimicSpawner_CemeteryTile3",
    "MomToyBlockObject",
    "MomToyBlockObject_DisappearOnDrop",
    "MountainKey_Spawner",
    "MovieTheater",
    "Net",
    "NetGameTimeManager",
    "NetLootSpawnGroup",
    "NetMobSpawnGroup",
    "NetPlayer",
    "NetSpectator",
    "Pillar_Arched_Broken_01",
    "RamEventNet",
    "remote_controller_receiver",
    "RobotDogRPG",
    "RPGRocket",
    "RPGRocketEgg",
    "RPGRocketSpear",
    "RuinTower_FloatingPlatform",
    "RuinTower_FloatingSmall",
    "ScaffoldTrap",
    "SkiRaceController",
    "Snail_Spawner",
    "SpaceshipTeleporter",
    "SpawnableZipline",
    "Spawner_Key",
    "StickyAnchor",
    "TeleportationManager",
    "ThunderController",
    "TubeMonster",
    "Vehicle_Buggy",
    "VHSQuests_VHSSpawner",
    "WinterFilm_ReelSpawner",
    "SpiderController",
];
let prefabListIndex = 0;

const VFXTypes = {
    None: 255,
    MuzzleFlash_Shotgun: 0,
    MuzzleFlash_FlareGun: 1,
    CrateBreak: 2,
    MuzzleFlash_SmallGun: 3,
    MuzzleFlash_GoldRevolver: 4,
    MuzzleFlash_DragonPistol: 5,
    MuzzleFlash_ViperShotgun: 6,
    Explosion_FlareGun: 32,
    Explosion_Coins: 33,
    Explosion_Nuts: 34,
    Explosion_Keys: 35,
    Explosion_Balloon: 36,
    Explosion_TeleGrenadeSrc: 37,
    Player_Touch_Lava: 38,
    Portal_Teleport: 39,
    Explosion_Coins_Vertical: 40,
    Autumn_Leaves_Burst: 41,
    Explosion_Feathers: 42,
    Explosion_Popcorn: 43,
    Electricity_Small: 44,
    Impact_Flaregun: 64,
    Impact_Snowball: 65,
    Impact_GoldRevolver: 66,
    Impact_MeleeHit: 67,
    Impact_BigGroundHit: 68,
    Impact_MeleeHit_CriticalSmall: 69,
    Impact_MeleeHit_CriticalLarge: 70,
    Impact_MeleeHit_AoE: 71,
    Research_ZiplineAttachDetach: 96,
    Research_Purchase1RP: 97,
    Research_Purchase5RP: 98,
    Research_Purchase10RP: 99,
    Research_PurchaseRPBundle: 100,
    Rope_ZiplineAttachDetach: 110,
    MeatExplosion_1: 128,
    MeatExplosion_2: 129,
    MeatExplosion_Headshot: 130,
    ServerRoomSplash_Small: 160,
    ServerRoomSplash_Big: 161,
    RAMActivationSparks: 162,
    GreenBlink: 170,
    ConfettiBurst: 174,
    Ethereal_Void: 180,
    MomBoss_NailBreak: 181,
    MidAirJump_Fart: 182,
    FuelExplosion: 183
};

const mobIDs: { name: string; id: number }[] = [
    { name: "Angler",             id: 1  },
    { name: "AnglerMad",          id: 2  },
    { name: "Armstrong",          id: 3  },
    { name: "ArmstrongMad",       id: 4  },
    { name: "Banshee",            id: 5  },
    { name: "Bomb",               id: 6  },
    { name: "Bomber",             id: 7  },
    { name: "BomberFlashbang",    id: 8  },
    { name: "BomberMad",          id: 9  },
    { name: "Chicken",            id: 10 },
    { name: "Cyst",               id: 11 },
    { name: "FakeGorilla",        id: 12 },
    { name: "BigHead",            id: 13 },
    { name: "RedGreen",           id: 14 },
    { name: "Phantom",            id: 15 },
    { name: "EvilEye",            id: 16 },
    { name: "GiantThrower",       id: 17 },
    { name: "RedGreenMad",        id: 18 },
    { name: "Spider",             id: 19 },
    { name: "FlyingSwarm",        id: 20 },
    { name: "NextBot",            id: 21 },
    { name: "Segway",             id: 22 },
    { name: "NextBotStatic",      id: 23 },
    { name: "EvilEyePinata",      id: 24 },
    { name: "EvilEyePinataLarge", id: 25 },
    { name: "Lanky",              id: 26 },
    { name: "Blob",               id: 27 },
    { name: "Cutie",              id: 28 },
    { name: "SpiderCave",         id: 29 },
    { name: "ForestMob",          id: 30 },
    { name: "Mimic",              id: 31 },
    { name: "GraveyardBoss",      id: 32 },
    { name: "Ringmaster",         id: 33 },
    { name: "Puppet",             id: 34 },
    { name: "PolypMass",          id: 35 },
    { name: "RobotDog",           id: 36 },
    { name: "Shadow",             id: 37 },
    { name: "Heart",              id: 38 },
    { name: "Slimey",             id: 39 },
    { name: "ShadowBoss",         id: 40 },
    { name: "BigShark",           id: 41 },
    { name: "EdenZombie",         id: 42 },
    { name: "Skinwalker",         id: 43 },
    { name: "YinWorm",            id: 44 },
    { name: "YangWorm",           id: 45 },
    { name: "ArmstrongSpace",     id: 46 },
    { name: "Smiley",             id: 47 },
    { name: "MurderBunnyController", id: 48 },
    { name: "MurderRabbitController", id: 49 },
    { name: "SmileyController_Floating", id: 50 },
    { name: "SlimeyController", id: 51 }
];

const flareGunPrefabs = [
    "ChristmasBox",
    "ItemSellingMachineController",
    "Vehicle_Buggy",
]

const newflareGunPrefabs = [
    "item_crate",
];

let currentFlareGunPrefabIndex = 0;
const allPrefabs = flareGunPrefabs;
const itemPrefabs = itemIDs;
const worldPrefabs = prefabIDs;
let currentItemIndex = 0;
let currentWorldPrefabIndex = 0;
let prefabOrbitCount = 3;
let itemIndex = 0;
let mobIndex = 0;
let mobGunDelay = 0;
let spawnedPersistentMobs: any[] = [];
let persistentMobEntries: any[] = [];
let mobSpawnAsyncBroken = false;
let mobForceStayEnabled = false;
let acMobValidatorBypassEnabled = false;
let acBeforeMobSpawnDelegate: any = null;
let acBeforeMobSpawnDelegateClass: any = null;
let acNetworkObjectSpawnDelegateRef: any = null;
let mobGunDelay2 = 0;
let mobSpawnButtonLatched = false;
let mobSpawnGunTriggerLatched = false;
const acMobIdByName: Record<string, number> = {
    Unidentified: 0, Angler: 1, AnglerController: 1, AnglerMad: 2, AnglerMadController: 2, Armstrong: 3, ArmstrongController: 3, ArmstrongMad: 4, ArmstrongMadController: 4,
    Banshee: 5, BansheeController: 5, Bomb: 6, BombController: 6, Bomber: 7, BomberController: 7, BomberFlashbang: 8, BomberFlashbangController: 8, BomberMad: 9, BomberMadController: 9,
    Chicken: 10, ChickenController: 10, Cyst: 11, CystController: 11, FakeGorilla: 12, FakeGorillaController: 12, BigHead: 13, BigHeadController: 13, RedGreen: 14, RedGreenController: 14,
    Phantom: 15, PhantomController: 15, EvilEye: 16, EvilEyeController: 16, GiantThrower: 17, GiantThrowerController: 17, RedGreenMad: 18, RedGreenMadController: 18,
    Spider: 19, SpiderController: 19, FlyingSwarm: 20, FlyingSwarmController: 20, NextBot: 21, NextBotController: 21, Segway: 22, SegwayController: 22,
    NextBotStatic: 23, NextBotStaticController: 23, EvilEyePinata: 24, EvilEyePinataController: 24, EvilEyePinataLarge: 25, EvilEyePinataLargeController: 25,
    Lanky: 26, LankyController: 26, Blob: 27, BlobController: 27, Cutie: 28, CutieController: 28, SpiderCave: 29, SpiderCaveController: 29, ForestMob: 30, ForestMobController: 30,
    Mimic: 31, MimicController: 31, GraveyardBoss: 32, GraveyardBossController: 32, GiantController_GraveyardBoss: 32, Ringmaster: 33, RingmasterController: 33,
    Puppet: 34, PuppetController: 34, PolypMass: 35, PolypMassController: 35, RobotDog: 36, RobotDogController: 36, Shadow: 37, ShadowController: 37,
    Heart: 38, HeartController: 38, HeartMobController: 38, Slimey: 39, SlimeyController: 39, ShadowBoss: 40, ShadowBossController: 40, BigShark: 41, BigSharkController: 41,
    EdenZombie: 42, EdenZombieController: 42, Skinwalker: 43, SkinwalkerController: 43, YinWorm: 44, YinWormController: 44, YangWorm: 45, YangWormController: 45,
    ArmstrongSpace: 46, Smiley: 47
};
const acMobNameById: Record<number, string> = { 0: "Unidentified", 1: "Angler", 2: "AnglerMad", 3: "Armstrong", 4: "ArmstrongMad", 5: "Banshee", 6: "Bomb", 7: "Bomber", 8: "BomberFlashbang", 9: "BomberMad", 10: "Chicken", 11: "Cyst", 12: "FakeGorilla", 13: "BigHead", 14: "RedGreen", 15: "Phantom", 16: "EvilEye", 17: "GiantThrower", 18: "RedGreenMad", 19: "Spider", 20: "FlyingSwarm", 21: "NextBot", 22: "Segway", 23: "NextBotStatic", 24: "EvilEyePinata", 25: "EvilEyePinataLarge", 26: "Lanky", 27: "Blob", 28: "Cutie", 29: "SpiderCave", 30: "ForestMob", 31: "Mimic", 32: "GraveyardBoss", 33: "Ringmaster", 34: "Puppet", 35: "PolypMass", 36: "RobotDog", 37: "Shadow", 38: "Heart", 39: "Slimey", 40: "ShadowBoss", 41: "BigShark", 42: "EdenZombie", 43: "Skinwalker", 44: "YinWorm", 45: "YangWorm", 46: "ArmstrongSpace", 47: "Smiley" };
const acMobAliases: Record<string, string> = { GiantController: "GiantThrower", GiantGreenController: "GiantThrower", Giant_GreenController: "GiantThrower", GreenGiantController: "GiantThrower", Green_GiantController: "GiantThrower", YanWormController: "YangWorm", YingWormController: "YinWorm", YinYanWormController: "YinWorm", YingYangWormController: "YinWorm", PrototypeSlenderController: "Shadow" };

let huespawner = 0.0;
let saturationspawner = 0.0;
let sizespawner = 0.0;
let jellyspawner = 0.0;



function normalizePlayerToken(value: any): string {
    try {
        if (value == null) return "";
        if (typeof value === "string") return value.trim();
        if (typeof value === "number" || typeof value === "boolean") return String(value).trim();
        if (value.content != null) return String(value.content).trim();
        return String(value).trim();
    } catch(_) { return ""; }
}
function normalizeWhitelistToken(value: any): string {
    return normalizePlayerToken(value).toLowerCase();
}

function getPlayerIdentityInfo(p: any): any {
    const aliases: string[] = [];
    const pushAlias = (value: any) => {
        const token = normalizePlayerToken(value);
        if (!token || token === "?" || aliases.includes(token)) return;
        aliases.push(token);
    };
    try { pushAlias(p.method("get_playerId").invoke()); } catch(_) {}
    try { pushAlias(p.field("_playerId").value); } catch(_) {}
    try { pushAlias(p.method("get_displayName").invoke()); } catch(_) {}
    try { pushAlias(p.field("_displayName").value); } catch(_) {}
    try { pushAlias(p.field("_userID").value); } catch(_) {}
    try { pushAlias(p.method("get_name").invoke()); } catch(_) {}
    try { pushAlias(p.method("ToString").invoke()); } catch(_) {}
    try {
        if (aliases.length === 0) {
            const fallbackName = p.method("get_gameObject").invoke()?.method("get_name").invoke();
            pushAlias(fallbackName);
        }
    } catch(_) {}
    const key = aliases[0] ?? "?";
    const label = aliases.length > 1 ? aliases[1] : key;
    return { key, label, aliases: aliases.length > 0 ? aliases : ["?"] };
}
function readVec3Components(vec) {
    try {
        if (!vec) return [0, 0, 0];
        if (Array.isArray(vec)) return vec;
        return [vec.field("x").value, vec.field("y").value, vec.field("z").value];
    } catch(_) { return [0, 0, 0]; }
}

function normalizeSpawnPos(pos) {
    if (Array.isArray(pos)) return pos;
    if (pos == null) return [0, 0, 0];
    if (typeof pos === "object" && pos.field) {
        try { return [pos.field("x").value, pos.field("y").value, pos.field("z").value]; } catch(_) {}
        try { return readVec3Components(pos); } catch(_) {}
    }
    return [0, 0, 0];
}

let _spawnNullDelegate = undefined;
function getSpawnNullDelegate() {
    if (_spawnNullDelegate === undefined) {
        try {
            // a null OnBeforeSpawned delegate is a null pointer - Il2Cpp.reference() would
            // hand the game the address of a slot, which it then tries to call
            _spawnNullDelegate = ptr(0);
        } catch(_) { _spawnNullDelegate = ptr(0); }
    }
    return _spawnNullDelegate;
}
function resolveItemPrefab(bareID) {
    const bare = String(bareID || "").replace(/^item_prefab\//, "");
    for (const nm of [bare, "item_prefab/" + bare]) {
        try {
            const prefab = PrefabGen.method("GetItemPrefab", 1).invoke(Il2Cpp.string(nm));
            if (prefab && !prefab.isNull?.()) return prefab;
        } catch(_) {}
    }
    return null;
}

function spawnItemFromPrefab(prefab, pos, rot) {
    pos = normalizeSpawnPos(pos);
    const rotation = rot || identityQuaternion;
    const del = getSpawnNullDelegate();
    try {
        const r = PrefabGen.method("SpawnItem", 5)
            .overload("AnimalCompany.GrabbableItemPrefab", "UnityEngine.Vector3", "UnityEngine.Quaternion", "Fusion.NetworkRunner.OnBeforeSpawned", "AnimalCompany.ItemSpawnSource")
            .invoke(prefab, pos, rotation, del, 1);
        if (r && !r.isNull?.()) return r;
    } catch(_) {}
    try {
        const r = PrefabGen.method("SpawnItem", 5).invoke(prefab, pos, rotation, del, 1);
        if (r && !r.isNull?.()) return r;
    } catch(_) {}
    return null;
}

function spawnItemAtPos(bareID, pos, rot) {
    pos = normalizeSpawnPos(pos);
    const rotation = rot || identityQuaternion;
    const del = getSpawnNullDelegate();
    const bare = String(bareID || "").replace(/^item_prefab\//, "");
    const variants = [bare];
    if (bare.indexOf("item_") === 0) variants.push(bare.substring(5));
    variants.push("item_prefab/" + bare);
    for (const name of variants) {
        let r = null;
        try {
            const prefab = PrefabGen.method("GetItemPrefab", 1).invoke(Il2Cpp.string(name));
            if (prefab && !prefab.isNull?.()) {
                r = PrefabGen.method("SpawnItem", 5)
                    .overload("AnimalCompany.GrabbableItemPrefab", "UnityEngine.Vector3", "UnityEngine.Quaternion", "Fusion.NetworkRunner.OnBeforeSpawned", "AnimalCompany.ItemSpawnSource")
                    .invoke(prefab, pos, rotation, del, 1);
            }
        } catch(_) {}
        if (r && !r.isNull?.()) return r;
        try {
            r = PrefabGen.method("SpawnItem", 5)
                .overload("System.String", "UnityEngine.Vector3", "UnityEngine.Quaternion", "Fusion.NetworkRunner.OnBeforeSpawned", "AnimalCompany.ItemSpawnSource")
                .invoke(Il2Cpp.string(name), pos, rotation, del, 1);
        } catch(_) {}
        if (r && !r.isNull?.()) return r;
    }
    return null;
}

let hlSpawnSourceCached = null;
function hlNewSpawnSource() {
    if (hlSpawnSourceCached !== null) return hlSpawnSourceCached;
    try {
        const cls = AssemblyCSharp.class("AnimalCompany.ItemSpawnSource");
        for (const n of ["None", "Unknown", "Debug", "Spawned", "Shop", "Chest", "Gift", "Default"]) {
            try { hlSpawnSourceCached = cls.field(n).value; return hlSpawnSourceCached; } catch(_) {}
        }
    } catch(_) {}
    hlSpawnSourceCached = 0;
    return hlSpawnSourceCached;
}

function hlSpawnItem(name, pos, rot) {
    pos = normalizeSpawnPos(pos);
    const str = typeof name === "string" ? Il2Cpp.string(name) : name;
    const src = hlNewSpawnSource();
    try {
        const r = PrefabGen.method("SpawnItem", 5)
            .overload("System.String", "UnityEngine.Vector3", "UnityEngine.Quaternion", "Fusion.NetworkRunner.OnBeforeSpawned", "AnimalCompany.ItemSpawnSource")
            .invoke(str, pos, rot, getSpawnNullDelegate(), src);
        if (r && !r.isNull?.()) return r;
    } catch(_) {}
    try {
        const r = PrefabGen.method("SpawnItem", 5).invoke(str, pos, rot, NULL2, src);
        if (r && !r.isNull?.()) return r;
    } catch(_) {}
    try {
        PrefabGen.method("SpawnItemAsync", 5)
            .overload("System.String", "UnityEngine.Vector3", "UnityEngine.Quaternion", "Fusion.NetworkObjectSpawnDelegate", "AnimalCompany.ItemSpawnSource")
            .invoke(str, pos, rot, NULL2, src);
    } catch(_) {}
    return null;
}

function hlSpawnItem2(name, pos, rot) {
    pos = normalizeSpawnPos(pos);
    try {
        const prefab = PrefabGen.method("GetItemPrefab", 1).invoke(Il2Cpp.string(name));
        if (!prefab || prefab.isNull?.()) return null;
        const r = PrefabGen.method("SpawnItem", 5)
            .overload("AnimalCompany.GrabbableItemPrefab", "UnityEngine.Vector3", "UnityEngine.Quaternion", "Fusion.NetworkRunner.OnBeforeSpawned", "AnimalCompany.ItemSpawnSource")
            .invoke(prefab, pos, rot, getSpawnNullDelegate(), hlNewSpawnSource());
        if (r && !r.isNull?.()) return r;
    } catch(_) {}
    try {
        const prefab = PrefabGen.method("GetItemPrefab", 1).invoke(Il2Cpp.string(name));
        if (!prefab || prefab.isNull?.()) return null;
        const r = PrefabGen.method("SpawnItem", 5).invoke(prefab, pos, rot, NULL2, hlNewSpawnSource());
        if (r && !r.isNull?.()) return r;
    } catch(_) {}
    return null;
}
function getPlayerName(p: any): string {
    return getPlayerIdentityInfo(p).label;
}
let whitelist: string[] = [];
let whitelistEnabled: boolean = true;
function whitelistHasPlayer(p: any): boolean {
    try {
        const info = getPlayerIdentityInfo(p);
        const realAliases = info.aliases.filter((a: string) => a && a !== "?");
        if (realAliases.length === 0) return false;
        return realAliases.some((alias: string) => whitelist.includes(normalizeWhitelistToken(alias)));
    } catch(_) { return false; }
}
function whitelistAddPlayer(p: any): string {
    const info = getPlayerIdentityInfo(p);
    for (const alias of info.aliases) {
        const token = normalizeWhitelistToken(alias);
        if (token && token !== "?" && !whitelist.includes(token)) whitelist.push(token);
    }
    return info.label;
}
function whitelistRemovePlayer(p: any): string {
    const info = getPlayerIdentityInfo(p);
    const removeSet = info.aliases.map((alias: string) => normalizeWhitelistToken(alias));
    whitelist = whitelist.filter(entry => !removeSet.includes(normalizeWhitelistToken(entry)));
    return info.label;
}
// ─────────────────────────────────────────────────────────────────────────────
((() => {
setTimeout(() => Il2Cpp.perform(() => {
    // ── tolerant lookups ────────────────────────────────────────────────────
    // One missing assembly/class used to throw right here, which aborted the whole
    // perform body: the menu still rendered but the button hook (and everything
    // else below) never installed, so nothing worked. Missing things resolve to
    // null now and only break the feature that needs them.
    const szTryImg = (name: string): any => {
        try { const a = Il2Cpp.domain.tryAssembly(name); return a ? a.image : null; } catch (_) { return null; }
    };
    const szTryCls = (img: any, name: string): any => {
        try { return img ? img.tryClass(name) : null; } catch (_) { return null; }
    };
    const szCls = (name: string): any => {
        try { return AssemblyCSharp.tryClass(name); } catch (_) { return null; }
    };

    // A class that this build does not have (renamed / stripped) used to throw at the
    // point where it was looked up, which aborted script init and left the menu dead.
    // Hand back a no-op stub instead: only the feature that needs the class stops.
    // Plain objects only - this runtime has no Proxy/Object.keys.
    const szMissing = new Map<string, any>();
    function szMissingClass(name: string): any {
        const hit = szMissing.get(name);
        if (hit) return hit;
        const noop = function () { return stub; };
        const stub: any = {
            name: "missing:" + name,
            methods: [],
            fields: [],
            isEnum: false,
            isValueType: false,
            isGeneric: false,
            isStatic: false,
            isNull: function () { return true; },
        };
        stub.handle = noop;
        stub.type = stub;
        stub.class = stub;
        stub.field = noop;
        stub.method = noop;
        stub.bind = function () { return stub; };
        stub.overload = function () { return stub; };
        stub.overloads = function () { return []; };
        stub.invoke = function () { return null; };
        stub.invokeRaw = function () { return null; };
        stub.new = function () { return stub; };
        stub.inflate = function () { return stub; };
        szMissing.set(name, stub);
        return stub;
    }
    function szWrapImageClass(img: any): void {
        if (!img || img.__szWrapped) return;
        try {
            const orig = img.class.bind(img);
            img.class = function (n: string) {
                try { const c = orig(n); if (c) return c; } catch (_) {}
                console.error("[sz] class not in this build: " + n + " (stubbed)");
                return szMissingClass(n);
            };
            img.__szWrapped = true;
        } catch (_) {}
    }

    const images: any = {
        "AnimalCompany": Il2Cpp.domain.assembly("AnimalCompany").image,
        "UnityEngine.CoreModule": Il2Cpp.domain.assembly("UnityEngine.CoreModule").image,
        "UnityEngine.PhysicsModule": szTryImg("UnityEngine.PhysicsModule"),
        "UnityEngine.UIModule": szTryImg("UnityEngine.UIModule"),
        "UnityEngine.UI": szTryImg("UnityEngine.UI"),
        "UnityEngine.TextRenderingModule": szTryImg("UnityEngine.TextRenderingModule"),
        //"PhotonUnityNetworking": Il2Cpp.domain.assembly("PhotonUnityNetworking").image,
        "PhotonFusionNetworking": Il2Cpp.domain.assembly("Fusion.Runtime").image,
        "PhotonFusionNetworkingRealtime": szTryImg("Fusion.Realtime"),
        "Unity.TextMeshPro": szTryImg("Unity.TextMeshPro") || szTryImg("Unity.TextMeshPro.dll"),
        "UnityEngine.XRModule": szTryImg("UnityEngine.XRModule"),
        "UnityEngine.UnityWebRequestModule": szTryImg("UnityEngine.UnityWebRequestModule"),
        "UnityEngine.AudioModule": szTryImg("UnityEngine.AudioModule")
    };

    // Const lookups made directly via .class() must not throw either: wrap the images
    // this script reads through so a missing class becomes a stub and init continues.
    try { szWrapImageClass(images["AnimalCompany"]); } catch (_) {}
    try { szWrapImageClass(images["UnityEngine.CoreModule"]); } catch (_) {}
    try { szWrapImageClass(images["PhotonFusionNetworking"]); } catch (_) {}
    try { szWrapImageClass(images["UnityEngine.PhysicsModule"]); } catch (_) {}
    try { szWrapImageClass(images["UnityEngine.UI"]); } catch (_) {}
    try { szWrapImageClass(images["UnityEngine.UIModule"]); } catch (_) {}
    try { szWrapImageClass(images["UnityEngine.TextRenderingModule"]); } catch (_) {}
    try { szWrapImageClass(images["UnityEngine.XRModule"]); } catch (_) {}
    try { szWrapImageClass(images["UnityEngine.AudioModule"]); } catch (_) {}
    try { szWrapImageClass(images["UnityEngine.UnityWebRequestModule"]); } catch (_) {}
    try { szWrapImageClass(images["Unity.TextMeshPro"]); } catch (_) {}
    try { szWrapImageClass(images["PhotonFusionNetworkingRealtime"]); } catch (_) {}

    const AssemblyCSharp = images["AnimalCompany"];
    const QuiverClass = szCls("AnimalCompany.Quiver");
    const UnityEngineCore = images["UnityEngine.CoreModule"];
    const UnityEnginePhysics = images["UnityEngine.PhysicsModule"];
    const UnityEngineUI = images["UnityEngine.UI"];
    const ParticleManager = szCls("AnimalCompany.ParticleManager");
    const ParticleManagerClass = ParticleManager;
    const BackpackItemClass = szCls("AnimalCompany.BackpackItem");
    const UnityEngineUIModule = images["UnityEngine.UIModule"];
    
    const UnityEngineTextRendering = images["UnityEngine.TextRenderingModule"];
    //const PhotonUnityNetworking = images["PhotonUnityNetworking"];
    const PhotonFusionNetworking = images["PhotonFusionNetworking"];
    const PhotonFusionNetworkingRealtime = images["PhotonFusionNetworkingRealtime"];
    const UnityTextMeshPro = images["Unity.TextMeshPro"];
    const UnityEngineXR = images["UnityEngine.XRModule"];
    const UnityEngineWebRequestModule = images["UnityEngine.UnityWebRequestModule"]; // again im not sending u files just use my damn webiste
    const UnityEngineAudio = images["UnityEngine.AudioModule"]

    //const ControllerInputPoller = AssemblyCSharp.class("ControllerInputPoller").field("instance").value;
    //const GorillaTaggerClass = AssemblyCSharp.class("GorillaTagger");
    const GTPlayerClass = szCls("AnimalCompany.GorillaLocomotion");
    const PickupManager     = szCls("AnimalCompany.PickupManager");
    const ItemSellingMachineController = szCls("AnimalCompany.ItemSellingMachineController");
    const PCClass = szCls("AnimalCompany.PlayerController");
    const GBOClass = szCls("AnimalCompany.GrabbableObject");
    const GBIClass = szCls("AnimalCompany.GrabbableItem");
    const GIECClass = szCls("AnimalCompany.GameplayItemEquippingConfig");
    const NetPlayer = szCls("AnimalCompany.NetPlayer");
    const PrefabGen = szCls("AnimalCompany.PrefabGenerator");
    const SFXManager = szCls("AnimalCompany.SFXManager")
	const DamageSourceInfoClass = szCls("AnimalCompany.DamageSourceInfo");

// ====================== ANTI-RPC + SPAWN HELPERS ======================
let antiRpcBlock = false;
let antiRpcBlockHooksInstalled = false;
let _rpcBlockMasterEnabled = false;
let _selfRPCBypass = false;

function selfRPC(fn: any) {
    _selfRPCBypass = true;
    try { fn(); } finally { _selfRPCBypass = false; }
}

// The game has used both spellings for the "is this my NetPlayer" member; probe once and cache
// which one resolves instead of assuming getIsMine (a C# property IsMine compiles to get_IsMine).
let acIsMineMethod = "";
let acIsMineField = "";
function szRefNum(v: any): number {
    if (v === null || v === undefined) return NaN;
    if (typeof v === "number") return v;
    try {
        if (typeof v === "object") {
            for (const f of ["_value", "value__", "_index", "index", "RawEncoded", "_rawValue", "rawValue", "playerId", "_playerId", "PlayerId", "_id", "id"]) {
                try { const x = v.field(f).value; if (typeof x === "number") return x; } catch (_) {}
            }
        }
    } catch (_) {}
    return NaN;
}
function isMine(self: any) {
    if (!self) return false;
    try { if (self.isNull && self.isNull()) return false; } catch (_) {}
    if (acIsMineMethod) {
        try { return !!self.method(acIsMineMethod, 0).invoke(); } catch (_) { acIsMineMethod = ""; }
    }
    if (acIsMineField) {
        try { return !!self.field(acIsMineField).value; } catch (_) { acIsMineField = ""; }
    }
    for (const n of ["getIsMine", "get_IsMine", "get_isMine", "get_IsLocal", "get_isLocal", "get_IsLocalPlayer", "get_isLocalPlayer", "IsMine", "isMine"]) {
        try { const v = self.method(n, 0).invoke(); acIsMineMethod = n; return !!v; } catch (_) {}
    }
    for (const n of ["IsMine", "isMine", "_isMine", "isLocal", "_isLocal", "isLocalPlayer", "_isLocalPlayer", "isOwner", "_isOwner"]) {
        try { const v = self.field(n).value; if (v !== null && v !== undefined) { acIsMineField = n; return !!v; } } catch (_) {}
    }
    // last resort: compare the player's PlayerRef-like member with the runner's LocalPlayer
    try {
        const run = szFusionRunner();
        const meNum = run ? szRefNum(run.method("get_LocalPlayer", 0).invoke()) : NaN;
        if (!isNaN(meNum)) {
            for (const f of ["playerRef", "_playerRef", "PlayerRef", "playerID", "_playerID", "playerId", "_playerId", "player", "_player", "ownerId", "_ownerId", "inputAuthority", "_inputAuthority"]) {
                try {
                    const n = szRefNum(self.field(f).value);
                    if (!isNaN(n) && n === meNum) return true;
                } catch (_) {}
            }
        }
    } catch (_) {}
    return false;
}

function shouldBlock(self: any) {
    return isMine(self) && !_selfRPCBypass;
}

let itemSpawnSourceDefault: any = null;

function getItemSpawnSourceDefault(): any {
    if (itemSpawnSourceDefault !== null) return itemSpawnSourceDefault;
    try {
        const ItemSpawnSource = AssemblyCSharp.class("AnimalCompany.ItemSpawnSource");
        const candidates = ["None", "Unknown", "Debug", "Spawned", "Shop", "Chest", "Gift", "Default"];
        for (const candidate of candidates) {
            try {
                itemSpawnSourceDefault = ItemSpawnSource.field(candidate).value;
                return itemSpawnSourceDefault;
            } catch(e) {}
        }
    } catch(e) {}
    itemSpawnSourceDefault = 0;
    return itemSpawnSourceDefault;
}

function spawnItemAsync(itemID: string, pos: any, rot: any = null): void {
    try {
        szSpawnItemNow(itemID, pos || zeroVector, rot || identityQuaternion, szRollLook());
    } catch (e) {
        console.error("[Spawn Failed]", e);
    }
}

function spawnItem(itemID: string, pos: any = null, hue: number | null = null, sat: number | null = null, scale: number | null = null) {
    return szSpawnItemNow(itemID, pos || zeroVector, identityQuaternion, { hue, sat, scale });
}

function spawnPrefab(prefabName: string, pos: any = null, rot: any = null) {
    return szNetSpawn(prefabName, pos || zeroVector, rot || identityQuaternion, szRollLook());
}

function spawnMob(mobNameOrId: string | number, pos: any = null, rot: any = null) {
    return szSpawnMobNow(mobNameOrId, pos || zeroVector, rot || identityQuaternion, szRollLook());
}

function installAntiRpcBlockHooks() {
    if (antiRpcBlockHooksInstalled) return;

    try {
        const NetPlayer = AssemblyCSharp.class("AnimalCompany.NetPlayer");

        // Block force scale / stun
        const applyBuff = NetPlayer.method("RPC_ApplyBuff");
        applyBuff.implementation = function (this: any, ...args: any[]) {
            if (antiRpcBlock && shouldBlock(this)) {
                console.log("[AntiRPC] Blocked force buff/scale");
                return;
            }
            return applyBuff.invokeRaw(this.handle, ...args);
        };

        // Block forced teleport
        const rpcTeleport = NetPlayer.method("RPC_Teleport");
        rpcTeleport.implementation = function (this: any, ...args: any[]) {
            if (antiRpcBlock && shouldBlock(this)) {
                console.log("[AntiRPC] Blocked forced teleport");
                return;
            }
            return rpcTeleport.invokeRaw(this.handle, ...args);
        };

        console.log("[AntiRPC] Basic hooks installed successfully");
        antiRpcBlockHooksInstalled = true;

    } catch (e) {
        console.error("[AntiRPC] Failed to install hooks:", e);
    }
}
// =====================================================================
    const NetworkObjectClass = PhotonFusionNetworking.class("Fusion.NetworkObject");
    const NetworkTransformClass = PhotonFusionNetworking.class("Fusion.NetworkTransform");
    const FusionPlayerClass = PhotonFusionNetworking.class("Fusion.PlayerRef");
    //const NetworkPlayer = Fusion.class("NetworkPlayer");
    const NManager = AssemblyCSharp.class("AnimalCompany.NetworkManager");
    //const VRRig = AssemblyCSharp.class("VRRig");
    //const GorillaNot = AssemblyCSharp.class("GorillaNot");
    //const GorillaParentClass = AssemblyCSharp.class("GorillaParent");
    //const NetworkSystemClass = AssemblyCSharp.class("NetworkSystem");
    const GorillaReportButton = AssemblyCSharp.class("AnimalCompany.ComputerTerminalKey");
    const ACTerminal = AssemblyCSharp.class("AnimalCompany.ComputerTerminalView");
    //const FreeHoverboardManager = AssemblyCSharp.class("FreeHoverboardManager").method("get_instance").invoke();
    //const GameMode = AssemblyCSharp.class("GorillaGameModes.GameMode");
    //const FriendshipGroupDetection = AssemblyCSharp.class("GorillaTagScripts.FriendshipGroupDetection").method("get_Instance").invoke();
    //const GorillaVelocityTracker = AssemblyCSharp.class("GorillaLocomotion.Climbing.GorillaVelocityTracker");
    //const PhotonNetwork = PhotonUnityNetworking.class("Photon.Pun.PhotonNetwork");
    //const RpcTarget = PhotonUnityNetworking.class("Photon.Pun.RpcTarget");
    const InputDevices = UnityEngineXR.class("UnityEngine.XR.InputDevices");    
    const CommonUsages = UnityEngineXR.class("UnityEngine.XR.CommonUsages");

    const israpidfire = false;
    const itemGunDelay = 0;
    // NOTE: `time` is the outer let declared at module scope — do NOT re-declare it here.
    const GameObject = UnityEngineCore.class("UnityEngine.GameObject");
    const Object = UnityEngineCore.class("UnityEngine.Object");
    const SystemObject = Il2Cpp.corlib.class("System.Object");
    const NullableDef = Il2Cpp.corlib.class("System.Nullable`1"); // Generic Nullable<T>
    const Int32Type = Il2Cpp.corlib.class("System.Int32");       // The T in Nullable<T>
    const null2 = NullableDef.inflate(Int32Type);          // Nullable<Int32>
    // A real null for old PrefabGen.SpawnItem(4) / delegate params. Il2Cpp.reference() is a
    // pointer-to-slot (out/ref), which the native side treats as garbage, not null.
    const NULL = ptr(0);

    const Thread = Il2Cpp.corlib.class("System.Threading.Thread");
    const Vector3 = UnityEngineCore.class("UnityEngine.Vector3");
    const Vector2 = UnityEngineCore.class("UnityEngine.Vector2");
let cachedVec2FeatureMethod: any = null;
function getVec2FeatureMethod(device: any): any {
    if (cachedVec2FeatureMethod) return cachedVec2FeatureMethod;
    const candidates = device.method("TryGetFeatureValue").overloads();
    for (const m of candidates) {
        try {
            const params = m.parameters;
            if (params.length === 2 && params[1].type.name.includes("Vector2")) {
                cachedVec2FeatureMethod = m;
                return m;
            }
        } catch (_) {}
    }
    return null;
}
let cachedBoolFeatureMethod: any = null;
function getBoolFeatureMethod(device: any): any {
    if (cachedBoolFeatureMethod) return cachedBoolFeatureMethod;
    try {
        for (const m of device.method("TryGetFeatureValue").overloads()) {
            try {
                const params = m.parameters;
                if (params.length === 2 && /Boolean/.test(String(params[1].type.name))) {
                    cachedBoolFeatureMethod = m;
                    return m;
                }
            } catch (_) {}
        }
    } catch (_) {}
    return null;
}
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
    const Light = UnityEngineCore.class("UnityEngine.Light");
    const AudioSource = szTryCls(UnityEngineAudio, "UnityEngine.AudioSource");

    // module classes: a stripped/renamed type must not abort the whole script
    const MeshCollider = szTryCls(UnityEnginePhysics, "UnityEngine.MeshCollider");
    const BoxCollider = szTryCls(UnityEnginePhysics, "UnityEngine.BoxCollider");
    const Collider = szTryCls(UnityEnginePhysics, "UnityEngine.Collider");
    const Rigidbody = szTryCls(UnityEnginePhysics, "UnityEngine.Rigidbody");
    const Physics = szTryCls(UnityEnginePhysics, "UnityEngine.Physics");
    const Ray = szTryCls(UnityEngineCore, "UnityEngine.Ray");
    const RaycastHit = szTryCls(UnityEnginePhysics, "UnityEngine.RaycastHit");

    const Canvas = szTryCls(UnityEngineUIModule, "UnityEngine.Canvas");
    const CanvasScaler = szTryCls(UnityEngineUI, "UnityEngine.UI.CanvasScaler");
    const GraphicRaycaster = szTryCls(UnityEngineUI, "UnityEngine.UI.GraphicRaycaster");
    const Text = szTryCls(UnityEngineUI, "UnityEngine.UI.Text");
    const Font = szTryCls(UnityEngineTextRendering, "UnityEngine.Font");

    const TextMeshPro = szTryCls(UnityTextMeshPro, "TMPro.TextMeshPro");

    const UnityWebRequest = szTryCls(UnityEngineWebRequestModule, "UnityEngine.Networking.UnityWebRequest"); // if ur still reading dont ddos me :(

    const DownloadHandlerBuffer = szTryCls(UnityEngineWebRequestModule, "UnityEngine.Networking.DownloadHandlerBuffer"); // okay bye EDIT: how dare you ac devs, you stripped DownloadHandlerAudioClip and ruined my genius idea :(

    //const GorillaTagger = GorillaTaggerClass.field("_instance").value;
    //const GorillaParent = GorillaParentClass.field("instance").value;
    //const GorillaNotInst = GorillaNot.field("instance").value;
    //const NetworkSystem = NetworkSystemClass.field("Instance").value;

    //const LocalRig = GorillaTagger.field("offlineVRRig").value;
    let myNP = null;
    // ── robust lookups ──────────────────────────────────────────────────────
    // The game exposes its singletons through properties or backing fields whose
    // names change between builds. Probe every shape and fall back to an actual
    // scene search for the component instead of trusting one field name.
    function szAlive(v: any): boolean {
        if (v === null || v === undefined) return false;
        if (typeof v === "object") {
            try { if (typeof v.isNull === "function" && v.isNull()) return false; } catch (_) {}
        }
        return true;
    }
    function szStaticAny(klass: any, names: string[]): any {
        if (!klass) return null;
        for (const n of names) {
            const cap = n.charAt(0).toUpperCase() + n.slice(1);
            for (const g of ["get_" + n, "get_" + cap]) {
                try { const v = klass.method(g, 0).invoke(); if (szAlive(v)) return v; } catch (_) {}
            }
            for (const f of [n, "_" + n, "_" + n.toLowerCase(), "<" + cap + ">k__BackingField"]) {
                try { const v = klass.field(f).value; if (szAlive(v)) return v; } catch (_) {}
            }
        }
        return null;
    }
    function szObjAny(obj: any, names: string[]): any {
        if (!szAlive(obj)) return null;
        for (const n of names) {
            const cap = n.charAt(0).toUpperCase() + n.slice(1);
            for (const g of [n, "get_" + n, "get_" + cap]) {
                try { const v = obj.method(g, 0).invoke(); if (szAlive(v)) return v; } catch (_) {}
            }
            for (const f of [n, "_" + n, "_" + n.toLowerCase(), "<" + cap + ">k__BackingField"]) {
                try { const v = obj.field(f).value; if (szAlive(v)) return v; } catch (_) {}
            }
        }
        return null;
    }
    function szObjectsOf(klass: any): any[] {
        const out: any[] = [];
        if (!klass) return out;
        const grab = (arr: any) => {
            let n = 0;
            try { n = arr ? (typeof arr.length === "number" ? arr.length : 0) : 0; } catch (_) { n = 0; }
            for (let i = 0; i < n && i < 512; i++) {
                try { const o = arr.get ? arr.get(i) : arr[i]; if (szAlive(o)) out.push(o); } catch (_) {}
            }
        };
        try { grab(Object.method("FindObjectsOfType", 0).inflate(klass).invoke()); } catch (_) {}
        if (!out.length) { try { grab(Object.method("FindObjectsByType", 1).inflate(klass).invoke(0)); } catch (_) {} }
        if (!out.length) { try { grab(Object.method("FindObjectsOfType", 1).invoke(klass.type)); } catch (_) {}
        }
        // last resort: Resources.FindObjectsOfTypeAll(Type) also sees inactive objects
        if (!out.length) { try { grab(Resources.method("FindObjectsOfTypeAll", 1).invoke(klass.type)); } catch (_) {} }
        return out;
    }
    let szPgInstC: any = null;
    function szPrefabGenInst(): any {
        if (szAlive(szPgInstC)) return szPgInstC;
        szPgInstC = null;
        try { const v = szStaticAny(PrefabGen, ["instance", "Instance"]); if (szAlive(v)) { szPgInstC = v; return v; } } catch (_) {}
        try { const a = szObjectsOf(PrefabGen); if (a.length) { szPgInstC = a[0]; return a[0]; } } catch (_) {}
        return null;
    }
    let szRunnerC: any = null, szRunnerCAt = 0;
    function szFusionRunner(): any {
        const wall = Date.now();
        if (szAlive(szRunnerC) && wall - szRunnerCAt < 1000) return szRunnerC;
        let run: any = null;
        try { const pg = szPrefabGenInst(); if (pg) run = szObjAny(pg, ["runner", "Runner", "networkRunner"]); } catch (_) {}
        if (!szAlive(run)) {
            try {
                const nm = szStaticAny(NManager, ["instance", "Instance"]);
                if (nm) run = szObjAny(nm, ["runner", "Runner", "networkRunner"]);
            } catch (_) {}
        }
        if (!szAlive(run)) { try { run = szStaticAny(SFXManager, ["_currentRunner", "currentRunner"]); } catch (_) {} }
        if (!szAlive(run)) {
            try {
                const cls = PhotonFusionNetworking.tryClass("Fusion.NetworkRunner");
                if (cls) {
                    for (const r of szObjectsOf(cls)) {
                        let running = false;
                        try { running = !!r.method("get_IsRunning", 0).invoke(); } catch (_) { running = true; }
                        if (running) { run = r; break; }
                        if (!run) run = r;
                    }
                }
            } catch (_) {}
        }
        if (szAlive(run)) { szRunnerC = run; szRunnerCAt = wall; return run; }
        szRunnerC = null;
        return null;
    }
    // "am I actually in a room?" - not "is there a runner object". The old check read a
    // private _cloudServices field, which is gone in some builds, so being in a room
    // looked like being out of one. Cheap to call every tick.
    function szInRoom(): boolean {
        const run = szFusionRunner();
        if (!szAlive(run)) return false;
        try { if (run.method("get_IsRunning", 0).invoke() === false) return false; } catch (_) {}
        try {
            const cs = szObjAny(run, ["_cloudServices", "cloudServices"]);
            if (cs) { try { return !!cs.method("get_IsInRoom", 0).invoke(); } catch (_) {} }
        } catch (_) {}
        try { if (run.method("get_IsInRoom", 0).invoke()) return true; } catch (_) {}
        try { const si = szObjAny(run, ["SessionInfo", "_sessionInfo"]); if (si) { const ok = si.method("get_IsValid", 0).invoke(); if (ok) return true; } } catch (_) {}
        // fall back to what actually matters: a local player exists and the runner runs
        try { if (szAlive(run.method("get_LocalPlayer", 0).invoke())) return true; } catch (_) {}
        return szAlive(szLocalNP());
    }
    function szFusionConfig(run: any): any {
        if (!szAlive(run)) return null;
        return szObjAny(run, ["config", "_config"]);
    }
    function szRunnerSources(run: any): any {
        try {
            const cfg = szFusionConfig(run);
            if (!cfg) return null;
            const table = szObjAny(cfg, ["PrefabTable", "_prefabTable"]);
            if (!table) return null;
            return szObjAny(table, ["_sources", "sources"]);
        } catch (_) { return null; }
    }
    let szLocalNPC: any = null, szLocalNPCAt = 0;
    function szIsSpawnedBot(p: any): boolean {
        try {
            if (typeof SZ === "undefined" || !SZ || !SZ.bots) return false;
            if (typeof szIsBot !== "function") return false;
            return szIsBot(p);
        } catch (_) { return false; }
    }
    function szLocalNP(): any {
        const wall = Date.now();
        if (szAlive(szLocalNPC) && wall - szLocalNPCAt < 1000 && !szIsSpawnedBot(szLocalNPC)) return szLocalNPC;
        szLocalNPC = null;
        let np: any = null;
        try { np = szStaticAny(NetPlayer, ["localPlayer", "LocalPlayer"]); if (np && szIsSpawnedBot(np)) np = null; } catch (_) {}
        if (!szAlive(np)) {
            try {
                const dict = NetPlayer.field("playerIDToNetPlayer").value;
                if (szAlive(dict)) {
                    const vals = dict.method("get_Values").invoke();
                    const en = vals.method("GetEnumerator").invoke();
                    while (en.method("MoveNext").invoke()) {
                        const p = en.method("get_Current").invoke();
                        if (szAlive(p) && isMine(p) && !szIsSpawnedBot(p)) { np = p; break; }
                    }
                }
            } catch (_) {}
        }
        if (!szAlive(np)) {
            try { for (const p of szObjectsOf(NetPlayer)) { if (isMine(p) && !szIsSpawnedBot(p)) { np = p; break; } } } catch (_) {}
        }
        if (szAlive(np)) { szLocalNPC = np; szLocalNPCAt = wall; return np; }
        return null;
    }
    let szPCC: any = null;
    function szPCInstance(): any {
        if (szAlive(szPCC)) return szPCC;
        szPCC = null;
        try { const v = szStaticAny(PCClass, ["instance", "Instance"]); if (szAlive(v)) { szPCC = v; return v; } } catch (_) {}
        try { const a = szObjectsOf(PCClass); if (a.length) { szPCC = a[0]; return a[0]; } } catch (_) {}
        return null;
    }
    // Makes a static-looking class work even when its methods are instance methods
    // on a singleton (PrefabGenerator.SpawnItem, SFXManager.PlaySFXLocal, ...).
    function szAutoBindClass(cls: any, instFn: () => any): void {
        try {
            if (!cls || cls.__szAutoBound) return;
            const orig = cls.method.bind(cls);
            const wrap = (m: any): any => {
                if (!m) return m;
                try {
                    const w: any = {
                        handle: m.handle,
                        name: m.name,
                        isStatic: m.isStatic,
                        parameterCount: m.parameterCount,
                    };
                    try { w.parameters = m.parameters; } catch (_) {}
                    try { w.returnType = m.returnType; } catch (_) {}
                    w.invoke = (...args: any[]) => {
                        if (m.isStatic) return m.invoke(...args);
                        const inst = instFn();
                        if (!szAlive(inst)) return null;
                        return m.bind(inst).invoke(...args);
                    };
                    w.overload = (...types: any[]) => wrap(m.overload(...types));
                    w.tryOverload = (...types: any[]) => wrap(m.tryOverload(...types));
                    w.overloads = function* () { for (const ov of m.overloads()) yield wrap(ov); };
                    w.bind = (inst: any) => m.bind(inst);
                    w.invokeRaw = (inst: any, ...args: any[]) => m.invokeRaw(inst, ...args);
                    return w;
                } catch (_) { return m; }
            };
            cls.method = function (name: string, parameterCount?: number) { return wrap(orig(name, parameterCount)); };
            cls.__szAutoBound = true;
        } catch (_) {}
    }
    try { szAutoBindClass(PrefabGen, szPrefabGenInst); } catch (_) {}
    try { szAutoBindClass(SFXManager, () => szStaticAny(SFXManager, ["instance", "Instance"])); } catch (_) {}

    // Dynamic GTPlayer - re-fetched each use to avoid stale pointer crashes
    const getGTPlayer = () => {
        try {
            const v = szStaticAny(GTPlayerClass, ["instance", "Instance"]);
            if (szAlive(v)) return v;
        } catch (_) {}
        try {
            const a = szObjectsOf(GTPlayerClass);
            if (a.length) return a[0];
        } catch (_) {}
        return null;
    };
    const getRigidbody = () => {
        try {
            const gtp = getGTPlayer();
            if (!gtp) return null;
            for (const n of ["_playerRigidBody", "playerRigidBody", "_rigidbody", "rigidbody", "_rb", "rb"]) {
                try { const v = gtp.field(n).value; if (szAlive(v)) return v; } catch (_) {}
            }
            try { const v = gtp.method("get_playerRigidBody", 0).invoke(); if (szAlive(v)) return v; } catch (_) {}
            try { const v = getComponent(gtp, Rigidbody); if (szAlive(v)) return v; } catch (_) {}
            try { const v = getComponentInParent(gtp, Rigidbody); if (szAlive(v)) return v; } catch (_) {}
        } catch (_) {}
        return null;
    };
    // Keep names working for existing code
    const GTPlayer = getGTPlayer();
    const rigidbody = getRigidbody();
    //const GorillaComputer = Il2Cpp.domain.assembly("Assembly-CSharp").image.class("GorillaNetworking.GorillaComputer").field("instance").value;

    const UberShader = Shader.method("Find").invoke(Il2Cpp.string("Universal Render Pipeline/Unlit"));
    const TextShader = Shader.method("Find").invoke(Il2Cpp.string("UI/Default"));

    //const GorillaSurfaceOverride = AssemblyCSharp.class("GorillaSurfaceOverride");

    const zeroVector = Vector3.field("zeroVector").value;
    const oneVector = Vector3.field("oneVector").value;
    const identityQuaternion = Quaternion.field("identityQuaternion").value;

    // --- Mob spawn helpers (ported from da.ts) ---
    const acMobIdByName: Record<string, number> = {
        Unidentified: 0, Angler: 1, AnglerController: 1, AnglerMad: 2, AnglerMadController: 2, Armstrong: 3, ArmstrongController: 3, ArmstrongMad: 4, ArmstrongMadController: 4,
        Banshee: 5, BansheeController: 5, Bomb: 6, BombController: 6, Bomber: 7, BomberController: 7, BomberFlashbang: 8, BomberFlashbangController: 8, BomberMad: 9, BomberMadController: 9,
        Chicken: 10, ChickenController: 10, Cyst: 11, CystController: 11, FakeGorilla: 12, FakeGorillaController: 12, BigHead: 13, BigHeadController: 13, RedGreen: 14, RedGreenController: 14,
        Phantom: 15, PhantomController: 15, EvilEye: 16, EvilEyeController: 16, GiantThrower: 17, GiantThrowerController: 17, RedGreenMad: 18, RedGreenMadController: 18,
        Spider: 19, SpiderController: 19, FlyingSwarm: 20, FlyingSwarmController: 20, NextBot: 21, NextBotController: 21, Segway: 22, SegwayController: 22,
        NextBotStatic: 23, NextBotStaticController: 23, EvilEyePinata: 24, EvilEyePinataController: 24, EvilEyePinataLarge: 25, EvilEyePinataLargeController: 25,
        Lanky: 26, LankyController: 26, Blob: 27, BlobController: 27, Cutie: 28, CutieController: 28, SpiderCave: 29, SpiderCaveController: 29, ForestMob: 30, ForestMobController: 30,
        Mimic: 31, MimicController: 31, GraveyardBoss: 32, GraveyardBossController: 32, GiantController_GraveyardBoss: 32, Ringmaster: 33, RingmasterController: 33,
        Puppet: 34, PuppetController: 34, PolypMass: 35, PolypMassController: 35, RobotDog: 36, RobotDogController: 36, Shadow: 37, ShadowController: 37,
        Heart: 38, HeartController: 38, HeartMobController: 38, Slimey: 39, SlimeyController: 39, ShadowBoss: 40, ShadowBossController: 40, BigShark: 41, BigSharkController: 41,
        EdenZombie: 42, EdenZombieController: 42, Skinwalker: 43, SkinwalkerController: 43, YinWorm: 44, YinWormController: 44, YangWorm: 45, YangWormController: 45,
        ArmstrongSpace: 46, Smiley: 47
    };
    const acMobNameById: Record<number, string> = {
        0: "Unidentified", 1: "Angler", 2: "AnglerMad", 3: "Armstrong", 4: "ArmstrongMad", 5: "Banshee", 6: "Bomb", 7: "Bomber", 8: "BomberFlashbang", 9: "BomberMad",
        10: "Chicken", 11: "Cyst", 12: "FakeGorilla", 13: "BigHead", 14: "RedGreen", 15: "Phantom", 16: "EvilEye", 17: "GiantThrower", 18: "RedGreenMad", 19: "Spider",
        20: "FlyingSwarm", 21: "NextBot", 22: "Segway", 23: "NextBotStatic", 24: "EvilEyePinata", 25: "EvilEyePinataLarge", 26: "Lanky", 27: "Blob", 28: "Cutie",
        29: "SpiderCave", 30: "ForestMob", 31: "Mimic", 32: "GraveyardBoss", 33: "Ringmaster", 34: "Puppet", 35: "PolypMass", 36: "RobotDog", 37: "Shadow",
        38: "Heart", 39: "Slimey", 40: "ShadowBoss", 41: "BigShark", 42: "EdenZombie", 43: "Skinwalker", 44: "YinWorm", 45: "YangWorm", 46: "ArmstrongSpace", 47: "Smiley"
    };
    const acMobAliases: Record<string, string> = {
        GiantController: "GiantThrower", GiantGreenController: "GiantThrower", Giant_GreenController: "GiantThrower", GreenGiantController: "GiantThrower",
        Green_GiantController: "GiantThrower", YanWormController: "YangWorm", YingWormController: "YinWorm", YinYanWormController: "YinWorm",
        YingYangWormController: "YinWorm", PrototypeSlenderController: "Shadow"
    };
    let acMobValidatorBypassEnabled = false;
    let acNetworkObjectSpawnDelegateRef: any = null;
    let acBeforeMobSpawnDelegate: any = null;
    let acBeforeMobSpawnDelegateClass: any = null;

    const launchAxisCache: Map<string, string> = new Map();

    const normalizeSceneObjectHandle = (obj: any): string => {
        try {
            if (!obj || obj.isNull?.()) return "";
            const handle = obj.handle;
            if (!handle) return "";
            return handle.toString();
        } catch(_) {
            return "";
        }
    };

    const getLaunchForward = (sourceTransform: any, referenceTransform: any = null): any => {
        try {
            const headCollider = safeField(getInstance(), "headCollider");
            const refTf = (referenceTransform && !referenceTransform.isNull?.())
                ? referenceTransform
                : (headCollider && !headCollider.isNull?.() ? getTransform(headCollider) : null);
            const referenceForward = refTf && !refTf.isNull?.()
                ? readVec3Components(refTf.method("get_forward").invoke())
                : [0, 0, 1];
            const cacheKey = normalizeSceneObjectHandle(sourceTransform) || String(sourceTransform);
            const cachedAxis = launchAxisCache.get(cacheKey);
            const readAxis = (axisName: string): any => {
                switch (axisName) {
                    case "forward": return sourceTransform.method("get_forward").invoke();
                    case "-forward": return Vector3.method("op_Multiply", 2).invoke(sourceTransform.method("get_forward").invoke(), -1);
                    case "up": return sourceTransform.method("get_up").invoke();
                    case "-up": return Vector3.method("op_Multiply", 2).invoke(sourceTransform.method("get_up").invoke(), -1);
                    case "right": return sourceTransform.method("get_right").invoke();
                    case "-right": return Vector3.method("op_Multiply", 2).invoke(sourceTransform.method("get_right").invoke(), -1);
                    default: return sourceTransform.method("get_forward").invoke();
                }
            };
            if (cachedAxis) {
                return Vector3.method("Normalize").invoke(readAxis(cachedAxis));
            }
            const candidates = ["forward", "-forward"];
            let bestAxis = "forward";
            let bestScore = -999999;
            for (const axisName of candidates) {
                try {
                    const vec = readAxis(axisName);
                    const v = readVec3Components(vec);
                    const score = (v[0] * referenceForward[0]) + (v[1] * referenceForward[1]) + (v[2] * referenceForward[2]);
                    if (score > bestScore) {
                        bestScore = score;
                        bestAxis = axisName;
                    }
                } catch(_) {}
            }
            launchAxisCache.set(cacheKey, bestAxis);
            return Vector3.method("Normalize").invoke(readAxis(bestAxis));
        } catch(_) {
            try { return sourceTransform.method("get_forward").invoke(); } catch(_) { return [0, 0, 1]; }
        }
    };

    const getLaunchUp = (sourceTransform: any, forward: any): any => {
        try {
            const worldUp = [0, 1, 0];
            const dot = Vector3.method("Dot").invoke(worldUp, forward) as number;
            let projected = Vector3.method("op_Subtraction", 2).invoke(
                worldUp,
                Vector3.method("op_Multiply", 2).invoke(forward, dot)
            );
            const mag = Vector3.method("Magnitude").invoke(projected) as number;
            if (mag < 0.05) {
                projected = sourceTransform.method("get_up").invoke();
            }
            return Vector3.method("Normalize").invoke(projected);
        } catch(_) {
            try { return sourceTransform.method("get_up").invoke(); } catch(_) { return [0, 1, 0]; }
        }
    };

    const getLaunchRotation = (sourceTransform: any, forward: any, up: any): any => {
        try { return Quaternion.method("LookRotation", 2).invoke(forward, up); } catch(_) {}
        try { return Quaternion.method("LookRotation", 1).invoke(forward); } catch(_) {}
        try { return sourceTransform.method("get_rotation").invoke(); } catch(_) { return identityQuaternion; }
    };


    const acGetMobEnumField = (name: string): any => {
        try { return AssemblyCSharp.class("AnimalCompany.MobID").field(name).value; } catch(_) {}
        return null;
    };
    const acResolveMobID = (mobId: any): any => {
        if (typeof mobId === "number") {
            const enumName = acMobNameById[mobId | 0];
            return enumName ? acGetMobEnumField(enumName) : null;
        }
        const rawName = String(mobId ?? "").replace(/^mob_prefab\//, "");
        const trimmed = rawName.replace(/_?Controller$/, "");
        const candidates = [rawName, acMobAliases[rawName], trimmed, acMobAliases[trimmed]].filter(Boolean) as string[];
        for (const candidate of candidates) {
            const enumVal = acGetMobEnumField(candidate);
            if (enumVal !== null) return enumVal;
            if (Object.prototype.hasOwnProperty.call(acMobIdByName, candidate)) {
                const enumName = acMobNameById[acMobIdByName[candidate] | 0];
                const mapped = enumName ? acGetMobEnumField(enumName) : null;
                if (mapped !== null) return mapped;
            }
        }
        return null;
    };
    const acEnableMobValidatorBypass = (): void => {
        if (acMobValidatorBypassEnabled) return;
        try {
            AssemblyCSharp.class("AnimalCompany.MobSpawnValidator").method("IsMobAllowed", 1).implementation = () => true;
            acMobValidatorBypassEnabled = true;
        } catch(e) { console.error("[MobValidatorBypass]", e); }
    };
    const acGetBeforeMobSpawnDelegate = (): any => {
        if (acBeforeMobSpawnDelegate) return acBeforeMobSpawnDelegate;
        try {
            acBeforeMobSpawnDelegateClass = Il2Cpp.domain.assembly("Fusion.Runtime").image.class("Fusion.NetworkRunner").tryNested("OnBeforeSpawned");
            const validator = AssemblyCSharp.class("AnimalCompany.MobSpawnValidator");
            acBeforeMobSpawnDelegate = Il2Cpp.delegate(acBeforeMobSpawnDelegateClass, (_runner: any, networkObject: any) => {
                try {
                    if (!networkObject || (networkObject.handle && networkObject.handle.isNull())) return;
                    const networkId = networkObject.method("get_Id").invoke();
                    validator.method("AddAllowMob", 1).invoke(networkId);
                } catch(e) { console.error("[BeforeMobSpawn]", e); }
            });
        } catch(e) {
            console.error("[BeforeMobSpawn delegate]", e);
            acBeforeMobSpawnDelegate = null;
        }
        return acBeforeMobSpawnDelegate;
    };
    const acGetNetworkObjectSpawnDelegateRef = (): any => {
        if (acNetworkObjectSpawnDelegateRef) return acNetworkObjectSpawnDelegateRef;
        try {
            const spawnDelegateClass = Il2Cpp.domain.assembly("Fusion.Runtime").image.class("Fusion.NetworkObjectSpawnDelegate");
            acNetworkObjectSpawnDelegateRef = Il2Cpp.delegate(spawnDelegateClass, () => {});
        } catch(e) {
            console.error("[NetworkObjectSpawnDelegate]", e);
            acNetworkObjectSpawnDelegateRef = ptr(0);
        }
        return acNetworkObjectSpawnDelegateRef;
    };
    const trackPersistentMob = (mobEntry: { name: string; id: number }, pos: any, rot: any, spawned: any) => {
        try {
            persistentMobEntries.push({
                mobEntry,
                pos,
                rot,
                object: spawned ?? null,
                lastRespawnTime: time
            });
        } catch(_) {}
    };
    const spawnMobAtPos = (mobEntry: { name: string; id: number }, pos: any, rot?: any): any => {
        const trackSpawnedMob = (spawned: any) => {
            try {
                if (spawned && !spawned.isNull?.()) {
                    stabilizeMobInstance(spawned, pos);
                    spawnedPersistentMobs.push(spawned);
                    trackPersistentMob(mobEntry, pos, rot ?? identityQuaternion, spawned);
                }
            } catch(_) {}
            return spawned;
        };
        const getMobPrefabName = (): string | null => {
            try {
                let MobDataUtilityClass: any = null;
                try { MobDataUtilityClass = AssemblyCSharp.class("AnimalCompany.MobDataUtility"); } catch(_) {}
                if (MobDataUtilityClass) {
                    try {
                        const nameObj = MobDataUtilityClass.method("GetMobPrefabName").invoke(mobEntry.id);
                        const text = nameObj?.content ?? String(nameObj ?? "");
                        if (text && text !== "null" && text !== "?") return text;
                    } catch(_) {}
                    try {
                        const nameObj = MobDataUtilityClass.method("GetMobPrefabName", 1).invoke(mobEntry.id);
                        const text = nameObj?.content ?? String(nameObj ?? "");
                        if (text && text !== "null" && text !== "?") return text;
                    } catch(_) {}
                }
            } catch(_) {}
            return null;
        };
        const tryPrefabFallback = () => {
            try {
                const exactPrefab = getMobPrefabName();
                const cleanName = mobEntry.name.replace(/^mob_prefab\//, "");
                const fallbackNames = [
                    exactPrefab,
                    cleanName,
                    "mob_prefab/" + cleanName,
                    "mob_" + cleanName,
                    cleanName.replace(/\s+/g, ""),
                    cleanName.replace(/\s+/g, "_"),
                    "Mob" + cleanName,
                    cleanName + "Mob",
                    cleanName + "Controller"
                ];
                for (const prefabName of fallbackNames) {
                    if (!prefabName) continue;
                    const spawned = spawnNetworkPrefab(prefabName, pos, rot ?? identityQuaternion);
                    if (spawned && !spawned.isNull?.()) return trackSpawnedMob(spawned);
                }
            } catch(_) {}
            return null;
        };

        try {
            acEnableMobValidatorBypass();
            const spawnDelegate = acGetNetworkObjectSpawnDelegateRef();
            const resolved = acResolveMobID(mobEntry.id) ?? acResolveMobID(mobEntry.name);
            if (resolved !== null) {
                try {
                    const result = PrefabGen.method("SpawnMob", 5).invoke(resolved, pos, rot ?? identityQuaternion, spawnDelegate, Il2Cpp.string("mod"));
                    if (result && !result.isNull?.()) return trackSpawnedMob(result);
                    return null;
                } catch(_) {}
                try {
                    const result = PrefabGen.method("SpawnMob", 4).invoke(resolved, pos, rot ?? identityQuaternion, spawnDelegate);
                    if (result && !result.isNull?.()) return trackSpawnedMob(result);
                    return null;
                } catch(_) {}
            }
        } catch(e) {
            if (String(e).toLowerCase().indexOf("access violation") >= 0) mobSpawnAsyncBroken = true;
            console.error("[spawnMobAtPos] enum path " + mobEntry.name + " id=" + mobEntry.id + ": " + e);
        }

        const fallback = tryPrefabFallback();
        if (fallback && !fallback.isNull?.()) return fallback;
        return null;
    };
    // --- End mob spawn helpers ---

    const instanceField = GTPlayerClass.fields.find((f: any) => f.name.includes("Instance"));

    // Dynamic re-fetch helpers — avoids stale/GC'd pointer crashes (access violation fix)
    const getInstance = () => {
        try {
            const v = szStaticAny(GTPlayerClass, ["instance", "Instance"]);
            if (szAlive(v)) return v;
        } catch (_) {}
        try {
            const a = szObjectsOf(GTPlayerClass);
            if (a.length) return a[0];
        } catch (_) {}
        return null;
    };
    const safeField = (obj: any, name: string) => {
        try {
            if (!obj || obj.isNull()) return null;
            const v = obj.field(name).value;
            if (typeof v === "number") return v;
            if (typeof v === "boolean") return v;
            return (v && !v.isNull?.()) ? v : null;
        } catch (_) { return null; }
    };
    const getPlayerScaleNumber = (): number => {
        try {
            const gtp = getGTPlayer();
            if (!gtp) return 1.0;
            const v = gtp.field("<playerScale>k__BackingField").value;
            if (typeof v === "number" && Number.isFinite(v)) return v;
        } catch (_) {}
        return 1.0;
    };
    const safeInvoke = (obj: any, methodName: string, ...args: any[]) => {
        try {
            if (!obj || obj.isNull()) return null;
            return obj.method(methodName).invoke(...args);
        } catch (_) { return null; }
    };

    const instance          = getInstance();
    const rightHandTransform = safeField(getInstance(), "rightHandTransform");
    const leftHandTransform  = safeField(getInstance(), "leftHandTransform");
    const headCollider       = safeField(getInstance(), "headCollider");
    const bodyCollider       = safeField(getInstance(), "bodyCollider");
    const leftHandFollower   = safeField(getInstance(), "leftHandFollower");
    const rightHandFollower  = safeField(getInstance(), "rightHandFollower");
    const playerRigidBody    = safeField(getInstance(), "_playerRigidBody");

    const whatnumber = 0;

    const punchLastLeft = [
        zeroVector, zeroVector, zeroVector, zeroVector, zeroVector,
        zeroVector, zeroVector, zeroVector, zeroVector, zeroVector
    ];

    const punchLastRight = [
        zeroVector, zeroVector, zeroVector, zeroVector, zeroVector,
        zeroVector, zeroVector, zeroVector, zeroVector, zeroVector
    ];

    let LPrev = Vector3.field("zeroVector").value;
    let RPrev = Vector3.field("zeroVector").value;
    let LVel = Vector3.field("zeroVector").value;
    let RVel = Vector3.field("zeroVector").value;
    let AvgVel = Vector3.field("zeroVector").value;

    let righthand = false;

    const arial = Resources
        .method("GetBuiltinResource", 1)
        .inflate(Font)
        .invoke(Il2Cpp.string("Arial.ttf"));

    const prefabList = [
        'InflatedBalloon', 'InflatedHeartBalloon', 'ChristmasBox', 'ChristmasBoxManager',
        'RPGRocket', 'RPGRocketEgg', 'RPGRocketSpear', 'item_randombox_base',
        'StickyAnchor', 'SpawnableZipline', 'NetLootSpawnGroup', 'Vehicle_Buggy',
        'TeleportationManager', 'FlareGunProjectile', 'AutoDestroyItem_DeadBody_Poop',
        'AutoDestroyItem_Splash (0)', 'AutoDestroyItem_Splash (1)', 'AutoDestroyItem_Splash (2)',
        'AutoDestroyItem_Splash (3)', 'AutoDestroyItem_Splash (4)', 'AutoDestroyItem_Splash (5)',
        'SlenderMonster', 'SpaceshipTeleporter', 'MazeManager', 'ThunderController',
        'Explosion_AntiGravity', 'Explosion_Bomb', 'Explosion_Bomber', 'Explosion_BroccoliGrenade',
        'Explosion_ClusterGrenade', 'Explosion_Dynamite', 'Explosion_Egg', 'Explosion_Flashbang',
        'Explosion_FlyingSwarm', 'Explosion_Grenade', 'Explosion_Heart_Gun',
        'Explosion_ImpulseGrenade', 'Explosion_Landmine', 'Explosion_RPG', 'Explosion_RPG_Spear',
        'Explosion_SellingMachine', 'Explosion_StashGrenade', 'Explosion_TeleGrenade',
        'Explosion_Tripwire', 'Explosion_Vehicle', 'ExplosiveEgg', 'ExplosiveEggClustered',
        'ItemSellingMachineController', 'Landmine', 'GiantRockObject',
        'HordeMobController', 'HordeMobLobbyHandler', 'LongAisleController',
        'Duplicator', 'HH_LockedDoor', 'HingedDoorNetworked', 'ScaffoldTrap',
        'Pillar_Arched_Broken_01', 'RuinTower_FloatingPlatform', 'RuinTower_FloatingSmall',
        'AutoDestroyItem_OilSplatter', 'AutoDestroyItem_Splash0', 'AutoDestroyItem_Splash1',
        'AutoDestroyItem_Splash2', 'AutoDestroyItem_Splash3', 'AutoDestroyItem_Splash4',
        'AutoDestroyItem_Splash5', 'BaitShopButton_Spawner', 'BarrelBeansDynamic',
        'BarrelBeansStatic', 'BarrelExplodingDynamic', 'BarrelExplodingStatic',
        'BarrelOilDynamic', 'BarrelOilStatic', 'Basketball', 'BigBanana',
        'BigHatchdoorNetObject', 'BigWheelhandleSpawner', 'BonfireController',
        'BrainPowerPlug', 'ChoppableTreeManager', 'ClawMachineNetObject',
        'CoreTeleporter', 'DiggableGrave', 'DummyPlayerTarget', 'DummyTarget',
        'EasterEgg_QuestSpawner', 'EscherToyBlockObject', 'FortuneTellerNet',
        'FourLeafQuest_FourLeafSpawner', 'FuelCanisterNetObject', 'FuelCanisterSpawner',
        'GenericWorldItemSpawner', 'GiantController_GraveyardBoss_backup', 'GiantRockObject_Fire',
        'GreenscreenNET', 'GrenadeProjectile', 'HatchdoorGrabHandle', 'HatchdoorNetObject',
        'HellAltar', 'KeypadDoorNetObject', 'LakePineapple_Spawner', 'LaserMirror',
        'LaserSink', 'LaserSource', 'LeaderBoardMonsterKill', 'LockedDoor_KeySpawner',
        'LockedShippingContainer_Quest', 'LogQuestItemSpawner', 'LootLantern',
        'Mausoleum_01', 'MetaCameraControls', 'MimicSpawner_CemeteryTile1',
        'MimicSpawner_CemeteryTile3', 'MomToyBlockObject', 'MomToyBlockObject_DisappearOnDrop',
        'MountainKey_Spawner', 'MovieTheater', 'Net', 'NetGameTimeManager',
        'NetMobSpawnGroup', 'NetPlayer', 'NetSpectator', 'NetworkedLever_SecretLeft',
        'RadarPartSpawner', 'RamEventNet', 'RiggedPlank', 'RobotDogRPG',
        'SharkScareTriggerObject', 'Shipwheel', 'SimpleKeypadDoor', 'SkiRaceController',
        'Snail_Spawner', 'Spawner_Key', 'SpiderController', 'TeleportMachine',
        'TubeMonster', 'Uvula', 'VHSQuests_VHSSpawner', 'WinterFilm_ReelSpawner',
        'grababble_fish_paper_message', 'mom_pillow', 'remote_controller_receiver'
    ];

    function UnlockAll() {
      // Get class references
      const appClass = Il2Cpp.domain.assembly("AnimalCompany").image.class("AnimalCompany.App");
      const appStateClass = Il2Cpp.domain.assembly("AnimalCompany").image.class("AnimalCompany.AppState");
      const netSessionStateClass = Il2Cpp.domain.assembly("AnimalCompany").image.class("AnimalCompany.UserState");
      const netSessionStateClass2 = Il2Cpp.domain.assembly("AnimalCompany").image.class("AnimalCompany.UserInventoryState");

      const stateObject = appClass.method("get_state").invoke();

      const netSessionObject = appStateClass.method("get_user").bind(stateObject).invoke();

      // Get UserState.inventory property
      const invObject = netSessionStateClass.method("get_inventory").bind(netSessionObject).invoke();

      const moderateRoomObject = netSessionStateClass.method("get_isDeveloper").bind(netSessionObject).invoke();

      const devallitemsObject = netSessionStateClass2.method("get_devOwnAllAvatarItemsOverride").bind(invObject).invoke();

      const statePrimitiveClass = Il2Cpp.domain.assembly("SpatialSys.ObservableState").image.class("SpatialSys.ObservableState.StatePrimitive`1");
      const boolType = Il2Cpp.corlib.class("System.Boolean");
      const genericStatePrimitiveClass = statePrimitiveClass.inflate(boolType);

      moderateRoomObject.method("set_value").invoke(true);

      devallitemsObject.method("set_value").invoke(true);
    }
    function getUserWallet(): any {
        try {
            const AppClass = AssemblyCSharp.class("AnimalCompany.App");
            const appState = AppClass.method("get_state").invoke();
            if (!appState || appState.isNull?.()) return null;
            const user = appState.method("get_user").invoke();
            if (!user || user.isNull?.()) return null;
            const wallet = user.method("get_wallet").invoke();
            if (!wallet || wallet.isNull?.()) return null;
            return wallet;
        } catch (_) {
            return null;
        }
    }

    function setWalletCurrency(getterName: string, amount: number): boolean {
        try {
            const wallet = getUserWallet();
            if (!wallet) return false;
            const n = amount | 0;

            const prim = wallet.method(getterName).invoke();
            if (!prim || prim.isNull?.()) return false;

            try {
                prim.method("SetValue").invoke(n);
                return true;
            } catch (_) {}

            try {
                prim.method("set_value").invoke(n);
                return true;
            } catch (_) {}

            try {
                prim.field("_value").value = n;
                return true;
            } catch (_) {}

            try {
                const prop = getterName.replace(/^get_/, "");
                const bf = wallet.field("<" + prop + ">k__BackingField").value;
                if (bf && !bf.isNull?.()) {
                    try { bf.method("SetValue").invoke(n); return true; } catch (_) {}
                    try { bf.method("set_value").invoke(n); return true; } catch (_) {}
                    try { bf.field("_value").value = n; return true; } catch (_) {}
                }
            } catch (_) {}

            return false;
        } catch (e) {
            console.error("[setWalletCurrency]", e);
            return false;
        }
    }

    function readWalletCurrency(getterName: string): string {
        try {
            const wallet = getUserWallet();
            if (!wallet) return "wallet-null";
            const prim = wallet.method(getterName).invoke();
            if (!prim || prim.isNull?.()) return "prim-null";
            try { return String(prim.method("GetValue").invoke()); } catch (_) {}
            try { return String(prim.method("get_value").invoke()); } catch (_) {}
            try { return String(prim.field("_value").value); } catch (_) {}
            return "unreadable";
        } catch (e) {
            return "err:" + e;
        }
    }

    function Destroy(object: any) {
        Object.method("Destroy", 1).invoke(object);
    }

    function getComponent(obj: any, type: any) {
        if (!obj || !type) return null;
        try { return obj.method("GetComponent", 1).inflate(type).invoke(); } catch (_) { return null; }
    }

    function getComponentInParent(obj: any, type: any) {
        if (!obj || !type) return null;
        try { return obj.method("GetComponentInParent", 0).inflate(type).invoke(); } catch (_) { return null; }
    }

    function addComponent(obj: any, type: any) {
        if (!obj || !type) return null;
        try { return obj.method("AddComponent", 1).inflate(type).invoke(); } catch (_) { return null; }
    }
   
    function getRightFingers(rig: any) {
        try {
            const view = rig.method("get_view").invoke();
            if (!view || view.isNull()) return null;
            const fingerViews = view.field("_fingerViews").value;
            if (!fingerViews || fingerViews.isNull() || fingerViews.length < 2) return null;
            return fingerViews.get(1);
        } catch(_) { return null; }
    }

    function getOrAddComponent(obj: any, type: any) {
        let returnType = getComponent(obj, type);
        if (returnType != null && returnType != undefined) {
            return returnType
        }
        return addComponent(obj, type);
    }

    function getObject(obj: any) {
        return GameObject.method("Find", 1).invoke(Il2Cpp.string(obj));
    }

    function playerIsLocal(player: any) {
        // bots carry our input authority, so they must never count as "us" -
        // otherwise every gun-vs-others mod skips them and every "all players"
        // mod hits you instead of them
        if (szIsSpawnedBot(player)) return false;
        return isMine(player);
    }

    let lastSpawnTimesLeft: Map<string, number> = new Map();
    let lastSpawnTimesRight: Map<string, number> = new Map();

    function checkOtherPlayerInputs(netPlayer: any): any {
        let result = { leftTrigger: false, leftGrab: false, rightTrigger: false, rightGrab: false };
        try {
            const view = netPlayer.method("get_view").invoke();
            if (!view || view.isNull()) return result;
            
            const fingerViews = view.field("_fingerViews").value;
            if (fingerViews && !fingerViews.isNull() && fingerViews.length >= 2) {
                const leftHand = fingerViews.get(0);
                const rightHand = fingerViews.get(1);
                
                if (leftHand && !leftHand.isNull()) {
                    const leftTriggerVal = leftHand.field("_indexValue").value;
                    const leftGripVal = leftHand.field("_middleValue").value;
                    result.leftTrigger = leftTriggerVal > 0.4;
                    result.leftGrab = leftGripVal > 0.4;
                }
                
                if (rightHand && !rightHand.isNull()) {
                    const rightTriggerVal = rightHand.field("_indexValue").value;
                    const rightGripVal = rightHand.field("_middleValue").value;
                    result.rightTrigger = rightTriggerVal > 0.4;
                    result.rightGrab = rightGripVal > 0.4;
                }
            }
        } catch(e) {}
        return result;
    }

    //function spawnItemHelper(item, pos, rot){
    //    PrefabGen.method("SpawnItem", 4).invoke(
    //    Il2Cpp.string("item_" + item),
    //    pos,
    //    rot,
    //    NULL
    //    )
    //}

    //function setPlayerName(name) {
    //    GorillaComputer.field("currentName").value = Il2Cpp.string(name);
    //    GorillaComputer.field("savedName").value = Il2Cpp.string(name);
//
    //    PlayerPrefs.method("SetString").invoke(Il2Cpp.string("playerName"), Il2Cpp.string(name))
    //    PlayerPrefs.method("Save").invoke();
//
    //    PhotonNetwork.method("get_LocalPlayer").invoke().method("set_NickName").invoke(Il2Cpp.string(name));
    //}
//
    //function setPlayerColor(color) {
    //    PlayerPrefs.method("SetFloat").invoke(Il2Cpp.string("redValue"), color[0]);
    //    PlayerPrefs.method("SetFloat").invoke(Il2Cpp.string("greenValue"), color[1]);
    //    PlayerPrefs.method("SetFloat").invoke(Il2Cpp.string("blueValue"), color[2]);
    //    PlayerPrefs.method("Save").invoke();
//
    //    GorillaTagger.method("UpdateColor").invoke(color[0], color[1], color[2]);
    //    const objectArray = Il2Cpp.array(SystemObject, [
    //        Il2Cpp.reference(color[0], Il2Cpp.Type.Enum.FLOAT),
    //        Il2Cpp.reference(color[1], Il2Cpp.Type.Enum.FLOAT),
    //        Il2Cpp.reference(color[2], Il2Cpp.Type.Enum.FLOAT)
    //    ]);
//
    //    const method = GorillaTagger.method("get_myVRRig").invoke().method("SendRPC", 3).overload(
    //        "System.String",
    //        "Photon.Pun.RpcTarget",
    //        "System.Object[]");
//
    //    method.invoke(Il2Cpp.string("RPC_InitializeNoobMaterial"), 0, objectArray);
    //}

    function getTransform(obj: any) {
        try {
            if (!obj || obj.isNull()) return null;
            const t = obj.method("get_transform").invoke();
            return (t && !t.isNull()) ? t : null;
        } catch (_) { return null; }
    }

    function world2Player(position: any) {
        const _bc = safeField(getInstance(), "bodyCollider"); if (!_bc || !getGTPlayer()) return position;
        try {
            position = Vector3.method("op_Subtraction", 2).invoke(position, getTransform(safeField(getInstance(), "bodyCollider")).method("get_position").invoke());
            position = Vector3.method("op_Addition", 2).invoke(position, getTransform(getGTPlayer()).method("get_position").invoke());
        } catch(_) {}
        return position;
    }

    function teleportPlayer(position: any) {
        const player = szLocalNP();
        if (!player) return;
        player.method("RPC_Teleport").invoke(world2Player(position));
    }
    function getMyPlayer() {
        //GTPlayer.method("TeleportTo", 3).invoke(world2Player(position), getTransform(getGTPlayer()).method("get_rotation").invoke(), false);
        //netPlayer.method("RPC_Teleport").invoke(checkpoint.method("get_transform").invoke().method("get_position").invoke());
        const player = szLocalNP();
        if (!player) return;
        return player;
        //player.method("RPC_Teleport").invoke(world2Player(position))
    }

    const AssetBundle = Il2Cpp.domain.assembly("UnityEngine.AssetBundleModule").image.class("UnityEngine.AssetBundle");
    // Cache for loaded bundles and clips
    const loadedBundles: any = {};
    const loadedClips: any = {};

    // Cleanup function to call when restarting the script
    function CleanupAssetBundles() {
      console.log("Cleaning up AssetBundles...");
    
      // Unload all cached bundles
      for (const bundlePath in loadedBundles) {
        const bundle = loadedBundles[bundlePath];
        if (bundle && !bundle.isNull()) {
          console.log("Unloading bundle:", bundlePath);
          bundle.method("Unload", 1).invoke(true); // true = unload all loaded objects
        }
      }

      // Clear caches using basic loops
      for (const key in loadedBundles) {
        delete loadedBundles[key];
      }

      for (const key in loadedClips) {
        delete loadedClips[key];
      }

      console.log("AssetBundle cleanup complete");
    }

    // Auto-cleanup on script reload (call this at the start of your script)
    CleanupAssetBundles();

    function LoadClipFromAssetBundle(bundlePath: string, clipName: string, callback: (clip: any) => void) {
      const key = `${bundlePath}/${clipName}`;
    
      // If clip is already cached, return it immediately
      if (loadedClips[key]) {
        callback(loadedClips[key]);
        return;
      }

      // If bundle is already in our cache, just load the asset
      if (loadedBundles[bundlePath]) {
        loadAssetFromBundle(loadedBundles[bundlePath], clipName, key, callback);
        return;
      }

      // Check if bundle is already loaded by Unity (but not in our cache)
      const existingBundle = findAlreadyLoadedBundle(bundlePath, clipName);
      if (existingBundle) {
        console.log("Found already loaded AssetBundle:", bundlePath);
        loadedBundles[bundlePath] = existingBundle; // Add to our cache
        loadAssetFromBundle(existingBundle, clipName, key, callback);
        return;
      }

      // Load bundle asynchronously
      console.log("Loading AssetBundle:", bundlePath);
      const bundleRequest = AssetBundle.method("LoadFromFileAsync", 1).invoke(Il2Cpp.string(bundlePath));

      if (bundleRequest == null || bundleRequest.isNull()) {
        console.log("Failed to create AssetBundle load request:", bundlePath);
        callback(null);
        return;
      }

      // Wait for bundle to load
      waitForAssetBundleRequest(bundleRequest, (bundle) => {
        if (bundle == null || bundle.isNull()) {
          console.log("Failed to load AssetBundle:", bundlePath);
          callback(null);
          return;
        }

        loadedBundles[bundlePath] = bundle;
        loadAssetFromBundle(bundle, clipName, key, callback);
      });
    }

    function findAlreadyLoadedBundle(bundlePath: string, clipName: string): any {
      try {
        const allBundles = AssetBundle.method("GetAllLoadedAssetBundles").invoke();
        if (allBundles == null || allBundles.isNull()) {
          return null;
        }

        // Get the bundle filename from the full path
        const bundleFileName = bundlePath.split('/').pop()?.split('\\').pop() || '';
        console.log("Looking for bundle with filename:", bundleFileName);

        // Convert IEnumerable to array-like iteration
        const bundleEnum = allBundles.method("GetEnumerator").invoke();
        while (bundleEnum.method("MoveNext").invoke()) {
          const bundle = bundleEnum.method("get_Current").invoke();
          if (bundle && !bundle.isNull()) {

            // First priority: Try to verify this bundle contains our target asset
            let hasTargetAsset = false;
            try {
              const testAsset = bundle.method("Contains", 1).invoke(Il2Cpp.string("assets/" + clipName));
              if (testAsset) {
                console.log("Bundle contains our target asset! Using existing bundle");
                return bundle;
              }
            } catch (e) {
              // Contains method might not exist or might fail, continue with name matching
            }

            // Second priority: Try exact name matching
            try {
              let bundleName = null;
              if (bundle.method("get_name")) {
                bundleName = bundle.method("get_name").invoke();
              }

              if (bundleName) {
                const nameStr = bundleName.toString();
                console.log("Found loaded bundle with name:", nameStr);

                // Only match if the names are exactly equal (avoid partial matches like "1" matching everything)
                if (nameStr === ("\"" + bundleFileName + "\"")) {
                  console.log("Bundle name matches exactly! Verifying it contains target asset...");
                  // Double-check by trying to load the asset
                  try {
                    const AudioClip = Il2Cpp.domain.assembly("UnityEngine.AudioModule").image.class("UnityEngine.AudioClip");
                    const testLoadRequest = bundle.method("LoadAssetAsync", 2).invoke(Il2Cpp.string("assets/" + clipName), AudioClip.type.object);
                    if (testLoadRequest && !testLoadRequest.isNull()) {
                      console.log("Asset load test successful, this is the correct bundle");
                      return bundle;
                    }
                  } catch (e) {
                    console.log("Asset load test failed, this might not be the right bundle");
                  }
                }
              }
            } catch (e) {
              // Name method doesn't exist, skip this bundle
            }
          }
        }

        console.log("No matching already-loaded bundle found");
        return null;
      } catch (e) {
        console.log("Error checking for already loaded bundles:", e);
        return null;
      }
    }

    function loadAssetFromBundle(bundle: any, clipName: string, cacheKey: string, callback: (clip: any) => void) {
      console.log("Loading asset:", clipName);
      const AudioClip = Il2Cpp.domain.assembly("UnityEngine.AudioModule").image.class("UnityEngine.AudioClip");
      const assetRequest = bundle.method("LoadAssetAsync", 2).invoke(Il2Cpp.string("assets/" + clipName), AudioClip.type.object);
    
      if (assetRequest == null || assetRequest.isNull()) {
        console.log("Failed to create asset load request:", clipName);
        callback(null);
        return;
      }

      // Wait for asset to load
      waitForAssetRequest(assetRequest, (clip) => {
        if (clip == null || clip.isNull()) {
          console.log("Clip not found:", clipName);
          callback(null);
          return;
        }

        loadedClips[cacheKey] = clip;
        callback(clip);
      });
    }

    function waitForAssetBundleRequest(request: any, callback: (bundle: any) => void) {
      const checkComplete = () => {
        const isDone = request.method("get_isDone").invoke();
        if (isDone) {
          const bundle = request.method("get_assetBundle").invoke();
          callback(bundle);
        } else {
          setTimeout(checkComplete, 10); // Check again in 10ms
        }
      };
      checkComplete();
    }

    function waitForAssetRequest(request: any, callback: (asset: any) => void) {
      const checkComplete = () => {
        const isDone = request.method("get_isDone").invoke();
        if (isDone) {
          const asset = request.method("get_asset").invoke();
          callback(asset);
        } else {
          setTimeout(checkComplete, 10); // Check again in 10ms
        }
      };
      checkComplete();
    }

    function PlayAudioFromFile(filePath: string, audioName: string) {
      // no hard room gate: the recorder is what matters, and a missing
      // _cloudServices field used to make this silently do nothing
      if (szInRoom() || szAlive(szLocalNP())) {
        // Load clip from AssetBundle asynchronously
        LoadClipFromAssetBundle(filePath, audioName, (sound) => {
          if (sound == null) {
            console.log("Could not load AudioClip at path:", filePath);
            return;
          }

          playAudioClip(sound, filePath);
        });
      }
    }
    function playAudioClip(sound: any, path: string, extraDelay: number = 0) {
      // Get PrimaryRecorder
      const localPlayer = szLocalNP();
      const myRecorder = szObjAny(localPlayer, ["_recorder", "recorder"]);

      if (myRecorder == null) {
        console.log("PrimaryRecorder is null, can't play audio");
        return;
      }

      // Set up audio clip playback
      myRecorder.method("set_SourceType", 1).invoke(1); // 1 = AudioClip source
      myRecorder.method("set_AudioClip", 1).invoke(sound);
      myRecorder.method("set_DebugEchoMode", 1).invoke(true);


      // Start recording and transmission
      myRecorder.method("RestartRecording", 0).invoke();

      console.log(`Playing AudioClip '${path}' through PrimaryRecorder`);

      const length = sound.method("get_length").invoke();
      setTimeout(() => {
        console.log("done waiting!");
        FixMic();
      }, (length * 1000) + extraDelay);
    }

    function FixMic() {
      if (szInRoom() || szAlive(szLocalNP())) {
        // Get PrimaryRecorder
        const localPlayer = szLocalNP();
        const myRecorder = szObjAny(localPlayer, ["_recorder", "recorder"]);

        if (myRecorder == null) {
          console.log("PrimaryRecorder is null, can't fix mic");
          return;
        }

      myRecorder.method("set_SourceType", 1).invoke(0); // 1 = AudioClip source
      myRecorder.method("set_AudioClip", 1).invoke(ptr(0));
      myRecorder.method("set_DebugEchoMode", 1).invoke(false);

      myRecorder.method("RestartRecording", 0).invoke();

      }
    }


    function Play2DAudio(clip: any, volume: any){
        if (audioManager == null) 
        {
            audioManager = GameObject.new("2DAudioMgr");
            let temp = addComponent(audioManager, AudioSource)
            temp.method("set_spatialBlend").invoke(0)
        }
        let ausrc = getComponent(audioManager, AudioSource)
        ausrc.method("set_volume").invoke(volume)
        ausrc.method("PlayOneShot", 1).invoke(clip)
    }

    function kickPlayer(player: any) {
        const PrefabGenerator = AssemblyCSharp.class("AnimalCompany.NetSessionRPCs");
        const netinst = PrefabGenerator.field("_instance").value;
        if (!netinst) return null;
        const kickplr = PrefabGenerator.method("KickPlayer");
        if (!kickplr) return null;
        const rpckickplr = netinst.method("RPC_KickPlayer");
        if (!rpckickplr) return null;
        const plruserID = player.field("_userID").value;
        if (!plruserID) return null;
        const parsedid = Il2Cpp.corlib.class("System.Guid").method("Parse").invoke(plruserID);
        rpckickplr.invoke(parsedid);
        kickplr.invoke(plruserID);
    }

    function executeFullGhostCycle() {
    if (waitingForRoom || isGhostFollowingActive) return;
    
    console.log("[+] Starting full ghost cycle: Join room -> Follow players -> Kick all -> Repeat");
    
    // First, join a new room
    if (joinNewRoom()) {
        waitingForRoom = true;
        roomJoinAttempted = true;
        waitForNewRoomAndStartGhost();
    } else {
        console.log("[-] Failed to join new room");
    }
}

let gunRenderedThisFrame = false;
let gunLineShader: any = null;

    function parseMenuButtonName(rawName: any): string {
        const name = normalizePlayerToken(rawName).replace(/^\uFEFF/, "").replace(/\0+$/g, "");
        if (name.startsWith("@")) return name.substring(1);
        if (name.length > 2 && name[1] === "@") return name.substring(2, name.length);
        return "";
    }

    function menuCollidersMatch(a: any, b: any): boolean {
        try {
            if (!a || !b) return false;
            return a.handle.equals(b.handle);
        } catch (_) {
            try {
                const aGo = a.method("get_gameObject").invoke();
                const bGo = b.method("get_gameObject").invoke();
                return aGo.handle.equals(bGo.handle);
            } catch (__) {}
            return false;
        }
    }

    function getMenuButtonKey(terminalKey: any): string {
        const readNameFrom = (obj: any): string => {
            try {
                if (!obj || obj.isNull?.()) return "";
                return normalizePlayerToken(obj.method("get_name").invoke());
            } catch (_) { return ""; }
        };
        let raw = readNameFrom(terminalKey);
        if (!raw) {
            try {
                raw = readNameFrom(terminalKey.method("get_gameObject").invoke());
            } catch (_) {}
        }
        return parseMenuButtonName(raw);
    }

    function disconnectFromRoom() {
        const leaveMethods = [
            "HandleLeavePressed",
            "HandleDisconnectPressed",
            "HandleLeaveRoomPressed",
            "HandleQuitPressed",
            "HandleLeaveGamePressed"
        ];
        try {
            const ComputerTerminalMediator = szCls("AnimalCompany.ComputerTerminalMediator");
            const mediatorInstance = szObjectsOf(ComputerTerminalMediator)[0];
            if (mediatorInstance && !mediatorInstance.isNull()) {
                for (const methodName of leaveMethods) {
                    try {
                        mediatorInstance.method(methodName).invoke();
                        sendNotification("Disconnected from room", false);
                        return;
                    } catch (_) {}
                }
            }
        } catch (_) {}

        const tryRunnerShutdown = (runner: any): boolean => {
            try {
                if (!runner || runner.isNull?.()) return false;
                runner.method("Shutdown").invoke();
                return true;
            } catch (_) {
                return false;
            }
        };

        try {
            const prefabInst = szPrefabGenInst();
            if (prefabInst && !prefabInst.isNull() && tryRunnerShutdown(szFusionRunner())) {
                sendNotification("Disconnected from room", false);
                return;
            }
        } catch (_) {}

        try {
            const runner = szFusionRunner();
            if (tryRunnerShutdown(runner)) {
                sendNotification("Disconnected from room", false);
                return;
            }
        } catch (_) {}

        try {
            const NManagerInst = szStaticAny(NManager, ["instance", "Instance"]);
            const runner = szFusionRunner();
            if (NManagerInst && !NManagerInst.isNull() && runner && !runner.isNull()) {
                NManagerInst.method("OnPlayerLeft").invoke(runner, runner.method("get_LocalPlayer").invoke());
                sendNotification("Disconnected from room", false);
                return;
            }
        } catch (_) {}

        sendNotification("Disconnect failed", false);
    }

function joinNewRoom() {
    console.log("[+] Attempting to join new room...");
    
    try {
        // Find ComputerTerminalMediator instance
        const ComputerTerminalMediator = szCls("AnimalCompany.ComputerTerminalMediator");
        if (!ComputerTerminalMediator) { console.log("[-] no ComputerTerminalMediator class"); return false; }
        
        // Find the mediator object
        const mediatorInstance = szObjectsOf(ComputerTerminalMediator)[0];
        
        if (!mediatorInstance || mediatorInstance.isNull?.()) {
            console.log("[-] ComputerTerminalMediator instance is null");
            return false;
        }
        
        // Call HandleJoinRandomPressed
        console.log("[+] Calling HandleJoinRandomPressed...");
        mediatorInstance.method("HandleJoinRandomPressed").invoke();
        
        console.log("[+] Join random room request sent");
        return true;
        
    } catch (e) {
        console.log(`[-] Error joining new room: ${e}`);
        return false;
    }
}
function checkIfInNewRoom() {
    // the old version read the private _cloudServices field and reported "not in a room"
    // whenever the build did not have that field
    const ok = szInRoom();
    console.log(`[+] in room: ${ok}`);
    return ok;
}
function waitForNewRoomAndStartGhost() {
    
}
function startGhostFollowing() {
    if (isGhostFollowingActive) {
        console.log("[!] Ghost following already active");
        return;
    }
    
    PlayAudioFromFile("/sdcard/Android/data/woosterGames.animalCompany/files/1", "1/do.mp3");

    isGhostFollowingActive = true;
    currentPlayerIndex = 0;
    lastSwitchTime = Date.now();
    
    console.log("[+] Starting ghost following...");
    
    // Find all NetPlayer objects
    const NetPlayer = AssemblyCSharp.class("AnimalCompany.NetPlayer");
    
    const findObjectsOfTypeMethod = Object.method("FindObjectsOfType").inflate(NetPlayer);
    const netPlayersArray = findObjectsOfTypeMethod.invoke();
    
    if (netPlayersArray.isNull()) {
        console.log("[-] No NetPlayer objects found");
        isGhostFollowingActive = false;
        return;
    }
    
    // Convert array to JavaScript array
    netPlayers = [];
    console.log(`[+] Found ${netPlayersArray.length} NetPlayer objects`);
    
    for (let i = 0; i < netPlayersArray.length; i++) {
        const player = netPlayersArray.get(i);
        if (!player.isNull()) {
            netPlayers.push(player);
        }
    }
    
    if (netPlayers.length === 0) {
        console.log("[-] No valid NetPlayer objects found");
        isGhostFollowingActive = false;
        return;
    }
    
    console.log(`[+] Tracking ${netPlayers.length} players`);
}

function updateGhostFollowing() {
    if (!isGhostFollowingActive || netPlayers.length === 0) {
        return;
    }
    
    const currentTime = Date.now();
    
    // Check if it's time to switch to next player (every 2 seconds)
    if (currentTime - lastSwitchTime >= 700) {
        currentPlayerIndex++;
        
        // If we've gone through all players, kick them all and reset
        if (currentPlayerIndex >= netPlayers.length) {
            console.log("[+] Finished following all players, kicking everyone...");
            kickAllPlayersGhostCycle();
            return;
        }
        
        lastSwitchTime = currentTime;
        console.log(`[+] Switching to player ${currentPlayerIndex + 1}/${netPlayers.length}`);
    }
    
    // Follow current player
    const currentPlayer = netPlayers[currentPlayerIndex];
    if (currentPlayer && !currentPlayer.isNull()) {
        try {
            // Get player position
            const transform = currentPlayer.method("get_transform").invoke();
            if (!transform.isNull()) {
                const position = transform.method("get_position").invoke();
                
                // Get your player's transform to move it
                const localPlayer = getLocalPlayer();
                if (localPlayer && !localPlayer.isNull()) {
                    const localTransform = localPlayer.method("get_transform").invoke();
                    if (!localTransform.isNull()) {
                        
                        // Set position
                        localTransform.method("set_position").invoke(position);
                    }
                }
            }
        } catch (e) {
            console.log(`[-] Error following player ${currentPlayerIndex}: ${e}`);
        }
    }
}

function kickAllPlayers() {
    try {
        let kickCount = 0;
        const rigs = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
        for (let i = 0; i < rigs.length; i++) {
            const rig = rigs.get(i);
            if (playerIsLocal(rig)) continue;
            kickPlayer(rig);
            kickCount++;
        }
        console.log(`[+] Kicked ${kickCount} players`);
    } catch (e) {
        console.log(`[-] Error in kickAllPlayers: ${e}`);
    }
}
function kickAllPlayersGhostCycle() {
    console.log("[+] Getting NetworkRunner instance for kicking...");
    const PrefabGenerator = AssemblyCSharp.class("AnimalCompany.PrefabGenerator");

    try {
        kickAllPlayers();
        console.log("=============================");

        // Reset and start new cycle after 3 seconds
        resetGhostFollowing();
        rightPrimary = false;
        setTimeout(() => {
            if (rightPrimary) { // Only restart if still holding the button
                executeFullGhostCycle();
            }
        }, 3000);

    } catch (e) {
        console.log(`[-] Error in kickAllPlayersGhostCycle: ${e}`);
        resetGhostFollowing();
        rightPrimary = false;
    }
}

function getLocalPlayer() {
    try {
        const PlayerController = AssemblyCSharp.class("AnimalCompany.PlayerController");
        const player = szPCInstance();
        
        if (!player.isNull()) {
            const playerView = player.method("get_playerView").invoke();
            if (!playerView.isNull()) {
                return playerView.field("_cameraTransform").value;
            }
        }
    } catch (e) {
        console.log(`[-] Error getting local player: ${e}`);
    }
    
    return null;
}

function resetGhostFollowing() {
    isGhostFollowingActive = false;
    currentPlayerIndex = 0;
    netPlayers = [];
    waitingForRoom = false;
    roomJoinAttempted = false;
    
    if (roomCheckInterval) {
        clearInterval(roomCheckInterval);
        roomCheckInterval = null;
    }
    
    console.log("[+] Ghost following reset");
}

function stopGhostFollowing() {
    resetGhostFollowing();
    console.log("[+] Ghost following stopped");
}

    function renderMenuText(
        canvasObject: any,
        text: string = "",
        color: any = [1, 1, 1, 1],
        pos = zeroVector,
        size = oneVector
    ) {
        const title = addComponent(createObject(zeroVector, identityQuaternion, oneVector, 3, [0, 0, 0, 0], getTransform(canvasObject)), Text);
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

    function createMaterial(shader: any) {
        const material = Material.new();
        return Material.method("CreateWithShader").invoke(material, shader);
    }

    function createObject(
        pos = zeroVector,
        rot = identityQuaternion,
        scale = oneVector,
        primitiveType: number = 3,
        colorArr: any = [1, 1, 1, 1],
        parent = null
    ) {
        const obj = GameObject.method("CreatePrimitive").invoke(primitiveType);

        const renderer = getComponent(obj, Renderer);

        if (colorArr[3] == 0) {
            renderer.method("set_enabled").invoke(false);
        } else {
            const material = renderer.method("get_material").invoke(); material.method("set_shader").invoke(UberShader); material.method("set_color").invoke(colorArr);
        }

        const transform = getTransform(obj);
        if (parent != null) {
            transform.method("SetParent", 2).invoke(parent, false);
        }

        transform.method("set_position").invoke(pos);
        transform.method("set_rotation").invoke(rot);
        transform.method("set_localScale").invoke(scale);

        return obj;
    }

    function sendNotification(NotificationText: string = "", requiresReload: boolean = true, clearTime: number = 5) {
        const isOld = (currentNotification == NotificationText);
        notifactionResetTime = time + clearTime;
        currentNotification = NotificationText;
        if (requiresReload && !isOld)
            reloadMenu();
    }

    function renderMenu() {
		menu = createObject(zeroVector, identityQuaternion, [0.1, 0.3, 0.3825], 3, [0, 0, 0, 0]);
		Destroy(getComponent(menu, BoxCollider));

		const menuBackground = createObject(
			[0.1, 0, 0],
			identityQuaternion,
			[0.1, 1, 1],
			3,
			bgColor,
			getTransform(menu)
		);
		Destroy(getComponent(menuBackground, BoxCollider));

		const canvasObject = createObject(
			zeroVector,
			identityQuaternion,
			oneVector,
			3,
			[0, 0, 0, 0],
			getTransform(menu)
		);

		const canvas = addComponent(canvasObject, Canvas);
		Destroy(getComponent(canvasObject, BoxCollider));

		const canvasScaler = addComponent(canvasObject, CanvasScaler);
		addComponent(canvasObject, GraphicRaycaster);

		canvas.method("set_renderMode").invoke(2);
		canvasScaler.method("set_dynamicPixelsPerUnit").invoke(1000.0);

		const page = currentCategory === 0 ? mainPage : currentPage;

		renderMenuText(
			canvasObject,
			"N5o menu" +
				` <color=grey>[</color><color=white>${page + 1}</color><color=grey>]</color>`,
			textColor,
			[0.11, 0, 0.175],
			[1, 0.1]
		);

		if (time > notifactionResetTime)
			currentNotification = "";

		renderMenuText(
			canvasObject,
			currentNotification,
			textColor,
			[0.11, 0, 0.275],
			[1, 0.1]
		);

		{
			const searchBtn = createObject(
				[0.1, 0.26, 0.225],
				identityQuaternion,
				[0.09, 0.09, 0.09],
				3,
				buttonColor,
				getTransform(menu)
			);
			searchBtn.method("set_name").invoke(Il2Cpp.string("@Search"));
			addComponent(searchBtn, GorillaReportButton);
			getComponent(searchBtn, BoxCollider).method("set_isTrigger").invoke(true);
			renderMenuText(canvasObject, "Search", textColor, [0.11, 0.26, 0.225], [1, 0.1]);
		}

		const disconnectButton = createObject(
			[0.1, 0.0, 0.225],
			identityQuaternion,
			[0.09, 0.9, 0.08],
			3,
			buttonColor,
			getTransform(menu)
		);
		disconnectButton.method("set_name").invoke(Il2Cpp.string("@Disconnect"));

		addComponent(disconnectButton, GorillaReportButton);
		getComponent(disconnectButton, BoxCollider).method("set_isTrigger").invoke(true);

		renderMenuText(
			canvasObject,
			"Disconnect",
			textColor,
			[0.11, 0, 0.225],
			[1, 0.1]
		);

		const returnButton = createObject(
			[0.1, -0.175, -0.225],
			identityQuaternion,
			[0.09, 0.09, 0.09],
			3,
			buttonColor,
			getTransform(menu)
		);
		returnButton.method("set_name").invoke(Il2Cpp.string("@GlobalReturn"));

		addComponent(returnButton, GorillaReportButton);
		getComponent(returnButton, BoxCollider).method("set_isTrigger").invoke(true);

		renderMenuText(
			canvasObject,
			"<",
			textColor,
			[0.11, -0.175, -0.225],
			[1, 0.1]
		);

		{
			const pageButton = createObject(
				[0.1, 0.2, 0],
				identityQuaternion,
				[0.09, 0.2, 0.9],
				3,
				buttonColor,
				getTransform(menu)
			);
			pageButton.method("set_name").invoke(Il2Cpp.string("@PreviousPage"));

			addComponent(pageButton, GorillaReportButton);
			getComponent(pageButton, BoxCollider).method("set_isTrigger").invoke(true);

			renderMenuText(
				canvasObject,
				"<",
				textColor,
				[0.11, 0.2, 0],
				[1, 0.1]
			);
		}

		{
			const pageButton = createObject(
				[0.1, -0.2, 0],
				identityQuaternion,
				[0.09, 0.2, 0.9],
				3,
				buttonColor,
				getTransform(menu)
			);
			pageButton.method("set_name").invoke(Il2Cpp.string("@NextPage"));

			addComponent(pageButton, GorillaReportButton);
			getComponent(pageButton, BoxCollider).method("set_isTrigger").invoke(true);

			renderMenuText(
				canvasObject,
				">",
				textColor,
				[0.11, -0.2, 0],
				[1, 0.1]
			);
		}

		let i = 0;

		if (searchMode) {
			renderMenuText(
				canvasObject,
				"Query: " + (searchQuery.length ? searchQuery : "(empty)"),
				textColor,
				[0.11, 0, 0.13],
				[1, 0.1]
			);

			{
				const b = createObject([0.105, 0, 0.09], identityQuaternion, [0.09, 0.9, 0.08], 3, buttonColor, getTransform(menu));
				b.method("set_name").invoke(Il2Cpp.string("@ExitSearch"));
				addComponent(b, GorillaReportButton);
				getComponent(b, BoxCollider).method("set_isTrigger").invoke(true);
				renderMenuText(canvasObject, "Exit Search", textColor, [0.11, 0, 0.09], [1, 0.1]);
			}

			{
				const label = searchKeyboardOpen ? "Keyboard: ON" : "Keyboard: OFF";
				const b = createObject([0.105, 0, 0.05], identityQuaternion, [0.09, 0.9, 0.08], 3, buttonColor, getTransform(menu));
				b.method("set_name").invoke(Il2Cpp.string("@ToggleKeyboard"));
				addComponent(b, GorillaReportButton);
				getComponent(b, BoxCollider).method("set_isTrigger").invoke(true);
				renderMenuText(canvasObject, label, textColor, [0.11, 0, 0.05], [1, 0.1]);
			}

			if (searchKeyboardOpen) {
				const rows: string[][] = searchKeyboardNumMode
					? [
						["1","2","3","4","5","6","7","8","9","0"],
						["-","/",":",";","(",")","$","&","@","\""],
						[".",",","?","!","'"]
					]
					: [
						["Q","W","E","R","T","Y","U","I","O","P"],
						["A","S","D","F","G","H","J","K","L"],
						["Z","X","C","V","B","N","M"]
					];

				const menuHalfW = 0.12;
				const keyH = 0.032;
				const startZ = -0.02;

				for (let r = 0; r < rows.length; r++) {
					const row = rows[r];
					const keyW = (menuHalfW * 2) / row.length;
					const startY = menuHalfW - keyW / 2;
					for (let k = 0; k < row.length; k++) {
						const ch = row[k];
						const y = startY - k * keyW;
						const z = startZ - r * keyH;
						const kb = createObject(
							[0.105, y, z],
							identityQuaternion,
							[0.09, keyW * 0.97, keyH * 0.92],
							3,
							buttonColor,
							getTransform(menu)
						);
						kb.method("set_name").invoke(Il2Cpp.string("@KB_" + ch));
						addComponent(kb, GorillaReportButton);
						getComponent(kb, BoxCollider).method("set_isTrigger").invoke(true);
						renderMenuText(canvasObject, ch, textColor, [0.11, y, z], [1, 0.05]);
					}
				}

				const bottomZ = startZ - 3 * keyH;
				const modeLabel = searchKeyboardNumMode ? "ABC" : "123+";
				const bottomKeys = ["NUM", "DEL", "CLEAR", "SPACE"];
				const bottomLabels = [modeLabel, "DEL", "CLEAR", "SPACE"];
				const bottomCount = bottomKeys.length;
				const bottomW = (menuHalfW * 2) / bottomCount;
				const bottomStartY = menuHalfW - bottomW / 2;
				for (let k = 0; k < bottomCount; k++) {
					const y = bottomStartY - k * bottomW;
					const kb = createObject(
						[0.105, y, bottomZ],
						identityQuaternion,
						[0.09, bottomW * 0.97, keyH * 0.92],
						3,
						buttonColor,
						getTransform(menu)
					);
					kb.method("set_name").invoke(Il2Cpp.string("@KB_" + bottomKeys[k]));
					addComponent(kb, GorillaReportButton);
					getComponent(kb, BoxCollider).method("set_isTrigger").invoke(true);
					renderMenuText(canvasObject, bottomLabels[k], textColor, [0.11, y, bottomZ], [1, 0.05]);
				}
			} else {
				const results = getSearchResults();
				const pageSize = 6;
				const maxPage = Math.max(0, Math.ceil(results.length / pageSize) - 1);
				if (searchPage > maxPage) searchPage = maxPage;
				const slice = results.slice(searchPage * pageSize, searchPage * pageSize + pageSize);

				renderMenuText(
					canvasObject,
					results.length
						? (results.length + " matches  " + (searchPage + 1) + "/" + (maxPage + 1))
						: "No results",
					textColor,
					[0.11, 0, 0.01],
					[1, 0.08]
				);

				let ri = 0;
				slice.forEach((buttonData: any) => {
					const button = createObject(
						[0.105, 0, -0.03 - (ri * 0.04)],
						identityQuaternion,
						[0.09, 0.9, 0.08],
						3,
						buttonColor,
						getTransform(menu)
					);
					button.method("set_name").invoke(Il2Cpp.string("@" + buttonData.buttonText));
					addComponent(button, GorillaReportButton);
					getComponent(button, BoxCollider).method("set_isTrigger").invoke(true);
					renderMenuText(
						canvasObject,
						buttonData.buttonText,
						textColor,
						[0.11, 0, -0.03 - (ri * 0.04)],
						[1, 0.1]
					);
					updateButtonColor(button, buttonData);
					ri++;
				});
			}
		} else {
			const targetMods = buttons[currentCategory]
				.slice(page * 8)
				.slice(0, 8);

			targetMods.forEach((buttonData) => {
				const button = createObject(
					[0.105, 0, 0.13 - (i * 0.04)],
					identityQuaternion,
					[0.09, 0.9, 0.08],
					3,
					buttonColor,
					getTransform(menu)
				);

				button.method("set_name").invoke(
					Il2Cpp.string("@" + buttonData.buttonText)
				);

				addComponent(button, GorillaReportButton);
				getComponent(button, BoxCollider).method("set_isTrigger").invoke(true);

				renderMenuText(
					canvasObject,
					buttonData.buttonText,
					textColor,
					[0.11, 0, 0.13 - (i * 0.04)],
					[1, 0.1]
				);

				updateButtonColor(button, buttonData);
				i++;
			});
		}

		getTransform(menu).method("set_localScale").invoke(
			Vector3.method("op_Multiply", 2).invoke(
				Vector3.method("op_Multiply", 2).invoke(
					getTransform(menu).method("get_localScale").invoke(),
					getPlayerScaleNumber()
				),
				menuscale
			)
		);

		recenterMenu();
	}

    function renderReference() {
        if (righthand) {
            reference = createObject(zeroVector, identityQuaternion, [0.01, 0.01, 0.01], 0, bgColor, safeField(getInstance(), "leftHandTransform"))
            referenceCollider = getComponent(reference, Collider);

            getTransform(reference).method("set_localPosition").invoke([0.01, -0.117, 0.05]);
            reference.method("set_layer").invoke(2);
            addComponent(reference, Rigidbody).method("set_isKinematic").invoke(true);
        }
        else {
            reference = createObject(zeroVector, identityQuaternion, [0.01, 0.01, 0.01], 0, bgColor, safeField(getInstance(), "rightHandTransform"))
            referenceCollider = getComponent(reference, Collider);

            getTransform(reference).method("set_localPosition").invoke([0.01, -0.117, 0.05]);
            reference.method("set_layer").invoke(2);
            addComponent(reference, Rigidbody).method("set_isKinematic").invoke(true);
        }
    }

    let gunLocked = false;
    let lockTarget: any = null;
    let GunPointer: any = null;
    let GunLine: any = null;
    // Lagged visual positions â€” smoothly trail behind real hand/target positions
    let lagSX = 0, lagSY = 0, lagSZ = 0;   // origin (near hand)
    let lagEX = 0, lagEY = 0, lagEZ = 0;   // endpoint (target)
    let lagInit = false;

function readVec3Components(vec: any): any {
    return [
        (vec.field("x").value as number) || 0,
        (vec.field("y").value as number) || 0,
        (vec.field("z").value as number) || 0
    ];
}

function normalizeXZ(x: number, z: number): [number, number] {
    const len = Math.sqrt(x * x + z * z);
    return len > 0 ? [x / len, z / len] : [0, 1];
}

function spawnItemAtPos(bareID: string, pos: any, rot: any): any {
    try {
        try {
            const prefab = PrefabGen.method("GetItemPrefab", 1).invoke(Il2Cpp.string(bareID));
            if (prefab && !prefab.isNull?.()) {
                const result = PrefabGen.method("SpawnItem", 4).invoke(prefab, pos, rot, ptr(0));
                if (result && !result.isNull?.()) return result;
            }
        } catch(_) {}
        try {
            const result2 = PrefabGen.method("SpawnItem", 4).invoke(Il2Cpp.string(bareID), pos, rot, NULL);
            if (result2 && !result2.isNull?.()) return result2;
        } catch(_) {}
        return PrefabGen.method("SpawnItem", 4).invoke(Il2Cpp.string("item_prefab/" + bareID), pos, rot, NULL);
    } catch(e) { console.error("[spawnItemAtPos] " + bareID + ": " + e); }
}

function acAnimalCompanyImage(): any {
    return Il2Cpp.domain.assembly("AnimalCompany").image;
}
// Rigidbody velocity: Unity 2022 names it velocity; Unity 6 renamed it linearVelocity (velocity kept as alias).
// Try both so the mods work on either build.
function szSetVel(rb: any, v: any): boolean {
    if (!rb || rb.isNull?.()) return false;
    try { rb.method("set_velocity").invoke(v); return true; } catch (_) {}
    try { rb.method("set_linearVelocity").invoke(v); return true; } catch (_) {}
    return false;
}
function szGetVel(rb: any): any {
    if (!rb || rb.isNull?.()) return null;
    try { return rb.method("get_velocity").invoke(); } catch (_) {}
    try { return rb.method("get_linearVelocity").invoke(); } catch (_) {}
    return null;
}
function trySetObjectVelocity(obj: any, velocity: any) {
    try {
        let rb: any = null;
        try { rb = getComponent(obj, Rigidbody); } catch(_) {}
        if (!rb || rb.isNull?.()) {
            try {
                const go = obj.method("get_gameObject").invoke();
                if (go && !go.isNull()) rb = getComponent(go, Rigidbody);
            } catch(_) {}
        }
        if (!rb || rb.isNull?.()) {
            try {
                const tf = obj.method("get_transform").invoke();
                if (tf && !tf.isNull()) rb = getComponentInParent(tf.method("get_gameObject").invoke(), Rigidbody);
            } catch(_) {}
        }
        if (rb && !rb.isNull?.()) {
            try { rb.method("set_velocity").invoke(velocity); return true; } catch(_) {}
            try { rb.method("AddForce").invoke(velocity, 2); return true; } catch(_) {}
        }
    } catch(_) {}
    return false;
}

function spawnGoopBurstAtTransform(sourceTransform: any, hue: number = 18, saturation: number = 96, count: number = 2, expireAfter: number = 2.2, velocityScale: number = 8.8) {
    try {
        if (!sourceTransform || sourceTransform.isNull?.()) return;
        const pos = sourceTransform.method("get_position").invoke();
        const forwardVec = readVec3Components(sourceTransform.method("get_forward").invoke());
        const [fx, fz] = normalizeXZ(forwardVec[0], forwardVec[2]);
        for (let i = 0; i < count; i++) {
            const spawnPos = [
                (pos.field("x").value as number) + (fx * 0.14) + ((Math.random() * 0.05) - 0.025),
                (pos.field("y").value as number) - 0.28 + ((Math.random() * 0.02) - 0.01),
                (pos.field("z").value as number) + (fz * 0.14) + ((Math.random() * 0.05) - 0.025)
            ];
            const goop = spawnItemAtPos("item_goop", spawnPos, identityQuaternion);
            if (!goop || goop.isNull?.()) continue;
            spawnedGoopObjects.push({ object: goop, expireAt: time + expireAfter });
            try { goop.method("set_colorHue").invoke(hue); } catch(_) {}
            try { goop.method("set_colorSaturation").invoke(saturation); } catch(_) {}
            trySetObjectVelocity(goop, [
                (fx * velocityScale) + ((Math.random() * 0.95) - 0.475),
                -1.0 + (Math.random() * 0.35),
                (fz * velocityScale) + ((Math.random() * 0.95) - 0.475)
            ]);
        }
    } catch(_) {}
}

function spawnHollowPurpleMergeAtTransform(sourceTransform: any) {
    try {
        if (!sourceTransform || sourceTransform.isNull?.()) return;
        const basePos = readVec3Components(sourceTransform.method("get_position").invoke());
        const forwardVec = readVec3Components(sourceTransform.method("get_forward").invoke());
        const [fx, fz] = normalizeXZ(forwardVec[0], forwardVec[2]);

        const redPos = [basePos[0] + (fx * 0.04), basePos[1] + 0.05, basePos[2] + (fz * 0.04)];
        const bluePos = [basePos[0] - (fx * 0.04), basePos[1] + 0.05, basePos[2] - (fz * 0.04)];
        const purplePos = [basePos[0] + (fx * 0.12), basePos[1] + 0.08, basePos[2] + (fz * 0.12)];

        const redBall = spawnItemAtPos("item_metal_ball", redPos, identityQuaternion);
        if (redBall && !redBall.isNull?.()) {
            try { redBall.method("set_colorHue").invoke(0); } catch(_) {}
            try { redBall.method("set_colorSaturation").invoke(100); } catch(_) {}
            try { getTransform(redBall).method("set_localScale").invoke([1.35, 1.35, 1.35]); } catch(_) {}
            trySetObjectVelocity(redBall, [fx * 2.4 + 0.4, 1.2, fz * 2.4 + 0.1]);
        }

        const blueBall = spawnItemAtPos("item_metal_ball", bluePos, identityQuaternion);
        if (blueBall && !blueBall.isNull?.()) {
            try { blueBall.method("set_colorHue").invoke(220); } catch(_) {}
            try { blueBall.method("set_colorSaturation").invoke(100); } catch(_) {}
            try { getTransform(blueBall).method("set_localScale").invoke([1.35, 1.35, 1.35]); } catch(_) {}
            trySetObjectVelocity(blueBall, [fx * 2.4 - 0.4, 1.2, fz * 2.4 - 0.1]);
        }

        setTimeout(() => {
            try {
                const purpleBall = spawnItemAtPos("item_metal_ball", purplePos, identityQuaternion);
                if (purpleBall && !purpleBall.isNull?.()) {
                    try { purpleBall.method("set_colorHue").invoke(300); } catch(_) {}
                    try { purpleBall.method("set_colorSaturation").invoke(100); } catch(_) {}
                    try { getTransform(purpleBall).method("set_localScale").invoke([1.7, 1.7, 1.7]); } catch(_) {}
                    trySetObjectVelocity(purpleBall, [fx * 3.4, 1.55, fz * 3.4]);
                }
                if (redBall && !redBall.isNull?.()) {
                    try { Destroy(redBall); } catch(_) {}
                }
                if (blueBall && !blueBall.isNull?.()) {
                    try { Destroy(blueBall); } catch(_) {}
                }
            } catch(_) {}
        }, 700);
    } catch(_) {}
}

let physicsRaycastAllVec4: any = null;
let physicsRaycastOutVec4: any = null;
let physicsRaycastOutVec5: any = null;


    function resolveGunTargetPlayer(gunData: any, maxDistance: number = 8.0): any {
        if (!gunData) return null;
        try {
            const ray = gunData.ray;
            if (ray && !(ray.handle?.isNull?.() ?? true)) {
                try {
                    const hitCollider = ray.method("get_collider").invoke();
                    if (hitCollider && !hitCollider.isNull()) {
                        try {
                            const directPlayer = hitCollider.method("GetComponentInParent", 0).inflate(NetPlayer).invoke();
                            if (directPlayer && !directPlayer.isNull()) return directPlayer;
                        } catch(_) {}
                        try {
                            const hitGO = hitCollider.method("get_gameObject").invoke();
                            if (hitGO && !hitGO.isNull()) {
                                const hitPlayer = hitGO.method("GetComponentInParent", 0).inflate(NetPlayer).invoke();
                                if (hitPlayer && !hitPlayer.isNull()) return hitPlayer;
                            }
                        } catch(_) {}
                    }
                } catch(_) {}
            }
        } catch(_) {}
        // fallback: nearest player to gun pointer
        try {
            if (gunData.gunPointer) {
                const pointerT = getTransform(gunData.gunPointer);
                if (pointerT && !pointerT.isNull()) {
                    const pointerPos = pointerT.method("get_position").invoke();
                    let nearest = null;
                    let nearestDist = maxDistance;
                    const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                    if (players) {
                        for (let i = 0; i < players.length; i++) {
                            try {
                                const p = players.get(i);
                                if (!p || playerIsLocal(p)) continue;
                                const pT = getTransform(p);
                                if (!pT || pT.isNull()) continue;
                                const pPos = pT.method("get_position").invoke();
                                const dist = Vector3.method("Distance").invoke(pointerPos, pPos) as number;
                                if (dist < nearestDist) { nearestDist = dist; nearest = p; }
                            } catch(_) {}
                        }
                    }
                    return nearest;
                }
            }
        } catch(_) {}
        return null;
    }

    function resolveHandTransform(obj: any): any {
        if (!obj || obj.isNull?.()) return null;
        try {
            obj.method("get_position").invoke();
            return obj;
        } catch (_) {}
        return getTransform(obj);
    }

    function getGunHandTransform(): any {
        const tryFields = (obj: any, names: string[]): any => {
            if (!obj) return null;
            for (const fieldName of names) {
                const tf = resolveHandTransform(safeField(obj, fieldName));
                if (tf) return tf;
            }
            return null;
        };

        const handFieldNames = ["rightHandTransform", "rightHandFollower", "leftHandTransform", "leftHandFollower"];
        const inst = getInstance() ?? getGTPlayer();
        let tf = tryFields(inst, handFieldNames);
        if (tf) return tf;

        try {
            const pc = szPCInstance();
            if (pc && !pc.isNull?.()) {
                tf = tryFields(pc, handFieldNames);
                if (tf) return tf;
                const playerView = pc.method("get_playerView").invoke();
                tf = tryFields(playerView, [...handFieldNames, "_rightHand", "_leftHand", "rightHand", "leftHand"]);
                if (tf) return tf;
            }
        } catch (_) {}

        try {
            const localNP = szLocalNP();
            if (localNP && !localNP.isNull()) {
                tf = tryFields(localNP, ["handRight", "handLeft", "rightHand", "leftHand"]);
                if (tf) return tf;
                tf = resolveHandTransform(getRightFingers(localNP));
                if (tf) return tf;
            }
        } catch (_) {}

        if (reference && !reference.isNull?.()) {
            tf = getTransform(reference);
            if (tf) return tf;
        }

        return null;
    }

    function getGunLineShader(): any {
        try {
            if (!gunLineShader || gunLineShader.isNull?.()) {
                gunLineShader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("UI/Default"));
            }
            if (gunLineShader && !gunLineShader.isNull?.()) return gunLineShader;
        } catch (_) {}
        return TextShader;
    }

    function anyGunModActive(): boolean {
        return buttons.flat().some((b) =>
            b.enabled && /gun|launch|tp all|wl rpg|wl egg|wl boomspear/i.test(b.buttonText)
        );
    }

    function ensureGunLineRenderer(): any {
        if (GunLine != null && !GunLine.isNull?.()) return GunLine;
        if (lineRenderHolder == null || lineRenderHolder.isNull?.()) {
            lineRenderHolder = GameObject.new("GunLineHolder");
        }
        const lineObj = GameObject.new("GunLineObject");
        getTransform(lineObj).method("set_parent").invoke(getTransform(lineRenderHolder));
        GunLine = addComponent(lineObj, LineRenderer);
        const shader = getGunLineShader();
        GunLine.method("get_material").invoke().method("set_shader").invoke(shader);
        GunLine.method("set_startWidth").invoke(0.032);
        GunLine.method("set_endWidth").invoke(0.032);
        GunLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
        GunLine.method("set_useWorldSpace").invoke(true);
        lineObj.method("set_layer").invoke(lineRenderHolder.method("get_layer").invoke());
        return GunLine;
    }

    function getWhitelistGunTarget(gunData: any, maxDistance: number = 10.0): any {
        const hitPlayer = resolveGunTargetPlayer(gunData, maxDistance);
        if (!hitPlayer || hitPlayer.isNull?.() || playerIsLocal(hitPlayer)) return null;
        return { player: hitPlayer, id: getPlayerName(hitPlayer) };
    }

    function renderGun(overrideLayerMask: any = null) {
        try {
        const handTransform = getGunHandTransform();
        if (!handTransform || handTransform.isNull?.()) {
            return { gunPointer: null, ray: null, endPosition: null };
        }

        const StartPosition = handTransform.method("get_position").invoke();
        const Direction = handTransform.method("get_forward").invoke();
        if (!StartPosition || !Direction) {
            return { gunPointer: null, ray: null, endPosition: null };
        }

        const rayStartPosition = Vector3.method("op_Addition", 2).invoke(
            StartPosition,
            Vector3.method("op_Multiply", 2).invoke(Direction, 0.08)
        );

        const layerMask = overrideLayerMask ?? -1;
        let finalRay = null;
        try {
            if (!physicsRaycastAllVec4) {
                physicsRaycastAllVec4 = Physics.method("RaycastAll").overload(
                    "UnityEngine.Vector3",
                    "UnityEngine.Vector3",
                    "System.Single",
                    "System.Int32"
                );
            }
            const hits = physicsRaycastAllVec4.invoke(rayStartPosition, Direction, 512.0, layerMask);
            if (hits && !hits.isNull() && hits.length > 0) {
                let bestDistance = Number.POSITIVE_INFINITY;
                for (let i = 0; i < hits.length; i++) {
                    try {
                        const hit = hits.get(i);
                        if (!hit || hit.isNull?.()) continue;
                        const hitCollider = hit.method("get_collider").invoke();
                        if (!hitCollider || hitCollider.isNull()) continue;
                        const hitPoint = hit.method("get_point").invoke();
                        const distance = Vector3.method("Distance").invoke(hitPoint, StartPosition) as number;
                        if (distance < 0.08 || distance >= bestDistance) continue;
                        bestDistance = distance;
                        finalRay = hit;
                    } catch(_) {}
                }
            }
        } catch(_) {}

        if (!finalRay) {
            try {
                const hitBuf = Il2Cpp.alloc(128);
                if (!physicsRaycastOutVec4) {
                    physicsRaycastOutVec4 = Physics.method("Raycast").overload(
                        "UnityEngine.Vector3",
                        "UnityEngine.Vector3",
                        "UnityEngine.RaycastHit&",
                        "System.Single"
                    );
                }
                if (!physicsRaycastOutVec5) {
                    physicsRaycastOutVec5 = Physics.method("Raycast").overload(
                        "UnityEngine.Vector3",
                        "UnityEngine.Vector3",
                        "UnityEngine.RaycastHit&",
                        "System.Single",
                        "System.Int32"
                    );
                }
                const didHit = overrideLayerMask == null
                    ? physicsRaycastOutVec4.invoke(rayStartPosition, Direction, hitBuf, 512.0)
                    : physicsRaycastOutVec5.invoke(rayStartPosition, Direction, hitBuf, 512.0, layerMask);
                if (didHit) {
                    // hitBuf is the raw RaycastHit out buffer - read it as a value type
                    const hitRef = new Il2Cpp.ValueType(hitBuf, RaycastHit.type);
                    try { (hitRef as any)._keep = hitBuf; } catch (_) {}
                    const hitPoint = hitRef.method("get_point").invoke();
                    const distance = Vector3.method("Distance").invoke(hitPoint, StartPosition) as number;
                    if (distance >= 0.08) finalRay = hitRef;
                }
            } catch(_) {}
        }

        let EndPosition;
        if (gunLocked) {
            EndPosition = getTransform(lockTarget).method("get_position").invoke();
        } else {
            if (finalRay && !(finalRay.isNull?.() ?? false)) {
                EndPosition = finalRay.method("get_point").invoke();
            } else {
                const farDirection = Vector3.method("op_Multiply", 2).invoke(Direction, 512);
                EndPosition = Vector3.method("op_Addition", 2).invoke(StartPosition, farDirection);
            }
        }

        if (Vector3.method("op_Equality").invoke(EndPosition, zeroVector)) {
            const farDirection = Vector3.method("op_Multiply", 2).invoke(Direction, 512);
            EndPosition = Vector3.method("op_Addition", 2).invoke(StartPosition, farDirection);
        }

        const pointerColor = (gunLocked || rightTrigger) ? buttonPressedColor : buttonColor;

        if (GunPointer == null || GunPointer.isNull?.()) {
            GunPointer = createObject(EndPosition, identityQuaternion, [0.1, 0.1, 0.1], 0, pointerColor);
            try { GunPointer.method("set_layer").invoke(0); } catch (_) {}
        }

        GunPointer.method("SetActive").invoke(true);
        const pointerTransform = getTransform(GunPointer);
        if (pointerTransform) pointerTransform.method("set_position").invoke(EndPosition);

        const PointerRenderer = getComponent(GunPointer, Renderer);
        if (!PointerRenderer) {
            return { gunPointer: null, ray: finalRay, endPosition: EndPosition };
        }
        PointerRenderer.method("set_enabled").invoke(true);
        const material = PointerRenderer.method("get_material").invoke();
        material.method("set_shader").invoke(UberShader ?? TextShader);
        material.method("set_color").invoke(pointerColor);

        const collider = getComponent(GunPointer, Collider);
        if (collider != null) {
            Destroy(collider);
        }

        ensureGunLineRenderer();
        GunLine.method("get_gameObject").invoke().method("SetActive").invoke(true);

        const lineMaterial = GunLine.method("get_material").invoke();
        lineMaterial.method("set_shader").invoke(getGunLineShader());

        GunLine.method("set_startColor").invoke(bgColor);
        GunLine.method("set_endColor").invoke(bgColor);

        const lineWidth = 0.032;
        GunLine.method("set_startWidth").invoke(lineWidth);
        GunLine.method("set_endWidth").invoke(lineWidth);
        GunLine.method("set_positionCount").invoke(2);
        GunLine.method("set_useWorldSpace").invoke(true);
        GunLine.method("SetPosition").invoke(0, StartPosition);
        GunLine.method("SetPosition").invoke(1, EndPosition);
        gunRenderedThisFrame = true;

        if (rightTrigger || gunLocked) {
            const Step = 34;
            GunLine.method("set_positionCount").invoke(Step);
            GunLine.method("SetPosition").invoke(0, StartPosition);
            const dirVec = readVec3Components(Direction);
            const dirMag = Math.sqrt((dirVec[0] * dirVec[0]) + (dirVec[1] * dirVec[1]) + (dirVec[2] * dirVec[2])) || 1;
            const dirNorm: [number, number, number] = [dirVec[0] / dirMag, dirVec[1] / dirMag, dirVec[2] / dirMag];
            let upBasis: [number, number, number] = [0, 1, 0];
            if (Math.abs(dirNorm[1]) > 0.92) upBasis = [1, 0, 0];
            let side: [number, number, number] = [
                (upBasis[1] * dirNorm[2]) - (upBasis[2] * dirNorm[1]),
                (upBasis[2] * dirNorm[0]) - (upBasis[0] * dirNorm[2]),
                (upBasis[0] * dirNorm[1]) - (upBasis[1] * dirNorm[0])
            ];
            let sideMag = Math.sqrt((side[0] * side[0]) + (side[1] * side[1]) + (side[2] * side[2])) || 1;
            side = [side[0] / sideMag, side[1] / sideMag, side[2] / sideMag];
            let swirlUp: [number, number, number] = [
                (dirNorm[1] * side[2]) - (dirNorm[2] * side[1]),
                (dirNorm[2] * side[0]) - (dirNorm[0] * side[2]),
                (dirNorm[0] * side[1]) - (dirNorm[1] * side[0])
            ];
            let swirlUpMag = Math.sqrt((swirlUp[0] * swirlUp[0]) + (swirlUp[1] * swirlUp[1]) + (swirlUp[2] * swirlUp[2])) || 1;
            swirlUp = [swirlUp[0] / swirlUpMag, swirlUp[1] / swirlUpMag, swirlUp[2] / swirlUpMag];

            for (let i = 1; i < (Step - 1); i++) {
                const t = i / (Step - 1);
                const Position = Vector3.method("Lerp", 3).invoke(StartPosition, EndPosition, t);
                const swirlAngle = (time * 9.0) + (t * Math.PI * 10.0);
                const swirlFade = Math.sin(t * Math.PI);
                const swirlRadius = (0.031 + (Math.sin((t * Math.PI * 2.0) + (time * 2.4)) * 0.007)) * swirlFade;
                const offset = [
                    (side[0] * Math.cos(swirlAngle) + swirlUp[0] * Math.sin(swirlAngle)) * swirlRadius,
                    (side[1] * Math.cos(swirlAngle) + swirlUp[1] * Math.sin(swirlAngle)) * swirlRadius,
                    (side[2] * Math.cos(swirlAngle) + swirlUp[2] * Math.sin(swirlAngle)) * swirlRadius
                ];
                const finalPosition = Vector3.method("op_Addition", 2).invoke(Position, offset);
                GunLine.method("SetPosition").invoke(i, finalPosition);
            }
            GunLine.method("SetPosition").invoke(Step - 1, EndPosition);
        }

        return { gunPointer: GunPointer, ray: finalRay, endPosition: EndPosition };
        } catch (e) {
            console.error("[renderGun] failed:", e);
            return { gunPointer: null, ray: null, endPosition: null };
        }
    }

function recenterMenu() {
        const menuTransform = getTransform(menu);
        if (!menuTransform || menuTransform.isNull?.()) return;
        let targetPos, targetRot;

        try {
            if (righthand) {
                const rht = safeField(getInstance(), "rightHandTransform");
                if (!rht || rht.isNull?.()) return;
                targetPos = rht.method("get_position").invoke();
                targetRot = rht.method("get_rotation").invoke();
                if (!targetPos || !targetRot) return;
                targetRot = Quaternion.method("op_Multiply", 2).invoke(targetRot, Quaternion.method("Euler", 3).invoke(0, 0, 180));
            } else {
                const lht = safeField(getInstance(), "leftHandTransform");
                if (!lht || lht.isNull?.()) return;
                targetPos = lht.method("get_position").invoke();
                targetRot = lht.method("get_rotation").invoke();
                if (!targetPos || !targetRot) return;
                targetRot = Quaternion.method("op_Multiply", 2).invoke(targetRot, Quaternion.method("Euler", 3).invoke(0, 0, 0));
            }
        } catch (_) { return; }

        if (!targetPos || !targetRot) return;

        try {
            if (LerpMenu) {
                const menuPos = menuTransform.method("get_position").invoke();
                if (!menuPos) return;
                const distance = Vector3.method("Distance").invoke(menuPos, zeroVector);
                if (distance < 1) {
                    menuTransform.method("set_position").invoke(targetPos);
                    menuTransform.method("set_rotation").invoke(targetRot);
                } else {
                    const dt = deltaTime || 0.016;
                    const newPos = Vector3.method("Lerp", 3).invoke(menuPos, targetPos, dt * 15);
                    menuTransform.method("set_position").invoke(newPos);
                    const newRot = Quaternion.method("Slerp", 3).invoke(menuTransform.method("get_rotation").invoke(), targetRot, dt * 15);
                    menuTransform.method("set_rotation").invoke(newRot);
                }
            } else {
                menuTransform.method("set_position").invoke(targetPos);
                menuTransform.method("set_rotation").invoke(targetRot);
            }
        } catch (_) {}
    }
    
    function spawnNetworkPrefab(prefabName: any, pos: any, rot: any) {
        try {
            const runner = szFusionRunner();
            if (!runner || runner.isNull())
                return null;
            const sources = szRunnerSources(runner);
            if (!sources) return null;
            const count = sources.method("get_Count").invoke();
            const want = String(prefabName || "").toLowerCase();
            let source: any = null;
            let bestScore = 0;
            for (let i = 0; i < count; i++) {
                try {
                    const s = sources.method("get_Item").invoke(i);
                    const desc = s
                        .method("get_Description")
                        .invoke()
                        .toString();
                    const low = desc.toLowerCase();
                    const tail = low.split(" ").pop() || low;
                    const tailName = tail.split("/").pop() || tail;
                    if (low === want || low.includes(want) || tail === want || tailName === want ||
                        low.endsWith("/" + want) || low.endsWith("/" + want + ".prefab")) { source = s; break; }
                    if (want.length >= 4) {
                        const at = low.indexOf(want);
                        if (at >= 0) {
                            const score = want.length / Math.max(1, low.length);
                            if (score > bestScore) { bestScore = score; source = s; }
                        }
                    }
                } catch (_) {}
            }
            if (source) {
                try {
                    const no = source.method("WaitForResult").invoke();
                    if (!no || no.isNull())
                        return null;
                    const makeZeroForType = (type: any) => {
                            if (type.class.isEnum || type.isPrimitive)
                                return 0;
                            if (!type.class.isValueType)
                                return NULL;
                            const fields = type.class.fields.filter((f: any) => !f.isStatic);
                            if (fields.length === 0)
                                return 0;
                            return fields.map((f: any) => makeZeroForType(f.type));
                        };
                        const buildNullableArg = (nullableType: any, hasValue: any, value: any): any => {
                            const fields = nullableType.class.fields.filter((f: any) => !f.isStatic);
                            return fields.map((f: any) => {
                                const lname = f.name.toLowerCase();
                                if (lname.includes("hasvalue"))
                                    return hasValue ? 1 : 0;
                                if (lname === "value")
                                    return hasValue ? value : makeZeroForType(f.type);
                                return makeZeroForType(f.type);
                            });
                        };
                        const normalizeValue = (type: any, value: any): any => {
                            if (typeof value === "boolean")
                                return value ? 1 : 0;
                            if (value instanceof Il2Cpp.ValueType) {
                                const fields = type.class.fields.filter((f: any) => !f.isStatic);
                                if (fields.length === 0)
                                    return 0;
                                return fields.map((f: any) => normalizeValue(f.type, f.bind(value).value));
                            }
                            if (Array.isArray(value))
                                return value.map((v: any) => normalizeValue(type, v));
                            return value;
                        };
                        const buildNullableFromValueType = (nullableType: any, valueType: any): any => {
                            return buildNullableArg(nullableType, true, normalizeValue(valueType.type, valueType));
                        };
                        let spawnMethod = null;
                        for (const m of runner.method("Spawn").overloads()) {
                            if (m.parameterCount !== 6 || m.isGeneric)
                                continue;
                            const p = m.parameters;
                            if (p[0].type.name.includes("Fusion.NetworkObject") &&
                                p[1].type.name.startsWith("System.Nullable") &&
                                p[1].type.name.includes("Vector3") &&
                                p[2].type.name.startsWith("System.Nullable") &&
                                p[2].type.name.includes("Quaternion") &&
                                p[3].type.name.startsWith("System.Nullable") &&
                                p[3].type.name.includes("PlayerRef") &&
                                p[4].type.name.includes("OnBeforeSpawned") &&
                                p[5].type.name.includes("NetworkSpawnFlags")) {
                                spawnMethod = m;
                                break;
                            }
                        }
                        if (!spawnMethod)
                            return null;
                        const posArg = buildNullableFromValueType(spawnMethod.parameters[1].type, pos);
                        const rotArg = buildNullableFromValueType(spawnMethod.parameters[2].type, rot);
                        const authArg = buildNullableArg(spawnMethod.parameters[3].type, false, makeZeroForType(spawnMethod.parameters[3].type));
                        const onBeforeArg = spawnMethod.parameters[4].type.class.isValueType ?
                            makeZeroForType(spawnMethod.parameters[4].type) :
                            ptr(0);
                        return spawnMethod
                            .bind(runner)
                            .invoke(no, posArg, rotArg, authArg, onBeforeArg, 0);
                } catch (_) {}
            }
        } catch (e) {
            console.error("spawnNetworkPrefab error:", e);
        }
        return null;
    }

    function reloadMenu(rebuildIfOpen: boolean = false) {
        const gripHeld = szMenuWantOpen();
        const shouldRebuild = rebuildIfOpen && menu != null && gripHeld;
        if (menu != null) {
            Object.method("Destroy", 1).invoke(menu);
            menu = null;
        }
        if (shouldRebuild) {
            try {
                renderMenu();
            } catch (e) {
                console.error("[reloadMenu] renderMenu failed:", e);
            }
        }
    }

    function updateButtonColor(button: any, buttonData: any) {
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

    function playButtonSound() {
        try {
		if (btnSoundsDisabled) {return}
        const soundId = (buttonSound | 0) & 0xffff;
        let _snd_pos = zeroVector;
        try {
            const inst = getInstance();
            const handNames = [righthand ? "leftHandTransform" : "rightHandTransform", "rightHandTransform", "leftHandTransform"];
            for (const fieldName of handNames) {
                try {
                    const hand = inst?.field(fieldName).value;
                    if (hand && !hand.isNull?.()) {
                        _snd_pos = hand.method("get_position").invoke();
                        break;
                    }
                } catch (_) {}
            }
        } catch (_) {}

        const playLocal = () => {
            try {
                SFXManager.method("PlaySFXLocal")
                    .overload("System.Int16", "UnityEngine.Vector3", "System.Single", "System.Single", "System.Single")
                    .invoke(soundId, _snd_pos, 1.0, 1.0, 1.0);
                return true;
            } catch (_) {}
            try {
                SFXManager.method("PlaySFXLocal").invoke(soundId, _snd_pos, 1.0, 1.0, 1.0);
                return true;
            } catch (_) {}
            return false;
        };

        if (playLocal()) return;

        const NetworkRunner = szFusionRunner();
        if (!NetworkRunner || NetworkRunner.isNull?.()) return;

        const rpcAttempts = [
            () => SFXManager.method("RPC_PlaySFX").invoke(NetworkRunner, soundId, _snd_pos, 1.0, 1.0),
            () => SFXManager.method("RPC_PlaySFX").invoke(NetworkRunner, soundId, 1, _snd_pos, 1.0),
            () => SFXManager.method("RPC_PlaySFX").invoke(NetworkRunner, soundId, _snd_pos, 1, 1),
        ];
        for (const attempt of rpcAttempts) {
            try { attempt(); return; } catch (_) {}
        }
        } catch(e) { console.error("[playButtonSound] failed:", e); }
        //if(!localButtonSounds) { { const _snd_lht = safeField(getInstance(), "leftHandTransform"); const _snd_pos = (_snd_lht && !_snd_lht.isNull?.()) ? _snd_lht.method("get_position").invoke() : zeroVector; SFXManager.method("RPC_PlaySFX").invoke(NetworkRunner, sound, 1, _snd_pos, 1.0); } }
        //else { SFXManager.method("PlaySFXLocal", ["Int16", "Vector3", "Single", "Single", "Single"]).invoke(sound, safeField(getInstance(), "leftHandTransform")?.method("get_position").invoke(), 1.0, 1.0, 1.0); }
        //	public static Void PlaySFXLocal(Int16 sfxID, Vector3 position, Single volume, Single spatialBlend, Single basePitch) { }

        //plop 19
        //elevator? 44
        //magma (sounds clean and cool) 67! SIX SEVEN
        //tech world glass (cuts off) 68
        //arrow hit 75
        //86 fart
        //100 fart 2?
        //hookshot (sounds good ig?) 119
        //unloaded revolver (good button sound?) 138
        //snowball ill keep it in cuz it has potential 160
        //ore pickup like magma again 172
        //that one vending machine thing button 178
        //computer key or stash key whatev (cuts out) 180
        //friend machine 182
        //ducky 191

    }

    function toggleColliders(enabled: any) {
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
            this.toolTip = config.toolTip;
            this.enabled = config.enabled ?? false;
        }
    }

    let currentCategory = 0;
    let currentPage = 0;
	let mainPage = 0;

    function applyPngToButton(obj: any, path: string): boolean {
        if (!path) return false;
        try {
            const File = Il2Cpp.corlib.class("System.IO.File");
            const bytes = File.method("ReadAllBytes").invoke(Il2Cpp.string(path));
            const Texture2D = UnityEngine.class("UnityEngine.Texture2D");
            const tex = Texture2D.new.overload("System.Int32", "System.Int32").invoke(2, 2);
            let loaded = false;
            try {
                const ImageConversion = Il2Cpp.domain.assembly("UnityEngine.ImageConversionModule").image
                    .class("UnityEngine.ImageConversion");
                ImageConversion.method("LoadImage").overload("UnityEngine.Texture2D", "System.Byte[]").invoke(tex, bytes);
                loaded = true;
            } catch (_) {
                try {
                    tex.method("LoadImage").invoke(bytes);
                    loaded = true;
                } catch (e2) {
                    console.error("[SearchIcon] LoadImage failed", e2);
                }
            }
            if (!loaded) return false;
            const renderer = getComponent(obj, Renderer);
            if (!renderer) return false;
            const mat = renderer.method("get_material").invoke();
            try { mat.method("set_mainTexture").invoke(tex); } catch (_) {}
            try { mat.field("_MainTex").value = tex; } catch (_) {}
            return true;
        } catch (e) {
            console.error("[SearchIcon]", e);
            return false;
        }
    }

    let searchMode = false;

    let searchKeyboardOpen = false;

    let searchKeyboardNumMode = false;
    let searchQuery = "";
    let searchPage = 0;
    const SEARCH_SKIP = new Set([
        "Disconnect", "PreviousPage", "NextPage", "GlobalReturn", "Search",
        "Exit Search", "Keyboard: OFF", "Keyboard: ON"
    ]);

    function getSearchResults(): any[] {
        const q = (searchQuery || "").toLowerCase().trim();
        if (!q) return [];
        const out: any[] = [];
        const seen = new Set<string>();
        try {
            for (let c = 0; c < buttons.length; c++) {
                const cat = buttons[c];
                if (!cat) continue;
                for (let b = 0; b < cat.length; b++) {
                    const btn = cat[b];
                    if (!btn || !btn.buttonText) continue;
                    const t = String(btn.buttonText);
                    if (SEARCH_SKIP.has(t)) continue;
                    if (seen.has(t)) continue;
                    if (t.toLowerCase().indexOf(q) !== -1) {
                        seen.add(t);
                        out.push(btn);
                    }
                }
            }
        } catch (_) {}
        return out;
    }

    const ID_HUB = 20;
    const ID_ITEMS = 21;
    const ID_MOBS = 22;
    const ID_PREFABS = 23;
    const ID_VFX = 24;
    const ID_SFX = 25;

    let selectedItemId: string = (typeof itemIDs !== "undefined" && itemIDs.length) ? itemIDs[0] : "item_banana";
    let selectedMobEntry: any = (typeof mobIDs !== "undefined" && mobIDs.length) ? mobIDs[0] : { name: "Angler", id: 1 };
    let selectedPrefabId: string = (typeof prefabIDs !== "undefined" && prefabIDs.length) ? prefabIDs[0] : "DummyPlayerTarget";
    let selectedVfxId = 0;
    let selectedSfxId = 44;

    function makeIdExit(label: string, backTo: number): ButtonInfo {
        return new ButtonInfo({
            buttonText: label,
            method: () => { currentCategory = backTo; currentPage = 0; },
            isTogglable: false,
            toolTip: "Go back"
        });
    }

    function makeIdButton(text: string, toolTip: string, onClick: () => void): ButtonInfo {
        return new ButtonInfo({
            buttonText: text,
            method: onClick,
            isTogglable: false,
            toolTip
        });
    }

    function playSelectedVfxAtPlayer(vfxId: number) {
        try {
            const head = safeField(getInstance(), "headCollider");
            const pos = head ? getTransform(head).method("get_position").invoke() : zeroVector;
            try { ParticleManagerClass.method("PlayParticle", 2).invoke(vfxId, pos); return; } catch (_) {}
            try { ParticleManagerClass.method("SpawnParticle", 2).invoke(vfxId, pos); return; } catch (_) {}
            try { ParticleManagerClass.method("PlayVFX", 2).invoke(vfxId, pos); return; } catch (_) {}
            try { ParticleManager.method("PlayParticle", 2).invoke(vfxId, pos); return; } catch (_) {}
            sendNotification("VFX play failed for id " + vfxId, false);
        } catch (e) { console.error("[VFX]", e); }
    }

    function playSelectedSfx(sfxId: number) {
        try {
            const _snd_lht = safeField(getInstance(), "leftHandTransform");
            const _snd_pos = (_snd_lht && !_snd_lht.isNull?.())
                ? _snd_lht.method("get_position").invoke()
                : zeroVector;
            const id = (sfxId | 0) & 0xffff;
            try {
                SFXManager.method("PlaySFXLocal")
                    .overload("System.Int16", "UnityEngine.Vector3", "System.Single", "System.Single", "System.Single")
                    .invoke(id, _snd_pos, 1.0, 1.0, 1.0);
            } catch (_) {
                try { SFXManager.method("PlaySFXLocal").invoke(id, _snd_pos, 1.0, 1.0, 1.0); } catch (__) {}
            }
        } catch (e) { console.error("[SFX]", e); }
    }

    function buildItemIdCategory(): ButtonInfo[] {
        const out: ButtonInfo[] = [makeIdExit("Exit Items", ID_HUB)];
        for (let i = 0; i < itemIDs.length; i++) {
            const name = String(itemIDs[i]);
            const label = "I" + i + " " + (name.length > 28 ? name.substring(0, 28) : name);
            out.push(makeIdButton(
                label,
                name,
                (function (n, idx) {
                    return function () {
                        selectedItemId = n;
                        itemIndex = idx;
                        currentItemIndex = idx;
                        console.log("[ID] SET itemIndex/currentItemIndex=" + idx + " -> " + n);
                        try {
                            sendNotification("Item [" + idx + "]: " + n, false);
                        } catch (_) {}
                    };
                })(name, i)
            ));
        }
        return out;
    }

    function buildMobIdCategory(): ButtonInfo[] {
        const out: ButtonInfo[] = [makeIdExit("Exit Mobs", ID_HUB)];
        for (let i = 0; i < mobIDs.length; i++) {
            const entry = mobIDs[i];
            const index = i;
            out.push(makeIdButton(
                entry.name + " (" + entry.id + ")",
                "Select mob " + entry.name,
                (function (m, idx) {
                    return function () {
                        selectedMobEntry = m;
                        mobIndex = idx;
                        try {
                            sendNotification("Selected mob [" + idx + "]: " + m.name, false);
                        } catch (_) {}
                        console.log("[ID] mobIndex=" + mobIndex + " name=" + m.name);
                    };
                })(entry, index)
            ));
        }
        return out;
    }

    function buildPrefabIdCategory(): ButtonInfo[] {
        const out: ButtonInfo[] = [makeIdExit("Exit Prefabs", ID_HUB)];
        for (let i = 0; i < prefabIDs.length; i++) {
            const name = String(prefabIDs[i]);
            const label = "P" + i + " " + (name.length > 28 ? name.substring(0, 28) : name);
            out.push(makeIdButton(
                label,
                name,
                (function (n, idx) {
                    return function () {
                        selectedPrefabId = n;
                        prefabListIndex = idx;
                        currentWorldPrefabIndex = idx;
                        console.log("[ID] SET currentWorldPrefabIndex=" + idx + " -> " + n);
                        try {
                            sendNotification("Prefab [" + idx + "]: " + n, false);
                        } catch (_) {}
                    };
                })(name, i)
            ));
        }
        return out;
    }

    function buildVfxIdCategory(): ButtonInfo[] {
                const out: ButtonInfo[] = [makeIdExit("Exit VFX", ID_HUB)];
        // Frida-safe: no Object.keys / hasOwnProperty / for-of
        const vfxList = [
            ["None", 255],
            ["MuzzleFlash_Shotgun", 0],
            ["MuzzleFlash_FlareGun", 1],
            ["CrateBreak", 2],
            ["MuzzleFlash_SmallGun", 3],
            ["MuzzleFlash_GoldRevolver", 4],
            ["MuzzleFlash_DragonPistol", 5],
            ["MuzzleFlash_ViperShotgun", 6],
            ["Explosion_FlareGun", 32],
            ["Explosion_Coins", 33],
            ["Explosion_Nuts", 34],
            ["Explosion_Keys", 35],
            ["Explosion_Balloon", 36],
            ["Explosion_TeleGrenadeSrc", 37],
            ["Player_Touch_Lava", 38],
            ["Portal_Teleport", 39],
            ["Explosion_Coins_Vertical", 40],
            ["Autumn_Leaves_Burst", 41],
            ["Explosion_Feathers", 42],
            ["Explosion_Popcorn", 43],
            ["Electricity_Small", 44],
            ["Impact_Flaregun", 64],
            ["Impact_Snowball", 65],
            ["Impact_GoldRevolver", 66],
            ["Impact_MeleeHit", 67],
            ["Impact_BigGroundHit", 68],
            ["Impact_MeleeHit_CriticalSmall", 69],
            ["Impact_MeleeHit_CriticalLarge", 70],
            ["Impact_MeleeHit_AoE", 71],
            ["Research_ZiplineAttachDetach", 96],
            ["Research_Purchase1RP", 97],
            ["Research_Purchase5RP", 98],
            ["Research_Purchase10RP", 99],
            ["Research_PurchaseRPBundle", 100],
            ["Rope_ZiplineAttachDetach", 110],
            ["MeatExplosion_1", 128],
            ["MeatExplosion_2", 129],
            ["MeatExplosion_Headshot", 130],
            ["ServerRoomSplash_Small", 160],
            ["ServerRoomSplash_Big", 161],
            ["RAMActivationSparks", 162],
            ["GreenBlink", 170],
            ["ConfettiBurst", 174],
            ["Ethereal_Void", 180],
            ["MomBoss_NailBreak", 181],
            ["MidAirJump_Fart", 182],
            ["FuelExplosion", 183]
        ];
        for (let i = 0; i < vfxList.length; i++) {
            const name = String(vfxList[i][0]);
            const vfxId = Number(vfxList[i][1]);
            out.push(makeIdButton(name + " (" + vfxId + ")", "Play VFX " + name, (function (id: number, n: string) {
                return function () {
                    selectedVfxId = id;
                    playSelectedVfxAtPlayer(id);
                    try { sendNotification("VFX: " + n + " #" + id, false); } catch (_) {}
                };
            })(vfxId, name)));
        }
        return out;
    }

    function buildSfxIdCategory(): ButtonInfo[] {
        const out: ButtonInfo[] = [makeIdExit("Exit SFX", ID_HUB)];
        for (let i = 0; i < 256; i++) {
            const sfxId = i;
            out.push(makeIdButton("SFX " + sfxId, "Play SFX " + sfxId, () => {
                selectedSfxId = sfxId;
                buttonSound = sfxId;
                playSelectedSfx(sfxId);
                try { sendNotification("SFX: " + sfxId, false); } catch (_) {}
            }));
        }
        return out;
    }

    function buildIdHubCategory(): ButtonInfo[] {
        return [
            makeIdExit("Exit ID Menu", 2), // Settings
            makeIdButton("Item ID's", "Browse item IDs", () => { currentCategory = ID_ITEMS; currentPage = 0; }),
            makeIdButton("Mob ID's", "Browse mob IDs", () => { currentCategory = ID_MOBS; currentPage = 0; }),
            makeIdButton("Prefab ID's", "Browse prefab IDs", () => { currentCategory = ID_PREFABS; currentPage = 0; }),
            makeIdButton("VFX ID's", "Browse VFX IDs", () => { currentCategory = ID_VFX; currentPage = 0; }),
            makeIdButton("SFX ID's", "Browse SFX IDs", () => { currentCategory = ID_SFX; currentPage = 0; }),
        ];
    }

    let idCategoriesBuilt = false;

    function ensureIdCategoriesBuilt() {
        if (idCategoriesBuilt) return;
        try {
            try { buttons[ID_HUB] = buildIdHubCategory(); } catch (e) { console.error("[ID] hub", e); }
            try { buttons[ID_ITEMS] = buildItemIdCategory(); } catch (e) { console.error("[ID] items", e); }
            try { buttons[ID_MOBS] = buildMobIdCategory(); } catch (e) { console.error("[ID] mobs", e); }
            try { buttons[ID_PREFABS] = buildPrefabIdCategory(); } catch (e) { console.error("[ID] prefabs", e); }
            try { buttons[ID_VFX] = buildVfxIdCategory(); } catch (e) { console.error("[ID] vfx", e); }
            try { buttons[ID_SFX] = buildSfxIdCategory(); } catch (e) { console.error("[ID] sfx", e); }
            idCategoriesBuilt = true;
            rebuildButtonMap();
            console.log("[ID] categories built OK");
        } catch (e) {
            console.error("[ID] ensureIdCategoriesBuilt failed", e);
        }
    }

    const buttons: ButtonInfo[][] = [
        [ // Main [0]
            new ButtonInfo({
                buttonText: "Join Discord",
                method: () => {
                    try {
                        UnityEngineCore.class("UnityEngine.Application").method("OpenURL", 1).invoke(Il2Cpp.string("https://discord.gg/EkvqKq6q3V"));
                    } catch (_e) {
                        try {
                            sendNotification("Discord: https://discord.gg/EkvqKq6q3V", false);
                        } catch (__e) {
                            // ignore
                        }
                    }
                },
                isTogglable: false,
                toolTip: "Check PC"
            }),
            new ButtonInfo({
                buttonText: "Menu Latch On/Off",
                method: () => { szMenuLatch(null); },
                isTogglable: false,
                toolTip: "Keeps the menu open without holding a button. Also: tap B/Y twice, hold both primary buttons 0.35s, or raise your left hand to your face."
            }),
            new ButtonInfo({
                buttonText: "Spawn Bot",
                method: () => { const b = szBotSpawnFront(""); if (b) szBotGreet(b); else sendNotification("bot spawn failed - read the bot message", false); },
                isTogglable: false,
                toolTip: "Spawns a networked bot player next to you - it says what can I do for you"
            }),
            new ButtonInfo({
                buttonText: "Join Lobby ZXZZ",
                method: () => { szJoinByCode("ZXZZ"); },
                isTogglable: false,
                toolTip: "Join the ZXZZ lobby by code (chat: .join <code>)"
            }),
            new ButtonInfo({
                buttonText: "Settings",
                method: () => { currentCategory = 2; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the settings category."
            }),
            new ButtonInfo({
                buttonText: "Movement Mods",
                method: () => { currentCategory = 3; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the movement category."
            }),
            new ButtonInfo({
                buttonText: "Fun Mods",
                method: () => { currentCategory = 4; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the fun category."
            }),
            new ButtonInfo({
                buttonText: "Advantage Mods",
                method: () => { currentCategory = 5; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the advantage category."
            }),
            new ButtonInfo({
                buttonText: "Rig Mods",
                method: () => { currentCategory = 6; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the rig category."
            }),
            new ButtonInfo({
                buttonText: "Misc Mods",
                method: () => { currentCategory = 7; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the misc category."
            }),
            new ButtonInfo({
                buttonText: "Visual Mods",
                method: () => { currentCategory = 8; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the visual category."
            }),
            new ButtonInfo({
                buttonText: "Overpowered Mods",
                method: () => { currentCategory = 9; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the op category."
            }),
            new ButtonInfo({
                buttonText: "Item Mods",
                method: () => { currentCategory = 10; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the items category."
            }),
             new ButtonInfo({
                buttonText: "Prefab Mods",
                method: () => { currentCategory = 11; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the mob category."
            }),
            new ButtonInfo({
                buttonText: "Whitelist Mods",
                method: () => { currentCategory = 13; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the Whitelist category."
            }),
            new ButtonInfo({
                buttonText: "Beta Mods",
                method: () => { currentCategory = 12; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the Beta Mods category."
            }),
            new ButtonInfo({
                buttonText: "Hand spam",
                enableMethod: () => { currentCategory = 14; currentPage = 0; getIndex("Hand spam")!.enabled = false; },
                isTogglable: true,
                toolTip: "Opens the hand spam category."
            }),
            new ButtonInfo({
                buttonText: "RPC Mods",
                enableMethod: () => { currentCategory = 15; currentPage = 0; getIndex("RPC Mods")!.enabled = false; },
                isTogglable: true,
                toolTip: "Opens the RPC category."
            }),
            new ButtonInfo({
                buttonText: "Mob",
                enableMethod: () => { currentCategory = 16; currentPage = 0; getIndex("Mob")!.enabled = false; },
                isTogglable: true,
                toolTip: "Opens the mob category."
            }),
            new ButtonInfo({
                buttonText: "Name Changers",
                method: () => { currentCategory = 17; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the name category."
            }),
            new ButtonInfo({
                buttonText: "Room Mods",
                method: () => { currentCategory = 19; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the Room Mods category."
            }),
            new ButtonInfo({
                buttonText: "Raid",
                method: () => { currentCategory = 26; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the Raid category."
            }),
            new ButtonInfo({
                buttonText: "VFX testing",
                method: () => { currentCategory = 27; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the VFX testing category."
            }),
            new ButtonInfo({
                buttonText: "Spawning",
                method: () => { currentCategory = 28; currentPage = 0 },
                isTogglable: false,
                toolTip: "Spawn queue, spreads, prefabs, mobs and random looks."
            }),
            new ButtonInfo({
                buttonText: "Bots",
                method: () => { currentCategory = 29; currentPage = 0 },
                isTogglable: false,
                toolTip: "Fake networked players + chat commands."
            }),
            new ButtonInfo({
                buttonText: "ESP",
                method: () => { currentCategory = 30; currentPage = 0 },
                isTogglable: false,
                toolTip: "ESP + name tags through walls."
            }),
            new ButtonInfo({
                buttonText: "WAV Soundboard",
                method: () => { currentCategory = 31; currentPage = 0 },
                isTogglable: false,
                toolTip: "Server sided .wav soundboard."
            }),
            new ButtonInfo({
                buttonText: "Fly & Cam",
                method: () => { currentCategory = 32; currentPage = 0 },
                isTogglable: false,
                toolTip: "Fly (no fall), free cam, invisible rig."
            }),
            new ButtonInfo({
                buttonText: "RPC Extra",
                method: () => { currentCategory = 33; currentPage = 0 },
                isTogglable: false,
                toolTip: "Full RPC guard, lag gun, crash gun."
            }),
            new ButtonInfo({
                buttonText: "Credits",
                method: () => { currentCategory = 18; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the credits category."
                
            })
        ],

        [
            new ButtonInfo({
                buttonText: "Disconnect",
                method: () => {
                    try {
                        const NManagerInst = szStaticAny(NManager, ["instance", "Instance"]);
                        if (!NManagerInst || NManagerInst.isNull()) return;
                        try {
                            const runner = NManagerInst.field("_runner").value;
                            if (runner && !runner.isNull?.()) {
                                try { runner.method("Shutdown").invoke(); return; } catch(_) {}
                                try { runner.method("Disconnect", 0).invoke(); return; } catch(_) {}
                                try { runner.method("LeaveRoom").invoke(); return; } catch(_) {}
                            }
                        } catch(_) {}
                        NManagerInst.method("TryShutdownAndCancelConnecting").invoke();
                    } catch(e) { console.error("[Disconnect]", e); }
                },
                isTogglable: false,
                toolTip: "Disconnects you from the room"
            }),
            new ButtonInfo({
                buttonText: "PreviousPage",
                method: () => {
                    if (searchMode) {
                        const results = getSearchResults();
                        const pageSize = 6;
                        const lastPage = Math.max(0, Math.ceil(results.length / pageSize) - 1);
                        searchPage--;
                        if (searchPage < 0) searchPage = lastPage;
                        return;
                    }
                    const lastPage = Math.ceil(buttons[currentCategory].length / 8) - 1;
                    if (currentCategory == 0) {
                        mainPage--;
                        if (mainPage < 0) mainPage = lastPage;
                    } else {
                        currentPage--;
                        if (currentPage < 0) currentPage = lastPage;
                    }
                },
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "NextPage",
                method: () => {
                    if (searchMode) {
                        const results = getSearchResults();
                        const pageSize = 6;
                        const lastPage = Math.max(0, Math.ceil(results.length / pageSize) - 1);
                        searchPage++;
                        if (searchPage > lastPage) searchPage = 0;
                        return;
                    }
                    const lastPage = Math.ceil(buttons[currentCategory].length / 8) - 1;
                    if (currentCategory == 0) {
                        mainPage++;
                        mainPage %= lastPage + 1;
                    } else {
                        currentPage++;
                        currentPage %= lastPage + 1;
                    }
                },
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "GlobalReturn",
                method: () => {
                    currentCategory = 0;
                    currentPage = 0;
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            })
        ],

        [ // Settings [2]
            new ButtonInfo({
                buttonText: "Exit Settings",
                method: () => {
                    currentCategory = 0;
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "ID's",
method: () => {
    ensureIdCategoriesBuilt();
    currentCategory = ID_HUB;
    currentPage = 0;
},
                    isTogglable: false,
                    toolTip: "easier id selection"
            }),
            new ButtonInfo({
                buttonText: "Change Menu Theme",
                method: () => {
                    themeIndex++;
                    themeIndex %= 10;

                    switch (themeIndex) {
                        case 0:
                            bgColor = [1.0, 0.5, 0.0, 1.0];
                            textColor = [1.0, 0.7450981, 0.4901961, 1.0];

                            buttonColor = [0.666, 0.333, 0.0, 1.0];
                            buttonPressedColor = [0.333, 0.150, 0.0, 1.0];
                            //boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 1:
                            bgColor = [1.0, 0.0, 0.0, 1.0];
                            textColor = [1.0, 1.0, 1.0, 1.0];

                            buttonColor = [0.0, 0.0, 0.0, 1.0];
                            buttonPressedColor = [1.0, 0.0, 0.0, 1.0];
                            //boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 2:
                            bgColor = [0.0, 1.0, 0.0, 1.0];
                            textColor = [1.0, 1.0, 1.0, 1.0];

                            buttonColor = [0.0, 0.0, 0.0, 1.0];
                            buttonPressedColor = [0.0, 1.0, 0.0, 1.0];
                            //boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 3:
                            bgColor = [0.0, 0.0, 1.0, 1.0];
                            textColor = [1.0, 1.0, 1.0, 1.0];

                            buttonColor = [0.0, 0.0, 0.0, 1.0];
                            buttonPressedColor = [0.0, 0.0, 1.0, 1.0];
                            //boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 4:
                            bgColor = [0.5, 0.0, 0.5, 1.0];
                            textColor = [1.0, 0.9, 1.0, 1.0];

                            buttonColor = [0.25, 0.0, 0.25, 1.0];
                            buttonPressedColor = [0.7, 0.0, 0.7, 1.0];
                            //boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 5:
                            bgColor = [0.0, 0.7, 0.7, 1.0];
                            textColor = [1.0, 0.2, 0.8, 1.0];

                            buttonColor = [0.0, 0.3, 0.3, 1.0];
                            buttonPressedColor = [1.0, 0.0, 0.7, 1.0];
                            //boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 6:
                            bgColor = [0.9, 0.7, 0.1, 1.0];
                            textColor = [0.0, 0.0, 0.0, 1.0];

                            buttonColor = [0.2, 0.2, 0.2, 1.0];
                            buttonPressedColor = [1.0, 0.84, 0.0, 1.0];
                            //boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 7:
                            bgColor = [0.7, 0.9, 1.0, 1.0];
                            textColor = [0.1, 0.2, 0.4, 1.0];

                            buttonColor = [0.5, 0.7, 0.9, 1.0];
                            buttonPressedColor = [0.2, 0.4, 0.8, 1.0];
                            //boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 8:
                            bgColor = [0.6, 0.0, 0.0, 1.0];
                            textColor = [1.0, 0.7, 0.2, 1.0];

                            buttonColor = [0.2, 0.0, 0.0, 1.0];
                            buttonPressedColor = [1.0, 0.3, 0.0, 1.0];
                            //boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 9:
                            bgColor = [0.05, 0.05, 0.1, 1.0];
                            textColor = [0.6, 0.8, 1.0, 1.0];

                            buttonColor = [0.1, 0.1, 0.2, 1.0];
                            buttonPressedColor = [0.4, 0.6, 1.0, 1.0];
                            //boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 10:
                            bgColor = [1.0, 0.55, 0.0, 1.0];
                            textColor = [1.0, 1.0, 1.0, 1.0];

                            buttonColor = [0.15, 0.15, 0.15, 1.0];
                            buttonPressedColor = [1.0, 0.75, 0.0, 1.0];
                            //boardMaterial.method("set_color").invoke(bgColor);
                            break;
                    }
                },
                isTogglable: false,
                toolTip: "Changes the theme of the menu."
            }),
            new ButtonInfo({
    buttonText: "Dump IL2CPP",
    method: () => {
        try {
            if (Il2Cpp && Il2Cpp.domain) {
                console.log("[+] Starting IL2CPP dump...");

                Il2Cpp.dump(
                    "QuestDump.cs",
                    "/sdcard/Android/data/woosterGames.animalCompany"
                );
                console.log("[+] Dump saved to /sdcard/Android/data/woosterGames.animalCompany");
            }
        } catch (e) {
            console.log("Dump Error:", e);
        }
    },
    isTogglable: false,
    toolTip: "Creates a full IL2CPP dump."
}),
            new ButtonInfo({
                buttonText: "Change Eject Dupe Amount",
                method: () => {
                    ejectDupeIndex++;
                    ejectDupeIndex %= ejectDupeValues.length;
                    ejectDupeAmount = ejectDupeValues[ejectDupeIndex];
                    sendNotification("<color=grey>[</color><color=#8000ff>MENU</color><color=grey>]</color> " + "New eject dupe amount: " + ejectDupeAmount, false);
                },
                isTogglable: false,
                toolTip: "Cycles through preset dupe amounts."
            }),
            new ButtonInfo({
                buttonText: "Jelly Time & duration",
                method: () => {
                    jellywowes++;
                    if (jellywowes > 1.0) {
                        jellywowes = 1.0;
                    }
                    sendNotification("<color=grey>[</color><color=#8000ff>MENU</color><color=grey>]</color> " + "New jelly time & duration: " + jellywowes, false);
                },
                isTogglable: false,
                toolTip: "Cycles through preset dupe amounts."
            }),
            new ButtonInfo({
                buttonText: "Change Head Size Amount",
                method: () => {
                    headSizeIndex++;
                    headSizeIndex %= headSizeValues.length;
                    headSizeAmount = headSizeValues[headSizeIndex];
                    sendNotification("<color=grey>[</color><color=#8000ff>MENU</color><color=grey>]</color> " + "New head size amount: " + headSizeAmount, false);
                },
                isTogglable: false,
                toolTip: "Cycles through preset head size amounts."
            }),
            new ButtonInfo({
                buttonText: "Change Sound File",
                method: () => {
                    soundFileIndex++;
                    soundFileIndex %= soundFileFiles.length;
                    sendNotification("<color=grey>[</color><color=#8000ff>MENU</color><color=grey>]</color> " + "New head size amount: " + soundFileFiles[soundFileIndex], false);
                },
                isTogglable: false,
                toolTip: "Cycles through preset head size amounts."
            }),

            new ButtonInfo({
                buttonText: "Play Sound",
                method: () => {

                    if (rightSecondary && !previousSoundKey) {
                        PlayAudioFromFile("/sdcard/Android/data/woosterGames.animalCompany/files/1", soundFileFiles[soundFileIndex]);
                    }

                    //if (!rightSecondary && previousSoundKey) {
                    //    toggleColliders(true);
                    //}

                    previousSoundKey = rightSecondary;
                },
                isTogglable: true,
                toolTip: "Changes the theme of the menu."
            }),

            new ButtonInfo({
                buttonText: "Fix Mic",
                method: () => {
                    FixMic();
                },
                isTogglable: false,
                toolTip: "Fixes your player mic."
            }),

            new ButtonInfo({
                buttonText: "Negative Head Size",
                method: () => negativeHeadSize = true,
                disableMethod: () => negativeHeadSize = false,
                isTogglable: true,
                toolTip: "Makes the current set head size amount negative to make your head inside out."
            }),

            new ButtonInfo({
                buttonText: "Local Button Sounds",
                enabled: true,
                enableMethod: () => localButtonSounds = true,
                disableMethod: () => localButtonSounds = false,
                toolTip: "Makes players not be able to hear your button sounds."
            }),
			new ButtonInfo({
				buttonText: "Disable Button Sounds",
				enabled: true,
				enableMethod: () => btnSoundsDisabled = true,
				disableMethod: () => btnSoundsDisabled = false,
				toolTip: "Turna off the button sounds."
			}),

            new ButtonInfo({
                buttonText: "Change Button Sound",
                method: () => {
                    //if(rightGrab){
                    //   buttonIndex--;
                    //}
                    //else{
                    //    buttonIndex++;
                    //}
                    //console.log(buttonIndex);
                    buttonIndex++;
                    buttonIndex %= 5;

                    switch (buttonIndex) {
                        case 0:
                            buttonSound = 44;
                            break;
                        case 1:
                            buttonSound = 67;
                            break;
                        case 2:
                            buttonSound = 68;
                            break;
                        case 3:
                            buttonSound = 75;
                            break;
                        case 4:
                            buttonSound = 100;
                            break;
                        case 5:
                            buttonSound = 119;
                            break;
                        case 6:
                            buttonSound = 138;
                            break;
                        case 7:
                            buttonSound = 160;
                            break;
                        case 8:
                            buttonSound = 172;
                            break;
                        case 9:
                            buttonSound = 178;
                            break;
                        case 10:
                            buttonSound = 180;
                            break;
                        case 11:
                            buttonSound = 182;
                            break;
                        case 12:
                            buttonSound = 191;
                    }
                    //sendNotification("<color=grey>[</color><color=#8000ff>MENU</color><color=grey>]</color> " + "New sound index: " + buttonIndex, false);
                    // plop

                            //plop 19
                },
                isTogglable: false,
                toolTip: "Changes the button sound."
            }),
            //new ButtonInfo({
            //    buttonText: "button that does nothing",
            //    method: () => {
            //        return;
            //    },
            //    isTogglable: false,
            //    toolTip: "Changes the button sound."
            //}),
            new ButtonInfo({
                buttonText: "Change Item ID",
                method: () => {
                    if(rightGrab){
                       itemIndex--;
                    }
                    else{
                        itemIndex++;
                    }
                    console.log(itemIDs[itemIndex]);
                    sendNotification("<color=grey>[</color><color=#8000ff>MENU</color><color=grey>]</color> " + "New item index: " + itemIDs[itemIndex], false);
                    //buttonIndex %= 5;

                    //switch (buttonIndex) {
                    //    case 0:
                    //        buttonSound = 8;
                    //        break;
                    //    case 1:
                    //        buttonSound = 66;
                    //        break;
                    //    case 2:
                    //        buttonSound = 67;
                    //        break;
                    //    case 3:
                    //        buttonSound = 84;
                    //        break;
                    //    case 4:
                    //        buttonSound = 106;
                    //        break;
                    //    case 5:
                    //        buttonSound = 189;
                    //        break;
                    //}
                },
                isTogglable: false,
                toolTip: "Changes the item ID. Hold right grip to go down"
            }),
            new ButtonInfo({
                buttonText: "Change hue When Spawning Items",
                method: () => {
                    if(rightGrab){
                       huespawner += 1.0;
                    }
                    else if (!rightGrab){
                        huespawner -= 1.0;
                    }
                    if (huespawner > 170.0) {
                        huespawner = 170.0;
                    }
                    else if (huespawner < -27.0) {
                        huespawner = 0.0;
                    }
                },
                isTogglable: false,
                toolTip: "Changes the hue. Hold right grip to go up"
            }),
            new ButtonInfo({
                buttonText: "Change saturation When Spawning Items",
                method: () => {
                    if(rightGrab){
                       saturationspawner += 1.0;
                    }
                    else if (!rightGrab){
                        saturationspawner -= 1.0;
                    }
                    if (saturationspawner > 120.0) {
                        saturationspawner = 120.0;
                    }
                    else if (saturationspawner < 0.0) {
                        saturationspawner = 0.0;
                    }
                },
                isTogglable: false,
                toolTip: "Changes the saturation. Hold right grip to go up"
            }),
            new ButtonInfo({
                buttonText: "Custom Scale Held Item",
                method: () => {
                    try {
                        const player = szLocalNP();
                        if (!player)
                            return;
                        const interactor = player.method("GetHandInteractor", 1).invoke(0);
                        if (!interactor)
                            return;
                        const itemAnchor = interactor.field("_itemAnchor").value;
                        if (!itemAnchor)
                            return;
                        const grabbable = itemAnchor.method("get_grabbableObject").invoke();
                        if (!grabbable)
                            return;
                        if (rightGrab) {
                            scaleVal++;
                            if (scaleVal > 127)
                                scaleVal = -127;
                        }
                        if (leftGrab) {
                            scaleVal--;
                            if (scaleVal < -127)
                                scaleVal = 127;
                        }
                        grabbable.method("set_scaleModifier").invoke(scaleVal);
                    } catch (e) {
                        console.error(e);
                    }
                },
                isTogglable: true,
                toolTip: "Hold A to increase, grip to decrease scale of held item."
            }),
            new ButtonInfo({
                buttonText: "Snowball minigun [huge]",
                isTogglable: true,
                method: (() => {
                    // — delay lives in this closure, persists across frames
                    let delay = 0;
                    function rand(min: number, max: number) {
                        return Math.floor(Math.random() * (max - min + 1)) + min;
                    }
                    return () => {
                        try {
                            if (!rightGrab) return;
                            if (!rightTrigger) return;
                            // call Time directly — module-level `time` is shadowed by a const 0 inside perform()
                            const now: number = Time.method("get_time").invoke();
                            if (now < delay) return;
                            delay = now + 0.00;
                            const pos     = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
                            const forward = safeField(getInstance(), "rightHandTransform")?.method("get_forward").invoke();
                            const result  = PrefabGen.method("SpawnItem", 4).invoke(
                                Il2Cpp.string("item_snowball"),
                                pos, identityQuaternion, NULL
                            );
                            if (!result || result.handle.isNull()) return;
                            const g = result.method("GetComponent", 1).inflate(GBOClass).invoke();
                            if (g && !g.isNull()) {
                                g.method("set_colorHue").invoke(rand(-120, 120));
                                g.method("set_colorSaturation").invoke(rand(-127, 127));
                                g.method("set_scaleModifier").invoke(127);
                                g.method("AddExternalForceVelocity", 1).invoke(
                                    Vector3.method("op_Multiply", 2).invoke(forward, 100)
                                );
                            }
                        } catch(e) { console.error("sperm error:", e); }
                    };
                })(),
                toolTip: "Spawns white snowballs in a stream (hold right grip)."
            }),
            new ButtonInfo({
                buttonText: "Change jelly",
                method: () => {
                    if(rightGrab){
                       jellyspawner += 1.0;
                    }
                    else if (!rightGrab){
                        jellyspawner -= 1.0;
                    }
                    if (jellyspawner > 10.0) {
                        jellyspawner = 10.0;
                    }
                    else if (jellyspawner < 0.0) {
                        jellyspawner = 0.0;
                    }
                },
                isTogglable: false,
                toolTip: "Changes the jelly. Hold right grip to go up"
            }),

            new ButtonInfo({
                buttonText: "Change Menu Scale",
                method: () => {
                    menuscale += 0.1;
                    if (menuscale > 1.5) {
                        menuscale = 0.3;
                    }
                },
                isTogglable: false,
                toolTip: "Changes the button sound."
            }),
            new ButtonInfo({
                buttonText: "Freeze Player in Menu",
                enabled: false,
                method: () => {
                    if (menu != null) {
                        if (closePosition == null) {
                            closePosition = getTransform(rigidbody).method("get_position").invoke();
                        }
                        else {
                            getTransform(rigidbody).method("set_position").invoke(closePosition);
                            szSetVel(getRigidbody(), zeroVector);
                        }
                    } else {
                        closePosition = null;
                    }
                },
                toolTip: "Freezes your character while in the menu."
            }),
            new ButtonInfo({
                buttonText: "Button Notifications",
                enabled: true,
                method: () => buttonNotifications = true,
                disableMethod: () => buttonNotifications = false,
                toolTip: "Shows notifications when clicking menu buttons, may cause lag."
            }),
            new ButtonInfo({
                buttonText: "Right Hand",
                method: () => righthand = true,
                disableMethod: () => righthand = true,
                toolTip: "Lets you switch menu hand."
            }),
            new ButtonInfo({
                buttonText: "Lerp Menu",
                method: () => LerpMenu = true,
                disableMethod: () => LerpMenu = false,
                toolTip: "Makes the menu Lerped."
            }),
            new ButtonInfo({
                buttonText: "High Punch Power",
                enableMethod: () => highPunchPower = true,
                disableMethod: () => highPunchPower = false,
                toolTip: "Makes punch mod more powerful."
            }),


new ButtonInfo({
    buttonText: "+ prefab",
    method: () => {
        currentWorldPrefabIndex =
            (currentWorldPrefabIndex + 1) % worldPrefabs.length;

        sendNotification(
            `Prefab: ${worldPrefabs[currentWorldPrefabIndex]}`
        );
    },
    isTogglable: false,
    toolTip: "Next non-item prefab"
}),


new ButtonInfo({
    buttonText: "- prefab",
    method: () => {
        currentWorldPrefabIndex =
            (currentWorldPrefabIndex - 1 + worldPrefabs.length) % worldPrefabs.length;

        sendNotification(
            `Prefab: ${worldPrefabs[currentWorldPrefabIndex]}`
        );
    },
    isTogglable: false,
    toolTip: "Previous non-item prefab"
}),


new ButtonInfo({
    buttonText: "prefab spawnling",
    method: () => {
        try {
            const player = szLocalNP();
            if (!player) return;

            const NetworkPrefabSheet = Il2Cpp
                .domain
                .assembly("AnimalCompany")
                .image
                .class("AnimalCompany.NetworkPrefabSheet");

            const globalRefs = NetworkPrefabSheet.method("get_globalRefs").invoke();
            if (!globalRefs) return;

            const prefabName = worldPrefabs[currentWorldPrefabIndex];
            const prefabNetObj = globalRefs.field(prefabName).value;
            if (!prefabNetObj) return;

            const prefabGameObject = prefabNetObj.method("get_gameObject").invoke();

            const FlareGun = Il2Cpp
                .domain
                .assembly("AnimalCompany")
                .image
                .class("AnimalCompany.FlareGun");

            for (let handIndex = 0; handIndex <= 1; handIndex++) {
                const interactor = player.method("GetHandInteractor", 1).invoke(handIndex);
                if (!interactor) continue;

                const itemAnchor = interactor.field("_itemAnchor").value;
                if (!itemAnchor) continue;

                const grabbable = itemAnchor.method("get_grabbableObject").invoke();
                if (!grabbable) continue;

                const gameObject = grabbable.method("get_gameObject").invoke();
                if (!gameObject) continue;

                const flareGun = gameObject
                    .method("GetComponent", 1)
                    .inflate(FlareGun)
                    .invoke();

                if (!flareGun) continue;

                flareGun.field("_projectilePrefab").value = prefabGameObject;
                flareGun.field("_sfxShoot").value = null;
                flareGun.field("_sfxShootEmpty").value = null;
            }

            sendNotification(`prefab: ${prefabName}`);
        } catch (e) {
            console.error(e);
        }
    },
    isTogglable: false,
    toolTip: "Load selected non-item prefab into flare gun"
}),





new ButtonInfo({
    buttonText: "+ item",
    method: () => {
        currentItemIndex =
            (currentItemIndex + 1) % itemPrefabs.length;

        sendNotification(
            `Item: ${itemPrefabs[currentItemIndex]}`
        );
    },
    isTogglable: false,
    toolTip: "Next item_ prefab"
}),

new ButtonInfo({
    buttonText: "- item",
    method: () => {
        currentItemIndex =
            (currentItemIndex - 1 + itemPrefabs.length) % itemPrefabs.length;

        sendNotification(
            `Item: ${itemPrefabs[currentItemIndex]}`
        );
    },
    isTogglable: false,
    toolTip: "Previous item_ prefab"
}),



new ButtonInfo({
    buttonText: "item spawnling",
    method: () => {
        try {
            const player = szLocalNP();
            if (!player) return;

            const NetworkPrefabSheet = Il2Cpp
                .domain
                .assembly("AnimalCompany")
                .image
                .class("AnimalCompany.NetworkPrefabSheet");

            const globalRefs = NetworkPrefabSheet.method("get_globalRefs").invoke();
            if (!globalRefs) return;

            const prefabName = itemPrefabs[currentItemIndex];
            const prefabNetObj = globalRefs.field(prefabName).value;
            if (!prefabNetObj) return;

            const prefabGameObject = prefabNetObj.method("get_gameObject").invoke();

            const FlareGun = Il2Cpp
                .domain
                .assembly("AnimalCompany")
                .image
                .class("AnimalCompany.FlareGun");

            for (let handIndex = 0; handIndex <= 1; handIndex++) {
                const interactor = player.method("GetHandInteractor", 1).invoke(handIndex);
                if (!interactor) continue;

                const itemAnchor = interactor.field("_itemAnchor").value;
                if (!itemAnchor) continue;

                const grabbable = itemAnchor.method("get_grabbableObject").invoke();
                if (!grabbable) continue;

                const gameObject = grabbable.method("get_gameObject").invoke();
                if (!gameObject) continue;

                const flareGun = gameObject
                    .method("GetComponent", 1)
                    .inflate(FlareGun)
                    .invoke();

                if (!flareGun) continue;

                flareGun.field("_projectilePrefab").value = prefabGameObject;
                flareGun.field("_sfxShoot").value = null;
                flareGun.field("_sfxShootEmpty").value = null;
            }

            sendNotification(`item: ${prefabName}`);
        } catch (e) {
            console.error(e);
        }
    },
    isTogglable: false,
    toolTip: "Load selected item_ prefab into flare gun"
}),


        ],

        [ // Movement Mods [3]
            new ButtonInfo({
                buttonText: "Exit Movement Mods",
                method: () => {
                    currentCategory = 0;
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
new ButtonInfo({
    buttonText: "Stick Movement",
    method: () => {
        const speed = flySpeed;
        const deadzone = 0.15;

        const lx = Math.abs(leftStickX) > deadzone ? leftStickX : 0;
        const ly = Math.abs(leftStickY) > deadzone ? leftStickY : 0;
        const ry = Math.abs(rightStickY) > deadzone ? rightStickY : 0;

        if (lx === 0 && ly === 0 && ry === 0) return; // no input, stay in place

        const headTransform = getTransform(safeField(getInstance(), "headCollider"));
        const forward = headTransform.method("get_forward").invoke();
        const right   = headTransform.method("get_right").invoke();
        const up      = Vector3.field("upVector").value;

        const fwdMove   = Vector3.method("op_Multiply", 2).invoke(forward, ly * speed * deltaTime);
        const strafeMove = Vector3.method("op_Multiply", 2).invoke(right, lx * speed * deltaTime);
        const upMove    = Vector3.method("op_Multiply", 2).invoke(up, ry * speed * deltaTime);

        let combined = Vector3.method("op_Addition", 2).invoke(fwdMove, strafeMove);
        combined = Vector3.method("op_Addition", 2).invoke(combined, upMove);

        const currentPos = getTransform(getGTPlayer()).method("get_position").invoke();
        const newPos = Vector3.method("op_Addition", 2).invoke(currentPos, combined);
        getTransform(getGTPlayer()).method("set_position").invoke(newPos);
    },
    isTogglable: true,
    toolTip: "Left stick fwd/back/left/right = move accordingly. Right stick up/down = move up/down."
}),

        new ButtonInfo({
          buttonText: "Platforms",
          enableMethod: () => {
            Destroy(movementPlatformLeft);
            Destroy(movementPlatformRight);
            movementPlatformLeft = null;
            movementPlatformRight = null;
            sendNotification("Platforms ON", false);
          },
          disableMethod: () => {
            Destroy(movementPlatformLeft);
            Destroy(movementPlatformRight);
            movementPlatformLeft = null;
            movementPlatformRight = null;
            sendNotification("Platforms OFF", false);
          },
          isTogglable: true,
          method: () => {
            try {
              const updateHandPlatform = (handTransform, isHeld, wasHeld, side) => {
                const current = side === "left" ? movementPlatformLeft : movementPlatformRight;
                if (!isHeld) {
                  Destroy(current);
                  if (side === "left")
                    movementPlatformLeft = null;
                  else
                    movementPlatformRight = null;
                  return;
                }
                if (!wasHeld) {
                  const handPos = handTransform.method("get_position").invoke();
                  const downPos = [
                    handPos.field("x").value,
                    handPos.field("y").value - 0.18,
                    handPos.field("z").value
                  ];
                  const created = createSolidPlatform(downPos, [0.24, 0.025, 0.24], [0.95, 0.4, 0.03, 0.92]);
                  if (side === "left")
                    movementPlatformLeft = created;
                  else
                    movementPlatformRight = created;
                }
              };
              updateHandPlatform(leftHandTransform, leftGrab, prevLeftGrab, "left");
              updateHandPlatform(rightHandTransform, rightGrab, prevRightGrab, "right");
            } catch (e) {
              console.error("Platforms:", e);
            }
          },
          toolTip: "Spawns platforms when holding your grip"
        }),

        new ButtonInfo({
          buttonText: "Platforms",
          enableMethod: () => {
            Destroy(movementPlatformLeft);
            Destroy(movementPlatformRight);
            movementPlatformLeft = null;
            movementPlatformRight = null;
            sendNotification("Platforms ON", false);
          },
          disableMethod: () => {
            Destroy(movementPlatformLeft);
            Destroy(movementPlatformRight);
            movementPlatformLeft = null;
            movementPlatformRight = null;
            sendNotification("Platforms OFF", false);
          },
          isTogglable: true,
          method: () => {
            try {
              const updateHandPlatform = (handTransform, isHeld, wasHeld, side) => {
                const current = side === "left" ? movementPlatformLeft : movementPlatformRight;
                if (!isHeld) {
                  Destroy(current);
                  if (side === "left")
                    movementPlatformLeft = null;
                  else
                    movementPlatformRight = null;
                  return;
                }
                if (!wasHeld) {
                  const handPos = handTransform.method("get_position").invoke();
                  const downPos = [
                    handPos.field("x").value,
                    handPos.field("y").value - 0.18,
                    handPos.field("z").value
                  ];
                  const created = createSolidPlatform(downPos, [0.24, 0.025, 0.24], [0.95, 0.4, 0.03, 0.92]);
                  if (side === "left")
                    movementPlatformLeft = created;
                  else
                    movementPlatformRight = created;
                }
              };
              updateHandPlatform(leftHandTransform, leftTrigger, prevLeftTrigger, "left");
              updateHandPlatform(rightHandTransform, rightTrigger, prevRightTrigger, "right");
            } catch (e) {
              console.error("Platforms:", e);
            }
          },
          toolTip: "Spawns platforms when holding your Trigger"
        }),

            //new ButtonInfo({
            //    buttonText: "Frozone",
            //    method: () => {
            //        if (leftGrab) {
            //            if (leftPlatform == null) {
            //                const handTransform = leftHandTransform;
            //                leftPlatform = createObject(handTransform.method("get_position").invoke(), handTransform.method("get_rotation").invoke(), [0.025, 0.15, 0.2], 3, bgColor);
            //                addComponent(leftPlatform, GorillaSurfaceOverride).field("overrideIndex").value = 61;
            //            }
            //        } else {
            //            if (leftPlatform != null) {
            //                Destroy(leftPlatform);
            //                leftPlatform = null;
            //            }
            //        }
//
            //        if (rightGrab) {
            //            if (rightPlatform == null) {
            //                const handTransform = rightHandTransform;
            //                rightPlatform = createObject(handTransform.method("get_position").invoke(), handTransform.method("get_rotation").invoke(), [0.025, 0.15, 0.2], 3, bgColor);
            //                addComponent(rightPlatform, GorillaSurfaceOverride).field("overrideIndex").value = 61;
            //            }
            //        } else {
            //            if (rightPlatform != null) {
            //                Destroy(rightPlatform);
            //                rightPlatform = null;
            //            }
            //        }
            //    },
            //    toolTip: "Spawns slippy platforms when pressing grip."
            //}),

            new ButtonInfo({
                buttonText: "Fly",
                method: () => {
                    if (rightPrimary) {
                        szSetVel(getRigidbody(), Vector3.field("zeroVector").value);

                        const transform = getTransform(getGTPlayer());
                        let forward = getTransform(safeField(getInstance(), "headCollider")).method("get_forward").invoke();

                        let position = transform.method("get_position").invoke();
                        forward = Vector3.method("op_Multiply", 2).invoke(forward, 25.0 * deltaTime);

                        position = Vector3.method("op_Addition", 2).invoke(position, forward);

                        transform.method("set_position").invoke(position);
                    }
                },
                toolTip: "Lets you fly around while holding A."
            }),

            new ButtonInfo({
                buttonText: "Trigger Fly",
                method: () => {
                    if (rightTrigger) {
                        szSetVel(getRigidbody(), Vector3.field("zeroVector").value);

                        const transform = getTransform(getGTPlayer());
                        let forward = getTransform(safeField(getInstance(), "headCollider")).method("get_forward").invoke();

                        let position = transform.method("get_position").invoke();
                        forward = Vector3.method("op_Multiply", 2).invoke(forward, 25.0 * deltaTime);

                        position = Vector3.method("op_Addition", 2).invoke(position, forward);

                        transform.method("set_position").invoke(position);
                    }
                },
                toolTip: "Lets you fly around while holding trigger."
            }),

            new ButtonInfo({
                buttonText: "Up And Down",
                method: () => {
                    if (rightTrigger && rightGrab) {
                        szSetVel(getRigidbody(), Vector3.field("zeroVector").value);
                    }
                    if (rightTrigger && !rightGrab) {
                        getRigidbody()?.method("AddForce").invoke(Vector3.field("upVector").value, 175 * deltaTime);
                    }
                    if (!rightTrigger && rightGrab) {
                        getRigidbody()?.method("AddForce").invoke(Vector3.field("downVector").value, 175 * deltaTime);
                    }
                },
                toolTip: "Makes you go up when holding trigger, and down when holding grip."
            }),
            new ButtonInfo({
                buttonText: "Size Changer",
                disableMethod: () => {
                    { const _gtp = getGTPlayer(); if (_gtp) _gtp.field("<playerScale>k__BackingField").value = 1; }
                    //getTransform(LocalRig).method("set_localScale").invoke(Vector3.field("one").value.method("op_Multiply").invoke(LocalRig.field("NativeScale").value));
                },
                method: () => {
                    if (rightTrigger) {
                        { const _gtp = getGTPlayer(); if (_gtp) _gtp.field("<playerScale>k__BackingField").value += 0.01; }
                        //getTransform(LocalRig).method("set_localScale").invoke(Vector3.field("one").value.method("op_Multiply").invoke(LocalRig.field("NativeScale").value));
                    }
                    if (leftTrigger) {
                        { const _gtp = getGTPlayer(); if (_gtp) _gtp.field("<playerScale>k__BackingField").value -= 0.01; }
                        //getTransform(LocalRig).method("set_localScale").invoke(Vector3.field("one").value.method("op_Multiply").invoke(LocalRig.field("NativeScale").value));
                    }
                },
                toolTip: "Makes you able to change size with triggers."
            }),
            new ButtonInfo({
                buttonText: "Checkpoint",
                disableMethod: () => {
                    if (checkpoint != null) {
                        Destroy(checkpoint);
                        checkpoint = null;
                    }
                },
                method: () => {
                    if (rightGrab && rightPrimary && leftPrimary) {
                        if (checkpoint == null) {
                            const handTransform = safeField(getInstance(), "rightHandTransform");
                            if (!handTransform || handTransform.isNull?.()) return;
                            checkpoint = createObject(handTransform.method("get_position").invoke(), identityQuaternion, [0.2, 0.2, 0.2], 3, bgColor);
                            Destroy(getComponent(checkpoint, BoxCollider));
                        } else {
                            const handTransform = safeField(getInstance(), "rightHandTransform");
                            if (!handTransform || handTransform.isNull?.()) return;
                            checkpoint.method("get_transform").invoke().method("set_position").invoke(handTransform.method("get_position").invoke())
                        }
                    }
                    if (rightPrimary && leftPrimary) {
                        if (checkpoint != null) {
                            teleportPlayer(checkpoint.method("get_transform").invoke().method("get_position").invoke())
                            szSetVel(getRigidbody(), zeroVector);
                        }
                    }
                },
                toolTip: "Place a checkpoint with grip and teleport to it with A."
            }),


            //new ButtonInfo({
            //    buttonText: "No Tag Freeze",
            //    method: () => { const _gtp = getGTPlayer(); if (_gtp) _gtp.field("disableMovement").value = false,
            //    toolTip: "Disables tag freeze on your character.",
            //}),

            new ButtonInfo({
                buttonText: "Low Gravity",
                method: () => {
                    const force = Vector3.method("op_Multiply", 2).invoke(Vector3.field("upVector").value, (deltaTime * (6.66 / deltaTime)));
                    rigidbody.method("AddForce", 2).invoke(force, 5);
                },
                toolTip: "Makes gravity lower on your character."
            }),

            new ButtonInfo({
                buttonText: "Zero Gravity",
                method: () => {
                    const force = Vector3.method("op_Multiply", 2).invoke(Vector3.field("upVector").value, (deltaTime * (9.81 / deltaTime)));
                    rigidbody.method("AddForce", 2).invoke(force, 5);
                },
                toolTip: "Makes gravity lower on your character."
            }),

            new ButtonInfo({
                buttonText: "High Gravity",
                method: () => {
                    const force = Vector3.method("op_Multiply", 2).invoke(Vector3.field("downVector").value, (deltaTime * (7.77 / deltaTime)));
                    rigidbody.method("AddForce", 2).invoke(force, 5);
                },
                toolTip: "Makes gravity higher on your character."
            }),

            //new ButtonInfo({
            //    buttonText: "Weak Wall Walk",
            //    method: () => {
            //        if (getGTPlayer()?.method("IsHandTouching").invoke(true) || getGTPlayer()?.method("IsHandTouching").invoke(false)) {
            //            const ray = safeField(getGTPlayer(), "lastHitInfoHand");
            //            walkPos = ray.method("get_point").invoke();
            //            walkNormal = ray.method("get_normal").invoke();
            //        }
            //        if (walkPos != Vector3.field("zeroVector").value && rightGrab) {
            //            const force = Vector3.method("op_Multiply", 2).invoke(walkNormal, -5);
            //            getRigidbody()?.method("AddForce").invoke(force, 5);
            //            const zeroForce = Vector3.method("op_Multiply", 2).invoke(Vector3.field("upVector").value, (deltaTime * (9.81 / deltaTime)));
            //            rigidbody.method("AddForce", 2).invoke(zeroForce, 5);
            //        }
            //    },
            //    toolTip: "Makes you get brought towards any wall you touch when holding grip, but weaker."
            //}),
//
            //new ButtonInfo({
            //    buttonText: "Wall Walk",
            //    method: () => {
            //        if (getGTPlayer()?.method("IsHandTouching").invoke(true) || getGTPlayer()?.method("IsHandTouching").invoke(false)) {
            //            const ray = safeField(getGTPlayer(), "lastHitInfoHand");
            //            walkPos = ray.method("get_point").invoke();
            //            walkNormal = ray.method("get_normal").invoke();
            //        }
            //        if (walkPos != Vector3.field("zeroVector").value && rightGrab) {
            //            const force = Vector3.method("op_Multiply", 2).invoke(walkNormal, -9.81);
            //            getRigidbody()?.method("AddForce").invoke(force, 5);
            //            const zeroForce = Vector3.method("op_Multiply", 2).invoke(Vector3.field("upVector").value, (deltaTime * (9.81 / deltaTime)));
            //            rigidbody.method("AddForce", 2).invoke(zeroForce, 5);
            //        }
            //    },
            //    toolTip: "Makes you get brought towards any wall you touch when holding grip."
            //}),

            new ButtonInfo({
                buttonText: "Teleport Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const gunPointer = gunData.gunPointer;

                        if (rightTrigger && !perviousTeleportKey) {
                            teleportPlayer(getTransform(gunPointer).method("get_position").invoke())
                            szSetVel(getRigidbody(), zeroVector);
                        }

                        perviousTeleportKey = rightTrigger;
                    }
                },
                toolTip: "Teleports you to wherever your hand desires."
            }),

            new ButtonInfo({
                buttonText: "Teleport To Random",
                method: () => {
                    //const vrrigs = GorillaParent.field("vrrigs").value;
                    //const vrrigtotal = vrrigs.method("get_Count").invoke();
                    //const playerRig = vrrigs.method("get_Item").invoke(Math.floor(Math.random() * vrrigtotal));
                    const rigs = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                    if (!rigs) return null;

                    const otherRigs = [];
                    for (let i = 0; i < rigs.length; i++) {
                        const rig = rigs.get(i);
                        if (playerIsLocal(rig)) continue;
                        otherRigs.push(rig);
                    }
                
                    if (otherRigs.length === 0) return null;
                
                    const playerRig = otherRigs[Math.floor(Math.random() * otherRigs.length)];

                    teleportPlayer(getTransform(playerRig).method("get_position").invoke());
                    szSetVel(getRigidbody(), zeroVector);
                },
                isTogglable: false,
                toolTip: "Teleports you to a random player."
            }),

            new ButtonInfo({
                buttonText: "Iron Man",
                method: () => {
                    if (leftPrimary) {
                        const leftRightVector = safeField(getInstance(), "leftHandTransform")?.method("get_right").invoke();
                        const leftForce = Vector3.method("op_Multiply", 2).invoke(leftRightVector, -15.0 * deltaTime);
                        rigidbody.method("AddForce", 2).invoke(leftForce, 2);
                    }
                    if (rightPrimary) {
                        const leftRightVector = safeField(getInstance(), "rightHandTransform")?.method("get_right").invoke();
                        const leftForce = Vector3.method("op_Multiply", 2).invoke(leftRightVector, 15.0 * deltaTime);
                        rigidbody.method("AddForce", 2).invoke(leftForce, 2);
                    }
                },
                toolTip: "Turns you into iron man. Use A and X to fly."
            }),

            new ButtonInfo({
                buttonText: "Noclip",
                method: () => {
                    if (rightTrigger && !previousNoclipKey) {
                        toggleColliders(false);
                    }

                    if (!rightTrigger && previousNoclipKey) {
                        toggleColliders(true);
                    }

                    previousNoclipKey = rightTrigger;
                },
                toolTip: "Lets you clip through objects while holding right trigger."
            }),
            new ButtonInfo({
                buttonText: "Noclip V2",
                method: () => {
                    if (rightTrigger && !previousNoclipKey) {
                        //toggleColliders(false);
                        //{ const _gtp = getGTPlayer(); if (_gtp) _gtp.field("<bodyColliderEnabled>k__BackingField").value = false; }
                        { const _gtp = getGTPlayer(); if (_gtp) _gtp.field("<ignoreHeadCollisions>k__BackingField").value = true; }
                        //console.log(safeField(getGTPlayer(), "<handSlideFriction>k__BackingField"));
                        //{ const _gtp = getGTPlayer(); if (_gtp) _gtp.field("<handSlideFriction>k__BackingField").value = 0; }
                    }

                    if (!rightTrigger && previousNoclipKey) {
                        //toggleColliders(true);
                        //{ const _gtp = getGTPlayer(); if (_gtp) _gtp.field("<bodyColliderEnabled>k__BackingField").value = true; }
                        { const _gtp = getGTPlayer(); if (_gtp) _gtp.field("<ignoreHeadCollisions>k__BackingField").value = false; }
                        //<handSlideFriction>k__BackingField
                        //{ const _gtp = getGTPlayer(); if (_gtp) _gtp.field("<handSlideFriction>k__BackingField").value = 1.2000000476837158; }
                    }

                    previousNoclipKey = rightTrigger;
                },
                toolTip: "Lets you clip through objects while holding right trigger."
            }),
            new ButtonInfo({
                buttonText: "Legit Long Arms",
                method: () => {
                    getTransform(getGTPlayer()).method("set_localScale").invoke([1.08, 1.08, 1.08]);
                },
                disableMethod: () => {
                    getTransform(getGTPlayer()).method("set_localScale").invoke(oneVector);
                },
                toolTip: "Gives you Slightly longer arms."
            }),
            new ButtonInfo({
                buttonText: "Long Arms",
                method: () => {
                    getTransform(getGTPlayer()).method("set_localScale").invoke([1.25, 1.25, 1.25]);
                },
                disableMethod: () => {
                    getTransform(getGTPlayer()).method("set_localScale").invoke(oneVector);
                },
                toolTip: "Gives you longer arms."
            }),

            new ButtonInfo({
                buttonText: "Speed Boost",
                method: () => {
                    //{ const _gtp = getGTPlayer(); if (_gtp) _gtp.field("maxJumpSpeed").value = 9.0; }
                    getGTPlayer()?.method("SetJumpVelocityMultiplier").invoke(2);
                },
                toolTip: "Gives you a speed boost."
            }),
            new ButtonInfo({
              buttonText: "weird rotation mod",
              method: () => {
                if (!getGTPlayer() || !getRigidbody()) return;
            
                const setConstraints = getRigidbody()?.method("set_constraints");
                const getConstraints = getRigidbody()?.method("get_constraints");
                const setLocalRotation = getTransform(getGTPlayer()).method("set_localRotation");
                const _rbForRot = getRigidbody();
                const setVelocity = { invoke: (v: any) => szSetVel(_rbForRot, v) };
                const getVelocity = { invoke: () => szGetVel(_rbForRot) };
                const addForce = getRigidbody()?.method("AddForce");
            
                if (rightStick) {
                  setConstraints.invoke(0);
                }
            
                if (!rightStick) {
                  if (getConstraints.invoke().field("value__").value === 0) {
                    setConstraints.invoke(112);
                    setLocalRotation.invoke(identityQuaternion);
                  }
                }
              },
              toolTip: "Turns you into super man. Use X to fly."
            }),

            //new ButtonInfo({
            //    buttonText: "Slide Control",
            //    enableMethod: () => {
            //        oldSlide = safeField(getGTPlayer(), "slideControl");
            //        { const _gtp = getGTPlayer(); if (_gtp) _gtp.field("slideControl").value = 1; }
            //    },
            //    disableMethod: () => { const _gtp = getGTPlayer(); if (_gtp) _gtp.field("slideControl").value = oldSlide,
            //    toolTip: "Lets you control yourself on ice perfectly."
            //}),
            //new ButtonInfo({
            //    buttonText: "Predictions",
            //    enableMethod: () => {
            //        lvT = createObject(zeroVector, identityQuaternion, zeroVector, 0, [0.0, 0.0, 0.0, 0.0]); }
            //        Destroy(getComponent(lvT, BoxCollider))
            //        addComponent(lvT, GorillaVelocityTracker);
//
            //        rvT = createObject(zeroVector, identityQuaternion, zeroVector, 0, [0.0, 0.0, 0.0, 0.0]);
            //        Destroy(getComponent(rvT, BoxCollider))
            //        addComponent(rvT, GorillaVelocityTracker);
            //    },
            //    method: () => {
            //        let predCount = 0.02;
//
            //        getTransform(lvT).method("set_position").invoke(Vector3.method("op_Subtraction", 2).invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke(), safeField(getInstance(), "leftHandTransform")?.method("get_position").invoke()));
            //        getTransform(rvT).method("set_position").invoke(Vector3.method("op_Subtraction", 2).invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke(), safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke()));
//
            //        let leftHandPosition = safeField(getInstance(), "leftHandTransform")?.method("get_position").invoke();
            //        let rightHandPosition = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
//
            //        let leftHandVelocity = getComponent(lvT, GorillaVelocityTracker).method("GetAverageVelocity").invoke(true, 0.0, false);
            //        let rightHandVelocity = getComponent(rvT, GorillaVelocityTracker).method("GetAverageVelocity").invoke(true, 0.0, false);
//
            //        leftHandVelocity = Vector3.method("op_Multiply", 2).invoke(leftHandVelocity, predCount);
            //        rightHandVelocity = Vector3.method("op_Multiply", 2).invoke(rightHandVelocity, predCount);
//
            //        leftHandPosition = Vector3.method("op_Subtraction", 2).invoke(leftHandPosition, leftHandVelocity);
            //        rightHandPosition = Vector3.method("op_Subtraction", 2).invoke(rightHandPosition, rightHandVelocity);
//
            //        safeField(getInstance(), "leftHandTransform")?.method("set_position").invoke(leftHandPosition);
            //        safeField(getInstance(), "rightHandTransform")?.method("set_position").invoke(rightHandPosition);
            //    },
            //    disableMethod: () => {
            //        Destroy(lvT);
            //        Destroy(rvT);
            //    },
            //    toolTip: "Gives your controllers higher predictions."
            //}),
        ],

        [ // Fun Mods [4]
            new ButtonInfo({
                buttonText: "Exit Fun Mods",
                method: () => {
                    currentCategory = 0;
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
    buttonText: "Next Item",
    method: () => {
        currentItemIndex = (currentItemIndex + 1) % itemIDs.length;
        sendNotification("Prefab: " + itemIDs[currentItemIndex], false);
    },
    isTogglable: false,
    toolTip: "Cycles to the next item."
}),
new ButtonInfo({
    buttonText: "Prev Item",
    method: () => {
        currentItemIndex = (currentItemIndex - 1 + itemIDs.length) % itemIDs.length;
        sendNotification("Prefab: " + itemIDs[currentItemIndex], false);
    },
    isTogglable: false,
    toolTip: "Cycles to the previous item."
}),
new ButtonInfo({
    buttonText: "Item Orbit",
    isTogglable: true,
    method: (() => {
        let orbitAngle = 0;
        let spawnedItems: any[] = [];
        let lastSpawnIndex = -1;
        const ORBIT_RADIUS = 1.5;
        const ORBIT_SPEED = 90.0;

        return () => {
            try {
                // respawn items if the selected item changed
                if (lastSpawnIndex !== currentItemIndex) {
                    // destroy old items
                    for (const item of spawnedItems) {
                        try {
                            if (item && !item.isNull()) {
                                const no = item.method("GetComponent", 1)
                                    .inflate(NetworkObjectClass).invoke();
                                if (no && !no.isNull()) {
                                    const runner = szFusionRunner();
                                    if (runner && !runner.isNull?.()) runner.method("Despawn", 1).invoke(no);
                                }
                            }
                        } catch (_) {}
                    }
                    spawnedItems = [];

                    // spawn new items
                    const _hc_sp = safeField(getInstance(), "headCollider"); if (!_hc_sp || _hc_sp.isNull?.()) return; const spawnPos = getTransform(_hc_sp).method("get_position").invoke(); if (!spawnPos) return;
                    for (let i = 0; i < 5; i++) {
                        try {
                            const spawned = PrefabGen.method("SpawnItem", 4).invoke(
                                Il2Cpp.string(itemIDs[currentItemIndex]),
                                spawnPos,
                                identityQuaternion,
                                NULL
                            );
                            if (spawned && !spawned.isNull()) {
                                spawnedItems.push(spawned);
                            }
                        } catch (_) {}
                    }
                    lastSpawnIndex = currentItemIndex;
                }

                orbitAngle += ORBIT_SPEED * deltaTime;
                if (orbitAngle > 360) orbitAngle -= 360;

                const _hc_cp = safeField(getInstance(), "headCollider"); if (!_hc_cp || _hc_cp.isNull?.()) return; const centerPos = getTransform(_hc_cp).method("get_position").invoke(); if (!centerPos) return;

                for (let i = 0; i < spawnedItems.length; i++) {
                    const item = spawnedItems[i];
                    if (!item || item.isNull()) continue;

                    const angleOffset = (360 / spawnedItems.length) * i;
                    const rad = (orbitAngle + angleOffset) * (Math.PI / 180);

                    const offsetX = Math.cos(rad) * ORBIT_RADIUS;
                    const offsetZ = Math.sin(rad) * ORBIT_RADIUS;

                    const offsetVec = Vector3.method("op_Addition").invoke(
                        Vector3.method("op_Multiply").invoke(Vector3.field("rightVector").value, offsetX),
                        Vector3.method("op_Multiply").invoke(Vector3.field("forwardVector").value, offsetZ)
                    );

                    const targetPos = Vector3.method("op_Addition").invoke(centerPos, offsetVec);

                    try {
                        const gbo = item.method("GetComponent", 1).inflate(GBOClass).invoke();
                        if (gbo && !gbo.isNull()) {
                            gbo.method("RPC_Teleport", 2).invoke(
                                targetPos,
                                identityQuaternion,
                                zeroVector,
                                zeroVector,
                                false,
                                false
                            );
                        }
                    } catch (_) {
                        // fallback: move transform directly
                        try {
                            getTransform(item).method("set_position").invoke(targetPos);
                        } catch (_) {}
                    }
                }
            } catch (e) { console.error("item orbit error:", e); }
        };
    })(),
    disableMethod: (() => {
        // need a shared ref to clean up spawned items on disable
        return () => {};
    })(),
    toolTip: "Uh item orbit."
}),
new ButtonInfo({
    buttonText: "Spawn item",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;

        try {
            const _rht_si = safeField(getInstance(), "rightHandTransform");
            if (!_rht_si || _rht_si.isNull?.()) return;

            const pos = _rht_si.method("get_position").invoke();
            const rot = _rht_si.method("get_rotation").invoke();

            if (!pos || !rot) return;

            const spawned = spawnItemAsync(
                itemIDs[currentItemIndex],
                pos,
                rot
            );

        } catch (e) {
            console.error("Grip spawn error:", e);
        }
    },
    toolTip: "Item spawn lol."
}),
            //new ButtonInfo({
            //    buttonText: "Spawn Hoverboard",
            //    method: () => {
            //        getGTPlayer()?.method("SetHoverAllowed").invoke(true, true)
            //        FreeHoverboardManager.method("SendDropBoardRPC").invoke(safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke(), identityQuaternion, zeroVector, zeroVector, bgColor);
            //    },
            //    isTogglable: false,
            //    toolTip: "Spawns you in a hoverboard."
            //}),
            //new ButtonInfo({
            //    buttonText: "Become Goldentrophy",
            //    method: () => {
            //        setPlayerName("goldentrophy");
            //        setPlayerColor([1.0, 0.5, 0.0]);
            //    },
            //    isTogglable: false,
            //    toolTip: "Turns you into goldentrophy."
            //}),
            //new ButtonInfo({
            //    buttonText: "Water Splash Hands",
            //    method: () => {
            //        if (leftGrab && time > splashDelay) {
            //            splashDelay = time + 0.1;
            //            const objectArray = Il2Cpp.array(SystemObject, [safeField(getInstance(), "leftHandTransform")?.method("get_position").invoke(), safeField(getInstance(), "leftHandTransform")?.method("get_rotation").invoke(), 1.0, 0.5, true, false]);
//
            //            const method = GorillaTagger.method("get_myVRRig").invoke().method("SendRPC", 3).overload(
            //                "System.String",
            //                "Photon.Pun.RpcTarget",
            //                "System.Object[]");
//
            //            method.invoke(Il2Cpp.string("RPC_PlaySplashEffect"), 0, objectArray);
            //        }
            //        if (rightGrab && time > splashDelay) {
            //            splashDelay = time + 0.1;
            //            const objectArray = Il2Cpp.array(SystemObject, [safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke(), safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke(), 1.0, 0.5, true, false]);
//
            //            const method = GorillaTagger.method("get_myVRRig").invoke().method("SendRPC", 3).overload(
            //                "System.String",
            //                "Photon.Pun.RpcTarget",
            //                "System.Object[]");
//
            //            method.invoke(Il2Cpp.string("RPC_PlaySplashEffect"), 0, objectArray);
            //        }
            //    },
            //    toolTip: "Splashes water on your hands when pressing your grips."
            //}),
            new ButtonInfo({
                buttonText: "Get ID Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger && ray) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), FusionPlayerClass);
                            if (gunTarget && !gunTarget.handle.isNull() && time > idGunDelay) {
                                if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                                    idGunDelay = time + 0.5;
                                    //const id = gunTarget.method("get_Creator").invoke().method("get_UserId").invoke();
                                    const id = gunTarget.method("get_PlayerId").invoke();
                                    sendNotification("ID: " + String(id));
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Logs the ID of whoever your hand desires."
            }),

            //    disableMethod: () => {
            //        Destroy(mylittleSphere);
            //        mylittleSphere = null;
            //    },
            //    enableMethod: () => {
            //        const handTransform = rightHandTransform;
//
            //        // create visual ghost sphere
            //        mylittleSphere = createObject(
            //            handTransform.method("get_position").invoke(),
            //            handTransform.method("get_rotation").invoke(),
            //            [0.3, 0.3, 0.3],
            //            0,
            //            bgColor
            //        );
//
            //        // destroy collider for purely visual
            //        Destroy(getComponent(mylittleSphere, Collider));
//
            //        // parent to hand
            //        getTransform(mylittleSphere).method("set_parent").invoke(getTransform(handTransform));
//
            //        if (rightGrab && mylittleSphere) {
            //            const handPos = getTransform(rightHandTransform).method("get_position").invoke();
            //            const handForward = getTransform(rightHandTransform).method("get_forward").invoke();
            //                            
            //            const sphereScale = getTransform(mylittleSphere).method("get_localScale").invoke();
            //            const maxDistance = 0.5 * sphereScale[0]; // match visual sphere radius
            //                            
            //            // tiny raycast like ID Gun
            //            const hits = Physics.method("RaycastAll", 4).invoke(
            //                handPos,
            //                handForward,
            //                maxDistance,
            //                -1 // all layers
            //            );
            //        
            //            let finalHit = null;
            //            let closestDistance = Infinity;
            //            for (const hit of hits) {
            //                const hitPoint = hit.method("get_point").invoke();
            //                const distance = Vector3.method("Distance").invoke(handPos, hitPoint);
            //                if (distance < closestDistance) {
            //                    finalHit = hit;
            //                    closestDistance = distance;
            //                }
            //            }
            //        
            //            if (finalHit) {
            //                const netPlayer = getComponentInParent(finalHit.method("get_collider").invoke(), NetPlayer);
            //                if (netPlayer && !playerIsLocal(netPlayer)) {
            //                    console.log("NetPlayer touching ghost sphere via ray");
            //                }
            //            }
            //        }
//
//
//
//
            //        //new ButtonInfo({
            ////    buttonText: "Cosmetic Tracers",
            ////    disableMethod: () => {
            ////        for (let line of linePool) {
            ////            line.method("get_gameObject").invoke().method("SetActive").invoke(false);
            ////        }
            ////    },
            ////    method: () => {
            ////        if (frameCount % 5 != 0) {
            ////            for (let line of linePool) {
            ////                line.method("get_gameObject").invoke().method("SetActive").invoke(false);
            ////            }
            ////            const vrrigs = GorillaParent.field("vrrigs").value;
            ////            const vrrigtotal = vrrigs.method("get_Count").invoke();
            ////            const rigs = [];
            ////            const cosmeticRigs = [];
            ////            for (let i = 0; i < vrrigtotal; i++) {
            ////                const playerRig = vrrigs.method("get_Item").invoke(i);
            ////                rigs.push(playerRig);
            ////                if (playerIsLocal(playerRig)) continue;
            ////                const concat = String(playerRig.field("concatStringOfCosmeticsAllowed").value);
            ////                if (concat.includes("LBAAD.")) { cosmeticRigs.push(i); continue; }; // Admin
            ////                if (concat.includes("LBAAK.")) { cosmeticRigs.push(i); continue; }; // Stick
            ////                if (concat.includes("LMAPY.")) { cosmeticRigs.push(i); continue; }; // Forest Guide
            ////                if (concat.includes("LBAGS.")) { cosmeticRigs.push(i); continue; }; // Illustrator
            ////                if (concat.includes("LBADE.")) { cosmeticRigs.push(i); continue; }; // Finger Painter
            ////                if (concat.includes("LBANI.")) { cosmeticRigs.push(i); continue; }; // AA Creator
            ////            }
            ////            for (let i = 0; i < vrrigtotal; i++) {
            ////                if (cosmeticRigs.includes(i) == false) continue;
            ////                const playerRig = rigs[i];
            ////                if (!playerIsLocal(playerRig)) {
            ////                    const color = playerRig.field("playerColor").value;
            ////                    if (lineRenderHolder == null) {
            ////                        lineRenderHolder = GameObject.new("LineRender_Holder");
            ////                    }
            ////                    let finalRender = null;
            ////                    let nl = false;
            ////                    for (let line of linePool) {
            ////                        if (finalRender != null) continue;
            ////                        if (line.method("get_gameObject").invoke().method("get_activeInHierarchy").invoke() == false) {
            ////                            line.method("get_gameObject").invoke().method("SetActive").invoke(true);
            ////                            finalRender = line;
            ////                            break;
            ////                        }
            ////                    }
            ////                    if (finalRender == null) {
            ////                        nl = true;
            ////                        const lineHolder = GameObject.new("LineObject");
            ////                        getTransform(lineHolder).method("set_parent").invoke(getTransform(lineRenderHolder));
            ////                        const newLine = addComponent(lineHolder, LineRenderer);
            ////                        const shader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("GUI/Text Shader"));
            ////                        newLine.method("get_material").invoke().method("set_shader").invoke(shader);
            ////                        newLine.method("set_startWidth").invoke(0.025);
            ////                        newLine.method("set_endWidth").invoke(0.025);
            ////                        newLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
            ////                        newLine.method("set_useWorldSpace").invoke(true);
            ////                        newLine.method("get_gameObject").invoke().method("set_layer").invoke(lineRenderHolder.method("get_layer").invoke());
            ////                        linePool.push(newLine);
            ////                        finalRender = newLine;
            ////                    }
            ////                    finalRender.method("set_startColor").invoke(color);
            ////                    finalRender.method("set_endColor").invoke(color);
            ////                    finalRender.method("SetPosition").invoke(1, getTransform(playerRig).method("get_position").invoke());
            ////                    finalRender.method("SetPosition").invoke(0, safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke());
            ////                }
            ////            }
            ////        }
            ////    },
            ////    isTogglable: true,
            ////    toolTip: "Puts tracers on your right hand. Only shows players with rare cosmetics."
            ////}),
            //    },
            //    isTogglable: true,
            //    toolTip: "Logs the ID of whoever your hand desires."
            //}),
            //new ButtonInfo({
            //    buttonText: "Get Platform Gun",
            //    method: () => {
            //        if (rightGrab) {
            //            const gunData = renderGun();
            //            const ray = gunData.ray;
//
            //            if (rightTrigger) {
            //                const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
            //                if (gunTarget && !gunTarget.handle.isNull() && time > idGunDelay) {
            //                    if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
            //                        idGunDelay = time + 0.5;
            //                        const player = gunTarget.method("get_Creator").invoke();
            //                        const concat = String(gunTarget.field("concatStringOfCosmeticsAllowed").value);
            //                        const isSteam = (concat.includes("S. FIRST LOGIN") || concat.includes("FIRST LOGIN")) && !concat.includes("LMAKT.");
            //                        sendNotification(isSteam ? "PLATFORM: Steam" : "PLATFORM: Meta");
            //                    }
            //                }
            //            }
            //        }
            //    },
            //    isTogglable: true,
            //    toolTip: "Logs the platform of whoever your hand desires."
            //}),
            //new ButtonInfo({
            //    buttonText: "Punch Mod",
            //    method: () => {
            //        // This is MORE optimized (BY A LOT) than the one in the steam menu.
            //        const vrrigs = GorillaParent.field("vrrigs").value;
            //        const vrrigtotal = vrrigs.method("get_Count").invoke();
            //        let index = 0;
            //        for (let i = 0; i < vrrigtotal; i++) {
            //            const vrrig = vrrigs.method("get_Item").invoke(i);
            //            index++;
            //            let they = vrrig.field("rightHandTransform").value.method("get_position").invoke();
            //            const notthem = getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke();
            //            let distance = Vector3.method("Distance").invoke(they, notthem);
            //            if (distance < 0.25) {
            //                const vel = Vector3.method("op_Addition", 2).invoke(Vector3.method("op_Multiply").invoke(Vector3.method("Normalize").invoke(Vector3.method("op_Subtraction", 2).invoke(they, punchLastRight[index])), highPunchPower ? 10 : 5), getRigidbody()?.method("get_velocity").invoke());
            //                getRigidbody()?.method("set_velocity").invoke(vel);
            //            }
            //            punchLastRight[index] = they;
            //            they = vrrig.field("leftHandTransform").value.method("get_position").invoke();
            //            distance = Vector3.method("Distance").invoke(they, notthem);
            //            if (distance < 0.25) {
            //                const vel = Vector3.method("op_Addition", 2).invoke(Vector3.method("op_Multiply").invoke(Vector3.method("Normalize").invoke(Vector3.method("op_Subtraction", 2).invoke(they, punchLastLeft[index])), highPunchPower ? 10 : 5), getRigidbody()?.method("get_velocity").invoke());
            //                getRigidbody()?.method("set_velocity").invoke(vel);
            //            }
            //            punchLastLeft[index] = they;
            //        }
            //    },
            //    toolTip: "Lets people punch you across the map."
            //}),
            //new ButtonInfo({
            //    buttonText: "Max Quest Score",
            //    method: () => {
            //        LocalRig.method("SetQuestScore")?.invoke(999999)
            //    },
            //    isTogglable: false,
            //    toolTip: "Sets Your Quest Score To Max"
            //}),
            //new ButtonInfo({
            //    buttonText: "Max Ranked Level",
            //    method: () => {
            //        LocalRig.method("SetRankedInfo", 4)?.invoke(4000.0, 7, 7, true);
            //    },
            //    isTogglable: false,
            //    toolTip: "Sets Your Ranked Level To Max"
            //}),
        ],

        [ // Advantage Mods [5]
            new ButtonInfo({
                buttonText: "Exit Advantage Mods",
                method: () => {
                    currentCategory = 0;
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Invincible",
                isTogglable: true,
                enableMethod: () => {
                    const localPlayer = szLocalNP();
                    localPlayer.method("set_isInvincible").invoke(true);
                },
                disableMethod: () => {
                    const localPlayer = szLocalNP();
                    localPlayer.method("set_isInvincible").invoke(false);
                },
                toolTip: "Makes you invincible."
            }),
            new ButtonInfo({
                buttonText: "Unlock All",
                isTogglable: false,
                method: () => {
                    try {
                        const AppClass = AssemblyCSharp.class("AnimalCompany.App");
                        const appState = AppClass.method("get_state").invoke();
                        if (!appState || appState.isNull()) { sendNotification("No app state", false); return; }

                        try {
                            const GISCls = AssemblyCSharp.class("AnimalCompany.GameplayItemState");
                            GISCls.method("get_isHidden").implementation = function() { return false; };
                        } catch(_) {}

                        let unlockedSet: any = null;
                        try {
                            const userState = appState.method("get_user").invoke();
                            if (userState && !userState.isNull()) {
                                const inv = userState.method("get_inventory").invoke();
                                if (inv && !inv.isNull()) {
                                    unlockedSet = inv.method("get_unlockedGameplayItems").invoke();
                                    try {
                                        const devOverride = inv.method("get_devOwnAllAvatarItemsOverride").invoke();
                                        if (devOverride && !devOverride.isNull()) devOverride.method("set_value").invoke(true);
                                    } catch(_) {}
                                }
                            }
                        } catch(e) { console.error("[UnlockAll] inventory:", e); }

                        let unlockedItems = 0;
                        try {
                            const gameplayItems = appState.method("get_gameplayItems").invoke();
                            if (gameplayItems && !gameplayItems.isNull()) {
                                const allDict = gameplayItems.method("get_all").invoke();
                                if (allDict && !allDict.isNull()) {
                                    const values = allDict.method("get_Values").invoke();
                                    if (values && !values.isNull()) {
                                        const enumerator = values.method("GetEnumerator").invoke();
                                        while (enumerator.method("MoveNext").invoke()) {
                                            try {
                                                const item = enumerator.method("get_Current").invoke();
                                                if (!item || item.isNull()) continue;
                                                try {
                                                    const isUnlocked = item.method("get_isUnlocked").invoke();
                                                    if (isUnlocked && !isUnlocked.isNull()) isUnlocked.method("set_value").invoke(true);
                                                } catch(_) {}
                                                try {
                                                    const depsSatisfied = item.method("get_unlockDependenciesSatisfied").invoke();
                                                    if (depsSatisfied && !depsSatisfied.isNull()) depsSatisfied.method("set_value").invoke(true);
                                                } catch(_) {}
                                                try {
                                                    const unlockable = item.method("get_unlockable").invoke();
                                                    if (unlockable && !unlockable.isNull()) unlockable.method("set_value").invoke(true);
                                                } catch(_) {}
                                                try {
                                                    const itemID = item.method("get_id").invoke();
                                                    if (itemID && unlockedSet && !unlockedSet.isNull()) {
                                                        unlockedSet.method("Add").invoke(itemID);
                                                    }
                                                } catch(_) {}
                                                unlockedItems++;
                                            } catch(_) {}
                                        }
                                    }
                                }
                            }
                        } catch(e) { console.error("[UnlockAll] gameplayItems:", e); }

                        let unlockedAvatarItems = 0;
                        try {
                            const avatarItems = appState.method("get_avatarItems").invoke();
                            if (avatarItems && !avatarItems.isNull()) {
                                const allDict = avatarItems.method("get_all").invoke();
                                if (allDict && !allDict.isNull()) {
                                    const values = allDict.method("get_Values").invoke();
                                    if (values && !values.isNull()) {
                                        const enumerator = values.method("GetEnumerator").invoke();
                                        while (enumerator.method("MoveNext").invoke()) {
                                            try {
                                                const item = enumerator.method("get_Current").invoke();
                                                if (!item || item.isNull()) continue;
                                                try {
                                                    const isOwned = item.method("get_isOwned").invoke();
                                                    if (isOwned && !isOwned.isNull()) isOwned.method("set_value").invoke(true);
                                                } catch(_) {}
                                                try {
                                                    const canPurchase = item.method("get_canPurchaseDirectly").invoke();
                                                    if (canPurchase && !canPurchase.isNull()) canPurchase.method("set_value").invoke(true);
                                                } catch(_) {}
                                                try {
                                                    const isDevItem = item.method("get_isDevItem")?.invoke();
                                                    if (isDevItem && !isDevItem.isNull()) isDevItem.method("set_value").invoke(true);
                                                } catch(_) {}
                                                unlockedAvatarItems++;
                                            } catch(_) {}
                                        }
                                    }
                                }
                            }
                        } catch(e) { console.error("[UnlockAll] avatarItems:", e); }

                        sendNotification("Unlocked " + unlockedItems + " items + " + unlockedAvatarItems + " cosmetics!", false);
                    } catch(e) { sendNotification("Unlock All: " + e, false); console.error("[UnlockAll]", e); }
                },
                toolTip: "Unlocks all gameplay + cosmetic items including hidden/dev items."
            }),
            new ButtonInfo({
                buttonText: "Stinky Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger && ray) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                            if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                                if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                                    //tagGunDelay = time + 0.5;
                                    //LocalRig.method("set_enabled").invoke(false);
                                    //getTransform(LocalRig).method("set_position").invoke(getTransform(gunTarget).method("get_position").invoke());
                                    //serialize();
                                    //GameMode.method("ReportTag").invoke(gunTarget.method("get_Creator").invoke());
                                    //LocalRig.method("set_enabled").invoke(true);
                                    //sendAllOutgoing();
                                    gunTarget.method("RPC_TagAsStinky").invoke();
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Stinkies whoever your hand desires."
            }),
            new ButtonInfo({
                buttonText: "Stinky All",
                isTogglable: false,
                method: () => {
                    const rigs = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                    if (!rigs) return null;

                    for (let i = 0; i < rigs.length; i++) {
                        const rig = rigs.get(i);
                        if (isMine(rig)) continue;
                        rig.method("RPC_TagAsStinky").invoke();
                    }
                },
                toolTip: "Stinkies everyone"
            }),
            //new ButtonInfo({
            //    buttonText: "Get all player names",
            //    isTogglable: false,
            //    method: () => {
            //        const rigs = Object.method("FindObjectsOfType").inflate(NetworkTransformClass).invoke();
            //        if (!rigs) return null;
//
            //    },
            //    toolTip: "Stinkies everyone"
            //}),
            new ButtonInfo({
                buttonText: "72 FPS",
                method: () => {
                    const targetDelta = 1 / 72;
                    const elapsed = Time.method("get_realtimeSinceStartup").invoke() - lastTime;
                    if (elapsed < targetDelta) {
                        const sleepMs = Math.floor((targetDelta - elapsed) * 1000);
                        if (sleepMs > 0)
                            Thread.method("Sleep").invoke(sleepMs);
                    }
                    lastTime = Time.method("get_realtimeSinceStartup").invoke();
                },
                isTogglable: true,
                toolTip: "Caps your FPS at 72 frames per second."
            }),
            new ButtonInfo({
                buttonText: "60 FPS",
                method: () => {
                    const targetDelta = 1 / 60;
                    const elapsed = Time.method("get_realtimeSinceStartup").invoke() - lastTime;
                    if (elapsed < targetDelta) {
                        const sleepMs = Math.floor((targetDelta - elapsed) * 1000);
                        if (sleepMs > 0)
                            Thread.method("Sleep").invoke(sleepMs);
                    }
                    lastTime = Time.method("get_realtimeSinceStartup").invoke();
                },
                isTogglable: true,
                toolTip: "Caps your FPS at 60 frames per second."
            }),
            new ButtonInfo({
                buttonText: "45 FPS",
                method: () => {
                    const targetDelta = 1 / 45;
                    const elapsed = Time.method("get_realtimeSinceStartup").invoke() - lastTime;
                    if (elapsed < targetDelta) {
                        const sleepMs = Math.floor((targetDelta - elapsed) * 1000);
                        if (sleepMs > 0)
                            Thread.method("Sleep").invoke(sleepMs);
                    }
                    lastTime = Time.method("get_realtimeSinceStartup").invoke();
                },
                isTogglable: true,
                toolTip: "Caps your FPS at 45 frames per second."
            }),
        ],
        [
            new ButtonInfo({
                buttonText: "Exit Rig Mods",
                method: () => {
                    currentCategory = 0;
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Trigger Clone Spawn",
                isTogglable: true,
                enableMethod: () => { triggerCloneSpawnActive = true; },
                disableMethod: () => { triggerCloneSpawnActive = false; },
                toolTip: "Spawns a frozen clone at your position when you pull the right trigger."
            }),
            new ButtonInfo({
                buttonText: "Spawn Clones",
                isTogglable: false,
                method: () => { startCloneSpawnSequence(); }
            }),
            new ButtonInfo({
                buttonText: "Clone Line (20)",
                isTogglable: false,
                method: () => { startCloneLineSpawnSequence(); },
                toolTip: "Spawns 20 clones in a straight line."
            }),
            new ButtonInfo({
                buttonText: "Clone Circle (20)",
                isTogglable: false,
                method: () => { startCloneCircleSpawnSequence(); },
                toolTip: "Spawns 20 clones in a circle formation."
            }),
            new ButtonInfo({
                buttonText: "Rig Follow",
                isTogglable: true,
                enableMethod: () => { startCloneFollow(); },
                disableMethod: () => { stopCloneFollow(); }
            }),
            new ButtonInfo({
                buttonText: "Orbit Clones",
                isTogglable: true,
                enableMethod: () => { startCloneOrbit(); },
                disableMethod: () => { stopCloneOrbit(); }
            }),
            new ButtonInfo({
                buttonText: "Clone Line Mode",
                isTogglable: true,
                enableMethod: () => { cloneLineMode = true; },
                disableMethod: () => { cloneLineMode = false; }
            }),
            new ButtonInfo({
                buttonText: "Clone Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const gunPointer = gunData.gunPointer;
                        if (rightTrigger && cloneGunCooldown <= 0 && gunPointer) {
                            const spawnPos = getTransform(gunPointer).method("get_position").invoke();
                            spawnCloneAtPosition(spawnPos, false);
                            cloneGunCooldown = 30;
                        }
                    }
                    if (cloneGunCooldown > 0) cloneGunCooldown--;
                },
                toolTip: "Hold grip to aim, pull trigger to spawn a clone at the pointer."
            }),
            new ButtonInfo({
                buttonText: "Voice Clone Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const gunPointer = gunData.gunPointer;
                        if (rightTrigger && cloneGunCooldown <= 0 && gunPointer) {
                            const spawnPos = getTransform(gunPointer).method("get_position").invoke();
                            spawnCloneAtPosition(spawnPos, true);
                            cloneGunCooldown = 30;
                        }
                    }
                    if (cloneGunCooldown > 0) cloneGunCooldown--;
                },
                toolTip: "Spawns a clone that mimics your voice in real-time."
            }),
            new ButtonInfo({
                buttonText: "Clear Clones",
                isTogglable: false,
                method: () => {
                    try {
                        const NetPlayerClass = AssemblyCSharp.class("AnimalCompany.NetPlayer");
                        Il2Cpp.gc.choose(NetPlayerClass).forEach((plr: any) => {
                            try {
                                if (!isMine(plr)) {
                                    Destroy(plr.method("get_gameObject").invoke());
                                }
                                cloneFrozenTransforms = [];
                                cloneGunClones = [];
                            } catch (_) {}
                        });
                    } catch (e) { }
                }
            }),
            //new ButtonInfo({
            //    buttonText: "Ghost",
            //    method: () => {
            //        if (rightPrimary && !previousGhostKey) {
            //            //LocalRig.method("set_enabled").invoke(!LocalRig.method("get_enabled").invoke());
            //            const player = szPCInstance();
            //            const RIGTESTBETA = player.method("get_playerView").invoke()
            //            if(!RIGTESTBETA) return null;
//
            //            const bodyRootTF = RIGTESTBETA.field("_cameraTransform").value;
            //            if (!bodyRootTF) return null;
//
            //            const bodyRootTFOld = bodyRootTF.method("get_position").invoke()
//
            //            bodyRootTF.method("set_position").invoke(bodyRootTFOld)
            //        }
            //        else if (!rightPrimary && previousGhostKey) {
            //            const player = szPCInstance();
            //            const RIGTESTBETA = player.method("get_playerView").invoke()
            //            if(!RIGTESTBETA) return null;
//
            //            const bodyRootTF = RIGTESTBETA.field("_cameraTransform").value;
            //            if (!bodyRootTF) return null;
//
            //            bodyRootTF.method("set_position").invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke())
            //        }
            //        previousGhostKey = rightPrimary;
            //    },
            //    toolTip: "Freezes your rig when pressing A."
            //}),

            //new ButtonInfo({
            //    buttonText: "Ghost",
            //    method: () => {
            //        const player = szPCInstance();
            //        if (!player) return null;
            //    
            //        const rig = player.method("get_playerView").invoke();
            //        if (!rig) return null;
            //    
            //        const bodyRootTF = rig.field("_cameraTransform").value;
            //        const handLeftTF = rig.field("_handTargetLeft").value;
            //        const handRightTF = rig.field("_handTargetRight").value;
            //    
            //        if (rightPrimary && !previousGhostKey) {
            //            // Cache positions
            //            if (bodyRootTF) cachedGhostPos.head = bodyRootTF.method("get_position").invoke();
            //            if (handLeftTF) cachedGhostPos.leftHand = handLeftTF.method("get_position").invoke();
            //            if (handRightTF) cachedGhostPos.rightHand = handRightTF.method("get_position").invoke();
            //        }
            //    
            //        if (rightPrimary) {
            //            // Keep freezing positions
            //            if (bodyRootTF && cachedGhostPos.head) bodyRootTF.method("set_position").invoke(cachedGhostPos.head);
            //            if (handLeftTF && cachedGhostPos.leftHand) handLeftTF.method("set_position").invoke(cachedGhostPos.leftHand);
            //            if (handRightTF && cachedGhostPos.rightHand) handRightTF.method("set_position").invoke(cachedGhostPos.rightHand);
            //        } else if (!rightPrimary && previousGhostKey) {
            //            // On release, restore head to headCollider
            //            if (bodyRootTF) bodyRootTF.method("set_position").invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke());
            //            cachedGhostPos = { head: null, leftHand: null, rightHand: null };
            //        }
            //    
            //        previousGhostKey = rightPrimary;
            //    },
            //    toolTip: "Freezes your rig positions when pressing A."
            //}),

            //new ButtonInfo({
            //    buttonText: "nothing here",
            //    method: () => {
            //    },
            //    toolTip: ""
            //}),
//
            new ButtonInfo({
                buttonText: "Invisible",
                method: () => {
                    // rig renderers off - the rig and the camera are never moved
                    if (rightPrimary && !previousInvisKey) { szInvisOn(); }
                    else if (!rightPrimary && previousInvisKey) { szInvisOff(); }
                    previousInvisKey = rightPrimary;
                },
                disableMethod: () => { szInvisOff(); },
                toolTip: "Hides your rig (renderers off) while holding right primary."
            }),
            new ButtonInfo({
                buttonText: "Ragdoll",
                method: () => {
                    if (rightStick && !previousInvisKey) {// && !previousInvisKey) {
                        //LocalRig.method("set_enabled").invoke(!LocalRig.method("get_enabled").invoke());
                        const player = szPCInstance();
                        const RIGTESTBETA = player.method("get_playerView").invoke()
                        if(!RIGTESTBETA) return null;

                        //const bodyRootTF = RIGTESTBETA.field("_cameraTransform").value;
                        //if (!bodyRootTF) return null;

                        RIGTESTBETA.method("SetRagdoll").invoke(true, [0, 0, 0], rigidbody, getTransform(safeField(getInstance(), "headCollider")))
                        
                    }
                    else if (!rightStick && previousInvisKey) {
                        const player = szPCInstance();
                        const RIGTESTBETA = player.method("get_playerView").invoke()
                        if(!RIGTESTBETA) return null;

                        //const bodyRootTF = RIGTESTBETA.field("_cameraTransform").value;
                        //if (!bodyRootTF) return null;
//
                        //bodyRootTF.method("set_position").invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke())
                        RIGTESTBETA.method("SetRagdoll").invoke(false, [0, 0, 0], rigidbody, getTransform(safeField(getInstance(), "headCollider")))
                    }
                    //if (!LocalRig.method("get_enabled").invoke()) {
                    //    getTransform(LocalRig).method("set_position").invoke([0, -99999, 0]);
                    //}
                    //const player = szLocalNP();
                    //if (!player) return;
                    //if (rightSecondary && !previousInvisKey) {
                    //    //LocalRig.method("set_enabled").invoke(!LocalRig.method("get_enabled").invoke());
                    //    //weird inverted giant head lol
                    //    player.method("set_playerHeadSize").invoke(-50);
                    //    //set_propBodyID is ss and number 8 is item_crate which is invis
                    //    
                    //}
                    //if () {//(!LocalRig.method("get_enabled").invoke()) {
                    //    //getTransform(LocalRig).method("set_position").invoke([0, -99999, 0]);
                    //}
                    previousInvisKey = rightStick;

                },
                toolTip: "Ragdoll your rig when holding right joystick." //pressing B."
            }),
            //new ButtonInfo({
            //    buttonText: "Third Person Cam?",
            //    method: () => {
            //        if (rightStick && !previousInvisKey) {// && !previousInvisKey) {
            //            //LocalRig.method("set_enabled").invoke(!LocalRig.method("get_enabled").invoke());
            //            const player = szPCInstance();
            //            const RIGTESTBETA = player.method("get_playerView").invoke()
            //            if(!RIGTESTBETA) return null;
//
            //            //const bodyRootTF = RIGTESTBETA.field("_cameraTransform").value;
            //            //if (!bodyRootTF) return null;
//
            //            RIGTESTBETA.method("SetName").invoke(Il2Cpp.string("SetName"))
            //            //                        const view = RIGTESTBETA.field("_mode").value;
            //            //view.field("value__").value = 0;
            //            
            //        }
            //        //else if (!rightStick && previousInvisKey) {
            //        //    const player = szPCInstance();
            //        //    const RIGTESTBETA = player.method("get_playerView").invoke()
            //        //    if(!RIGTESTBETA) return null;
////
            //        //    //const bodyRootTF = RIGTESTBETA.field("_cameraTransform").value;
            //        //    //if (!bodyRootTF) return null;
//////
            //        //    //bodyRootTF.method("set_position").invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke())
            //        //    //const view = RIGTESTBETA.field("_mode").value;
            //        //    //view.field("value__").value = 0;
            //        //    RIGTESTBETA.method("SetName").invoke(1)
            //        //}
            //        //if (!LocalRig.method("get_enabled").invoke()) {
            //        //    getTransform(LocalRig).method("set_position").invoke([0, -99999, 0]);
            //        //}
            //        //const player = szLocalNP();
            //        //if (!player) return;
            //        //if (rightSecondary && !previousInvisKey) {
            //        //    //LocalRig.method("set_enabled").invoke(!LocalRig.method("get_enabled").invoke());
            //        //    //weird inverted giant head lol
            //        //    player.method("set_playerHeadSize").invoke(-50);
            //        //    //set_propBodyID is ss and number 8 is item_crate which is invis
            //        //    
            //        //}
            //        //if () {//(!LocalRig.method("get_enabled").invoke()) {
            //        //    //getTransform(LocalRig).method("set_position").invoke([0, -99999, 0]);
            //        //}
            //        previousInvisKey = rightStick;
//
            //    },
            //    toolTip: "Turns you invisible when holding B." //pressing B."
            //}),
            new ButtonInfo({
                buttonText: "Jelly Self",
                method: () => {
                    try {
                        const me = szLocalNP();
                        if (me && !(me.isNull?.())) {
                            me.method("RPC_SetJellyEffect").invoke(jellywowes, jellywowes);
                        }
                    } catch(_) {}
                },
                enableMethod: () => {
                    sendNotification("Jelly Self ON", false);
                },
                disableMethod: () => {
                    try {
                        const me = szLocalNP();
                        if (me && !me.isNull?.()) {
                            me.method("RPC_SetJellyEffect").invoke(0, 0);
                        }
                    } catch(_) {}
                    sendNotification("Jelly Self OFF", false);
                },
                toolTip: "Applies jelly effect to yourself until turned off."
            }),
            new ButtonInfo({
                buttonText: "Rig Gun",
                //disableMethod: () => {
                //    LocalRig.method("set_enabled").invoke(true);
                //},
                method: () => {
                    const player = szPCInstance();
                    const RIGTESTBETA = player.method("get_playerView").invoke()
                    if(!RIGTESTBETA) return null    
                    const bodyRootTF = RIGTESTBETA.field("_cameraTransform").value;
                    if (!bodyRootTF) return null;

                    if (rightGrab) {
                        const gunData = renderGun();
                        const gunPointer = gunData.gunPointer;

                        if (rightTrigger) {
                            //LocalRig.method("set_enabled").invoke(false);
                            const position = Vector3.method("op_Addition", 2).invoke([0, 1, 0], getTransform(gunPointer).method("get_position").invoke());
                            bodyRootTF.method("set_position").invoke(position);
                        } else {
                            bodyRootTF.method("set_position").invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke())
                        }
                    }
                },
                toolTip: "Moves your rig to wherever your hand desires."
            }),
            new ButtonInfo({
                buttonText: "Grab Rig",
                method: () => {

                    const player = szPCInstance();
                    const RIGTESTBETA = player.method("get_playerView").invoke()
                    if(!RIGTESTBETA) return null    
                    const bodyRootTF = RIGTESTBETA.field("_cameraTransform").value;
                    if (!bodyRootTF) return null;
                    if (rightGrab) {
                        //LocalRig.method("set_enabled").invoke(false);
                        { const _rht = safeField(getInstance(), "rightHandTransform"); if (_rht && !_rht.isNull?.()) { bodyRootTF.method("set_position").invoke(_rht.method("get_position").invoke()); bodyRootTF.method("set_rotation").invoke(_rht.method("get_rotation").invoke()); } }
                    }
                    else {
                        bodyRootTF.method("set_position").invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke())
                        bodyRootTF.method("set_rotation").invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_rotation").invoke())
                    }
                    if (leftGrab) {
                        //LocalRig.method("set_enabled").invoke(false);
                        { const _lht = safeField(getInstance(), "leftHandTransform"); if (_lht && !_lht.isNull?.()) { bodyRootTF.method("set_position").invoke(_lht.method("get_position").invoke()); bodyRootTF.method("set_rotation").invoke(_lht.method("get_rotation").invoke()); } }
                    }
                    else {
                        bodyRootTF.method("set_position").invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke())
                        bodyRootTF.method("set_rotation").invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_rotation").invoke())
                    }
                },
                isTogglable: true,
                toolTip: "Lets you grab your rig"
            }),
            //new ButtonInfo({
            //    buttonText: "Spaz Rig",
            //    method: () => {
            //        const trackingRotationOffset = LocalRig.field("head").value.field("trackingRotationOffset").value;
            //        trackingRotationOffset.field("x").value = Math.random() * 360.0;
            //        trackingRotationOffset.field("y").value = Math.random() * 360.0;
            //        trackingRotationOffset.field("z").value = Math.random() * 360.0;
            //    },
            //    disableMethod: () => {
            //        const trackingRotationOffset = LocalRig.field("head").value.field("trackingRotationOffset").value;
            //        trackingRotationOffset.field("x").value = 0.0;
            //        trackingRotationOffset.field("y").value = 0.0;
            //        trackingRotationOffset.field("z").value = 0.0;
            //    },
            //    toolTip: "Spazzes your rig out."
            //}),
            //new ButtonInfo({
            //    buttonText: "Spin Head X",
            //    method: () => {
            //        const trackingRotationOffset = LocalRig.field("head").value.field("trackingRotationOffset").value;
            //        trackingRotationOffset.field("x").value += 15.0;
            //    },
            //    disableMethod: () => {
            //        LocalRig.field("head").value.field("trackingRotationOffset").value.field("x").value = 0.0;
            //    },
            //    toolTip: "Rotate head around the X axis."
            //}),
//
            //new ButtonInfo({
            //    buttonText: "Spin Head Y",
            //    method: () => {
            //        const trackingRotationOffset = LocalRig.field("head").value.field("trackingRotationOffset").value;
            //        trackingRotationOffset.field("y").value += 15.0;
            //    },
            //    disableMethod: () => {
            //        LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 0.0;
            //    },
            //    toolTip: "Rotate head around the Y axis."
            //}),
//
            //new ButtonInfo({
            //    buttonText: "Spin Head Z",
            //    method: () => {
            //        const trackingRotationOffset = LocalRig.field("head").value.field("trackingRotationOffset").value;
            //        trackingRotationOffset.field("z").value += 15.0;
            //    },
            //    disableMethod: () => {
            //        LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 0.0;
            //    },
            //    toolTip: "Rotate head around the Z axis."
            //}),
            //new ButtonInfo({
            //    buttonText: "Upside Down Head",
            //    method: () => {
            //        LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 180.0;
            //    },
            //    disableMethod: () => {
            //        LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 0.0;
            //    },
            //    toolTip: "Flip your head upside down."
            //}),
//
            //new ButtonInfo({
            //    buttonText: "Broken Neck",
            //    method: () => {
            //        LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 90.0;
            //    },
            //    disableMethod: () => {
            //        LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 0.0;
            //    },
            //    toolTip: "Tilt your head sideways."
            //}),
//
            //new ButtonInfo({
            //    buttonText: "Backwards Head",
            //    method: () => {
            //        LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 180.0;
            //    },
            //    disableMethod: () => {
            //        LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 0.0;
            //    },
            //    toolTip: "Turn your head backwards."
            //}),
//
            //new ButtonInfo({
            //    buttonText: "Sideways Head",
            //    method: () => {
            //        LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 90.0;
            //    },
            //    disableMethod: () => {
            //        LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 0.0;
            //    },
            //    toolTip: "Rotate your head sideways."
            //}),

            // ── Duplicate Own Rig ────────────────────────────────────────────
            new ButtonInfo({
                buttonText: "Duplicate Own Rig",
                isTogglable: true,
                toolTip: "Spawns a DummyPlayerTarget avatar that replays your last 5 seconds of movement on loop. Visible to all players.",

                method: () => {
                    if (!dupeRigActive) {
                        dupeRigActive = true;

                        dupeRigFrames  = dupeRigBuffer.slice();
                        dupeRigPlayIdx = 0;

                        if (dupeRigFrames.length === 0) {
                            sendNotification("No rig data yet – move around first!", false);
                            dupeRigActive = false;
                            return;
                        }

                        // Find the DummyPlayerTarget already in the scene and clone it.
                        // It's a pre-existing avatar mesh object — visible to all players.
                        try {
                            const firstFrame = dupeRigFrames[0];
                            const dummySource = getObject("DummyPlayerTarget");
                            if (!dummySource || dummySource.isNull()) {
                                sendNotification("DummyPlayerTarget not found in scene!", false);
                                dupeRigActive = false;
                                return;
                            }
                            dupeRigDummy = Object.method("Instantiate", 1).invoke(dummySource);
                            if (!dupeRigDummy || dupeRigDummy.isNull()) {
                                sendNotification("Failed to clone DummyPlayerTarget!", false);
                                dupeRigActive = false;
                                return;
                            }
                            // Place it at the first recorded head position
                            const dummyT = getTransform(dupeRigDummy);
                            dummyT.method("set_position").invoke(firstFrame.headPos);
                            dummyT.method("set_rotation").invoke(firstFrame.headRot);
                            dupeRigDummy.method("SetActive").invoke(true);
                        } catch (e) {
                            sendNotification("Spawn error: " + e, false);
                            dupeRigActive = false;
                            return;
                        }

                        const loopSecs = (dupeRigFrames.length > 1)
                            ? (dupeRigFrames[dupeRigFrames.length - 1].timestamp - dupeRigFrames[0].timestamp).toFixed(1)
                            : "?";
                        sendNotification(`Ghost active! Looping ~${loopSecs}s of movement.`, false);
                    }
                },

                disableMethod: () => {
                    if (dupeRigDummy && !dupeRigDummy.isNull()) {
                        Destroy(dupeRigDummy);
                        dupeRigDummy = null;
                    }
                    dupeRigActive  = false;
                    dupeRigFrames  = [];
                    dupeRigPlayIdx = 0;
                    sendNotification("Ghost destroyed.", false);
                }
            }),
            // ─────────────────────────────────────────────────────────────────
        ],
        [
            new ButtonInfo({
                buttonText: "Exit Misc Mods",
                method: () => {
                    currentCategory = 0;
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
    buttonText: "Item In Stash???",
    isTogglable: false,
    method: () => {
        try {
            // find the stash machine
            const StashMachine = AssemblyCSharp.class("AnimalCompany.StashMachine.StashMachineView");
            const stashes = Object.method("FindObjectsOfType").inflate(StashMachine).invoke();
            if (!stashes || stashes.length === 0) {
                sendNotification("No stash found in room!", false);
                return;
            }

            // use the first stash found
            const stash = stashes.get(0);
            if (!stash || stash.isNull()) {
                sendNotification("Stash is null!", false);
                return;
            }

            // get the stash transform to spawn at its position
            const stashTransform = getTransform(stash);
            const stashPos = stashTransform.method("get_position").invoke();

            // spawn the item at the stash position
            const spawned = PrefabGen.method("SpawnItem", 4).invoke(
                Il2Cpp.string(itemIDs[currentItemIndex]),
                stashPos,
                identityQuaternion,
                NULL
            );

            if (!spawned || spawned.isNull()) {
                sendNotification("Spawn failed!", false);
                return;
            }

            // apply current scale
            try {
                const gbo = spawned.method("GetComponent", 1)
                    .inflate(GBOClass).invoke();
                if (gbo && !gbo.isNull()) {
                    if (getIndex("Set Scale For Spawn")?.enabled) {
                        gbo.method("set_scaleModifier").invoke(scaleVal);
                    } else if (sizespawner !== 0) {
                        gbo.method("set_scaleModifier").invoke(Math.floor(sizespawner));
                    }
                    if (getIndex("Set Hue For Spawn")?.enabled) try { gbo.method("set_colorHue").invoke(hueVal); } catch(_) {}
                    if (getIndex("Set Sat For Spawn")?.enabled) try { gbo.method("set_colorSaturation").invoke(satVal); } catch(_) {}
                }
            } catch (_) {}

            // try to add it directly into the stash slots
            try {
                const stashState = stash.field("_stashState").value;
                if (stashState && !stashState.isNull()) {
                    const slots = stashState.field("_slots").value;
                    if (slots && !slots.isNull()) {
                        const slotCount = slots.method("get_Count").invoke();
                        console.log("Stash slot count: " + slotCount);

                        // find first empty slot and put the item in it
                        for (let i = 0; i < slotCount; i++) {
                            try {
                                const slot = slots.method("get_Item").invoke(i);
                                if (!slot || slot.isNull()) continue;

                                const isEmpty = slot.method("get_isEmpty").invoke();
                                if (isEmpty) {
                                    const networkObj = spawned.method("GetComponent", 1)
                                        .inflate(NetworkObjectClass).invoke();
                                    if (networkObj && !networkObj.isNull()) {
                                        slot.method("RPC_SetItem").invoke(networkObj);
                                        sendNotification("Spawned in stash slot " + i + ": " + itemIDs[currentItemIndex], false);
                                        return;
                                    }
                                }
                            } catch (_) {}
                        }

                        sendNotification("No empty stash slots found, item spawned at stash!", false);
                    }
                }
            } catch (e) {
                // fallback: item is still spawned at stash position even if slot insert fails
                sendNotification("Spawned at stash: " + itemIDs[currentItemIndex], false);
                console.log("slot insert failed, item still spawned at stash pos: " + e);
            }

        } catch (e) {
            console.error("spawn in stash error:", e);
            sendNotification("Error: " + e, false);
        }
    },
    toolTip: "Stash spawner lol."
}),
            new ButtonInfo({
                buttonText: "Shoot Flaregun Projectiles",
                method: () => {
                    const player = szLocalNP();
                    if (!player) return;
                    const interactor = player.method("GetHandInteractor", 1).invoke(0);
                    if (!interactor) return;
                    const itemAnchor = interactor.field("_itemAnchor").value;
                    if (!itemAnchor) return;

                    const stick = PrefabGen.method("SpawnItem", 4).invoke(
                    Il2Cpp.string("item_treestick"),
                    safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke(),
                    identityQuaternion,
                    NULL
                    )

                    const idofstick = stick.method("get_Id").invoke();
                    //TryGrabObject
                    //Destroy(stick);

                },
                isTogglable: false,
                toolTip: "Lets you eject more times using your stash"
            }),
            new ButtonInfo({
                buttonText: "Ding!",
                method: () => {
                    const File = Il2Cpp.corlib.class("System.IO.File");
                    const Directory = Il2Cpp.corlib.class("System.IO.Directory");


                    const url = API_URL + "/massets/ding.wav"
                    const audioType = 20;
                    const request = UnityWebRequest.alloc()
                    request.method(".ctor", 2).invoke(Il2Cpp.string(url), Il2Cpp.string("GET"))

                    const dh = DownloadHandlerBuffer.method(".ctor").invoke();
                    request.method("set_downloadHandler").invoke(dh);

                    const op = request.method("SendWebRequest").invoke(); 
                    while (!request.method("get_isDone").invoke()) {}
                    
                    const bytes = dh.method("GetData").invoke();

                    const basePath = Il2Cpp.application.persistentDataPath;
                    const soundDir = Il2Cpp.string(basePath + "/skid_audio");

                    if (!Directory.method("Exists").invoke(soundDir)) {
                        Directory.method("CreateDirectory").invoke(soundDir);
                    }
                    
                    const filePath = Il2Cpp.string(soundDir + "/ding.wav");

                    File.method("WriteAllBytes")
                        .invoke(filePath, bytes);

                    //const clip = DownloadHandlerAudioClip.method("GetContent").invoke(request);

                    //Play2DAudio(clip, 1.0)



                },
                isTogglable: false,
                toolTip: ":)"
            }),
            new ButtonInfo({
                buttonText: "Get Hand Position",
                method: () => {

                    if(rightGrab){console.log(safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke())}
                    //TryGrabObject
                    //Destroy(stick);

                },
                isTogglable: false,
                toolTip: "Lets you eject more times using your stash"
            }),
            new ButtonInfo({
    buttonText: "XrInput Name",
    method: () => {
        try {
            const player = szLocalNP();
            if (!player) return;
            player.method("RPC_SetPlayerName").invoke(Il2Cpp.string("XrInput"));
        } catch (e) { console.error("name change error:", e); }
    },
    isTogglable: false,
    toolTip: "Changes your in game name."
}),
            new ButtonInfo({
                buttonText: "Stash Dupe",
                method: () => stashDupeEnabled = true,//righthand = true,
                disableMethod: () => stashDupeEnabled = false,//righthand = false,
                toolTip: "Lets you eject more times using your stash"
            }),
            new ButtonInfo({
                buttonText: "Backpack Dupe",
                method: () => backpackDupeEnabled = true,//righthand = true,
                disableMethod: () => backpackDupeEnabled = false,//righthand = false,
                toolTip: "Any item you dump out of a backpack will stay in the bag"
            }),
            new ButtonInfo({
                buttonText: "Stash Allow Move",
                method: () => stashAllowMoves = true,//righthand = true,
                disableMethod: () => stashAllowMoves = false,//righthand = false,
                toolTip: "Lets you use any move in the stash (put anything in quivers, put black crates in bags, etc.)"
            }),
            new ButtonInfo({
                buttonText: "Items in any slot",
                method: () => allowPutGBO = true,//righthand = true,
                disableMethod: () => allowPutGBO = false,//righthand = false,
                toolTip: "Lets you put any item on your back, or hip slots"
            }),
            new ButtonInfo({
                buttonText: "Infinite Ammo",
                enabled: true,
                method: () => infAmmo = true,//righthand = true,
                disableMethod: () => infAmmo = false,//righthand = false,
                toolTip: "Lets you use items infinitely! (IF OFF IT SPAMS ERRORS IN THE CONSOLE AND DOESNT LET YOU USE ITEMS.)"
            }),
            new ButtonInfo({
                buttonText: "Head Size Self (SS) (NOT ON CS)",
                method: () => {
                    //if (rightGrab) {
                    //    //const gunData = renderGun();
                    //    //const ray = gunData.ray;
////
                    //    //if (rightTrigger) {
                    //    //    const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                    //    //    if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                    //    //        if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                    //    //            //tagGunDelay = time + 0.5;
                    //    //            //LocalRig.method("set_enabled").invoke(false);
                    //    //            //getTransform(LocalRig).method("set_position").invoke(getTransform(gunTarget).method("get_position").invoke());
                    //    //            //serialize();
                    //    //            //GameMode.method("ReportTag").invoke(gunTarget.method("get_Creator").invoke());
                    //    //            //LocalRig.method("set_enabled").invoke(true);
                    //    //            //sendAllOutgoing();
                    //    //            gunTarget.method("set_playerHeadSize").invoke(-50);
                    //    //            //set_playerHeadSize
                    //    //        }
                    //    //    }
                    //    //}
                    //}
                    const player = getMyPlayer()
                    if(negativeHeadSize){ player.method("set_playerHeadSize").invoke(-headSizeAmount); } else { player.method("set_playerHeadSize").invoke(headSizeAmount); }
                },
                isTogglable: false,
                toolTip: "Sets your head size to the head size amount. (ONLY FOR OTHER PLAYERS) (NOT VISIBLE ON YOUR SCREEN)"
            }),
            //new ButtonInfo({
            //    buttonText: "Massive Inverted Head Gun",
            //    method: () => {
            //        if (rightGrab) {
            //            const gunData = renderGun();
            //            const ray = gunData.ray;
//
            //            if (rightTrigger) {
            //                const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
            //                if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
            //                    if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
            //                        //tagGunDelay = time + 0.5;
            //                        //LocalRig.method("set_enabled").invoke(false);
            //                        //getTransform(LocalRig).method("set_position").invoke(getTransform(gunTarget).method("get_position").invoke());
            //                        //serialize();
            //                        //GameMode.method("ReportTag").invoke(gunTarget.method("get_Creator").invoke());
            //                        //LocalRig.method("set_enabled").invoke(true);
            //                        //sendAllOutgoing();
            //                        gunTarget.method("set_playerHeadSize").invoke(-50);
            //                        //set_playerHeadSize
            //                    }
            //                }
            //            }
            //        }
            //    },
            //    isTogglable: true,
            //    toolTip: "Sets a players headsize to -50 which makes it big and inside out. (NW)"
            //}),
            new ButtonInfo({
                buttonText: "Use Item Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger && ray) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), GBOClass);
                            if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                                //if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                                    //tagGunDelay = time + 0.5;
                                    //LocalRig.method("set_enabled").invoke(false);
                                    //getTransform(LocalRig).method("set_position").invoke(getTransform(gunTarget).method("get_position").invoke());
                                    //serialize();
                                    //GameMode.method("ReportTag").invoke(gunTarget.method("get_Creator").invoke());
                                    //LocalRig.method("set_enabled").invoke(true);
                                    //sendAllOutgoing();

                                    if(leftTrigger){
                                        gunTarget.method("HandleTriggerUse").invoke();
                                    }
                                    else if(leftPrimary){
                                        gunTarget.method("HandleUse").invoke();
                                    }
                                    else{
                                        return null;
                                    }
                                //}
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Uses an item, (flaregun, grenade, etc.)\nHold left trigger to trigger the trigger action on the item, hold left primary to trigger the use action on the item."
            }),
            new ButtonInfo({
                buttonText: "Mic Echo (Photon Mic)",
                disableMethod: () => {
                    const player = szLocalNP();
                    if (!player) return;
                    const micobject = szObjAny(player, ["_recorder", "recorder"]);
                    if (!micobject) return;
                    micobject.method("set_DebugEchoMode").invoke(false);
                },
                enableMethod: () => {
                    const player = szLocalNP();
                    if (!player) return;
                    const micobject = szObjAny(player, ["_recorder", "recorder"]);
                    if (!micobject) return;

                    micobject.method("set_DebugEchoMode").invoke(true);

                    // PhotonVoice
//                  class Photon.Voice.Unity.Recorder : Photon.Voice.Unity.VoiceComponent
//                  {
//                      static System.Int32 MIN_OPUS_BITRATE = 6000;
//                      static System.Int32 MAX_OPUS_BITRATE = 510000;
//                      System.Boolean voiceDetection; // 0x28
//                      System.Single voiceDetectionThreshold; // 0x2c
//                      System.Int32 voiceDetectionDelayMs; // 0x30
//                      System.Object userData; // 0x38
//                      Photon.Voice.LocalVoice voice; // 0x40
//                      Photon.Voice.IAudioDesc inputSource; // 0x48
//                      Photon.Voice.Unity.VoiceConnection voiceConnection; // 0x50
//                      System.Byte interestGroup; // 0x58
//                      System.Boolean useTargetPlayers; // 0x59
//                      System.Int32[] targetPlayers; // 0x60
//                      System.Boolean debugEchoMode; // 0x68
//                      System.Boolean reliableMode; // 0x69
//                      System.Boolean encrypt; // 0x6a
//                      System.Boolean transmitEnabled; // 0x6b
//                      POpusCodec.Enums.SamplingRate samplingRate; // 0x6c
//                      Photon.Voice.OpusCodec.FrameDuration frameDuration; // 0x70
//                      System.Int32 bitrate; // 0x74
//                      Photon.Voice.Unity.Recorder.InputSourceType sourceType; // 0x78
//                      Photon.Voice.Unity.Recorder.MicType microphoneType; // 0x7c
//                      UnityEngine.AudioClip audioClip; // 0x80
//                      System.Boolean loopAudioClip; // 0x88
//                      System.Boolean recordingEnabled; // 0x89
//                      System.Func<Photon.Voice.IAudioDesc> inputFactory; // 0x90
//                      Photon.Voice.IOS.AudioSessionParameters audioSessionParameters; // 0x98
//                      Photon.Voice.Unity.AndroidAudioInParameters androidMicrophoneSettings; // 0xa8
//                      System.Boolean isPausedOrInBackground; // 0xab
//                      System.Boolean stopRecordingWhenPaused; // 0xac
//                      System.Boolean useOnAudioFilterRead; // 0xad
//                      System.Boolean useMicrophoneTypeFallback; // 0xae
//                      System.Boolean recordWhenJoined; // 0xaf
//                      Photon.Voice.DeviceInfo microphoneDevice; // 0xb0
//                      System.Int32 microphoneDeviceChangePending; // 0xd8
//                      System.Int32 restartRecordingPending; // 0xdc
//                      System.Void MicrophoneDeviceChangeDetected(); // 0x055dd008
//                      System.Boolean get_TransmitEnabled(); // 0x055dd210
//                      System.Void set_TransmitEnabled(System.Boolean value); // 0x055dd218
//                      System.Boolean get_Encrypt(); // 0x055dd2c4
//                      System.Void set_Encrypt(System.Boolean value); // 0x055dd2dc
//                      System.Boolean get_DebugEchoMode(); // 0x055dd2fc
//                      System.Void set_DebugEchoMode(System.Boolean value); // 0x055dd314
//                      System.Boolean get_ReliableMode(); // 0x055dd34c
//                      System.Void set_ReliableMode(System.Boolean value); // 0x055dd364
//                      System.Boolean get_VoiceDetection(); // 0x055dd384
//                      System.Void set_VoiceDetection(System.Boolean value); // 0x055dd38c
//                      System.Single get_VoiceDetectionThreshold(); // 0x055dd52c
//                      System.Void set_VoiceDetectionThreshold(System.Single value); // 0x055dd534
//                      System.Int32 get_VoiceDetectionDelayMs(); // 0x055dd764
//                      System.Void set_VoiceDetectionDelayMs(System.Int32 value); // 0x055dd76c
//                      System.Object get_UserData(); // 0x055dd848
//                      System.Void set_UserData(System.Object value); // 0x055dd850
//                      System.Func<Photon.Voice.IAudioDesc> get_InputFactory(); // 0x055dd9e4
//                      System.Void set_InputFactory(System.Func<Photon.Voice.IAudioDesc> value); // 0x055dd9ec
//                      Photon.Voice.AudioUtil.IVoiceDetector get_VoiceDetector(); // 0x055dd46c
//                      System.Byte get_InterestGroup(); // 0x055ddbc4
//                      System.Void set_InterestGroup(System.Byte value); // 0x055ddbdc
//                      System.Int32[] get_TargetPlayers(); // 0x055ddbf8
//                      System.Void set_TargetPlayers(System.Int32[] value); // 0x055ddc10
//                      System.Boolean get_IsCurrentlyTransmitting(); // 0x055ddc5c
//                      Photon.Voice.AudioUtil.ILevelMeter get_LevelMeter(); // 0x055ddc8c
//                      System.Boolean get_VoiceDetectorCalibrating(); // 0x055ddd50
//                      Photon.Voice.ILocalVoiceAudio get_voiceAudio(); // 0x055ddb7c
//                      Photon.Voice.Unity.Recorder.InputSourceType get_SourceType(); // 0x055dde20
//                      System.Void set_SourceType(Photon.Voice.Unity.Recorder.InputSourceType value); // 0x055dde28
//                      Photon.Voice.Unity.Recorder.MicType get_MicrophoneType(); // 0x055ddf94
//                      System.Void set_MicrophoneType(Photon.Voice.Unity.Recorder.MicType value); // 0x055de000
//                      UnityEngine.AudioClip get_AudioClip(); // 0x055de174
//                      System.Void set_AudioClip(UnityEngine.AudioClip value); // 0x055de17c
//                      System.Boolean get_LoopAudioClip(); // 0x055de334
//                      System.Void set_LoopAudioClip(System.Boolean value); // 0x055de33c
//                      POpusCodec.Enums.SamplingRate get_SamplingRate(); // 0x055de458
//                      System.Void set_SamplingRate(POpusCodec.Enums.SamplingRate value); // 0x055de460
//                      Photon.Voice.OpusCodec.FrameDuration get_FrameDuration(); // 0x055de5cc
//                      System.Void set_FrameDuration(Photon.Voice.OpusCodec.FrameDuration value); // 0x055de5d4
//                      System.Int32 get_Bitrate(); // 0x055de740
//                      System.Void set_Bitrate(System.Int32 value); // 0x055de748
//                      System.Boolean get_RecordingEnabled(); // 0x055dea90
//                      System.Void set_RecordingEnabled(System.Boolean value); // 0x055dea98
//                      System.Boolean get_StopRecordingWhenPaused(); // 0x055ded44
//                      System.Void set_StopRecordingWhenPaused(System.Boolean value); // 0x055ded4c
//                      System.Boolean get_UseOnAudioFilterRead(); // 0x055ded54
//                      System.Void set_UseOnAudioFilterRead(System.Boolean value); // 0x055ded5c
//                      System.Boolean get_UseMicrophoneTypeFallback(); // 0x055deedc
//                      System.Void set_UseMicrophoneTypeFallback(System.Boolean value); // 0x055deee4
//                      System.Boolean get_RecordWhenJoined(); // 0x055deeec
//                      System.Void set_RecordWhenJoined(System.Boolean value); // 0x055deef4
//                      Photon.Voice.DeviceInfo get_MicrophoneDevice(); // 0x055deefc
//                      System.Void set_MicrophoneDevice(Photon.Voice.DeviceInfo value); // 0x055def10
//                      System.Boolean get_AndroidMicrophoneAGC(); // 0x055df110
//                      System.Boolean get_AndroidMicrophoneAEC(); // 0x055df118
//                      System.Boolean get_AndroidMicrophoneNS(); // 0x055df120
//                      System.Boolean Init(Photon.Voice.Unity.VoiceConnection connection); // 0x055df128
//                      System.Boolean Deinit(Photon.Voice.Unity.VoiceConnection connection); // 0x055df3b0
//                      System.Boolean RestartRecording(); // 0x055dd9c8
//                      System.Void VoiceDetectorCalibrate(System.Int32 durationMs, System.Action<System.Single> detectionEndedCallback); // 0x055df3d8
//                      System.Void StartRecording(); // 0x055df678
//                      System.Void StopRecording(); // 0x055deac0
//                      System.Boolean SetIosAudioSessionParameters(Photon.Voice.IOS.AudioSessionParameters asp); // 0x055e18c0
//                      System.Boolean SetIosAudioSessionParameters(Photon.Voice.IOS.AudioSessionCategory category, Photon.Voice.IOS.AudioSessionMode mode, Photon.Voice.IOS.AudioSessionCategoryOption[] options); // 0x055e18d0
//                      System.Boolean SetAndroidNativeMicrophoneSettings(System.Boolean aec, System.Boolean agc, System.Boolean ns); // 0x055e1b0c
//                      System.Boolean ResetLocalAudio(); // 0x055e1d84
//                      Photon.Voice.LocalVoice CreateLocalVoiceAudioAndSource(); // 0x055dfd38
//                      System.Void SendPhotonVoiceCreatedMessage(); // 0x055e253c
//                      System.Void Update(); // 0x055e25f8
//                      System.Void OnDestroy(); // 0x055e2a40
//                      System.Void HandleDeviceChange(); // 0x055e27c8
//                      System.Void OnApplicationPause(System.Boolean paused); // 0x055e2cac
//                      System.Void OnApplicationFocus(System.Boolean focused); // 0x055e3404
//                      System.Void HandleApplicationPause(System.Boolean paused); // 0x055e2e64
//                      System.Void .ctor(); // 0x055e35c0
//                  }
                },
                isTogglable: true,
                toolTip: "Be able to hear what other players hear from you."
            }),
            new ButtonInfo({
                buttonText: "Good Mic Quality (Photon Mic)",
                disableMethod: () => {
                    const player = szLocalNP();
                    if (!player) return;
                    const micobject = szObjAny(player, ["_recorder", "recorder"]);
                    if (!micobject) return;
                    //console.log("min opus bitrate: " + micobject.field("MIN_OPUS_BITRATE").value)
                    //console.log("max opus bitrate: " + micobject.field("MAX_OPUS_BITRATE").value)
                    micobject.method("set_Bitrate").invoke(20000);
                    micobject.method("RestartRecording").invoke();
                },
                enableMethod: () => {
                    const player = szLocalNP();
                    if (!player) return;
                    const micobject = szObjAny(player, ["_recorder", "recorder"]);
                    if (!micobject) return;
                    //console.log("bitrate: " + micobject.field("bitrate").value)

                    micobject.method("set_Bitrate").invoke(99999);
                    micobject.method("RestartRecording").invoke();

                    // PhotonVoice
//                  class Photon.Voice.Unity.Recorder : Photon.Voice.Unity.VoiceComponent
//                  {
//                      static System.Int32 MIN_OPUS_BITRATE = 6000;
//                      static System.Int32 MAX_OPUS_BITRATE = 510000;
//                      System.Boolean voiceDetection; // 0x28
//                      System.Single voiceDetectionThreshold; // 0x2c
//                      System.Int32 voiceDetectionDelayMs; // 0x30
//                      System.Object userData; // 0x38
//                      Photon.Voice.LocalVoice voice; // 0x40
//                      Photon.Voice.IAudioDesc inputSource; // 0x48
//                      Photon.Voice.Unity.VoiceConnection voiceConnection; // 0x50
//                      System.Byte interestGroup; // 0x58
//                      System.Boolean useTargetPlayers; // 0x59
//                      System.Int32[] targetPlayers; // 0x60
//                      System.Boolean debugEchoMode; // 0x68
//                      System.Boolean reliableMode; // 0x69
//                      System.Boolean encrypt; // 0x6a
//                      System.Boolean transmitEnabled; // 0x6b
//                      POpusCodec.Enums.SamplingRate samplingRate; // 0x6c
//                      Photon.Voice.OpusCodec.FrameDuration frameDuration; // 0x70
//                      System.Int32 bitrate; // 0x74
//                      Photon.Voice.Unity.Recorder.InputSourceType sourceType; // 0x78
//                      Photon.Voice.Unity.Recorder.MicType microphoneType; // 0x7c
//                      UnityEngine.AudioClip audioClip; // 0x80
//                      System.Boolean loopAudioClip; // 0x88
//                      System.Boolean recordingEnabled; // 0x89
//                      System.Func<Photon.Voice.IAudioDesc> inputFactory; // 0x90
//                      Photon.Voice.IOS.AudioSessionParameters audioSessionParameters; // 0x98
//                      Photon.Voice.Unity.AndroidAudioInParameters androidMicrophoneSettings; // 0xa8
//                      System.Boolean isPausedOrInBackground; // 0xab
//                      System.Boolean stopRecordingWhenPaused; // 0xac
//                      System.Boolean useOnAudioFilterRead; // 0xad
//                      System.Boolean useMicrophoneTypeFallback; // 0xae
//                      System.Boolean recordWhenJoined; // 0xaf
//                      Photon.Voice.DeviceInfo microphoneDevice; // 0xb0
//                      System.Int32 microphoneDeviceChangePending; // 0xd8
//                      System.Int32 restartRecordingPending; // 0xdc
//                      System.Void MicrophoneDeviceChangeDetected(); // 0x055dd008
//                      System.Boolean get_TransmitEnabled(); // 0x055dd210
//                      System.Void set_TransmitEnabled(System.Boolean value); // 0x055dd218
//                      System.Boolean get_Encrypt(); // 0x055dd2c4
//                      System.Void set_Encrypt(System.Boolean value); // 0x055dd2dc
//                      System.Boolean get_DebugEchoMode(); // 0x055dd2fc
//                      System.Void set_DebugEchoMode(System.Boolean value); // 0x055dd314
//                      System.Boolean get_ReliableMode(); // 0x055dd34c
//                      System.Void set_ReliableMode(System.Boolean value); // 0x055dd364
//                      System.Boolean get_VoiceDetection(); // 0x055dd384
//                      System.Void set_VoiceDetection(System.Boolean value); // 0x055dd38c
//                      System.Single get_VoiceDetectionThreshold(); // 0x055dd52c
//                      System.Void set_VoiceDetectionThreshold(System.Single value); // 0x055dd534
//                      System.Int32 get_VoiceDetectionDelayMs(); // 0x055dd764
//                      System.Void set_VoiceDetectionDelayMs(System.Int32 value); // 0x055dd76c
//                      System.Object get_UserData(); // 0x055dd848
//                      System.Void set_UserData(System.Object value); // 0x055dd850
//                      System.Func<Photon.Voice.IAudioDesc> get_InputFactory(); // 0x055dd9e4
//                      System.Void set_InputFactory(System.Func<Photon.Voice.IAudioDesc> value); // 0x055dd9ec
//                      Photon.Voice.AudioUtil.IVoiceDetector get_VoiceDetector(); // 0x055dd46c
//                      System.Byte get_InterestGroup(); // 0x055ddbc4
//                      System.Void set_InterestGroup(System.Byte value); // 0x055ddbdc
//                      System.Int32[] get_TargetPlayers(); // 0x055ddbf8
//                      System.Void set_TargetPlayers(System.Int32[] value); // 0x055ddc10
//                      System.Boolean get_IsCurrentlyTransmitting(); // 0x055ddc5c
//                      Photon.Voice.AudioUtil.ILevelMeter get_LevelMeter(); // 0x055ddc8c
//                      System.Boolean get_VoiceDetectorCalibrating(); // 0x055ddd50
//                      Photon.Voice.ILocalVoiceAudio get_voiceAudio(); // 0x055ddb7c
//                      Photon.Voice.Unity.Recorder.InputSourceType get_SourceType(); // 0x055dde20
//                      System.Void set_SourceType(Photon.Voice.Unity.Recorder.InputSourceType value); // 0x055dde28
//                      Photon.Voice.Unity.Recorder.MicType get_MicrophoneType(); // 0x055ddf94
//                      System.Void set_MicrophoneType(Photon.Voice.Unity.Recorder.MicType value); // 0x055de000
//                      UnityEngine.AudioClip get_AudioClip(); // 0x055de174
//                      System.Void set_AudioClip(UnityEngine.AudioClip value); // 0x055de17c
//                      System.Boolean get_LoopAudioClip(); // 0x055de334
//                      System.Void set_LoopAudioClip(System.Boolean value); // 0x055de33c
//                      POpusCodec.Enums.SamplingRate get_SamplingRate(); // 0x055de458
//                      System.Void set_SamplingRate(POpusCodec.Enums.SamplingRate value); // 0x055de460
//                      Photon.Voice.OpusCodec.FrameDuration get_FrameDuration(); // 0x055de5cc
//                      System.Void set_FrameDuration(Photon.Voice.OpusCodec.FrameDuration value); // 0x055de5d4
//                      System.Int32 get_Bitrate(); // 0x055de740
//                      System.Void set_Bitrate(System.Int32 value); // 0x055de748
//                      System.Boolean get_RecordingEnabled(); // 0x055dea90
//                      System.Void set_RecordingEnabled(System.Boolean value); // 0x055dea98
//                      System.Boolean get_StopRecordingWhenPaused(); // 0x055ded44
//                      System.Void set_StopRecordingWhenPaused(System.Boolean value); // 0x055ded4c
//                      System.Boolean get_UseOnAudioFilterRead(); // 0x055ded54
//                      System.Void set_UseOnAudioFilterRead(System.Boolean value); // 0x055ded5c
//                      System.Boolean get_UseMicrophoneTypeFallback(); // 0x055deedc
//                      System.Void set_UseMicrophoneTypeFallback(System.Boolean value); // 0x055deee4
//                      System.Boolean get_RecordWhenJoined(); // 0x055deeec
//                      System.Void set_RecordWhenJoined(System.Boolean value); // 0x055deef4
//                      Photon.Voice.DeviceInfo get_MicrophoneDevice(); // 0x055deefc
//                      System.Void set_MicrophoneDevice(Photon.Voice.DeviceInfo value); // 0x055def10
//                      System.Boolean get_AndroidMicrophoneAGC(); // 0x055df110
//                      System.Boolean get_AndroidMicrophoneAEC(); // 0x055df118
//                      System.Boolean get_AndroidMicrophoneNS(); // 0x055df120
//                      System.Boolean Init(Photon.Voice.Unity.VoiceConnection connection); // 0x055df128
//                      System.Boolean Deinit(Photon.Voice.Unity.VoiceConnection connection); // 0x055df3b0
//                      System.Boolean RestartRecording(); // 0x055dd9c8
//                      System.Void VoiceDetectorCalibrate(System.Int32 durationMs, System.Action<System.Single> detectionEndedCallback); // 0x055df3d8
//                      System.Void StartRecording(); // 0x055df678
//                      System.Void StopRecording(); // 0x055deac0
//                      System.Boolean SetIosAudioSessionParameters(Photon.Voice.IOS.AudioSessionParameters asp); // 0x055e18c0
//                      System.Boolean SetIosAudioSessionParameters(Photon.Voice.IOS.AudioSessionCategory category, Photon.Voice.IOS.AudioSessionMode mode, Photon.Voice.IOS.AudioSessionCategoryOption[] options); // 0x055e18d0
//                      System.Boolean SetAndroidNativeMicrophoneSettings(System.Boolean aec, System.Boolean agc, System.Boolean ns); // 0x055e1b0c
//                      System.Boolean ResetLocalAudio(); // 0x055e1d84
//                      Photon.Voice.LocalVoice CreateLocalVoiceAudioAndSource(); // 0x055dfd38
//                      System.Void SendPhotonVoiceCreatedMessage(); // 0x055e253c
//                      System.Void Update(); // 0x055e25f8
//                      System.Void OnDestroy(); // 0x055e2a40
//                      System.Void HandleDeviceChange(); // 0x055e27c8
//                      System.Void OnApplicationPause(System.Boolean paused); // 0x055e2cac
//                      System.Void OnApplicationFocus(System.Boolean focused); // 0x055e3404
//                      System.Void HandleApplicationPause(System.Boolean paused); // 0x055e2e64
//                      System.Void .ctor(); // 0x055e35c0
//                  }
                },
                isTogglable: true,
                toolTip: "Enhances your mic quality for other players."
            }),
            //new ButtonInfo({
            //    buttonText: "Connect to US",
            //    method: () => {
            //        PhotonNetwork.method("ConnectToRegion").invoke(Il2Cpp.string("us"));
            //    },
            //    isTogglable: false,
            //    toolTip: "Connects you to the US region."
            //}),
//
            //new ButtonInfo({
            //    buttonText: "Connect to US West",
            //    method: () => {
            //        PhotonNetwork.method("ConnectToRegion").invoke(Il2Cpp.string("usw"));
            //    },
            //    isTogglable: false,
            //    toolTip: "Connects you to the USW rwgion."
            //}),
//
            //new ButtonInfo({
            //    buttonText: "Connect to EU",
            //    method: () => {
            //        PhotonNetwork.method("ConnectToRegion").invoke(Il2Cpp.string("eu"));
            //    },
            //    isTogglable: false,
            //    toolTip: "Connects you to the EU region."
            //}),
        ],
        [
            new ButtonInfo({
                buttonText: "Exit Visual Mods",
                method: () => {
                    currentCategory = 0;
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            //new ButtonInfo({
            //    buttonText: "Cosmetic Tracers",
            //    disableMethod: () => {
            //        for (let line of linePool) {
            //            line.method("get_gameObject").invoke().method("SetActive").invoke(false);
            //        }
            //    },
            //    method: () => {
            //        if (frameCount % 5 != 0) {
            //            for (let line of linePool) {
            //                line.method("get_gameObject").invoke().method("SetActive").invoke(false);
            //            }
            //            const vrrigs = GorillaParent.field("vrrigs").value;
            //            const vrrigtotal = vrrigs.method("get_Count").invoke();
            //            const rigs = [];
            //            const cosmeticRigs = [];
            //            for (let i = 0; i < vrrigtotal; i++) {
            //                const playerRig = vrrigs.method("get_Item").invoke(i);
            //                rigs.push(playerRig);
            //                if (playerIsLocal(playerRig)) continue;
            //                const concat = String(playerRig.field("concatStringOfCosmeticsAllowed").value);
            //                if (concat.includes("LBAAD.")) { cosmeticRigs.push(i); continue; }; // Admin
            //                if (concat.includes("LBAAK.")) { cosmeticRigs.push(i); continue; }; // Stick
            //                if (concat.includes("LMAPY.")) { cosmeticRigs.push(i); continue; }; // Forest Guide
            //                if (concat.includes("LBAGS.")) { cosmeticRigs.push(i); continue; }; // Illustrator
            //                if (concat.includes("LBADE.")) { cosmeticRigs.push(i); continue; }; // Finger Painter
            //                if (concat.includes("LBANI.")) { cosmeticRigs.push(i); continue; }; // AA Creator
            //            }
            //            for (let i = 0; i < vrrigtotal; i++) {
            //                if (cosmeticRigs.includes(i) == false) continue;
            //                const playerRig = rigs[i];
            //                if (!playerIsLocal(playerRig)) {
            //                    const color = playerRig.field("playerColor").value;
            //                    if (lineRenderHolder == null) {
            //                        lineRenderHolder = GameObject.new("LineRender_Holder");
            //                    }
            //                    let finalRender = null;
            //                    let nl = false;
            //                    for (let line of linePool) {
            //                        if (finalRender != null) continue;
            //                        if (line.method("get_gameObject").invoke().method("get_activeInHierarchy").invoke() == false) {
            //                            line.method("get_gameObject").invoke().method("SetActive").invoke(true);
            //                            finalRender = line;
            //                            break;
            //                        }
            //                    }
            //                    if (finalRender == null) {
            //                        nl = true;
            //                        const lineHolder = GameObject.new("LineObject");
            //                        getTransform(lineHolder).method("set_parent").invoke(getTransform(lineRenderHolder));
            //                        const newLine = addComponent(lineHolder, LineRenderer);
            //                        const shader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("GUI/Text Shader"));
            //                        newLine.method("get_material").invoke().method("set_shader").invoke(shader);
            //                        newLine.method("set_startWidth").invoke(0.025);
            //                        newLine.method("set_endWidth").invoke(0.025);
            //                        newLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
            //                        newLine.method("set_useWorldSpace").invoke(true);
            //                        newLine.method("get_gameObject").invoke().method("set_layer").invoke(lineRenderHolder.method("get_layer").invoke());
            //                        linePool.push(newLine);
            //                        finalRender = newLine;
            //                    }
            //                    finalRender.method("set_startColor").invoke(color);
            //                    finalRender.method("set_endColor").invoke(color);
            //                    finalRender.method("SetPosition").invoke(1, getTransform(playerRig).method("get_position").invoke());
            //                    finalRender.method("SetPosition").invoke(0, safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke());
            //                }
            //            }
            //        }
            //    },
            //    isTogglable: true,
            //    toolTip: "Puts tracers on your right hand. Only shows players with rare cosmetics."
            //}),
            new ButtonInfo({
                buttonText: "Item Tracers",
                disableMethod: () => {
                    for (let line of linePool) {
                        line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                    }
                },
                method: () => {
                    //if (frameCount % 5 != 0) {
                    //                        const rigs = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                    //if (!rigs) return null;
//
                    //for (let i = 0; i < rigs.length; i++) {
                    //    const rig = rigs.get(i);
                    //    if (!playerIsLocal(rig)) {
                    //        rig.method("RPC_TagAsStinky").invoke();
                    //    }
                    //    break;
                    //}
                    if (frameCount % 5 != 0) {
                        for (let line of linePool) {
                            line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                        }
                        const rigs = Object.method("FindObjectsOfType").inflate(GBOClass).invoke();
                        if (!rigs) return null;
                        const rigstotal = rigs.length;
                        for (let i = 0; i < rigstotal; i++) {
                            const playerRig = rigs.get(i);
                            //if (!playerIsLocal(playerRig)) {
                                //const color = playerRig.field("playerColor").value;
                                if (lineRenderHolder == null) {
                                    lineRenderHolder = GameObject.new("LineRender_Holder");
                                }
                                let finalRender = null;
                                let nl = false;
                                for (let line of linePool) {
                                    if (finalRender != null) continue;
                                    if (line.method("get_gameObject").invoke().method("get_activeInHierarchy").invoke() == false) {
                                        line.method("get_gameObject").invoke().method("SetActive").invoke(true);
                                        finalRender = line;
                                        break;
                                    }
                                }
                                if (finalRender == null) {
                                    nl = true;
                                    const lineHolder = GameObject.new("LineObject");
                                    getTransform(lineHolder).method("set_parent").invoke(getTransform(lineRenderHolder));
                                    const newLine = addComponent(lineHolder, LineRenderer);
                                    const shader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("UI/Default"));
                                    newLine.method("get_material").invoke().method("set_shader").invoke(shader);
                                    newLine.method("set_startWidth").invoke(0.025);
                                    newLine.method("set_endWidth").invoke(0.025);
                                    newLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
                                    newLine.method("set_useWorldSpace").invoke(true);
                                    newLine.method("get_gameObject").invoke().method("set_layer").invoke(lineRenderHolder.method("get_layer").invoke());
                                    linePool.push(newLine);
                                    finalRender = newLine;
                                }
                                finalRender.method("set_startColor").invoke(bgColor);
                                finalRender.method("set_endColor").invoke(bgColor);
                                finalRender.method("SetPosition").invoke(1, getTransform(playerRig).method("get_position").invoke());
                                finalRender.method("SetPosition").invoke(0, safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke());
                            }
                    }
                },
                isTogglable: true,
                toolTip: "Puts tracers on your right hand. Shows all items."
            }),
            new ButtonInfo({
                buttonText: "Nearest Item Tracer",
                disableMethod: () => {
                    for (let line of linePool) {
                        line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                    }
                },
                method: () => {
                    if (frameCount % 5 != 0) {
                        let lowestDistance = Number.MAX_SAFE_INTEGER;
                        let closest = 0;
                        for (let line of linePool) {
                            line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                        }
                        const vrrigs = Object.method("FindObjectsOfType").inflate(GBOClass).invoke();
                        if (!vrrigs) return null;
                        const vrrigtotal = vrrigs.length;
                        const rigs = [];
                        for (let i = 0; i < vrrigtotal; i++) {
                            const playerRig = vrrigs.get(i);
                            rigs.push(playerRig);
                            const dist = Vector3.method("Distance").invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke(), getTransform(playerRig).method("get_position").invoke());
                            if (lowestDistance > dist) {
                                lowestDistance = dist;
                                closest = i;
                            }
                        }
                        for (let i = 0; i < vrrigtotal; i++) {
                            if (i != closest) continue;
                            const playerRig = rigs[i];
                            //if (!playerIsLocal(playerRig)) {
                                //const color = playerRig.field("playerColor").value;
                                if (lineRenderHolder == null) {
                                    lineRenderHolder = GameObject.new("LineRender_Holder");
                                }
                                let finalRender = null;
                                let nl = false;
                                for (let line of linePool) {
                                    if (finalRender != null) continue;
                                    if (line.method("get_gameObject").invoke().method("get_activeInHierarchy").invoke() == false) {
                                        line.method("get_gameObject").invoke().method("SetActive").invoke(true);
                                        finalRender = line;
                                        break;
                                    }
                                }
                                if (finalRender == null) {
                                    nl = true;
                                    const lineHolder = GameObject.new("LineObject");
                                    getTransform(lineHolder).method("set_parent").invoke(getTransform(lineRenderHolder));
                                    const newLine = addComponent(lineHolder, LineRenderer);
                                    const shader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("UI/Default"));
                                    newLine.method("get_material").invoke().method("set_shader").invoke(shader);
                                    newLine.method("set_startWidth").invoke(0.025);
                                    newLine.method("set_endWidth").invoke(0.025);
                                    newLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
                                    newLine.method("set_useWorldSpace").invoke(true);
                                    newLine.method("get_gameObject").invoke().method("set_layer").invoke(lineRenderHolder.method("get_layer").invoke());
                                    linePool.push(newLine);
                                    finalRender = newLine;
                                }
                                finalRender.method("set_startColor").invoke(bgColor);
                                finalRender.method("set_endColor").invoke(bgColor);
                                finalRender.method("SetPosition").invoke(1, getTransform(playerRig).method("get_position").invoke());
                                finalRender.method("SetPosition").invoke(0, safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke());
                            //}
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Puts tracers on your right hand. Shows only the nearest item to reduce lag."
            }),
            new ButtonInfo({
                buttonText: "Casual Tracers",
                disableMethod: () => {
                    for (let line of linePool) {
                        line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                    }
                },
                method: () => {
                    //if (frameCount % 5 != 0) {
                    //                        const rigs = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                    //if (!rigs) return null;
//
                    //for (let i = 0; i < rigs.length; i++) {
                    //    const rig = rigs.get(i);
                    //    if (!playerIsLocal(rig)) {
                    //        rig.method("RPC_TagAsStinky").invoke();
                    //    }
                    //    break;
                    //}
                        for (let line of linePool) {
                            line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                        }
                        const rigs = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        if (!rigs) return null;
                        const rigstotal = rigs.length;
                        for (let i = 0; i < rigstotal; i++) {
                            const playerRig = rigs.get(i);
                            if (!playerIsLocal(playerRig)) {
                                //const color = playerRig.field("playerColor").value;
                                if (lineRenderHolder == null) {
                                    lineRenderHolder = GameObject.new("LineRender_Holder");
                                }
                                let finalRender = null;
                                let nl = false;
                                for (let line of linePool) {
                                    if (finalRender != null) continue;
                                    if (line.method("get_gameObject").invoke().method("get_activeInHierarchy").invoke() == false) {
                                        line.method("get_gameObject").invoke().method("SetActive").invoke(true);
                                        finalRender = line;
                                        break;
                                    }
                                }
                                if (finalRender == null) {
                                    nl = true;
                                    const lineHolder = GameObject.new("LineObject");
                                    getTransform(lineHolder).method("set_parent").invoke(getTransform(lineRenderHolder));
                                    const newLine = addComponent(lineHolder, LineRenderer);
                                    const shader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("UI/Default"));
                                    newLine.method("get_material").invoke().method("set_shader").invoke(shader);
                                    newLine.method("set_startWidth").invoke(0.025);
                                    newLine.method("set_endWidth").invoke(0.025);
                                    newLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
                                    newLine.method("set_useWorldSpace").invoke(true);
                                    newLine.method("get_gameObject").invoke().method("set_layer").invoke(lineRenderHolder.method("get_layer").invoke());
                                    linePool.push(newLine);
                                    finalRender = newLine;
                                }
                                finalRender.method("set_startColor").invoke(bgColor);
                                finalRender.method("set_endColor").invoke(bgColor);
                                finalRender.method("SetPosition").invoke(1, getTransform(playerRig).method("get_position").invoke());
                                finalRender.method("SetPosition").invoke(0, safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke());
                            }
                        }
                },
                isTogglable: true,
                toolTip: "Puts tracers on your right hand. Shows everyone."
            }),
            new ButtonInfo({
                buttonText: "Nearest Tracer",
                disableMethod: () => {
                    for (let line of linePool) {
                        line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                    }
                },
                method: () => {
                    if (frameCount % 5 != 0) {
                        let lowestDistance = Number.MAX_SAFE_INTEGER;
                        let closest = 0;
                        for (let line of linePool) {
                            line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                        }
                        const vrrigs = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        if (!vrrigs) return null;
                        const vrrigtotal = vrrigs.length;
                        const rigs = [];
                        for (let i = 0; i < vrrigtotal; i++) {
                            const playerRig = vrrigs.get(i);
                            rigs.push(playerRig);
                            if (playerIsLocal(playerRig)) continue;
                            const dist = Vector3.method("Distance").invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke(), getTransform(playerRig).method("get_position").invoke());
                            if (lowestDistance > dist) {
                                lowestDistance = dist;
                                closest = i;
                            }
                        }
                        for (let i = 0; i < vrrigtotal; i++) {
                            if (i != closest) continue;
                            const playerRig = rigs[i];
                            if (!playerIsLocal(playerRig)) {
                                //const color = playerRig.field("playerColor").value;
                                if (lineRenderHolder == null) {
                                    lineRenderHolder = GameObject.new("LineRender_Holder");
                                }
                                let finalRender = null;
                                let nl = false;
                                for (let line of linePool) {
                                    if (finalRender != null) continue;
                                    if (line.method("get_gameObject").invoke().method("get_activeInHierarchy").invoke() == false) {
                                        line.method("get_gameObject").invoke().method("SetActive").invoke(true);
                                        finalRender = line;
                                        break;
                                    }
                                }
                                if (finalRender == null) {
                                    nl = true;
                                    const lineHolder = GameObject.new("LineObject");
                                    getTransform(lineHolder).method("set_parent").invoke(getTransform(lineRenderHolder));
                                    const newLine = addComponent(lineHolder, LineRenderer);
                                    const shader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("UI/Default"));
                                    newLine.method("get_material").invoke().method("set_shader").invoke(shader);
                                    newLine.method("set_startWidth").invoke(0.025);
                                    newLine.method("set_endWidth").invoke(0.025);
                                    newLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
                                    newLine.method("set_useWorldSpace").invoke(true);
                                    newLine.method("get_gameObject").invoke().method("set_layer").invoke(lineRenderHolder.method("get_layer").invoke());
                                    linePool.push(newLine);
                                    finalRender = newLine;
                                }
                                finalRender.method("set_startColor").invoke(bgColor);
                                finalRender.method("set_endColor").invoke(bgColor);
                                finalRender.method("SetPosition").invoke(1, getTransform(playerRig).method("get_position").invoke());
                                finalRender.method("SetPosition").invoke(0, safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke());
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Puts tracers on your right hand. Shows only the nearest player to reduce lag."
            }),

        ],
        [
            new ButtonInfo({
                buttonText: "Exit Overpowered Mods",
                method: () => {
                    currentCategory = 0;
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "No Laser Overheat",
                isTogglable: true,
                enableMethod: () => { noLaserOverheat = true; },
                disableMethod: () => { noLaserOverheat = false; },
                method: () => {},
                toolTip: "Removes all overheat, fuel drain and hit cooldown on the mining laser so it fires continuously."
            }),
            new ButtonInfo({
                buttonText: "Infinite Laser Range",
                isTogglable: true,
                enableMethod: () => { infiniteLaserRange = true; },
                disableMethod: () => { infiniteLaserRange = false; },
                method: () => {},
                toolTip: "Removes the 3-4m distance cap on the mining laser so the beam reaches infinitely."
            }),
            new ButtonInfo({
                buttonText: "Grab Player",
                isTogglable: true,
                method: (() => {
                    let grabbedPlayer: any = null;
                    let grabHand: string = "rightHandTransform";
                    const GRAB_RANGE = 1.5;
                    return () => {
                        try {
                            if (!rightGrab || !rightTrigger) {
                                grabbedPlayer = null;
                                return;
                            }
                            if (!grabbedPlayer || grabbedPlayer.isNull?.()) {
                                grabbedPlayer = null;
                                const rht = safeField(getInstance(), "rightHandTransform");
                                const lht = safeField(getInstance(), "leftHandTransform");
                                if (!rht || !lht) return;
                                const rPos = rht.method("get_position").invoke();
                                const lPos = lht.method("get_position").invoke();
                                const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                                if (!players) return;
                                let bestDist = GRAB_RANGE;
                                for (let i = 0; i < players.length; i++) {
                                    const p = players.get(i);
                                    if (!p || p.handle.isNull() || playerIsLocal(p)) continue;
                                    const pPos = getTransform(p).method("get_position").invoke();
                                    const dRight = Vector3.method("Distance").invoke(rPos, pPos) as number;
                                    const dLeft  = Vector3.method("Distance").invoke(lPos, pPos) as number;
                                    const d = Math.min(dRight, dLeft);
                                    if (d < bestDist) {
                                        bestDist = d;
                                        grabbedPlayer = p;
                                        grabHand = dRight < dLeft ? "rightHandTransform" : "leftHandTransform";
                                    }
                                }
                                if (!grabbedPlayer) return;
                                sendNotification("Grabbed player!", false);
                            }
                            const ht = safeField(getInstance(), grabHand);
                            if (!ht || ht.isNull?.()) return;
                            const handPos = ht.method("get_position").invoke();
                            // RPC_Teleport sets the player's root (feet). To align their body
                            // center with the hand, subtract the live body-to-root Y delta
                            // (bodyCollider Y - GTPlayer root Y) from the hand position.
                            let targetPos: any = handPos;
                            try {
                                const bcY   = getTransform(safeField(getInstance(), "bodyCollider")).method("get_position").invoke().field("y").value as number;
                                const rootY = getTransform(getGTPlayer()).method("get_position").invoke().field("y").value as number;
                                const bodyOffset = bcY - rootY;
                                const hx = handPos.field("x").value as number;
                                const hy = handPos.field("y").value as number;
                                const hz = handPos.field("z").value as number;
                                targetPos = [hx, hy - bodyOffset, hz];
                            } catch(_) {}
                            grabbedPlayer.method("RPC_Teleport").invoke(targetPos);
                        } catch(e) { console.error("Grab Player:", e); }
                    };
                })(),
                disableMethod: () => {},
                toolTip: "Hold right grip + right trigger to grab the nearest player to your hand."
            }),
            new ButtonInfo({
                buttonText: "No Shotgun Cooldown",
                isTogglable: true,
                enableMethod: () => { noShotgunCooldown = true; },
                disableMethod: () => { noShotgunCooldown = false; },
                toolTip: "Removes reload cooldown on all shotguns."
            }),
            new ButtonInfo({
    buttonText: "Player Orbit",
    isTogglable: true,
    method: (() => {
        let orbitAngle = 0;
        const ORBIT_RADIUS = 1.5;
        const ORBIT_SPEED = 90.0;

        return () => {
            try {
                orbitAngle += ORBIT_SPEED * deltaTime;
                if (orbitAngle > 360) orbitAngle -= 360;

                const _hc_cp = safeField(getInstance(), "headCollider"); if (!_hc_cp || _hc_cp.isNull?.()) return; const centerPos = getTransform(_hc_cp).method("get_position").invoke(); if (!centerPos) return;

                const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                if (!players) return;

                const otherPlayers: any[] = [];
                for (let i = 0; i < players.length; i++) {
                    const p = players.get(i);
                    if (!playerIsLocal(p)) otherPlayers.push(p);
                }

                if (otherPlayers.length === 0) return;

                for (let i = 0; i < otherPlayers.length; i++) {
                    const player = otherPlayers[i];
                    if (!player || player.isNull()) continue;

                    const angleOffset = (360 / otherPlayers.length) * i;
                    const rad = (orbitAngle + angleOffset) * (Math.PI / 180);

                    const offsetX = Math.cos(rad) * ORBIT_RADIUS;
                    const offsetZ = Math.sin(rad) * ORBIT_RADIUS;

                    const offsetVec = Vector3.method("op_Addition").invoke(
                        Vector3.method("op_Multiply").invoke(Vector3.field("rightVector").value, offsetX),
                        Vector3.method("op_Multiply").invoke(Vector3.field("forwardVector").value, offsetZ)
                    );

                    const targetPos = Vector3.method("op_Addition").invoke(centerPos, offsetVec);
                    player.method("RPC_Teleport").invoke(targetPos);
                }
            } catch (e) { console.error("player orbit error:", e); }
        };
    })(),
    toolTip: "Orbits all other players around you. Adjust ORBIT_RADIUS and ORBIT_SPEED in code."
}),
            new ButtonInfo({
    buttonText: "TP All To Me",
    method: () => {
        const myPos = getTransform(getGTPlayer()).method("get_position").invoke();
        const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
        if (!players) return;
        for (let i = 0; i < players.length; i++) {
            const netPlayer = players.get(i);
            if (playerIsLocal(netPlayer)) continue;
            netPlayer.method("RPC_Teleport").invoke(myPos);
        }
    },
    isTogglable: false,
    toolTip: "Teleports all players to your position."
}),
            new ButtonInfo({
                buttonText: "Inf Sell Value",
                enableMethod: () => {
                    try {
                        GBIClass.method("get_sellValue").implementation = function() { return 999999; };
                        GBIClass.method("get_additionalSellValue").implementation = function() { return 999999; };
                    } catch (e) {
                        sendNotification("Inf Sell: " + e, false);
                    }
                },
                disableMethod: () => {
                    try {
                        GBIClass.method("get_sellValue").implementation = null;
                        GBIClass.method("get_additionalSellValue").implementation = null;
                    } catch (e) {}
                },
                isTogglable: true,
                toolTip: "Every item sells for 300k."
            }),
            new ButtonInfo({
                buttonText: "Give 10M nuts",
                method: () => {
                    try {
                        const player = szLocalNP();
                        if (!player)
                            return;
                        player.method("RPC_AddPlayerMoney").invoke(100000000);
                    } catch (e) {
                        console.error("give money failed:", e);
                    }
                },
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "Money All +10M",
                method: () => {
                    try {
                        const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        if (!players) return;
                        let count = 0;
                        for (let i = 0; i < players.length; i++) {
                            const p = players.get(i);
                            if (!p || p.handle.isNull() || playerIsLocal(p)) continue;
                            try { p.method("RPC_AddPlayerMoney").invoke(10000000); count++; } catch(_) {}
                        }
                        sendNotification("Gave 10M to " + count + " players!", false);
                    } catch(e) { sendNotification("Money All: " + e, false); }
                },
                isTogglable: false,
                toolTip: "Gives 10,000,000 money to all other players."
            }),
            new ButtonInfo({
                buttonText: "Drain Money All",
                method: () => {
                    try {
                        const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        if (!players) return;
                        let count = 0;
                        for (let i = 0; i < players.length; i++) {
                            const p = players.get(i);
                            if (!p || p.handle.isNull() || playerIsLocal(p)) continue;
                            try { p.method("RPC_AddPlayerMoney").invoke(-10000000); count++; } catch(_) {}
                        }
                        sendNotification("Drained money from " + count + " players!", false);
                    } catch(e) { sendNotification("Money Drain: " + e, false); }
                },
                isTogglable: false,
                toolTip: "Removes 10,000,000 money from all other players."
            }),
            new ButtonInfo({
                buttonText: "Flare Gun",
                isTogglable: true,
                method: () => {
                    try {
                         if (leftGrab) {
                            spawnNetworkPrefab("FlareGunProjectile", safeField(getInstance(), "leftHandTransform")?.method("get_position").invoke(), safeField(getInstance(), "leftHandTransform")?.method("get_rotation").invoke());
                        }
                        if (rightGrab) {
                            spawnNetworkPrefab("FlareGunProjectile", safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke(), safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke());
                        }
                    } catch (e) {
                        console.error(e);
                    }
                },
                toolTip: "Spawns Flare gun projectiles."
            }),
            new ButtonInfo({
    buttonText: "Rocket Launcher",
    isTogglable: true,
    method: () => {
        try {
            // Left hand
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                // Rotate 90° so the rocket points forward (same as your original)
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocket", pos, finalRot);
            }

            // Right hand
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocket", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Spawns RPG rockets pointing where your hands aim."
}),
new ButtonInfo({
    buttonText: "Grenade Launcher test",
    isTogglable: true,
    method: () => {
        try {
            // Left hand
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("GrenadeProjectile", pos, finalRot);
            }

            // Right hand
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("GrenadeProjectile", pos, finalRot);
            }
        } catch (e) {
            console.error("[grenade]", e);
        }
    },
    toolTip: "Spawns grenade pointing where your hands aim."
}),
            new ButtonInfo({
                buttonText: "BoomSpear Launcher",
                isTogglable: true,
                method: () => {
                    try {
                        if (leftGrab) {
                            const pos = safeField(getInstance(), "leftHandTransform")?.method("get_position").invoke();
                            const _lht6330 = safeField(getInstance(), "leftHandTransform"); if (!_lht6330 || _lht6330.isNull?.()) return; const rot = Quaternion.method("op_Multiply").invoke(_lht6330.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(90, 0, 0));
                            spawnNetworkPrefab("RPGRocketSpear", pos, rot);
                        }
                        if (rightGrab) {
                            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
                            const _rht6335 = safeField(getInstance(), "rightHandTransform"); if (!_rht6335 || _rht6335.isNull?.()) return; const rot = Quaternion.method("op_Multiply").invoke(_rht6335.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(90, 0, 0));
                            spawnNetworkPrefab("RPGRocketSpear", pos, rot);
                        }
                    } catch (e) {
                        console.error(e);
                    }
                },
                toolTip: "Spawns BoomSpears pointing where your hands aim."
            }),
            new ButtonInfo({
                buttonText: "Egg Launcher",
                isTogglable: true,
                method: () => {
                    try {
                        if (leftGrab) {
                            const pos = safeField(getInstance(), "leftHandTransform")?.method("get_position").invoke();
                            const _lht6330 = safeField(getInstance(), "leftHandTransform"); if (!_lht6330 || _lht6330.isNull?.()) return; const rot = Quaternion.method("op_Multiply").invoke(_lht6330.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(90, 0, 0));
                            spawnNetworkPrefab("RPGRocketEgg", pos, rot);
                        }
                        if (rightGrab) {
                            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
                            const _rht6335 = safeField(getInstance(), "rightHandTransform"); if (!_rht6335 || _rht6335.isNull?.()) return; const rot = Quaternion.method("op_Multiply").invoke(_rht6335.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(90, 0, 0));
                            spawnNetworkPrefab("RPGRocketEgg", pos, rot);
                        }
                    } catch (e) {
                        console.error(e);
                    }
                },
                toolTip: "Spawns Eggs pointing where your hands aim."
            }),
            new ButtonInfo({
    buttonText: "Robot Dog RPG",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RobotDogRPG", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RobotDogRPG", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Spawns RPG rockets pointing where your hands aim. (No GunLib)"
}),
            new ButtonInfo({
    buttonText: "Bootzooka Launcher",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocketShoe", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocketShoe", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Spawns RPG rockets pointing where your hands aim. (No GunLib)"
}),
            new ButtonInfo({
    buttonText: "Right Hand: RPG | Left Hand: Boomspear",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocketSpear", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocket", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Read Mod Name"
}),
            new ButtonInfo({
    buttonText: "Right Hand: RPG | Left Hand: Egg",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocketEgg", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocket", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Read Mod Name"
}),
            new ButtonInfo({
    buttonText: "Right Hand: RPG | Left Hand: Robot Dog RPG",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RobotDogRPG", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocket", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Read Mod Name"
}),
            new ButtonInfo({
    buttonText: "Right Hand: Boomspear | Left Hand: RPG",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocket", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocketSpear", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Read Mod Name"
}),
            new ButtonInfo({
    buttonText: "Right Hand: Boomspear | Left Hand: Egg",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocketEgg", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocketSpear", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Read Mod Name"
}),
            new ButtonInfo({
    buttonText: "Right Hand: Boomspear | Left Hand: Robot Dog RPG",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RobotDogRPG", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocketSpear", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Read Mod Name"
}),
            new ButtonInfo({
    buttonText: "Right Hand: Egg | Left Hand: RPG",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocket", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocketEgg", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Read Mod Name"
}),
            new ButtonInfo({
    buttonText: "Right Hand: Egg | Left Hand: Boomspear",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocketSpear", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocketEgg", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Read Mod Name"
}),
            new ButtonInfo({
    buttonText: "Right Hand: Egg | Left Hand: Robot Dog RPG",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RobotDogRPG", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocketEgg", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Read Mod Name"
}),
            new ButtonInfo({
    buttonText: "Right Hand: Robot Dog RPG | Left Hand: RPG",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocket", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RobotDogRPG", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Read Mod Name"
}),
            new ButtonInfo({
    buttonText: "Right Hand: Robot Dog RPG | Left Hand: Egg",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RobotDogRPG", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocket", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Read Mod Name"
}),
            new ButtonInfo({
    buttonText: "Right Hand: Robot Dog RPG | Left Hand: Boomspear",
    isTogglable: true,
    method: () => {
        try {
            if (leftGrab) {
                const handTf = safeField(getInstance(), "leftHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();
                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RobotDogRPG", pos, finalRot);
            }
            if (rightGrab) {
                const handTf = safeField(getInstance(), "rightHandTransform");
                if (!handTf || handTf.isNull?.()) return;

                const pos = handTf.method("get_position").invoke();
                const baseRot = handTf.method("get_rotation").invoke();

                const offsetRot = Quaternion.method("Euler").invoke(90, 0, 0);
                const finalRot = Quaternion.method("op_Multiply").invoke(baseRot, offsetRot);

                spawnNetworkPrefab("RPGRocketSpear", pos, finalRot);
            }
        } catch (e) {
            console.error("[Rocket Launcher]", e);
        }
    },
    toolTip: "Read Mod Name"
}),
            new ButtonInfo({
                            buttonText: "Nut spam",
                            isTogglable: true,
                            method: () => {
                                try {
                                    if (!rightGrab)
                                        return;
                                    const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
                                    const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
                                    const result = PickupManager.method("SpawnPickup", 4).invoke(2, pos, 5, true);
                                    if (result)
                                        sendNotification("Spawned: ", false);
                                    else
                                        sendNotification("Spawn failed: ", false);
                                } catch (e) {
                                    console.error(e);
                                }
                            },
                            toolTip: "Spawns selected prefab at right hand with right hand rotation."
                        }),
                        new ButtonInfo({
                            buttonText: "Ammo spam",
                            isTogglable: true,
                            method: () => {
                                try {
                                    if (!rightGrab)
                                        return;
                                    const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
                                    const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
                                    const result = PickupManager.method("SpawnPickup", 4).invoke(1, pos, 5, true);
                                    if (result)
                                        sendNotification("Spawned: ", false);
                                    else
                                        sendNotification("Spawn failed: ", false);
                                } catch (e) {
                                    console.error(e);
                                }
                            },
                            toolTip: "idk."
                        }),
                        new ButtonInfo({
                            buttonText: "Nut Gun",
                            isTogglable: true,
                            method: () => {
                                if (!rightGrab) return;
                                const gunData = renderGun();
                                const ray = gunData.ray;
                                if (!ray || ray.handle.isNull()) return;
                                if (rightTrigger && time > lagGunDelay) {
                                    lagGunDelay = time + 0.0;
                                    try {
                                        const hitPoint = ray.method("get_point").invoke();
                                        
                                        PickupManager.method("SpawnPickup", 4).invoke(2, hitPoint, 5, true);
                                    } catch(e) { sendNotification("Nut Pickup Gun: " + e, false); }
                                }
                            },
                            toolTip: "Spawns nut pickups where you aim (hold grip + trigger)."
                        }),
                        new ButtonInfo({
                            buttonText: "Ammo Gun",
                            isTogglable: true,
                            method: () => {
                                if (!rightGrab) return;
                                const gunData = renderGun();
                                const ray = gunData.ray;
                                if (!ray || ray.handle.isNull()) return;
                                if (rightTrigger && time > lagGunDelay) {
                                    lagGunDelay = time + 0.0;
                                    try {
                                        const hitPoint = ray.method("get_point").invoke();
                                        
                                        PickupManager.method("SpawnPickup", 4).invoke(1, hitPoint, 5, true);
                                    } catch(e) { sendNotification("Ammo Pickup Gun: " + e, false); }
                                }
                            },
                            toolTip: "Spawns ammo pickups where you aim (hold grip + trigger)."
                        }),
                        new ButtonInfo({
                            buttonText: "Explode All Machines",
                            isTogglable: false,
                            method: () => {
                                try {
                                    const machines = Object.method("FindObjectsByType", 1).inflate(ItemSellingMachineController).invoke(0);
                                    if (!machines) return;
                                    for (let i = 0; i < machines.length; i++) {
                                        try {
                                            const m = machines.get(i);
                                            if (!m || m.handle.isNull()) continue;
                                            m.method("RPC_ExplodeMachine").invoke();
                                        } catch(e) {}
                                    }
                                    sendNotification("Exploded all machines!", false);
                                } catch(e) {}
                            },
                            toolTip: "Explodes every selling machine in the room."
                        }),
            new ButtonInfo({
                buttonText: "Recover All Machines",
                isTogglable: false,
                method: () => {
                    try {
                        const machines = Object.method("FindObjectsByType", 1).inflate(ItemSellingMachineController).invoke(0);
                        if (!machines) return;
                        for (let i = 0; i < machines.length; i++) {
                            try {
                                const m = machines.get(i);
                                if (!m || m.handle.isNull()) continue;
                                m.method("RPC_RecoverExplosion").invoke();
                            } catch(e) {}
                        }
                        sendNotification("Recovered all machines!", false);
                    } catch(e) {}
                },
                toolTip: "Recovers every exploded selling machine."
            }),
            new ButtonInfo({
                buttonText: "Money All From Machines",
                isTogglable: false,
                method: () => {
                    try {
                        const machines = Object.method("FindObjectsByType", 1).inflate(ItemSellingMachineController).invoke(0);
                        if (!machines) return;
                        for (let i = 0; i < machines.length; i++) {
                            try {
                                const m = machines.get(i);
                                if (!m || m.handle.isNull()) continue;
                                const rpcB = m.method("RPC_AddPlayerMoneyToAll");
                                let rpcM: any = null;
                                for (const ov of rpcB.overloads()) {
                                    if (ov.parameterCount >= 1 && /Int32|Int64|Single|Double/i.test(String(ov.parameters[0].type.name))) {
                                        rpcM = ov.bind(m);
                                        if (ov.parameterCount === 1) break;
                                    }
                                }
                                if (rpcM) {
                                    // fill any trailing params (RpcInfo / optional) with type zeros
                                    const rpcArgs: any[] = [100000000];
                                    for (let pi = 1; pi < rpcM.parameterCount; pi++) rpcArgs.push(szMakeZero(rpcM.parameters[pi].type));
                                    rpcM.invoke(...rpcArgs);
                                }
                            } catch(e) {}
                        }
                        sendNotification("Gave money from all machines!", false);
                    } catch(e) { console.error("money machines:", e); }
                },
                toolTip: "Triggers money payout from all selling machines."
            }),
            new ButtonInfo({
                buttonText: "Spam Start Selling",
                isTogglable: true,
                method: () => {
                    try {
                        if (time < lagGunDelay) return;
                        lagGunDelay = time + 0.5;
                        const machines = Object.method("FindObjectsByType", 1).inflate(ItemSellingMachineController).invoke(0);
                        if (!machines) return;
                        for (let i = 0; i < machines.length; i++) {
                            try {
                                const m = machines.get(i);
                                if (!m || m.handle.isNull()) continue;
                                const startB = m.method("RPC_StartItemSelling");
                                let startM: any = null; let startArgs: any[] = [];
                                for (const ov of startB.overloads()) {
                                    if (ov.parameterCount === 0) { startM = ov.bind(m); startArgs = []; break; }
                                    if (!startM) {
                                        startM = ov.bind(m);
                                        startArgs = [0.0];
                                        for (let pi = 1; pi < ov.parameterCount; pi++) startArgs.push(szMakeZero(ov.parameters[pi].type));
                                    }
                                }
                                if (startM) startM.invoke(...startArgs);
                            } catch(e) {}
                        }
                    } catch(e) {}
                },
                toolTip: "Spams start selling on all machines."
            }),
            new ButtonInfo({
				buttonText: "Fling Gun",
				method: () => {
					if (rightGrab) {
						const gunData = renderGun();
						const ray = gunData.ray;
						if (rightTrigger && ray) {
							const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
							if (gunTarget && !gunTarget.handle.isNull() && time > lagGunDelay) {
								if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
									lagGunDelay = time + 2;

									const transform = gunTarget.method("get_transform").invoke();
									const up = transform.method("get_up").invoke();

									const forceVec = Vector3.method("op_Multiply", 2).invoke(up, 2000 * deltaTime);

									gunTarget.method("RPC_Teleport").invoke([0, -9999999, 0]);
									gunTarget.method("RPC_AddForce").invoke(forceVec);
								}
							}
						}
					}
				},
				isTogglable: true,
				toolTip: "Flings whoever your hand desires. May be broken."
			}),
			new ButtonInfo({
				buttonText: "Ground Gun",
				method: () => {
					if (rightGrab) {
						const gunData = renderGun();
						const ray = gunData.ray;
						if (rightTrigger && ray) {
							const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
							if (gunTarget && !gunTarget.handle.isNull() && time > lagGunDelay) {
								if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
									lagGunDelay = time + 2;

									const transform = gunTarget.method("get_transform").invoke();
									const up = transform.method("get_up").invoke();

									const forceVec = Vector3.method("op_Multiply", 2).invoke(up, -20000 * deltaTime);

									gunTarget.method("RPC_Teleport").invoke([0, -9999999, 0]);
									gunTarget.method("RPC_AddForce").invoke(forceVec);
								}
							}
						}
					}
				},
				isTogglable: true,
				toolTip: "Grounds whoever your hand desires. May be broken."
			}),
            new ButtonInfo({
                buttonText: "Kick Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger && ray) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                            if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                                if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                                    //tagGunDelay = time + 0.5;
                                    //LocalRig.method("set_enabled").invoke(false);
                                    //getTransform(LocalRig).method("set_position").invoke(getTransform(gunTarget).method("get_position").invoke());
                                    //serialize();
                                    //GameMode.method("ReportTag").invoke(gunTarget.method("get_Creator").invoke());
                                    //LocalRig.method("set_enabled").invoke(true);
                                    //sendAllOutgoing();
                                    //gunTarget.method("RPC_TagAsStinky").invoke();
                                    kickPlayer(gunTarget);
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Kicks whoever your hand desires."
            }),
            //new ButtonInfo({
            //    buttonText: "Kick Gun V2",
            //    method: () => {
            //        if (rightGrab) {
            //            const gunData = renderGun();
            //            const ray = gunData.ray;
//
            //            if (rightTrigger) {
            //                const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), FusionPlayerClass);
            //                if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
            //                    if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
            //                        const NetworkRunner = szFusionRunner();
            //                        //tagGunDelay = time + 0.5;
            //                        //LocalRig.method("set_enabled").invoke(false);
            //                        //getTransform(LocalRig).method("set_position").invoke(getTransform(gunTarget).method("get_position").invoke());
            //                        //serialize();
            //                        //GameMode.method("ReportTag").invoke(gunTarget.method("get_Creator").invoke());
            //                        //LocalRig.method("set_enabled").invoke(true);
            //                        //sendAllOutgoing();
            //                        //gunTarget.method("RPC_TagAsStinky").invoke();
            //                        //kickPlayer(gunTarget);
            //                        const plrtoken = NManager.method("GetPlayerToken").invoke(NetworkRunner, gunTarget)
//
            //                        NetworkRunner.method("Disconnect").invoke(gunTarget, plrtoken);
//
            //                            //static System.Int32 GetPlayerToken(Fusion.NetworkRunner runner, Fusion.PlayerRef player); // 0x02ea0180
            //                            //static System.Byte[] NewToken(); // 0x02e9ccf8
            //                            //static System.Int32 HashToken(System.Byte[] token); // 0x02ea029c
            //                            //static System.String TokenToString(System.Byte[] token); // 0x02ea02dc
//
            //                        //token is byte[]!
//
            //                        // Disconnect(gunTarget, the token)
            //                    }
            //                }
            //            }
            //        }
            //    },
            //    isTogglable: true,
            //    toolTip: "Kicks whoever your hand desires."
            //}),
            //new ButtonInfo({
            //    buttonText: "BATS REBORN",
            //    //enabled: true,
            //    method: () => {
            //        rightPrimary = true;
            //        if (rightPrimary && !previousGhostKey) {
            //            // Start ghost following cycle
            //            if (!isGhostFollowingActive && !waitingForRoom) {
            //                console.log("[+] Starting ghost following cycle...");
            //                executeFullGhostCycle();
            //            }
            //        }
            //        else if (!rightPrimary && previousGhostKey) {
            //            // Stop ghost following
            //            if (isGhostFollowingActive || waitingForRoom) {
            //                console.log("[+] Stopping ghost following...");
            //                stopGhostFollowing();
            //            }
            //        }
            //    
            //        // Update ghost following if active
            //        if (isGhostFollowingActive && netPlayers.length > 0) {
            //            updateGhostFollowing();
            //        }
            //    
            //        previousGhostKey = rightPrimary;
            //    },
            //    isTogglable: true,
            //    toolTip: "Lags whoever your hand desires. May be broken."
            //}),
            new ButtonInfo({
                buttonText: "Gay Gun",
                method: () => {
                    //if (rightGrab) {
                    //    const gunData = renderGun();
                    //    const ray = gunData.ray;
//
                    //    if (rightTrigger) {
                    //        const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                    //        if (gunTarget && !gunTarget.handle.isNull() && time > lagGunDelay) {
                    //            if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                    //                lagGunDelay = time + 2;
//
                    //                //const plRef = gunTarget.method("get_Creator").invoke().method("get_ActorNumber"/*GetPlayerRef"*/).invoke();
                    //                //const arr = Il2Cpp.array(SystemObject, 0);
                    //                //const rpc = FriendshipGroupDetection.field("photonView").value.method("RPC");
                    //                //for (let i = 0; i < 425; i++) {
                    //                //    rpc.invoke(Il2Cpp.string("NotifyPartyMerging"), plRef, arr);
                    //                //}
                    //                //sendAllOutgoing();
                    //                const transform = gunTarget.method("get_transform").invoke();
                    //                const forward = transform.method("get_forward").invoke();
                    //                const forceVec = Vector3.method("op_Multiply", 2).invoke(forward, 1500 * deltaTime);
                    //                gunTarget.method("RPC_Teleport").invoke([0, -9999999, 0]);
                    //                gunTarget.method("RPC_AddForce").invoke(forceVec);
                    //            }
                    //        }
                    //    }
                    //}
                    hue += 5;
                    if (hue > 255) hue = 0.0;
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger && ray) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                            if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                                if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                                    gunTarget.method("RPC_SetColorHSV").invoke(5, hue, 1.0, 1.0)
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Lags whoever your hand desires. May be broken."
            }),
            new ButtonInfo({
                buttonText: "Blind/BlackScreen Gun",
                method: () => {
                    //if (rightGrab) {
                    //    const gunData = renderGun();
                    //    const ray = gunData.ray;
//
                    //    if (rightTrigger) {
                    //        const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                    //        if (gunTarget && !gunTarget.handle.isNull() && time > lagGunDelay) {
                    //            if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                    //                lagGunDelay = time + 2;
//
                    //                //const plRef = gunTarget.method("get_Creator").invoke().method("get_ActorNumber"/*GetPlayerRef"*/).invoke();
                    //                //const arr = Il2Cpp.array(SystemObject, 0);
                    //                //const rpc = FriendshipGroupDetection.field("photonView").value.method("RPC");
                    //                //for (let i = 0; i < 425; i++) {
                    //                //    rpc.invoke(Il2Cpp.string("NotifyPartyMerging"), plRef, arr);
                    //                //}
                    //                //sendAllOutgoing();
                    //                const transform = gunTarget.method("get_transform").invoke();
                    //                const forward = transform.method("get_forward").invoke();
                    //                const forceVec = Vector3.method("op_Multiply", 2).invoke(forward, 1500 * deltaTime);
                    //                gunTarget.method("RPC_Teleport").invoke([0, -9999999, 0]);
                    //                gunTarget.method("RPC_AddForce").invoke(forceVec);
                    //            }
                    //        }
                    //    }
                    //}
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger && ray) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                            if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                                if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                                    gunTarget.method("RPC_SetColorHSV").invoke(NaN, NaN, NaN, NaN)
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Lags whoever your hand desires. May be broken."
            }),
			
            new ButtonInfo({
                buttonText: "Break game Gun",
                method: () => {
                    //if (rightGrab) {
                    //    const gunData = renderGun();
                    //    const ray = gunData.ray;
//
                    //    if (rightTrigger) {
                    //        const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                    //        if (gunTarget && !gunTarget.handle.isNull() && time > lagGunDelay) {
                    //            if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                    //                lagGunDelay = time + 2;
//
                    //                //const plRef = gunTarget.method("get_Creator").invoke().method("get_ActorNumber"/*GetPlayerRef"*/).invoke();
                    //                //const arr = Il2Cpp.array(SystemObject, 0);
                    //                //const rpc = FriendshipGroupDetection.field("photonView").value.method("RPC");
                    //                //for (let i = 0; i < 425; i++) {
                    //                //    rpc.invoke(Il2Cpp.string("NotifyPartyMerging"), plRef, arr);
                    //                //}
                    //                //sendAllOutgoing();
                    //                const transform = gunTarget.method("get_transform").invoke();
                    //                const forward = transform.method("get_forward").invoke();
                    //                const forceVec = Vector3.method("op_Multiply", 2).invoke(forward, 1500 * deltaTime);
                    //                gunTarget.method("RPC_Teleport").invoke([0, -9999999, 0]);
                    //                gunTarget.method("RPC_AddForce").invoke(forceVec);
                    //            }
                    //        }
                    //    }
                    //}
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger && ray) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                            if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                                if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
									gunTarget.method("RPC_SetJellyEffect").invoke(jellywowes, jellywowes);
									kickPlayer(gunTarget)
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Does the rendering glitch on whoever you shoot's game. Also might ban them from the code."
            }),
            new ButtonInfo({
				buttonText: "Fling All",
				method: () => {
					const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
					if (players) {
						for (let i = 0; i < players.length; i++) {
							const netPlayer = players.get(i);
							if (playerIsLocal(netPlayer)) continue;

							const transform = netPlayer.method("get_transform").invoke();
							const up = transform.method("get_up").invoke();

							const forceVec = Vector3.method("op_Multiply", 2).invoke(up, 2000 * deltaTime);

							netPlayer.method("RPC_Teleport").invoke([0, -9999999, 0]);
							netPlayer.method("RPC_AddForce").invoke(forceVec);
						}
					}
				},
				isTogglable: false,
				toolTip: "Flings everyone."
			}),
			new ButtonInfo({
				buttonText: "Ground All",
				method: () => {
					const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
					if (players) {
						for (let i = 0; i < players.length; i++) {
							const netPlayer = players.get(i);
							if (playerIsLocal(netPlayer)) continue;

							const transform = netPlayer.method("get_transform").invoke();
							const up = transform.method("get_up").invoke();

							const forceVec = Vector3.method("op_Multiply", 2).invoke(up, -20000 * deltaTime);

							netPlayer.method("RPC_Teleport").invoke([0, -9999999, 0]);
							netPlayer.method("RPC_AddForce").invoke(forceVec);
						}
					}
				},
				isTogglable: false,
				toolTip: "Grounds everyone."
			}),
			new ButtonInfo({
				buttonText: "Void All",
				method: () => {
					const voidPos = Vector3.new(0,-99999999,0)

					const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
					if (!players) return;

					for (let i = 0; i < players.length; i++) {
						const netPlayer = players.get(i);
						if (playerIsLocal(netPlayer)) continue;

						netPlayer.method("RPC_Teleport").invoke(voidPos);
					}
				},
				isTogglable: false,
				toolTip: "Voids everyone."
			}),
            new ButtonInfo({
    buttonText: "Void Gun V2",
    isTogglable: true,
    method: (() => {
        let last = 0;
        return () => {
            if (!rightGrab) return;
            if (time < last + 0.5) return;

            const gunData = renderGun();
            const ray = gunData.ray;
            if (!rightTrigger || !ray) return;

            try {
                const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                if (!gunTarget || gunTarget.handle.isNull()) return;
                if (playerIsLocal(gunTarget)) return;
                if (typeof whitelistEnabled !== "undefined" && whitelistEnabled && whitelistHasPlayer(gunTarget)) return;

                last = time;

                const me = szLocalNP();
                if (!me) return;

                const myTf = getTransform(safeField(getInstance(), "headCollider"));
                const savedPos = myTf.method("get_position").invoke();
                if (!savedPos) return;

                const voidPos = [0, -99999999, 0];
                me.method("RPC_Teleport").invoke(voidPos);

                gunTarget.method("RPC_Teleport").invoke(voidPos);

                me.method("RPC_Teleport").invoke(savedPos);
                try { teleportPlayer(savedPos); } catch (_) {}

                sendNotification("Voided " + getPlayerName(gunTarget), false);
            } catch (e) {
                console.error("[Void Gun V2]", e);
            }
        };
    })(),
    toolTip: "TPs you under, brings them to you, then brings you back. Leaves them in the void."
}),
            new ButtonInfo({
                buttonText: "Kick All",
                method: () => {
                    const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        if (players) {
                            for (let i = 0; i < players.length; i++) {
                                const netPlayer = players.get(i);
                                if (playerIsLocal(netPlayer)) continue;
                                kickPlayer(netPlayer);
                            }
                        }
                },
                isTogglable: false,
                toolTip: "Kicks everyone."
            }),
            new ButtonInfo({
                buttonText: "Spam Kick All",
                method: () => {
                    spamKickTimer -= deltaTime;
                    if (spamKickTimer <= 0) {
                        kickAllPlayers();
                        spamKickTimer = 0.2;
                    }
                },
                isTogglable: true,
                toolTip: "Toggles infinite spam kicks on all players. Enable to start, disable to stop."
            }),
            new ButtonInfo({
                buttonText: "Gay All",
                method: () => {
                    hue += 5;
                    if (hue > 255) hue = 0.0;
                    if(rightGrab){
                        const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        if (players) {
                            for (let i = 0; i < players.length; i++) {
                                const netPlayer = players.get(i);
                                if (isMine(netPlayer)) continue;
                                //myNP = netPlayer; // cache it
                                netPlayer.method("RPC_SetColorHSV").invoke(5, hue, 1.0, 1.0)
                                //break; // stop once we found it
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Lags whoever your hand desires. May be broken."
            }),
            new ButtonInfo({
                buttonText: "Blind/BlackScreen All",
                method: () => {
                    if(rightGrab){
                        const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        if (players) {
                            for (let i = 0; i < players.length; i++) {
                                const netPlayer = players.get(i);
                                if (isMine(netPlayer)) continue;
                                //myNP = netPlayer; // cache it
                                netPlayer.method("RPC_SetColorHSV").invoke(NaN, NaN, NaN, NaN)
                                //break; // stop once we found it
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Lags whoever your hand desires. May be broken."
            }),
            new ButtonInfo({
                buttonText: "Blind/BlackScreen Self",
                method: () => {
                    if(rightGrab){
                        //const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        //if (players) {
                        //    for (let i = 0; i < players.length; i++) {
                        //        const netPlayer = players.get(i);
                        //        if (isMine(netPlayer)) continue;
                        //        //myNP = netPlayer; // cache it
                        //        netPlayer.method("RPC_SetColorHSV").invoke(NaN, NaN, NaN, NaN)
                        //        //break; // stop once we found it
                        //    }
                        //}
                        const player = szLocalNP();
                        if (!player) return;
                        player.method("RPC_SetColorHSV").invoke(NaN, NaN, NaN, NaN)
                    }
                },
                isTogglable: true,
                toolTip: "Lags whoever your hand desires. May be broken."
            }),
            new ButtonInfo({
              buttonText: "Spawn Items",
              method: () => {
                const handTransform = safeField(getInstance(), "rightHandTransform");
                if (!handTransform || handTransform.isNull?.()) return;
                if(rightSecondary && rightGrab){
                        PrefabGen.method("SpawnItem", 4).invoke(
                        Il2Cpp.string("" + itemIDs[itemIndex]),
                        //Il2Cpp.string("GiantRockObject"),
                        handTransform.method("get_position").invoke(),
                        handTransform.method("get_rotation").invoke(),
                        NULL
                    )
                }
              },
              isTogglable: true,
              toolTip: "Lets you spawn items in your right hand."
            }),
            new ButtonInfo({
              buttonText: "Spawn Item 4x4",
              disableMethod: () => {
                    // hide/destroy all visualizer cubes
                    if (visualizer && visualizer.length) {
                        for (const cube of visualizer) {
                            if (cube) {
                                cube.method("get_gameObject").invoke().method("SetActive").invoke(false);
                                // optionally destroy: Destroy(cube);
                            }
                        }
                        // clear array if you destroyed them
                        // visualizer = [];
                    }
                },
              method: () => {
                const handTransform = safeField(getInstance(), "rightHandTransform");
                if (!handTransform || handTransform.isNull?.()) return;
                const prefabName = Il2Cpp.string("item_" + itemIDs[itemIndex]);
                const basePos = handTransform.method("get_position").invoke();
                const rot = identityQuaternion;
                const spacing = 0.5;
                if (time > tagGunDelay) {
                    tagGunDelay = time + 0.1;
                    for (let i = 0; i < 4; i++) {
                        for (let j = 0; j < 4; j++) {
                            const offset = Vector3.method("op_Addition").invoke(
                                basePos,
                                Vector3.method("op_Multiply").invoke(
                                    Vector3.method("op_Addition").invoke(
                                        Vector3.method("op_Multiply").invoke(Vector3.field("rightVector").value, i),
                                        Vector3.method("op_Multiply").invoke(Vector3.field("forwardVector").value, j)
                                    ),
                                    spacing
                                )
                            );
                        
                            // create visualizer cube if not exists
                            if (!visualizer[i * 4 + j]) {
                                const cube = GameObject.method("CreatePrimitive").invoke(3); // cube
                                Destroy(getComponent(cube, Collider));
                                const renderer = getComponent(cube, Renderer);
                                const mat = renderer.method("get_material").invoke();
                                mat.method("set_shader").invoke(UberShader);
                                mat.method("set_color").invoke([0, 1, 0, 0.3]); // semi-transparent green
                                const t = getTransform(cube);
                                t.method("set_localScale").invoke([0.1, 0.1, 0.1]);
                                visualizer[i * 4 + j] = cube;
                            }
                        
                            // update position and rotation every frame
                            const t = getTransform(visualizer[i * 4 + j]);

                            t.method("set_position").invoke(offset);
                            t.method("set_rotation").invoke(rot);
                            visualizer[i * 4 + j].method("get_gameObject").invoke().method("SetActive").invoke(true);
                        }
                    }
                }
            
                if (rightPrimary && !perviousSpawnKey) {
                    for (let i = 0; i < 4; i++) {
                        for (let j = 0; j < 4; j++) {
                            const offset = Vector3.method("op_Addition").invoke(
                                basePos,
                                Vector3.method("op_Multiply").invoke(
                                    Vector3.method("op_Addition").invoke(
                                        Vector3.method("op_Multiply").invoke(Vector3.field("rightVector").value, i),
                                        Vector3.method("op_Multiply").invoke(Vector3.field("forwardVector").value, j)
                                    ),
                                    spacing
                                )
                            );
                        
                            PrefabGen.method("SpawnItem", 4).invoke(prefabName, offset, rot, NULL);
                        }
                    }
                }
            
                perviousSpawnKey = rightPrimary;
              },
              isTogglable: true,
              toolTip: "Lets you spawn items in your right hand."
            }),
            new ButtonInfo({
              buttonText: "Spawn Item 4x4 (ABOVE HEAD)",
              disableMethod: () => {
                    // hide/destroy all visualizer cubes
                    if (visualizer && visualizer.length) {
                        for (const cube of visualizer) {
                            if (cube) {
                                cube.method("get_gameObject").invoke().method("SetActive").invoke(false);
                                // optionally destroy: Destroy(cube);
                            }
                        }
                        // clear array if you destroyed them
                        // visualizer = [];
                    }
                },
              method: () => {
                const prefabName = Il2Cpp.string("item_" + itemIDs[itemIndex]);
                const headPos = getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke(); // top of head
                const rot = identityQuaternion;
                const spacing = 0.5;
                const heightOffset = Vector3.field("upVector").value; // Vector3.up equivalent
                const basePos = Vector3.method("op_Addition").invoke(headPos, Vector3.method("op_Multiply").invoke(heightOffset, 2)); // 2 units above head
                if (time > tagGunDelay) {
                    tagGunDelay = time + 0.1;
                    for (let i = 0; i < 4; i++) {
                        for (let j = 0; j < 4; j++) {
                            const offset = Vector3.method("op_Addition").invoke(
                                basePos,
                                Vector3.method("op_Multiply").invoke(
                                    Vector3.method("op_Addition").invoke(
                                        Vector3.method("op_Multiply").invoke(Vector3.field("rightVector").value, i),
                                        Vector3.method("op_Multiply").invoke(Vector3.field("forwardVector").value, j)
                                    ),
                                    spacing
                                )
                            );
                        
                            // create visualizer cube if not exists
                            if (!visualizer[i * 4 + j]) {
                                const cube = GameObject.method("CreatePrimitive").invoke(3); // cube
                                Destroy(getComponent(cube, Collider));
                                const renderer = getComponent(cube, Renderer);
                                const mat = renderer.method("get_material").invoke();
                                mat.method("set_shader").invoke(UberShader);
                                mat.method("set_color").invoke([0, 1, 0, 0.3]); // semi-transparent green
                                const t = getTransform(cube);
                                t.method("set_localScale").invoke([0.1, 0.1, 0.1]);
                                visualizer[i * 4 + j] = cube;
                            }
                        
                            // update position and rotation every frame
                            const t = getTransform(visualizer[i * 4 + j]);
                            t.method("set_position").invoke(offset);
                            t.method("set_rotation").invoke(rot);
                            visualizer[i * 4 + j].method("get_gameObject").invoke().method("SetActive").invoke(true);
                        }
                    }
                }
            
                // spawn actual prefabs if right trigger pressed
                if (rightPrimary && !perviousSpawnKey) {
                    for (let i = 0; i < 4; i++) {
                        for (let j = 0; j < 4; j++) {
                            const offset = Vector3.method("op_Addition").invoke(
                                basePos,
                                Vector3.method("op_Multiply").invoke(
                                    Vector3.method("op_Addition").invoke(
                                        Vector3.method("op_Multiply").invoke(Vector3.field("rightVector").value, i),
                                        Vector3.method("op_Multiply").invoke(Vector3.field("forwardVector").value, j)
                                    ),
                                    spacing
                                )
                            );
                        
                            PrefabGen.method("SpawnItem", 4).invoke(prefabName, offset, rot, NULL);
                        }
                    }
                }
            
                perviousSpawnKey = rightPrimary;
              },
              isTogglable: true,
              toolTip: "Lets you spawn items in your right hand."
            }),
new ButtonInfo({
	buttonText: "Spawn Items Gun",
	method: (() => {
		let lastShot = 0;
		return () => {
			if (!rightGrab) return;
			const gunData = renderGun();
			if (!rightTrigger || time < lastShot + 0.2) return;
			lastShot = time;
			try {
				let pos = null;
				if (gunData.ray && !(gunData.ray.handle?.isNull?.())) {
					pos = gunData.ray.method("get_point").invoke();
				} else if (gunData.gunPointer) {
					pos = getTransform(gunData.gunPointer).method("get_position").invoke();
				}
				if (!pos) return;
				spawnItemAsync(itemIDs[currentItemIndex], pos, identityQuaternion);
			} catch (e) {
				console.error("Spawn gun error:", e);
			}
		};
	})(),
	isTogglable: true,
	toolTip: "Grip + aim + trigger → spawn selected item."
}),
            new ButtonInfo({
              buttonText: "Drop Items Gun",
              method: () => {
                //const handTransform = rightHandTransform;
                //if(rightSecondary && rightGrab){
                //    PrefabGen.method("SpawnItem", 4).invoke(
                //    Il2Cpp.string("item_" + itemIDs[itemIndex]),
                //    //Il2Cpp.string("GiantRockObject"),
                //    handTransform.method("get_position").invoke(),
                //    handTransform.method("get_rotation").invoke(),
                //    NULL
                //    )
                //}
                if (rightGrab) {
                    const gunData = renderGun();
                    const ray = gunData.ray;
                        if (rightTrigger && ray) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), GBOClass);
                            gunTarget.method("RPC_Release", 6).invoke(safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke(), safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke(), zeroVector, zeroVector, true, false)
                            gunTarget.method("RPC_Teleport", 2).invoke(safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke(), safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke(), zeroVector, zeroVector, true, false)
                    }
                    }
              },
              isTogglable: true,
              toolTip: "Lets you spawn items in your right hand."
            }),
            new ButtonInfo({
              buttonText: "CRASH ALL",
              method: () => {
                //const handTransform = rightHandTransform;
                //if(rightSecondary && rightGrab){
                //    PrefabGen.method("SpawnItem", 4).invoke(
                //    Il2Cpp.string("item_" + itemIDs[itemIndex]),
                //    //Il2Cpp.string("GiantRockObject"),
                //    handTransform.method("get_position").invoke(),
                //    handTransform.method("get_rotation").invoke(),
                //    NULL
                //    )
                //}
                if (rightGrab) {
                    if(rightTrigger){
                        const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                            if (players) {
                                for (let i = 0; i < players.length; i++) {
                                    const netPlayer = players.get(i);
                                    if (isMine(netPlayer)) continue;
                                    //myNP = netPlayer; // cache it
                                    kickPlayer(netPlayer);
                                    netPlayer.method("RPC_Teleport").invoke(szV3(-99999999, -99999999, -99999999), identityQuaternion)
                                    //break; // stop once we found it
                                }
                            }
                        }
                    }
              },
              isTogglable: true,
              toolTip: "Lets you spawn items in your right hand."
            }),
			new ButtonInfo({
				buttonText: "Ban Gun (non-claimed private codes)",
				method: () => {
					if (rightGrab) {
						const gunData = renderGun();
						const ray = gunData.ray;

						if (rightTrigger && ray) {
							const hitCollider = ray.method("get_collider").invoke();
							if (!hitCollider || hitCollider.isNull()) return;

							const hitGO = hitCollider.method("get_gameObject").invoke();

							const target = hitGO
								.method("GetComponentInParent", 0)
								.inflate(NetPlayer)
								.invoke();

							if (!target || target.isNull()) {
								sendNotification("No player detected", false);
								return;
							}

							if (playerIsLocal(target)) return;
                            if (isMine(target)) return;
                            kickPlayer(target);
                            target.method("RPC_Teleport").invoke(szV3(-99999999, -99999999, -99999999), identityQuaternion)
						}
					}
				},
				isTogglable: true,
				toolTip: "Bans whoever your hand desires from the code."
			}),
            new ButtonInfo({
              buttonText: "TP ALL Gun",
              method: () => {
                //const handTransform = rightHandTransform;
                //if(rightSecondary && rightGrab){
                //    PrefabGen.method("SpawnItem", 4).invoke(
                //    Il2Cpp.string("item_" + itemIDs[itemIndex]),
                //    //Il2Cpp.string("GiantRockObject"),
                //    handTransform.method("get_position").invoke(),
                //    handTransform.method("get_rotation").invoke(),
                //    NULL
                //    )
                //}
                if (rightGrab) {
                    const gunData = renderGun();
                    const gunPointer = gunData.gunPointer;
                    if(rightTrigger){
                        const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                            if (players) {
                                for (let i = 0; i < players.length; i++) {
                                    const netPlayer = players.get(i);
                                    if (isMine(netPlayer)) continue;
                                    //myNP = netPlayer; // cache it
                                    netPlayer.method("RPC_Teleport").invoke(getTransform(gunPointer).method("get_position").invoke())
                                    //break; // stop once we found it
                                }
                            }
                        }
                    }
              },
              isTogglable: true,
              toolTip: "Lets you spawn items in your right hand."
            }),

            new ButtonInfo({
                buttonText: "Force Spawned Mobs Stay",
                isTogglable: true,
                enableMethod: () => { mobForceStayEnabled = true; sendNotification("Force Spawned Mobs Stay ON", false); },
                disableMethod: () => { mobForceStayEnabled = false; sendNotification("Force Spawned Mobs Stay OFF", false); },
                toolTip: "Keeps tracked spawned mobs active and respawns them if they drop out."
            }),
            new ButtonInfo({
                buttonText: "Spoof developer mode",
                method: () => {
                    UnlockAll();
                },
                  isTogglable: true,
                  toolTip: "Makes the game think you are a developer to unlock beta features."
                }),
            new ButtonInfo({
              buttonText: "Developer mode for vending machine",
              disableMethod: () => {
                try {
                  const theclass = AssemblyCSharp.class("AnimalCompany.ItemVendingMachineView");
                  if (!theclass) return;
                    if(!devEnabled){
                        const vendingmachines = Object.method("FindObjectsOfType").inflate(theclass).invoke();
                        
                        for (let i = 0; i < vendingmachines.length; i++) {
                          const vendingmachine = vendingmachines.get(i);
                          vendingmachine.field("_devModeOn").value = false;
                        }

                        devEnabled = false;
                }
                } catch (e) { console.error(e); }
              },
              method: () => {
                try {
                  const theclass = AssemblyCSharp.class("AnimalCompany.ItemVendingMachineView");
                  if (!theclass) return;
                    if(!devEnabled){
                        const vendingmachines = Object.method("FindObjectsOfType").inflate(theclass).invoke();
                        
                        for (let i = 0; i < vendingmachines.length; i++) {
                          const vendingmachine = vendingmachines.get(i);
                          vendingmachine.field("_devModeOn").value = true;
                        }

                        devEnabled = true;
                }
                } catch (e) { console.error(e); }
              },
              isTogglable: true,
              toolTip: "Enables the developer mode for the vending machine so you can buy any item even if it isn't in the base game!"
            }),
            new ButtonInfo({
                buttonText: "Rapid Fire",
                isTogglable: true,
                method: (() => {
                    let rapidFirePulseDelay = 0;

                    const invokeInstance = (method: any, instance: any, ...args: any[]) => { 
                        return method.invokeRaw(instance, ...args); 
                    };

                    const tryMethodName = (klass: any, names: string[], parameterCount: number = -1) => {
                        for (const name of names) {
                            try { return parameterCount >= 0 ? klass.method(name, parameterCount) : klass.method(name); }
                            catch(_) {}
                        }
                        return null;
                    };

                    const tryCallNames = (obj: any, names: string[], parameterCount: number = -1, ...args: any[]): boolean => {
                        try {
                            if (!obj || obj.isNull?.()) return false;
                            for (const name of names) {
                                try {
                                    const method = parameterCount >= 0 ? obj.class.method(name, parameterCount) : obj.class.method(name);
                                    if (method) {
                                        invokeInstance(method, obj, ...args);
                                        return true;
                                    }
                                } catch(_) {}
                                try {
                                    const method = parameterCount >= 0 ? obj.method(name, parameterCount) : obj.method(name);
                                    if (method) {
                                        method.invoke(...args);
                                        return true;
                                    }
                                } catch(_) {}
                            }
                        } catch(_) {}
                        return false;
                    };

                    const pulseMethod = (held: any, names: string[], parameterCount: number, ...args: any[]) => {
                        for (const name of names) {
                            try {
                                const method = tryMethodName(held.class, [name], parameterCount);
                                if (method) invokeInstance(method, held, ...args);
                            } catch(_) {}
                        }
                    };

                    const pulseWeaponSecondary = (held: any, handIndex: number) => {
                        try {
                            const isLeft = (handIndex === 0);
                            const buttonHoldNames = isLeft ?
                                ["HandleButtonUse", "HandleYButton", "HandleSecondaryButton", "HandleSecondaryUse", "HandleGripUse", "CockHammer", "PullBackHammer", "HandleSecondaryPress", "PressYButton"] :
                                ["HandleButtonUse", "HandleBButton", "HandleSecondaryButton", "HandleSecondaryUse", "HandleGripUse", "CockHammer", "PullBackHammer", "HandleSecondaryPress", "PressBButton"];
                            
                            const buttonDownNames = isLeft ?
                                ["HandleButtonUse", "OnYButtonDown", "HandleYButtonDown", "PressYButton", "OnSecondaryButtonDown", "OnSecondaryUseDown"] :
                                ["HandleButtonUse", "OnBButtonDown", "HandleBButtonDown", "PressBButton", "OnSecondaryButtonDown", "OnSecondaryUseDown"];
                                
                            const buttonUpNames = isLeft ?
                                ["HandleButtonUseUp", "OnYButtonUp", "HandleYButtonUp", "PressYButtonUp", "OnSecondaryButtonUp", "OnSecondaryUseUp"] :
                                ["HandleButtonUseUp", "OnBButtonUp", "HandleBButtonUp", "PressBButtonUp", "OnSecondaryButtonUp", "OnSecondaryUseUp"];

                            for (let i = 0; i < 6; i++) {
                                tryCallNames(held, buttonHoldNames, 0);
                                tryCallNames(held, buttonHoldNames, 1, true);
                                tryCallNames(held, buttonDownNames, 0);
                                tryCallNames(held, buttonHoldNames, 1, false);
                                tryCallNames(held, buttonUpNames, 0);
                            }
                        } catch(_) {}
                    };

                    const applyGunBuffs = (held: any, handIndex: number) => {
                        try {
                            if (!held || held.isNull?.()) return;
                            const heldClassName = String(held.class?.type?.name ?? "").toLowerCase();
                            const isRpgLike = heldClassName.indexOf("rpg") >= 0 || heldClassName.indexOf("rocket") >= 0 || heldClassName.indexOf("flare") >= 0 || heldClassName.indexOf("zipline") >= 0;
                            // Set ALL ammo/state fields
                            try { held.field("_ammoLoaded").value = 255; } catch(_) {}
                            try { held.field("ammoLoaded").value = 255; } catch(_) {}
                            try { held.field("_ammo").value = 255; } catch(_) {}
                            try { held.field("ammo").value = 255; } catch(_) {}
                            try { held.field("_isHammerCocked").value = true; } catch(_) {}
                            try { held.field("_isCocked").value = true; } catch(_) {}
                            try { held.field("isHammerCocked").value = true; } catch(_) {}
                            try { held.field("_hasAmmo").value = true; } catch(_) {}
                            try { held.field("hasAmmo").value = true; } catch(_) {}
                            try { held.field("_isLoaded").value = true; } catch(_) {}
                            try { held.field("isLoaded").value = true; } catch(_) {}
                            // Clear ALL cooldowns/timers
                            try { held.field("_nextUseTime").value = 0.0; } catch(_) {}
                            try { held.field("_reloadTimer").value = 0.0; } catch(_) {}
                            try { held.field("_reloadCooldown").value = 0.0; } catch(_) {}
                            try { held.field("_shotCooldown").value = 0.0; } catch(_) {}
                            try { held.field("_timeBetweenShots").value = 0.0; } catch(_) {}
                            try { held.field("_useCooldown").value = 0.0; } catch(_) {}
                            try { held.field("_secondaryUseCooldown").value = 0.0; } catch(_) {}
                            try { held.field("_triggerUseCooldown").value = 0.0; } catch(_) {}
                            try { held.field("_hammerPullbackAmount").value = 1.0; } catch(_) {}
                            try { held.field("_recoilCooldown").value = 0.0; } catch(_) {}
                            try { held.field("recoilForceMag").value = 0.0; } catch(_) {}
                            try { held.field("_recoilForceMag").value = 0.0; } catch(_) {}
                            // Call setters
                            try { held.method("set_isHammerCocked").invoke(true); } catch(_) {}
                            try { held.method("set_ammoLoaded").invoke(255); } catch(_) {}
                            try { held.method("set_hasAmmo").invoke(true); } catch(_) {}
                            try { held.method("set_isLoaded").invoke(true); } catch(_) {}
                            // Handle RPG loaded state
                            if (isRpgLike) {
                                try {
                                    const loadedState = held.method("get_loadedState").invoke();
                                    if (loadedState && !loadedState.isNull?.()) {
                                        try { loadedState.field("isLoaded").value = true; } catch(_) {}
                                        try { loadedState.field("_isLoaded").value = true; } catch(_) {}
                                        try { held.method("set_loadedState").invoke(loadedState); } catch(_) {}
                                    }
                                } catch(_) {}
                            }
                            // Pulse secondary to cock
                            pulseWeaponSecondary(held, handIndex);
                            // Clear gun config too
                            try {
                                const cfg = held.method("get_config").invoke();
                                if (cfg && !cfg.isNull?.()) {
                                    try { cfg.field("recoilForceMag").value = 0.0; } catch(_) {}
                                    try { cfg.field("handRecoilForceMag").value = 0.0; } catch(_) {}
                                    try { cfg.field("shotSpread").value = 0.0; } catch(_) {}
                                    try { cfg.field("shotSpreadMin").value = 0.0; } catch(_) {}
                                    try { cfg.field("shotSpreadMax").value = 0.0; } catch(_) {}
                                    try { cfg.field("ammoLoaded").value = 255; } catch(_) {}
                                    try { cfg.field("ammo").value = 255; } catch(_) {}
                                    try { cfg.field("hasAmmo").value = true; } catch(_) {}
                                    try { cfg.field("isLoaded").value = true; } catch(_) {}
                                    try { cfg.field("reloadTime").value = 0.0; } catch(_) {}
                                    try { cfg.field("timeBetweenShots").value = 0.0; } catch(_) {}
                                    try { cfg.field("useCooldown").value = 0.0; } catch(_) {}
                                    try { cfg.field("secondaryUseCooldown").value = 0.0; } catch(_) {}
                                }
                            } catch(_) {}
                        } catch(_) {}
                    };

                    const fireHeldRapid = (held: any, pressed: boolean, handIndex: number) => {
                        if (!held || !pressed || held.isNull?.()) return;
                        if (time <= rapidFirePulseDelay) return;
                        rapidFirePulseDelay = time + 0.018;
                        try {
                            const heldClassName = String(held.class?.type?.name ?? "").toLowerCase();
                            const isLeft = (handIndex === 0);

                            // Apply all gun buffs (ammo, cock, cooldowns, config)
                            applyGunBuffs(held, handIndex);

                            // Extra revolver-specific cocking before shot
                            if (heldClassName.indexOf("revolver") >= 0) {
                                try { held.field("_isHammerCocked").value = true; } catch(_) {}
                                try { held.field("isHammerCocked").value = true; } catch(_) {}
                                try { held.field("_hammerPullbackAmount").value = 1.0; } catch(_) {}
                                try { held.method("set_isHammerCocked").invoke(true); } catch(_) {}
                                
                                const buttonDown = isLeft ? ["HandleButtonUse", "OnYButtonDown", "HandleYButtonDown", "PressYButton"] : ["HandleButtonUse", "OnBButtonDown", "HandleBButtonDown", "PressBButton"];
                                const buttonHold = isLeft ? ["HandleButtonUse", "HandleYButton", "HandleSecondaryButton", "HandleSecondaryUse"] : ["HandleButtonUse", "HandleBButton", "HandleSecondaryButton", "HandleSecondaryUse"];
                                
                                for (let i = 0; i < 3; i++) {
                                    tryCallNames(held, buttonDown, 0);
                                    tryCallNames(held, buttonHold, 1, true);
                                    tryCallNames(held, buttonHold, 1, false);
                                    try { held.method("HandleButtonUseUp").invoke(); } catch(_) {}
                                }
                            }

                            // Fire the gun
                            try { held.method("HandleTriggerUse").invoke(); } catch(_) {}

                            // Re-apply buffs after firing (game resets state on fire)
                            applyGunBuffs(held, handIndex);

                            // Extra revolver-specific cocking after shot
                            if (heldClassName.indexOf("revolver") >= 0) {
                                try { held.field("_isHammerCocked").value = true; } catch(_) {}
                                try { held.field("isHammerCocked").value = true; } catch(_) {}
                                try { held.field("_hammerPullbackAmount").value = 1.0; } catch(_) {}
                                try { held.method("set_isHammerCocked").invoke(true); } catch(_) {}
                                
                                const buttonDown = isLeft ? ["HandleButtonUse", "OnYButtonDown", "HandleYButtonDown", "PressYButton"] : ["HandleButtonUse", "OnBButtonDown", "HandleBButtonDown", "PressBButton"];
                                const buttonHold = isLeft ? ["HandleButtonUse", "HandleYButton", "HandleSecondaryButton", "HandleSecondaryUse"] : ["HandleButtonUse", "HandleBButton", "HandleSecondaryButton", "HandleSecondaryUse"];
                                
                                for (let i = 0; i < 3; i++) {
                                    tryCallNames(held, buttonDown, 0);
                                    tryCallNames(held, buttonHold, 1, true);
                                    tryCallNames(held, buttonHold, 1, false);
                                    try { held.method("HandleButtonUseUp").invoke(); } catch(_) {}
                                }
                            }
                        } catch(_) {}
                    };

                    const update = () => {
                        try {
                            const player = szLocalNP();
                            if (!player || player.isNull()) return;

                            let grabbable: any = null;
                            let grabbable2: any = null;

                            try {
                                const interactor = player.method("GetHandInteractor", 1).invoke(1);
                                if (interactor && !interactor.isNull()) {
                                    const itemAnchor = interactor.field("_itemAnchor").value;
                                    if (itemAnchor && !itemAnchor.isNull()) {
                                        grabbable = itemAnchor.method("get_grabbableObject").invoke();
                                    }
                                }
                            } catch(_) {}

                            try {
                                const interactor2 = player.method("GetHandInteractor", 1).invoke(0);
                                if (interactor2 && !interactor2.isNull()) {
                                    const itemAnchor2 = interactor2.field("_itemAnchor").value;
                                    if (itemAnchor2 && !itemAnchor2.isNull()) {
                                        grabbable2 = itemAnchor2.method("get_grabbableObject").invoke();
                                    }
                                }
                            } catch(_) {}

                            fireHeldRapid(grabbable, rightTrigger, 1);
                            fireHeldRapid(grabbable2, leftTrigger, 0);
                        } catch (e) {
                            console.error(e);
                        }
                    };

                    return update;
                })(),
                enableMethod: () => { rapidFireEnabled = true; },
                disableMethod: () => { rapidFireEnabled = false; },
                toolTip: "Rapid fire any item that is used with the trigger button and auto-cocks guns."
            }),   
            new ButtonInfo({
                buttonText: "Auto Cock on B/Y Hold",
                isTogglable: true,
                method: (() => {
                    let lastPulseTime = 0;
                    
                    const invokeInstance = (method: any, instance: any, ...args: any[]) => { 
                        return method.invokeRaw(instance, ...args); 
                    };

                    const tryCallNames = (obj: any, names: string[], parameterCount: number = -1, ...args: any[]): boolean => {
                        try {
                            if (!obj || obj.isNull?.()) return false;
                            for (const name of names) {
                                try {
                                    const method = parameterCount >= 0 ? obj.class.method(name, parameterCount) : obj.class.method(name);
                                    if (method) {
                                        invokeInstance(method, obj, ...args);
                                        return true;
                                    }
                                } catch(_) {}
                                try {
                                    const method = parameterCount >= 0 ? obj.method(name, parameterCount) : obj.method(name);
                                    if (method) {
                                        method.invoke(...args);
                                        return true;
                                    }
                                } catch(_) {}
                            }
                        } catch(_) {}
                        return false;
                    };

                    const update = () => {
                        try {
                            if (!autoCockEnabled) return;

                            const player = szLocalNP();
                            if (!player || player.isNull()) return;

                            let grabbable: any = null;
                            let grabbable2: any = null;

                            try {
                                const interactor = player.method("GetHandInteractor", 1).invoke(1); // Right hand
                                if (interactor && !interactor.isNull()) {
                                    const itemAnchor = interactor.field("_itemAnchor").value;
                                    if (itemAnchor && !itemAnchor.isNull()) {
                                        grabbable = itemAnchor.method("get_grabbableObject").invoke();
                                    }
                                }
                            } catch(_) {}

                            try {
                                const interactor2 = player.method("GetHandInteractor", 1).invoke(0); // Left hand
                                if (interactor2 && !interactor2.isNull()) {
                                    const itemAnchor2 = interactor2.field("_itemAnchor").value;
                                    if (itemAnchor2 && !itemAnchor2.isNull()) {
                                        grabbable2 = itemAnchor2.method("get_grabbableObject").invoke();
                                    }
                                }
                            } catch(_) {}

                            const pulseWeapon = (held: any, isLeft: boolean) => {
                                if (!held || held.isNull?.()) return;
                                const buttonDown = isLeft ? ["HandleButtonUse", "OnYButtonDown", "HandleYButtonDown", "PressYButton"] : ["HandleButtonUse", "OnBButtonDown", "HandleBButtonDown", "PressBButton"];
                                const buttonHold = isLeft ? ["HandleButtonUse", "HandleYButton", "HandleSecondaryButton", "HandleSecondaryUse"] : ["HandleButtonUse", "HandleBButton", "HandleSecondaryButton", "HandleSecondaryUse"];
                                
                                try {
                                    // Apply cocking state
                                    try { held.field("_isHammerCocked").value = true; } catch(_) {}
                                    try { held.field("isHammerCocked").value = true; } catch(_) {}
                                    try { held.field("_hammerPullbackAmount").value = 1.0; } catch(_) {}
                                    try { held.method("set_isHammerCocked").invoke(true); } catch(_) {}
                                } catch(_) {}

                                for (let i = 0; i < 3; i++) {
                                    tryCallNames(held, buttonDown, 0);
                                    tryCallNames(held, buttonHold, 1, true);
                                    tryCallNames(held, buttonHold, 1, false);
                                    try { held.method("HandleButtonUseUp").invoke(); } catch(_) {}
                                }
                            };

                            if (time > lastPulseTime + 0.05) { // 20 times per second
                                lastPulseTime = time;
                                
                                if (rightSecondary && grabbable) {
                                    pulseWeapon(grabbable, false);
                                }
                                if (leftSecondary && grabbable2) {
                                    pulseWeapon(grabbable2, true);
                                }
                            }
                        } catch (e) {
                            console.error(e);
                        }
                    };

                    return update;
                })(),
                enableMethod: () => { autoCockEnabled = true; },
                disableMethod: () => { autoCockEnabled = false; },
                toolTip: "Spams button cocking (B/Y) on held items while holding B or Y button."
            }),   
            //new ButtonInfo({
            //    buttonText: "BREAK THE GAME.",
            //    method: () => {
            //        //UnlockAll();
            //      //  const theclass = AssemblyCSharp.class("AnimalCompany.ItemVendingMachineView");
            //      //if (!theclass) return;
            //        //if(!devEnabled){
            //         const networkrunner = szFusionRunner();
            //            //const vendingmachines = Object.method("FindObjectsOfType").inflate(NetworkObjectClass).invoke();
            //            
            //            //for (let i = 0; i < vendingmachines.length; i++) {
            //            //  const vendingmachine = vendingmachines.get(i);
            //            //  //vendingmachine.field("_devModeOn").value = true;
            //            //  //vendingmachine.method("ReleaseStateAuthority").invoke();
            //            //  //vendingmachine.method("RequestStateAuthority").invoke();
            //            //  networkrunner.method("UnloadScene").invoke(0)
            //            //  //networkrunner.method("Shutdown").invoke(vendingmachine)
            //            //}
            //            networkrunner.method("Spawn").invoke(
            //                Il2Cpp.string("GameObject/NetSpectator"),
            //                //Il2Cpp.string("GiantRockObject"),
            //                NULL,
            //                NULL,
            //                NULL,
            //                NULL,
            //                1
            //            )
            //            //console.log(networkrunner.method("GetAllNetworkObjects").invoke())
            //            //const lobbyinfo = networkrunner.method("get_LobbyInfo").invoke();
            //            //console.log("VALID: " + lobbyinfo.method("get_IsValid").invoke() + " NAME: " + lobbyinfo.method("get_Name").invoke() + " REGION: " + lobbyinfo.method("get_Region").invoke());
//
            //            //devEnabled = true;
            //        //Despawn
            //    },
            //      isTogglable: false,
            //      toolTip: "Makes the game think you are a developer to unlock beta features."
            //    }),
                new ButtonInfo({
                buttonText: "Activate all robo-monkes",
                method: () => {
                     const networkrunner = szFusionRunner();
                        const vendingmachines = Object.method("FindObjectsOfType").inflate(AssemblyCSharp.class("AnimalCompany.RoboMonkeItem")).invoke();
                        
                        for (let i = 0; i < vendingmachines.length; i++) {
                          const vendingmachine = vendingmachines.get(i);
                          vendingmachine.method("RPC_Startup").invoke(networkrunner.method("get_LocalPlayer").invoke());
                        }
                },
                  isTogglable: false,
                  toolTip: "Activates all robo-monke items."
                }),
                new ButtonInfo({
                buttonText: "Grind ores",
                method: () => {
                    if(rightGrab){
                        const vendingmachines = Object.method("FindObjectsOfType").inflate(AssemblyCSharp.class("AnimalCompany.Ore")).invoke();
                        
                        for (let i = 0; i < vendingmachines.length; i++) {
                          const vendingmachine = vendingmachines.get(i);
                          vendingmachine.method("Hit").invoke(999, 4, zeroVector, zeroVector);
                        }
                    }
                },
                  isTogglable: false,
                  toolTip: "Breaks every single ore. (right grip!)"
                }),

                new ButtonInfo({
                buttonText: "Attach everyone to ogre hand (buggy!)",
                method: () => {
                    //UnlockAll();
                  //  const theclass = AssemblyCSharp.class("AnimalCompany.ItemVendingMachineView");
                  //if (!theclass) return;
                    //if(!devEnabled){
                     //const networkrunner = szFusionRunner();
                        const vendingmachines = Object.method("FindObjectsOfType").inflate(AssemblyCSharp.class("AnimalCompany.GiantController")).invoke();
                        const rigs = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        if (!rigs) return null;

                        PrefabGen.method("SpawnItem", 4).invoke(
                            Il2Cpp.string("mob_prefab/GiantController"),
                            safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke(),
                            identityQuaternion,
                            NULL
                        )
                        
                        for (let i = 0; i < vendingmachines.length; i++) {
                          const vendingmachine = vendingmachines.get(i);
                          //vendingmachine.method("RPC_Startup").invoke(networkrunner.method("get_LocalPlayer").invoke());
                          //console.log(vendingmachine.field("attachTransform").value.method("get_position").invoke());
                        for (let i = 0; i < rigs.length; i++) {
                                const rig = rigs.get(i);
                                if (playerIsLocal(rig)) continue;
                                rig.method("RPC_AttachToGiantHand").invoke(true, vendingmachine, true, zeroVector);
                            }
                        }
                },
                  isTogglable: false,
                  toolTip: "Spawns a new ogre and attaches everyone to the hand of it."
                }),


            new ButtonInfo({
            buttonText: "Use All Cameras",
            method: () => {
                //UnlockAll();
              //  const theclass = AssemblyCSharp.class("AnimalCompany.ItemVendingMachineView");
              //if (!theclass) return;
                //if(!devEnabled){
                 //const networkrunner = szFusionRunner();
                    //const vendingmachines = Object.method("FindObjectsOfType").inflate(AssemblyCSharp.class("AnimalCompany.GiantController")).invoke();
                    //const rigs = Object.method("FindObjectsOfType").inflate(AssemblyCSharp.class("AnimalCompany.DisposableCamera")).invoke();
                    //if (!rigs) return null;
                    //const head = getTransform(safeField(getInstance(), "headCollider"));
                    //if(!head) return null;
                    //PrefabGen.method("SpawnItem", 4).invoke(
                    //    Il2Cpp.string("mob_prefab/GiantController"),
                    //    safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke(),
                    //    identityQuaternion,
                    //    NULL
                    //)
                    //
                    //for (let i = 0; i < vendingmachines.length; i++) {
                    //  const vendingmachine = vendingmachines.get(i);
                    //  //vendingmachine.method("RPC_Startup").invoke(networkrunner.method("get_LocalPlayer").invoke());
                    //  //console.log(vendingmachine.field("attachTransform").value.method("get_position").invoke());
                    //System.Void RPC_CameraShoot(UnityEngine.Vector3 cameraPosition, UnityEngine.Quaternion cameraRotation, UnityEngine.Vector3 cameraForward);
                    //for (let i = 0; i < rigs.length; i++) {
                    //        const rig = rigs.get(i);
                    //        //if (isMine(rig)) continue;
                    //        rig.method("RPC_CameraShoot").invoke(head.method("get_position").invoke(), head.method("get_rotation").invoke(), head.method("get_forward").invoke());//getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke(), getTransform(safeField(getInstance(), "headCollider")).method("get_rotation").invoke(), getTransform(safeField(getInstance(), "headCollider")).method("get_forward").invoke());
                    //}
                    
                    if (rightStick && !perviousShootKey) {
                        const rigs = Object.method("FindObjectsOfType").inflate(AssemblyCSharp.class("AnimalCompany.DisposableCamera")).invoke();
                        if (!rigs) return null;
                        const head = getTransform(safeField(getInstance(), "headCollider"));
                        if(!head) return null;

                        for (let i = 0; i < rigs.length; i++) {
                            const rig = rigs.get(i);
                            //if (isMine(rig)) continue;
                            rig.method("RPC_CameraShoot").invoke(head.method("get_position").invoke(), head.method("get_rotation").invoke(), head.method("get_forward").invoke());//getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke(), getTransform(safeField(getInstance(), "headCollider")).method("get_rotation").invoke(), getTransform(safeField(getInstance(), "headCollider")).method("get_forward").invoke());
                        }
                    }

                    //if (rightTrigger && !previousNoclipKey) {
                    //    toggleColliders(false);
                    //}
//
                    //if (!rightTrigger && previousNoclipKey) {
                    //    toggleColliders(true);
                    //}
//
                    //previousNoclipKey = rightTrigger;
                    perviousShootKey = rightStick;
            },
              isTogglable: true,
              toolTip: "Press right joystick to use every camera object in the room. (DOESNT WORK FOR SOME CAMERAS DUE TO STATE AUTHORITY)"
            }),
            new ButtonInfo({
                buttonText: "Fullbright",
                
                disableMethod: () => {
                    lightEnabled = false;
                    if (fullbirhgtobject != null) {
                        fullbirhgtobject.method("get_gameObject").invoke().method("SetActive").invoke(false);
                    }
                },
                
                enableMethod: () => {
                    lightEnabled = true;
                    if (fullbirhgtobject != null) {
                        fullbirhgtobject.method("get_gameObject").invoke().method("SetActive").invoke(true);
                    }
                },
            
                method: () => {
                    if (!lightEnabled) return;
                
                    if (fullbirhgtobject == null) {
                        fullbirhgtobject = createObject(
                            getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke(),
                            getTransform(safeField(getInstance(), "headCollider")).method("get_rotation").invoke(),
                            [0, 0, 0],
                            3,
                            bgColor
                        );
                        Destroy(getComponent(fullbirhgtobject, Collider));
                        addComponent(fullbirhgtobject, Light);
                        getTransform(fullbirhgtobject).method("SetParent", 2).invoke(getTransform(safeField(getInstance(), "headCollider")), false);
                    } else {
                        // update position/rotation every frame to follow head
                        const t = getTransform(fullbirhgtobject);
                        t.method("set_position").invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke());
                        t.method("set_rotation").invoke(getTransform(safeField(getInstance(), "headCollider")).method("get_rotation").invoke());
                        const lightComp = getComponent(fullbirhgtobject, Light);
                        if (lightComp != null) {
                            lightComp.method("set_intensity").invoke(5.0);
                            lightComp.method("set_range").invoke(999.0); // <â€” crank it up! change 5.0 to whatever you want
                        }
                        fullbirhgtobject.method("get_gameObject").invoke().method("SetActive").invoke(true);
                    }
                },
            
                isTogglable: true,
                toolTip: "Press right joystick to toggle a light on your head."
            }),

            new ButtonInfo({
                buttonText: "Spoof stash mode",
                method: () => {
                    UnlockAll();
                },
                  isTogglable: true,
                  toolTip: "Makes the game think you are a developer to unlock beta features."
                }),
            new ButtonInfo({
                buttonText:"Give Masterclient",
                method:()=>{
                    try {
                    let runner=null;
                    runner = szFusionRunner();
                    if (!runner||runner.isNull?.()){sendNotification("Runner is null",false);return;}
const localRef=runner.method("get_LocalPlayer").invoke();
if (!localRef){sendNotification("LocalPlayer ref null",false);return;}
runner.method("SetMasterClient").invoke(localRef);
sendNotification("You are now the master client!",false);
}catch (e){sendNotification("Masterclient: "+e,false);console.error("[Masterclient]:",e);}
},
isTogglable: false,
toolTip:"Promotes you to master client / host using NetworkRunner.SetMasterClient."
}),
new ButtonInfo({
    buttonText: "Turn into nuts gun",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        
        const gunData = renderGun();
        const ray = gunData.ray;
        if (!ray || ray.handle.isNull()) return;

        if (rightTrigger && time > lagGunDelay) {
            lagGunDelay = time + 0.08;

            let playerKicked = false;

            // === Kick Gun ===
            try {
                const collider = ray.method("get_collider").invoke();
                if (collider) {
                    const gunTarget = getComponentInParent(collider, NetPlayer);
                    if (gunTarget && !gunTarget.handle.isNull()) {
                        if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                            kickPlayer(gunTarget);
                            playerKicked = true;
                        }
                    }
                }
            } catch(e) {
                sendNotification("Kick Error: " + e, false);
            }

            // === Spawn Nut ONLY if someone was kicked ===
            if (playerKicked) {
                try {
                    const hitPoint = ray.method("get_point").invoke();
                    PickupManager.method("SpawnPickup", 4).invoke(2, hitPoint, 5, true);
                } catch(e) {
                    sendNotification("Nut Spawn Error: " + e, false);
                }
            }
        }
    },
    toolTip: "turn player into nuts with a gun."
}),
new ButtonInfo({
    buttonText: "Turn into ammo gun",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        
        const gunData = renderGun();
        const ray = gunData.ray;
        if (!ray || ray.handle.isNull()) return;

        if (rightTrigger && time > lagGunDelay) {
            lagGunDelay = time + 0.08;

            let playerKicked = false;

            // Try to kick
            try {
                const collider = ray.method("get_collider").invoke();
                if (collider) {
                    const gunTarget = getComponentInParent(collider, NetPlayer);
                    if (gunTarget && !gunTarget.handle.isNull()) {
                        if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                            kickPlayer(gunTarget);
                            playerKicked = true;
                        }
                    }
                }
            } catch(e) {
                sendNotification("Kick Error: " + e, false);
            }

            // Spawn Ammo ONLY if kick succeeded
            if (playerKicked) {
                try {
                    const hitPoint = ray.method("get_point").invoke();
                    PickupManager.method("SpawnPickup", 4).invoke(1, hitPoint, 5, true);
                } catch(e) {
                    sendNotification("Ammo Spawn Error: " + e, false);
                }
            }
        }
    },
    toolTip: "turns player into ammo with gun"
}),
new ButtonInfo({
    buttonText: "Unban All",
    isTogglable: false,
    method: () => {
        try {
            let count = 0;
            const NetPlayerClass = NetPlayer; // already in your menu

            Il2Cpp.gc.choose(NetPlayerClass).forEach((p: any) => {
                try {
                    if (!p || p.handle.isNull() || playerIsLocal(p)) return;

                    // Main unban / forgive actions
                    kickPlayer(p); // sometimes re-kicking helps reset state
                    p.method("RPC_TagAsStinky")?.invoke(); // clear stinky tag

                    // Try to clear ban flags if they exist
                    try { p.method("set_banned")?.invoke(false); } catch(e) {}
                    try { p.field("_isBanned")?.set(false); } catch(e) {}

                    count++;
                } catch(e) {}
            });

            sendNotification(`Attempted to unban ${count} players`, true);
            
        } catch(e) {
            sendNotification("Unban All Error: " + e, false);
        }
    },
    toolTip: "unbans banned players from priv code"
}),
        new ButtonInfo({
          buttonText: "Fake Coin Gun",
          method: () => {
            if (!rightGrab)
              return;
            const gunData = renderGun();
            if (!rightTrigger || !gunData.ray || gunData.ray.handle.isNull())
              return;
            const globalState = globalThis;
            if (!globalState._coinGunDelay)
              globalState._coinGunDelay = 0;
            if (time < globalState._coinGunDelay)
              return;
            globalState._coinGunDelay = time + 0.12;
            try {
              const hitPoint = gunData.ray.method("get_point").invoke();
              const CoinEarnClass = AssemblyCSharp.class("AnimalCompany.VFX.CoinEarn");
              const coinEarn = CoinEarnClass.alloc();
              try {
                coinEarn.method(".ctor", 0).invoke();
              } catch (_) {
                try {
                  coinEarn.method(".ctor").invoke();
                } catch (_2) {
                }
              }
              try {
                coinEarn.field("networked").value = true;
              } catch (_) {
                try {
                  AssemblyCSharp.class("AnimalCompany.VFX.VFXAction").field("networked").bind(coinEarn).value = true;
                } catch (_2) {
                }
              }
              coinEarn.method("Execute", 1).invoke(hitPoint);
              playNetworkedRandomSfxByEnumId(fakeEarnSfxIds.coin, hitPoint);
              sendNotification("Fake Coin Gun", false, 1);
            } catch (e) {
              sendNotification("Fake Coin Gun: " + e, false);
              console.error("Fake Coin Gun error:", e);
            }
          },
          isTogglable: true,
          toolTip: "fake coin gun"
        }),
                new ButtonInfo({
          buttonText: "Fake Nut Gun",
          method: () => {
            if (!rightGrab)
              return;
            const gunData = renderGun();
            if (!rightTrigger || !gunData.ray || gunData.ray.handle.isNull())
              return;
            const globalState = globalThis;
            if (!globalState._nutGunDelay)
              globalState._nutGunDelay = 0;
            if (time < globalState._nutGunDelay)
              return;
            globalState._nutGunDelay = time + 0.12;
            try {
              const hitPoint = gunData.ray.method("get_point").invoke();
              const NutEarnClass = AssemblyCSharp.class("AnimalCompany.VFX.NutEarn");
              const nutEarn = NutEarnClass.alloc();
              try {
                nutEarn.method(".ctor", 0).invoke();
              } catch (_) {
                try {
                  nutEarn.method(".ctor").invoke();
                } catch (_2) {
                }
              }
              try {
                nutEarn.field("networked").value = true;
              } catch (_) {
                try {
                  AssemblyCSharp.class("AnimalCompany.VFX.VFXAction").field("networked").bind(nutEarn).value = true;
                } catch (_2) {
                }
              }
              nutEarn.method("Execute", 1).invoke(hitPoint);
              playNetworkedRandomSfxByEnumId(fakeEarnSfxIds.nut, hitPoint);
              sendNotification("Fake Nut Gun", false, 1);
            } catch (e) {
              sendNotification("Fake Nut Gun: " + e, false);
              console.error("Fake Nut Gun error:", e);
            }
          },
          isTogglable: true,
          toolTip: "fake nut gun"
        }),
        new ButtonInfo({
          buttonText: "Fake XP Gun",
          method: () => {
            if (!rightGrab)
              return;
            const gunData = renderGun();
            if (!rightTrigger || !gunData.ray || gunData.ray.handle.isNull())
              return;
            const globalState = globalThis;
            if (!globalState._xpGunDelay)
              globalState._xpGunDelay = 0;
            if (time < globalState._xpGunDelay)
              return;
            globalState._xpGunDelay = time + 0.12;
            try {
              const hitPoint = gunData.ray.method("get_point").invoke();
              const XPEarnClass = AssemblyCSharp.class("AnimalCompany.VFX.XPEarn");
              const xpEarn = XPEarnClass.alloc();
              try {
                xpEarn.method(".ctor", 0).invoke();
              } catch (_) {
                try {
                  xpEarn.method(".ctor").invoke();
                } catch (_2) {
                }
              }
              try {
                xpEarn.field("networked").value = true;
              } catch (_) {
                try {
                  AssemblyCSharp.class("AnimalCompany.VFX.VFXAction").field("networked").bind(xpEarn).value = true;
                } catch (_2) {
                }
              }
              xpEarn.method("Execute", 1).invoke(hitPoint);
              playNetworkedRandomSfxByEnumId(fakeEarnSfxIds.xp, hitPoint);
              sendNotification("Fake XP Gun", false, 1);
            } catch (e) {
              sendNotification("Fake XP Gun: " + e, false);
              console.error("Fake XP Gun error:", e);
            }
          },
          isTogglable: true,
          toolTip: "fake xp gun"
        }),
        new ButtonInfo({
          buttonText: "Fake RP Gun",
          method: () => {
            if (!rightGrab)
              return;
            const gunData = renderGun();
            if (!rightTrigger || !gunData.ray || gunData.ray.handle.isNull())
              return;
            const globalState = globalThis;
            if (!globalState._rpGunDelay)
              globalState._rpGunDelay = 0;
            if (time < globalState._rpGunDelay)
              return;
            globalState._rpGunDelay = time + 0.12;
            try {
              const hitPoint = gunData.ray.method("get_point").invoke();
              const RPEarnClass = AssemblyCSharp.class("AnimalCompany.VFX.RPEarn");
              const rpEarn = RPEarnClass.alloc();
              try {
                rpEarn.method(".ctor", 0).invoke();
              } catch (_) {
                try {
                  rpEarn.method(".ctor").invoke();
                } catch (_2) {
                }
              }
              try {
                rpEarn.field("networked").value = true;
              } catch (_) {
                try {
                  AssemblyCSharp.class("AnimalCompany.VFX.VFXAction").field("networked").bind(rpEarn).value = true;
                } catch (_2) {
                }
              }
              rpEarn.method("Execute", 1).invoke(hitPoint);
              try {
                const sfxSheet = AssemblyCSharp.class("AnimalCompany.RandomSFXSheet").method("get_instance").invoke();
                const sfxObj = sfxSheet.method("Get").invoke(fakeEarnSfxIds.rp);
                if (sfxObj && !sfxObj.isNull()) {
                  try {
                    SFXManager.method("PlaySFXNetworked", 4).invoke(sfxObj, hitPoint, 1, 0);
                  } catch (_) {
                  }
                }
              } catch (_) {
              }
              sendNotification("Fake RP Gun", false, 1);
            } catch (e) {
              sendNotification("Fake RP Gun: " + e, false);
              console.error("Fake RP Gun error:", e);
            }
          },
          isTogglable: true,
          toolTip: "fake rp gun"
        }),
        new ButtonInfo({
          buttonText: "Fake nut gun (fewer)",
          method: () => {
            if (!rightGrab)
              return;
            const gunData = renderGun();
            if (!rightTrigger || !gunData.ray || gunData.ray.handle.isNull())
              return;
            const globalState = globalThis;
            if (!globalState._xpGunDelay)
              globalState._xpGunDelay = 0;
            if (time < globalState._xpGunDelay)
              return;
            globalState._xpGunDelay = time + 0.12;
            try {
              const hitPoint = gunData.ray.method("get_point").invoke();
              const fewnutEarnClass = AssemblyCSharp.class("AnimalCompany.VFX.NutEarnFew");
              const fewnutEarn = fewnutEarnClass.alloc();
              try {
                fewnutEarn.method(".ctor", 0).invoke();
              } catch (_) {
                try {
                  fewnutEarn.method(".ctor").invoke();
                } catch (_2) {
                }
              }
              try {
                fewnutEarn.field("networked").value = true;
              } catch (_) {
                try {
                  AssemblyCSharp.class("AnimalCompany.VFX.VFXAction").field("networked").bind(fewnutEarn).value = true;
                } catch (_2) {
                }
              }
              fewnutEarn.method("Execute", 1).invoke(hitPoint);
              playNetworkedRandomSfxByEnumId(fakeEarnSfxIds.nut, hitPoint);
              sendNotification("Fake nut Gun (fewer)", false, 1);
            } catch (e) {
              sendNotification("Fake nut Gun (fewer): " + e, false);
              console.error("Fake nut Gun (fewer) error:", e);
            }
          },
          isTogglable: true,
          toolTip: "fake nut gun (fewer)"
        }),
                new ButtonInfo({
          buttonText: "Fake fish Gun",
          method: () => {
            if (!rightGrab)
              return;
            const gunData = renderGun();
            if (!rightTrigger || !gunData.ray || gunData.ray.handle.isNull())
              return;
            const globalState = globalThis;
            if (!globalState._xpGunDelay)
              globalState._xpGunDelay = 0;
            if (time < globalState._xpGunDelay)
              return;
            globalState._xpGunDelay = time + 0.12;
            try {
              const hitPoint = gunData.ray.method("get_point").invoke();
              const fishEarnClass = AssemblyCSharp.class("AnimalCompany.VFX.FishEarn");
              const fishEarn = fishEarnClass.alloc();
              try {
                fishEarn.method(".ctor", 0).invoke();
              } catch (_) {
                try {
                  fishEarn.method(".ctor").invoke();
                } catch (_2) {
                }
              }
              try {
                fishEarn.field("networked").value = true;
              } catch (_) {
                try {
                  AssemblyCSharp.class("AnimalCompany.VFX.VFXAction").field("networked").bind(fishEarn).value = true;
                } catch (_2) {
                }
              }
              fishEarn.method("Execute", 1).invoke(hitPoint);
              playNetworkedRandomSfxByEnumId(fakeEarnSfxIds.fish, hitPoint);
              sendNotification("Fake fish Gun", false, 1);
            } catch (e) {
              sendNotification("Fake fish Gun: " + e, false);
              console.error("Fake fish Gun error:", e);
            }
          },
          isTogglable: true,
          toolTip: "fake fish gun"
        }),
        ],
        [
            new ButtonInfo({
                buttonText: "Exit Item Mods",
                method: () => {
                    currentCategory = 0;
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),

        new ButtonInfo({
			buttonText: "Spawn Copy Of Held",
			method: () => {
				try {
					const player = szLocalNP();
					if (!player) return;

					let grabbable: any = null;

					for (const hand of [1, 0]) {
						try {
							const interactor = player.method("GetHandInteractor", 1).invoke(hand);
							if (!interactor) continue;

							const itemAnchor = interactor.field("_itemAnchor").value;
							if (!itemAnchor) continue;

							const g = itemAnchor.method("get_grabbableObject").invoke();

							if (g && !g.handle.isNull()) {
								grabbable = g;
								break;
							}
						} catch (_) {}
					}

					if (!grabbable) {
						sendNotification("No item held!", false);
						return;
					}

					const gbo = grabbable
						.method("GetComponent", 1)
						.inflate(GBOClass)
						.invoke();

					if (!gbo || gbo.handle.isNull()) {
						sendNotification("Item has no GBO!", false);
						return;
					}

					const itemIDRaw = gbo.method("get_id").invoke() as string;
					const hue = gbo.method("get_colorHue").invoke() as number;
					const sat = gbo.method("get_colorSaturation").invoke() as number;
					const scale = gbo.method("get_scaleModifier").invoke() as number;

					const handTransform = safeField(getInstance(), "rightHandTransform");
					if (!handTransform || handTransform.isNull?.()) return;

					const pos = handTransform.method("get_position").invoke();
					const rot = handTransform.method("get_rotation").invoke();

					const spawned = spawnItemAsync(
						itemIDRaw,
						pos,
						rot
					);

				} catch (e) {
					sendNotification("Spawn Copy: " + e, false);
				}
			},
			isTogglable: false,
			toolTip: "Spawns a copy of your held item (either hand) with the same hue, saturation and scale."
		}),
        new ButtonInfo({
            buttonText: "No Gravity On Held Item",
            isTogglable: true,
            method: (() => {
                const modifiedGravityItems = new Map<string, any>();

                const disable = () => {
                    for (const [key, grabbable] of modifiedGravityItems.entries()) {
                        try {
                            if (grabbable && !grabbable.isNull()) {
                                grabbable.method("set_useGravity").invoke(true);
                            }
                        } catch (_) {}
                    }
                    modifiedGravityItems.clear();
                };

                const update = () => {
                    try {
                        const player = szLocalNP();
                        if (player && !player.isNull()) {
                            for (let i = 0; i < 2; i++) {
                                try {
                                    const interactor = player.method("GetHandInteractor", 1).invoke(i);
                                    if (interactor && !interactor.isNull()) {
                                        const itemAnchor = interactor.field("_itemAnchor").value;
                                        if (itemAnchor && !itemAnchor.isNull()) {
                                            const grabbable = itemAnchor.method("get_grabbableObject").invoke();
                                            if (grabbable && !grabbable.isNull()) {
                                                grabbable.method("set_useGravity").invoke(false);
                                                const key = normalizeSceneObjectHandle(grabbable) || String(grabbable.handle);
                                                if (!modifiedGravityItems.has(key)) {
                                                    modifiedGravityItems.set(key, grabbable);
                                                }
                                            }
                                        }
                                    }
                                } catch (_) {}
                            }
                        }
                    } catch (e) { console.error("No gravity item update error:", e); }
                };

                (update as any)._disable = disable;
                return update;
            })(),
            disableMethod: function() {
                const d = (buttons.flat().find(b => b.buttonText === "No Gravity On Held Item")?.method as any)?._disable;
                if (d) d();
            },
            toolTip: "Disables gravity on held items. Turning this off restores normal gravity."
        }),


        new ButtonInfo({
            buttonText: "Jelly Held Item",
            isTogglable: true,
            method: () => {
                try {
                    const player = szLocalNP();
                    if (!player) return;
                    const hand = player.method("GetHandInteractor", 1).invoke(0);
                    if (!hand) return;
                    const anchor = hand.field("_itemAnchor").value;
                    if (!anchor) return;
                    const held = anchor.method("get_grabbableObject").invoke();
                    if (!held) return;
                    if (rightGrab) jellyVal = Math.min(255, jellyVal + 5);
                    if (leftGrab) jellyVal = Math.max(0, jellyVal - 5);
                    const _byte = jellyVal & 0xff;
                    try { held.method("SetJellyStrengthData").invoke(_byte); } catch(_) {}
                    try { held.method("RPC_SetJellyStrengthData").invoke(_byte); } catch(_) {}
                    try { held.method("SetJellyStrength").invoke(_byte / 255.0); } catch(_) {}
                    try { held.method("set_jellyStrength").invoke(_byte); } catch(_) {}
                    try { held.field("_jellyStrength").value = _byte; } catch(_) {}
                    try { held.method("HandleJellyStrengthChanged").invoke(); } catch(_) {}
                    if (time > tagGunDelay) { currentNotification = "Jelly: " + _byte; notifactionResetTime = time + 1.5; tagGunDelay = time + 0.25; }
                } catch(e) { console.error("[Jelly Held Item]", e); }
            },
            toolTip: "Hold right grip to increase jelly, left grip to decrease."
        }),

        new ButtonInfo({
            buttonText: "Custom Scale Held Item",
            method: () => {
              try {
                const player = szLocalNP();
                if (!player) return;
                const interactor = player.method("GetHandInteractor", 1).invoke(0);
                if (!interactor) return;
                const itemAnchor = interactor.field("_itemAnchor").value;
                if (!itemAnchor) return;
                const grabbable = itemAnchor.method("get_grabbableObject").invoke();
                if (!grabbable) return;
            
                if (rightPrimary && scaleVal < 127) scaleVal++;
                if (rightGrab && scaleVal > -127) scaleVal--;
            
                grabbable.method("set_scaleModifier").invoke(scaleVal);
              } catch (e) { console.error(e); }
            },
            isTogglable: true,
            toolTip: "Hold A to increase, grip to decrease scale of held item."
          }),

        new ButtonInfo({
            buttonText: "Custom Hue Held Item",
            method: () => {
              try {
                const player = szLocalNP();
                if (!player) return;
                const interactor = player.method("GetHandInteractor", 1).invoke(0);
                if (!interactor) return;
                const itemAnchor = interactor.field("_itemAnchor").value;
                if (!itemAnchor) return;
                const grabbable = itemAnchor.method("get_grabbableObject").invoke();
                if (!grabbable) return;
            
                if (rightPrimary && hueVal < 127) hueVal++;
                if (rightGrab && hueVal > -127) hueVal--;
            
                grabbable.method("set_colorHue").invoke(hueVal);
              } catch (e) { console.error(e); }
            },
            isTogglable: true,
            toolTip: "Hold A to increase, grip to decrease hue of held item."
          }),

        new ButtonInfo({
            buttonText: "Custom Sat Held Item",
            method: () => {
              try {
                const player = szLocalNP();
                if (!player) return;
                const interactor = player.method("GetHandInteractor", 1).invoke(0);
                if (!interactor) return;
                const itemAnchor = interactor.field("_itemAnchor").value;
                if (!itemAnchor) return;
                const grabbable = itemAnchor.method("get_grabbableObject").invoke();
                if (!grabbable) return;
            
                if (rightPrimary && satVal < 127) satVal++;
                if (rightGrab && satVal > -127) satVal--;
            
                grabbable.method("set_colorSaturation").invoke(satVal);
              } catch (e) { console.error(e); }
            },
            isTogglable: true,
            toolTip: "Hold A to increase, grip to decrease sat of held item."
          }),

        new ButtonInfo({
            buttonText: "Bypass adding to containers held item",
            //enableMethod: () => {
            //  throwvelocityTest = true;
            //},
            //disableMethod: () => {
            //  throwvelocityTest = false;
            //},
            method: () => {
                try {
                const player = szLocalNP();
                if (!player) return;
                const interactor = player.method("GetHandInteractor", 1).invoke(0);
                if (!interactor) return;
                const itemAnchor = interactor.field("_itemAnchor").value;
                if (!itemAnchor) return;
                const grabbable = itemAnchor.method("get_grabbableObject").invoke();
                if (!grabbable) return;
                
                //if (rightPrimary && hueVal < 127) hueVal++;
                //if (rightGrab && hueVal > -127) hueVal--;
                
                const GIECInstance = grabbable.field("equippingConfig").value;
                GIECInstance.field("allowAddToQuiver").value = true;
                GIECInstance.field("allowAddToBag").value = true;
                sendNotification("success!")
              } catch (e) { console.error(e); }
            },
            isTogglable: false,
            toolTip: "Allows the item you are currently holding to be put in bags, quivers, your back, your hip, etc."
          }),

        new ButtonInfo({
            buttonText: "Allow grabbing anywhere in held item",
            isTogglable: true,
            method: (() => {
                const modifiedGrabItems = new Map<string, any>();

                const disable = () => {
                    for (const [key, grabbable] of modifiedGrabItems.entries()) {
                        try {
                            if (grabbable && !grabbable.isNull()) {
                                grabbable.field("_allowGrabAnywhere").value = false;
                            }
                        } catch (_) {}
                    }
                    modifiedGrabItems.clear();
                };

                const update = () => {
                    try {
                        const player = szLocalNP();
                        if (player && !player.isNull()) {
                            for (let i = 0; i < 2; i++) {
                                try {
                                    const interactor = player.method("GetHandInteractor", 1).invoke(i);
                                    if (interactor && !interactor.isNull()) {
                                        const itemAnchor = interactor.field("_itemAnchor").value;
                                        if (itemAnchor && !itemAnchor.isNull()) {
                                            const grabbable = itemAnchor.method("get_grabbableObject").invoke();
                                            if (grabbable && !grabbable.isNull()) {
                                                grabbable.field("_allowGrabAnywhere").value = true;
                                                const key = normalizeSceneObjectHandle(grabbable) || String(grabbable.handle);
                                                if (!modifiedGrabItems.has(key)) {
                                                    modifiedGrabItems.set(key, grabbable);
                                                }
                                            }
                                        }
                                    }
                                } catch (_) {}
                            }
                        }
                    } catch (e) { console.error("Grab anywhere item update error:", e); }
                };

                (update as any)._disable = disable;
                return update;
            })(),
            disableMethod: function() {
                const d = (buttons.flat().find(b => b.buttonText === "Allow grabbing anywhere in held item")?.method as any)?._disable;
                if (d) d();
            },
            toolTip: "Lets you grab on any point for the held item. Some items lock where you hold them (eg. Revolver, RPG) This mod removes the limitation! Disabling this restores normal grab points."
        }),


        new ButtonInfo({
            buttonText: "Rainbow all items",
            method: () => {
              try {
            
                //grabbable.method("set_colorSaturation").invoke(satVal);

                hueVal += 15;
                if (hueVal > 127) hueVal = -127;
                if(rightGrab){
                    const players = Object.method("FindObjectsOfType").inflate(GBOClass).invoke();
                    if (players) {
                        for (let i = 0; i < players.length; i++) {
                            const netPlayer = players.get(i);
                            //if (isMine(netPlayer)) continue;
                            //myNP = netPlayer; // cache it
                            netPlayer.method("set_colorHue").invoke(hueVal)
                            //break; // stop once we found it
                        }
                    }
                }
              } catch (e) { console.error(e); }
            },
            isTogglable: true,
            toolTip: "Hold A to increase, grip to decrease sat of held item."
          }),
            new ButtonInfo({
                buttonText: "Jelly Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger && ray) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                            if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                                if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                                    //tagGunDelay = time + 0.5;
                                    //LocalRig.method("set_enabled").invoke(false);
                                    //getTransform(LocalRig).method("set_position").invoke(getTransform(gunTarget).method("get_position").invoke());
                                    //serialize();
                                    //GameMode.method("ReportTag").invoke(gunTarget.method("get_Creator").invoke());
                                    //LocalRig.method("set_enabled").invoke(true);
                                    //sendAllOutgoing();
                                    gunTarget.method("RPC_SetJellyEffect").invoke(jellywowes, jellywowes);
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "jellifies whoever your hand desires."
            }),
            new ButtonInfo({ //             const prefabName = itemPrefabs[currentItemIndex];
                buttonText: "Poor Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger && ray) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                            if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                                if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                                    //tagGunDelay = time + 0.5;
                                    //LocalRig.method("set_enabled").invoke(false);
                                    //getTransform(LocalRig).method("set_position").invoke(getTransform(gunTarget).method("get_position").invoke());
                                    //serialize();
                                    //GameMode.method("ReportTag").invoke(gunTarget.method("get_Creator").invoke());
                                    //LocalRig.method("set_enabled").invoke(true);
                                    //sendAllOutgoing();
                                    gunTarget.method("RPC_AddPlayerMoney").invoke(-100);
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "makes whoever your hand desires POOR."
            }),
            new ButtonInfo({
                buttonText: "Rich Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger && ray) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                            if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                                if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                                    //tagGunDelay = time + 0.5;
                                    //LocalRig.method("set_enabled").invoke(false);
                                    //getTransform(LocalRig).method("set_position").invoke(getTransform(gunTarget).method("get_position").invoke());
                                    //serialize();
                                    //GameMode.method("ReportTag").invoke(gunTarget.method("get_Creator").invoke());
                                    //LocalRig.method("set_enabled").invoke(true);
                                    //sendAllOutgoing();
                                    gunTarget.method("RPC_AddPlayerMoney").invoke(9999999);
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "makes whoever your hand desires rich."
            }),
            new ButtonInfo({
                buttonText: "Kill Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;
                        if (rightTrigger && ray) {
							console.log("yes")
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                            if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                                if (!playerIsLocal(gunTarget)) {
                                    const hitCollider = ray.method("get_collider").invoke();
									if (!hitCollider || hitCollider.isNull()) return;
									const hitGO = hitCollider.method("get_gameObject").invoke();
									const gunTarget = hitGO.method("GetComponentInParent", 0).inflate(NetPlayer).invoke();
									if (!gunTarget || gunTarget.isNull()) { sendNotification("No player there", false); return; }
									if (playerIsLocal(gunTarget)) return;
									const pos = getTransform(gunTarget).method("get_position").invoke();
									const dmgNull = DamageSourceInfoClass.method("get_Null").invoke();
									gunTarget.method("RPC_PlayerHit", 5).invoke(9999, pos, zeroVector, dmgNull, false);
									sendNotification("Insta killed: " + getPlayerName(gunTarget), false);
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Kills whoever your hands desires"
            }),
		  new ButtonInfo({
                buttonText: "Kill All",
                isTogglable: false,
                method: () => {
                    try {
                        const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        if (!players) return;
                        const now = Time.method("get_time").invoke();
						for (let i = 0; i < players.length; i++) {
							const netPlayer = players.get(i);
							if (playerIsLocal(netPlayer)) continue;
							const pos = getTransform(netPlayer).method("get_position").invoke();
							const dmgNull = DamageSourceInfoClass.method("get_Null").invoke();
							netPlayer.method("RPC_PlayerHit", 5).invoke(9999, pos, zeroVector, dmgNull, false);
							sendNotification("Insta killed everyone",false);
						}
                    } catch(e) { console.error("RPG All:", e); }
                },
                toolTip: "Kills everyone."
            }),
          new ButtonInfo({
            buttonText: "Scale all items",
            method: () => {
              try {
            
                //grabbable.method("set_colorSaturation").invoke(satVal);

                scaleVal += 15;
                if (scaleVal > 127) scaleVal = -127;
                if(rightGrab){
                    const players = Object.method("FindObjectsOfType").inflate(GBOClass).invoke();
                    if (players) {
                        for (let i = 0; i < players.length; i++) {
                            const netPlayer = players.get(i);
                            //if (isMine(netPlayer)) continue;
                            //myNP = netPlayer; // cache it
                            netPlayer.method("set_scaleModifier").invoke(scaleVal)
                            //break; // stop once we found i
                        }
                    }
                }
              } catch (e) { console.error(e); }
            },
            isTogglable: true,
            toolTip: "Hold A to increase, grip to decrease sat of held item."
          }),

        new ButtonInfo({
            buttonText: "Set Hue For Spawn",
            method: () => {
                try {
                    if (rightPrimary && hueVal < 127) hueVal++;
                    if (rightGrab && hueVal > -127) hueVal--;
                    sendNotification("Spawn Hue: " + hueVal, false);
                } catch(e) { console.error(e); }
            },
            isTogglable: true,
            toolTip: "Hold A to increase, grip to decrease hue used when spawning items."
        }),
        new ButtonInfo({
            buttonText: "Set Sat For Spawn",
            method: () => {
                try {
                    if (rightPrimary && satVal < 127) satVal++;
                    if (rightGrab && satVal > -127) satVal--;
                    sendNotification("Spawn Sat: " + satVal, false);
                } catch(e) { console.error(e); }
            },
            isTogglable: true,
            toolTip: "Hold A to increase, grip to decrease saturation used when spawning items."
        }),
        new ButtonInfo({
            buttonText: "Set Scale For Spawn",
            method: () => {
                try {
                    if (rightPrimary && scaleVal < 127) scaleVal++;
                    if (rightGrab && scaleVal > -127) scaleVal--;
                    sendNotification("Spawn Scale: " + scaleVal, false);
                } catch(e) { console.error(e); }
            },
            isTogglable: true,
            toolTip: "Hold A to increase, grip to decrease scale used when spawning items."
        }),
new ButtonInfo({
    buttonText: "Nuke",
    isTogglable: true,
    method: (() => {
        let prevPrimary = false;
        return () => {
            try {
                // rising edge of right primary (A / X)
                if (!rightPrimary || prevPrimary) {
                    prevPrimary = rightPrimary;
                    return;
                }
                prevPrimary = true;

                const head = safeField(getInstance(), "headCollider");
                if (!head) return;

                const headTf = getTransform(head);
                if (!headTf) return;

                const handPos = headTf.method("get_position").invoke();

                // spawn positions
                const up10 = Vector3.method("op_Multiply", 2).invoke(
                    Vector3.field("upVector").value,
                    10.0
                );
                const right05 = Vector3.method("op_Multiply", 2).invoke(
                    Vector3.field("rightVector").value,
                    0.5
                );
                const arrowSpawnPos = Vector3.method("op_Addition", 2).invoke(
                    Vector3.method("op_Addition", 2).invoke(handPos, up10),
                    right05
                );

                const up5 = Vector3.method("op_Multiply", 2).invoke(
                    Vector3.field("upVector").value,
                    5.0
                );
                const rpgSpawnPos = Vector3.method("op_Addition", 2).invoke(handPos, up5);

                // spawn the two items
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_arrow_bomb", arrowSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);
                spawnItemAsync("item_rpg_ammo", rpgSpawnPos, identityQuaternion);


                sendNotification("Nuked!", false);
            } catch (e) {
                console.error("[Nuke]", e);
            } finally {
                prevPrimary = rightPrimary;
            }
        };
    })(),
    toolTip: "Press right primary (A) to spawn RPG ammo + bomb arrow above your head."
}),
          new ButtonInfo({
    buttonText: "Text Test",
    isTogglable: true, // now its a toggle
    method: () => { // runs when toggled ON
        if (handTextObj == null) {
            const handPos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const handRot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();

            // create tiny world-space canvas
            handTextObj = createObject(handPos, handRot, [0.05,0.05,0.05], 3, [0,0,0,0]);
            const canvas = addComponent(handTextObj, Canvas);
            canvas.method("set_renderMode").invoke(2); // world space
            const scaler = addComponent(handTextObj, CanvasScaler);
            scaler.method("set_dynamicPixelsPerUnit").invoke(1000.0);

            // parent to hand so it follows
            getTransform(handTextObj).method("SetParent", 2).invoke(safeField(getInstance(), "rightHandTransform"), true);

            const transform = getTransform(handTextObj);
            transform.method("SetParent", 2).invoke(safeField(getInstance(), "rightHandTransform"), true);
            transform.method("set_localRotation").invoke(Quaternion.method("Euler").invoke(90,0,0)); // tilt to face player
            transform.method("set_localPosition").invoke(zeroVector); // tilt to face player


            // render the text
            renderMenuText(handTextObj, "Floating Text", handRot, handPos, [200,50]);

            // destroy collider so it doesn't block
            const col = getComponent(handTextObj, Collider);
            if (col) Destroy(col);
        }
    },
    disableMethod: () => { // runs when toggled OFF
        if (handTextObj != null) {
            Object.method("Destroy", 1).invoke(handTextObj);
            handTextObj = null;
        }
    },
    toolTip: "Toggles floating hand text"
}),

        //new ButtonInfo({
        //    buttonText: "Loader Test",
        //    //enableMethod: () => {
        //    //  throwvelocityTest = true;
        //    //},
        //    //disableMethod: () => {
        //    //  throwvelocityTest = false;
        //    //},
        //    method: () => {
        //        try {
        //            
        //      } catch (e) { console.error(e); }
        //    },
        //    isTogglable: false,
        //    toolTip: "Lets you grab on any point for the held item. Some items lock where you hold them (eg. Revolver, RPG) This mod removes the limitation!"
        //}),
            //new ButtonInfo({
            //    buttonText: "Anti Moderator",
            //    isTogglable: true,
            //    method: () => {
            //        if (frameCount % 5 != 0) {
            //            const vrrigs = GorillaParent.field("vrrigs").value;
            //            const vrrigtotal = vrrigs.method("get_Count").invoke();
            //            let shouldLeave = false;
            //            for (let i = 0; i < vrrigtotal; i++) {
            //                const playerRig = vrrigs.method("get_Item").invoke(i);
            //                if (playerIsLocal(playerRig)) continue;
            //                const concat = String(playerRig.field("concatStringOfCosmeticsAllowed").value);
            //                if (concat.includes("LBAAD.")) { shouldLeave = true; break; }; // Admin
            //                if (concat.includes("LBAAK.")) { shouldLeave = true; break; }; // Stick
            //                if (concat.includes("LMAPY.")) { shouldLeave = true; break; }; // Forest Guide
            //            }
            //            if (shouldLeave == true) {
            //                let room = "";
            //                try {
            //                    room = String(PhotonNetwork.method("get_CurrentRoom").invoke().method("get_Name").invoke());
            //                } finally {
            //                    NetworkSystem.method("ReturnToSinglePlayer").invoke();
            //                }
            //                for (let i = 0; i < 10; i++) {
            //                    console.log("Moderator in code " + room);
            //                }
            //                sendNotification("Moderator in code " + room, true, 20);
            //            }
            //        }
            //    },
            //    toolTip: "When someone with the stick joins, you get disconnected.",
            //}),
        ],

    [ // Prefab Mods [11]
    new ButtonInfo({
        buttonText: "Exit Prefab Mods",
        method: () => {
            currentCategory = 0;
        },
        isTogglable: false,
        toolTip: "Returns you back to the main category."
    }),

new ButtonInfo({
    buttonText: "Next Prefab",
    method: () => {
        currentWorldPrefabIndex = (currentWorldPrefabIndex + 1) % prefabList.length;
        sendNotification("Prefab: " + prefabList[currentWorldPrefabIndex], false);
    },
    isTogglable: false,
    toolTip: "Cycles to the next prefab."
}),
new ButtonInfo({
    buttonText: "Prev Prefab",
    method: () => {
        currentWorldPrefabIndex = (currentWorldPrefabIndex - 1 + prefabList.length) % prefabList.length;
        sendNotification("Prefab: " + prefabList[currentWorldPrefabIndex], false);
    },
    isTogglable: false,
    toolTip: "Cycles to the previous mob."
}),

new ButtonInfo({
    buttonText: "Scale Prefab Up",
    isTogglable: false,
    method: () => {
        try {
            sizespawner += 10;
            if (sizespawner > 1000.0) sizespawner = 1000.0;

            const items = Object.method("FindObjectsOfType").inflate(NetworkObjectClass).invoke();
            if (!items) return;

            const playerPos = getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke();

            for (let i = 0; i < items.length; i++) {
                const item = items.get(i);
                if (!item || item.isNull()) continue;

                try {
                    const dist = Vector3.method("Distance").invoke(
                        playerPos,
                        getTransform(item).method("get_position").invoke()
                    );

                    if (dist < 1000.0) {
                        getTransform(item).method("set_localScale").invoke(
                            [sizespawner, sizespawner, sizespawner]
                        );
                    }
                } catch (_) {}
            }

            const gbos = Object.method("FindObjectsOfType").inflate(GBOClass).invoke();
            if (gbos) {
                for (let i = 0; i < gbos.length; i++) {
                    const gbo = gbos.get(i);
                    if (!gbo || gbo.isNull()) continue;

                    try {
                        const dist = Vector3.method("Distance").invoke(
                            playerPos,
                            getTransform(gbo).method("get_position").invoke()
                        );

                        if (dist < 1000.0) {
                            try {
                                gbo.method("set_scaleModifier").invoke(
                                    Math.floor(sizespawner * 12)
                                );
                            } catch (_) {
                                getTransform(gbo).method("set_localScale").invoke(
                                    [sizespawner, sizespawner, sizespawner]
                                );
                            }
                        }
                    } catch (_) {}
                }
            }

            sendNotification("Prefab scale: " + sizespawner.toFixed(2), false);
        } catch (e) { console.error("scale up error:", e); }
    },
    toolTip: "Increases the selected prefab scale."
}),

new ButtonInfo({
    buttonText: "Scale Prefab Down",
    isTogglable: false,
    method: () => {
        try {
            sizespawner -= 10;
            if (sizespawner <0) sizespawner = 0;

            const items = Object.method("FindObjectsOfType").inflate(NetworkObjectClass).invoke();
            if (!items) return;

            const playerPos = getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke();

            for (let i = 0; i < items.length; i++) {
                const item = items.get(i);
                if (!item || item.isNull()) continue;

                try {
                    const dist = Vector3.method("Distance").invoke(
                        playerPos,
                        getTransform(item).method("get_position").invoke()
                    );

                    if (dist < 1000.0) {
                        getTransform(item).method("set_localScale").invoke(
                            [sizespawner, sizespawner, sizespawner]
                        );
                    }
                } catch (_) {}
            }

            const gbos = Object.method("FindObjectsOfType").inflate(GBOClass).invoke();
            if (gbos) {
                for (let i = 0; i < gbos.length; i++) {
                    const gbo = gbos.get(i);
                    if (!gbo || gbo.isNull()) continue;

                    try {
                        const dist = Vector3.method("Distance").invoke(
                            playerPos,
                            getTransform(gbo).method("get_position").invoke()
                        );

                        if (dist < 1000.0) {
                            try {
                                gbo.method("set_scaleModifier").invoke(
                                    Math.floor(sizespawner * 12)
                                );
                            } catch (_) {
                                getTransform(gbo).method("set_localScale").invoke(
                                    [sizespawner, sizespawner, sizespawner]
                                );
                            }
                        }
                    } catch (_) {}
                }
            }

            sendNotification("Prefab scale: " + sizespawner.toFixed(2), false);
        } catch (e) { console.error("scale down error:", e); }
    },
    toolTip: "Lowers the default prefab scale."
}),

new ButtonInfo({
    buttonText: "Reset Prefab Scale",
    isTogglable: false,
    method: () => {
        try {
            sizespawner = 1.0;

            const playerPos = getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke();

            const items = Object.method("FindObjectsOfType").inflate(NetworkObjectClass).invoke();
            if (items) {
                for (let i = 0; i < items.length; i++) {
                    const item = items.get(i);
                    if (!item || item.isNull()) continue;
                    try {
                        const dist = Vector3.method("Distance").invoke(
                            playerPos,
                            getTransform(item).method("get_position").invoke()
                        );
                        if (dist < 1000.0) {
                            getTransform(item).method("set_localScale").invoke(
                                [1.0, 1.0, 1.0]
                            );
                        }
                    } catch (_) {}
                }
            }

            const gbos = Object.method("FindObjectsOfType").inflate(GBOClass).invoke();
            if (gbos) {
                for (let i = 0; i < gbos.length; i++) {
                    const gbo = gbos.get(i);
                    if (!gbo || gbo.isNull()) continue;
                    try {
                        const dist = Vector3.method("Distance").invoke(
                            playerPos,
                            getTransform(gbo).method("get_position").invoke()
                        );
                        if (dist < 1000.0) {
                            try {
                                gbo.method("set_scaleModifier").invoke(0);
                            } catch (_) {
                                getTransform(gbo).method("set_localScale").invoke(
                                    [1.0, 1.0, 1.0]
                                );
                            }
                        }
                    } catch (_) {}
                }
            }

            sendNotification("Prefab scale reset to 1.0", false);
        } catch (e) { console.error("scale reset error:", e); }
    },
    toolTip: "Resets the default prefab scale."
}),

new ButtonInfo({
    buttonText: "Prefab Spiral",
    isTogglable: true,
    method: (() => {
        let orbitAngle = 0;
        let spawnedPrefabs: any[] = [];
        let lastPrefabIndex = -1;
        const TOTAL_PREFABS = 50;
        const RADIUS = 5;
        const HEIGHT_STEP = 7;
        const ORBIT_SPEED = 60.0;
        const REVOLUTIONS = 2.0;

        return () => {
            try {
                // respawn if prefab changed or not spawned yet
                if (lastPrefabIndex !== currentWorldPrefabIndex || spawnedPrefabs.length === 0) {
                    // despawn old prefabs
                    for (const p of spawnedPrefabs) {
                        try {
                            if (p && !p.isNull()) {
                                const runner = szFusionRunner();
                                const no = p.method("GetComponent", 1)
                                    .inflate(NetworkObjectClass).invoke();
                                if (no && !no.isNull() && runner && !runner.isNull?.()) {
                                    runner.method("Despawn", 1).invoke(no);
                                }
                            }
                        } catch (_) {}
                    }
                    spawnedPrefabs = [];

                    // spawn new prefabs
                    const _hc_sp = safeField(getInstance(), "headCollider"); if (!_hc_sp || _hc_sp.isNull?.()) return; const spawnPos = getTransform(_hc_sp).method("get_position").invoke(); if (!spawnPos) return;
                    const prefabName = prefabList[currentWorldPrefabIndex];

                    for (let i = 0; i < TOTAL_PREFABS; i++) {
                        try {
                            let spawned = null;
                            try {
                                spawned = spawnNetworkPrefab(prefabName, spawnPos, identityQuaternion);
                            } catch (_) {
                                spawned = PrefabGen.method("SpawnItem", 4).invoke(
                                    Il2Cpp.string(prefabName),
                                    spawnPos,
                                    identityQuaternion,
                                    NULL
                                );
                            }
                            if (spawned && !spawned.isNull()) {
                                spawnedPrefabs.push(spawned);
                            }
                        } catch (_) {}
                    }

                    lastPrefabIndex = currentWorldPrefabIndex;
                    sendNotification("Spiral: " + prefabList[currentWorldPrefabIndex], false);
                }

                // update rotation angle
                orbitAngle += ORBIT_SPEED * deltaTime;
                if (orbitAngle > 360) orbitAngle -= 360;

                const _hc_cp = safeField(getInstance(), "headCollider"); if (!_hc_cp || _hc_cp.isNull?.()) return; const centerPos = getTransform(_hc_cp).method("get_position").invoke(); if (!centerPos) return;

                // offset the spiral so it starts at feet level
                const heightOffset = Vector3.method("op_Multiply").invoke(
                    Vector3.field("upVector").value,
                    -(TOTAL_PREFABS * HEIGHT_STEP) / 2
                );
                const basePos = Vector3.method("op_Addition").invoke(centerPos, heightOffset);

                for (let i = 0; i < spawnedPrefabs.length; i++) {
                    const prefab = spawnedPrefabs[i];
                    if (!prefab || prefab.isNull()) continue;

                    // each prefab gets its own angle offset based on position in spiral
                    const angleOffset = (i / TOTAL_PREFABS) * (360 * REVOLUTIONS);
                    const rad = (orbitAngle + angleOffset) * (Math.PI / 180);

                    const offsetX = Math.cos(rad) * RADIUS;
                    const offsetZ = Math.sin(rad) * RADIUS;
                    const offsetY = i * HEIGHT_STEP;

                    const xPart = Vector3.method("op_Multiply").invoke(
                        Vector3.field("rightVector").value, offsetX
                    );
                    const yPart = Vector3.method("op_Multiply").invoke(
                        Vector3.field("upVector").value, offsetY
                    );
                    const zPart = Vector3.method("op_Multiply").invoke(
                        Vector3.field("forwardVector").value, offsetZ
                    );

                    const offset = Vector3.method("op_Addition").invoke(
                        Vector3.method("op_Addition").invoke(xPart, yPart),
                        zPart
                    );

                    const targetPos = Vector3.method("op_Addition").invoke(basePos, offset);

                    // try RPC_Teleport on GBO first, fallback to transform
                    try {
                        const gbo = prefab.method("GetComponent", 1).inflate(GBOClass).invoke();
                        if (gbo && !gbo.isNull()) {
                            gbo.method("RPC_Teleport", 2).invoke(
                                targetPos,
                                identityQuaternion,
                                zeroVector,
                                zeroVector,
                                false,
                                false
                            );
                        } else {
                            getTransform(prefab).method("set_position").invoke(targetPos);
                        }
                    } catch (_) {
                        try {
                            getTransform(prefab).method("set_position").invoke(targetPos);
                        } catch (_) {}
                    }
                }
            } catch (e) { console.error("prefab spiral orbit error:", e); }
        };
    })(),
    disableMethod: (() => {
        return () => {
        };
    })(),
    toolTip: "Spawns your selected prefab in a spiral."
}),

new ButtonInfo({
    buttonText: "Prefab Cross",
    isTogglable: false,
    method: () => {
        try {
            const centerPos = getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke();
            const prefabName = prefabList[currentWorldPrefabIndex];
            const armLength = 5;   // how many prefabs per arm
            const spacing = 0.6;   // distance between each prefab

            const directions = [
                Vector3.field("forwardVector").value,
                Vector3.method("op_Multiply").invoke(Vector3.field("forwardVector").value, -1),
                Vector3.field("rightVector").value,
                Vector3.method("op_Multiply").invoke(Vector3.field("rightVector").value, -1),
            ];

            // center piece
            try {
                spawnNetworkPrefab(prefabName, centerPos, identityQuaternion);
            } catch (_) {
                try {
                    PrefabGen.method("SpawnItem", 4).invoke(
                        Il2Cpp.string(prefabName),
                        centerPos,
                        identityQuaternion,
                        NULL
                    );
                } catch (_) {}
            }

            for (const dir of directions) {
                for (let i = 1; i <= armLength; i++) {
                    const offset = Vector3.method("op_Multiply").invoke(dir, i * spacing);
                    const spawnPos = Vector3.method("op_Addition").invoke(centerPos, offset);

                    try {
                        spawnNetworkPrefab(prefabName, spawnPos, identityQuaternion);
                    } catch (_) {
                        try {
                            PrefabGen.method("SpawnItem", 4).invoke(
                                Il2Cpp.string(prefabName),
                                spawnPos,
                                identityQuaternion,
                                NULL
                            );
                        } catch (_) {}
                    }
                }
            }

            sendNotification("Spawned cross of: " + prefabName, false);
        } catch (e) { console.error("prefab cross error:", e); }
    },
    toolTip: "Spawns a horizontal cross of your selected prefab."
}),

new ButtonInfo({
    buttonText: "Prefab DNA",
    isTogglable: false,
    method: () => {
        try {
            const centerPos = getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke();
            const prefabName = prefabList[currentWorldPrefabIndex];
            const stepsPerRevolution = 12;
            const totalSteps = 36;
            const radius = 4;
            const heightStep = 0.25;
            const rungEvery = 3;

            for (let i = 0; i < totalSteps; i++) {
                const angle = (i / stepsPerRevolution) * (Math.PI * 2);
                const height = i * heightStep;

                const x1 = Math.cos(angle) * radius;
                const z1 = Math.sin(angle) * radius;

                const x2 = Math.cos(angle + Math.PI) * radius;
                const z2 = Math.sin(angle + Math.PI) * radius;

                const yPart = Vector3.method("op_Multiply").invoke(
                    Vector3.field("upVector").value, height
                );

                const xPart1 = Vector3.method("op_Multiply").invoke(
                    Vector3.field("rightVector").value, x1
                );
                const zPart1 = Vector3.method("op_Multiply").invoke(
                    Vector3.field("forwardVector").value, z1
                );
                const offset1 = Vector3.method("op_Addition").invoke(
                    Vector3.method("op_Addition").invoke(xPart1, yPart),
                    zPart1
                );
                const spawnPos1 = Vector3.method("op_Addition").invoke(centerPos, offset1);

                try {
                    spawnNetworkPrefab(prefabName, spawnPos1, identityQuaternion);
                } catch (_) {
                    try {
                        PrefabGen.method("SpawnItem", 4).invoke(
                            Il2Cpp.string(prefabName),
                            spawnPos1,
                            identityQuaternion,
                            NULL
                        );
                    } catch (_) {}
                }

                // spawn strand 2
                const xPart2 = Vector3.method("op_Multiply").invoke(
                    Vector3.field("rightVector").value, x2
                );
                const zPart2 = Vector3.method("op_Multiply").invoke(
                    Vector3.field("forwardVector").value, z2
                );
                const offset2 = Vector3.method("op_Addition").invoke(
                    Vector3.method("op_Addition").invoke(xPart2, yPart),
                    zPart2
                );
                const spawnPos2 = Vector3.method("op_Addition").invoke(centerPos, offset2);

                try {
                    spawnNetworkPrefab(prefabName, spawnPos2, identityQuaternion);
                } catch (_) {
                    try {
                        PrefabGen.method("SpawnItem", 4).invoke(
                            Il2Cpp.string(prefabName),
                            spawnPos2,
                            identityQuaternion,
                            NULL
                        );
                    } catch (_) {}
                }

                if (i % rungEvery === 0) {
                    const rungSteps = 3;

                    for (let r = 1; r < rungSteps; r++) {
                        const t = r / rungSteps;

                        // lerp between strand 1 and strand 2 positions
                        const rx = x1 + (x2 - x1) * t;
                        const rz = z1 + (z2 - z1) * t;

                        const rxPart = Vector3.method("op_Multiply").invoke(
                            Vector3.field("rightVector").value, rx
                        );
                        const rzPart = Vector3.method("op_Multiply").invoke(
                            Vector3.field("forwardVector").value, rz
                        );
                        const rungOffset = Vector3.method("op_Addition").invoke(
                            Vector3.method("op_Addition").invoke(rxPart, yPart),
                            rzPart
                        );
                        const rungPos = Vector3.method("op_Addition").invoke(centerPos, rungOffset);

                        try {
                            spawnNetworkPrefab(prefabName, rungPos, identityQuaternion);
                        } catch (_) {
                            try {
                                PrefabGen.method("SpawnItem", 4).invoke(
                                    Il2Cpp.string(prefabName),
                                    rungPos,
                                    identityQuaternion,
                                    NULL
                                );
                            } catch (_) {}
                        }
                    }
                }
            }

            sendNotification("Spawned DNA of: " + prefabName, false);
        } catch (e) { console.error("prefab DNA error:", e); }
    },
    toolTip: "Spawns the selected prefab you have in a DNA kinda shape around you."
}),
new ButtonInfo({
    buttonText: "Prefab Sphere",
    isTogglable: false,
    method: () => {
        try {
            const centerPos = getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke();
            const prefabName = prefabList[currentWorldPrefabIndex];
            const rings = 6;
            const countPerRing = 8;
            const radius = 2.0;

            for (let r = 0; r < rings; r++) {
                const phi = (Math.PI / (rings - 1)) * r;

                for (let i = 0; i < countPerRing; i++) {
                    const theta = ((2 * Math.PI) / countPerRing) * i;

                    // spherical to cartesian
                    const offsetX = radius * Math.sin(phi) * Math.cos(theta);
                    const offsetY = radius * Math.cos(phi);
                    const offsetZ = radius * Math.sin(phi) * Math.sin(theta);

                    const rightVec = Vector3.field("rightVector").value;
                    const upVec = Vector3.field("upVector").value;
                    const fwdVec = Vector3.field("forwardVector").value;

                    const xPart = Vector3.method("op_Multiply").invoke(rightVec, offsetX);
                    const yPart = Vector3.method("op_Multiply").invoke(upVec, offsetY);
                    const zPart = Vector3.method("op_Multiply").invoke(fwdVec, offsetZ);

                    const offset = Vector3.method("op_Addition").invoke(
                        Vector3.method("op_Addition").invoke(xPart, yPart),
                        zPart
                    );

                    const spawnPos = Vector3.method("op_Addition").invoke(centerPos, offset);

                    try {
                        spawnNetworkPrefab(prefabName, spawnPos, identityQuaternion);
                    } catch (_) {
                        try {
                            PrefabGen.method("SpawnItem", 4).invoke(
                                Il2Cpp.string(prefabName),
                                spawnPos,
                                identityQuaternion,
                                NULL
                            );
                        } catch (_) {}
                    }
                }
            }

            sendNotification("Spawned sphere of: " + prefabName, false);
        } catch (e) { console.error("prefab sphere error:", e); }
    },
    toolTip: "Spawns a sphere of your selected prefab around you."
}),
new ButtonInfo({
    buttonText: "+ Orbit",
    isTogglable: false,
    method: () => {
        prefabOrbitCount++;
        sendNotification(`Orbit count: ${prefabOrbitCount}`);
    },
    toolTip: "Increment prefab orbit count"
}),
new ButtonInfo({
    buttonText: "- Orbit",
    isTogglable: false,
    method: () => {
        if (prefabOrbitCount > 1) prefabOrbitCount--;
        sendNotification(`Orbit count: ${prefabOrbitCount}`);
    },
    toolTip: "Decrement prefab orbit count"
}),
new ButtonInfo({
    buttonText: "Prefab Orbit",
    isTogglable: true,
    method: (() => {
        let orbitObjects: any[] = [];
        let orbitAngle = 0;
        let orbitInitialized = false;
        const ORBIT_RADIUS = 6.3;
        const ORBIT_SPEED = 90.0;

        const disable = () => {
            for (const obj of orbitObjects) {
                if (!obj || obj.isNull?.()) continue;
                try {
                    const runner = obj.method("get_Runner").invoke();
                    if (runner && !runner.isNull()) {
                        runner.method("Despawn").invoke(obj);
                        continue;
                    }
                } catch(_) {}
                try {
                    const go = obj.method("get_gameObject").invoke();
                    if (go && !go.isNull()) Destroy(go);
                } catch(_) {}
            }
            orbitObjects = [];
            orbitInitialized = false;
        };


        const update = () => {
            try {
                if (!orbitInitialized) {
                    orbitObjects = [];
                    for (let i = 0; i < prefabOrbitCount; i++) {
                        const spawned = spawnNetworkPrefab(
                            prefabList[currentWorldPrefabIndex],
                            safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke(),
                            identityQuaternion
                        );
                        if (spawned) orbitObjects.push(spawned);
                    }
                    orbitInitialized = true;
                }

                orbitAngle += ORBIT_SPEED * deltaTime;
                if (orbitAngle > 360) orbitAngle -= 360;

                const _hc_cp = safeField(getInstance(), "headCollider"); if (!_hc_cp || _hc_cp.isNull?.()) return; const centerPos = getTransform(_hc_cp).method("get_position").invoke(); if (!centerPos) return;

                for (let i = 0; i < orbitObjects.length; i++) {
                    const obj = orbitObjects[i];
                    if (!obj || obj.isNull()) continue;

                    const angleOffset = (360 / prefabOrbitCount) * i;
                    const rad = (orbitAngle + angleOffset) * (Math.PI / 180);

                    const offsetX = Math.cos(rad) * ORBIT_RADIUS;
                    const offsetZ = Math.sin(rad) * ORBIT_RADIUS;

                    const offsetVec = Vector3.method("op_Addition").invoke(
                        Vector3.method("op_Multiply").invoke(Vector3.field("rightVector").value, offsetX),
                        Vector3.method("op_Multiply").invoke(Vector3.field("forwardVector").value, offsetZ)
                    );

                    const targetPos = Vector3.method("op_Addition").invoke(centerPos, offsetVec);
                    getTransform(obj).method("set_position").invoke(targetPos);
                }
            } catch (e) { console.error("orbit error:", e); }
        };

        (update as any)._disable = disable;
        return update;
    })(),
    disableMethod: function() {
        // call the shared disable via the attached reference
        const d = (buttons.flat().find(b => b.buttonText === "Prefab Orbit")?.method as any)?._disable;
        if (d) d();
    },
    toolTip: "Orbits the selected prefab around you, with a number for how many."
}),
new ButtonInfo({
    buttonText: "Selling Machine Follow",
    isTogglable: true,
    method: (() => {
        let spawnedMachine: any = null;

        const disable = () => {
            if (spawnedMachine && !spawnedMachine.isNull?.()) {
                try {
                    const runner = spawnedMachine.method("get_Runner").invoke();
                    if (runner && !runner.isNull()) {
                        runner.method("Despawn").invoke(spawnedMachine);
                    } else {
                        const go = spawnedMachine.method("get_gameObject").invoke();
                        if (go && !go.isNull()) Destroy(go);
                    }
                } catch(_) {
                    try {
                        const go = spawnedMachine.method("get_gameObject").invoke();
                        if (go && !go.isNull()) Destroy(go);
                    } catch(_) {}
                }
            }
            spawnedMachine = null;
        };

        const update = () => {
            try {
                const _hc_cp = safeField(getInstance(), "headCollider");
                if (!_hc_cp || _hc_cp.isNull?.()) return;
                const centerPos = getTransform(_hc_cp).method("get_position").invoke();
                const centerRot = getTransform(_hc_cp).method("get_rotation").invoke();
                if (!centerPos) return;

                if (!spawnedMachine || spawnedMachine.isNull?.()) {
                    spawnedMachine = spawnNetworkPrefab(
                        "ItemSellingMachineController",
                        centerPos,
                        centerRot
                    );
                    sendNotification("Selling Machine spawned to follow you", false);
                } else {
                    getTransform(spawnedMachine).method("set_position").invoke(centerPos);
                    getTransform(spawnedMachine).method("set_rotation").invoke(centerRot);
                }
            } catch (e) { console.error("selling machine follow error:", e); }
        };

        (update as any)._disable = disable;
        return update;
    })(),
    disableMethod: function() {
        const d = (buttons.flat().find(b => b.buttonText === "Selling Machine Follow")?.method as any)?._disable;
        if (d) d();
    },
    toolTip: "Spawns a selling machine that follows you/moves with you."
}),
new ButtonInfo({
    buttonText: "Prefab thing spawn",
    isTogglable: true,
    method: () => {
        try {
            if (!rightGrab) return;
            if (!rightTrigger) return;

            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            const prefabName = prefabList[currentWorldPrefabIndex];

            try {
                spawnNetworkPrefab(prefabName, pos, rot);
            } catch (_) {
                try {
                    PrefabGen.method("SpawnItem", 4).invoke(
                        Il2Cpp.string(prefabName),
                        pos,
                        rot,
                        NULL
                    );
                } catch (_) {}
            }
        } catch (e) { console.error("prefab spawn hand error:", e); }
    },
    toolTip: "Prefab lol."
}),
new ButtonInfo({
    buttonText: "Prefab Gun",
    isTogglable: true,
    method: () => {
        try {
            if (!rightGrab) return;

            const gunData = renderGun();
            const gunPointer = gunData.gunPointer;
            if (!gunPointer) return;

            if (rightTrigger && time > tagGunDelay) {
                tagGunDelay = time + 0.3;

                const pos = getTransform(gunPointer).method("get_position").invoke();
                const rot = identityQuaternion;
                const prefabName = prefabList[currentWorldPrefabIndex];

                try {
                    spawnNetworkPrefab(prefabName, pos, rot);
                } catch (_) {
                    try {
                        PrefabGen.method("SpawnItem", 4).invoke(
                            Il2Cpp.string(prefabName),
                            pos,
                            rot,
                            NULL
                        );
                    } catch (_) {}
                }

                sendNotification("Spawned: " + prefabName, false);
            }
        } catch (e) { console.error("prefab gun error:", e); }
    },
    toolTip: "Spawns the selected prefab wherever your hand desires."
}),
new ButtonInfo({
    buttonText: "Explosion Gun",
    isTogglable: true,
    method: () => {
        try {
            if (!rightGrab) return;

            const gunData = renderGun();
            const gunPointer = gunData.gunPointer;
            if (!gunPointer) return;

            if (rightTrigger) {

                const pos = getTransform(gunPointer).method("get_position").invoke();
                const rot = identityQuaternion;
                const prefabName = "ExplosiveEgg";

                try {
                    spawnNetworkPrefab(prefabName, pos, rot);
                } catch (_) {
                    try {
                        PrefabGen.method("SpawnItem", 4).invoke(
                            Il2Cpp.string(prefabName),
                            pos,
                            rot,
                            NULL
                        );
                    } catch (_) {}
                }

                sendNotification("Spawned: " + prefabName, false);
            }
        } catch (e) { console.error("explosion gun error:", e); }
    },
    toolTip: "Spawns an ExplosiveEgg wherever your hand desires."
}),
new ButtonInfo({
    buttonText: "Vehicle Gun",
    isTogglable: true,
    method: () => {
        try {
            if (!rightGrab) return;

            const gunData = renderGun();
            const gunPointer = gunData.gunPointer;
            if (!gunPointer) return;

            if (rightTrigger) {

                const pos = getTransform(gunPointer).method("get_position").invoke();
                const rot = identityQuaternion;
                const prefabName = "Vehicle_Buggy";

                try {
                    spawnNetworkPrefab(prefabName, pos, rot);
                } catch (_) {
                    try {
                        PrefabGen.method("SpawnItem", 4).invoke(
                            Il2Cpp.string(prefabName),
                            pos,
                            rot,
                            NULL
                        );
                    } catch (_) {}
                }

                sendNotification("Spawned: " + prefabName, false);
            }
        } catch (e) { console.error("vehicle gun error:", e); }
    },
    toolTip: "Spawns a car wherever your hand desires."
}),
new ButtonInfo({
    buttonText: "Grab Prefab",
    isTogglable: true,
    method: (() => {
        let grabbedObj: any = null;
        let grabHand: string = "rightHandTransform";
        let didRelease = false;
        const GRAB_RANGE = 15.0;
        return () => {
            try {
                // need both trigger + grip on at least one hand
                const rHeld = rightGrab && rightTrigger;
                const lHeld = leftGrab && leftTrigger;
                if (!rHeld && !lHeld) {
                    grabbedObj = null;
                    didRelease = false;
                    return;
                }
                if (!grabbedObj || grabbedObj.isNull?.()) {
                    grabbedObj = null;
                    didRelease = false;
                    const rht = safeField(getInstance(), "rightHandTransform");
                    const lht = safeField(getInstance(), "leftHandTransform");
                    if (!rht || !lht) return;
                    const rPos = rht.method("get_position").invoke();
                    const lPos = lht.method("get_position").invoke();

                    let bestDist = GRAB_RANGE;

                    // search GrabbableObjects (includes GrabbableItem like frog camera)
                    try {
                        const gbos = Object.method("FindObjectsOfType").inflate(GBOClass).invoke();
                        if (gbos) {
                            for (let i = 0; i < gbos.length; i++) {
                                const gbo = gbos.get(i);
                                if (!gbo || gbo.isNull()) continue;
                                try {
                                    const gboPos = getTransform(gbo).method("get_position").invoke();
                                    const dRight = rHeld ? (Vector3.method("Distance").invoke(rPos, gboPos) as number) : 999;
                                    const dLeft  = lHeld ? (Vector3.method("Distance").invoke(lPos, gboPos) as number) : 999;
                                    const d = Math.min(dRight, dLeft);
                                    if (d < bestDist) {
                                        bestDist = d;
                                        grabbedObj = gbo;
                                        grabHand = dRight < dLeft ? "rightHandTransform" : "leftHandTransform";
                                    }
                                } catch (_) {}
                            }
                        }
                    } catch (_) {}

                    // also search NetworkObjects as fallback
                    try {
                        const netObjs = Object.method("FindObjectsOfType").inflate(NetworkObjectClass).invoke();
                        if (netObjs) {
                            for (let i = 0; i < netObjs.length; i++) {
                                const no = netObjs.get(i);
                                if (!no || no.isNull()) continue;
                                try {
                                    const noPos = getTransform(no).method("get_position").invoke();
                                    const dRight = rHeld ? (Vector3.method("Distance").invoke(rPos, noPos) as number) : 999;
                                    const dLeft  = lHeld ? (Vector3.method("Distance").invoke(lPos, noPos) as number) : 999;
                                    const d = Math.min(dRight, dLeft);
                                    if (d < bestDist) {
                                        bestDist = d;
                                        grabbedObj = no;
                                        grabHand = dRight < dLeft ? "rightHandTransform" : "leftHandTransform";
                                    }
                                } catch (_) {}
                            }
                        }
                    } catch (_) {}

                    if (!grabbedObj) return;
                    sendNotification("Grabbed prefab!", false);
                }

                const ht = safeField(getInstance(), grabHand);
                if (!ht || ht.isNull?.()) return;
                const handPos = ht.method("get_position").invoke();
                const handRot = ht.method("get_rotation").invoke();

                // force-release from other player's hand EVERY frame
                // (their client keeps re-attaching it, so we must keep fighting)
                try {
                    grabbedObj.method("RPC_Release").invoke(
                        handPos,
                        handRot,
                        zeroVector,
                        zeroVector,
                        false,
                        false
                    );
                } catch (_) {}
                try {
                    grabbedObj.method("ForceRelease").invoke();
                } catch (_) {}

                // teleport to hand
                let moved = false;
                if (!moved) {
                    try {
                        grabbedObj.method("RPC_Teleport", 2).invoke(
                            handPos,
                            identityQuaternion,
                            zeroVector,
                            zeroVector,
                            false,
                            false
                        );
                        moved = true;
                    } catch (_) {}
                }
                if (!moved) {
                    try {
                        getTransform(grabbedObj).method("set_position").invoke(handPos);
                        moved = true;
                    } catch (_) {}
                }
            } catch(e) { console.error("Grab Prefab:", e); }
        };
    })(),
    disableMethod: () => {},
    toolTip: "Hold trigger + grip to grab the nearest prefab/item (even from other players) and carry it."
}),

],

[ // beta mods
            new ButtonInfo({
                buttonText: "Exit Beta Mods",
                method: () => { currentCategory = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
new ButtonInfo({
    buttonText: "Hollow Purple",
    method: () => {
        try {
            const sourceTransform = getGunHandTransform() || getTransform(safeField(getInstance(), "headCollider"));
            if (!sourceTransform || sourceTransform.isNull?.()) {
                sendNotification("No hand/head transform found", false);
                return;
            }
            spawnHollowPurpleMergeAtTransform(sourceTransform);
            sendNotification("Hollow Purple triggered", false);
        } catch (e) {
            sendNotification("Hollow Purple failed: " + e, false);
            console.error("Hollow Purple:", e);
        }
    },
    isTogglable: false,
    toolTip: "Spawns red and blue metal balls that merge into a purple metal ball."
}),
new ButtonInfo({
    buttonText: "Dump UserState currency",
    method: () => {
        try {
            const AppClass = AssemblyCSharp.class("AnimalCompany.App");
            const appState = AppClass.method("get_state").invoke();
            const user = appState.method("get_user").invoke();
            if (!user || user.isNull?.()) {
                sendNotification("user null", false);
                return;
            }

            const lines: string[] = [];
            try {
                const methods = user.class.methods;
                for (let i = 0; i < methods.length; i++) {
                    const n = String(methods[i].name || "");
                    if (/money|coin|research|rp|nut|cc|wallet|currency|balance/i.test(n)) {
                        lines.push("M:" + n);
                    }
                }
            } catch (_) {}
            try {
                const fields = user.class.fields;
                for (let i = 0; i < fields.length; i++) {
                    const n = String(fields[i].name || "");
                    if (/money|coin|research|rp|nut|cc|wallet|currency|balance/i.test(n)) {
                        lines.push("F:" + n);
                    }
                }
            } catch (_) {}

            try {
                const inv = user.method("get_inventory").invoke();
                if (inv && !inv.isNull?.()) {
                    const methods = inv.class.methods;
                    for (let i = 0; i < methods.length; i++) {
                        const n = String(methods[i].name || "");
                        if (/money|coin|research|rp|nut|cc|wallet|currency|balance/i.test(n)) {
                            lines.push("InvM:" + n);
                        }
                    }
                    const fields = inv.class.fields;
                    for (let i = 0; i < fields.length; i++) {
                        const n = String(fields[i].name || "");
                        if (/money|coin|research|rp|nut|cc|wallet|currency|balance/i.test(n)) {
                            lines.push("InvF:" + n);
                        }
                    }
                }
            } catch (_) {}

            console.log("[CurrencyDump]\n" + lines.join("\n"));
            sendNotification("Dumped " + lines.length + " names — check console", false);
        } catch (e) {
            sendNotification("Dump failed: " + e, false);
            console.error(e);
        }
    },
    isTogglable: false,
    toolTip: "Logs UserState/inventory methods/fields related to currency."
}),
new ButtonInfo({
    buttonText: "Dump Wallet",
    method: () => {
        try {
            const AppClass = AssemblyCSharp.class("AnimalCompany.App");
            const appState = AppClass.method("get_state").invoke();
            const user = appState.method("get_user").invoke();
            const wallet = user.method("get_wallet").invoke();
            if (!wallet || wallet.isNull?.()) {
                sendNotification("wallet null", false);
                return;
            }

            const lines: string[] = [];
            lines.push("walletType=" + String(wallet.class?.name ?? "?"));

            try {
                const methods = wallet.class.methods;
                for (let i = 0; i < methods.length; i++) {
                    const n = String(methods[i].name || "");
                    lines.push("M:" + n);
                }
            } catch (_) {}

            try {
                const fields = wallet.class.fields;
                for (let i = 0; i < fields.length; i++) {
                    const n = String(fields[i].name || "");
                    lines.push("F:" + n);
                }
            } catch (_) {}

            console.log("[WalletDump]\n" + lines.join("\n"));
            sendNotification("Wallet dumped (" + lines.length + ") — check console", false);
        } catch (e) {
            sendNotification("Wallet dump failed: " + e, false);
            console.error(e);
        }
    },
    isTogglable: false,
    toolTip: "Dumps UserState.wallet methods and fields."
}),
            new ButtonInfo({
                buttonText: "Give Money 100M",
                method: () => {
                    try {
                        const player = szLocalNP();
                        if (!player) return;
                        player.method("RPC_AddPlayerMoney").invoke(100000000);
                        sendNotification("Gave 100M Nuts (RPC)", false);
                    } catch (e) {
                        sendNotification("Give Money failed: " + e, false);
                        console.error("give money failed:", e);
                    }
                },
                isTogglable: false,
                toolTip: "Adds 100,000,000 Nuts via RPC_AddPlayerMoney (real soft currency)."
            }),
            new ButtonInfo({
                buttonText: "Set CC 10M",
                method: () => {
                    const ok = setWalletCurrency("get_hardCurrency", 10000000);
                    const now = readWalletCurrency("get_hardCurrency");
                    sendNotification(ok ? ("hardCurrency (CC) = " + now) : "CC set failed", false);
                },
                isTogglable: false,
                toolTip: "Client hardCurrency to 10M (server may overwrite)."
            }),
            new ButtonInfo({
                buttonText: "Set Nuts 10M",
                method: () => {
                    const ok = setWalletCurrency("get_softCurrency", 10000000);
                    const now = readWalletCurrency("get_softCurrency");
                    sendNotification(ok ? ("softCurrency (Nuts) = " + now) : "Nuts set failed", false);
                },
                isTogglable: false,
                toolTip: "Client softCurrency to 10M (prefer Give Money RPC for real Nuts)."
            }),
            new ButtonInfo({
                buttonText: "Set RP 4",
                method: () => {
                    const ok = setWalletCurrency("get_researchPoints", 4);
                    const now = readWalletCurrency("get_researchPoints");
                    sendNotification(ok ? ("researchPoints = " + now) : "RP set failed", false);
                },
                isTogglable: false,
                toolTip: "Client researchPoints to 4 (server may overwrite)."
            }),
            new ButtonInfo({
                buttonText: "Read Wallet",
                method: () => {
                    const soft = readWalletCurrency("get_softCurrency");
                    const hard = readWalletCurrency("get_hardCurrency");
                    const rp = readWalletCurrency("get_researchPoints");
                    const fish = readWalletCurrency("get_fishCurrency");
                    const msg = "Nuts=" + soft + " CC=" + hard + " RP=" + rp + " Fish=" + fish;
                    console.log("[Wallet] " + msg);
                    sendNotification(msg, false);
                },
                isTogglable: false,
                toolTip: "Reads current wallet balances."
            }),
            new ButtonInfo({
                buttonText: "Dump Wallet",
                method: () => {
                    try {
                        const wallet = getUserWallet();
                        if (!wallet || wallet.isNull?.()) {
                            sendNotification("wallet null", false);
                            return;
                        }
                        const lines: string[] = [];
                        lines.push("walletType=" + String(wallet.class?.name ?? "?"));
                        try {
                            const methods = wallet.class.methods;
                            for (let i = 0; i < methods.length; i++) {
                                lines.push("M:" + methods[i].name);
                            }
                        } catch (_) {}
                        try {
                            const fields = wallet.class.fields;
                            for (let i = 0; i < fields.length; i++) {
                                lines.push("F:" + fields[i].name);
                            }
                        } catch (_) {}
                        console.log("[WalletDump]\n" + lines.join("\n"));
                        sendNotification("Wallet dumped (" + lines.length + ")", false);
                    } catch (e) {
                        sendNotification("Wallet dump failed: " + e, false);
                        console.error(e);
                    }
                },
                isTogglable: false,
                toolTip: "Dumps wallet methods and fields to console."
            }),
            new ButtonInfo({
                buttonText: "Dump Money RPCs",
                method: () => {
                    try {
                        const lines: string[] = [];
                        const NP = AssemblyCSharp.class("AnimalCompany.NetPlayer");
                        for (let i = 0; i < NP.methods.length; i++) {
                            const n = String(NP.methods[i].name || "");
                            if (/money|coin|currency|wallet|research|rp|nut|earn|reward|hard|soft|fish/i.test(n)) {
                                lines.push("NP:" + n);
                            }
                        }
                        try {
                            const api = AssemblyCSharp.class("AnimalCompany.API.AnimalCompanyAPI");
                            for (let i = 0; i < api.methods.length; i++) {
                                const n = String(api.methods[i].name || "");
                                if (/money|coin|currency|wallet|research|earn|reward|purchase|buy/i.test(n)) {
                                    lines.push("API:" + n);
                                }
                            }
                        } catch (_) {}
                        console.log("[MoneyRPCDump]\n" + lines.join("\n"));
                        sendNotification("Dumped " + lines.length + " names", false);
                    } catch (e) {
                        sendNotification("dump fail: " + e, false);
                        console.error(e);
                    }
                },
                isTogglable: false,
                toolTip: "Finds money/RP/CC RPCs on NetPlayer and API."
            }),
new ButtonInfo({
    buttonText: "Dump Prim Type",
    method: () => {
        try {
            const wallet = getUserWallet();
            if (!wallet) { sendNotification("wallet null", false); return; }
            const prim = wallet.method("get_hardCurrency").invoke();
            if (!prim || prim.isNull?.()) { sendNotification("prim null", false); return; }
            const lines: string[] = [];
            lines.push("type=" + String(prim.class?.name ?? "?"));
            try {
                for (let i = 0; i < prim.class.methods.length; i++) {
                    lines.push("M:" + prim.class.methods[i].name);
                }
            } catch (_) {}
            try {
                for (let i = 0; i < prim.class.fields.length; i++) {
                    lines.push("F:" + prim.class.fields[i].name);
                }
            } catch (_) {}
            console.log("[PrimDump]\n" + lines.join("\n"));
            sendNotification("prim type dumped — check console", false);
        } catch (e) {
            sendNotification("prim dump fail: " + e, false);
            console.error(e);
        }
    },
    isTogglable: false,
    toolTip: "Dumps hardCurrency primitive type/methods/fields."
}),
],

        [ 
            new ButtonInfo({
                buttonText: "Exit Whitelist Mods",
                method: () => { currentCategory = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Toggle Whitelist",
                isTogglable: false,
                method: () => {
                    whitelistEnabled = !whitelistEnabled;
                    sendNotification("Whitelist: " + (whitelistEnabled ? "ON" : "OFF"), false);
                },
                toolTip: "Toggles whether whitelist is enforced on mods."
            }),

            new ButtonInfo({
                buttonText: "WL Gun Add",
                isTogglable: true,
                method: () => {
                    if (!rightGrab) return;
                    const gunData = renderGun();
                    if (rightTrigger && time > lagGunDelay) {
                        lagGunDelay = time + 0.5;
                        try {
                            const target = getWhitelistGunTarget(gunData);
                            if (!target || !target.player) { sendNotification("No player aimed at", false); return; }
                            whitelist = [];
                            const id = whitelistAddPlayer(target.player);
                            sendNotification("WL set to: " + id, false);
                        } catch(e) { console.error("WL Gun Add:", e); }
                    }
                },
                toolTip: "Hold grip, point at player, pull trigger to select them."
            }),
            new ButtonInfo({
                buttonText: "WL Gun Remove",
                isTogglable: true,
                method: () => {
                    if (!rightGrab) return;
                    const gunData = renderGun();
                    if (rightTrigger && time > lagGunDelay) {
                        lagGunDelay = time + 0.5;
                        try {
                            const target = getWhitelistGunTarget(gunData);
                            if (!target || !target.player) { sendNotification("No player aimed at", false); return; }
                            if (whitelistHasPlayer(target.player)) {
                                const id = whitelistRemovePlayer(target.player);
                                sendNotification("Removed from whitelist: " + id, false);
                            } else {
                                sendNotification("Not in whitelist: " + target.id, false);
                            }
                        } catch(e) { console.error("WL Gun Remove:", e); }
                    }
                },
                toolTip: "Hold grip, point at player, pull trigger to remove from whitelist."
            }),
            new ButtonInfo({
                buttonText: "Clear Whitelist",
                isTogglable: false,
                method: () => {
                    whitelist = [];
                    sendNotification("Whitelist cleared!", false);
                },
                toolTip: "Removes all players from the whitelist."
            }),
            new ButtonInfo({
                buttonText: "Show Whitelisted Players",
                isTogglable: false,
                method: () => {
                    if (whitelist.length === 0) { sendNotification("Whitelist is empty", false); return; }
                    sendNotification("WL: " + whitelist.join(", "), false);
                },
                toolTip: "Shows all whitelisted players."
            }),
            new ButtonInfo({
                buttonText: "WL Give RPG Launcher Gun",
                enableMethod: () => { wlRpgTarget = null; },
                disableMethod: () => { wlRpgTarget = null; },
                isTogglable: true,
                method: () => {
                    try {
                        if (rightGrab) {
                            const gunData = renderGun();
                            if (rightTrigger && time > tagGunDelay) {
                                tagGunDelay = time + 0.25;
                                const target = getWhitelistGunTarget(gunData);
                                if (target?.player) {
                                    wlRpgTarget = target.player;
                                    sendNotification("RPG target: " + target.id, false);
                                }
                            }
                        }
                        if (!wlRpgTarget) return;
                        try {
                            const now = Time.method("get_time").invoke();
                            const playerKey = wlRpgTarget.handle.toString();
                            const view = wlRpgTarget.method("get_view").invoke();
                            if (!view || view.isNull?.()) { wlRpgTarget = null; return; }
                            const inputs = checkOtherPlayerInputs(wlRpgTarget);
                            if (inputs.leftGrab && inputs.leftTrigger) {
                                const lastLeft = lastSpawnTimesLeft.get(playerKey) || 0;
                                if (now - lastLeft > 0.05) {
                                    try {
                                        const hand = view.field("_handTargetLeft").value;
                                        if (hand && !hand.isNull()) {
                                            const pos = hand.method("get_position").invoke();
                                            const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                            spawnNetworkPrefab("RPGRocket", pos, rot);
                                            lastSpawnTimesLeft.set(playerKey, now);
                                        }
                                    } catch(_) {}
                                }
                            }
                            if (inputs.rightGrab && inputs.rightTrigger) {
                                const lastRight = lastSpawnTimesRight.get(playerKey) || 0;
                                if (now - lastRight > 0.05) {
                                    try {
                                        const hand = view.field("_handTargetRight").value;
                                        if (hand && !hand.isNull()) {
                                            const pos = hand.method("get_position").invoke();
                                            const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                            spawnNetworkPrefab("RPGRocket", pos, rot);
                                            lastSpawnTimesRight.set(playerKey, now);
                                        }
                                    } catch(_) {}
                                }
                            }
                        } catch(e: any) {
                            if (e?.message?.includes("access violation")) { wlRpgTarget = null; }
                            else console.error("WL RPG Gun:", e);
                        }
                    } catch(e) { console.error("WL RPG Gun outer:", e); }
                },
                toolTip: "whoever you shoot gets RPG hands with grip + trigger"
            }),
            new ButtonInfo({
                buttonText: "WL Give Egg Launcher Gun",
                enableMethod: () => { wlEggTarget = null; },
                disableMethod: () => { wlEggTarget = null; },
                isTogglable: true,
                method: () => {
                    try {
                        if (rightGrab) {
                            const gunData = renderGun();
                            if (rightTrigger && time > tagGunDelay) {
                                tagGunDelay = time + 0.25;
                                const target = getWhitelistGunTarget(gunData);
                                if (target?.player) {
                                    wlEggTarget = target.player;
                                    sendNotification("Egg target: " + target.id, false);
                                }
                            }
                        }
                        if (!wlEggTarget) return;
                        try {
                            const now = Time.method("get_time").invoke();
                            const playerKey = wlEggTarget.handle.toString();
                            const view = wlEggTarget.method("get_view").invoke();
                            if (!view || view.isNull?.()) { wlEggTarget = null; return; }
                            const inputs = checkOtherPlayerInputs(wlEggTarget);
                            if (inputs.leftGrab && inputs.leftTrigger) {
                                const lastLeft = lastSpawnTimesLeft.get(playerKey) || 0;
                                if (now - lastLeft > 0.05) {
                                    try {
                                        const hand = view.field("_handTargetLeft").value;
                                        if (hand && !hand.isNull()) {
                                            const pos = hand.method("get_position").invoke();
                                            const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                            spawnNetworkPrefab("RPGRocketEgg", pos, rot);
                                            lastSpawnTimesLeft.set(playerKey, now);
                                        }
                                    } catch(_) {}
                                }
                            }
                            if (inputs.rightGrab && inputs.rightTrigger) {
                                const lastRight = lastSpawnTimesRight.get(playerKey) || 0;
                                if (now - lastRight > 0.05) {
                                    try {
                                        const hand = view.field("_handTargetRight").value;
                                        if (hand && !hand.isNull()) {
                                            const pos = hand.method("get_position").invoke();
                                            const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                            spawnNetworkPrefab("RPGRocketEgg", pos, rot);
                                            lastSpawnTimesRight.set(playerKey, now);
                                        }
                                    } catch(_) {}
                                }
                            }
                        } catch(e: any) {
                            if (e?.message?.includes("access violation")) { wlEggTarget = null; }
                            else console.error("WL Egg Gun:", e);
                        }
                    } catch(e) { console.error("WL Egg Gun outer:", e); }
                },
                toolTip: "whoever you shoot gets Egg hands with grip + trigger"
            }),
            new ButtonInfo({
                buttonText: "WL Give Boomspear Launcher Gun",
                enableMethod: () => { wlBoomspearTarget = null; },
                disableMethod: () => { wlBoomspearTarget = null; },
                isTogglable: true,
                method: () => {
                    try {
                        if (rightGrab) {
                            const gunData = renderGun();
                            if (rightTrigger && time > tagGunDelay) {
                                tagGunDelay = time + 0.25;
                                const target = getWhitelistGunTarget(gunData);
                                if (target?.player) {
                                    wlBoomspearTarget = target.player;
                                    sendNotification("BoomSpear target: " + target.id, false);
                                }
                            }
                        }
                        if (!wlBoomspearTarget) return;
                        try {
                            const now = Time.method("get_time").invoke();
                            const playerKey = wlBoomspearTarget.handle.toString();
                            const view = wlBoomspearTarget.method("get_view").invoke();
                            if (!view || view.isNull?.()) { wlBoomspearTarget = null; return; }
                            const inputs = checkOtherPlayerInputs(wlBoomspearTarget);
                            if (inputs.leftGrab && inputs.leftTrigger) {
                                const lastLeft = lastSpawnTimesLeft.get(playerKey) || 0;
                                if (now - lastLeft > 0.05) {
                                    try {
                                        const hand = view.field("_handTargetLeft").value;
                                        if (hand && !hand.isNull()) {
                                            const pos = hand.method("get_position").invoke();
                                            const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                            spawnNetworkPrefab("RPGRocketSpear", pos, rot);
                                            lastSpawnTimesLeft.set(playerKey, now);
                                        }
                                    } catch(_) {}
                                }
                            }
                            if (inputs.rightGrab && inputs.rightTrigger) {
                                const lastRight = lastSpawnTimesRight.get(playerKey) || 0;
                                if (now - lastRight > 0.05) {
                                    try {
                                        const hand = view.field("_handTargetRight").value;
                                        if (hand && !hand.isNull()) {
                                            const pos = hand.method("get_position").invoke();
                                            const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                            spawnNetworkPrefab("RPGRocketSpear", pos, rot);
                                            lastSpawnTimesRight.set(playerKey, now);
                                        }
                                    } catch(_) {}
                                }
                            }
                        } catch(e: any) {
                            if (e?.message?.includes("access violation")) { wlBoomspearTarget = null; }
                            else console.error("WL BoomSpear Gun:", e);
                        }
                    } catch(e) { console.error("WL BoomSpear Gun outer:", e); }
                },
                toolTip: "whoever you shoot gets RPG hands with grip + trigger"
            }),
            new ButtonInfo({
                buttonText: "WL Give Flare gun Gun",
                enableMethod: () => { wlRpgTarget = null; },
                disableMethod: () => { wlRpgTarget = null; },
                isTogglable: true,
                method: () => {
                    try {
                        if (rightGrab) {
                            const gunData = renderGun();
                            if (rightTrigger && time > tagGunDelay) {
                                tagGunDelay = time + 0.25;
                                const target = getWhitelistGunTarget(gunData);
                                if (target?.player) {
                                    wlRpgTarget = target.player;
                                    sendNotification("RPG target: " + target.id, false);
                                }
                            }
                        }
                        if (!wlRpgTarget) return;
                        try {
                            const now = Time.method("get_time").invoke();
                            const playerKey = wlRpgTarget.handle.toString();
                            const view = wlRpgTarget.method("get_view").invoke();
                            if (!view || view.isNull?.()) { wlRpgTarget = null; return; }
                            const inputs = checkOtherPlayerInputs(wlRpgTarget);
                            if (inputs.leftGrab && inputs.leftTrigger) {
                                const lastLeft = lastSpawnTimesLeft.get(playerKey) || 0;
                                if (now - lastLeft > 0.05) {
                                    try {
                                        const hand = view.field("_handTargetLeft").value;
                                        if (hand && !hand.isNull()) {
                                            const pos = hand.method("get_position").invoke();
                                            const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                            spawnNetworkPrefab("FlareGunProjectile", pos, rot);
                                            lastSpawnTimesLeft.set(playerKey, now);
                                        }
                                    } catch(_) {}
                                }
                            }
                            if (inputs.rightGrab && inputs.rightTrigger) {
                                const lastRight = lastSpawnTimesRight.get(playerKey) || 0;
                                if (now - lastRight > 0.05) {
                                    try {
                                        const hand = view.field("_handTargetRight").value;
                                        if (hand && !hand.isNull()) {
                                            const pos = hand.method("get_position").invoke();
                                            const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                            spawnNetworkPrefab("FlareGunProjectile", pos, rot);
                                            lastSpawnTimesRight.set(playerKey, now);
                                        }
                                    } catch(_) {}
                                }
                            }
                        } catch(e: any) {
                            if (e?.message?.includes("access violation")) { wlRpgTarget = null; }
                            else console.error("WL RPG Gun:", e);
                        }
                    } catch(e) { console.error("WL RPG Gun outer:", e); }
                },
                toolTip: "whoever you shoot gets Flaregun with grip + trigger"
            }),
            new ButtonInfo({
                buttonText: "WL Give Bootzooka Launcher Gun",
                enableMethod: () => { wlRpgTarget = null; },
                disableMethod: () => { wlRpgTarget = null; },
                isTogglable: true,
                method: () => {
                    try {
                        if (rightGrab) {
                            const gunData = renderGun();
                            if (rightTrigger && time > tagGunDelay) {
                                tagGunDelay = time + 0.25;
                                const target = getWhitelistGunTarget(gunData);
                                if (target?.player) {
                                    wlRpgTarget = target.player;
                                    sendNotification("RPG target: " + target.id, false);
                                }
                            }
                        }
                        if (!wlRpgTarget) return;
                        try {
                            const now = Time.method("get_time").invoke();
                            const playerKey = wlRpgTarget.handle.toString();
                            const view = wlRpgTarget.method("get_view").invoke();
                            if (!view || view.isNull?.()) { wlRpgTarget = null; return; }
                            const inputs = checkOtherPlayerInputs(wlRpgTarget);
                            if (inputs.leftGrab && inputs.leftTrigger) {
                                const lastLeft = lastSpawnTimesLeft.get(playerKey) || 0;
                                if (now - lastLeft > 0.05) {
                                    try {
                                        const hand = view.field("_handTargetLeft").value;
                                        if (hand && !hand.isNull()) {
                                            const pos = hand.method("get_position").invoke();
                                            const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                            spawnNetworkPrefab("RPGRocketShoe", pos, rot);
                                            lastSpawnTimesLeft.set(playerKey, now);
                                        }
                                    } catch(_) {}
                                }
                            }
                            if (inputs.rightGrab && inputs.rightTrigger) {
                                const lastRight = lastSpawnTimesRight.get(playerKey) || 0;
                                if (now - lastRight > 0.05) {
                                    try {
                                        const hand = view.field("_handTargetRight").value;
                                        if (hand && !hand.isNull()) {
                                            const pos = hand.method("get_position").invoke();
                                            const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                            spawnNetworkPrefab("RPGRocketShoe", pos, rot);
                                            lastSpawnTimesRight.set(playerKey, now);
                                        }
                                    } catch(_) {}
                                }
                            }
                        } catch(e: any) {
                            if (e?.message?.includes("access violation")) { wlRpgTarget = null; }
                            else console.error("WL RPG Gun:", e);
                        }
                    } catch(e) { console.error("WL RPG Gun outer:", e); }
                },
                toolTip: "whoever you shoot gets RPG hands with grip + trigger"
            }),
            new ButtonInfo({
                buttonText: "Launch Gun",
                isTogglable: true,
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;
                        const launchForce = Il2Cpp.UnityEngine.Vector3.new(0, 1500.0, 0);
                        if (rightTrigger && ray && time > lagGunDelay) {
                            lagGunDelay = time + 0.5;
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), NetPlayer);
                            if (gunTarget && !gunTarget.handle.isNull()) {
                                if (!playerIsLocal(gunTarget) && (!whitelistEnabled || !whitelistHasPlayer(gunTarget))) {
                                    try {
                                        gunTarget.method("RPC_AddForce").invoke(launchForce);
                                        sendNotification("Launched " + getPlayerName(gunTarget) + "!", false);
                                    } catch(e) { console.error("Launch Gun:", e); }
                                }
                            }
                        }
                    }
                },
                toolTip: "Hold grip + pull trigger to aim at any player and launch them upward."
            }),
            new ButtonInfo({
                buttonText: "RPG hands All",
                isTogglable: true,
                method: () => {
                    try {
                        const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        if (!players) return;
                        const now = Time.method("get_time").invoke();
                        for (let i = 0; i < players.length; i++) {
                            try {
                                const p = players.get(i);
                                if (!p || p.handle.isNull() || playerIsLocal(p)) continue;
                                let playerKey: string;
                                try { playerKey = p.handle.toString(); } catch(_) { continue; }
                                const view = p.method("get_view").invoke();
                                if (!view || view.isNull?.()) continue;
                                const inputs = checkOtherPlayerInputs(p);
                                if (inputs.leftGrab && inputs.leftTrigger) {
                                    const lastLeft = lastSpawnTimesLeft.get(playerKey) || 0;
                                    if (now - lastLeft > 0.05) {
                                        try {
                                            const hand = view.field("_handTargetLeft").value;
                                            if (hand && !hand.isNull()) {
                                                const pos = hand.method("get_position").invoke();
                                                const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                                spawnNetworkPrefab("RPGRocket", pos, rot);
                                                lastSpawnTimesLeft.set(playerKey, now);
                                            }
                                        } catch(_) {}
                                    }
                                }
                                if (inputs.rightGrab && inputs.rightTrigger) {
                                    const lastRight = lastSpawnTimesRight.get(playerKey) || 0;
                                    if (now - lastRight > 0.05) {
                                        try {
                                            const hand = view.field("_handTargetRight").value;
                                            if (hand && !hand.isNull()) {
                                                const pos = hand.method("get_position").invoke();
                                                const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                                spawnNetworkPrefab("RPGRocket", pos, rot);
                                                lastSpawnTimesRight.set(playerKey, now);
                                            }
                                        } catch(_) {}
                                    }
                                }
                            } catch(e: any) {
                                if (e?.message?.includes("access violation")) continue;
                            }
                        }
                    } catch(e) { console.error("RPG All:", e); }
                },
                toolTip: "All players fire RPG rockets from their hands when they grip+trigger."
            }),
            new ButtonInfo({
                buttonText: "Boomspear hands All",
                isTogglable: true,
                method: () => {
                    try {
                        const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        if (!players) return;
                        const now = Time.method("get_time").invoke();
                        for (let i = 0; i < players.length; i++) {
                            try {
                                const p = players.get(i);
                                if (!p || p.handle.isNull() || playerIsLocal(p)) continue;
                                let playerKey: string;
                                try { playerKey = p.handle.toString(); } catch(_) { continue; }
                                const view = p.method("get_view").invoke();
                                if (!view || view.isNull?.()) continue;
                                const inputs = checkOtherPlayerInputs(p);
                                if (inputs.leftGrab && inputs.leftTrigger) {
                                    const lastLeft = lastSpawnTimesLeft.get(playerKey) || 0;
                                    if (now - lastLeft > 0.05) {
                                        try {
                                            const hand = view.field("_handTargetLeft").value;
                                            if (hand && !hand.isNull()) {
                                                const pos = hand.method("get_position").invoke();
                                                const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                                spawnNetworkPrefab("RPGRocketSpear", pos, rot);
                                                lastSpawnTimesLeft.set(playerKey, now);
                                            }
                                        } catch(_) {}
                                    }
                                }
                                if (inputs.rightGrab && inputs.rightTrigger) {
                                    const lastRight = lastSpawnTimesRight.get(playerKey) || 0;
                                    if (now - lastRight > 0.05) {
                                        try {
                                            const hand = view.field("_handTargetRight").value;
                                            if (hand && !hand.isNull()) {
                                                const pos = hand.method("get_position").invoke();
                                                const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                                spawnNetworkPrefab("RPGRocket", pos, rot);
                                                lastSpawnTimesRight.set(playerKey, now);
                                            }
                                        } catch(_) {}
                                    }
                                }
                            } catch(e: any) {
                                if (e?.message?.includes("access violation")) continue;
                            }
                        }
                    } catch(e) { console.error("RPG All:", e); }
                },
                toolTip: "All players fire Boomspears from their hands when they grip+trigger."
            }),
            new ButtonInfo({
                buttonText: "Egg hands All",
                isTogglable: true,
                method: () => {
                    try {
                        const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        if (!players) return;
                        const now = Time.method("get_time").invoke();
                        for (let i = 0; i < players.length; i++) {
                            try {
                                const p = players.get(i);
                                if (!p || p.handle.isNull() || playerIsLocal(p)) continue;
                                let playerKey: string;
                                try { playerKey = p.handle.toString(); } catch(_) { continue; }
                                const view = p.method("get_view").invoke();
                                if (!view || view.isNull?.()) continue;
                                const inputs = checkOtherPlayerInputs(p);
                                if (inputs.leftGrab && inputs.leftTrigger) {
                                    const lastLeft = lastSpawnTimesLeft.get(playerKey) || 0;
                                    if (now - lastLeft > 0.05) {
                                        try {
                                            const hand = view.field("_handTargetLeft").value;
                                            if (hand && !hand.isNull()) {
                                                const pos = hand.method("get_position").invoke();
                                                const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                                spawnNetworkPrefab("RPGRocketEgg", pos, rot);
                                                lastSpawnTimesLeft.set(playerKey, now);
                                            }
                                        } catch(_) {}
                                    }
                                }
                                if (inputs.rightGrab && inputs.rightTrigger) {
                                    const lastRight = lastSpawnTimesRight.get(playerKey) || 0;
                                    if (now - lastRight > 0.05) {
                                        try {
                                            const hand = view.field("_handTargetRight").value;
                                            if (hand && !hand.isNull()) {
                                                const pos = hand.method("get_position").invoke();
                                                const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                                spawnNetworkPrefab("RPGRocketEgg", pos, rot);
                                                lastSpawnTimesRight.set(playerKey, now);
                                            }
                                        } catch(_) {}
                                    }
                                }
                            } catch(e: any) {
                                if (e?.message?.includes("access violation")) continue;
                            }
                        }
                    } catch(e) { console.error("RPG All:", e); }
                },
                toolTip: "All players fire RPG eggs from their hands when they grip+trigger."
            }),
            new ButtonInfo({
                buttonText: "Flaregun All",
                isTogglable: true,
                method: () => {
                    try {
                        const players = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
                        if (!players) return;
                        const now = Time.method("get_time").invoke();
                        for (let i = 0; i < players.length; i++) {
                            try {
                                const p = players.get(i);
                                if (!p || p.handle.isNull() || playerIsLocal(p)) continue;
                                let playerKey: string;
                                try { playerKey = p.handle.toString(); } catch(_) { continue; }
                                const view = p.method("get_view").invoke();
                                if (!view || view.isNull?.()) continue;
                                const inputs = checkOtherPlayerInputs(p);
                                if (inputs.leftGrab && inputs.leftTrigger) {
                                    const lastLeft = lastSpawnTimesLeft.get(playerKey) || 0;
                                    if (now - lastLeft > 0.05) {
                                        try {
                                            const hand = view.field("_handTargetLeft").value;
                                            if (hand && !hand.isNull()) {
                                                const pos = hand.method("get_position").invoke();
                                                const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                                spawnNetworkPrefab("FlareGunProjectile", pos, rot);
                                                lastSpawnTimesLeft.set(playerKey, now);
                                            }
                                        } catch(_) {}
                                    }
                                }
                                if (inputs.rightGrab && inputs.rightTrigger) {
                                    const lastRight = lastSpawnTimesRight.get(playerKey) || 0;
                                    if (now - lastRight > 0.05) {
                                        try {
                                            const hand = view.field("_handTargetRight").value;
                                            if (hand && !hand.isNull()) {
                                                const pos = hand.method("get_position").invoke();
                                                const rot = Quaternion.method("op_Multiply").invoke(hand.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(-90, 0, 0));
                                                spawnNetworkPrefab("FlareGunProjectile", pos, rot);
                                                lastSpawnTimesRight.set(playerKey, now);
                                            }
                                        } catch(_) {}
                                    }
                                }
                            } catch(e: any) {
                                if (e?.message?.includes("access violation")) continue;
                            }
                        }
                    } catch(e) { console.error("RPG All:", e); }
                },
                toolTip: "All players Flaregun when they grip+trigger."
            }),
            new ButtonInfo({
                buttonText: "WL Item Launcher",
                enableMethod: () => { wlItemTarget = null; },
                disableMethod: () => { wlItemTarget = null; },
                isTogglable: true,
                method: () => {
                    try {
                        if (rightGrab) {
                            const gunData = renderGun();
                            if (rightTrigger && time > tagGunDelay) {
                                tagGunDelay = time + 0.25;
                                const target = getWhitelistGunTarget(gunData);
                                if (target?.player) {
                                    wlItemTarget = target.player;
                                    sendNotification("Item target: " + target.id, false);
                                }
                            }
                        }
                        if (!wlItemTarget) return;
                        try {
                            const now = Time.method("get_time").invoke();
                            const playerKey = wlItemTarget.handle.toString();
                            const view = wlItemTarget.method("get_view").invoke();
                            if (!view || view.isNull?.()) { wlItemTarget = null; return; }
                            const inputs = checkOtherPlayerInputs(wlItemTarget);
                            const prefabName = Il2Cpp.string(itemIDs[currentItemIndex]);
                            if (inputs.leftGrab && inputs.leftTrigger) {
                                const lastLeft = lastSpawnTimesLeft.get(playerKey) || 0;
                                if (now - lastLeft > 0.05) {
                                    try {
                                        const hand = view.field("_handTargetLeft").value;
                                        if (hand && !hand.isNull()) {
                                            const pos = hand.method("get_position").invoke();
                                            const rot = hand.method("get_rotation").invoke();
                                            const spawned = PrefabGen.method("SpawnItem", 4).invoke(prefabName, pos, rot, NULL);
                                            if (spawned && !spawned.handle.isNull()) {
                                                const gbo = spawned.method("GetComponent", 1).inflate(GBOClass).invoke();
                                                if (gbo && !gbo.isNull?.()) {
                                                    if (getIndex("Custom Hue Held Item")?.enabled || getIndex("Set Hue For Spawn")?.enabled) try { gbo.method("set_colorHue").invoke(hueVal); } catch(_) {}
                                                    if (getIndex("Custom Sat Held Item")?.enabled || getIndex("Set Sat For Spawn")?.enabled) try { gbo.method("set_colorSaturation").invoke(satVal); } catch(_) {}
                                                    if (getIndex("Custom Scale Held Item")?.enabled || getIndex("Set Scale For Spawn")?.enabled) try { gbo.method("set_scaleModifier").invoke(scaleVal); } catch(_) {}
                                                }
                                            }
                                            lastSpawnTimesLeft.set(playerKey, now);
                                        }
                                    } catch(_) {}
                                }
                            }
                            if (inputs.rightGrab && inputs.rightTrigger) {
                                const lastRight = lastSpawnTimesRight.get(playerKey) || 0;
                                if (now - lastRight > 0.05) {
                                    try {
                                        const hand = view.field("_handTargetRight").value;
                                        if (hand && !hand.isNull()) {
                                            const pos = hand.method("get_position").invoke();
                                            const rot = hand.method("get_rotation").invoke();
                                            const spawned = PrefabGen.method("SpawnItem", 4).invoke(prefabName, pos, rot, NULL);
                                            if (spawned && !spawned.handle.isNull()) {
                                                const gbo = spawned.method("GetComponent", 1).inflate(GBOClass).invoke();
                                                if (gbo && !gbo.isNull?.()) {
                                                    if (getIndex("Custom Hue Held Item")?.enabled || getIndex("Set Hue For Spawn")?.enabled) try { gbo.method("set_colorHue").invoke(hueVal); } catch(_) {}
                                                    if (getIndex("Custom Sat Held Item")?.enabled || getIndex("Set Sat For Spawn")?.enabled) try { gbo.method("set_colorSaturation").invoke(satVal); } catch(_) {}
                                                    if (getIndex("Custom Scale Held Item")?.enabled || getIndex("Set Scale For Spawn")?.enabled) try { gbo.method("set_scaleModifier").invoke(scaleVal); } catch(_) {}
                                                }
                                            }
                                            lastSpawnTimesRight.set(playerKey, now);
                                        }
                                    } catch(_) {}
                                }
                            }
                        } catch(e: any) {
                            if (e?.message?.includes("access violation")) { wlItemTarget = null; }
                            else console.error("WL Item Launcher:", e);
                        }
                    } catch(e) { console.error("WL Item Launcher outer:", e); }
                },
                toolTip: "Aim at WL player + trigger to select. Spawns selected Fun Mods item from their hands when they grip+trigger."
            }),
            new ButtonInfo({
                buttonText: "Goop",
                enableMethod: () => { wlPissTarget = null; },
                disableMethod: () => { wlPissTarget = null; },
                isTogglable: true,
                method: () => {
                    try {
                        if (rightGrab) {
                            const gunData = renderGun();
                            if (rightTrigger && time > tagGunDelay) {
                                tagGunDelay = time + 0.25;
                                const target = getWhitelistGunTarget(gunData);
                                if (target?.player) {
                                    wlPissTarget = target.player;
                                    sendNotification("Goon target: " + target.id, false);
                                }
                            }
                        }
                        if (!wlPissTarget) return;
                        if (time <= goopSpamDelay) return;
                        try {
                            goopSpamDelay = time + 0.055;
                            spawnGoopBurstAtTransform(getTransform(wlPissTarget), 56, 100, 1, 2.2, 5.2);
                        } catch(e: any) {
                            if (e?.message?.includes("access violation")) { wlPissTarget = null; }
                            else console.error("Goon:", e);
                        }
                    } catch(e) { console.error("Goon outer:", e); }
                },
                toolTip: "Aim at a WL player once to lock on, then continuously pisses on them."
            })
        ],

        [ // Hand spam [14]
            new ButtonInfo({
                buttonText: "Exit Hand spam",
                method: () => { currentCategory = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            // Pelican Case
new ButtonInfo({
    buttonText: "pelican case hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_pelican_case", pos, rot);
        } catch (e) { console.error("pelican case spawn error:", e); }
    },
    toolTip: "Spawns a pelican case at your right hand."
}),

// Rare Card
new ButtonInfo({
    buttonText: "rare card hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_rare_card", pos, rot);
        } catch (e) { console.error("rare card spawn error:", e); }
    },
    toolTip: "Spawns a rare card at your right hand."
}),

// Time Bomb
new ButtonInfo({
    buttonText: "time bomb hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_timebomb", pos, rot);
        } catch (e) { console.error("time bomb spawn error:", e); }
    },
    toolTip: "Spawns a time bomb at your right hand."
}),

// Cutie Dead
new ButtonInfo({
    buttonText: "cutie dead hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_cutie_dead", pos, rot);
        } catch (e) { console.error("cutie dead spawn error:", e); }
    },
    toolTip: "Spawns a cutie dead at your right hand."
}),

// Goop
new ButtonInfo({
    buttonText: "goop hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_goop", pos, rot);
        } catch (e) { console.error("goop spawn error:", e); }
    },
    toolTip: "Spawns a goop at your right hand."
}),

// Flashlight Backpack
new ButtonInfo({
    buttonText: "flashlight backpack hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_backpack_with_flashlight", pos, rot);
        } catch (e) { console.error("flashlight backpack spawn error:", e); }
    },
    toolTip: "Spawns a flashlight backpack at your right hand."
}),

// rifle
new ButtonInfo({
    buttonText: "rifle hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_precision_rifle", pos, rot);
        } catch (e) { console.error("precision_rifle spawn error:", e); }
    },
    toolTip: "Spawns a rifle at your right hand."
}),

// rifleammo
new ButtonInfo({
    buttonText: "rifleammo hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_rifle_ammo", pos, rot);
        } catch (e) { console.error("rifle_ammo spawn error:", e); }
    },
    toolTip: "Spawns a rifleammo at your right hand."
}),

// Flashlight Backpack
new ButtonInfo({
    buttonText: "flashlight backpack hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_backpack_with_flashlight", pos, rot);
        } catch (e) { console.error("flashlight backpack spawn error:", e); }
    },
    toolTip: "Spawns a flashlight backpack at your right hand."
}),

new ButtonInfo({
    buttonText: "upsidedown loot hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_upsidedown_loot", pos, rot);
        } catch (e) { console.error("upsidedown loot spawn error:", e); }
    },
    toolTip: "Spawns an upsidedown loot at your right hand."
}),
new ButtonInfo({
    buttonText: "shredder hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_shredder", pos, rot);
        } catch (e) { console.error("shredder spawn error:", e); }
    },
    toolTip: "Spawns shredders at your right hand."
}),
new ButtonInfo({
    buttonText: "grenade hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_grenade", pos, rot);
        } catch (e) { console.error("grenade spawn error:", e); }
    },
    toolTip: "Spawns grenades at your right hand."
}),
new ButtonInfo({
    buttonText: "mountain key hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_mountain_key", pos, rot);
        } catch (e) { console.error("mountain key spawn error:", e); }
    },
    toolTip: "Spawns mountain keys at your right hand."
}),
new ButtonInfo({
    buttonText: "glowworm hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_bait_glowworm", pos, rot);
        } catch (e) { console.error("glowworm spawn error:", e); }
    },
    toolTip: "Spawns glowworms at your right hand."
}),
new ButtonInfo({
    buttonText: "glowstick hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_glowstick", pos, rot);
        } catch (e) { console.error("glowsticks spawn error:", e); }
    },
    toolTip: "Spawns glowsticks at your right hand."
}),
new ButtonInfo({
    buttonText: "draw card hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_deadmans_draw_card", pos, rot);
        } catch (e) { console.error("draw card spawn error:", e); }
    },
    toolTip: "Spawns draw cards at your right hand."
}),
new ButtonInfo({
    buttonText: "cluster hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_cluster_grenade", pos, rot);
        } catch (e) { console.error("cluster spawn error:", e); }
    },
    toolTip: "Spawns cluster grenades at your right hand."
}),
new ButtonInfo({
    buttonText: "rpg ammo hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_rpg_ammo", pos, rot);
        } catch (e) { console.error("rpg ammo spawn error:", e); }
    },
    toolTip: "Spawns rpg ammo at your right hand."
}),
new ButtonInfo({
    buttonText: "egg rpg ammo hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_rpg_ammo_egg", pos, rot);
        } catch (e) { console.error("egg rpg ammo spawn error:", e); }
    },
    toolTip: "Spawns egg rpg ammo at your right hand."
}),
new ButtonInfo({
    buttonText: "MRE hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_company_ration", pos, rot);
        } catch (e) { console.error("MRE spawn error:", e); }
    },
    toolTip: "Spawns a MRE at your right hand."
}),

new ButtonInfo({
    buttonText: "Pink MRE hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_company_ration_heal", pos, rot);
        } catch (e) { console.error("pink MRE spawn error:", e); }
    },
    toolTip: "Spawns a pink MRE at your right hand."
}),
new ButtonInfo({
    buttonText: "arena pistol hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_arena_pistol", pos, rot);
        } catch (e) { console.error("arena pistol spawn error:", e); }
    },
    toolTip: "Spawns a arena pistol at your right hand."
}),
new ButtonInfo({
    buttonText: "arena shotgun hand spam",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_arena_shotgun", pos, rot);
        } catch (e) { console.error("arena shotgun spawn error:", e); }
    },
    toolTip: "Spawns a arena shotgun at your right hand."
}),
        ],

        [ // RPC Mods [15]
            new ButtonInfo({
                buttonText: "Exit RPC Mods",
                method: () => { currentCategory = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Stun All",
                method: () => {
                    try {
                        const playerDict = NetPlayer.field("playerIDToNetPlayer").value;
                        const vals = playerDict.method("get_Values").invoke();
                        const en = vals.method("GetEnumerator").invoke();
                        let count = 0;
                        while (en.method("MoveNext").invoke()) {
                            const p = en.method("get_Current").invoke();
                            if (!p || p.handle.isNull() || playerIsLocal(p)) continue;
                            try {
                                const cur = p.method("get_playerScale").invoke() as number;
                                p.method("set_playerScale").invoke(cur + 1.0);
                                count++;
                            } catch(_) {}
                        }
                        sendNotification("Scaled up " + count + " players!", false);
                    } catch(e) { sendNotification("Stun All: " + e, false); }
                },
                isTogglable: false,
                toolTip: "Increases all other players scale by 1."
            }),
            new ButtonInfo({
                buttonText: "No Gravity All",
                method: () => {
                    try {
                        const playerDict = NetPlayer.field("playerIDToNetPlayer").value;
                        const vals = playerDict.method("get_Values").invoke();
                        const en = vals.method("GetEnumerator").invoke();
                        let count = 0;
                        while (en.method("MoveNext").invoke()) {
                            const p = en.method("get_Current").invoke();
                            if (!p || p.handle.isNull() || playerIsLocal(p)) continue;
                            try { p.method("RPC_ApplyBuff").invoke(1); count++; } catch(_) {}
                        }
                        sendNotification("Big buff sent to " + count + " players!", false);
                    } catch(e) { sendNotification("Buff All Big: " + e, false); }
                },
                isTogglable: false,
                toolTip: "Sends big/scale buff (ID 1) to all players."
            }),
            new ButtonInfo({
    buttonText: "Block RPCs (guard)",
    isTogglable: true,
    enabled: false,
    enableMethod: () => {
        installAntiRpcBlockHooks();
        antiRpcBlock = true;
        SZ.rpc.guard = true;
        szInstallRpcGuard();
        sendNotification("RPC Blocking ENABLED (all RPCs)", false);
    },
    disableMethod: () => {
        antiRpcBlock = false;
        SZ.rpc.guard = false;
        sendNotification("RPC Blocking DISABLED", false);
    },
    toolTip: "Blocks hostile RPCs from other players (all RPC_* methods)"
}),
        ],
        [ // Mob [16]
            new ButtonInfo({
                buttonText: "Exit Mob",
                method: () => { currentCategory = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "+ Mob ID",
                method: () => {
                    mobIndex = (mobIndex + 1) % mobIDs.length;
                    sendNotification("Mob: " + mobIDs[mobIndex].name + " (ID: " + mobIDs[mobIndex].id + ")", false);
                },
                isTogglable: false,
                toolTip: "Cycles to the next mob ID."
            }),
            new ButtonInfo({
                buttonText: "- Mob ID",
                method: () => {
                    mobIndex = (mobIndex - 1 + mobIDs.length) % mobIDs.length;
                    sendNotification("Mob: " + mobIDs[mobIndex].name + " (ID: " + mobIDs[mobIndex].id + ")", false);
                },
                isTogglable: false,
                toolTip: "Cycles to the previous mob ID."
            }),
            new ButtonInfo({
                buttonText: "Spawn Mob",
                method: () => {
                    const handTransform = safeField(getInstance(), "rightHandTransform");
                    const spawnPressed = rightSecondary && rightGrab;
                    if (!spawnPressed) {
                        mobSpawnButtonLatched = false;
                        return;
                    }
                    if (!mobSpawnButtonLatched) {
                        mobSpawnButtonLatched = true;
                        try {
                            if (!handTransform || handTransform.isNull?.()) return;
                            const mob = mobIDs[mobIndex];
                            const forward = getLaunchForward(handTransform);
                            const up = getLaunchUp(handTransform, forward);
                            const pos = Vector3.method("op_Addition").invoke(
                                handTransform.method("get_position").invoke(),
                                Vector3.method("op_Addition").invoke(
                                    Vector3.method("op_Multiply", 2).invoke(forward, 0.55),
                                    Vector3.method("op_Multiply", 2).invoke(up, -0.03)
                                )
                            );
                            const rot = getLaunchRotation(handTransform, forward, up);
                            spawnMobAtPos(mob, pos, rot);
                            sendNotification("Spawning mob: " + mob.name + " (id=" + mob.id + ")", false);
                        } catch(e) { console.error("Spawn Mob:", e); sendNotification("Spawn failed: " + e, false); }
                    }
                },
                isTogglable: true,
                toolTip: "Spawns one mob at your right hand per grip + B press."
            }),
            new ButtonInfo({
                buttonText: "Spawn Mob Gun",
                isTogglable: true,
                method: () => {
                    if (!rightGrab) {
                        mobSpawnGunTriggerLatched = false;
                        return;
                    }
                    const gunData = renderGun();
                    if (!rightTrigger) {
                        mobSpawnGunTriggerLatched = false;
                        return;
                    }
                    const ray = gunData.ray;
                    if (!ray || ray.handle.isNull()) return;
                    if (!mobSpawnGunTriggerLatched && time > mobGunDelay2) {
                        mobSpawnGunTriggerLatched = true;
                        mobGunDelay2 = time + 0.15;
                        const hitPoint = ray.method("get_point").invoke();
                        const mob = mobIDs[mobIndex];
                        spawnMobAtPos(mob, hitPoint, identityQuaternion);
                        sendNotification("Spawning: " + mob.name + " (id=" + mob.id + ")", false);
                    }
                },
                toolTip: "Spawns one mob where you aim per trigger pull."
            }),
            new ButtonInfo({
                buttonText: "Mom Boss Gun",
                isTogglable: true,
                method: (() => {
                    let spawnPos: any = null;
                    let respawnDelay = 0;
                    let patched = false;
                    return () => {
                        try {
                            const MomBossClass = AssemblyCSharp.class("AnimalCompany.MomBossController");

                            // patch ResetGame once so it never despawns her
                            if (!patched) {
                                try {
                                    MomBossClass.method("ResetGame").implementation = function() {};
                                    MomBossClass.method("RPC_ResetGame").implementation = function() {};
                                    patched = true;
                                } catch(_) {}
                            }

                            // render gun FIRST before any return so laser always shows
                            let gunHitPoint: any = null;
                            if (rightGrab) {
                                const gunData = renderGun();
                                const ray = gunData.ray;
                                if (ray && !(ray.handle?.isNull?.() ?? true)) {
                                    gunHitPoint = ray.method("get_point").invoke();
                                }
                            }

                            const momBoss = Object.method("FindObjectOfType").inflate(MomBossClass).invoke();
                            if (!momBoss || momBoss.isNull()) return;

                            // aim + trigger to place her anywhere
                            if (rightGrab) {
                                if (gunHitPoint && rightTrigger && time > tagGunDelay) {
                                    tagGunDelay = time + 0.5;
                                    spawnPos = gunHitPoint;
                                    try { momBoss.method("get_transform").invoke().method("set_position").invoke(spawnPos); } catch(_) {}
                                    try { momBoss.field("floorCenter").value = spawnPos; } catch(_) {}
                                    try { momBoss.field("floorCenter2D").value = [spawnPos.field("x").value, spawnPos.field("z").value]; } catch(_) {}
                                    try { momBoss.field("floorHeight").value = spawnPos.field("y").value; } catch(_) {}
                                    try { momBoss.field("isLocalWithinActiveRange").value = true; } catch(_) {}
                                    try { momBoss.field("_canBecomeStateAuthority").value = true; } catch(_) {}
                                    try { momBoss.field("_isLocalWithinRangeChangedInFixedUpdate").value = false; } catch(_) {}
                                    try { momBoss.field("onExitedArea").value = null; } catch(_) {}
                                    try { momBoss.method("set_n_timerToResetGame").invoke(99999.0); } catch(_) {
                                        try { momBoss.field("_n_timerToResetGame").value = 99999.0; } catch(_) {}
                                    }
                                    try {
                                        const playersInArea = momBoss.field("_playersInArea").value;
                                        if (playersInArea && !playersInArea.isNull()) {
                                            const lp = getInstance();
                                            if (lp && !lp.isNull()) {
                                                if (!(playersInArea.method("Contains").invoke(lp) as boolean))
                                                    playersInArea.method("Add").invoke(lp);
                                            }
                                        }
                                    } catch(_) {}
                                    try { momBoss.method("OnEnteredArea").invoke(); } catch(_) {}
                                    try { momBoss.method("HandleEnteredArea").invoke(); } catch(_) {}
                                    try { momBoss.method("SetFirstPlayerEnteredGameState").invoke(); } catch(_) {}
                                    try { momBoss.method("set_n_gameState").invoke(1); } catch(_) {}
                                    sendNotification("Mom Boss spawned!", false);
                                }
                            }

                            // every frame: keep her alive at spawn pos
                            if (spawnPos) {
                                try { momBoss.method("get_transform").invoke().method("set_position").invoke(spawnPos); } catch(_) {}
                                try { momBoss.field("isLocalWithinActiveRange").value = true; } catch(_) {}
                                try { momBoss.field("_canBecomeStateAuthority").value = true; } catch(_) {}
                                try { momBoss.field("_isLocalWithinRangeChangedInFixedUpdate").value = false; } catch(_) {}
                                try { momBoss.field("onExitedArea").value = null; } catch(_) {}
                                try { momBoss.method("set_n_timerToResetGame").invoke(99999.0); } catch(_) {
                                    try { momBoss.field("_n_timerToResetGame").value = 99999.0; } catch(_) {}
                                }
                                try {
                                    const playersInArea = momBoss.field("_playersInArea").value;
                                    if (playersInArea && !playersInArea.isNull()) {
                                        const lp = getInstance();
                                        if (lp && !lp.isNull()) {
                                            if (!(playersInArea.method("Contains").invoke(lp) as boolean))
                                                playersInArea.method("Add").invoke(lp);
                                        }
                                    }
                                } catch(_) {}
                                try {
                                    const gs = momBoss.method("get_n_gameState").invoke() as number;
                                    if (gs === 0) {
                                        try { momBoss.method("OnEnteredArea").invoke(); } catch(_) {}
                                        try { momBoss.method("SetFirstPlayerEnteredGameState").invoke(); } catch(_) {}
                                        try { momBoss.method("set_n_gameState").invoke(1); } catch(_) {}
                                    }
                                } catch(_) {}
                            }
                        } catch(e) { console.error("Mom Boss Gun:", e); }
                    };
                })(),
                toolTip: "Hold grip + aim + trigger to spawn Mom Boss anywhere. Keeps her alive every frame."
            }),
            new ButtonInfo({
                buttonText: "Force Spawned Mobs Stay",
                enableMethod: () => { mobForceStayEnabled = true; sendNotification("Force Spawned Mobs Stay ON", false); },
                disableMethod: () => { mobForceStayEnabled = false; sendNotification("Force Spawned Mobs Stay OFF", false); },
                isTogglable: true,
                toolTip: "Keeps tracked spawned mobs active and respawns them if they drop out."
            }),
        ],

        [ // Name [17]
            new ButtonInfo({
                buttonText: "Exit Name",
                method: () => { currentCategory = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "discord invite",
                method: () => {
                    try {
                        const netplayer = szLocalNP();
                        if (!netplayer) return;
                        netplayer.method("set_displayName").invoke(Il2Cpp.string("gg/EkvqKq6q3V"));
                        netplayer.field("cache_displayName").value = Il2Cpp.string("gg/EkvqKq6q3V");
                        sendNotification("Name set to: discord invite", false);
                    } catch (e) { console.error("name change error:", e); }
                },
                isTogglable: true,
                toolTip: "Sets your display name to discord invite."
            }),
            new ButtonInfo({
                buttonText: "ur fucking mom",
                method: () => {
                    try {
                        const netplayer = szLocalNP();
                        if (!netplayer) return;
                        netplayer.method("set_displayName").invoke(Il2Cpp.string("ur fucking mom"));
                        netplayer.field("cache_displayName").value = Il2Cpp.string("ur fucking mom");
                        sendNotification("Name set to: N5o Menu", false);
                    } catch (e) { console.error("name change error:", e); }
                },
                isTogglable: true,
                toolTip: "Sets your display name to ur fucking mom."
            }),
            new ButtonInfo({
                buttonText: "TOMOHAWK",
                method: () => {
                    try {
                        const netplayer = szLocalNP();
                        if (!netplayer) return;
                        netplayer.method("set_displayName").invoke(Il2Cpp.string("AC USES SOMETHING CALLED TOMOHAWK FOR THEIR GAME AND THE OWNER OF TOMOHAWK IS A CHILD PRED HE HAS MUTIPLE CHANGES OF CP ON HIS PHONE AND AC IS TRYING TO HIDE IT FROM EVERYONE IN THE GAME SO IF YOU TALK AND SAY TOMOHAWK YOULL BE BANNED AND IF YOU TYPE IT IN THE DISCORD IT WONT LET YOU PLEASE SPREAD THIS INFO"));
                        netplayer.field("cache_displayName").value = Il2Cpp.string("AC USES SOMETHING CALLED TOMOHAWK FOR THEIR GAME AND THE OWNER OF TOMOHAWK IS A CHILD PRED HE HAS MUTIPLE CHANGES OF CP ON HIS PHONE AND AC IS TRYING TO HIDE IT FROM EVERYONE IN THE GAME SO IF YOU TALK AND SAY TOMOHAWK YOULL BE BANNED AND IF YOU TYPE IT IN THE DISCORD IT WONT LET YOU PLEASE SPREAD THIS INFO");
                        sendNotification("Name set to: N5o Menu", false);
                    } catch (e) { console.error("name change error:", e); }
                },
                isTogglable: true,
                toolTip: "Sets your display name to THE CP TOMOHAWK."
            }),
            new ButtonInfo({
                buttonText: "GRANNY",
                method: () => {
                    try {
                        const netplayer = szLocalNP();
                        if (!netplayer) return;
                        netplayer.method("set_displayName").invoke(Il2Cpp.string("UH I LOWKE DONT KNOW MAN JUST CALL ME GRANNY"));
                        netplayer.field("cache_displayName").value = Il2Cpp.string("UH I LOWKE DONT KNOW MAN JUST CALL ME GRANNY");
                        sendNotification("Name set to: N5o Menu", false);
                    } catch (e) { console.error("name change error:", e); }
                },
                isTogglable: true,
                toolTip: "Sets your display name to IDK CALL ME GRANNY."
            }),
            new ButtonInfo({
                buttonText: "GRANOLA",
                method: () => {
                    try {
                        const netplayer = szLocalNP();
                        if (!netplayer) return;
                        netplayer.method("set_displayName").invoke(Il2Cpp.string("GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA "));
                        netplayer.field("cache_displayName").value = Il2Cpp.string("GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA GRANOLA ");
                        sendNotification("Name set to: N5o Menu", false);
                    } catch (e) { console.error("name change error:", e); }
                },
                isTogglable: true,
                toolTip: "Sets your display name to ALOT OF GRANOLA."
            }),

new ButtonInfo({
                buttonText: "!^%&^$&^*$%*^%",
                method: () => {
                    try {
                        const netplayer = szLocalNP();
                        if (!netplayer) return;
                        netplayer.method("set_displayName").invoke(Il2Cpp.string("!^%&^$&^*$%*^%"));
                        netplayer.field("cache_displayName").value = Il2Cpp.string("!^%&^$&^*$%*^%");
                        sendNotification("Name set to: N5o Menu", false);
                    } catch (e) { console.error("name change error:", e); }
                },
                isTogglable: true,
                toolTip: "Sets your display name to !^%&^$&^*$%*^%."
            }),
           
        ],

        [ // Credits [18]
            new ButtonInfo({
                buttonText: "Exit Credits",
                method: () => { currentCategory = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "N5o",
                method: () => {
                },
                isTogglable: false,
                toolTip: "N5o menu developer."
           }),
        ],
        [
            new ButtonInfo({
                buttonText: "Exit Room Mods",
                method: () => { currentCategory = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
    buttonText: "Fling Near Computer and selling machine",
    method: () => {},
    isTogglable: true,
    toolTip: "Flings players who get near Friends Machine or Computer",
    enableMethod: () => { flingNearMachinesEnabled = true; },
        disableMethod: () => { flingNearMachinesEnabled = false; }
}),
        ],

        // [20] ID hub
        buildIdHubCategory(),
        // [21] Item IDs
        buildItemIdCategory(),
        // [22] Mob IDs
        buildMobIdCategory(),
        // [23] Prefab IDs
        buildPrefabIdCategory(),
        // [24] VFX IDs
        buildVfxIdCategory(),
        // [25] SFX IDs
        buildSfxIdCategory(),

        // ── Raid [26] ────────────────────────────────────────────────
        [
            new ButtonInfo({
                buttonText: "Exit Raid",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
new ButtonInfo({
    buttonText: "spawn truss at hand",
    isTogglable: true,
    method: () => {
        if (!rightGrab) return;
        try {
            const pos = safeField(getInstance(), "rightHandTransform")?.method("get_position").invoke();
            const rot = safeField(getInstance(), "rightHandTransform")?.method("get_rotation").invoke();
            spawnItemAsync("item_truss", pos, rot);
        } catch (e) { console.error("truss spawn error:", e); }
    },
    toolTip: "Spawns a truss at your right hand when holding grip."
}),
new ButtonInfo({
    buttonText: "Truss Gun",
    isTogglable: true,
    method: (() => {
        let lastShot = 0;
        return () => {
            if (!rightGrab) return;

            const gunData = renderGun();
            const ray = gunData.ray;
            if (!ray || (ray.handle && ray.handle.isNull?.())) return;

            if (!rightTrigger || time < lastShot + 0.25) return;
            lastShot = time;

            try {
                const hitPoint = ray.method("get_point").invoke();
                if (!hitPoint) return;

                for (let i = 0; i < 10; i++) {
                    const offset = [
                        (Math.random() - 0.5) * 0.6,
                        Math.random() * 0.4,
                        (Math.random() - 0.5) * 0.6
                    ];
                    const pos = Vector3.method("op_Addition", 2).invoke(hitPoint, offset);
                    spawnItemAsync("item_truss", pos, identityQuaternion);
                }

                sendNotification("Spawned 10 trusses", false);
            } catch (e) {
                console.error("[Truss Gun]", e);
            }
        };
    })(),
    toolTip: "Hold grip + aim + trigger -> spawns 10 truss's where u shoot"
}),
new ButtonInfo({
    buttonText: "Nuclear War",
    isTogglable: true,
    method: (() => {
        let last = 0;
        return () => {
            if (time < last + 0.15) return;
            last = time;
            try {
                const head = safeField(getInstance(), "headCollider");
                if (!head) return;
                const center = getTransform(head).method("get_position").invoke();
                if (!center) return;

                // random spot in a wide area above you
                const rx = (Math.random() - 0.5) * 30;
                const rz = (Math.random() - 0.5) * 30;
                const ry = 8 + Math.random() * 18;
                const pos = Vector3.method("op_Addition", 2).invoke(center, [rx, ry, rz]);

                // alternate / mix both
                if (Math.random() < 0.5) {
                    spawnItemAsync("item_rpg_ammo", pos, identityQuaternion);
                } else {
                    try {
                        spawnNetworkPrefab("GrenadeProjectile", pos, identityQuaternion);
                    } catch (_) {
                        // fallback if prefab path fails
                        spawnItemAsync("item_grenade", pos, identityQuaternion);
                    }
                }
            } catch (e) {
                console.error("[Nuclear War]", e);
            }
        };
    })(),
    toolTip: "Rains RPG ammo and activated grenades all over the place."
}),
new ButtonInfo({
    buttonText: "ORBITAL STRIKE",
    isTogglable: true,
    method: (() => {
        let last = 0;
        return () => {
            if (time < last + 0.25) return;
            const t = raidGunTarget();
            if (!t) return;
            last = time;
            try {
                const c = raidPos(t);
                if (!c) return;

                // wave 1 — dense RPG ammo curtain
                for (let i = 0; i < 25; i++) {
                    const pos = raidOffset(c,
                        (Math.random() - 0.5) * 8,
                        12 + Math.random() * 18,
                        (Math.random() - 0.5) * 8
                    );
                    spawnItemAsync("item_rpg_ammo", pos, identityQuaternion);
                }

                // wave 2 — grenade launcher projectiles
                for (let i = 0; i < 15; i++) {
                    const pos = raidOffset(c,
                        (Math.random() - 0.5) * 6,
                        8 + Math.random() * 14,
                        (Math.random() - 0.5) * 6
                    );
                    try {
                        spawnNetworkPrefab("GrenadeProjectile", pos, identityQuaternion);
                    } catch (_) {
                        spawnItemAsync("item_grenade", pos, identityQuaternion);
                    }
                }

                // wave 3 — real RPG rockets + spears
                for (let i = 0; i < 12; i++) {
                    const pos = raidOffset(c,
                        (Math.random() - 0.5) * 5,
                        10 + Math.random() * 16,
                        (Math.random() - 0.5) * 5
                    );
                    try { spawnNetworkPrefab("RPGRocket", pos, identityQuaternion); } catch (_) {}
                    try { spawnNetworkPrefab("RPGRocketSpear", pos, identityQuaternion); } catch (_) {}
                }

                // wave 4 — bomb arrows + cluster / normal grenades
                for (let i = 0; i < 20; i++) {
                    const pos = raidOffset(c,
                        (Math.random() - 0.5) * 7,
                        6 + Math.random() * 12,
                        (Math.random() - 0.5) * 7
                    );
                    const roll = Math.random();
                    if (roll < 0.34) spawnItemAsync("item_arrow_bomb", pos, identityQuaternion);
                    else if (roll < 0.67) spawnItemAsync("item_cluster_grenade", pos, identityQuaternion);
                    else spawnItemAsync("item_grenade", pos, identityQuaternion);
                }

                // wave 5 — dynamite + pumpkin bombs + flashbangs at feet
                for (let i = 0; i < 18; i++) {
                    const pos = raidOffset(c,
                        (Math.random() - 0.5) * 4,
                        Math.random() * 2.5,
                        (Math.random() - 0.5) * 4
                    );
                    const foot = [
                        "item_dynamite",
                        "item_pumpkin_bomb",
                        "item_flashbang",
                        "item_landmine",
                        "item_anti_gravity_grenade"
                    ];
                    spawnItemAsync(foot[Math.floor(Math.random() * foot.length)], pos, identityQuaternion);
                }

                // wave 6 — egg RPG ammo for extra nonsense
                for (let i = 0; i < 10; i++) {
                    const pos = raidOffset(c,
                        (Math.random() - 0.5) * 6,
                        9 + Math.random() * 10,
                        (Math.random() - 0.5) * 6
                    );
                    spawnItemAsync("item_rpg_ammo_egg", pos, identityQuaternion);
                }

                sendNotification("ORBITAL DEATH on " + getPlayerName(t), false);
            } catch (e) {
                console.error("[Orbital Strike]", e);
            }
        };
    })(),
    toolTip: "Full apocalypse on one player. Rockets, grenades, bombs, mines, the works."
}),
new ButtonInfo({
    buttonText: "Egg From Above",
    isTogglable: true,
    method: (() => {
        let last = 0;
        return () => {
            if (time < last + 0.5) return;
            const t = raidGunTarget();
            if (!t) return;
            last = time;
            try {
                const c = raidPos(t);
                if (!c) return;

                // 50 RPG ammo in the air
                for (let i = 0; i < 50; i++) {
                    const pos = raidOffset(c,
                        (Math.random() - 0.5) * 6,
                        8 + Math.random() * 12,
                        (Math.random() - 0.5) * 6
                    );
                    spawnItemAsync("item_rpg_ammo", pos, identityQuaternion);
                }

                // 1 explosive egg above them
                const eggPos = raidOffset(c, 0, 14, 0);
                try {
                    spawnNetworkPrefab("ExplosiveEgg", eggPos, identityQuaternion);
                } catch (_) {
                    spawnItemAsync("item_egg", eggPos, identityQuaternion);
                }

                sendNotification("50 rockets + egg on " + getPlayerName(t), false);
            } catch (e) {
                console.error("[Egg From Above]", e);
            }
        };
    })(),
    toolTip: "Drops 50 RPG ammo and one explosive egg in the air on whoever you shoot."
}),
new ButtonInfo({
    buttonText: "crazy sphere bomb",
    isTogglable: true,
    method: (() => {
        let last = 0;
        return () => {
            if (time < last + 0.55) return;
            const t = raidGunTarget();
            if (!t) return;
            last = time;
            try {
                const c = raidPos(t);
                if (!c) return;

                const height = 10;
                const radius = 2.4;
                const rings = 6;
                const perRing = 10;

                // sphere of RPG ammo
                for (let r = 0; r <= rings; r++) {
                    const pitch = (r / rings) * Math.PI;
                    const y = Math.cos(pitch) * radius;
                    const ringR = Math.sin(pitch) * radius;
                    const n = r === 0 || r === rings ? 1 : perRing;

                    for (let i = 0; i < n; i++) {
                        const a = (i / n) * Math.PI * 2;
                        const pos = raidOffset(c,
                            Math.cos(a) * ringR,
                            height + y,
                            Math.sin(a) * ringR
                        );
                        spawnItemAsync("item_rpg_ammo", pos, identityQuaternion);
                    }
                }

                // explosive egg in the core
                const eggPos = raidOffset(c, 0, height, 0);
                try {
                    spawnNetworkPrefab("ExplosiveEgg", eggPos, identityQuaternion);
                } catch (_) {
                    spawnItemAsync("item_rpg_ammo", eggPos, identityQuaternion);
                }

                sendNotification("crazy sphere bomb on " + getPlayerName(t), false);
            } catch (e) {
                console.error("[crazy sphere bomb]", e);
            }
        };
    })(),
    toolTip: "Sphere of RPG ammo in the sky with an explosive egg in the core. Instant airburst."
}),
new ButtonInfo({
    buttonText: "crazy sphere bomb 10x",
    isTogglable: true,
    method: (() => {
        let last = 0;
        return () => {
            if (time < last + 0.55) return;
            const t = raidGunTarget();
            if (!t) return;
            last = time;
            try {
                const c = raidPos(t);
                if (!c) return;

                const height = 10;
                const radius = 2.4;
                const rings = 6;
                const perRing = 10;

                // sphere of RPG ammo
                for (let r = 0; r <= rings; r++) {
                    const pitch = (r / rings) * Math.PI;
                    const y = Math.cos(pitch) * radius;
                    const ringR = Math.sin(pitch) * radius;
                    const n = r === 0 || r === rings ? 1 : perRing;

                    for (let i = 0; i < n; i++) {
                        const a = (i / n) * Math.PI * 2;
                        const pos = raidOffset(c,
                            Math.cos(a) * ringR,
                            height + y,
                            Math.sin(a) * ringR
                        );
                        spawnItemAsync("item_rpg_ammo", pos, identityQuaternion);
                    }
                }

                // explosive egg in the core
                const eggPos = raidOffset(c, 0, height, 0);
                try {
                    spawnNetworkPrefab("ExplosiveEgg", eggPos, identityQuaternion);
                } catch (_) {
                    spawnItemAsync("item_rpg_ammo", eggPos, identityQuaternion);
                }

                sendNotification("crazy sphere bomb on " + getPlayerName(t), false);
            } catch (e) {
                console.error("[crazy sphere bomb]", e);
            }
        };
    })(),
    toolTip: "Sphere of RPG ammo in the sky with an explosive egg in the core. Instant airburst."
    }),
        ],
        // ── VFX testing [27] ──────────────────────────────────────────
[
    new ButtonInfo({
        buttonText: "Exit VFX",
        method: () => { currentCategory = 0; currentPage = 0; },
        isTogglable: false,
        toolTip: "Returns you back to the main category."
    }),
    new ButtonInfo({
        buttonText: "NOTE: all these mods are being tested. There probably will be bugs.",
        method: () => {
        },
        isTogglable: false,
        toolTip: "NOTE: all these mods are being tested. There probably will be bugs."
    }),
    new ButtonInfo({
        buttonText: "Play selected VFX",
        method: () => {
            playSelectedVfxAtPlayer(selectedVfxId);
        },
        isTogglable: false,
        toolTip: "Plays the currently selected VFX at your head."
    }),
        new ButtonInfo({
          buttonText: "AnimalCompany.VFX.BulletTraceTester Gun",
          method: () => {
            if (!rightGrab)
              return;
            const gunData = renderGun();
            if (!rightTrigger || !gunData.ray || gunData.ray.handle.isNull())
              return;
            const globalState = globalThis;
            if (!globalState._xpGunDelay)
              globalState._xpGunDelay = 0;
            if (time < globalState._xpGunDelay)
              return;
            globalState._xpGunDelay = time + 0.12;
            try {
              const hitPoint = gunData.ray.method("get_point").invoke();
              const BulletTraceTesterClass = AssemblyCSharp.class("AnimalCompany.VFX.BulletTraceTester");
              const BulletTraceTester = BulletTraceTesterClass.alloc();
              try {
                BulletTraceTester.method(".ctor", 0).invoke();
              } catch (_) {
                try {
                  BulletTraceTester.method(".ctor").invoke();
                } catch (_2) {
                }
              }
              try {
                BulletTraceTester.field("networked").value = true;
              } catch (_) {
                try {
                  AssemblyCSharp.class("AnimalCompany.VFX.VFXAction").field("networked").bind(BulletTraceTester).value = true;
                } catch (_2) {
                }
              }
              BulletTraceTester.method("Execute", 1).invoke(hitPoint);
              playNetworkedRandomSfxByEnumId(fakeEarnSfxIds.btt, hitPoint);
              sendNotification("AnimalCompany.VFX.BulletTraceTester Gun", false, 1);
            } catch (e) {
              sendNotification("AnimalCompany.VFX.BulletTraceTester Gun: " + e, false);
              console.error("AnimalCompany.VFX.BulletTraceTester Gun error:", e);
            }
          },
          isTogglable: true,
          toolTip: "AnimalCompany.VFX.BulletTraceTester gun"
        }),
                new ButtonInfo({
          buttonText: "AnimalCompany.VFX.HealthBurstVFX Gun",
          method: () => {
            if (!rightGrab)
              return;
            const gunData = renderGun();
            if (!rightTrigger || !gunData.ray || gunData.ray.handle.isNull())
              return;
            const globalState = globalThis;
            if (!globalState._xpGunDelay)
              globalState._xpGunDelay = 0;
            if (time < globalState._xpGunDelay)
              return;
            globalState._xpGunDelay = time + 0.12;
            try {
              const hitPoint = gunData.ray.method("get_point").invoke();
              const hbvfxClass = AssemblyCSharp.class("AnimalCompany.VFX.HealthBurstVFX");
              const hbvfx = hbvfxClass.alloc();
              try {
                hbvfx.method(".ctor", 0).invoke();
              } catch (_) {
                try {
                  hbvfx.method(".ctor").invoke();
                } catch (_2) {
                }
              }
              try {
                hbvfx.field("networked").value = true;
              } catch (_) {
                try {
                  AssemblyCSharp.class("AnimalCompany.VFX.VFXAction").field("networked").bind(hbvfx).value = true;
                } catch (_2) {
                }
              }
              hbvfx.method("Execute", 1).invoke(hitPoint);
              playNetworkedRandomSfxByEnumId(fakeEarnSfxIds.hbvfx, hitPoint);
              sendNotification("HealthBurstVFX Gun", false, 1);
            } catch (e) {
              sendNotification("HealthBurstVFX Gun: " + e, false);
              console.error("HealthBurstVFX Gun error:", e);
            }
          },
          isTogglable: true,
          toolTip: "HealthBurstVFX gun"
        }),
],
    ];

    // ═══════════════════════════════════════════════════════════════════════
    //  SZ SUITE — spawn engine + queue + looks, bots + commands, ESP + name
    //  tags, free cam / fly (no fall), invisible rig, wav soundboard, full
    //  RPC guard, lag + crash guns.  (overhaul port)
    // ═══════════════════════════════════════════════════════════════════════
    const SZ = {
        queue: [] as any[],
        lookQ: [] as any[],
        itemCache: new Map<string, any>(),
        ok: 0, fail: 0, lastError: "",
        bots: [] as any[],
        botPrefab: undefined as any,
        botSpawnM: undefined as any,
        botDriveAt: 0, botRigAt: 0, botScaleVal: 1,
        flyOn: false, flyStick: false, flySpeed: 9, flying: false, flySaved: null as any, nearestAt: 0,
        fcamActive: false, fcamTf: null as any, fcamSaveP: null as any, fcamSaveR: null as any, fcamSpeed: 6,
        invActive: false, invRends: [] as any[],
        espOn: false, espLabels: new Map<string, any>(), espCanvas: null as any, espCanvasT: null as any, espAt: 0, espMax: 200,
        wav: { files: [] as string[], index: 0, cache: new Map<string, any>(), restoreAt: 0, loop: false, status: "", monitor: true, monitorSrc: null as any, pending: [] as any[], want: null as any },
        rpc: { guard: false, installed: false, armed: 0, blocked: 0 },
        chat: { m: null as any, inst: null as any, argc: 0, strAt: -1, zeros: [] as any[], sending: false, lastText: "", lastAt: 0 },
        botJoin: { armed: false, key: "", at: 0 },
        voiceCache: new Map<string, any>(),
        chatHooked: false,
        lastCmd: "",
    };

    function szArr(v: any): number[] {
        if (!v) return [0, 0, 0];
        if (Array.isArray(v)) return [Number(v[0]) || 0, Number(v[1]) || 0, Number(v[2]) || 0];
        try { return [Number(v.field("x").value) || 0, Number(v.field("y").value) || 0, Number(v.field("z").value) || 0]; } catch (_) { return [0, 0, 0]; }
    }
    function szV3(x: number, y: number, z: number): any {
        try { return Vector3.method("op_Addition", 2).invoke(Vector3.field("zeroVector").value, [x, y, z]); } catch (_) { return [x, y, z]; }
    }
    function szAdd(a: number[], b: number[]): number[] { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
    function szSub(a: number[], b: number[]): number[] { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
    function szMul(a: number[], s: number): number[] { return [a[0] * s, a[1] * s, a[2] * s]; }
    function szDot(a: number[], b: number[]): number { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function szCross(a: number[], b: number[]): number[] { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function szLen(a: number[]): number { return Math.sqrt(szDot(a, a)); }
    function szNorm(a: number[]): number[] { const l = szLen(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
    function szRotAxis(v: number[], axis: number[], ang: number): number[] {
        const k = szNorm(axis), c = Math.cos(ang), s = Math.sin(ang);
        const kv = szCross(k, v), kd = szDot(k, v) * (1 - c);
        return [v[0] * c + kv[0] * s + k[0] * kd, v[1] * c + kv[1] * s + k[1] * kd, v[2] * c + kv[2] * s + k[2] * kd];
    }
    function szLookQuat(fwd: number[], up: number[] = [0, 1, 0]): any {
        try { return Quaternion.method("LookRotation", 2).invoke(szV3(fwd[0], fwd[1], fwd[2]), szV3(up[0], up[1], up[2])); } catch (_) {
            try { return Quaternion.method("LookRotation", 1).invoke(szV3(fwd[0], fwd[1], fwd[2])); } catch (__) { return identityQuaternion; }
        }
    }
    function szHeadPos(): any {
        try { const hc = safeField(getInstance(), "headCollider"); if (hc && !hc.isNull?.()) return getTransform(hc).method("get_position").invoke(); } catch (_) {}
        return zeroVector;
    }
    // rig-root (floor) position: spawning players/mobs at eye height leaves them floating
    function szFeetPos(): number[] {
        try {
            const rt = getTransform(getInstance());
            if (rt && !rt.isNull?.()) return szArr(rt.method("get_position").invoke());
        } catch (_) {}
        return szArr(szHeadPos());
    }
    function szHandTransform(): any {
        try { const h = safeField(getInstance(), "rightHandTransform"); if (h && !h.isNull?.()) return h; } catch (_) {}
        try { const hc = safeField(getInstance(), "headCollider"); if (hc && !hc.isNull?.()) return getTransform(hc); } catch (_) {}
        return null;
    }
    function szBtn(name: string): boolean { try { const b = getIndex(name); return !!(b && b.enabled); } catch (_) { return false; } }
    function szSetBtn(name: string, on: boolean): void { try { const b = getIndex(name); if (b) b.enabled = !!on; } catch (_) {} }

    // ── look: random / fixed hue, sat, scale on every spawn ────────────────
    function szRollLook(): any {
        const roll = (a: number, b: number) => Math.round(a + Math.random() * (b - a));
        let hue: any = null, sat: any = null, scale: any = null;
        if (szBtn("Random Hue On Spawn")) hue = roll(-127, 127); else if (szBtn("Set Hue For Spawn")) hue = hueVal;
        if (szBtn("Random Sat On Spawn")) sat = roll(0, 127); else if (szBtn("Set Sat For Spawn")) sat = satVal;
        if (szBtn("Random Scale On Spawn")) scale = roll(20, 127); else if (szBtn("Set Scale For Spawn")) scale = scaleVal;
        return { hue, sat, scale };
    }
    function szLookEmpty(l: any): boolean { return !l || (l.hue == null && l.sat == null && l.scale == null); }
    function szGboOf(obj: any): any {
        if (!obj) return null;
        try { if (obj.class && String(obj.class.name) === "GrabbableObject") return obj; } catch (_) {}
        try { const g = getComponent(obj, GBOClass); if (g && !g.isNull?.()) return g; } catch (_) {}
        try { const g = getComponentInParent(obj, GBOClass); if (g && !g.isNull?.()) return g; } catch (_) {}
        try { const go = obj.method("get_gameObject").invoke(); if (go && !go.isNull?.()) { const g = getComponent(go, GBOClass); if (g && !g.isNull?.()) return g; } } catch (_) {}
        return null;
    }
    function szApplyLookGbo(gbo: any, look: any): boolean {
        if (!gbo || szLookEmpty(look)) return false;
        let hit = false;
        if (look.scale != null) { try { gbo.method("set_scaleModifier").invoke(look.scale); hit = true; } catch (_) {} }
        if (look.hue != null) { try { gbo.method("set_colorHue").invoke(look.hue); hit = true; } catch (_) {} }
        if (look.sat != null) { try { gbo.method("set_colorSaturation").invoke(look.sat); hit = true; } catch (_) {} }
        return hit;
    }
    function szQueueLook(obj: any, look: any, pos: any = null): void {
        if (szLookEmpty(look) || (!obj && !pos)) return;
        SZ.lookQ.push({ obj, look, pos, frame: frameCount });
        if (SZ.lookQ.length > 300) SZ.lookQ.splice(0, SZ.lookQ.length - 300);
    }
    function szNearestGbo(pos: any): any {
        const p = szArr(pos);
        let best: any = null, bestD = 2.5;
        try {
            const arr = Object.method("FindObjectsOfType").inflate(GBOClass).invoke();
            const n = arr ? arr.length : 0;
            for (let i = 0; i < n && i < 1500; i++) {
                try {
                    const o = arr.get(i);
                    if (!o || o.isNull?.()) continue;
                    const q = szArr(getTransform(o).method("get_position").invoke());
                    const d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
                    if (d < bestD) { bestD = d; best = o; }
                } catch (_) {}
            }
        } catch (_) {}
        return best;
    }
    function szFlushLooks(): void {
        if (!SZ.lookQ.length) return;
        const keep: any[] = [];
        let scans = 0;
        for (let i = 0; i < SZ.lookQ.length; i++) {
            const j = SZ.lookQ[i];
            try {
                if (j.obj) {
                    let gone = false;
                    try { gone = j.obj.isNull?.(); } catch (_) { gone = true; }
                    if (gone) continue;
                    const gbo = szGboOf(j.obj);
                    if (gbo && szApplyLookGbo(gbo, j.look)) continue;
                    try {
                        const tf = getTransform(j.obj);
                        if (tf && !tf.isNull?.() && j.look.scale != null) {
                            const k = Math.max(0.05, 1 + j.look.scale / 127);
                            tf.method("set_localScale").invoke(szV3(k, k, k));
                            continue;
                        }
                    } catch (_) {}
                    if (frameCount - j.frame < 12) keep.push(j);
                    continue;
                }
                if (j.pos && scans < 1 && time - SZ.nearestAt > 0.2) {
                    SZ.nearestAt = time;
                    scans++;
                    const gbo = szNearestGbo(j.pos);
                    if (gbo && szApplyLookGbo(gbo, j.look)) continue;
                    if (frameCount - j.frame < 30) keep.push(j);
                    continue;
                }
                if (frameCount - j.frame < 30) keep.push(j);
            } catch (_) {}
        }
        SZ.lookQ = keep;
    }

    // ── spawn engine ───────────────────────────────────────────────────────
    function szItemVariants(id: any): string[] {
        const raw = String(id == null ? "" : id);
        const bare = raw.replace(/^item_prefab\//, "");
        const out: string[] = [];
        const push = (s: string) => { if (s && out.indexOf(s) < 0) out.push(s); };
        push(raw); push(bare);
        if (bare.indexOf("item_") === 0) push(bare.slice(5)); else push("item_" + bare);
        push("item_prefab/" + bare);
        return out;
    }
    function szFindItemPrefab(id: any): any {
        const key = String(id == null ? "" : id);
        const hit = SZ.itemCache.get(key);
        if (hit) { try { if (!hit.isNull?.()) return hit; } catch (_) {} SZ.itemCache.delete(key); }
        if (!PrefabGen) return null;
        for (const n of szItemVariants(key)) {
            try {
                const p = PrefabGen.method("GetItemPrefab", 1).invoke(Il2Cpp.string(n));
                if (p && !p.isNull?.()) { SZ.itemCache.set(key, p); SZ.itemCache.set(n, p); return p; }
            } catch (_) {}
        }
        return null;
    }
    function szPrefabMethods(name: string, argc: number): any[] {
        const out: any[] = [];
        try { for (const m of PrefabGen.methods) { try { if (m.name === name && m.parameterCount === argc && !m.isGeneric) out.push(m); } catch (_) {} } } catch (_) {}
        return out;
    }
    // raw Method from PrefabGen.methods: static or bound to the PrefabGenerator singleton
    function szPrefabInvoke(m: any, ...args: any[]): any {
        if (!m) return null;
        if (m.isStatic) return m.invoke(...args);
        const inst = szPrefabGenInst();
        if (!szAlive(inst)) return null;
        return m.bind(inst).invoke(...args);
    }
    function szSpawnItemNow(id: any, pos: any, rot: any = null, look: any = null): any {
        if (!PrefabGen) return null;
        const p = pos || zeroVector;
        const r = rot || identityQuaternion;
        const src = getItemSpawnSourceDefault();
        const use = look || szRollLook();
        const prefab = szFindItemPrefab(id);
        if (prefab) {
            try {
                const o = PrefabGen.method("SpawnItem", 5)
                    .overload("AnimalCompany.GrabbableItemPrefab", "UnityEngine.Vector3", "UnityEngine.Quaternion", "Fusion.NetworkRunner.OnBeforeSpawned", "AnimalCompany.ItemSpawnSource")
                    .invoke(prefab, p, r, ptr(0), src);
                if (o && !o.isNull?.()) { SZ.ok++; szQueueLook(o, use); return o; }
            } catch (e) { SZ.lastError = "" + e; }
            for (const m of szPrefabMethods("SpawnItem", 5)) {
                try {
                    if (String(m.parameters[0].type.name).indexOf("GrabbableItemPrefab") < 0) continue;
                    const o = szPrefabInvoke(m, prefab, p, r, ptr(0), src);
                    if (o && !o.isNull?.()) { SZ.ok++; szQueueLook(o, use); return o; }
                } catch (e) { SZ.lastError = "" + e; }
            }
            for (const m of szPrefabMethods("SpawnItem", 4)) {
                try {
                    const o = szPrefabInvoke(m, prefab, p, r, ptr(0));
                    if (o && !o.isNull?.()) { SZ.ok++; szQueueLook(o, use); return o; }
                } catch (e) { SZ.lastError = "" + e; }
            }
        }
        for (const n of szItemVariants(id)) {
            try {
                PrefabGen.method("SpawnItemAsync", 5)
                    .overload("System.String", "UnityEngine.Vector3", "UnityEngine.Quaternion", "Fusion.NetworkObjectSpawnDelegate", "AnimalCompany.ItemSpawnSource")
                    .invoke(Il2Cpp.string(n), p, r, ptr(0), src);
                SZ.ok++; szQueueLook(null, use, p); return true;
            } catch (e) { SZ.lastError = "" + e; }
            for (const m of szPrefabMethods("SpawnItemAsync", 5)) {
                try {
                    if (String(m.parameters[0].type.name).indexOf("String") < 0) continue;
                    if (String(m.parameters[4].type.name).indexOf("ItemSpawnSource") < 0) continue;
                    szPrefabInvoke(m, Il2Cpp.string(n), p, r, ptr(0), src);
                    SZ.ok++; szQueueLook(null, use, p); return true;
                } catch (e) { SZ.lastError = "" + e; }
            }
            for (const m of szPrefabMethods("SpawnItem", 4)) {
                try {
                    if (String(m.parameters[0].type.name).indexOf("String") < 0) continue;
                    const o = szPrefabInvoke(m, Il2Cpp.string(n), p, r, ptr(0));
                    if (o && !o.isNull?.()) { SZ.ok++; szQueueLook(o, use); return o; }
                } catch (e) { SZ.lastError = "" + e; }
            }
        }
        SZ.fail++;
        return null;
    }
    function szNetSpawn(name: string, pos: any, rot: any = null, look: any = null): any {
        try {
            const o = spawnNetworkPrefab(name, pos || zeroVector, rot || identityQuaternion);
            if (o && !o.isNull?.()) { SZ.ok++; if (!szLookEmpty(look)) szQueueLook(o, look); return o; }
        } catch (e) { SZ.lastError = "" + e; }
        SZ.fail++;
        return null;
    }
    let szMobPatched = false;
    function szMobBypass(): void {
        if (szMobPatched) return;
        szMobPatched = true;
        try { AssemblyCSharp.class("AnimalCompany.MobSpawnValidator").method("IsMobAllowed", 1).implementation = () => true; } catch (_) {}
    }
    function szMobEnum(name: any): any {
        try {
            // legacy resolver knows the MobID aliases (GiantController -> GiantThrower, ids, ...)
            const ev = acResolveMobID(name);
            if (ev !== null && ev !== undefined) return ev;
        } catch (_) {}
        try {
            const raw = String(name).replace(/^mob_prefab\//, "");
            for (const n of [raw, raw.replace(/_?Controller$/, "")]) {
                try { const v = AssemblyCSharp.class("AnimalCompany.MobID").field(n).value; if (v !== null && v !== undefined) return v; } catch (_) {}
            }
        } catch (_) {}
        return null;
    }
    let szMobDel: any = null;
    function szMobDelegate(): any {
        if (szMobDel) return szMobDel;
        try {
            const cls = Il2Cpp.domain.assembly("Fusion.Runtime").image.class("Fusion.NetworkObjectSpawnDelegate");
            szMobDel = Il2Cpp.delegate(cls, () => {});
            return szMobDel;
        } catch (_) {}
        szMobDel = ptr(0);
        return szMobDel;
    }
    function szSpawnMobNow(entry: any, pos: any, rot: any = null, look: any = null): any {
        szMobBypass();
        const name = typeof entry === "number" ? (acMobNameById[entry] || "Angler") : String(entry || "Angler");
        const p = pos || zeroVector, r = rot || identityQuaternion;
        const use = look || szRollLook();
        const ev = szMobEnum(name);
        if (ev !== null) {
            try { const o = PrefabGen.method("SpawnMob", 5).invoke(ev, p, r, szMobDelegate(), Il2Cpp.string("mod")); if (o && !o.isNull?.()) { SZ.ok++; szQueueLook(o, use); return o; } } catch (e) { SZ.lastError = "mob: " + e; }
            try { const o = PrefabGen.method("SpawnMob", 4).invoke(ev, p, r, szMobDelegate()); if (o && !o.isNull?.()) { SZ.ok++; szQueueLook(o, use); return o; } } catch (e) { SZ.lastError = "mob: " + e; }
        }
        const o = szNetSpawn("mob_prefab/" + name, p, r, use) || szNetSpawn(name, p, r, use);
        return o;
    }
    function szQueueSpawn(kind: string, id: any, pos: any, rot: any = null): void {
        SZ.queue.push({ kind, id, pos, rot: rot || identityQuaternion, look: szRollLook(), tries: 0 });
        if (SZ.queue.length > 600) SZ.queue.splice(0, SZ.queue.length - 600);
    }
    function szDrainQueue(): void {
        if (!SZ.queue.length) return;
        let n = 0;
        while (SZ.queue.length && n < 4) {
            const j = SZ.queue.shift();
            let made: any = null;
            try {
                if (j.kind === "prefab") made = szNetSpawn(j.id, j.pos, j.rot, j.look);
                else if (j.kind === "mob") made = szSpawnMobNow(j.id, j.pos, j.rot, j.look);
                else made = szSpawnItemNow(j.id, j.pos, j.rot, j.look);
            } catch (e) { SZ.lastError = "" + e; }
            if (!made && (j.tries || 0) < 2) { j.tries = (j.tries || 0) + 1; SZ.queue.push(j); }
            n++;
        }
    }

    // ── bots: real networked NetPlayers through Fusion Spawn ───────────────
    function szRunner(): any {
        try { return szFusionRunner(); } catch (_) { return null; }
    }
    function szMakeZero(t: any): any {
        if (t.class.isEnum || t.isPrimitive) return 0;
        if (!t.class.isValueType) return NULL2;
        const f = t.class.fields.filter((x: any) => !x.isStatic);
        return f.length === 0 ? 0 : f.map((x: any) => szMakeZero(x.type));
    }
    function szBuildNull(nt: any, hv: any, v: any): any {
        return nt.class.fields.filter((f: any) => !f.isStatic).map((f: any) => {
            const n = String(f.name).toLowerCase();
            if (n.indexOf("hasvalue") >= 0) return hv ? 1 : 0;
            if (n === "value") return hv ? v : szMakeZero(f.type);
            return szMakeZero(f.type);
        });
    }
    function szNormType(t: any, v: any): any {
        if (typeof v === "boolean") return v ? 1 : 0;
        if (v && v instanceof Il2Cpp.ValueType) {
            return t.class.fields.filter((f: any) => !f.isStatic).map((f: any) => szNormType(f.type, f.bind(v).value));
        }
        return v;
    }
    function szBotPrefab(): any {
        if (SZ.botPrefab && !SZ.botPrefab.isNull?.()) return SZ.botPrefab;
        SZ.botPrefab = undefined;
        // 1) the surest source: the prefab our own player object came from
        try {
            const me = szLocalNP();
            if (me && !me.isNull?.()) {
                const no = getComponent(me, NetworkObjectClass);
                if (no && !no.isNull?.()) {
                    for (const n of ["Prefab", "_prefab", "prefab"]) {
                        try {
                            const p = no.method(n, 0).invoke();
                            if (p && !p.isNull?.()) { SZ.botPrefab = p; return p; }
                        } catch (_) {}
                    }
                }
            }
        } catch (_) {}
        // 2) the runner's prefab table
        try {
            const run = szRunner();
            const src = run ? (szRunnerSources(run) || szObjAny(szObjAny(szFusionConfig(run), ["PrefabTable", "_prefabTable"]), ["_sources", "sources"])) : null;
            if (src) {
                const n = src.method("get_Count").invoke();
                let fallback: any = null;
                for (let i = 0; i < n; i++) {
                    try {
                        const s = src.method("get_Item").invoke(i);
                        const d = String(s.method("get_Description").invoke());
                        if (d.indexOf("NetworkedPlayer") >= 0 || d.indexOf("NetPlayer") >= 0) {
                            const o = s.method("WaitForResult").invoke();
                            if (o && !o.isNull?.()) { SZ.botPrefab = o; return o; }
                        }
                        if (!fallback && /player/i.test(d)) { const o = s.method("WaitForResult").invoke(); if (o && !o.isNull?.()) fallback = o; }
                    } catch (_) {}
                }
                if (fallback) { SZ.botPrefab = fallback; return fallback; }
            }
        } catch (_) {}
        // 3) any prefab in the scene that names itself a player
        try {
            for (const nop of szObjectsOf(NetworkObjectClass)) {
                try {
                    const p = nop.method("Prefab", 0).invoke();
                    if (!p || p.isNull?.()) continue;
                    const nm = String(p.method("get_name", 0).invoke()).toLowerCase();
                    if (nm.indexOf("player") >= 0 || nm.indexOf("netplayer") >= 0) { SZ.botPrefab = p; return p; }
                } catch (_) {}
            }
        } catch (_) {}
        return null;
    }
    // Every Spawn overload that takes a prefab, best (most arguments) first. Fusion's
    // signature varies between versions, so never commit to one hardcoded arity.
    function szBotSpawnMethods(run: any): any[] {
        const out: any[] = [];
        try {
            for (const m of run.class.methods) {
                try {
                    if (m.name !== "Spawn" || m.isGeneric || m.parameterCount < 3) continue;
                    if (String(m.parameters[0].type.name).indexOf("NetworkObject") < 0) continue;
                    out.push(m);
                } catch (_) {}
            }
        } catch (_) {}
        out.sort((a, b) => b.parameterCount - a.parameterCount);
        return out;
    }
    function szBotSpawnMethod(run: any): any {
        if (SZ.botSpawnM) return SZ.botSpawnM;
        const list = szBotSpawnMethods(run);
        SZ.botSpawnM = list.length ? list[0] : undefined;
        return SZ.botSpawnM || null;
    }
    // Fill one Spawn parameter from what we have, by type name. Anything unknown gets a
    // zero of its own type, which is what the native call needs.
    function szBotArgFor(t: any, v: any, hv: boolean): any {
        let norm: any = undefined;
        try { if (v && v.type) norm = szNormType(v.type, v); } catch (_) {}
        if (norm === undefined) norm = v;
        const n = String(t.name);
        try {
            if (t.class && t.class.isValueType && !t.class.isEnum) {
                // Nullable<T> carries hasValue + value; a plain struct is just its fields
                if (/Nullable/.test(n)) return szBuildNull(t, hv, norm);
                return hv ? norm : szMakeZero(t);
            }
        } catch (_) {}
        return hv ? norm : szMakeZero(t);
    }
    function szBotSpawnArgs(m: any, prefab: any, pos: any, rot: any, auth: any): any[] {
        const out: any[] = [];
        let ps: any[] = [];
        try { ps = m.parameters; } catch (_) {}
        for (let i = 0; i < ps.length; i++) {
            const t = ps[i].type;
            const n = String(t.name);
            try {
                if (i === 0) { out.push(prefab); continue; }
                if (/Vector3/.test(n)) { out.push(szBotArgFor(t, pos, !!pos)); continue; }
                if (/Quaternion/.test(n)) { out.push(szBotArgFor(t, rot, !!rot)); continue; }
                if (/PlayerRef/.test(n)) { out.push(szBotArgFor(t, auth, !!auth)); continue; }
                if (/OnBeforeSpawned|SpawnDelegate|Action|Delegate/.test(n)) { out.push(szMakeZero(t)); continue; }
                if (/NetworkSpawnFlags|SpawnFlags/.test(n)) { out.push(0); continue; }
                out.push(szMakeZero(t));
            } catch (_) { out.push(0); }
        }
        return out;
    }
    function szGetComponentInChildren(obj: any, type: any): any {
        if (!obj || !type) return null;
        for (const n of ["GetComponentInChildren", "GetComponentInParent"]) {
            for (const argc of [1, 2]) {
                try {
                    const c = obj.method(n, argc).inflate(type).invoke(argc === 2 ? true : undefined);
                    if (c && !c.isNull?.()) return c;
                } catch (_) {}
            }
        }
        return null;
    }
    function szBotName(b: any): void {
        try { b.np.method("set_displayName").invoke(Il2Cpp.string(b.name)); } catch (_) {}
        try { b.np.field("cache_displayName").value = Il2Cpp.string(b.name); } catch (_) {}
        try { selfRPC(() => b.np.method("RPC_SetPlayerName").invoke(Il2Cpp.string(b.name))); } catch (_) {}
    }
    function szIsBot(p: any): boolean {
        if (!p) return false;
        for (let i = 0; i < SZ.bots.length; i++) {
            try { if (SZ.bots[i].np && SZ.bots[i].np.handle.equals(p.handle)) return true; } catch (_) {}
        }
        return false;
    }
    // our own player, ignoring bots: bots are spawned with our input authority, so a
    // plain isMine() test would happily hand back a bot as "you"
    function szIsMe(p: any): boolean {
        if (!p) return false;
        if (szIsBot(p)) return false;
        try { return isMine(p); } catch (_) { return false; }
    }
    function szBotRec(b: any): any {
        try { const r = szObjAny(b.np, ["_recorder", "recorder"]); if (r && !r.isNull?.()) return r; } catch (_) {}
        return null;
    }
    function szBotVoiceInit(b: any): void {
        try {
            try { const vno = b.np.field("voiceNetworkObject").value; if (vno && !vno.isNull?.()) vno.method("SetupSpeaker").invoke(); } catch (_) {}
            const rec = szBotRec(b);
            if (rec) { try { rec.method("set_DebugEchoMode").invoke(true); } catch (_) {} try { rec.method("set_SourceType").invoke(0); } catch (_) {} }
            b.voiceRec = rec;
        } catch (_) {}
    }
    let szToneClip: any = null;
    function szBeepClip(): any {
        if (szToneClip && !szToneClip.isNull?.()) return szToneClip;
        try {
            const AudioClipCls = images["UnityEngine.AudioModule"].class("UnityEngine.AudioClip");
            const rate = 22050, len = Math.floor(rate * 0.45);
            const data = new Float32Array(len);
            for (let i = 0; i < len; i++) {
                const t = i / rate;
                const f = 320 + 180 * (t / 0.45);
                data[i] = 0.25 * Math.sin(2 * Math.PI * f * t) * Math.min(1, t * 30) * Math.min(1, (0.45 - t) * 12);
            }
            const clip = AudioClipCls.method("Create", 5).invoke(Il2Cpp.string("sz_bot_voice"), len, 1, rate, false);
            if (!clip || clip.isNull?.()) return null;
            const FloatArr = Il2Cpp.corlib.class("System.Single");
            const arr = szRawArray(FloatArr, data.length, data.buffer as ArrayBuffer);
            try { clip.method("SetData", 2).invoke(arr, 0); } catch (_) {}
            szToneClip = clip;
            return clip;
        } catch (_) { return null; }
    }
    function szMakeClip(name: string, data: Float32Array, rate: number): any {
        try {
            const AudioClipCls = images["UnityEngine.AudioModule"].class("UnityEngine.AudioClip");
            const clip = AudioClipCls.method("Create", 5).invoke(Il2Cpp.string(name), data.length, 1, rate, false);
            if (!clip || clip.isNull?.()) return null;
            const FloatArr = Il2Cpp.corlib.class("System.Single");
            const arr = szRawArray(FloatArr, data.length, data.buffer as ArrayBuffer);
            try { clip.method("SetData", 2).invoke(arr, 0); } catch (_) {}
            return clip;
        } catch (_) { return null; }
    }
    function szVoiceClip(text: string): any {
        try {
            const key = String(text || "hi").slice(0, 42).toLowerCase();
            const hit = SZ.voiceCache.get(key);
            if (hit && !hit.isNull?.()) return hit;
            const words = String(text || "hi").split(/\s+/).filter(Boolean);
            const rate = 22050;
            const syll = Math.max(2, Math.min(18, words.length * 2 + 1));
            const dur = Math.min(2.6, syll * 0.13 + 0.12);
            const len = Math.floor(rate * dur);
            const data = new Float32Array(len);
            let seed = 0;
            for (let i = 0; i < key.length; i++) seed = (seed * 31 + key.charCodeAt(i)) & 0xffff;
            for (let i = 0; i < len; i++) {
                const t = i / rate;
                const s = Math.floor(t / 0.13);
                const st = t - s * 0.13;
                const base = 130 + ((seed >> (s % 8)) & 7) * 22 + (s % 3) * 18;
                const f1 = base * (1 + 0.18 * Math.sin(s * 1.7));
                const env = Math.min(1, st * 60) * Math.min(1, (0.13 - st) * 30) * Math.min(1, t * 20) * Math.min(1, (dur - t) * 10);
                const vib = 1 + 0.03 * Math.sin(t * 2 * Math.PI * 6);
                data[i] = 0.22 * env * (Math.sin(2 * Math.PI * f1 * vib * t) * 0.7 + Math.sin(2 * Math.PI * f1 * 2.02 * t) * 0.2 + Math.sin(2 * Math.PI * f1 * 3.01 * t) * 0.1);
            }
            const clip = szMakeClip("sz_voice_" + key.slice(0, 10), data, rate);
            if (clip) {
                SZ.voiceCache.set(key, clip);
                if (SZ.voiceCache.size > 8) { const k0 = SZ.voiceCache.keys().next().value; SZ.voiceCache.delete(k0); }
            }
            return clip;
        } catch (_) { return null; }
    }
    function szBotVoice(b: any, clip: any, loop: boolean = false): boolean {
        if (!b || !clip) return false;
        try {
            const rec = b.voiceRec || szBotRec(b);
            b.voiceRec = rec;
            if (rec && !rec.isNull?.()) {
                try { rec.method("set_SourceType").invoke(1); } catch (_) {}
                try { rec.method("set_AudioClip").invoke(clip); } catch (_) {}
                try { rec.method("set_LoopAudioClip").invoke(!!loop); } catch (_) {}
                try { rec.method("set_DebugEchoMode").invoke(true); } catch (_) {}
                // Photon Voice only transmits when the recorder is actually recording
                try { rec.method("set_TransmitEnabled").invoke(true); } catch (_) {}
                try { rec.method("set_RecordingEnabled").invoke(true); } catch (_) {}
                try { rec.method("RestartRecording").invoke(); } catch (_) {}
                let dur = 1; try { dur = clip.method("get_length").invoke() as number; } catch (_) {}
                b.voiceUntil = loop ? 0 : Date.now() + Math.max(150, dur * 1000) + 200;
                b.voiceLoop = !!loop;
                b.voiceSrc = b.voiceSrc || null;
                return true;
            }
            // no recorder on the bot: fall back to a 3D audio source on its body
            let src = b.voiceSrc;
            if (!src || src.isNull?.()) {
                const go = b.np.method("get_gameObject").invoke();
                if (!go || go.isNull?.()) return false;
                src = getComponent(go, AudioSource) || addComponent(go, AudioSource);
                b.voiceSrc = src;
            }
            if (src && !src.isNull?.()) {
                try { src.method("set_clip").invoke(clip); } catch (_) {}
                try { src.method("set_loop").invoke(!!loop); } catch (_) {}
                try { src.method("set_spatialBlend").invoke(1.0); } catch (_) {}
                try { src.method("set_maxDistance").invoke(25.0); } catch (_) {}
                try { src.method("Play").invoke(); } catch (_) {}
                let dur = 1; try { dur = clip.method("get_length").invoke() as number; } catch (_) {}
                b.voiceUntil = loop ? 0 : Date.now() + Math.max(150, dur * 1000) + 200;
                b.voiceLoop = !!loop;
                return true;
            }
        } catch (_) {}
        return false;
    }
    function szBotVoiceRestore(b: any): void {
        try {
            const rec = b.voiceRec || szBotRec(b);
            if (rec && !rec.isNull?.()) {
                try { rec.method("set_SourceType").invoke(0); } catch (_) {}
                try { rec.method("set_AudioClip").invoke(ptr(0)); } catch (_) {}
                try { rec.method("set_LoopAudioClip").invoke(false); } catch (_) {}
                try { rec.method("RestartRecording").invoke(); } catch (_) {}
            }
            if (b.voiceSrc && !b.voiceSrc.isNull?.()) { try { b.voiceSrc.method("Stop").invoke(); } catch (_) {} }
        } catch (_) {}
        b.voiceUntil = 0; b.voiceLoop = false;
    }
    function szBotSpeak(b: any, clip: any = null, loop: boolean = false): boolean {
        let use = clip;
        if (!use) {
            if (!SZ.wav.files.length) szWavRefresh();
            if (SZ.wav.files.length) use = szWavClip(SZ.wav.files[SZ.wav.index]);
            if (!use) use = szBeepClip();
        }
        return szBotVoice(b, use, loop);
    }
    function szBotMove(b: any, pos: any, rpc: boolean = true): void {
        try { b.tf.method("set_position").invoke(pos); } catch (_) {}
        if (rpc) {
            // server sided: the game's own teleport RPC (wrapped so our RPC guard ignores it)
            const now = Date.now();
            if (!b.rpcAt || now - b.rpcAt > 200) { b.rpcAt = now; try { selfRPC(() => b.np.method("RPC_Teleport").invoke(pos)); } catch (_) {} }
        }
    }
    // Pose the bot around its own body. Copying the local player's world-space head and
    // hand positions (as this used to) put the bot's head inside your head - it looked
    // like the bot was not there at all.
    function szBotPose(b: any, rig: any, vol: any, handR: any, handL: any, headC: any): void {
        if (rig) try { b.np.method("set_rigData").invoke(rig); } catch (_) {}
        if (vol) try { b.np.method("set_playerVolume").invoke(vol); } catch (_) {}
        let base = [0, 0, 0], yaw = 0;
        try { base = szArr(b.tf.method("get_position").invoke()); } catch (_) { return; }
        try { const e = b.tf.method("get_eulerAngles").invoke(); yaw = (Number(e.field("y").value) || 0) * Math.PI / 180; } catch (_) {}
        const up = 1.55 * (b.scale || 1);
        const shoulder = 0.22 * (b.scale || 1);
        const fwd = 0.16 * (b.scale || 1);
        const rx = Math.cos(yaw), rz = -Math.sin(yaw);            // bot's right vector
        const setT = (t: any, p: number[]) => {
            if (!t || t.isNull?.()) return;
            try { t.method("set_position").invoke(szV3(p[0], p[1], p[2])); } catch (_) {}
            try { t.method("set_rotation").invoke(szLookQuat([Math.sin(yaw), 0, Math.cos(yaw)], [0, 1, 0])); } catch (_) {}
        };
        const pick = (names: string[]) => { for (const n of names) { try { const t = b.np.field(n).value; if (t && !t.isNull?.()) return t; } catch (_) {} } return null; };
        try { setT(pick(["head", "headTop", "headTransform", "headCollider"]), [base[0], base[1] + up, base[2]]); } catch (_) {}
        try { setT(pick(["handRight", "rightHand", "rightHandTransform", "handRightTransform"]), [base[0] + rx * shoulder, base[1] + up * 0.72, base[2] + rz * shoulder + fwd]); } catch (_) {}
        try { setT(pick(["handLeft", "leftHand", "leftHandTransform", "handLeftTransform"]), [base[0] - rx * shoulder, base[1] + up * 0.72, base[2] - rz * shoulder + fwd]); } catch (_) {}
    }
    function szBotCopyFromLocal(b: any): void {
        let localNP = null;
        try { localNP = szLocalNP(); } catch (_) {}
        if (!localNP || localNP.isNull?.()) return;
        let rig = null, vol = null, handR = null, handL = null, headC = null;
        try { rig = localNP.method("get_rigData").invoke(); } catch (_) {}
        try { vol = localNP.method("get_playerVolume").invoke(); } catch (_) {}
        try { handR = localNP.field("handRight").value; } catch (_) {}
        try { handL = localNP.field("handLeft").value; } catch (_) {}
        try { headC = localNP.field("head").value; } catch (_) {}
        szBotPose(b, rig, vol, handR, handL, headC);
    }
    function szBotDo(b: any, action: string): boolean {
        const durs: any = { jump: 900, wave: 900, spin: 1200, dance: 2400, nod: 1200, crouch: 1500 };
        if (!(action in durs)) return false;
        b.action = action; b.actionAt = Date.now(); b.actionDur = durs[action];
        if (action === "jump" || action === "crouch" || action === "nod") { try { b.jumpBase = szArr(b.tf.method("get_position").invoke()); } catch (_) { b.jumpBase = null; } }
        return true;
    }
    function szBotActionAll(action: string): number {
        let n = 0;
        for (const b of SZ.bots) if (szBotDo(b, action)) n++;
        return n;
    }
    function szBotSpawn(pos: any, rot: any = null, name: string = ""): any {
        try {
            const run = szRunner(); if (!run) { sendNotification("bot: no Fusion runner found", false); return null; }
            const prefab = szBotPrefab(); if (!prefab) { sendNotification("bot: player prefab not found (prefab table + scene)", false); return null; }
            const methods = szBotSpawnMethods(run);
            if (!methods.length) { sendNotification("bot: NetworkRunner has no Spawn(NetworkObject, ...)", false); return null; }
            let auth: any = null;
            try { auth = run.method("get_LocalPlayer", 0).invoke(); } catch (_) {}
            const p = pos || zeroVector, q = rot || identityQuaternion;
            let obj: any = null, used: any = null, lastErr = "";
            for (const m of methods) {
                try {
                    const args = szBotSpawnArgs(m, prefab, p, q, auth);
                    const r = m.bind(run).invoke(...args);
                    if (r && !r.isNull?.()) { obj = r; used = m; break; }
                    lastErr = m.parameterCount + "-arg returned null";
                } catch (e) { lastErr = m.parameterCount + "-arg: " + e; }
            }
            if (!obj) { sendNotification("bot: spawn failed (" + lastErr + ")", false); return null; }
            let np: any = null;
            try { np = getComponent(obj, NetPlayer); } catch (_) {}
            if (!np || np.isNull?.()) { try { np = szGetComponentInChildren(obj, NetPlayer); } catch (_) {} }
            if (!np || np.isNull?.()) {
                // the object may already be a NetPlayer, or carry one on a child
                try { if (obj.class && String(obj.class.name) === "NetPlayer") np = obj; } catch (_) {}
                if (!np || np.isNull?.()) {
                    // despawn the orphan so we do not leave a headless player in the room
                    try { run.method("Despawn", 1).invoke(obj); } catch (_) {}
                    sendNotification("bot: spawned object has no NetPlayer", false);
                    return null;
                }
            }
            const bname = name || ("bot" + (SZ.bots.length + 1));
            const entry = {
                np, netObj: obj, spawnM: used, tf: getTransform(np), name: bname,
                mode: "idle", angle: Math.random() * 6.28, scale: 1,
                action: "", actionAt: 0, actionDur: 900, jumpBase: null, rpcAt: 0,
                walkTo: null, walkSpeed: 1.6, arriveAct: "", nextThink: time + 3 + Math.random() * 3,
                voiceRec: null, voiceSrc: null, voiceUntil: 0, voiceLoop: false,
            };
            SZ.bots.push(entry);
            szBotName(entry);
            szBotVoiceInit(entry);
            szBotCopyFromLocal(entry);                 // it looks like a player on frame one
            try { if (szBtn("Bot Voice Loop")) szBotSpeak(entry, null, true); } catch (_) {}
            try { const go = entry.np.method("get_gameObject").invoke(); if (go && !go.isNull?.()) go.method("SetActive").invoke(true); } catch (_) {}
            sendNotification("bot " + bname + " spawned", false);
            return entry;
        } catch (e) { sendNotification("bot spawn: " + e, false); return null; }
    }
    function szBotSpawnFront(name: string = ""): any {
        try {
            const head = getTransform(safeField(getInstance(), "headCollider"));
            let tp = [0, 0, 0];
            if (head) {
                const hp = szArr(head.method("get_position").invoke());
                const f = szArr(head.method("get_forward").invoke());
                const fl = szLen([f[0], 0, f[2]]) || 1;
                const feet = szFeetPos();
                tp = [hp[0] + (f[0] / fl) * 1.1, feet[1], hp[2] + (f[2] / fl) * 1.1];
            }
            return szBotSpawn(szV3(tp[0], tp[1] + 0.1, tp[2]), identityQuaternion, name);
        } catch (_) { return szBotSpawn(zeroVector, identityQuaternion, name); }
    }
    function szBotGreet(b: any): void {
        if (!b) return;
        const lines = ["What can I do for you?", "What do you need?", "Hey — what can I do for you?", "I'm here. What can I do for you?"];
        szBotSay(b, lines[Math.floor(Math.random() * lines.length)], true);
    }
    function szBotSetScale(b: any, k: number): void {
        b.scale = Math.max(0.1, Math.min(20, k));
        try { b.tf.method("set_localScale").invoke(szV3(b.scale, b.scale, b.scale)); } catch (_) {}
    }
    function szBotsClear(): void {
        for (const b of SZ.bots) {
            try { szBotVoiceRestore(b); } catch (_) {}
            // server sided: Despawn the network object, otherwise the bot stays in the
            // room for everyone else (and comes back on the next state sync)
            let gone = false;
            try {
                const run = szRunner();
                if (run && b.netObj && !b.netObj.isNull?.()) { try { run.method("Despawn", 1).invoke(b.netObj); gone = true; } catch (_) {} }
            } catch (_) {}
            if (!gone) { try { const go = b.np.method("get_gameObject").invoke(); if (go && !go.isNull?.()) Destroy(go); } catch (_) {} }
        }
        SZ.bots = [];
        sendNotification("bots cleared", false);
    }
    function szBotTeleportHere(): number {
        const c = szArr(szHeadPos());
        let n = 0;
        for (let i = 0; i < SZ.bots.length; i++) {
            const a = (i / Math.max(1, SZ.bots.length)) * Math.PI * 2;
            try { szBotMove(SZ.bots[i], szV3(c[0] + Math.cos(a) * 1.2, c[1], c[2] + Math.sin(a) * 1.2), true); n++; } catch (_) {}
        }
        return n;
    }
    function szBotThink(b: any, i: number, c: number[], forceWalk: boolean = false): void {
        try {
            const r = Math.random();
            const base = szArr(b.tf.method("get_position").invoke());
            if (forceWalk || r < 0.45) {
                const ang = Math.random() * Math.PI * 2;
                const dist = 1.5 + Math.random() * 2.5;
                let tp = [base[0] + Math.cos(ang) * dist, base[1], base[2] + Math.sin(ang) * dist];
                if (!forceWalk && c && Math.random() < 0.5) tp = [c[0] + Math.cos(ang) * dist, c[1], c[2] + Math.sin(ang) * dist];
                b.walkTo = tp;
                b.walkSpeed = 1.3 + Math.random() * 0.7;
                b.arriveAct = Math.random() < 0.55 ? (Math.random() < 0.5 ? "wave" : "jump") : "";
                if (!forceWalk) b.nextThink = time + 6 + Math.random() * 5;
            } else if (r < 0.65) szBotDo(b, "wave");
            else if (r < 0.78) szBotDo(b, "jump");
            else if (r < 0.9) szBotDo(b, "spin");
            else if (r < 0.97) szBotSpeak(b, null, false);
        } catch (_) {}
    }
    function szBotGoDo(b: any): void {
        try { b.mode = "idle"; b.walkTo = null; b.arriveAct = ""; b.nextThink = 0; szBotThink(b, 0, szArr(szHeadPos()), true); } catch (_) {}
    }
    function szBotsTick(): void {
        if (!SZ.bots.length) return;
        const now = time;
        if (now < SZ.botDriveAt) return;
        SZ.botDriveAt = now + 0.05;
        let localNP = null;
        try { localNP = szLocalNP(); } catch (_) {}
        const c = szArr(szHeadPos());
        let rig = null, vol = null, handR = null, handL = null, headC = null;
        if (localNP && !localNP.isNull?.()) {
            try { rig = localNP.method("get_rigData").invoke(); } catch (_) {}
            try { vol = localNP.method("get_playerVolume").invoke(); } catch (_) {}
            try { handR = localNP.field("handRight").value; } catch (_) {}
            try { handL = localNP.field("handLeft").value; } catch (_) {}
            try { headC = localNP.field("head").value; } catch (_) {}
        }
        const refresh = now >= SZ.botRigAt;
        if (refresh) SZ.botRigAt = now + 0.15;
        const wall = Date.now();
        const s2 = Math.sin(now * 8);
        for (let i = SZ.bots.length - 1; i >= 0; i--) {
            const b = SZ.bots[i];
            try {
                if (!b.np || b.np.isNull?.()) { SZ.bots.splice(i, 1); continue; }
                // keep-alive: the game deactivates or renames network players it did not
                // expect; without this the bot vanishes or loses its name after a while
                if (wall - (b.keepAt || 0) > 1000) {
                    b.keepAt = wall;
                    try {
                        const go = b.np.method("get_gameObject").invoke();
                        if (go && !go.isNull?.()) { if (!go.method("get_activeSelf").invoke()) go.method("SetActive").invoke(true); }
                    } catch (_) {}
                    let shown = "";
                    try { shown = String(b.np.method("get_displayName").invoke()); } catch (_) {}
                    if (!shown || shown === "null") szBotName(b);
                }
                if (b.voiceUntil && wall >= b.voiceUntil) szBotVoiceRestore(b);
                let act = "";
                if (b.action) {
                    const lim = b.actionDur || 900;
                    if (wall - b.actionAt < lim) act = b.action; else b.action = "";
                }
                if (refresh && act !== "wave" && act !== "dance") szBotPose(b, rig, vol, handR, handL, headC);   // pose like a player
                if (act === "wave" || act === "dance") {
                    try {
                        const hc = b.np.field("head").value, hr = b.np.field("handRight").value;
                        if (hc && !hc.isNull?.() && hr && !hr.isNull?.()) {
                            const hp = szArr(hc.method("get_position").invoke());
                            const up = szArr(hc.method("get_up").invoke());
                            const rt = szArr(hc.method("get_right").invoke());
                            const fx = szArr(hc.method("get_forward").invoke());
                            const wv = 0.28 + s2 * 0.14;
                            hr.method("set_position").invoke(szV3(hp[0] + rt[0] * wv + fx[0] * 0.22 + up[0] * 0.28, hp[1] + rt[1] * wv + fx[1] * 0.22 + up[1] * 0.28, hp[2] + rt[2] * wv + fx[2] * 0.22 + up[2] * 0.28));
                        }
                    } catch (_) {}
                }
                if (i < 0 || !SZ.bots[i]) continue;
                let target: any = null;
                if (b.mode === "follow") {
                    const a = (i / Math.max(1, SZ.bots.length)) * Math.PI * 2 + now;
                    target = [c[0] + Math.cos(a) * 1.4, c[1], c[2] + Math.sin(a) * 1.4];
                } else if (b.mode === "orbit") {
                    b.angle += 70 * deltaTime;
                    const a = b.angle + (Math.PI * 2 / Math.max(1, SZ.bots.length)) * i;
                    target = [c[0] + Math.cos(a) * 2, c[1] + 0.1, c[2] + Math.sin(a) * 2];
                } else if (b.mode === "wander") {
                    if (!b.walkTo) szBotThink(b, i, c, true);
                }
                if (b.walkTo) {
                    const wp = szArr(b.tf.method("get_position").invoke());
                    const dx = b.walkTo[0] - wp[0], dz = b.walkTo[2] - wp[2];
                    const dl = Math.hypot(dx, dz);
                    if (dl < 0.25) {
                        b.walkTo = null;
                        if (b.arriveAct) { const a = b.arriveAct; b.arriveAct = ""; if (a === "say") szBotSpeak(b, null, false); else szBotDo(b, a); }
                    } else if (b.mode !== "follow" && b.mode !== "orbit") {
                        const step = Math.min(dl, (b.walkSpeed || 1.6) * 0.05);
                        target = [wp[0] + (dx / dl) * step, wp[1], wp[2] + (dz / dl) * step];
                        b.angle = Math.atan2(dx, dz);
                        try { b.tf.method("set_rotation").invoke(szLookQuat([dx / dl, 0, dz / dl], [0, 1, 0])); } catch (_) {}
                    }
                }
                // own mind: when idle, think of something to do on its own
                if (b.mode === "idle" && !b.walkTo && !act && szBtn("Bot Mind (auto)")) {
                    if (!b.nextThink || now > b.nextThink) { b.nextThink = now + 3 + Math.random() * 5; szBotThink(b, i, c, false); }
                }
                if (act === "jump") {
                    const jb = b.jumpBase || szArr(b.tf.method("get_position").invoke());
                    const t = (wall - b.actionAt) / (b.actionDur || 900);
                    const amp = Math.sin(Math.max(0, Math.min(1, t)) * Math.PI) * 1.2;
                    target = target ? [target[0], target[1] + amp, target[2]] : [jb[0], jb[1] + amp, jb[2]];
                }
                if (act === "crouch") {
                    const cb = b.jumpBase || szArr(b.tf.method("get_position").invoke());
                    target = [cb[0], cb[1] - 0.45, cb[2]];
                }
                if (act === "nod") {
                    const nb = b.jumpBase || szArr(b.tf.method("get_position").invoke());
                    const t = (wall - b.actionAt) / (b.actionDur || 1200);
                    target = [nb[0], nb[1] + Math.sin(t * Math.PI * 4) * 0.06, nb[2]];
                }
                if (act === "spin" || act === "dance") {
                    const t = (wall - b.actionAt) / (b.actionDur || 1200);
                    const ang = act === "dance" ? Math.sin(t * Math.PI * 3) * 1.4 : t * Math.PI * 2;
                    try { b.tf.method("set_rotation").invoke(szLookQuat([Math.sin(ang), 0, Math.cos(ang)], [0, 1, 0])); } catch (_) {}
                }
                if (b.mode === "goto" && b.chase) {
                    const ps = szAllOthers();
                    let best = null, bestD = 1e9;
                    for (const p of ps) {
                        try {
                            if (String(getPlayerName(p)).toLowerCase().indexOf(String(b.chase).toLowerCase()) < 0) continue;
                            const pp = szArr(getTransform(p).method("get_position").invoke());
                            const bp = szArr(b.tf.method("get_position").invoke());
                            const d = Math.hypot(pp[0] - bp[0], pp[2] - bp[2]);
                            if (d < bestD) { bestD = d; best = pp; }
                        } catch (_) {}
                    }
                    if (best) {
                        const wp = szArr(b.tf.method("get_position").invoke());
                        const dx = best[0] - wp[0], dz = best[2] - wp[2], dl = Math.hypot(dx, dz);
                        if (dl < 0.9) { b.mode = "idle"; b.chase = ""; if (!b.action) szBotDo(b, "wave"); }
                        else { const step = Math.min(dl - 0.8, 1.8 * 0.05); target = [wp[0] + (dx / dl) * step, wp[1], wp[2] + (dz / dl) * step]; try { b.tf.method("set_rotation").invoke(szLookQuat([dx / dl, 0, dz / dl], [0, 1, 0])); } catch (_) {} }
                    } else { b.mode = "idle"; b.chase = ""; }
                }
                if (target) szBotMove(b, szV3(target[0], target[1], target[2]), true);
            } catch (_) {}
        }
    }

    // ── chat commands ──────────────────────────────────────────────────────
    function szFindItemByName(q: string): string {
        const raw = String(q == null ? "" : q).trim().toLowerCase().replace(/\s+/g, "_").replace(/^item_prefab\//, "");
        if (!raw) return "";
        // "canopy jackpot token" -> item_token_canopy / item_canopy_token / ...
        const toks = raw.split("_").filter((t: string) => t && t !== "item");
        const perms: string[] = [];
        const addP = (s: string) => { if (s && perms.indexOf(s) < 0) perms.push(s); };
        addP(raw);
        if (toks.length) {
            addP("item_" + toks.join("_"));
            addP("item_token_" + toks.join("_"));
            addP("item_" + toks.join("_") + "_token");
            addP(toks.join("_"));
            addP("token_" + toks.join("_"));
            addP(toks.slice().reverse().join("_"));
            addP("item_" + toks.slice().reverse().join("_"));
            addP("item_token_" + toks.slice().reverse().join("_"));
            addP(toks.join(""));
        }
        const tries = perms.concat([raw, "item_" + raw, raw.replace(/^item_/, "")]);
        try {
            for (const t of tries) for (let i = 0; i < itemIDs.length; i++) if (String(itemIDs[i]).toLowerCase() === t) return String(itemIDs[i]);
            // every word must appear somewhere in the id ("canopy" + "jackpot")
            if (toks.length > 1) {
                for (let i = 0; i < itemIDs.length; i++) {
                    const id = String(itemIDs[i]).toLowerCase();
                    if (toks.every((t: string) => id.indexOf(t) >= 0)) return String(itemIDs[i]);
                }
            }
            for (const t of tries) for (let i = 0; i < itemIDs.length; i++) if (String(itemIDs[i]).toLowerCase().indexOf(t) >= 0) return String(itemIDs[i]);
        } catch (_) {}
        return tries[0];
    }
    // Reach the join-by-code path however this build exposes it. The terminal's
    // mediator is preferred (that is what the game's own keyboard calls); after
    // that, any join-ish method that takes a string.
    function szJoinByCode(code: string): string {
        const c = String(code || "").trim().toUpperCase();
        if (!c) return "join: no code given";
        const codeStr = () => Il2Cpp.string(c);
        const tryCall = (label: string, fn: () => any): boolean => {
            try { fn(); sendNotification("joining " + c + " (" + label + ")", false); return true; } catch (_) { return false; }
        };

        // 1) the terminal mediator the game's own UI uses
        for (const cname of ["AnimalCompany.ComputerTerminalMediator", "AnimalCompany.ComputerTerminal"]) {
            try {
                const k = szCls(cname);
                if (!k) continue;
                const inst = szObjectsOf(k)[0];
                if (!inst) continue;
                for (const m of k.methods) {
                    const n = String(m.name || "");
                    if (!/join/i.test(n) || /random/i.test(n)) continue;
                    if (m.parameterCount === 1) {
                        if (tryCall(cname.split(".").pop() + "." + n, () => m.bind(inst).invoke(codeStr()))) return "joined " + c;
                    }
                    if (m.parameterCount === 0 && /last|recent|again|rejoin/i.test(n)) {
                        if (tryCall(n, () => m.bind(inst).invoke())) return "rejoined";
                    }
                }
            } catch (_) {}
        }

        // 2) the networking layer: anything taking a room/session code string
        const joinish = /^(join|connect|enter|start).*(code|room|session|lobby|private|bycode)|.*(joinroom|joincode|joinsession|joincodeasync)$/i;
        const pools: any[] = [];
        try { const k = szCls("AnimalCompany.NetworkManager"); if (k) pools.push(k); } catch (_) {}
        try { const k = szCls("AnimalCompany.API.AnimalCompanyAPI"); if (k) pools.push(k); } catch (_) {}
        try { const k = szCls("AnimalCompany.NetSessionRPCs"); if (k) pools.push(k); } catch (_) {}
        try { const k = PhotonFusionNetworking ? PhotonFusionNetworking.tryClass("Fusion.NetworkRunner") : null; if (k) pools.push(k); } catch (_) {}
        for (const k of pools) {
            let methods: any[] = [];
            try { methods = k.methods; } catch (_) { continue; }
            for (const m of methods) {
                try {
                    const n = String(m.name || "");
                    if (!joinish.test(n)) continue;
                    const p0 = m.parameterCount > 0 ? String(m.parameters[0].type.name) : "";
                    if (!/String|Session|Room/i.test(p0)) continue;
                    const inst = m.isStatic ? null : (szObjectsOf(k)[0] || null);
                    if (!m.isStatic && !inst) continue;
                    const call = () => (m.isStatic ? m.invoke(codeStr()) : m.bind(inst).invoke(codeStr()));
                    if (tryCall(k.name + "." + n, call)) return "joined " + c;
                } catch (_) {}
            }
        }

        // 3) last resort: the terminal outside the room - leave, then join by code
        sendNotification("join: no join-by-code method found on this build (open the terminal and type " + c + ")", false);
        return "join failed: no join-by-code entry point";
    }
    function szCommand(input: string): string {
        const src = String(input == null ? "" : input).trim();
        if (!src) return "empty";
        const words = src.replace(/^[.!\/]/, "").trim().split(/\s+/);
        const cmd = (words.shift() || "").toLowerCase();
        const rest = words.join(" ");
        let out: any = "";
        try {
            if (cmd === "help" || cmd === "?") {
                out = "spawn <item> [xN] [scale S] | scale/hue/sat <n> | rand on/off | bot add|clear|follow|orbit|freeze|idle|tp|scale <n>|say <name>|item <item>|list | fly on/off | stick on/off | esp on/off | invisible on/off | sound <clip> | stop | speed <n> | join <code> | find <name> | noclip";
            } else if (cmd === "join" || cmd === "joincode" || cmd === "code" || cmd === "lobby") {
                const code = (rest || "").trim() || "ZXZZ";
                out = szJoinByCode(code);
            } else if (cmd === "find" || cmd === "search" || cmd === "dump" || cmd === "token") {
                const q = (rest || "").trim().toLowerCase();
                if (!q) out = "find <text> - searches the item/prefab dump";
                else {
                    const hits: string[] = [];
                    for (const id of itemIDs) { try { if (String(id).toLowerCase().indexOf(q) >= 0) hits.push(String(id)); } catch (_) {} }
                    for (const id of prefabIDs) { try { if (String(id).toLowerCase().indexOf(q) >= 0 && hits.indexOf(String(id)) < 0) hits.push(String(id)); } catch (_) {} }
                    out = hits.length ? (hits.length + " match(es): " + hits.slice(0, 8).join(", ")) : ("nothing in the dump matches " + rest);
                }
            } else if (cmd === "spawn" || cmd === "s" || cmd === "item" || cmd === "add" || cmd === "addbot") {
                const toks = rest.split(/\s+/).filter(Boolean);
                let count = 1, scaleN: any = null;
                if (toks.length > 1 && /^\d+$/.test(toks[0])) { count = Math.max(1, Math.min(200, parseInt(toks.shift(), 10))); }
                for (let i = toks.length - 1; i >= 0; i--) {
                    const m = /^x(\d+)$/i.exec(toks[i]);
                    if (m) { count = Math.max(1, Math.min(200, parseInt(m[1], 10))); toks.splice(i, 1); continue; }
                    const sc = /^scale[:=]?(-?\d+(?:\.\d+)?)$/i.exec(toks[i]);
                    if (sc) { scaleN = parseFloat(sc[1]); toks.splice(i, 1); }
                }
                const rawQ = toks.join(" ");
                const cleaned = rawQ.replace(/\b(this|the|a|an|to|at|for|me|my|please|some|item|items|here|feet|hand|in|front|of|new)\b/gi, " ").replace(/\s+/g, " ").trim();
                if (cmd === "add" || cmd === "addbot" || /^(a\s+)?(bot|fakeplayer|fake player|player bot)$/i.test(rawQ.trim())) {
                    const ft = szFeetPos();
                    const b = szBotSpawn(szV3(ft[0] + 0.6, ft[1] + 0.1, ft[2]), identityQuaternion, cleaned || "");
                    if (b) szBotGreet(b);
                    out = b ? "bot " + (cleaned || b.name) + " spawned" : "bot spawn failed";
                } else {
                    const item = cleaned ? szFindItemByName(cleaned) : selectedItemId;
                    const hand = szHandTransform();
                    const p = hand ? szArr(hand.method("get_position").invoke()) : szArr(szHeadPos());
                    const look = szRollLook();
                    if (scaleN !== null) look.scale = Math.round(scaleN);
                    for (let i = 0; i < count; i++) SZ.queue.push({ kind: "item", id: item, pos: szV3(p[0] + (Math.random() - 0.5) * 0.3 * count, p[1], p[2] + (Math.random() - 0.5) * 0.3 * count), rot: identityQuaternion, look, tries: 0 });
                    out = "queued " + count + "x " + item + (scaleN !== null ? " @ scale " + scaleN : "");
                }
            } else if (cmd === "scale" || cmd === "hue" || cmd === "sat") {
                const n = parseFloat(rest);
                if (isNaN(n)) out = cmd + " <n>";
                else {
                    if (cmd === "scale") { scaleVal = Math.round(n); szSetBtn("Set Scale For Spawn", true); szSetBtn("Random Scale On Spawn", false); }
                    if (cmd === "hue") { hueVal = Math.round(n); szSetBtn("Set Hue For Spawn", true); szSetBtn("Random Hue On Spawn", false); }
                    if (cmd === "sat") { satVal = Math.round(n); szSetBtn("Set Sat For Spawn", true); szSetBtn("Random Sat On Spawn", false); }
                    out = "spawn " + cmd + " = " + n;
                }
            } else if (cmd === "rand" || cmd === "random") {
                const on = /^(on|1|true|yes)$/i.test(rest);
                szSetBtn("Random Hue On Spawn", on); szSetBtn("Random Sat On Spawn", on); szSetBtn("Random Scale On Spawn", on);
                if (on) { szSetBtn("Set Hue For Spawn", false); szSetBtn("Set Sat For Spawn", false); szSetBtn("Set Scale For Spawn", false); }
                out = "random colour/scale " + (on ? "on" : "off");
            } else if (cmd === "bot" || cmd === "bots" || cmd === "clone" || cmd === "clones" || cmd === "fakeplayer") {
                const sub0 = (words.shift() || "").toLowerCase();
                const arg = words.join(" ");
                let sub = sub0;
                if (sub === "come" || sub === "here" || sub === "teleport") sub = "tp";
                else if (sub === "chase") sub = "follow";
                else if (sub === "circle") sub = "orbit";
                else if (sub === "stop" || sub === "stay" || sub === "hold" || sub === "frozen") sub = "freeze";
                else if (sub === "stand") sub = "idle";
                else if (sub === "delete") sub = "clear";
                else if (sub === "rename") sub = "name";
                else if (sub === "talk" || sub === "speak") sub = "say";
                else if (sub === "give" || sub === "drop" || sub === "throw") sub = "item";
                else if (sub === "new" || sub === "create" || sub === "make") sub = "add";
                if (sub === "" || sub === "add") {
                    const ft = szFeetPos();
                    const b = szBotSpawn(szV3(ft[0], ft[1] + 0.1, ft[2]), identityQuaternion, arg);
                    if (b) szBotGreet(b);
                    out = b ? "bot " + (arg || b.name) + " spawned" : "bot spawn failed";
                } else if (sub === "clear") { szBotsClear(); out = "bots cleared"; }
                else if (sub === "follow" || sub === "orbit" || sub === "freeze" || sub === "idle") { for (const b of SZ.bots) { b.mode = sub; b.chase = ""; b.walkTo = null; } out = "bots: " + sub; }
                else if (sub === "goto" || sub === "got") {
                    if (!arg) out = "bot goto <player>";
                    else { for (const b of SZ.bots) { b.mode = "goto"; b.chase = arg; b.walkTo = null; } out = "bots going to " + arg; }
                }
                else if (sub === "join") {
                    const off = /\b(off|stop|stay|leave|no)\b/i.test(arg);
                    SZ.botJoin.armed = !off;
                    out = "bot join lobby " + (SZ.botJoin.armed ? "on (follows you into the next lobby)" : "off");
                }
                else if (sub === "tp") { out = "tp'd " + szBotTeleportHere() + " bot(s)"; }
                else if (sub === "scale") {
                    let n = parseFloat(arg);
                    if (isNaN(n)) { if (/big|giant|large|huge/i.test(arg)) n = SZ.botScaleVal + 0.5; else if (/small|tiny|short|shrink/i.test(arg)) n = SZ.botScaleVal - 0.5; }
                    if (isNaN(n)) out = "bot scale <n>";
                    else { n = Math.max(0.1, Math.min(20, n)); SZ.botScaleVal = n; for (const b of SZ.bots) szBotSetScale(b, n); out = "bot scale = " + n; }
                } else if (sub === "name") { if (!arg) out = "bot name <name>"; else { for (const b of SZ.bots) { b.name = arg; szBotName(b); } out = "bot name = " + arg; } }
                else if (sub === "say") {
                    let clip = null;
                    if (arg) { if (!SZ.wav.files.length) szWavRefresh(); for (let i = 0; i < SZ.wav.files.length; i++) if (SZ.wav.files[i].toLowerCase().indexOf(arg.toLowerCase()) >= 0) { clip = szWavClip(SZ.wav.files[i]); break; } }
                    let n = 0;
                    for (const b of SZ.bots) if (szBotSpeak(b, clip, false)) n++;
                    out = n ? "bots speaking (" + (clip ? "wav" : "beep") + ")" : "no bots / no voice";
                } else if (sub === "voice") {
                    const on = !/\b(off|0|false|no)\b/i.test(arg);
                    let n = 0;
                    for (const b of SZ.bots) { if (on) { if (szBotSpeak(b, null, true)) n++; } else szBotVoiceRestore(b); }
                    out = "bot voice " + (on ? "on x" + n : "off");
                } else if (sub === "jump" || sub === "wave" || sub === "spin" || sub === "dance" || sub === "nod" || sub === "crouch") {
                    out = "bots " + sub + " x" + szBotActionAll(sub);
                } else if (sub === "item") {
                    const q = arg.replace(/\b(this|the|a|an|to|at|for|me|them|my|please|some|here|for|of)\b/gi, " ").replace(/\s+/g, " ").trim();
                    const item = q ? szFindItemByName(q) : selectedItemId;
                    let made = 0;
                    for (const b of SZ.bots) { const bp = szArr(b.tf.method("get_position").invoke()); if (szSpawnItemNow(item, szV3(bp[0], bp[1] + 1.0, bp[2]))) made++; }
                    out = "bots spawned " + made + "x " + item;
                } else if (sub === "list") { out = SZ.bots.length + " bots (" + SZ.bots.map((b: any) => b.name).join(", ") + ")"; }
                else out = "bot add|clear|follow|orbit|freeze|idle|tp|scale <n>|name <name>|say <clip>|voice on/off|jump|wave|spin|item <item>|list";
            } else if (cmd === "go" || cmd === "wander" || cmd === "explore") {
                let n = 0;
                if (/\b(here|me|to me|back)\b/i.test(rest)) {
                    const mp = szArr(szHeadPos());
                    for (let i = 0; i < SZ.bots.length; i++) {
                        const b = SZ.bots[i];
                        const a = (i / Math.max(1, SZ.bots.length)) * Math.PI * 2;
                        b.mode = "idle"; b.chase = ""; b.walkTo = [mp[0] + Math.cos(a) * 1.1, mp[1], mp[2] + Math.sin(a) * 1.1];
                        b.walkSpeed = 1.8; b.arriveAct = "wave"; b.nextThink = time + 20; n++;
                    }
                    out = "bots coming to you x" + n;
                } else {
                    for (const b of SZ.bots) { szBotGoDo(b); n++; }
                    out = "bots on their way x" + n;
                }
            } else if (cmd === "fly") {
                const want = !/\b(off|0|false|no)\b/i.test(rest);
                if (/stick/i.test(rest)) { szSetBtn("Joystick Fly", want); out = "joystick fly " + (want ? "on" : "off"); }
                else { szSetBtn("Fly (hover, no fall)", want); out = "fly " + (want ? "on" : "off"); }
            } else if (cmd === "stick") { szSetBtn("Joystick Fly", /^(on|1|true|yes)$/i.test(rest)); out = "joystick fly set"; }
            else if (cmd === "esp") { szSetBtn("ESP + Name Tags", /^(on|1|true|yes)$/i.test(rest)); out = "esp set"; }
            else if (cmd === "invisible" || cmd === "invis") { const on = /^(on|1|true|yes)$/i.test(rest); if (on) szInvisOn(); else szInvisOff(); out = "invisible " + (on ? "on" : "off"); }
            else if (cmd === "speed") {
                const n = parseFloat(rest);
                if (isNaN(n)) out = "speed <n>";
                else { SZ.flySpeed = Math.max(2, Math.min(40, n)); SZ.fcamSpeed = Math.max(1, Math.min(30, n)); out = "speed = " + n; }
            } else if (cmd === "sound" || cmd === "play") {
                if (!SZ.wav.files.length) szWavRefresh();
                const want = rest.toLowerCase();
                if (!want) out = szWavPlay();
                else {
                    let idx = -1;
                    for (let i = 0; i < SZ.wav.files.length; i++) if (SZ.wav.files[i].toLowerCase().indexOf(want) >= 0) { idx = i; break; }
                    if (idx < 0) out = "no clip matches " + rest;
                    else { SZ.wav.index = idx; out = szWavPlay(SZ.wav.files[idx]); }
                }
            } else if (cmd === "stop") { szWavRestore(); SZ.wav.restoreAt = 0; out = "soundboard stopped"; }
            else if (cmd === "noclip") { out = "noclip: use the Noclip button"; }
            else out = "unknown command " + cmd + " - try help";
        } catch (e) { out = "command error: " + e; }
        SZ.lastCmd = "" + out;
        sendNotification("cmd: " + out, false);
        return "" + out;
    }
    // ── bot chat + voice replies ───────────────────────────────────────────
    function szEnsureBot(): any {
        if (SZ.bots.length) return SZ.bots[0];
        try { const ft = szFeetPos(); return szBotSpawn(szV3(ft[0] + 0.6, ft[1] + 0.1, ft[2]), identityQuaternion, ""); } catch (_) { return null; }
    }
    function szSendChat(text: string): boolean {
        try {
            if (!SZ.chat.m || !SZ.chat.inst) return false;
            const args: any[] = SZ.chat.zeros.length ? SZ.chat.zeros.slice() : [];
            if (!args.length) for (let i = 0; i < SZ.chat.argc; i++) args.push(0);
            args[SZ.chat.strAt] = Il2Cpp.string(text);
            SZ.chat.sending = true;
            try { SZ.chat.m.invokeRaw(SZ.chat.inst, ...args); return true; } catch (_) {}
            finally { SZ.chat.sending = false; }
        } catch (_) {}
        return false;
    }
    function szBotChat(text: string): void {
        try {
            if (szSendChat(text)) return;
            sendNotification(text, false);
        } catch (_) {}
    }
    function szBotSay(b: any, text: string, withVoice: boolean = true): void {
        try {
            const who = b && b.name ? b.name : "bot";
            szBotChat("[" + who + "] " + text);
            sendNotification(who + ": " + text, false);
            if (withVoice && b) {
                const clip = szVoiceClip(text);
                if (clip) szBotVoice(b, clip, false);
                else szBotSpeak(b, null, false);
            }
        } catch (_) {}
    }
    const SZ_REPLIES: any = {
        ack: ["On it.", "Sure thing.", "Got it.", "Alright, doing that now.", "Bet.", "Say less.", "Consider it done."],
        greet: ["Hey. What's up?", "Hey hey.", "Yo. What do you need?", "Hey, I'm here."],
        who: ["I'm {name}, your bot. I spawn stuff and do what you say.", "Just {name} — your personal bot.", "I'm {name}. Part of the room, mostly.", "Name's {name}. I'm a bot, but I'm your bot."],
        how: ["I'm good — still standing.", "Doing great, thanks.", "Can't complain. I'm a bot.", "Pretty good. What about you?"],
        what: ["I can spawn anything, follow you, walk around, talk, and do whatever you ask.", "Not much — just hanging out. Want me to do something?", "Living my best bot life."],
        why: ["No idea, but I'm going with it.", "Because you asked.", "That's between me and the code."],
        where: ["Right here, next to you.", "Over here. Look for my name tag.", "Wherever you left me."],
        when: ["Whenever you say.", "In a sec.", "Right now."],
        yesno: ["Yeah, pretty much.", "Yep.", "Probably.", "Nah.", "I think so."],
        generic: ["Got it — I hear you.", "That's wild.", "Hmm, okay.", "I'm listening.", "Word.", "For real?", "Let me think about that.", "Sure.", "Fair enough.", "I'm with you."],
    };
    function szPickReply(list: string[], name: string): string {
        const s = list[Math.floor(Math.random() * list.length)] || "Okay.";
        return s.replace(/\{name\}/g, name || "bot");
    }
    function szAckFor(t: string): string {
        const s = String(t || "").toLowerCase();
        if (/spawn|give|drop|item/.test(s)) return "Spawning it in.";
        if (/follow/.test(s)) return "Following you.";
        if (/come|here|tp|teleport/.test(s)) return "Coming.";
        if (/wave/.test(s)) return "Hey there.";
        if (/jump/.test(s)) return "Jumping.";
        if (/spin|dance/.test(s)) return "Spinning.";
        if (/scale|big|small/.test(s)) return "Resizing.";
        if (/say|voice|talk/.test(s)) return "Speaking.";
        if (/clear/.test(s)) return "Clearing them.";
        if (/walk|wander|explore|go do|something/.test(s)) return "On it, going to look around.";
        return szPickReply(SZ_REPLIES.ack, "");
    }
    function szBotAnswer(text: string, b: any): string {
        const t = String(text || "").toLowerCase().trim();
        const name = (b && b.name) || "bot";
        if (/^(hi|hey|hello|yo|sup|wassup)\b/.test(t)) return szPickReply(SZ_REPLIES.greet, name);
        if (/how are you|how's it going|how r u|how have you been/.test(t)) return szPickReply(SZ_REPLIES.how, name);
        if (/who are you|what are you|your name|what'?s your name|who r u/.test(t)) return szPickReply(SZ_REPLIES.who, name);
        if (/what can you do|what do you do|what are your commands|\bcommands\b|\bhelp\b/.test(t)) return szPickReply(SZ_REPLIES.what, name);
        if (/^why\b/.test(t)) return szPickReply(SZ_REPLIES.why, name);
        if (/^where\b/.test(t)) return szPickReply(SZ_REPLIES.where, name);
        if (/^when\b/.test(t)) return szPickReply(SZ_REPLIES.when, name);
        if (/^(are|is|do|does|did|can|could|would|will|should|have|has|was|were)\b/.test(t)) return szPickReply(SZ_REPLIES.yesno, name);
        if (/^(what|who|which|whose)\b/.test(t)) return szPickReply(SZ_REPLIES.what, name);
        if (t.indexOf("?") >= 0) return szPickReply(SZ_REPLIES.yesno, name);
        return szPickReply(SZ_REPLIES.generic, name);
    }
    function szChatSeen(s: string): boolean {
        const now = Date.now();
        if (SZ.chat.lastText === s && now - SZ.chat.lastAt < 1500) return true;
        SZ.chat.lastText = s; SZ.chat.lastAt = now;
        return false;
    }
    function szLooksLikeCommand(t: string): boolean {
        return /^(bot|bots|clone|clones|fakeplayer|spawn|scale|hue|sat|rand|random|fly|stick|esp|invisible|invis|sound|play|stop|speed|noclip|help|tp|add|give|wave|jump|spin|dance|nod|crouch|come|follow|orbit|freeze|go|wander|explore|drop|throw)\b/i.test(t);
    }
    function szChatInput(s: string, fromLocal: boolean = true): void {
        try {
            if (!s) return;
            let t = String(s).trim();
            if (!t) return;
            const prefixed = /^[.!\/]/.test(t);
            t = t.replace(/^[.!\/]\s*/, "");
            t = t.replace(/^(hey|hi|yo|ok|okay|please|can you|could you|would you|will you|make|let|go ahead and|i want you to)\b[\s,]*/i, "");
            t = t.replace(/^(the|my)\s+/i, "");
            t = t.replace(/^(it|him|her|them)\b[\s,]+/i, "bot ");
            t = t.replace(/\s+please$/i, "").trim();
            if (!t) return;
            const isCmd = prefixed || szLooksLikeCommand(t);
            if (!fromLocal && !isCmd) return;          // other players: only real commands, not random chatter
            let b = SZ.bots.length ? SZ.bots[0] : null;
            if (!b) b = szEnsureBot();
            if (isCmd) {
                let c = t;
                if (!szLooksLikeCommand(c)) c = "bot " + c;
                szCommand(c);
                szBotSay(b, szAckFor(t), true);
            } else {
                szBotSay(b, szBotAnswer(t, b), true);
            }
        } catch (_) {}
    }
    function szHookChat(): void {
        try {
            const hookClass = (k: any, ident: string, isSender: boolean) => {
                try {
                    if (!k) return;
                    const ms = k.methods;
                    for (let mi = 0; mi < ms.length; mi++) {
                        const m = ms[mi];
                        try {
                            const mn = String(m.name);
                            if (m.isStatic) continue;
                            if (/^set_/i.test(mn)) continue;          // setters (displayName, text...) are not chat events
                            if (!/send|chat|message|say|talk|receive|recv|add|show|display|handle|push|post|broadcast/i.test(mn)) continue;
                            const ps = m.parameters;
                            if (!ps || ps.length < 1) continue;
                            let strAt = -1;
                            for (let pi = 0; pi < ps.length; pi++) if (String(ps[pi].type.name).indexOf("String") >= 0) { strAt = pi; break; }
                            if (strAt < 0) continue;
                            const sender = isSender && /send|say|talk|submit|post/i.test(mn);
                            if (sender && !SZ.chat.m) {
                                SZ.chat.m = m; SZ.chat.argc = ps.length; SZ.chat.strAt = strAt;
                                // prebuild typed zero args so the send call never passes a number where a pointer/struct goes
                                try {
                                    const zeros: any[] = [];
                                    for (let pi = 0; pi < ps.length; pi++) {
                                        if (pi === strAt) { zeros.push(Il2Cpp.string("")); continue; }
                                        let z: any = ptr(0);
                                        try {
                                            const t = ps[pi].type;
                                            if (t.class.isEnum || t.isPrimitive) z = 0;
                                            else if (t.class.isValueType) z = szMakeZero(t);
                                        } catch (_) {}
                                        zeros.push(z);
                                    }
                                    SZ.chat.zeros = zeros;
                                } catch (_) {}
                            }
                            m.implementation = function (...args: any[]) {
                                try {
                                    if (!SZ.chat.sending) {
                                        if (sender) SZ.chat.inst = (this && this.handle) ? this.handle : this;
                                        const a = args[strAt];
                                        const s = a && a.content !== undefined ? String(a.content) : (typeof a === "string" ? a : "");
                                        if (s && !szChatSeen(s)) szChatInput(s, sender);
                                    }
                                } catch (_) {}
                                try { return m.invokeRaw((this && this.handle) ? this.handle : this, ...args); } catch (_) {}
                                try { return m.invokeRaw(this, ...args); } catch (_) {}
                            };
                        } catch (_) {}
                    }
                } catch (_) {}
            };
            const hooked = new Set<any>();
            try {
                const classes = AssemblyCSharp.classes;
                if (classes) {
                    for (let ci = 0; ci < classes.length; ci++) {
                        const k = classes[ci];
                        try {
                            if (!/chat/i.test(String(k.name))) continue;
                            hooked.add(k); hookClass(k, String(k.name), true);
                        } catch (_) {}
                    }
                }
            } catch (_) {}
            try { if (NetPlayer && !hooked.has(NetPlayer)) hookClass(NetPlayer, "NetPlayer", false); } catch (_) {}
        } catch (_) {}
    }

    // ── ESP + name tags (world space canvas, through walls) ────────────────
    let szFontCache: any = null;
    function szFont(): any {
        if (szFontCache && !szFontCache.isNull?.()) return szFontCache;
        try {
            const all = Resources.method("FindObjectsOfTypeAll", 1).inflate(Font).invoke();
            const n = all ? all.length : 0;
            for (let i = 0; i < n && i < 200; i++) { try { const f = all.get(i); if (f && !f.isNull?.()) { szFontCache = f; return f; } } catch (_) {} }
        } catch (_) {}
        for (const b of ["LegacyRuntime.ttf", "Arial.ttf"]) {
            try { const f = Resources.method("GetBuiltinResource", 1).inflate(Font).invoke(Il2Cpp.string(b)); if (f && !f.isNull?.()) { szFontCache = f; return f; } } catch (_) {}
        }
        return null;
    }
    function szEspRoot(): any {
        if (SZ.espCanvas && !SZ.espCanvas.isNull?.()) return SZ.espCanvas;
        try {
            const go = GameObject.new();
            try { go.method("set_name").invoke(Il2Cpp.string("sz_esp_root")); } catch (_) {}
            try { Object.method("DontDestroyOnLoad", 1).invoke(go); } catch (_) {}
            const cv = addComponent(go, Canvas);
            if (cv) { try { cv.method("set_renderMode").invoke(2); } catch (_) {} try { cv.method("set_sortingOrder").invoke(30000); } catch (_) {} }
            SZ.espCanvas = go;
            SZ.espCanvasT = go.method("get_transform").invoke();
            return go;
        } catch (e) { SZ.lastError = "esp root: " + e; return null; }
    }
    function szEspLabel(key: string): any {
        let e = SZ.espLabels.get(key);
        if (e && e.go && !e.go.isNull?.()) return e;
        if (!szEspRoot()) return null;
        try {
            const go = GameObject.new();
            try { go.method("set_name").invoke(Il2Cpp.string("sz_esp_" + key)); } catch (_) {}
            const tr = go.method("get_transform").invoke();
            try { tr.method("SetParent").invoke(SZ.espCanvasT, false); } catch (_) {}
            const txt = addComponent(go, Text);
            if (txt) {
                try { txt.method("set_font").invoke(szFont()); } catch (_) {}
                try { txt.method("set_fontSize").invoke(18); } catch (_) {}
                try { txt.method("set_alignment").invoke(4); } catch (_) {}
                try { txt.method("set_horizontalOverflow").invoke(1); } catch (_) {}
                try { txt.method("set_verticalOverflow").invoke(1); } catch (_) {}
                try { txt.method("set_raycastTarget").invoke(false); } catch (_) {}
                try { txt.method("set_color").invoke([1, 1, 1, 1]); } catch (_) {}
            }
            e = { go, tr, txt, tag: "" };
            SZ.espLabels.set(key, e);
            return e;
        } catch (e2) { SZ.lastError = "esp label: " + e2; return null; }
    }
    function szEspDrop(key: string): void {
        const e = SZ.espLabels.get(key);
        if (e) { try { if (e.go && !e.go.isNull?.()) Destroy(e.go); } catch (_) {} SZ.espLabels.delete(key); }
    }
    function szEspOff(): void {
        try { for (const k of Array.from(SZ.espLabels.keys())) szEspDrop(k); } catch (_) {}
        try { if (SZ.espCanvas && !SZ.espCanvas.isNull?.()) Destroy(SZ.espCanvas); } catch (_) {}
        SZ.espCanvas = null; SZ.espCanvasT = null;
    }
    function szEspTick(): void {
        if (!szBtn("ESP + Name Tags")) { if (SZ.espOn) { SZ.espOn = false; szEspOff(); } return; }
        SZ.espOn = true;
        if (time - SZ.espAt < 0.1) return;
        SZ.espAt = time;
        const head = getTransform(safeField(getInstance(), "headCollider"));
        if (!head) return;
        const cp = szArr(head.method("get_position").invoke());
        szEspRoot();
        const names = szBtn("ESP Names"), dist = szBtn("ESP Distance"), box = szBtn("ESP Box Brackets"), onlyWL = szBtn("ESP Whitelist Only");
        const seen: any = {};
        try {
            const ps = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
            const n = ps ? ps.length : 0;
            for (let i = 0; i < n && i < 64; i++) {
                try {
                    const p = ps.get(i);
                    if (!p || p.isNull?.()) continue;
                    try { if (playerIsLocal(p) && !szIsBot(p)) continue; } catch (_) {}
                    const key = String(p.handle);
                    seen[key] = true;
                    const e = szEspLabel(key); if (!e) continue;
                    if (onlyWL && !whitelistHasPlayer(p)) { try { e.go.method("SetActive").invoke(false); } catch (_) {} continue; }
                    const wp = szArr(getTransform(p).method("get_position").invoke());
                    const d = Math.hypot(wp[0] - cp[0], wp[1] - cp[1], wp[2] - cp[2]);
                    if (d > SZ.espMax) { try { e.go.method("SetActive").invoke(false); } catch (_) {} continue; }
                    const nm = getPlayerName(p);
                    let line = box ? "[" : "";
                    if (names) line += nm;
                    if (dist) line += (names ? "  " : "") + Math.round(d) + "m";
                    if (box) line += "]";
                    if (e.txt && e.tag !== line) { try { e.txt.method("set_text").invoke(Il2Cpp.string(line)); } catch (_) {} e.tag = line; }
                    const wy0 = wp[1] + 1.55;
                    let wy = wy0;
                    try {
                        const hp = p.field("head").value;
                        if (hp && !hp.isNull?.()) wy = szArr(hp.method("get_position").invoke())[1] + 0.3;
                    } catch (_) {}
                    try { e.tr.method("set_position").invoke(szV3(wp[0], wy, wp[2])); } catch (_) {}
                    try { e.tr.method("set_rotation").invoke(szLookQuat(szNorm([cp[0] - wp[0], cp[1] - wy, cp[2] - wp[2]]), [0, 1, 0])); } catch (_) {}
                    // constant on-screen size: world height ~= 0.016 * distance (18pt text at this scale)
                    const sc = Math.max(0.0012, Math.min(0.04, 0.0009 * Math.max(1, d)));
                    try { e.tr.method("set_localScale").invoke(szV3(sc, sc, sc)); } catch (_) {}
                    try { e.go.method("SetActive").invoke(true); } catch (_) {}
                } catch (_) {}
            }
        } catch (_) {}
        for (const k of Array.from(SZ.espLabels.keys())) if (!seen[k]) szEspDrop(k);
    }

    // ── fly (no fall), free cam, invisible rig ──────────────────────────────
    function szInvisOn(): void {
        if (SZ.invActive) return;
        try {
            const root = getTransform(getInstance());
            if (!root) return;
            const arr = Object.method("FindObjectsOfType").inflate(Renderer).invoke();
            const n = arr ? arr.length : 0;
            const rp = szArr(root.method("get_position").invoke());
            SZ.invRends = [];
            for (let i = 0; i < n && i < 4000; i++) {
                try {
                    const r = arr.get(i);
                    if (!r || r.isNull?.()) continue;
                    const t = getTransform(r);
                    if (!t || t.isNull?.()) continue;
                    // never hide another player's (or their held item's) renderers
                    try {
                        const np = getComponentInParent(t, NetPlayer);
                        if (np && !np.isNull?.() && !playerIsLocal(np)) continue;
                    } catch (_) {}
                    let under = false, cur: any = t;
                    for (let d = 0; d < 10 && cur && !cur.isNull?.(); d++) {
                        try { if (cur.handle.equals(root.handle)) { under = true; break; } } catch (_) {}
                        try { cur = cur.method("get_parent").invoke(); } catch (_) { cur = null; }
                    }
                    if (!under) {
                        const q = szArr(t.method("get_position").invoke());
                        if (Math.hypot(q[0] - rp[0], q[1] - rp[1], q[2] - rp[2]) > 0.5) continue;
                    }
                    let was = true;
                    try { was = !!r.method("get_enabled").invoke(); } catch (_) {}
                    SZ.invRends.push({ r, was });
                    try { r.method("set_enabled").invoke(false); } catch (_) {}
                } catch (_) {}
            }
            SZ.invActive = true;
        } catch (_) {}
    }
    function szInvisOff(): void {
        if (!SZ.invActive) { return; }
        SZ.invActive = false;
        for (const e of SZ.invRends) { try { if (e.was) e.r.method("set_enabled").invoke(true); } catch (_) {} }
        SZ.invRends = [];
    }
    function szFlyStart(): void {
        if (SZ.flying) return;
        const rb = getRigidbody();
        SZ.flySaved = { rb, gravity: true, constraints: 0 };
        if (rb && !rb.isNull?.()) {
            try { SZ.flySaved.gravity = !!rb.method("get_useGravity").invoke(); } catch (_) {}
            try { SZ.flySaved.constraints = rb.method("get_constraints").invoke(); } catch (_) {}
            try { rb.method("set_useGravity").invoke(false); } catch (_) {}
            try { rb.method("set_constraints").invoke(0); } catch (_) {}
            try { rb.method("set_velocity").invoke(szV3(0, 0, 0)); } catch (_) {}
        }
        SZ.flying = true;
    }
    function szFlyStop(): void {
        if (!SZ.flying) return;
        SZ.flying = false;
        const s = SZ.flySaved;
        const rb = getRigidbody() || (s && s.rb);
        if (rb && !rb.isNull?.()) {
            try { rb.method("set_velocity").invoke(szV3(0, 0, 0)); } catch (_) {}
            if (s) {
                try { rb.method("set_useGravity").invoke(!!s.gravity); } catch (_) {}
                try { rb.method("set_constraints").invoke(s.constraints); } catch (_) {}
            }
        }
        SZ.flySaved = null;
    }
    function szFlyTick(): void {
        const holdBtn = szBtn("Fly (hover, no fall)");
        const stickBtn = szBtn("Joystick Fly");
        const noHover = szBtn("No Hover (drop on release)");
        const want = stickBtn || (holdBtn && rightPrimary) || (holdBtn && !noHover && SZ.flying);
        if (SZ.flying && rightSecondary) { szFlyStop(); return; }
        if (want) {
            if (!SZ.flying) szFlyStart();
            const head = getTransform(safeField(getInstance(), "headCollider"));
            const f = head ? szArr(head.method("get_forward").invoke()) : [0, 0, 1];
            const r = head ? szArr(head.method("get_right").invoke()) : [1, 0, 0];
            const flat = szNorm([f[0], 0, f[2]]), rf = szNorm([r[0], 0, r[2]]);
            const lx = Math.abs(leftStickX) > 0.15 ? leftStickX : 0;
            const ly = Math.abs(leftStickY) > 0.15 ? leftStickY : 0;
            const rvy = stickBtn && Math.abs(rightStickY) > 0.15 ? rightStickY : 0;
            const vert = (rightTrigger ? 1 : 0) - (leftTrigger ? 1 : 0) + rvy;
            const spd = SZ.flySpeed;
            const vx = (flat[0] * ly + rf[0] * lx) * spd, vy = vert * spd, vz = (flat[2] * ly + rf[2] * lx) * spd;
            const rb = getRigidbody();
            if (rb && !rb.isNull?.()) {
                try { rb.method("set_useGravity").invoke(false); } catch (_) {}
                try { rb.method("set_velocity").invoke(szV3(vx, vy, vz)); } catch (_) {}
            } else {
                try {
                    const tf = getTransform(getInstance());
                    const p = szArr(tf.method("get_position").invoke());
                    tf.method("set_position").invoke(szV3(p[0] + vx * deltaTime, p[1] + vy * deltaTime, p[2] + vz * deltaTime));
                } catch (_) {}
            }
        } else if (SZ.flying) szFlyStop();
    }
    function szFcamViewTf(): any {
        try {
            const pc = szPCInstance();
            if (!pc || pc.isNull?.()) return null;
            const pv = pc.method("get_playerView").invoke();
            if (!pv || pv.isNull?.()) return null;
            const cam = pv.field("_cameraTransform").value;
            return cam && !cam.isNull?.() ? cam : null;
        } catch (_) { return null; }
    }
    function szFcamEnter(): void {
        const cam = szFcamViewTf();
        if (!cam) return;
        SZ.fcamTf = cam;
        try { SZ.fcamSaveP = cam.method("get_position").invoke(); } catch (_) {}
        try { SZ.fcamSaveR = cam.method("get_rotation").invoke(); } catch (_) {}
        SZ.fcamActive = true;
        sendNotification("free cam on", false);
    }
    function szFcamExit(): void {
        if (!SZ.fcamActive) return;
        SZ.fcamActive = false;
        const cam = SZ.fcamTf;
        if (cam && !cam.isNull?.()) {
            try { if (SZ.fcamSaveP) cam.method("set_position").invoke(SZ.fcamSaveP); } catch (_) {}
            try { if (SZ.fcamSaveR) cam.method("set_rotation").invoke(SZ.fcamSaveR); } catch (_) {}
        }
        SZ.fcamTf = null; SZ.fcamSaveP = null; SZ.fcamSaveR = null;
        sendNotification("free cam off", false);
    }
    function szFcamTick(): void {
        if (!szBtn("Free Cam")) { if (SZ.fcamActive) szFcamExit(); return; }
        if (!SZ.fcamActive) { szFcamEnter(); if (!SZ.fcamActive) return; }
        const cam = SZ.fcamTf;
        if (!cam || cam.isNull?.()) { SZ.fcamActive = false; return; }
        const p = szArr(cam.method("get_position").invoke());
        let f = szNorm(szArr(cam.method("get_forward").invoke()));
        const rx = Math.abs(rightStickX) > 0.15 ? rightStickX : 0, ry = Math.abs(rightStickY) > 0.15 ? rightStickY : 0;
        if (rx || ry) {
            if (rx) f = szNorm(szRotAxis(f, [0, 1, 0], -rx * 90 * deltaTime));
            if (ry) f = szNorm(szRotAxis(f, szNorm(szCross([0, 1, 0], f)), -ry * 60 * deltaTime));
            try { cam.method("set_rotation").invoke(szLookQuat(f, [0, 1, 0])); } catch (_) {}
        }
        const r = szNorm(szCross([0, 1, 0], f));
        const lx = Math.abs(leftStickX) > 0.15 ? leftStickX : 0, ly = Math.abs(leftStickY) > 0.15 ? leftStickY : 0;
        const up = (rightTrigger ? 1 : 0) - (leftTrigger ? 1 : 0);
        const sp = SZ.fcamSpeed * deltaTime;
        const np = [p[0] + (f[0] * ly + r[0] * lx) * sp, p[1] + (f[1] * ly + up) * sp, p[2] + (f[2] * ly + r[2] * sp)];
        try { cam.method("set_position").invoke(szV3(np[0], np[1], np[2])); } catch (_) {}
    }

    // ── soundboard: wav + mp3 from Download / Music / Documents / app files ──
    function szWavDirs(): string[] {
        return [
            "/storage/emulated/0/Download",
            "/sdcard/Download",
            "/storage/emulated/0/Downloads",
            "/sdcard/Downloads",
            "/storage/emulated/0/Download/sounds",
            "/storage/emulated/0/Download/Sounds",
            "/storage/emulated/0/Download/Soundboard",
            "/storage/emulated/0/Music",
            "/sdcard/Music",
            "/storage/emulated/0/Documents",
            "/storage/emulated/0/Documents/Sounds",
            "/storage/emulated/0/Android/data/woosterGames.animalCompany/files",
            "/storage/emulated/0/Android/data/woosterGames.animalCompany/files/sounds",
            "/sdcard/Android/data/woosterGames.animalCompany/files",
            "/sdcard/Android/data/woosterGames.animalCompany/files/sounds",
        ];
    }
    function szWavDir(): string { return "/storage/emulated/0/Download"; }
    function szWavExtOk(p: string): boolean {
        const s = String(p || "").toLowerCase();
        return s.endsWith(".wav") || s.endsWith(".mp3");
    }
    function szWavRefresh(): string {
        try {
            const Directory = Il2Cpp.corlib.class("System.IO.Directory");
            const seen: any = {};
            const out: string[] = [];
            let scanned = 0;
            const dirs = szWavDirs();
            for (let di = 0; di < dirs.length; di++) {
                const dir = dirs[di];
                try {
                    if (!Directory.method("Exists", 1).invoke(Il2Cpp.string(dir))) continue;
                    scanned++;
                    const arr = Directory.method("GetFiles", 1).invoke(Il2Cpp.string(dir));
                    const n = arr ? arr.length : 0;
                    for (let i = 0; i < n; i++) {
                        try {
                            const s = arr.get(i);
                            const full = String(s && s.content !== undefined ? s.content : s || "");
                            if (!full || !szWavExtOk(full)) continue;
                            const key = full.toLowerCase();
                            if (seen[key]) continue;
                            seen[key] = true; out.push(full);
                        } catch (_) {}
                    }
                } catch (_) {}
            }
            // keep the old dedicated sounds folder around for convenience, never required
            try {
                const legacy = "/sdcard/Android/data/woosterGames.animalCompany/files/sounds";
                if (!Directory.method("Exists", 1).invoke(Il2Cpp.string(legacy))) { try { Directory.method("CreateDirectory", 1).invoke(Il2Cpp.string(legacy)); } catch (_) {} }
            } catch (_) {}
            out.sort((a: any, b: any) => String(String(a).split("/").pop()).localeCompare(String(String(b).split("/").pop())));
            SZ.wav.files = out;
            if (SZ.wav.index >= out.length) SZ.wav.index = 0;
            SZ.wav.status = out.length + " sound(s) - " + out.filter((f: any) => /\.wav$/i.test(f)).length + " wav, " + out.filter((f: any) => /\.mp3$/i.test(f)).length + " mp3 (scanned " + scanned + " folder(s): Download, Music, Documents, app files)";
            return SZ.wav.status;
        } catch (e) { SZ.wav.status = "scan failed: " + e; return SZ.wav.status; }
    }
    function szRawArray(klass: any, count: number, data: ArrayBuffer): any {
        const arr = Il2Cpp.array(klass, count);
        let base: any = null;
        try { base = arr.elements.handle; } catch (_) {}
        if (!base) base = arr.handle.add(Process.pointerSize * 4);
        base.writeByteArray(data);
        return arr;
    }
    function szReadFileBytes(path: string): any {
        try {
            const FileCls = Il2Cpp.corlib.class("System.IO.File");
            const arr = FileCls.method("ReadAllBytes", 1).invoke(Il2Cpp.string(path));
            if (!arr) return null;
            const len = arr.length as number;
            if (!len) return null;
            let base: any = null;
            try { base = arr.elements.handle; } catch (_) {}
            if (!base) base = arr.handle.add(Process.pointerSize * 4);
            return { ptr: base, len, keep: arr };
        } catch (e) { SZ.wav.status = "read failed: " + e; return null; }
    }
    function szDecodeWav(ptr: any, len: number): any {
        try {
            const bytes = new Uint8Array(ptr.readByteArray(len) as ArrayBuffer);
            if (bytes.length < 12) return null;
            const dv = new DataView(bytes.buffer);
            const tag = (o: number) => String.fromCharCode(bytes[o], bytes[o + 1], bytes[o + 2], bytes[o + 3]);
            if (tag(0) !== "RIFF" || tag(8) !== "WAVE") return null;
            const readFmt = (o: number, size: number): any => {
                if (size < 16) return null;
                const f: any = { format: dv.getUint16(o + 8, true), channels: dv.getUint16(o + 10, true), rate: dv.getUint32(o + 12, true), bits: dv.getUint16(o + 22, true) };
                if (f.format === 0xFFFE && size >= 40) {
                    const valid = dv.getUint16(o + 26, true);
                    if (valid) f.bits = valid;
                    f.format = dv.getUint16(o + 32, true) === 3 ? 3 : 1;
                }
                if (f.format !== 1 && f.format !== 3) return null;
                if (!f.channels || f.channels > 8 || !f.rate) return null;
                return f;
            };
            let o = 12, fmt: any = null, dataOff = -1, dataLen = 0;
            while (o + 8 <= bytes.length) {
                const id = tag(o), size = dv.getUint32(o + 4, true);
                if (id === "fmt ") fmt = readFmt(o, size);
                else if (id === "data") { dataOff = o + 8; dataLen = size; break; }
                o += 8 + size + (size & 1);
            }
            if (!fmt || dataOff < 0) return null;
            if (dataOff + dataLen > bytes.length) dataLen = bytes.length - dataOff;
            const ch = Math.max(1, fmt.channels | 0), bits = fmt.bits | 0, fmtTag = fmt.format | 0;
            const bytesPer = bits >> 3;
            if (bytesPer < 1) { SZ.wav.status = "unsupported wav bit depth: " + bits; return null; }
            const frames = Math.floor(dataLen / (bytesPer * ch));
            if (!frames) return null;
            const out = new Float32Array(frames * ch);
            for (let f = 0; f < frames; f++) {
                for (let c = 0; c < ch; c++) {
                    const p = dataOff + (f * ch + c) * bytesPer;
                    let v = 0;
                    if (fmtTag === 3 && bits === 32) v = dv.getFloat32(p, true);
                    else if (bits === 8) v = (dv.getUint8(p) - 128) / 128;
                    else if (bits === 16) v = dv.getInt16(p, true) / 32768;
                    else if (bits === 24) {
                        const raw = dv.getUint8(p) | (dv.getUint8(p + 1) << 8) | (dv.getUint8(p + 2) << 16);
                        v = ((raw & 0x800000) ? raw - 0x1000000 : raw) / 8388608;
                    } else if (bits === 32) v = dv.getInt32(p, true) / 2147483648;
                    out[f * ch + c] = v;
                }
            }
            return { rate: fmt.rate, channels: ch, data: out };
        } catch (e) { SZ.wav.status = "decode failed: " + e; return null; }
    }
    function szMp3Ensure(path: string): any {
        for (let i = 0; i < SZ.wav.pending.length; i++) if (SZ.wav.pending[i].path === path) return null;
        try {
            const img = Il2Cpp.domain.tryAssembly("UnityEngine.UnityWebRequestAudioModule")?.image;
            if (!img) { SZ.wav.status = "mp3: no UnityWebRequestAudioModule in this build"; return null; }
            const dha = img.tryClass("UnityEngine.Networking.DownloadHandlerAudioClip");
            const uwm = img.tryClass("UnityEngine.Networking.UnityWebRequestMultimedia");
            if (!dha || !uwm) { SZ.wav.status = "mp3: DownloadHandlerAudioClip stripped"; return null; }
            const url = "file://" + String(path).replace(/ /g, "%20");
            const req = uwm.method("GetAudioClip", 2).invoke(Il2Cpp.string(url), 13);   // AudioType.MPEG = 13
            if (!req || req.isNull?.()) { SZ.wav.status = "mp3 request failed"; return null; }
            SZ.wav.pending.push({ path, req, at: Date.now() });
            SZ.wav.status = "loading mp3 " + String(path).split("/").pop();
        } catch (e) { SZ.wav.status = "mp3 error: " + e; }
        return null;
    }
    function szMp3Poll(): void {
        if (!SZ.wav.pending.length) return;
        for (let i = SZ.wav.pending.length - 1; i >= 0; i--) {
            const p = SZ.wav.pending[i];
            try {
                const done = p.req.method("get_isDone", 0).invoke();
                if (!done) { if (Date.now() - p.at > 15000) { SZ.wav.pending.splice(i, 1); SZ.wav.status = "mp3 timeout"; } continue; }
                let err = "";
                try {
                    const e = p.req.method("get_error", 0).invoke();
                    err = (e && !e.isNull?.()) ? String(e.content !== undefined ? e.content : e) : "";
                } catch (_) {}
                if (err) { SZ.wav.pending.splice(i, 1); SZ.wav.status = "mp3 failed: " + err; continue; }
                let clip = null;
                try {
                    const img = Il2Cpp.domain.tryAssembly("UnityEngine.UnityWebRequestAudioModule")?.image;
                    const dha = img ? img.tryClass("UnityEngine.Networking.DownloadHandlerAudioClip") : null;
                    if (dha) clip = dha.method("GetContent", 1).invoke(p.req);
                } catch (_) {}
                if (!clip || clip.isNull?.()) { try { const dh = p.req.method("get_downloadHandler", 0).invoke(); clip = dh.method("GetContent", 0).invoke(); } catch (_) {} }
                SZ.wav.pending.splice(i, 1);
                if (clip && !clip.isNull?.()) {
                    SZ.wav.cache.set(p.path, clip);
                    SZ.wav.status = "loaded mp3 " + String(p.path).split("/").pop();
                    if (SZ.wav.want && SZ.wav.want.path === p.path) { const w = SZ.wav.want; SZ.wav.want = null; szWavStart(p.path, clip, !!w.localOnly); }
                } else SZ.wav.status = "mp3 done but no clip";
            } catch (e) { SZ.wav.pending.splice(i, 1); SZ.wav.status = "mp3 poll: " + e; }
        }
    }
    function szWavClip(path: string): any {
        const hit = SZ.wav.cache.get(path);
        if (hit && !hit.isNull?.()) return hit;
        if (/\.mp3$/i.test(String(path))) return szMp3Ensure(path);
        const raw = szReadFileBytes(path);
        if (!raw) return null;
        const wav = szDecodeWav(raw.ptr, raw.len);
        if (!wav || !wav.data.length) { SZ.wav.status = "not a readable .wav: " + path; return null; }
        try {
            const AudioClipCls = images["UnityEngine.AudioModule"].class("UnityEngine.AudioClip");
            const frames = Math.floor(wav.data.length / wav.channels);
            const name = String(path).split("/").pop() || "clip";
            const clip = AudioClipCls.method("Create", 5).invoke(Il2Cpp.string(name), frames, wav.channels, wav.rate, false);
            if (!clip || clip.isNull?.()) { SZ.wav.status = "AudioClip.Create refused"; return null; }
            const FloatArr = Il2Cpp.corlib.class("System.Single");
            const arr = szRawArray(FloatArr, wav.data.length, wav.data.buffer as ArrayBuffer);
            let set = false;
            try { clip.method("SetData", 2).invoke(arr, 0); set = true; } catch (_) {}
            if (!set) { SZ.wav.status = "AudioClip.SetData refused"; return null; }
            SZ.wav.cache.set(path, clip);
            SZ.wav.status = "loaded " + name + " (" + (frames / wav.rate).toFixed(2) + "s, " + wav.rate + "Hz, " + wav.channels + "ch)";
            return clip;
        } catch (e) { SZ.wav.status = "clip build failed: " + e; return null; }
    }
    function szWavMonitor(src: any, clip: any, loop: boolean): void {
        try {
            if (!SZ.wav.monitor) {
                if (SZ.wav.monitorSrc && !SZ.wav.monitorSrc.isNull?.()) { try { SZ.wav.monitorSrc.method("Stop").invoke(); } catch (_) {} }
                return;
            }
            if (!SZ.wav.monitorSrc || SZ.wav.monitorSrc.isNull?.()) {
                const go = GameObject.new();
                try { go.method("set_name").invoke(Il2Cpp.string("sz_wav_monitor")); } catch (_) {}
                try { Object.method("DontDestroyOnLoad", 1).invoke(go); } catch (_) {}
                SZ.wav.monitorSrc = addComponent(go, AudioSource);
            }
            const a = SZ.wav.monitorSrc;
            if (!a || a.isNull?.()) return;
            try { a.method("set_spatialBlend").invoke(0); } catch (_) {}
            try { a.method("set_clip").invoke(clip); } catch (_) {}
            try { a.method("set_loop").invoke(!!loop); } catch (_) {}
            try { a.method("set_volume").invoke(1.0); } catch (_) {}
            try { a.method("Stop").invoke(); } catch (_) {}
            try { a.method("Play").invoke(); } catch (_) {}
        } catch (_) {}
    }
    function szWavRestore(): void {
        try {
            const player = szLocalNP();
            if (player && !player.isNull?.()) {
                const rec = szObjAny(player, ["_recorder", "recorder"]);
                if (rec && !rec.isNull?.()) {
                    try { rec.method("set_SourceType").invoke(0); } catch (_) {}
                    try { rec.method("set_AudioClip").invoke(ptr(0)); } catch (_) {}
                    try { rec.method("set_LoopAudioClip").invoke(false); } catch (_) {}
                    try { rec.method("set_DebugEchoMode").invoke(false); } catch (_) {}
                    try { rec.method("RestartRecording").invoke(); } catch (_) {}
                }
            }
            if (SZ.wav.monitorSrc && !SZ.wav.monitorSrc.isNull?.()) { try { SZ.wav.monitorSrc.method("Stop").invoke(); } catch (_) {} }
        } catch (_) {}
    }
    function szWavStart(file: string, clip: any, localOnly: boolean = false): string {
        let len = 3;
        try { len = clip.method("get_length").invoke() as number; } catch (_) {}
        szWavMonitor(SZ.wav.monitorSrc, clip, SZ.wav.loop);
        if (localOnly) {
            SZ.wav.status = "playing locally: " + String(file).split("/").pop();
            return SZ.wav.status;
        }
        try {
            const player = szLocalNP();
            if (!player || player.isNull?.()) { SZ.wav.status = "playing locally (local player not found)"; return SZ.wav.status; }
            const rec = szObjAny(player, ["_recorder", "recorder"]);
            if (!rec || rec.isNull?.()) { SZ.wav.status = "playing locally (no voice recorder found)"; return SZ.wav.status; }
            rec.method("set_SourceType").invoke(1);
            rec.method("set_AudioClip").invoke(clip);
            try { rec.method("set_LoopAudioClip").invoke(!!SZ.wav.loop); } catch (_) {}
            try { rec.method("set_DebugEchoMode").invoke(true); } catch (_) {}
            rec.method("RestartRecording").invoke();
            SZ.wav.restoreAt = SZ.wav.loop ? 0 : Date.now() + Math.max(200, Math.abs(len) * 1000) + 250;
            SZ.wav.status = "playing to the room: " + String(file).split("/").pop() + (SZ.wav.loop ? " (loop)" : "");
        } catch (e) { SZ.wav.status = "voice push failed: " + e; }
        return SZ.wav.status;
    }
    function szWavPlay(path: string | null = null, localOnly: boolean = false): string {
        const f = path || SZ.wav.files[SZ.wav.index];
        if (!f) { szWavRefresh(); if (!SZ.wav.files.length) { SZ.wav.status = "no sounds found - drop .wav / .mp3 in Download then Rescan"; return SZ.wav.status; } }
        const file = path || SZ.wav.files[SZ.wav.index];
        const clip = szWavClip(file);
        if (!clip) {
            if (/\.mp3$/i.test(file)) { SZ.wav.want = { path: file, localOnly: localOnly }; return SZ.wav.status; }
            return SZ.wav.status;
        }
        return szWavStart(file, clip, localOnly);
    }

    // ── RPC guard (all RPC_* on NetPlayer) + lag / crash guns ──────────────
    function szInstallRpcGuard(): void {
        if (SZ.rpc.installed) return;
        SZ.rpc.installed = true;
        try {
            const methods = NetPlayer.methods;
            const rules = /teleport|jelly|color|colour|buff|scale|stun|force|knock|hit|damage/i;
            const seen = new Set<string>();
            for (let i = 0; i < methods.length; i++) {
                const m = methods[i];
                try {
                    const nm = String(m.name);
                    if (nm.indexOf("RPC_") !== 0 || !rules.test(nm)) continue;
                    let ols: any[] = [];
                    try { ols = NetPlayer.method(nm).overloads(); } catch (_) { ols = [m]; }
                    for (let k = 0; k < ols.length; k++) {
                        const ov = ols[k];
                        try {
                            // the same method shows up once per overload scan: arm each address once
                            let key = nm + "#" + ov.parameterCount;
                            try { const va = ov.virtualAddress; if (va && !va.isNull?.()) key = String(va); } catch (_) {}
                            if (seen.has(key)) continue;
                            seen.add(key);
                            ov.implementation = function (...args: any[]) {
                                if (SZ.rpc.guard && shouldBlock(this)) { SZ.rpc.blocked++; return; }
                                // implementation blocks get an Il2Cpp.Object as `this`; raw invoke needs the handle
                                try { return ov.invokeRaw(this.handle, ...args); } catch (_) {}
                                try { return ov.invokeRaw(this, ...args); } catch (_) {}
                            };
                            SZ.rpc.armed++;
                        } catch (_) {}
                    }
                } catch (_) {}
            }
            console.log("[sz] RPC guard armed on " + SZ.rpc.armed + " methods");
        } catch (e) { console.log("[sz] RPC guard: " + e); }
    }
    function szGunTarget(): any {
        try {
            const gd = renderGun();
            const ray = gd && gd.ray;
            if (!ray || (ray.handle && ray.handle.isNull?.())) return null;
            const col = ray.method("get_collider").invoke();
            if (!col || col.isNull?.()) return null;
            const p = getComponentInParent(col, NetPlayer);
            return p && !p.isNull?.() ? p : null;
        } catch (_) { return null; }
    }
    function szAllOthers(): any[] {
        const out: any[] = [];
        try {
            const ps = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
            const n = ps ? ps.length : 0;
            for (let i = 0; i < n; i++) {
                try { const p = ps.get(i); if (!p || p.isNull?.()) continue; if (szIsMe(p) || szIsBot(p)) continue; out.push(p); } catch (_) {}
            }
        } catch (_) {}
        return out;
    }

    // ── new category builders ───────────────────────────────────────────────
    function szBuildSpawning(): any[] {
        const out: any[] = [];
        const edge = (fn: any) => { let prev = false; return () => { const d = rightGrab; if (d && !prev) fn(); prev = d; }; };
        const front = (dist: number) => {
            const head = getTransform(safeField(getInstance(), "headCollider"));
            const p = head ? szArr(head.method("get_position").invoke()) : [0, 0, 0];
            const f = head ? szArr(head.method("get_forward").invoke()) : [0, 0, 1];
            return [p[0] + f[0] * dist, p[1], p[2] + f[2] * dist];
        };
        out.push(new ButtonInfo({ buttonText: "Exit Spawning", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false, toolTip: "Back to main." }));
        out.push(new ButtonInfo({ buttonText: "Spawn Item (grip)", isTogglable: true, method: edge(() => { const h = szHandTransform(); if (!h) return; szSpawnItemNow(selectedItemId, h.method("get_position").invoke(), h.method("get_rotation").invoke()); sendNotification("spawned " + selectedItemId, false); }), toolTip: "Hold grip: spawn the selected item in your hand" }));
        out.push(new ButtonInfo({ buttonText: "Spawn 10 Items (grip)", isTogglable: true, method: edge(() => { const c = front(1.2); for (let i = 0; i < 10; i++) szQueueSpawn("item", selectedItemId, szV3(c[0] + (Math.random() - 0.5) * 0.8, c[1] + 0.5, c[2] + (Math.random() - 0.5) * 0.8)); sendNotification("queued 10", false); }), toolTip: "Hold grip: queue 10 of the selected item" }));
        out.push(new ButtonInfo({ buttonText: "Ring of 12 (grip)", isTogglable: true, method: edge(() => { const c = front(0.6); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; szQueueSpawn("item", selectedItemId, szV3(c[0] + Math.cos(a) * 2.2, c[1], c[2] + Math.sin(a) * 2.2)); } sendNotification("queued ring 12", false); }), toolTip: "Hold grip: ring of 12 items around you" }));
        out.push(new ButtonInfo({ buttonText: "Line of 16 (grip)", isTogglable: true, method: edge(() => { const c = front(1.0); for (let i = 0; i < 16; i++) szQueueSpawn("item", selectedItemId, szV3(c[0] + (i - 7.5) * 1.2, c[1], c[2])); sendNotification("queued line 16", false); }), toolTip: "Hold grip: line of 16 items" }));
        out.push(new ButtonInfo({ buttonText: "Sphere of 48 (grip)", isTogglable: true, method: edge(() => { const c = front(1.0); for (let i = 0; i < 48; i++) { const phi = Math.acos(1 - 2 * (i + 0.5) / 48), th = Math.PI * (1 + Math.sqrt(5)) * i; szQueueSpawn("item", selectedItemId, szV3(c[0] + 2.4 * Math.sin(phi) * Math.cos(th), c[1] + 2.4 * Math.cos(phi), c[2] + 2.4 * Math.sin(phi) * Math.sin(th))); } sendNotification("queued sphere 48", false); }), toolTip: "Hold grip: sphere of 48 items" }));
        out.push(new ButtonInfo({ buttonText: "4x4 Above Head (grip)", isTogglable: true, method: edge(() => { const h = szArr(szHeadPos()); for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) szQueueSpawn("item", selectedItemId, szV3(h[0] + (x - 2) * 0.5, h[1] + 2.0, h[2] + (y - 2) * 0.5)); sendNotification("queued 4x4", false); }), toolTip: "Hold grip: 4x4 grid above your head" }));
        out.push(new ButtonInfo({ buttonText: "Rain 24 (grip)", isTogglable: true, method: edge(() => { const h = szArr(szHeadPos()); for (let i = 0; i < 24; i++) szQueueSpawn("item", selectedItemId, szV3(h[0] + (Math.random() - 0.5) * 8, h[1] + 12 + Math.random() * 6, h[2] + (Math.random() - 0.5) * 8)); sendNotification("queued rain 24", false); }), toolTip: "Hold grip: rain 24 items from above" }));
        out.push(new ButtonInfo({ buttonText: "Spawn Prefab At Aim (grip)", isTogglable: true, method: edge(() => { let p = front(2.0); try { const gd = renderGun(); const ray = gd && gd.ray; if (ray && !(ray.handle && ray.handle.isNull?.())) p = szArr(ray.method("get_point").invoke()); } catch (_) {} szNetSpawn(selectedPrefabId, szV3(p[0], p[1], p[2]), identityQuaternion); sendNotification("prefab " + selectedPrefabId, false); }), toolTip: "Hold grip: spawn the selected prefab where you aim" }));
        out.push(new ButtonInfo({ buttonText: "Prefab Ring of 8 (grip)", isTogglable: true, method: edge(() => { const c = front(0.8); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; szQueueSpawn("prefab", selectedPrefabId, szV3(c[0] + Math.cos(a) * 2.5, c[1], c[2] + Math.sin(a) * 2.5), identityQuaternion); } sendNotification("queued prefab ring", false); }), toolTip: "Hold grip: ring of 8 selected prefabs" }));
        out.push(new ButtonInfo({ buttonText: "Spawn Mob (grip)", isTogglable: true, method: edge(() => { const h = szHandTransform(); if (!h) return; szSpawnMobNow(selectedMobEntry, h.method("get_position").invoke(), identityQuaternion); sendNotification("mob " + selectedMobEntry.name, false); }), toolTip: "Hold grip: spawn the selected mob in your hand" }));
        out.push(new ButtonInfo({ buttonText: "Mob Ring of 6 (grip)", isTogglable: true, method: edge(() => { const c = front(0.8); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; szQueueSpawn("mob", selectedMobEntry.name, szV3(c[0] + Math.cos(a) * 2.5, c[1], c[2] + Math.sin(a) * 2.5), identityQuaternion); } sendNotification("queued mob ring", false); }), toolTip: "Hold grip: ring of 6 selected mobs" }));
        out.push(new ButtonInfo({ buttonText: "Random Hue On Spawn", isTogglable: true, method: () => {}, toolTip: "Every spawn rolls a random hue" }));
        out.push(new ButtonInfo({ buttonText: "Random Sat On Spawn", isTogglable: true, method: () => {}, toolTip: "Every spawn rolls a random saturation" }));
        out.push(new ButtonInfo({ buttonText: "Random Scale On Spawn", isTogglable: true, method: () => {}, toolTip: "Every spawn rolls a random scale" }));
        out.push(new ButtonInfo({ buttonText: "Clear Spawn Queue", isTogglable: false, method: () => { SZ.queue = []; sendNotification("queue cleared", false); }, toolTip: "Empty the spawn queue" }));
        out.push(new ButtonInfo({ buttonText: "Spawn Status", isTogglable: false, method: () => { sendNotification("spawns ok " + SZ.ok + " fail " + SZ.fail + " queued " + SZ.queue.length + " | runner " + (szRunner() ? "ok" : "none") + " local " + (szLocalNP() ? "ok" : "none") + (SZ.lastError ? " | " + SZ.lastError : ""), false); }, toolTip: "Show spawn counters, lookups and last error" }));
        return out;
    }
    function szBuildBots(): any[] {
        const out: any[] = [];
        const edge = (fn: any) => { let prev = false; return () => { const d = rightGrab; if (d && !prev) fn(); prev = d; }; };
        out.push(new ButtonInfo({ buttonText: "Exit Bots", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false, toolTip: "Back to main." }));
        out.push(new ButtonInfo({ buttonText: "Spawn Bot", isTogglable: false, method: () => { const b = szBotSpawnFront(""); if (b) szBotGreet(b); else sendNotification("bot spawn failed — check Spawn Status", false); }, toolTip: "Spawns a networked bot player next to you - it says what can I do for you" }));
        out.push(new ButtonInfo({ buttonText: "Bot Status", isTogglable: false, method: () => { const r = szRunner(); const pf = szBotPrefab(); const sm = r ? szBotSpawnMethods(r) : []; sendNotification(SZ.bots.length + " bot(s) | runner " + (r ? "ok" : "none") + " prefab " + (pf ? "found" : "none") + " Spawns " + sm.length, false); }, toolTip: "Show bot lookup state: runner, prefab, overloads" }));
        out.push(new ButtonInfo({ buttonText: "Bot Join Lobby", isTogglable: true, method: () => {}, enableMethod: () => { SZ.botJoin.armed = true; sendNotification("bot will join the next lobby you join", false); }, disableMethod: () => { SZ.botJoin.armed = false; sendNotification("bot will stay out of new lobbies", false); }, toolTip: "Only when ticked: the bot follows you into the next lobby you join" }));
        out.push(new ButtonInfo({ buttonText: "Bot Add (grip)", isTogglable: true, method: edge(() => { szBotSpawn(szHeadPos(), identityQuaternion); }), toolTip: "Hold grip: spawn a fake networked player at your feet" }));
        out.push(new ButtonInfo({ buttonText: "Bot Ring of 8 (grip)", isTogglable: true, method: edge(() => { const c = szArr(szHeadPos()); let made = 0; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; if (szBotSpawn(szV3(c[0] + Math.cos(a) * 2.5, c[1], c[2] + Math.sin(a) * 2.5))) made++; } sendNotification("bots " + made + "/8", false); }), toolTip: "Hold grip: ring of 8 bots" }));
        out.push(new ButtonInfo({ buttonText: "Bot Line of 10 (grip)", isTogglable: true, method: edge(() => { const c = szArr(szHeadPos()); let made = 0; for (let i = 0; i < 10; i++) { if (szBotSpawn(szV3(c[0] + (i - 4.5) * 1.2, c[1], c[2]))) made++; } sendNotification("bots " + made + "/10", false); }), toolTip: "Hold grip: line of 10 bots" }));
        out.push(new ButtonInfo({ buttonText: "Bots Follow Me", isTogglable: true, method: () => { for (const b of SZ.bots) b.mode = "follow"; }, toolTip: "Bots follow your position" }));
        out.push(new ButtonInfo({ buttonText: "Bots Orbit Me", isTogglable: true, method: () => { for (const b of SZ.bots) b.mode = "orbit"; }, toolTip: "Bots orbit around you" }));
        out.push(new ButtonInfo({ buttonText: "Bots Freeze", isTogglable: true, method: () => { for (const b of SZ.bots) b.mode = "freeze"; }, toolTip: "Bots stay where they are" }));
        out.push(new ButtonInfo({ buttonText: "Bots TP To Me", isTogglable: false, method: () => { sendNotification("tp'd " + szBotTeleportHere() + " bot(s)", false); }, toolTip: "Teleport all bots to you" }));
        out.push(new ButtonInfo({ buttonText: "Bot Scale Up (grip)", isTogglable: true, method: edge(() => { SZ.botScaleVal = Math.min(20, SZ.botScaleVal + 0.25); for (const b of SZ.bots) szBotSetScale(b, SZ.botScaleVal); sendNotification("bot scale " + SZ.botScaleVal, false); }), toolTip: "Hold grip: scale bots up" }));
        out.push(new ButtonInfo({ buttonText: "Bot Scale Down (grip)", isTogglable: true, method: edge(() => { SZ.botScaleVal = Math.max(0.1, SZ.botScaleVal - 0.25); for (const b of SZ.bots) szBotSetScale(b, SZ.botScaleVal); sendNotification("bot scale " + SZ.botScaleVal, false); }), toolTip: "Hold grip: scale bots down" }));
        out.push(new ButtonInfo({ buttonText: "Bot Spawn Item (grip)", isTogglable: true, method: edge(() => { let made = 0; for (const b of SZ.bots) { const bp = szArr(b.tf.method("get_position").invoke()); if (szSpawnItemNow(selectedItemId, szV3(bp[0], bp[1] + 1.0, bp[2]))) made++; } sendNotification("bots spawned " + made, false); }), toolTip: "Hold grip: spawn the selected item at every bot" }));
        out.push(new ButtonInfo({ buttonText: "Bot Speak (grip)", isTogglable: true, method: edge(() => { let n = 0; for (const b of SZ.bots) if (szBotSpeak(b, null, false)) n++; sendNotification("bots speaking x" + n, false); }), toolTip: "Hold grip: bots speak the selected wav (beep if none)" }));
        out.push(new ButtonInfo({ buttonText: "Bot Voice Loop", isTogglable: true, method: () => {}, enableMethod: () => { for (const b of SZ.bots) szBotSpeak(b, null, true); }, disableMethod: () => { for (const b of SZ.bots) szBotVoiceRestore(b); }, toolTip: "Loop the bot's voice clip until unticked" }));
        out.push(new ButtonInfo({ buttonText: "Bot Mind (auto)", isTogglable: true, enabled: true, method: () => {}, toolTip: "Idle bots think for themselves: wander, wave, jump, spin, talk" }));
        out.push(new ButtonInfo({ buttonText: "Bot Go Do Something", isTogglable: false, method: () => { let n = 0; for (const b of SZ.bots) { szBotGoDo(b); n++; } sendNotification("bots going to do something x" + n, false); }, toolTip: "Tell every bot to go off and do something" }));
        out.push(new ButtonInfo({ buttonText: "Bots Jump", isTogglable: false, method: () => { sendNotification("bots jump x" + szBotActionAll("jump"), false); }, toolTip: "Make the bots jump" }));
        out.push(new ButtonInfo({ buttonText: "Bots Wave", isTogglable: false, method: () => { sendNotification("bots wave x" + szBotActionAll("wave"), false); }, toolTip: "Make the bots wave" }));
        out.push(new ButtonInfo({ buttonText: "Bots Spin", isTogglable: false, method: () => { sendNotification("bots spin x" + szBotActionAll("spin"), false); }, toolTip: "Make the bots spin" }));
        out.push(new ButtonInfo({ buttonText: "Bots Dance", isTogglable: false, method: () => { sendNotification("bots dance x" + szBotActionAll("dance"), false); }, toolTip: "Make the bots dance" }));
        out.push(new ButtonInfo({ buttonText: "Bots Nod", isTogglable: false, method: () => { sendNotification("bots nod x" + szBotActionAll("nod"), false); }, toolTip: "Make the bots nod" }));
        out.push(new ButtonInfo({ buttonText: "Bots Crouch", isTogglable: false, method: () => { sendNotification("bots crouch x" + szBotActionAll("crouch"), false); }, toolTip: "Make the bots crouch" }));
        out.push(new ButtonInfo({ buttonText: "Bots Clear", isTogglable: false, method: () => { szBotsClear(); }, toolTip: "Remove all bots" }));
        out.push(new ButtonInfo({ buttonText: "Bot Name: bot", isTogglable: false, method: () => { for (const b of SZ.bots) { b.name = "bot"; szBotName(b); } sendNotification("bots renamed", false); }, toolTip: "Rename all bots" }));
        out.push(new ButtonInfo({ buttonText: "Commands (chat . prefix)", isTogglable: false, method: () => { sendNotification("chat: spawn <item> [xN] [scale S] | bot add|come|follow|orbit|freeze|scale <n>|name <n>|say <clip>|voice on|jump|wave|spin|item <item> | scale/hue/sat | rand on | esp on | sound <clip> | .help", false); }, toolTip: "Say .help in game chat (chat hook) or type commands" }));
        return out;
    }
    function szBuildEsp(): any[] {
        const out: any[] = [];
        const step = (d: number) => () => { SZ.espMax = Math.max(20, Math.min(500, SZ.espMax + d)); sendNotification("esp max " + SZ.espMax + "m", false); };
        out.push(new ButtonInfo({ buttonText: "Exit ESP", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false, toolTip: "Back to main." }));
        out.push(new ButtonInfo({ buttonText: "ESP + Name Tags", isTogglable: true, method: () => {}, toolTip: "Label over every player through walls" }));
        out.push(new ButtonInfo({ buttonText: "ESP Names", isTogglable: true, enabled: true, method: () => {}, toolTip: "Show player names" }));
        out.push(new ButtonInfo({ buttonText: "ESP Distance", isTogglable: true, enabled: true, method: () => {}, toolTip: "Show distance" }));
        out.push(new ButtonInfo({ buttonText: "ESP Box Brackets", isTogglable: true, method: () => {}, toolTip: "Wrap the tag in [ ]" }));
        out.push(new ButtonInfo({ buttonText: "ESP Whitelist Only", isTogglable: true, method: () => {}, toolTip: "Only show whitelisted players" }));
        out.push(new ButtonInfo({ buttonText: "ESP Max Distance +", isTogglable: false, method: step(50), toolTip: "Increase ESP range" }));
        out.push(new ButtonInfo({ buttonText: "ESP Max Distance -", isTogglable: false, method: step(-50), toolTip: "Decrease ESP range" }));
        out.push(new ButtonInfo({ buttonText: "ESP Clear Labels", isTogglable: false, method: () => { szEspOff(); sendNotification("esp labels cleared", false); }, toolTip: "Remove ESP labels" }));
        return out;
    }
    function szBuildWav(): any[] {
        const out: any[] = [];
        const edge = (fn: any) => { let prev = false; return () => { const d = rightGrab; if (d && !prev) fn(); prev = d; }; };
        out.push(new ButtonInfo({ buttonText: "Exit WAV Soundboard", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false, toolTip: "Back to main." }));
        out.push(new ButtonInfo({ buttonText: "Sounds: Rescan (Download etc)", isTogglable: false, method: () => { sendNotification(szWavRefresh(), false); }, toolTip: "Scans Download, Music, Documents and app files for .wav and .mp3" }));
        out.push(new ButtonInfo({ buttonText: "Sounds: Play Selected (grip)", isTogglable: true, method: edge(() => { sendNotification(szWavPlay(), false); }), toolTip: "Hold grip: push the selected wav/mp3 to the room (server sided via Photon Voice)" }));
        out.push(new ButtonInfo({ buttonText: "WAV: Next", isTogglable: false, method: () => { if (!SZ.wav.files.length) szWavRefresh(); if (SZ.wav.files.length) { SZ.wav.index = (SZ.wav.index + 1) % SZ.wav.files.length; sendNotification("wav: " + String(SZ.wav.files[SZ.wav.index]).split("/").pop(), false); } }, toolTip: "Next .wav" }));
        out.push(new ButtonInfo({ buttonText: "WAV: Prev", isTogglable: false, method: () => { if (!SZ.wav.files.length) szWavRefresh(); if (SZ.wav.files.length) { SZ.wav.index = (SZ.wav.index - 1 + SZ.wav.files.length) % SZ.wav.files.length; sendNotification("wav: " + String(SZ.wav.files[SZ.wav.index]).split("/").pop(), false); } }, toolTip: "Previous .wav" }));
        out.push(new ButtonInfo({ buttonText: "WAV: Stop + Restore Mic", isTogglable: false, method: () => { SZ.wav.restoreAt = 0; szWavRestore(); sendNotification("stopped, mic restored", false); }, toolTip: "Stop the clip and give your mic back" }));
        out.push(new ButtonInfo({ buttonText: "WAV: Loop", isTogglable: true, method: () => {}, enableMethod: () => { SZ.wav.loop = true; }, disableMethod: () => { SZ.wav.loop = false; }, toolTip: "Loop the clip until Stop" }));
        out.push(new ButtonInfo({ buttonText: "WAV: Play Locally", isTogglable: false, method: () => { sendNotification(szWavPlay(null, true), false); }, toolTip: "Decode + play only on your headset (no voice push) - tests the wav decode" }));
        out.push(new ButtonInfo({ buttonText: "WAV: Test Voice Tone", isTogglable: false, method: () => { try { const p = szLocalNP(); const rec = szObjAny(p, ["_recorder", "recorder"]); const clip = szBeepClip(); let ok = false; if (rec && !rec.isNull?.() && clip) { rec.method("set_SourceType").invoke(1); rec.method("set_AudioClip").invoke(clip); try { rec.method("set_LoopAudioClip").invoke(false); } catch (_) {} try { rec.method("set_DebugEchoMode").invoke(true); } catch (_) {} rec.method("RestartRecording").invoke(); SZ.wav.restoreAt = Date.now() + 700; ok = true; } if (clip) szWavMonitor(SZ.wav.monitorSrc, clip, false); sendNotification(ok ? "voice tone sent" : "voice tone local only (no recorder)", false); } catch (e) { sendNotification("tone: " + e, false); } }, toolTip: "Play a short tone through the voice recorder - checks the server-sided pipe" }));
        out.push(new ButtonInfo({ buttonText: "WAV: Monitor Locally", isTogglable: true, enabled: true, method: () => {}, enableMethod: () => { SZ.wav.monitor = true; }, disableMethod: () => { SZ.wav.monitor = false; }, toolTip: "Play the clip on your own headset too" }));
        out.push(new ButtonInfo({ buttonText: "WAV: Status", isTogglable: false, method: () => { const cur = SZ.wav.files.length ? String(SZ.wav.files[SZ.wav.index]).split("/").pop() : "none"; sendNotification("wav: " + cur + " | " + (SZ.wav.status || "ready"), false); }, toolTip: "Current clip + status" }));
        return out;
    }
    function szBuildFlyCam(): any[] {
        const out: any[] = [];
        out.push(new ButtonInfo({ buttonText: "Exit Fly & Cam", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false, toolTip: "Back to main." }));
        out.push(new ButtonInfo({ buttonText: "Fly (hover, no fall)", isTogglable: true, method: () => {}, disableMethod: () => { if (!SZ.flyStick) szFlyStop(); }, toolTip: "Hold right primary to fly; you do not fall when you let go. Right secondary drops you." }));
        out.push(new ButtonInfo({ buttonText: "Joystick Fly", isTogglable: true, method: () => {}, disableMethod: () => { if (!szBtn("Fly (hover, no fall)")) szFlyStop(); }, toolTip: "Left stick flies you, triggers up / down - stays on until unticked" }));
        out.push(new ButtonInfo({ buttonText: "No Hover (drop on release)", isTogglable: true, method: () => {}, toolTip: "Fly only while right primary is held" }));
        out.push(new ButtonInfo({ buttonText: "Fly Speed +", isTogglable: false, method: () => { SZ.flySpeed = Math.min(40, SZ.flySpeed + 1); sendNotification("fly speed " + SZ.flySpeed, false); }, toolTip: "Faster fly" }));
        out.push(new ButtonInfo({ buttonText: "Fly Speed -", isTogglable: false, method: () => { SZ.flySpeed = Math.max(2, SZ.flySpeed - 1); sendNotification("fly speed " + SZ.flySpeed, false); }, toolTip: "Slower fly" }));
        out.push(new ButtonInfo({ buttonText: "Free Cam", isTogglable: true, method: () => {}, disableMethod: () => { szFcamExit(); }, toolTip: "Detached camera. Left stick moves, right stick looks, triggers up / down" }));
        out.push(new ButtonInfo({ buttonText: "Free Cam Speed +", isTogglable: false, method: () => { SZ.fcamSpeed = Math.min(30, SZ.fcamSpeed + 1); sendNotification("free cam speed " + SZ.fcamSpeed, false); }, toolTip: "Faster free cam" }));
        out.push(new ButtonInfo({ buttonText: "Free Cam Speed -", isTogglable: false, method: () => { SZ.fcamSpeed = Math.max(1, SZ.fcamSpeed - 1); sendNotification("free cam speed " + SZ.fcamSpeed, false); }, toolTip: "Slower free cam" }));
        out.push(new ButtonInfo({ buttonText: "Free Cam Snap Back", isTogglable: false, method: () => { szFcamExit(); }, toolTip: "Return the camera to your head" }));
        out.push(new ButtonInfo({ buttonText: "Invisible Rig", isTogglable: true, enableMethod: () => { szInvisOn(); }, disableMethod: () => { szInvisOff(); }, toolTip: "Hides your rig renderers - rig and camera are not moved" }));
        return out;
    }
    function szBuildRpcExtra(): any[] {
        const out: any[] = [];
        const edge = (fn: any) => { let prev = false; return () => { const d = rightGrab; if (d && !prev) fn(); prev = d; } };
        out.push(new ButtonInfo({ buttonText: "Exit RPC Extra", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false, toolTip: "Back to main." }));
        out.push(new ButtonInfo({ buttonText: "RPC Guard (all RPCs)", isTogglable: true, enableMethod: () => { SZ.rpc.guard = true; szInstallRpcGuard(); }, disableMethod: () => { SZ.rpc.guard = false; }, toolTip: "Blocks other players' teleports, buffs, scale, colour, jelly, force and hits aimed at you" }));
        out.push(new ButtonInfo({ buttonText: "RPC Guard Status", isTogglable: false, method: () => { sendNotification("rpc guard " + (SZ.rpc.guard ? "on" : "off") + " | armed " + SZ.rpc.armed + " | blocked " + SZ.rpc.blocked, false); }, toolTip: "Show RPC guard state" }));
        out.push(new ButtonInfo({ buttonText: "Lag Gun (grip + trigger)", isTogglable: true, method: (() => { let last = 0; return () => { if (!rightGrab || !rightTrigger) return; const now = Time.method("get_time").invoke(); if (now < last + 0.35) return; last = now; const p = szGunTarget(); if (!p) return; const pos = szArr(getTransform(p).method("get_position").invoke()); for (let i = 0; i < 12; i++) { try { p.method("RPC_Teleport").invoke(szV3(pos[0] + (Math.random() - 0.5) * 0.4, pos[1] + (Math.random() - 0.5) * 0.4, pos[2] + (Math.random() - 0.5) * 0.4)); } catch (_) {} } for (let i = 0; i < 4; i++) spawnItemAsync("item_rpg_ammo", szV3(pos[0], pos[1] + 0.4, pos[2])); sendNotification("lag -> " + getPlayerName(p), false); }; })(), toolTip: "Shoves their position + sprays objects at them" }));
        out.push(new ButtonInfo({ buttonText: "Crash Gun (grip + trigger)", isTogglable: true, method: (() => { let last = 0; return () => { if (!rightGrab || !rightTrigger) return; const now = Time.method("get_time").invoke(); if (now < last + 1.5) return; last = now; const p = szGunTarget(); if (!p) return; const pos = szArr(getTransform(p).method("get_position").invoke()); for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; spawnNetworkPrefab("RPGRocket", szV3(pos[0] + Math.cos(a) * 0.6, pos[1] + 0.2 + (i % 5) * 0.1, pos[2] + Math.sin(a) * 0.6), identityQuaternion); } for (let i = 0; i < 20; i++) { try { p.method("RPC_SetJellyEffect").invoke(Math.random() * 10, Math.random() * 10); } catch (_) {} try { p.method("RPC_SetColorHSV").invoke(5, Math.random() * 255, 1, 1); } catch (_) {} } sendNotification("crash -> " + getPlayerName(p), false); }; })(), toolTip: "Heavy burst of network objects + mesh churn (1.5s cooldown)" }));
        out.push(new ButtonInfo({ buttonText: "TP All To Me (grip)", isTogglable: true, method: edge(() => { const c = szArr(szHeadPos()); let n = 0; for (const p of szAllOthers()) { try { p.method("RPC_Teleport").invoke(szV3(c[0] + (Math.random() - 0.5), c[1] + 1.2, c[2] + (Math.random() - 0.5))); n++; } catch (_) {} } sendNotification("tp'd " + n, false); }), toolTip: "Hold grip: teleport everyone to you" }));
        out.push(new ButtonInfo({ buttonText: "Stun All (grip)", isTogglable: true, method: edge(() => { let n = 0; for (const p of szAllOthers()) { try { p.method("RPC_ApplyBuff").invoke(1); n++; } catch (_) {} } sendNotification("stunned " + n, false); }), toolTip: "Hold grip: RPC_ApplyBuff(1) on everyone" }));
        out.push(new ButtonInfo({ buttonText: "Jelly All (grip)", isTogglable: true, method: edge(() => { let n = 0; for (const p of szAllOthers()) { try { p.method("RPC_SetJellyEffect").invoke(5, 5); n++; } catch (_) {} } sendNotification("jelly " + n, false); }), toolTip: "Hold grip: jelly everyone" }));
        out.push(new ButtonInfo({ buttonText: "Void All (grip)", isTogglable: true, method: edge(() => { let n = 0; for (const p of szAllOthers()) { try { p.method("RPC_Teleport").invoke(szV3(0, -9999999, 0)); n++; } catch (_) {} } sendNotification("void " + n, false); }), toolTip: "Hold grip: send everyone under the map" }));
        return out;
    }

    // wire the new categories into the menu
    try {
        buttons[28] = szBuildSpawning();
        buttons[29] = szBuildBots();
        buttons[30] = szBuildEsp();
        buttons[31] = szBuildWav();
        buttons[32] = szBuildFlyCam();
        buttons[33] = szBuildRpcExtra();
        rebuildButtonMap();
    } catch (e) { console.error("[sz] category build:", e); }

    // ── OVRInput fallback (menu + buttons still work if XR InputDevices is dead) ──
    const szOvr: any = { tried: false, ok: false, get: null as any, axisGet: null as any, one: 1, two: 2, l: 1, r: 2, grip: 0x4000, trig: 0x2000, axisPrimary: -1, axisSecondary: -1 };
    function szOvrSetup(): boolean {
        if (szOvr.tried) return szOvr.ok;
        szOvr.tried = true; szOvr.ok = false;
        // Enum static fields read back as an Il2Cpp.ValueType; Number() on those is NaN,
        // so pull value__ out of it (the bridge's toFridaValue does the same).
        const enumField = (k: any, n: string, fb: number): number => {
            try {
                const v: any = k.field(n).value;
                let raw: any = v;
                if (v && typeof v === "object" && typeof v.field === "function" && v.type?.class?.isEnum) {
                    try { raw = v.field("value__").value; } catch (_) {}
                }
                const num = Number(raw);
                if (!isNaN(num)) return num;
            } catch (_) {}
            return fb;
        };
        // an out-buffer enum name may not exist; fall back to reading value__ if it does
        const enumOrNow = (k: any, n: string, fb: number): number => {
            try {
                const v = k.field(n).value;
                if (v && typeof v === "object" && typeof v.field === "function" && v.type?.class?.isEnum) {
                    try { const x = Number(v.field("value__").value); if (!isNaN(x)) return x; } catch (_) {}
                }
            } catch (_) {}
            return fb;
        };
        try {
            for (const a of Il2Cpp.domain.assemblies) {
                try {
                    const k = a.image.tryClass("OVRInput");
                    if (!k) continue;
                    let get: any = null;
                    for (const m of k.methods) {
                        try {
                            if (m.name !== "Get" || m.isGeneric || m.parameterCount !== 2) continue;
                            const p0 = String(m.parameters[0].type.name);
                            const p1 = String(m.parameters[1].type.name);
                            if (/Button$/.test(p0)) {
                                const bc = m.parameters[0].type.class;
                                const cc = m.parameters[1].type.class;
                                const bf = (n: string, fb: number) => enumField(bc, n, fb);
                                const cf = (n: string, fb: number) => enumField(cc, n, fb);
                                szOvr.one = bf("One", 1); szOvr.two = bf("Two", 2);
                                szOvr.grip = bf("PrimaryHandTrigger", 0x4000); szOvr.trig = bf("PrimaryIndexTrigger", 0x2000);
                                szOvr.l = cf("LTouch", 1); szOvr.r = cf("RTouch", 2);
                                get = m; break;
                            } else if (/2DAxis$/.test(p0) && /Controller|Hand|Touch$/.test(p1)) {
                                // Get(Axis2D, hand) -> Vector2 through the native converter
                                const ac = m.parameters[0].type.class;
                                szOvr.axisPrimary = enumOrNow(ac, "PrimaryThumbstick", szOvr.axisPrimary);
                                szOvr.axisSecondary = enumOrNow(ac, "SecondaryThumbstick", szOvr.axisSecondary);
                                szOvr.axisGet = m;
                            }
                        } catch (_) {}
                    }
                    if (get) { szOvr.get = get; szOvr.ok = true; return true; }
                } catch (_) {}
            }
        } catch (_) {}
        return false;
    }
    function szOvrBtn(btn: number, hand: number): boolean {
        if (!szOvrSetup()) return false;
        try { return !!szOvr.get.invoke(btn, hand); } catch (_) { return false; }
    }
    // OVR stick fallback: OVRInput.Get(OVRInput.Axis2D.PrimaryThumbstick, hand)
    function szOvrAxis(which: number, hand: number): [number, number] {
        try {
            if (!szOvrSetup() || !szOvr.axisGet) return [0, 0];
            const axis = which === 0 ? szOvr.axisPrimary : szOvr.axisSecondary;
            if (axis === -1) return [0, 0];
            const v: any = szOvr.axisGet.invoke(axis, hand);
            // a struct return comes back as a ValueType (or a raw handle we can read)
            try {
                const x = Number(v.field("x").value), y = Number(v.field("y").value);
                if (!isNaN(x) && !isNaN(y)) return [x, y];
            } catch (_) {}
            try {
                if (v && v.handle && v.handle.readFloat) return [v.handle.readFloat(), v.handle.add(4).readFloat()];
            } catch (_) {}
        } catch (_) {}
        return [0, 0];
    }

    // ── menu opener: either secondary, double-tap secondary latches it open,
    //    both primaries for 0.35s latches, left hand to your face latches ──
    let szMenuSticky = false;
    let szMenuPrevSec = false, szMenuLastSecTap = -10;
    let szMenuComboHold = -1, szMenuComboFired = false;
    let szMenuGestureAt = 0, szMenuGestureArmed = true;
    function szMenuLatch(on: boolean | null = null): boolean {
        szMenuSticky = on === null ? !szMenuSticky : !!on;
        sendNotification(szMenuSticky ? "menu latched open" : "menu latched closed", false);
        return szMenuSticky;
    }
    function szMenuOpenCombo(): void {
        const now = time;
        const sec = rightSecondary || leftSecondary;
        if (sec && !szMenuPrevSec) {
            if (now - szMenuLastSecTap < 0.45) { szMenuLastSecTap = -10; szMenuLatch(null); }
            else szMenuLastSecTap = now;
        }
        szMenuPrevSec = sec;
        const combo = leftPrimary && rightPrimary;
        if (combo) {
            if (szMenuComboHold < 0) szMenuComboHold = now;
            if (!szMenuComboFired && now - szMenuComboHold > 0.35) { szMenuComboFired = true; szMenuLatch(null); }
        } else { szMenuComboHold = -1; szMenuComboFired = false; }
        try {
            const headT = getTransform(safeField(getInstance(), "headCollider"));
            const lh = safeField(getInstance(), "leftHandTransform");
            if (headT && lh && !lh.isNull?.()) {
                const hp = szArr(headT.method("get_position").invoke());
                const lp = szArr(lh.method("get_position").invoke());
                const d = Math.hypot(hp[0] - lp[0], hp[1] - lp[1], hp[2] - lp[2]);
                if (d < 0.24) {
                    szMenuGestureAt += deltaTime;
                    if (szMenuGestureArmed && szMenuGestureAt > 0.35) { szMenuGestureArmed = false; szMenuLatch(null); }
                } else {
                    szMenuGestureAt = 0;
                    if (d > 0.45) szMenuGestureArmed = true;
                }
            }
        } catch (_) {}
    }
    function szMenuWantOpen(): boolean {
        return szMenuSticky || rightSecondary || leftSecondary;
    }

    function szSuiteTick(): void {
        try { szMenuOpenCombo(); } catch (_) {}
        // bot joins a lobby only when asked (Bot Join Lobby / "bot join"): respawn in the new room
        try {
            let key = "";
            try { const lp = szLocalNP(); if (lp && !lp.isNull?.()) key = String(lp.handle); } catch (_) {}
            if (!key) { try { const r = szRunner(); if (r) key = String(r.handle); } catch (_) {} }
            if (key && key !== SZ.botJoin.key) {
                const first = !SZ.botJoin.key;
                SZ.botJoin.key = key;
                if (!first && SZ.botJoin.armed) {
                    SZ.bots = [];
                    setTimeout(() => { try { const b = szBotSpawnFront(""); if (b) szBotSay(b, "I'm in. What can I do for you?", true); } catch (_) {} }, 1500);
                }
            }
        } catch (_) {}
        try { szMp3Poll(); } catch (_) {}
        try { szDrainQueue(); } catch (_) {}
        try { szFlushLooks(); } catch (_) {}
        try { szBotsTick(); } catch (_) {}
        try { szEspTick(); } catch (_) {}
        try { szFlyTick(); } catch (_) {}
        try { szFcamTick(); } catch (_) {}
        try { if (SZ.invActive) { for (const e of SZ.invRends) { try { if (e.was && e.r && !e.r.isNull?.() && !e.r.method("get_enabled").invoke()) e.r.method("set_enabled").invoke(false); } catch (_) {} } } } catch (_) {}
        try { if (SZ.wav.restoreAt && Date.now() >= SZ.wav.restoreAt) { SZ.wav.restoreAt = 0; szWavRestore(); SZ.wav.status = "clip finished, mic back"; } } catch (_) {}
        if (!SZ.chatHooked) { SZ.chatHooked = true; try { szHookChat(); } catch (_) {} }
    }
    try { (globalThis as any).acCmd = (s: string) => szCommand(s); } catch (_) {}
    try {
        (globalThis as any).acMenu = (on?: any) => {
            if (on === true || on === false) return szMenuLatch(!!on);
            if (typeof on === "string") return szMenuLatch(/^(on|1|true|open)$/i.test(on));
            return szMenuLatch(null);
        };
    } catch (_) {}

    let buttonMap: Map<string, ButtonInfo> = new Map();

    function rebuildButtonMap() {
        buttonMap = new Map();
        for (let c = 0; c < buttons.length; c++) {
            const cat = buttons[c];
            if (!cat) continue;
            for (let b = 0; b < cat.length; b++) {
                const button = cat[b];
                if (button && button.buttonText) buttonMap.set(button.buttonText, button);
            }
        }
    }
    rebuildButtonMap();

function raidGunTarget() {
    if (!rightGrab) return null;
    const gunData = renderGun();
    if (!rightTrigger || !gunData.ray) return null;
    try {
        const col = gunData.ray.method("get_collider").invoke();
        if (!col || col.isNull?.()) return null;
        const go = col.method("get_gameObject").invoke();
        if (!go || go.isNull?.()) return null;
        const t = go.method("GetComponentInParent", 0).inflate(NetPlayer).invoke();
        if (!t || t.isNull?.() || playerIsLocal(t)) return null;
        return t;
    } catch (_) {
        return null;
    }
}
    function getRandomSfxByEnumId(enumId) {
      try {
        const enumExtension = AssemblyCSharp.class("AnimalCompany.EnumExtension_RandomSFX");
        const resolved = enumExtension.method("GetObject", 1).overload("AnimalCompany.E_RandomSFX").invoke(enumId);
        if (resolved && !resolved.isNull?.())
          return resolved;
      } catch (_) {
      }
      try {
        const sheet = AssemblyCSharp.class("AnimalCompany.RandomSFXSheet").method("get_instance").invoke();
        if (sheet && !sheet.isNull?.()) {
          const resolved = sheet.method("Get", 1).invoke(enumId);
          if (resolved && !resolved.isNull?.())
            return resolved;
        }
      } catch (_) {
      }
      return null;
    }
    function playNetworkedRandomSfxByEnumId(enumId, position) {
      try {
        const sfx = getRandomSfxByEnumId(enumId);
        if (!sfx || sfx.isNull?.()) {
          console.error("[Fake Earn SFX] Could not resolve enum ID " + enumId);
          return false;
        }
        SFXManager.method("PlaySFXNetworked", 4).overload("AnimalCompany.RandomSFX", "UnityEngine.Vector3", "System.Single", "AnimalCompany.AreaGroupID").invoke(sfx, position, 1, 0);
        return true;
      } catch (e) {
        console.error("[Fake Earn SFX] Failed enum ID " + enumId + ":", e);
        return false;
      }
    }

function raidPos(target: any) {
    return getTransform(target).method("get_position").invoke();
}

function raidOffset(center: any, x: number, y: number, z: number) {
    return Vector3.method("op_Addition", 2).invoke(center, [x, y, z]);
}

    function getIndex(buttonText: string): ButtonInfo | undefined {
        return buttonMap.get(buttonText);
    }

    function resolveButton(goName: string): ButtonInfo | undefined {
        if (!goName) return undefined;
        let btn = buttonMap.get(goName);
        if (btn) return btn;
        const stripped = goName.replace(/<[^>]+>/g, "").trim();
        if (stripped && stripped !== goName) {
            btn = buttonMap.get(stripped);
            if (btn) return btn;
        }
        for (const [key, value] of buttonMap) {
            if (key.replace(/<[^>]+>/g, "").trim() === stripped) return value;
        }
        // Fallback: search the open category (fixes long item ID names)
        try {
            const cat = buttons[currentCategory];
            if (cat && cat.length) {
                for (let i = 0; i < cat.length; i++) {
                    const b = cat[i];
                    if (!b || !b.buttonText) continue;
                    const t = String(b.buttonText);
                    if (t === goName || t === stripped) return b;
                    if (t.indexOf(goName) === 0 || goName.indexOf(t) === 0) return b;
                    if (stripped && (t.indexOf(stripped) === 0 || stripped.indexOf(t) === 0)) return b;
                }
            }
        } catch (_) {}
        return undefined;
    }

    function executeMenuButton(button: ButtonInfo) {
        if (button.isTogglable) {
            button.enabled = !button.enabled;
            try {
                if (button.enabled) {
                    if (button.enableMethod) button.enableMethod();
                    else if (button.method) button.method();
                    if (button.toolTip && buttonNotifications)
                        sendNotification("<color=grey>[</color><color=green>ENABLE</color><color=grey>]</color> " + button.toolTip, false);
                } else {
                    if (button.disableMethod) button.disableMethod();
                    if (button.toolTip && buttonNotifications)
                        sendNotification("<color=grey>[</color><color=red>DISABLE</color><color=grey>]</color> " + button.toolTip, false);
                }
            } catch (e) {
                console.error(`[MenuButton] action failed for '${button.buttonText}':`, e);
            }
        } else {
            try {
                if (button.toolTip && buttonNotifications)
                    sendNotification("<color=grey>[</color><color=green>ENABLE</color><color=grey>]</color> " + button.toolTip, false);
                button.method?.();
            } catch (e) {
                console.error(`[MenuButton] action failed for '${button.buttonText}':`, e);
            }
        }
        reloadMenu(true);
    }

    // if the terminal key class is gone from this build the whole menu-click hook used to
    // throw here and take everything after it down with it
    const ButtonActivation = GorillaReportButton ? (() => { try { return GorillaReportButton.method("OnTriggerEnter"); } catch (_) { return null; } })() : null;
    if (!ButtonActivation) console.error("[acstuff] ComputerTerminalKey.OnTriggerEnter not found - menu clicks disabled");
    else
    ButtonActivation.implementation = function (collider: any) {
        const goName = getMenuButtonKey(this);

        if (goName && referenceCollider && !referenceCollider.isNull?.()) {
            try {
            if (menuCollidersMatch(collider, referenceCollider)) {
                const _time = Time.method("get_time").invoke();

                if (_time > buttonClickDelay) {
                    buttonClickDelay = _time + 0.2;

                    playButtonSound();

                    if (goName === "Search") {
                        searchMode = true;
                        searchKeyboardOpen = false;
                        searchKeyboardNumMode = false;
                        searchPage = 0;
                        reloadMenu(true);
                        return;
                    }
                    if (goName === "ExitSearch") {
                        searchMode = false;
                        searchKeyboardOpen = false;
                        searchKeyboardNumMode = false;
                        searchQuery = "";
                        searchPage = 0;
                        reloadMenu(true);
                        return;
                    }
                    if (goName === "ToggleKeyboard") {
                        searchKeyboardOpen = !searchKeyboardOpen;
                        if (!searchKeyboardOpen) searchPage = 0;
                        reloadMenu(true);
                        return;
                    }
                    if (goName.indexOf("KB_") === 0) {
                        const key = goName.substring(3);
                        if (key === "DEL") {
                            searchQuery = searchQuery.slice(0, -1);
                        } else if (key === "CLEAR") {
                            searchQuery = "";
                        } else if (key === "SPACE") {
                            searchQuery += " ";
                        } else if (key === "NUM") {
                            searchKeyboardNumMode = !searchKeyboardNumMode;
                        } else if (key.length >= 1) {
                            searchQuery += key;
                        }
                        reloadMenu(true);
                        return;
                    }

                    const button = resolveButton(goName);
                    if (button) {
                        executeMenuButton(button);
                    } else {
                        console.warn(`[MenuButton] no match for '${goName}'`);
                    }
                }
            }
            } catch (e) {
                console.error("[MenuButton] OnTriggerEnter failed:", e);
            }
            return;
        }

        return ButtonActivation.invokeRaw(this, collider);
    };
        // Stash and Object stuff
    {
        const GBOAnywhere1 = AssemblyCSharp.class("AnimalCompany.GrabbableObject").method("get_allowAttachToBack");
        GBOAnywhere1.implementation = function () {
            const originalValue = GBOAnywhere1.invokeRaw(this); // call OG method
            return allowPutGBO ? true : originalValue;
        }

        const GBOAnywhere2 = AssemblyCSharp.class("AnimalCompany.GrabbableObject").method("get_allowAttachToHip");
        GBOAnywhere2.implementation = function () {
            const originalValue = GBOAnywhere2.invokeRaw(this); // call OG method
            return allowPutGBO ? true : originalValue;
        }

        const GBOAnywhere3 = AssemblyCSharp.class("AnimalCompany.StashMachine.StashMachineActionsUtility").method("CanPerformMove");
        GBOAnywhere3.implementation = function (_state: any, _src: any, _dest: any) {
            if (stashAllowMoves) {
                return true;
            } else {
                return GBOAnywhere3.invokeRaw(this, _state, _src, _dest);
            }
        }

        const EjectItem = AssemblyCSharp.class("AnimalCompany.StashMachine.StashMachineTrashChuteView").method("EjectItem");
        EjectItem.implementation = function (item: any) {
            if (stashDupeEnabled) {
                for (let i = 0; i < ejectDupeAmount; i++) {
                    EjectItem.invokeRaw(this, item);
                }
            } else {
                EjectItem.invokeRaw(this, item);
            }
        };

        const StashQOL = AssemblyCSharp.class("AnimalCompany.StashMachineSecurityKeypad").method("HandleKeyPressed");
        StashQOL.implementation = function (key: any) {
            if(stashQOLFix){
                for (let i = 0; i < 4; i++) {
                    StashQOL.invokeRaw(this, key);
                }
            }
            else{ StashQOL.invokeRaw(this, key); }
        };        
    }

    // Infinite stuff

    {
        const InfJetpack = AssemblyCSharp.class("AnimalCompany.JetpackHandy").method("RPC_UseJetpack");
        InfJetpack.implementation = function () {
            if(infAmmo){
                InfJetpack.invokeRaw(this);
                this.field("_isUsed").value = false;
            }
            else{
                InfJetpack.invokeRaw(this);
            }
        };
    
        const InfFlare = AssemblyCSharp.class("AnimalCompany.FlareGun").method("get_hasAmmo");
        InfFlare.implementation = function () {
            if(infAmmo || rapidFireEnabled) return true;
            return InfFlare.invokeRaw(this);
        };

        const InfZipline = AssemblyCSharp.class("AnimalCompany.ZiplineGun").method("get_isLoaded");
        InfZipline.implementation = function () {
            if(infAmmo || rapidFireEnabled) return true;
            return InfZipline.invokeRaw(this);
        };
    
        const InfAmmoRevolver = AssemblyCSharp.class("AnimalCompany.Revolver").method("get_ammoLoaded");
        InfAmmoRevolver.implementation = function () {
            if(infAmmo || rapidFireEnabled) return 255;
            return InfAmmoRevolver.invokeRaw(this);
        }
        // Hooks AnimalCompany.Revolver — covers BOTH the normal revolver and the gold revolver
        // (they share the same class). ArenaRevolver uses AnimalCompany.AutoReloadGun and is unaffected.
        //
        // NOTE: get_isHammerCocked is a read-only getter. Spoofing it isn't enough because
        // the game writes the backing field to false after each shot. We also need OnUpdate
        // and HandleUse to force _isHammerCocked back to true every frame/use when the
        // cheat is active — same pattern as the shotgun noShotgunCooldown hooks.
        const CockedRevolver = AssemblyCSharp.class("AnimalCompany.Revolver").method("get_isHammerCocked");
        CockedRevolver.implementation = function () {
            if (infAmmo || rapidFireEnabled) return true;
            return CockedRevolver.invokeRaw(this);
        }

        try {
            const RevolverOnUpdate = AssemblyCSharp.class("AnimalCompany.Revolver").method("OnUpdate");
            RevolverOnUpdate.implementation = function () {
                const ret = RevolverOnUpdate.invokeRaw(this);
                if (infAmmo || rapidFireEnabled) {
                    try { this.field("_isHammerCocked").value = true; } catch(_) {}
                    try { this.field("_ammoLoaded").value = 255; } catch(_) {}
                    try { this.field("_reloadTimer").value = 0.0; } catch(_) {}
                    try { this.field("_triggerUseCooldown").value = 0.0; } catch(_) {}
                    try { this.field("_secondaryUseCooldown").value = 0.0; } catch(_) {}
                    try { this.field("_hammerPullbackAmount").value = 1.0; } catch(_) {}
                }
                return ret;
            };
            console.log("[revolver] OnUpdate hook installed");
        } catch(e) { console.error("[revolver] OnUpdate hook failed:", e); }

        try {
            const RevolverHandleTriggerUse = AssemblyCSharp.class("AnimalCompany.Revolver").method("HandleTriggerUse");
            RevolverHandleTriggerUse.implementation = function () {
                if (infAmmo || rapidFireEnabled) {
                    try { this.field("_isHammerCocked").value = true; } catch(_) {}
                    try { this.field("_ammoLoaded").value = 255; } catch(_) {}
                    try { this.field("_reloadTimer").value = 0.0; } catch(_) {}
                    try { this.field("_triggerUseCooldown").value = 0.0; } catch(_) {}
                    try { this.field("_secondaryUseCooldown").value = 0.0; } catch(_) {}
                }
                const ret = RevolverHandleTriggerUse.invokeRaw(this);
                if (infAmmo || rapidFireEnabled) {
                    try { this.field("_isHammerCocked").value = true; } catch(_) {}
                    try { this.field("_hammerPullbackAmount").value = 1.0; } catch(_) {}
                }
                return ret;
            };
            console.log("[revolver] HandleTriggerUse hook installed");
        } catch(e) { console.error("[revolver] HandleTriggerUse hook failed:", e); }

        const InfAmmoRevolverArena = AssemblyCSharp.class("AnimalCompany.AutoReloadGun").method("get__ammoLeft");
        InfAmmoRevolverArena.implementation = function () {
            if(infAmmo || rapidFireEnabled) return 255;
            return InfAmmoRevolverArena.invokeRaw(this);
        }
    
        const ShotgunInfAmmo = AssemblyCSharp.class("AnimalCompany.Shotgun").method("get__ammoLeft");
        ShotgunInfAmmo.implementation = function () {
            if(infAmmo || rapidFireEnabled) return 255;
            return ShotgunInfAmmo.invokeRaw(this);
        }

        try {
            const ShotgunOnUpdate = AssemblyCSharp.class("AnimalCompany.Shotgun").method("OnUpdate");
            ShotgunOnUpdate.implementation = function () {
                const ret = ShotgunOnUpdate.invokeRaw(this);
                if (noShotgunCooldown || rapidFireEnabled) {
                    try { this.field("_loadedState").value = 1; } catch(_) {}
                    try { this.field("_reloadTimer").value = 0.0; } catch(_) {}
                }
                return ret;
            };
            console.log("[shotgun] OnUpdate hook installed");
        } catch(e) { console.error("[shotgun] OnUpdate hook failed:", e); }

        try {
            const ShotgunHandleUse = AssemblyCSharp.class("AnimalCompany.Shotgun").method("HandleUse");
            ShotgunHandleUse.implementation = function () {
                if (noShotgunCooldown || rapidFireEnabled) {
                    try { this.field("_loadedState").value = 1; } catch(_) {}
                    try { this.field("_reloadTimer").value = 0.0; } catch(_) {}
                }
                return ShotgunHandleUse.invokeRaw(this);
            };
            console.log("[shotgun] HandleUse hook installed");
        } catch(e) { console.error("[shotgun] HandleUse hook failed:", e); }

        try {
            const ShotgunClass = AssemblyCSharp.class("AnimalCompany.Shotgun");
            const shotgunUpdateReload = ShotgunClass.method("UpdateReload");
            if (shotgunUpdateReload && !shotgunUpdateReload.handle.isNull()) {
                shotgunUpdateReload.implementation = function() {
                    if (noShotgunCooldown || rapidFireEnabled) {
                        try { this.field("_reloadTimer").value = 0.0; } catch(_) {}
                    }
                    return shotgunUpdateReload.invokeRaw(this);
                };
                console.log("[shotgun] UpdateReload hook installed");
            }
        } catch(_) {}

        try {
            const ShotgunClass = AssemblyCSharp.class("AnimalCompany.Shotgun");
            const shotgunReloadUpdate = ShotgunClass.method("ReloadUpdate");
            if (shotgunReloadUpdate && !shotgunReloadUpdate.handle.isNull()) {
                shotgunReloadUpdate.implementation = function() {
                    if (noShotgunCooldown || rapidFireEnabled) {
                        try { this.field("_reloadTimer").value = 0.0; } catch(_) {}
                    }
                    return shotgunReloadUpdate.invokeRaw(this);
                };
                console.log("[shotgun] ReloadUpdate hook installed");
            }
        } catch(_) {}

        try {
            const ShotgunCheckReload = AssemblyCSharp.class("AnimalCompany.Shotgun").method("CheckToAutoReload");
            ShotgunCheckReload.implementation = function () {
                if (noShotgunCooldown || rapidFireEnabled) return;
                return ShotgunCheckReload.invokeRaw(this);
            };
            console.log("[shotgun] CheckToAutoReload hook installed");
        } catch(e) { console.error("[shotgun] CheckToAutoReload hook failed:", e); }

        try {
            const ShotgunResetHeldReload = AssemblyCSharp.class("AnimalCompany.Shotgun").method("ResetHeldReload");
            ShotgunResetHeldReload.implementation = function () {
                if (noShotgunCooldown || rapidFireEnabled) return;
                return ShotgunResetHeldReload.invokeRaw(this);
            };
            console.log("[shotgun] ResetHeldReload hook installed");
        } catch(e) { console.error("[shotgun] ResetHeldReload hook failed:", e); }

        // --- Mining Laser hooks ---
        try {
            const MiningLaserUpdate = AssemblyCSharp.class("AnimalCompany.MiningLaser").method("OnUpdate");
            MiningLaserUpdate.implementation = function () {
                const ret = MiningLaserUpdate.invokeRaw(this);
                if (noLaserOverheat) {
                    try { this.field("_overheatPenaltyDelay").value = 0.0; } catch(_) {}
                    try { this.field("_regenDelay").value = 0.0; } catch(_) {}
                    try { this.field("_hitInterval").value = 0.0; } catch(_) {}
                    try { this.field("__didOverheat").value = false; } catch(_) {}
                    try { this.field("__fuel").value = this.field("_maxFuel").value; } catch(_) {}
                    try { this.field("_consumedFuelPerSecond").value = 0; } catch(_) {}
                    try { this.field("_regenFuelPerSecond").value = 999; } catch(_) {}
                }
                if (infiniteLaserRange) {
                    try { this.field("_maxDistance").value = 9999.0; } catch(_) {}
                }
                return ret;
            };
            console.log("[mininglaser] OnUpdate hook installed");
        } catch(e) { console.error("[mininglaser] OnUpdate hook failed:", e); }
        // --- End Mining Laser hooks ---

        // --- Mom Boss stay active hook ---
        try {
            const MomBossFixedUpdate = AssemblyCSharp.class("AnimalCompany.MomBossController").method("FixedUpdateNetwork");
            MomBossFixedUpdate.implementation = function () {
                try { this.field("isLocalWithinActiveRange").value = true; } catch(_) {}
                try { this.field("_canBecomeStateAuthority").value = true; } catch(_) {}
                try { this.field("_n_timerToResetGame").value = 99999.0; } catch(_) {}
                return MomBossFixedUpdate.invokeRaw(this);
            };
            console.log("[momboss] FixedUpdateNetwork hook installed");
        } catch(e) { console.error("[momboss] FixedUpdateNetwork hook failed:", e); }
        try {
            const MomBossExitedArea = AssemblyCSharp.class("AnimalCompany.MomBossController").method("OnExitedArea");
            MomBossExitedArea.implementation = function () { /* block */ };
            console.log("[momboss] OnExitedArea hook installed");
        } catch(e) { console.error("[momboss] OnExitedArea hook failed:", e); }
        try {
            const MomBossResetGame = AssemblyCSharp.class("AnimalCompany.MomBossController").method("RPC_ResetGame");
            MomBossResetGame.implementation = function () { /* block */ };
            console.log("[momboss] RPC_ResetGame hook installed");
        } catch(e) { console.error("[momboss] RPC_ResetGame hook failed:", e); }
        try {
            const MomBossHandleLocal = AssemblyCSharp.class("AnimalCompany.MomBossController").method("HandleLocalWithinActiveRangeChanged");
            MomBossHandleLocal.implementation = function () { /* block */ };
            console.log("[momboss] HandleLocalWithinActiveRangeChanged hook installed");
        } catch(e) { console.error("[momboss] HandleLocalWithinActiveRangeChanged hook failed:", e); }
        try {
            const MomBossUpdatePlayers = AssemblyCSharp.class("AnimalCompany.MomBossController").method("UpdatePlayersInArea");
            MomBossUpdatePlayers.implementation = function () { /* block so fake player stays in list */ };
            console.log("[momboss] UpdatePlayersInArea hook installed");
        } catch(e) { console.error("[momboss] UpdatePlayersInArea hook failed:", e); }
        // --- End Mom Boss hook ---


        //const ShotgunInfAmmo2 = AssemblyCSharp.class("AnimalCompany.Shotgun").method("ResetHeldReload");
        //ShotgunInfAmmo2.implementation = function () {
        //    if(infAmmo){
        //        return false;
        //    }
        //}

        const RPGInfAmmo = AssemblyCSharp.class("AnimalCompany.RPG").method("get_loadedState");
        RPGInfAmmo.implementation = function () {
            if(infAmmo) return 1;
            return RPGInfAmmo.invokeRaw(this);
        }

        try {
            const RPGShoot = AssemblyCSharp.class("AnimalCompany.RPG").method("Shoot");
            RPGShoot.implementation = function () {
                RPGShoot.invokeRaw(this);
                if(infAmmo) this.field("_loadedState").value = 1;
            }
        } catch(_) {}

        try {
            const RPGReload = AssemblyCSharp.class("AnimalCompany.RPG").method("RPC_Reload");
            RPGReload.implementation = function () {
                if(infAmmo) return;
                RPGReload.invokeRaw(this);
            }
        } catch(_) {}
    }

    // Misc
    {
        const ArenaItemKillerGoByeBye = AssemblyCSharp.class("AnimalCompany.ArenaItemKiller").method("DespawnIfNecessary");
        ArenaItemKillerGoByeBye.implementation = function () {
            return false;
        }

        const BackpackDupe = AssemblyCSharp.class("AnimalCompany.BackpackItem").method("RemoveItem");
        BackpackDupe.implementation = function (key: any) {
            if(backpackDupeEnabled){
                return false;
            }
            else{ this.method("RemoveItem").invoke(key); }
        } 
    }

    let szInBool: any = null, szInVec2: any = null, szInDeadFrames = 0;
    function updateInput() {
        leftPrimary = leftSecondary = leftGrab = leftTrigger = leftStick = false;
        rightPrimary = rightSecondary = rightGrab = rightTrigger = rightStick = false;
        leftStickX = leftStickY = rightStickX = rightStickY = 0;
        let xrOk = false;
        try {
            const leftDevice = InputDevices.method("GetDeviceAtXRNode", 1).invoke(4);
            const rightDevice = InputDevices.method("GetDeviceAtXRNode", 1).invoke(5);
            // each hand on its own: requiring BOTH devices to be valid meant one dead
            // controller killed every button in the menu
            const okL = !!(leftDevice && !leftDevice.isNull() && leftDevice.method("get_isValid").invoke());
            const okR = !!(rightDevice && !rightDevice.isNull() && rightDevice.method("get_isValid").invoke());
            if (okL || okR) {
                xrOk = true;
                // out buffers carved once: no Il2Cpp.alloc/free every frame
                if (!szInBool) szInBool = Il2Cpp.alloc(1);
                const outBool = szInBool;
                const readB = (dev: any, usage: string): boolean => {
                    if (!dev) return false;
                    try {
                        szInBool.writeU8(0);
                        const usageVal = CommonUsages.field(usage).value;
                        const m = getBoolFeatureMethod(dev);
                        if (m) m.bind(dev).invoke(usageVal, outBool);
                        else dev.method("TryGetFeatureValue", 2).invoke(usageVal, outBool);
                        return outBool.readU8() !== 0;
                    } catch (_) { return false; }
                };
                if (okL) {
                    leftPrimary = readB(leftDevice, "primaryButton");
                    leftSecondary = readB(leftDevice, "secondaryButton");
                    leftGrab = readB(leftDevice, "gripButton");
                    leftTrigger = readB(leftDevice, "triggerButton");
                    leftStick = readB(leftDevice, "primary2DAxisClick");
                }
                if (okR) {
                    rightPrimary = readB(rightDevice, "primaryButton");
                    rightSecondary = readB(rightDevice, "secondaryButton");
                    rightTrigger = readB(rightDevice, "triggerButton");
                    rightGrab = readB(rightDevice, "gripButton");
                    rightStick = readB(rightDevice, "primary2DAxisClick");
                }
                try {
                    const vec2Method = getVec2FeatureMethod(okL ? leftDevice : rightDevice);
                    if (vec2Method) {
                        if (!szInVec2) szInVec2 = Il2Cpp.alloc(8);
                        const outVec2 = szInVec2;
                        const axisUsage = CommonUsages.field("primary2DAxis").value;
                        if (okL) {
                            vec2Method.bind(leftDevice).invoke(axisUsage, outVec2);
                            leftStickX = outVec2.readFloat();
                            leftStickY = outVec2.add(4).readFloat();
                        }
                        if (okR) {
                            vec2Method.bind(rightDevice).invoke(axisUsage, outVec2);
                            rightStickX = outVec2.readFloat();
                            rightStickY = outVec2.add(4).readFloat();
                        }
                    }
                } catch (_) {}
            }
        } catch (_) { xrOk = false; }
        // XR read came back dead (no valid device / no button ever)? fall back to OVRInput
        const anyBtn = leftPrimary || rightPrimary || leftSecondary || rightSecondary || leftGrab || rightGrab || leftTrigger || rightTrigger;
        if (anyBtn) {
            szInDeadFrames = 0;
        } else {
            szInDeadFrames = xrOk ? szInDeadFrames + 1 : 99;
            if (szInDeadFrames > 30 && szOvrSetup()) {
                leftPrimary = szOvrBtn(szOvr.one, szOvr.l);
                rightPrimary = szOvrBtn(szOvr.one, szOvr.r);
                leftSecondary = szOvrBtn(szOvr.two, szOvr.l);
                rightSecondary = szOvrBtn(szOvr.two, szOvr.r);
                leftGrab = szOvrBtn(szOvr.grip, szOvr.l);
                rightGrab = szOvrBtn(szOvr.grip, szOvr.r);
                leftTrigger = szOvrBtn(szOvr.trig, szOvr.l);
                rightTrigger = szOvrBtn(szOvr.trig, szOvr.r);
                if (!leftStickX && !leftStickY) { const a = szOvrAxis(0, szOvr.l); leftStickX = a[0]; leftStickY = a[1]; }
                if (!rightStickX && !rightStickY) { const a = szOvrAxis(0, szOvr.r); rightStickX = a[0]; rightStickY = a[1]; }
            }
        }
    }

    function stabilizeMobInstance(mob: any, fallbackPos: any = null) {
        try {
            if (!mob || mob.isNull?.()) return;
            let go = mob;
            try {
                const maybeGo = mob.method("get_gameObject").invoke();
                if (maybeGo && !maybeGo.isNull?.()) go = maybeGo;
            } catch(_) {}
            try { go.method("SetActive").invoke(true); } catch(_) {}
            try { mob.method("set_enabled").invoke(true); } catch(_) {}
            try {
                const killer = go.method("GetComponentInChildren", 0).inflate(AssemblyCSharp.class("AnimalCompany.ArenaItemKiller")).invoke();
                if (killer && !killer.isNull?.()) {
                    try { killer.method("set_enabled").invoke(false); } catch(_) {}
                    try { killer.field("_isEnabled").value = false; } catch(_) {}
                }
            } catch(_) {}
            if (fallbackPos) {
                try {
                    const tf = getTransform(go);
                    const cur = tf.method("get_position").invoke();
                    if ((cur.field("y").value) < -5000) tf.method("set_position").invoke(fallbackPos);
                } catch(_) {}
            }
        } catch(_) {}
    }

    const resolveGTPlayerTickMethod = (): any => {
        const classes = [GTPlayerClass, PCClass];
        const names = ["OnLateUpdate", "LateUpdate", "OnUpdate", "Update"];
        for (const cls of classes) {
            for (const name of names) {
                try {
                    const method = cls.method(name);
                    if (method) return method;
                } catch (_) {}
            }
        }
        return null;
    };

    // ==========================================
// MOUSE.JS EXACT CLONING PORT
// ==========================================
let cloneSpawnActive = false;
let cloneSpawnPhase = 0;
let cloneSpawnSavedPos: any = null;
let cloneSpawnTimer = 0;

// Clone Line / Clone Circle spawn sequence state
let cloneLineSpawnActive = false;
let cloneLineSpawnPhase = 0;
let cloneLineSpawnSavedPos: any = null;
let cloneLineSpawnTimer = 0;

let cloneCircleSpawnActive = false;
let cloneCircleSpawnPhase = 0;
let cloneCircleSpawnSavedPos: any = null;
let cloneCircleSpawnTimer = 0;

let cloneOrbiters: any[] = [];
let cloneOrbitActive = false;

let cloneFollowTransforms: any[] = [];
let cloneFollowActive = false;
let cloneFollowDelay = 0;
let cloneLineMode = false;

let triggerCloneSpawnActive = false;
let triggerCloneSpawnCooldown = 0;
let cloneFrozenTransforms: any[] = [];
let cloneGunCooldown = 0;
let cloneGunClones: any[] = [];

// Helpers
const NULL2 = ptr(0);

function extractVec(v: any) { return v ? [v.field("x").value, v.field("y").value, v.field("z").value] : null; }
function extractQuat(q: any) { return q ? [q.field("x").value, q.field("y").value, q.field("z").value, q.field("w").value] : null; }

function rbcTeleportPlayer(position: any) {
    try {
        const _bc = safeField(getInstance(), "bodyCollider");
        if (!_bc || !getGTPlayer()) return;
        const currentPos = getTransform(_bc).method("get_position").invoke();
        const diff = Vector3.method("op_Subtraction", 2).invoke(position, currentPos);
        const rootPos = getTransform(getGTPlayer()).method("get_position").invoke();
        const newRoot = Vector3.method("op_Addition", 2).invoke(rootPos, diff);
        getTransform(getGTPlayer()).method("set_position").invoke(newRoot);
    } catch (e) { console.error("[RBC] rbcTeleportPlayer: " + e); }
}

function startCloneSpawnSequence() {
    if (cloneSpawnActive) return;
    try {
        const _bc = safeField(getInstance(), "bodyCollider");
        if (!_bc || !getGTPlayer()) {
            console.error("[RBC] Not initialized yet");
            return;
        }
        cloneSpawnSavedPos = getTransform(_bc).method("get_position").invoke();
        cloneSpawnActive = true;
        cloneSpawnPhase = 0;
        cloneSpawnTimer = 0;
    } catch (e) { console.error("[RBC] startCloneSpawnSequence: " + e); }
}

function updateCloneSpawnSequence() {
    if (!cloneSpawnActive) return;
    try {
        if (cloneSpawnPhase === 0) {
            rbcTeleportPlayer(Vector3.field("zeroVector").value);
            cloneSpawnPhase = 1;
            cloneSpawnTimer = 25;
        } else if (cloneSpawnPhase === 1) {
            cloneSpawnTimer--;
            if (cloneSpawnTimer <= 0) {
                spawnClones();
                cloneSpawnPhase = 2;
                cloneSpawnTimer = 10;
            }
        } else if (cloneSpawnPhase === 2) {
            cloneSpawnTimer--;
            if (cloneSpawnSavedPos) {
                rbcTeleportPlayer(cloneSpawnSavedPos);
            }
            cloneSpawnActive = false;
            cloneSpawnSavedPos = null;
        }
    } catch (e) { console.error("[RBC] updateCloneSpawnSequence: " + e); }
}

function spawnSingleFrozenClone() {
    try {
        const _bc = safeField(getInstance(), "bodyCollider");
        if (!_bc || !getGTPlayer()) return;
        const bodyTf = getTransform(_bc);
        const myPos = extractVec(bodyTf.method("get_position").invoke());
        const headTransform = getTransform(safeField(getInstance(), "headCollider"));
        const myRot = extractQuat(headTransform.method("get_rotation").invoke());

        const inst = szPrefabGenInst();
        if (!inst || inst.isNull()) { return; }
        const runner = szFusionRunner();
        if (!runner || runner.isNull()) { return; }
        const localPlayer = runner.method("get_LocalPlayer").invoke();
        const sources = szRunnerSources(runner) || runner.field("_config").value.field("PrefabTable").value.field("_sources").value;
        const count = sources.method("get_Count").invoke();
        let netPlayerObj = null;
        for (let i = 0; i < count; i++) {
            try {
                const source = sources.method("get_Item").invoke(i);
                const desc = source.method("get_Description").invoke().toString();
                if (desc.indexOf("NetworkedPlayer") !== -1 || desc.indexOf("NetPlayer") !== -1) {
                    netPlayerObj = source.method("WaitForResult").invoke();
                    if (netPlayerObj && !netPlayerObj.isNull()) { break; }
                    netPlayerObj = null;
                }
            } catch (e) {}
        }
        if (!netPlayerObj || netPlayerObj.isNull()) { return; }
        
        let spawnMethod = null;
        const allMethods = runner.class.methods;
        for (let mi = 0; mi < allMethods.length; mi++) {
            const m = allMethods[mi];
            if (m.name === "Spawn" && m.parameterCount === 6 && !m.isGeneric && m.parameters[0].type.name === "Fusion.NetworkObject") {
                spawnMethod = m;
                break;
            }
        }
        if (!spawnMethod) { return; }
        
        const makeZero = (t: any): any => {
            if (t.class.isEnum || t.isPrimitive) return 0;
            if (!t.class.isValueType) return NULL2;
            const f = t.class.fields.filter((x: any) => !x.isStatic);
            return f.length === 0 ? 0 : f.map((x: any) => makeZero(x.type));
        };
        const buildNull = (nt: any, hv: any, v: any): any => {
            return nt.class.fields.filter((f: any) => !f.isStatic).map((f: any) => {
                const n = f.name.toLowerCase();
                if (n.includes("hasvalue")) return hv ? 1 : 0;
                if (n === "value") return hv ? v : makeZero(f.type);
                return makeZero(f.type);
            });
        };
        const norm = (t: any, v: any): any => {
            if (typeof v === "boolean") return v ? 1 : 0;
            if (v instanceof Il2Cpp.ValueType) {
                return t.class.fields.filter((f: any) => !f.isStatic).map((f: any) => norm(f.type, f.bind(v).value));
            }
            return v;
        };

        const rootPos = bodyTf.method("get_position").invoke();
        const headFwd = headTransform.method("get_forward").invoke();
        // Move spawn position 1.5 meters in front of the player so they don't overlap
        const fwdOffset = Vector3.method("op_Multiply", 2).invoke(headFwd, 1.5);
        fwdOffset.field("y").value = 0; // Keep it on the ground
        const vPos = Vector3.method("op_Addition", 2).invoke(rootPos, fwdOffset);
        const qRot = headTransform.method("get_rotation").invoke();
        const pa = buildNull(spawnMethod.parameters[1].type, true, norm(vPos.type, vPos));
        const ra = buildNull(spawnMethod.parameters[2].type, true, norm(qRot.type, qRot));
        const aa = buildNull(spawnMethod.parameters[3].type, true, norm(localPlayer.type, localPlayer));
        const oa = spawnMethod.parameters[4].type.class.isValueType ? makeZero(spawnMethod.parameters[4].type) : NULL2;
        
        const spawnedObj = spawnMethod.bind(runner).invoke(netPlayerObj, pa, ra, aa, oa, 0);

        if (spawnedObj && !spawnedObj.isNull()) {
            const NetPlayerClass = AssemblyCSharp.class("AnimalCompany.NetPlayer");
            const spawnedNetPlayer = spawnedObj.method("GetComponent", 1).inflate(NetPlayerClass).invoke();
            const localNetPlayer = szLocalNP();
            
            if (spawnedNetPlayer && !spawnedNetPlayer.isNull() && localNetPlayer && !localNetPlayer.isNull()) {
                const rigDataSnapshot = localNetPlayer.method("get_rigData").invoke();
                const volSnapshot = localNetPlayer.method("get_playerVolume").invoke();
                
                let myHandRight = null; let myHandLeft = null; let myHead = null;
                try { myHandRight = localNetPlayer.field("handRight").value; } catch (e) {}
                try { myHandLeft = localNetPlayer.field("handLeft").value; } catch (e) {}
                try { myHead = localNetPlayer.field("head").value; } catch (e) {}

                cloneFrozenTransforms.push({
                    netPlayer: spawnedNetPlayer,
                    transform: spawnedNetPlayer.method("get_transform").invoke(),
                    pos: myPos,
                    rot: myRot,
                    rigData: rigDataSnapshot,
                    volume: volSnapshot,
                    handRPos: extractVec((myHandRight && !myHandRight.isNull()) ? myHandRight.method("get_position").invoke() : null),
                    handRRot: extractQuat((myHandRight && !myHandRight.isNull()) ? myHandRight.method("get_rotation").invoke() : null),
                    handLPos: extractVec((myHandLeft && !myHandLeft.isNull()) ? myHandLeft.method("get_position").invoke() : null),
                    handLRot: extractQuat((myHandLeft && !myHandLeft.isNull()) ? myHandLeft.method("get_rotation").invoke() : null),
                    headPos: extractVec((myHead && !myHead.isNull()) ? myHead.method("get_position").invoke() : null),
                    headRot: extractQuat((myHead && !myHead.isNull()) ? myHead.method("get_rotation").invoke() : null)
                });
            }
        }
    } catch (e) { console.error("[RBC] spawnSingleFrozenClone: " + e); }
}

function setupVoiceForClone(spawnedObj: any) {
    if (!spawnedObj || spawnedObj.isNull()) return;
    try {
        const NetPlayerClass = AssemblyCSharp.class("AnimalCompany.NetPlayer");
        const spawnedNetPlayer = spawnedObj.method("GetComponent", 1).inflate(NetPlayerClass).invoke();
        
        if (spawnedNetPlayer && !spawnedNetPlayer.isNull()) {
            const voiceNetObj = spawnedNetPlayer.field("voiceNetworkObject").value;
            if (voiceNetObj && !voiceNetObj.isNull()) {
                voiceNetObj.method("SetupSpeaker").invoke();
            }
        }
    } catch (e) { console.error("[RBC] setupVoiceForClone: " + e); }
}
function spawnCloneAtPosition(targetPos: any, useVoice: boolean = true) {
    try {
        const _bc = safeField(getInstance(), "bodyCollider");
        if (!_bc || !getGTPlayer()) return;
        const headTransform = getTransform(safeField(getInstance(), "headCollider"));
        const myRot = extractQuat(headTransform.method("get_rotation").invoke());

        const inst = szPrefabGenInst();
        if (!inst || inst.isNull()) { return; }
        const runner = szFusionRunner();
        if (!runner || runner.isNull()) { return; }
        const localPlayer = runner.method("get_LocalPlayer").invoke();
        const sources = szRunnerSources(runner) || runner.field("_config").value.field("PrefabTable").value.field("_sources").value;
        const count = sources.method("get_Count").invoke();
        let netPlayerObj = null;
        for (let i = 0; i < count; i++) {
            try {
                const source = sources.method("get_Item").invoke(i);
                const desc = source.method("get_Description").invoke().toString();
                if (desc.indexOf("NetworkedPlayer") !== -1 || desc.indexOf("NetPlayer") !== -1) {
                    netPlayerObj = source.method("WaitForResult").invoke();
                    if (netPlayerObj && !netPlayerObj.isNull()) { break; }
                    netPlayerObj = null;
                }
            } catch (e) {}
        }
        if (!netPlayerObj || netPlayerObj.isNull()) { return; }

        let spawnMethod = null;
        const allMethods = runner.class.methods;
        for (let mi = 0; mi < allMethods.length; mi++) {
            const m = allMethods[mi];
            if (m.name === "Spawn" && m.parameterCount === 6 && !m.isGeneric && m.parameters[0].type.name === "Fusion.NetworkObject") {
                spawnMethod = m;
                break;
            }
        }
        if (!spawnMethod) { return; }

        const makeZero = (t: any): any => {
            if (t.class.isEnum || t.isPrimitive) return 0;
            if (!t.class.isValueType) return NULL2;
            const f = t.class.fields.filter((x: any) => !x.isStatic);
            return f.length === 0 ? 0 : f.map((x: any) => makeZero(x.type));
        };
        const buildNull = (nt: any, hv: any, v: any): any => {
            return nt.class.fields.filter((f: any) => !f.isStatic).map((f: any) => {
                const n = f.name.toLowerCase();
                if (n.includes("hasvalue")) return hv ? 1 : 0;
                if (n === "value") return hv ? v : makeZero(f.type);
                return makeZero(f.type);
            });
        };
        const norm = (t: any, v: any): any => {
            if (typeof v === "boolean") return v ? 1 : 0;
            if (v instanceof Il2Cpp.ValueType) {
                return t.class.fields.filter((f: any) => !f.isStatic).map((f: any) => norm(f.type, f.bind(v).value));
            }
            return v;
        };

        const qRot = headTransform.method("get_rotation").invoke();
        const pa = buildNull(spawnMethod.parameters[1].type, true, norm(targetPos.type, targetPos));
        const ra = buildNull(spawnMethod.parameters[2].type, true, norm(qRot.type, qRot));
        const aa = buildNull(spawnMethod.parameters[3].type, true, norm(localPlayer.type, localPlayer));
        const oa = spawnMethod.parameters[4].type.class.isValueType ? makeZero(spawnMethod.parameters[4].type) : NULL2;

        const spawnedObj = spawnMethod.bind(runner).invoke(netPlayerObj, pa, ra, aa, oa, 0);

        if (spawnedObj && !spawnedObj.isNull()) {
            const NetPlayerClass = AssemblyCSharp.class("AnimalCompany.NetPlayer");
            const spawnedNetPlayer = spawnedObj.method("GetComponent", 1).inflate(NetPlayerClass).invoke();

            if (spawnedNetPlayer && !spawnedNetPlayer.isNull()) {
                const posArr = extractVec(targetPos);
                
                cloneGunClones.push({
                    netPlayer: spawnedNetPlayer,
                    transform: spawnedNetPlayer.method("get_transform").invoke(),
                    pos: posArr,
                    rot: myRot
                });

                if (useVoice) {
                    try {
                        let liveMicClip = null;
                        try {
                            const lPlayer = szLocalNP();
                            if (lPlayer && !lPlayer.isNull()) {
                                const myRecorder = szObjAny(lPlayer, ["_recorder", "recorder"]);
                                if (myRecorder && !myRecorder.isNull()) {
                                    const inputSource = myRecorder.field("inputSource").value;
                                    if (inputSource && !inputSource.isNull()) {
                                        try { liveMicClip = inputSource.method("get_MicAudioClip").invoke(); } 
                                        catch (e) {
                                            try { liveMicClip = inputSource.field("mic").value; } catch (e2) {}
                                        }
                                    }
                                }
                            }
                        } catch (e) { }

                        if (!liveMicClip || liveMicClip.isNull()) {
                            const AudioModule = Il2Cpp.domain.assembly("UnityEngine.AudioModule").image;
                            const Microphone = AudioModule.class("UnityEngine.Microphone");
                            const devicesStrArray = Microphone.method("get_devices").invoke();
                            let micName = null;
                            try { micName = devicesStrArray.get ? devicesStrArray.get(0) : devicesStrArray[0]; } catch(e) {}
                            liveMicClip = Microphone.method("Start").invoke(micName, true, 10, 44100);
                        }

                        if (liveMicClip && !liveMicClip.isNull()) {
                            const AudioModule = Il2Cpp.domain.assembly("UnityEngine.AudioModule").image;
                            const AudioSourceClass = AudioModule.class("UnityEngine.AudioSource");
                            const go = spawnedObj.method("get_gameObject").invoke();
                            const audioSource = go.method("AddComponent", 1).inflate(AudioSourceClass).invoke();
                            audioSource.method("set_clip").invoke(liveMicClip);
                            audioSource.method("set_loop").invoke(true);
                            audioSource.method("set_spatialBlend").invoke(1.0);
                            audioSource.method("set_maxDistance").invoke(20.0);
                            audioSource.method("set_rolloffMode").invoke(1); // Logarithmic
                            audioSource.method("Play").invoke();
                        }
                    } catch (e) { console.error("[RBC] voice inject gun: " + e); }
                }
            }
        }

    } catch (e) { console.error("[RBC] spawnCloneAtPosition: " + e); }
}

function spawnClones() {
    try {
        const rot = Quaternion.method("get_identity").invoke();
        const inst = szPrefabGenInst();
        if (!inst || inst.isNull()) { return; }
        const runner = szFusionRunner();
        if (!runner || runner.isNull()) { return; }
        const localPlayer = runner.method("get_LocalPlayer").invoke();
        const sources = szRunnerSources(runner) || runner.field("_config").value.field("PrefabTable").value.field("_sources").value;
        const count = sources.method("get_Count").invoke();
        let netPlayerObj = null;
        for (let i = 0; i < count; i++) {
            try {
                const source = sources.method("get_Item").invoke(i);
                const desc = source.method("get_Description").invoke().toString();
                if (desc.indexOf("NetworkedPlayer") !== -1 || desc.indexOf("NetPlayer") !== -1) {
                    netPlayerObj = source.method("WaitForResult").invoke();
                    if (netPlayerObj && !netPlayerObj.isNull()) { break; }
                    netPlayerObj = null;
                }
            } catch (e) {}
        }
        if (!netPlayerObj || netPlayerObj.isNull()) { return; }
        
        let spawnMethod = null;
        const allMethods = runner.class.methods;
        for (let mi = 0; mi < allMethods.length; mi++) {
            const m = allMethods[mi];
            if (m.name === "Spawn" && m.parameterCount === 6 && !m.isGeneric && m.parameters[0].type.name === "Fusion.NetworkObject") {
                spawnMethod = m;
                break;
            }
        }
        if (!spawnMethod) { return; }
        const makeZero = (t: any): any => {
            if (t.class.isEnum || t.isPrimitive) return 0;
            if (!t.class.isValueType) return NULL2;
            const f = t.class.fields.filter((x: any) => !x.isStatic);
            return f.length === 0 ? 0 : f.map((x: any) => makeZero(x.type));
        };
        const buildNull = (nt: any, hv: any, v: any): any => {
            return nt.class.fields.filter((f: any) => !f.isStatic).map((f: any) => {
                const n = f.name.toLowerCase();
                if (n.includes("hasvalue")) return hv ? 1 : 0;
                if (n === "value") return hv ? v : makeZero(f.type);
                return makeZero(f.type);
            });
        };
        const norm = (t: any, v: any): any => {
            if (typeof v === "boolean") return v ? 1 : 0;
            if (v instanceof Il2Cpp.ValueType) {
                return t.class.fields.filter((f: any) => !f.isStatic).map((f: any) => norm(f.type, f.bind(v).value));
            }
            return v;
        };
        for (let c = 0; c < 5; c++) {
            const angle = c / 5 * Math.PI * 2;
            const offsetX = Math.cos(angle) * 2;
            const offsetZ = Math.sin(angle) * 2;
            const spawnPos = Vector3.method("op_Addition", 2).invoke(Vector3.field("zeroVector").value, [offsetX, 0, offsetZ]);
            const pa = buildNull(spawnMethod.parameters[1].type, true, norm(spawnPos.type, spawnPos));
            const ra = buildNull(spawnMethod.parameters[2].type, true, norm(rot.type, rot));
            const aa = buildNull(spawnMethod.parameters[3].type, true, norm(localPlayer.type, localPlayer));
            const oa = spawnMethod.parameters[4].type.class.isValueType ? makeZero(spawnMethod.parameters[4].type) : NULL2;
            const spawnedObj = spawnMethod.bind(runner).invoke(netPlayerObj, pa, ra, aa, oa, 0);
            setupVoiceForClone(spawnedObj);
        }
    } catch (e) { console.error("[RBC] spawnClones: " + e); }
}

// ── Clone Line: 20 clones in a line ──
function startCloneLineSpawnSequence() {
    if (cloneLineSpawnActive) return;
    try {
        const _bc = safeField(getInstance(), "bodyCollider");
        if (!_bc || !getGTPlayer()) {
            console.error("[RBC] Not initialized yet");
            return;
        }
        cloneLineSpawnSavedPos = getTransform(_bc).method("get_position").invoke();
        cloneLineSpawnActive = true;
        cloneLineSpawnPhase = 0;
        cloneLineSpawnTimer = 0;
    } catch (e) { console.error("[RBC] startCloneLineSpawnSequence: " + e); }
}

function updateCloneLineSpawnSequence() {
    if (!cloneLineSpawnActive) return;
    try {
        if (cloneLineSpawnPhase === 0) {
            rbcTeleportPlayer(Vector3.field("zeroVector").value);
            cloneLineSpawnPhase = 1;
            cloneLineSpawnTimer = 25;
        } else if (cloneLineSpawnPhase === 1) {
            cloneLineSpawnTimer--;
            if (cloneLineSpawnTimer <= 0) {
                spawnClonesLine();
                cloneLineSpawnPhase = 2;
                cloneLineSpawnTimer = 10;
            }
        } else if (cloneLineSpawnPhase === 2) {
            cloneLineSpawnTimer--;
            if (cloneLineSpawnTimer <= 0) {
                if (cloneLineSpawnSavedPos) {
                    rbcTeleportPlayer(cloneLineSpawnSavedPos);
                }
                cloneLineSpawnActive = false;
                cloneLineSpawnSavedPos = null;
            }
        }
    } catch (e) { console.error("[RBC] updateCloneLineSpawnSequence: " + e); }
}

function spawnClonesLine() {
    try {
        const rot = Quaternion.method("get_identity").invoke();
        const inst = szPrefabGenInst();
        if (!inst || inst.isNull()) { return; }
        const runner = szFusionRunner();
        if (!runner || runner.isNull()) { return; }
        const localPlayer = runner.method("get_LocalPlayer").invoke();
        const sources = szRunnerSources(runner) || runner.field("_config").value.field("PrefabTable").value.field("_sources").value;
        const count = sources.method("get_Count").invoke();
        let netPlayerObj = null;
        for (let i = 0; i < count; i++) {
            try {
                const source = sources.method("get_Item").invoke(i);
                const desc = source.method("get_Description").invoke().toString();
                if (desc.indexOf("NetworkedPlayer") !== -1 || desc.indexOf("NetPlayer") !== -1) {
                    netPlayerObj = source.method("WaitForResult").invoke();
                    if (netPlayerObj && !netPlayerObj.isNull()) { break; }
                    netPlayerObj = null;
                }
            } catch (e) {}
        }
        if (!netPlayerObj || netPlayerObj.isNull()) { return; }

        let spawnMethod = null;
        const allMethods = runner.class.methods;
        for (let mi = 0; mi < allMethods.length; mi++) {
            const m = allMethods[mi];
            if (m.name === "Spawn" && m.parameterCount === 6 && !m.isGeneric && m.parameters[0].type.name === "Fusion.NetworkObject") {
                spawnMethod = m;
                break;
            }
        }
        if (!spawnMethod) { return; }
        const makeZero = (t: any): any => {
            if (t.class.isEnum || t.isPrimitive) return 0;
            if (!t.class.isValueType) return NULL2;
            const f = t.class.fields.filter((x: any) => !x.isStatic);
            return f.length === 0 ? 0 : f.map((x: any) => makeZero(x.type));
        };
        const buildNull = (nt: any, hv: any, v: any): any => {
            return nt.class.fields.filter((f: any) => !f.isStatic).map((f: any) => {
                const n = f.name.toLowerCase();
                if (n.includes("hasvalue")) return hv ? 1 : 0;
                if (n === "value") return hv ? v : makeZero(f.type);
                return makeZero(f.type);
            });
        };
        const norm = (t: any, v: any): any => {
            if (typeof v === "boolean") return v ? 1 : 0;
            if (v instanceof Il2Cpp.ValueType) {
                return t.class.fields.filter((f: any) => !f.isStatic).map((f: any) => norm(f.type, f.bind(v).value));
            }
            return v;
        };
        // 20 clones spaced 1.5m apart in a line along X axis
        for (let c = 0; c < 20; c++) {
            const offsetX = (c - 9.5) * 1.5; // center the line around origin
            const spawnPos = Vector3.method("op_Addition", 2).invoke(Vector3.field("zeroVector").value, [offsetX, 0, 0]);
            const pa = buildNull(spawnMethod.parameters[1].type, true, norm(spawnPos.type, spawnPos));
            const ra = buildNull(spawnMethod.parameters[2].type, true, norm(rot.type, rot));
            const aa = buildNull(spawnMethod.parameters[3].type, true, norm(localPlayer.type, localPlayer));
            const oa = spawnMethod.parameters[4].type.class.isValueType ? makeZero(spawnMethod.parameters[4].type) : NULL2;
            const spawnedObj = spawnMethod.bind(runner).invoke(netPlayerObj, pa, ra, aa, oa, 0);
        }
    } catch (e) { console.error("[RBC] spawnClonesLine: " + e); }
}

// ── Clone Circle: 20 clones in a circle ──
function startCloneCircleSpawnSequence() {
    if (cloneCircleSpawnActive) return;
    try {
        const _bc = safeField(getInstance(), "bodyCollider");
        if (!_bc || !getGTPlayer()) {
            console.error("[RBC] Not initialized yet");
            return;
        }
        cloneCircleSpawnSavedPos = getTransform(_bc).method("get_position").invoke();
        cloneCircleSpawnActive = true;
        cloneCircleSpawnPhase = 0;
        cloneCircleSpawnTimer = 0;
    } catch (e) { console.error("[RBC] startCloneCircleSpawnSequence: " + e); }
}

function updateCloneCircleSpawnSequence() {
    if (!cloneCircleSpawnActive) return;
    try {
        if (cloneCircleSpawnPhase === 0) {
            rbcTeleportPlayer(Vector3.field("zeroVector").value);
            cloneCircleSpawnPhase = 1;
            cloneCircleSpawnTimer = 25;
        } else if (cloneCircleSpawnPhase === 1) {
            cloneCircleSpawnTimer--;
            if (cloneCircleSpawnTimer <= 0) {
                spawnClonesCircle();
                cloneCircleSpawnPhase = 2;
                cloneCircleSpawnTimer = 10;
            }
        } else if (cloneCircleSpawnPhase === 2) {
            cloneCircleSpawnTimer--;
            if (cloneCircleSpawnTimer <= 0) {
                if (cloneCircleSpawnSavedPos) {
                    rbcTeleportPlayer(cloneCircleSpawnSavedPos);
                }
                cloneCircleSpawnActive = false;
                cloneCircleSpawnSavedPos = null;
            }
        }
    } catch (e) { console.error("[RBC] updateCloneCircleSpawnSequence: " + e); }
}

function spawnClonesCircle() {
    try {
        const rot = Quaternion.method("get_identity").invoke();
        const inst = szPrefabGenInst();
        if (!inst || inst.isNull()) { return; }
        const runner = szFusionRunner();
        if (!runner || runner.isNull()) { return; }
        const localPlayer = runner.method("get_LocalPlayer").invoke();
        const sources = szRunnerSources(runner) || runner.field("_config").value.field("PrefabTable").value.field("_sources").value;
        const count = sources.method("get_Count").invoke();
        let netPlayerObj = null;
        for (let i = 0; i < count; i++) {
            try {
                const source = sources.method("get_Item").invoke(i);
                const desc = source.method("get_Description").invoke().toString();
                if (desc.indexOf("NetworkedPlayer") !== -1 || desc.indexOf("NetPlayer") !== -1) {
                    netPlayerObj = source.method("WaitForResult").invoke();
                    if (netPlayerObj && !netPlayerObj.isNull()) { break; }
                    netPlayerObj = null;
                }
            } catch (e) {}
        }
        if (!netPlayerObj || netPlayerObj.isNull()) { return; }

        let spawnMethod = null;
        const allMethods = runner.class.methods;
        for (let mi = 0; mi < allMethods.length; mi++) {
            const m = allMethods[mi];
            if (m.name === "Spawn" && m.parameterCount === 6 && !m.isGeneric && m.parameters[0].type.name === "Fusion.NetworkObject") {
                spawnMethod = m;
                break;
            }
        }
        if (!spawnMethod) { return; }
        const makeZero = (t: any): any => {
            if (t.class.isEnum || t.isPrimitive) return 0;
            if (!t.class.isValueType) return NULL2;
            const f = t.class.fields.filter((x: any) => !x.isStatic);
            return f.length === 0 ? 0 : f.map((x: any) => makeZero(x.type));
        };
        const buildNull = (nt: any, hv: any, v: any): any => {
            return nt.class.fields.filter((f: any) => !f.isStatic).map((f: any) => {
                const n = f.name.toLowerCase();
                if (n.includes("hasvalue")) return hv ? 1 : 0;
                if (n === "value") return hv ? v : makeZero(f.type);
                return makeZero(f.type);
            });
        };
        const norm = (t: any, v: any): any => {
            if (typeof v === "boolean") return v ? 1 : 0;
            if (v instanceof Il2Cpp.ValueType) {
                return t.class.fields.filter((f: any) => !f.isStatic).map((f: any) => norm(f.type, f.bind(v).value));
            }
            return v;
        };
        // 20 clones evenly spaced in a circle, radius 4
        for (let c = 0; c < 20; c++) {
            const angle = c / 20 * Math.PI * 2;
            const offsetX = Math.cos(angle) * 4;
            const offsetZ = Math.sin(angle) * 4;
            const spawnPos = Vector3.method("op_Addition", 2).invoke(Vector3.field("zeroVector").value, [offsetX, 0, offsetZ]);
            const pa = buildNull(spawnMethod.parameters[1].type, true, norm(spawnPos.type, spawnPos));
            const ra = buildNull(spawnMethod.parameters[2].type, true, norm(rot.type, rot));
            const aa = buildNull(spawnMethod.parameters[3].type, true, norm(localPlayer.type, localPlayer));
            const oa = spawnMethod.parameters[4].type.class.isValueType ? makeZero(spawnMethod.parameters[4].type) : NULL2;
            const spawnedObj = spawnMethod.bind(runner).invoke(netPlayerObj, pa, ra, aa, oa, 0);
        }
    } catch (e) { console.error("[RBC] spawnClonesCircle: " + e); }
}

function startCloneFollow() {
    cloneFollowTransforms = [];
    cloneFollowActive = true;
    try {
        const NetPlayerClass = AssemblyCSharp.class("AnimalCompany.NetPlayer");
        Il2Cpp.gc.choose(NetPlayerClass).forEach((plr: any) => {
            try {
                if (isMine(plr)) return;
                const tf = plr.method("get_transform").invoke();
                if (tf && !tf.isNull()) {
                    cloneFollowTransforms.push({ transform: tf, netPlayer: plr });
                }
            } catch (e) {}
        });
    } catch (e) { console.error("[RBC] startCloneFollow: " + e); }
}

function updateCloneFollow() {
    if (!cloneFollowActive || cloneFollowTransforms.length === 0) return;
    try {
        const NetPlayerClass = AssemblyCSharp.class("AnimalCompany.NetPlayer");
        const localNetPlayer = szLocalNP();
        if (!localNetPlayer || localNetPlayer.isNull()) return;
        
        const headTransform = getTransform(safeField(getInstance(), "headCollider"));
        const bodyRot = headTransform.method("get_rotation").invoke();
        const bodyPos = headTransform.method("get_position").invoke();
        const bodyRight = headTransform.method("get_right").invoke();

        let myHandRight = null;
        let myHandLeft = null;
        let myHead = null;
        try { myHandRight = localNetPlayer.field("handRight").value; } catch (e) {}
        try { myHandLeft = localNetPlayer.field("handLeft").value; } catch (e) {}
        try { myHead = localNetPlayer.field("head").value; } catch (e) {}
        
        const count = cloneFollowTransforms.length;
        if (cloneLineMode) {
            for (let i = 0; i < count; i++) {
                try {
                    const offset = (i + 1) * 1;
                    const newPos = Vector3.method("op_Addition", 2).invoke(bodyPos, Vector3.method("op_Multiply", 2).invoke(bodyRight, offset));
                    cloneFollowTransforms[i].transform.method("set_position").invoke(newPos);
                    cloneFollowTransforms[i].transform.method("set_rotation").invoke(bodyRot);
                    try { cloneFollowTransforms[i].netPlayer.method("set_rigData").invoke(localNetPlayer.method("get_rigData").invoke()); } catch (e) {}
                    try { cloneFollowTransforms[i].netPlayer.method("set_playerVolume").invoke(localNetPlayer.method("get_playerVolume").invoke()); } catch (e) {}
                    if (myHandRight && !myHandRight.isNull()) {
                        try {
                            const cloneHandR = cloneFollowTransforms[i].netPlayer.field("handRight").value;
                            if (cloneHandR && !cloneHandR.isNull()) {
                                cloneHandR.method("set_position").invoke(myHandRight.method("get_position").invoke());
                                cloneHandR.method("set_rotation").invoke(myHandRight.method("get_rotation").invoke());
                            }
                        } catch (e) {}
                    }
                    if (myHandLeft && !myHandLeft.isNull()) {
                        try {
                            const cloneHandL = cloneFollowTransforms[i].netPlayer.field("handLeft").value;
                            if (cloneHandL && !cloneHandL.isNull()) {
                                cloneHandL.method("set_position").invoke(myHandLeft.method("get_position").invoke());
                                cloneHandL.method("set_rotation").invoke(myHandLeft.method("get_rotation").invoke());
                            }
                        } catch (e) {}
                    }
                    if (myHead && !myHead.isNull()) {
                        try {
                            const cloneHead = cloneFollowTransforms[i].netPlayer.field("head").value;
                            if (cloneHead && !cloneHead.isNull()) {
                                cloneHead.method("set_position").invoke(myHead.method("get_position").invoke());
                                cloneHead.method("set_rotation").invoke(myHead.method("get_rotation").invoke());
                            }
                        } catch (e) {}
                    }
                } catch (e) {}
            }
        } else {
            for (let i = 0; i < count; i++) {
                try {
                    cloneFollowTransforms[i].transform.method("set_position").invoke(bodyPos);
                    cloneFollowTransforms[i].transform.method("set_rotation").invoke(bodyRot);
                    try { cloneFollowTransforms[i].netPlayer.method("set_rigData").invoke(localNetPlayer.method("get_rigData").invoke()); } catch (e) {}
                    try { cloneFollowTransforms[i].netPlayer.method("set_playerVolume").invoke(localNetPlayer.method("get_playerVolume").invoke()); } catch (e) {}
                    if (myHandRight && !myHandRight.isNull()) {
                        try {
                            const cloneHandR = cloneFollowTransforms[i].netPlayer.field("handRight").value;
                            if (cloneHandR && !cloneHandR.isNull()) {
                                cloneHandR.method("set_position").invoke(myHandRight.method("get_position").invoke());
                                cloneHandR.method("set_rotation").invoke(myHandRight.method("get_rotation").invoke());
                            }
                        } catch (e) {}
                    }
                    if (myHandLeft && !myHandLeft.isNull()) {
                        try {
                            const cloneHandL = cloneFollowTransforms[i].netPlayer.field("handLeft").value;
                            if (cloneHandL && !cloneHandL.isNull()) {
                                cloneHandL.method("set_position").invoke(myHandLeft.method("get_position").invoke());
                                cloneHandL.method("set_rotation").invoke(myHandLeft.method("get_rotation").invoke());
                            }
                        } catch (e) {}
                    }
                    if (myHead && !myHead.isNull()) {
                        try {
                            const cloneHead = cloneFollowTransforms[i].netPlayer.field("head").value;
                            if (cloneHead && !cloneHead.isNull()) {
                                cloneHead.method("set_position").invoke(myHead.method("get_position").invoke());
                                cloneHead.method("set_rotation").invoke(myHead.method("get_rotation").invoke());
                            }
                        } catch (e) {}
                    }
                } catch (e) {}
            }
        }
    } catch (e) { console.error("[RBC] updateCloneFollow: " + e); }
}

function startCloneOrbit() {
    cloneOrbiters = [];
    cloneOrbitActive = true;
    try {
        const NetPlayerClass = AssemblyCSharp.class("AnimalCompany.NetPlayer");
        let idx = 0;
        Il2Cpp.gc.choose(NetPlayerClass).forEach((plr: any) => {
            try {
                if (isMine(plr)) return;
                const tf = plr.method("get_transform").invoke();
                if (tf && !tf.isNull()) {
                    const angle = idx / 8 * Math.PI * 2;
                    cloneOrbiters.push({ transform: tf, angle });
                    idx++;
                }
            } catch (e) {}
        });
    } catch (e) { console.error("[RBC] startCloneOrbit: " + e); }
}

function updateCloneOrbit() {
    if (!cloneOrbitActive || cloneOrbiters.length === 0) return;
    try {
        const centerPos = getTransform(safeField(getInstance(), "headCollider")).method("get_position").invoke();
        let delta = Time.method("get_deltaTime").invoke();
        for (let i = 0; i < cloneOrbiters.length; i++) {
            try {
                let orb = cloneOrbiters[i];
                orb.angle += 1.5 * delta;
                let newPos = Vector3.method("op_Addition", 2).invoke(centerPos, [Math.cos(orb.angle) * 4, 0, Math.sin(orb.angle) * 4]);
                orb.transform.method("set_position").invoke(newPos);
            } catch (e) {}
        }
    } catch (e) { console.error("[RBC] updateCloneOrbit: " + e); }
}

function stopCloneOrbit() {
    cloneOrbitActive = false;
    cloneOrbiters = [];
}
function stopCloneFollow() {
    cloneFollowActive = false;
    cloneFollowTransforms = [];
}


try {
    const NPC = AssemblyCSharp.class("AnimalCompany.NetPlayer");
    const m = NPC.method("FixedUpdateNetwork");
    m.implementation = function() {
        const res = m.invokeRaw(this);
        
        let localRigData = null;
        try {
            const localNetPlayer = szLocalNP();
            if (localNetPlayer && !localNetPlayer.isNull()) {
                localRigData = localNetPlayer.method("get_rigData").invoke();
            }
        } catch(e) {}

        for (let i = 0; i < cloneFrozenTransforms.length; i++) {
            if (cloneFrozenTransforms[i].netPlayer.handle.equals(this.handle)) {
                try {
                    const f = cloneFrozenTransforms[i];
                    if (f.rigData) f.netPlayer.method("set_rigData").invoke(f.rigData);
                } catch(e) {}
            }
        }
        
        if (localRigData) {
            for (let i = 0; i < cloneGunClones.length; i++) {
                if (cloneGunClones[i].netPlayer.handle.equals(this.handle)) {
                    try {
                        cloneGunClones[i].netPlayer.method("set_rigData").invoke(localRigData);
                    } catch(e) {}
                }
            }
        }
        return res;
    };
} catch(e) {}

function updateTriggerCloneSpawn() {
    if (!triggerCloneSpawnActive) return;
    if (triggerCloneSpawnCooldown > 0) triggerCloneSpawnCooldown--;
    if (rightTrigger && triggerCloneSpawnCooldown <= 0) {
        spawnSingleFrozenClone();
        triggerCloneSpawnCooldown = 30;
    }
}

function updateFrozenClones() {
    for (let i = 0; i < cloneFrozenTransforms.length; i++) {
        try {
            const f = cloneFrozenTransforms[i];
            if (!f.transform || f.transform.isNull()) continue;

            const makeVec = (arr: any): any => {
                const v = Vector3.field("zeroVector").value;
                v.field("x").value = arr[0]; v.field("y").value = arr[1]; v.field("z").value = arr[2];
                return v;
            };
            const makeQuat = (arr: any): any => {
                const q = Quaternion.method("get_identity").invoke();
                q.field("x").value = arr[0]; q.field("y").value = arr[1]; q.field("z").value = arr[2]; q.field("w").value = arr[3];
                return q;
            };

            f.transform.method("set_position").invoke(makeVec(f.pos));
            f.transform.method("set_rotation").invoke(makeQuat(f.rot));
            
            if (f.rigData) f.netPlayer.method("set_rigData").invoke(f.rigData);
            if (f.volume) f.netPlayer.method("set_playerVolume").invoke(f.volume);

            if (f.handRPos) {
                const handR = f.netPlayer.field("handRight").value;
                if (handR && !handR.isNull()) {
                    handR.method("set_position").invoke(makeVec(f.handRPos));
                    handR.method("set_rotation").invoke(makeQuat(f.handRRot));
                }
            }
            if (f.handLPos) {
                const handL = f.netPlayer.field("handLeft").value;
                if (handL && !handL.isNull()) {
                    handL.method("set_position").invoke(makeVec(f.handLPos));
                    handL.method("set_rotation").invoke(makeQuat(f.handLRot));
                }
            }
            if (f.headPos) {
                const head = f.netPlayer.field("head").value;
                if (head && !head.isNull()) {
                    head.method("set_position").invoke(makeVec(f.headPos));
                    head.method("set_rotation").invoke(makeQuat(f.headRot));
                }
            }
        } catch (e) { }
    }
}
function updateGunClones() {
    try {
        const NetPlayerClass = AssemblyCSharp.class("AnimalCompany.NetPlayer");
        const localNetPlayer = szLocalNP();
        let currentVol = null;
        if (localNetPlayer && !localNetPlayer.isNull()) {
            currentVol = localNetPlayer.method("get_playerVolume").invoke();
        }

        for (let i = 0; i < cloneGunClones.length; i++) {
            try {
                const c = cloneGunClones[i];
                if (!c.transform || c.transform.isNull()) continue;

                const makeVec = (arr: any): any => {
                    const v = Vector3.field("zeroVector").value;
                    v.field("x").value = arr[0]; v.field("y").value = arr[1]; v.field("z").value = arr[2];
                    return v;
                };
                const makeQuat = (arr: any): any => {
                    const q = Quaternion.method("get_identity").invoke();
                    q.field("x").value = arr[0]; q.field("y").value = arr[1]; q.field("z").value = arr[2]; q.field("w").value = arr[3];
                    return q;
                };

                c.transform.method("set_position").invoke(makeVec(c.pos));
                c.transform.method("set_rotation").invoke(makeQuat(c.rot));
                
                if (currentVol) {
                    c.netPlayer.method("set_playerVolume").invoke(currentVol);
                }
            } catch (e) { }
        }
    } catch (e) {}
}
// ==========================================

    const LateUpdate = resolveGTPlayerTickMethod();
    if (!LateUpdate) {
        console.error("[acstuff] Could not find GorillaLocomotion/PlayerController tick method; menu loop disabled");
    } else {
        console.log("[acstuff] Hooked tick method:", LateUpdate.name);
    LateUpdate.implementation = function () {
        try {
            updateCloneSpawnSequence();
            updateCloneLineSpawnSequence();
            updateCloneCircleSpawnSequence();
            updateCloneFollow();
            updateCloneOrbit();
            updateTriggerCloneSpawn();
            updateFrozenClones();
            updateGunClones();
        } catch(e) {}
        try {
        gunRenderedThisFrame = false;
        deltaTime = Time.method("get_deltaTime").invoke();
        time += deltaTime;
        frameCount++;

        updateFlingNearMachines();

        // No Shotgun Cooldown - exact port from ac.js n5RunShotgunNoCooldown
        if (noShotgunCooldown) {
            try {
                const _cls = AssemblyCSharp.class("AnimalCompany.Shotgun");
                const _arr = Object.method("FindObjectsOfType", 0).inflate(_cls).invoke();
                const _len = (_arr && typeof _arr.length === "number") ? _arr.length : 0;
                for (let _i = 0; _i < _len; _i++) {
                    const _sg = _arr.get ? _arr.get(_i) : _arr[_i];
                    if (!_sg || (_sg.handle && _sg.handle.isNull())) continue;
                    try { _sg.field("_reloadTimer").value = 0; } catch(_) {}
                    try { _sg.method("set__ammoLeft").invoke(99); } catch(_) {}
                    try { _sg.field("__ammoLeft").value = 99; } catch(_) {}
                    try {
                        const _gun = _sg.field("_gun").value;
                        if (_gun && !_gun.handle.isNull()) {
                            try { const _cfg = _gun.method("get_config").invoke(); if (_cfg && !_cfg.handle.isNull()) _cfg.field("shootTime").value = 0.01; } catch(_) {}
                        }
                    } catch(_) {}
                }
            } catch(_) {}
        }

        // process pending spawn hue/sat/scale applications
        if (pendingSpawnApply.length > 0) {
            pendingSpawnApply = pendingSpawnApply.filter(entry => {
                if (frameCount - entry.frame < 3) return true; // wait 3 frames
                try {
                    if (!entry.obj || entry.obj.isNull?.()) return false;
                    const gbo = entry.obj.method("GetComponent", 1).inflate(GBOClass).invoke();
                    if (!gbo || gbo.isNull?.()) return frameCount - entry.frame < 10; // retry up to 10 frames
                    if (entry.scale !== null) try { gbo.method("set_scaleModifier").invoke(entry.scale); } catch(_) {}
                    if (entry.hue !== null) try { gbo.method("set_colorHue").invoke(entry.hue); } catch(_) {}
                    if (entry.sat !== null) try { gbo.method("set_colorSaturation").invoke(entry.sat); } catch(_) {}
                } catch(_) {}
                return false;
            });
        }
        if (!instance) {
        }
      //  if (whatnumber == 0) {
      //      const fields = GTPlayer.class.fields;
      //      fields.forEach(f => console.log(f.name + " | static=" + f.isStatic)); 
      //      whatnumber + 1;
      //  }
        updateInput();

        try { szSuiteTick(); } catch (_sz: any) { console.error("[sz] tick", _sz); }

        if (rightGrab && anyGunModActive()) {
            try { renderGun(); } catch (e) { console.error("[renderGun early]", e); }
        }

        // ── Force Spawned Mobs Stay ──────────────────────────────────────────
        if (mobForceStayEnabled) {
            for (const mob of spawnedPersistentMobs) {
                try { stabilizeMobInstance(mob); } catch(_) {}
            }
            for (const entry of persistentMobEntries) {
                try {
                    if (!entry) continue;
                    const obj = entry.object;
                    let alive = false;
                    try {
                        if (obj && !obj.isNull?.()) {
                            const go = obj.method("get_gameObject").invoke();
                            alive = !!go && !go.isNull?.();
                            if (alive) {
                                try { go.method("SetActive").invoke(true); } catch(_) {}
                                continue;
                            }
                        }
                    } catch(_) {}
                    if (!alive && time > ((entry.lastRespawnTime ?? 0) + 1.0)) {
                        entry.lastRespawnTime = time;
                        try {
                            PrefabGen.method("SpawnItem", 4).invoke(
                                Il2Cpp.string("mob_prefab/" + entry.mobEntry.name),
                                entry.pos, entry.rot, NULL
                            );
                        } catch(_) {}
                    }
                } catch(_) {}
            }
        }

        // ── Duplicate Own Rig: record current pose into ring buffer ──────────
        try {
            const _hc = safeField(getInstance(), "headCollider"); const _lht = safeField(getInstance(), "leftHandTransform"); const _rht = safeField(getInstance(), "rightHandTransform"); if (_hc && _lht && _rht) {
                const headT  = getTransform(safeField(getInstance(), "headCollider"));
                const lhT    = safeField(getInstance(), "leftHandTransform");
                const rhT    = safeField(getInstance(), "rightHandTransform");

                // Guard: skip frame if any transform is null/invalid
                if (!headT || headT.isNull() || !lhT || lhT.isNull() || !rhT || rhT.isNull()) {
                    // skip this frame silently
                } else {

                // Try to read mic activity from the player's AudioSource
                let micActive = false;
                try {
                    const localNP = szLocalNP();
                    if (localNP && !localNP.isNull()) {
                        const npAudio = getComponent(localNP, AudioSource);
                        if (npAudio && !npAudio.isNull()) {
                            micActive = npAudio.method("get_isPlaying").invoke();
                        }
                    }
                } catch (_) {}

                const frame: DupeRigFrame = {
                    headPos: safeInvoke(headT, "get_position"),
                    headRot: safeInvoke(headT, "get_rotation"),
                    lhPos:   safeInvoke(lhT,   "get_position"),
                    lhRot:   safeInvoke(lhT,   "get_rotation"),
                    rhPos:   safeInvoke(rhT,    "get_position"),
                    rhRot:   safeInvoke(rhT,    "get_rotation"),
                    micActive,
                    timestamp: time,
                };

                // Only push frame if all positions/rotations were successfully read
                if (frame.headPos && frame.headRot && frame.lhPos && frame.lhRot && frame.rhPos && frame.rhRot) {
                    dupeRigBuffer.push(frame);
                    // Trim by real time (keep only last DUPE_RIG_RECORD_SECS seconds)
                    // and also cap by max frame count as a safety net
                    while (
                        dupeRigBuffer.length > 0 &&
                        (time - dupeRigBuffer[0].timestamp > DUPE_RIG_RECORD_SECS ||
                         dupeRigBuffer.length > DUPE_RIG_MAX_FRAMES)
                    ) {
                        dupeRigBuffer.shift();
                    }
                }

                } // end null-guard else
            }
        } catch (_) {}

        // ── Duplicate Own Rig: tick ghost playback ───────────────────────────
        if (dupeRigActive && dupeRigFrames.length > 0) {
            try {
                const f = dupeRigFrames[dupeRigPlayIdx % dupeRigFrames.length];

                // Move the DummyPlayerTarget (networked avatar) to the delayed head position.
                // All players in the room can see this since it's a real network object.
                if (dupeRigDummy && !dupeRigDummy.isNull() && f.headPos && f.headRot) {
                    const dummyT = getTransform(dupeRigDummy);
                    // re-check dummyT validity before each invoke
                    if (dummyT && !dummyT.isNull()) {
                        try { dummyT.method("set_position").invoke(f.headPos); } catch(_) {}
                        try { dummyT.method("set_rotation").invoke(f.headRot); } catch(_) {}
                    }
                }

                dupeRigPlayIdx++;
            } catch (_) {}
        }
        // ─────────────────────────────────────────────────────────────────────

        if (szMenuWantOpen()) {
            if (currentNotification != "" && time > notifactionResetTime)
                reloadMenu();

            if (menu == null) {
                renderMenu();
            } else {
                recenterMenu();
            }
        } else {
            if (menu != null) {
                Destroy(menu);
                menu = null;
            }
        }

        if (menu == null) {
            if (reference != null) {
                Destroy(reference);
                reference = null;
            }
        } else {
            if (reference == null) {
                renderReference();
            }
        }

        buttons.flat()
            .filter(button => button.enabled)
            .forEach(button => {
                if (button.method) {
                    try {
                        button.method();
                    } catch (error: any) {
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

        if (!gunRenderedThisFrame && rightGrab && anyGunModActive()) {
            try { renderGun(); } catch (e) { console.error("[renderGun fallback]", e); }
        }

        if (!gunRenderedThisFrame) {
            try {
                if (GunPointer != null) {
                    try {
                        if (typeof GunPointer.isNull === 'function' && GunPointer.isNull()) {
                            GunPointer = null;
                        } else if (!(GunPointer.method("get_activeSelf").invoke())) {
                            Destroy(GunPointer);
                            GunPointer = null;
                        } else {
                            GunPointer.method("SetActive").invoke(false);
                        }
                    } catch (_) { GunPointer = null; }
                }

                if (GunLine != null) {
                    try {
                        if (typeof GunLine.isNull === 'function' && GunLine.isNull()) {
                            GunLine = null;
                        } else {
                            let lineObj = GunLine.method("get_gameObject").invoke();
                            if (lineObj != null && !lineObj.isNull()) {
                                if (!(lineObj.method("get_activeSelf").invoke())) {
                                    Destroy(lineObj);
                                    GunLine = null;
                                } else {
                                    lineObj.method("SetActive").invoke(false);
                                }
                            }
                        }
                    } catch (_) { GunLine = null; }
                }
            } catch (_) { }
        }
        return LateUpdate.invokeRaw(this);
        } catch (_lue: any) {
            if (_lue && _lue.message && _lue.message.includes("access violation")) {
            } else {
                console.error("[LateUpdate] error:", _lue);
            }
            try { return LateUpdate.invokeRaw(this); } catch(_) {}
        }

function updateFlingNearMachines() {
    if (!flingNearMachinesEnabled) return;

    const now = time;

    if (now - lastFlingCheckTime < 0.6) return;
    lastFlingCheckTime = now;

    try {
        if (now - lastTargetCacheTime > 8 || cachedTargets.length === 0) {
            cachedTargets = [];
            lastTargetCacheTime = now;

            // Selling Machines
            try {
                const machines = Object.method("FindObjectsOfType", 0)
                    .inflate(ItemSellingMachineController)
                    .invoke();
                if (machines && !machines.isNull()) {
                    const len = machines.length || 0;
                    for (let i = 0; i < len; i++) {
                        const m = machines.get ? machines.get(i) : machines[i];
                        if (m && !m.isNull()) {
                            const t = getTransform(m);
                            if (t && !t.isNull()) cachedTargets.push(t.method("get_position").invoke());
                        }
                    }
                }
            } catch(e) {}

            // Leave Computers
            try {
                const terminals = Object.method("FindObjectsOfType", 0)
                    .inflate(ACTerminal)
                    .invoke();
                if (terminals && !terminals.isNull()) {
                    const len = terminals.length || 0;
                    for (let i = 0; i < len; i++) {
                        const t = terminals.get ? terminals.get(i) : terminals[i];
                        if (t && !t.isNull()) {
                            const pos = getTransform(t).method("get_position").invoke();
                            if (pos) cachedTargets.push(pos);
                        }
                    }
                }
            } catch(e) {}
        }

        if (cachedTargets.length === 0) return;

        const NetPlayerClass = AssemblyCSharp.class("AnimalCompany.NetPlayer");
        const allPlayers = Il2Cpp.gc.choose(NetPlayerClass);

        allPlayers.forEach((player: any) => {
            try {
                if (!player || player.isNull() || isMine(player)) return;

                const playerTf = player.method("get_transform").invoke();
                if (!playerTf || playerTf.isNull()) return;

                const playerPos = playerTf.method("get_position").invoke();
                const playerId = (player.field("_userID")?.value?.content) || "unknown";

                if (flingCooldown.has(playerId) && now - flingCooldown.get(playerId) < 2.0) return;

                for (const machinePos of cachedTargets) {
                    const dist = Vector3.method("Distance", 2).invoke(playerPos, machinePos);
                    if (dist < 4.2) {
                        flingPlayer(player, playerPos, machinePos);
                        flingCooldown.set(playerId, now);
                        break;
                    }
                }
            } catch (e) {}
        });
    } catch (e) {
        console.error("[FlingMachines] Error:", e);
    }
}

function flingPlayer(player: { method: (arg0: string) => { (): any; new(): any; invoke: { (): any; new(): any; }; }; }, playerPos: any, machinePos: any) {
    try {
        let rb = null;
        try {
            rb = player.method("get_rigidbody")?.invoke();
        } catch(e) {}
        
        if (!rb || rb.isNull()) {
            const go = player.method("get_gameObject").invoke();
            if (go && !go.isNull()) {
                rb = getComponent(go, Rigidbody);
            }
        }
        
        if (!rb || rb.isNull()) return;

        const direction = Vector3.method("op_Subtraction", 2).invoke(playerPos, machinePos);
        const normalized = Vector3.method("Normalize").invoke(direction);

        const upVector = Vector3.field("upVector").value;
        const upBoost = Vector3.method("op_Multiply", 2).invoke(upVector, 38);

        const outward = Vector3.method("op_Multiply", 2).invoke(normalized, 28);

        const upward = Vector3.method("op_Addition", 2).invoke(outward, upBoost);

        rb.method("set_velocity").invoke(upward);
        rb.method("AddForce", 2).invoke(upward, 1);

        console.log(`[Fling] Flung player near machine!`);
    } catch (e) {
        console.error("[FlingPlayer] Failed:", e);
    }
}
        function blockBanUserFromPrivateRoom() {
    try {
        const BanUserMethod = AssemblyCSharp.class("AnimalCompany.API.AnimalCompanyAPI").method("BanUserFromPrivateRoom");
        BanUserMethod.implementation = function (session: any, roomCode: any, targetUserID: any, clear: any, canceller: any) {
            console.log("[Anti-Ban] Blocked BanUserFromPrivateRoom");
            return null;
        };
        console.log("[Anti-Ban] BanUserFromPrivateRoom hook installed (always active)");
    } catch (e) {
        console.error("[Anti-Ban] BanUserFromPrivateRoom hook failed:", e);
    }
}


function blockKickUserFromPrivateRoom() {
    try {
        const KickUserMethod = AssemblyCSharp.class("AnimalCompany.API.AnimalCompanyAPI").method("KickUserFromPrivateRoom");
        KickUserMethod.implementation = function (session: any, roomCode: any, targetUserID: any, clear: any, canceller: any) {
            console.log("[Anti-Kick] Blocked KickUserFromPrivateRoom");
            return null;
        };
        console.log("[Anti-Kick] KickUserFromPrivateRoom hook installed (always active)");
    } catch (e) {
        console.error("[Anti-Kick] KickUserFromPrivateRoom hook failed:", e);
    }
}
    };
    }
    stashAllowMoves = true;
    stashQOLFix = true;

    //UnlockAll();

    console.log(`

   N5o meta menu ${version}
    Compiled ${new Date().toISOString()}
`);
}, "main"), 2000);
})());
function createSolidPlatform(downPos: number[], arg1: number[], arg2: number[]) {
    try {
        const core = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image;
        const GameObject = core.class("UnityEngine.GameObject");
        const Vector3 = core.class("UnityEngine.Vector3");
        const Renderer = core.class("UnityEngine.Renderer");
        const Shader = core.class("UnityEngine.Shader");
        const go = GameObject.method("CreatePrimitive", 1).invoke(3);
        try { go.method("set_name").invoke(Il2Cpp.string("sz_platform")); } catch (_) {}
        const tr = go.method("get_transform").invoke();
        const pos = Vector3.method("op_Addition", 2).invoke(Vector3.field("zeroVector").value, downPos);
        const scale = Vector3.method("op_Addition", 2).invoke(Vector3.field("zeroVector").value, arg1);
        tr.method("set_position").invoke(pos);
        tr.method("set_localScale").invoke(scale);
        try {
            const ren = go.method("GetComponent", 1).inflate(Renderer).invoke();
            if (ren) {
                const mat = ren.method("get_material").invoke();
                const sh = Shader.method("Find").invoke(Il2Cpp.string("Sprites/Default"));
                if (sh && !sh.isNull?.()) { try { mat.method("set_shader").invoke(sh); } catch (_) {} }
                try { mat.method("set_color").invoke(arg2); } catch (_) {}
            }
        } catch (_) {}
        return go;
    } catch (e) { console.error("[platform]", e); return null; }
}
function setTimeout(callback: () => void, delay: number): any {
    return globalThis.setTimeout(callback, delay);
}

function clearInterval(id: any): void {
    if (id) globalThis.clearInterval(id);
}

function clearTimeout(id: any): void {
    if (id) globalThis.clearTimeout(id);
}