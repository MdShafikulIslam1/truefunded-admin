import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import android from '../../../../../public/assets/android.png';
import apple from '../../../../../public/assets/apple.png';
import windows from '../../../../../public/assets/windows.png';

export const metadata: Metadata = {
  title: 'True Funded - Download',
};
const page = () => {
  const platforms = [
    {
      image: windows,
      title: "MT4 Windows",
      href:"https://download.mql5.com/cdn/web/metaquotes.software.corp/mt4/mt4setup.exe?utm_source=www.metatrader4.com&utm_campaign=download",
      description:
        "Desktop Terminal installer allows you to install the entire trading platform for windows system.",
    },
    {
      image: windows,
      title: "MT5 Windows",
      href:"https://download.mql5.com/cdn/web/metaquotes.ltd/mt5/mt5setup.exe?utm_source=www.metatrader5.com&utm_campaign=download",      
      description:
        "Desktop Terminal installer allows you to install the entire trading platform for windows system.",
    },
    {
      image: apple,
      title: "Mobile iOS",
       href:"https://download.mql5.com/cdn/mobile/mt5/ios?utm_source=www.metatrader5.com&utm_campaign=install.metaquotes",
      description:
        "Mobile iOS provides trading platform for apple users. Download and start trading on your iPhone.",
    },
    {
      image: android,
      title: "Mobile Android",
      href:"https://download.mql5.com/cdn/mobile/mt5/android?utm_source=www.metatrader5.com&utm_campaign=install.metaquotes",
      description:
        "Mobile Android provides trading platform for android users. Download and start trading on your Android.",
    },
    // {
    //   image: cTradiar,
    //   title: "C Trader",
    //   description:
    //     "C Trader Terminal makes it convenient for traders who want to connect by internet, login to your account, and start trading.",
    // },
  ];

  return (
    <div className="p-4 sm:p-8 ">
      <div className="mb-6">
        <h2 className="text-2xl sm:text-2xl font-bold text-white  text-center md:text-left">
          Trading Platform
        </h2>
        <p className="text-sm">Download Trading Platform</p>
      </div>
      <div className="max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {platforms.map((platform, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row ${
                index === 2 || index === 3 ? "md:flex-row-reverse" : ""
              } bg-[#141726] text-white rounded-lg overflow-hidden border border-[#1b2b3a] hover:border-blue-500 transition duration-200`}
            >
              {/* Image Section */}
              <div className="bg-[#94A2B1] flex items-center justify-center w-full md:w-1/3 h-full py-4">
                <Image
                  src={platform.image}
                  alt={platform.title}
                  width={120}
                  layout="intrinsic"
                  className="object-cover h-full "
                />
              </div>
              {/* Text Section */}
              <div className="p-4 sm:p-6 flex flex-col justify-between w-full md:w-2/3">
                <h3 className="text-lg sm:text-2xl font-semibold">
                  {platform.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 my-4 sm:my-7">
                  {platform.description}
                </p>
                <Link target='_blank' href={platform.href} className="px-4 w-1/2  py-1.5 sm:py-2 mt-4 bg-gradient-to-r from-[#FCB040] to-[#FF9011]  text-white rounded-full hover:bg-blue-600 transition">
                  Download
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default page;
