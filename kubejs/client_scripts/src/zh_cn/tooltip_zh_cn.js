ItemEvents.tooltip(e => {
})
//格式[物品, tooltip]
let tooltip_zh_cn = [
    ['kubejs:stone_hammer', '过于粗糙，无法用来合成其它东西，只能用来在工作台敲碎方块'],
    ['mekanism:basic_control_circuit', '§aULV等级'],
    ['kubejs:general_circuit_ulv', 'ULV等级'],
    ['mekanism:advanced_control_circuit', '§cLV级电路'],
    ['mekanism:elite_control_circuit', '§bMV级电路'],
    ['kubejs:general_circuit_ulv', 'ULV级电路'],
    ['kubejs:general_circuit_lv', 'LV级电路'],
    ['kubejs:general_circuit_mv', 'MV级电路'],
    ['kubejs:general_circuit_hv', 'HV级电路'],
    ['kubejs:general_circuit_ev', 'EV级电路'],
    ['kubejs:general_circuit_iv', 'IV级电路'],
    ['kubejs:general_circuit_luv', 'LuV级电路'],
    ['kubejs:general_circuit_zpm', 'ZPM级电路'],
    ['kubejs:general_circuit_uv', 'UV级电路'],
    ['kubejs:general_circuit_uhv', 'UHV级电路'],
    ['kubejs:general_circuit_uev', 'UEV级电路'],
    ['kubejs:general_circuit_uiv', 'UIV级电路'],
    ['kubejs:general_circuit_uxv', 'UXV级电路'],
    ['kubejs:general_circuit_opv', 'OpV级电路'],
    ['kubejs:general_circuit_max', 'MAX级电路'],
    ['minecraft:smooth_stone', '可以用 石头 在熔炉中烧制而成，但是不能用 §o石头§r 烧制而成。\n↑这真的是有区别的！↑'],
    ['gtceu:pcb_factory', '通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型：PCB工厂'],
    ['gtceu:dimensionally_transcendent_isomolecular_reactor', '耗时倍数：0.2，耗能倍数：0.4\n按照线圈温度并行，每提高900K并行x2\n此机器以批处理模式运行配方\n仅支持激光仓\n该机器拥有跨配方并行机制\n无损超频\n可用配方类型：大型化学反应釜、化学浸洗机、超级化工厂、PCB工厂'],
    ['gtceu:dimensionally_transcendent_isothermal_furnace', '耗时倍数：0.2，耗能倍数：0.4\n按照线圈温度并行，每提高900K并行x2\n此机器以批处理模式运行配方\n仅支持激光仓\n该机器拥有跨配方并行机制\n无损超频\n可用配方类型：电炉、合金炉、电力高炉、合金冶炼炉'],
    ['gtceu:dimensionally_transcendent_isovac_freezer', '耗时倍数：0.2，耗能倍数：0.4\n通过并行控制仓让机器同时处理多个相同配方。\n此机器以批处理模式运行配方\n仅支持激光仓\n该机器拥有跨配方并行机制\n无损超频\n可用配方类型：真空冷冻机、等离子冷凝'],
    ['gtceu:digester', '使用白铜后的每个线圈等级可以减少10%能源消耗。\n通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型：煮解池'],
    ['gtceu:directional_void_miner', '通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型：定向虚空矿机'],
    ['gtceu:large_metallurgic_infuser', '通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型：冶金富集器，富集提取器，富集灌注器'],
    ['gtceu:large_rock_breaker', '通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型：碎岩机'],
    ['gtceu:dissolving_tank', '通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型：溶解罐\n当输入和配方不成比例时，该机器将吞入所有输入并在运行完成后不输出任何产出。'],
    ['dont_touch_me:dont_touch_me', '别碰我。'],
    ['kubejs:nether_data', '闪存夹余烬面粉塔可'],
    ['kubejs:end_data', '闪存夹粉碎末地石塔可'],
    ['bettergtae:large_molecular_assembler', '最大并行数：2147483647\n可通过合成样板仓放入合成样板、锻造样板、切石样板。'],
    ['gtceu:large_chemical_plant', '耗时倍数：1.5\n按照线圈温度并行，每提高900K并行x2\n无损超频\n使用白铜后的每个线圈等级可以减少10%能源消耗。\n白铜线圈会使效率降低25%，坎塔尔合金后的每个线圈都会增加50%的速度。\n可用配方类型：大型化学反应釜'],
    ['gtceu:blaze_blast_furnace', '耗时倍数x0.7\n耗能倍数x0.85\n运行时需每秒提供18x(功率/120)^0.5mB的液态烈焰\n最大并行数固定为256\n无损超频\n超过MV之后的每一级电压，都会将温度提高100K\n可用配方类型：电力高炉\n机器贴图来源：GTOCore'],
    ['gtceu:blaze_blast_smelter', '耗时倍数x0.7\n耗能倍数x0.85\n运行时需每秒提供36x(功率/120)^0.5mB的液态烈焰\n最大并行数固定为256\n无损超频\n超过MV之后的每一级电压，都会将温度提高100K\n可用配方类型：合金冶炼炉\n机器贴图来源：GTOCore'],
    ['gtceu:platdur_s_gate', '通过并行控制仓让机器同时处理多个相同配方。\n仅支持激光仓\n白铜线圈会使效率降低25%，坎塔尔合金后的每个线圈都会增加50%的速度。\n可用配方类型：铂得之门'],
    ['gtceu:cold_ice_freezer', '耗时倍数x0.7\n耗能倍数x0.85\n运行时需每秒提供72x(功率/120)^0.5mB的液态冰\n最大并行数固定为256\n无损超频\n可用配方类型：真空冷冻机\n机器贴图来源：GTOCore'],
    ['gtceu:cultivation_chamber', '通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型：生物培养室'],
    ['gtceu:clarifier_purification_unit', '通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型：澄清净化单元'],
    ['gtceu:flocculation_purification_unit', '通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型：絮凝净化单元'],
    ['gtceu:petrochemical_factory', '通过并行控制仓让机器同时处理多个相同配方。\n白铜线圈会使效率降低25%，坎塔尔合金后的每个线圈都会增加50%的速度。\n可用配方类型：石化工厂'],
    ['superflatcore:radioactive_fluid_tank', '只能存储核废料等部分放射性流体'],
    ['superflatcore:supercritical_steam_turbine', '机器贴图来源：GTOCore'],
    ['gtceu:isa_mill', '通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型：湿法碾磨\n机器贴图来源：GTOCore'],
    ['gtceu:flotation_cell_regulator', '通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型：浮选选矿\n机器贴图/结构来源：GTOCore'],
    ['superflatcore:mana_oppressor', '当此机器处于魔力灌注模式时\n机器正中央最底部的方块决定灌注配方\n具体使用方块可以在EMI的输入物品下方催化剂槽查看\n \n此模式下，机器无法使用并行仓\n并行上限固定为2147483647\n————————————————\n当此机器处于魔力压迫模式时\n机器正中央最底部的方块固定为魔力销毁器\n \n此模式下，机器可以通过并行控制仓让机器同时处理多个相同配方\n————————————————\n该机器使用魔力输入仓输入魔力\n可用配方类型：魔力灌注，魔力压迫'],
    ['superflatcore:structure_detect', '对着空气潜行右键，可以切换线缆伪装板的开启关闭状态'],
    ['minecart:diamond_ore', '这是一个虚假的钻石矿石，但是，为什么？'],
    ['superflatcore:large_coke_oven', '最大并行数固定为32\n可用配方类型：焦炉'],
    ['superflatcore:steel_component_assembly_line', '§7很抱歉，它并不能节省你的材料……§r\n耗时倍数x2\n耗能倍数x0.9\n可组装的最大部件等级取决于消声仓等级\n消声仓为满时机器停机\n仅允许有且仅有§6一个§r能源仓\n最大并行数固定为32\n可用配方类型：原始部件装配线'],
    ['gtceu:electric_implosion_compressor', '通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型：电力聚爆压缩机、引力震爆\n结构来源：GTNH'],
    ['gtceu:ozonation_purification_unit', '通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型：臭氧净化单元\n当输入和配方不成比例时，该机器将吞入所有输入并在运行完成后不输出任何产出。'],
    ['gtceu:eternal_star_forge_tower', '通过并行控制仓让机器同时处理多个相同配方。\n仅支持激光仓\n可用配方类型：锻星塔\n部分贴图来源：GTOCore\n机器结构来源：GTNH'],
    ['gtceu:large_assembler', '额外可用配方类型：应用能源组装机'],
    ['superflatcore:large_rocket_engine', '输出功率上限：∞\n该机器输出功率仅受动力仓限制\n未增压时在49000EU/t及94000EU/t处存在降低效率的软上限\n§c动力仓输出功率若低于机器输出功率，产出的多余能源会被浪费§r\n————————————————\n§c未启动时请勿放入火箭燃料——启动时燃料自动销毁！§r\n燃烧过程需额外输入：\n每60min消耗 §a1000B§r 二氧化碳（增压时x3）\n每tick消耗当前EU/t §a1%§r 的空气（仅可通过进气仓输入）\n每tick消耗当前EU/t §a0.3%§r 的液氢进行增压（可选）\n————————————————\n空气耗尽时，它将停机并需要手动重启\n增压会将软上限提升至147000EU/t及282000EU/t\n预热时间取决于当前输出功率，为 60-180 秒\n使用转子仓以自动装填转子支架\n允许使用激光仓\n可用配方类型：火箭燃料发电\n机器结构来源：VOYAGER'],
    ['superflatcore:planetary_orbital_collector', '§c机器中心不在Z坐标±8内时无法运行\n通过并行控制仓让机器同时处理多个相同配方。\n可用配方类型："微光"收集器、轨道气体采集\n机器结构来源：GTNH'],
    ['superflatcore:mechanical_mixing_tank', '§d安山合金的机器折不起这么折腾……§r\n耗时倍数x0.9\n耗能倍数x0.7\n最大并行数固定为16\n§a该机器拥有特殊机制：机魂活跃度(机器工作时，机魂活跃度将增加)§r\n§c机魂活跃度越大，机器耗时倍数越大(最大运行时长为原配方2.7x)§r\n§a机器未运行时，机魂活跃度将快速下降§r\n可用配方类型：搅拌机\n机器结构来源：VOYAGER']
]
let color_tooltip_zh_cn = [
    ['avaritia:infinity_elytra', '"圣城！请带着无翼的我们乘风而起吧！"'],
    ['kubejs:lost_item', '"遗失于时间夹缝的禁忌残响——无相，无名，无记录。任何探知皆为僭越，任何观测皆为诅咒；其内里是连神明都拒写注脚的深渊，唯有无知，方为庇护。"'],
    ['angelring:angel_ring', '以凡铁与欲望铸成的人造伪翼。飞行并非恩赐，而是对重力的叛逃；每升一尺，便向虚空抵押一分灵魂。你以为是征服，实则天空早已为每个僭越者预留了坠落的坐标。'],
    ['kubejs:vivid_stasis_ingot', '你拿着它。那感觉就像——你经历了数不清的循环。'],
    ['kubejs:periodicium_ingot', '一即为全，全即为一。'],
    ['kubejs:abyssal_alloy_ingot', '从那片猩红的世界归来！'],
    ['superflatcore:black_hole', '请不要在你的工业区里释放！']
]
let color_tooltip_added = [
    'superflatcore:mechanical_mixing_tank',
    'superflatcore:planetary_orbital_collector',
    'superflatcore:large_rocket_engine',
    'gtceu:cultivation_chamber',
    'gtceu:eternal_star_forge_tower',
    'gtceu:ozonation_purification_unit',
    'gtceu:electric_implosion_compressor',
    'superflatcore:transdimensional_parallel_hatch',
    'superflatcore:steel_component_assembly_line',
    'superflatcore:large_coke_oven',
    'superflatcore:structure_detect',
    'superflatcore:mana_oppressor',
    'gtceu:large_rock_breaker',
    'gtceu:flocculation_purification_unit',
    'gtceu:clarifier_purification_unit',
    'gtceu:cold_ice_freezer',
    'gtceu:platdur_s_gate',
    'gtceu:blaze_blast_smelter',
    'gtceu:digester',
    'gtceu:dimensionally_transcendent_isomolecular_reactor',
    'gtceu:dimensionally_transcendent_isothermal_furnace',
    'gtceu:dimensionally_transcendent_isovac_freezer',
    'gtceu:large_chemical_plant',
    'gtceu:blaze_blast_furnace',
    'superflatcore:super_infinite_water_cover',
    'superflatcore:basic_air_intake_cover',
    'superflatcore:advanced_air_intake_cover',
    'superflatcore:elite_air_intake_cover',
    'superflatcore:ultimate_air_intake_cover',
    'superflatcore:creative_air_intake_cover',
    'superflatcore:configurable_auto_maintenance_hatch',
    'superflatcore:cleaning_configurable_auto_maintenance_hatch',
    'superflatcore:sterile_cleaning_configurable_auto_maintenance_hatch',
    'superflatcore:creative_sterile_cleaning_configurable_auto_maintenance_hatch',
    'superflatcore:uv_1048576a_laser_target_hatch',
    'superflatcore:uhv_1048576a_laser_target_hatch',
    'superflatcore:iv_1048576a_laser_source_hatch',
    'superflatcore:luv_1048576a_laser_source_hatch',
    'superflatcore:zpm_1048576a_laser_source_hatch',
    'superflatcore:uv_1048576a_laser_source_hatch',
    'superflatcore:uhv_1048576a_laser_source_hatch',
    'superflatcore:iv_4194304a_laser_target_hatch',
    'superflatcore:luv_4194304a_laser_target_hatch',
    'superflatcore:hv_energy_input_hatch_64a',
    'superflatcore:ev_energy_input_hatch_64a',
    'superflatcore:iv_energy_input_hatch_64a',
    'superflatcore:luv_energy_input_hatch_64a',
    'superflatcore:zpm_energy_input_hatch_64a',
    'superflatcore:uv_energy_input_hatch_64a',
    'superflatcore:uhv_energy_input_hatch_64a',
    'superflatcore:hv_energy_output_hatch_64a',
    'superflatcore:ev_energy_output_hatch_64a',
    'superflatcore:iv_energy_output_hatch_64a',
    'superflatcore:luv_energy_output_hatch_64a',
    'superflatcore:zpm_energy_output_hatch_64a',
    'superflatcore:uv_energy_output_hatch_64a',
    'superflatcore:uhv_energy_output_hatch_64a',
    'superflatcore:iv_262144a_laser_target_hatch',
    'superflatcore:luv_262144a_laser_target_hatch',
    'superflatcore:zpm_262144a_laser_target_hatch',
    'superflatcore:uv_262144a_laser_target_hatch',
    'superflatcore:uhv_262144a_laser_target_hatch',
    'superflatcore:iv_262144a_laser_source_hatch',
    'superflatcore:luv_262144a_laser_source_hatch',
    'superflatcore:zpm_262144a_laser_source_hatch',
    'superflatcore:uv_262144a_laser_source_hatch',
    'superflatcore:uhv_262144a_laser_source_hatch',
    'superflatcore:iv_1048576a_laser_target_hatch',
    'superflatcore:luv_1048576a_laser_target_hatch',
    'superflatcore:zpm_1048576a_laser_target_hatch',
    'superflatcore:iv_262144a_wireless_laser_source_hatch',
    'superflatcore:luv_262144a_wireless_laser_source_hatch',
    'superflatcore:zpm_262144a_wireless_laser_source_hatch',
    'superflatcore:uv_262144a_wireless_laser_source_hatch',
    'superflatcore:uhv_262144a_wireless_laser_source_hatch',
    'superflatcore:iv_1048576a_wireless_laser_target_hatch',
    'superflatcore:luv_1048576a_wireless_laser_target_hatch',
    'superflatcore:zpm_1048576a_wireless_laser_target_hatch',
    'superflatcore:uv_1048576a_wireless_laser_target_hatch',
    'superflatcore:zpm_4194304a_laser_target_hatch',
    'superflatcore:uv_4194304a_laser_target_hatch',
    'superflatcore:uhv_4194304a_laser_target_hatch',
    'superflatcore:iv_4194304a_laser_source_hatch',
    'superflatcore:luv_4194304a_laser_source_hatch',
    'superflatcore:zpm_4194304a_laser_source_hatch',
    'superflatcore:uv_4194304a_laser_source_hatch',
    'superflatcore:uhv_4194304a_laser_source_hatch',
    'superflatcore:hv_64a_wireless_energy_input_hatch',
    'superflatcore:ev_64a_wireless_energy_input_hatch',
    'superflatcore:iv_64a_wireless_energy_input_hatch',
    'superflatcore:luv_64a_wireless_energy_input_hatch',
    'superflatcore:zpm_64a_wireless_energy_input_hatch',
    'superflatcore:uv_64a_wireless_energy_input_hatch',
    'superflatcore:uhv_64a_wireless_energy_input_hatch',
    'superflatcore:hv_64a_wireless_energy_output_hatch',
    'superflatcore:ev_64a_wireless_energy_output_hatch',
    'superflatcore:iv_64a_wireless_energy_output_hatch',
    'superflatcore:luv_64a_wireless_energy_output_hatch',
    'superflatcore:zpm_64a_wireless_energy_output_hatch',
    'superflatcore:uv_64a_wireless_energy_output_hatch',
    'superflatcore:uhv_64a_wireless_energy_output_hatch',
    'superflatcore:iv_262144a_wireless_laser_target_hatch',
    'superflatcore:luv_262144a_wireless_laser_target_hatch',
    'superflatcore:zpm_262144a_wireless_laser_target_hatch',
    'superflatcore:uv_262144a_wireless_laser_target_hatch',
    'superflatcore:uhv_262144a_wireless_laser_target_hatch',
    'superflatcore:uhv_1048576a_wireless_laser_target_hatch',
    'superflatcore:iv_1048576a_wireless_laser_source_hatch',
    'superflatcore:luv_1048576a_wireless_laser_source_hatch',
    'superflatcore:zpm_1048576a_wireless_laser_source_hatch',
    'superflatcore:uv_1048576a_wireless_laser_source_hatch',
    'superflatcore:uhv_1048576a_wireless_laser_source_hatch',
    'superflatcore:iv_4194304a_wireless_laser_target_hatch',
    'superflatcore:luv_4194304a_wireless_laser_target_hatch',
    'superflatcore:zpm_4194304a_wireless_laser_target_hatch',
    'superflatcore:uv_4194304a_wireless_laser_target_hatch',
    'superflatcore:uhv_4194304a_wireless_laser_target_hatch',
    'superflatcore:iv_4194304a_wireless_laser_source_hatch',
    'superflatcore:luv_4194304a_wireless_laser_source_hatch',
    'superflatcore:zpm_4194304a_wireless_laser_source_hatch',
    'superflatcore:uv_4194304a_wireless_laser_source_hatch',
    'superflatcore:uhv_4194304a_wireless_laser_source_hatch',
    "gtceu:lv_dual_input_hatch",
    "gtceu:mv_dual_input_hatch",
    "gtceu:hv_dual_input_hatch",
    "gtceu:ev_dual_input_hatch",
    "gtceu:iv_dual_input_hatch",
    "gtceu:lv_dual_output_hatch",
    "gtceu:mv_dual_output_hatch",
    "gtceu:hv_dual_output_hatch",
    "gtceu:ev_dual_output_hatch",
    "gtceu:iv_dual_output_hatch",
    'gtceu:pcb_factory',
    'gtceu:directional_void_miner',
    "gtceu:large_metallurgic_infuser",
    "gtceu:dissolving_tank",
    "gtceu:large_gas_collector"
]
let color_tooltip_modified = [
    'gtceu:iv_parallel_hatch',
    'gtceu:luv_parallel_hatch',
    'gtceu:zpm_parallel_hatch',
    'gtceu:uv_parallel_hatch',
    'expatternprovider:infinity_cell',
    'merequester:requester',
    'ars_nouveau:dominion_wand',
    "gtceu:luv_dual_input_hatch",
    "gtceu:zpm_dual_input_hatch",
    "gtceu:uv_dual_input_hatch",
    "gtceu:uhv_dual_input_hatch",
    "gtceu:luv_dual_output_hatch",
    "gtceu:zpm_dual_output_hatch",
    "gtceu:uv_dual_output_hatch",
    "gtceu:uhv_dual_output_hatch",
    'tconstruct:crafting_station',
    'bettergtae:large_molecular_assembler'
]

