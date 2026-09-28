ServerEvents.recipes(e => {
    e.custom({"type":"ae2:transform","circumstance":{"type":"fluid","tag":"minecraft:water"},"ingredients":[
        {"item":'minecraft:dirt'},{"item":'mekanism:dust_diamond'}
    ],"result":{"item":'kubejs:the_source_of_the_earth'}})
    e.custom({"type":"ae2:transform","circumstance":{"type":"fluid","tag":"oritong:glimmer"},"ingredients":[
        {"item":'minecraft:cobblestone'},{"item":'kubejs:stone_essence'}
    ],"result":{"item":'minecraft:cobblestone','count':5}})
    e.custom({"type":"ae2:transform","circumstance":{"type":"fluid","tag":"technicalflowers:mana"},"ingredients":[
        {"item":'gtceu:manasteel_dust'},{"item":'gtceu:small_treated_wood_dust'},{"item":'botania:mana_powder'},{"item":'gtceu:small_livingrock_dust'}
    ],"result":{"item":'gtceu:pig_iron_dust','count':2}})
    e.custom({"type":"ae2:transform","circumstance":{"type":"fluid","tag":"technicalflowers:mana"},"ingredients":[
        {"item":'occultism:gold_dust'},{"item":'gtceu:small_silver_dust'},{"item":'botania:mana_powder'},{"item":'gtceu:small_pig_iron_dust'}
    ],"result":{"item":'gtceu:magical_gold_dust','count':2}})
})
