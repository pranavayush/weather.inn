import { Plane, Coffee, Sprout, Shirt } from 'lucide-react';

interface WeatherSuggestionsProps {
  weather: any;
  language: 'en' | 'hi';
}

export function WeatherSuggestions({ weather, language }: WeatherSuggestionsProps) {
  const temp = weather.main.temp;
  const condition = weather.weather[0].main.toLowerCase();
  const humidity = weather.main.humidity;

  const translations = {
    en: {
      travel: 'Travel Advice',
      food: 'Food Suggestion',
      farming: 'Farming Advice',
      clothing: 'Clothing Suggestion',
    },
    hi: {
      travel: 'यात्रा सलाह',
      food: 'खाना सुझाव',
      farming: 'खेती सलाह',
      clothing: 'कपड़े सुझाव',
    }
  };

  const t = translations[language];

  const getTravelAdvice = () => {
    if (condition.includes('rain') || condition.includes('storm')) {
      return language === 'en'
        ? 'Not ideal for travel. Carry umbrella if necessary.'
        : 'यात्रा के लिए आदर्श नहीं। आवश्यक हो तो छाता ले जाएं।';
    }
    if (temp > 35) {
      return language === 'en'
        ? 'Very hot! Travel early morning or evening. Stay hydrated.'
        : 'बहुत गर्मी! सुबह या शाम को यात्रा करें। हाइड्रेटेड रहें।';
    }
    if (temp < 10) {
      return language === 'en'
        ? 'Cold weather. Dress warmly for outdoor travel.'
        : 'ठंडा मौसम। बाहर यात्रा के लिए गर्म कपड़े पहनें।';
    }
    return language === 'en'
      ? 'Great day for travel! Enjoy your journey.'
      : 'यात्रा के लिए शानदार दिन! अपनी यात्रा का आनंद लें।';
  };

  const getFoodSuggestion = () => {
    if (condition.includes('rain')) {
      return language === 'en'
        ? 'Perfect weather for hot chai ☕, pakoras, and soup!'
        : 'गर्म चाय ☕, पकोड़े और सूप के लिए एकदम सही मौसम!';
    }
    if (temp > 30) {
      return language === 'en'
        ? 'Cool drinks, ice cream, salads, and lassi recommended! 🥤'
        : 'ठंडे पेय, आइसक्रीम, सलाद और लस्सी की सिफारिश! 🥤';
    }
    if (temp < 15) {
      return language === 'en'
        ? 'Warm soups, hot chocolate, and comfort food! ☕'
        : 'गर्म सूप, हॉट चॉकलेट और आरामदायक भोजन! ☕';
    }
    return language === 'en'
      ? 'Great weather for any meal. Enjoy fresh fruits! 🍎'
      : 'किसी भी भोजन के लिए शानदार मौसम। ताजे फल का आनंद लें! 🍎';
  };

  const getFarmingAdvice = () => {
    if (condition.includes('rain')) {
      return language === 'en'
        ? 'Good for crops! Post-rain is ideal for sowing. 🌾'
        : 'फसलों के लिए अच्छा! बारिश के बाद बुवाई के लिए आदर्श। 🌾';
    }
    if (temp > 35 && humidity < 40) {
      return language === 'en'
        ? 'Hot & dry. Increase irrigation for crops. 💧'
        : 'गर्म और सूखा। फसलों के लिए सिंचाई बढ़ाएं। 💧';
    }
    if (temp < 10) {
      return language === 'en'
        ? 'Cold weather. Protect sensitive crops from frost. ❄️'
        : 'ठंडा मौसम। संवेदनशील फसलों को पाले से बचाएं। ❄️';
    }
    return language === 'en'
      ? 'Moderate conditions. Regular farming activities can continue. 🌱'
      : 'मध्यम स्थिति। नियमित खेती गतिविधियां जारी रह सकती हैं। 🌱';
  };

  const getClothingSuggestion = () => {
    if (condition.includes('rain')) {
      return language === 'en'
        ? 'Raincoat or umbrella recommended. Waterproof footwear.'
        : 'रेनकोट या छाता अनुशंसित। वाटरप्रूफ जूते।';
    }
    if (temp > 30) {
      return language === 'en'
        ? 'Light, breathable clothes. Cotton recommended. 👕'
        : 'हल्के, सांस लेने योग्य कपड़े। सूती अनुशंसित। 👕';
    }
    if (temp < 15) {
      return language === 'en'
        ? 'Warm jacket, sweater, and layers recommended. 🧥'
        : 'गर्म जैकेट, स्वेटर और परतें अनुशंसित। 🧥';
    }
    return language === 'en'
      ? 'Comfortable casual wear. Light jacket for evening. 👔'
      : 'आरामदायक कैजुअल वियर। शाम के लिए हल्की जैकेट। 👔';
  };

  return (
    <div className="backdrop-blur-xl bg-card border border-border rounded-[24px] p-6 md:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-amber-500/20 p-2 rounded-xl text-amber-500">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
        </div>
        <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
          {language === 'en' ? 'Smart Suggestions' : 'स्मार्ट सुझाव'}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div className="group backdrop-blur-md bg-background/40 hover:bg-background/80 border border-border/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-400/10 rounded-full blur-2xl group-hover:bg-blue-400/20 transition-colors" />
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              <Plane className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-semibold">{t.travel}</h4>
          </div>
          <p className="text-muted-foreground leading-relaxed relative z-10 group-hover:text-foreground transition-colors">{getTravelAdvice()}</p>
        </div>

        <div className="group backdrop-blur-md bg-background/40 hover:bg-background/80 border border-border/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-orange-400/10 rounded-full blur-2xl group-hover:bg-orange-400/20 transition-colors" />
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="p-3 rounded-xl bg-orange-500/10 text-orange-500 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              <Coffee className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-semibold">{t.food}</h4>
          </div>
          <p className="text-muted-foreground leading-relaxed relative z-10 group-hover:text-foreground transition-colors">{getFoodSuggestion()}</p>
        </div>

        <div className="group backdrop-blur-md bg-background/40 hover:bg-background/80 border border-border/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-green-400/10 rounded-full blur-2xl group-hover:bg-green-400/20 transition-colors" />
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              <Sprout className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-semibold">{t.farming}</h4>
          </div>
          <p className="text-muted-foreground leading-relaxed relative z-10 group-hover:text-foreground transition-colors">{getFarmingAdvice()}</p>
        </div>

        <div className="group backdrop-blur-md bg-background/40 hover:bg-background/80 border border-border/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-purple-400/10 rounded-full blur-2xl group-hover:bg-purple-400/20 transition-colors" />
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
              <Shirt className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-semibold">{t.clothing}</h4>
          </div>
          <p className="text-muted-foreground leading-relaxed relative z-10 group-hover:text-foreground transition-colors">{getClothingSuggestion()}</p>
        </div>
      </div>
    </div>
  );
}
