import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-950 via-emerald-900 to-black flex items-center justify-center px-6">

      <div className="w-[1100px]">

        {/* Judul */}
        <div className="text-center mb-12">

          <p className="uppercase tracking-[6px] text-green-400 text-sm mb-3">
            Welcome
          </p>

          <h1 className="text-5xl font-bold text-white">
            Portfolio Website
          </h1>

          <p className="text-gray-400 mt-4">
            Pilih profil yang ingin kamu kunjungi.
          </p>

        </div>

        {/* Card */}
        <div className="flex justify-center gap-16">

          {/* Farras */}
          <Link href="/farras" className="group">

            <div className="w-[360px] bg-white/10 backdrop-blur-xl rounded-3xl border border-white/10 p-8 hover:border-green-400 hover:scale-105 transition duration-300">

              <div className="flex justify-center">

                <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-green-400">

                  <Image
                    src="/Faras.JPG"
                    alt="Farras"
                    width={160}
                    height={160}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />

                </div>

              </div>

              <h2 className="text-3xl font-bold text-center text-white mt-6">
                Farras
              </h2>

              <p className="text-center text-gray-400 mt-2">
                Web Developer
              </p>

              <div className="mt-8 flex justify-center">

                <div className="bg-green-500 group-hover:bg-green-600 px-8 py-3 rounded-full text-white font-semibold">
                  Kunjungi
                </div>

              </div>

            </div>

          </Link>

          {/* Ghaisan */}
          <Link href="/ghaisan" className="group">

            <div className="w-[360px] bg-white/10 backdrop-blur-xl rounded-3xl border border-white/10 p-8 hover:border-green-400 hover:scale-105 transition duration-300">

              <div className="flex justify-center">

                <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-green-400">

                  <Image
                    src="/Ghaisan.jpeg"
                    alt="Ghaisan"
                    width={160}
                    height={160}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />

                </div>

              </div>

              <h2 className="text-3xl font-bold text-center text-white mt-6">
                Ghaisan
              </h2>

              <p className="text-center text-gray-400 mt-2">
                Mobile Developer
              </p>

              <div className="mt-8 flex justify-center">

                <div className="bg-green-500 group-hover:bg-green-600 px-8 py-3 rounded-full text-white font-semibold">
                  Kunjungi
                </div>

              </div>

            </div>

          </Link>

        </div>

      </div>

    </main>
  );
}