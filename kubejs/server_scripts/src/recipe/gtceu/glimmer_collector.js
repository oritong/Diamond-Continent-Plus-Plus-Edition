ServerEvents.recipes(e=>{
    e.recipes.gtceu.glimmer_collector().circuit(1).posY(-63, -12).outputFluids(Fluid.of('oritong:glimmer', 30)).EUt(8).duration(30)
    e.recipes.gtceu.glimmer_collector().notConsumable('gtceu:lv_field_generator').outputFluids(Fluid.of('oritong:glimmer', 90)).EUt(8).duration(15)
    e.recipes.gtceu.glimmer_collector().notConsumable('gtceu:mv_field_generator').outputFluids(Fluid.of('oritong:glimmer', 360)).EUt(8).duration(20)
    e.recipes.gtceu.glimmer_collector().notConsumable('gtceu:hv_field_generator').outputFluids(Fluid.of('oritong:glimmer', 1140)).EUt(8).duration(25)
    e.recipes.gtceu.glimmer_collector().notConsumable('gtceu:ev_field_generator').outputFluids(Fluid.of('oritong:glimmer', 4560)).EUt(8).duration(30)
})