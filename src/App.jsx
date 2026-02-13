import './App.css'

function App() {
  return (
    <div className="sitio">
      
      <div className="mini-anuncio">
        <span>antisocialclub</span>
        <button onClick={() => window.open('https://www.antisocialsocialclub.com', '_blank')}>
          ¡Vamos!
        </button>
      </div>

      <header className="cabecera">
        <h1>Tienda Sanrio</h1>
        <p>Colección Exclusiva 2026</p>
      </header>

      <main className="cuerpo-pagina">
        <div className="estante">
          <div className="caja-producto">
            <div className="etiqueta">Oficial</div>
            <img src="https://lacamaleona.com/cdn/shop/collections/LOGO-SANRIO_1200x1200.jpg?v=1644525802" alt="Sanrio" />
            <h3>Sanrio Oficial</h3>
            <p>Visita la pagina Oficial de Sanrio</p>
            <button onClick={() => window.open('https://www.sanrio.com', '_blank')}>Quiero ver</button>
          </div>

          <div className="caja-producto">
            <div className="etiqueta">Tienda.C</div>
            <img src="https://t3.ftcdn.net/jpg/12/62/70/64/240_F_1262706420_aTyLSszeHih8MK9R400X97pAgDeEFSzn.jpg" alt="Tienda" />
            <h3>Idol Beauty</h3>
            <p>Visita una tienda online certificada!!!</p>
            <button onClick={() => window.open('https://www.idolbeauty.com.mx/collections/sanrio', '_blank')}>IR!</button>
          </div>

          <div className="caja-producto">
            <div className="etiqueta">Contactanos</div>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3L_MEZxaT8vQNffpMJzcVTg0aD0gxM1f41A&s" alt="Info" />
            <h3>Información</h3>
            <p>Tienes algun tipo de duda con nuestros productos?</p>
            <button onClick={() => window.open('https://wa.me/1234567890', '_blank')}>Comunicarse</button>
          </div>
        </div>

        <aside className="barra-derecha">
          <div className="bloque-info">
            <h4>Anuncios</h4>
            <p>¡Nuevos peluches de Kuromi llegando el lunes!</p>
          </div>
          <div className="bloque-info">
            <h4>Populares</h4>
            <ul>
              <li>🌸 Hello Kitty Clásica</li>
              <li>😈 Kuromi Punk</li>
              <li>☁️ Cinnamoroll Soft</li>
            </ul>
          </div>
          <div className="bloque-info">
            <h4>Horarios</h4>
            <p>Lunes a Viernes: 9am - 6pm</p>
          </div>
        </aside>
      </main>
    </div>
  )
}

export default App