// src/app/sportscars/page.tsx

type Car = {
  name: string;
  power: string;
  speed: string;
  price: string;
  image: string;
};

const cars: Car[] = [
  {
    name: "Ford Mustang GT",
    power: "450 hp",
    speed: "250 km/h",
    price: "$42,000",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Ferrari 488 GTB",
    power: "661 hp",
    speed: "330 km/h",
    price: "$280,000",
    image:
      "ferrari.jpeg",
  },
  {
    name: "Lamborghini Aventador",
    power: "730 hp",
    speed: "350 km/h",
    price: "$393,000",
    image:
      "La.jpeg",
  },
  {
    name: "Porsche 911 Turbo S",
    power: "640 hp",
    speed: "330 km/h",
    price: "$204,000",
    image:
      "prrsche.webp",
  },
  {
    name: "McLaren 720S",
    power: "710 hp",
    speed: "341 km/h",
    price: "$299,000",
    image:
      "Mc.webp",
  },
  {
    name: "Bugatti Chiron",
    power: "1500 hp",
    speed: "420 km/h",
    price: "$3,000,000",
    image:
      "Bugatti.webp",
  },
];

export default function SportsCarsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-6">
      {/* Heading */}
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
        🚗 Sports Cars Collection
      </h1>

      {/* Cars Grid */}
      <section className="max-w-7xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {cars.map((car, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2"
          >
            {/* Image auto lag rahi hai name ke hisaab se */}
            <img
              src={car.image}
              alt={car.name}
              className="w-full h-56 object-cover"
            />

            {/* Details below */}
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800">{car.name}</h2>
              <div className="mt-3 space-y-1 text-gray-600">
                <p>
                  <span className="font-semibold">Power:</span> {car.power}
                </p>
                <p>
                  <span className="font-semibold">Top Speed:</span> {car.speed}
                </p>
                <p>
                  <span className="font-semibold">Price:</span> {car.price}
                </p>
              </div>
              <button className="mt-6 w-full py-3 rounded-lg bg-gradient-to-r from-red-600 to-orange-500 text-white font-semibold shadow hover:opacity-90 transition">
                View Details
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="text-center mt-16 text-gray-600">
        © {new Date().getFullYear()} Sports Cars Showcase. All rights reserved.
      </footer>
    </main>
  );
}
