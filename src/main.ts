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

const CATEGORIAS = [
  'Música',
  'Cine y series',
  'Dibujos y anime',
  'Videojuegos',
  'Fútbol',
  'Autos y motos',
  'Bebidas',
  'Varias',
] as const

type Modelo = { file: string; alt: string; cat: (typeof CATEGORIAS)[number] }

const modelos: Modelo[] = [
  { file: '19', alt: 'Remera negra Alma de Diamante', cat: 'Música' },
  { file: '32', alt: 'Remera blanca Tame Impala', cat: 'Música' },
  { file: '33', alt: "Remera negra I'm Lucky to Have Met You", cat: 'Música' },
  { file: '46', alt: 'Remera negra Maradona en Boca', cat: 'Fútbol' },
  { file: '58', alt: 'Remera negra Same Old Song and Dance', cat: 'Música' },
  { file: '60', alt: 'Remera negra Morrison Hotel', cat: 'Música' },
  { file: '71', alt: 'Remera negra Children of the Grave', cat: 'Música' },
  { file: '85', alt: 'Remera negra PlayStation', cat: 'Videojuegos' },
  { file: '96', alt: 'Remera negra con foto en blanco y negro', cat: 'Varias' },
  { file: '97', alt: 'Remera blanca con retrato en azul', cat: 'Varias' },
  { file: '101', alt: 'Remera blanca Red Hot Chili Peppers', cat: 'Música' },
  { file: '108', alt: 'Remera negra Homero sin cerveza', cat: 'Dibujos y anime' },
  { file: '109', alt: 'Remera negra Bart ¿Qué te pasó viejo?', cat: 'Dibujos y anime' },
  { file: '110', alt: 'Remera blanca Homero Si no lo veo no es ilegal', cat: 'Dibujos y anime' },
  { file: '111', alt: 'Remera blanca Mr. Sparkle', cat: 'Dibujos y anime' },
  { file: '113', alt: 'Remera negra con smiley neón y guitarrista', cat: 'Música' },
  { file: '118', alt: 'Remera blanca Fernet con soda', cat: 'Bebidas' },
  { file: '119', alt: 'Remera blanca Fernet con soda en la espalda', cat: 'Bebidas' },
  { file: '124', alt: 'Remera negra PlayStation GTA', cat: 'Videojuegos' },
  { file: '126', alt: 'Remera negra Messi campeón del mundo', cat: 'Fútbol' },
  { file: '127', alt: 'Remera negra con pelota de fútbol', cat: 'Fútbol' },
  { file: '128', alt: 'Remera negra Maradona Argentina', cat: 'Fútbol' },
  { file: '129', alt: 'Remera negra Las Malvinas son argentinas', cat: 'Fútbol' },
  { file: '130', alt: 'Remera negra Mi único héroe en este lío', cat: 'Música' },
  { file: '131', alt: 'Remera negra con retrato', cat: 'Varias' },
  { file: '153', alt: 'Remera negra Cyberpunk', cat: 'Videojuegos' },
  { file: '160', alt: 'Remera negra Cyberpunk Psycho en la espalda', cat: 'Videojuegos' },
  { file: '163', alt: 'Remera blanca Majin Boo', cat: 'Dibujos y anime' },
  { file: '164', alt: 'Remera negra Attaque 77', cat: 'Música' },
  { file: '167', alt: 'Remera negra Cyberpunk Johnny Silverhand', cat: 'Videojuegos' },
  { file: '169', alt: 'Remera negra Cyberpunk Johnny Silverhand', cat: 'Videojuegos' },
  { file: '171', alt: 'Remera negra Cyberpunk Johnny Silverhand', cat: 'Videojuegos' },
  { file: '172', alt: 'Remera negra Cyberpunk Johnny Silverhand frente y espalda', cat: 'Videojuegos' },
  { file: '173', alt: 'Remera negra Cyberpunk Psycho frente y espalda', cat: 'Videojuegos' },
  { file: '175', alt: 'Remera negra GTA', cat: 'Videojuegos' },
  { file: '176', alt: 'Remera negra PlayStation Vice City', cat: 'Videojuegos' },
  { file: '177', alt: 'Remera negra Vice City', cat: 'Videojuegos' },
  { file: '178', alt: 'Remera negra Tame Impala', cat: 'Música' },
  { file: '179', alt: 'Remera negra Tame Impala en la espalda', cat: 'Música' },
  { file: '183', alt: 'Remera blanca Join the Club', cat: 'Cine y series' },
  { file: '184', alt: 'Remera negra Trainspotting', cat: 'Cine y series' },
  { file: '185', alt: 'Remera blanca con dos retratos', cat: 'Varias' },
  { file: '188', alt: 'Remera negra Taxi Driver De Niro', cat: 'Cine y series' },
  { file: '189', alt: 'Remera negra Taxi Driver', cat: 'Cine y series' },
  { file: '191', alt: 'Remera blanca Hi, How Are You', cat: 'Música' },
  { file: '192', alt: 'Remera blanca Kurt Cobain', cat: 'Música' },
  { file: '193', alt: 'Remera blanca Kurt Cobain estrella', cat: 'Música' },
  { file: '196', alt: 'Remera blanca con retrato y anteojos', cat: 'Varias' },
  { file: '197', alt: 'Remera blanca con retrato y gorra', cat: 'Varias' },
  { file: '198', alt: 'Remera negra guitarrista en azul', cat: 'Música' },
  { file: '199', alt: 'Remera negra Liam Gallagher', cat: 'Música' },
  { file: '200', alt: 'Remera negra Blur', cat: 'Música' },
  { file: '202', alt: 'Remeras The Strokes negra y blanca', cat: 'Música' },
  { file: '203', alt: 'Remera blanca Wish You Were Here', cat: 'Música' },
  { file: '204', alt: 'Remera negra Foo Fighters', cat: 'Música' },
  { file: '205', alt: 'Remeras La Nueva Violencia blanca y negra', cat: 'Música' },
  { file: '209', alt: 'Remera negra Julian Casablancas', cat: 'Música' },
  { file: '210', alt: 'Remera negra Misfits', cat: 'Música' },
  { file: '212', alt: 'Remera blanca I Am the One Who Knocks', cat: 'Cine y series' },
  { file: '213', alt: 'Remeras The Amazing Spider-Man negra y blanca', cat: 'Dibujos y anime' },
  { file: '214', alt: 'Remera negra Harry Potter', cat: 'Cine y series' },
  { file: '215', alt: 'Remera blanca Los Pollos Hermanos', cat: 'Cine y series' },
  { file: '216', alt: 'Remera negra The Matrix', cat: 'Cine y series' },
  { file: '217', alt: 'Remera negra alien', cat: 'Varias' },
  { file: '221', alt: 'Remera blanca Harley-Davidson', cat: 'Autos y motos' },
  { file: '222', alt: 'Remera blanca Honda Super Cub', cat: 'Autos y motos' },
  { file: '223', alt: 'Remera blanca Heiwa Motorcycle', cat: 'Autos y motos' },
  { file: '224', alt: 'Remera blanca moto El Cerrito', cat: 'Autos y motos' },
  { file: '225', alt: 'Remera blanca Classic Motorcycles Garage', cat: 'Autos y motos' },
  { file: '228', alt: 'Remera blanca con logo chico', cat: 'Varias' },
  { file: '231', alt: 'Remera blanca árbol', cat: 'Varias' },
  { file: '244', alt: 'Remera negra Bastarda Tattoo', cat: 'Varias' },
  { file: '245', alt: 'Remera negra Modern Clix', cat: 'Música' },
  { file: '246', alt: "Remera blanca I'm in a Band", cat: 'Música' },
  { file: '247', alt: 'Remera negra jugador de Boca', cat: 'Fútbol' },
  { file: '248', alt: 'Remera blanca Bronco 1966', cat: 'Autos y motos' },
  { file: '249', alt: 'Remera negra Travis Bickle', cat: 'Cine y series' },
  { file: '250', alt: 'Remera blanca Pulp Fiction', cat: 'Cine y series' },
  { file: '251', alt: 'Remera negra Arctic Monkeys', cat: 'Música' },
  { file: '252', alt: "Remera negra Jack Daniel's", cat: 'Bebidas' },
  { file: '253', alt: 'Remera blanca Vintage escarabajo', cat: 'Autos y motos' },
  { file: '254', alt: 'Remera blanca Old Garage', cat: 'Autos y motos' },
  { file: '255', alt: 'Remera blanca Elvis Presley', cat: 'Música' },
  { file: '257', alt: 'Remera blanca sagrado corazón', cat: 'Varias' },
  { file: '258', alt: 'Remera blanca Buda', cat: 'Varias' },
  { file: '259', alt: 'Remera blanca Algunas cosas necesitan silencio', cat: 'Varias' },
  { file: '260', alt: 'Remera blanca sol y luna', cat: 'Varias' },
  { file: '261', alt: 'Remera blanca La vida es un regalo', cat: 'Varias' },
  { file: '262', alt: 'Remera blanca Supra MK-4', cat: 'Autos y motos' },
  { file: '264', alt: 'Remera blanca Boca, mi buen amigo', cat: 'Fútbol' },
  { file: '265', alt: 'Remera blanca No puedo, juega Boca', cat: 'Fútbol' },
  { file: '266', alt: 'Remera blanca Maradona 10', cat: 'Fútbol' },
  { file: '267', alt: 'Remera blanca Las Malvinas son argentinas', cat: 'Varias' },
  { file: '268', alt: 'Remera negra cantante con bandera argentina', cat: 'Música' },
  { file: '270', alt: 'Remera blanca Dragon Ball Porsche', cat: 'Dibujos y anime' },
  { file: '271', alt: 'Remera blanca Dragon Ball Capsule', cat: 'Dibujos y anime' },
  { file: '272', alt: 'Remera blanca Dragon Ball Goku', cat: 'Dibujos y anime' },
  { file: '273', alt: 'Remera negra Initial D Toyota AE86', cat: 'Autos y motos' },
  { file: '274', alt: 'Remera negra Nirvana', cat: 'Música' },
  { file: '275', alt: 'Remera negra Radiohead', cat: 'Música' },
  { file: '278', alt: 'Remera blanca AE86', cat: 'Autos y motos' },
  { file: '279', alt: 'Remera blanca Subaru Boxer Power', cat: 'Autos y motos' },
  { file: '280', alt: 'Remera blanca Supra MK-4', cat: 'Autos y motos' },
  { file: '281', alt: 'Remera negra Gorillaz', cat: 'Música' },
  { file: '282', alt: 'Remera negra Supra', cat: 'Autos y motos' },
  { file: '283', alt: 'Remera negra Supra en naranja', cat: 'Autos y motos' },
  { file: '284', alt: 'Remera blanca Pantera Rosa', cat: 'Dibujos y anime' },
  { file: '287', alt: 'Remera blanca Technics', cat: 'Música' },
  { file: '289', alt: 'Remera blanca Technics SL-1200', cat: 'Música' },
  { file: '291', alt: 'Remera blanca Negroni', cat: 'Bebidas' },
  { file: '292', alt: 'Remera blanca Punt e Mes', cat: 'Bebidas' },
  { file: '293', alt: 'Remera blanca Negroni ilustrada', cat: 'Bebidas' },
  { file: '294', alt: 'Remera blanca Fernet con soda frente y espalda', cat: 'Bebidas' },
]

