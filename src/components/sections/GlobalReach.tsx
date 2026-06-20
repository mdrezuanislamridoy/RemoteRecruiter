import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function GlobalReach() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section 
      ref={ref} 
      className={`py-24 px-6 md:px-12 w-full max-w-[1067px] mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24 reveal ${isVisible ? 'visible' : ''}`}
    >
      <div className="flex-1 max-w-xl">
        <div className="inline-block bg-[#DFF1FA] text-[#1E3A8A] font-bold text-sm px-5 py-2 rounded-full mb-8">
          Global Reach
        </div>
        <h2 className="text-[#1A202C] text-4xl lg:text-[44px] font-extrabold leading-tight mb-6">
          The First Fully Global Job Board, Anywhere, Ever
        </h2>
        <p className="text-[#4A5568] text-lg leading-relaxed">
          RemoteRecruit connects candidates with opportunities around the world.
          With today’s remote-first workforce, you need to be able to find the
          best jobs and the best people for them, wherever they may be.
        </p>
      </div>

      <div className="flex-1 flex justify-center lg:justify-end">
        <div className="relative">
          <img
            src="/Group%20136.png"
            alt="Global Job Board Interface"
            loading="lazy"
            className="w-full max-w-[600px] h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}
