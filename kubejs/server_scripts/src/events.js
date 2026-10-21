const $DoorBlock = Java.loadClass("net.minecraft.world.level.block.DoorBlock");
const $Boolean = Java.loadClass("java.lang.Boolean");

BlockEvents.rightClicked(event => {
    if (event.getHand() != "MAIN_HAND") return;
    if (event.player.isShiftKeyDown()) return;
    let block = event.block;
    let bs = block.blockState;
    if (!(bs.block instanceof $DoorBlock)) return;
    if (block.id == 'minecraft:iron_door' || bs.block.idLocation.namespace == "create") return;
    let open = $DoorBlock.OPEN,
        facing = $DoorBlock.FACING,
        hinge = $DoorBlock.HINGE, neighborBlock;
    if (bs.getValue(hinge) == $DoorHingeSide.LEFT) {
        if (bs.getValue(facing) == $Direction.SOUTH) neighborBlock = block.west;
        else if (bs.getValue(facing) == $Direction.WEST) neighborBlock = block.north;
        else if (bs.getValue(facing) == $Direction.NORTH) neighborBlock = block.east;
        else if (bs.getValue(facing) == $Direction.EAST) neighborBlock = block.south;

    } else {
        if (bs.getValue(facing) == $Direction.SOUTH) neighborBlock = block.east;
        else if (bs.getValue(facing) == $Direction.WEST) neighborBlock = block.south;
        else if (bs.getValue(facing) == $Direction.NORTH) neighborBlock = block.west;
        else if (bs.getValue(facing) == $Direction.EAST) neighborBlock = block.north;
    }
    if (neighborBlock.id == block.id && neighborBlock.blockState.getValue(hinge) != bs.getValue(hinge)) {
        neighborBlock.setBlockState(neighborBlock.blockState.setValue(open, !bs.getValue(open) ? $Boolean.TRUE : $Boolean.FALSE), 3)
    }
})

BlockEvents.rightClicked('minecraft:dirt', e => {
    if (
        e.player.getMainHandItem().getId() === 'ars_nouveau:earth_essence' ||
        e.player.getOffHandItem().getId() === 'ars_nouveau:earth_essence'
    ) {
        e.cancel()
    }
})
BlockEvents.rightClicked('minecraft:cauldron', e => {
    if (
        e.player.getMainHandItem().getId() === 'minecraft:potion' ||
        e.player.getOffHandItem().getId() === 'minecraft:potion'
    ) {
        e.cancel()
    }
})
BlockEvents.rightClicked('botania:fertilizer', e => {
    if (
        e.player.getMainHandItem().getId() === 'botania:fertilizer' ||
        e.player.getOffHandItem().getId() === 'botania:fertilizer'
    ) {
        e.cancel()
    }
})
