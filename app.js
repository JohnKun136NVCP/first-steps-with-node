const { createdFile } = require("./helps/multiplicar");
const argv = require('./config/yargs')
require('colors');



//yargs
//const argv = yargs(process.argv.slice(2)).argv;
// //Destructurar




//File system
/*
fs.writeFile( `tabla-${base}.txt`, salida, ( err ) => {
    if ( err ) throw err;
    
})*/
console.clear(); //Limpia de pantalla.

//console.log(process.argv); //node
//console.log(argv);//yargs

//console.log('base: yargs',argv.basis) //Imprime base 

// Argumentos por consola
/*
console.log(process.argv);
const [,,arg3='base=5'] = process.argv;
const [ ,base = 1] = arg3.split('=');
console.log(base);*/

//const base = 21;

createdFile (argv.b,argv.l,argv.un)
    .then(fileName => console.log(fileName.rainbow,'creado'))
    .catch(err => console.log(err))


