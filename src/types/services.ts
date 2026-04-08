interface Service {
  id: number,
  title: string,
  description: string,
  image: string
}

const services: Service[] = [
  {
    id: 1,
    title: 'Desenvolvimento de Sites',
    description: "Desenvovlimento de sites personalizados para atender às suas necessidades.",
    image: '/img/service_1.png'
  },
  {
    id: 2,
    title: 'Desenvolvimento de Aplicativos',
    description: "Desenvovlimento de aplicativos personalizados para atender às suas necessidades.",
    image: '/img/service_2.png'
  },
  {
    id: 3,
    title: 'Desenvolvimento de Sistemas',
    description: "Desenvovlimento de sistemas personalizados para atender às suas necessidades.",
    image: '/img/service_3.png'
  }
]

export default services
