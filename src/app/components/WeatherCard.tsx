import { Cloud, Droplets, Wind, Eye, Gauge, Sunrise, Sunset } from 'lucide-react';

interface WeatherCardProps {
  data: any;
  unit: 'metric' | 'imperial';
}

export function WeatherCard({ data, unit }: WeatherCardProps) {
  const temp = Math.round(data.main.temp);
  const tempUnit = unit === 'metric' ? '°C' : '°F';

  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="relative overflow-hidden backdrop-blur-xl bg-card border border-border rounded-[24px] p-6 md:p-10 shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300">
      {/* Decorative gradient orb */}
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-50 pointer-events-none mix-blend-screen" />
      <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-secondary/20 rounded-full blur-3xl opacity-50 pointer-events-none mix-blend-screen" />

      <div className="relative z-10 text-center mb-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-3 tracking-tight">{data.name}, {data.sys.country}</h2>
        <p className="text-xl text-muted-foreground capitalize font-medium tracking-wide">{data.weather[0].description}</p>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-6 mb-12">
        <div className="relative">
          <img
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`}
            alt={data.weather[0].description}
            className="w-48 h-48 drop-shadow-2xl hover:scale-110 hover:rotate-3 transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl -z-10" />
        </div>
        <div className="flex items-start">
          <span className="text-8xl md:text-9xl font-bold tracking-tighter bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
            {temp}
          </span>
          <span className="text-4xl md:text-5xl font-bold mt-2 md:mt-4 text-foreground/80">{tempUnit}</span>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        <div className="group backdrop-blur-md bg-background/40 hover:bg-background/60 border border-border/50 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center gap-2 mb-3 text-muted-foreground group-hover:text-primary transition-colors">
            <Droplets className="w-5 h-5" />
            <span className="text-sm font-medium uppercase tracking-wider">Humidity</span>
          </div>
          <div className="text-2xl md:text-3xl font-semibold">{data.main.humidity}%</div>
        </div>

        <div className="group backdrop-blur-md bg-background/40 hover:bg-background/60 border border-border/50 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center gap-2 mb-3 text-muted-foreground group-hover:text-primary transition-colors">
            <Wind className="w-5 h-5" />
            <span className="text-sm font-medium uppercase tracking-wider">Wind</span>
          </div>
          <div className="text-2xl md:text-3xl font-semibold">{data.wind.speed} <span className="text-lg font-normal text-muted-foreground">{unit === 'metric' ? 'm/s' : 'mph'}</span></div>
        </div>

        <div className="group backdrop-blur-md bg-background/40 hover:bg-background/60 border border-border/50 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center gap-2 mb-3 text-muted-foreground group-hover:text-primary transition-colors">
            <Gauge className="w-5 h-5" />
            <span className="text-sm font-medium uppercase tracking-wider">Pressure</span>
          </div>
          <div className="text-2xl md:text-3xl font-semibold">{data.main.pressure} <span className="text-lg font-normal text-muted-foreground">hPa</span></div>
        </div>

        <div className="group backdrop-blur-md bg-background/40 hover:bg-background/60 border border-border/50 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center gap-2 mb-3 text-muted-foreground group-hover:text-primary transition-colors">
            <Eye className="w-5 h-5" />
            <span className="text-sm font-medium uppercase tracking-wider">Visibility</span>
          </div>
          <div className="text-2xl md:text-3xl font-semibold">{(data.visibility / 1000).toFixed(1)} <span className="text-lg font-normal text-muted-foreground">km</span></div>
        </div>

        <div className="group backdrop-blur-md bg-background/40 hover:bg-background/60 border border-border/50 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center gap-2 mb-3 text-muted-foreground group-hover:text-orange-400 transition-colors">
            <Sunrise className="w-5 h-5" />
            <span className="text-sm font-medium uppercase tracking-wider">Sunrise</span>
          </div>
          <div className="text-2xl md:text-3xl font-semibold">{formatTime(data.sys.sunrise)}</div>
        </div>

        <div className="group backdrop-blur-md bg-background/40 hover:bg-background/60 border border-border/50 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center gap-2 mb-3 text-muted-foreground group-hover:text-purple-400 transition-colors">
            <Sunset className="w-5 h-5" />
            <span className="text-sm font-medium uppercase tracking-wider">Sunset</span>
          </div>
          <div className="text-2xl md:text-3xl font-semibold">{formatTime(data.sys.sunset)}</div>
        </div>
      </div>
    </div>
  );
}
