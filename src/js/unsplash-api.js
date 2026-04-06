// export const fetchPhotosByQuery = query => {
//   const searchParamsInstance = new URLSearchParams({
//     query: query,
//     color: 'black_and_white',
//     orientation: 'portrait',
//     client_id: 'N2hFKxqELoV2Hd6dcIRJn1oRrjfp310WTtPLEXfMXjg',
//   });

//   return fetch(`https://api.unsplash.com/search/photos?${searchParamsInstance}`).then(response => {
//     if (!response.ok) {
//       throw new Error(response.status);
//     }

//     return response.json();
//   });
// };
import axios from 'axios';

export const fetchPhotosByQuery = query => {
  const requestParams = {
    query: query,
    color: 'black_and_white',
    orientation: 'portrait',
    client_id: 'N2hFKxqELoV2Hd6dcIRJn1oRrjfp310WTtPLEXfMXjg',
  };

  return axios.get(`https://api.unsplash.com/search/photos`, { params: requestParams });
};
