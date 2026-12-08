//下界合金线
ServerEvents.recipes(e=>{
    // 凛冰燃料前置
    e.recipes.gtceu.compressor().inputFluids(Fluid.of('gtceu:ammonia', 1000)).outputFluids(Fluid.of('gtceu:high_pressure_ammonia', 800)).EUt(GTValues.VA[GTValues.EV]).duration(8 * 20)
    e.recipes.gtceu.compressor().inputFluids(Fluid.of('gtceu:nitrogen', 1000)).outputFluids(Fluid.of('gtceu:high_pressure_nitrogen', 800)).EUt(GTValues.VA[GTValues.EV]).duration(8 * 20)
    e.recipes.gtceu.chemical_reactor().itemInputs('2x gtceu:aluminium_dust', '3x gtceu:sulfur_dust').inputFluids(Fluid.of('gtceu:oxygen', 9000)).itemOutputs('14x gtceu:aluminium_sulfite_dust').EUt(GTValues.VA[GTValues.HV]).duration(8 * 20)
    e.recipes.superflatcore.heat_exchanger().inputFluids(Fluid.of('gtceu:high_pressure_ammonia', 1000), Fluid.of('gtceu:ice', 4000)).outputFluids(Fluid.of('gtceu:liquid_ammonia', 1250), Fluid.of('minecraft:water', 4000)).duration(10 * 20)
    e.recipes.superflatcore.heat_exchanger().inputFluids(Fluid.of('gtceu:high_pressure_nitrogen', 1000), Fluid.of('gtceu:liquid_ammonia', 1000)).outputFluids(Fluid.of('gtceu:liquid_nitrogen', 1250), Fluid.of('gtceu:ammonia', 1000)).duration(10 * 20)
    e.recipes.gtceu.vacuum_freezer().inputFluids(Fluid.of('gtceu:nitrogen', 1000)).outputFluids(Fluid.of('gtceu:liquid_nitrogen', 1000)).EUt(GTValues.VA[GTValues.UHV]).duration(1.8 * 20)
    e.recipes.gtceu.chemical_bath().itemInputs('4x minecraft:blaze_powder').inputFluids(Fluid.of('gtceu:liquid_nitrogen', 200)).itemOutputs('4x kubejs:blizz_dust').EUt(GTValues.VA[GTValues.EV]).duration(8 * 20)
    e.recipes.gtceu.mixer().itemInputs('kubejs:blizz_dust', 'gtceu:aluminium_sulfite_dust', 'gtceu:saltpeter_dust', 'gtceu:lazurite_dust').inputFluids(Fluid.of('gtceu:liquid_ender_air', 1000)).itemOutputs('2x kubejs:cryotheum_dust').EUt(GTValues.VA[GTValues.IV]).duration(12 * 20).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.chemical_plant().itemInputs('16x kubejs:cryotheum_dust').inputFluids(Fluid.of('gtceu:cetane_boosted_diesel', 1000), Fluid.of('gtceu:explosive_hydrazine_fuel_mixture', 1000)).outputFluids(Fluid.of('gtceu:cryo_fuel', 2000)).EUt(GTValues.VA[GTValues.IV]).duration(16 * 20).addCondition(gtnnCondition({ type: 'plant_casing_condition', plantCasing: 6 }))
    e.recipes.gtceu.mixer().notConsumable('gtceu:luv_field_generator').itemInputs('16x gtceu:gelled_toluene', '8x minecraft:fire_charge').inputFluids(Fluid.of('gtceu:glyceryl_trinitrate', 1000), Fluid.of('gtceu:dense_hydrazine_mixed_fuel', 3000)).outputFluids(Fluid.of('gtceu:explosive_hydrazine_fuel_mixture', 4000)).EUt(GTValues.VA[GTValues.EV]).duration(24 * 20).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.mixer().itemInputs('gtceu:carbon_dust', 'minecraft:gunpowder', 'minecraft:blaze_powder').itemOutputs('2x minecraft:fire_charge').EUt(GTValues.VA[GTValues.LV]).duration(20)

    // 灵浆水晶
    e.recipes.gtceu.neutron_activator().inputFluids(Fluid.of('minecraft:lava', 750)).itemInputs('minecraft:amethyst_shard').itemOutputs('tconstruct:ichor_slime_crystal').duration(18 * 20).addCondition(gtnnCondition({ type: 'neutron_activator_condition', evRange: 8500720 }))
    e.recipes.gtceu.electric_blast_furnace().itemInputs('tconstruct:ichor_slime_ball').outputFluids(Fluid.of('tconstruct:ichor', 225)).EUt(GTValues.VA[GTValues.EV]).duration(4 * 20).blastFurnaceTemp(1500)
    e.recipes.gtceu.electric_blast_furnace().itemInputs('tconstruct:ichor_slime').outputFluids(Fluid.of('tconstruct:ichor', 2025)).EUt(GTValues.VA[GTValues.EV]).duration(25 * 20).blastFurnaceTemp(1500)
    e.recipes.gtceu.enrichment_infuser().itemInputs('minecraft:budding_amethyst').inputFluids(Fluid.of('tconstruct:ichor', 4000)).itemOutputs('tconstruct:budding_ichor_slime_crystal').EUt(GTValues.VA[GTValues.LuV]).duration(15 * 20).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.mixer().itemInputs('minecraft:amethyst_block').inputFluids(Fluid.of('gtceu:space_glimmer_mixture', 16000), Fluid.of('gtceu:pink_glimmer', 16000)).itemOutputs('minecraft:budding_amethyst').EUt(GTValues.VA[GTValues.LuV]).duration(32 * 20).cleanroom(CleanroomType.CLEANROOM)

    // 下界合金
    e.recipes.gtceu.macerator().itemInputs('minecraft:ancient_debris').itemOutputs('3x mekanism:dirty_netherite_scrap').EUt(GTValues.VA[GTValues.EV]).duration(8 * 20)
    e.recipes.gtceu.sifter().itemInputs('mekanism:dirty_netherite_scrap').chancedOutput('tconstruct:debris_nugget', 8000, 0).chancedOutput('tconstruct:debris_nugget', 5500, 0).chancedOutput('tconstruct:debris_nugget', 4500, 0).chancedOutput('tconstruct:debris_nugget', 3500, 0).chancedOutput('tconstruct:debris_nugget', 2500, 0).chancedOutput('tconstruct:debris_nugget', 1000, 0).EUt(GTValues.VA[GTValues.IV]).duration(4 * 20)
    e.recipes.gtceu.ore_washer().itemInputs('tconstruct:debris_nugget').inputFluids(Fluid.of('minecraft:lava', 1000)).itemOutputs('minecraft:netherite_scrap', '2x gtceu:ash_dust').EUt(GTValues.VA[GTValues.HV]).duration(18 * 20)
    e.recipes.gtceu.neutron_activator().itemInputs('minecraft:netherite_scrap', 'gtceu:beryllium_dust', 'tconstruct:ichor_slime_crystal', 'ae2:sky_dust').inputFluids(Fluid.of('gtceu:nether_air', 10000)).itemOutputs('gtceu:netherite_dust').duration(6 * 20).addCondition(gtnnCondition({ type: 'neutron_activator_condition', evRange: 10700970 }))
    e.recipes.gtceu.electric_blast_furnace().itemInputs('gtceu:netherite_dust', '4x gtceu:quicklime_dust').inputFluids(Fluid.of('gtceu:gold_chloride', 4000)).itemOutputs('gtceu:hot_netherite_ingot', '6x gtceu:calcium_chloride_dust').outputFluids(Fluid.of('gtceu:chlorine', 20000)).EUt(GTValues.VA[GTValues.IV]).duration(36 * 20).blastFurnaceTemp(7000)
    e.recipes.gtceu.vacuum_freezer().itemInputs('gtceu:hot_netherite_ingot').inputFluids(Fluid.of('gtceu:cryo_fuel', 250), Fluid.of('gtceu:enriched_obsidian', 320)).itemOutputs('minecraft:netherite_ingot').EUt(GTValues.VA[GTValues.EV]).duration(18 * 20)
})
/*
//凛冰燃料
1000氨=800高压氨 压缩机 EV 8s
1000气态氮=800高压氮 压缩机 EV 8s
1000高压氨+4000液态冰=1250液氨+4000水 热交换机 10s
1000高压氮+1000液氨=1250液氮+1000氨 热交换机 10s
1000气态氮=1000液氮 真空冷冻 UHV 1.8s
4烈焰粉+200液氮=4暴雪粉
暴雪粉+亚硫酸铝粉+硝石粉+青金石粉+1000液态末地空气=2极寒之凛冰粉 搅拌 超净 IV 12s
16极寒之凛冰粉+1000高十六烷值柴油+1000爆炸性肼燃料混合物=1000凛冰燃料 化工厂 IV 16s 钨钢外壳
LuV力场发生器（不消耗）+16胶凝甲苯+8火焰弹+1000硝酸甘油+3000浓缩肼混合燃料=4000爆炸性肼燃料混合物 搅拌 EV 24s 超净
碳粉+火药+烈焰粉=2火焰弹 搅拌 LV
//灵浆水晶
750熔岩+紫水晶=灵浆水晶 中子活化 最小720 最大850
灵浆球=200灵浆 电高 1500K EV 4s
4000灵浆+紫水晶母岩=灵浆水晶母岩 富集灌注 LuV 15s 超净
紫水晶块+16000太空微光混合液+16000粉红微光=紫水晶母岩 搅拌 LuV 超净
//下界合金
远古残骸=3污浊下界合金碎片 粉碎 EV 8s
污浊下界合金碎片=0.8+0.55+0.45+0.35+0.25+0.1残骸碎片 筛选 IV 4s
残骸碎片+1000熔岩=下界合金碎片+2x灰烬 洗矿 HV 18s
下界合金碎片+铍粉+灵浆水晶+陨石粉+10000下界空气=下界合金粉 中子活化 下限970 上限1070
下界合金粉+4生石灰粉+4000氯化金=热下界合金锭+6氯化钙粉+20000气态氯 电高2 IV 7000K 36s
热下界合金锭+1000凛冰燃料+320富集黑曜石=下界合金锭 真空冷冻 EV 18s
*/
