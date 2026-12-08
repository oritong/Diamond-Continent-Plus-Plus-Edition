let recipe_infused_extracter = [
    ['gtceu:enriched_redstone', 'mekanism:enriched_redstone'],
    ['gtceu:enriched_diamond', 'mekanism:enriched_diamond'],
    ['gtceu:enriched_obsidian', 'mekanism:enriched_refined_obsidian'],
    ['gtceu:enriched_lead', 'mekanism_extras:enriched_lead'],
    ['gtceu:enriched_glowstone', 'kubejs:enriched_glowstone']
]

ServerEvents.recipes(e => {
    recipe_infused_extracter.forEach(([o, i]) => {
        e.recipes.gtceu.infused_extracter().itemInputs(i).outputFluids(Fluid.of(o, 80)).EUt(8).duration(20 * 12)
    })
})
