// 阳极铜、铜阳极泥提硒碲及贵金属回收产线
ServerEvents.recipes(e => {
    const $JsonParser = Java.loadClass('com.google.gson.JsonParser')
    const $RecipeCondition = Java.loadClass('com.gregtechceu.gtceu.api.recipe.RecipeCondition')
    const plantCasing = level => $RecipeCondition.deserialize(
        $JsonParser.parseString(JSON.stringify({ type: 'plant_casing_condition', plantCasing: level })).getAsJsonObject()
    )

    // 第 0 步：阳极铜火法冶炼（电高炉，HV，1200K，电路 5）
    // 黄铜矿主力线
    e.recipes.gtceu.electric_blast_furnace('kubejs:anode_copper_from_chalcopyrite')
        .itemInputs('4x gtceu:chalcopyrite_dust', '2x gtceu:silicon_dioxide_dust')
        .inputFluids(Fluid.of('gtceu:oxygen', 6000))
        .itemOutputs('4x gtceu:anode_copper_ingot', '2x gtceu:iron_dust')
        .outputFluids(Fluid.of('gtceu:sulfur_dioxide', 4000))
        .circuit(5)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(10 * 20)
        .blastFurnaceTemp(1200)

    // 斑铜矿高产线
    e.recipes.gtceu.electric_blast_furnace('kubejs:anode_copper_from_bornite')
        .itemInputs('4x gtceu:bornite_dust', '2x gtceu:silicon_dioxide_dust')
        .inputFluids(Fluid.of('gtceu:oxygen', 6000))
        .itemOutputs('5x gtceu:anode_copper_ingot', 'gtceu:iron_dust')
        .outputFluids(Fluid.of('gtceu:sulfur_dioxide', 4000))
        .circuit(5)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(10 * 20)
        .blastFurnaceTemp(1200)

    // 黝铜矿兼容线
    e.recipes.gtceu.electric_blast_furnace('kubejs:anode_copper_from_tetrahedrite')
        .itemInputs('4x gtceu:tetrahedrite_dust', '2x gtceu:silicon_dioxide_dust')
        .inputFluids(Fluid.of('gtceu:oxygen', 6000))
        .itemOutputs('4x gtceu:anode_copper_ingot')
        .chancedOutput('gtceu:antimony_dust', 5000, 0)
        .outputFluids(Fluid.of('gtceu:sulfur_dioxide', 4000))
        .circuit(5)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(10 * 20)
        .blastFurnaceTemp(1200)

    // 第 1 步：阳极铜电解精炼（化工厂，EV，电路 1）
    e.recipes.gtceu.chemical_plant('kubejs:anode_copper_electrorefining')
        .itemInputs('4x gtceu:anode_copper_ingot')
        .inputFluids(Fluid.of('gtceu:sulfuric_acid', 1000), Fluid.of('gtceu:distilled_water', 500))
        .itemOutputs('5x minecraft:copper_ingot', 'gtceu:copper_anode_slime_dust')
        .outputFluids(Fluid.of('gtceu:diluted_sulfuric_acid', 1500))
        .circuit(1)
        .addCondition(plantCasing(3))
        .EUt(GTValues.VA[GTValues.EV])
        .duration(10 * 20)

    // 第 2 步：硫酸化焙烧（拆分为酸化 + 氧化焙烧）
    // 2A 铜阳极泥酸化（普通化反或大化反，EV，电路 1）
    e.recipes.gtceu.chemical_reactor('kubejs:copper_anode_slime_sulfation')
        .itemInputs('4x gtceu:copper_anode_slime_dust')
        .inputFluids(Fluid.of('gtceu:sulfuric_acid', 4000))
        .itemOutputs('4x gtceu:sulfated_anode_slime_dust')
        .outputFluids(Fluid.of('gtceu:steam', 2000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(4 * 20)

    // 2B 硫酸化焙烧（电高炉，EV，1200K，电路 1）
    e.recipes.gtceu.electric_blast_furnace('kubejs:sulfated_anode_slime_roasting')
        .itemInputs('4x gtceu:sulfated_anode_slime_dust')
        .inputFluids(Fluid.of('gtceu:oxygen', 1000))
        .itemOutputs('2x gtceu:selenium_dioxide_dust', '2x gtceu:deselenized_anode_slime_dust')
        .outputFluids(Fluid.of('gtceu:sulfur_dioxide', 4000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(6 * 20)
        .blastFurnaceTemp(1200)

    // 第 3 步：二氧化硒水洗吸收（普通化反或大化反，HV，电路 1）
    e.recipes.gtceu.chemical_reactor('kubejs:selenium_dioxide_absorption')
        .itemInputs('gtceu:selenium_dioxide_dust')
        .inputFluids(Fluid.of('gtceu:distilled_water', 1000))
        .outputFluids(Fluid.of('gtceu:selenious_acid_solution', 1000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(5 * 20)

    // 补充：硒粉直接氧化制二氧化硒（普通化反或大化反，HV，电路 1）
    e.recipes.gtceu.chemical_reactor('kubejs:selenium_dioxide_from_selenium')
        .itemInputs('gtceu:selenium_dust')
        .inputFluids(Fluid.of('gtceu:oxygen', 2000))
        .itemOutputs('gtceu:selenium_dioxide_dust')
        .circuit(1)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(5 * 20)

    // 第 4 步：二氧化硫还原析硒（普通化反或大化反，EV，电路 1）
    e.recipes.gtceu.chemical_reactor('kubejs:selenious_acid_reduction')
        .inputFluids(
            Fluid.of('gtceu:selenious_acid_solution', 1000),
            Fluid.of('gtceu:sulfur_dioxide', 2000),
            Fluid.of('gtceu:distilled_water', 1000)
        )
        .itemOutputs('gtceu:selenium_dust')
        .outputFluids(Fluid.of('gtceu:sulfuric_acid', 2000))
        .circuit(1)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(8 * 20)

    // 第 5 步：脱硒阳极泥提碲（化工厂，EV）
    // 5A 碱浸提碲（化工厂，电路 1）
    e.recipes.gtceu.chemical_plant('kubejs:deselenized_slime_alkali_leach')
        .itemInputs('2x gtceu:deselenized_anode_slime_dust', '2x gtceu:sodium_hydroxide_dust')
        .inputFluids(Fluid.of('gtceu:distilled_water', 1000))
        .itemOutputs('gtceu:precious_metal_slime_dust')
        .outputFluids(Fluid.of('gtceu:sodium_tellurite_solution', 1000))
        .circuit(1)
        .addCondition(plantCasing(3))
        .EUt(GTValues.VA[GTValues.EV])
        .duration(8 * 20)

    // 5B 碱性电积析碲（化工厂，电路 1）
    e.recipes.gtceu.chemical_plant('kubejs:sodium_tellurite_electrowinning')
        .inputFluids(Fluid.of('gtceu:sodium_tellurite_solution', 1000), Fluid.of('gtceu:distilled_water', 1000))
        .itemOutputs('gtceu:tellurium_dust', '2x gtceu:sodium_hydroxide_dust')
        .outputFluids(Fluid.of('gtceu:oxygen', 1000))
        .circuit(1)
        .addCondition(plantCasing(3))
        .EUt(GTValues.VA[GTValues.EV])
        .duration(10 * 20)

    // 第 6 步：贵金属精泥回收银、金（离心机，EV，无电路）
    e.recipes.gtceu.centrifuge('kubejs:precious_metal_slime_centrifuge')
        .itemInputs('2x gtceu:precious_metal_slime_dust')
        .itemOutputs('2x gtceu:silver_dust', 'gtceu:copper_dust')
        .chancedOutput('gtceu:gold_dust', 5000, 0)
        .chancedOutput('gtceu:lead_dust', 2500, 0)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(8 * 20)
})
