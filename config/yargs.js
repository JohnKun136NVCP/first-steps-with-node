const argv = require('yargs')
                .option('b',{
                    alias:'basis',
                    type:'number',
                    demandOption: true,
                    describe: 'Take the basis to multiply'
                })
                .option('l',{
                    alias: 'list',
                    type:'boolean',
                    default: false,
                    describe: 'Show multiplication table'
                })
                .option('un',{
                    alias:'until',
                    type:'number',
                    default: false,
                    describe: 'Until limit multiplication'
                })
                .check( (argv,options)=>{
                    if (isNaN(argv.b) || isNaN(argv.un)){
                        throw 'The basis or limit must be a number';
                    }
                    return true;
                })
                .argv;
module.exports = argv;