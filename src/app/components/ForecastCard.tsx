interface ForecastCardProps {
  forecast: any;
  unit: 'metric' | 'imperial';
}

export function ForecastCard({ forecast, unit }: ForecastCardProps) {
  const tempUnit = unit === 'metric' ? '°C' : '°F';

  const dailyForecasts = forecast.list.filter((_: any, index: number) => index % 8 === 0).slice(0, 5);

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="h-full flex flex-col backdrop-blur-xl bg-card border border-border rounded-[24px] p-6 md:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300">
      <h3 className="text-2xl md:text-3xl font-bold mb-6 tracking-tight flex items-center gap-3">
        <span className="bg-primary/20 p-2 rounded-xl text-primary">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m8 17 4 4 4-4"/></svg>
        </span>
        5-Day Forecast
      </h3>
      <div className="flex flex-col gap-3 flex-1 justify-between">
        {dailyForecasts.map((day: any, index: number) => (
          <div
            key={index}
            className="group flex items-center justify-between backdrop-blur-md bg-background/40 hover:bg-background/80 border border-border/50 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer"
          >
            <p className="font-semibold text-lg w-1/4 group-hover:text-primary transition-colors">{formatDate(day.dt)}</p>
            <div className="flex items-center justify-center w-1/4">
              <img
                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                alt={day.weather[0].description}
                className="w-14 h-14 group-hover:scale-125 group-hover:rotate-6 transition-transform duration-300 drop-shadow-md"
              />
            </div>
            <p className="text-2xl font-bold w-1/4 text-center">
              {Math.round(day.main.temp)}<span className="text-lg font-medium text-muted-foreground">{tempUnit}</span>
            </p>
            <p className="text-sm font-medium text-muted-foreground capitalize w-1/4 text-right hidden sm:block truncate">{day.weather[0].description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
