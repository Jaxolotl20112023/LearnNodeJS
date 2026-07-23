
console.log("Hello world")

// console.log(global) // has a global object that we can use 

// Use CommonJS modules/imports to access the modules that relate to the operating, file system, etc.

const os = require('os')
const path = require('path')

// destructering the different functions into their own variable/functions
const { add, subtract, multiply, divide } = require('./math') // import our custom library

console.log(add(2,3))
console.log(subtract(2,3))
console.log(multiply(2,3))
console.log(divide(2,3))

// console.log(os.type())
// console.log(os.version())
// console.log(os.homedir())

// console.log(__dirname) // always give the directory name in node
// console.log(__filename) // always give the name of the file with full path

// console.log(path.dirname(__filename)) // get the path of whatever filename
// console.log(path.basename(__filename)) // get just the name of the file
// console.log(path.extname(__filename)) // get just the extension of the file

// console.log(path.parse(__filename)) // returns an object of all the values that we listed above
