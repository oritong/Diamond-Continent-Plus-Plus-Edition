//热交换机
ServerEvents.recipes(e=>{
    e.recipes.superflatcore.heat_exchanger().inputFluids(Fluid.of('atomicembers:hot_red_salt', 2), Fluid.of('gtceu:grade_1_purified_water', 2)).outputFluids(Fluid.of('atomicembers:depleted_red_salt', 2), Fluid.of('gtceu:supercritical_steam', 400)).duration(10*20)
})