export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 relative">
      <div className="relative max-w-6xl mx-auto text-center z-10">
        <p>
          &copy; {new Date().getFullYear()} - Todos os direitos reservados
        </p>
      </div>
    </footer>
  )
}
