//装罐机
ServerEvents.recipes(e => {
    e.recipes.gtceu.canner().itemInputs('oritong:super_glue_package').inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 4000)).itemOutputs('create:super_glue').EUt(4).duration(4 * 20)
    e.recipes.gtceu.canner().itemInputs('kubejs:empty_pellet').inputFluids(Fluid.of('gtceu:polonium', 288)).itemOutputs('mekanism:pellet_polonium').EUt(GTValues.VA[GTValues.IV]).duration(12 * 20)
    e.recipes.gtceu.canner().itemInputs('kubejs:empty_pellet').inputFluids(Fluid.of('gtceu:plutonium', 288)).itemOutputs('mekanism:pellet_plutonium').EUt(GTValues.VA[GTValues.IV]).duration(12 * 20)
})
