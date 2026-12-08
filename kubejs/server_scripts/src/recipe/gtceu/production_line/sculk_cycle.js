//幽匿循环
ServerEvents.recipes(e=>{
    e.recipes.gtceu.chemical_bath().itemInputs('64x gtceu:sculk_dust').inputFluids(Fluid.of('gtceu:grade_3_purified_water', 4000)).outputFluids(Fluid.of('ifeu:liquid_sculk_matter', 5000)).EUt(GTValues.VA[GTValues.LuV]).duration(4*20).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.chemical_reactor().itemInputs('4x gtceu:carbon_fiber_mesh').inputFluids(Fluid.of('ifeu:liquid_sculk_matter', 4000)).itemOutputs('16x minecraft:sculk_vein').EUt(GTValues.VA[GTValues.IV]).duration(15*20).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.fusion_reactor().inputFluids(Fluid.of('ifeu:liquid_sculk_matter', 144), Fluid.of('gtceu:pink_glimmer', 100)).outputFluids(Fluid.of('industrialforegoing:ether_gas', 100)).EUt(GTValues.VA[GTValues.LuV] * 0.6).duration(2 * 20).fusionStartEU(40000000)
    e.recipes.gtceu.extractor().itemInputs('minecraft:sculk').outputFluids(Fluid.of('beyonddimensions:xp_fluid', 1000)).EUt(GTValues.VA[GTValues.EV]).duration(8*20).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.cultivation_chamber().itemInputs('64x minecraft:dirt', '16x gtceu:fertilizer', '8x minecraft:sculk_vein').inputFluids(Fluid.of('gtceu:distilled_water', 64000), Fluid.of('beyonddimensions:xp_fluid', 10000), Fluid.of('gtceu:echo_shard', 15), Fluid.of('industrialforegoing:ether_gas', 8)).itemOutputs('64x minecraft:sculk', '24x gtceu:echo_shard_dust').outputFluids(Fluid.of('ifeu:liquid_sculk_matter', 32000)).EUt(GTValues.VA[GTValues.IV]).duration(12*20)
})
