// 极端温度波动净化单元外形生成器（GTCEu 风格）
// 安装位置：整合包/kubejs/server_scripts/extreme_temperature_purification_unit_shape.js
// 使用方法：站在机器正面外侧、脚下为地面，并水平看向机器朝向，然后执行：
// /kubejs custom_command extreme_temp_purifier
// 结构尺寸：宽 11 × 深 9 × 高 11（含顶部循环塔）

ServerEvents.customCommand('extreme_temp_purifier', event => {
    const player = event.player
    const name = player.getGameProfile().getName()
    const commands = [
        // 基座与外壳
        'fill ^-5 ^-1 ^1 ^5 ^-1 ^9 gtceu:watertight_casing',
        'fill ^-5 ^0 ^1 ^-5 ^5 ^9 gtceu:naquadah_alloy_frame',
        'fill ^5 ^0 ^1 ^5 ^5 ^9 gtceu:naquadah_alloy_frame',
        'fill ^-4 ^0 ^9 ^4 ^5 ^9 gtceu:watertight_casing',
        'fill ^-5 ^6 ^1 ^5 ^6 ^9 gtceu:watertight_casing',
        'fill ^-4 ^0 ^2 ^4 ^5 ^8 air',

        // 正面冷热双窗与控制核心
        'fill ^-4 ^0 ^1 ^4 ^5 ^1 gtceu:watertight_casing',
        'fill ^-4 ^1 ^1 ^-2 ^4 ^1 minecraft:blue_stained_glass',
        'fill ^2 ^1 ^1 ^4 ^4 ^1 minecraft:red_stained_glass',
        'setblock ^0 ^1 ^1 gtceu:iv_machine_hull',
        'setblock ^0 ^2 ^1 minecraft:cyan_stained_glass',
        'setblock ^0 ^3 ^1 minecraft:sea_lantern',
        'setblock ^-4 ^3 ^1 kubejs:cold_ice_casing',
        'setblock ^4 ^3 ^1 kubejs:blaze_casing',

        // 左侧冷端净化腔
        'fill ^-4 ^0 ^3 ^-2 ^4 ^7 kubejs:cold_ice_casing',
        'fill ^-3 ^1 ^3 ^-2 ^3 ^7 gtceu:tempered_glass',
        'fill ^-4 ^1 ^4 ^-4 ^3 ^6 gtceu:tungstensteel_pipe_casing',
        'setblock ^-3 ^2 ^5 minecraft:sea_lantern',
        'setblock ^-4 ^2 ^5 gtceu:heat_vent',
        'setblock ^-5 ^1 ^4 gtceu:tungstensteel_pipe_casing',
        'setblock ^-5 ^2 ^4 gtceu:tungstensteel_pipe_casing',

        // 中央温度冲击净化腔
        'fill ^-1 ^0 ^3 ^1 ^4 ^7 gtceu:stainless_steel_frame',
        'fill ^-1 ^1 ^3 ^1 ^3 ^7 gtceu:tempered_glass',
        'fill ^0 ^1 ^4 ^0 ^3 ^6 minecraft:cyan_stained_glass',
        'setblock ^0 ^1 ^5 minecraft:sea_lantern',
        'setblock ^0 ^2 ^5 kubejs:periodicium_coil_block',
        'setblock ^0 ^3 ^5 minecraft:sea_lantern',
        'setblock ^-1 ^2 ^5 minecraft:lightning_rod',
        'setblock ^1 ^2 ^5 minecraft:lightning_rod',

        // 右侧热端净化腔
        'fill ^2 ^0 ^3 ^4 ^4 ^7 kubejs:blaze_casing',
        'fill ^2 ^1 ^3 ^3 ^3 ^7 gtceu:tempered_glass',
        'fill ^4 ^1 ^4 ^4 ^3 ^6 gtceu:tungstensteel_pipe_casing',
        'setblock ^3 ^2 ^5 minecraft:sea_lantern',
        'setblock ^4 ^2 ^5 gtceu:heat_vent',
        'setblock ^5 ^1 ^6 gtceu:tungstensteel_pipe_casing',
        'setblock ^5 ^2 ^6 gtceu:tungstensteel_pipe_casing',

        // 顶部冷热循环线圈与泄压塔
        'fill ^-4 ^6 ^3 ^-2 ^6 ^7 kubejs:cold_ice_casing',
        'fill ^2 ^6 ^3 ^4 ^6 ^7 kubejs:blaze_casing',
        'fill ^-1 ^6 ^3 ^1 ^6 ^7 gtceu:stainless_steel_frame',
        'setblock ^-3 ^7 ^5 kubejs:cold_ice_casing',
        'setblock ^3 ^7 ^5 kubejs:blaze_casing',
        'setblock ^0 ^7 ^5 kubejs:periodicium_coil_block',
        'fill ^-1 ^8 ^4 ^1 ^8 ^6 gtceu:watertight_casing',
        'fill ^-1 ^9 ^4 ^1 ^9 ^6 gtceu:filter_casing',
        'setblock ^0 ^10 ^5 minecraft:iron_bars',

        // 温度波动指示灯与角部加强件
        'setblock ^-5 ^5 ^2 minecraft:blue_stained_glass',
        'setblock ^5 ^5 ^2 minecraft:red_stained_glass',
        'setblock ^-5 ^5 ^8 minecraft:blue_stained_glass',
        'setblock ^5 ^5 ^8 minecraft:red_stained_glass',
        'setblock ^-5 ^6 ^1 gtceu:stainless_steel_frame',
        'setblock ^5 ^6 ^1 gtceu:stainless_steel_frame',
        'setblock ^-5 ^6 ^9 gtceu:stainless_steel_frame',
        'setblock ^5 ^6 ^9 gtceu:stainless_steel_frame'
    ]

    for (const command of commands) {
        Utils.server.runCommandSilent(`execute as ${name} at ${name} rotated ~ 0 run ${command}`)
    }
    player.tell('极端温度波动净化单元外形已生成：冷热双腔、中央温度冲击腔、顶部循环塔。')
})
