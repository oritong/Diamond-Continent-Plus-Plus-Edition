let recipe_enrichment_chamber = [
    ['mekanism:enriched_redstone', 'minecraft:redstone'],
    ['mekanism:enriched_diamond', 'mekanism:dust_diamond'],
    ['mekanism:enriched_refined_obsidian', 'mekanism:dust_refined_obsidian'],
    ['mekanism_extras:enriched_lead', 'gtceu:lead_dust'],
    ['kubejs:enriched_glowstone', 'minecraft:glowstone_dust']
]

ServerEvents.recipes(e => {
    recipe_enrichment_chamber.forEach(([o, i]) => {
        e.recipes.gtceu.enrichment_chamber().itemInputs(i).itemOutputs(o).inputFluids(Fluid.of('oritong:glimmer', 150)).EUt(8).duration(20 * 12)
    })
})