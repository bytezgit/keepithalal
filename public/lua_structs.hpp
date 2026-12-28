// luau structs (RobloxPlayerBeta_decrypted.exe)
// kihdumper made by bytez
#pragma once

#include <cstdint>
#include <memory>

struct TValue;
struct LuaNode;
struct TString;
struct LuaTable;
struct Udata;
struct GCObject;
struct LocVar;
struct CallInfo;
struct Proto;
struct Closure;
struct UpVal;
struct SharedExtraSpace;
struct RobloxExtraSpace;
struct stringtable;
struct global_State;
struct lua_State;

struct TValue {
    unsigned char value[8]; // 0x0
    std::uint8_t pad_0x8[0x4];
    int tt; // 0xc
};
static_assert(sizeof(TValue) == 0x10);

struct LuaNode {
    TValue val; // 0x0
    TValue key; // 0x10
};
static_assert(sizeof(LuaNode) == 0x20);

struct TString {
    std::uint8_t tt; // 0x0
    std::uint8_t pad_0x1[0x7];
    TString* next; // 0x8
    unsigned int hash; // 0x10
    unsigned char len[4]; // 0x14
    char data[1]; // 0x18
    std::uint8_t pad_0x19[0x7];
};
static_assert(sizeof(TString) == 0x20);

struct Udata {
    std::uint8_t tt; // 0x0
    std::uint8_t pad_0x1[0x3];
    int len; // 0x4
    LuaTable* metatable; // 0x8
    char data[1]; // 0x10
    std::uint8_t pad_0x11[0x7];
};
static_assert(sizeof(Udata) == 0x18);

struct LuaTable {
    std::uint8_t tt; // 0x0
    std::uint8_t pad_0x1[0x3];
    std::uint8_t lsizenode; // 0x4
    std::uint8_t nodemask8; // 0x5
    std::uint8_t readonly; // 0x6
    std::uint8_t tmcache; // 0x7
    int sizearray; // 0x8
    int lastfree; // 0xc
    LuaTable* metatable; // 0x10
    GCObject* gclist; // 0x18
    LuaNode* node; // 0x20
    TValue* array; // 0x28
};
static_assert(sizeof(LuaTable) == 0x30);

struct CallInfo {
    TValue* base; // 0x0
    TValue* func; // 0x8
    TValue* top; // 0x10
    Proto* p; // 0x18
    std::uint32_t* savedpc; // 0x20
    std::uint8_t pad_0x28[0x8];
};
static_assert(sizeof(CallInfo) == 0x30);

struct Proto {
    std::uint8_t tt; // 0x0
    std::uint8_t pad_0x1[0x2];
    std::uint8_t is_vararg; // 0x3
    std::uint8_t maxstacksize; // 0x4
    std::uint8_t nups; // 0x5
    std::uint8_t pad_0x6[0x1];
    std::uint8_t numparams; // 0x7
    std::uint8_t pad_0x8[0x10];
    Proto** p; // 0x18
    std::uint8_t* lineinfo; // 0x20
    std::uint8_t pad_0x28[0x8];
    int* abslineinfo; // 0x30
    GCObject* gclist; // 0x38
    TString* debugname; // 0x40
    TValue* k; // 0x48
    std::uint32_t* code; // 0x50
    std::uint32_t* codeentry; // 0x58
    std::uint8_t pad_0x60[0x8];
    TString* source; // 0x68
    void* userdata; // 0x70
    LocVar* locvars; // 0x78
    std::uint8_t* typeinfo; // 0x80
    TString** upvalues; // 0x88
    std::uint8_t* debuginsn; // 0x90
    int sizetypeinfo; // 0x98
    int sizelocvars; // 0x9c
    int linedefined; // 0xa0
    int sizek; // 0xa4
    int sizelineinfo; // 0xa8
    std::uint8_t pad_0xac[0x4];
    int sizecode; // 0xb0
    int sizep; // 0xb4
    int sizeupvalues; // 0xb8
    int linegaplog2; // 0xbc
    std::uint8_t pad_0xc0[0x30];
};
static_assert(sizeof(Proto) == 0xf0);

