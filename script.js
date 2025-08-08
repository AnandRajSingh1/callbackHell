// console.log("Hello");

// setTimeout(function(){
//     console.log('This will execute later');
// }, 300);

// console.log("How");
// console.log("There");

function getCheese(callback) {
    setTimeout(() => {
        const cheese ="🧀";
        console.log("here is cheese", cheese);
        callback(cheese)
    }, 2000);
}

function makeDough(cheese, callback){
    setTimeout(() => {
        const dough = cheese + "🍞"
        console.log("Here is the dough", dough)
        callback(dough);
    }, 2000);
}

function bakePizza(dough, callback){
    setTimeout(() => {
        const pizza = dough + "🍕"
        console.log("Here is the pizza", pizza)
        callback(pizza);
    }, 2000);
}

getCheese((cheese) => {
    makeDough(cheese,(dough) =>{
        bakePizza(dough, (pizza) => {
            console.log("got my pizza", pizza);
        });
        //console.log("got my dough", dough);
    });
    //console.log("got the cheese", cheese);
});