const grid = document.querySelector<HTMLElement>('#modelos-grid')!

// Número con código de país, sin + ni espacios (ej: 5493411234567)
const WHATSAPP = '5493416858824'

const imagen = (file: string) => `/remeras/${encodeURIComponent(file)}.webp`

const mensaje = ({ file, alt }: Modelo, talle: string, color: string) =>
  `¡Hola! Quiero pedir este modelo: ${alt}\nTalle: ${talle}\nColor: ${color}\nFoto: ${location.origin}${imagen(file)}`

const POR_TANDA = 14
const filtros = document.querySelector<HTMLElement>('#modelos-filtros')!
const colores = document.querySelector<HTMLElement>('#modelos-colores')!
const sinResultados = document.querySelector<HTMLElement>('#sin-resultados')!
const verMas = document.querySelector<HTMLButtonElement>('#ver-mas')!
let lista = modelos
let cargados = 0
let categoria = 'Todas'
let color = 'Todos'
const COLORES = { Todos: '', Negras: 'negra', Blancas: 'blanca' }

const cargarTanda = () => {
  grid.insertAdjacentHTML(
    'beforeend',
    lista
      .slice(cargados, cargados + POR_TANDA)
      .map(
        ({ file, alt }, i) =>
          `<button class="gallery__item" type="button" data-index="${cargados + i}">
            <figure>
              <img src="${imagen(file)}" alt="" width="1080" height="1440" loading="lazy" decoding="async" />
              <figcaption>
                <strong>${alt}</strong>
              </figcaption>
            </figure>
          </button>`,
      )
      .join(''),
  )
  cargados += POR_TANDA
  verMas.hidden = cargados >= lista.length
}

