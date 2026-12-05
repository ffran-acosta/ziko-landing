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

document.querySelector('#year')!.textContent = String(new Date().getFullYear())
