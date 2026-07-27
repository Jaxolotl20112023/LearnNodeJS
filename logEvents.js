const { format } = require('date-fns'); 
const { v4: uuid } = require('uuid'); // importing v4 as uuid 

const fs = require('fs'); 
const fsPromises = require('fs').promises;
const path = require('path'); 

// a log event funcition. You can also have more than on parameter than message
const logEvents = async(message) => { // async function using the fsPromises to combat the asynchronous
    const dateTime = `${format(new Date(), 'yyyyMMdd\tHH:mm:ss')}`; // setting the date in which we want to log
    const logItem =  `${dateTime}\t${uuid()}\t${message}\n`;  // setting the id that we want to log

    console.log(logItem); 
    try {
        // if the path '__dirname/logs' does not exist then make a new one
        if (!fs.existsSync(path.join(__dirname, 'logs'))) {
            // use await so it'll create the 'logs' IN ORDER/before appending the file
            await fsPromises.mkdir(path.join(__dirname, 'logs')); 
        }
        // append the information inside of the logs directory
        await fsPromises.appendFile(path.join(__dirname,'logs','eventLog.txt'), logItem); 
    } catch (error) {
        console.error(error);
    }
    //
}
// export the logEvents function
module.exports = logEvents; 