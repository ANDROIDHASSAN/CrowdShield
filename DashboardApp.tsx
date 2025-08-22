
import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import UploadVideo from './components/UploadVideo';
import AnalysisDashboard from './components/AnalysisDashboard';
import AlertsView from './components/AlertsView';
import AnalyticsView from './components/AnalyticsView';
import SettingsView from './components/SettingsView';
import PlaceholderView from './components/PlaceholderView';
import { generateMockAnalysis } from './services/mockAnalysisService';
import { getAIInsights } from './services/geminiService';
import type { AnalysisResult } from './types';
import LoadingSpinner from './components/LoadingSpinner';

type View = 'upload' | 'dashboard' | 'alerts' | 'analytics' | 'settings';

const DashboardApp: React.FC = () => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<View>('upload');

  const handleFileUpload = useCallback(async (file: File) => {
    setVideoFile(file);
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      setLoadingMessage('Generating realistic crowd simulation...');
      await new Promise(resolve => setTimeout(resolve, 1500));
      const mockData = generateMockAnalysis();
      
      setLoadingMessage('Scanning for disaster signatures...');
      await new Promise(resolve => setTimeout(resolve, 1000));

      setLoadingMessage('Getting AI-powered insights from Gemini...');
      await new Promise(resolve => setTimeout(resolve, 1500));
      const insights = await getAIInsights(mockData);

      setLoadingMessage('Finalizing report...');
      await new Promise(resolve => setTimeout(resolve, 1000));

      setAnalysisResult({ ...mockData, ...insights });
      setActiveView('dashboard'); // Switch to dashboard on success
    } catch (err) {
      console.error("Analysis failed:", err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, []);

  const handleReset = () => {
    if (videoUrl) {
      URL.revokeObjectURL(videoUrl);
    }
    setVideoFile(null);
    setVideoUrl(null);
    setAnalysisResult(null);
    setError(null);
    setIsLoading(false);
    setActiveView('upload');
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-brand-text">
          <LoadingSpinner />
          <p className="mt-4 text-lg font-medium">{loadingMessage}</p>
          <p className="mt-2 text-sm text-brand-light">Please wait, this may take a moment.</p>
        </div>
      );
    }
    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-brand-text bg-brand-secondary p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-brand-red mb-4">Analysis Failed</h2>
          <p className="text-center mb-6">{error}</p>
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-brand-accent text-white font-semibold rounded-lg hover:bg-brand-light transition-colors duration-300"
          >
            Try Again
          </button>
        </div>
      );
    }

  
    if (analysisResult && videoUrl) {
      switch (activeView) {
        case 'dashboard':
          return <AnalysisDashboard result={analysisResult} videoUrl={videoUrl} onReset={handleReset} />;
        case 'alerts':
          return <AlertsView alerts={analysisResult.alerts} onReset={handleReset} />;
        case 'analytics':
          return <AnalyticsView summary={analysisResult.summary} frameData={analysisResult.frameData} onReset={handleReset} />;
        case 'settings':
            return <SettingsView />;
        case 'upload':
             return <UploadVideo onFileUpload={handleFileUpload} />;
        default:
       
          return <AnalysisDashboard result={analysisResult} videoUrl={videoUrl} onReset={handleReset} />;
      }
    }

  
     switch (activeView) {
        case 'upload':
            return <UploadVideo onFileUpload={handleFileUpload} />;
        case 'settings':
            return <SettingsView />;
        default:
               return <PlaceholderView />;
    }
  };

  return (
    <div className="bg-brand-primary min-h-screen text-brand-text font-sans flex">
      <Sidebar 
        activeView={activeView}
        onNavigate={(view) => setActiveView(view as View)}
        analysisComplete={!!analysisResult}
      />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default DashboardApp;