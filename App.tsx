import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import InputForm from './components/InputForm';
import Loader from './components/Loader';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import MainDashboard from './components/dashboards/MainDashboard';
import CropInsightsDashboard from './components/dashboards/CropInsightsDashboard';
import ClimateDashboard from './components/dashboards/ClimateDashboard';
import GrowthOpportunitiesDashboard from './components/dashboards/GrowthOpportunitiesDashboard';
import ImageGeneratorDashboard from './components/dashboards/ImageGeneratorDashboard';
import AIChatDashboard from './components/dashboards/AIChatDashboard';
import { getFarmingRecommendations } from './services/geminiService';
import { FarmInput, AIResponse } from './types';
import FloatingChatButton from './components/FloatingChatButton';

type View = 'dashboard' | 'crop' | 'climate' | 'growth' | 'generator';
export type NavAction = View | 'chat';
export type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<AIResponse | null>(null);
  const [farmInput, setFarmInput] = useState<FarmInput | null>(null);
  const [isAdvancedMode, setIsAdvancedMode] = useState<boolean>(false);
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedTheme = window.localStorage.getItem('theme') as Theme;
      if (storedTheme) return storedTheme;
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });
  
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'dark' ? 'light' : 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const handleGetRecommendations = async (input: FarmInput) => {
    setIsLoading(true);
    setError(null);
    setRecommendations(null);
    setFarmInput(input);
    try {
      const result = await getFarmingRecommendations(input);
      setRecommendations(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const resetForm = () => {
    setRecommendations(null);
    setError(null);
    setFarmInput(null);
    setActiveView('dashboard');
    setIsChatOpen(false);
  }

  const handleNavigation = (view: NavAction) => {
    if (view === 'chat') {
      setIsChatOpen(true);
    } else {
      setActiveView(view);
    }
  };

  const renderView = () => {
    if (!recommendations) return null;

    switch(activeView) {
      case 'dashboard':
        return <MainDashboard data={recommendations} isAdvancedMode={isAdvancedMode} />;
      case 'crop':
        return <CropInsightsDashboard data={recommendations.cropInfo} farmInput={farmInput} />;
      case 'climate':
        return <ClimateDashboard data={recommendations.climateAnalysis} location={farmInput?.location} />;
      case 'growth':
        return <GrowthOpportunitiesDashboard data={recommendations.alternativeCrops} />;
      case 'generator':
        return <ImageGeneratorDashboard farmInput={farmInput} />;
      default:
        return <MainDashboard data={recommendations} isAdvancedMode={isAdvancedMode} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-neutral-100 dark:bg-neutral-900 font-sans text-neutral-800 dark:text-neutral-200">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <div className="flex-grow container mx-auto p-4 md:p-8 flex">
        {recommendations && !isLoading && (
          <Sidebar activeView={activeView} setActiveView={handleNavigation} />
        )}
        <main className="flex-grow">
          <div className={`${recommendations ? 'ml-4' : 'max-w-4xl mx-auto'}`}>
            {!recommendations && !isLoading && (
              <InputForm 
                onSubmit={handleGetRecommendations} 
                isLoading={isLoading}
                isAdvancedMode={isAdvancedMode}
                setIsAdvancedMode={setIsAdvancedMode}
              />
            )}

            {isLoading && (
              <div className="text-center p-16">
                <Loader />
                <p className="mt-4 text-lg text-brand-secondary-dark dark:text-brand-primary-light animate-pulse">
                  Analyzing your farm data...
                </p>
              </div>
            )}

            {error && (
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md shadow-lg" role="alert">
                <p className="font-bold">Error</p>
                <p>{error}</p>
                <button
                  onClick={resetForm}
                  className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                >
                  Try Again
                </button>
              </div>
            )}
            
            {recommendations && !isLoading && (
              <div className="animate-fade-in">
                {renderView()}
                <div className="text-center mt-8">
                  <button
                    onClick={resetForm}
                    className="bg-brand-secondary hover:bg-brand-secondary-dark text-white font-bold py-2 px-6 rounded-lg shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-0.5"
                  >
                    Analyze Another Farm
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
      {recommendations && !isLoading && (
        <FloatingChatButton onClick={() => setIsChatOpen(!isChatOpen)} isOpen={isChatOpen} />
      )}
      {isChatOpen && farmInput && recommendations && (
        <AIChatDashboard
          farmInput={farmInput}
          recommendations={recommendations}
          onClose={() => setIsChatOpen(false)}
        />
      )}
      <Footer />
    </div>
  );
};

export default App;