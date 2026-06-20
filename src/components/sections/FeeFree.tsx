import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function FeeFree() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section 
      ref={ref}
      className={`py-24 px-6 md:px-12 w-full max-w-[1067px] mx-auto flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-24 reveal reveal-delay-100 ${isVisible ? 'visible' : ''}`}
    >
  
      <div className="flex-1 flex justify-center lg:justify-start">
        <div className="relative">
          <img
            src="/Group%20136%20copy.png"
            alt="Fee-Free Membership Tier Details"
            loading="lazy"
            className="w-full max-w-[600px] h-auto object-contain"
          />
        </div>
      </div>

      <div className="flex-1 max-w-xl">
        <div className="inline-block bg-[#DFF1FA] text-[#1E3A8A] font-bold text-sm px-5 py-2 rounded-full mb-8">
          Actually Fee Free
        </div>
        <h2 className="text-[#1A202C] text-4xl lg:text-[44px] font-extrabold leading-tight mb-6">
          Fee-Free Forever
        </h2>
        <p className="text-[#4A5568] text-lg leading-relaxed">
          We don’t charge you fees and we don’t put up paywalls. We’re the bridge that connects job opportunities with the best candidates, with no middleman involved.
        </p>
      </div>
    </section>
  );
}
