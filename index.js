//const chalk = require('chalk');
const fs = require('fs');
const { Command } = require('commander');
const program  = new Command();


program
       .name('counter')
       .description('CLi to do file based task')
       .version('1.0.0');

program
       .command('count')
       .description('count the number of words in a sentence')
       .argument('filePath','File of which we need to count words')
       .action((function (fileName) {
            fs.readFile(fileName, 'utf-8', function(err,data){
              if(err){
                console.log(err);
              }else {
                let numberOfWords = data.split(" ").length;
                console.log(numberOfWords);
              }
            })
       }));


       program.parse();