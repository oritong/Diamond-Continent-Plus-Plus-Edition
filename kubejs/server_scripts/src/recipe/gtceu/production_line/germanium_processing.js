// 灰烬提锗产线
ServerEvents.recipes(e => {
    // 第 1 步：高温烟化（电高炉，EV，2200K）
    // 常规默认版（碳粉）
    e.recipes.gtceu.electric_blast_furnace('kubejs:germanium_flue_dust_carbon')
        .itemInputs('12x gtceu:ash_dust', '4x gtceu:carbon_dust')
        .inputFluids(Fluid.of('gtceu:oxygen', 4000))
        .itemOutputs('2x gtceu:germanium_rich_flue_dust_dust', '6x gtceu:silicon_dioxide_dust')
        .outputFluids(Fluid.of('gtceu:carbon_monoxide', 4000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(10 * 20)
        .blastFurnaceTemp(2200)

    // 高配增产版（焦炭粉）
    e.recipes.gtceu.electric_blast_furnace('kubejs:germanium_flue_dust_coke')
        .itemInputs('12x gtceu:ash_dust', '2x gtceu:coke_dust')
        .inputFluids(Fluid.of('gtceu:oxygen', 4000))
        .itemOutputs('3x gtceu:germanium_rich_flue_dust_dust', '6x gtceu:silicon_dioxide_dust')
        .outputFluids(Fluid.of('gtceu:carbon_monoxide', 4000))
        .circuit(2)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(6 * 20)
        .blastFurnaceTemp(2200)

    // 第 2 步：氧化氯化浸出（EV）
    // 主线酸浸（大型化学反应釜）
    e.recipes.gtceu.large_chemical_reactor('kubejs:germanium_acid_leach')
        .itemInputs('4x gtceu:germanium_rich_flue_dust_dust')
        .inputFluids(Fluid.of('gtceu:hydrochloric_acid', 9000), Fluid.of('gtceu:chlorine', 1000))
        .itemOutputs('gtceu:germanium_leach_residue_dust')
        .outputFluids(Fluid.of('gtceu:crude_germanium_tetrachloride_acid', 6000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(10 * 20)

    // EV 末开荒应急直浸（普通化反或大化反）
    e.recipes.gtceu.chemical_reactor('kubejs:germanium_ash_direct_leach')
        .itemInputs('24x gtceu:ash_dust')
        .inputFluids(Fluid.of('gtceu:hydrochloric_acid', 10000), Fluid.of('gtceu:chlorine', 1000))
        .itemOutputs('24x gtceu:silicon_dioxide_dust', '2x gtceu:germanium_leach_residue_dust')
        .outputFluids(Fluid.of('gtceu:crude_germanium_tetrachloride_acid', 3000))
        .circuit(2)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(15 * 20)

    // 第 3 步：低温精馏提纯（蒸馏塔，EV，无电路）
    e.recipes.gtceu.distillation_tower('kubejs:germanium_tetrachloride_distillation')
        .inputFluids(Fluid.of('gtceu:crude_germanium_tetrachloride_acid', 3000))
        .outputFluids(
            Fluid.of('gtceu:germanium_tetrachloride', 1000),
            Fluid.of('gtceu:diluted_hydrochloric_acid', 1000),
            Fluid.of('gtceu:arsenic_gallium_waste_acid', 1000)
        )
        .EUt(GTValues.VA[GTValues.EV])
        .duration(8 * 20)

    // 第 4 步：水解析出（普通化反或大化反，HV）
    // 工业级水解
    e.recipes.gtceu.chemical_reactor('kubejs:germanium_dioxide_hydrolysis')
        .inputFluids(Fluid.of('gtceu:germanium_tetrachloride', 1000), Fluid.of('gtceu:distilled_water', 2000))
        .itemOutputs('gtceu:germanium_dioxide_dust')
        .outputFluids(Fluid.of('gtceu:hydrochloric_acid', 4000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(5 * 20)

    // 补充：锗粉直接氯化制四氯化锗（普通化反或大化反，HV，电路 1）
    e.recipes.gtceu.chemical_reactor('kubejs:germanium_tetrachloride_from_germanium')
        .itemInputs('gtceu:germanium_dust')
        .inputFluids(Fluid.of('gtceu:chlorine', 4000))
        .outputFluids(Fluid.of('gtceu:germanium_tetrachloride', 1000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(5 * 20)

    // 补充：二氧化锗盐酸氯化制四氯化锗（普通化反或大化反，HV，电路 1）
    e.recipes.gtceu.chemical_reactor('kubejs:germanium_tetrachloride_from_dioxide')
        .itemInputs('gtceu:germanium_dioxide_dust')
        .inputFluids(Fluid.of('gtceu:hydrochloric_acid', 4000))
        .outputFluids(Fluid.of('gtceu:germanium_tetrachloride', 1000), Fluid.of('gtceu:distilled_water', 2000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(5 * 20)

    // 第 5 步：氢气还原成锭（电高炉，EV，1500K）
    e.recipes.gtceu.electric_blast_furnace('kubejs:germanium_ingot_reduction')
        .itemInputs('gtceu:germanium_dioxide_dust')
        .inputFluids(Fluid.of('gtceu:hydrogen', 4000))
        .itemOutputs('gtceu:germanium_ingot')
        .outputFluids(Fluid.of('gtceu:steam', 2000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(10 * 20)
        .blastFurnaceTemp(1500)

    // 第 6 步：废酸和尾渣回收闭环
    // 废酸电解（电解机，EV）
    e.recipes.gtceu.electrolyzer('kubejs:arsenic_gallium_waste_acid_electrolysis')
        .inputFluids(Fluid.of('gtceu:arsenic_gallium_waste_acid', 2000))
        .chancedOutput('gtceu:gallium_dust', 5000, 0)
        .chancedOutput('gtceu:arsenic_dust', 7500, 0)
        .outputFluids(Fluid.of('gtceu:chlorine', 1000), Fluid.of('minecraft:water', 1000))
        .EUt(GTValues.VA[GTValues.EV])
        .duration(8 * 20)

    // 尾渣离心（离心机，HV）
    e.recipes.gtceu.centrifuge('kubejs:germanium_leach_residue_centrifuge')
        .itemInputs('4x gtceu:germanium_leach_residue_dust')
        .itemOutputs('2x gtceu:silicon_dioxide_dust')
        .chancedOutput('gtceu:iron_dust', 5000, 0)
        .chancedOutput('gtceu:gallium_dust', 2500, 0)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(6 * 20)
})
