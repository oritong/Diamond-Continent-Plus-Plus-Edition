//魔力池
let magic_wire = [
    'infused_alloy',
    'reinforced_alloy',
    'atomic_alloy'
]

ServerEvents.recipes(e => {
    magic_wire.forEach(a => {
        e.recipes.botania.mana_infusion(`gtceu:magic_${a}_single_wire`, `gtceu:${a}_single_wire`, 320, 'botania:alchemy_catalyst')
        e.recipes.botania.mana_infusion(`gtceu:magic_${a}_double_wire`, `gtceu:${a}_double_wire`, 320*2, 'botania:alchemy_catalyst')
        e.recipes.botania.mana_infusion(`gtceu:magic_${a}_quadruple_wire`, `gtceu:${a}_quadruple_wire`, 320*4, 'botania:alchemy_catalyst')
        e.recipes.botania.mana_infusion(`gtceu:magic_${a}_octal_wire`, `gtceu:${a}_octal_wire`, 320*8, 'botania:alchemy_catalyst')
        e.recipes.botania.mana_infusion(`gtceu:magic_${a}_hex_wire`, `gtceu:${a}_hex_wire`, 320*16, 'botania:alchemy_catalyst')
    })
    e.recipes.botania.mana_infusion('botania:mana_powder', 'mekanism:dust_diamond', 1500)
    e.recipes.botania.mana_infusion('mekanism:ingot_refined_glowstone', 'minecraft:glowstone', 15000)
    e.recipes.botania.mana_infusion('botania:manasteel_ingot', 'mekanism:ingot_steel', 2200)
    e.recipes.botania.mana_infusion('botania:manasteel_block', 'gtceu:steel_block', 19800)
    e.recipes.botania.mana_infusion('botania:mana_diamond', 'minecraft:diamond', 3250)
    e.recipes.botania.mana_infusion('botania:mana_diamond_block', 'minecraft:diamond_block', 29250)
    e.recipes.botania.mana_infusion('botania:mana_pearl', 'minecraft:ender_pearl', 4200)
    e.recipes.botania.mana_infusion('9x botania:mana_pearl', 'gtceu:ender_pearl_block', 32508)
    e.recipes.botania.mana_infusion('replication:raw_replica', 'minecraft:glowstone_dust', 5000, 'botania:alchemy_catalyst')
    e.recipes.botania.mana_infusion('minecraft:stone', 'minecraft:granite', 1000)
    e.recipes.botania.mana_infusion('minecraft:granite', 'minecraft:diorite', 1000)
    e.recipes.botania.mana_infusion('minecraft:diorite', 'minecraft:andesite', 1000)
    e.recipes.botania.mana_infusion('minecraft:andesite', 'minecraft:stone', 1000)
    e.recipes.botania.mana_infusion('botania:mana_glass', '#forge:glass/colorless', 3250)
    e.recipes.botania.mana_infusion('botania:livingwood_twig', Item.of('tconstruct:tough_handle', '{Material:"tconstruct:treated_wood"}').strongNBT(), 666, 'botania:alchemy_catalyst')
    e.recipes.botania.mana_infusion('occultism:spirit_attuned_gem', 'botania:mana_diamond_block', 28000, 'botania:alchemy_catalyst')
    e.recipes.botania.mana_infusion('occultism:datura', 'kubejs:sn1ckers', 66666, 'occultism:otherstone')
    e.recipes.botania.mana_infusion('botania:manasteel_shears', 'minecraft:shears', 21112)
    e.recipes.botania.mana_infusion('botania:mana_string', 'ars_nouveau:magebloom_block', 4500)
    e.recipes.botania.mana_infusion('botania:manaweave_cloth', 'tconstruct:silky_cloth', 16000, 'botania:alchemy_catalyst')
})
