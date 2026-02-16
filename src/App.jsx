import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import OnboardingForm from './components/OnboardingForm';
import ContentPreview from './components/ContentPreview';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [currentStep, setCurrentStep] = useState('landing');
  const [userData, setUserData] = useState(null);
  const [substackData, setSubstackData] = useState(null);

  const handleGetStarted = () => {
    setCurrentStep('onboarding');
  };

  const handleOnboardingComplete = (data) => {
    setUserData(data);
    setCurrentStep('preview');
  };

  const handleSubstackFetch = (data) => {
    setSubstackData(data);
  };

  const handleCompleteSetup = () => {
    setCurrentStep('dashboard');
  };

  const handleBack = () => {
    if (currentStep === 'onboarding') {
      setCurrentStep('landing');
    } else if (currentStep === 'preview') {
      setCurrentStep('onboarding');
    } else if (currentStep === 'dashboard') {
      setCurrentStep('preview');
    }
  };

  return (
    <div className="App">
      {currentStep === 'landing' && (
        <LandingPage onGetStarted={handleGetStarted} />
      )}
      {currentStep === 'onboarding' && (
        <OnboardingForm 
          onComplete={handleOnboardingComplete}
          onBack={handleBack}
          onSubstackFetch={handleSubstackFetch}
        />
      )}
      {currentStep === 'preview' && (
        <ContentPreview 
          userData={userData}
          substackData={substackData}
          onComplete={handleCompleteSetup}
          onBack={handleBack}
        />
      )}
      {currentStep === 'dashboard' && (
        <Dashboard 
          userData={userData}
          substackData={substackData}
          onBack={handleBack}
        />
      )}
    </div>
  );
}

export default App;
