//Node.js HTTP MODULE
import http from 'node:http';
import { json } from 'node:stream/consumers';
// const http = require('http');

//create server
const server = http.createServer((req,res)=>{
    res.setHeader('content-type','application/json');

    //basic routing server
if (req.url==='/' && req.method === 'GET'){
    res.end(JSON.stringify({message:'run smooth'}));
}if(req.url==='/about' && req.method==='GET'){
    res.end(JSON.stringify({message:'this is my first node server'}));
}
if(req.url==='/users' && req.method==='GET'){
    const users=[
        {name:'komal',id:'101'},
        {name:'ashish',id:'102'}
    ];
    res.writeHead(200);
    res.end(JSON.stringify(users));
}
else{
    res.writeHead(404);
    res.end(JSON.stringify({error:'route not found'}));
}

});



//server start

server.listen(3000,()=>{
    console.log("server running on port 3000")
});