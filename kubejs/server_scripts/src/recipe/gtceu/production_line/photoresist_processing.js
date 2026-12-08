// 银敏化锗硒杂化光刻胶产线
ServerEvents.recipes(e => {
    const $JsonParser = Java.loadClass('com.google.gson.JsonParser')
    const $RecipeCondition = Java.loadClass('com.gregtechceu.gtceu.api.recipe.RecipeCondition')
    const plantCasing = level => $RecipeCondition.deserialize(
        $JsonParser.parseString(JSON.stringify({ type: 'plant_casing_condition', plantCasing: level })).getAsJsonObject()
    )

    // ==================== 支线 A：胺溶剂与锗硒杂化溶胶（第 1 ~ 8 步） ====================

    // 第 1 步：乙烯氯醇化（化学反应釜，HV，耗时 5 秒，编程电路 2）
    e.recipes.gtceu.chemical_reactor('kubejs:photoresist/chloroethanol')
        .inputFluids(Fluid.of('gtceu:ethylene', 1000), Fluid.of('gtceu:hypochlorous_acid', 1000))
        .outputFluids(Fluid.of('gtceu:chloroethanol', 1000))
        .circuit(2)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(5 * 20)

    // 第 2 步：碱法环氧化（化学反应釜，HV，耗时 6 秒，编程电路 1）
    e.recipes.gtceu.chemical_reactor('kubejs:photoresist/ethylene_oxide_from_chloroethanol')
        .itemInputs('3x gtceu:sodium_hydroxide_dust')
        .inputFluids(Fluid.of('gtceu:chloroethanol', 1000))
        .itemOutputs('2x mekanism:salt')
        .outputFluids(Fluid.of('gtceu:ethylene_oxide', 1000), Fluid.of('gtceu:distilled_water', 1000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(6 * 20)

    // 第 3 步：一步催化胺化制乙二胺（化工厂，EV，耗时 8 秒，编程电路 2）
    e.recipes.gtceu.chemical_plant('kubejs:photoresist/ethylenediamine')
        .notConsumable('gtceu:nickel_dust')
        .inputFluids(Fluid.of('gtceu:ethylene_oxide', 1000), Fluid.of('gtceu:ammonia', 2000))
        .outputFluids(Fluid.of('gtceu:ethylenediamine', 1000), Fluid.of('gtceu:distilled_water', 1000))
        .circuit(2)
        .addCondition(plantCasing(3))
        .EUt(GTValues.VA[GTValues.EV])
        .duration(8 * 20)

    // 第 4 步：烧制非晶二硒化锗（电高炉，EV，炉温 1800K，耗时 10 秒，编程电路 1）
    e.recipes.gtceu.electric_blast_furnace('kubejs:photoresist/germanium_diselenide')
        .itemInputs('gtceu:germanium_dust', '2x gtceu:selenium_dust')
        .itemOutputs('3x gtceu:germanium_diselenide_dust')
        .circuit(1)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(10 * 20)
        .blastFurnaceTemp(1800)

    // 第 5 步：硫系玻璃高温煮解（煮解池，IV，耗时 12 秒）
    e.recipes.gtceu.digester('kubejs:photoresist/silver_selenium_germanium_amine_sol')
        .itemInputs('4x gtceu:silver_sensitized_germanium_diselenide_dust')
        .inputFluids(Fluid.of('gtceu:ethylenediamine', 2000), Fluid.of('gtceu:hydrogen_sulfide', 1000))
        .outputFluids(Fluid.of('gtceu:silver_selenium_germanium_amine_sol', 2000))
        .EUt(GTValues.VA[GTValues.IV])
        .duration(12 * 20)

    // 第 6 步：四氯化锗醇解（化学反应釜，EV，耗时 8 秒，编程电路 1）
    e.recipes.gtceu.chemical_reactor('kubejs:photoresist/tetraethoxygermanium')
        .inputFluids(Fluid.of('gtceu:germanium_tetrachloride', 1000), Fluid.of('gtceu:ethanol', 4000))
        .outputFluids(Fluid.of('gtceu:tetraethoxygermanium', 1000), Fluid.of('gtceu:hydrochloric_acid', 4000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(8 * 20)

    // 第 7 步：热控水解缩聚（化工厂，IV，耗时 12 秒，需洁净室；下调 IV 净化水用量）
    e.recipes.gtceu.chemical_plant('kubejs:photoresist/hot_germanium_selenium_hybrid_sol')
        .inputFluids(
            Fluid.of('gtceu:silver_selenium_germanium_amine_sol', 2000),
            Fluid.of('gtceu:tetraethoxygermanium', 1000),
            Fluid.of('gtceu:grade_2_purified_water', 250)
        )
        .outputFluids(
            Fluid.of('gtceu:hot_germanium_selenium_hybrid_sol', 2000),
            Fluid.of('gtceu:ethanol', 2000)
        )
        .addCondition(plantCasing(4))
        .EUt(GTValues.VA[GTValues.IV])
        .duration(12 * 20)
        .cleanroom(CleanroomType.CLEANROOM)

    // 第 8 步：溶胶急冷定型（热交换，仅流体，耗时 6 秒）
    e.recipes.superflatcore.heat_exchanger('kubejs:photoresist/germanium_selenium_hybrid_sol_resin')
        .inputFluids(
            Fluid.of('gtceu:hot_germanium_selenium_hybrid_sol', 2000),
            Fluid.of('gtceu:distilled_water', 2000)
        )
        .outputFluids(
            Fluid.of('gtceu:germanium_selenium_hybrid_sol_resin', 2000),
            Fluid.of('gtceu:steam', 2000)
        )
        .duration(6 * 20)

    // ==================== 支线 B：酰基锗光引发剂（第 9 ~ 15 步） ====================

    // 第 9 步：甲苯侧链深度氯化（化学反应釜，EV，耗时 8 秒，编程电路 3）
    e.recipes.gtceu.chemical_reactor('kubejs:photoresist/benzotrichloride')
        .inputFluids(Fluid.of('gtceu:toluene', 1000), Fluid.of('gtceu:chlorine', 6000))
        .outputFluids(Fluid.of('gtceu:benzotrichloride', 1000), Fluid.of('gtceu:hydrochloric_acid', 3000))
        .circuit(3)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(8 * 20)

    // 第 10 步：控水水解制苯甲酰氯（化学反应釜，HV，耗时 6 秒，编程电路 1）
    e.recipes.gtceu.chemical_reactor('kubejs:photoresist/benzoyl_chloride')
        .inputFluids(Fluid.of('gtceu:benzotrichloride', 1000), Fluid.of('gtceu:distilled_water', 1000))
        .outputFluids(Fluid.of('gtceu:benzoyl_chloride', 1000), Fluid.of('gtceu:hydrochloric_acid', 2000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(6 * 20)

    // 第 11 步：乙醇氯化制氯乙烷（化学反应釜，HV，耗时 6 秒，编程电路 2）
    e.recipes.gtceu.chemical_reactor('kubejs:photoresist/chloroethane')
        .inputFluids(Fluid.of('gtceu:ethanol', 1000), Fluid.of('gtceu:hydrochloric_acid', 1000))
        .outputFluids(Fluid.of('gtceu:chloroethane', 1000), Fluid.of('gtceu:distilled_water', 1000))
        .circuit(2)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(6 * 20)

    // 第 12 步：乙醇催化脱水制乙醚（脱水机，HV，耗时 8 秒，编程电路 1；脱水机仅单流体输出，省略水副产）
    e.recipes.gtceu.dehydrator('kubejs:photoresist/diethyl_ether')
        .inputFluids(Fluid.of('gtceu:ethanol', 2000))
        .outputFluids(Fluid.of('gtceu:diethyl_ether', 1000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(8 * 20)

    // 第 13 步：制备乙基格氏试剂（化工厂，EV，耗时 10 秒，需洁净室）
    e.recipes.gtceu.chemical_plant('kubejs:photoresist/ethylmagnesium_chloride')
        .itemInputs('gtceu:magnesium_dust')
        .inputFluids(Fluid.of('gtceu:chloroethane', 1000), Fluid.of('gtceu:diethyl_ether', 1000))
        .outputFluids(Fluid.of('gtceu:ethylmagnesium_chloride', 1000))
        .addCondition(plantCasing(3))
        .EUt(GTValues.VA[GTValues.EV])
        .duration(10 * 20)
        .cleanroom(CleanroomType.CLEANROOM)

    // 第 14 步：有机锗烷基化（化工厂，IV，耗时 12 秒，需洁净室）
    e.recipes.gtceu.chemical_plant('kubejs:photoresist/diethylgermanium_dichloride')
        .inputFluids(Fluid.of('gtceu:germanium_tetrachloride', 1000), Fluid.of('gtceu:ethylmagnesium_chloride', 2000))
        .itemOutputs('6x gtceu:magnesium_chloride_dust')
        .outputFluids(Fluid.of('gtceu:diethylgermanium_dichloride', 1000), Fluid.of('gtceu:diethyl_ether', 2000))
        .addCondition(plantCasing(4))
        .EUt(GTValues.VA[GTValues.IV])
        .duration(12 * 20)
        .cleanroom(CleanroomType.CLEANROOM)

    // 第 15 步：还原偶联合成酰基锗（化工厂，IV，耗时 15 秒，需洁净室）
    e.recipes.gtceu.chemical_plant('kubejs:photoresist/acylgermanium_photoinitiator')
        .itemInputs('4x gtceu:sodium_dust')
        .inputFluids(Fluid.of('gtceu:diethylgermanium_dichloride', 1000), Fluid.of('gtceu:benzoyl_chloride', 2000))
        .itemOutputs('2x gtceu:acylgermanium_photoinitiator_dust', '8x mekanism:salt')
        .addCondition(plantCasing(4))
        .EUt(GTValues.VA[GTValues.IV])
        .duration(15 * 20)
        .cleanroom(CleanroomType.CLEANROOM)

    // ==================== 支线 C：银光致灌注与亚硒酸结晶（第 16 ~ 20 步） ====================

    // 第 16 步：银粉富集（冶金富集器，HV，耗时 5 秒，消耗微光）
    e.recipes.gtceu.enrichment_chamber('kubejs:photoresist/enriched_silver')
        .itemInputs('gtceu:silver_dust')
        .inputFluids(Fluid.of('oritong:glimmer', 150))
        .itemOutputs('kubejs:enriched_silver')
        .EUt(GTValues.VA[GTValues.HV])
        .duration(5 * 20)

    // 第 17 步：富集银液化（富集提取器，HV，耗时 4 秒；按包内 80mB 标准比例缩放）
    e.recipes.gtceu.infused_extracter('kubejs:photoresist/enriched_silver_infusion')
        .itemInputs('kubejs:enriched_silver')
        .outputFluids(Fluid.of('gtceu:enriched_silver_infusion', 80))
        .EUt(GTValues.VA[GTValues.HV])
        .duration(4 * 20)

    // 第 18 步：硫系玻璃银光致灌注（富集灌注器，EV，耗时 10 秒）
    e.recipes.gtceu.enrichment_infuser('kubejs:photoresist/silver_sensitized_germanium_diselenide')
        .itemInputs('3x gtceu:germanium_diselenide_dust')
        .inputFluids(Fluid.of('gtceu:enriched_silver_infusion', 80))
        .itemOutputs('4x gtceu:silver_sensitized_germanium_diselenide_dust')
        .EUt(GTValues.VA[GTValues.EV])
        .duration(10 * 20)

    // 第 19 步：亚硒酸铵化（化学反应釜，HV，耗时 5 秒，编程电路 1）
    e.recipes.gtceu.chemical_reactor('kubejs:photoresist/ammonium_selenite_solution')
        .inputFluids(Fluid.of('gtceu:selenious_acid_solution', 1000), Fluid.of('gtceu:ammonia', 2000))
        .outputFluids(Fluid.of('gtceu:ammonium_selenite_solution', 1000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(5 * 20)

    // 第 20 步：亚硒酸铵脱水结晶（脱水机，EV，耗时 8 秒）
    e.recipes.gtceu.dehydrator('kubejs:photoresist/ammonium_selenite')
        .inputFluids(Fluid.of('gtceu:ammonium_selenite_solution', 1000))
        .itemOutputs('2x gtceu:ammonium_selenite_dust')
        .outputFluids(Fluid.of('gtceu:distilled_water', 1000))
        .EUt(GTValues.VA[GTValues.EV])
        .duration(8 * 20)

    // ==================== 支线 D：电子级 PGEEA 溶剂（第 21 ~ 25 步） ====================

    // 第 21 步：丙烯氯醇化（化学反应釜，HV，耗时 5 秒，编程电路 2）
    e.recipes.gtceu.chemical_reactor('kubejs:photoresist/chloropropanol')
        .inputFluids(Fluid.of('gtceu:propene', 1000), Fluid.of('gtceu:hypochlorous_acid', 1000))
        .outputFluids(Fluid.of('gtceu:chloropropanol', 1000))
        .circuit(2)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(5 * 20)

    // 第 22 步：碱法制环氧丙烷（化学反应釜，HV，耗时 6 秒，编程电路 1）
    e.recipes.gtceu.chemical_reactor('kubejs:photoresist/propylene_oxide')
        .itemInputs('3x gtceu:sodium_hydroxide_dust')
        .inputFluids(Fluid.of('gtceu:chloropropanol', 1000))
        .itemOutputs('2x mekanism:salt')
        .outputFluids(Fluid.of('gtceu:propylene_oxide', 1000), Fluid.of('gtceu:distilled_water', 1000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(6 * 20)

    // 第 23 步：乙醇开环制丙二醇单乙醚（化学反应釜，EV，耗时 8 秒，编程电路 1）
    e.recipes.gtceu.chemical_reactor('kubejs:photoresist/propylene_glycol_ethyl_ether')
        .inputFluids(Fluid.of('gtceu:propylene_oxide', 1000), Fluid.of('gtceu:ethanol', 1000))
        .outputFluids(Fluid.of('gtceu:propylene_glycol_ethyl_ether', 1000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(8 * 20)

    // 第 24 步：乙烯酮同步酯化（化工厂，EV，耗时 10 秒，编程电路 1）
    e.recipes.gtceu.chemical_plant('kubejs:photoresist/crude_pgeea')
        .inputFluids(
            Fluid.of('gtceu:propylene_glycol_ethyl_ether', 1000),
            Fluid.of('gtceu:ethenone', 1000),
            Fluid.of('gtceu:acetic_acid', 1000)
        )
        .outputFluids(Fluid.of('gtceu:crude_pgeea', 2000))
        .circuit(1)
        .addCondition(plantCasing(3))
        .EUt(GTValues.VA[GTValues.EV])
        .duration(10 * 20)

    // 第 25 步：溶剂塔式精馏（蒸馏塔，IV，耗时 10 秒，无电路）
    e.recipes.gtceu.distillation_tower('kubejs:photoresist/electronic_grade_pgeea')
        .inputFluids(Fluid.of('gtceu:crude_pgeea', 2000))
        .outputFluids(Fluid.of('gtceu:electronic_grade_pgeea', 1000), Fluid.of('gtceu:acetic_acid', 1000))
        .EUt(GTValues.VA[GTValues.IV])
        .duration(10 * 20)

    // ==================== 支线 E：硅烷偶联与镧系溶解（第 26 ~ 27 步） ====================

    // 第 26 步：硅粉直接醇解制偶联剂（化工厂，EV，耗时 10 秒，编程电路 2）
    e.recipes.gtceu.chemical_plant('kubejs:photoresist/tetraethoxysilane')
        .itemInputs('gtceu:silicon_dust')
        .notConsumable('gtceu:copper_dust')
        .inputFluids(Fluid.of('gtceu:ethanol', 4000))
        .outputFluids(Fluid.of('gtceu:tetraethoxysilane', 1000), Fluid.of('gtceu:hydrogen', 4000))
        .circuit(2)
        .addCondition(plantCasing(3))
        .EUt(GTValues.VA[GTValues.EV])
        .duration(10 * 20)

    // 第 27 步：镧系酸溶制缓冲液（溶解罐，EV，耗时 8 秒；钇粉 / 铈粉双线）
    e.recipes.gtceu.dissolving_tank('kubejs:photoresist/yttrium_acetate_buffer_from_yttrium')
        .itemInputs('gtceu:yttrium_dust')
        .inputFluids(Fluid.of('gtceu:acetic_acid', 3000))
        .outputFluids(Fluid.of('gtceu:yttrium_acetate_buffer', 1000), Fluid.of('gtceu:hydrogen', 3000))
        .EUt(GTValues.VA[GTValues.EV])
        .duration(8 * 20)

    e.recipes.gtceu.dissolving_tank('kubejs:photoresist/yttrium_acetate_buffer_from_cerium')
        .itemInputs('gtceu:cerium_dust')
        .inputFluids(Fluid.of('gtceu:acetic_acid', 3000))
        .outputFluids(Fluid.of('gtceu:yttrium_acetate_buffer', 1000), Fluid.of('gtceu:hydrogen', 3000))
        .EUt(GTValues.VA[GTValues.EV])
        .duration(8 * 20)

    // ==================== 终极合流与超净精制（第 28 ~ 30 步） ====================

    // 第 28 步：精密光敏母粒微囊封装（精密组装，IV，耗时 15 秒，需洁净室）
    e.recipes.gtceu.precision_assembly('kubejs:photoresist/precision_photosensitive_core')
        .itemInputs('2x gtceu:acylgermanium_photoinitiator_dust', '2x gtceu:ammonium_selenite_dust')
        .inputFluids(Fluid.of('gtceu:tetraethoxysilane', 1000), Fluid.of('gtceu:yttrium_acetate_buffer', 1000))
        .itemOutputs('2x kubejs:precision_photosensitive_core')
        .EUt(GTValues.VA[GTValues.IV])
        .duration(15 * 20)
        .cleanroom(CleanroomType.CLEANROOM)

    // 第 29 步：全相溶解混配熟成（溶解罐，IV，耗时 18 秒，需洁净室）
    e.recipes.gtceu.dissolving_tank('kubejs:photoresist/crude_germanium_selenium_hybrid_photoresist')
        .itemInputs('2x kubejs:precision_photosensitive_core')
        .inputFluids(
            Fluid.of('gtceu:germanium_selenium_hybrid_sol_resin', 2000),
            Fluid.of('gtceu:electronic_grade_pgeea', 4000)
        )
        .outputFluids(Fluid.of('gtceu:crude_germanium_selenium_hybrid_photoresist', 8000))
        .EUt(GTValues.VA[GTValues.IV])
        .duration(18 * 20)
        .cleanroom(CleanroomType.CLEANROOM)

    // 第 30 步：超净水洗脱盐精滤（化工厂，IV，耗时 15 秒，需洁净室；下调 IV 净化水用量）
    e.recipes.gtceu.chemical_plant('kubejs:photoresist/silver_sensitized_germanium_selenium_hybrid_photoresist')
        .inputFluids(
            Fluid.of('gtceu:crude_germanium_selenium_hybrid_photoresist', 8000),
            Fluid.of('gtceu:grade_2_purified_water', 500)
        )
        .outputFluids(
            Fluid.of('gtceu:silver_sensitized_germanium_selenium_hybrid_photoresist', 8000),
            Fluid.of('minecraft:water', 500)
        )
        .addCondition(plantCasing(4))
        .EUt(GTValues.VA[GTValues.IV])
        .duration(15 * 20)
        .cleanroom(CleanroomType.CLEANROOM)
})
