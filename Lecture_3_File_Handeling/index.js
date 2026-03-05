console.log("File handeling")

// fs/promises মডিউল CommonJS সিনট্যাক্সে ইমপোর্ট করা হয়েছে
const { readFile } = require('fs').promises;

//Read File
const read_file =async(filename)=>{
          const data = await readFile(filename,'utf-8')  //utf-8  is files type
          console.log(data);

}

read_file('sample.txt');