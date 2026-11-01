// IV 大型虚空采矿机外形生成器（GTCEu 风格）
// 安装位置：整合包/kubejs/server_scripts/large_void_miner_shape.js
// 使用方法：站在预留场地的西侧正中，脚下为地面，然后执行：
// /kubejs custom_command large_void_miner
// 正面固定朝西，结构从玩家所在方块向东第 1 格开始，不受玩家视角影响。
// 结构尺寸：宽 11（南北）× 深 11（东西）× 高 15（含脚下 1 层基座）。
// 会覆盖上述范围的方块，请在空地使用。仅生成外形，不注册新机器或配方。

ServerEvents.customCommand('large_void_miner', event => {
    const player = event.player
    if (!player) return
    const name = player.getGameProfile().getName()
    const commands = [
        // 清理建造空间；局部 Z 轴固定向东，近端 Z=1 就是朝西的正面。
        'fill ^-5 ^0 ^1 ^5 ^13 ^11 minecraft:air',

        // 钨钢承重基座与中央采集井口，钢化玻璃下方为钻井管路。
        'fill ^-5 ^-1 ^1 ^5 ^-1 ^11 gtceu:robust_machine_casing',
        'fill ^-4 ^0 ^2 ^4 ^0 ^10 gtceu:robust_machine_casing',
        'fill ^-2 ^0 ^4 ^2 ^0 ^8 gtceu:tungstensteel_gearbox',
        'fill ^-1 ^-1 ^5 ^1 ^-1 ^7 gtceu:tungstensteel_pipe_casing',
        'fill ^-1 ^0 ^5 ^1 ^0 ^7 gtceu:tempered_glass',
        'fill ^-5 ^0 ^1 ^-5 ^0 ^11 gtceu:tungsten_steel_frame',
        'fill ^5 ^0 ^1 ^5 ^0 ^11 gtceu:tungsten_steel_frame',
        'fill ^-4 ^0 ^11 ^4 ^0 ^11 gtceu:tungsten_steel_frame',

        // 四根通高桁架立柱，保留格雷大型采矿机的开放钻塔轮廓。
        'fill ^-4 ^1 ^2 ^-4 ^9 ^2 gtceu:tungsten_steel_frame',
        'fill ^4 ^1 ^2 ^4 ^9 ^2 gtceu:tungsten_steel_frame',
        'fill ^-4 ^1 ^10 ^-4 ^9 ^10 gtceu:tungsten_steel_frame',
        'fill ^4 ^1 ^10 ^4 ^9 ^10 gtceu:tungsten_steel_frame',

        // 下部钢化玻璃观测仓，四角由钨钢框架加强。
        'fill ^-3 ^1 ^3 ^3 ^3 ^3 gtceu:tempered_glass',
        'fill ^-3 ^1 ^9 ^3 ^3 ^9 gtceu:tempered_glass',
        'fill ^-3 ^1 ^4 ^-3 ^3 ^8 gtceu:tempered_glass',
        'fill ^3 ^1 ^4 ^3 ^3 ^8 gtceu:tempered_glass',
        'fill ^-3 ^1 ^3 ^-3 ^3 ^3 gtceu:tungsten_steel_frame',
        'fill ^3 ^1 ^3 ^3 ^3 ^3 gtceu:tungsten_steel_frame',
        'fill ^-3 ^1 ^9 ^-3 ^3 ^9 gtceu:tungsten_steel_frame',
        'fill ^3 ^1 ^9 ^3 ^3 ^9 gtceu:tungsten_steel_frame',
        'fill ^-3 ^4 ^3 ^3 ^4 ^9 gtceu:robust_machine_casing',
        'fill ^-2 ^4 ^4 ^2 ^4 ^8 minecraft:air',
        'fill ^-2 ^4 ^6 ^2 ^4 ^6 gtceu:tungstensteel_gearbox',
        'fill ^0 ^4 ^4 ^0 ^4 ^8 gtceu:tungstensteel_gearbox',

        // 两级横梁：下层工作平台与上层起吊框架。
        'fill ^-4 ^5 ^2 ^4 ^5 ^2 gtceu:tungsten_steel_frame',
        'fill ^-4 ^5 ^10 ^4 ^5 ^10 gtceu:tungsten_steel_frame',
        'fill ^-4 ^5 ^3 ^-4 ^5 ^9 gtceu:tungsten_steel_frame',
        'fill ^4 ^5 ^3 ^4 ^5 ^9 gtceu:tungsten_steel_frame',
        'fill ^-4 ^9 ^2 ^4 ^9 ^2 gtceu:tungsten_steel_frame',
        'fill ^-4 ^9 ^10 ^4 ^9 ^10 gtceu:tungsten_steel_frame',
        'fill ^-4 ^9 ^3 ^-4 ^9 ^9 gtceu:tungsten_steel_frame',
        'fill ^4 ^9 ^3 ^4 ^9 ^9 gtceu:tungsten_steel_frame',
        'fill ^-3 ^9 ^6 ^3 ^9 ^6 gtceu:robust_machine_casing',
        'fill ^0 ^9 ^3 ^0 ^9 ^9 gtceu:robust_machine_casing',

        // 左右对称的钻井液泵组与电力驱动机组。
        'fill ^-5 ^1 ^4 ^-4 ^1 ^8 gtceu:robust_machine_casing',
        'fill ^4 ^1 ^4 ^5 ^1 ^8 gtceu:robust_machine_casing',
        'fill ^-4 ^2 ^4 ^-4 ^2 ^8 gtceu:tungstensteel_pipe_casing',
        'fill ^4 ^2 ^4 ^4 ^2 ^8 gtceu:tungstensteel_pipe_casing',
        'setblock ^-5 ^1 ^5 gtceu:heat_vent',
        'setblock ^-5 ^1 ^7 gtceu:heat_vent',
        'setblock ^5 ^1 ^5 gtceu:heat_vent',
        'setblock ^5 ^1 ^7 gtceu:heat_vent',
        'setblock ^-4 ^2 ^6 gtceu:tungstensteel_gearbox',
        'setblock ^4 ^2 ^6 gtceu:tungstensteel_gearbox',

        // 顶部收拢的起吊机头与驱动齿轮箱。
        'fill ^-2 ^10 ^4 ^2 ^10 ^8 gtceu:tungsten_steel_frame',
        'fill ^-1 ^10 ^5 ^1 ^10 ^7 gtceu:robust_machine_casing',
        'fill ^-1 ^11 ^5 ^1 ^11 ^7 gtceu:robust_machine_casing',
        'setblock ^-1 ^11 ^5 gtceu:tungsten_steel_frame',
        'setblock ^1 ^11 ^5 gtceu:tungsten_steel_frame',
        'setblock ^-1 ^11 ^7 gtceu:tungsten_steel_frame',
        'setblock ^1 ^11 ^7 gtceu:tungsten_steel_frame',
        'setblock ^0 ^11 ^5 gtceu:heat_vent',
        'setblock ^0 ^11 ^7 gtceu:heat_vent',
        'fill ^-1 ^12 ^5 ^1 ^12 ^7 gtceu:tungsten_steel_frame',
        'setblock ^0 ^12 ^6 gtceu:tungstensteel_gearbox',
        'setblock ^0 ^13 ^6 gtceu:heat_vent',

        // 中央钨钢钻杆穿过两级传动机构，底部齿轮箱连接采集井口。
        'fill ^0 ^3 ^6 ^0 ^10 ^6 gtceu:tungstensteel_pipe_casing',
        'setblock ^0 ^4 ^6 gtceu:tungstensteel_gearbox',
        'setblock ^0 ^9 ^6 gtceu:tungstensteel_gearbox',
        'setblock ^0 ^2 ^6 gtceu:tungstensteel_pipe_casing',
        'setblock ^0 ^1 ^6 gtceu:tungstensteel_gearbox',

        // 正面操作台：使用现有 IV 采矿机方块展示控制器，所有接口朝西。
        'fill ^-2 ^0 ^1 ^2 ^0 ^1 gtceu:robust_machine_casing',
        'fill ^-2 ^1 ^1 ^2 ^1 ^1 gtceu:robust_machine_casing',
        'setblock ^0 ^1 ^1 gtceu:iv_large_miner[facing=west]',
        'setblock ^-2 ^1 ^1 gtceu:iv_input_hatch[facing=west]',
        'setblock ^2 ^1 ^1 gtceu:iv_output_bus[facing=west]',
        'setblock ^-1 ^1 ^1 gtceu:iv_energy_input_hatch[facing=west]',
        'setblock ^1 ^1 ^1 gtceu:maintenance_hatch[facing=west]',
        'setblock ^-2 ^2 ^1 gtceu:heat_vent',
        'setblock ^2 ^2 ^1 gtceu:heat_vent',
        'fill ^-1 ^2 ^1 ^1 ^2 ^1 gtceu:tungsten_steel_frame',

        // 基座承重角块与观测仓顶部加强框架。
        'setblock ^-5 ^0 ^1 gtceu:robust_machine_casing',
        'setblock ^5 ^0 ^1 gtceu:robust_machine_casing',
        'setblock ^-5 ^0 ^11 gtceu:robust_machine_casing',
        'setblock ^5 ^0 ^11 gtceu:robust_machine_casing',
        'setblock ^-3 ^4 ^3 gtceu:tungsten_steel_frame',
        'setblock ^3 ^4 ^3 gtceu:tungsten_steel_frame',
        'setblock ^-3 ^4 ^9 gtceu:tungsten_steel_frame',
        'setblock ^3 ^4 ^9 gtceu:tungsten_steel_frame'
    ]

    // 前后两面阶梯状斜撑，将宽桁架收拢至顶部中轴。
    for (let step = 1; step <= 3; step++) {
        const offset = 4 - step
        const height = 5 + step
        for (const depth of [2, 10]) {
            commands.push(`fill ^-${offset + 1} ^${height} ^${depth} ^-${offset} ^${height} ^${depth} gtceu:tungsten_steel_frame`)
            commands.push(`fill ^${offset} ^${height} ^${depth} ^${offset + 1} ^${height} ^${depth} gtceu:tungsten_steel_frame`)
        }
    }

    // Minecraft 中 yaw=-90 朝东：结构向东展开，因此近端控制器正面朝西。
    // 对齐玩家所在方块中心，避免站位的小数坐标导致结构错位。
    for (const command of commands) {
        Utils.server.runCommandSilent(
            `execute as ${name} at @s align xyz positioned ~0.5 ~ ~0.5 rotated -90 0 run ${command}`
        )
    }
    player.tell('IV 大型虚空采矿机外形已生成：11×11×15，正面朝西；钨钢钻塔、玻璃观测仓、中央虚空井与两侧泵组。此结构仅用于外形展示。')
})
