// 臭氧净化单元外形生成器（GTCEu 风格）
// 安装位置：整合包/kubejs/server_scripts/ozone_unit_shape.js
// 使用方法：站在机器正面外侧、脚下为地面，并水平看向机器朝向，然后执行：
// /kubejs custom_command ozone_unit
// 结构尺寸：宽 9 × 深 9 × 高 10（含顶部排气塔）

ServerEvents.customCommand('ozone_unit', event => {
    const player = event.player
    const name = player.getGameProfile().getName()
    const commands = [
        // 基座与外壳
        'fill ^-4 ^-1 ^1 ^4 ^-1 ^9 gtceu:watertight_casing',
        'fill ^-4 ^0 ^1 ^-4 ^4 ^9 gtceu:watertight_casing',
        'fill ^4 ^0 ^1 ^4 ^4 ^9 gtceu:watertight_casing',
        'fill ^-3 ^0 ^9 ^3 ^4 ^9 gtceu:watertight_casing',
        'fill ^-4 ^5 ^1 ^4 ^5 ^9 gtceu:clean_machine_casing',
        'fill ^-3 ^0 ^2 ^3 ^4 ^8 air',

        // 正面观察窗与控制器
        'fill ^-3 ^0 ^1 ^3 ^4 ^1 gtceu:watertight_casing',
        'fill ^-2 ^1 ^1 ^2 ^3 ^1 gtceu:tempered_glass',
        'setblock ^0 ^1 ^1 gtceu:iv_machine_hull',
        'setblock ^-3 ^1 ^1 gtceu:heat_vent',
        'setblock ^3 ^1 ^1 gtceu:heat_vent',
        'setblock ^-3 ^3 ^1 minecraft:sea_lantern',
        'setblock ^3 ^3 ^1 minecraft:sea_lantern',

        // 中央臭氧反应腔：青色玻璃与发光核心
        'fill ^-2 ^0 ^3 ^2 ^0 ^7 gtceu:stainless_steel_frame',
        'fill ^-2 ^4 ^3 ^2 ^4 ^7 gtceu:stainless_steel_frame',
        'fill ^-2 ^1 ^3 ^-2 ^3 ^7 gtceu:tempered_glass',
        'fill ^2 ^1 ^3 ^2 ^3 ^7 gtceu:tempered_glass',
        'fill ^-1 ^1 ^4 ^1 ^3 ^6 minecraft:cyan_stained_glass',
        'setblock ^0 ^2 ^5 minecraft:sea_lantern',
        'setblock ^0 ^1 ^5 minecraft:sea_lantern',
        'setblock ^0 ^3 ^5 minecraft:sea_lantern',
        'setblock ^-1 ^2 ^5 minecraft:lightning_rod',
        'setblock ^1 ^2 ^5 minecraft:lightning_rod',

        // 两侧过滤/管路模块
        'fill ^-3 ^0 ^3 ^-3 ^4 ^7 gtceu:filter_casing',
        'fill ^3 ^0 ^3 ^3 ^4 ^7 gtceu:filter_casing',
        'setblock ^-4 ^1 ^4 gtceu:titanium_pipe_casing',
        'setblock ^-4 ^2 ^4 gtceu:titanium_pipe_casing',
        'setblock ^4 ^1 ^6 gtceu:titanium_pipe_casing',
        'setblock ^4 ^2 ^6 gtceu:titanium_pipe_casing',
        'setblock ^-3 ^1 ^4 minecraft:sea_lantern',
        'setblock ^3 ^1 ^6 minecraft:sea_lantern',

        // 顶部臭氧排气塔
        'fill ^-1 ^6 ^4 ^1 ^6 ^6 gtceu:watertight_casing',
        'fill ^-1 ^7 ^4 ^1 ^7 ^6 gtceu:filter_casing',
        'setblock ^0 ^8 ^5 minecraft:iron_bars',
        'setblock ^0 ^6 ^5 minecraft:sea_lantern',
        'setblock ^-1 ^5 ^5 minecraft:sea_lantern',
        'setblock ^1 ^5 ^5 minecraft:sea_lantern',

        // 四角加强件
        'setblock ^-4 ^5 ^1 gtceu:stainless_steel_frame',
        'setblock ^4 ^5 ^1 gtceu:stainless_steel_frame',
        'setblock ^-4 ^5 ^9 gtceu:stainless_steel_frame',
        'setblock ^4 ^5 ^9 gtceu:stainless_steel_frame'
    ]

    for (const command of commands) {
        Utils.server.runCommandSilent(`execute as ${name} at ${name} rotated ~ 0 run ${command}`)
    }
    player.tell('臭氧净化单元外形已生成：9×9×10，正面青色观察窗，顶部排气塔。')
})
