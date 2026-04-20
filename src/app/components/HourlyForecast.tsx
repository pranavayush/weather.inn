import { TrendingUp } from 'lucide-react';

interface HourlyForecastProps {
  forecast: any;
  unit: 'metric' | 'imperial';
}

export function HourlyForecast({ forecast, unit }: HourlyForecastProps) {
  const hourlyData = forecast.list.slice(0, 8).map((item: any) => ({
    time: new Date(item.dt * 1000).toLocaleTimeString('en-US', { hour: '2-digit' }),
    temp: Math.round(item.main.temp),
    humidity: item.main.humidity,
    icon: item.weather[0].icon,
  }));

  const tempUnit = unit === 'metric' ? '°C' : '°F';
  const maxTemp = Math.max(...hourlyData.map(d => d.temp));
  const minTemp = Math.min(...hourlyData.map(d => d.temp));

  return (
    <div className="backdrop-blur-xl bg-card border border-border rounded-[24px] p-6 md:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-secondary/20 p-2 rounded-xl text-secondary">
          <TrendingUp className="w-6 h-6" />
        </div>
        <h3 className="text-2xl md:text-3xl font-bold tracking-tight">Hourly Forecast</h3>
      </div>

      <div className="flex overflow-x-auto pb-4 gap-3 md:gap-4 snap-x hide-scrollbar">
        {hourlyData.map((hour, index) => {
          const heightPercent = maxTemp === minTemp ? 50 : ((hour.temp - minTemp) / (maxTemp - minTemp)) * 60 + 40;

          return (
            <div
              key={`hour-${index}-${hour.time}`}
              className="flex-shrink-0 w-24 md:w-28 flex flex-col items-center gap-3 backdrop-blur-md bg-background/40 hover:bg-background/80 border border-border/50 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg snap-center group"
            >
              <span className="text-sm font-semibold text-muted-foreground group-hover:text-primary transition-colors">{hour.time}</span>

              <img
                src={`https://openweathermap.org/img/wn/${hour.icon}@2x.png`}
                alt="weather"
                className="w-14 h-14 drop-shadow-md group-hover:scale-110 transition-transform duration-300"
              />

              <div className="text-xl font-bold mt-1">
                {hour.temp}<span className="text-sm font-normal text-muted-foreground">{tempUnit}</span>
              </div>

              <div className="h-[80px] flex items-end w-full justify-center mt-2">
                <div
                  className="w-3 bg-gradient-to-t from-primary/40 to-primary rounded-full transition-all duration-700 ease-out group-hover:from-secondary/60 group-hover:to-secondary relative"
                  style={{ height: `${heightPercent}px` }}
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs font-medium text-muted-foreground whitespace-nowrap bg-background/80 px-1.5 py-0.5 rounded shadow-sm border border-border/50">
                    {hour.temp}°
                  </div>
                </div>
              </div>

              <div className="text-xs font-medium text-muted-foreground mt-2 flex items-center gap-1">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>
                {hour.humidity}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
