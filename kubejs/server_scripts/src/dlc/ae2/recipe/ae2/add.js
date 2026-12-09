let assembler_rubber_ae2_use = [
    [['32x ae2:fluix_glass_cable'], '32x ae2:fluix_covered_cable', 16 * 20, 24, 1440]
]
ServerEvents.recipes(e => {
    assembler_rubber_ae2_use.forEach(([[a], b, c, d, f]) => {
        e.recipes.gtceu.ae_assembler().itemInputs(a).itemOutputs(b).inputFluids(Fluid.of('gtceu:rubber', 4 * f)).duration(c).EUt(d)
        e.recipes.gtceu.ae_assembler().itemInputs(a).itemOutputs(b).inputFluids(Fluid.of('gtceu:silicone_rubber', 2 * f)).duration(c).EUt(d)
        e.recipes.gtceu.ae_assembler().itemInputs(a).itemOutputs(b).inputFluids(Fluid.of('gtceu:styrene_butadiene_rubber', f)).duration(c).EUt(d)
    })
    e.recipes.gtceu.forming_press().itemInputs('4x gtceu:silicon_plate', '4x gtceu:certus_quartz_plate', '4x gtceu:redstone_plate', '#gtceu:circuits/ulv').itemOutputs('ae2:cell_component_1k').EUt(1).duration(8 * 20)
    e.recipes.gtceu.forming_press().itemInputs('ae2:cell_component_1k', '4x gtceu:silicon_plate', '4x gtceu:certus_quartz_plate', '8x gtceu:gold_plate', '#gtceu:circuits/lv').itemOutputs('ae2:cell_component_4k').EUt(GTValues.VA[GTValues.ULV]).duration(10 * 20)
    e.recipes.gtceu.forming_press().itemInputs('ae2:cell_component_4k', '4x gtceu:silicon_plate', '4x gtceu:certus_quartz_plate', '16x gtceu:emerald_plate', '#gtceu:circuits/mv').itemOutputs('ae2:cell_component_16k').EUt(GTValues.VA[GTValues.LV]).duration(12 * 20)
    e.recipes.gtceu.forming_press().itemInputs('ae2:cell_component_16k', '4x gtceu:silicon_plate', '4x gtceu:certus_quartz_plate', '32x gtceu:diamond_plate', '#gtceu:circuits/hv').itemOutputs('ae2:cell_component_64k').EUt(GTValues.VA[GTValues.MV]).duration(14 * 20)
    e.recipes.gtceu.forming_press().itemInputs('ae2:cell_component_64k', '4x gtceu:silicon_plate', '4x gtceu:certus_quartz_plate', '64x gtceu:atomic_alloy_plate', '#gtceu:circuits/ev').itemOutputs('ae2:cell_component_256k').EUt(GTValues.VA[GTValues.HV]).duration(16 * 20)

    e.recipes.gtceu.packer().itemInputs('ae2:item_cell_housing', 'ae2:cell_component_1k').itemOutputs('ae2:item_storage_cell_1k').duration(4 * 20).EUt(32)
    e.recipes.gtceu.packer().itemInputs('ae2:fluid_cell_housing', 'ae2:cell_component_1k').itemOutputs('ae2:fluid_storage_cell_1k').duration(4 * 20).EUt(32)
    e.recipes.gtceu.packer().itemInputs('ae2:item_cell_housing', 'ae2:cell_component_4k').itemOutputs('ae2:item_storage_cell_4k').duration(4 * 20).EUt(32)
    e.recipes.gtceu.packer().itemInputs('ae2:fluid_cell_housing', 'ae2:cell_component_4k').itemOutputs('ae2:fluid_storage_cell_4k').duration(4 * 20).EUt(32)
    e.recipes.gtceu.packer().itemInputs('ae2:item_cell_housing', 'ae2:cell_component_16k').itemOutputs('ae2:item_storage_cell_16k').duration(4 * 20).EUt(32)
    e.recipes.gtceu.packer().itemInputs('ae2:fluid_cell_housing', 'ae2:cell_component_16k').itemOutputs('ae2:fluid_storage_cell_16k').duration(4 * 20).EUt(32)
    e.recipes.gtceu.packer().itemInputs('ae2:item_cell_housing', 'ae2:cell_component_64k').itemOutputs('ae2:item_storage_cell_64k').duration(4 * 20).EUt(32)
    e.recipes.gtceu.packer().itemInputs('ae2:fluid_cell_housing', 'ae2:cell_component_64k').itemOutputs('ae2:fluid_storage_cell_64k').duration(4 * 20).EUt(32)
    e.recipes.gtceu.packer().itemInputs('ae2:item_cell_housing', 'ae2:cell_component_256k').itemOutputs('ae2:item_storage_cell_256k').duration(4 * 20).EUt(32)
    e.recipes.gtceu.packer().itemInputs('ae2:fluid_cell_housing', 'ae2:cell_component_256k').itemOutputs('ae2:fluid_storage_cell_256k').duration(4 * 20).EUt(32)

    e.recipes.gtceu.electric_blast_furnace().itemInputs('8x gtceu:alumina_ceramic_dust', '5x mekanism:dust_quartz', '2x ae2:certus_quartz_dust').inputFluids(Fluid.of('gtceu:glue', 500)).itemOutputs('15x gtceu:mixed_quartz_fiber_dust').EUt(120).duration(8 * 20).blastFurnaceTemp(2200)
    e.recipes.gtceu.electric_blast_furnace().itemInputs('8x gtceu:glass_dust', '4x mekanism:dust_quartz', '2x ae2:certus_quartz_dust').inputFluids(Fluid.of('oritong:latex', 2000)).itemOutputs('4x gtceu:mixed_quartz_fiber_dust').EUt(120).duration(8 * 20).blastFurnaceTemp(2200)
    e.recipes.gtceu.wiremill().itemInputs('gtceu:mixed_quartz_fiber_dust').itemOutputs('3x ae2:quartz_fiber').EUt(9).duration(6 * 20)
    e.recipes.gtceu.chemical_bath().itemInputs('#ae2:glass_cable').inputFluids(Fluid.of('minecraft:water', 100)).itemOutputs('ae2:fluix_glass_cable').EUt(2).duration(2)
    e.recipes.gtceu.chemical_bath().itemInputs('#ae2:covered_cable').inputFluids(Fluid.of('minecraft:water', 100)).itemOutputs('ae2:fluix_covered_cable').EUt(2).duration(2)
    e.recipes.gtceu.chemical_bath().itemInputs('#ae2:smart_cable').inputFluids(Fluid.of('minecraft:water', 100)).itemOutputs('ae2:fluix_smart_cable').EUt(2).duration(2)
    e.recipes.gtceu.ae_assembler().itemInputs('2x ae2:quartz_fiber', '4x ae2:fluix_dust', '2x gtceu:purple_alloy_plate').inputFluids(Fluid.of('gtceu:glass', 1152)).itemOutputs('16x ae2:fluix_glass_cable').EUt(28).duration(6 * 20)
    e.recipes.gtceu.ae_assembler().itemInputs('16x ae2:fluix_covered_cable').inputFluids(Fluid.of('gtceu:blue_alloy', 288)).itemOutputs('16x ae2:fluix_smart_cable').EUt(32).duration(4 * 20)
    e.shaped('ae2:storage_bus', [
        'AB ',
        'CD ',
        'AB '
    ], {
        A: 'gtceu:certus_quartz_plate',
        B: 'gtceu:purple_alloy_screw',
        C: 'ae2:cable_interface',
        D: 'gtceu:lv_electric_piston'
    })
    e.recipes.gtceu.ae_assembler().itemInputs('ae2:cable_interface', '2x gtceu:certus_quartz_plate', '2x gtceu:purple_alloy_screw', 'gtceu:lv_electric_piston').itemOutputs('ae2:storage_bus').EUt(20).duration(8 * 20)
    e.recipes.gtceu.ae_assembler().itemInputs('expatternprovider:ingredient_buffer', 'kubejs:machine_core_2', '4x gtceu:purple_alloy_plate', 'ae2:annihilation_core', 'ae2:formation_core', 'ae2:fluix_glass_cable').itemOutputs('ae2:interface').EUt(32).duration(8 * 20)
    e.recipes.gtceu.packer().itemInputs('ae2:interface').itemOutputs('ae2:cable_interface').EUt(8).duration(2 * 20)
    e.recipes.gtceu.packer().itemInputs('ae2:cable_interface').itemOutputs('ae2:interface').EUt(8).duration(2 * 20)
    e.recipes.gtceu.packer().itemInputs('ae2:cable_pattern_provider').itemOutputs('ae2:pattern_provider').EUt(8).duration(2 * 20)
    e.recipes.gtceu.packer().itemInputs('ae2:pattern_provider').itemOutputs('ae2:cable_pattern_provider').EUt(8).duration(2 * 20)
    e.shaped('ae2:interface', [
        'ABA',
        'CDE',
        'AFA'
    ], {
        A: 'gtceu:purple_alloy_plate',
        B: 'ae2:fluix_glass_cable',
        C: 'ae2:annihilation_core',
        D: 'kubejs:machine_core_2',
        E: 'ae2:formation_core',
        F: 'expatternprovider:ingredient_buffer'
    })
    e.recipes.gtceu.mixer().itemInputs('8x minecraft:redstone', '6x gtceu:aluminium_dust', '4x ae2:certus_quartz_dust').itemOutputs('24x ae2:fluix_dust').EUt(60).duration(6 * 20).circuit(2)

    e.recipes.gtceu.ae_assembler().itemInputs('8x gtceu:double_stainless_steel_plate', '16x gtceu:aluminium_foil', '2x gtceu:nand_memory_chip', '2x gtceu:nor_memory_chip', '4x #gtceu:circuits/mv').itemOutputs('16x ae2:blank_pattern').inputFluids(Fluid.of('gtceu:polyethylene', 1296)).EUt(32).duration(8 * 20)
    e.recipes.gtceu.ae_assembler().itemInputs('8x gtceu:double_titanium_plate', '16x gtceu:stainless_steel_foil', '4x gtceu:nand_memory_chip', '4x gtceu:nor_memory_chip', '4x #gtceu:circuits/ev').itemOutputs('64x ae2:blank_pattern').inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 1296)).EUt(32).duration(4 * 20).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.ae_assembler().itemInputs('8x gtceu:double_rhodium_plated_palladium_plate', '16x gtceu:platinum_foil', '8x gtceu:nand_memory_chip', '8x gtceu:nor_memory_chip', '4x #gtceu:circuits/iv').itemOutputs('256x ae2:blank_pattern').inputFluids(Fluid.of('gtceu:polybenzimidazole', 1296)).EUt(32).duration(2 * 20).cleanroom(CleanroomType.CLEANROOM)
    e.shaped('2x ae2:semi_dark_monitor', [
        ' AB',
        ' AB',
        ' AB'
    ], {
        A: 'ae2:fluix_dust',
        B: 'gtceu:tempered_glass'
    })
    e.shaped('ae2:crafting_terminal', [
        ' AB',
        'CDE',
        ' AB'
    ], {
        A: '#gtceu:circuits/hv',
        B: 'gtceu:polyethylene_plate',
        C: 'minecraft:crafting_table',
        D: 'ae2:semi_dark_monitor',
        E: 'gtceu:computer_monitor_cover'
    })
    e.shaped('expatternprovider:ex_pattern_access_part', [
        ' AB',
        'CDE',
        ' AB'
    ], {
        A: '#gtceu:circuits/hv',
        B: 'gtceu:polyethylene_plate',
        C: 'ae2:blank_pattern',
        D: 'ae2:semi_dark_monitor',
        E: 'gtceu:computer_monitor_cover'
    })
    e.shaped('merequester:requester_terminal', [
        ' AB',
        'CDE',
        ' AB'
    ], {
        A: '#gtceu:circuits/hv',
        B: 'gtceu:polyethylene_plate',
        C: 'merequester:requester',
        D: 'ae2:semi_dark_monitor',
        E: 'gtceu:computer_monitor_cover'
    })
    e.shaped('ae2:pattern_encoding_terminal', [
        ' AB',
        'CDE',
        ' AB'
    ], {
        A: '#gtceu:circuits/hv',
        B: 'gtceu:polyethylene_plate',
        C: 'gtmthings:advanced_terminal',
        D: 'ae2:semi_dark_monitor',
        E: 'gtceu:computer_monitor_cover'
    })
    e.shaped('ae2:condenser', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'ae2:fluix_dust',
        B: '#forge:glass_panes/colorless',
        C: 'gtceu:steel_frame'
    })
    e.recipes.gtceu.ae_assembler().itemInputs('ae2:fluid_cell_housing', '4x gtceu:mv_field_generator', 'superflatcore:super_infinite_water_cover', '8x gtceu:infinite_water_cover').circuit(1).inputFluids(Fluid.of('gtceu:polyethylene', 288)).itemOutputs(Item.of('expatternprovider:infinity_cell', '{record:{"#c":"ae2:f",id:"minecraft:water"}}')).EUt(32).duration(45 * 20)
    e.recipes.gtceu.ae_assembler().itemInputs('2x gtceu:double_damascus_steel_plate', 'gtceu:tempered_glass', 'gtceu:mv_field_generator', '8x gtceu:fine_electrum_wire').inputFluids(Fluid.of('gtceu:polyethylene', 576)).itemOutputs('ae2:item_cell_housing').EUt(32).duration(8.5 * 20).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.ae_assembler().itemInputs('2x gtceu:double_red_steel_plate', 'gtceu:tempered_glass', 'gtceu:mv_field_generator', '8x gtceu:fine_electrum_wire').inputFluids(Fluid.of('gtceu:polyethylene', 576)).itemOutputs('ae2:fluid_cell_housing').EUt(32).duration(8.5 * 20).cleanroom(CleanroomType.CLEANROOM)
    e.shaped('ae2:crystal_resonance_generator', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'gtceu:annealed_copper_double_wire',
        B: 'ae2:fluix_block',
        C: 'gtceu:fine_copper_wire',
        D: 'ae2:charged_certus_quartz_crystal',
        E: 'ae2:energy_acceptor'
    })
    e.shaped('advanced_ae:reaction_chamber', [
        'ABA',
        'CDC',
        'BEB'
    ], {
        A: 'gtceu:ev_electric_pump',
        B: 'gtceu:double_atomic_alloy_plate',
        C: 'gtceu:ev_electric_motor',
        D: 'gtceu:large_chemical_reactor',
        E: 'gtceu:ev_field_generator'
    })
    e.shaped('2x ae2:formation_core', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'gtceu:purple_alloy_rod',
        B: 'ae2:charged_certus_quartz_crystal',
        C: '#gtceu:circuits/mv'
    })
    e.shaped('2x ae2:annihilation_core', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'gtceu:purple_alloy_rod',
        B: 'minecraft:quartz',
        C: '#gtceu:circuits/mv'
    })
    e.recipes.gtceu.ae_assembler().itemInputs('#gtceu:circuits/mv', '4x gtceu:purple_alloy_rod', '4x minecraft:quartz').itemOutputs('2x ae2:annihilation_core').EUt(20).duration(4 * 20)
    e.recipes.gtceu.ae_assembler().itemInputs('#gtceu:circuits/mv', '4x gtceu:purple_alloy_rod', '4x ae2:charged_certus_quartz_crystal').itemOutputs('2x ae2:formation_core').EUt(20).duration(4 * 20)
    e.recipes.gtceu.ae_assembler().itemInputs('gtceu:glowstone_plate', '4x gtceu:purple_alloy_plate', '4x ae2:fluix_crystal').itemOutputs('ae2:energy_acceptor').EUt(32).duration(12 * 20)
    e.recipes.gtceu.ae_assembler().itemInputs('2x ae2:fluix_glass_cable', 'ae2:annihilation_core', 'gtceu:diamond_drill_head', '2x gtceu:purple_alloy_plate').itemOutputs('ae2:annihilation_plane').EUt(32).duration(8 * 20)
    e.recipes.gtceu.ae_assembler().itemInputs('2x ae2:fluix_glass_cable', 'ae2:formation_core', 'create:brass_hand', '2x gtceu:purple_alloy_plate').itemOutputs('ae2:formation_plane').EUt(32).duration(8 * 20)
    e.recipes.gtceu.ae_assembler().itemInputs('kubejs:machine_core_2', 'ae2:formation_core', '4x gtceu:stainless_steel_plate', '#gtceu:circuits/hv', '4x gtceu:purple_alloy_screw').itemOutputs('ae2:drive').EUt(32).duration(8 * 20)
    e.recipes.gtceu.ae_assembler().itemInputs('gtceu:stainless_steel_frame', 'gtceu:cleanroom_glass', '2x #gtceu:circuits/mv', '2x gtceu:mv_robot_arm').itemOutputs('ae2:molecular_assembler').EUt(30).duration(6 * 20)
    e.recipes.gtceu.ae_assembler().itemInputs('ae2:interface', '2x #gtceu:circuits/hv', '4x gtceu:purple_alloy_plate', 'ae2:formation_core', 'ae2:annihilation_core').inputFluids(Fluid.of('gtceu:polyethylene', 288)).itemOutputs('ae2:pattern_provider').EUt(30).duration(6 * 20)
    e.recipes.gtceu.ae_assembler().itemInputs('4x gtceu:purple_alloy_plate', '4x gtceu:alumina_ceramic_plate', '2x #gtceu:circuits/mv', '2x ae2:formation_core').itemOutputs('ae2:crafting_unit').EUt(30).duration(6 * 20)
    e.shaped('expatternprovider:circuit_cutter', [
        'ABA',
        'ACA',
        'DDD'
    ], {
        A: 'gtceu:alumina_ceramic_plate',
        B: 'ae2:quartz_glass',
        C: 'minecraft:stonecutter',
        D: 'gtceu:purple_alloy_plate'
    })
    e.recipes.gtceu.ae_assembler().itemInputs('ae2:molecular_assembler', 'gtceu:tungsten_steel_frame', '12x gtceu:purple_alloy_rod', '4x gtceu:titanium_plate', '2x gtceu:ev_robot_arm').itemOutputs('expatternprovider:ex_molecular_assembler').EUt(60).duration(6 * 20)
    e.recipes.gtceu.ae_assembler().itemInputs('2x ae2:pattern_provider', '2x ae2:capacity_card', 'gtceu:hv_field_generator', '4x #gtceu:circuits/hv').itemOutputs('expatternprovider:ex_pattern_provider').EUt(60).duration(6 * 20)

    e.replaceInput({ id: 'advanced_ae:quantum_crafter_terminal' }, 'ae2:pattern_access_terminal', 'expatternprovider:ex_pattern_access_part')
    e.shaped('ae2wtlib:wireless_pattern_access_terminal', [
        ' A ',
        'BCB',
        ' D '
    ], {
        A: 'ae2:wireless_receiver',
        B: 'ae2:blank_pattern',
        C: 'ae2:terminal',
        D: 'ae2:dense_energy_cell'
    })
})
