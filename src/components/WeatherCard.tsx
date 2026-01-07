import weathercardBg from "../assets/images/bg-today-large.svg";
import { icons } from "../constant/Icons";

const WeatherCard = () => {
  return (
    <div className="relative w-full fade-in">
      <img
        src={weathercardBg}
        alt="weather card bg"
        className="object-cover w-full h-60 rounded-xl"
      />
      <div className="absolute w-full px-6 top-10 md:top-15">
        <div className="flex flex-col md:flex-row w-full items-center justify-between space-y-5">
          <div className="flex flex-col space-y-2 text-center">
            <span className="text-white font-bold text-2xl md:text-3xl font-mono text-ani">
              Yangon, Myanmar
            </span>
            <span className="text-white text-xs md:text-base font-mono text-ani">Tuesday, jan 6, 2026</span>
          </div>
          <div className="flex items-center">
            <img src={icons.sun} alt="Sun Icon" className="w-20 h-20 md:w-30 md:h-30" />
            <span className="text-white font-bold font-sans text-5xl md:text-7xl">20°</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
