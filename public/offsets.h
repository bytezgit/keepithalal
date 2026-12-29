// offsets (RobloxPlayerBeta_decrypted.exe)
// kihdumper made by bytez
#pragma once

#include <cstdint>

namespace offsets
{
	namespace bytecode
	{
		inline constexpr uintptr_t pointer = 0x18;
		inline constexpr uintptr_t size = 0x28;
		inline constexpr uintptr_t capacity = 0x30;
	}

	namespace camera
	{
		inline constexpr uintptr_t cframe = 0xc0;
		inline constexpr uintptr_t focus = 0xf0;
		inline constexpr uintptr_t field_of_view = 0x128;
		inline constexpr uintptr_t diagonal_field_of_view = 0x124;
		inline constexpr uintptr_t max_axis_field_of_view = 0x134;
		inline constexpr uintptr_t head_locked = 0x14c;
	}

	namespace datamodel
	{
		inline constexpr uintptr_t place_id = 0x1a8;
		inline constexpr uintptr_t game_id = 0x1a0;
		inline constexpr uintptr_t creator_id = 0x198;
		inline constexpr uintptr_t place_version = 0x1c4;
		inline constexpr uintptr_t workspace = 0x168;
		inline constexpr uintptr_t game_loaded = 0x5e8;
		inline constexpr uintptr_t scriptcontext = 0x450;
	}

	namespace fakedatamodel
	{
		inline constexpr uintptr_t pointer = 0x940f410;
		inline constexpr uintptr_t real_data_model = 0x1f8;
	}

	namespace general
	{
		inline constexpr uintptr_t state_namecall = 0x68;
		inline constexpr uintptr_t udata_direct_namecalltm = 0x20;
		inline constexpr uintptr_t udata_direct_namecall = 0x40;
		inline constexpr uintptr_t udata_direct_size = 0x48;
		inline constexpr uintptr_t metamethod_cache_slots = 0x15;
		inline constexpr uintptr_t udatadirect = 0x930;
		inline constexpr uintptr_t bytecode_object_size = 0x40;
		inline constexpr uintptr_t bytecode_hash_offset = 0x0;
		inline constexpr uintptr_t global_mt = 0x338;
		inline constexpr uintptr_t global_mt_count = 0xd;
	}

	namespace humanoid
	{
		inline constexpr uintptr_t max_slope_angle = 0x1a4;
		inline constexpr uintptr_t max_health = 0x1a0;
		inline constexpr uintptr_t health = 0x184;
		inline constexpr uintptr_t jump_power = 0x19c;
		inline constexpr uintptr_t hip_height = 0x188;
		inline constexpr uintptr_t walkspeed = 0x1c8;
		inline constexpr uintptr_t jump_height = 0x198;
		inline constexpr uintptr_t health_display_distance = 0x17c;
		inline constexpr uintptr_t name_display_distance = 0x1a8;
		inline constexpr uintptr_t camera_offset = 0x110;
		inline constexpr uintptr_t camera_max_distance = 0x164;
		inline constexpr uintptr_t camera_min_distance = 0x168;
		inline constexpr uintptr_t move_direction = 0x134;
		inline constexpr uintptr_t walk_direction = 0x14c;
		inline constexpr uintptr_t walk_to_point = 0x158;
		inline constexpr uintptr_t target_point = 0x140;
		inline constexpr uintptr_t jump = 0x1d4;
		inline constexpr uintptr_t use_jump_power = 0x1d9;
		inline constexpr uintptr_t auto_rotate = 0x1cd;
	}

	namespace instance
	{
		inline constexpr uintptr_t class_descriptor = 0x18;
		inline constexpr uintptr_t class_name = 0x8;
		inline constexpr uintptr_t children_start = 0x70;
		inline constexpr uintptr_t children_end = 0x8;
		inline constexpr uintptr_t child_stride = 0x10;
		inline constexpr uintptr_t this_ptr = 0x8;
	}

	namespace localscript
	{
		inline constexpr uintptr_t bytecode = 0x178;
	}

	namespace misc
	{
		inline constexpr uintptr_t value = 0xa0;
	}

	namespace modulescript
	{
		inline constexpr uintptr_t bytecode = 0x120;
		inline constexpr uintptr_t is_core_script = 0x130;
		inline constexpr uintptr_t module_state = 0x138;
		inline constexpr uintptr_t module_state_basicscan = 0x138;
	}

	namespace player
	{
		inline constexpr uintptr_t local_player = 0x118;
	}

	namespace players
	{
		inline constexpr uintptr_t max_players = 0x88;
		inline constexpr uintptr_t preferred_players = 0x8c;
	}

	namespace primitive
	{
		inline constexpr uintptr_t pointer = 0x178;
		inline constexpr uintptr_t flags = 0x1be;
		inline constexpr uintptr_t size = 0x1c4;
		inline constexpr uintptr_t position = 0xd4;
		inline constexpr uintptr_t cframe = 0xb0;
		inline constexpr uintptr_t transparency = 0x118;
		inline constexpr uintptr_t reflectance = 0xf4;
		inline constexpr uintptr_t color = 0x11c;
		inline constexpr uintptr_t locked = 0x121;
		inline constexpr uintptr_t massless = 0x122;
		inline constexpr uintptr_t cast_shadow = 0x120;
	}

	namespace scriptcontext
	{
		inline constexpr uintptr_t require_bypass = 0xb58;
		inline constexpr uintptr_t core_state = 0x758;
	}

	namespace taskscheduler
	{
		inline constexpr uintptr_t target_fps = 0x86ddf38;
	}

	namespace workspace
	{
		inline constexpr uintptr_t camera = 0x4d0;
		inline constexpr uintptr_t terrain = 0x4e0;
		inline constexpr uintptr_t gravity = 0xa28;
	}

}
