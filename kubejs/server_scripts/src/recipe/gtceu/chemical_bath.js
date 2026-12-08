ServerEvents.recipes(e => {
    e.recipes.gtceu.chemical_bath().itemInputs('gtceu:diamond_plate').inputFluids(Fluid.of('minecraft:lava', 75)).itemOutputs('gtceu:caminite_brick_plate').duration(1.5 * 20).EUt(6)
    e.recipes.gtceu.chemical_bath().itemInputs('4x gtceu:crushed_diamond_ore').inputFluids(Fluid.of('oritong:glimmer', 400)).outputFluids(Fluid.of('gtceu:diamond_ore_leachate', 500)).chancedOutput('mekanism:sawdust', 8000, 0).chancedOutput('mekanism:sawdust', 6000, 0).chancedOutput('mekanism:sawdust', 4000, 0).chancedOutput('mekanism:sawdust', 2000, 0).EUt(32 * 1.5).duration(20 * 6)
    e.recipes.gtceu.chemical_bath().itemInputs('gtceu:aluminium_dust').inputFluids(Fluid.of('gtceu:pink_glimmer', 80)).itemOutputs('gtceu:rutile_dust').EUt(GTValues.VA[GTValues.HV]*0.8).duration(0.8*20)
    e.recipes.gtceu.chemical_bath().itemInputs('gtceu:borosilicate_glass_ingot').inputFluids(Fluid.of('industrialforegoing:pink_slime', 288)).itemOutputs('industrialforegoing:pink_slime_ingot').EUt(GTValues.VA[GTValues.MV]*0.6).duration(6*20).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.chemical_bath('kubejs:chemical_bath/soul_dust').itemInputs('gtceu:stone_dust').inputFluids(Fluid.of('tconstruct:liquid_soul', 250)).itemOutputs('kubejs:soul_dust').EUt(GTValues.VA[GTValues.LV]).duration(4 * 20)
})
