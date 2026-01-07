import { icons } from "./Icons";

interface forecastData{
    id: number,
    hour: string,
    temp: string,
    icon: string
}
interface tempList{
    id: number,
    name: string,
    temp: string
}

interface hourlyData{
    id: number,
    day: string,
    temp: string,
    temp2: string,
    icon: string
}

export const forecastDataLists: forecastData[] = [
    {id: 1, hour: "3 PM", temp: "20°C", icon: icons.cloud},
    {id: 2, hour: "4 PM", temp: "20°C", icon: icons.cloudSun},
    {id: 3, hour: "5 PM", temp: "20°C", icon: icons.sun},
    {id: 4, hour: "6 PM", temp: "19°C", icon: icons.cloud},
    {id: 5, hour: "7 PM", temp: "19°C", icon: icons.snow},
    {id: 6, hour: "8 PM", temp: "19°C", icon: icons.fog},
    {id: 7, hour: "9 PM", temp: "18°C", icon: icons.snow},
    {id: 8, hour: "10 PM", temp: "18°C", icon: icons.cloud},
]

export const tempLists: tempList[] = [
    {
        id: 1, name: "Feels like", temp: "18°"
    },
    {
        id: 2, name: "Humidity", temp: "46%"
    },
    {
        id: 3, name: "Wind", temp: "14 km/h"
    },
    {
        id: 4, name: "Precipitation", temp: "0 mm"
    }
]

export const dailyForecastLists: hourlyData[] = [
    {id: 1, day: "Tue", temp: "20°", icon: icons.rain , temp2: "14°"},
    {id: 2, day: "Wed", temp: "21°", icon: icons.dizzleRain, temp2: "15°"},
    {id: 3, day: "Thu", temp: "24°", icon: icons.sun, temp2: "14°"},
    {id: 4, day: "Fri", temp: "25°", icon: icons.cloudSun, temp2: "13°"},
    {id: 5, day: "Sat", temp: "21°", icon: icons.strom, temp2: "15°"},
    {id: 6, day: "Sun", temp: "25°", icon: icons.snow, temp2: "16°"},
    {id: 7, day: "Mon", temp: "24°", icon: icons.fog, temp2: "15°"},
]