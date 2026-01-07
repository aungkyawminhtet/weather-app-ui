import { dailyForecastLists } from "../constant/data";

const DailyForecastList = () => {
  return (
    <div className="flex mt-6 flex-col w-full fade-in">
      <span className="text-white font-mono text-xl text-ani">
        Daily Forecast
      </span>
      <div className="grid grid-cols-3 gap-4 md:grid-cols-7 md:gap-6 w-full mt-2">
        {/* daily forecast data */}
        {dailyForecastLists.map((item) => (
          <div className="flex flex-col w-full items-center justify-center border border-gray-400 bg-gray-100/8 rounded-xl px-3 py-2 h-30 space-y-2">
            <div>
              <span className="text-white font-semibold">{item.day}</span>
            </div>
            <div>
              <img src={item.icon} alt="day icon" className="w-10 h-10" />
            </div>
            <div className="flex w-full items-center justify-between">
              <span className="text-white text-sm">{item.temp}</span>
              <span className="text-white text-sm">{item.temp2}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyForecastList;
