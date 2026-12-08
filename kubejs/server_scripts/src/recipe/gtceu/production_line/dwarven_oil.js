// 矮人燃油产线
ServerEvents.recipes(e => {
    e.recipes.gtceu.chemical_reactor('kubejs:chemical_reactor/hydrotreated_dwarven_crude')
        .itemInputs('2x embers:ember_grit', 'kubejs:soul_dust')
        .inputFluids(Fluid.of('gtceu:creosote', 2000), Fluid.of('gtceu:hydrogen', 1000))
        .itemOutputs('gtceu:sulfur_dust')
        .outputFluids(Fluid.of('gtceu:hydrotreated_dwarven_crude', 2000))
        .EUt(GTValues.VA[GTValues.MV])
        .duration(8 * 20)

    e.recipes.gtceu.chemical_reactor('kubejs:chemical_reactor/dwarven_oil')
        .inputFluids(Fluid.of('gtceu:hydrotreated_dwarven_crude', 1000), Fluid.of('tconstruct:liquid_soul', 250), Fluid.of('gtceu:steam', 2000))
        .itemOutputs('gtceu:ash_dust')
        .outputFluids(Fluid.of('embers:dwarven_oil', 1000))
        .EUt(GTValues.VA[GTValues.MV])
        .duration(6 * 20)
})
