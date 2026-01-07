
import DailyForecastList from "./components/DailyForecastList";
import ForecastList from "./components/ForecastList";
import Header from "./components/Header";
import InputBox from "./components/InputBox";
import Navbar from "./components/Navbar";
import TempList from "./components/TempList";
import WeatherCard from "./components/WeatherCard";

const App = () => {
  return (
    <div className="flex min-h-screen bg-blue-950">
      <div className="flex mx-auto w-[85%]">
        {/* Navbar Component */}
        <div className="w-full mt-6">
          <Navbar />
          <Header>How's the sky looking today?</Header>
          <div className="flex justify-center mt-20 md:mt-10">
            <InputBox />
          </div>
          <div className="flex flex-wrap gap-10 justify-center mt-8">
            <div className="w-full flex flex-col md:w-[66%]">
              <WeatherCard />
              <div className="w-full mt-8">
                <TempList />
                <DailyForecastList />
              </div>
            </div>
            <div className="w-full md:w-[30%]">
              <ForecastList />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
