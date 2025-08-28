const EventEmitter = require("events")

class MyCustomEmitter extends EventEmitter{
    constructor(){
        super();
        this.greeting = 'Hello'
    };

    greet(name){
        this.emit('greeting', `${this.greeting}, ${name}`)
    }
}

const MyCustomeEmitter = new MyCustomEmitter();

MyCustomeEmitter.on('greeting', (input)=> {
  console.log(`Greeting event`, input) ;
})

myCustomeEmitter.greet('Sangam Mukharjee')