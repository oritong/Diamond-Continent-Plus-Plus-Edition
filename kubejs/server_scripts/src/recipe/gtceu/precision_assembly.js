//精密组装
ServerEvents.recipes(e => {
    e.recipes.gtceu.precision_assembly().itemInputs('2x gtceu:tungsten_carbide_frame', '2x gtceu:laminated_glass', '8x gtceu:beryllium_plate', '14x gtceu:tiny_ender_eye_dust').itemOutputs('6x ifeu:empty_nether_star').inputFluids(Fluid.of('gtceu:blaze', 576), Fluid.of('gtceu:uranium_235', 72)).EUt(GTValues.VA[GTValues.EV] * 0.55).duration(3.25 * 20)
    e.recipes.gtceu.precision_assembly().itemInputs('4x gtnn:plate_radiation_protection', '8x gtceu:nichrome_rod', '2x embers:lead_aspectus', 'gtceu:fusion_glass').itemOutputs('kubejs:empty_pellet').inputFluids(Fluid.of('gtceu:soldering_alloy', 1440), Fluid.of('gtceu:polybenzimidazole', 576)).EUt(GTValues.VA[GTValues.IV] * 0.75).duration(3.25 * 20)
})