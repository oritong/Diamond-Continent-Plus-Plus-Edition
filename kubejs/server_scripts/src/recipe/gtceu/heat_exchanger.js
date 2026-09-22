//热交换机
ServerEvents.recipes(e=>{
    e.recipes.superflatcore.heat_exchanger().inputFluids(Fluid.of('atomicembers:hot_red_salt', 15), Fluid.of('gtceu:grade_1_purified_water', 1)).outputFluids(Fluid.of('atomicembers:depleted_red_salt', 15), Fluid.of('gtceu:steam', 1000)).duration(10*20)
})