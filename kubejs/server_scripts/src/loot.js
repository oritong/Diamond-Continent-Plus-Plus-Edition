LootJS.modifiers(e => {
    e.addBlockLootModifier('minecraft:infested_stone').addSequenceLoot(LootEntry.of('minecraft:cobblestone').when((c) => c.randomChance(0.5)))
    e.addEntityLootModifier('minecraft:silverfish').addLoot(LootEntry.of('kubejs:stone_essence').when((c) => c.randomChance(0.4)))
    e.addEntityLootModifier('minecraft:silverfish').matchMainHand('occultism:butcher_knife').addLoot(LootEntry.of('occultism:tallow').when((c) => c.randomChance(0.45)))
    e.addBlockLootModifier('occultism:iesnium_ore').removeLoot(Ingredient.all)
    e.addBlockLootModifier('occultism:iesnium_ore').matchMainHand('occultism:infused_pickaxe').addLoot('occultism:raw_iesnium')
    e.addBlockLootModifier('kubejs:chaos_corundum_ore')
        .removeLoot('kubejs:chaos_corundum_ore')
        .addLoot(LootEntry.of('gtceu:metal_corundum_dust').when((c) => c.randomChance(0.35)))
        .addLoot(LootEntry.of('gtceu:wood_corundum_dust').when((c) => c.randomChance(0.35)))
        .addLoot(LootEntry.of('gtceu:water_corundum_dust').when((c) => c.randomChance(0.35)))
        .addLoot(LootEntry.of('gtceu:fire_corundum_dust').when((c) => c.randomChance(0.35)))
        .addLoot(LootEntry.of('gtceu:earth_corundum_dust').when((c) => c.randomChance(0.35)))
    //e.addBlockLootModifier('minecraft:deepslate_diamond_ore').matchMainHand('#forge:tools/wrench').addSequenceLoot(LootEntry.of('gtceu:small_diamond_dust').when((c) => c.randomChance(0.8)),LootEntry.of('gtceu:small_diamond_dust').when((c) => c.randomChance(0.6)),LootEntry.of('gtceu:small_diamond_dust').when((c) => c.randomChance(0.4)),LootEntry.of('gtceu:small_diamond_dust').when((c) => c.randomChance(0.2)))
    //e.addBlockLootModifier('minecraft:diamond_ore').addSequenceLoot(LootEntry.of('gtceu:small_diamond_dust').when((c) => c.randomChance(0.8)),LootEntry.of('gtceu:small_diamond_dust').when((c) => c.randomChance(0.6)),LootEntry.of('gtceu:small_diamond_dust').when((c) => c.randomChance(0.4)),LootEntry.of('gtceu:small_diamond_dust').when((c) => c.randomChance(0.2)))
})

BlockEvents.leftClicked('minecraft:diamond_ore', event => {
    const { player, item, block, level, hand } = event
    if (hand == "OFF_HAND") return
    if (player == null) return
    if (player.isCrouching() && item.hasTag('forge:tools/wrench')) {

        let count = Math.floor(Math.random() * 4) + 1

        let spawnItem = level.createEntity("item")
        spawnItem.x = block.x + 0.5
        spawnItem.y = block.y + 0.5
        spawnItem.z = block.z + 0.5
        spawnItem.item = Item.of('gtceu:small_diamond_dust', count)
        spawnItem.spawn()

        level.destroyBlock(block.pos, false)
        item.setDamageValue(item.getDamageValue() + 1)
        event.cancel()
    }
})
BlockEvents.leftClicked('minecraft:deepslate_diamond_ore', event => {
    const { player, item, block, level, hand } = event
    if (hand == "OFF_HAND") return
    if (player == null) return
    if (player.isCrouching() && item.hasTag('forge:tools/wrench')) {

        let count = Math.floor(Math.random() * 4) + 1

        let spawnItem = level.createEntity("item")
        spawnItem.x = block.x + 0.5
        spawnItem.y = block.y + 0.5
        spawnItem.z = block.z + 0.5
        spawnItem.item = Item.of('gtceu:small_diamond_dust', count)
        spawnItem.spawn()

        level.destroyBlock(block.pos, false)
        item.setDamageValue(item.getDamageValue() + 1)
        event.cancel()
    }
})
