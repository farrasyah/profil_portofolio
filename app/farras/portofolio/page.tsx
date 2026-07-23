import Image from "next/image";
import Link from "next/link";

export default function PortofolioPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-950 via-emerald-900 to-black text-white">

      <div className="max-w-7xl mx-auto px-8 py-16">

        {/* Tombol Kembali */}
        <Link
          href="/farras"
          className="text-green-400 hover:text-green-300 transition"
        >
        Kembali
        </Link>

        {/* Judul */}
        <div className="mt-10 text-center">

          <p className="uppercase tracking-[6px] text-green-400 text-sm">
            My Works
          </p>

          <h1 className="text-6xl font-extrabold mt-4">
            My Portfolio
          </h1>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-8">
            Berikut beberapa project yang pernah saya kerjakan
            selama belajar sebagai Web Developer dan UI/UX Designer.
          </p>

        </div>

        {/* PROJECT */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {/* Project 1 */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:scale-105 transition duration-300">

            <Image
              src="/rpi.jpg"
              alt="Relawan Pendidikan Indonesia"
              width={500}
              height={300}
              className="w-full h-56 object-cover"
            />

            <div className="p-6">

              <h2 className="text-2xl font-bold">
                Relawan Pendidikan Indonesia
              </h2>

              <p className="text-gray-400 mt-3">
                Platform volunteer berbasis website.
              </p>

              <button className="mt-6 bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl">
                Lihat Detail
              </button>

            </div>

          </div>

          {/* Project 2 */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:scale-105 transition duration-300">

            <Image
              src="/historia.png"
              alt="Historia"
              width={300}
              height={300}
              className="w-full h-56"
            />

            <div className="p-6">

              <h2 className="text-2xl font-bold">
                Historia
              </h2>

              <p className="text-gray-400 mt-3">
                Aplikasi wisata budaya yang berisi tempat-tempat bersejarah 
              </p>

              <button className="mt-6 bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl">
                Lihat Detail
              </button>

            </div>

          </div>

          {/* Project 3 */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:scale-105 transition duration-300">

            <Image
              src="/stelkphoria.png"
              alt="stelkphoria"
              width={500}
              height={300}
              className="w-full h-56 object-cover"
            />

            <div className="p-6">

              <h2 className="text-2xl font-bold">
                Stelkphoria Editor
              </h2>

              <p className="text-gray-400 mt-3">
                Desain acara sekolah bernama Stelkphoria berbasis Figma
              </p>

              <button className="mt-6 bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl">
                Lihat Detail
              </button>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}