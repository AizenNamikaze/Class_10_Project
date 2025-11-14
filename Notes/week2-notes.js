/*
while loop
do while loop
for loop
for...of loop --->with arrays
for...in loop --> objects
object.keys() -->puts keys into an array
object.valeus() --> puts values into an array
object.entries() --> puts key/value pairs into an array of arrays



*/

// for...in 
/*
syntax:
for(let key in object){
    object[key] --> to access value
};
*/ 

let user = {
    name: "Calvin",
    surname: "Hart",
    age: 28,
    email: "CalvinHart@email.com" 
};
console.log(Object.keys(user));
console.log(Object.values(user));
console.log(Object.entries(user));


// console.log(user.name);

 for(let key in user){

//     console.log('${Key} -> ${user[key]}'); //can not use dot notation here
//     //user[key] = user[name] ->usr[surname] -> user[age] -> user[email]
 };


 //break statement --> stops that scope

 for(let i = 0 < 10; i++){
    if(i===4){
        break; //stops the loop when i is 5
    };
    console.log(i);
 };

    //continue statement --> skips that iteration
    for(let i = 0; i < 10; i++){
    if(i === 4){
        continue;
    };
    console.log(i);
} //stops the loop when i is 5  

Let randomVar = 0;
{
    randomVar = 5;
    console.log(randomVar)

}

for (){
    let sum;
    if(sum>10){
    console.log(sum)
    }

}
