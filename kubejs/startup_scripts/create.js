// ClientEvents.init belongs in startup_scripts and runs after item registration.
// Loading this category at script load time breaks all Create JEI categories.
if (Platform.isClientEnvironment()) {
    ClientEvents.init(event => {
        const $MysteriousItemConversionCategory = Java.loadClass("com.simibubi.create.compat.jei.category.MysteriousItemConversionCategory")
        const $ConversionRecipe = Java.loadClass("com.simibubi.create.compat.jei.ConversionRecipe")

        $MysteriousItemConversionCategory.RECIPES.add($ConversionRecipe.create(
            Item.of('beyonddimensions:shattered_space_time_crystallization'),
            Item.of('superflatcore:black_hole')
        ))
        $MysteriousItemConversionCategory.RECIPES.add($ConversionRecipe.create(
            Item.of('minecraft:reinforced_deepslate'),
            Item.of('minecraft:echo_shard')
        ))
    })
}
