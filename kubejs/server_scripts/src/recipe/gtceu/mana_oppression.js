//魔力压迫
ServerEvents.recipes(e => {
    e.recipes.superflatcore.mana_oppression().itemInputs('4x gtceu:manasteel_dust', '2x gtceu:treated_wood_dust', '3x botania:mana_powder', '2x gtceu:livingrock_dust').itemOutputs('11x gtceu:pig_iron_dust').duration(4 * 20).addData('superflatcore:mana', 3750)
    e.recipes.superflatcore.mana_oppression().itemInputs('4x occultism:gold_dust', '3x gtceu:silver_dust', '3x embers:ember_grit', '2x gtceu:pig_iron_dust').itemOutputs('12x gtceu:magical_gold_dust').duration(7 * 20).addData('superflatcore:mana', 8888)
    e.recipes.superflatcore.mana_oppression().itemInputs('minecraft:stone').itemOutputs('ars_nouveau:sourcestone').duration(2 * 20).addData('superflatcore:mana', 328)
})
