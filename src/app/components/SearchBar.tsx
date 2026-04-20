import { useState } from 'react';
import { Search, MapPin, Mic, Star, X } from 'lucide-react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  onLocationRequest: () => void;
  favorites: string[];
  onAddFavorite: (city: string) => void;
  onRemoveFavorite: (city: string) => void;
  currentCity: string;
  language: 'en' | 'hi';
}

export function SearchBar({
  onSearch,
  onLocationRequest,
  favorites,
  onAddFavorite,
  onRemoveFavorite,
  currentCity,
  language
}: SearchBarProps) {
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);

  const handleSearch = () => {
    if (input.trim()) {
      onSearch(input);
      setInput('');
    }
  };

  const handleVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();

      recognition.lang = language === 'hi' ? 'hi-IN' : 'en-US';
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        onSearch(transcript);
      };

      recognition.start();
    } else {
      alert(language === 'en'
        ? 'Voice recognition is not supported in your browser.'
        : 'आपके ब्राउज़र में वॉयस रिकग्निशन समर्थित नहीं है।');
    }
  };

  const isFavorite = favorites.includes(currentCity);

  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="backdrop-blur-xl bg-card/80 border border-border/50 rounded-full p-2 md:p-3 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-300 flex flex-wrap sm:flex-nowrap items-center gap-2 md:gap-3">
        
        {/* Search Input Area */}
        <div className="flex-1 relative min-w-[200px] w-full sm:w-auto order-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder={language === 'en' ? 'Search city...' : 'शहर खोजें...'}
            className="w-full bg-background/50 border border-border/50 rounded-full px-5 md:px-6 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-foreground placeholder:text-muted-foreground transition-all"
          />
          <Search className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        </div>

        {/* Buttons Group */}
        <div className="flex items-center gap-2 order-2 w-full sm:w-auto justify-end sm:justify-start">
          <button
            onClick={handleSearch}
            className="hidden md:block bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-full px-6 py-3 font-semibold hover:shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all duration-300"
          >
            {language === 'en' ? 'Search' : 'खोजें'}
          </button>

          <button
            onClick={onLocationRequest}
            className="p-3 md:p-3.5 bg-background/50 hover:bg-background border border-border/50 rounded-full text-foreground hover:text-primary transition-all duration-300 hover:scale-105 hover:shadow-md group"
            title={language === 'en' ? 'Use my location' : 'मेरा स्थान उपयोग करें'}
          >
            <MapPin className="w-5 h-5 group-hover:animate-bounce" />
          </button>

          <button
            onClick={handleVoiceSearch}
            className={`p-3 md:p-3.5 border border-border/50 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-md ${
              isListening
                ? 'bg-destructive text-destructive-foreground animate-pulse border-destructive'
                : 'bg-background/50 hover:bg-background text-foreground hover:text-primary'
            }`}
            title={language === 'en' ? 'Voice search' : 'वॉयस खोज'}
          >
            <Mic className="w-5 h-5" />
          </button>

          {currentCity && (
            <button
              onClick={() => isFavorite ? onRemoveFavorite(currentCity) : onAddFavorite(currentCity)}
              className={`p-3 md:p-3.5 border rounded-full transition-all duration-300 hover:scale-105 hover:shadow-md ${
                isFavorite
                  ? 'bg-amber-400 border-amber-400 text-amber-950 shadow-amber-400/20'
                  : 'bg-background/50 hover:bg-background border-border/50 text-foreground hover:text-amber-500'
              }`}
              title={language === 'en' ? (isFavorite ? 'Remove from favorites' : 'Add to favorites') : (isFavorite ? 'पसंदीदा से हटाएं' : 'पसंदीदा में जोड़ें')}
            >
              <Star className="w-5 h-5" fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>
      </div>

      {/* Favorites List */}
      {favorites.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-4 flex items-center justify-center gap-2 flex-wrap px-4">
          <span className="text-sm font-medium text-muted-foreground mr-1">
            {language === 'en' ? 'Favorites:' : 'पसंदीदा:'}
          </span>
          {favorites.map((city) => (
            <button
              key={city}
              onClick={() => onSearch(city)}
              className="backdrop-blur-md bg-card/60 hover:bg-card border border-border/50 rounded-full px-4 py-1.5 text-sm font-medium flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md group text-foreground"
            >
              {city}
              <span
                className="w-4 h-4 rounded-full bg-muted flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-destructive hover:text-destructive-foreground"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveFavorite(city);
                }}
              >
                <X className="w-3 h-3" />
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
