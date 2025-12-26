const fs = require('fs')
//~~~~~~~~~SETTING BOT~~~~~~~~~~//
global.owner = "6287788301829"
global.nama = "Wizz Available"
global.ch = 'https://whatsapp.com/channel/0029Vb9wK14Lo4hX4K8LrU3M'
global.status = true
global.namaowner = 'Wizz Available'
//====== [ THEME URL & URL ] ========//
global.thumb = "https://files.catbox.moe/8t7nb3.jpg"
global.thumbnail = 'https://files.catbox.moe/hvn3d1.jpg'
global.Url = '-'
global.mess = {
    owner: "no, this is for owners only",
    group: "this is for groups only",
    private: "this is specifically for private chat", 
    premium: "ᴏɴʟʏ ᴘʀᴇᴍɪᴜᴍ!!!!", 
    responbug: "succes send bug kepada target mohon jeda agar tidak kenon", 
    special: "ᴏɴʟʏ ᴍᴜʀʙᴜɢs sᴘᴇᴄɪᴀʟ!!"
}

global.packname = 'Wizz'
global.author = '\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n'

let file = require.resolve(__filename)
require('fs').watchFile(file, () => {
  require('fs').unwatchFile(file)
  console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
