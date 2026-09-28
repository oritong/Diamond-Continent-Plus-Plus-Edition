//魔力压迫
ServerEvents.recipes(e => {
    e.recipes.superflatcore.mana_oppression().itemInputs('4x gtceu:manasteel_dust', '2x gtceu:treated_wood_dust', '3x botania:mana_powder', '2x gtceu:livingrock_dust').itemOutputs('11x gtceu:pig_iron_dust').duration(3.75 * 20).addData('superflatcore:mana', 3750)
})
