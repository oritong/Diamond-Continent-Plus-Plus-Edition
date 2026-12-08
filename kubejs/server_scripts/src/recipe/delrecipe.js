// priority: 99
ServerEvents.recipes(e => {
    banthings.forEach(Item => {
        e.remove({ output: Item })
    })
    banlists.forEach(Lists => {
        e.remove({ id: Lists })
    })
    e.remove({ type: 'gtceu:primitive_blast_furnace' })
    e.remove({ not: { id: 'mekanism:metallurgic_infusing/alloy/infused' }, output: 'mekanism:alloy_infused' })
    e.remove({ type: 'createaddition:rolling' })
    e.remove({ type: 'create:cutting' })
    e.remove({ type: 'mekanism:crushing' })
    e.remove({ type: 'replication:matter_value' })
    e.remove({ not: { type: 'gtceu:cutter' }, output: 'gtceu:alumina_ceramic_plate' })
    e.remove({ not: { type: 'gtceu:cutter' }, output: 'gtceu:titanium_nitride_ceramic_plate' })
    e.remove({ not: { type: 'gtceu:cutter' }, output: 'gtceu:tungsten_tetraboride_ceramic_plate' })
    e.remove({ type: 'botania:mana_infusion' })
    e.remove({ type: 'mekanism:chemical_infusing' })
    e.remove({ type: 'mekanism:injecting' })
    e.remove({ type: 'mekanism:rotary' })
    e.remove({ type: 'mekanism:reaction' })
    e.remove({ type: 'minecraft:crafting_shaped', output: 'gtceu:lv_conveyor_module' })
    e.remove({ type: 'minecraft:crafting_shaped', output: 'gtceu:mv_conveyor_module' })
    e.remove({ type: 'minecraft:crafting_shaped', output: 'gtceu:hv_conveyor_module' })
    e.remove({ type: 'minecraft:crafting_shaped', output: 'gtceu:ev_conveyor_module' })
    e.remove({ type: 'mekanism:metallurgic_infusing' })
    e.remove({ type: 'cmr:block_spouting' })
    e.remove({ type: 'mekanism:nucleosynthesizing' })
    e.remove({ type: 'ifeu:arcane_dragon_egg_forging' })
    e.remove({ type: 'ifeu:precision_shaped' })
    e.remove({ type: 'ifeu:precision_shapeless' })
    e.remove({ type: 'ifeu:shaped' })
    e.remove({ type: 'ifeu:shapeless' })
    e.remove({ type: 'industrialforegoing:fluid_extractor' })
    e.remove({ type: 'industrialforegoing:laser_drill_ore' })
    e.remove({ type: 'industrialforegoing:stonework_generate' })
    e.remove({ type: 'mekanism:crystallizing' })
    e.remove({ type: 'mekmm:planting' })
    e.remove({ type: 'mekmm:recycler' })
    e.remove({ type: 'mekmm:stamper' })
    e.remove({ type: 'mekanism:infusion_conversion' })
    e.remove({ type: 'mekanism:energy_conversion' })
    e.remove({ type: 'mekanism:gas_conversion' })
    e.remove({ type: 'mekanism:enriching' })
    e.remove({ type: 'mekanism:separating' })
    e.remove({ type: 'mekanism:oxidizing' })
    e.remove({ type: 'mekanism:painting' })
    e.remove({ type: 'mekanism:pigment_mixing' })
    e.remove({ type: 'mekanism:pigment_extracting' })
    e.remove({ type: 'mekanism:sawing' })
    e.remove({ type: 'mekanism:activating' })
    e.remove({ type: 'botania:orechid' })
    e.remove({ id: 'occultism:ritual/summon_foliot_otherstone_trader' })
    e.remove({ id: 'occultism:ritual/summon_foliot_sapling_trader' })
    e.remove({ id: 'occultism:ritual/craft_stable_wormhole' })
    e.remove({ id: 'occultism:ritual/craft_infused_pickaxe' })
    e.remove({ id: 'occultism:ritual/craft_stabilizer_tier1' })
    e.remove({ id: 'occultism:ritual/craft_miner_foliot_unspecialized' })
    e.remove({ id: 'ars_nouveau:imbuement_manipulation_essence' })
    e.remove({ input: 'tconstruct:debris_nugget' })
})
let tconstruct_melting_whitelist = [
    "rose_gold"
]
ServerEvents.recipes(e => {

    let allowed_dust = []


    // 获取所有普通熔炉可以烧成锭的粉
    e.forEachRecipe({ type: "minecraft:smelting" }, r => {

        try {

            let j = JSON.parse(String(r.json))

            let ingredient = j.ingredient
            let result = j.result

            if (!ingredient || !ingredient.tag)
                return


            let match = ingredient.tag.match(/dusts\/(.+)/)

            if (!match)
                return


            let material = match[1]


            // 检查输出是否为对应锭
            if (
                result.includes(material + "_ingot")
            ) {
                allowed_dust.push(material)
            }


        } catch (err) { }

    })


    console.log("Allowed dust: " + allowed_dust)


    // 删除非法匠魂熔炼
    e.forEachRecipe({ type: "tconstruct:melting" }, r => {

        try {

            let j = JSON.parse(String(r.json))

            let ingredient = j.ingredient

            if (!ingredient || !ingredient.tag)
                return


            let match = ingredient.tag.match(/dusts\/(.+)/)

            if (!match)
                return


            let material = match[1]


            // 白名单
            if (tconstruct_melting_whitelist.includes(material))
                return


            // 不存在粉烧锭
            if (!allowed_dust.includes(material)) {

                console.log(
                    "Remove TConstruct melting: "
                    + r.getId()
                    + " dusts/" + material
                )

                e.remove({
                    id: r.getId()
                })
            }


        } catch (err) { }

    })

})
let banthings = [
    'botania:apothecary_plains',
    'botania:pure_daisy',
    'botania:mana_spreader',
    'botania:mana_void',
    'embers:caminite_blend',
    'embers:caminite_brick',
    'embers:raw_caminite_plate',
    'embers:caminite_plate',
    'tconstruct:crafting_station',
    'embers:ancient_codex',
    'ars_nouveau:source_jar',
    'gtceu:coke_oven_bricks',
    'gtceu:compressed_coke_clay',
    'gtceu:coke_oven_brick',
    'embers:ember_bore',
    'gtceu:pump_hatch',
    'gtceu:primitive_pump',
    'gtceu:pump_deck',
    'minecraft:barrel',
    'minecraft:chest',
    'ars_nouveau:archwood_chest',
    'avaritia:compressed_chest',
    'ars_nouveau:volcanic_sourcelink',
    'industrialforegoing:pitiful_generator',
    'industrialforegoing:latex_processing_unit',
    'create:belt_connector',
    'create:large_water_wheel',
    'create:water_wheel',
    'create:andesite_casing',
    'gtceu:infused_alloy_nugget',
    'gtceu:tiny_infused_alloy_dust',
    'gtceu:infused_alloy_dust',
    'gtceu:small_infused_alloy_dust',
    'gtceu:infused_alloy_block',
    'industrialforegoing:dissolution_chamber',
    'create:encased_fan',
    'create:mechanical_press',
    'gtceu:caminite_brick_block',
    'pipez:item_pipe',
    'pipez:fluid_pipe',
    'pipez:energy_pipe',
    'gtceu:powderbarrel',
    'pneumaticcraft:pressure_chamber_interface',
    'pneumaticcraft:pressure_chamber_wall',
    'pneumaticcraft:pressure_chamber_valve',
    'pneumaticcraft:pressure_chamber_glass',
    'create:millstone',
    'create:mechanical_mixer',
    'gtceu:brick_wooden_form',
    'create:cogwheel',
    'create:large_cogwheel',
    'mekanism:enrichment_chamber',
    'mekanism:metallurgic_infuser',
    'create:item_drain',
    'create:spout',
    'create:copper_casing',
    'minecraft:smithing_table',
    'create:super_glue',
    'replication:replication_terminal',
    'replication:matter_network_pipe',
    'botania:alchemy_catalyst',
    'replication:replicator',
    'replication:disintegrator',
    'replication:identification_chamber',
    'replication:matter_tank',
    'replication:chip_storage',
    'replication:memory_chip',
    "angelring:angel_ring",
    "mekanism:elite_control_circuit",
    '#gtceu:tools/crafting_mallets',
    "gtceu:wood_mallet",
    "gtceu:styrene_butadiene_rubber_mallet",
    "gtceu:rubber_mallet",
    "gtceu:polybenzimidazole_mallet",
    "gtceu:polyethylene_mallet",
    "gtceu:silicone_rubber_mallet",
    "gtceu:polytetrafluoroethylene_mallet",
    "pipez:improved_upgrade",
    "pipez:advanced_upgrade",
    "pipez:ultimate_upgrade",
    "ae2:basic_card",
    "ae2:advanced_card",
    "botania:rune_winter",
    "botania:rune_earth",
    "botania:rune_summer",
    "botania:rune_air",
    "gtceu:hv_machine_hull",
    'industrialforegoing:pink_slime_ingot',
    'shrink:shrinking_device',
    'occultism:wormhole_frame',
    'sfm:cable',
    'sfm:fancy_cable',
    'sfm:labelgun',
    "sfm:tunnelled_manager",
    "sfm:manager",
    "sfm:tough_cable",
    "sfm:tough_fancy_cable",
    "sfm:tunnelled_cable",
    "sfm:tunnelled_fancy_cable",
    'sfm:network_tool',
    "curvy_pipes:redstone_cable",
    "functionalstorage:oak_1",
    "functionalstorage:oak_2",
    "functionalstorage:oak_4",
    "functionalstorage:fluid_1",
    "functionalstorage:fluid_2",
    "functionalstorage:fluid_4",
    "functionalstorage:linking_tool",
    "functionalstorage:configuration_tool",
    "functionalstorage:compacting_drawer",
    "functionalstorage:compacting_framed_drawer",
    "functionalstorage:storage_controller",
    "functionalstorage:framed_storage_controller",
    "functionalstorage:controller_extension",
    "functionalstorage:framed_controller_extension",
    "functionalstorage:iron_downgrade",
    "functionalstorage:collector_upgrade",
    "functionalstorage:redstone_upgrade",
    "functionalstorage:armory_cabinet",
    "functionalstorage:void_upgrade",
    "functionalstorage:puller_upgrade",
    "functionalstorage:pusher_upgrade",
    'pipez:filter_destination_tool',
    "mekanism:teleporter",
    "mekanism:teleporter_frame",
    "mekanism:teleportation_core",
    "mekanism:portable_teleporter",
    'mekanism:hdpe_elytra',
    'avaritia:infinity_elytra',
    'gtceu:cleaning_maintenance_hatch',
    'ae2:not_so_mysterious_cube',
    'industrial_platform:industrial_platform',
    'moreburners:electric_burner',
    "gtceu:large_circuit_assembler",
    "gtceu:large_assembler",
    "gtceu:large_packer",
    "gtceu:large_electromagnet",
    "gtceu:large_electrolyzer",
    "gtceu:large_maceration_tower",
    "gtceu:large_mixer",
    "gtceu:large_centrifuge",
    "gtceu:large_chemical_bath",
    "gtnn:large_dehydrator",
    "gtceu:large_wiremill",
    "gtceu:large_solidifier",
    "gtceu:large_extruder",
    "gtceu:large_extractor",
    "gtceu:large_distillery",
    "gtceu:large_cutter",
    "gtceu:large_brewer",
    "gtceu:large_material_press",
    "gtceu:large_autoclave",
    "gtceu:large_sifting_funnel",
    "gtceu:large_engraving_laser",
    "gtceu:large_arc_smelter",
    "gtceu:high_temperature_smelting_casing",
    "gtceu:large_scale_assembler_casing",
    "gtceu:stress_proof_casing",
    "gtceu:laser_safe_engraving_casing",
    "gtceu:reaction_safe_mixing_casing",
    "gtceu:vibration_safe_casing",
    "gtceu:watertight_casing",
    "gtceu:shock_proof_cutting_casing",
    "gtceu:secure_maceration_casing",
    "gtceu:slicing_blades",
    "gtceu:crushing_wheels",
    "gtceu:electrolytic_cell",
    "expatternprovider:ingredient_buffer",
    "industrialforegoing:range_addon0",
    "industrialforegoing:range_addon1",
    "industrialforegoing:range_addon2",
    "industrialforegoing:efficiency_addon_2",
    "industrialforegoing:efficiency_addon_1",
    "industrialforegoing:range_addon8",
    "industrialforegoing:range_addon11",
    "industrialforegoing:speed_addon_2",
    "industrialforegoing:processing_addon_1",
    "ifeu:speed_addon_4",
    "ifeu:processing_addon_5",
    "industrialforegoing:range_addon3",
    "industrialforegoing:range_addon5",
    "industrialforegoing:range_addon6",
    "industrialforegoing:range_addon7",
    "industrialforegoing:range_addon9",
    "ifeu:speed_addon_5",
    "ifeu:speed_addon_6",
    "ifeu:efficiency_addon_4",
    "ifeu:efficiency_addon_5",
    "ifeu:processing_addon_3",
    "industrialforegoing:range_addon4",
    "industrialforegoing:range_addon10",
    "industrialforegoing:processing_addon_2",
    "ifeu:speed_addon_3",
    "ifeu:efficiency_addon_3",
    "ifeu:processing_addon_4",
    "industrialforegoing:speed_addon_1",
    "ifeu:efficiency_addon_6",
    "ifeu:processing_addon_6",
    'bettergtae:large_molecular_assembler',
    'gtceu:assembly_line_casing',
    'bettergtae:crafting_pattern_hatch',
    'gtceu:iv_parallel_hatch',
    'industrialforegoing:meat_feeder',
    'pylons:infusion_pylon',
    'pylons:potion_filter',
    'ifeu:empty_nether_star',
    'create:brass_funnel',
    'create:andesite_funnel',
    'embers:fluid_pipe',
    'moreburners:heat_upgrade',
    'create:mechanical_drill',
    'createaddition:electric_motor',
    'gtceu:assembly_line',
    'botania:apothecary_default',
    'create:extendo_grip',
    'gtceu:qbit_cpu_chip',
    'gtceu:fiber_reinforced_printed_circuit_board',
    'entangled:item',
    'gtceu:data_access_hatch',
    "minecraft:lever",
    'flopper:flopper',
    'create:filter',
    'tconstruct:pattern',
    'create:attribute_filter',
    "akashictome:tome",
    "akashic_goggles:goggles",
    "industrialforegoing:stasis_chamber",
    "industrialforegoing:fluid_laser_base",
    "industrialforegoing:laser_drill",
    'botania:crafting_halo',
    'create:deployer',
    'create:mechanical_piston',
    "create:fluid_pipe",
    "create:chute",
    "ironfurnaces:augment_blasting",
    "ironfurnaces:augment_factory",
    "ironfurnaces:augment_speed",
    "ironfurnaces:augment_fuel",
    'botania:travel_belt',
    'sophisticatedbackpacks:battery_upgrade',
    'gtceu:nano_cpu_chip',
    'gtceu:infinite_water_cover',
    "mekanismgenerators:fission_reactor_casing",
    "atomicembers:reactor_output",
    "mekanismgenerators:control_rod_assembly",
    "mekanismgenerators:fission_fuel_assembly",
    "mekanismgenerators:reactor_glass",
    "atomicembers:reactor_input",
    "mekanism:hazmat_pants",
    "mekanism:hazmat_mask",
    "mekanism:hazmat_gown",
    "atomicembers:reactor_pump",
    "mekanism:hazmat_boots",
    "embers:lead_aspectus",
    "embers:copper_aspectus",
    "embers:iron_aspectus",
    "embers:silver_aspectus",
    "embers:dawnstone_aspectus",
    'mekanism:dynamic_valve',
    'tgears:tinker_spout',
    'botania:open_bucket',
    'ars_nouveau:enchanting_apparatus',
    'botania:mana_ring',
    'botania:open_crate',
    'botania:marimorphosis',
    'ars_nouveau:arcane_core',
    'occultism:butcher_knife',
    'occultism:candle_white',
    "occultism:book_of_binding_foliot",
    "occultism:book_of_binding_djinni",
    "occultism:book_of_binding_afrit",
    "occultism:book_of_binding_marid",
    'embers:alchemy_pedestal',
    "botania:manasteel_shears",
    "minecraft:shears",
    'botania:sextant',
    'botania:exchange_rod',
    'botania:thorn_chakram',
    'botania:glass_pickaxe',
    'minecraft:cobweb',
    'botania:manaweave_cloth',
    'ars_nouveau:ritual_wilden_summon',
    "conveyor_belt_plus:belt",
    "conveyor_belt_plus:advanced_belt",
    "conveyor_belt_plus:ultimate_belt",
    "conveyor_belt_plus:item_chute",
    "conveyor_belt_plus:advanced_item_chute",
    "conveyor_belt_plus:ultimate_item_chute",
    "conveyor_belt_plus:advanced_fluid_chute",
    "conveyor_belt_plus:fluid_chute",
    "conveyor_belt_plus:ultimate_fluid_chute",
    "conveyor_belt_plus:universal_chute",
    "conveyor_belt_plus:advanced_universal_chute",
    "conveyor_belt_plus:ultimate_universal_chute",
    "conveyor_belt_plus:conveyor_support",
    "conveyor_belt_plus:splitter",
    'ars_nouveau:abjuration_essence',
    'embers:item_pipe',
    'embers:item_extractor',
    'minecraft:item_frame',
    "gtnn:ulv_neutron_accelerator",
    "gtnn:lv_neutron_accelerator",
    "gtnn:mv_neutron_accelerator",
    "gtnn:hv_neutron_accelerator",
    "gtnn:ev_neutron_accelerator",
    'minecraft:blast_furnace',
    "buildinggadgets2:template_manager",
    "buildinggadgets2:gadget_building",
    "buildinggadgets2:gadget_exchanging",
    "buildinggadgets2:gadget_copy_paste",
    "buildinggadgets2:gadget_cut_paste",
    "buildinggadgets2:gadget_destruction",
    'create_hypertube:hypertube_funnel',
    'minecraft:netherite_scrap',
    'gtceu:hot_dragon_ingot'
]
let banlists = [
    'gtmthings:assembler/lv_digital_miner',
    'gtmthings:assembler/mv_digital_miner',
    'gtmthings:assembler/hv_digital_miner',
    'minecraft:crafting_table',
    'gtceu:assembler/crafting_table',
    'tconstruct:smeltery/seared/seared_brick_kiln',
    'tconstruct:smeltery/seared/seared_brick',
    'tconstruct:smeltery/seared/grout',
    'tconstruct:smeltery/seared/grout_multiple',
    'tconstruct:smeltery/melting/glass/sand',
    'tconstruct:smeltery/melting/glass/sand_cast',
    'tconstruct:smeltery/melting/seared/melter',
    'ars_nouveau:arcane_pedestal',
    'tconstruct:tables/part_builder',
    'gtceu:smelting/wrought_iron_nugget',
    'create:crafting/materials/andesite_alloy',
    'create:crafting/materials/andesite_alloy_from_zinc',
    'tconstruct:compat/create/andesite_alloy_iron',
    'tconstruct:compat/create/andesite_alloy_zinc',
    'gtceu:coke_oven/coal_to_coke',
    'gtceu:coke_oven/coal_to_coke_block',
    'gtceu:coke_oven/log_to_charcoal',
    'avaritia:blaze_pickaxe',
    'botania:twig_wand',
    'gtceu:shapeless/block_decompress_andesite_alloy',
    'gtceu:smelting/smelt_dust_andesite_alloy_to_ingot',
    'create:mixing/andesite_alloy_from_zinc',
    'create:mixing/andesite_alloy',
    'gtceu:arc_furnace/arc_andesite_alloy_dust',
    'create:crafting/kinetics/shaft',
    'create:cutting/andesite_alloy',
    'gtceu:assembler/wood_barrel',
    'gtceu:shaped/wooden_barrel',
    'gtceu:shaped/anvil',
    'gm_construct:smeltery/melting/metal/wrought_iron/nugget',
    'gm_construct:smeltery/melting/metal/wrought_iron/ingot',
    'gm_construct:smeltery/melting/metal/wrought_iron/block',
    'farmersdelight:cutting_board',
    'gtceu:shaped/plate_double_caminite_brick',
    'gtceu:bender/bend_caminite_brick_plate_to_double_plate',
    'gtceu:bender/bend_caminite_brick_ingot_to_double_plate',
    'gtceu:shaped/bronze_primitive_blast_furnace',
    'industrialforegoing:plastic',
    'gtceu:shaped_fluid_container/treated_wood_planks',
    'tconstruct:compat/treated_wood',
    'create:crafting/kinetics/mechanical_saw',
    'mekanism:infusion_conversion/diamond/from_dust',
    'mekanism:infusion_conversion/redstone/from_block',
    'mekanism:infusion_conversion/redstone/from_dust',
    'gtceu:assembler/vacuum_tube_plain',
    'gtceu:shaped/vacuum_tube',
    'mekanism:processing/steel/ingot/from_dust_smelting',
    'create:crafting/kinetics/whisk',
    'tgears:filling/whisk/iron',
    'tgears:casting/whisk/iron',
    'tgears:melting/whisk',
    'pneumaticcraft:air_compressor',
    'gtceu:shaped/drill_head_wrought_iron',
    'tgears:casting/hand/cast',
    'tgears:casting/whisk/cast',
    'tgears:melting/brass_hand',
    'create:crafting/kinetics/brass_hand',
    'tgears:casting/hand/brass',
    'tgears:filling/hand/brass',
    'create:sequenced_assembly/sturdy_sheet',
    'industrialforegoing:latex_processing_unit',
    'industrialforegoing:pitiful_generator',
    'industrialforegoing:dissolution_chamber',
    'create:crafting/kinetics/basin',
    'createaddition:crafting/rolling_mill',
    'rainrot:five_pebbsi_vending_machine',
    'mekanism:infusion_conversion/carbon/from_enriched',
    'mekanism:infusion_conversion/carbon/from_charcoal_block',
    'mekanism:infusion_conversion/carbon/from_coal',
    'mekanism:infusion_conversion/redstone/from_enriched',
    'mekanism:infusion_conversion/diamond/from_enriched',
    'mekanism:infusion_conversion/carbon/from_coal_block',
    'mekanismgenerators:generator/heat',
    'mekanism:control_circuit/basic',
    'gtceu:shaped/resistor_wire_carbon',
    'gtceu:shaped/resistor_wire_fine_carbon',
    'gtceu:shaped/resistor_wire_fine',
    'gtceu:shaped/resistor_wire_charcoal',
    'ifeu:dissolution_chamber/nether_star',
    'gtceu:implosion_compressor/implode_dust_nether_star_tnt',
    'gtceu:implosion_compressor/implode_dust_nether_star_dynamite',
    'gtceu:implosion_compressor/implode_dust_nether_star_itnt',
    'gtceu:implosion_compressor/implode_dust_nether_star_powderbarrel',
    'gtceu:shaped/basic_circuit_board',
    'ars_nouveau:imbuement_chamber',
    'botania:pure_daisy/livingrock',
    'mekanism:control_circuit/advanced',
    'mekanism:metallurgic_infusing/alloy/infused',
    'embers:mechanical_core',
    'moreburners:ember_burner',
    'embers:mini_boiler',
    'botania:mana_infusion/mana_powder_dust',
    'botania:mana_infusion/mana_powder_dye',
    'botania:runic_altar/water',
    'botania:runic_altar/fire',
    'botania:runic_altar/spring',
    'botania:ender_hand',
    'gtceu:bender/bend_obsidian_plate_to_dense_plate',
    'gtceu:shaped/cleanroom',
    'gtceu:shaped/lv_machine_hull',
    'gtceu:assembler/hull_lv',
    'gtceu:laser_engraver/engrave_ilc_silicon',
    'gtceu:laser_engraver/engrave_ram_silicon',
    'gtceu:laser_engraver/engrave_ulpic_silicon',
    'farmersdelight:book_from_canvas',
    'minecraft:book',
    'tconstruct:tables/book_substitute',
    'create:crafting/appliances/book',
    'gtceu:assembler/book_from_leather',
    'minecraft:replica_ingot_from_blasting',
    'minecraft:replica_ingot_from_furnace',
    'mekanism:processing/refined_glowstone/ingot/from_dust',
    'gtceu:smelting/smelt_dust_alumina_ceramic_to_ingot',
    'gtceu:shapeless/nugget_disassembling_alumina_ceramic',
    'gtceu:shapeless/block_decompress_alumina_ceramic',
    'gtceu:arc_furnace/arc_alumina_ceramic_dust',
    'gtceu:bender/bend_alumina_ceramic_plate_to_double_plate',
    'createaddition:crafting/diamond_grit_sandpaper',
    'gtceu:large_chemical_reactor/rhodium_sulfate_to_solution_l',
    'gtceu:large_chemical_reactor/rhodium_sulfate_to_solution',
    'gtceu:chemical_reactor/rhodium_sulfate_to_solution',
    'gtceu:large_chemical_reactor/large_platinum_dusts',
    'gtceu:large_chemical_reactor/tiny_platinum_dusts',
    'gtceu:large_chemical_reactor/pgs_from_chalcocite',
    'gtceu:large_chemical_reactor/pgs_from_chalcocite_p',
    'gtceu:large_chemical_reactor/pgs_from_pentlandite_p',
    'gtceu:large_chemical_reactor/dissolve_platinum_metallic_powder',
    'gtceu:large_chemical_reactor/pgs_from_cooperite_p',
    'gtceu:large_chemical_reactor/pgs_from_pentlandite',
    'gtceu:large_chemical_reactor/pgs_from_tetrahedrite_p',
    'gtceu:large_chemical_reactor/pgs_from_cooperite',
    'gtceu:large_chemical_reactor/dissolve_platinum_metallic_powder9',
    'gtceu:large_chemical_reactor/pgs_from_tetrahedrite',
    'gtceu:large_chemical_reactor/pgs_from_bornite_p',
    'gtceu:large_chemical_reactor/pgs_from_chalcopyrite',
    'gtceu:large_chemical_reactor/pgs_from_bornite',
    'gtceu:large_chemical_reactor/pgs_from_chalcopyrite_p',
    'gtceu:chemical_reactor/pgs_from_chalcocite',
    'gtceu:chemical_reactor/pgs_from_chalcocite_p',
    'gtceu:chemical_reactor/dissolve_platinum_metallic_powder',
    'gtceu:chemical_reactor/pgs_from_chalcopyrite',
    'gtceu:chemical_reactor/pgs_from_tetrahedrite_p',
    'gtceu:chemical_reactor/pgs_from_bornite_p',
    'gtceu:chemical_reactor/pgs_from_bornite',
    'gtceu:chemical_reactor/pgs_from_pentlandite',
    'gtceu:chemical_reactor/pgs_from_chalcopyrite_p',
    'gtceu:chemical_reactor/pgs_from_cooperite',
    'gtceu:chemical_reactor/pgs_from_pentlandite_p',
    'gtceu:chemical_reactor/pgs_from_tetrahedrite',
    'gtceu:chemical_reactor/dissolve_platinum_metallic_powder9',
    'gtceu:chemical_reactor/pgs_from_cooperite_p',
    'gtceu:electric_blast_furnace/refined_platinum_salt_dust_ebf',
    'gtceu:large_chemical_reactor/iridium_chloride_separation',
    'gtceu:chemical_reactor/iridium_chloride_separation',
    'mekanismgenerators:generator/wind',
    'createaddition:mechanical_crafting/alternator',
    'mekanism:paper',
    'farmersdelight:paper_from_tree_bark',
    'gtceu:shaped/resistor_wire',
    'gtceu:shaped/resistor_wire_fine_charcoal',
    'gtceu:large_chemical_reactor/hydrogen_peroxide',
    'industrialforegoing:gold_gear',
    'pipez:universal_pipe',
    'gtceu:centrifuge/decomposition_centrifuging__cinnabar',
    'gtceu:shaped/paper_dust',
    'gtceu:chemical_bath/paper_from_sugar_cane_distilled',
    'create:pressing/sugar_cane',
    'gtceu:chemical_bath/paper_from_sugar_cane',
    'mekanism:cardboard_box',
    'industrialforegoing:diamond_gear',
    'gtceu:mixer/palladium_on_carbon',
    'gtceu:shapeless/centrifuged_ore_to_dust_neutronium',
    'tconstruct:smeltery/casting/seared/smeltery_controller',
    'gtceu:centrifuge/quartz_sand_separation',
    'gtceu:alloy_smelter/alloy_smelt_alumina_ceramic_dust_to_block',
    'ars_nouveau:dominion_wand',
    'create:mechanical_crafting/crushing_wheel',
    'industrialforegoing:mob_slaughter_factory',
    'gtceu:assembler/chemical_plant',
    'gm_construct:smeltery/melting/metal/aluminium/dust',
    'createaddition:compat/tconstruct/rose_gold',
    'create:milling/cobblestone',
    'gtceu:bender/bend_titanium_nitride_ceramic_to_plate',
    'gtceu:assembler/dual_import_bus_lv_polyethylene',
    'gtceu:shaped/maintenance_hatch_automatic',
    'gtceu:laser_engraver/engrave_ssoc_silicon',
    'gtceu:forge_hammer/hammer_titanium_nitride_ceramic_to_plate',
    'gtceu:extruder/extrude_titanium_nitride_ceramic_to_plate',
    'gtceu:shaped/plate_titanium_nitride_ceramic',
    'gtceu:alloy_smelter/alloy_smelt_titanium_nitride_ceramic_dust_to_block',
    'gtceu:smelting/smelt_dust_titanium_nitride_ceramic_to_ingot',
    'sfm:program_copy',
    'sfm:disk',
    'moreburners:converter_cover',
    'moreburners:item_application/heat_converter',
    'curvy_pipes:item_base',
    'curvy_pipes:fluid_base',
    'sophisticatedbackpacks:backpack',
    'ars_nouveau:imbuement_earth_essence',
    'ars_nouveau:imbuement_fire_essence',
    'minecraft:fire_charge',
    'ars_nouveau:fire_essence_to_charge',
    'tconstruct:smeltery/scorched/scorched_brick_kiln',
    'tconstruct:smeltery/scorched/scorched_brick',
    'tgears:compacting/scorched_brick',
    'embers:alchemy/archaic_brick',
    'tconstruct:smeltery/casting/scorched/brick_composite',
    'entangled:block',
    'ars_nouveau:imbuement_water_essence',
    'expatternprovider:water_cell',
    'gtceu:electrolyzer/tungstic_acid_electrolysis',
    'gtceu:electrolyzer/decomposition_electrolyzing_tungsten_trioxide',
    'gtceu:large_chemical_reactor/indium_concentrate_separation_4x',
    'gtceu:chemical_reactor/indium_concentrate_separation_4x',
    'createaddition:mixing/netherrack',
    'gtceu:chemical_plant/hydrogen_peroxide_air',
    'gtceu:chemical_reactor/hydrogen_peroxide',
    'gtceu:pyrolyse_oven/log_to_coal_gas',
    'gtceu:large_chemical_reactor/indium_concentrate_separation',
    'gtceu:electric_blast_furnace/blast_kanthal',
    'gtceu:electric_blast_furnace/blast_kanthal_gas',
    'gtceu:electrolyzer/decomposition_electrolyzing_europium_oxide_iii',
    'gtceu:centrifuge/rare_earth_separation',
    'gtceu:mixer/black_matter',
    'gtceu:arc_furnace/arc_titanium_nitride_ceramic_dust',
    'gtceu:smelting/smelt_dust_tungsten_tetraboride_ceramic_to_ingot',
    'gtceu:arc_furnace/arc_tungsten_tetraboride_ceramic_dust',
    'gtceu:alloy_smelter/alloy_smelt_tungsten_tetraboride_ceramic_dust_to_block',
    'gtceu:pyrolyse_oven/charcoal_to_coal_tar',
    'gtceu:pyrolyse_oven/coal_to_coal_tar',
    'tconstruct:tables/tinker_station',
    'gtceu:arc_furnace/arc_aluminium_ring',
    'gtceu:extractor/extract_steel_block',
    'gtceu:extractor/extract_steel_nugget',
    'gtceu:extractor/extract_steel_ingot',
    'gtceu:extractor/extract_andesite_alloy_dust',
    'tconstruct:smeltery/alloys/molten_netherite',
    'tconstruct:smeltery/alloys/molten_nicrosil',
    'create:crafting/kinetics/propeller',
    'tgears:filling/propeller/iron',
    'tgears:casting/propeller/iron',
    'tgears:mixing/slime/sky',
    'ifeu:big_dissolution_chamber',
    'tconstruct:compat/refined_glowstone_ingot',
    'sophisticatedbackpacks:upgrade_base',
    'ars_nouveau:sourcestone',
    'botania:petal_apothecary/orechid',
    'occultism:crafting/golden_sacrificial_bowl',
    'occultism:crafting/dictionary_of_spirits',
    'occultism:crafting/chalk_white_impure',
    'botania:obedience_stick',
    'botania:livingwood_twig',
    'minecraft:writable_book',
    'occultism:spirit_fire/awakened_feather',
    'occultism:crafting/book_of_binding_empty',
    'occultism:crafting/book_of_binding_foliot',
    'occultism:crafting/book_of_binding_djinni',
    'occultism:crafting/book_of_binding_afrit',
    'occultism:crafting/book_of_binding_marid',
    'occultism:spirit_fire/spirit_attuned_gem',
    'botania:pure_daisy/livingwood',
    'occultism:ritual/craft_storage_controller_base',
    'occultism:ritual/craft_dimensional_matrix',
    'occultism:crafting/chalk_gold_impure',
    'occultism:crafting/chalk_purple_impure',
    'occultism:crafting/storage_controller',
    'occultism:ritual/craft_storage_remote',
    'cable_facades:facade_item',
    'cable_facades:directional_facade_item',
    'cable_facades:facade_wrench',
    'botania:phantom_ink',
    'occultism:spirit_fire/purified_ink',
    'ars_nouveau:blank_parchment',
    'create:crafting/kinetics/goggles',
    'ars_nouveau:imbuement_air_essence',
    'occultism:crafting/spirit_attuned_pickaxe_head',
    'botania:mana_pylon',
    'embers:archaic_light',
    'botania:terra_plate',
    'ars_nouveau:imbuement_conjuration_essence',
    'ars_nouveau:ritual_brazier',
    'botania:terra_plate/terrasteel_ingot',
    'occultism:crafting/magic_lamp_empty',
    'botania:spark',
    'occultism:crafting/brush',
    'create:crafting/kinetics/mechanical_harvester',
    'botania:tornado_rod',
    'ars_nouveau:imbuement_lapis',
    'occultism:crafting/divination_rod',
    'botania:redstone_root',
    'embers:item_vacuum',
    'botania:petal_apothecary/hopperhock',
    'botania:hourglass',
    'botania:runic_altar/autumn',
    'botania:petal_apothecary/rannuncarpus',
    'botania:lens_normal',
    'industrialforegoing:iron_gear',
    'gtceu:smelting/sticky_resin_from_slime',
    'embers:tinker_lens',
    'embers:iron_plate_hammering',
    'embers:copper_plate_hammering',
    'embers:lead_plate_hammering',
    'embers:silver_plate_hammering',
    'embers:dawnstone_plate_hammering',
    'gtceu:assembler/electric_motor_lv_iron',
    'gtceu:shaped/electric_motor_lv_iron',
    'gtnn:component_assembly_line/electric_motor_lv_iron',
    'toolbelt:belt',
    'toolbelt:pouch',
    'ulvcovm:shaped/ulv_electric_conveyor',
    'ulvcovm:shaped/ulv_electric_motor',
    'mekanism:electrolytic_core',
    'minecraft:ender_eye',
    'tconstruct:smeltery/casting/ender/eye',
    'tgears:mixing/slime/ichor',
    'gtceu:mixer/fire_charge',
    'minecraft:netherite_ingot',
    'mekanism:processing/netherite/ingot_from_dust_smelting',
    'mekanism:processing/netherite/ingot_from_dust_blasting',
    'gtceu:electric_blast_furnace/blast_netherite',
    'gtceu:vacuum_freezer/cool_hot_netherite_ingot',
    'tconstruct:common/materials/debris_nugget_from_ingot',
    'gtceu:assembler/neutron_accelerator_iv',
    'gtceu:assembly_line/neutron_accelerator_luv',
    'gtceu:assembly_line/neutron_accelerator_zpm',
    'gtceu:assembly_line/neutron_accelerator_uv',
    'minecraft:nether_brick',
    'tconstruct:smeltery/casting/diamond/smithing_template',
    'minecraft:netherite_upgrade_smithing_template',
    'beyonddimensions:net_creater',
    'gtceu:extractor/extract_echo_shard_dust',
    'gtceu:wiremill/mill_magic_atomic_alloy_wire',
    'gtceu:wiremill/mill_magic_atomic_alloy_wire_2',
    'gtceu:wiremill/mill_magic_atomic_alloy_wire_4',
    'gtceu:wiremill/mill_magic_atomic_alloy_wire_8',
    'gtceu:wiremill/mill_magic_atomic_alloy_wire_16',
    'gtceu:extruder/extrude_magic_atomic_alloy_wire',
    'gtceu:wiremill/mill_magic_reinforced_alloy_wire',
    'gtceu:wiremill/mill_magic_reinforced_alloy_wire_2',
    'gtceu:wiremill/mill_magic_reinforced_alloy_wire_4',
    'gtceu:wiremill/mill_magic_reinforced_alloy_wire_8',
    'gtceu:wiremill/mill_magic_reinforced_alloy_wire_16',
    'gtceu:extruder/extrude_reinforced_alloy_wire',
    'gtceu:wiremill/mill_magic_infused_alloy_wire',
    'gtceu:wiremill/mill_magic_infused_alloy_wire_2',
    'gtceu:wiremill/mill_magic_infused_alloy_wire_4',
    'gtceu:wiremill/mill_magic_infused_alloy_wire_8',
    'gtceu:wiremill/mill_magic_infused_alloy_wire_16',
    'gtceu:extruder/extrude_magic_infused_alloy_wire',
    'tconstruct:smeltery/alloys/molten_constantan',
    'botania:light_relay',
    'create_hypertube:hyper_accelerator_small_cogwheel',
    'tconstruct:smeltery/casting/obsidian/pane',
    'tconstruct:smeltery/melting/obsidian/pane',
    'gtceu:shaped/conveyor_module_iv_silicone_rubber',
    'gtceu:shaped/conveyor_module_iv_styrene_butadiene_rubber',
    'gtceu:lathe/lathe_nether_star_plate_to_lens',
    'industrial_platform:fill_adjuster',
    'industrial_platform:platform_builder',
    'create:crafting/appliances/copper_backtank',
    'gtceu:assembler/dual_import_bus_mv_polyethylene',
    'gtceu:assembler/dual_import_bus_mv_polytetrafluoroethylene',
    'gtceu:assembler/dual_import_bus_mv_polybenzimidazole',
    'gtceu:assembler/dual_export_bus_mv_polyethylene',
    'gtceu:assembler/dual_export_bus_mv_polytetrafluoroethylene',
    'gtceu:assembler/dual_export_bus_mv_polybenzimidazole',
    'ae2:network/crafting/cpu_crafting_unit',
    'gtceu:mixer/sapphire_slurry_from_crushed_sapphire',
    'gtceu:mixer/sapphire_slurry_from_washed_sapphire',
    'gtceu:mixer/green_sapphire_slurry_from_crushed_green_sapphire',
    'gtceu:mixer/green_sapphire_slurry_from_washed_green_sapphire',
    'gtceu:mixer/ruby_slurry_from_crushed_ruby',
    'gtceu:mixer/ruby_slurry_from_washed_ruby',
    'gtceu:mixer/rocket_fuel_from_dinitrogen_tetroxide',
    'gtceu:rock_breaker/deepslate'
]
/*
// 物品过滤器例子 + 配方移除例子
// 移除所有配方:
event.remove({}) 
// 移除输出物品为石斧的配方：
event.remove({output: 'minecraft:stone_pickaxe'}) 
// 移除输出物品带有羊毛tag的配方：
event.remove({output: '#minecraft:wool'})
// 移除输入物品带有红石tag的配方：
event.remove({input: '#forge:dusts/redstone'})
// 移除农夫乐事添加的配方：
event.remove({mod: 'farmersdelight'})
// 移除所有营火配方：
event.remove({type: 'minecraft:campfire_cooking'}) 
// 移除除熔炉以外所有输出物品为石头的配方:
event.remove({not:{type:"minecraft:smelting"},output:"stone"}) 
// 移除输出物品为熟鸡肉的营火配方：
event.remove({output: 'minecraft:cooked_chicken', type: 'minecraft:campfire_cooking'})
// 移除熔炉或高炉的输出物品为铁锭的配方：
event.remove([{type:'minecraft:smelting',output:'minecraft:iron_ingot'}, {type:'minecraft:blasting', output:'minecraft:iron_ingot'}])	  
// 通过ID移除配方（data/minecraft/recipes/glowstone.json）：
// 注：配方ID和输出物品是两个概念！
event.remove({id: 'minecraft:glowstone'})

*/
