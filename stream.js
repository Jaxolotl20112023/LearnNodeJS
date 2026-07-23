// sometimes it is not good gather all of the data at once

const fs = require('fs'); 

// a readable stream
const rs = fs.createReadStream('./files/lorem.txt', {encoding: 'utf8'}); 

// a writeable stream
const ws = fs.createWriteStream('./files/new_lorem.txt');

// when working with a large file this could be much more efficient 
// listen for the data and reading data chunk by chunk instead of all at once. Making it more efficient/faster
// rs.on('data', (dataChunk) => {
//     ws.write(dataChunk);
// })

// you can take the readable stream and use pipe to pass to the writable stream 
// does the same thing but more efficiently
rs.pipe(ws); 