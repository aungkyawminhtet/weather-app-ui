import { icons } from "../constant/Icons";
import { forecastDataLists } from "../constant/data";

const ForecastList = () => {
  return (
    <div className="p-4 bg-gray-100/7 border border-gray-500 rounded-xl fade-in">
      <div className="flex items-center justify-between">
        <span className="text-white text-ani">Hourly Forecast</span>
        <div className="flex space-x-2 items-center border border-gray-400 bg-gray-100/8 rounded-md px-2 py-1">
          <span className="text-white">Tuesday</span>
          <img src={icons.dropdown} alt="dropdown icon" className="w-3 h-3" />
        </div>
      </div>
      {/* forecast data */}
      <div className="flex flex-col flex-wrap space-y-3 mt-6">
        {forecastDataLists.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-2 border border-gray-400 bg-gray-100/8 rounded-md"
          >
            <div className="flex items-center space-x-2">
              <img src={item.icon} alt="forecast icon" className="w-8 h-8" />
              <span className="text-white">{item.hour}</span>
            </div>
            <span className="text-white">{item.temp}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastList;
