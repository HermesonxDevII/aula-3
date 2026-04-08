export default function Header() {
  return (
    <header className="w-full py-4 bg-white shadow-sm fixed top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6">
        <h1 className="text-2xl font-bold text-blue-600">
          Logo
        </h1>

        <nav className="space-x-6 hidden md:block">
          <a href="#sobre" className="hover:text-blue-600">Sobre</a>
          <a href="#servicos" className="hover:text-blue-600">Serviços</a>
          <a href="#contato" className="hover:text-blue-600">Contato</a>
        </nav>

        <a
          href=""
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
        >
          Entrar em contato
        </a>
      </div>
    </header>
  )
}
