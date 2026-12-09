// 行星轨道气体收集器 - 轨道气体采集
let orbital_gas_recipes = [
    [1,  'nitrogen',  4096,   5,  16000],
    [2,  'oxygen',    4096,   5,  16000],
    [3,  'hydrogen',  4096,   5,  16000],
    [4,  'argon',     6144,   5,  4000],
    [5,  'helium',    7680,   10, 4000],
    [6,  'neon',      7680,   10, 2000],
    [7,  'krypton',   30720,  10, 1000],
    [8,  'xenon',     30720,  10, 1000],
    [9,  'radon',     30720,  20, 500],
    [10, 'deuterium', 30720,  10, 4000],
    [11, 'helium_3',  30720,  10, 2000],
    [12, 'tritium',   122880, 10, 2000],
    [13, 'fluorine',  30720,  10, 4000]
]

ServerEvents.recipes(e => {
    orbital_gas_recipes.forEach(([circuit, gas, eut, seconds, amount]) => {
        e.recipes.superflatcore.orbital_gas_collection(`kubejs:orbital_gas_collection/${gas}`)
            .circuit(circuit)
            .outputFluids(Fluid.of(`gtceu:${gas}`, amount))
            .EUt(eut)
            .duration(seconds * 20)
    })
})
