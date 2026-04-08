export const createGalleryCardTemplate = imgInfo => {
  return `
    <li class="gallery-card">
      <img class="gallery-img" src="${imgInfo.urls.regular}" alt="${imgInfo.alt_description}" />
    </li>
  `;
};

export const createPostCardTemplate = cardInfo => {
  return `
    <li class="posts-item">
      <h2 class="posts-title">${cardInfo.title}</h2>
      <p class="posts-text">${cardInfo.body}</p>
      <p class="posts-id">id: ${cardInfo.id}</p>
    </li> 
  `;
};
