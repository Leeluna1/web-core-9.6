import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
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

const burgerButton = document.querySelector('.header__burger')
const closeButton = document.querySelector('.sidebar__burger')
const sidebar = document.querySelector('.sidebar')

burgerButton.addEventListener('click', function () {
  sidebar.classList.add('sidebar--open')
})

closeButton.addEventListener('click', function () {
  sidebar.classList.remove('sidebar--open')
})

if (window.innerWidth < 1366) {
  new Swiper('.brands__swiper', {
    modules: [Pagination],
    loop: true,
    centeredSlides: false,
    slidesPerView: 'auto',
    spaceBetween: 16,
    slidesOffsetBefore: 16,
    slidesOffsetAfter: 16,
    pagination: {
      el: '.brands .swiper-pagination',
      clickable: true
    }
  })

  new Swiper('.devices__swiper', {
    modules: [Pagination],
    loop: true,
    centeredSlides: false,
    slidesPerView: 'auto',
    spaceBetween: 16,
    slidesOffsetBefore: 16,
    slidesOffsetAfter: 16,
    pagination: {
      el: '.devices .swiper-pagination',
      clickable: true
    }
  })

  new Swiper('.prices__swiper', {
    modules: [Pagination],
    loop: true,
    centeredSlides: false,
    slidesPerView: 'auto',
    spaceBetween: 16,
    slidesOffsetBefore: 16,
    slidesOffsetAfter: 16,
    pagination: {
      el: '.prices .swiper-pagination',
      clickable: true
    }
  })
}