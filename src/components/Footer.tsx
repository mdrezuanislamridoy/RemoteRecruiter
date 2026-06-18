export default function Footer() {
  return (
    <footer className="w-full bg-[#235B9B] text-white pt-12 pb-8 relative z-20">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center mb-16">
        
        {/* Logo */}
        <div className="mb-8 md:mb-0">
          <img src="/Logo.png" alt="RemoteRecruit Logo" className="h-10 w-auto brightness-0 invert" />
          {/* If Logo.png doesn't have text, I'll add text below or use text instead. In the image, it says "Remote Recruit" with a stylized R */}
          {/* I will use an img tag and hope Logo.png is the full logo. If it's just the mark, I'll combine it with text. */}
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <a href="#" className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 transition-colors">
            {/* Facebook */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 transition-colors">
            {/* Instagram */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 transition-colors">
            {/* X (formerly Twitter) */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="4" x2="20" y2="20"></line><line x1="20" y1="4" x2="4" y2="20"></line></svg>
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 transition-colors">
            {/* Twitter Bird */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 transition-colors">
            {/* LinkedIn */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 transition-colors">
            {/* Snapchat (simplified) */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c2 0 4 1 5 3 .5.8 1 2.2 1 3.5 0 1-.2 2-.5 2.5-.2.5-.5 1-1 1s-.8.5-1 1c-.2.5-.2 1 0 1.5.2.5.5 1 1 1 1 0 2.5.5 3.5 1 .5.2 1 .5 1 1 0 1-1 1.5-2 2-.5.2-1.5.5-2.5.5-.5 0-1 .5-1.5 1-.5.5-1 1.5-2 1.5s-1.5-1-2-1.5c-.5-.5-1-1-1.5-1-1 0-2-.2-2.5-.5-1-.5-2-1-2-2 0-.5.5-.8 1-1 1-.5 2.5-1 3.5-1 .5-.5.8-1 1-1.5.2-.5 0-1-.2-1.5-.2-.5-.5-1-1-1s-.8-.5-1-1c-.2-.5-.5-1.5-.5-2.5 0-1.2.5-2.8 1-3.5 1-2 3-3 5-3z"></path></svg>
          </a>
        </div>
      </div>
      
      {/* Footer Bottom Mark */}
      <div className="flex justify-center items-center w-full mt-8">
        <svg width="30" height="30" viewBox="0 0 40 40" fill="none">
          {/* Simple stylized RR mark approximation */}
          <path d="M10 20 L20 10 L30 20 L20 30 Z" fill="#4DB5E6" />
          <path d="M15 15 L25 25" stroke="white" strokeWidth="4" />
        </svg>
      </div>
    </footer>
  );
}
