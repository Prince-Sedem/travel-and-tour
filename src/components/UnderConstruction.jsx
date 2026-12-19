
function UnderConstruction() {
  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-slate-950 px-6 py-16 text-white">

      <div className="w-full max-w-3xl mx-auto text-center">

        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-xs font-semibold tracking-widest text-blue-400 mb-8">
          <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse"></span>
          WEBSITE UNDER CONSTRUCTION
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight">
           <span className="text-blue-500">Website</span>
          <br />
          Is Under Construction.
        </h1>

       

        <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto my-12"></div>

        <div>
          <h2 className="text-2xl font-semibold mb-3">
            Need to get in touch?
          </h2>

          <p className="text-slate-400 mb-8">
            We're still available to assist you. Reach out to us directly.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:princesedem@yahoo.com"
              className="px-8 py-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition duration-300"
            >
              Contact via Email ↗
            </a>

            <a
              href="https://wa.me/233247552111"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-lg border border-slate-600 hover:bg-slate-800 text-white font-semibold transition duration-300"
            >
              Contact via WhatsApp ↗
            </a>
          </div>
        </div>

        <p className="mt-20 text-sm text-slate-600">
          © {new Date().getFullYear()} All Rights Reserved.
        </p>

      </div>
    </section>
  );
}

export default UnderConstruction;
