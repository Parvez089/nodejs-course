const fs = require("fs")
const path = require("path");

const dataFolder = path.join(__dirname, 'data');

if(!fs.existsSync(dataFolder)){
    fs.mkdirSync(dataFolder);
    console.log("data folder created");
}

const filePath = path.join(dataFolder, 'example.txt');
//sync way of creating the file

fs.writeFileSync(filePath, "Hello from node js");
console.log("File created successfully");


const readcontentFromFile = fs.readFileSync(filePath, "utf-8")
console.log("File content:", readcontentFromFile)

fs.appendFileSync(filePath, "\nThis is a new line added to that file");
console.log('new file content added');

// async way of creating the file
const asyncFilePath = path.join(dataFolder, 'async-example.txt')
fs.writeFile(asyncFilePath, "hello, Async node js", (err)=>{
    if(err) throw err;
    console.log('Async file is created successyfully');


    fs.readFile(asyncFilePath, 'utf8', (err, data)=>{
        if(err) throw err;
        console.log('Async file content:', data);
    })

    fs.appendFile(asyncFilePath, "\nTHis is anather line added", (err,data)=>{
        if(err) throw err;
        console.log("New line added to async file")
    });

    fs.readFile(asyncFilePath, 'utf8, (err, update')
})