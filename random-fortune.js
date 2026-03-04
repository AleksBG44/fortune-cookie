
const fortunes = require('./fortunes')

const getFortune =  () => {
    const fortune =  fortunes[Math.floor(Math.random() * fortunes.length)]
    return fortune
}

module.exports =  getFortune
