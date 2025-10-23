// let greet = "Hello World!";
// console.log(greet);

// let myName = "Khant Kyaw Lin";
// console.log(myName);

// let myAge = 'My age is 25';
// console.log(myAge);

// let sayHi = `Hi there ${myName}!`;
// let sayHello = `Hello there` + myName + '!';
// console.log(sayHi);
// console.log(sayHello);

// let time = `3 o'clock`;
// console.log(time);

// let time2 = '3 o\'clock';
// console.log(time2);

// let myHeight = "5' 6\"";
// console.log(myHeight)

// // Number
// let myNum = 10;
// let myAnotherNum = 30;
// console.log(myNum + myAnotherNum);

// let myNum1 = "10";
// let myAnotherNum1 = 30;
// console.log(myNum1 + myAnotherNum1);


// // Boolean
// let myVar = true;
// console.log(myVar);

// console.log(Boolean(myName));

// // Falsy Values
// // 1 0
// // 2 ""
// // 3 null
// // 4 undefined
// // 5 NaN
// // 6 false

// // undefined
// let x;
// console.log(x);

// // null
// let y = null;
// console.log(y);

// // Not A Number NAN
// let num1;
// let num2 = 1;
// console.log(num1 + num2);

// // Expression 
// 1 + 2
// "a" + "b"


// // Statement 
// let z = 3 + 2 //statement => undefined

// //Operator
// // 1. Arithmetic (+,-)
// // 2. Assignment
// // 3. Comparison
// // 4. Logical

// let a = 3 + "c"; // string=number= string
// console.log(a);

// let b = "5" - "2";// string - string= number/NaN
// console.log(b);

// let p = "5" * 2;// string * string= number/NaN
// console.log(p);

// let q = 12 / "3";// string / string= number/NaN
// console.log(q);

// let r = 12 % "3";// string % string= number/NaN
// console.log(r);

// // Assignmnet Operator
// let e, f, g = 10;
// console.log(e);
// console.log(g);

// // Power
// // 2 ** 4 = 2 * 2 * 2 * 2;
// console.log(2 ** 4);

// let j = 3;
// j += 2;
// console.log(j);

// j -= 3;
// console.log(j);

// j *= 4;
// console.log(j);

// j /= 4;
// console.log(j);

// j %= 3;
// console.log(j);

// // operator precendence

// let k = 5 + 5 - 4 * 8 / 2; //(*,/,+,-)
// console.log(k);

// // Comparison Operator (>,<,>=,<=,==,===,!=,!==) always return boolean

// // Logical Operator
// // 1. Not (!)
// // 2. And (&&)
// // 3. Or (||)

// // Function
// // shopping
// console.log("go to shop");
// console.log("buy a product");
// console.log("go back home");

// console.log("go to shop");
// console.log("buy a product");
// console.log("go back home");

// function shopping(item) {
//     console.log("go to shop");
//     console.log("buy a " + item);
//     console.log("go back home");

// }
// shopping("soap");
// shopping("phone");

// function add(number1, number2) {

//     return number1 + number2;
// }
// console.log(add(2, 3))
// let result = add(4, 3);
// console.log(result);

// // Function no return statement => return undefined
// // Homework
// function calculateAge(birthYear) {
//     let currentYear = 2025
//     let result = currentYear - birthYear;
//     return result;
// }
// console.log(calculateAge(1998));

// // default parameter
// let m = 2;
// let n;
// function default_para(m, n) {
//     return result = m + n;
// }
// // default_para(2, 1);
// default_para();
// console.log(result);

// // Rest Parameter
// function test(r, s, ...t) {
//     console.log(r);
//     console.log(s);
//     console.log(t);
// }
// test(1, 2, 3, 4, 5);

// // Function statement (Javascript run function statement first, can be used wherether build first or not)
// function greeting() {
//     console.log("Hello! " + myName);
// }
// greeting();

// // Function Expression (Can only be used after function expression)
// let greetHi = function () {
//     console.log("Hello!");

// }
// greetHi();

// // callback function 
// function sayMyName(name, fun) {
//     console.log(name)
//     console.log(fun)
//     fun()
// }
// sayMyName("Khant Kyaw Lin", function () {
//     console.log('Hello World!')
// })

// function twice(numb, modifier) {
//     let result = modifier(numb) * 2;
//     console.log(result);
// }
// twice(5, function (numb) {
//     return numb + 6;
// });

// // arrow function 

// // let arrow = function () {
// //     console.log('hi');
// // }


// // let arrow = () => {
// //     console.log('hi');
// // }

// let arrow = () => console.log('hi'); //can be used without function keyword

// arrow();

// let arrow1 = () => 'hi there'; //can be used without return
// console.log(arrow1());

// let arrow2 = word => word; //if single parameter, () can also be removed.
// console.log(arrow2("Hello!"));

// let triple = num => num * 3;
// console.log(triple(3));

// // Array & Object 
// let mixture = ["string", 10, 2.5, true];
// console.log(mixture);
// console.log(mixture.length);
// console.log(mixture[0]);

