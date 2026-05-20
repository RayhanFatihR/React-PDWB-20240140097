function App() {
  const menu = [
    {
      id: 1,
      name: 'Espresso',
      price: 'Rp 20.000',
      image:
        'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1000',
    },
    {
      id: 2,
      name: 'Cappuccino',
      price: 'Rp 28.000',
      image:
        'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1000',
    },
    {
      id: 3,
      name: 'Latte',
      price: 'Rp 30.000',
      image:
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000',
    },
  ]

  return (
    <div className="bg-white text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 shadow-md sticky top-0 bg-white z-50">
        <h1 className="text-2xl font-bold text-amber-700">
          Kopi Nusantara
        </h1>

        <ul className="hidden md:flex gap-8 font-medium">
          <li className="hover:text-amber-700 cursor-pointer">Home</li>
          <li className="hover:text-amber-700 cursor-pointer">About</li>
          <li className="hover:text-amber-700 cursor-pointer">Menu</li>
          <li className="hover:text-amber-700 cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-8 gap-10 bg-amber-50">
        <div className="flex-1">
          <h2 className="text-5xl font-bold leading-tight mb-6">
            Nikmati Kopi Terbaik
            <span className="text-amber-700"> Nusantara</span>
          </h2>

          <p className="text-lg text-gray-600 mb-6">
            Kami menyajikan kopi premium dengan cita rasa khas Indonesia.
            Dibuat dari biji kopi pilihan berkualitas tinggi.
          </p>

          <button className="bg-amber-700 hover:bg-amber-800 text-white px-6 py-3 rounded-xl shadow-lg transition">
            Order Sekarang
          </button>
        </div>

        <div className="flex-1">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200"
            alt="coffee"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-8 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img
            src="https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=1200"
            alt="about"
            className="rounded-3xl shadow-lg"
          />

          <div>
            <h3 className="text-4xl font-bold mb-6 text-amber-700">
              Tentang Kami
            </h3>

            <p className="text-gray-600 leading-relaxed mb-4">
              Kopi Nusantara hadir untuk menghadirkan pengalaman menikmati kopi terbaik.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Kami menggunakan biji kopi lokal berkualitas tinggi dari berbagai daerah di Indonesia.
            </p>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-20 bg-gray-100 px-8">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12 text-amber-700">
            Menu Favorit
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {menu.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-64 w-full object-cover"
                />

                <div className="p-6">
                  <h4 className="text-2xl font-semibold mb-2">{item.name}</h4>
                  <p className="text-amber-700 font-bold text-lg mb-4">
                    {item.price}
                  </p>

                  <button className="w-full bg-amber-700 hover:bg-amber-800 text-white py-3 rounded-xl transition">
                    Pesan
                  </button>
                  </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-5">
        <p>© 2026 Kopi Nusantara. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default App