//引力震爆器
ServerEvents.recipes(e=>{
    e.recipes.gtceu.gravitation_shockburst().itemInputs('gtnn:heavy_ingot_t1').itemOutputs('gtnn:heavy_plate_t1', 'occultism:otherworld_ashes').EUt(GTValues.VA[GTValues.EV]).duration(36*20)
    e.recipes.gtceu.gravitation_shockburst().itemInputs('32x gtnn:heavy_plate_t1', '2x beyonddimensions:shattered_space_time_crystallization', '64x minecraft:nether_bricks').itemOutputs('minecraft:netherite_upgrade_smithing_template').EUt(GTValues.VA[GTValues.LuV]).duration(360*20)
})