/*
 * Використовуємо бібліотеку https://axios-http.com/
 *
 * Використовуємо сервіс https://mockapi.io/ для бекенду
 */

import axios from 'axios';

const fetchBooks = () => {
  return axios.get('https://69cd4a2addc3cabb7bd27730.mockapi.io/books');
};

fetchBooks()
  .then(response => {
    console.log(response);

    console.log(response.data);
  })
  .catch(err => {
    if (err.status === 404) {
      alert('Книг не знайдено!');
    }
  });
