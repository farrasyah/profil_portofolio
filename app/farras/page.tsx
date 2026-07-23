import Image from "next/image";
import Link from "next/link";

export default function FarrasPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-950 via-emerald-900 to-black flex items-center justify-center px-6">

      <div className="w-full max-w-md">

        {/* Card */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[32px] shadow-2xl p-10">

          {/* Foto */}
          <div className="flex justify-center">
            <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-green-400 shadow-[0_0_40px_rgba(34,197,94,0.5)]">
              <Image
                src="/Faras.JPG"
                alt="Farras"
                width={176}
                height={176}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Nama */}
          <div className="text-center mt-6">
            <h1 className="text-4xl font-bold text-white">
              Andi Muh.
            </h1>

            <h2 className="text-4xl font-bold text-green-400">
              Fath Farras Syah
            </h2>

            <p className="text-gray-300 mt-3">
              Web Developer • UI/UX Designer
            </p>
          </div>

          {/* Tombol */}
          <div className="mt-10 space-y-4">

            <Link
              href="/farras/profil"
              className="flex items-center justify-between bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-2xl transition duration-300"
            >
              <span className="font-semibold">Profil</span>
              <span>→</span>
            </Link>

            <Link
              href="/farras/portofolio"
              className="flex items-center justify-between bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-4 rounded-2xl transition duration-300"
            >
              <span className="font-semibold">Portofolio</span>
              <span>→</span>
            </Link>

          </div>

          {/* Back */}
          <Link
            href="/"
            className="block text-center mt-8 text-green-300 hover:text-white transition"
          >
Kembali ke Home
          </Link>

        </div>

      </div>

    </main>
  );
}