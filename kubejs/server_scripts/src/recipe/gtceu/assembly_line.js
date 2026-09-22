//装配线
ServerEvents.recipes(e=>{
    e.recipes.gtceu.assembly_line().itemInputs('gtceu:iv_machine_hull', '4x gtceu:configurable_maintenance_hatch', '2x gtceu:iv_field_generator', '4x gtceu:auto_maintenance_hatch', '4x gtceu:rad_away_pill', '2x gtceu:iv_field_generator', '4x gtceu:paracetamol_pill').inputFluids(Fluid.of('gtceu:soldering_alloy', 2880), Fluid.of('gtceu:ethyl_cyanoacrylate', 1440), Fluid.of('gtceu:soldering_alloy', 72)).itemOutputs('superflatcore:configurable_auto_maintenance_hatch').EUt(GTValues.VA[GTValues.IV] * 0.8).duration(35 * 20)["scannerResearch(java.util.function.UnaryOperator)"](b => b
      .researchId('oritong:superflatcoreconfigurable_auto_maintenance_hatch')
      .researchStack(Item.of('gtceu:auto_maintenance_hatch'))
      .dataStack(Item.of('gtceu:data_stick'))
      .duration(60*20)
      .EUt(GTValues.VA[GTValues.IV])
    )
    e.recipes.gtceu.assembly_line().itemInputs('4x kubejs:machine_core_5', '32x gtceu:watertight_steel_frame', '8x gtceu:large_distillery', '4x gtceu:large_chemical_plant', '4x gtceu:large_chemical_plant', '32x gtceu:double_stainless_steel_plate', '32x gtceu:double_stainless_steel_plate', '4x gtceu:stainless_steel_gear', '12x gtceu:polytetrafluoroethylene_nonuple_fluid_pipe', '4x gtceu:luv_electric_pump', '4x gtceu:luv_emitter', '2x gtnn:luv_wrap_circuit', '4x gtnn:iv_wrap_circuit').inputFluids(Fluid.of('gtceu:soldering_alloy', 2880), Fluid.of('gtceu:ethyl_cyanoacrylate', 1440)).itemOutputs('gtceu:petrochemical_factory').EUt(GTValues.VA[GTValues.LuV] * 0.8).duration(35 * 20)["scannerResearch(java.util.function.UnaryOperator)"](b => b
      .researchId('oritong:petrochemical_factory')
      .researchStack(Item.of('gtceu:distillation_tower'))
      .dataStack(Item.of('gtceu:data_stick'))
      .duration(120*20)
      .EUt(GTValues.VA[GTValues.IV])
    )
    e.recipes.gtceu.assembly_line().itemInputs('4x kubejs:machine_core_5', '32x gtceu:polybenzimidazole_foil', '32x gtceu:watertight_steel_plate', '16x gtceu:long_cupronickel_rod', '16x gtceu:ptfe_pipe_casing', '16x gtceu:ptfe_pipe_casing', '12x gtceu:polybenzimidazole_huge_fluid_pipe', '9x gtceu:double_watertight_steel_plate', '8x gtceu:iv_electric_motor', '8x gtceu:iv_electric_pump', '4x gtceu:iv_robot_arm', '6x gtceu:iv_emitter', '6x gtceu:iv_sensor', '4x #gtceu:circuits/zpm', '8x #gtceu:circuits/luv').inputFluids(Fluid.of('gtceu:soldering_alloy', 2880),Fluid.of('gtceu:polytetrafluoroethylene', 2880), Fluid.of('gtceu:ethyl_cyanoacrylate', 1440)).itemOutputs('gtceu:large_chemical_plant').EUt(GTValues.VA[GTValues.LuV] * 0.8).duration(35 * 20)["scannerResearch(java.util.function.UnaryOperator)"](b => b
      .researchId('oritong:large_chemical_plant')
      .researchStack(Item.of('gtceu:large_chemical_reactor'))
      .dataStack(Item.of('gtceu:data_stick'))
      .duration(80*20)
      .EUt(GTValues.VA[GTValues.IV])
    )
})