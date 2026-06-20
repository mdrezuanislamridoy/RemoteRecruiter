import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Pricing() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section 
      ref={ref}
      className={`relative w-full pt-24 pb-0 overflow-hidden flex flex-col items-center reveal ${isVisible ? 'visible' : ''}`}
    >
      <div className="absolute top-[60%] left-0 w-full h-[1000px] z-0 bg-[#235B9B]">
        <svg viewBox="0 0 1440 160" className="absolute bottom-[99%] left-0 w-full h-[160px] text-[#235B9B]" preserveAspectRatio="none" fill="currentColor">
          <path d="M0,80 C 360,160 720,160 1080,80 C 1260,40 1440,80 1440,80 L 1440,160 L 0,160 Z"></path>
        </svg>
      </div>

      <h2 className="text-[#0B132A] text-[40px] md:text-[44px] font-bold mb-16 text-center z-10">
        Help Is One Click Away
      </h2>

      <div className="flex flex-col md:flex-row gap-8 z-10 w-full max-w-[900px] px-6 mb-24">

        <div className="flex-1 bg-white rounded-3xl p-8 md:p-10 shadow-lg flex flex-col justify-between hover:shadow-2xl transition-shadow duration-300">
          <div>
            <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
              <div className="w-[120px] h-[120px] bg-[#EAF2FA] rounded-2xl flex flex-col items-center justify-center shrink-0">
                <span className="text-[#4DB5E6] text-2xl font-bold">Free</span>
                <span className="text-[#7A8B99] text-sm">Basic</span>
              </div>
              <ul className="flex flex-col gap-4 text-[#4F5665] text-sm font-medium">
                <li className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#4DB5E6] text-white flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </span>
                  1 Active Job
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#4DB5E6] text-white flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </span>
                  Basic List Placement
                </li>
                <li className="flex items-center gap-3 text-[#A0AAB5]">
                  <span className="w-5 h-5 rounded-full bg-[#E0E7ED] text-[#A0AAB5] flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  </span>
                  Unlimited Job Applicants
                </li>
                <li className="flex items-center gap-3 text-[#A0AAB5]">
                  <span className="w-5 h-5 rounded-full bg-[#E0E7ED] text-[#A0AAB5] flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  </span>
                  Invite Anyone to Apply to Your Jobs
                </li>
              </ul>
            </div>
          </div>
          <button className="w-full py-3 rounded-full border-2 border-[#235B9B] text-[#235B9B] font-bold text-lg hover:bg-[#235B9B] hover:text-white hover:scale-[1.02] transition-all duration-300">
            Get Started
          </button>
        </div>

        <div className="flex-1 bg-white rounded-3xl p-8 md:p-10 shadow-lg flex flex-col justify-between relative border-2 border-[#F0F5FA] hover:shadow-2xl transition-shadow duration-300">
      
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D1EEFA] text-[#0B132A] font-bold text-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#235B9B" stroke="#235B9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            Premium
          </div>

          <div>
            <div className="flex flex-col md:flex-row items-center gap-8 mb-8 mt-2">
              <div className="w-[120px] h-[120px] bg-[#F2F6FA] rounded-2xl flex flex-col items-center justify-center shrink-0">
                <span className="text-[#235B9B] text-2xl font-bold">$79.99</span>
                <span className="text-[#7A8B99] text-sm">Per Month</span>
              </div>
              <ul className="flex flex-col gap-4 text-[#4F5665] text-sm font-medium">
                <li className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#4DB5E6] text-white flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </span>
                  Unlimited Job Posts
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#4DB5E6] text-white flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </span>
                  Instant Job Post Approval
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#4DB5E6] text-white flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </span>
                  Premium List Placement
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#4DB5E6] text-white flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </span>
                  Unlimited Job Applicants
                </li>
              </ul>
            </div>
          </div>
          <button className="w-full py-3 rounded-full bg-[#235B9B] text-white font-bold text-lg hover:bg-[#1C406E] hover:scale-[1.02] transition-all duration-300 shadow-md">
            Get Started
          </button>
        </div>

      </div>
    </section>
  );
}
