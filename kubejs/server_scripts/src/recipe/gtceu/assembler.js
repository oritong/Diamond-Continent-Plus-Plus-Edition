// priority: 3
ServerEvents.recipes(e => {
    //等级 等级 副材料 主材料 线缆 液体
    let machine_hull = [
        ['lv', '1', 'gtceu:wrought_iron_plate', 'gtceu:steel_plate', 'gtceu:tin_single_cable', 'oritong:latex'],
        ['mv', '2', 'gtceu:rose_gold_plate', 'gtceu:aluminium_plate', 'gtceu:copper_single_cable', 'gtceu:polyethylene'],
        ['hv', '2', 'gtceu:sterling_silver_plate', 'gtceu:stainless_steel_plate', 'gtceu:gold_single_cable', 'gtceu:polyethylene'],
        ['ev', '3', 'gtceu:niobium_nitride_plate', 'gtceu:titanium_plate', 'gtceu:aluminium_single_cable', 'gtceu:polytetrafluoroethylene'],
        ['iv', '4', 'gtceu:palladium_plate', 'gtceu:tungsten_steel_plate', 'gtceu:platinum_single_cable', 'gtceu:polytetrafluoroethylene'],
        ['luv', '5', 'gtceu:naquadah_plate', 'gtceu:rhodium_plated_palladium_plate', 'gtceu:niobium_titanium_single_cable', 'gtceu:polybenzimidazole']
    ]
    machine_hull.forEach(([a, b, c, d, f, g], i) => {
        e.recipes.gtceu.assembler().itemInputs(`kubejs:machine_core_${b}`, `4x ${d}`, `2x ${c}`, `2x ${f}`).itemOutputs(`gtceu:${a}_machine_hull`).EUt(4 ** (i + 1)).duration(20 * 4).inputFluids(Fluid.of(g, 288))
        e.remove({ output: `gtceu:${a}_machine_hull` })
    })
    let assembler_convert_blacklist = [
        'gtceu:assembler/resistor_carbon',
        'gtceu:assembler/resistor_coal',
        'gtceu:assembler/resistor_charcoal_annealed',
        'gtceu:assembler/resistor_coal_annealed',
        'gtceu:assembler/resistor_charcoal',
        'gtceu:assembler/resistor_carbon_annealed',
        'gtceu:assembler/dual_import_bus_lv_glue'
    ]
    e.forEachRecipe({ type: "gtceu:assembler" }, r => {
        try {
            if (assembler_convert_blacklist.indexOf(r.getId()) !== -1) return
            let j = JSON.parse(String(r.json))
            let hasGlue = false
            let glueAmount = 0
            if (j.inputs && j.inputs.fluid)
                j.inputs.fluid.forEach(f => {
                    let v = f.content.value ? f.content.value[0] : null
                    if (v && v.tag && v.tag == "forge:glue") {
                        hasGlue = true
                        glueAmount = f.content.amount
                    }
                })
            if (!hasGlue) return
            let eu = 0
            if (j.tickInputs && j.tickInputs.eu && j.tickInputs.eu.length > 0) {
                let rawEu = Number(j.tickInputs.eu[0].content)
                if (Number.isFinite(rawEu)) eu = rawEu
            }
            let rawDuration = Number(j.duration)
            if (!Number.isFinite(rawDuration) || rawDuration <= 0) rawDuration = 1
            let duration = Math.max(1, Math.ceil(rawDuration * 0.7))
            let inputs = []
            let circuit = null
            if (j.inputs && j.inputs.item)
                j.inputs.item.forEach(i => {
                    let c = i.content
                    if (c.type == "gtceu:circuit") { circuit = c.configuration; return }
                    let count = c.count ? c.count : 1
                    let item = null
                    if (c.ingredient && c.ingredient.item) item = c.ingredient.item
                    if (c.ingredient && c.ingredient.tag) item = "#" + c.ingredient.tag
                    if (item) inputs.push(count + "x " + item)
                })
            let outputs = []
            if (j.outputs && j.outputs.item)
                j.outputs.item.forEach(o => {
                    let c = o.content
                    let item = c.ingredient.item
                    let count = c.count ? c.count : 1
                    if (count > 1) outputs.push(Item.of(item, count))
                    else outputs.push(item)
                })
            let recipe = e.recipes.gtceu.assembler('kubejs:assembler/ethyl_cyanoacrylate_' + String(r.getId()).replace(/[:/]/g, '_'))
            if (circuit !== null) recipe.circuit(circuit)
            inputs.forEach(i => recipe.itemInputs(i))
            outputs.forEach(o => recipe.itemOutputs(o))
            recipe.inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', Math.max(1, Math.floor(glueAmount / 2))))
            recipe.EUt(Math.max(1, Math.ceil(eu * 0.95))).duration(duration)
        } catch (err) { }
    })
    e.recipes.gtceu.assembler('kubejs:assembler/neutron_accelerator_iv')
        .itemInputs('gtnn:inverter', 'gtceu:iv_machine_hull', '2x gtceu:tungsten_single_cable', '#forge:plates/silicone_rubber', '4x #forge:plates/magnetic_steel', '2x #forge:double_plates/tungsten_carbide', '2x gtceu:iv_electric_motor', 'mekanism:pellet_plutonium', 'mekanism:pellet_polonium')
        .inputFluids(Fluid.of('gtceu:mar_m_200_steel', 288))
        .itemOutputs('gtnn:iv_neutron_accelerator')
        .EUt(7680).duration(300)
    let sfm_cable = ['hv', 'ev', 'iv', 'luv', 'zpm', 'uv']
    sfm_cable.forEach((a, n) => {
        e.recipes.gtceu.assembler().duration(600 / (n + 1)).EUt(120 * (4 ** (n + 1))).itemInputs(`${4 ** (n + 1)}x gtceu:inert_machine_casing`, `${4 ** (n + 1)}x minecraft:ender_eye`, `${Math.round(2 ** ((n * 1.5) + 1))}x gtceu:${a}_conveyor_module`, `${Math.round(2 ** ((n * 1.5) + 1))}x gtceu:${a}_electric_pump`).itemOutputs(`${16 ** ((n / 2) + 1)}x sfm:cable`).circuit(3)
    })
    e.recipes.gtceu.assembler().EUt(8).duration(4.5 * 20).itemInputs('6x mekanism:ingot_steel', '2x minecraft:dropper').itemOutputs('16x pipez:item_pipe').inputFluids(Fluid.of('oritong:latex', 2500))
    e.recipes.gtceu.assembler().EUt(8).duration(4.5 * 20).itemInputs('6x mekanism:ingot_steel', '2x minecraft:bucket').itemOutputs('16x pipez:fluid_pipe').inputFluids(Fluid.of('oritong:latex', 2500))
    e.recipes.gtceu.assembler().EUt(24).duration(3.75 * 20).itemInputs('6x mekanism:ingot_steel', '2x minecraft:dropper').itemOutputs('16x pipez:item_pipe').inputFluids(Fluid.of('gtceu:polyethylene', 800))
    e.recipes.gtceu.assembler().EUt(24).duration(3.75 * 20).itemInputs('6x mekanism:ingot_steel', '2x minecraft:bucket').itemOutputs('16x pipez:fluid_pipe').inputFluids(Fluid.of('gtceu:polyethylene', 800))
    e.recipes.gtceu.assembler().EUt(20).duration(3 * 20).itemInputs('6x mekanism:ingot_steel', '2x minecraft:dropper').itemOutputs('16x pipez:item_pipe').inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 800))
    e.recipes.gtceu.assembler().EUt(20).duration(3 * 20).itemInputs('6x mekanism:ingot_steel', '2x minecraft:bucket').itemOutputs('16x pipez:fluid_pipe').inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 800))
    e.recipes.gtceu.assembler().EUt(106).duration(2.5 * 20).itemInputs('6x mekanism:ingot_steel', '2x minecraft:dropper').itemOutputs('16x pipez:item_pipe').inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 600))
    e.recipes.gtceu.assembler().EUt(106).duration(2.5 * 20).itemInputs('6x mekanism:ingot_steel', '2x minecraft:bucket').itemOutputs('16x pipez:fluid_pipe').inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 600))
    e.recipes.gtceu.assembler().EUt(475).duration(2 * 20).itemInputs('6x mekanism:ingot_steel', '2x minecraft:dropper').itemOutputs('16x pipez:item_pipe').inputFluids(Fluid.of('gtceu:epoxy', 400))
    e.recipes.gtceu.assembler().EUt(475).duration(2 * 20).itemInputs('6x mekanism:ingot_steel', '2x minecraft:bucket').itemOutputs('16x pipez:fluid_pipe').inputFluids(Fluid.of('gtceu:epoxy', 400))
    e.recipes.gtceu.assembler().EUt(1070).duration(1 * 20).itemInputs('6x mekanism:ingot_steel', '2x minecraft:dropper').itemOutputs('16x pipez:item_pipe').inputFluids(Fluid.of('gtceu:polybenzimidazole', 200))
    e.recipes.gtceu.assembler().EUt(1070).duration(1 * 20).itemInputs('6x mekanism:ingot_steel', '2x minecraft:bucket').itemOutputs('16x pipez:fluid_pipe').inputFluids(Fluid.of('gtceu:polybenzimidazole', 200))
    e.recipes.gtceu.assembler().EUt(8).duration(4.5 * 20).itemInputs('6x mekanism:ingot_steel', '2x gtceu:magic_infused_alloy_octal_wire').itemOutputs('16x pipez:energy_pipe').inputFluids(Fluid.of('oritong:latex', 2500))
    e.recipes.gtceu.assembler().EUt(24).duration(3.75 * 20).itemInputs('6x mekanism:ingot_steel', '2x gtceu:magic_infused_alloy_octal_wire').itemOutputs('16x pipez:energy_pipe').inputFluids(Fluid.of('gtceu:polyethylene', 800))
    e.recipes.gtceu.assembler().EUt(20).duration(3 * 20).itemInputs('6x mekanism:ingot_steel', '2x gtceu:magic_infused_alloy_octal_wire').itemOutputs('16x pipez:energy_pipe').inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 800))
    e.recipes.gtceu.assembler().EUt(106).duration(2.5 * 20).itemInputs('6x mekanism:ingot_steel', '2x gtceu:magic_infused_alloy_octal_wire').itemOutputs('16x pipez:energy_pipe').inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 600))
    e.recipes.gtceu.assembler().EUt(475).duration(2 * 20).itemInputs('6x mekanism:ingot_steel', '2x gtceu:magic_infused_alloy_octal_wire').itemOutputs('16x pipez:energy_pipe').inputFluids(Fluid.of('gtceu:epoxy', 400))
    e.recipes.gtceu.assembler().EUt(1070).duration(1 * 20).itemInputs('6x mekanism:ingot_steel', '2x gtceu:magic_infused_alloy_octal_wire').itemOutputs('16x pipez:energy_pipe').inputFluids(Fluid.of('gtceu:polybenzimidazole', 200))
    e.recipes.gtceu.assembler().itemInputs('mekanism:sawdust').circuit(1).inputFluids(Fluid.of('oritong:latex', 100)).itemOutputs('gtceu:phenolic_circuit_board').EUt(30).duration(20 * 10)

    e.recipes.gtceu.assembler().itemInputs('4x gtceu:caminite_brick_plate', '2x gtceu:diamond_plate', 'gtceu:lead_plate').inputFluids(Fluid.of('oritong:latex', 125)).duration(6 * 20).EUt(8).circuit(13).itemOutputs('kubejs:machine_core_1')
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:aluminium_plate', '2x gtceu:invar_plate', 'gtceu:caminite_brick_plate').circuit(13).inputFluids(Fluid.of('gtceu:polyethylene', 144)).itemOutputs('kubejs:machine_core_2').EUt(32).duration(20 * 6)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:beryllium_copper_plate', '2x gtceu:molybdenum_disilicide_plate', 'gtceu:aluminium_plate').circuit(13).inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 144)).itemOutputs('kubejs:machine_core_3').EUt(GTValues.VA[GTValues.HV]).duration(20 * 6)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:osmiridium_plate', '2x gtceu:indium_gallium_phosphide_plate', 'gtceu:beryllium_copper_plate').circuit(13).inputFluids(Fluid.of('gtceu:reinforced_epoxy_resin', 144)).itemOutputs('kubejs:machine_core_4').EUt(GTValues.VA[GTValues.EV]).duration(20 * 6)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:lanthanum_plate', '2x gtceu:zirconium_plate', 'gtceu:osmiridium_plate').circuit(13).inputFluids(Fluid.of('gtceu:polybenzimidazole', 144)).itemOutputs('kubejs:machine_core_5').EUt(GTValues.VA[GTValues.IV]).duration(20 * 6)

    e.recipes.gtceu.assembler().itemInputs('rainrot:data_pearl', '3x #gtceu:circuits/ulv', 'createaddition:diamond_grit_sandpaper').inputFluids(Fluid.of('oritong:glimmer', 1250)).itemOutputs('replication:matter_blueprint').EUt(24).duration(20 * 60)
    e.recipes.gtceu.assembler().itemInputs('8x gtceu:wrought_iron_ingot', '2x gtceu:manasteel_frame', '4x gtceu:lv_electric_motor', '9x gtceu:bronze_bolt', '3x gtceu:wrought_iron_gear', '4x #gtceu:circuits/lv', '8x gtceu:tin_single_cable', 'botania:rune_air').itemOutputs('superflatcore:wind_generator').EUt(30).duration(37.5 * 20).inputFluids(Fluid.of('gtceu:red_alloy', 576))
    e.recipes.gtceu.assembler().itemInputs('8x gtceu:fine_red_alloy_wire', '4x gtceu:fine_copper_wire', 'gtceu:lv_electric_motor', 'create:shaft', '4x gtceu:tin_single_cable', '2x #gtceu:circuits/lv', '12x gtceu:steel_plate').itemOutputs('createaddition:alternator').EUt(16).duration(20 * 20)
    e.recipes.gtceu.assembler().itemInputs('#oritong:planks/ass', '4x gtceu:copper_foil').itemOutputs('gtceu:resin_printed_circuit_board').EUt(7).duration(11.5 * 20).inputFluids(Fluid.of('oritong:latex', 150))
    e.recipes.gtceu.assembler().itemInputs('mekanism:dust_diamond', '4x gtceu:fine_annealed_copper_wire').itemOutputs('4x gtceu:resistor').EUt(6 * 1.2).duration(160 * 0.6).inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 50))
    e.recipes.gtceu.assembler().itemInputs('mekanism:dust_diamond', '4x gtceu:fine_copper_wire').itemOutputs('2x gtceu:resistor').EUt(6 * 1.2).duration(160 * 0.6).inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 50))
    e.recipes.gtceu.assembler().itemInputs('mekanism:dust_diamond', '4x gtceu:fine_annealed_copper_wire').itemOutputs('4x gtceu:resistor').EUt(6).duration(160 * 1.2).inputFluids(Fluid.of('oritong:latex', 150))
    e.recipes.gtceu.assembler().itemInputs('mekanism:dust_diamond', '4x gtceu:fine_copper_wire').itemOutputs('2x gtceu:resistor').EUt(6).duration(160 * 1.2).inputFluids(Fluid.of('oritong:latex', 150))
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:fine_electrum_wire', '4x gtceu:red_alloy_screw', '2x gtceu:steel_plate', 'gtceu:long_lead_rod').inputFluids(Fluid.of('oritong:latex', 750)).itemOutputs('ae2:basic_card').EUt(14).duration(20 * 4)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:fine_electrum_wire', '4x gtceu:red_alloy_screw', '2x gtceu:steel_plate', 'gtceu:long_lead_rod').inputFluids(Fluid.of('gtceu:polyethylene', 576)).itemOutputs('ae2:basic_card').EUt(28).duration(20 * 2)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:fine_electrum_wire', '4x gtceu:red_alloy_screw', '2x gtceu:steel_plate', 'gtceu:long_lead_rod').inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 288)).itemOutputs('ae2:basic_card').EUt(56).duration(20 * 1)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:fine_electrum_wire', '4x gtceu:red_alloy_screw', '2x gtceu:steel_plate', 'gtceu:long_lead_rod').inputFluids(Fluid.of('gtceu:polybenzimidazole', 144)).itemOutputs('ae2:basic_card').EUt(112).duration(20 * 0.5)
    e.recipes.gtceu.assembler().itemInputs('ae2:basic_card', '4x gtceu:diamond_bolt', '#gtceu:circuits/ulv').inputFluids(Fluid.of('gtceu:blue_alloy', 288)).itemOutputs('pipez:improved_upgrade').EUt(24).duration(20 * 8)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:fine_aluminium_wire', '4x gtceu:blue_alloy_screw', '2x gtceu:stainless_steel_plate', 'gtceu:long_red_steel_rod').inputFluids(Fluid.of('gtceu:polyethylene', 576)).itemOutputs('ae2:advanced_card').EUt(28 * 4).duration(20 * 2)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:fine_aluminium_wire', '4x gtceu:blue_alloy_screw', '2x gtceu:stainless_steel_plate', 'gtceu:long_red_steel_rod').inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 288)).itemOutputs('ae2:advanced_card').EUt(56 * 4).duration(20 * 1)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:fine_aluminium_wire', '4x gtceu:blue_alloy_screw', '2x gtceu:stainless_steel_plate', 'gtceu:long_red_steel_rod').inputFluids(Fluid.of('gtceu:polybenzimidazole', 144)).itemOutputs('ae2:advanced_card').EUt(112 * 4).duration(20 * 0.5)
    e.recipes.gtceu.assembler().itemInputs('ae2:advanced_card', '2x mekanism:dust_refined_obsidian', '#gtceu:circuits/mv').inputFluids(Fluid.of('gtceu:vanadium_steel', 288)).itemOutputs('pipez:advanced_upgrade').EUt(24 * 4).duration(20 * 8 * 2)
    e.recipes.gtceu.assembler().itemInputs('tconstruct:seared_bricks', '16x gtceu:stone_plate', '8x gtceu:copper_plate', Item.of('tconstruct:large_plate', '{Material:"tgears:andesite_alloy"}').strongNBT(), '6x gtceu:bronze_large_fluid_pipe', '4x gtceu:treated_wood_frame', '#forge:glass_panes/colorless', '4x #gtceu:circuits/lv').inputFluids(Fluid.of('gtceu:steel', 576)).circuit(2).itemOutputs('tconstruct:smeltery_controller').EUt(12).duration(20 * 24)
    e.recipes.gtceu.assembler().itemInputs('16x gtceu:damascus_steel_ingot', '16x gtceu:treated_wood_plate', '8x mekanism:ingot_steel', '2x create:shaft').inputFluids(Fluid.of('gtceu:soldering_alloy', 576)).circuit(2).itemOutputs('2x create:crushing_wheel').EUt(60).duration(18 * 20)
    e.recipes.gtceu.assembler().itemInputs('16x gtceu:red_steel_plate', '4x #gtceu:circuits/hv', '4x kubejs:machine_core_2', '2x gtceu:large_chemical_reactor', '4x gtceu:stainless_steel_frame', '4x gtceu:aluminium_gear', '4x gtceu:polytetrafluoroethylene_large_fluid_pipe').circuit(19).inputFluids(Fluid.of('gtceu:andesite_alloy', 14112)).itemOutputs('gtnn:exxonmobil_chemical_plant').EUt(240).duration(150 * 20)
    e.recipes.gtceu.assembler().itemInputs('gtceu:clean_machine_casing', '2x gtceu:maintenance_hatch', '2x gtceu:hv_robot_arm', '4x #gtceu:circuits/hv', '2x gtceu:lv_field_generator').itemOutputs('gtceu:auto_maintenance_hatch').inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 250)).EUt(GTValues.VA[GTValues.HV]).duration(6 * 20)
    e.recipes.gtceu.assembler('kubejs:lv_digital_miner').itemInputs('kubejs:machine_core_1', '2x gtceu:lv_conveyor_module', '2x gtceu:lv_robot_arm', 'gtceu:lv_emitter', 'gtceu:lv_sensor', '2x #gtceu:circuits/mv').inputFluids(Fluid.of('gtceu:soldering_alloy', 144)).itemOutputs('gtmthings:lv_digital_miner').duration(10 * 20).EUt(GTValues.VA[GTValues.LV])
    e.recipes.gtceu.assembler('kubejs:mv_digital_miner').itemInputs('kubejs:machine_core_2', '2x gtceu:mv_conveyor_module', '2x gtceu:mv_robot_arm', 'gtceu:mv_emitter', 'gtceu:mv_sensor', '2x #gtceu:circuits/hv').inputFluids(Fluid.of('gtceu:soldering_alloy', 144)).itemOutputs('gtmthings:mv_digital_miner').duration(10 * 20).EUt(GTValues.VA[GTValues.MV])
    e.recipes.gtceu.assembler('kubejs:hv_digital_miner').itemInputs('kubejs:machine_core_2', '2x gtceu:hv_conveyor_module', '2x gtceu:hv_robot_arm', 'gtceu:hv_emitter', 'gtceu:hv_sensor', '2x #gtceu:circuits/ev').inputFluids(Fluid.of('gtceu:soldering_alloy', 144)).itemOutputs('gtmthings:hv_digital_miner').duration(10 * 20).EUt(GTValues.VA[GTValues.HV])
    e.recipes.gtceu.assembler().itemInputs('gtceu:hv_machine_hull', '4x gtceu:stainless_steel_frame', '8x gtceu:damascus_steel_drill_head', '4x gtceu:mv_fluid_drilling_rig', '4x gtmthings:lv_digital_miner', '4x gtmthings:mv_digital_miner', '4x gtmthings:hv_digital_miner', '4x gtceu:red_steel_gear').circuit(2).itemOutputs('gtceu:directional_void_miner').EUt(GTValues.VA[GTValues.HV]).duration(10 * 20)
    e.recipes.gtceu.assembler().itemInputs('gtceu:lv_machine_hull', 'sfm:cable', '4x #gtceu:circuits/hv', 'gtceu:computer_monitor_cover').inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 1296)).itemOutputs('sfm:manager').EUt(GTValues.VA[GTValues.HV] * 0.75).duration(8 * 20)
    e.recipes.gtceu.assembler().itemInputs('4x minecraft:redstone', '4x gtceu:clay_dust').itemOutputs('16x curvy_pipes:redstone_cable').inputFluids(Fluid.of('minecraft:water', 1000)).EUt(8).duration(14 * 20)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:bronze_dust', '4x gtceu:clay_dust').itemOutputs('16x curvy_pipes:tiny_item_pipe').inputFluids(Fluid.of('minecraft:water', 1000)).EUt(8).duration(14 * 20)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:steel_dust', '4x gtceu:clay_dust').itemOutputs('16x curvy_pipes:tiny_fluid_pipe').inputFluids(Fluid.of('minecraft:water', 1000)).EUt(8).duration(14 * 20)
    e.recipes.gtceu.assembler().itemInputs('pipez:item_pipe', 'pipez:fluid_pipe', 'pipez:energy_pipe').itemOutputs('3x pipez:universal_pipe').EUt(8).duration(20 * 0.8)
    e.recipes.gtceu.assembler().itemOutputs('pipez:item_pipe', 'pipez:fluid_pipe', 'pipez:energy_pipe').itemInputs('3x pipez:universal_pipe').EUt(8).duration(20 * 0.8)
    e.recipes.gtceu.assembler().itemInputs('gtceu:magnetic_steel_rod', '2x gtceu:steel_plate', '2x minecraft:redstone', '#forge:glass_panes/colorless').itemOutputs('pipez:filter_destination_tool').inputFluids(Fluid.of('gtceu:polyethylene', 576)).EUt(14).duration(7.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('2x gtceu:damascus_steel_plate', '2x gtceu:lv_sodium_battery', '2x gtceu:hv_emitter', '2x gtceu:hv_sensor', '2x minecraft:ender_eye', '14x minecraft:ender_pearl', 'gtceu:computer_monitor_cover').itemOutputs('mekanism:portable_teleporter').inputFluids(Fluid.of('gtceu:polyethylene', 288)).EUt(GTValues.VA[GTValues.HV] * 0.65).duration(35 * 20)
    e.recipes.gtceu.assembler().itemInputs('gtceu:auto_maintenance_hatch', '6x gtceu:filter_casing', '2x kubejs:machine_core_3', '4x #gtceu:circuits/hv', '4x gtceu:mv_field_generator', '2x gtceu:hv_robot_arm').inputFluids(Fluid.of('gtceu:titanium', 576)).itemOutputs('gtceu:cleaning_maintenance_hatch').EUt(GTValues.VA[GTValues.HV]).duration(17.5 * 20).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.assembler().itemInputs('64x minecraft:smooth_stone').inputFluids(Fluid.of('gtceu:concrete', 12000)).itemOutputs('9x industrial_platform:industrial_platform').EUt(33).duration(150 * 20)
    e.recipes.gtceu.assembler().itemInputs('kubejs:machine_core_3', 'minecraft:ender_eye').notConsumable('entangled:block').notConsumable('embers:iron_aspectus').notConsumable('embers:copper_aspectus').notConsumable('embers:lead_aspectus').notConsumable('embers:silver_aspectus').notConsumable('embers:dawnstone_aspectus').inputFluids(Fluid.of('gtceu:pink_glimmer', 5000)).itemOutputs('entangled:block').cleanroom(CleanroomType.CLEANROOM).EUt(GTValues.VA[GTValues.HV] * 0.2).duration(16 * 20)
    e.recipes.gtceu.assembler().itemInputs('kubejs:machine_core_3', 'gtceu:black_steel_frame', '4x gtceu:double_stainless_steel_plate', '2x gtceu:electrum_single_cable', 'gtceu:mv_field_generator').inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 200)).itemOutputs('kubejs:multi_functional_casing').EUt(GTValues.VA[GTValues.HV] * 0.45).duration(6 * 20)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:hsla_steel_plate', '2x gtceu:titanium_plate', 'gtceu:stainless_steel_frame').itemOutputs('2x gtceu:high_temperature_smelting_casing').circuit(6).EUt(16).duration(2.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:atomic_alloy_plate', '2x gtceu:red_alloy_plate', 'gtceu:hsla_steel_frame').itemOutputs('2x gtceu:large_scale_assembler_casing').circuit(6).EUt(16).duration(2.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:hsla_steel_plate', '2x gtceu:blue_steel_plate', 'gtceu:black_steel_frame').itemOutputs('2x gtceu:stress_proof_casing').circuit(6).EUt(16).duration(2.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:red_alloy_plate', '2x gtceu:blue_alloy_plate', 'gtceu:titanium_frame').itemOutputs('2x gtceu:laser_safe_engraving_casing').circuit(6).EUt(16).duration(2.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:blue_steel_plate', '2x gtceu:atomic_alloy_plate', 'gtceu:blue_steel_frame').itemOutputs('2x gtceu:reaction_safe_mixing_casing').circuit(6).EUt(16).duration(2.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:beryllium_copper_plate', '2x gtceu:titanium_plate', 'gtceu:stainless_steel_frame').itemOutputs('2x gtceu:vibration_safe_casing').circuit(6).EUt(16).duration(2.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:beryllium_copper_plate', '2x gtceu:atomic_alloy_plate', 'gtceu:blue_steel_frame').itemOutputs('2x gtceu:watertight_casing').circuit(6).EUt(16).duration(2.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:red_alloy_plate', '2x gtceu:hsla_steel_plate', 'gtceu:titanium_frame').itemOutputs('2x gtceu:shock_proof_cutting_casing').circuit(6).EUt(16).duration(2.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('8x gtceu:atomic_alloy_plate', '3x gtceu:platinum_plate', 'gtceu:mar_m_200_steel_frame').itemOutputs('gtceu:atomic_casing').circuit(6).EUt(325).duration(32.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:blue_steel_plate', '2x gtceu:black_steel_plate', 'gtceu:titanium_frame').itemOutputs('2x gtceu:secure_maceration_casing').circuit(6).EUt(16).duration(2.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('gtceu:nonconducting_casing', '5x gtceu:platinum_double_wire', 'gtceu:vanadium_gallium_single_cable').itemOutputs('2x gtceu:electrolytic_cell').EUt(16).duration(2.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('gtceu:secure_maceration_casing', '4x create:crushing_wheel', '2x gtceu:ev_electric_motor').itemOutputs('2x gtceu:crushing_wheels').EUt(16).duration(2.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('gtceu:shock_proof_cutting_casing', '4x gtceu:titanium_buzz_saw_blade', '2x gtceu:ev_electric_motor').itemOutputs('2x gtceu:slicing_blades').EUt(16).duration(2.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('12x gtceu:mv_gas_collector', '12x gtceu:hv_gas_collector', '12x gtceu:ev_gas_collector', '16x gtceu:mv_field_generator', '8x gtceu:hv_field_generator', '4x gtceu:ev_field_generator', '4x #gtceu:circuits/luv', '4x gtceu:hastelloy_x_frame').inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 10000)).circuit(2).itemOutputs('gtceu:large_gas_collector').EUt(GTValues.VA[GTValues.EV] * 0.75).duration(40 * 20)
    e.recipes.gtceu.assembler().itemInputs('4x gtceu:hastelloy_x_plate', 'gtceu:tungsten_steel_frame', 'gtceu:iv_electric_motor', 'gtceu:ev_field_generator', 'gtceu:ev_emitter', 'gtceu:ev_sensor', '4x #gtceu:circuits/luv', 'gtceu:ev_assembler', 'gtceu:ev_circuit_assembler').itemOutputs('2x gtceu:assembly_line_casing').inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 1000)).EUt(GTValues.VA[GTValues.EV] * 0.95).duration(32.5 * 20)
    e.recipes.gtceu.assembler().itemInputs('2x gtceu:steel_plate', 'gtceu:fluid_filter', '2x gtceu:mv_electric_pump', '#gtceu:circuits/hv').itemOutputs('superflatcore:basic_air_intake_cover').inputFluids(Fluid.of('gtceu:tin', 144)).duration(8 * 20).EUt(GTValues.VA[GTValues.MV] * 0.8)
    e.recipes.gtceu.assembler().itemInputs('superflatcore:basic_air_intake_cover', '2x gtceu:aluminium_plate', '2x gtceu:hv_electric_pump', '#gtceu:circuits/ev').itemOutputs('superflatcore:advanced_air_intake_cover').inputFluids(Fluid.of('gtceu:soldering_alloy', 144)).duration(8 * 20).EUt(GTValues.VA[GTValues.HV] * 0.8)
    e.recipes.gtceu.assembler().itemInputs('superflatcore:advanced_air_intake_cover', '2x gtceu:stainless_steel_plate', '2x gtceu:ev_electric_pump', '#gtceu:circuits/iv').itemOutputs('superflatcore:elite_air_intake_cover').inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 144)).duration(8 * 20).EUt(GTValues.VA[GTValues.EV] * 0.8).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.assembler().itemInputs('superflatcore:elite_air_intake_cover', '2x gtceu:titanium_plate', '2x gtceu:iv_electric_pump', '#gtceu:circuits/luv').itemOutputs('superflatcore:ultimate_air_intake_cover').inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 144)).duration(8 * 20).EUt(GTValues.VA[GTValues.IV] * 0.8).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.assembler().itemInputs('create:brass_hand', Item.of('create:copper_backtank', '{Air:900}').strongNBT(), 'superflatcore:elite_air_intake_cover', '6x gtceu:double_beryllium_copper_plate', '4x gtceu:long_stainless_steel_rod', '2x gtceu:hv_electric_piston').inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 288)).itemOutputs(Item.of('create:extendo_grip', '{Damage:0,Unbreakable:1}')).duration(8 * 20).EUt(GTValues.VA[GTValues.EV] * 0.8).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.assembler().itemInputs('gtceu:iv_machine_hull', '2x gtceu:iv_quantum_tank', '6x gtceu:iv_electric_motor', '4x gtceu:iv_electric_pump', '4x #gtceu:circuits/iv', '2x gtceu:osmiridium_rotor').inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 1000)).itemOutputs('gtceu:digester').duration(8 * 20).EUt(GTValues.VA[GTValues.EV] * 0.8)
    e.recipes.gtceu.assembler().itemInputs('gtceu:iv_machine_hull', '8x gtceu:filter_casing', '4x #gtceu:circuits/luv', '12x #gtceu:circuits/iv', '16x gtceu:iv_electric_pump', '8x gtceu:ev_electric_pump', '16x gtceu:tungsten_steel_normal_fluid_pipe').inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 1000)).itemOutputs('gtceu:clarifier_purification_unit').duration(8 * 20).EUt(GTValues.VA[GTValues.EV] * 0.8).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.assembler().itemInputs('16x kubejs:machine_core_4', '4x gtceu:dense_rhodium_plated_palladium_plate', '8x #gtceu:circuits/luv', '3x gtceu:large_chemical_reactor', '3x gtceu:large_chemical_bath', '2x gtceu:large_circuit_assembler', '12x gtceu:iv_robot_arm', '8x gtceu:iv_electric_pump', '8x gtceu:hsss_rotor').inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 1000)).itemOutputs('gtceu:pcb_factory').duration(8 * 20).EUt(GTValues.VA[GTValues.EV] * 0.8)
    e.recipes.gtceu.assembler().itemInputs('4x kubejs:machine_core_4', '2x kubejs:cold_ice_casing', '2x gtceu:black_matter_frame', '4x gtceu:vacuum_freezer', '8x gtceu:zeron_100_gear', '12x #gtceu:circuits/luv', '8x gtceu:iv_field_generator', '8x gtceu:iv_electric_pump', '4x gtceu:iv_electric_piston').inputFluids(Fluid.of('gtceu:sodium_potassium', 2000)).itemOutputs('gtceu:cold_ice_freezer').duration(45 * 20).EUt(GTValues.VA[GTValues.IV]).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.assembler().itemInputs('4x kubejs:machine_core_4', '2x kubejs:blaze_casing', '2x gtceu:tungsten_steel_frame', '4x gtceu:electric_blast_furnace', '8x gtceu:molybdenum_disilicide_spring', '12x #gtceu:circuits/luv', '8x gtceu:iv_field_generator', '8x gtceu:iv_electric_pump', '4x gtceu:iv_electric_piston').inputFluids(Fluid.of('gtceu:sodium_potassium', 2000)).itemOutputs('gtceu:blaze_blast_furnace').duration(45 * 20).EUt(GTValues.VA[GTValues.IV])
    e.recipes.gtceu.assembler('kubejs:planetary_orbital_collector')
        .itemInputs(
            'gtceu:large_gas_collector',
            '2x gtceu:ev_glimmer_collector',
            '4x kubejs:machine_core_4',
            '4x gtnn:iridium_casing',
            '4x gtceu:refined_radiance_frame',
            '2x superflatcore:inconel_reinforced_casing',
            '4x gtceu:ev_field_generator',
            '4x superflatcore:elite_air_intake_cover',
            '8x #gtceu:circuits/luv'
        )
        .inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 2000))
        .itemOutputs('superflatcore:planetary_orbital_collector')
        .EUt(GTValues.VA[GTValues.IV])
        .duration(45 * 20)
        .cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.assembler().itemInputs('gtceu:ev_input_bus', 'ae2:drive', '4x #gtceu:circuits/iv', '4x ae2:cell_component_16k', '8x gtceu:hafnium_plate', '4x gtceu:zirconium_gear', '16x gtceu:vanadium_gallium_spring').inputFluids(Fluid.of('gtceu:ethyl_cyanoacrylate', 1000)).itemOutputs('gtceu:data_access_hatch').duration(45 * 20).EUt(GTValues.VA[GTValues.IV] * 0.43).cleanroom(CleanroomType.CLEANROOM)
    e.recipes.gtceu.assembler().itemInputs('gtceu:wood_drum', '5x gtceu:wrought_iron_plate').itemOutputs('flopper:flopper').EUt(2).duration(40 * 20)
    e.recipes.gtceu.assembler().itemInputs('minecraft:cauldron', '2x gtceu:mv_electric_pump', '#gtceu:circuits/mv').inputFluids(Fluid.of('water', 2000)).itemOutputs('gtceu:infinite_water_cover').duration(8 * 20).EUt(GTValues.VA[GTValues.MV])
    e.recipes.gtceu.assembler().itemInputs('kubejs:machine_core_1', '3x gtceu:caminite_brick_plate', '3x gtceu:tin_small_item_pipe', '2x gtceu:lead_ingot').circuit(2).itemOutputs('embers:mechanical_core').duration(4 * 20).EUt(8)
    e.recipes.gtceu.assembler().itemInputs('4x botania:livingrock_bricks', 'ars_nouveau:arcane_core', '2x kubejs:machine_core_2', '3x gtceu:lv_field_generator', '8x gtceu:magical_gold_ingot', '2x gtceu:mv_electric_pump', '16x embers:ember_crystal', '7x botania:rune_mana').inputFluids(Fluid.of('tconstruct:molten_pig_iron', 360)).itemOutputs('superflatcore:mana_oppressor').EUt(33).duration(38 * 20)
    e.recipes.gtceu.assembler().itemInputs('botania:chiseled_livingrock_bricks', '4x ars_nouveau:source_jar', '7x gtceu:magical_gold_nugget', '2x gtceu:lv_field_generator').inputFluids(Fluid.of('gtceu:glue', 450)).itemOutputs('superflatcore:mana_fluid_input_hatch').EUt(17).duration(4 * 20)
    e.recipes.gtceu.assembler().itemInputs('gtceu:polyvinyl_chloride_foil', '3x minecraft:paper').itemOutputs('minecraft:book').inputFluids(Fluid.of('oritong:latex')).EUt(16).duration(2 * 20)
    e.recipes.gtceu.assembler().itemInputs('2x gtceu:double_steel_plate', '2x gtceu:glass_tube', '2x gtceu:graphite_dust', '2x gtceu:fine_copper_wire', 'gtceu:red_alloy_rod').itemOutputs('mekanism:electrolytic_core').EUt(GTValues.VA[GTValues.LV]).duration(6 * 20)
    e.recipes.gtceu.assembler('kubejs:drill_head_aluminium').itemInputs('4x #forge:plates/aluminium', '4x #forge:plates/steel').itemOutputs('gtceu:aluminium_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_blue_steel').itemInputs('4x #forge:plates/blue_steel', '4x #forge:plates/steel').itemOutputs('gtceu:blue_steel_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_bronze').itemInputs('4x #forge:plates/bronze', '4x #forge:plates/steel').itemOutputs('gtceu:bronze_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_cobalt_brass').itemInputs('4x #forge:plates/cobalt_brass', '4x #forge:plates/steel').itemOutputs('gtceu:cobalt_brass_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_damascus_steel').itemInputs('4x #forge:plates/damascus_steel', '4x #forge:plates/steel').itemOutputs('gtceu:damascus_steel_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_diamond').itemInputs('4x #forge:plates/diamond', '4x #forge:plates/steel').itemOutputs('gtceu:diamond_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_duranium').itemInputs('4x #forge:plates/duranium', '4x #forge:plates/steel').itemOutputs('gtceu:duranium_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_hsse').itemInputs('4x #forge:plates/hsse', '4x #forge:plates/steel').itemOutputs('gtceu:hsse_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_invar').itemInputs('4x #forge:plates/invar', '4x #forge:plates/steel').itemOutputs('gtceu:invar_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_iron').itemInputs('4x #forge:plates/iron', '4x #forge:plates/steel').itemOutputs('gtceu:iron_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_naquadah_alloy').itemInputs('4x #forge:plates/naquadah_alloy', '4x #forge:plates/steel').itemOutputs('gtceu:naquadah_alloy_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_netherite').itemInputs('4x #forge:plates/netherite', '4x #forge:plates/steel').itemOutputs('gtceu:netherite_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_neutronium').itemInputs('4x #forge:plates/neutronium', '4x #forge:plates/steel').itemOutputs('gtceu:neutronium_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_red_steel').itemInputs('4x #forge:plates/red_steel', '4x #forge:plates/steel').itemOutputs('gtceu:red_steel_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_rose_gold').itemInputs('4x #forge:plates/rose_gold', '4x #forge:plates/steel').itemOutputs('gtceu:rose_gold_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_stainless_steel').itemInputs('4x #forge:plates/stainless_steel', '4x #forge:plates/steel').itemOutputs('gtceu:stainless_steel_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_steel').itemInputs('8x #forge:plates/steel').itemOutputs('gtceu:steel_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_sterling_silver').itemInputs('4x #forge:plates/sterling_silver', '4x #forge:plates/steel').itemOutputs('gtceu:sterling_silver_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_titanium').itemInputs('4x #forge:plates/titanium', '4x #forge:plates/steel').itemOutputs('gtceu:titanium_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_tungsten_carbide').itemInputs('4x #forge:plates/tungsten_carbide', '4x #forge:plates/steel').itemOutputs('gtceu:tungsten_carbide_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_tungsten_steel').itemInputs('4x #forge:plates/tungsten_steel', '4x #forge:plates/steel').itemOutputs('gtceu:tungsten_steel_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_ultimet').itemInputs('4x #forge:plates/ultimet', '4x #forge:plates/steel').itemOutputs('gtceu:ultimet_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_vanadium_steel').itemInputs('4x #forge:plates/vanadium_steel', '4x #forge:plates/steel').itemOutputs('gtceu:vanadium_steel_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler('kubejs:drill_head_wrought_iron').itemInputs('4x gtceu:wrought_iron_plate', '4x gtceu:diamond_plate').itemOutputs('gtceu:wrought_iron_drill_head').circuit(6).EUt(20).duration(160)
    e.recipes.gtceu.assembler().notConsumable('tgears:hand_cast').itemInputs('create:andesite_alloy').inputFluids(Fluid.of('gtceu:brass', 1296)).itemOutputs('create:brass_hand').EUt(30).duration(8 * 20)
    e.recipes.gtceu.assembler().notConsumable('tgears:whisk_cast').itemInputs('create:andesite_alloy').inputFluids(Fluid.of('gtceu:iron', 1296)).itemOutputs('create:whisk').EUt(30).duration(8 * 20)
    e.recipes.gtceu.assembler('kubejs:assembler/wood_drum').itemInputs('#minecraft:planks', '2x gtceu:long_steel_rod').itemOutputs('gtceu:wood_drum').circuit(2).EUt(GTValues.VA[GTValues.ULV]).duration(4 * 20)
    let mv_dual_hatch_polymers = [
        ['polyethylene', 864],
        ['polytetrafluoroethylene', 432],
        ['polybenzimidazole', 216]
    ]
    let mv_dual_hatches = [
        ['import', 'gtceu:mv_dual_input_hatch', 1],
        ['export', 'gtceu:mv_dual_output_hatch', 2]
    ]
    mv_dual_hatches.forEach(([dir, output, circuit]) => {
        mv_dual_hatch_polymers.forEach(([polymer, amount]) => {
            e.recipes.gtceu.assembler(`kubejs:assembler/dual_${dir}_bus_mv_${polymer}`)
                .itemInputs('gtceu:mv_input_bus', 'gtceu:mv_input_hatch', 'gtceu:stainless_steel_nonuple_fluid_pipe', '3x #forge:frames/aluminium')
                .circuit(circuit)
                .inputFluids(Fluid.of(`gtceu:${polymer}`, amount))
                .itemOutputs(output)
                .EUt(GTValues.VA[GTValues.MV])
                .duration(300)
        })
    })
})
