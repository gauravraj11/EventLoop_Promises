let count = 0;
const id = setInterval(()=>{
    count++;
    console.log("in interval of 3 seconds");

    if(count === 3){
        clearInterval(id);
    }

}, 3000);
