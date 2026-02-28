const {stresst} = require('./stress2.js')

async function stress(page) {
    await stresst(page);
    
}

module.exports = {
    stress
};