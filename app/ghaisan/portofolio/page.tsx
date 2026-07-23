import Image from "next/image";
import Link from "next/link";

export default function PortofolioPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-950 via-emerald-900 to-black text-white">

      <div className="max-w-7xl mx-auto px-8 py-16">

        {/* Tombol Kembali */}
        <Link
          href="/ghaisan"
          className="text-green-400 hover:text-green-300 transition"
        >
          ← Kembali
        </Link>

        {/* Judul */}
        <div className="mt-10 text-center">

          <p className="uppercase tracking-[6px] text-green-400 text-sm">
            My Works
          </p>

          <h1 className="text-5xl font-bold mt-4">
            Ghaisan's Portfolio
          </h1>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-8">
            Berikut beberapa project yang pernah saya kerjakan
            selama belajar di bidang Web Development dan UI/UX Design.
          </p>

        </div>

        {/* Project */}
        <div className="grid grid-cols-3 gap-8 mt-20">

          {/* Project 1 */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:scale-105 hover:border-green-400 transition duration-300">

            <Image
              src="/project1.png"
              alt="Project 1"
              width={500}
              height={300}
              className="w-full h-56 object-cover"
            />

            <div className="p-6">

              <h2 className="text-2xl font-bold">
                Project 1
              </h2>

              <p className="text-gray-400 mt-3">
                Deskripsi singkat mengenai project pertama.
              </p>

              <button className="mt-6 bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl transition">
                Lihat Detail →
              </button>

            </div>

          </div>

          {/* Project 2 */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:scale-105 hover:border-green-400 transition duration-300">

            <Image
              src="/project2.png"
              alt="Project 2"
              width={500}
              height={300}
              className="w-full h-56 object-cover"
            />

            <div className="p-6">

              <h2 className="text-2xl font-bold">
                Project 2
              </h2>

              <p className="text-gray-400 mt-3">
                Deskripsi singkat mengenai project kedua.
              </p>

              <button className="mt-6 bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl transition">
                Lihat Detail →
              </button>

            </div>

          </div>

          {/* Project 3 */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:scale-105 hover:border-green-400 transition duration-300">

            <Image
              src="/project3.png"
              alt="Project 3"
              width={500}
              height={300}
              className="w-full h-56 object-cover"
            />

            <div className="p-6">

              <h2 className="text-2xl font-bold">
                Project 3
              </h2>

              <p className="text-gray-400 mt-3">
                Deskripsi singkat mengenai project ketiga.
              </p>

              <button className="mt-6 bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl transition">
                Lihat Detail →
              </button>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}