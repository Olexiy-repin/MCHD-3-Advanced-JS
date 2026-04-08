import axios from 'axios';

export const fetchPhotosByQuery = (query, currentPage) => {
  const requestParams = {
    query: query,
    color: 'black_and_white',
    orientation: 'portrait',
    page: currentPage,
    per_page: 12,
    client_id: 'N2hFKxqELoV2Hd6dcIRJn1oRrjfp310WTtPLEXfMXjg',
  };

  return axios.get(`https://api.unsplash.com/search/photos`, { params: requestParams });
};
