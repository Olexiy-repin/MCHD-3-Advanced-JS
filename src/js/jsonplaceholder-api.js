import axios from 'axios';

export const fetchPosts = currentPage => {
  const requestParams = {
    _page: currentPage,
    _limit: 10,
  };

  return axios.get('https://jsonplaceholder.typicode.com/posts', { params: requestParams });
};
