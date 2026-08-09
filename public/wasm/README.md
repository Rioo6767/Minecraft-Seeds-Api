# Cubiomes WASM

Put the real compiled Cubiomes WebAssembly binary here:

`public/wasm/cubiomes.wasm`

This ZIP intentionally does not include a fake binary.

The API expects these WASM exports:
- `memory`
- `alloc(i32) -> i32`
- `dealloc(i32, i32)`
- `find_structures_json(i64 seed, i32 versionId, i32 structureId, i32 radius, i32 outPtr, i32 outCapacity) -> i32`

The last function writes UTF-8 JSON such as:
`{"locations":[{"x":245,"z":-180}]}`

Cubiomes source: https://github.com/Cubitect/cubiomes

The next step is to compile Cubiomes plus a small adapter with Emscripten. Do not rename an unrelated WASM file to `cubiomes.wasm`; it must implement this ABI.