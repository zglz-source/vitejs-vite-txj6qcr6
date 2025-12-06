import React, { useState, useEffect } from 'react';

export default function FitStake() {
  const [screen, setScreen] = useState('splash');
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [userPoints, setUserPoints] = useState(100);
  const [activeBets, setActiveBets] = useState([]);
  const [streak, setStreak] = useState(0);
  const [betConfig, setBetConfig] = useState({ 
    verificationMode: null,
    stake: 20
  });
  const [selectedExercise, setSelectedExercise] = useState(null);

  const exercises = {
    pushups: { name: 'Pompki', icon: '💪' },
    squats: { name: 'Przysiady', icon: '🦵' },
    cardio: { name: 'Cardio', icon: '🏃' },
    pullups: { name: 'Podciąganie', icon: '🤸' },
    abs: { name: 'Brzuszki', icon: '🎯' }
  };
  useEffect(() => {
    const done = localStorage.getItem('fitstake_onboarding_done') === '1';
    setHasCompletedOnboarding(done);
    setScreen(done ? 'home' : 'splash');
  }, []);

  useEffect(() => {
    if (screen === 'splash' && !hasCompletedOnboarding) {
      const t = setTimeout(() => setScreen('home'), 2500);
      return () => clearTimeout(t);
    }
  }, [screen, hasCompletedOnboarding]);


  const showError = (msg) => alert(msg);

  const createBet = () => {
    if (!betConfig.verificationMode) return showError('Wybierz weryfikację!');
    if (!selectedExercise) return showError('Wybierz ćwiczenie!');
    
    const newBet = {
      id: Date.now(),
      name: exercises[selectedExercise].name,
      icon: exercises[selectedExercise].icon,
      stake: betConfig.stake,
      verificationMode: betConfig.verificationMode
    };
    
    setActiveBets([...activeBets, newBet]);
    setUserPoints(userPoints - betConfig.stake);
    setBetConfig({ verificationMode: null, stake: 20 });
    setSelectedExercise(null);
    setHasCompletedOnboarding(true);
localStorage.setItem('fitstake_onboarding_done', '1');
setScreen('home');

  };

  const reset = () => {
    setUserPoints(100);
    setActiveBets([]);
    setStreak(0);
    setBetConfig({ verificationMode: null, stake: 20 });
    setSelectedExercise(null);
    setHasCompletedOnboarding(false);
    localStorage.removeItem('fitstake_onboarding_done');
    setScreen('splash');
  };
  

  if (screen === 'splash') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-600 flex items-center justify-center">
        <div className="text-center">
          <div className="text-9xl mb-4">💪</div>
          <h1 className="text-6xl font-black text-white">FitStake</h1>
          <p className="text-white text-xl mt-2">Ładowanie...</p>
        </div>
      </div>
    );
  }

  if (screen === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-600 p-4">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-lg mb-4">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-900">FitStake</h1>
              <div className="flex gap-2">
                <div className="bg-orange-100 px-4 py-2 rounded-full">
                  <span className="font-bold text-orange-600">🪙 {userPoints}</span>
                </div>
                <div className="bg-red-100 px-4 py-2 rounded-full">
                  <span className="font-bold text-red-600">🔥 {streak}</span>
                </div>
              </div>
            </div>

            <h2 className="text-lg font-bold text-gray-800 mb-3">Twoje zakłady</h2>
            
            {activeBets.length === 0 ? (
              <div className="text-center py-8 bg-gray-50 rounded-xl">
                <p className="text-gray-500">Brak aktywnych zakładów</p>
              </div>
            ) : (
              <div className="space-y-3">
                {activeBets.map(bet => (
                  <div key={bet.id} className="border-2 border-gray-200 rounded-xl p-4 bg-gray-50">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-gray-900">{bet.name}</p>
                        <div className="flex gap-2 mt-2">
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-semibold">
                            🤝 {bet.verificationMode === 'trust' ? 'Zaufanie' : bet.verificationMode}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-orange-600">{bet.stake}</p>
                        <p className="text-xs text-gray-500">pkt</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setScreen('new-bet')}
            className="w-full bg-white text-orange-600 py-4 rounded-2xl font-bold text-lg shadow-lg mb-3 hover:shadow-xl transition-all"
          >
            + Nowy zakład
          </button>

          <button
            onClick={reset}
            className="w-full bg-red-100 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-200 transition-all"
          >
            🔄 Reset aplikacji
          </button>
        </div>
      </div>
    );
  }

  if (screen === 'new-bet') {
     // Jeśli nie wybrano ćwiczenia - pokaż listę
     if (!selectedExercise) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-600 p-4">
          <div className="max-w-md mx-auto bg-white rounded-2xl p-6 shadow-lg">
            <button onClick={() => setScreen('home')} className="text-gray-600 mb-4">← Wróć</button>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Wybierz ćwiczenie</h2>
            
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(exercises).map(([key, ex]) => (
                <button
                  key={key}
                  onClick={() => setSelectedExercise(key)}
                  className="border-2 border-gray-200 rounded-xl p-6 hover:border-orange-500 hover:bg-orange-50 transition-all"
                >
                  <div className="text-5xl mb-2">{ex.icon}</div>
                  <p className="font-bold text-gray-900">{ex.name}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-600 p-4">
        <div className="max-w-md mx-auto bg-white rounded-2xl p-6 shadow-lg">
          <button 
            onClick={() => setScreen('home')} 
            className="text-gray-600 mb-4 hover:text-gray-900"
          >
            ← Wróć
          </button>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Wybierz weryfikację</h2>
          
          <div className="space-y-3 mb-6">
            <button
              onClick={() => setBetConfig({...betConfig, verificationMode: 'trust'})}
              className={`w-full border-2 rounded-xl p-5 text-left transition-all ${
                betConfig.verificationMode === 'trust' 
                  ? 'border-green-500 bg-green-50 shadow-md' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">🤝</span>
                  <div>
                    <p className="font-bold text-lg text-gray-900">ZAUFANIE</p>
                    <p className="text-sm text-gray-600">Polegam na sobie</p>
                  </div>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold">
                  Dostępne
                </span>
              </div>
            </button>

            <button
              disabled
              className="w-full border-2 border-gray-300 rounded-xl p-5 text-left opacity-50 cursor-not-allowed bg-gray-50"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">👥</span>
                  <div>
                    <p className="font-bold text-lg text-gray-900">SPOŁECZNOŚĆ</p>
                    <p className="text-sm text-gray-600">Community weryfikuje</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-bold block mb-1">
                    +20%
                  </span>
                  <span className="text-xs text-gray-500">🔒 Wkrótce</span>
                </div>
              </div>
            </button>

            <button
              disabled
              className="w-full border-2 border-gray-300 rounded-xl p-5 text-left opacity-50 cursor-not-allowed bg-gray-50"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">🤖</span>
                  <div>
                    <p className="font-bold text-lg text-gray-900">AI WERYFIKACJA</p>
                    <p className="text-sm text-gray-600">Automatyczne AI</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-bold block mb-1">
                    +30%
                  </span>
                  <span className="text-xs text-gray-500">🔒 W rozwoju</span>
                </div>
              </div>
            </button>
          </div>

          <button
            onClick={createBet}
            disabled={!betConfig.verificationMode}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
              !betConfig.verificationMode
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-orange-600 text-white hover:bg-orange-700 shadow-lg'
            }`}
          >
            {!betConfig.verificationMode ? '⚠️ Wybierz weryfikację' : '🚀 Załóż zakład!'}
          </button>
        </div>
      </div>
    );
  }

  return <div>Nieznany ekran</div>;
}

