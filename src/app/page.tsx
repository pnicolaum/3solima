export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* HEADER */}
    <header className="relative md:fixed top-0 left-0 w-full bg-white shadow-sm z-50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-4 gap-4 md:gap-0">
          {/* Logo */}
          <img src="/logo.webp" alt="Logo" className="h-18 w-auto" />

          {/* Contacto */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 text-slate-800">
            {/* Teléfono */}
            <a
              href="tel:+34625517602"
              className="flex items-center gap-2 hover:text-black transition"
            >
              <img src="/phoneBlue.svg" alt="Teléfono" className="w-5 h-5" />
              <span>625 517 602</span>
            </a>

            {/* Correo */}
            <a
              href="mailto:marcos@3solima.com"
              className="flex items-center gap-2 bg-[#122747] text-white px-4 py-2 rounded-md hover:bg-[#0f1f3a] transition"
            >
              <img src="/mail.svg" alt="Correo" className="w-5 h-5" />
              <span>Contáctanos</span>
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative h-[80vh] flex items-center justify-center text-center  md:mt-24">
        <img
          src="/forest.webp"
          alt="Forest"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-white space-y-4">
          <h1 className="text-3xl md:text-5xl font-semibold leading-tight">
            Facilitamos soluciones de descarbonización y eficiencia energética
          </h1>
          <p className="text-lg md:text-xl">
            ¿Quieres reducir tus emisiones y no sabes cómo?
          </p>
          <p className="text-lg md:text-xl">
            ¿Sabías que puedes monetizar proyectos que reduzcan tu consumo de energía?
          </p>
          <p className="text-lg md:text-xl">
            Desde <strong>3 Solima</strong> ofrecemos soluciones personalizadas para cada situación.
          </p>
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL */}
      <section className="max-w-4xl mx-auto px-6 py-16 space-y-10">
        <div>
          <h2 className="text-2xl font-semibold text-slate-800">
            Garantías de origen - GdO
          </h2>
          <p className="text-slate-700 mt-2 text-justify">
            Las GdO certifican que la energía consumida es renovable, reduciendo tus emisiones
            de CO₂ y contribuyendo a una industria más sostenible.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-slate-800">
            Certificados ahorro energético - CAEs
          </h2>
          <p className="text-slate-700 mt-2 text-justify">
            Los CAE permiten cuantificar y certificar los ahorros energéticos derivados de
            actuaciones concretas. Una vez certificados, pueden ser comercializados a empresas
            obligadas para cumplir sus objetivos de eficiencia energética, incentivando una
            industria con menor impacto ambiental.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white px-8 py-10 ">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-around items-center md:items-start gap-10 text-center md:text-left">
          
          {/* 1️⃣ Dirección */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Dirección</h3>
            <p>
              Carrer Galileo Galilei, 2<br />
              Edifici U, Local 10<br />
              07120 Palma, Islas Baleares
            </p>
          </div>

          {/* 2️⃣ Contacto con iconos */}
          <div className="space-y-3">
            <a
              href="https://maps.google.com?q=Carrer+Galileo+Galilei,+2,+07120+Palma,+Islas+Baleares"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center md:justify-start gap-2 hover:underline"
            >
              <img src="/map.svg" alt="Mapa" className="w-5 h-5" />
              <span>¡Llévame hasta allí!</span>
            </a>

            <a
              href="tel:+34625517602"
              className="flex items-center justify-center md:justify-start gap-2 hover:underline"
            >
              <img src="/phone.svg" alt="Teléfono" className="w-5 h-5" />
              <span>625 517 602</span>
            </a>

            <a
              href="mailto:marcos@3solima.com"
              className="flex items-center justify-center md:justify-start gap-2 hover:underline"
            >
              <img src="/mail.svg" alt="Correo" className="w-5 h-5" />
              <span>marcos@3solima.com</span>
            </a>
          </div>

          {/* 3️⃣ Horario */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Horario</h3>
            <p>Lunes a Viernes: 9 – 18h</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
