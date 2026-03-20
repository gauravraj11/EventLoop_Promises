const apireturn = fetch("https://fakestoreapi.com/products");

console.log(apireturn);

apireturn.then((readabledata)=>{
      console.log(readabledata);

      return readabledata.json();
      
}).then((data)=>{
    console.log(data);
    
})
