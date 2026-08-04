scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile6`, function (sprite, location) {
    game.showLongText("获得了红色钥匙", DialogLayout.Bottom)
    tiles.setTileAt(tiles.getTileLocation(19, 8), assets.tile`myTile4`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile7`, function (sprite, location) {
    game.showLongText("获得了紫色钥匙", DialogLayout.Bottom)
    tiles.setTileAt(tiles.getTileLocation(30, 15), assets.tile`myTile4`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile9`, function (sprite, location) {
    game.showLongText("获得了黄色钥匙", DialogLayout.Bottom)
    tiles.setTileAt(tiles.getTileLocation(12, 24), assets.tile`myTile4`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile8`, function (sprite, location) {
    game.showLongText("获得了蓝色钥匙", DialogLayout.Bottom)
    tiles.setTileAt(tiles.getTileLocation(15, 27), assets.tile`myTile4`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile5`, function (sprite, location) {
    game.showLongText("获得了绿色钥匙", DialogLayout.Bottom)
    tiles.setTileAt(tiles.getTileLocation(10, 8), assets.tile`myTile4`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile10`, function (sprite, location) {
    game.showLongText("获得了猛男色钥匙", DialogLayout.Bottom)
    tiles.setTileAt(tiles.getTileLocation(0, 26), assets.tile`myTile4`)
})
let mySprite = sprites.create(img`
    . . . . f f f f f . . . . . . . 
    . . . f e e e e e f . . . . . . 
    . . f d d d d e e e f . . . . . 
    . c d f d d f d e e f f . . . . 
    . c d f d d f d e e d d f . . . 
    c d e e d d d d e e b d c . . . 
    c d d d d c d d e e b d c . f f 
    c c c c c d d d e e f c . f e f 
    . f d d d d d e e f f . . f e f 
    . . f f f f f e e e e f . f e f 
    . . . . f e e e e e e e f f e f 
    . . . f e f f e f e e e e f f . 
    . . . f e f f e f e e e e f . . 
    . . . f d b f d b f f e f . . . 
    . . . f d d c d d b b d f . . . 
    . . . . f f f f f f f f f . . . 
    `, SpriteKind.Player)
game.showLongText("你醒了", DialogLayout.Bottom)
game.showLongText("你是一只神秘猴子……", DialogLayout.Bottom)
pause(1000)
tiles.setCurrentTilemap(tilemap`级别1`)
mySprite.setPosition(30, 500)
scene.cameraFollowSprite(mySprite)
game.showLongText("hey！", DialogLayout.Bottom)
game.showLongText("该回家了", DialogLayout.Bottom)
game.showLongText("………………………", DialogLayout.Bottom)
game.showLongText("我好像……", DialogLayout.Bottom)
game.showLongText("把六把钥匙弄丢了哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈", DialogLayout.Bottom)
game.showLongText("去找找吧", DialogLayout.Bottom)
controller.moveSprite(mySprite)
forever(function () {
    scene.cameraFollowSprite(mySprite)
})
