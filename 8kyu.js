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