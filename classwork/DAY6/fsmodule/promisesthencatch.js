const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(__dirname, "promises.txt");
const renamedFilePath = path.join(__dirname, "promises_new.txt");

async function writeFile() {
    try {
        await fs.writeFile(filePath, "Hello, Students!");
        console.log("File created and data written successfully.");
    } catch (error) {
        console.log("Error: ", error);
    }
}

//read 
async function readFile() {
    try {
        const data = await fs.readFile(filePath, 'utf-8');
        console.log("File content: ");
        console.log(data);
    } catch (error) {
        console.log("Error: ", error);
    }
}

//append
async function appendFile() {
    try {
        await fs.appendFile(filePath, "Appended Successfully");
        console.log("File appended successfully");
    } catch (error) {
        console.log("Error: ", error);
    }
}

//rename
async function renameFile() {
    try {
        await fs.rename(filePath, renamedFilePath);
        console.log("File name changed");
    } catch (error) {
        console.log("Error: ", error);
    }
}

async function main() {
    await writeFile();
    await readFile();
    await appendFile();
    await renameFile();
}

main();

//delete

// async function deleteFile(){
//     try{
//         await fs.readFile("promises.txt", "utf-8");
//         console.log("File content read");
//     }catch(error){
//         console.log ("Error: ", error);
//     }
// }