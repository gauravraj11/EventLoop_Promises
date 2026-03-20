const promise = new Promise((resolve, reject)=>{
//   let flag = true;

//   if(flag){
//     resolve({"name": "Anmol", "faculty": "Gaurav"});
//   }else{
//     reject("network failure");
//   }

    setTimeout(()=>{
       resolve({"name": "Anmol", "faculty": "Gaurav"}); 
    }, 8000)
})
console.log(promise);

promise.then((doc)=>{
    console.log(doc);
    console.log("finally resolve hua");
    return doc.name;
    
}).then((res)=>{
  console.log(res);
  
}).catch((err)=>{
    console.log(err);
    
})