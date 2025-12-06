import React, { useState, useEffect } from 'react';
import { Trophy, Flame, Target, Clock, Zap, Award, TrendingUp, X, Camera, Lock, ChevronRight, Plus, Trash2, Coins, CheckCircle, Calendar, ArrowRight } from 'lucide-react';

const FitStakeEnhanced = () => {
  const [screen, setScreen] = useState('splash');
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [userMode, setUserMode] = useState(null);
  const [userFrequency, setUserFrequency] = useState(null);
  const [userPoints, setUserPoints] = useState(100);
  const [premiumPoints, setPremiumPoints] = useState(0);
  const [activeBets, setActiveBets] = useState([]);
  const [history, setHistory] = useState([]);
  const [streak, setStreak] = useState(0);
  const [workoutType, setWorkoutType] = useState(null);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);
  const [betConfig, setBetConfig] = useState({ 
    stake: 20, 
    days: [], 
    timeStart: '16:00', 
    timeEnd: '20:00',
    verificationMode: null
  });
  const [activeWorkout, setActiveWorkout] = useState(null);
  const [workoutTime, setWorkoutTime] = useState(0);
  const [cameraVerification, setCameraVerification] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [customPlanName, setCustomPlanName] = useState('');
  const [customPlanFrequency, setCustomPlanFrequency] = useState(3);
  const [customPlanExercises, setCustomPlanExercises] = useState([]);
  const [userName, setUserName] = useState('');

  // Auto-advance splash screen
  useEffect(() => {
    if (screen === 'splash') {
      const timer = setTimeout(() => setScreen('welcome'), 2500);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  // Workout timer
  useEffect(() => {
    let interval;
    if (activeWorkout) {
      interval = setInterval(() => setWorkoutTime(prev => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [activeWorkout]);

  const exercises = {
    pushups: { 
      name: 'Pompki', 
      icon: '💪', 
      difficulties: {
        easy: { reps: 10, time: 60, minStake: 10, maxStake: 30, defaultStake: 20, multiplier: 1.5 },
        medium: { reps: 30, time: 300, minStake: 30, maxStake: 60, defaultStake: 40, multiplier: 1.8 },
        hard: { reps: 100, time: 1800, minStake: 60, maxStake: 150, defaultStake: 100, multiplier: 2.0 }
      }
    },
    squats: { 
      name: 'Przysiady', 
      icon: '🦵', 
      difficulties: {
        easy: { reps: 15, time: 60, minStake: 10, maxStake: 30, defaultStake: 20, multiplier: 1.5 },
        medium: { reps: 50, time: 300, minStake: 30, maxStake: 60, defaultStake: 40, multiplier: 1.8 },
        hard: { reps: 150, time: 1800, minStake: 60, maxStake: 150, defaultStake: 100, multiplier: 2.0 }
      }
    },
    cardio: { 
      name: 'Cardio', 
      icon: '🏃', 
      difficulties: {
        easy: { reps: '10 min', time: 600, minStake: 10, maxStake: 30, defaultStake: 20, multiplier: 1.5 },
        medium: { reps: '20 min', time: 1200, minStake: 30, maxStake: 60, defaultStake: 40, multiplier: 1.8 },
        hard: { reps: '45 min', time: 2700, minStake: 60, maxStake: 150, defaultStake: 100, multiplier: 2.0 }
      }
    },
    pullups: {
      name: 'Podciąganie',
      icon: '🤸',
      difficulties: {
        easy: { reps: 5, time: 60, minStake: 10, maxStake: 30, defaultStake: 20, multiplier: 1.6 },
        medium: { reps: 15, time: 300, minStake: 30, maxStake: 60, defaultStake: 40, multiplier: 1.9 },
        hard: { reps: 50, time: 1800, minStake: 60, maxStake: 150, defaultStake: 100, multiplier: 2.1 }
      }
    },
    abs: {
      name: 'Brzuszki',
      icon: '🎯',
      difficulties: {
        easy: { reps: 20, time: 60, minStake: 10, maxStake: 30, defaultStake: 20, multiplier: 1.5 },
        medium: { reps: 50, time: 300, minStake: 30, maxStake: 60, defaultStake: 40, multiplier: 1.8 },
        hard: { reps: 150, time: 1800, minStake: 60, maxStake: 150, defaultStake: 100, multiplier: 2.0 }
      }
    }
  };

  const trainingPlans = {
    beginnerBoost: { 
      id: 'beginnerBoost', 
      name: 'Starter Pack', 
      icon: '🌱', 
      description: 'Idealny początek', 
      duration: '2 tyg', 
      sessionsPerWeek: 3, 
      workouts: [
        { name: 'Pompki', reps: 10, sets: 2 },
        { name: 'Przysiady', reps: 15, sets: 2 }
      ], 
      stake: 30, 
      reward: 50, 
      premium: false 
    },
    fbw: { 
      id: 'fbw', 
      name: 'FBW 3x/tyg', 
      icon: '🔥', 
      description: 'Trening całego ciała', 
      duration: '4 tyg', 
      sessionsPerWeek: 3, 
      workouts: [
        { name: 'Pompki', reps: 30, sets: 3 },
        { name: 'Przysiady', reps: 40, sets: 3 },
        { name: 'Brzuszki', reps: 25, sets: 3 }
      ], 
      stake: 50, 
      reward: 80, 
      premium: false 
    },
    morningQuick: { 
      id: 'morningQuick', 
      name: 'Poranny Boost', 
      icon: '☀️', 
      description: '10 minut rano', 
      duration: '4 tyg', 
      sessionsPerWeek: 7, 
      workouts: [
        { name: 'Rozciąganie', time: '3 min', sets: 1 },
        { name: 'Pompki', reps: 10, sets: 2 }
      ], 
      stake: 40, 
      reward: 75, 
      premium: false 
    },
    absChallenge: { 
      id: 'absChallenge', 
      name: 'Abs Challenge', 
      icon: '🎯', 
      description: 'Rzeźba brzucha', 
      duration: '4 tyg', 
      sessionsPerWeek: 5, 
      workouts: [
        { name: 'Brzuszki', reps: 30, sets: 3 },
        { name: 'Plank', time: '60 sec', sets: 3 }
      ], 
      stake: 70, 
      reward: 140, 
      premium: true 
    },
    pushupMastery: { 
      id: 'pushupMastery', 
      name: 'Push-up Mastery', 
      icon: '💎', 
      description: 'Od 0 do 100 pompek', 
      duration: '6 tyg', 
      sessionsPerWeek: 4, 
      workouts: [
        { name: 'Pompki', reps: 'progresja', sets: 5 }
      ], 
      stake: 90, 
      reward: 200, 
      premium: true 
    },
    upperLower: { 
      id: 'upperLower', 
      name: 'Upper/Lower Split', 
      icon: '💪', 
      description: 'Podział 4x/tyg', 
      duration: '4 tyg', 
      sessionsPerWeek: 4, 
      workouts: [
        { name: 'Pompki', reps: 25, sets: 4 },
        { name: 'Podciągania', reps: 10, sets: 4 },
        { name: 'Przysiady', reps: 30, sets: 4 }
      ], 
      stake: 80, 
      reward: 150, 
      premium: true 
    },
    cardioBlast: { 
      id: 'cardioBlast', 
      name: 'Cardio Blast', 
      icon: '🏃', 
      description: 'Spalanie tłuszczu', 
      duration: '4 tyg', 
      sessionsPerWeek: 5, 
      workouts: [
        { name: 'Bieg', time: '30 min' },
        { name: 'Skakanka', time: '10 min' }
      ], 
      stake: 60, 
      reward: 120, 
      premium: true 
    },
    strengthBuilder: { 
      id: 'strengthBuilder', 
      name: 'Strength Builder', 
      icon: '🏋️', 
      description: 'Budowa siły', 
      duration: '6 tyg', 
      sessionsPerWeek: 4, 
      workouts: [
        { name: 'Podciągania', reps: 15, sets: 4 },
        { name: 'Pompki', reps: 40, sets: 4 },
        { name: 'Przysiady', reps: 60, sets: 4 }
      ], 
      stake: 100, 
      reward: 220, 
      premium: true 
    },
    custom: { 
      id: 'custom', 
      name: 'Stwórz własny plan', 
      icon: '🎨', 
      description: 'Zbuduj idealny plan dla siebie', 
      premium: true, 
      isCustom: true 
    }
  };

  const welcomeScreens = [
    {
      id: 'problem',
      title: 'Znowu odłożone na jutro?',
      subtitle: 'Wiemy jak to jest...',
      description: 'Brak motywacji. Brak czasu. Brak planu.\nZawsze znajduje się wymówka.',
      icon: '😔',
      background: 'from-gray-600 to-gray-700',
      action: 'Znasz to?'
    },
    {
      id: 'solution',
      title: 'Co gdyby coś było na szali?',
      subtitle: 'Twoje pieniądze',
      description: 'Postaw zakład na siebie.\nWygraj punkty. Odzyskaj kasę.\nAlbo strać wszystko.',
      icon: '💰',
      background: 'from-orange-600 to-red-600',
      action: 'Brzmi ciekawie...'
    },
    {
      id: 'hook',
      title: 'FitStake to gra',
      subtitle: 'Gdzie stawką jest Twoja forma',
      description: 'Wybierz ćwiczenie. Postaw punkty.\nWykonaj w terminie. Wygraj więcej.',
      icon: '🎮',
      background: 'from-purple-600 to-pink-600',
      action: 'Jak to działa?'
    },
    {
      id: 'proof',
      title: '3 kroki do sukcesu',
      subtitle: null,
      steps: [
        { icon: '🎯', text: 'Wybierz wyzwanie' },
        { icon: '💵', text: 'Postaw punkty' },
        { icon: '🏆', text: 'Wygraj więcej!' }
      ],
      icon: '✨',
      background: 'from-green-600 to-emerald-600',
      action: 'Zaczynam!'
    }
  ];

  const showError = (msg) => { 
    setErrorMessage(msg); 
    setTimeout(() => setErrorMessage(null), 3000); 
  };

  const formatTime = (s) => `${Math.floor(s/60)}:${(s%60).toString().padStart(2,'0')}`;

  const createBet = () => {
    if (workoutType === 'single') {
      if (!selectedExercise || !selectedDifficulty) return showError('Wybierz ćwiczenie i poziom!');
      if (!betConfig.verificationMode) return showError('Wybierz tryb weryfikacji!');
      if ((userMode === 'planned') && betConfig.days.length === 0) return showError('Wybierz dni!');
      
      const difficulty = exercises[selectedExercise].difficulties[selectedDifficulty];
      if (userPoints < betConfig.stake) return showError('Za mało punktów!');

      let modeMultiplier = userMode === 'attack' ? 1.3 : 1.0;
      const baseReward = Math.round(betConfig.stake * difficulty.multiplier);
      const calculatedReward = Math.round(baseReward * modeMultiplier);

      const newBet = {
        id: Date.now(), 
        type: 'single', 
        mode: userMode,
        exercise: selectedExercise, 
        exerciseName: exercises[selectedExercise].name,
        difficulty: selectedDifficulty, 
        difficultyData: { ...difficulty, calculatedReward },
        stake: betConfig.stake, 
        days: userMode === 'attack' ? [] : betConfig.days,
        timeWindow: `${betConfig.timeStart}-${betConfig.timeEnd}`,
        startDate: new Date().toISOString(), 
        completedDays: [],
        totalDays: userMode === 'attack' ? 28 : betConfig.days.length * 4,
        verificationMode: betConfig.verificationMode
      };

      setActiveBets([...activeBets, newBet]);
      setUserPoints(userPoints - betConfig.stake);
      resetBetForm();
    } else if (workoutType === 'plan') {
      if (!selectedPlan) return showError('Wybierz plan!');
      if (!betConfig.verificationMode) return showError('Wybierz tryb weryfikacji!');
      if ((userMode === 'planned') && betConfig.days.length === 0) return showError('Wybierz dni!');

      const plan = trainingPlans[selectedPlan];
      if (plan.premium && premiumPoints < 500) return showError('Wymaga premium!');
      if (userPoints < plan.stake) return showError('Za mało punktów!');

      let modeMultiplier = userMode === 'attack' ? 1.3 : 1.0;
      const finalReward = Math.round(plan.reward * modeMultiplier);

      const newBet = {
        id: Date.now(), 
        type: 'plan', 
        mode: userMode,
        planId: selectedPlan, 
        planName: plan.name, 
        planData: { ...plan, reward: finalReward },
        stake: plan.stake, 
        days: userMode === 'attack' ? [] : betConfig.days,
        timeWindow: `${betConfig.timeStart}-${betConfig.timeEnd}`,
        startDate: new Date().toISOString(), 
        completedSessions: [],
        totalSessions: plan.sessionsPerWeek * 4,
        verificationMode: betConfig.verificationMode
      };

      setActiveBets([...activeBets, newBet]);
      setUserPoints(userPoints - plan.stake);
      resetBetForm();
    } else if (workoutType === 'custom') {
      if (!customPlanName.trim()) return showError('Podaj nazwę planu!');
      if (customPlanExercises.length === 0) return showError('Dodaj ćwiczenia!');
      if (!betConfig.verificationMode) return showError('Wybierz tryb weryfikacji!');
      if ((userMode === 'planned') && betConfig.days.length === 0) return showError('Wybierz dni!');
      if (userPoints < betConfig.stake) return showError('Za mało punktów!');

      let modeMultiplier = userMode === 'attack' ? 1.3 : 1.0;
      const baseReward = Math.round(betConfig.stake * 1.8);
      const calculatedReward = Math.round(baseReward * modeMultiplier);

      const newBet = {
        id: Date.now(),
        type: 'custom',
        mode: userMode,
        planName: customPlanName,
        planData: {
          name: customPlanName,
          sessionsPerWeek: customPlanFrequency,
          workouts: customPlanExercises,
          reward: calculatedReward
        },
        stake: betConfig.stake,
        days: userMode === 'attack' ? [] : betConfig.days,
        timeWindow: `${betConfig.timeStart}-${betConfig.timeEnd}`,
        startDate: new Date().toISOString(),
        completedSessions: [],
        totalSessions: customPlanFrequency * 4,
        verificationMode: betConfig.verificationMode
      };

      setActiveBets([...activeBets, newBet]);
      setUserPoints(userPoints - betConfig.stake);
      resetBetForm();
    }
  };

  const resetBetForm = () => {
    setScreen('home');
    setWorkoutType(null);
    setSelectedExercise(null);
    setSelectedPlan(null);
    setSelectedDifficulty(null);
    setBetConfig({ stake: 20, days: [], timeStart: '16:00', timeEnd: '20:00', verificationMode: null });
    setCustomPlanName('');
    setCustomPlanFrequency(3);
    setCustomPlanExercises([]);
  };

  const startWorkout = (bet) => {
    setActiveWorkout(bet);
    setWorkoutTime(0);
    setCameraVerification(false);
    setScreen('workout');
  };

  const completeWorkout = () => {
    const bet = activeWorkout;
    
    if (bet.type === 'single') {
      const requiredTime = bet.difficultyData?.time || 60;
      if (workoutTime < requiredTime * 0.5) {
        showError('Trening za krótki! Minimum 50% czasu.');
        setActiveWorkout(null);
        setScreen('home');
        return;
      }

      const updatedBets = activeBets.map(b => 
        b.id === bet.id 
          ? { ...b, completedDays: [...(b.completedDays || []), new Date().toISOString()] } 
          : b
      );
      setActiveBets(updatedBets);

      const totalReward = (bet.difficultyData?.calculatedReward || bet.stake) + (cameraVerification ? 10 : 0);
      setUserPoints(userPoints + totalReward);
      setStreak(streak + 1);
      setHistory([
        { 
          date: new Date().toISOString(), 
          exercise: bet.exerciseName, 
          reward: totalReward, 
          time: workoutTime 
        }, 
        ...history
      ]);

      showError(`✓ Ukończono! +${totalReward} pkt`);
    } else if (bet.type === 'plan' || bet.type === 'custom') {
      const requiredTime = 300;
      if (workoutTime < requiredTime * 0.5) {
        showError('Trening za krótki!');
        setActiveWorkout(null);
        setScreen('home');
        return;
      }

      const updatedBets = activeBets.map(b =>
        b.id === bet.id
          ? { ...b, completedSessions: [...(b.completedSessions || []), new Date().toISOString()] }
          : b
      );
      setActiveBets(updatedBets);

      const totalReward = (bet.planData?.reward || bet.stake * 1.5) + (cameraVerification ? 10 : 0);
      setUserPoints(userPoints + totalReward);
      setStreak(streak + 1);
      setHistory([
        {
          date: new Date().toISOString(),
          exercise: bet.planName,
          reward: totalReward,
          time: workoutTime
        },
        ...history
      ]);

      showError(`✓ Ukończono! +${totalReward} pkt`);
    }
    
    setActiveWorkout(null);
    setScreen('home');
  };

  const abandonWorkout = () => {
    const bet = activeWorkout;
    const penalty = Math.floor(bet.stake / 2);
    
    setUserPoints(Math.max(0, userPoints - penalty));
    setStreak(0);
    setActiveBets(activeBets.filter(b => b.id !== bet.id));
    
    showError(`Poddałeś się! -${penalty} pkt, stracono serię.`);
    setActiveWorkout(null);
    setScreen('home');
  };

  // SPLASH SCREEN
  if (screen === 'splash') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-600 via-red-600 to-pink-600 flex items-center justify-center">
        <div className="text-center animate-pulse">
          <div className="text-8xl mb-6">💪</div>
          <h1 className="text-6xl font-black text-white mb-3 tracking-tight">
            FitStake
          </h1>
          <p className="text-white text-xl opacity-90 font-semibold">
            Postaw. Trenuj. Wygraj.
          </p>
        </div>
      </div>
    );
  }

  // WELCOME SCREENS
  if (screen === 'welcome') {
    const currentWelcome = welcomeScreens[onboardingStep];
    
    return (
      <div className={`min-h-screen bg-gradient-to-br ${currentWelcome.background} p-4 flex items-center`}>
        <div className="max-w-md mx-auto w-full">
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="text-8xl mb-6 animate-bounce">{currentWelcome.icon}</div>
              <h1 className="text-4xl font-black text-gray-900 mb-3 leading-tight">
                {currentWelcome.title}
              </h1>
              {currentWelcome.subtitle && (
                <p className="text-xl text-orange-600 font-bold mb-4">
                  {currentWelcome.subtitle}
                </p>
              )}
              
              {currentWelcome.description && (
                <p className="text-gray-600 text-lg leading-relaxed whitespace-pre-line">
                  {currentWelcome.description}
                </p>
              )}

              {currentWelcome.steps && (
                <div className="space-y-4 mt-6">
                  {currentWelcome.steps.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-gray-50 rounded-xl p-4">
                      <div className="text-4xl">{step.icon}</div>
                      <p className="text-lg font-bold text-gray-800 text-left">{step.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-2 justify-center mb-6">
              {welcomeScreens.map((_, idx) => (
                <div 
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    idx === onboardingStep ? 'w-8 bg-orange-600' : 'w-2 bg-gray-300'
                  }`}
                />
              ))}
            </div>

            {onboardingStep < welcomeScreens.length - 1 ? (
              <button
                onClick={() => setOnboardingStep(onboardingStep + 1)}
                className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-5 rounded-2xl font-bold text-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2"
              >
                {currentWelcome.action}
                <ArrowRight className="w-6 h-6" />
              </button>
            ) : (
              <button
                onClick={() => setScreen('setup')}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-5 rounded-2xl font-bold text-xl hover:shadow-2xl transition-all"
              >
                {currentWelcome.action} 🚀
              </button>
            )}

            {onboardingStep > 0 && (
              <button
                onClick={() => setOnboardingStep(onboardingStep - 1)}
                className="w-full mt-3 text-gray-500 text-sm py-2"
              >
                ← Wróć
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // SETUP SCREEN (name + frequency + mode)
  if (screen === 'setup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-600 p-4">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <h2 className="text-3xl font-black text-gray-900 mb-2">Poznajmy się!</h2>
            <p className="text-gray-600 mb-8">Kilka szybkich pytań...</p>

            {/* Name */}
            <div className="mb-6">
              <label className="font-bold text-gray-800 mb-2 block">Jak masz na imię?</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Twoje imię"
                className="w-full border-2 border-gray-200 rounded-xl p-4 text-lg focus:border-orange-500 outline-none"
              />
            </div>

            {/* Frequency */}
            <div className="mb-6">
              <label className="font-bold text-gray-800 mb-3 block">Jak często chcesz ćwiczyć?</label>
              <div className="space-y-2">
                {[
                  {v:2, l:'2x w tygodniu', desc:'Start z lekkością', emoji:'🌱'},
                  {v:3, l:'3x w tygodniu', desc:'Złoty środek', emoji:'⭐'},
                  {v:5, l:'5x w tygodniu', desc:'Ambitny plan', emoji:'🔥'},
                  {v:7, l:'Codziennie', desc:'Maksimum', emoji:'💎'}
                ].map(f => (
                  <button 
                    key={f.v} 
                    onClick={() => setUserFrequency(f.v)}
                    className={`w-full border-2 rounded-xl p-4 transition-all text-left ${
                      userFrequency === f.v 
                        ? 'border-orange-600 bg-orange-50 shadow-md' 
                        : 'border-gray-200 hover:border-orange-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{f.emoji}</span>
                      <div>
                        <p className="font-bold text-gray-800">{f.l}</p>
                        <p className="text-sm text-gray-500">{f.desc}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Mode */}
            <div className="mb-8">
              <label className="font-bold text-gray-800 mb-3 block">Wybierz tryb gry</label>
              <div className="space-y-2">
                {[
                  {
                    id:'planned',
                    icon:'📅',
                    name:'PLANNED',
                    desc:'Ty kontrolujesz kalendarz',
                    bonus:'Stabilność',
                    details: 'Wybierasz dni i godziny'
                  },
                  {
                    id:'attack',
                    icon:'⚡',
                    name:'ATTACK',
                    desc:'System Cię zaskakuje',
                    bonus:'+30% punktów!',
                    details: 'Tylko godziny, losowe dni'
                  }
                ].map(m => (
                  <button 
                    key={m.id} 
                    onClick={() => setUserMode(m.id)}
                    className={`w-full border-2 rounded-xl p-4 text-left transition-all ${
                      userMode === m.id 
                        ? 'border-orange-600 bg-orange-50 shadow-md' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{m.icon}</span>
                        <div>
                          <p className="font-bold text-lg">{m.name}</p>
                          <p className="text-sm text-gray-600">{m.desc}</p>
                          <p className="text-xs text-gray-500 mt-1">{m.details}</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold px-2 py-1 rounded bg-green-100 text-green-700">
                        {m.bonus}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
              
              <div className="mt-4 bg-purple-50 border-2 border-purple-300 rounded-xl p-3">
                <p className="text-xs text-purple-800 font-bold mb-1">💡 PRO TIP</p>
                <p className="text-xs text-purple-700">
                  Połącz oba tryby dla maksymalnych efektów! PLANNED (stabilność) + ATTACK (spontan) = najlepsza strategia! 🏆
                </p>
              </div>
            </div>

            <button 
              onClick={() => {
                if (!userName.trim()) return showError('Podaj imię!');
                if (!userFrequency) return showError('Wybierz częstotliwość!');
                if (!userMode) return showError('Wybierz tryb!');
                setScreen('home');
              }}
              className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-5 rounded-2xl font-bold text-xl hover:shadow-2xl transition-all"
            >
              Gotowe! 🚀
            </button>
          </div>
        </div>
      </div>
    );
  }

  // HOME SCREEN
  if (screen === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-600 p-4">
        <div className="max-w-md mx-auto">
          {errorMessage && (
            <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-lg shadow-lg z-50">
              <p className="font-semibold">{errorMessage}</p>
            </div>
          )}

          <div className="bg-white rounded-2xl p-6 mb-4 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  Cześć{userName ? `, ${userName}` : ''}! 👋
                </h1>
                <div className="flex items-center gap-2">
                  <p className="text-gray-500 text-sm">
                    {userMode === 'planned' && '📅 Zaplanowany'}
                    {userMode === 'attack' && '⚡ Ataku'}
                    
                  </p>
                  <button 
                    onClick={() => setScreen('mode-selection')}
                    className="text-xs text-orange-600 font-semibold px-2 py-1 rounded border border-orange-300 hover:bg-orange-50"
                  >
                    zmień
                  </button>
                  {userFrequency && (
                    <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded font-semibold">
                      🎯 {userFrequency}x/tyg
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 justify-end mb-1">
                  <Trophy className="w-6 h-6 text-yellow-500" />
                  <span className="text-3xl font-bold text-gray-800">{userPoints}</span>
                </div>
                <p className="text-xs text-gray-500">punktów</p>
                {premiumPoints > 0 && <p className="text-xs text-purple-600 font-semibold">👑 Premium</p>}
              </div>
            </div>
            
            {streak > 0 && (
              <div className="flex items-center gap-2 bg-orange-50 rounded-lg p-3">
                <Flame className="w-5 h-5 text-orange-500" />
                <span className="font-semibold text-gray-700">Seria: {streak} dni! 🔥</span>
              </div>
            )}
          </div>

          {premiumPoints === 0 && (
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 mb-4 shadow-lg text-white">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Odblokuj Premium
              </h3>
              <p className="text-sm opacity-90 mb-3">Więcej planów, custom creator!</p>
              <button 
                onClick={() => {
                  if (userPoints >= 500) {
                    setUserPoints(userPoints - 500);
                    setPremiumPoints(500);
                    showError('🎉 Premium odblokowane!');
                  } else {
                    showError('Potrzebujesz 500 punktów!');
                  }
                }} 
                className="w-full bg-white text-purple-600 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
              >
                Odblokuj za 500 punktów
              </button>
            </div>
          )}

          <div className="bg-white rounded-2xl p-6 mb-4 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Target className="w-6 h-6 text-orange-600" />
                Twoje zakłady
              </h2>
              {activeBets.length > 0 && (
                <button
                  onClick={() => setScreen('all-bets')}
                  className="text-sm bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-bold hover:bg-orange-200 transition-colors"
                >
                  Zobacz wszystkie
                </button>
              )}
            </div>
            
            {activeBets.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-2">Nie masz aktywnych zakładów</p>
                <p className="text-sm text-gray-400 mb-4">Czas założyć pierwszy! 💪</p>
                <p className="text-xs text-blue-600 font-semibold">
                  💡 Po założeniu - sprawdzaj "Wszystkie zakłady" w menu poniżej
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {activeBets.filter(bet => bet.mode === userMode).slice(0, 2).map(bet => {
                  const progress = bet.type === 'single' 
                    ? ((bet.completedDays?.length || 0) / bet.totalDays * 100)
                    : ((bet.completedSessions?.length || 0) / bet.totalSessions * 100);
                  
                  return (
                    <div 
                      key={bet.id} 
                      className="border-2 border-gray-200 rounded-xl p-4 hover:border-orange-500 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-bold text-gray-800">
                            {bet.type === 'single' ? bet.exerciseName : bet.planName}
                          </p>
                          {bet.type === 'single' && (
                            <p className="text-sm text-gray-600">
                              {bet.difficultyData.reps} powtórzeń
                            </p>
                          )}
                          <div className="flex flex-wrap gap-2 mt-2">
                            <p className="text-xs font-semibold bg-orange-100 text-orange-700 px-2 py-1 rounded">
                              {bet.mode === 'planned' && '📅 Zaplanowany'}
                              {bet.mode === 'attack' && '⚡ Ataku (+30%)'}
                            </p>
                            {bet.verificationMode && (
                              <p className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded">
                                🤝 Zaufanie
                              </p>
                            )}
                            {bet.timeWindow && (
                              <p className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-1 rounded">
                                🕐 {bet.timeWindow}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-orange-600">{bet.stake}</p>
                          <p className="text-xs text-gray-500">pkt</p>
                        </div>
                      </div>
                      
                      <div className="mb-3">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {bet.type === 'single' 
                            ? `${bet.completedDays?.length || 0}/${bet.totalDays} dni`
                            : `${bet.completedSessions?.length || 0}/${bet.totalSessions} sesji`
                          }
                        </p>
                      </div>

                      <button 
                        onClick={() => startWorkout(bet)}
                        className="w-full bg-orange-600 text-white py-2 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
                      >
                        {bet.mode === 'attack' ? '⚡ Przyjmij atak!' : 'Rozpocznij'}
                      </button>
                    </div>
                  );
                })}
                
                {activeBets.filter(bet => bet.mode !== userMode).length > 0 && (
                  <div className="bg-purple-50 border-2 border-purple-400 rounded-xl p-3">
                    <p className="text-sm text-purple-800 text-center font-bold mb-1">
                      🏆 COMBO ACTIVE!
                    </p>
                    <p className="text-xs text-purple-700 text-center mb-2">
                      Masz {activeBets.filter(bet => bet.mode !== userMode).length} zakład(ów) w innym trybie. Świetnie!
                    </p>
                    <button
                      onClick={() => setScreen('all-bets')}
                      className="w-full bg-purple-200 text-purple-800 py-2 rounded-lg font-semibold hover:bg-purple-300 transition-colors text-sm flex items-center justify-center gap-1"
                    >
                      <Target className="w-4 h-4" />
                      Zobacz wszystkie
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="space-y-3">
            <button 
              onClick={() => {
                const activeModes = [...new Set(activeBets.map(b => b.mode))];
                const maxModes = premiumPoints > 0 ? 3 : 2;
                if (activeModes.length >= maxModes && !activeModes.includes(userMode)) {
                  return showError(`Limit trybów! Używasz już ${activeModes.length} różnych.`);
                }
                setScreen('workout-type');
              }} 
              className="w-full bg-white text-orange-600 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
            >
              + Nowy zakład
            </button>
            
            <button 
              onClick={() => setScreen('all-bets')}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 relative"
            >
              <Target className="w-5 h-5" />
              Wszystkie zakłady
              {activeBets.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full min-w-[24px] text-center">
                  {activeBets.length}
                </span>
              )}
            </button>
            
            <button 
              onClick={() => setScreen('stats')}
              className="w-full bg-gray-800 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <TrendingUp className="w-5 h-5" />
              Statystyki
            </button>

            <button 
              onClick={() => {
                setUserPoints(userPoints + 500);
                showError('🎁 +500 punktów dodane!');
              }}
              className="w-full bg-purple-100 text-purple-600 py-3 rounded-xl font-semibold hover:bg-purple-200 transition-all text-sm"
            >
              🎁 +500 pkt (TEST)
            </button>

            <button 
              onClick={() => {
                if (window.confirm('Na pewno chcesz zresetować aplikację? Stracisz wszystkie dane!')) {
                  setUserPoints(100);
                  setPremiumPoints(0);
                  setActiveBets([]);
                  setHistory([]);
                  setStreak(0);
                  setUserMode(null);
                  setUserFrequency(null);
                  setUserName('');
                  setWorkoutType(null);
                  setSelectedExercise(null);
                  setSelectedPlan(null);
                  setSelectedDifficulty(null);
                  setBetConfig({ stake: 20, days: [], timeStart: '16:00', timeEnd: '20:00', verificationMode: null });
                  setCustomPlanName('');
                  setCustomPlanFrequency(3);
                  setCustomPlanExercises([]);
                  setOnboardingStep(0);
                  setActiveWorkout(null);
                  setWorkoutTime(0);
                  setCameraVerification(false);
                  setErrorMessage(null);
                  setScreen('splash');
                }
              }}
              className="w-full bg-red-100 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-200 transition-all text-sm"
            >
              🔄 Reset aplikacji
            </button>
          </div>
        </div>
      </div>
    );
  }

  // WORKOUT TYPE
  if (screen === 'workout-type') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-600 p-4">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <button onClick={() => setScreen('home')} className="text-gray-600 mb-4">← Wróć</button>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Wybierz typ</h2>
            
            {userMode === 'attack' && (
              <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4 mb-4">
                <p className="text-sm text-yellow-800 font-bold mb-1">⚡ Tryb ATTACK</p>
                <p className="text-xs text-yellow-700">
                  Tylko pojedyncze ćwiczenia (5-15 min) - łatwe do wykonania spontanicznie!
                </p>
              </div>
            )}
            
            <div className="space-y-4">
              <button 
                onClick={() => { 
                  setWorkoutType('single'); 
                  setScreen('new-bet'); 
                }}
                className="w-full border-2 border-gray-200 rounded-xl p-6 hover:border-orange-500 transition-colors text-left"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-2">💪 Pojedyncze ćwiczenie</h3>
                <p className="text-gray-600">Wybierz jedno ćwiczenie i poziom</p>
                <p className="text-sm text-orange-600 font-semibold mt-2">
                  ⏱️ 5-15 minut • Idealne do ATTACK
                </p>
              </button>
              
              {userMode !== 'attack' && (
                <button 
                  onClick={() => { 
                    setWorkoutType('plan'); 
                    setScreen('new-bet'); 
                  }}
                  className="w-full border-2 border-orange-500 rounded-xl p-6 hover:border-orange-600 transition-colors text-left bg-orange-50"
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-2">🔥 Plan treningowy</h3>
                  <p className="text-gray-600">Wielodniowa struktura</p>
                  <p className="text-sm text-orange-600 font-semibold mt-2">
                    ⏱️ 30-60 minut • Dla PLANNED
                  </p>
                </button>
              )}
            </div>
            
            {userMode === 'attack' && (
              <div className="mt-6 bg-blue-50 border-2 border-blue-300 rounded-xl p-4">
                <p className="text-sm text-blue-800 font-bold mb-2">💡 Chcesz też plany?</p>
                <p className="text-xs text-blue-700 mb-3">
                  Załóż dodatkowy zakład w trybie PLANNED! Możesz mieć zakłady w obu trybach jednocześnie.
                </p>
                <button
                  onClick={() => setScreen('home')}
                  className="w-full bg-blue-500 text-white py-2 rounded-lg text-sm font-bold hover:bg-blue-600 transition"
                >
                  Zobacz "Zmień tryb" na stronie głównej
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // NEW BET (simplified for brevity - same as before)
  if (screen === 'new-bet') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-600 p-4 overflow-y-auto">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <button onClick={() => setScreen('workout-type')} className="text-gray-600 mb-4">← Wróć</button>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {workoutType === 'single' ? 'Pojedyncze ćwiczenie' : 'Plan treningowy'}
            </h2>

            {workoutType === 'single' && !selectedExercise && (
              <div className="space-y-3">
                {Object.entries(exercises).map(([key, ex]) => (
                  <button 
                    key={key} 
                    onClick={() => setSelectedExercise(key)}
                    className="w-full border-2 border-gray-200 rounded-xl p-4 hover:border-orange-500 transition-colors text-left flex items-center gap-3"
                  >
                    <span className="text-4xl">{ex.icon}</span>
                    <span className="text-xl font-bold">{ex.name}</span>
                  </button>
                ))}
              </div>
            )}

            {workoutType === 'single' && selectedExercise && !selectedDifficulty && (
              <div className="space-y-3">
                <button onClick={() => setSelectedExercise(null)} className="text-gray-600 mb-2 text-sm">← Zmień</button>
                {Object.entries(exercises[selectedExercise].difficulties).map(([level, data]) => (
                  <button 
                    key={level} 
                    onClick={() => { 
                      setSelectedDifficulty(level); 
                      setBetConfig({...betConfig, stake: data.defaultStake}); 
                    }}
                    className="w-full border-2 border-gray-200 rounded-xl p-4 hover:border-orange-500 transition-colors"
                  >
                    <div className="flex justify-between">
                      <div>
                        <p className="font-bold">{level === 'easy' ? '🟢 Łatwy' : level === 'medium' ? '🟡 Średni' : '🔴 Trudny'}</p>
                        <p className="text-sm text-gray-600">{data.reps} powtórzeń</p>
                      </div>
                      <p className="text-2xl font-bold text-orange-600">{data.defaultStake}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {workoutType === 'single' && selectedExercise && selectedDifficulty && (
              <div>
                <button onClick={() => setSelectedDifficulty(null)} className="text-gray-600 mb-4 text-sm">← Zmień poziom</button>
                
                <div className="mb-4">
                  <label className="font-semibold mb-2 block">Stawka: {betConfig.stake} pkt</label>
                  <input 
                    type="range"
                    min={exercises[selectedExercise].difficulties[selectedDifficulty].minStake}
                    max={exercises[selectedExercise].difficulties[selectedDifficulty].maxStake}
                    step="5" 
                    value={betConfig.stake}
                    onChange={(e) => setBetConfig({...betConfig, stake: parseInt(e.target.value)})}
                    className="w-full" 
                  />
                  
                  <div className="mt-3 bg-green-50 border-2 border-green-200 rounded-lg p-3">
                    <div className="flex justify-between">
                      <span className="text-sm font-semibold">💰 Nagroda:</span>
                      <span className="text-2xl font-bold text-green-600">
                        {Math.round(betConfig.stake * exercises[selectedExercise].difficulties[selectedDifficulty].multiplier * 
                          (userMode === 'attack' ? 1.3 : 1.0))} pkt
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="font-semibold mb-2 block">Weryfikacja:</label>
                  <button
                    onClick={() => setBetConfig({...betConfig, verificationMode: 'trust'})}
                    className={`w-full border-2 rounded-xl p-3 text-left ${
                      betConfig.verificationMode === 'trust' ? 'border-green-500 bg-green-50' : 'border-gray-200'
                    }`}
                  >
                    🤝 ZAUFANIE (dostępne)
                  </button>
                </div>

                {userMode === 'attack' && (
                  <div className="mb-4">
                    <label className="font-semibold mb-2 block">⚡ Przedział godzin dla ataków:</label>
                    <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4">
                      <p className="text-sm text-yellow-800 mb-3 font-semibold">
                        🎲 System losowo wybierze momenty w tym przedziale
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-yellow-700 block mb-1 font-semibold">Od:</label>
                          <input
                            type="time"
                            value={betConfig.timeStart}
                            onChange={(e) => setBetConfig({...betConfig, timeStart: e.target.value})}
                            className="w-full border-2 border-yellow-300 rounded-lg p-2 text-sm focus:border-yellow-500 outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-yellow-700 block mb-1 font-semibold">Do:</label>
                          <input
                            type="time"
                            value={betConfig.timeEnd}
                            onChange={(e) => setBetConfig({...betConfig, timeEnd: e.target.value})}
                            className="w-full border-2 border-yellow-300 rounded-lg p-2 text-sm focus:border-yellow-500 outline-none"
                          />
                        </div>
                      </div>
                      <p className="text-xs text-yellow-700 mt-2 text-center font-semibold">
                        ⚡ Gotowy na spontaniczne wyzwania!
                      </p>
                    </div>
                  </div>
                )}

                {(userMode === 'planned') && (
                  <>
                    <div className="mb-4">
                      <label className="font-semibold mb-2 block">Dni:</label>
                      <div className="grid grid-cols-4 gap-2">
                        {['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'].map(day => (
                          <button 
                            key={day} 
                            onClick={() => {
                              const days = betConfig.days.includes(day) 
                                ? betConfig.days.filter(d => d !== day) 
                                : [...betConfig.days, day];
                              setBetConfig({...betConfig, days});
                            }} 
                            className={`py-2 rounded-lg font-semibold text-sm ${
                              betConfig.days.includes(day) ? 'bg-orange-600 text-white' : 'bg-gray-100'
                            }`}
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="font-semibold mb-2 block">Przedział czasowy:</label>
                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs text-gray-600 block mb-1">Od:</label>
                            <input
                              type="time"
                              value={betConfig.timeStart}
                              onChange={(e) => setBetConfig({...betConfig, timeStart: e.target.value})}
                              className="w-full border-2 border-gray-200 rounded-lg p-2 text-sm focus:border-orange-500 outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-gray-600 block mb-1">Do:</label>
                            <input
                              type="time"
                              value={betConfig.timeEnd}
                              onChange={(e) => setBetConfig({...betConfig, timeEnd: e.target.value})}
                              className="w-full border-2 border-gray-200 rounded-lg p-2 text-sm focus:border-orange-500 outline-none"
                            />
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2 text-center">
                          🕐 Będziesz otrzymywać powiadomienia w tym przedziale
                        </p>
                      </div>
                    </div>
                  </>
                )}

                <button 
                  onClick={createBet}
                  disabled={betConfig.stake > userPoints || ((userMode === 'planned') && betConfig.days.length === 0)}
                  className={`w-full py-4 rounded-xl font-bold text-lg ${
                    betConfig.stake > userPoints ? 'bg-gray-300' : 
                    ((userMode === 'planned') && betConfig.days.length === 0) ? 'bg-gray-300' :
                    'bg-orange-600 text-white hover:bg-orange-700'
                  }`}
                >
                  {betConfig.stake > userPoints ? '❌ Za mało punktów' :
                   ((userMode === 'planned') && betConfig.days.length === 0) ? '⚠️ Wybierz dni' :
                   '🚀 Załóż zakład!'}
                </button>
              </div>
            )}

            {workoutType === 'plan' && !selectedPlan && (
              <div>
                {userFrequency && (
                  <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-3 mb-4">
                    <p className="text-sm text-blue-800 text-center font-semibold">
                      🎯 Twoja deklaracja: {userFrequency}x/tydzień
                    </p>
                    <p className="text-xs text-blue-600 text-center mt-1">
                      Polecane plany są podświetlone
                    </p>
                  </div>
                )}
                
                <div className="space-y-3">
                  {Object.entries(trainingPlans).map(([key, plan]) => {
                    const isLocked = plan.premium && premiumPoints < 500;
                    const isCustom = plan.isCustom;
                    const isRecommended = !isCustom && userFrequency && 
                      Math.abs(plan.sessionsPerWeek - userFrequency) <= 1;
                    
                    return (
                      <button 
                        key={key}
                        disabled={isLocked && !isCustom}
                        onClick={() => {
                          if (isLocked && !isCustom) return showError('Wymaga premium!');
                          if (isCustom) {
                            if (premiumPoints < 500) return showError('Wymaga premium!');
                            setScreen('custom-creator');
                          } else {
                            setSelectedPlan(key);
                          }
                        }}
                        className={`w-full border-2 rounded-xl p-4 text-left transition-all ${
                          isCustom ? 'border-purple-400 bg-purple-50 hover:border-purple-500' : 
                          isRecommended ? 'border-green-400 bg-green-50 hover:border-green-500 shadow-md' :
                          isLocked ? 'opacity-60 border-gray-300 cursor-not-allowed' : 
                          'border-gray-200 hover:border-orange-500 hover:shadow-md'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex gap-3 flex-1">
                            <span className="text-4xl">{plan.icon}</span>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-bold text-lg">{plan.name}</h3>
                                {isRecommended && (
                                  <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full font-bold animate-pulse">
                                    ✨ DLA CIEBIE
                                  </span>
                                )}
                                {plan.premium && (
                                  <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full font-bold">
                                    {isLocked ? '🔒 Premium' : '👑'}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-gray-600 mb-2">{plan.description}</p>
                              {!isCustom && (
                                <div className="flex gap-3 text-xs text-gray-500">
                                  <span>📅 {plan.sessionsPerWeek}x/tyg</span>
                                  <span>⏱️ {plan.duration}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        {!isCustom && plan.workouts && (
                          <div className="bg-gray-50 rounded-lg p-2 mb-2 text-xs">
                            <p className="text-gray-700 font-semibold mb-1">Ćwiczenia:</p>
                            {plan.workouts.slice(0, 3).map((w, i) => (
                              <p key={i} className="text-gray-600">
                                • {w.name}: {w.reps || w.time} {w.sets && `× ${w.sets} serie`}
                              </p>
                            ))}
                            {plan.workouts.length > 3 && (
                              <p className="text-gray-500 italic mt-1">+ więcej...</p>
                            )}
                          </div>
                        )}
                        
                        {!isCustom && (
                          <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-orange-600">{plan.stake} pkt</span>
                              <span className="text-gray-400">→</span>
                              <span className="text-sm text-green-600 font-bold">{plan.reward} pkt</span>
                            </div>
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">
                              +{Math.round((plan.reward / plan.stake - 1) * 100)}%
                            </span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {workoutType === 'plan' && selectedPlan && trainingPlans[selectedPlan] && (
              <div>
                <button onClick={() => setSelectedPlan(null)} className="text-gray-600 mb-4 text-sm flex items-center gap-1">
                  ← Zmień plan
                </button>
                
                <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-5 mb-6 border-2 border-orange-200">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-5xl">{trainingPlans[selectedPlan].icon}</span>
                    <div>
                      <h3 className="font-black text-xl text-gray-900">{trainingPlans[selectedPlan].name}</h3>
                      <p className="text-sm text-gray-600">{trainingPlans[selectedPlan].description}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="bg-white rounded-lg p-2 text-center">
                      <p className="text-xs text-gray-500">Czas</p>
                      <p className="font-bold text-orange-600">{trainingPlans[selectedPlan].duration}</p>
                    </div>
                    <div className="bg-white rounded-lg p-2 text-center">
                      <p className="text-xs text-gray-500">Częstotliwość</p>
                      <p className="font-bold text-orange-600">{trainingPlans[selectedPlan].sessionsPerWeek}x/tyg</p>
                    </div>
                    <div className="bg-white rounded-lg p-2 text-center">
                      <p className="text-xs text-gray-500">Sesje</p>
                      <p className="font-bold text-orange-600">{trainingPlans[selectedPlan].sessionsPerWeek * 4}</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-3">
                    <p className="font-bold text-sm text-gray-900 mb-2">📋 Zawartość treningu:</p>
                    <div className="space-y-1">
                      {trainingPlans[selectedPlan].workouts.map((w, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <span className="text-orange-600">•</span>
                          <span className="font-semibold text-gray-800">{w.name}:</span>
                          <span className="text-gray-600">{w.reps || w.time}</span>
                          {w.sets && <span className="text-gray-500">× {w.sets} serie</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 border-2 border-green-500 rounded-xl p-4 mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-gray-700">Stawka:</span>
                    <span className="text-2xl font-black text-orange-600">{trainingPlans[selectedPlan].stake} pkt</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-gray-700">Potencjalna nagroda:</span>
                    <span className="text-2xl font-black text-green-600">
                      {Math.round(trainingPlans[selectedPlan].reward * 
                        (userMode === 'attack' ? 1.3 : 1.0))} pkt
                    </span>
                  </div>
                  <div className="mt-2 pt-2 border-t border-green-200">
                    <p className="text-xs text-green-700 text-center">
                      Mnożnik trybu {userMode === 'attack' ? '⚡ ATTACK (+30%)' : 
                                      
                                     '📅 PLANNED (x1)'}
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="font-semibold mb-2 block">Weryfikacja:</label>
                  <button
                    onClick={() => setBetConfig({...betConfig, verificationMode: 'trust'})}
                    className={`w-full border-2 rounded-xl p-3 text-left ${
                      betConfig.verificationMode === 'trust' ? 'border-green-500 bg-green-50' : 'border-gray-200'
                    }`}
                  >
                    🤝 ZAUFANIE (dostępne)
                  </button>
                </div>

                {(userMode === 'planned') && (
                  <>
                    <div className="mb-4">
                      <label className="font-semibold mb-2 block text-gray-800">
                        Wybierz {trainingPlans[selectedPlan].sessionsPerWeek} dni treningowych:
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'].map(day => (
                          <button 
                            key={day} 
                            onClick={() => {
                              const days = betConfig.days.includes(day) 
                                ? betConfig.days.filter(d => d !== day) 
                                : betConfig.days.length < trainingPlans[selectedPlan].sessionsPerWeek 
                                  ? [...betConfig.days, day] 
                                  : betConfig.days;
                              setBetConfig({...betConfig, days});
                            }} 
                            className={`py-3 rounded-lg font-semibold text-sm transition-all ${
                              betConfig.days.includes(day) 
                                ? 'bg-orange-600 text-white shadow-md' 
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                      <p className="text-xs text-gray-500 mt-2 text-center">
                        Wybrano: {betConfig.days.length}/{trainingPlans[selectedPlan].sessionsPerWeek}
                      </p>
                    </div>

                    <div className="mb-4">
                      <label className="font-semibold mb-2 block text-gray-800">Przedział czasowy:</label>
                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs text-gray-600 block mb-1">Od:</label>
                            <input
                              type="time"
                              value={betConfig.timeStart}
                              onChange={(e) => setBetConfig({...betConfig, timeStart: e.target.value})}
                              className="w-full border-2 border-gray-200 rounded-lg p-2 text-sm focus:border-orange-500 outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-gray-600 block mb-1">Do:</label>
                            <input
                              type="time"
                              value={betConfig.timeEnd}
                              onChange={(e) => setBetConfig({...betConfig, timeEnd: e.target.value})}
                              className="w-full border-2 border-gray-200 rounded-lg p-2 text-sm focus:border-orange-500 outline-none"
                            />
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2 text-center">
                          🕐 Będziesz otrzymywać powiadomienia w tym przedziale
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {userMode === 'attack' && (
                  <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4 mb-4">
                    <p className="text-sm text-yellow-800 text-center font-semibold">
                      ⚡ Tryb ATTACK: Będziesz otrzymywać losowe wyzwania w ciągu dnia!
                    </p>
                  </div>
                )}

                <button 
                  onClick={createBet}
                  disabled={
                    ((userMode === 'planned') && 
                     betConfig.days.length !== trainingPlans[selectedPlan].sessionsPerWeek) ||
                    userPoints < trainingPlans[selectedPlan].stake
                  }
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                    ((userMode === 'planned') && 
                     betConfig.days.length !== trainingPlans[selectedPlan].sessionsPerWeek) ||
                    userPoints < trainingPlans[selectedPlan].stake
                      ? 'bg-gray-300 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-orange-600 to-red-600 text-white hover:shadow-xl'
                  }`}
                >
                  {userPoints < trainingPlans[selectedPlan].stake 
                    ? '❌ Za mało punktów' 
                    : ((userMode === 'planned') && 
                       betConfig.days.length !== trainingPlans[selectedPlan].sessionsPerWeek)
                      ? `Wybierz ${trainingPlans[selectedPlan].sessionsPerWeek} dni`
                      : '🚀 Załóż zakład!'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // CUSTOM CREATOR
  if (screen === 'custom-creator') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-pink-600 p-4 overflow-y-auto">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <button onClick={() => {
              setScreen('new-bet');
              setCustomPlanName('');
              setCustomPlanExercises([]);
              setCustomPlanFrequency(3);
            }} className="text-gray-600 mb-4 flex items-center gap-1">
              ← Wróć
            </button>
            
            <div className="text-center mb-6">
              <div className="text-6xl mb-3">🎨</div>
              <h2 className="text-3xl font-black text-gray-900 mb-2">Kreator Planu</h2>
              <p className="text-gray-600">Zbuduj idealny plan dla siebie</p>
            </div>

            <div className="mb-5">
              <label className="font-bold text-gray-800 mb-2 block">1️⃣ Nazwa planu:</label>
              <input
                type="text"
                value={customPlanName}
                onChange={(e) => setCustomPlanName(e.target.value)}
                placeholder="np. Mój Letni Challenge"
                maxLength={30}
                className="w-full border-2 border-gray-200 rounded-xl p-4 focus:border-purple-500 outline-none text-lg"
              />
              {customPlanName && (
                <p className="text-xs text-gray-500 mt-1">{customPlanName.length}/30 znaków</p>
              )}
            </div>

            <div className="mb-5">
              <label className="font-bold text-gray-800 mb-2 block">
                2️⃣ Częstotliwość: <span className="text-purple-600">{customPlanFrequency}x/tydzień</span>
              </label>
              <input
                type="range"
                min="2"
                max="7"
                value={customPlanFrequency}
                onChange={(e) => setCustomPlanFrequency(parseInt(e.target.value))}
                className="w-full h-3 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>2x</span>
                <span>3x</span>
                <span>4x</span>
                <span>5x</span>
                <span>6x</span>
                <span>7x</span>
              </div>
            </div>

            <div className="mb-5">
              <label className="font-bold text-gray-800 mb-2 block">3️⃣ Ćwiczenia:</label>
              
              {customPlanExercises.length === 0 ? (
                <div className="bg-purple-50 border-2 border-dashed border-purple-300 rounded-xl p-6 text-center mb-3">
                  <p className="text-gray-500 text-sm">Nie dodano jeszcze żadnych ćwiczeń</p>
                  <p className="text-gray-400 text-xs mt-1">Kliknij "Dodaj ćwiczenie" poniżej</p>
                </div>
              ) : (
                <div className="space-y-2 mb-3">
                  {customPlanExercises.map((ex, i) => (
                    <div key={i} className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-purple-700">#{i + 1}</span>
                            <p className="font-bold text-gray-900">{ex.name}</p>
                          </div>
                          <div className="flex gap-3 text-sm text-gray-600">
                            <span className="bg-white px-2 py-1 rounded font-semibold">
                              📊 {ex.reps} rep
                            </span>
                            <span className="bg-white px-2 py-1 rounded font-semibold">
                              ✕ {ex.sets} {ex.sets === '1' ? 'seria' : 'serie'}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => setCustomPlanExercises(customPlanExercises.filter((_, idx) => idx !== i))}
                          className="ml-2 p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              <button
                onClick={() => {
                  const name = prompt('Nazwa ćwiczenia (np. Pompki):');
                  if (!name || !name.trim()) return;
                  const reps = prompt('Ile powtórzeń? (np. 20 lub "30 sec"):');
                  if (!reps || !reps.trim()) return;
                  const sets = prompt('Ile serii? (domyślnie: 3)') || '3';
                  setCustomPlanExercises([...customPlanExercises, { 
                    name: name.trim(), 
                    reps: reps.trim(), 
                    sets: sets.trim() 
                  }]);
                }}
                className="w-full border-2 border-dashed border-purple-400 rounded-xl p-4 hover:border-purple-600 hover:bg-purple-50 flex items-center justify-center gap-2 text-purple-700 font-bold transition-all"
              >
                <Plus className="w-5 h-5" />
                Dodaj ćwiczenie
              </button>
            </div>

            <div className="mb-5">
              <label className="font-bold text-gray-800 mb-2 block">4️⃣ Stawka zakładu:</label>
              <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4 mb-2">
                <div className="text-center mb-3">
                  <span className="text-4xl font-black text-orange-600">{betConfig.stake}</span>
                  <span className="text-xl text-gray-600 ml-2">punktów</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="150"
                  step="10"
                  value={betConfig.stake}
                  onChange={(e) => setBetConfig({...betConfig, stake: parseInt(e.target.value)})}
                  className="w-full h-3 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>20</span>
                  <span>80</span>
                  <span>150</span>
                </div>
              </div>
              <div className="bg-green-50 border-2 border-green-400 rounded-lg p-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-700">Potencjalna nagroda:</span>
                  <span className="text-2xl font-black text-green-600">
                    {Math.round(betConfig.stake * 1.8 * 
                      (userMode === 'attack' ? 1.3 : 1.0))} pkt
                  </span>
                </div>
              </div>
            </div>

            {(userMode === 'planned') && (
              <>
                <div className="mb-5">
                  <label className="font-bold text-gray-800 mb-2 block">
                    5️⃣ Dni treningowe ({customPlanFrequency}x):
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'].map(day => (
                      <button
                        key={day}
                        onClick={() => {
                          const days = betConfig.days.includes(day) ? betConfig.days.filter(d => d !== day) :
                            betConfig.days.length < customPlanFrequency ? [...betConfig.days, day] : betConfig.days;
                          setBetConfig({...betConfig, days});
                        }}
                        className={`py-3 rounded-lg text-sm font-bold transition-all ${
                          betConfig.days.includes(day) 
                            ? 'bg-purple-600 text-white shadow-md' 
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-2 text-center">
                    Wybrano: {betConfig.days.length}/{customPlanFrequency}
                  </p>
                </div>

                <div className="mb-5">
                  <label className="font-bold text-gray-800 mb-2 block">6️⃣ Przedział czasowy:</label>
                  <div className="bg-purple-50 rounded-xl p-4 border-2 border-purple-200">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-purple-700 block mb-1 font-semibold">Od:</label>
                        <input
                          type="time"
                          value={betConfig.timeStart}
                          onChange={(e) => setBetConfig({...betConfig, timeStart: e.target.value})}
                          className="w-full border-2 border-purple-200 rounded-lg p-2 text-sm focus:border-purple-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-purple-700 block mb-1 font-semibold">Do:</label>
                        <input
                          type="time"
                          value={betConfig.timeEnd}
                          onChange={(e) => setBetConfig({...betConfig, timeEnd: e.target.value})}
                          className="w-full border-2 border-purple-200 rounded-lg p-2 text-sm focus:border-purple-500 outline-none"
                        />
                      </div>
                    </div>
                    <p className="text-xs text-purple-600 mt-2 text-center font-semibold">
                      🕐 Powiadomienia: {betConfig.timeStart} - {betConfig.timeEnd}
                    </p>
                  </div>
                </div>
              </>
            )}

            <button
              onClick={() => {
                setWorkoutType('custom');
                createBet();
              }}
              disabled={
                !customPlanName.trim() || 
                customPlanExercises.length === 0 || 
                betConfig.stake > userPoints ||
                ((userMode === 'planned') && 
                 betConfig.days.length !== customPlanFrequency)
              }
              className={`w-full py-5 rounded-xl font-bold text-xl transition-all ${
                !customPlanName.trim() || 
                customPlanExercises.length === 0 || 
                betConfig.stake > userPoints ||
                ((userMode === 'planned') && 
                 betConfig.days.length !== customPlanFrequency)
                  ? 'bg-gray-300 cursor-not-allowed text-gray-500' 
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-2xl'
              }`}
            >
              {!customPlanName.trim() ? '⚠️ Podaj nazwę' :
               customPlanExercises.length === 0 ? '⚠️ Dodaj ćwiczenia' :
               betConfig.stake > userPoints ? '❌ Za mało punktów' :
               ((userMode === 'planned') && 
                betConfig.days.length !== customPlanFrequency) ? `⚠️ Wybierz ${customPlanFrequency} dni` :
               '🚀 Stwórz plan!'}
            </button>

            <div className="mt-4 bg-purple-50 rounded-lg p-3">
              <p className="text-xs text-purple-700 text-center">
                💡 Twój custom plan będzie dostępny przez 4 tygodnie
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // WORKOUT (same as before)
  if (screen === 'workout') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-600 to-emerald-600 p-4 flex items-center">
        <div className="max-w-md mx-auto w-full bg-white rounded-2xl p-8 shadow-lg text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {activeWorkout.exerciseName || activeWorkout.planName}
          </h2>
          
          {activeWorkout.type === 'single' && (
            <p className="text-gray-600 mb-6">Cel: {activeWorkout.difficultyData?.reps} powtórzeń</p>
          )}
          
          <div className="text-7xl font-bold text-green-600 mb-8">{formatTime(workoutTime)}</div>
          
          <button 
            onClick={() => setCameraVerification(!cameraVerification)}
            className={`w-full border-2 rounded-xl p-4 mb-6 flex items-center justify-between ${
              cameraVerification ? 'border-green-500 bg-green-50' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <Camera className={`w-6 h-6 ${cameraVerification ? 'text-green-600' : 'text-gray-400'}`} />
              <div className="text-left">
                <p className="font-semibold">Weryfikacja kamerą</p>
                <p className="text-xs text-gray-600">+10 pkt</p>
              </div>
            </div>
            {cameraVerification && <span className="text-green-600">✓</span>}
          </button>

          <button 
            onClick={completeWorkout} 
            className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg mb-3 hover:bg-green-700"
          >
            ✓ Ukończono!
          </button>
          
          <button 
            onClick={abandonWorkout}
            className="w-full bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700"
          >
            Poddaję się (-{Math.floor(activeWorkout.stake / 2)} pkt)
          </button>
        </div>
      </div>
    );
  }

  // STATS (same as before)
  if (screen === 'stats') {
    const totalWorkouts = history.length;
    const totalPointsEarned = history.reduce((sum, h) => sum + h.reward, 0);

    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-600 p-4 overflow-y-auto">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <button onClick={() => setScreen('home')} className="text-gray-600 mb-4">← Wróć</button>
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Award className="w-7 h-7 text-orange-600" />
              Statystyki
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-4 text-white">
                <Trophy className="w-8 h-8 mb-2" />
                <p className="text-3xl font-bold">{userPoints}</p>
                <p className="text-sm">Punktów</p>
              </div>
              
              <div className="bg-gradient-to-br from-red-500 to-pink-600 rounded-xl p-4 text-white">
                <Flame className="w-8 h-8 mb-2" />
                <p className="text-3xl font-bold">{streak}</p>
                <p className="text-sm">Seria</p>
              </div>
              
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-4 text-white">
                <Target className="w-8 h-8 mb-2" />
                <p className="text-3xl font-bold">{activeBets.length}</p>
                <p className="text-sm">Aktywne</p>
              </div>
              
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-4 text-white">
                <TrendingUp className="w-8 h-8 mb-2" />
                <p className="text-3xl font-bold">{totalWorkouts}</p>
                <p className="text-sm">Ukończone</p>
              </div>
            </div>

            <h3 className="font-bold mb-3">Historia</h3>
            {history.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Brak historii</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {history.slice(0, 10).map((item, i) => (
                  <div key={i} className="border-2 border-gray-100 rounded-lg p-3 flex justify-between">
                    <div>
                      <p className="font-semibold">{item.exercise}</p>
                      <p className="text-xs text-gray-500">{new Date(item.date).toLocaleDateString('pl-PL')}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-green-600 font-bold">+{item.reward}</p>
                      <p className="text-xs text-gray-500">{formatTime(item.time)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button 
            onClick={() => setUserPoints(userPoints + 500)}
            className="w-full bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 mt-3"
          >
            🎁 +500 pkt (TEST)
          </button>

          <button 
            onClick={() => {
              if (window.confirm('Na pewno chcesz zresetować wszystkie dane?')) {
                setUserPoints(100);
                setPremiumPoints(0);
                setActiveBets([]);
                setHistory([]);
                setStreak(0);
                setUserMode(null);
                setUserFrequency(null);
                setUserName('');
                setWorkoutType(null);
                setSelectedExercise(null);
                setSelectedPlan(null);
                setSelectedDifficulty(null);
                setBetConfig({ stake: 20, days: [], timeStart: '16:00', timeEnd: '20:00', verificationMode: null });
                setCustomPlanName('');
                setCustomPlanFrequency(3);
                setCustomPlanExercises([]);
                setOnboardingStep(0);
                setActiveWorkout(null);
                setWorkoutTime(0);
                setCameraVerification(false);
                setErrorMessage(null);
                setScreen('splash');
              }
            }}
            className="w-full bg-gray-800 text-white py-3 rounded-xl font-semibold hover:bg-gray-900 mt-3"
          >
            🔄 Reset aplikacji
          </button>
        </div>
      </div>
    );
  }

  // ALL BETS OVERVIEW
  if (screen === 'all-bets') {
    const betsByMode = {
      planned: activeBets.filter(b => b.mode === 'planned'),
      attack: activeBets.filter(b => b.mode === 'attack')
    };

    const hasCombo = betsByMode.planned.length > 0 && betsByMode.attack.length > 0;

    const renderBetCard = (bet) => {
      const progress = bet.type === 'single' 
        ? ((bet.completedDays?.length || 0) / bet.totalDays * 100)
        : ((bet.completedSessions?.length || 0) / bet.totalSessions * 100);
      
      return (
        <div 
          key={bet.id} 
          className="border-2 border-gray-200 rounded-xl p-4 hover:border-orange-500 transition-colors bg-white"
        >
          <div className="flex justify-between items-start mb-2">
            <div className="flex-1">
              <p className="font-bold text-gray-800">
                {bet.type === 'single' ? bet.exerciseName : bet.planName}
              </p>
              {bet.type === 'single' && (
                <p className="text-sm text-gray-600">
                  {bet.difficultyData.reps} powtórzeń
                </p>
              )}
              {bet.timeWindow && (
                <p className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-1 rounded inline-block mt-2">
                  🕐 {bet.timeWindow}
                </p>
              )}
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-orange-600">{bet.stake}</p>
              <p className="text-xs text-gray-500">pkt</p>
            </div>
          </div>
          
          <div className="mb-3">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {bet.type === 'single' 
                ? `${bet.completedDays?.length || 0}/${bet.totalDays} dni (${Math.round(progress)}%)`
                : `${bet.completedSessions?.length || 0}/${bet.totalSessions} sesji (${Math.round(progress)}%)`
              }
            </p>
          </div>

          <button 
            onClick={() => {
              startWorkout(bet);
            }}
            className="w-full bg-orange-600 text-white py-2 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
          >
            Rozpocznij trening
          </button>
        </div>
      );
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-600 p-4 overflow-y-auto">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-lg mb-4">
            <button onClick={() => setScreen('home')} className="text-gray-600 mb-4 flex items-center gap-1">
              ← Wróć
            </button>
            
            <h2 className="text-3xl font-black text-gray-900 mb-2">Wszystkie zakłady</h2>
            <p className="text-gray-600 mb-4">Przegląd zakładów we wszystkich trybach</p>

            {hasCombo && (
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-4 mb-4 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🏆</span>
                  <h3 className="font-bold">COMBO STRATEGY!</h3>
                </div>
                <p className="text-sm opacity-90">
                  Łączysz PLANNED + ATTACK? To najlepsza strategia! Stabilność treningów + spontaniczne wyzwania = maksymalna motywacja i forma! 🔥
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-blue-600">{betsByMode.planned.length}</p>
                <p className="text-xs text-blue-700 font-semibold">📅 Planned</p>
              </div>
              <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-yellow-600">{betsByMode.attack.length}</p>
                <p className="text-xs text-yellow-700 font-semibold">⚡ Attack</p>
              </div>
            </div>

            <div className="bg-orange-50 border-2 border-orange-300 rounded-xl p-3 mb-4">
              <p className="text-sm text-orange-800 text-center font-semibold">
                💰 Suma zastawionych punktów: <span className="text-lg">{activeBets.reduce((sum, b) => sum + b.stake, 0)}</span>
              </p>
            </div>
          </div>

          {betsByMode.planned.length > 0 && (
            <div className="bg-white rounded-2xl p-6 shadow-lg mb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                📅 Tryb Zaplanowany
                <span className="text-sm bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                  {betsByMode.planned.length}
                </span>
              </h3>
              <p className="text-sm text-gray-600 mb-3">Treningi w wybranych dniach i godzinach</p>
              <div className="space-y-3">
                {betsByMode.planned.map(renderBetCard)}
              </div>
            </div>
          )}

          {betsByMode.attack.length > 0 && (
            <div className="bg-white rounded-2xl p-6 shadow-lg mb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                ⚡ Tryb Ataku
                <span className="text-sm bg-yellow-100 text-yellow-600 px-2 py-1 rounded-full">
                  {betsByMode.attack.length}
                </span>
              </h3>
              <p className="text-sm text-gray-600 mb-3">Losowe wyzwania, +30% punktów</p>
              <div className="space-y-3">
                {betsByMode.attack.map(renderBetCard)}
              </div>
            </div>
          )}

          {activeBets.length === 0 && (
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="text-6xl mb-4">🎯</div>
              <p className="text-xl font-bold text-gray-800 mb-2">Brak aktywnych zakładów</p>
              <p className="text-gray-500 mb-6">Czas rozpocząć swoją przygodę z FitStake!</p>
              <button
                onClick={() => setScreen('home')}
                className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-xl font-bold hover:shadow-xl transition-all text-lg"
              >
                Załóż pierwszy zakład! 🚀
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // MODE SELECTION
  if (screen === 'mode-selection') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-600 p-4">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <button onClick={() => setScreen('home')} className="text-gray-600 mb-4">← Wróć</button>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Zmień tryb</h2>
            <div className="space-y-3">
              {[
                {id:'planned', icon:'📅', name:'PLANNED', desc:'Ty kontrolujesz kalendarz', details:'Wybierasz dni i godziny'},
                {id:'attack', icon:'⚡', name:'ATTACK', desc:'System Cię zaskakuje', details:'Tylko godziny, losowe dni (+30%)'}
              ].map(m => (
                <button 
                  key={m.id} 
                  onClick={() => { setUserMode(m.id); setScreen('home'); }}
                  className={`w-full border-2 rounded-xl p-5 text-left ${
                    userMode === m.id ? 'border-orange-600 bg-orange-50' : 'border-gray-200'
                  }`}
                >
                  <p className="font-bold flex items-center gap-2">
                    <span className="text-2xl">{m.icon}</span>
                    {m.name}
                  </p>
                  <p className="text-sm text-gray-600">{m.desc}</p>
                  <p className="text-xs text-gray-500 mt-1">{m.details}</p>
                  {userMode === m.id && <span className="float-right text-orange-600 text-2xl">✓</span>}
                </button>
              ))}
            </div>
            
            <div className="mt-4 bg-purple-50 border-2 border-purple-300 rounded-xl p-3">
              <p className="text-xs text-purple-800 font-bold mb-1">💡 COMBO STRATEGY</p>
              <p className="text-xs text-purple-700">
                Możesz mieć zakłady w obu trybach jednocześnie! To najlepsza strategia dla maksymalnych efektów.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default FitStakeEnhanced;
