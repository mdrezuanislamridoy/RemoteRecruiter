export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 md:px-12 py-6 w-full max-w-[1400px] mx-auto box-border">
      <div className="flex items-center">
        <img src="/Logo.png" alt="RemoteRecruit Logo" className="h-10 w-auto object-contain" />
      </div>
      <div className="flex items-center gap-6">
        <a href="#signin" className="text-text-white font-medium text-[15px] hover:opacity-80 transition-opacity">Sign In</a>
        <a href="#signup" className="bg-button-blue text-text-white font-semibold text-[15px] px-6 py-2.5 rounded-full hover:bg-[#55a2c8] hover:-translate-y-px transition-all shadow-md">Sign Up</a>
      </div>
    </nav>
  );
}
