import Image from "next/image";
import Link from "next/link";

export default function ProfilPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-950 via-emerald-900 to-black text-white">

      <div className="max-w-7xl mx-auto px-8 py-16">

        {/* Tombol Kembali */}
        <Link
          href="/ghaisan"
          className="text-green-400 hover:text-green-300 transition"
        >
        Kembali
        </Link>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mt-10">

          {/* FOTO */}
          <div className="flex justify-center">

            <div className="relative w-[420px] h-[520px] rounded-[40px] overflow-hidden border border-white/20 shadow-[0_0_40px_rgba(34,197,94,0.35)]">

              <Image
                src="/Ghaisan.jpeg"
                alt="Ghaisan"
                fill
                priority
                className="object-cover"
              />

            </div>

          </div>

          {/* BIODATA */}
          <div>

            <p className="uppercase tracking-[6px] text-green-400 text-sm">
              About Me
            </p>

            <h1 className="text-6xl font-extrabold mt-3">
              Andi Alfatih 
            </h1>

            <h1 className="text-6xl font-extrabold text-green-400">
              Ghaisan
            </h1>

            <p className="mt-8 text-gray-300 leading-8 text-lg">
              Saya adalah siswa SMK Telkom Makassar jurusan
              Rekayasa Perangkat Lunak yang memiliki minat pada
              Web Development, UI/UX Design, serta pengembangan
              teknologi digital. Saya senang belajar hal-hal baru
              dan terus mengembangkan kemampuan di bidang teknologi.
            </p>

            {/* Biodata */}
            <div className="grid grid-cols-2 gap-5 mt-10">

              <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10">
                <p className="text-gray-400 text-sm">Sekolah</p>
                <h3 className="font-semibold mt-2">
                  SMK Telkom Makassar
                </h3>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10">
                <p className="text-gray-400 text-sm">Kelas</p>
                <h3 className="font-semibold mt-2">
                  XII APPS 2
                </h3>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10">
                <p className="text-gray-400 text-sm">Jurusan</p>
                <h3 className="font-semibold mt-2">
                  Rekayasa Perangkat Lunak
                </h3>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10">
                <p className="text-gray-400 text-sm">Tempat Tanggal Lahir</p>
                <h3 className="font-semibold mt-2">
                  Makassar, 26 Januari 2009
                </h3>
              </div>

            </div>

            {/* Tombol */}
            <div className="flex gap-5 mt-10">


            </div>

          </div>

        </div>

      </div>

    </main>
  );
}