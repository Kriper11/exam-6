//1
// let products = ["Телефон", "Ноутбук", "Мышь"];
// products.push("Клавиатура")
// products.push("Монитор")
// products.pop()
// console.log(products);

//2

// let queue = ["Али", "Вали", "Хасан", "Хусан"];
// queue.unshift("Акмаль")
// queue.shift()
// queue.unshift("Джасур")
// console.log(queue);

//3

// let ages = [10, 18, 15, 25, 30, 12, 35, 40];
// const newAges = ages.filter(age => age >= 18);
// const newAges2 = ages.filter(age => age < 18);
// console.log(newAges);
// console.log(newAges2);

//4

// let products = ["Яблоко", "Банан", "Виноград", "Гранат"];
// products.forEach((product, index) => {
//     console.log((index + 1) + ". Товар: " + product);
// });

//5

// let prices = [10000, 20000, 30000, 40000, 50000];
// let procent = prices.map((price) => price * 1.2);
// console.log(procent);

// 6

// let numbers = [45, 12, 89, 3, 67, 21, 100, 8];
// numbers.sort((a, b) => a - b);
// console.log(numbers);

// 7

// let users = ["Али", "Вали", "Хасан", "Хусан", "Джасур"];
// let poisk = {
//     джасур: users.find((user) => user === "Джасур"),
//     хасан: users.find((user) => user === "Хасан"),
//     акмаль: users.find((user) => user === "Акмаль")
// }

// console.log(poisk);

// 8

// let products = [
//     { name: "Телефон", price: 500 },
//     { name: "Ноутбук", price: 1500 },
//     { name: "Мышь", price: 50 },
//     { name: "Монитор", price: 300 },
//     { name: "Клавиатура", price: 100 }
// ];

// const price = products.filter((product) => product.price > 300);
// products.map((product) => {
//     console.log(product.name);
// });
// console.log(price);

// 9

// let students = [
//     { name: "Али", ball: 85 },
//     { name: "Вали", ball: 45 },
//     { name: "Хасан", ball: 90 },
//     { name: "Хусан", ball: 60 },
//     { name: "Джасур", ball: 35 }
// ];

// students.forEach((student) => {
//     console.log(student.name + " - " + student.ball);
// });
// const ball = students.filter((student) => student.ball >= 60);
// const ball2 = students.filter((student) => student.ball === 90);
// const ball3 = students.filter((student) => student.ball < 60);
// console.log(ball);
// console.log(ball2);
// console.log(ball3);

// 10

// let messages = [
//     "Привет",
//     "Как дела?",
//     "Ты пришёл на урок?",
//     "Да, пришёл",
//     "Спасибо"
// ];
// messages.push("Пока");
// messages.unshift("Добро пожаловать");
// messages.pop();
// messages.shift();
// messages.filter((message) => message.length > 10);
// messages.forEach((message) => {
//     console.log(message);
// });
// messages.map((message) => {
//     console.log(message.toUpperCase());
// });
// messages.sort((a, b) => a.length - b.length);
// const foundMessage = messages.find((message) => message === "Спасибо");
// console.log(messages);
// console.log(foundMessage);