// mixture[4] = "Khant Kyaw Lin"
// console.log(mixture);

// mixture[3] = false;//overwrite
// console.log(mixture);
// console.log(mixture[mixture.length - 1]);

// // Nested array 
// let arr = [["a", "b", "c"], [1, 2, 3]];
// console.log(arr);
// console.log(arr[1][0]);
// arr[1][3] = 4;
// console.log(arr);

// //Spread Operator
// let data1 = [1, 2, 3, 4];
// let data2 = [5, 6, 7, 8];
// let combine_array = [...data1, ...data2];
// console.log(combine_array);

// function array_add(arnum1, arnum2) {
//     console.log(arnum1 + arnum2);
// }

// let arnum = [1, 2];
// array_add(...arnum);

// // Destructuring
// let de_data = ["Ko Ko", 25, true];
// let [name, age, school] = de_data;
// console.log(name, age, school);

// function de_add([a, b]) {
//     console.log(a + b);
// }
// de_add([2, 3]);

// // Array method 
// let animals = ["dog", "cat", "bird",];
// console.log(animals);

// animals.push("lion");
// console.log(animals);

// animals.pop();
// console.log(animals);


// animals.unshift("tiger");
// console.log(animals);

// animals.shift();
// console.log(animals);

// let indexOf = animals.indexOf("cat");
// console.log(indexOf);

// let arrjoin = animals.join("-");
// console.log(arrjoin);

// let arrsplice = animals.splice(0, 2);
// console.log(arrsplice);
// console.log(animals);

// // Map method 
// let nums = [1, 2, 3, 4, 5];

// // nums = nums.map((num) => {
// //     return num + 100;
// // });
// nums = nums.map(num => num + 100);// Refactored Code
// console.log(nums);

// let names = ["Khant", "Kyaw", "Lin"];
// console.log(names);
// // names = names.map(name => {
// //     return "Mrs. " + name
// // });
// names = names.map(name => "Mrs. " + name);// Refactored Code
// console.log(names);

// // Filter method 
// console.log(nums);
// // filtered_nums = nums.filter((num) => {
// //     return num % 2 === 0;
// // })
// filtered_nums = nums.filter(num => num % 2 === 0)//Refactored Code
// console.log(filtered_nums);

// // Reduce method
// console.log(nums);
// // reduce_result = nums.reduce((prev, current) => {
// //     return prev + current;
// // });
// reduce_result = nums.reduce((prev, current) => prev + current);//Refactored Code
// console.log(reduce_result);

// // Object Method 
// let str = '  Hello World   ';
// str = str.toUpperCase();
// console.log(str);
// str = str.toLowerCase();
// console.log(str);
// str = str.trim();
// console.log(str);
// str = str.split(" ");
// console.log(str);


// nums = 12.6;
// nums = nums.toFixed();
// console.log(nums);

// // object 
// // properties
// let person = {
//     name: "KKL",
//     age: 25,
//     eat: function () {
//         console.log(person.name + ' is eating')
//     },
//     drink: function () {
//         console.log(this.name + ' is drinking') //useage of 'this'
//     }
// };
// console.log(person.name);//dot notation
// console.log(person['age']);//bracket notation
// person.haircolor = "black";
// console.log(person);

// // methods
// person.eat();
// person.drink();

// // this 
// //method => method's object
// //regular fun => window
// //arrow fun => parent's this (lexical scoping)

// setTimeout(() => {
//     console.log('I am callback')
// }, 3000);

// // object spread 
// let obj1 = {
//     myNmae: "KKL",
//     myAge: 25
// }
// let obj2 = {
//     myHairColor: 'black'
// }

// let obj3 = { ...obj1, ...obj2 }
// console.log(obj3);

// // object destructuring
// let { de_name, de_age } = {
//     de_name: "KKL",
//     de_age: 25
// }
// console.log(de_name);
// console.log(de_age);

// // Filter Method 
// // let filter_people = [
// //     { name: "KKL", age: 20, gender: "male" },
// //     { name: "Helium", age: 18, gender: "male" },
// //     { name: "WMM", age: 28, gender: "female" },
// // ]

// // let searchKeyword = prompt("Search Person:")
// // let filteredArray = filter_people.filter(person => {
// //     return person.name.includes(searchKeyword)
// // })
// // console.log(filteredArray);

// // JSON => Javascript Object Notation
// // let obj4 = '{"name": "KKL","age": 25}'
// // console.log(obj4);
// let obj4 = {
//     name: "KKL",
//     age: 25
// }
// console.log(JSON.stringify(obj4));


// // Condition & Looping

// // let tired = prompt("Are you tired? 'Yes/No' :")

// // if (tired === "Yes")
// //     console.log("Please rest well.")
// // else if (tired === "No")
// //     console.log("Go back to work")
// // else
// //     console.log("Please enter Yes or No")

// // if else example 
// let product_prices = [100, 200, 300, 400, 100, 500, 800, 100]
// console.log(product_prices)

// product_prices = product_prices.map(price => {
//     if (price === 100)
//         price -= 30
//     return price
// });
// console.log(product_prices)

