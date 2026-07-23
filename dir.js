const fs = require('fs')

// checks if a directory with a path of './new' already exists 
if (!fs.existsSync('./new')) {
    // create a directory
    fs.mkdir('./new', (err) => {
        if (err) throw err; 

        console.log("Directory created")
    })
}

// if the directory does exist we will remove it 
if (fs.existsSync('./new')) {
    // remove a directory
    fs.rmdir('./new', (err) => {
        if (err) throw err; 

        console.log("Directory removed")
    })
}

// checking file existence can be useful when attempting to delete a file
// or making new files to avoid duplicates