const COLOR_TOOLTIP_STYLE = {
    nodes: [[255, 255, 0], [0, 255, 255], [255, 0, 255]],
    length: 4,
    time: 2
}

let colorTooltipIds = []
function addColorTooltipId(id) {
    if (colorTooltipIds.indexOf(id) === -1) {
        colorTooltipIds.push(id)
    }
}

color_tooltip_zh_cn.forEach(item => addColorTooltipId(item[0]))
color_tooltip_added.forEach(key => addColorTooltipId(key))
color_tooltip_modified.forEach(key => addColorTooltipId(key))

let colorTooltipSharedRoot = typeof global !== 'undefined' ? global : this
colorTooltipSharedRoot.colorTooltipEntries = colorTooltipIds.map(id => ({
    key: 'ctt.' + id,
    id: id,
    nodes: COLOR_TOOLTIP_STYLE.nodes,
    length: COLOR_TOOLTIP_STYLE.length,
    time: COLOR_TOOLTIP_STYLE.time
}))

ItemEvents.tooltip(e => {
    tooltip_zh_cn.forEach(item => {
        const key = item[0]
        const text = item[1]
        const lines = text.split('\n')

        lines.forEach((line, index) => {
            const langKey = 'tt.' + key + (lines.length > 1 ? '.' + index : '')
            e.add(key, Text.translate(langKey))
        })
    })
})

ClientEvents.lang('zh_cn', e => {
    tooltip_zh_cn.forEach(item => {
        const key = item[0]
        const text = item[1]
        const lines = text.split('\n')

        lines.forEach((line, index) => {
            const langKey = 'tt.' + key + (lines.length > 1 ? '.' + index : '')
            e.add(langKey, line)
        })
    })
    color_tooltip_zh_cn.forEach(item => {
        const key = item[0]
        const text = item[1]
        e.add('ctt.' + key, text)
    })
    color_tooltip_added.forEach(key => {
        e.add('ctt.' + key, '由钻石大陆加豪版添加')
    })
    color_tooltip_modified.forEach(key => {
        e.add('ctt.' + key, '由钻石大陆加豪版修改')
    })
})
