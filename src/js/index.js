import '../scss/style.scss'
const brandsButton = document.querySelector('.brands .details__expand')

const brandsList = document.querySelector('.brands .grid-container')

const brandsText = document.querySelector('.brands .details__expand span')

const brandsArrow = document.querySelector('.brands .details__img')

brandsButton.addEventListener('click', function () {
  brandsList.classList.toggle('grid-container--expanded')

  if (brandsList.classList.contains('grid-container--expanded')) {
    brandsText.textContent = 'Скрыть'
    brandsArrow.style.transform = 'rotate(180deg)'
  } else {
    brandsText.textContent = 'Показать все'
    brandsArrow.style.transform = 'rotate(0deg)'
  }
})

const devicesButton = document.querySelector('.devices .details__expand')
const devicesList = document.querySelector('.devices .devices__list')
const devicesText = document.querySelector('.devices .details__expand span')
const devicesArrow = document.querySelector('.devices .details__img')

devicesButton.addEventListener('click', function () {
  devicesList.classList.toggle('devices__list--expanded')

  if (devicesList.classList.contains('devices__list--expanded')) {
    devicesText.textContent = 'Скрыть'
    devicesArrow.style.transform = 'rotate(180deg)'
  } else {
    devicesText.textContent = 'Показать все'
    devicesArrow.style.transform = 'rotate(0deg)'
  }
})
const articleButton = document.querySelector('.article .arrow')
const article = document.querySelector('.article')
const articleText = document.querySelector('.article .arrow span')
const articleArrow = document.querySelector('.article .arrow img')

articleButton.addEventListener('click', function () {
  article.classList.toggle('article--expanded')

  if (article.classList.contains('article--expanded')) {
    articleText.textContent = 'Скрыть'
    articleArrow.style.transform = 'rotate(180deg)'
  } else {
    articleText.textContent = 'Читать далее'
    articleArrow.style.transform = 'rotate(0deg)'
  }
})
const burgerButton = document.querySelector('.header__burger');
const closeButton = document.querySelector('.sidebar__burger');
const sidebar = document.querySelector('.sidebar');
const overlay = document.querySelector('.overlay');

burgerButton.addEventListener('click', function() {
    sidebar.classList.add('sidebar--open');
    overlay.classList.add('overlay--active');
});

closeButton.addEventListener('click', function() {
    sidebar.classList.remove('sidebar--open');
    overlay.classList.remove('overlay--active');
});

overlay.addEventListener('click', function() {
    sidebar.classList.remove('sidebar--open');
    overlay.classList.remove('overlay--active');
});
const feedbackButtons = document.querySelectorAll('.open-feedback');
const callButtons = document.querySelectorAll('.open-call');

const feedbackModal = document.querySelector('.modal--feedback');
const callModal = document.querySelector('.modal--call');

const modalCloseButtons = document.querySelectorAll('.modal__close');

// Открытие окна обратной связи

feedbackButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        sidebar.classList.remove('sidebar--open');
        callModal.classList.remove('modal--open');
        feedbackModal.classList.add('modal--open');
        overlay.classList.add('overlay--active');
    });
});

// Открытие окна заказа звонка

callButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        sidebar.classList.remove('sidebar--open');
        feedbackModal.classList.remove('modal--open');
        callModal.classList.add('modal--open');
        overlay.classList.add('overlay--active');
    });
});

// Закрытие модальных окон

modalCloseButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        feedbackModal.classList.remove('modal--open');
        callModal.classList.remove('modal--open');
        overlay.classList.remove('overlay--active');
    });
});

// Закрытие при клике на фон

overlay.addEventListener('click', function() {
    feedbackModal.classList.remove('modal--open');
    callModal.classList.remove('modal--open');
});