const fs = require('fs'); 
const path = require('path'); 
const fsPromises = require('fs').promises;

const fileOps = async () => {
    try {

        // 1) read data from a file (await is waiting for a Promise to be fulfilled)
        const data = await fsPromises.readFile(path.join(__dirname, 'files', 'starter.txt'),'utf8') 
        console.log(data)

        // unlink means delete a certain file. So we delete 'starter.txt'
        await fsPromises.unlink(path.join(__dirname, 'files', 'starter.txt'))
        // 2) write this read data into a new file 'promiseWrite.txt'
        await fsPromises.writeFile(path.join(__dirname, 'files', 'promiseWrite.txt'), data)
        
        // 3) append some more data to the 'promiseWrite.txt'
        await fsPromises.appendFile(path.join(__dirname, 'files', 'promiseWrite.txt'), '\n\nNice to meet you.')
        
        // 4) rename the file to 'promiseComplete.txt'
        await fsPromises.rename(path.join(__dirname, 'files', 'promiseWrite.txt'), path.join(__dirname, 'files', 'promiseComplete.txt'))
        
        // 5) read from the 'promiseComplete.txt' to then display it on the console
        const newData = await fsPromises.readFile(path.join(__dirname, 'files', 'promiseComplete.txt'),'utf8') 
        console.log(newData)

        
    } catch (e) {
        console.error(e)
    }
};

fileOps();

// we're opening the file starter.txt and appling a function when we do open it 
                            // can also provide an encoding to display as string
    // can you path to also get path of starter.txt . Allowing it to be more adaptable/dynamic
// fs.readFile(path.join(__dirname, 'files', 'starter.txt'), 'utf8',(err,data) => {
//     if (err) throw err; // catching an uncaught error 
//     //console.log(data); //  presented as buffer data
//     //console.log(data.toString); // presents data as a string 
//     console.log(data)
// })

// since reading files is asynchronous, meaning it'll read the file
// but also continue with the rest of the program (parallel/forking)

// since reading/writing files are asynchronous, you need to call operations that you want to do to your file
// that you want to be done in order, within the callback to ensure they only run ONCE the PREVIOUS operation is completed
// specify path, content you want to put in the file, and then the callback function 

// fs.writeFile(path.join(__dirname, 'files', 'reply.txt'), 'Nice to meet you.', (err) => {
//     if (err) throw err; 
//     console.log('Write operation complete');

//     // when appending to an EXISTING file that was formed in the code, put append in callback so you are SURE that 
//     // the file exists before appending
//     // thus preventing the chance of making a new file 
//     fs.appendFile(path.join(__dirname, 'files', 'reply.txt'), '\nNever mind, you are a bum!', (err) => {
//         if (err) throw err; 
//         console.log('Append operation complete');
        
//         // if you want to change anything about the file, you need to put it within the callback of the append
//         // to ensure that you've written ALL that you want to the file before the file change
//         fs.rename(path.join(__dirname, 'files', 'reply.txt'), path.join(__dirname, 'files', 'new_reply.txt'), (err) => {
//             if (err) throw err; 
//             console.log('Rename operation complete');
//         })
        
//     })

// })

// // we can append/add more to a file. This can also make a new file if it does not exist
// fs.appendFile(path.join(__dirname, 'files', 'test.txt'), 'Testing text.', (err) => {
//     if (err) throw err; 
//     console.log('Append operation complete');
// })

// this will handle any uncaught exception and allow us to view the error cleanly
process.on('uncaughtException', (err) => {
    console.error(`There was an uncaught error: ${err}`); 
    process.exit(1)
})