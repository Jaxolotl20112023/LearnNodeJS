// you can emit events for to show what requests came in on a web server
// logging some of the acitivty on a webserver

const logEvents = require('./logEvents'); // import the log events function

const EventEmitter = require('events'); // event emitter library

class MyEmitter extends EventEmitter {}; // make a class that inherits functions from the event emitter library

// initilize object
const myEmitter = new MyEmitter(); 

// add listener for the log event
myEmitter.on('log', (msg) => logEvents(msg)); 
                    // have an anominous function that passes the parameter msg into our logEvents function

// set a time out of 2 seconds before emitting events
setTimeout(() => {
    myEmitter.emit('log', 'Log event emitted!'); 
}, 2000);