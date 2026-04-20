import { Wind } from 'lucide-react';

interface AQICardProps {
  aqi: any;
}

export function AQICard({ aqi }: AQICardProps) {
  const getAQIStatus = (index: number) => {
    const statuses = ['Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'];
    const colors = ['#10b981', '#84cc16', '#eab308', '#f97316', '#ef4444'];
    return { status: statuses[index - 1], color: colors[index - 1] };
  };

  const aqiData = getAQIStatus(aqi.list[0].main.aqi);

  return (
    <div className="backdrop-blur-xl bg-card border border-border rounded-[24px] p-6 md:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-emerald-500/20 p-2 rounded-xl text-emerald-500">
          <Wind className="w-6 h-6" />
        </div>
        <h3 className="text-2xl md:text-3xl font-bold tracking-tight">Air Quality Index</h3>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
        <div className="flex flex-col items-center justify-center w-full md:w-1/3 relative group">
          <div className="absolute inset-0 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" style={{ backgroundColor: aqiData.color }} />
          <div className="relative">
            <svg className="w-40 h-40 transform -rotate-90 group-hover:scale-105 transition-transform duration-500 ease-out">
              <circle
                className="text-muted/20"
                strokeWidth="12"
                stroke="currentColor"
                fill="transparent"
                r="70"
                cx="80"
                cy="80"
              />
              <circle
                stroke={aqiData.color}
                strokeWidth="12"
                strokeDasharray={440}
                strokeDashoffset={440 - (440 * ((aqi.list[0].main.aqi) / 5))}
                strokeLinecap="round"
                fill="transparent"
                r="70"
                cx="80"
                cy="80"
                className="transition-all duration-1000 ease-out drop-shadow-md"
              />
            </svg>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <div
                className="text-5xl font-black drop-shadow-sm"
                style={{ color: aqiData.color }}
              >
                {aqi.list[0].main.aqi}
              </div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mt-1">AQI</div>
            </div>
          </div>
          
          <div
            className="mt-6 text-lg font-bold px-6 py-2 rounded-full border shadow-sm backdrop-blur-md hover:scale-105 transition-transform duration-300"
            style={{
              backgroundColor: `${aqiData.color}15`,
              color: aqiData.color,
              borderColor: `${aqiData.color}30`
            }}
          >
            {aqiData.status}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full md:w-2/3">
          <div className="group backdrop-blur-md bg-background/40 hover:bg-background/80 border border-border/50 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-blue-400 group-hover:animate-ping" />
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">PM2.5</p>
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <p className="text-3xl font-bold group-hover:text-primary transition-colors">{aqi.list[0].components.pm2_5.toFixed(1)}</p>
              <span className="text-xs text-muted-foreground font-medium">µg/m³</span>
            </div>
          </div>
          
          <div className="group backdrop-blur-md bg-background/40 hover:bg-background/80 border border-border/50 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-purple-400 group-hover:animate-ping" />
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">PM10</p>
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <p className="text-3xl font-bold group-hover:text-primary transition-colors">{aqi.list[0].components.pm10.toFixed(1)}</p>
              <span className="text-xs text-muted-foreground font-medium">µg/m³</span>
            </div>
          </div>
          
          <div className="group backdrop-blur-md bg-background/40 hover:bg-background/80 border border-border/50 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-sky-400 group-hover:animate-ping" />
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">O₃</p>
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <p className="text-3xl font-bold group-hover:text-primary transition-colors">{aqi.list[0].components.o3.toFixed(1)}</p>
              <span className="text-xs text-muted-foreground font-medium">µg/m³</span>
            </div>
          </div>
          
          <div className="group backdrop-blur-md bg-background/40 hover:bg-background/80 border border-border/50 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-amber-400 group-hover:animate-ping" />
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">NO₂</p>
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <p className="text-3xl font-bold group-hover:text-primary transition-colors">{aqi.list[0].components.no2.toFixed(1)}</p>
              <span className="text-xs text-muted-foreground font-medium">µg/m³</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
