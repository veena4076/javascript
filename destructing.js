const colours = ['red', 'green', 'blue'];
//without destructing
const first1 = colours[0];
const second1 = colours[1];
//with destructing
const [first, second, third] = colours;
console.log(first);  //'red'

//skip elements
const [ , , blue] = colours;
