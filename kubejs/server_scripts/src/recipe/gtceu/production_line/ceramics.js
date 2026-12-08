ServerEvents.recipes(e => {
    //氧化铝陶瓷
    e.recipes.gtceu.chemical_reactor().itemInputs('5x gtceu:green_sapphire_dust', '6x gtceu:sodium_hydroxide_dust').itemOutputs('8x gtceu:sodium_aluminate_dust').outputFluids(Fluid.of('minecraft:water', 1000)).EUt(120).duration(100)
    e.recipes.gtceu.chemical_reactor().itemInputs('5x gtceu:sapphire_dust', '6x gtceu:sodium_hydroxide_dust').itemOutputs('8x gtceu:sodium_aluminate_dust').outputFluids(Fluid.of('minecraft:water', 1000)).EUt(120).duration(100)
    e.recipes.gtceu.mixer().itemInputs('4x gtceu:sodium_aluminate_dust').inputFluids(Fluid.of('minecraft:water', 3000)).itemOutputs('7x gtceu:aluminum_hydroxide_dust').outputFluids(Fluid.of('gtceu:sodium_hydroxide_solution', 1000)).EUt(30).duration(120)
    e.recipes.gtceu.dehydrator().inputFluids(Fluid.of('gtceu:sodium_hydroxide_solution', 1000)).itemOutputs('3x gtceu:sodium_hydroxide_dust').EUt(30).duration(140)
    e.recipes.gtceu.electric_blast_furnace().itemInputs('14x gtceu:aluminum_hydroxide_dust').itemOutputs('5x gtceu:alumina_dust').outputFluids(Fluid.of('gtceu:steam', 1000)).EUt(120).duration(100).blastFurnaceTemp(2600)
    e.recipes.gtceu.sifter().itemInputs('2x gtceu:alumina_dust').chancedOutput('gtceu:alumina_ceramic_dust', 8000, 0).chancedOutput('gtceu:alumina_ceramic_dust', 6000, 0).chancedOutput('gtceu:alumina_ceramic_dust', 4000, 0).chancedOutput('gtceu:alumina_ceramic_dust', 2000, 0).EUt(120).duration(7.5 * 20)
    e.recipes.gtceu.chemical_bath().itemInputs('9x gtceu:alumina_ceramic_dust').inputFluids(Fluid.of('gtceu:glue', 1000)).itemOutputs('gtceu:raw_alumina_ceramic_block').EUt(120).duration(200)
    e.recipes.gtceu.electric_blast_furnace().itemInputs('gtceu:raw_alumina_ceramic_block').inputFluids(Fluid.of('gtceu:nitrogen', 500)).itemOutputs('gtceu:alumina_ceramic_block').EUt(120).duration(600).blastFurnaceTemp(2700)
    //氮化钛陶瓷
    e.recipes.gtceu.electric_blast_furnace().itemInputs('2x gtceu:titanium_dust').inputFluids(Fluid.of('gtceu:nitrogen', 1000)).itemOutputs('2x gtceu:titanium_nitride_ceramic_dust').EUt(480).duration(20).blastFurnaceTemp(3400)
    e.recipes.gtceu.chemical_bath().itemInputs('9x gtceu:titanium_nitride_ceramic_dust').inputFluids(Fluid.of('gtceu:epoxy', 1000)).itemOutputs('gtceu:raw_titanium_nitride_ceramic_block').EUt(500).duration(200)
    e.recipes.gtceu.electric_blast_furnace().itemInputs('gtceu:raw_titanium_nitride_ceramic_block').inputFluids(Fluid.of('gtceu:nitrogen', 500)).itemOutputs('gtceu:titanium_nitride_ceramic_block').EUt(120).duration(600).blastFurnaceTemp(2700)
    //四硼化钨陶瓷
    e.recipes.gtceu.mixer().itemInputs('gtceu:tungsten_dust', '4x gtceu:boron_dust').itemOutputs('gtceu:tungsten_tetraboride_mixture_dust').EUt(480).duration(5 * 20).circuit(2)
    e.recipes.gtceu.electric_blast_furnace().itemInputs('gtceu:tungsten_tetraboride_mixture_dust').itemOutputs('gtceu:tungsten_tetraboride_ceramic_dust').EUt(480).duration(5 * 20).blastFurnaceTemp(3475)
    e.recipes.gtceu.chemical_bath().itemInputs('9x gtceu:tungsten_tetraboride_ceramic_dust').inputFluids(Fluid.of('gtceu:nickel', 1000)).itemOutputs('gtceu:raw_tungsten_tetraboride_ceramic_block').EUt(500).duration(200)
    e.recipes.gtceu.electric_blast_furnace().itemInputs('gtceu:raw_tungsten_tetraboride_ceramic_block').inputFluids(Fluid.of('gtceu:helium', 500)).itemOutputs('gtceu:tungsten_tetraboride_ceramic_block').EUt(120).duration(600).blastFurnaceTemp(2700)
    //氧化硅岩陶瓷
    e.recipes.gtceu.chemical_reactor().itemInputs('gtceu:naquadah_dust', 'gtceu:tiny_enriched_naquadah_dust').inputFluids(Fluid.of('gtceu:hydrogen_peroxide', 2000)).itemOutputs('gtceu:naquadah_oxide_ceramic_dust').outputFluids(Fluid.of('minecraft:water', 2000)).EUt(120).duration(13 * 20)
    e.recipes.gtceu.chemical_bath().itemInputs('9x gtceu:naquadah_oxide_ceramic_dust').inputFluids(Fluid.of('gtceu:reinforced_epoxy_resin', 1000)).itemOutputs('gtceu:raw_naquadah_oxide_ceramic_block').EUt(7680).duration(200)
    e.recipes.gtceu.electric_blast_furnace().itemInputs('gtceu:raw_naquadah_oxide_ceramic_block').inputFluids(Fluid.of('gtceu:helium', 500)).itemOutputs('gtceu:naquadah_oxide_ceramic_block').EUt(7680).duration(600).blastFurnaceTemp(5400)
})
//氮化铝陶瓷
/*
5(绿色)蓝宝石粉+6氢氧化钠粉=8铝酸钠粉+1000水 100t 120EU 化反chemical_reactor
4铝酸钠+3000水=7氢氧化铝+1000氢氧化钠溶液 120t 30eu 搅拌mixer
1000氢氧化钠溶液=3氢氧化钠粉 140t 30eu 脱水dehydrator
14氢氧化铝=5氧化铝+1000蒸汽 100t 2600k 120eu 电高electric_blast_furnace
2氧化铝=0.8+0.6+0.4+0.2氧化铝陶瓷粉 7.5*20t 120eu 筛选sifter
12氧化铝陶瓷粉=氧化铝陶瓷粗坯 800t 120eu 压缩compressor
9氧化铝陶瓷粉+1B胶水=氧化铝陶瓷粗坯 200t 500eu 化浸chemical_bath
氧化铝陶瓷粗坯+500气态氮=氧化铝陶瓷块 600t 2700k 120eu 电高
*/
//氮化钛陶瓷
/*
2钛粉+1000气态氮=2氮化钛陶瓷粉 20t 480EU 3400k 电高
9氮化钛+1000环氧树脂=氮化钛陶瓷粗坯 200t 500eu 化浸
氮化钛陶瓷粗坯+500气态氮=氮化钛陶瓷块 600t 2700k 120eu 电高
*/
//四硼化钨陶瓷
/*
钨粉+4硼粉=四硼化钨混合物粉 搅拌2 5*20t 480eu
四硼化钨混合物=四硼化钨陶瓷粉 电高 5*20t 480eu 3475k
9四硼化钨陶瓷粉+1B液态镍=四硼化钨陶瓷粗坯 200t 500eu 化浸
四硼化钨陶瓷粗坯+500气态氦=四硼化钨陶瓷块 600t 2700k 120eu 电高
*/
//氧化硅岩陶瓷
/*
硅岩粉+小撮富集硅岩粉+2000过氧化氢=氧化硅岩陶瓷粉+2000水 化反 13*20t 120eu
9氧化硅岩陶瓷粉+1000液态强化环氧树脂=氧化硅岩陶瓷粗坯 化浸 200t 7680eu
氧化硅岩陶瓷粗坯+500气态氦=氧化硅岩陶瓷块 600t 5400k 7680eu 电高
*/
//