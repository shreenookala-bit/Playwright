//function div(a:number,b:number) : number {
   // if(b === 0){
       //throw new Error("cannot be divided by zero");
    
   // }
      // return a / b;
   // }

//let r1=div(10,0);
//console.log(r1);



function parsing(){
    try{
    let result = JSON.parse('hi json');
    console.log(result);
    }
    catch (error){
        console.log(error);
    }
    finally{
        console.log('Close the DB connection');
    }
}
parsing();
console.log('Done');