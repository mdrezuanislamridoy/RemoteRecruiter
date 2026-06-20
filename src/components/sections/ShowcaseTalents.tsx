import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ShowcaseTalents() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section 
      ref={ref}
      className={`py-24 px-6 md:px-12 w-full max-w-[1067px] mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24 reveal reveal-delay-200 ${isVisible ? 'visible' : ''}`}
    >

      <div className="flex-1 max-w-xl">
        <div className="inline-block bg-[#DFF1FA] text-[#1E3A8A] font-bold text-sm px-5 py-2 rounded-full mb-8">
          Custom Profile
        </div>
        <h2 className="text-[#1A202C] text-4xl lg:text-[44px] font-extrabold leading-tight mb-6">
          Showcase Your Talents
        </h2>
        <p className="text-[#4A5568] text-lg leading-relaxed">
          Personalize your profile with everything that makes you unique. Add an introductory video and other media for a personal touch that stands out to employers and candidates.
        </p>
      </div>

      <div className="flex-1 flex justify-center lg:justify-end">
        <div className="relative">
          <img
            src="/Group%20136%20copy%202.png"
            alt="Custom Profile Interface"
            loading="lazy"
            className="w-full max-w-[600px] h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}
