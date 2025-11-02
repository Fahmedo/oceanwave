export default function ConcludedWorks() {
  const projects = [
    {
      img: 'GL',
      description:
        'Fabrication and plate replacement to fix corrosion on the vessel GRANDE LAGOS.',
      location: 'Lagos, Nigeria.',
    },
    {
      img: 'GA',
      description:
        'Fixing of broken pulley system of the ramp on the vessel GRANDE ARGENTINA.',
      location: 'bidjan, Cote d voire',
    },
    {
      img: 'GD',
      description: `⁠Repair and Fabrication of Crane's hydraulic pipe on the vessel GRANDE DAKAR.`,
      location: 'ema, Ghana.',
    },
    {
      img: 'GT',
      description: `Repair and Fabrication of Crane's hydraulic pipe on the vessel GRANDE TEMA`,
      location: 'Lagos, Nigeria.',
    },
    {
      img: 'GT',
      description:
        'Fabrication and plate replacement of damaged portion in Deck 1 of the vessel GRANDE TEMA,',
      location: 'Lagos, Nigeria',
    },
  ];
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-col text-center w-full mb-20">
          <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900">
            Projects Handles
          </h1>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base">
            Here are some of our concluded services, we give the best to our
            customers as their satisfaction is our priority.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div className="flex flex-wrap -m-2 " key={i}>
              <div className="p-2  w-full">
                <div className="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                  <div className="w-16 h-16 bg-gray-100 object-cover object-center shrink-0 rounded-full mr-4 py-2 px-4 text-4xl">
                    {p.img}
                  </div>
                  <div className="grow">
                    <h2 className="text-gray-900 title-font font-medium">
                      {p.description}
                    </h2>
                    <p className="text-gray-500">{p.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
