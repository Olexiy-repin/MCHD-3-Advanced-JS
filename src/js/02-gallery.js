import { createGalleryCardTemplate } from './render-functions';
import { fetchPhotosByQuery } from './unsplash-api';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const refs = {
  searchForm: document.querySelector('.js-search-form'),
  gallery: document.querySelector('.js-gallery'),
  preloader: document.querySelector('.js-loader'),
};

const onSearchFormSubmit = event => {
  event.preventDefault();

  const { target: searchFormEl } = event;

  const query = searchFormEl.elements.user_query.value.trim();

  if (query === '') {
    iziToast.error({
      message: 'Поле для введення має бути заповненим!',
      position: 'topRight',
    });

    return;
  }

  refs.gallery.innerHTML = '';
  refs.preloader.classList.add('is-active');

  fetchPhotosByQuery(query)
    .then(data => {
      const galleryCardsTemplate = data.results.map(img => createGalleryCardTemplate(img)).join('');

      refs.gallery.innerHTML = galleryCardsTemplate;
    })
    .catch(err => {
      console.log(err);
    })
    .finally(() => {
      refs.preloader.classList.remove('is-active');
    });
};

refs.searchForm.addEventListener('submit', onSearchFormSubmit);
