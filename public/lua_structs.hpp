// luau structs (RobloxPlayerBeta_decrypted.exe)
// kihdumper made by bytez
#pragma once

#include <cstdint>

struct CallInfo;
struct Proto;
struct Closure;
struct RobloxExtraSpace;
struct global_State;
struct lua_State;

struct Proto {
    std::uint8_t pad_0x0[0x70];
    void* userdata; // 0x70
};

struct Closure {
    std::uint8_t pad_0x0[0x5];
    std::uint8_t isC; // 0x5
    std::uint8_t pad_0x6[0x12];
    struct { Proto* p; } l; // 0x18
};

struct RobloxExtraSpace {
    std::uint8_t pad_0x0[0x58];
    std::uint32_t Identity; // 0x58
    std::uint8_t pad_0x5c[0x24];
    std::uintptr_t capabilities; // 0x80
};

struct global_State {
    std::uint8_t pad_0x0[0x1e8];
    lua_State* mainthread; // 0x1e8
    std::uint8_t pad_0x1f0[0x5298];
    std::uint64_t ptrenckeynew[8]; // 0x5488
    bool ptrencactive; // 0x54c8
};

struct lua_State {
    std::uint8_t pad_0x0[0x10];
    RobloxExtraSpace* userdata; // 0x10
    std::uint8_t pad_0x18[0x8];
    global_State* global; // 0x20
    std::uint8_t pad_0x28[0x58];
    CallInfo* base_ci; // 0x80
};

