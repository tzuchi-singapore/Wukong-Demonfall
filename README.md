# Wukong: Demonfall 悟空·伏魔
A 3D boss-fighting game in three.js. Open `index.html` from any web server (GitHub Pages works as it is).
- `js/rig.js` skeletons and poses · `js/anim.js` movement · `js/world.js` ground, grass, sky · `js/core.js` picture, particles, sound · `js/fight.js` Wukong · `js/bosses.js` the demons · `js/main.js` camera, controls, menus
- `models/` Tripo models. To replace one, export it rigged as GLB and keep the same file name.
The dimming, light-shaft and ink-frame ideas were studied from Small Magic v2.2.1 (MIT, © 2026 Patch); the code here is its own.
- `music/` the battle song 齐天大圣归来 (`.mp4` plays in the game, `.mp3` is the download)
- Bosses: Niu Mo Wang, Erlang Shen, Hundred-Eyed Taoist (`js/bosses.js`); White Bone Demon, Red Boy, Princess Iron Fan (`js/bosses2.js`); Rhinoceros King, Yellow Robe Demon, Six-Eared Macaque (`js/bosses3.js`)
- `baigu`, `baigux`, `honghai`, `tieshan` and their weapons (`bsword`, `bonehand`, `gskull`, `firespear`, `firecart`, `bafan`, `jian`) in `models/` are the rigged Tripo models, slimmed for phones, with hair, sleeves and skirts re-weighted so they swing freely. The Rhinoceros King, Yellow Robe Demon and Six-Eared Macaque models had their weapons cut out of the mesh so the separate weapon models can be held, swung and thrown; the rhino beast form is a static model whose legs gallop in the shader.
