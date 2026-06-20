import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function SignUpAd() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section 
      ref={ref}
      className={`relative w-full pt-16 lg:pt-24 bg-cover bg-center bg-no-repeat overflow-hidden flex flex-col reveal ${isVisible ? 'visible' : ''}`} 
      style={{ backgroundImage: "url('/Sign%20Up%20Ad.png')" }}
    >
      <div className="relative z-10 w-full flex flex-col md:flex-row items-end justify-between">
        
         <div className="w-full md:w-[50%] flex justify-start items-end">
          <img
            src="/Group%2013.png"
            alt="Platform Interface Mockup"
            loading="lazy"
            className="w-[90%] md:w-full max-w-[750px] h-auto object-contain object-left-bottom block"
          />
        </div>

        <div className="w-full md:w-[50%] flex justify-start">
          <div className="w-full max-w-[600px] pb-16 lg:pb-24 px-6 md:pl-12 lg:pl-16 text-center md:text-left flex flex-col items-center md:items-start justify-center mt-12 md:mt-0">
            <h3 className="text-[#1E3A8A] font-bold text-xl mb-4">
              Are you ready?
            </h3>
            <h2 className="text-[#1A202C] text-4xl lg:text-[50px] font-extrabold leading-[1.1] mb-6">
              Help is only a few clicks away!
            </h2>
            <p className="text-[#4A5568] text-xl leading-relaxed mb-10 max-w-[400px]">
              Click Below to get set up super quickly and find help now!
            </p>
            <button className="inline-flex items-center gap-4 bg-[#DFF1FA] text-[#1E3A8A] font-semibold text-lg px-6 py-3 rounded-full hover:bg-[#c8e8f8] hover:scale-105 transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-[#4DB5E6] flex items-center justify-center text-white shadow-md">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </div>
              Get Started
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
