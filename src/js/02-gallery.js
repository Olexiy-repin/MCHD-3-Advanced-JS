// https://unsplash.com/documentation

const refs = {
  searchForm: document.querySelector('.js-search-form'),
  gallery: document.querySelector('.js-gallery'),
};

const createGalleryCardTemplate = imgInfo => {
  /*
    <li class="gallery-card">
      <img class="gallery-img" src="" alt="" />
    </li>
  */

  return `
    <li class="gallery-card">
      <img class="gallery-img" src="${imgInfo.urls.regular}" alt="${imgInfo.alt_description}" />
    </li>
  `;
};

const onSearchFormSubmit = event => {
  event.preventDefault();

  const { target: searchFormEl } = event;

  const query = searchFormEl.elements.user_query.value.trim();

  if (query === '') {
    alert('Поле має бути заповнене!');

    return;
  }

  fetch(
    `https://api.unsplash.com/search/photos?query=${query}&color=black_and_white&orientation=portrait&client_id=N2hFKxqELoV2Hd6dcIRJn1oRrjfp310WTtPLEXfMXjg`
  )
    .then(response => {
      if (!response.ok) {
        throw new Error(response.status);
      }

      return response.json();
    })
    .then(data => {
      const galleryCardsTemplate = data.results.map(img => createGalleryCardTemplate(img)).join('');

      refs.gallery.innerHTML = galleryCardsTemplate;
    })
    .catch(err => {
      console.log(err);
    });
};

refs.searchForm.addEventListener('submit', onSearchFormSubmit);
