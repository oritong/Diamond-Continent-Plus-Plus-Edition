let recipe_infused_extracter = [
    ['gtceu:enriched_redstone', 'mekanism:enriched_redstone'],
    ['gtceu:enriched_diamond', 'mekanism:enriched_diamond'],
    ['gtceu:enriched_obsidian', 'mekanism:enriched_refined_obsidian'],
    ['gtceu:enriched_lead', 'mekanism_extras:enriched_lead'],
    ['gtceu:enriched_glowstone', 'kubejs:enriched_glowstone']
]

let recipe_infused_extracter_raw = [
    ['enriched_redstone', 'minecraft:redstone'],
    ['enriched_diamond', 'mekanism:dust_diamond'],
    ['enriched_obsidian', 'mekanism:dust_refined_obsidian'],
    ['enriched_lead', 'gtceu:lead_dust'],
    ['enriched_glowstone', 'minecraft:glowstone_dust'],
    ['enriched_silver_infusion', 'gtceu:silver_dust']
]

ServerEvents.recipes(e => {
    recipe_infused_extracter.forEach(([o, i]) => {
        e.recipes.gtceu.infused_extracter().itemInputs(i).outputFluids(Fluid.of(o, 80)).EUt(8).duration(20 * 12)
    })
    recipe_infused_extracter_raw.forEach(([fluid, input]) => {
        e.recipes.gtceu.infused_extracter(`kubejs:raw_extract/${fluid}`)
            .itemInputs(input)
            .outputFluids(Fluid.of(`gtceu:${fluid}`, 10))
            .EUt(8)
            .duration(20 * 12)
    })
})
