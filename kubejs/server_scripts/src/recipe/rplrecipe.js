// priority: 98
ServerEvents.recipes(e => {
    e.replaceInput({ id: 'embers:ember_bore' }, 'embers:mechanical_core', 'kubejs:machine_core_1')
    e.replaceInput({ output: 'gtceu:fireclay_dust' }, 'gtceu:clay_dust', 'gtceu:caminite_brick_dust')
    e.replaceInput({ id: 'gtceu:shaped/electric_motor_lv_iron' }, 'gtceu:tin_single_cable', 'gtceu:tin_double_wire')
    e.replaceInput({ output: 'gtceu:treated_wood_planks' }, 'minecraft:oak_planks', 'kubejs:wood_block')
    e.replaceInput({}, 'create:electron_tube', 'gtceu:vacuum_tube')
    e.replaceInput({ output: 'gtceu:resistor' }, 'gtceu:charcoal_dust', 'mekanism:dust_diamond')
    e.replaceInput({ output: 'gtceu:resistor' }, 'gtceu:coal_dust', 'mekanism:dust_diamond')
    e.replaceInput({ output: 'gtceu:resistor' }, 'gtceu:carbon_dust', 'mekanism:dust_diamond')
    e.replaceInput({ output: 'embers:alchemy_tablet' }, 'gtceu:copper_plate', 'botania:manasteel_ingot')
    e.replaceInput({ output: 'botania:rune_mana' }, 'botania:mana_pearl', 'botania:mana_diamond')
    e.replaceInput({ output: 'replication:matter_network_pipe' }, 'minecraft:redstone_wire', 'gtceu:infused_alloy_double_wire')
    e.replaceInput({ output: 'create:pulp' }, '#create:pulpifiable', 'mekanism:sawdust')
    e.replaceOutput({ id: 'create:pressing/cardboard' }, 'create:cardboard', 'minecraft:paper')
    e.replaceInput({ output: 'gtceu:lv_dual_input_hatch' }, 'gtceu:titanium_nonuple_fluid_pipe', 'gtceu:aluminium_nonuple_fluid_pipe')
    e.replaceInput({ output: 'gtceu:lv_dual_output_hatch' }, 'gtceu:titanium_nonuple_fluid_pipe', 'gtceu:aluminium_nonuple_fluid_pipe')
    e.replaceInput({ id:'gtceu:pyrolyse_oven/coal_block_to_coal_gas'}, 'minecraft:coal_block', 'minecraft:diamond_block')
    e.replaceInput({ id:'gtceu:pyrolyse_oven/coal_to_coal_gas'}, 'minecraft:coal', 'minecraft:diamond')
    e.replaceInput({}, 'ae2:calculation_processor', '#gtceu:circuits/lv')
    e.replaceInput({}, 'ae2:logic_processor', '#gtceu:circuits/mv')
    e.replaceInput({}, 'ae2:engineering_processor', '#gtceu:circuits/hv')
    e.replaceInput({ output: 'minecraft:ladder'}, '#forge:rods/wooden', 'gtceu:stone_rod')
    e.replaceInput({id: 'gtceu:centrifuge/rubber_log_separation'}, 'gtceu:rubber_log', 'occultism:otherworld_log')
    e.replaceInput({ id: 'gtceu:pyrolyse_oven/coal_to_coke_creosote' }, '#forge:gems/coal', 'minecraft:diamond')
    e.replaceInput({ id: 'gtceu:pyrolyse_oven/coal_to_coke_creosote_nitrogen' }, '#forge:gems/coal', 'minecraft:diamond')
    e.replaceInput({ id: 'gtceu:pyrolyse_oven/coal_block_to_coke_creosote' }, '#forge:storage_blocks/coal', 'minecraft:diamond_block')
    e.replaceInput({ id: 'gtceu:pyrolyse_oven/coal_block_to_coke_creosote_nitrogen' }, '#forge:storage_blocks/coal', 'minecraft:diamond_block')
    e.remove({ id: 'embers:alchemy/catalytic_plug' })
    e.custom({
        type: 'embers:alchemy',
        aspects: [{ tag: 'embers:aspectus/dawnstone' }, { tag: 'embers:aspectus/silver' }],
        inputs: [
            { item: 'kubejs:originium_shard' },
            { item: 'botania:mana_glass' },
            { item: 'kubejs:originium_shard' }
        ],
        output: { item: 'embers:catalytic_plug' },
        tablet: { tag: 'forge:ingots/silver' }
    }).id('embers:alchemy/catalytic_plug')
})
