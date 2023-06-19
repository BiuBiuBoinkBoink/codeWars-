// Implement a function named generateRange(min, max, step), which takes three arguments and generates a range of integers from min to max, with the step. The first integer is the minimum value, the second is the maximum of the range and the third is the step. (min < max)

// Task
// Implement a function named

// generateRange(2, 10, 2) // should return array of [2,4,6,8,10]
// generateRange(1, 10, 3) // should return array of [1,4,7,10] 



function generateRange(min, max, step){
    let array = [] 
    for (let i = min; i <= max; i+=step) {
        array.push(i)
    }
    return array
}



// DESCRIPTION:
// Americans are odd people: in their buildings, the first floor is actually the ground floor and there is no 13th floor (due to superstition).

// Write a function that given a floor in the american system returns the floor in the european system.

// With the 1st floor being replaced by the ground floor and the 13th floor being removed, the numbers move down to take their place. In case of above 13, they move down by two because there are two omitted numbers below them.

// Basements (negatives) stay the same as the universal level.


function getRealFloor(n) {
   return (n >= 13) ? n-2 : (n > 0) ? n-1 : n 
}



// Make a function that returns the value multiplied by 50 and increased by 6. If the value entered is a string it should return "Error".

function problem(x) {
    return typeof x == "string" ? "Error" : (x * 50) + 6
}



// Training JS #7: if..else and ternary operator

function saleHotdogs(n) {
    return (n<5) ? n* 100 : (n >=10) ? n*90 : n* 95
}



// Simple Fun #1: Seats in Theater

function seatsInTheater(nCols, nRows, col, row) {
    return (nCols -col +1) * (nRows -row)
}

// Debugging sayHello function
// The starship Enterprise has run into some problem when creating a program to greet everyone as they come aboard. It is your job to fix the code and get the program working again!

// Example output:

// Hello, Mr. Spoc

function sayHello(name) {
    return `Hello, ${name}`
  }


//   Triple Trouble
//   Create a function that will return a string that combines all of the letters of the three inputed strings in groups. Taking the first letter of all of the inputs and grouping them next to each other. Do this for every letter, see example below!

//   E.g. Input: "aa", "bb" , "cc" => Output: "abcabc"

//   Note: You can expect all of the inputs to be the same length.


function tripleTrouble (one, two, three){
    let str = ''
    for(let i=0; i < one.length; i++) {
        str += one[i] + two[i] + three[i]
    }
    return str 
}

// Write a function that always returns 5

// Sounds easy right? Just bear in mind that you can't use any of the following characters: 0123456789*+-/

function unusualFive() {
    return 'Spock'.length
}

// 101 Dalmatians - squash the bugs, not the dogs!
// Your friend has been out shopping for puppies (what a time to be alive!)... He arrives back with multiple dogs, and you simply do not know how to respond!

// By repairing the function provided, you will find out exactly how you should respond, depending on the number of dogs he has.

// The number of dogs will always be a number and there will always be at least 1 dog.



function howManyDalmatians(number){ 
  
    var dogs = ["Hardly any", "More than a handful!", "Woah that's a lot of dogs!", "101 DALMATIANS!!!"];
    
    var respond = (number <= 10) ? dogs[0] : (number <= 50) ? dogs[1] : (number == 101) ?  dogs[3] : dogs[2]
    
  return respond
}


// Exclamation marks series #11: Replace all vowel to exclamation mark in the sentence

// Description:
// Replace all vowel to exclamation mark in the sentence. aeiouAEIOU is vowel.

function replace(s) {
    let vowels = ['a', 'e', 'i']
}


// Write a function which converts the input string to uppercase. 
function makeUpperCase(str) {
    return str.toUpperCase();
}



// Count by X.
// Create a function with two arguments that will return an array of the first n multiples of x.
// Assume both the given number and the number of times to count will be positive numbers greater than 0.
// Return the results as an array or list ( depending on language ).

function countBy(x, n) { 
    var z = [];
for(let i=1; i<=n*x; i++)
if (i%x===0) z.push(i)
    return z; 
}