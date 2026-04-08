import Image from "next/image";

export default function Contact() {
  return (
    <section className="relative bg-blue-600 text-white py-16 text-center overflow-hidden">
      <Image
        src="/img/service_3.png"
        alt="contato"
        width={1000}
        height={1000}
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-4">Entre em contato</h2>

        <p className="mb-8 text-gray-100">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        </p>

        <form action="" className="bg-white p-6 rounded-lg shadow-md text-gray-800 space-y-4">
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Nome"
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            name="email"
            id="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="tel"
            name="telephone"
            id="telephone"
            placeholder="Telefone"
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            name="message"
            id="message"
            placeholder="Mensagem"
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >Enviar</button>
        </form>
      </div>
    </section>
  )
}
