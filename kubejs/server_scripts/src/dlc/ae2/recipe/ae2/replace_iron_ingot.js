// priority: 98
ServerEvents.recipes(e => {
    var ae2IronTagRecipeIds = [
        'ae2:materials/advancedcard',
        'ae2:materials/basiccard',
        'ae2:network/blocks/cell_workbench',
        'ae2:network/blocks/crystal_processing_charger',
        'ae2:network/blocks/crystal_processing_growth_accelerator',
        'ae2:network/blocks/energy_energy_acceptor',
        'ae2:network/blocks/energy_vibration_chamber',
        'ae2:network/blocks/inscribers',
        'ae2:network/blocks/interfaces_interface',
        'ae2:network/blocks/io_condenser',
        'ae2:network/blocks/io_port',
        'ae2:network/blocks/pattern_providers_interface',
        'ae2:network/blocks/quantum_ring',
        'ae2:network/blocks/spatial_anchor',
        'ae2:network/blocks/spatial_io_port',
        'ae2:network/blocks/storage_chest',
        'ae2:network/blocks/storage_drive',
        'ae2:network/cells/item_cell_housing',
        'ae2:network/cells/item_storage_cell_1k',
        'ae2:network/cells/item_storage_cell_4k',
        'ae2:network/cells/item_storage_cell_16k',
        'ae2:network/cells/item_storage_cell_64k',
        'ae2:network/cells/item_storage_cell_256k',
        'ae2:network/cells/spatial_storage_cell_2_cubed',
        'ae2:network/cells/spatial_storage_cell_16_cubed',
        'ae2:network/cells/spatial_storage_cell_128_cubed',
        'ae2:network/cells/view_cell',
        'ae2:network/crafting/cpu_crafting_unit',
        'ae2:network/crafting/molecular_assembler',
        'ae2:network/crafting/patterns_blank',
        'ae2:network/crystal_resonance_generator',
        'ae2:network/parts/annihilation_plane_alt',
        'ae2:network/parts/annihilation_plane_alt2',
        'ae2:network/parts/export_bus',
        'ae2:network/parts/formation_plane',
        'ae2:network/parts/formation_plane_alt',
        'ae2:network/parts/import_bus',
        'ae2:network/parts/panels_semi_dark_monitor',
        'ae2:network/parts/tunnels_me',
        'ae2:network/wireless_booster',
        'ae2:network/wireless_part',
        'ae2:tools/certus_quartz_cutting_knife',
        'ae2:tools/matter_cannon',
        'ae2:tools/misctools_charged_staff',
        'ae2:tools/misctools_entropy_manipulator',
        'ae2:tools/nether_quartz_cutting_knife',
        'ae2:tools/network_color_applicator',
        'ae2:tools/network_memory_card',
        'expatternprovider:assembler_matrix_frame',
        'expatternprovider:crystal_fixer',
        'expatternprovider:ingredient_buffer',
        'expatternprovider:tape',
        'expatternprovider:wireless_tool'
    ]

    ae2IronTagRecipeIds.forEach(id => {
        e.replaceInput({ id: id }, '#forge:ingots/iron', 'gtceu:alumina_ceramic_plate')
    })

    var ae2IronItemRecipeIds = [
        'ae2:decorative/quartz_fixture',
        'advanced_ae:magnet_card',
        'advanced_ae:skysteel',
        'advanced_ae:throughput_monitor_configurator'
    ]

    ae2IronItemRecipeIds.forEach(id => {
        e.replaceInput({ id: id }, 'minecraft:iron_ingot', 'gtceu:alumina_ceramic_plate')
    })
})
