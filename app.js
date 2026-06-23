const stringUtils = require(`./stringUtils`);

//Test each function with different string inputs and log the results to the console.

console.log(stringUtils.capitalize("hello"));
console.log(stringUtils.reverse("hello"));
console.log(stringUtils.contains("hello","llo"));

//Design the module functions to handle edge cases, such as empty strings or undefined inputs.

console.log(stringUtils.capitalize(""));
console.log(stringUtils.reverse(""));
console.log(stringUtils.contains("",""));
console.log(stringUtils.capitalize());
console.log(stringUtils.reverse());
console.log(stringUtils.contains());
console.log(stringUtils.contains("hello",""));