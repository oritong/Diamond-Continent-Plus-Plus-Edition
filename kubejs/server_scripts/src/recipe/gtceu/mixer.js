ServerEvents.recipes(e => {
    e.recipes.gtceu.mixer('oritong:ana_2nd_ender_dust').EUt(28).duration(8 * 20).itemInputs('6x gtceu:lazurite_dust', '4x gtceu:silver_dust', '2x mekanism:dust_diamond', 'gtceu:manasteel_dust').notConsumable('botania:ender_hand').itemOutputs('36x gtceu:ender_pearl_dust').circuit(5).inputFluids(Fluid.of('gtceu:nitrogen', 2000))
    e.recipes.gtceu.mixer().EUt(GTValues.VA[GTValues.MV]).duration(20*1).circuit(3).itemInputs('6x gtceu:stone_dust', '2x gtceu:wrought_iron_dust', 'embers:ember_grit').itemOutputs('10x gtceu:andesite_alloy_dust')
    e.recipes.gtceu.mixer().EUt(6).duration(20).itemInputs('minecraft:paper', 'mekanism:dust_diamond').itemOutputs('createaddition:diamond_grit_sandpaper')
    e.recipes.gtceu.mixer().EUt(96).duration(20*4).itemInputs('3x gtceu:sodium_hydroxide_dust').inputFluids(Fluid.of('minecraft:water', 1000)).outputFluids(Fluid.of('gtceu:sodium_hydroxide_solution', 1000))
    e.recipes.gtceu.mixer().inputFluids(Fluid.of('oritong:glimmer', 750), Fluid.of('industrialforegoing:pink_slime', 250)).outputFluids(Fluid.of('gtceu:pink_glimmer', 1000)).duration(6*20).EUt(GTValues.VA[GTValues.MV])
    e.recipes.gtceu.mixer().itemInputs('8x gtceu:copper_dust', 'gtceu:beryllium_dust').circuit(2).itemOutputs('9x gtceu:beryllium_copper_dust').duration(26*20).EUt(GTValues.VA[GTValues.HV])
    e.recipes.gtceu.mixer('gtceu:purple_alloy').itemInputs('6x minecraft:redstone', '2x ae2:fluix_dust', '2x gtceu:sodium_dust', 'gtceu:glass_dust').itemOutputs('11x gtceu:purple_alloy_dust').EUt(GTValues.VA[GTValues.MV]).duration(5 * 20)
    e.recipes.gtceu.mixer().notConsumable('64x gtceu:iv_field_generator').itemInputs('4x kubejs:machine_core_4', 'gtceu:hafnium_dust', '2x gtceu:gadolinium_dust', '2x gtceu:holmium_dust', '5x gtceu:yttrium_dust').inputFluids(Fluid.of('gtceu:lanthanum', 144), Fluid.of('gtceu:strontium', 144)).itemOutputs('1x entangled:block').duration(96*20).EUt(GTValues.VA[GTValues.IV]).cleanroom(CleanroomType.CLEANROOM)
    let gem_slurries = ['sapphire', 'green_sapphire', 'ruby']
    let gem_slurry_forms = [
        ['crushed', 'crushed_ores'],
        ['washed', 'purified_ores']
    ]
    gem_slurries.forEach(gem => {
        gem_slurry_forms.forEach(([form, tagPrefix]) => {
            e.recipes.gtceu.mixer(`kubejs:mixer/${gem}_slurry_from_${form}_${gem}`)
                .itemInputs(`2x #forge:${tagPrefix}/${gem}`)
                .inputFluids(Fluid.of('gtceu:aqua_regia', 3000))
                .outputFluids(Fluid.of(`gtceu:${gem}_slurry`, 3000))
                .EUt(GTValues.VA[GTValues.MV])
                .duration(280)
        })
    })
    e.recipes.gtceu.mixer('kubejs:mixer/rocket_fuel_from_dinitrogen_tetroxide')
        .inputFluids(Fluid.of('gtceu:dinitrogen_tetroxide', 1000), Fluid.of('gtceu:dimethylhydrazine', 1000))
        .outputFluids(Fluid.of('gtceu:udmh_rocket_fuel', 1000))
        .EUt(16)
        .duration(60)
})
