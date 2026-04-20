import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

interface ChatbotProps {
  weatherData: any;
  language: 'en' | 'hi';
}

export function Chatbot({ weatherData, language }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ text: string; isBot: boolean }>>([
    {
      text: language === 'en'
        ? 'Hello! I can help you with weather information, clothing suggestions, and tips. Ask me anything!'
        : 'नमस्ते! मैं मौसम की जानकारी, कपड़ों के सुझाव और टिप्स में आपकी मदद कर सकता हूं। मुझसे कुछ भी पूछें!',
      isBot: true
    }
  ]);
  const [input, setInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(true);

  const recommendedQuestions = language === 'en' ? [
    'What should I wear today?',
    'Is it good for travel?',
    'Will it rain today?',
    'What\'s the temperature?',
    'How is the humidity?',
    'Tell me about wind speed'
  ] : [
    'आज मुझे क्या पहनना चाहिए?',
    'यात्रा के लिए अच्छा है?',
    'आज बारिश होगी?',
    'तापमान क्या है?',
    'आर्द्रता कैसी है?',
    'हवा की गति बताएं'
  ];

  const getBotResponse = (query: string) => {
    const lowerQuery = query.toLowerCase();

    if (!weatherData) {
      return language === 'en'
        ? 'Please search for a location first to get weather information.'
        : 'कृपया मौसम की जानकारी प्राप्त करने के लिए पहले किसी स्थान की खोज करें।';
    }

    const temp = weatherData.main.temp;
    const condition = weatherData.weather[0].main.toLowerCase();

    if (lowerQuery.includes('temperature') || lowerQuery.includes('temp') || lowerQuery.includes('तापमान')) {
      return language === 'en'
        ? `The current temperature in ${weatherData.name} is ${Math.round(temp)}°C. It feels like ${Math.round(weatherData.main.feels_like)}°C.`
        : `${weatherData.name} में वर्तमान तापमान ${Math.round(temp)}°C है। यह ${Math.round(weatherData.main.feels_like)}°C जैसा महसूस होता है।`;
    }

    if (lowerQuery.includes('wear') || lowerQuery.includes('cloth') || lowerQuery.includes('dress') || lowerQuery.includes('कपड़े')) {
      if (temp > 30) {
        return language === 'en'
          ? 'It\'s hot! Wear light, breathable cotton clothes. Don\'t forget sunglasses and sunscreen! ☀️'
          : 'गर्मी है! हल्के, सांस लेने योग्य सूती कपड़े पहनें। धूप का चश्मा और सनस्क्रीन न भूलें! ☀️';
      }
      if (temp < 15) {
        return language === 'en'
          ? 'It\'s cold! Wear warm layers - jacket, sweater, and scarf recommended. 🧥'
          : 'ठंड है! गर्म परतें पहनें - जैकेट, स्वेटर और स्कार्फ की सिफारिश की जाती है। 🧥';
      }
      if (condition.includes('rain')) {
        return language === 'en'
          ? 'It\'s rainy! Carry an umbrella or raincoat. Waterproof shoes are a good idea. ☔'
          : 'बारिश है! छाता या रेनकोट ले जाएं। वाटरप्रूफ जूते एक अच्छा विचार है। ☔';
      }
      return language === 'en'
        ? 'The weather is pleasant! Comfortable casual wear with a light jacket for evening should work well. 👕'
        : 'मौसम सुहावना है! शाम के लिए हल्की जैकेट के साथ आरामदायक कैजुअल वियर अच्छा रहेगा। 👕';
    }

    if (lowerQuery.includes('rain') || lowerQuery.includes('बारिश')) {
      if (condition.includes('rain')) {
        return language === 'en'
          ? `Yes, it's currently raining in ${weatherData.name}. Humidity is ${weatherData.main.humidity}%. Take an umbrella! ☔`
          : `हां, ${weatherData.name} में वर्तमान में बारिश हो रही है। आर्द्रता ${weatherData.main.humidity}% है। छाता ले लें! ☔`;
      }
      return language === 'en'
        ? `No rain currently in ${weatherData.name}. The weather is ${condition}. 🌤️`
        : `${weatherData.name} में वर्तमान में बारिश नहीं है। मौसम ${condition} है। 🌤️`;
    }

    if (lowerQuery.includes('travel') || lowerQuery.includes('trip') || lowerQuery.includes('यात्रा')) {
      if (condition.includes('rain') || condition.includes('storm')) {
        return language === 'en'
          ? 'Travel is not recommended due to rainy conditions. If you must travel, take precautions and allow extra time. 🌧️'
          : 'बारिश की स्थिति के कारण यात्रा की सिफारिश नहीं की जाती है। अगर आपको यात्रा करनी ही है, तो सावधानी बरतें और अतिरिक्त समय दें। 🌧️';
      }
      if (temp > 35) {
        return language === 'en'
          ? 'It\'s very hot for travel. If going out, travel in early morning or evening. Stay hydrated! 🌞'
          : 'यात्रा के लिए बहुत गर्मी है। बाहर जा रहे हैं तो सुबह जल्दी या शाम को यात्रा करें। हाइड्रेटेड रहें! 🌞';
      }
      return language === 'en'
        ? `Great weather for travel in ${weatherData.name}! Temperature is comfortable at ${Math.round(temp)}°C. Enjoy your trip! ✈️`
        : `${weatherData.name} में यात्रा के लिए शानदार मौसम! तापमान ${Math.round(temp)}°C पर आरामदायक है। अपनी यात्रा का आनंद लें! ✈️`;
    }

    if (lowerQuery.includes('humidity') || lowerQuery.includes('आर्द्रता')) {
      return language === 'en'
        ? `The current humidity in ${weatherData.name} is ${weatherData.main.humidity}%. ${weatherData.main.humidity > 70 ? 'It feels quite humid.' : 'Humidity is comfortable.'}`
        : `${weatherData.name} में वर्तमान आर्द्रता ${weatherData.main.humidity}% है। ${weatherData.main.humidity > 70 ? 'यह काफी आर्द्र महसूस होता है।' : 'आर्द्रता आरामदायक है।'}`;
    }

    if (lowerQuery.includes('wind') || lowerQuery.includes('हवा')) {
      return language === 'en'
        ? `Wind speed is ${weatherData.wind.speed} m/s. ${weatherData.wind.speed > 10 ? 'It\'s quite windy!' : 'Wind is mild.'} 🌬️`
        : `हवा की गति ${weatherData.wind.speed} m/s है। ${weatherData.wind.speed > 10 ? 'काफी तेज हवा है!' : 'हवा हल्की है।'} 🌬️`;
    }

    if (lowerQuery.includes('help') || lowerQuery.includes('मदद')) {
      return language === 'en'
        ? 'I can help you with:\n- Current weather info\n- Clothing suggestions\n- Travel advice\n- Temperature details\n- Rain forecast\n\nJust ask me anything about the weather! 😊'
        : 'मैं इसमें आपकी मदद कर सकता हूं:\n- वर्तमान मौसम जानकारी\n- कपड़ों के सुझाव\n- यात्रा सलाह\n- तापमान विवरण\n- बारिश का पूर्वानुमान\n\nबस मुझसे मौसम के बारे में कुछ भी पूछें! 😊';
    }

    return language === 'en'
      ? `The current weather in ${weatherData.name} is ${condition} with a temperature of ${Math.round(temp)}°C. How can I help you further?`
      : `${weatherData.name} में वर्तमान मौसम ${condition} है और तापमान ${Math.round(temp)}°C है। मैं आगे कैसे मदद कर सकता हूं?`;
  };

  const handleSend = (question?: string) => {
    const queryText = question || input;
    if (!queryText.trim()) return;

    setMessages([...messages, { text: queryText, isBot: false }]);
    setShowSuggestions(false);
    const response = getBotResponse(queryText);

    setTimeout(() => {
      setMessages(prev => [...prev, { text: response, isBot: true }]);
    }, 500);

    setInput('');
  };

  const handleQuestionClick = (question: string) => {
    handleSend(question);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-primary to-secondary rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.2)] flex items-center justify-center hover:scale-110 hover:shadow-primary/40 transition-all duration-300 z-50 group border border-white/20"
      >
        <div className="absolute inset-0 rounded-full bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
        {isOpen ? <X className="w-7 h-7 text-white relative z-10" /> : <MessageCircle className="w-7 h-7 text-white relative z-10" />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-4 md:right-6 w-[calc(100vw-2rem)] md:w-[400px] h-[500px] max-h-[70vh] backdrop-blur-xl bg-card/90 border border-border/50 rounded-[24px] shadow-[0_16px_40px_rgba(0,0,0,0.2)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)] flex flex-col z-50 animate-in slide-in-from-bottom-8 fade-in duration-300 overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-secondary p-5 flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight leading-none">
                {language === 'en' ? 'Weather Assistant' : 'मौसम सहायक'}
              </h3>
              <p className="text-white/80 text-xs mt-1 font-medium">Always here to help</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="ml-auto bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar bg-background/30">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'} animate-in fade-in slide-in-from-bottom-2`}>
                <div
                  className={`max-w-[85%] px-4 py-3 text-sm md:text-base leading-relaxed ${
                    msg.isBot
                      ? 'bg-muted/50 text-foreground rounded-2xl rounded-tl-sm border border-border/50 shadow-sm'
                      : 'bg-gradient-to-br from-primary to-secondary text-white rounded-2xl rounded-tr-sm shadow-md'
                  }`}
                >
                  {msg.text.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      {i !== msg.text.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Recommended Questions */}
            {showSuggestions && messages.length <= 1 && (
              <div className="space-y-3 mt-6 animate-in fade-in duration-500 delay-300 fill-mode-both">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider pl-1">
                  {language === 'en' ? 'Suggested questions' : 'ये पूछें:'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {recommendedQuestions.map((question, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuestionClick(question)}
                      className="bg-card hover:bg-muted border border-border/50 hover:border-primary/50 rounded-full px-4 py-2 text-sm text-foreground transition-all duration-300 hover:-translate-y-0.5 shadow-sm hover:shadow text-left"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-border/50 bg-card/50 backdrop-blur-md">
            <div className="flex gap-2 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={language === 'en' ? 'Ask me anything...' : 'मुझसे कुछ भी पूछें...'}
                className="flex-1 bg-background/50 border border-border/50 rounded-full pl-5 pr-12 py-3 md:py-3.5 focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground text-sm transition-all"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim()}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-secondary disabled:opacity-50 disabled:grayscale rounded-full p-2 hover:scale-105 transition-all shadow-sm"
              >
                <Send className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
