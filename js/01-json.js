/*
 * Формат JSON
 *
 * - Метод JSON.stringify(value)
 * - Метод JSON.parse(value)
 * - Перетворення функцій
 */

//~ метод JSON.parse()
// const userJSON = '{"firstName": "Oleksii", "lastName": "Repin", "age": 30}';

// console.log(userJSON);

// const user = JSON.parse(userJSON);

// console.log(user);

// console.log(String({ price: 1000 }));
// console.log({}.toString());

//~ метод JSON.stringify()
// const user = {
//   firstName: 'Craig',
//   lastName: 'Weaver',
//   age: 30,

//   getFullName() {
//     return `${this.firstName} ${this.lastName}`;
//   },
// };

// console.log('user =', user);

// const userJSON = JSON.stringify(user);

// console.log('userJSON =', userJSON);

// const users = [
//   {
//     firstName: 'Craig',
//     lastName: 'Weaver',
//     age: 30,
//   },
//   {
//     firstName: 'Owen',
//     lastName: 'Moss',
//     age: 24,
//   },
//   {
//     firstName: 'Alejandro',
//     lastName: 'Ramos',
//     age: 32,
//   },
// ];

// console.log('users =', users);

// const usersJSON = JSON.stringify(users);

// console.log('usersJSON =', usersJSON);

/*
 * Конструкція try...catch для обробки помилок
 */
console.log('Start');

try {
  const userJSON = '{"firstName": "Oleksii", "lastName": "Repin", "age": 30,}';

  console.log(userJSON);

  const user = JSON.parse(userJSON);

  console.log(user);
} catch (err) {
  console.error(err);
}

console.log('End');
