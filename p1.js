


const students = [
    { id: "101", name: "Mohit", marks: 85 },
    { id: "102", name: "Mahesh", marks: 45 },
    { id: "103", name: "Jeet", marks: 78 },
    { id: "104", name: "Rohit", marks: 30 },
    { id: "105", name: "Jatin", marks: 90 },
    { id: "106", name: "Ramesh", marks: 88 }
];

const search = students.find(s => s.id === "104");
    console.log("Search Student:", search);

const pass = students.filter(s => s.marks > 70);
    console.log("Students Above 70:", pass);
 
const fail = students.some(s => s.marks < 35);
    console.log("Any Student Failed?", fail);

const allPass = students.every(s => s.marks >= 35);
    console.log("All Students Passed?", allPass);


const rank = students.sort((a, b) => b.marks - a.marks);
    console.log("Students Ranking:", rank);