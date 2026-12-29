import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center bg-[#ece0d8] py-28">
      <div className="wrap max-w-2xl text-center">
        <span className="inline-flex rounded-full bg-[#c8101a] px-4 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white">
          Error 404
        </span>
        <h1 className="ravel-h mt-5 text-5xl sm:text-7xl">Cuerda suelta.</h1>
        <p className="mt-5 text-base leading-relaxed text-[#100d0c]/80">
          La página que buscas no existe o todavía no se ha publicado. Puedes afinar tu ukelele,
          buscar cualquier acorde o explorar nuestras guías y comparativas activas.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn">
            Volver a la portada
          </Link>
          <Link
            href="/recomendador/"
            className="inline-flex min-h-[56px] items-center rounded-full border-2 border-[#100d0c] px-7 text-base font-black text-[#100d0c] hover:bg-[#100d0c] hover:text-[#ece0d8]"
          >
            Recomendador de ukeleles
          </Link>
        </div>
      </div>
    </section>
  );
}
