// 碎岩机
ServerEvents.recipes(e => {
    e.recipes.gtceu.rock_breaker('kubejs:rock_breaker/deepslate')
        .notConsumable('ars_nouveau:sourcestone')
        .itemOutputs('minecraft:deepslate')
        .duration(16)
        .EUt(GTValues.VHA[GTValues.MV])
        .adjacentFluidTag('minecraft:lava', 'minecraft:water')

    e.recipes.gtceu.rock_breaker('kubejs:tuff')
        .notConsumable('gtceu:calcium_dust')
        .itemOutputs('minecraft:tuff')
        .duration(16)
        .EUt(GTValues.VHA[GTValues.MV])
        .adjacentFluidTag('minecraft:lava', 'minecraft:water')
})
