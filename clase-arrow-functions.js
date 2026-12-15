const greeting = function (name) {
    return `Hello, ${name}`;
}

const NewGreeting = (name) => {
    return `Hello, ${name}`;
}

//Arrow function with implicit return
const NewGreetingImplicit = (name) => `Hello, ${name}`;
const NewGreetingImplicitWithTwoParameters = (name, LastName) => `Hi, I'm ${name} ${LastName}`;

//Lexical Binding

const finctionalCharacter = {
    name : 'John',
    messageWithTraditionalFunction : function(message) {
        console.log('${this.name} says: ${message}');
    },
    messageWithArrowFunction : (message) => {
        console.log('${this.name} says: ${message}');
    }
}

 finctionalCharacter.messageWithTraditionalFunction('Hello!'); // Output: John says: Hello!
 finctionalCharacter.messageWithArrowFunction('Beware of the dog'); // Output: undefined says: Beware of the dog