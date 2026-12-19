function outerFunction(){
    let outerVariable = "I am from the outer function";
    function innerFunction(){
        console.log(outerVariable);
    }
    return innerFunction;
}

const closureExample = outerFunction()
closureExample(); // Output: I am from the outer function


function createCounter() {
    let count = 0;
    return function() {
        count++;
       console.log(count);
    };
}

const counterA = createCounter()
counterA()
counterA()

const counterB = createCounter()
counterB()

function outer (){
    let message = "Hello from the outer function!";
    function inner(name){
        console.log(message);
    }
    return inner;
}
const clousureA = outer();
clousureA(); // Output: Hello from the outer function!
const clousureB = outer();
clousureB(); // Output: Hello from the outer function!

clousureA("Alice")
clousureB("Bob")