// let if_people = [
//     { name: 'KKL', age: 20 },
//     { name: 'Helium', age: 22, gender: 'm' },
//     { name: 'WMM', age: 28, gender: 'f' }
// ]
// if_people = if_people.map(person => {

//     if (person.gender === "m")
//         person.gender = 'male'
//     else if (person.gender === "f")
//         person.gender = 'female'
//     else
//         person.gender = "unknown"
//     return person
// })
// console.log(if_people);

// // ternary operator
// let ter_age = 20;
// let permission = ter_age > 18 ? "authorized" : "unauthorized";
// console.log(permission);

// // Switch Statement 
// let switch_people = [
//     { name: 'KKL', age: 20 },
//     { name: 'Helium', age: 22, gender: 'm' },
//     { name: 'WMM', age: 28, gender: 'f' }
// ]

// switch_people = switch_people.map((person) => {
//     switch (person.gender) {
//         case "m":
//             person.gender = "Male"
//             break;
//         case "f":
//             person.gender = "Female"
//             break;
//         default:
//             person.gender = "Unknown"
//     }
//     return person
// })
// console.log(switch_people)

// // While Looping 
// let s = 0
// while (s < 10) {
//     console.log("Hi" + s)
//     s++
// }

// // Do While Loop 
// let t = 0
// do {
//     console.log("work" + t)
//     t++
// } while (t < 5)

// // For Loop, For of Loop(for array), For in Loop (for object) 
// for (let u = 0; u < 5; u++) {
//     console.log("Hello" + u)
// }

// //  OOP Concept 
// class Car {
//     wheels = 4
//     color = "black"
//     car_drive() {
//         console.log('Car is driving')
//     }
// }

// let car = new Car
// console.log(car.wheels)

// let carTwo = new Car
// carTwo.color = "Red"
// console.log(carTwo)

// // OOP Example 
// class Calculator {
//     static PI = 3.14
//     static area(r) {
//         return this.PI * r ** 2
//     }
//     plus(n1, n2) {
//         return n1 + n2
//     }
//     minus(n1, n2) {
//         return n1 - n2
//     }
//     multiply(n1, n2) {
//         return n1 * n2
//     }
//     divide(n1, n2) {
//         return n1 / n2
//     }
//     remainder(n1, n2) {
//         return n1 % n2
//     }
// }
// console.log(Calculator.area(2))
// console.log(Calculator.PI)
// let calculator = new Calculator
// console.log(calculator.plus(2, 3))
// console.log(calculator.remainder(4, 3))

// // Constructor 
// class Toy {
//     Name = '';
//     Price = 1000;
//     constructor(name, price) {
//         this.Name = name;
//         this.Price = price;
//         console.log(this.Name + ' is bought')
//         this.status();
//     }
//     status() {
//         console.log(this.Name + ' is sold with ' + this.Price + ' kyats.');
//     }
// }
// new Toy("Ballon", 100)

// // Access modifier (static, public, private, protected=> can inherit only offspring, not others)
// // for private, use "#" e.g. #hp
// //  Inheritance 

// class Animal {
//     constructor(name) {
//         this.Name = name
//     }
//     run() {
//         console.log(`${this.Name} is running`)
//     }
// }

// class Dog extends Animal {
//     bark() {
//         console.log(this.Name + ' woof woof')
//     }
// }
// let dog = new Dog('Cookie')
// dog.bark()

// // Asynchronous Javascript 
// console.log(1);
// console.log(2);
// setTimeout(() => {
//     console.log(3);
// }, 5000)

// console.log(4);

// // promise 
// // function synchronous() {
// //     let result = 0
// //     for (let i = 0; i < 100000000; i++) {
// //         result += i
// //     }
// //     return result
// // }

// function asynchronous() {
//     return new Promise((resolve, reject) => {
//         let result = 0
//         for (let i = 0; i < 10000000; i++) {
//             result += i
//         }
//         if (result) {
//             resolve(result)
//         } else {
//             reject('I have got some error.')
//         }
//     })
// }
// console.log('work')
// // console.log(synchronous())
// asynchronous()
//     .then((result) => {
//         console.log(result)
//         console.log('after async task')
//     })
//     .catch((error) => {
//         console.log(error)
//     })
// console.log('more important work')

// // Fetch api 
// // fetch('https://jsonplaceholder.typicode.com/todos')
// //     .then((response) => {
// //         return response.json()
// //     }).then((data) => {
// //         console.log(data)
// //     }).catch((err) => {
// //         console.log(err)
// //     })


// async function fetchTodos() {
//     try {
//         let response = await fetch('https://jsonplaceholder.typicode.com/todos')
//         console.log('Hi')
//         let data = await response.json()
//         console.log(data)
//     } catch (err) {
//         console.log(err)
//     }
// }
// fetchTodos()

// // Coding Styles
// // All Caps (For constant)
// // snake case (normal variable)
// // camel case (object property, method)
// // capital case  (Class Name)

// Node js
const node_add = require("./math")
console.log(node_add(2, 3));

