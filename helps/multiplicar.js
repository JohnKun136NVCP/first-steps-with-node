const fs = require('node:fs'); //File System
const colors = require('colors');

//Forma privada
// Promesa
const createdFile = ( basis = 1,list=false,until=10) =>{
    return new Promise ((resolve,reject)=>{
        try {
            let output = '';        
            let outputString = '';
            for (let i=1;i<=until;i++){
                output +=`${basis} ${'x'.red} ${i} ${'='.red} ${i*basis}\n`;
                outputString +=`${basis} ${'x'} ${i} ${'='} ${i*basis}\n`;
            }
            if (list){
                console.log("======================".cyan);
                console.log("   Tabla de:".green, colors.magenta(basis.toString()) );
                console.log("======================".cyan);
                console.log(output);
            }
            fs.writeFileSync(`./output/tabla-${basis}.txt`, outputString);
            resolve(`tabla-${basis}.txt`);
        } catch (error) {
            reject("No se puede crear tabla con esa base");
        }
    })
}
// Sin crear promesa
const createFile = ( basis = 1)=>{
    console.log("======================");
    console.log(`   Tabla del ${basis}  `);
    console.log("======================");
    let output = '';
    for (let i=1;i<11;i++){
        output +=`${basis} ${'x'.red} ${i} ${'='.red} ${i*basis}\n`;
    }
    console.log(output);
    // Se ejecuta de manera sincrona, se usa Try-Catch
    fs.writeFileSync(`tabla-${basis}.txt`, output);
    console.log(`tabla-${basis}.txt creada...`);
}
// Exportar 
module.exports = {
    createdFile //Objecto -> Redundante createFile:createFile
}