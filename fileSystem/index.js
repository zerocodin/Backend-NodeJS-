const fs = require('fs')

//write file
/*
fs.writeFile('text.txt', "Hello, this is wafi", (err)=>{
    if(err) console.log(err);
    else console.log('done');
});
*/

// append File
/*
fs.appendFile('text.txt', "\nI will go with you", (err)=>{
    if(err) console.log(err);
    else console.log('done');
});
*/

// rename file
/*
fs.rename('text.txt', 'file.txt', (err)=>{
    if(err) console.log(err);
    else console.log('Done');
})
*/

// Copy File
/*
fs.copyFile('file.txt', './copy.txt', (err)=>{
    if(err) console.log(err)
    else console.log("done")
})
*/

// Delete File
/*
fs.unlink('copy.txt', (err)=>{
    if(err) console.log(err);
    else console.log('File is removed')
})
*/

// Remove/Delete directory
/*
fs.rmdir('./copy', {recursive:true}, (err)=>{
    if(err) console.error(err)
    else console.log("Folder delete")    
})
*/