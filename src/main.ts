import './style.css'

const toggle = document.querySelector<HTMLButtonElement>('.header__toggle')!
const nav = document.querySelector<HTMLElement>('#nav')!

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('nav--open')
  toggle.setAttribute('aria-expanded', String(open))
})

nav.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) {
    nav.classList.remove('nav--open')
    toggle.setAttribute('aria-expanded', 'false')
  }
})

const modelos = [
  { file: '59', alt: 'Remera negra Morrison Hotel' },
  { file: '262', alt: 'Remera blanca Supra MK-4' },
  { file: '113', alt: 'Remera negra con smiley neón y guitarrista' },
  { file: '215', alt: 'Remera blanca Los Pollos Hermanos' },
  { file: '131', alt: 'Remera negra con retrato' },
  { file: '266', alt: 'Remera blanca Maradona 10' },
  { file: '283', alt: 'Remera negra Supra en naranja' },
  { file: '223', alt: 'Remera blanca Heiwa Motorcycle' },
  { file: '209', alt: 'Remera negra Julian Casablancas' },
  { file: '291', alt: 'Remera blanca Negroni' },
  { file: '216', alt: 'Remera negra The Matrix' },
  { file: '253', alt: 'Remera blanca Vintage escarabajo' },
  { file: '275', alt: 'Remera negra Radiohead' },
  { file: '202', alt: 'Remeras The Strokes negra y blanca' },
  { file: '189', alt: 'Remera negra Taxi Driver' },
  { file: '281', alt: 'Remera negra Gorillaz' },
]

document.querySelector('#modelos-grid')!.innerHTML = modelos
  .map(
    ({ file, alt }) =>
      `<img src="/remeras/${file}.webp" alt="${alt}" width="1080" height="1440" loading="lazy" decoding="async" />`,
  )
  .join('')

document.querySelector('#year')!.textContent = String(new Date().getFullYear())
