ServerEvents.recipes(e => {
    //核燃料
    e.recipes.gtceu.chemical_plant().itemInputs('18x gtceu:uranium_dust').inputFluids(Fluid.of('gtceu:plutonium', 432)).outputFluids(Fluid.of('gtceu:reactor_mox', 1000)).addCondition(gtnnCondition({ type: 'plant_casing_condition', plantCasing: 4 })).duration(6 * 20).EUt(GTValues.VA[GTValues.IV] * 0.94)
    e.recipes.gtceu.chemical_plant().itemInputs('16x gtceu:uranium_dust').inputFluids(Fluid.of('gtceu:uranium_235', 96)).outputFluids(Fluid.of('gtceu:reactor_uranium', 1000)).addCondition(gtnnCondition({ type: 'plant_casing_condition', plantCasing: 3 })).duration(6 * 20).EUt(GTValues.VA[GTValues.EV] * 0.94)
    e.recipes.gtceu.chemical_plant().itemInputs('12x gtceu:thorium_dust').outputFluids(Fluid.of('gtceu:reactor_thorium', 1000)).addCondition(gtnnCondition({ type: 'plant_casing_condition', plantCasing: 2 })).duration(6 * 20).EUt(GTValues.VA[GTValues.HV] * 0.94)
    e.recipes.gtceu.chemical_plant().itemInputs('4x gtceu:naquadah_dust').inputFluids(Fluid.of('gtceu:thorium', 144)).outputFluids(Fluid.of('gtceu:reactor_naquadah', 1000)).addCondition(gtnnCondition({ type: 'plant_casing_condition', plantCasing: 5 })).duration(6 * 20).EUt(GTValues.VA[GTValues.LuV] * 0.94)
    //反应
    e.recipes.atomicembers.reactor_heating(Fluid.of('gtceu:hot_reactor_mox', 1000), Fluid.of('gtceu:reactor_mox', 1000)).priority(50)
    e.recipes.atomicembers.reactor_heating(Fluid.of('gtceu:hot_reactor_uranium', 1000), Fluid.of('gtceu:reactor_uranium', 1000)).priority(50)
    e.recipes.atomicembers.reactor_heating(Fluid.of('gtceu:hot_reactor_thorium', 1000), Fluid.of('gtceu:reactor_thorium', 1000)).priority(50)
    e.recipes.atomicembers.reactor_heating(Fluid.of('gtceu:hot_reactor_naquadah', 1000), Fluid.of('gtceu:reactor_naquadah', 1000)).priority(50)
    //热交换
    e.recipes.superflatcore.heat_exchanger().inputFluids(Fluid.of('gtceu:hot_reactor_mox', 7), Fluid.of('gtceu:grade_1_purified_water', 10)).outputFluids(Fluid.of('gtceu:repleted_reactor_mox', 7), Fluid.of('gtceu:supercritical_steam', 225000)).duration(10*20)
    e.recipes.superflatcore.heat_exchanger().inputFluids(Fluid.of('gtceu:hot_reactor_uranium', 4), Fluid.of('gtceu:grade_1_purified_water', 10)).outputFluids(Fluid.of('gtceu:repleted_reactor_uranium', 4), Fluid.of('gtceu:supercritical_steam', 225000)).duration(10*20)
    e.recipes.superflatcore.heat_exchanger().inputFluids(Fluid.of('gtceu:hot_reactor_thorium', 5), Fluid.of('gtceu:grade_1_purified_water', 10)).outputFluids(Fluid.of('gtceu:repleted_reactor_thorium', 5), Fluid.of('gtceu:supercritical_steam', 225000)).duration(10*20)
    e.recipes.superflatcore.heat_exchanger().inputFluids(Fluid.of('gtceu:hot_reactor_naquadah', 1), Fluid.of('gtceu:grade_1_purified_water', 10)).outputFluids(Fluid.of('gtceu:repleted_reactor_naquadah', 1), Fluid.of('gtceu:supercritical_steam', 225000)).duration(10*20)
    //回收核废料
    e.recipes.gtceu.centrifuge().inputFluids(Fluid.of('gtceu:repleted_reactor_mox', 1000)).chancedFluidOutput(Fluid.of('gtceu:nuclaer_waste', 8000), 2000, 1000).chancedFluidOutput(Fluid.of('gtceu:nuclaer_waste', 2000), 1600, 500).duration(2 * 20).EUt(GTValues.VA[GTValues.HV] * 0.94)
    e.recipes.gtceu.centrifuge().inputFluids(Fluid.of('gtceu:repleted_reactor_uranium', 1000)).chancedOutput('6x gtceu:plutonium_dust', 2500, 10).chancedFluidOutput(Fluid.of('gtceu:nuclaer_waste', 2000), 1600, 500).duration(2 * 20).EUt(GTValues.VA[GTValues.HV] * 0.94)
    e.recipes.gtceu.centrifuge().inputFluids(Fluid.of('gtceu:repleted_reactor_thorium', 1000)).chancedOutput('4x gtceu:uranium_dust', 4000, 500).chancedFluidOutput(Fluid.of('gtceu:nuclaer_waste', 2000), 1600, 500).duration(2 * 20).EUt(GTValues.VA[GTValues.HV] * 0.94)
    e.recipes.gtceu.centrifuge().inputFluids(Fluid.of('gtceu:repleted_reactor_naquadah', 1000)).chancedOutput('2x gtceu:plutonium_dust', 8000, 20).chancedFluidOutput(Fluid.of('gtceu:nuclaer_waste', 2000), 1600, 500).duration(2 * 20).EUt(GTValues.VA[GTValues.HV] * 0.94)

    e.recipes.gtceu.centrifuge().inputFluids(Fluid.of('gtceu:nuclaer_waste', 1000)).itemOutputs("gtceu:tiny_plutonium_dust", "gtceu:tiny_polonium_dust", "gtceu:tiny_uranium_dust", "gtceu:tiny_thorium_dust", "gtceu:tiny_protactinium_dust", "gtceu:tiny_neptunium_dust").duration(10 * 20).EUt(GTValues.VA[GTValues.EV])
})

AtomicEmbersEvents.materials(event => {
    // hot_red_salt 基准：1.0 / 1.0
    event.fluidMaterial('gtceu:reactor_mox', { radiationPerBucket: 0, reactivity: 0.70, specificHeatCapacity: 0.35 })
    event.fluidMaterial('gtceu:reactor_uranium', { radiationPerBucket: 0, reactivity: 0.90, specificHeatCapacity: 0.75 })
    event.fluidMaterial('gtceu:reactor_thorium', { radiationPerBucket: 0, reactivity: 0.90, specificHeatCapacity: 0.55 })
    event.fluidMaterial('gtceu:reactor_naquadah', { radiationPerBucket: 0, reactivity: 1.25, specificHeatCapacity: 1.35 })
})