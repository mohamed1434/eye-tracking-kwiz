import LetsTalkButton from "./components/LetsTalkButton";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Footer Section */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="flex flex-col md:flex-row">
          {/* Left Section - Copyright */}
          <div className="flex-1 flex flex-col justify-between p-4 sm:p-6 md:p-8 lg:p-12">
            <div className="flex-1 flex flex-col justify-center mb-6 md:mb-0">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-black leading-tight mb-2 sm:mb-3 md:mb-4">
                WE ARE
              </h1>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-black leading-tight mb-2 sm:mb-3 md:mb-4">
                WAITING FOR
              </h1>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-black leading-tight">
                YOU
              </h1>
            </div>
            <div className="text-black text-xs sm:text-sm mt-4 md:mt-0">
              © Al Muheet 2025. All Rights Reserved.
            </div>
          </div>

          {/* Vertical Divider */}
          <div className="hidden md:block w-px bg-gray-300"></div>
          <div className="md:hidden w-full h-px bg-gray-300"></div>

          {/* Right Section - Footer/Contact */}
          <div className="flex-1 flex flex-col p-4 sm:p-6 md:p-8 lg:p-12">
            {/* Top Section - Contact Info */}
            <div className="mb-6 md:mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-black uppercase mb-4 sm:mb-6">
                CONTACT US
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6 relative">
                <a
                  href="mailto:info@almuheetpools.com"
                  className="text-black hover:underline text-sm sm:text-base mb-4 sm:mb-0 break-all"
                >
                  info@almuheetpools.com
                </a>
                <div className="flex gap-3 sm:gap-4 sm:absolute sm:-top-8 sm:right-0">
                  {/* Instagram */}
                  <a
                    href="#"
                    className="text-black hover:opacity-70 text-sm sm:text-base"
                  >
                    Instagram
                  </a>
                  {/* TikTok */}
                  <a
                    href="#"
                    className="text-black hover:opacity-70 text-sm sm:text-base"
                  >
                    TikTok
                  </a>
                  {/* X (Twitter) */}
                  <a
                    href="#"
                    className="text-black hover:opacity-70 text-sm sm:text-base"
                  >
                    X
                  </a>
                  {/* WhatsApp */}
                  <a
                    href="#"
                    className="text-black hover:opacity-70 text-sm sm:text-base"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Horizontal Divider */}
            <div className="w-full h-px bg-gray-300 mb-6 md:mb-8"></div>

            {/* Middle Section - Location, Phone, and Button */}
            <div className="mb-6 md:mb-8 relative">
              <div className="space-y-4 pr-0 sm:pr-20 md:pr-40 lg:pr-72">
                {/* Location */}
                <div className="flex items-start gap-3">
                  <span className="text-black text-sm sm:text-base font-medium shrink-0">
                    Location
                  </span>
                  <span className="text-black text-sm sm:text-base">
                    Kuwait City, Almustathmer 2 tower floor 12
                  </span>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3">
                  <span className="text-black text-sm sm:text-base font-medium shrink-0">
                    Phone
                  </span>
                  <span className="text-black text-sm sm:text-base">
                    +965 222 029 88
                  </span>
                </div>
              </div>

              {/* Let's Talk Button - Responsive positioning and size */}
              <div className="flex justify-center sm:justify-end mt-6 sm:mt-0 sm:absolute sm:-top-8 sm:right-0">
                <LetsTalkButton size={120} />
              </div>
            </div>

            {/* Horizontal Divider */}
            <div className="w-full h-px bg-gray-300 mb-6 md:mb-8"></div>

            {/* Bottom Section - Links and Developer Credit */}
            <div className="mt-auto">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 mb-4 sm:mb-6">
                <a
                  href="#"
                  className="text-black underline hover:no-underline text-sm sm:text-base"
                >
                  Privacy Policy.
                </a>
                <a
                  href="#"
                  className="text-black underline hover:no-underline text-sm sm:text-base"
                >
                  Terms & Conditions
                </a>
                <a
                  href="#"
                  className="text-black underline hover:no-underline text-sm sm:text-base"
                >
                  To Customers
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <span className="text-gray-500">Developed by</span>
                <span className="text-[#87CEEB] font-bold text-base sm:text-lg">
                  WEBSIGHT
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
