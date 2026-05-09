import { useEffect, useState } from "react";

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const heroImages = [
    "/Villa01/foto1.jpg",
    "/Villa02/foto1.jpg",
    "/Villa03/foto1.jpg",
    "/Villa04/foto1.jpg",
  ];

  const [currentHero, setCurrentHero] = useState(0);

  const villaData = [
    {
      nama: "Villa 01",
      folder: "Villa01",
      total: 16,
    },
    {
      nama: "Villa 02",
      folder: "Villa02",
      total: 9,
    },
    {
      nama: "Villa 03",
      folder: "Villa03",
      total: 7,
    },
    {
      nama: "Villa 04",
      folder: "Villa04",
      total: 11,
    },
  ];
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#f7f7f7] text-gray-800 overflow-hidden">
      {/* HERO */}
      <section
        className="relative h-screen bg-cover bg-center transition-all duration-1000"
        style={{
          backgroundImage: `url('${heroImages[currentHero]}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/55"></div>
        <div className="flex justify-center gap-3 mt-10">
          {heroImages.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full ${
                currentHero === index ? "bg-white" : "bg-white/40"
              }`}
            ></div>
          ))}
        </div>
        {/* NAVBAR */}
        <div className="fixed top-0 left-0 w-full z-50 px-6 md:px-14 py-5 flex items-center justify-between text-white backdrop-blur-md bg-black/20 border-b border-white/10">
          <h1 className="text-xl md:text-2xl font-semibold tracking-wide">
            Villa Junior Family
          </h1>

          <a
            href="https://wa.me/6288289351859"
            className="bg-white text-black px-5 py-2 rounded-full text-sm hover:bg-gray-200 transition"
          >
            Booking
          </a>
        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <p className="uppercase tracking-[6px] text-gray-300 text-sm mb-5">
              Villa & Family Staycation
            </p>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 text-white drop-shadow-[0_5px_25px_rgba(0,0,0,0.9)]">
              Villa Junior Family
            </h1>

            <p className="max-w-2xl mx-auto text-gray-200 text-base md:text-lg leading-8 mb-10">
              Nikmati pengalaman menginap yang nyaman dengan suasana alam
              pegunungan yang sejuk, fasilitas lengkap, dan pemandangan yang
              menenangkan.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://wa.me/6288289351859"
                className="bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-200 transition duration-300"
              >
                Booking Sekarang
              </a>

              <a
                href="#villa"
                className="border border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition duration-300"
              >
                Lihat Villa
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <p className="text-sm uppercase tracking-[5px] text-gray-400 mb-5">
          Tentang Kami
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
          Tempat Terbaik Untuk
          <br />
          Quality Time Bersama Keluarga
        </h2>

        <p className="max-w-4xl mx-auto text-gray-600 leading-9 text-lg">
          Villa Junior Family hadir sebagai pilihan staycation terbaik di
          kawasan Puncak Bogor dengan suasana yang nyaman, tenang, dan asri.
          Dilengkapi berbagai fasilitas seperti kolam renang, area billiard,
          halaman luas, serta area parkir yang nyaman untuk keluarga, gathering,
          maupun acara komunitas.
        </p>
      </section>

      {/* VILLA */}
      <section id="villa" className="max-w-7xl mx-auto px-6 pb-24">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[5px] text-gray-400 mb-4">
            Pilihan Villa
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">Gallery Villa</h2>
        </div>

        <div className="space-y-14">
          {villaData.map((villa, index) => (
            <div
              key={index}
              className="bg-white rounded-[35px] overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >
              <div className="grid lg:grid-cols-2 gap-0">
                {/* FOTO BESAR */}
                <div className="relative group overflow-hidden">
                  <img
                    src={`/${villa.folder}/foto1.jpg`}
                    onClick={() =>
                      setSelectedImage(`/${villa.folder}/foto1.jpg`)
                    }
                    className="w-full h-[280px] md:h-[420px] object-cover cursor-pointer group-hover:scale-105 transition duration-500"
                  />

                  <div className="absolute inset-0 bg-black/20"></div>
                </div>

                {/* CONTENT */}
                <div className="p-7 md:p-10 flex flex-col justify-center">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-3xl font-bold">{villa.nama}</h3>

                    <a
                      href="https://wa.me/6288289351859"
                      className="bg-black text-white px-5 py-2 rounded-full text-sm hover:bg-gray-800 transition"
                    >
                      Booking
                    </a>
                  </div>

                  <p className="text-gray-600 leading-8 mb-8">
                    Villa nyaman dengan suasana modern dan pemandangan alam yang
                    sejuk. Cocok untuk staycation keluarga maupun acara bersama
                    teman dan komunitas.
                  </p>

                  {/* GALERI */}
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {[...Array(villa.total)].map((_, i) => (
                      <img
                        key={i}
                        src={`/${villa.folder}/foto${i + 1}.jpg`}
                        onClick={() =>
                          setSelectedImage(`/${villa.folder}/foto${i + 1}.jpg`)
                        }
                        className="min-w-[110px] h-24 object-cover rounded-2xl cursor-pointer hover:scale-105 hover:brightness-75 transition duration-300"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FASILITAS */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[5px] text-gray-400 mb-4">
              Fasilitas
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Fasilitas Premium
            </h2>
          </div>

          {/* GRID */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative group overflow-hidden rounded-[30px]">
              <img
                src="/Fasilitas/KolamRenang/kolam1.jpg"
                onClick={() =>
                  setSelectedImage("/Fasilitas/KolamRenang/kolam1.jpg")
                }
                className="h-[320px] w-full object-cover cursor-pointer group-hover:scale-105 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/30"></div>

              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Kolam Renang</h3>
                <p className="text-sm text-gray-200">
                  Area santai dengan suasana pegunungan yang sejuk.
                </p>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-[30px]">
              <img
                src="/Fasilitas/Billiard/billiard1.jpg"
                onClick={() =>
                  setSelectedImage("/Fasilitas/Billiard/billiard1.jpg")
                }
                className="h-[320px] w-full object-cover cursor-pointer group-hover:scale-105 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/30"></div>

              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Area Billiard</h3>
                <p className="text-sm text-gray-200">
                  Fasilitas hiburan nyaman untuk keluarga dan teman.
                </p>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-[30px]">
              <img
                src="/Fasilitas/Halaman/halaman1.jpg"
                onClick={() =>
                  setSelectedImage("/Fasilitas/Halaman/halaman1.jpg")
                }
                className="h-[320px] w-full object-cover cursor-pointer group-hover:scale-105 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/30"></div>

              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Halaman Luas</h3>
                <p className="text-sm text-gray-200">
                  Cocok untuk gathering dan aktivitas outdoor.
                </p>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-[30px]">
              <img
                src="/Fasilitas/Parkiran/parkiran1.jpg"
                onClick={() =>
                  setSelectedImage("/Fasilitas/Parkiran/parkiran1.jpg")
                }
                className="h-[320px] w-full object-cover cursor-pointer group-hover:scale-105 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/30"></div>

              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Area Parkiran</h3>
                <p className="text-sm text-gray-200">
                  Area parkir luas dan nyaman untuk kendaraan tamu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-black text-white text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Siap Untuk Family Gethering?
        </h2>

        <p className="max-w-2xl mx-auto text-gray-300 leading-8 mb-10">
          Hubungi kami sekarang dan nikmati pengalaman menginap yang nyaman
          bersama keluarga dan orang terdekat.
        </p>

        <a
          href="https://wa.me/6288289351859"
          className="bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-200 transition duration-300"
        >
          Booking Via WhatsApp
        </a>
      </section>

      {/* BOOKING FORM */}
      <section className="py-24 px-6 bg-[#111111] text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="uppercase tracking-[5px] text-gray-400 text-sm mb-4">
              Reservasi
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Booking Villa Sekarang
            </h2>

            <p className="text-gray-300 max-w-2xl mx-auto leading-8">
              Isi form berikut untuk melakukan reservasi Villa Junior Family.
              Tim kami akan segera menghubungi Anda melalui WhatsApp.
            </p>
          </div>

          <form
            className="bg-white text-black rounded-[35px] p-8 md:p-12 shadow-2xl grid md:grid-cols-2 gap-6"
            onSubmit={(e) => {
              e.preventDefault();

              const nama = e.target.nama.value;
              const whatsapp = e.target.whatsapp.value;
              const villa = e.target.villa.value;
              const checkin = e.target.checkin.value;
              const checkout = e.target.checkout.value;
              const pesan = e.target.pesan.value;

              const text = `Halo Villa Junior Family

Saya ingin booking villa.

Nama : ${nama}
WhatsApp : ${whatsapp}
Villa : ${villa}
Check In : ${checkin}
Check Out : ${checkout}

Pesan :
${pesan}`;

              window.open(
                `https://wa.me/6288289351859?text=${encodeURIComponent(text)}`,
              );
            }}
          >
            {/* NAMA */}
            <div>
              <label className="block mb-3 font-medium">Nama Lengkap</label>

              <input
                type="text"
                name="nama"
                required
                placeholder="Masukkan nama"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black"
              />
            </div>

            {/* WA */}
            <div>
              <label className="block mb-3 font-medium">Nomor WhatsApp</label>

              <input
                type="text"
                name="whatsapp"
                required
                placeholder="08xxxxxxxxxx"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black"
              />
            </div>

            {/* PILIH VILLA */}
            <div>
              <label className="block mb-3 font-medium">Pilih Villa</label>

              <select
                name="villa"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black"
              >
                <option>Villa 01</option>
                <option>Villa 02</option>
                <option>Villa 03</option>
                <option>Villa 04</option>
              </select>
            </div>

            {/* CHECKIN */}
            <div>
              <label className="block mb-3 font-medium">Check In</label>

              <input
                type="date"
                name="checkin"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black"
              />
            </div>

            {/* CHECKOUT */}
            <div>
              <label className="block mb-3 font-medium">Check Out</label>

              <input
                type="date"
                name="checkout"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black"
              />
            </div>

            {/* JUMLAH TAMU */}
            <div>
              <label className="block mb-3 font-medium">Jumlah Tamu</label>

              <input
                type="number"
                placeholder="Contoh: 10"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black"
              />
            </div>

            {/* PESAN */}
            <div className="md:col-span-2">
              <label className="block mb-3 font-medium">Pesan Tambahan</label>

              <textarea
                name="pesan"
                rows="5"
                placeholder="Tulis kebutuhan Anda..."
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black"
              ></textarea>
            </div>

            {/* BUTTON */}
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-black text-white py-5 rounded-2xl text-lg font-semibold hover:bg-gray-800 transition duration-300"
              >
                Booking via WhatsApp
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* RATING GOOGLE */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="uppercase tracking-[5px] text-gray-400 text-sm mb-4">
            Google Reviews
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Rating & Ulasan Tamu
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto leading-8 mb-16">
            Villa Junior Family telah dipercaya banyak tamu untuk staycation
            keluarga, gathering, dan acara komunitas.
          </p>

          {/* CARD */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* CARD 1 */}
            <div className="bg-[#f7f7f7] rounded-[30px] p-8 shadow-md hover:shadow-xl transition duration-300">
              <div className="text-yellow-400 text-3xl mb-4">★★★★★</div>

              <p className="text-gray-600 leading-8 mb-6">
                Tempatnya nyaman banget, cocok untuk keluarga. View pegunungan
                bagus dan fasilitas lengkap.
              </p>

              <h3 className="font-bold text-lg">Andi Saputra</h3>
            </div>

            {/* CARD 2 */}
            <div className="bg-[#f7f7f7] rounded-[30px] p-8 shadow-md hover:shadow-xl transition duration-300">
              <div className="text-yellow-400 text-3xl mb-4">★★★★★</div>

              <p className="text-gray-600 leading-8 mb-6">
                Villa bersih, kolam renang bagus, area parkir luas, recommended
                untuk gathering.
              </p>

              <h3 className="font-bold text-lg">Rina Maharani</h3>
            </div>

            {/* CARD 3 */}
            <div className="bg-[#f7f7f7] rounded-[30px] p-8 shadow-md hover:shadow-xl transition duration-300">
              <div className="text-yellow-400 text-3xl mb-4">★★★★★</div>

              <p className="text-gray-600 leading-8 mb-6">
                Suasana sejuk dan tenang. Sangat cocok untuk healing dan quality
                time.
              </p>

              <h3 className="font-bold text-lg">Dimas Pratama</h3>
            </div>
          </div>

          {/* GOOGLE BOX */}
          <div className="mt-16 bg-black text-white rounded-[35px] p-10">
            <h3 className="text-3xl font-bold mb-4">4.5 ★ Google Rating</h3>

            <p className="text-gray-300 mb-8">
              Berdasarkan ulasan pengunjung Villa Junior Family
            </p>

            <a
              href="https://maps.google.com"
              target="_blank"
              className="bg-white text-black px-8 py-4 rounded-full hover:bg-gray-200 transition duration-300"
            >
              Lihat di Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="py-20 px-6 bg-[#111111] text-white">
        <div className="max-w-5xl mx-auto text-center">
          <p className="uppercase tracking-[5px] text-gray-400 text-sm mb-4">
            Social Media
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Follow Villa Junior Family
          </h2>

          <p className="text-gray-300 leading-8 max-w-2xl mx-auto mb-12">
            Lihat update terbaru, suasana villa, fasilitas, dan berbagai momen
            menarik lainnya di Instagram & TikTok kami.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {/* INSTAGRAM */}
            <a
              href="https://instagram.com/juniorfamily01"
              target="_blank"
              className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 px-8 py-4 rounded-full text-white font-semibold hover:scale-105 transition duration-300 shadow-xl"
            >
              Instagram
            </a>

            {/* TIKTOK */}
            <a
              href="https://tiktok.com/@villajuniorfamily"
              target="_blank"
              className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-xl"
            >
              TikTok
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#111111] text-center text-gray-400 py-10 px-6">
        <h2 className="text-white text-2xl font-bold mb-3">
          Villa Junior Family
        </h2>

        <p className="mb-2">
          Jl. Padat Karya No 55 Kp. Batukasur, Batu Layang, Cisarua, Bogor
        </p>

        <p>WhatsApp : 6288289351859</p>
      </footer>

      {/* MODAL IMAGE */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-5"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            className="max-w-full max-h-full rounded-3xl"
          />
        </div>
      )}
      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/6288289351859"
        target="_blank"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-full shadow-2xl hover:scale-110 transition duration-300"
      >
        WhatsApp
      </a>

      {/* SCROLL TOP */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-24 right-6 z-50 bg-black text-white w-14 h-14 rounded-full shadow-2xl hover:scale-110 transition duration-300"
      >
        ↑
      </button>
    </div>
  );
}
