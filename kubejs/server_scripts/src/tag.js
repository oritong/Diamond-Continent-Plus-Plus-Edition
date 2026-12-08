ServerEvents.tags('fluid', e => {
    e.remove('minecraft:water', 'createaddition:seed_oil')
    e.remove('minecraft:water', 'createaddition:flowing_seed_oil')
    e.remove('minecraft:water', 'createaddition:bioethanol')
    e.remove('minecraft:water', 'createaddition:flowing_bioethanol')
    e.add('oritong:glimmer', 'oritong:glimmer')
    e.add('forge:dawnstone', 'embers:molten_dawnstone')
    e.add('oritong:radioactive_fluids', 'gtceu:nuclaer_waste')
    e.add('oritong:radioactive_fluids', 'gtceu:hot_reactor_naquadah')
    e.add('oritong:radioactive_fluids', 'gtceu:repleted_reactor_thorium')
    e.add('oritong:radioactive_fluids', 'gtceu:reactor_uranium')
    e.add('oritong:radioactive_fluids', 'gtceu:reactor_mox')
    e.add('oritong:radioactive_fluids', 'gtceu:hot_reactor_mox')
    e.add('oritong:radioactive_fluids', 'gtceu:reactor_thorium')
    e.add('oritong:radioactive_fluids', 'gtceu:repleted_reactor_naquadah')
    e.add('oritong:radioactive_fluids', 'gtceu:hot_reactor_thorium')
    e.add('oritong:radioactive_fluids', 'gtceu:repleted_reactor_uranium')
    e.add('oritong:radioactive_fluids', 'gtceu:reactor_naquadah')
    e.add('oritong:radioactive_fluids', 'gtceu:repleted_reactor_mox')
    e.add('oritong:radioactive_fluids', 'gtceu:hot_reactor_uranium')
    e.add('oritong:radioactive_fluids', 'gtceu:polonium')
    e.add('oritong:mana', 'technicalflowers:mana')
})
ServerEvents.tags('item', e => {
    no_fire_burn.forEach(a => {
        e.add('lychee:fire_immune', a)
    })
    e.add('minecraft:pickaxes', 'avaritia:blaze_pickaxe')
    e.add('gtceu:circuits/ulv', 'mekanism:basic_control_circuit')
    e.add('gtceu:circuits/lv', 'mekanism:advanced_control_circuit')
    e.add('gtceu:circuits/mv', 'mekanism:elite_control_circuit')
    e.add('forge:dusts/nether_quartz', 'mekanism:dust_quartz')
    e.add('oritong:planks/ass', 'gtceu:treated_wood_plate')
    e.add('oritong:planks/ass', 'gtceu:wood_plate')
    e.add('forge:ingots/infused_alloy', 'mekanism:alloy_infused')
    e.add('forge:ingots/atomic_alloy', 'mekanism:alloy_atomic')
    e.add('forge:ingots/reinforced_alloy', 'mekanism:alloy_reinforced')
    e.add('forge:ingots/refined_radiance', 'create:refined_radiance')
    e.add('forge:ingots', 'create:refined_radiance')
    e.remove('gtceu:tools/crafting_wrenches', 'cable_facades:facade_wrench')
    e.remove('forge:ingots/uranium', 'atomicembers:ingot_uranium')
    e.remove('forge:nuggets/uranium', 'atomicembers:nugget_uranium')
    e.remove('forge:plates/uranium', 'atomicembers:plate_uranium')
    e.remove('forge:storage_blocks/uranium', 'atomicembers:block_uranium')
    e.add('forge:tools/wrenches', 'mekanism:atomic_disassembler')
    e.add('forge:tools/wire_cutters', 'mekanism:atomic_disassembler')
})
ServerEvents.tags('block', e => {
    wrench_pickup.forEach(a => {
        e.add('create:wrench_pickup', a)
        e.add('forge:mineable/wrench', a)
    })
    mine_pickaxe_wrench.forEach(a => {
        e.add('minecraft:mineable/pickaxe', a)
        e.add('forge:mineable/wrench', a)
    })
    e.add('oritong:grizzly_chute', 'kubejs:grizzly_chute')
    e.add('oritong:compress/diamond', 'kubejs:compress_diamond_block')
    e.remove('sfm:anvil_printing_press_forming', 'copper_block')
    e.remove('sfm:anvil_printing_press_forming', 'iron_block')
    e.add('sfm:anvil_printing_press_forming', 'gtceu:steel_block')
})
let no_fire_burn = [
    'gtceu:wrought_iron_nugget',
    'gtceu:wrought_iron_ingot',
    'embers:caminite_plate',
    'minecraft:iron_ingot',
    'minecraft:iron_block',
    'gtceu:diamond_plate',
    'gtceu:coke_oven_bricks',
    'gtceu:caminite_brick_plate',
    'mekanism:cardboard_box'
]
let wrench_pickup = [
    'minecraft:cobblestone',
    'tconstruct:seared_melter',
    'tconstruct:seared_heater',
    'tconstruct:seared_ingot_gauge',
    'tconstruct:seared_table',
    'tconstruct:seared_basin',
    'tconstruct:seared_faucet',
    'tconstruct:seared_channel',
    'minecraft:anvil',
    'minecraft:chipped_anvil',
    'minecraft:damaged_anvil',
    'mekanism:cardboard_box',
    "ironfurnaces:obsidian_furnace",
    "ironfurnaces:silver_furnace",
    "ironfurnaces:netherite_furnace",
    "ironfurnaces:emerald_furnace",
    "ironfurnaces:gold_furnace",
    "ironfurnaces:copper_furnace",
    "ironfurnaces:crystal_furnace",
    "ironfurnaces:diamond_furnace",
    "ironfurnaces:iron_furnace",
    "minecraft:furnace",
    'minecraft:crafting_table',
    'minecart:diamond_ore'
]
let mine_pickaxe_wrench = [
    'superflatcore:radioactive_fluid_tank'
]