const filtrar = () => {
  const palabra = COLORES[color as keyof typeof COLORES]
  lista = modelos.filter(
    (m) => (categoria === 'Todas' || m.cat === categoria) && m.alt.toLowerCase().includes(palabra),
  )
  cargados = 0
  grid.innerHTML = ''
  cargarTanda()
  sinResultados.hidden = lista.length > 0
  filtros.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === categoria)))
  colores.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === color)))
}

const botones = (opciones: readonly string[]) =>
  opciones.map((o) => `<button class="filters__btn" type="button" aria-pressed="false">${o}</button>`).join('')

filtros.innerHTML = `<span class="filters__label">Categoría</span>${botones(['Todas', ...CATEGORIAS])}`
colores.innerHTML = `<span class="filters__label">Color</span>${botones(Object.keys(COLORES))}`

filtros.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('.filters__btn')
  if (btn) {
    categoria = btn.textContent!
    filtrar()
  }
})

colores.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('.filters__btn')
  if (btn) {
    color = btn.textContent!
    filtrar()
  }
})

verMas.addEventListener('click', cargarTanda)

filtrar()

const modal = document.querySelector<HTMLDialogElement>('#modal')!
const modalImg = modal.querySelector<HTMLImageElement>('.modal__img')!
const modalTitle = modal.querySelector<HTMLElement>('.modal__title')!
const pedidoBtn = modal.querySelector<HTMLAnchorElement>('.pedido__btn')!
const modalHint = modal.querySelector<HTMLElement>('.modal__hint')!
let actual = 0

