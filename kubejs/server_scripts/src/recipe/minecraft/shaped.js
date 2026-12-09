ServerEvents.recipes(e => {
    e.shaped('2x gtceu:stone_rod', [
        ' A ',
        ' A ',
        '   '
    ], {
        A: 'minecraft:cobblestone'
    })
    e.shaped('minecraft:crafting_table', [
        'AA ',
        'BB ',
        '   '
    ], {
        A: 'gtceu:stone_rod',
        B: 'minecraft:cobblestone'
    })
    e.shaped('kubejs:stone_hammer', [
        'AA ',
        'AAB',
        'AA '
    ], {
        A: 'minecraft:cobblestone',
        B: 'gtceu:stone_rod'
    })
    e.shaped('kubejs:raw_apothecary', [
        'AAA',
        ' B ',
        'ABA'
    ], {
        A: 'minecraft:clay_ball',
        B: 'minecraft:clay'
    })
    e.shaped('tconstruct:seared_ingot_gauge', [
        'ABA',
        'BAB',
        'ABA'
    ], {
        A: 'gtceu:quartzite_plate',
        B: 'tconstruct:seared_brick'
    })
    e.shaped('botania:mana_spreader', [
        '   ',
        'ABC',
        '   '
    ], {
        A: 'kubejs:wood_block',
        B: 'gtceu:electrum_ingot',
        C: 'gtceu:diamond_plate'
    })
    e.shaped('botania:mana_void', [
        'AAA',
        ' B ',
        'AAA'
    ], {
        A: 'minecraft:clay_ball',
        B: 'gtceu:electrum_ingot'
    })
    e.shaped('ars_nouveau:arcane_pedestal', [
        'ABA',
        'CAC',
        'CAC'
    ], {
        A: 'ars_nouveau:sourcestone',
        B: 'minecraft:amethyst_shard',
        C: 'gtceu:electrum_nugget'
    })
    e.shaped('embers:caminite_bricks', [
        'AA ',
        'AA ',
        '   '
    ], {
        A: 'embers:caminite_plate'
    })
    e.shaped('embers:ancient_codex', [
        ' A ',
        ' A ',
        ' A '
    ], {
        A: 'embers:caminite_plate'
    })
    e.shaped('ars_nouveau:source_jar', [
        'ABA',
        'C C',
        'ADA'
    ], {
        A: 'embers:dawnstone_ingot',
        B: 'gtceu:electrum_nugget',
        C: '#forge:glass/colorless',
        D: 'gtceu:electrum_ingot'
    })
    e.shaped('embers:ember_grit', [
        '   ',
        ' A ',
        ' B '
    ], {
        A: 'embers:ember_shard',
        B: '#forge:tools/mortars'
    })
    e.shaped('6x embers:ember_grit', [
        '   ',
        ' A ',
        ' B '
    ], {
        A: 'embers:ember_crystal',
        B: '#forge:tools/mortars'
    })
    e.shaped('8x gtceu:treated_wood_planks', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'kubejs:wood_block',
        B: 'gtceu:creosote_bucket'
    }).replaceIngredient('gtceu:creosote_bucket', 'minecraft:bucket')
    e.shaped('kubejs:machine_core_1', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'embers:caminite_bricks',
        B: 'gtceu:diamond_plate',
        C: 'gtceu:lead_plate'
    })
    e.shaped('embers:ember_bore', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'embers:caminite_bricks',
        B: 'ironfurnaces:silver_furnace',
        C: 'gtceu:copper_plate',
        D: 'kubejs:machine_core_1',
        E: 'gtceu:wrought_iron_buzz_saw_blade',
        F: 'gtceu:wrought_iron_drill_head'
    })
    e.shaped('botania:twig_wand', [
        '  A',
        ' B ',
        'B  '
    ], {
        A: 'botania:pure_daisy',
        B: 'gtceu:stone_rod'
    })
    e.shaped('4x create:shaft', [
        ' A ',
        ' A ',
        '   '
    ], {
        A: 'create:andesite_alloy'
    })
    e.shaped('gtceu:pump_deck', [
        ' A ',
        'CDC',
        'CEC'
    ], {
        A: '#gtceu:tools/crafting_hammers',
        C: 'gtceu:wrought_iron_bolt',
        D: 'gtceu:treated_wood_slab',
        E: 'embers:caminite_bricks_slab'
    })
    e.shaped('gtceu:primitive_pump', [
        ' A ',
        'BCD',
        'EFE'
    ], {
        A: '#gtceu:tools/crafting_screwdrivers',
        B: 'kubejs:machine_core_1',
        C: 'gtceu:wrought_iron_rotor',
        D: 'gtceu:wrought_iron_screw',
        E: 'minecraft:water_bucket',
        F: 'gtceu:pump_deck'
    }).replaceIngredient('minecraft:water_bucket', 'minecraft:bucket')
    e.shaped('gtceu:pump_hatch', [
        'ABA',
        'ACD',
        'AEA'
    ], {
        A: 'gtceu:wrought_iron_bolt',
        B: 'gtceu:treated_wood_normal_fluid_pipe',
        C: 'gtceu:wood_drum',
        D: '#gtceu:tools/crafting_hammers',
        E: 'gtceu:pump_deck'
    })
    e.shaped('minecraft:barrel', [
        ' A ',
        'BCB',
        'BCB'
    ], {
        A: '#gtceu:tools/crafting_hammers',
        B: 'gtceu:treated_wood_planks',
        C: 'gtceu:long_wrought_iron_rod'
    })
    e.shaped('ars_nouveau:archwood_chest', [
        ' A ',
        'BA ',
        ' C '
    ], {
        A: 'gtceu:long_electrum_rod',
        B: '#gtceu:tools/crafting_hammers',
        C: 'minecraft:chest'
    })
    e.shaped('minecraft:chest', [
        'AAA',
        'A A',
        'AAA'
    ], {
        A: 'kubejs:wood_ingot'
    })
    e.shaped('avaritia:compressed_chest', [
        'ABA',
        'ACA',
        'AAA'
    ], {
        A: 'minecraft:chest',
        B: '#gtceu:tools/crafting_hammers',
        C: 'ars_nouveau:archwood_chest'
    })
    e.shaped('minecraft:anvil', [
        'AAA',
        ' B ',
        'BBB'
    ], {
        A: 'minecraft:iron_block',
        B: 'minecraft:iron_ingot'
    })
    e.shaped('ars_nouveau:volcanic_sourcelink', [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:amethyst_block',
        B: 'gtceu:electrum_ingot',
        C: 'tconstruct:seared_heater',
        D: 'ars_nouveau:sourcestone'
    })
    e.shaped('gtceu:caminite_brick_dust', [
        ' A ',
        ' B ',
        '   '
    ], {
        A: 'gtceu:caminite_brick_ingot',
        B: '#gtceu:tools/crafting_mortars'
    })
    e.shaped('gtceu:primitive_blast_furnace', [
        'ABC',
        'DEF',
        'GBC'
    ], {
        A: '#gtceu:tools/crafting_hammers',
        B: 'gtceu:wrought_iron_rod',
        C: 'gtceu:wrought_iron_bolt',
        D: 'gtceu:wrought_iron_plate',
        E: 'gtceu:treated_wood_frame',
        F: 'kubejs:machine_core_1',
        G: '#gtceu:tools/crafting_screwdrivers'
    })
    e.shaped('industrialforegoing:pitiful_generator', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:wrought_iron_bolt',
        B: 'ulvcovm:ulv_electric_motor',
        C: 'minecraft:furnace',
        D: 'kubejs:machine_core_1',
        E: 'gtceu:steel_plate',
        F: 'gtceu:treated_wood_planks'
    })
    e.shaped('industrialforegoing:latex_processing_unit', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'gtceu:wrought_iron_plate',
        B: 'ulvcovm:ulv_electric_motor',
        C: 'minecraft:bucket',
        D: 'kubejs:machine_core_1',
        E: 'minecraft:smooth_stone'
    })
    e.shaped('create:belt_connector', [
        'AAA',
        'AAA',
        '   '
    ], {
        A: 'gtceu:rubber_plate'
    })
    e.shaped('2x create:belt_connector', [
        'AAA',
        'AAA',
        '   '
    ], {
        A: 'gtceu:silicone_rubber_plate'
    })
    e.shaped('4x create:belt_connector', [
        'AAA',
        'AAA',
        '   '
    ], {
        A: 'gtceu:styrene_butadiene_rubber_plate'
    })
    e.shaped('create:water_wheel', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'gtceu:treated_wood_planks',
        B: 'create:shaft'
    })
    e.shaped('create:large_water_wheel', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'gtceu:treated_wood_planks',
        B: 'create:water_wheel'
    })
    e.shaped('industrialforegoing:dissolution_chamber', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:steel_plate',
        B: 'ulvcovm:ulv_electric_pump',
        C: 'ulvcovm:ulv_conveyor_module',
        D: 'kubejs:machine_core_1',
        E: 'gtceu:tin_single_cable',
        F: 'minecraft:smooth_stone'
    })
    e.shaped('gtceu:lv_conveyor_module', [
        'A A',
        'BCB',
        'A A'
    ], {
        A: 'gtceu:tin_single_cable',
        B: 'gtceu:lv_electric_motor',
        C: 'create:belt_connector'
    })
    e.shaped('minecraft:dropper', [
        'AAA',
        'A A',
        'ABA'
    ], {
        A: 'minecraft:cobblestone',
        B: 'gtceu:cinnabar_gem'
    })
    e.shaped('gtceu:powderbarrel', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'embers:ember_grit',
        B: 'minecraft:sand',
        C: 'kubejs:wood_block'
    })
    e.shaped('tgears:whisk_cast', [
        ' A ',
        ' B ',
        ' C '
    ], {
        A: '#gtceu:tools/crafting_hammers',
        B: 'gtceu:gold_plate',
        C: '#gtceu:tools/crafting_files'
    })
    e.shaped('tgears:hand_cast', [
        ' C ',
        ' B ',
        ' A '
    ], {
        A: '#gtceu:tools/crafting_hammers',
        B: 'gtceu:gold_plate',
        C: '#gtceu:tools/crafting_files'
    })
    e.shaped('4x create:basin', [
        '   ',
        'A A',
        'BCB'
    ], {
        A: 'create:andesite_alloy',
        B: 'gtceu:wrought_iron_ingot',
        C: 'mekanism:ingot_steel'
    })
    e.shaped('2x create:basin', [
        '   ',
        'A A',
        'AAA'
    ], {
        A: 'gtceu:wrought_iron_ingot'
    })
    e.shaped('8x create:basin', [
        '   ',
        'A A',
        'AAA'
    ], {
        A: 'mekanism:ingot_steel'
    })
    e.shaped('gtceu:wrought_iron_drill_head', [
        'ABA',
        'ABA',
        'BCB'
    ], {
        A: 'gtceu:wrought_iron_plate',
        B: 'gtceu:diamond_plate',
        C: '#gtceu:tools/crafting_hammers'
    })
    e.shaped('mekanism:dust_diamond', [
        '   ',
        ' A ',
        ' B '
    ], {
        A: 'minecraft:diamond',
        B: '#gtceu:tools/crafting_mortars'
    })
    e.shaped('gtceu:brick_wooden_form', [
        ' A ',
        ' B ',
        '   '
    ], {
        A: '#gtceu:tools/crafting_knives',
        B: 'kubejs:wood_ingot'
    })
    e.shaped('gtceu:lv_enrichment_chamber', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:steel_plate',
        B: '#forge:glass_panes/colorless',
        C: 'gtceu:lv_electric_motor',
        D: 'gtceu:lv_machine_hull',
        E: '#gtceu:circuits/lv',
        F: 'minecraft:furnace'
    })
    e.shaped('mekanismgenerators:heat_generator', [
        'ABA',
        'ACA',
        'DDD'
    ], {
        A: 'gtceu:steel_plate',
        B: '#gtceu:circuits/lv',
        C: 'industrialforegoing:pitiful_generator',
        D: 'minecraft:copper_ingot'
    })
    e.shaped('gtceu:lv_infused_extracter', [
        'ABA',
        'CDC',
        'CEC'
    ], {
        A: 'gtceu:lv_electric_motor',
        B: '#gtceu:circuits/lv',
        C: 'gtceu:steel_plate',
        D: 'gtceu:lv_machine_hull',
        E: 'gtceu:tin_rotor'
    })
    e.shaped('gtceu:lv_enrichment_infuser', [
        'AAA',
        'BCD',
        'EFE'
    ], {
        A: 'gtceu:steel_plate',
        B: 'gtceu:lv_conveyor_module',
        C: 'gtceu:lv_machine_hull',
        D: 'gtceu:lv_electric_pump',
        E: '#gtceu:circuits/lv',
        F: 'gtceu:lv_electric_motor'
    })
    e.shaped('ars_nouveau:imbuement_chamber', [
        'ABA',
        'ACA',
        'ABA'
    ], {
        A: 'gtceu:electrum_ingot',
        B: 'kubejs:wood_ingot',
        C: 'gtceu:cobalt_bucket'
    }).replaceIngredient({ item: 'gtceu:cobalt_bucket' }, Item.of('minecraft:bucket'))
    e.shaped('gtceu:mv_sensor', [
        'A B',
        'AC ',
        'DAA'
    ], {
        A: 'gtceu:aluminium_plate',
        B: 'botania:mana_diamond',
        C: 'gtceu:electrum_rod',
        D: '#gtceu:circuits/mv'
    })
    e.shaped('gtceu:mv_emitter', [
        'ABC',
        'BDB',
        'CBA'
    ], {
        A: 'gtceu:copper_single_cable',
        B: 'gtceu:electrum_rod',
        C: '#gtceu:circuits/mv',
        D: 'botania:mana_diamond'
    })
    e.shaped('embers:mechanical_core', [
        'AAA',
        'BCB',
        'DBD'
    ], {
        A: 'gtceu:caminite_brick_plate',
        B: 'gtceu:tin_small_item_pipe',
        C: 'kubejs:machine_core_1',
        D: 'gtceu:lead_ingot'
    })
    e.shaped('moreburners:ember_burner', [
        'AAA',
        'BCB',
        'BDB'
    ], {
        A: 'gtceu:cupronickel_coil_block',
        B: 'gtceu:caminite_brick_plate',
        C: 'embers:mechanical_core',
        D: 'embers:mini_boiler'
    })
    e.shaped('embers:mini_boiler', [
        'AAA',
        'B  ',
        'BAA'
    ], {
        A: 'mekanism:ingot_steel',
        B: 'gtceu:wrought_iron_plate'
    })
    e.shaped('kubejs:grizzly_chute', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'gtceu:aluminium_screw',
        B: 'minecraft:iron_bars',
        C: 'gtceu:solid_machine_casing'
    })
    e.shaped('gtceu:lv_machine_hull', [
        'AEA',
        'BCB',
        'DBD'
    ], {
        A: 'gtceu:double_wrought_iron_plate',
        B: 'gtceu:double_steel_plate',
        C: 'kubejs:machine_core_1',
        D: 'gtceu:tin_single_cable',
        E: '#gtceu:tools/crafting_wrenches'
    })
    e.shaped('gtceu:cleanroom', [
        'AAA',
        'BCB',
        'DED'
    ], {
        A: 'gtceu:item_filter',
        B: 'gtceu:aluminium_rotor',
        C: 'gtceu:mv_machine_hull',
        D: 'gtceu:mv_electric_motor',
        E: '#gtceu:circuits/mv'
    })
    e.shaped('rainrot:five_pebbsi_vending_machine', [
        'AAB',
        'CDE',
        'FDG'
    ], {
        A: '#gtceu:circuits/mv',
        B: 'gtceu:mv_item_passthrough_hatch',
        C: 'gtceu:mv_electric_motor',
        D: 'gtceu:blue_steel_block',
        E: 'gtceu:mv_robot_arm',
        F: 'gtceu:mv_output_bus',
        G: 'embers:caminite_button'
    })
    e.shaped('replication:replication_terminal', [
        ' AA',
        'BCD',
        ' AA'
    ], {
        A: 'replication:replica_ingot',
        B: 'replication:matter_network_pipe',
        C: 'gtceu:computer_monitor_cover',
        D: '#forge:glass_panes/colorless'
    })
    e.shaped('16x replication:matter_network_pipe', [
        'ABA',
        'ACA',
        'ABA'
    ], {
        A: 'replication:replica_ingot',
        B: '#forge:glass/colorless',
        C: 'gtceu:infused_alloy_quadruple_wire'
    })
    e.shaped('botania:alchemy_catalyst', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'botania:mana_diamond',
        B: 'botania:livingrock',
        C: 'mekanism:block_refined_glowstone'
    })
    e.shaped('replication:replicator', [
        'ABA',
        'FAC',
        'ABE'
    ], {
        A: 'replication:replica_ingot',
        B: 'mekanism:ingot_steel',
        C: 'botania:rune_greed',
        E: 'botania:rune_mana',
        F: 'replication:matter_network_pipe'
    })
    e.shaped('replication:identification_chamber', [
        'ABA',
        'CDA',
        'AEA'
    ], {
        A: 'replication:replica_ingot',
        B: 'botania:rune_greed',
        C: 'replication:matter_network_pipe',
        D: 'botania:rune_lust',
        E: 'botania:mana_diamond'
    })
    e.shaped('replication:disintegrator', [
        'ABC',
        'DEC',
        'AAA'
    ], {
        A: 'replication:replica_ingot',
        B: 'botania:rune_gluttony',
        C: 'replication:matter_tank',
        D: 'replication:matter_network_pipe',
        E: 'gtceu:steel_buzz_saw_blade'
    })
    e.shaped('replication:matter_tank', [
        'AAA',
        'B B',
        'CAC'
    ], {
        A: 'replication:replica_ingot',
        B: '#forge:glass/colorless',
        C: 'mekanism:ingot_steel'
    })
    e.shaped('replication:chip_storage', [
        'AAB',
        'CBD',
        'CCC'
    ], {
        A: 'mekanism:ingot_steel',
        B: 'gtceu:wrought_iron_plate',
        C: 'gtceu:potin_ingot',
        D: 'minecraft:iron_trapdoor'
    })
    e.shaped('replication:memory_chip', [
        'ABC',
        'BCD',
        'CDE'
    ], {
        A: '#forge:glass_panes/colorless',
        B: 'mekanism:enriched_redstone',
        C: 'replication:replica_ingot',
        D: 'gtceu:gold_plate',
        E: 'gtceu:electrum_foil'
    })
    e.shaped('kubejs:wood_block', [
        'AA ',
        'AA ',
        '   '
    ], {
        A: 'kubejs:wood_ingot'
    })
    e.shaped('2x gtceu:paper_dust', [
        '   ',
        'AAA',
        ' B '
    ], {
        A: 'mekanism:sawdust',
        B: '#gtceu:tools/crafting_mortars'
    })
    e.shaped('mekanism:cardboard_box', [
        ' A ',
        'A A',
        ' A '
    ], {
        A: 'mekanism:sawdust'
    }),
        e.shaped('gtceu:ulv_input_bus', [
            ' A ',
            ' B ',
            '   '
        ], {
            A: 'minecraft:chest',
            B: 'gtceu:ulv_machine_hull'
        })
    e.shaped('gtceu:ulv_input_bus', [
        ' A ',
        ' B ',
        '   '
    ], {
        A: 'minecraft:chest',
        B: 'gtceu:ulv_machine_hull'
    })
    e.shaped('gtceu:lv_input_hatch', [
        ' A ',
        ' B ',
        '   '
    ], {
        A: 'gtceu:wood_drum',
        B: 'gtceu:lv_machine_hull'
    })
    e.shaped('gtceu:lv_input_bus', [
        ' A ',
        ' B ',
        '   '
    ], {
        A: 'gtceu:wood_crate',
        B: 'gtceu:lv_machine_hull'
    })
    e.shaped('gtceu:mv_energy_input_hatch', [
        'ABC',
        'EDC',
        'ABC'
    ], {
        A: 'gtceu:alumina_ceramic_plate',
        B: 'gtceu:mv_voltage_coil',
        C: 'gtceu:annealed_copper_single_cable',
        D: 'gtceu:mv_machine_hull',
        E: 'gtceu:ulpic_chip'
    })
    e.shaped('industrialforegoing:mob_slaughter_factory', [
        'ABA',
        'CDC',
        'EBE'
    ], {
        A: 'create:crushing_wheel',
        B: '#gtceu:circuits/hv',
        C: 'gtceu:hv_electric_motor',
        D: 'gtceu:hv_machine_hull',
        E: 'gtceu:aluminium_fluid_cell'
    })
    e.shaped('gtnn:homemade_bedrock_ore_machine', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:ulv_solar_panel',
        B: 'gtceu:stainless_steel_frame',
        C: '#gtceu:circuits/hv',
        D: 'gtceu:hv_machine_hull',
        E: 'gtceu:red_steel_plate',
        F: 'gtceu:stainless_steel_drill_head'
    })
    e.shaped('shrink:shrinking_device', [
        'ABC',
        'DAB',
        'BDA'
    ], {
        A: 'minecraft:ender_eye',
        B: 'industrialforegoing:pink_slime_ingot',
        C: '#forge:glass_panes/colorless',
        D: 'embers:caminite_button'
    })
    e.shaped('sfm:labelgun', [
        'AAB',
        'CDA',
        'DC '
    ], {
        A: 'gtceu:polyethylene_ingot',
        B: 'gtceu:name_casting_mold',
        C: 'gtceu:chemical_red_dye',
        D: 'gtceu:polytetrafluoroethylene_rod'
    })
    e.shaped('sfm:network_tool', [
        'ABC',
        'DEB',
        'FDA'
    ], {
        A: 'gtceu:lv_sodium_battery',
        B: '#gtceu:circuits/hv',
        C: 'gtceu:computer_monitor_cover',
        D: 'gtceu:ulv_solar_panel',
        E: 'gtceu:double_iron_plate',
        F: 'gtceu:polyethylene_ingot'
    })
    e.shaped('functionalstorage:configuration_tool', [
        'AAB',
        'CDB',
        'EEC'
    ], {
        A: 'gtceu:iron_plate',
        B: 'gtceu:fine_gold_wire',
        C: 'minecraft:paper',
        D: 'minecraft:black_dye',
        E: 'gtceu:emerald_plate'
    })
    e.shaped('functionalstorage:linking_tool', [
        'AAB',
        'CDB',
        'EEC'
    ], {
        A: 'gtceu:iron_plate',
        B: 'gtceu:fine_gold_wire',
        C: 'minecraft:paper',
        D: 'minecraft:black_dye',
        E: 'gtceu:diamond_plate'
    })
    e.shaped('4x minecraft:chest', [
        'AAA',
        'A A',
        'AAA'
    ], {
        A: 'kubejs:wood_block'
    })
    e.shaped('functionalstorage:oak_1', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'kubejs:wood_ingot',
        B: '#forge:chests/wooden'
    })
    e.shaped('2x functionalstorage:oak_2', [
        'ABA',
        'AAA',
        'ABA'
    ], {
        A: 'kubejs:wood_ingot',
        B: '#forge:chests/wooden'
    })
    e.shaped('4x functionalstorage:oak_4', [
        'ABA',
        'BBB',
        'ABA'
    ], {
        A: '#forge:chests/wooden',
        B: 'kubejs:wood_ingot'
    })
    e.shaped('functionalstorage:fluid_1', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'minecraft:smooth_stone_slab',
        B: 'minecraft:bucket'
    })
    e.shaped('2x functionalstorage:fluid_2', [
        'ABA',
        'AAA',
        'ABA'
    ], {
        A: 'minecraft:smooth_stone_slab',
        B: 'minecraft:bucket'
    })
    e.shaped('4x functionalstorage:fluid_4', [
        'ABA',
        'BBB',
        'ABA'
    ], {
        A: 'minecraft:bucket',
        B: 'minecraft:smooth_stone_slab'
    })
    e.shaped('functionalstorage:storage_controller', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'minecraft:smooth_stone',
        B: 'gtceu:dense_steel_plate',
        C: 'minecraft:quartz_block',
        D: 'minecraft:ender_pearl'
    })
    e.shaped('functionalstorage:framed_storage_controller', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'minecraft:iron_nugget',
        B: 'functionalstorage:storage_controller'
    })
    e.shaped('functionalstorage:framed_controller_extension', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'minecraft:iron_nugget',
        B: 'functionalstorage:controller_extension'
    })
    e.shaped('functionalstorage:controller_extension', [
        'ABA',
        'ABA',
        'CCC'
    ], {
        A: 'minecraft:smooth_stone',
        B: 'minecraft:quartz_block',
        C: 'gtceu:steel_plate'
    })
    e.shaped('functionalstorage:compacting_drawer', [
        'ABA',
        'ACA',
        'DED'
    ], {
        A: 'minecraft:smooth_stone',
        B: 'functionalstorage:oak_1',
        C: 'minecraft:piston',
        D: 'gtceu:dense_steel_plate',
        E: 'functionalstorage:oak_2'
    })
    e.shaped('functionalstorage:compacting_framed_drawer', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'minecraft:iron_nugget',
        B: 'functionalstorage:compacting_drawer'
    })
    e.shaped('functionalstorage:iron_downgrade', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'minecraft:iron_ingot',
        B: 'gtceu:steel_plate'
    })
    e.shaped('functionalstorage:collector_upgrade', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'minecraft:iron_nugget',
        B: 'minecraft:hopper',
        C: 'minecraft:redstone',
        D: 'gtceu:steel_plate'
    })
    e.shaped('functionalstorage:puller_upgrade', [
        'ABA',
        'ACA',
        'ADA'
    ], {
        A: 'minecraft:iron_nugget',
        B: 'minecraft:hopper',
        C: 'gtceu:steel_plate',
        D: 'minecraft:redstone'
    })
    e.shaped('functionalstorage:pusher_upgrade', [
        'ABA',
        'ACA',
        'ADA'
    ], {
        A: 'minecraft:iron_nugget',
        B: 'minecraft:redstone',
        C: 'gtceu:steel_plate',
        D: 'minecraft:hopper'
    })
    e.shaped('functionalstorage:void_upgrade', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'minecraft:iron_nugget',
        B: 'tconstruct:obsidian_pane',
        C: 'gtceu:steel_plate'
    })
    e.shaped('functionalstorage:redstone_upgrade', [
        'ABA',
        'CDC',
        'EBE'
    ], {
        A: 'minecraft:redstone_torch',
        B: 'minecraft:comparator',
        C: 'minecraft:redstone',
        D: 'gtceu:steel_plate',
        E: 'minecraft:redstone_block'
    })
    e.shaped('functionalstorage:armory_cabinet', [
        'ABA',
        'BCB',
        'ACA'
    ], {
        A: 'functionalstorage:oak_4',
        B: 'minecraft:smooth_stone',
        C: 'gtceu:dense_steel_plate'
    })
    e.shaped('sophisticatedbackpacks:backpack', [
        'ABA',
        'ACA',
        'CCC'
    ], {
        A: 'gtceu:magnetic_steel_rod',
        B: 'create:andesite_alloy',
        C: 'gtceu:double_bronze_plate'
    })
    e.shaped('gtceu:mv_conveyor_module', [
        'A A',
        'BCB',
        'A A'
    ], {
        A: 'gtceu:copper_single_cable',
        B: 'gtceu:mv_electric_motor',
        C: 'create:belt_connector'
    })
    e.shaped('2x mekanism:teleporter_frame', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'gtceu:beryllium_ingot',
        B: 'gtceu:damascus_steel_ingot',
        C: 'minecraft:ender_eye'
    })
    e.shaped('mekanism:teleporter', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:beryllium_ingot',
        B: 'mekanism:teleporter_frame',
        C: 'mekanism:teleportation_core',
        D: 'minecraft:ender_eye'
    })
    e.shaped('mekanism:teleportation_core', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'mekanism:alloy_atomic',
        B: 'mekanism:alloy_reinforced',
        C: 'mekanism:alloy_infused',
        D: 'gtceu:exquisite_emerald_gem'
    })
    e.shaped('mekanism:hdpe_elytra', [
        'ABA',
        'C C',
        'C C'
    ], {
        A: 'mekanism:alloy_atomic',
        B: 'gtceu:fine_steel_wire',
        C: 'gtceu:polyethylene_plate'
    })
    e.shaped('moreburners:electric_burner', [
        'ABA',
        'CDC',
        ' C '
    ], {
        A: 'gtceu:copper_quadruple_cable',
        B: 'gtceu:cupronickel_coil_block',
        C: 'gtceu:steel_plate',
        D: 'kubejs:machine_core_2'
    })
    e.shaped('gtceu:large_maceration_tower', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:blue_steel_plate',
        B: '#gtceu:circuits/iv',
        C: 'kubejs:multi_functional_casing',
        D: 'gtceu:hv_macerator'
    })
    e.shaped('gtceu:large_chemical_bath', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'gtceu:beryllium_copper_plate',
        B: 'gtceu:hv_ore_washer',
        C: '#gtceu:circuits/iv',
        D: 'kubejs:multi_functional_casing',
        E: 'gtceu:hv_chemical_bath'
    })
    e.shaped('gtceu:large_centrifuge', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'gtceu:beryllium_copper_plate',
        B: 'gtceu:hv_thermal_centrifuge',
        C: '#gtceu:circuits/iv',
        D: 'kubejs:multi_functional_casing',
        E: 'gtceu:hv_centrifuge'
    })
    e.shaped('gtceu:large_mixer', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:vanadium_gallium_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtceu:hv_mixer'
    })
    e.shaped('gtceu:large_electrolyzer', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:hsla_steel_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtceu:hv_electrolyzer'
    })
    e.shaped('gtceu:large_electromagnet', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'gtceu:hsla_steel_plate',
        B: 'gtceu:hv_electromagnetic_separator',
        C: '#gtceu:circuits/iv',
        D: 'kubejs:multi_functional_casing',
        E: 'gtceu:hv_polarizer'
    })
    e.shaped('gtceu:large_packer', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:blue_alloy_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtceu:hv_packer'
    })
    e.shaped('gtceu:large_assembler', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:atomic_alloy_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtceu:hv_assembler'
    })
    e.shaped('gtceu:large_circuit_assembler', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:atomic_alloy_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtceu:hv_circuit_assembler'
    })
    e.shaped('gtceu:large_arc_smelter', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:black_steel_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtceu:hv_arc_furnace'
    })
    e.shaped('gtceu:large_engraving_laser', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:red_steel_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtceu:hv_laser_engraver'
    })
    e.shaped('gtceu:large_sifting_funnel', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:beryllium_copper_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtceu:hv_sifter'
    })
    e.shaped('gtceu:large_autoclave', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:beryllium_copper_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtceu:hv_autoclave'
    })
    e.shaped('gtceu:large_material_press', [
        'ABC',
        'DED',
        'FBG'
    ], {
        A: 'gtceu:hv_forge_hammer',
        B: 'gtceu:double_damascus_steel_plate',
        C: 'gtceu:hv_forming_press',
        D: '#gtceu:circuits/iv',
        E: 'kubejs:multi_functional_casing',
        F: 'gtceu:hv_compressor',
        G: 'gtceu:hv_bender'
    })
    e.shaped('gtceu:large_brewer', [
        'ABC',
        'DED',
        'CFA'
    ], {
        A: 'kubejs:multi_functional_casing',
        B: 'gtceu:hv_brewery',
        C: 'gtceu:double_black_bronze_plate',
        D: '#gtceu:circuits/iv',
        E: 'gtceu:hv_fermenter',
        F: 'gtceu:hv_fluid_heater'
    })
    e.shaped('gtceu:large_cutter', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'gtceu:red_alloy_plate',
        B: 'gtceu:hv_cutter',
        C: '#gtceu:circuits/iv',
        D: 'kubejs:multi_functional_casing',
        E: 'gtceu:hv_lathe'
    })
    e.shaped('gtceu:large_distillery', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'gtceu:beryllium_copper_plate',
        B: 'gtceu:hv_distillery',
        C: '#gtceu:circuits/iv',
        D: 'kubejs:multi_functional_casing',
        E: 'gtceu:distillation_tower'
    })
    e.shaped('gtceu:large_extractor', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'gtceu:beryllium_copper_plate',
        B: 'gtceu:hv_extractor',
        C: '#gtceu:circuits/iv',
        D: 'kubejs:multi_functional_casing',
        E: 'gtceu:hv_canner'
    })
    e.shaped('gtceu:large_extruder', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:damascus_steel_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtceu:hv_extruder'
    })
    e.shaped('gtceu:large_solidifier', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:beryllium_copper_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtceu:hv_fluid_solidifier'
    })
    e.shaped('gtceu:large_wiremill', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:damascus_steel_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtceu:hv_wiremill'
    })
    e.shaped('gtnn:large_dehydrator', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:black_steel_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtnn:hv_dehydrator'
    })
    e.shaped('gtceu:dissolving_tank', [
        'ABA',
        'CDE',
        'AFA'
    ], {
        A: '#gtceu:circuits/iv',
        B: 'gtceu:ev_chemical_bath',
        C: 'gtceu:ev_chemical_reactor',
        D: 'gtceu:watertight_casing',
        E: 'gtceu:ev_autoclave',
        F: 'gtceu:ev_fluid_heater'
    })
    e.shaped('gtceu:large_metallurgic_infuser', [
        'ABA',
        'CDC',
        'EFG'
    ], {
        A: 'gtceu:hsla_steel_plate',
        B: 'gtceu:hv_enrichment_chamber',
        C: '#gtceu:circuits/iv',
        D: 'kubejs:multi_functional_casing',
        E: 'gtceu:hv_infused_extracter',
        F: 'gtceu:double_hsla_steel_plate',
        G: 'gtceu:hv_enrichment_infuser'
    })
    e.shaped('gtceu:mv_enrichment_chamber', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:aluminium_plate',
        B: '#forge:glass_panes/colorless',
        C: 'gtceu:mv_electric_motor',
        D: 'gtceu:mv_machine_hull',
        E: '#gtceu:circuits/mv',
        F: 'minecraft:furnace'
    })
    e.shaped('gtceu:hv_enrichment_chamber', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:stainless_steel_plate',
        B: '#forge:glass_panes/colorless',
        C: 'gtceu:hv_electric_motor',
        D: 'gtceu:hv_machine_hull',
        E: '#gtceu:circuits/hv',
        F: 'minecraft:furnace'
    })
    e.shaped('gtceu:ev_enrichment_chamber', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:titanium_plate',
        B: '#forge:glass_panes/colorless',
        C: 'gtceu:ev_electric_motor',
        D: 'gtceu:ev_machine_hull',
        E: '#gtceu:circuits/ev',
        F: 'minecraft:furnace'
    })
    e.shaped('gtceu:ev_enrichment_infuser', [
        'AAA',
        'BCD',
        'EFE'
    ], {
        A: 'gtceu:titanium_plate',
        B: 'gtceu:ev_electric_motor',
        C: 'gtceu:ev_machine_hull',
        D: 'gtceu:ev_conveyor_module',
        E: '#gtceu:circuits/ev',
        F: 'gtceu:ev_electric_pump'
    })
    e.shaped('gtceu:hv_enrichment_infuser', [
        'AAA',
        'BCD',
        'EFE'
    ], {
        A: 'gtceu:stainless_steel_plate',
        B: 'gtceu:hv_conveyor_module',
        C: 'gtceu:hv_machine_hull',
        D: 'gtceu:hv_electric_pump',
        E: '#gtceu:circuits/hv',
        F: 'gtceu:hv_electric_motor'
    })
    e.shaped('gtceu:mv_enrichment_infuser', [
        'AAA',
        'BCD',
        'EFE'
    ], {
        A: 'gtceu:aluminium_plate',
        B: 'gtceu:mv_conveyor_module',
        C: 'gtceu:mv_machine_hull',
        D: 'gtceu:mv_electric_pump',
        E: '#gtceu:circuits/mv',
        F: 'gtceu:mv_electric_motor'
    })
    e.shaped('gtceu:mv_infused_extracter', [
        'ABA',
        'CDC',
        'CEC'
    ], {
        A: 'gtceu:mv_electric_motor',
        B: '#gtceu:circuits/mv',
        C: 'gtceu:aluminium_plate',
        D: 'gtceu:mv_machine_hull',
        E: 'gtceu:bronze_rotor'
    })
    e.shaped('gtceu:hv_infused_extracter', [
        'ABA',
        'CDC',
        'CEC'
    ], {
        A: 'gtceu:hv_electric_motor',
        B: '#gtceu:circuits/hv',
        C: 'gtceu:stainless_steel_plate',
        D: 'gtceu:hv_machine_hull',
        E: 'gtceu:steel_rotor'
    })
    e.shaped('gtceu:ev_infused_extracter', [
        'ABA',
        'CDC',
        'CEC'
    ], {
        A: 'gtceu:ev_electric_motor',
        B: '#gtceu:circuits/ev',
        C: 'gtceu:titanium_plate',
        D: 'gtceu:ev_machine_hull',
        E: 'gtceu:stainless_steel_rotor'
    })
    e.shaped('2x expatternprovider:ingredient_buffer', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'gtceu:wrought_iron_rod',
        B: 'gtceu:iron_plate',
        C: '#forge:glass/colorless'
    })
    e.shaped('industrialforegoing:speed_addon_1', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'minecraft:redstone',
        B: 'gtceu:diamond_gear',
        C: 'gtceu:fine_gold_wire',
        D: '#forge:glass_panes/colorless'
    })
    e.shaped('industrialforegoing:efficiency_addon_1', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'minecraft:redstone',
        B: 'gtceu:iron_gear',
        C: 'gtceu:fine_gold_wire',
        D: '#forge:glass_panes/colorless'
    })
    e.shaped('industrialforegoing:processing_addon_1', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'minecraft:redstone',
        B: 'gtceu:bronze_gear',
        C: 'gtceu:fine_gold_wire',
        D: '#forge:glass_panes/colorless'
    })
    e.shaped('industrialforegoing:speed_addon_2', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'minecraft:redstone',
        B: 'gtceu:steel_plate',
        C: 'gtceu:diamond_plate',
        D: 'industrialforegoing:speed_addon_1'
    })
    e.shaped('industrialforegoing:efficiency_addon_2', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'minecraft:redstone',
        B: 'gtceu:steel_plate',
        C: 'gtceu:diamond_plate',
        D: 'industrialforegoing:efficiency_addon_1'
    })
    e.shaped('industrialforegoing:processing_addon_2', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'minecraft:redstone',
        B: 'gtceu:steel_plate',
        C: 'gtceu:diamond_plate',
        D: 'industrialforegoing:processing_addon_1'
    })
    e.shaped('ifeu:speed_addon_3', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'minecraft:redstone',
        B: 'mekanism:alloy_infused',
        C: 'gtceu:rose_gold_plate',
        D: 'industrialforegoing:speed_addon_2'
    })
    e.shaped('ifeu:efficiency_addon_3', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'minecraft:redstone',
        B: 'mekanism:alloy_infused',
        C: 'gtceu:rose_gold_plate',
        D: 'industrialforegoing:efficiency_addon_2'
    })
    e.shaped('ifeu:processing_addon_3', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'minecraft:redstone',
        B: 'mekanism:alloy_infused',
        C: 'gtceu:rose_gold_plate',
        D: 'industrialforegoing:processing_addon_2'
    })
    e.shaped('ifeu:speed_addon_4', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'minecraft:redstone',
        B: 'mekanism:alloy_atomic',
        C: 'gtceu:silicon_plate',
        D: 'ifeu:speed_addon_3'
    })
    e.shaped('ifeu:processing_addon_4', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'minecraft:redstone',
        B: 'mekanism:alloy_atomic',
        C: 'gtceu:silicon_plate',
        D: 'ifeu:processing_addon_3'
    })
    e.shaped('ifeu:efficiency_addon_4', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'minecraft:redstone',
        B: 'mekanism:alloy_atomic',
        C: 'gtceu:silicon_plate',
        D: 'ifeu:efficiency_addon_3'
    })
    e.shaped('ifeu:speed_addon_5', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'mekanism:alloy_atomic',
        B: 'minecraft:nether_star',
        C: 'mekanism:ingot_refined_obsidian',
        D: 'ifeu:speed_addon_4'
    })
    e.shaped('ifeu:processing_addon_5', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'mekanism:alloy_atomic',
        B: 'minecraft:nether_star',
        C: 'mekanism:ingot_refined_obsidian',
        D: 'ifeu:processing_addon_4'
    })
    e.shaped('ifeu:efficiency_addon_5', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'mekanism:alloy_atomic',
        B: 'minecraft:nether_star',
        C: 'mekanism:ingot_refined_obsidian',
        D: 'ifeu:efficiency_addon_4'
    })
    e.shaped('ifeu:speed_addon_6', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'gtceu:quantum_star',
        B: 'ifeu:dragon_star',
        C: 'gtceu:neutronium_plate',
        D: 'ifeu:speed_addon_5'
    })
    e.shaped('ifeu:processing_addon_6', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'gtceu:quantum_star',
        B: 'ifeu:dragon_star',
        C: 'gtceu:neutronium_plate',
        D: 'ifeu:processing_addon_5'
    })
    e.shaped('ifeu:efficiency_addon_6', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'gtceu:quantum_star',
        B: 'ifeu:dragon_star',
        C: 'gtceu:neutronium_plate',
        D: 'ifeu:efficiency_addon_5'
    })
    e.shaped('industrialforegoing:range_addon0', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'minecraft:cobblestone',
        B: 'gtceu:fine_electrum_wire',
        C: '#forge:glass_panes/colorless'
    })
    e.shaped('dont_touch_me:dont_touch_me', [
        'A',
        'B'
    ], {
        A: 'mekanism:alloy_infused',
        B: 'minecraft:smooth_stone_slab'
    })
    e.shaped('bettergtae:large_molecular_assembler', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: '#gtceu:circuits/luv',
        B: 'gtceu:iv_emitter',
        C: 'gtceu:assembly_line_unit',
        D: 'kubejs:machine_core_4',
        E: 'gtceu:iv_sensor'
    })
    e.shaped('bettergtae:crafting_pattern_hatch', [
        'ABC',
        'DEF',
        'CBA'
    ], {
        A: 'expatternprovider:ex_molecular_assembler',
        B: '#gtceu:circuits/iv',
        C: 'expatternprovider:ex_pattern_provider',
        D: '#gtceu:circuits/luv',
        E: 'kubejs:machine_core_4',
        F: '#gtceu:circuits/ev'
    })
    e.shaped('gtceu:iv_parallel_hatch', [
        'ABC',
        'BDB',
        'EBE'
    ], {
        A: 'gtceu:iv_sensor',
        B: '#gtceu:circuits/luv',
        C: 'gtceu:iv_emitter',
        D: 'gtceu:ev_machine_hull',
        E: 'gtceu:osmium_double_cable'
    })
    e.shaped('gtceu:large_rock_breaker', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:blue_steel_plate',
        B: 'kubejs:multi_functional_casing',
        C: '#gtceu:circuits/iv',
        D: 'gtceu:hv_rock_crusher'
    })
    e.shaped('industrialforegoing:meat_feeder', [
        'ABA',
        'CBC',
        ' D '
    ], {
        A: 'gtceu:hv_electric_piston',
        B: 'gtceu:iron_plate',
        C: 'gtceu:stainless_steel_fluid_cell',
        D: 'gtceu:long_iron_rod'
    })
    e.shaped('pylons:infusion_pylon', [
        'ABA',
        ' C ',
        'DBD'
    ], {
        A: 'minecraft:quartz_slab',
        B: 'minecraft:ender_eye',
        C: 'minecraft:emerald_block',
        D: 'gtceu:dense_obsidian_plate'
    })
    e.shaped('2x create:andesite_funnel', [
        'AA ',
        'BB ',
        '   '
    ], {
        A: 'create:andesite_alloy',
        B: 'gtceu:rubber_plate'
    })
    e.shaped('2x create:brass_funnel', [
        'AA ',
        'BB ',
        'CC '
    ], {
        A: 'gtceu:vacuum_tube',
        B: 'gtceu:brass_ingot',
        C: 'gtceu:rubber_plate'
    })
    e.shaped('gtceu:lv_glimmer_collector', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:lv_electric_pump',
        B: 'gtceu:magnetic_steel_plate',
        C: 'gtceu:lv_electric_motor',
        D: 'gtceu:lv_machine_hull',
        E: '#gtceu:circuits/mv',
        F: 'mekanism:ingot_refined_glowstone'
    })
    e.shaped('gtceu:mv_glimmer_collector', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:mv_electric_pump',
        B: 'gtceu:magnetic_steel_plate',
        C: 'gtceu:mv_electric_motor',
        D: 'gtceu:mv_machine_hull',
        E: '#gtceu:circuits/hv',
        F: 'mekanism:ingot_refined_glowstone'
    })
    e.shaped('gtceu:hv_glimmer_collector', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:hv_electric_pump',
        B: 'gtceu:magnetic_steel_plate',
        C: 'gtceu:hv_electric_motor',
        D: 'gtceu:hv_machine_hull',
        E: '#gtceu:circuits/ev',
        F: 'mekanism:ingot_refined_glowstone'
    })
    e.shaped('gtceu:ev_glimmer_collector', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:ev_electric_pump',
        B: 'gtceu:magnetic_steel_plate',
        C: 'gtceu:ev_electric_motor',
        D: 'gtceu:ev_machine_hull',
        E: '#gtceu:circuits/ev',
        F: 'gtceu:ev_field_generator'
    })
    e.shaped('gtceu:assembly_line', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtnn:zpm_wrap_circuit',
        B: 'gtceu:iv_robot_arm',
        C: 'gtnn:luv_wrap_circuit',
        D: 'gtceu:assembly_line_casing'
    })
    e.shaped('entangled:item', [
        ' AB',
        ' CA',
        'C  '
    ], {
        A: 'minecraft:ender_eye',
        B: 'botania:mana_diamond',
        C: 'gtceu:stone_rod'
    })
    e.shaped('kubejs:wood_upgrade', [
        'ABA',
        'ACA',
        'AAA'
    ], {
        A: 'kubejs:wood_ingot',
        B: 'kubejs:wood_block',
        C: 'minecraft:chest'
    })
    e.shaped('kubejs:bronze_upgrade', [
        'ABA',
        'ACA',
        'AAA'
    ], {
        A: 'gtceu:bronze_ingot',
        B: 'gtceu:bronze_block',
        C: 'kubejs:wood_upgrade'
    })
    e.shaped('kubejs:steel_upgrade', [
        'ABA',
        'ACA',
        'AAA'
    ], {
        A: 'mekanism:ingot_steel',
        B: 'gtceu:steel_block',
        C: 'kubejs:bronze_upgrade'
    })
    e.shaped('kubejs:aluminium_upgrade', [
        'ABA',
        'ACA',
        'AAA'
    ], {
        A: 'gtceu:aluminium_ingot',
        B: 'gtceu:aluminium_block',
        C: 'kubejs:steel_upgrade'
    })
    e.shaped('kubejs:stainless_upgrade', [
        'ABA',
        'ACA',
        'AAA'
    ], {
        A: 'gtceu:stainless_steel_ingot',
        B: 'gtceu:stainless_steel_block',
        C: 'kubejs:aluminium_upgrade'
    })
    e.shaped('kubejs:titanium_upgrade', [
        'ABA',
        'ACA',
        'AAA'
    ], {
        A: 'gtceu:titanium_ingot',
        B: 'gtceu:titanium_block',
        C: 'kubejs:stainless_upgrade'
    })
    e.shaped('kubejs:tungsten_steel_upgrade', [
        'ABA',
        'ACA',
        'AAA'
    ], {
        A: 'gtceu:tungsten_steel_ingot',
        B: 'gtceu:tungsten_steel_block',
        C: 'kubejs:titanium_upgrade'
    })
    e.shaped('minecraft:lever', [
        ' A ',
        ' B ',
        ' C '
    ], {
        A: 'gtceu:stone_rod',
        B: 'gtceu:cinnabar_dust',
        C: 'minecraft:cobblestone'
    })
    e.shaped('4x minecraft:lever', [
        ' A ',
        ' B ',
        ' C '
    ], {
        A: 'gtceu:treated_wood_rod',
        B: 'minecraft:redstone',
        C: 'minecraft:smooth_stone'
    })
    e.shaped('flopper:flopper', [
        'ABA',
        'ACA',
        'DAE'
    ], {
        A: 'gtceu:wrought_iron_plate',
        B: 'gtceu:wood_drum',
        C: 'gtceu:small_bronze_gear',
        D: '#gtceu:tools/crafting_wrenches',
        E: '#gtceu:tools/crafting_hammers'
    })
    e.shaped('8x tconstruct:pattern', [
        'AA ',
        'BB ',
        'AA '
    ], {
        A: 'kubejs:wood_ingot',
        B: 'gtceu:stone_rod'
    })
    e.shaped('minecraft:diamond_ore', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'minecraft:diamond',
        B: 'minecraft:cobblestone',
        C: 'minecraft:diamond_block'
    })
    e.shaped('botania:apothecary_default', [
        'AAA',
        ' B ',
        'ABA'
    ], {
        A: 'botania:livingrock_slab',
        B: 'botania:livingrock_wall'
    })
    e.shaped('ironfurnaces:augment_speed', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:brass_plate',
        B: 'minecraft:redstone',
        C: 'minecraft:paper',
        D: 'gtceu:steel_plate'
    })
    e.shaped('ironfurnaces:augment_factory', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:bronze_plate',
        B: 'minecraft:redstone',
        C: 'minecraft:paper',
        D: 'ae2:basic_card'
    })
    e.shaped('ironfurnaces:augment_fuel', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:iron_plate',
        B: 'minecraft:redstone',
        C: 'minecraft:paper',
        D: 'mekanism:dust_diamond'
    })
    e.shaped('ironfurnaces:augment_blasting', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'minecraft:blast_furnace',
        B: 'minecraft:redstone',
        C: 'gtceu:steel_plate',
        D: 'ironfurnaces:augment_speed'
    })
    e.shaped('botania:travel_belt', [
        'ABC',
        'BDE',
        'FBG'
    ], {
        A: 'botania:rune_earth',
        B: 'botania:manasteel_ingot',
        C: 'botania:rune_sloth',
        D: 'botania:mana_powder',
        E: 'botania:mana_diamond',
        F: 'botania:rune_envy',
        G: 'botania:rune_air'
    })
    e.shaped('gtceu:flocculation_purification_unit', [
        'ABA',
        'CDC',
        'EFG'
    ], {
        A: 'gtceu:ev_machine_hull',
        B: 'gtceu:item_filter',
        C: 'gtceu:dense_tungsten_steel_plate',
        D: 'gtceu:double_hssg_plate',
        E: 'gtceu:large_autoclave',
        F: 'gtceu:quantum_eye',
        G: 'gtceu:large_solidifier'
    })
    e.shaped('tgears:propeller_cast', [
        '  A',
        ' B ',
        'C  '
    ], {
        A: '#gtceu:tools/crafting_hammers',
        B: 'gtceu:gold_plate',
        C: '#gtceu:tools/crafting_wire_cutters'
    })
    e.shaped('pylons:potion_filter', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:titanium_bolt',
        B: 'gtceu:dense_obsidian_plate',
        C: 'gtceu:double_titanium_nitride_ceramic_plate',
        D: 'ae2:advanced_card',
        E: 'gtceu:black_bronze_screw',
        F: 'minecraft:ender_eye'
    })
    e.shaped('superflatcore:structure_detect', [
        ' A ',
        'BCD',
        ' E '
    ], {
        A: '#gtceu:circuits/ulv',
        B: 'minecraft:blue_dye',
        C: 'gtmthings:advanced_terminal',
        D: 'minecraft:red_dye',
        E: 'minecraft:lever'
    })
    e.shaped('mekanism:hazmat_mask', [
        'ABA',
        'C C',
        '   '
    ], {
        A: 'gtceu:double_lead_plate',
        B: 'gtceu:polyethylene_block',
        C: 'gtceu:double_stainless_steel_plate'
    })
    e.shaped('mekanism:hazmat_gown', [
        'A A',
        'ABA',
        'CDC'
    ], {
        A: 'gtceu:double_stainless_steel_plate',
        B: 'gtceu:polyethylene_block',
        C: 'gtceu:double_lead_plate',
        D: 'gtceu:double_titanium_nitride_ceramic_plate'
    })
    e.shaped('mekanism:hazmat_pants', [
        'ABA',
        'C C',
        'D D'
    ], {
        A: 'gtceu:double_titanium_nitride_ceramic_plate',
        B: 'gtceu:polyethylene_block',
        C: 'gtceu:double_lead_plate',
        D: 'gtceu:double_stainless_steel_plate'
    })
    e.shaped('mekanism:hazmat_boots', [
        '   ',
        'A A',
        'B B'
    ], {
        A: 'gtceu:double_lead_plate',
        B: 'gtceu:double_stainless_steel_plate'
    })
    e.shaped('mekanism:dynamic_valve', [
        'A A',
        ' B ',
        'A A'
    ], {
        A: 'mekanism:dynamic_tank',
        B: '#gtceu:circuits/ulv'
    })
    e.shaped('sophisticatedbackpacks:upgrade_base', [
        'ABC',
        'DED',
        'CBA'
    ], {
        A: 'gtceu:bronze_plate',
        B: 'gtceu:steel_rod',
        C: 'minecraft:orange_dye',
        D: 'gtceu:iron_rod',
        E: 'minecraft:paper'
    })
    e.shaped('botania:crafting_halo', [
        'ABC',
        'DED',
        'CBA'
    ], {
        A: 'botania:mana_powder',
        B: 'tconstruct:pig_iron_ingot',
        C: 'botania:mana_diamond',
        D: 'gtceu:long_manasteel_rod',
        E: 'minecraft:crafting_table'
    })
    e.shaped('botania:open_bucket', [
        'A B',
        'CDC',
        ' C '
    ], {
        A: '#gtceu:tools/crafting_hammers',
        B: '#gtceu:tools/crafting_wire_cutters',
        C: 'tconstruct:pig_iron_ingot',
        D: 'botania:mana_void'
    })
    e.shaped('ars_nouveau:enchanting_apparatus', [
        'ABA',
        'ACA',
        'ABA'
    ], {
        A: 'gtceu:magical_gold_ingot',
        B: 'ars_nouveau:sourcestone',
        C: 'botania:mana_diamond_block'
    })
    e.shaped('botania:mana_ring', [
        'ABC',
        'BDB',
        'CBE'
    ], {
        A: 'botania:mana_diamond',
        B: 'tconstruct:pig_iron_nugget',
        C: 'gtceu:manasteel_rod',
        D: 'botania:mana_tablet',
        E: 'gtceu:magical_gold_nugget'
    })
    e.shaped('botania:open_crate', [
        'AAA',
        'A A',
        'A A'
    ], {
        A: 'gtceu:treated_wood_planks'
    })
    e.shaped('ars_nouveau:arcane_core', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:magical_gold_ingot',
        B: 'ars_nouveau:source_gem_block',
        C: 'gtceu:long_electrum_rod',
        D: 'botania:mana_diamond_block'
    })
    e.shaped('occultism:candle_white', [
        ' A ',
        ' B ',
        '   '
    ], {
        A: 'gtceu:treated_wood_rod',
        B: 'occultism:tallow'
    })
    e.shaped('embers:alchemy_pedestal', [
        'A A',
        'BCB',
        'DED'
    ], {
        A: 'gtceu:dawnstone_plate',
        B: 'embers:dawnstone_ingot',
        C: 'embers:ember_crystal',
        D: 'embers:caminite_bricks',
        E: 'botania:mana_diamond_block'
    })
    e.shaped('64x cable_facades:directional_facade', [
        'A A',
        ' B ',
        'A A'
    ], {
        A: 'create:andesite_alloy',
        B: 'create:andesite_alloy_block'
    })
    e.shaped('16x cable_facades:facade', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'create:andesite_alloy',
        B: 'create:andesite_alloy_block'
    })
    e.shaped('botania:sextant', [
        ' AB',
        'CBA',
        'CCB'
    ], {
        A: 'gtceu:manasteel_rod',
        B: 'gtceu:treated_wood_rod',
        C: 'gtceu:long_manasteel_rod'
    })
    e.shaped('botania:exchange_rod', [
        ' AB',
        ' CA',
        'C  '
    ], {
        A: 'ars_nouveau:manipulation_essence',
        B: 'botania:rune_sloth',
        C: 'gtceu:treated_wood_rod'
    })
    e.shaped('2x botania:thorn_chakram', [
        'ABC',
        'BDB',
        'CBE'
    ], {
        A: 'ars_nouveau:air_essence',
        B: 'tconstruct:pig_iron_ingot',
        C: 'gtceu:magical_gold_nugget',
        D: 'gtceu:magical_gold_ingot',
        E: 'ars_nouveau:manipulation_essence'
    })
    e.shaped('minecraft:cobweb', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'ars_nouveau:magebloom_fiber',
        B: 'botania:mana_string'
    })
    e.shaped('botania:glass_pickaxe', [
        'ABA',
        'BCB',
        'BDB'
    ], {
        A: 'botania:mana_glass',
        B: 'tconstruct:silky_cloth',
        C: 'gtceu:treated_wood_rod',
        D: 'botania:mana_diamond'
    })
    e.shaped('4x botania:phantom_ink', [
        'ABA',
        'CDC',
        'CEC'
    ], {
        A: 'minecraft:black_dye',
        B: 'gtceu:magical_gold_ingot',
        C: 'botania:vial',
        D: 'technicalflowers:mana_bucket',
        E: 'botania:mana_pearl'
    })
    e.shaped('ars_nouveau:blank_parchment', [
        'ABC',
        ' BD',
        ' AE'
    ], {
        A: 'tconstruct:silky_cloth',
        B: 'minecraft:paper',
        C: 'occultism:awakened_feather',
        D: 'occultism:purified_ink',
        E: 'ars_nouveau:manipulation_essence'
    }).keepIngredient({ item: 'occultism:awakened_feather' }).replaceIngredient({ item: 'occultism:purified_ink' }, 'minecraft:glass_bottle')
    e.shaped('create:goggles', [
        '   ',
        'ABA',
        'C C'
    ], {
        A: '#forge:glass_panes/colorless',
        B: 'gtceu:electrum_plate',
        C: 'gtceu:long_electrum_rod'
    })
    e.shaped('occultism:spirit_attuned_pickaxe_head', [
        ' A ',
        'ABA',
        '   '
    ], {
        A: 'occultism:spirit_attuned_gem',
        B: '#gtceu:tools/crafting_files'
    })
    e.shaped('botania:mana_pylon', [
        'ABA',
        'CDC',
        'CBC'
    ], {
        A: 'botania:rune_mana',
        B: 'ars_nouveau:source_gem_block',
        C: 'kubejs:magical_gold_ingot',
        D: 'occultism:spirit_attuned_gem'
    })
    e.shaped('embers:archaic_light', [
        ' A ',
        'BCB',
        ' B '
    ], {
        A: 'occultism:otherstone_frame',
        B: 'occultism:otherstone',
        C: 'embers:ember_crystal_cluster'
    })
    e.shaped('botania:terra_plate', [
        'AAA',
        'BCD',
        'EFG'
    ], {
        A: 'botania:mana_diamond_block',
        B: 'ars_nouveau:manipulation_essence',
        C: 'botania:mana_pearl',
        D: 'ars_nouveau:water_essence',
        E: 'ars_nouveau:fire_essence',
        F: 'ars_nouveau:earth_essence',
        G: 'ars_nouveau:air_essence'
    })
    e.shaped('ars_nouveau:ritual_wilden_summon', [
        'ABA',
        'CDE',
        'AFA'
    ], {
        A: 'botania:terrasteel_nugget',
        B: 'ars_nouveau:fire_essence',
        C: 'ars_nouveau:water_essence',
        D: 'ars_nouveau:blank_parchment',
        E: 'ars_nouveau:air_essence',
        F: 'ars_nouveau:earth_essence'
    })
    e.shaped('ars_nouveau:ritual_wilden_summon', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'botania:terrasteel_nugget',
        B: 'ars_nouveau:conjuration_essence',
        C: 'ars_nouveau:blank_parchment'
    })
    e.shaped('ars_nouveau:ritual_brazier', [
        'ABC',
        'DED',
        'FDF'
    ], {
        A: 'botania:rune_wrath',
        B: 'ars_nouveau:fire_essence',
        C: 'botania:rune_pride',
        D: 'kubejs:magical_gold_ingot',
        E: 'ars_nouveau:source_gem_block',
        F: 'minecraft:amethyst_shard'
    })
    e.shaped('8x conveyor_belt_plus:belt', [
        '   ',
        'ABA',
        '   '
    ], {
        A: 'gtceu:bronze_ingot',
        B: 'create:belt_connector'
    })
    e.shaped('8x conveyor_belt_plus:advanced_belt', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'conveyor_belt_plus:belt',
        B: 'mekanism:alloy_reinforced'
    })
    e.shaped('8x conveyor_belt_plus:ultimate_belt', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'conveyor_belt_plus:advanced_belt',
        B: 'mekanism:alloy_atomic'
    })
    e.shaped('4x conveyor_belt_plus:item_chute', [
        'ABA',
        'ACA',
        ' D '
    ], {
        A: 'gtceu:steel_plate',
        B: '#gtceu:tools/crafting_hammers',
        C: 'mekanism:alloy_infused',
        D: '#gtceu:tools/crafting_wrenches'
    })
    e.shaped('4x conveyor_belt_plus:advanced_item_chute', [
        'ABA',
        'ACA',
        '   '
    ], {
        A: 'conveyor_belt_plus:item_chute',
        B: 'ae2:basic_card',
        C: 'mekanism:alloy_reinforced'
    })
    e.shaped('4x conveyor_belt_plus:ultimate_item_chute', [
        'ABA',
        'ACA',
        '   '
    ], {
        A: 'conveyor_belt_plus:advanced_item_chute',
        B: 'ae2:advanced_card',
        C: 'mekanism:alloy_atomic'
    })
    e.shaped('conveyor_belt_plus:conveyor_support', [
        'AAA',
        ' A ',
        'BBB'
    ], {
        A: 'mekanism:ingot_steel',
        B: 'gtceu:steel_plate'
    })
    e.shaped('4x conveyor_belt_plus:fluid_chute', [
        'ABA',
        'ACA',
        ' D '
    ], {
        A: 'minecraft:bucket',
        B: '#gtceu:tools/crafting_hammers',
        C: 'mekanism:alloy_infused',
        D: '#gtceu:tools/crafting_wrenches'
    })
    e.shaped('4x conveyor_belt_plus:advanced_fluid_chute', [
        'ABA',
        'ACA',
        '   '
    ], {
        A: 'conveyor_belt_plus:fluid_chute',
        B: 'ae2:basic_card',
        C: 'mekanism:alloy_reinforced'
    })
    e.shaped('4x conveyor_belt_plus:ultimate_fluid_chute', [
        'ABA',
        'ACA',
        '   '
    ], {
        A: 'conveyor_belt_plus:advanced_fluid_chute',
        B: 'ae2:advanced_card',
        C: 'mekanism:alloy_atomic'
    })
    e.shaped('2x conveyor_belt_plus:advanced_universal_chute', [
        ' A ',
        'BCB',
        '   '
    ], {
        A: 'ae2:basic_card',
        B: 'conveyor_belt_plus:universal_chute',
        C: 'mekanism:alloy_reinforced'
    })
    e.shaped('2x conveyor_belt_plus:ultimate_universal_chute', [
        ' A ',
        'BCB',
        '   '
    ], {
        A: 'ae2:advanced_card',
        B: 'conveyor_belt_plus:advanced_universal_chute',
        C: 'mekanism:alloy_atomic'
    })
    e.shaped('conveyor_belt_plus:splitter', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:steel_plate',
        B: 'minecraft:hopper',
        C: 'flopper:flopper',
        D: 'gtceu:bronze_ingot'
    })
    e.shaped('occultism:magic_lamp_empty', [
        'ABC',
        'CDC',
        'ECF'
    ], {
        A: 'botania:rune_greed',
        B: 'occultism:iesnium_ingot',
        C: 'gtceu:silver_ingot',
        D: 'botania:terrasteel_ingot',
        E: 'ars_nouveau:manipulation_essence',
        F: 'ars_nouveau:earth_essence'
    })
    e.shaped('botania:spark', [
        ' A ',
        'BCB',
        ' A '
    ], {
        A: 'gtceu:caminite_brick_dust',
        B: 'botania:mana_powder',
        C: 'botania:mana_pearl'
    })
    e.shaped('occultism:brush', [
        'AAA',
        'BCD',
        '   '
    ], {
        A: 'gtceu:treated_wood_planks',
        B: 'ars_nouveau:water_essence',
        C: 'ars_nouveau:manipulation_essence',
        D: 'gtceu:treated_wood_slab'
    })
    e.shaped('botania:tornado_rod', [
        ' AB',
        ' CA',
        'D  '
    ], {
        A: 'gtceu:wood_corundum_gem',
        B: 'botania:rune_air',
        C: 'gtceu:treated_wood_rod',
        D: 'ars_nouveau:manipulation_essence'
    })
    e.shaped('botania:hourglass', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'kubejs:magical_gold_ingot',
        B: 'botania:mana_glass',
        C: 'mekanism:enriched_redstone',
        D: 'botania:manasteel_ingot'
    })
    e.shaped('botania:lens_normal', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'botania:mana_powder',
        B: 'gtceu:manasteel_rod',
        C: 'botania:mana_glass_pane'
    })
    e.shaped('minecraft:item_frame', [
        'AAA',
        'ABA',
        'ACA'
    ], {
        A: 'gtceu:stone_rod',
        B: 'minecraft:paper',
        C: 'minecraft:slime_ball'
    })
    e.shaped('superflatcore:steel_component_assembly_line', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:lv_robot_arm',
        B: 'gtnn:lv_wrap_circuit',
        C: 'gtceu:double_invar_plate',
        D: 'gtceu:lv_machine_hull',
        E: 'gtceu:lv_conveyor_module',
        F: 'gtceu:lv_electric_pump'
    })
    e.shaped('embers:tinker_lens', [
        'ABC',
        'DEB',
        'ABF'
    ], {
        A: 'gtceu:wrought_iron_screw',
        B: 'gtceu:lead_rod',
        C: '#gtceu:tools/crafting_hammers',
        D: 'gtceu:long_wrought_iron_rod',
        E: '#forge:glass_panes/colorless',
        F: '#gtceu:tools/crafting_screwdrivers'
    })
    e.shaped('toolbelt:belt', [
        ' A ',
        'ABA',
        'CAC'
    ], {
        A: 'gtceu:long_annealed_copper_rod',
        B: '#gtceu:tools/crafting_hammers',
        C: 'toolbelt:pouch'
    })
    e.shaped('toolbelt:pouch', [
        'ABA',
        'CCB',
        'ABA'
    ], {
        A: 'gtceu:steel_bolt',
        B: 'gtceu:double_dawnstone_plate',
        C: 'gtceu:gold_bolt'
    })
    e.shaped('ulvcovm:ulv_conveyor_module', [
        'A A',
        'BCB',
        'A A'
    ], {
        A: 'gtceu:lead_single_cable',
        B: 'ulvcovm:ulv_electric_motor',
        C: 'create:belt_connector'
    })
    e.shaped('ulvcovm:ulv_electric_motor', [
        'ABC',
        'BDB',
        'CBA'
    ], {
        A: 'gtceu:lead_double_wire',
        B: 'gtceu:tin_single_wire',
        C: 'gtceu:copper_rod',
        D: 'gtceu:magnetic_iron_rod'
    })
    e.shaped('superflatcore:large_coke_oven', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'gtceu:long_invar_rod',
        B: 'gtceu:double_steel_plate',
        C: 'gtceu:coke_oven'
    })
    e.shaped('minecraft:blast_furnace', [
        'AAA',
        'ABA',
        'CCC'
    ], {
        A: 'gtceu:steel_plate',
        B: 'minecraft:furnace',
        C: 'minecraft:smooth_stone'
    })
    e.shaped('buildinggadgets2:template_manager', [
        'ABC',
        'DEF',
        'DED'
    ], {
        A: 'gtceu:lv_emitter',
        B: '#gtceu:circuits/lv',
        C: 'gtceu:lv_sensor',
        D: 'mekanism:ingot_steel',
        E: 'minecraft:iron_trapdoor',
        F: 'gtceu:computer_monitor_cover'
    })
    e.shaped('buildinggadgets2:gadget_building', [
        'ABA',
        'CDE',
        'AFA'
    ], {
        A: 'gtceu:double_wrought_iron_plate',
        B: 'gtceu:computer_monitor_cover',
        C: 'gtceu:diamond_gear',
        D: '#gtceu:circuits/lv',
        E: 'embers:caminite_button',
        F: 'gtceu:lv_power_unit'
    })
    e.shaped('buildinggadgets2:gadget_exchanging', [
        'ABA',
        'CDE',
        'AFA'
    ], {
        A: 'gtceu:double_wrought_iron_plate',
        B: 'gtceu:computer_monitor_cover',
        C: 'gtceu:diamond_grinding_head',
        D: '#gtceu:circuits/lv',
        E: 'embers:caminite_button',
        F: 'gtceu:lv_power_unit'
    })
    e.shaped('buildinggadgets2:gadget_copy_paste', [
        'ABA',
        'CDE',
        'AFA'
    ], {
        A: 'gtceu:double_wrought_iron_plate',
        B: 'gtceu:computer_monitor_cover',
        C: 'gtceu:data_stick',
        D: '#gtceu:circuits/lv',
        E: 'embers:caminite_button',
        F: 'gtceu:lv_power_unit'
    })
    e.shaped('buildinggadgets2:gadget_destruction', [
        'ABA',
        'CDE',
        'AFA'
    ], {
        A: 'gtceu:double_wrought_iron_plate',
        B: 'gtceu:computer_monitor_cover',
        C: 'gtceu:diamond_drill_head',
        D: '#gtceu:circuits/lv',
        E: 'embers:caminite_button',
        F: 'gtceu:lv_power_unit'
    })
    e.shaped('create_hypertube:hypertube_funnel', [
        ' A ',
        ' B ',
        ' C '
    ], {
        A: 'gtceu:brass_plate',
        B: 'create_hypertube:hypertube',
        C: 'gtceu:rubber_plate'
    })
    e.shaped('create_hypertube:hypertube_funnel', [
        ' A ',
        ' B ',
        ' C '
    ], {
        A: 'gtceu:brass_plate',
        B: 'create_hypertube:hypertube',
        C: 'gtceu:styrene_butadiene_rubber_plate'
    })
    e.shaped('create_hypertube:hypertube_funnel', [
        ' A ',
        ' B ',
        ' C '
    ], {
        A: 'gtceu:brass_plate',
        B: 'create_hypertube:hypertube',
        C: 'gtceu:styrene_butadiene_rubber_plate'
    })
    e.shaped('mekanism:electrolytic_core', [
        'ABA',
        'CBC',
        'DED'
    ], {
        A: 'gtceu:glass_tube',
        B: 'gtceu:double_steel_plate',
        C: 'gtceu:graphite_dust',
        D: 'gtceu:fine_copper_wire',
        E: 'gtceu:red_alloy_rod'
    })
    e.shaped('occultism:sacrificial_bowl', [
        'ABA',
        'AAA',
        '   '
    ], {
        A: 'minecraft:stone',
        B: 'minecraft:echo_shard'
    })
    e.shaped('superflatcore:angel_block', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'botania:mana_diamond',
        B: 'gtceu:tempered_glass',
        C: 'gtceu:lv_field_generator'
    })
    e.shaped('gtceu:mv_ae_assembler', [
        'ABC',
        'DED',
        'FBC'
    ], {
        A: 'gtceu:mv_robot_arm',
        B: 'gtceu:mv_field_generator',
        C: 'gtceu:mv_emitter',
        D: 'gtceu:certus_quartz_plate',
        E: 'gtceu:mv_machine_hull',
        F: 'gtceu:mv_conveyor_module'
    })
    e.shaped('gtceu:lv_ae_assembler', [
        'ABC',
        'DED',
        'FBC'
    ], {
        A: 'gtceu:lv_robot_arm',
        B: 'gtceu:lv_field_generator',
        C: 'gtceu:lv_emitter',
        D: 'gtceu:certus_quartz_plate',
        E: 'gtceu:lv_machine_hull',
        F: 'gtceu:lv_conveyor_module'
    })
    e.shaped('gtceu:hv_ae_assembler', [
        'ABC',
        'DED',
        'FBC'
    ], {
        A: 'gtceu:hv_robot_arm',
        B: 'gtceu:hv_field_generator',
        C: 'gtceu:hv_emitter',
        D: 'gtceu:certus_quartz_plate',
        E: 'gtceu:hv_machine_hull',
        F: 'gtceu:hv_conveyor_module'
    })
    e.shaped('gtceu:ev_ae_assembler', [
        'ABC',
        'DED',
        'FBC'
    ], {
        A: 'gtceu:ev_robot_arm',
        B: 'gtceu:ev_field_generator',
        C: 'gtceu:ev_emitter',
        D: 'gtceu:certus_quartz_plate',
        E: 'gtceu:ev_machine_hull',
        F: 'gtceu:ev_conveyor_module'
    })
    e.shaped('industrial_platform:fill_adjuster', [
        ' AB',
        ' BA',
        'C  '
    ], {
        A: 'gtceu:iron_bolt',
        B: 'gtceu:stone_rod',
        C: 'gtceu:sapphire_rod'
    })
    e.shaped('create:copper_backtank', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'create:andesite_alloy',
        B: 'create:shaft',
        C: 'gtceu:double_annealed_copper_plate',
        D: 'gtceu:bronze_drum',
        E: 'gtceu:steel_screw',
        F: 'gtceu:annealed_copper_plate'
    })
    e.shaped('superflatcore:large_rocket_engine', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'gtceu:iv_electric_piston',
        B: '#gtceu:circuits/luv',
        C: 'gtceu:ev_field_generator',
        D: 'gtceu:large_combustion_engine',
        E: 'gtceu:maraging_steel_350_gear',
        F: 'gtceu:platinum_octal_cable'
    })
    e.shaped('2x superflatcore:inconel_reinforced_casing', [
        'ABA',
        'CDC',
        'BEB'
    ], {
        A: 'gtceu:double_niobium_titanium_plate',
        B: 'gtceu:inconel_792_gear',
        C: 'gtceu:nichrome_rod',
        D: 'gtceu:robust_machine_casing',
        E: 'gtceu:long_tungsten_steel_rod'
    })
    e.shaped('superflatcore:air_intake_hatch', [
        'ABA',
        'ACA',
        'DED'
    ], {
        A: 'gtceu:redstone_plate',
        B: 'superflatcore:advanced_air_intake_cover',
        C: 'gtceu:ev_input_hatch',
        D: '#gtceu:circuits/ev',
        E: 'gtceu:assembly_line_grating'
    })
    e.shaped('superflatcore:extreme_air_intake_hatch', [
        'ABA',
        'ACA',
        'DED'
    ], {
        A: 'gtceu:dragon_plate',
        B: 'superflatcore:elite_air_intake_cover',
        C: 'gtceu:luv_input_hatch',
        D: '#gtceu:circuits/luv',
        E: 'gtceu:assembly_line_grating'
    })
    e.shaped('2x superflatcore:turbodyne_casing', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'gtceu:uranium_rod',
        B: 'gtceu:titanium_gear',
        C: 'gtceu:stainless_steel_normal_fluid_pipe',
        D: 'gtceu:stable_machine_casing'
    })
    e.shaped('gtmthings:ulv_huge_item_import_bus', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'gtceu:wrought_iron_plate',
        B: '#gtceu:circuits/ulv',
        C: 'ulvcovm:ulv_conveyor_module',
        D: 'gtceu:ulv_input_bus',
        E: 'gtceu:bronze_crate'
    })
    e.shaped('superflatcore:mechanical_mixing_tank', [
        'ABA',
        'CDC',
        'EBE'
    ], {
        A: 'gtceu:potin_gear',
        B: 'gtceu:hv_electric_motor',
        C: '#gtceu:circuits/mv',
        D: 'gtceu:hv_machine_hull',
        E: 'gtceu:gold_single_cable'
    })
})