struct Closure {
    std::uint8_t pad_0x0[0x3];
    std::uint8_t stacksize; // 0x3
    std::uint8_t pad_0x4[0x1];
    std::uint8_t isC; // 0x5
    std::uint8_t nupvalues; // 0x6
    std::uint8_t pad_0x7[0x1];
    GCObject* gclist; // 0x8
    LuaTable* env; // 0x10
    union {
        struct {
            TString* debugname; // 0x18
            void* cont; // 0x20
            void* f; // 0x28
            TValue upvals[1]; // 0x30
        } c;
        struct {
            Proto* p; // 0x18
            TValue uprefs[1]; // 0x20
        } l;
    };
};
static_assert(sizeof(Closure) == 0x40);

struct UpVal {
    std::uint8_t tt; // 0x0
    std::uint8_t memcat; // 0x1
    std::uint8_t marked; // 0x2
    std::uint8_t markedopen; // 0x3
    std::uint8_t pad_0x4[0x4];
    TValue* v; // 0x8
    TValue value; // 0x10
    UpVal* threadnext; // 0x20
};
static_assert(sizeof(UpVal) == 0x28);

struct SharedExtraSpace {
    std::uint8_t pad_0x0[0x18];
    std::uintptr_t ScriptContext; // 0x18
    std::uint8_t pad_0x20[0x8];
    int threadCount; // 0x28
    std::uint8_t pad_0x2c[0x4];
};
static_assert(sizeof(SharedExtraSpace) == 0x30);

struct RobloxExtraSpace {
    std::uint8_t pad_0x0[0x18];
    std::shared_ptr<SharedExtraSpace> shared; // 0x18
    std::uint8_t pad_0x28[0x30];
    std::uint32_t Identity; // 0x58
    std::uint8_t pad_0x5c[0x24];
    std::uintptr_t capabilities; // 0x80
    std::uint8_t pad_0x88[0x30];
};
static_assert(sizeof(RobloxExtraSpace) == 0xb8);

struct stringtable {
    int size; // 0x0
    std::uint8_t pad_0x4[0x4];
    TString** hash; // 0x8
    std::uint32_t nuse; // 0x10
    std::uint8_t pad_0x14[0xc];
};
static_assert(sizeof(stringtable) == 0x20);

struct global_State {
    std::uint8_t pad_0x0[0x40];
    stringtable strt; // 0x40
    std::uint8_t pad_0x60[0x188];
    lua_State* mainthread; // 0x1e8
    std::uint8_t pad_0x1f0[0x430];
    TValue registry; // 0x620
    std::uint8_t pad_0x630[0x4e58];
    std::uint64_t ptrenckeynew[8]; // 0x5488
    bool ptrencactive; // 0x54c8
    std::uint8_t pad_0x54c9[0x2a7];
};
static_assert(sizeof(global_State) == 0x5770);

struct lua_State {
    std::uint8_t pad_0x0[0x10];
    RobloxExtraSpace* userdata; // 0x10
    TValue* top; // 0x18
    global_State* global; // 0x20
    TValue* stack_last; // 0x28
    TValue* base; // 0x30
    TValue* stack; // 0x38
    CallInfo* ci; // 0x40
    int stacksize; // 0x48
    std::uint8_t pad_0x4c[0x24];
    LuaTable* gt; // 0x70
    CallInfo* end_ci; // 0x78
    CallInfo* base_ci; // 0x80
};
static_assert(sizeof(lua_State) == 0x88);

// Luau layout constants
inline constexpr std::size_t state_namecall = 0x68;
inline constexpr std::size_t udata_direct_namecalltm = 0x20;
inline constexpr std::size_t udata_direct_namecall = 0x40;
inline constexpr std::size_t udata_direct_size = 0x48;
inline constexpr std::size_t metamethod_cache_slots = 0x15;
inline constexpr std::size_t udatadirect = 0x930;
inline constexpr std::size_t bytecode_object_size = 0x40;
inline constexpr std::size_t bytecode_hash_offset = 0x0;
inline constexpr std::size_t global_mt = 0x338;
inline constexpr std::size_t global_mt_count = 0xd;

