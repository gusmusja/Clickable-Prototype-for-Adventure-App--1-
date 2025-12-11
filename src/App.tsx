import { useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { SmartWatchConnect } from './components/SmartWatchConnect';
import { AvatarSelection } from './components/AvatarSelection';
import { BackstoryScreen } from './components/BackstoryScreen';
import { Dashboard } from './components/Dashboard';
import { QuestSetup } from './components/QuestSetup';
import { QuestMapPreview } from './components/QuestMapPreview';
import { DynamicQuest } from './components/DynamicQuest';
import { QuestComplete } from './components/QuestComplete';
import { SidePanel } from './components/SidePanel';

export type Screen =
  | 'welcome'
  | 'connect-watch'
  | 'avatar-selection'
  | 'backstory'
  | 'dashboard'
  | 'quest-setup'
  | 'quest-map-preview'
  | 'active-quest'
  | 'quest-complete';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [userData, setUserData] = useState({
    name: 'Felix',
    level: 1,
    archetype: 'Storm Warden',
    archetypeId: 'storm-warden',
    restingHR: 62,
    maxHR: 178,
  });
  const [selectedAdventure, setSelectedAdventure] = useState('hunt-begins');
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen as Screen);
  };

  const handleArchetypeSelection = (archetypeId: string) => {
    const archetypeNames: Record<string, string> = {
      'storm-warden': 'Storm Warden',
      'shadow-hunter': 'Shadow Hunter',
      'ember-knight': 'Ember Knight',
      'frost-sage': 'Frost Sage',
    };

    setUserData(prev => ({
      ...prev,
      archetype: archetypeNames[archetypeId] || 'Storm Warden',
      archetypeId: archetypeId,
    }));
    setCurrentScreen('backstory');
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      {/* iPhone Frame */}
      <div className="relative w-full max-w-[390px] h-[844px] bg-black rounded-[3rem] shadow-2xl overflow-hidden border-8 border-slate-800">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-50"></div>

        {/* Screen Content */}
        <div className="relative w-full h-full overflow-hidden bg-slate-950">
          {currentScreen === 'welcome' && (
            <WelcomeScreen onNext={() => setCurrentScreen('connect-watch')} />
          )}
          {currentScreen === 'connect-watch' && (
            <SmartWatchConnect onNext={() => setCurrentScreen('avatar-selection')} />
          )}
          {currentScreen === 'avatar-selection' && (
            <AvatarSelection
              onArchetypeSelect={handleArchetypeSelection}
            />
          )}
          {currentScreen === 'backstory' && (
            <BackstoryScreen
              archetypeId={userData.archetypeId}
              onNext={() => setCurrentScreen('dashboard')}
            />
          )}
          {currentScreen === 'dashboard' && (
            <Dashboard
              userData={userData}
              onStartQuest={() => setCurrentScreen('quest-setup')}
              onOpenMenu={() => setIsSidePanelOpen(true)}
            />
          )}
          {currentScreen === 'quest-setup' && (
            <QuestSetup
              archetypeId={userData.archetypeId}
              onStart={(adventureId) => {
                setSelectedAdventure(adventureId);
                setCurrentScreen('quest-map-preview');
              }}
              onBack={() => setCurrentScreen('dashboard')}
              onOpenMenu={() => setIsSidePanelOpen(true)}
            />
          )}
          {currentScreen === 'quest-map-preview' && (
            <QuestMapPreview
              adventureId={selectedAdventure}
              onStart={() => setCurrentScreen('active-quest')}
              onBack={() => setCurrentScreen('quest-setup')}
              onOpenMenu={() => setIsSidePanelOpen(true)}
            />
          )}
          {currentScreen === 'active-quest' && (
            <DynamicQuest
              archetypeId={userData.archetypeId}
              archetypeName={userData.archetype}
              onComplete={() => setCurrentScreen('quest-complete')}
              onOpenMenu={() => setIsSidePanelOpen(true)}
            />
          )}
          {currentScreen === 'quest-complete' && (
            <QuestComplete
              onFinish={() => {
                setUserData(prev => ({ ...prev, level: 2 }));
                setCurrentScreen('dashboard');
              }}
              onOpenMenu={() => setIsSidePanelOpen(true)}
            />
          )}

          {/* Side Panel */}
          <SidePanel
            isOpen={isSidePanelOpen}
            onClose={() => setIsSidePanelOpen(false)}
            onNavigate={handleNavigate}
            userData={userData}
          />
        </div>
      </div>
    </div>
  );
}