const actualizarPedido = () => {
  const talle = modal.querySelector<HTMLInputElement>('input[name="talle"]:checked')?.value
  const color = modal.querySelector<HTMLInputElement>('input[name="color"]:checked')?.value
  const listo = Boolean(talle && color)
  if (talle && color) {
    pedidoBtn.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje(lista[actual], talle, color))}`
    pedidoBtn.removeAttribute('aria-disabled')
  } else {
    pedidoBtn.removeAttribute('href')
    pedidoBtn.setAttribute('aria-disabled', 'true')
  }
  modalHint.hidden = listo
}

const mostrar = (i: number) => {
  actual = (i + lista.length) % lista.length
  const { file, alt } = lista[actual]
  modalImg.src = imagen(file)
  modalImg.alt = alt
  modalTitle.textContent = alt
  actualizarPedido()
}

modal.querySelector('.modal__info')!.addEventListener('change', actualizarPedido)

grid.addEventListener('click', (e) => {
  const item = (e.target as HTMLElement).closest<HTMLButtonElement>('.gallery__item')
  if (!item) return
  mostrar(Number(item.dataset.index))
  modal.showModal()
})

modal.querySelector('.modal__nav--prev')!.addEventListener('click', () => mostrar(actual - 1))
modal.querySelector('.modal__nav--next')!.addEventListener('click', () => mostrar(actual + 1))
modal.querySelector('.modal__close')!.addEventListener('click', () => modal.close())

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close()
})

modal.addEventListener('keydown', (e) => {
  if ((e.target as HTMLElement).matches('input')) return
  if (e.key === 'ArrowLeft') mostrar(actual - 1)
  if (e.key === 'ArrowRight') mostrar(actual + 1)
})

document.querySelector('#year')!.textContent = String(new Date().getFullYear())
