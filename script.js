//          Buffer = raw binary data in Node.js

const fs = require('fs');

fs.readFile('test.txt',(err,data)=>{
    console.log(data);  //<Buffer 48 65 6c 6c 6f 20 49 20 61 6d 20 66 72 6f 6d 20 74 65 73 74 20 66 69 6c 65 20 2e>
    console.log(data.toString());   //Hello I am from test file .
});