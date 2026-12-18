// let student = {
//     name: "Ritam Das",
//     class: 12,
//     marks: 377,
//     grade: "A",
//     getAvg(){
//         let avg = marks/5;
//         console.log(avg);       //error JS cant access object keys directly
//     }
// }

let studentX = {
    name: "Ritam Das",
    class: 12,
    marks: 377,
    grade: "A",
    getAvg(){
        console.log(this);      //the object
        let avg = this.marks/5; //this keyword usecase
        console.log(avg);       //No Error
    }
}

function getAvg(){
        console.log(this);      //the window object: JS main object
    }