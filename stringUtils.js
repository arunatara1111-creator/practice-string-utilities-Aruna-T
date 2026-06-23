/*Part 1: Initial Setup
1. Create a new project folder named string-utilities.
2. Inside the folder, create the following files:
○ stringUtils.js: This will be the custom module.
○ app.js: This will be the main file where the module is tested.
Part 2: Practicing String Utilities
1. Create the stringUtils.js Module:
○ Define and export the following functions:
■ capitalize(str): Converts the first letter of a string to
uppercase.
■ reverse(str): Reverses the characters in a string.
■ contains(str, substr): Checks if a substring exists within a
string and returns true or false.
2. Test the Module in app.js:
○ Import the stringUtils.js module into app.js.
○ Test each function with different string inputs and log the results to
the console.
3. Ensure Reusability:
○ Design the module functions to handle edge cases, such as empty
strings or undefined inputs.*/

//Converts the first letter of a string to uppercase.
function capitalize(str){
    if(typeof str !== "string" || str === "" ){
        console.log("It is a empty string or undefined");
        return "";
    }
    
    return str.charAt(0).toUpperCase() + str.slice(1);
}
//Reverses the characters in a string.
function reverse(str){
    if(typeof str !== "string" || str === "" ){
        console.log("It is a empty string or undefined");
        return "";
    }
    return str.split("").reverse().join("");

}
//Checks if a substring exists within a string and returns true or false.
function contains(str,substr){
    
    if(typeof str !== "string" || str === "" || typeof substr !== "string" || substr === "" ){
        console.log("It is a empty string or undefined");
        return false;
    }
    return str.includes(substr);

}
//console.log(capitalize("hello"));
//console.log(reverse("javascript is programming language"));
//console.log(contains("javascript","script"));

module.exports = {capitalize, reverse, contains};