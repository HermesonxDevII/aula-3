import Image from "next/image";

export default function About() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto px-6 pt-28 pb-16">
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-3xl font-bold text-gray-800">Sobre nós</h2>

        <p className="text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        </p>

        <p className="text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        </p>
      </div>

      <div className="md:w-1/2 mt-10 md:mt-0">
        <Image
          src="/img/about.png"
          alt="Sobre nós"
          className="w-full rounded-lg shadow-lg"
          width={500}
          height={500}
        />
      </div>
    </section>
  )
}
