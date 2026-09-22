ServerEvents.recipes(e => {
    e.recipes.gtceu.fluid_solidifier().itemInputs('gtceu:iron_round').inputFluids(Fluid.of('gtceu:polyethylene', 576)).itemOutputs('oritong:super_glue_package').EUt(30).duration(5 * 20)
    e.recipes.gtceu.fluid_solidifier().itemInputs('minecraft:barrel').inputFluids(Fluid.of('oritong:latex', 200)).itemOutputs('gtceu:wood_drum').EUt(6).duration(2 * 20)
    e.recipes.gtceu.fluid_solidifier().itemInputs('gtceu:andesite_alloy_dust').inputFluids(Fluid.of('oritong:latex', 50)).itemOutputs('create:andesite_alloy').EUt(8).duration(4 * 20)
    e.recipes.gtceu.fluid_solidifier().notConsumable('gtceu:block_casting_mold').inputFluids(Fluid.of('tconstruct:earth_slime', 2250)).itemOutputs('minecraft:slime_block').EUt(8).duration(16 * 20)
    e.recipes.gtceu.fluid_solidifier().notConsumable('gtceu:cylinder_casting_mold').inputFluids(Fluid.of('tconstruct:earth_slime', 250)).itemOutputs('minecraft:slime_ball').EUt(8).duration(4 * 20)
    e.recipes.gtceu.fluid_solidifier().notConsumable('gtceu:cylinder_casting_mold').inputFluids(Fluid.of('tconstruct:sky_slime', 250)).itemOutputs('tconstruct:sky_slime_ball').EUt(8).duration(4 * 20)
    e.recipes.gtceu.fluid_solidifier().notConsumable('gtceu:block_casting_mold').inputFluids(Fluid.of('tconstruct:sky_slime', 2250)).itemOutputs('tconstruct:sky_slime').EUt(8).duration(4 * 20)
})