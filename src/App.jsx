import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BirthdayProvider, useBirthday } from './context/BirthdayContext';
import DreamyBackground from './components/DreamyBackground';
import TopControls from './components/TopControls';
import StageControls from './components/StageControls';
import CustomizeModal from './components/CustomizeModal';
import Stage1HeartTree from './components/stages/Stage1HeartTree';
import Stage2Celebration from './components/stages/Stage2Celebration';
import Stage3Balloons from './components/stages/Stage3Balloons';
import Stage4MemoryLane from './components/stages/Stage4MemoryLane';
import Stage5Letter from './components/stages/Stage5Letter';
import Stage6Finale from './components/stages/Stage6Finale';
import { musicEngine } from './utils/musicEngine';

const TOTAL_STAGES = 6;

const NEXT_LABELS = {
  2: 'Pop Balloons',
  3: 'Memory Lane',
  4: 'Read Letter',
  5: 'Grand Finale',
};

function ExperienceFlow() {
  const [stage, setStage] = useState(1);
  const [replayKey, setReplayKey] = useState(0);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const { isEditMode, startMusicOnInteraction } = useBirthday();

  const goToStage = (target) => {
    startMusicOnInteraction();
    musicEngine.playSparkleChime();
    setStage(Math.max(1, Math.min(TOTAL_STAGES, target)));
  };

  const handleNext = () => {
    if (stage < TOTAL_STAGES) {
      goToStage(stage + 1);
    }
  };

  const handlePrev = () => {
    if (stage > 1) {
      setStage(stage - 1);
    }
  };

  const handleReplay = () => {
    musicEngine.playSparkleChime();
    setReplayKey((k) => k + 1);
    setStage(1);
  };

  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden">
      <DreamyBackground stage={stage} />

      <TopControls onOpenCustomize={() => setIsCustomizeOpen(true)} />

      <main className="relative z-10 flex h-full w-full items-center justify-center px-3 pt-16 pb-18 sm:px-6 sm:pt-20 sm:pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${stage}-${replayKey}`}
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02, y: -14 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full items-center justify-center"
          >
            {stage === 1 && <Stage1HeartTree onBegin={() => setStage(2)} />}
            {stage === 2 && <Stage2Celebration />}
            {stage === 3 && <Stage3Balloons />}
            {stage === 4 && <Stage4MemoryLane />}
            {stage === 5 && <Stage5Letter onProceedFinale={() => setStage(6)} />}
            {stage === 6 && <Stage6Finale />}
          </motion.div>
        </AnimatePresence>
      </main>

      <StageControls
        stage={stage}
        totalStages={TOTAL_STAGES}
        onPrev={handlePrev}
        onNext={handleNext}
        onGoTo={goToStage}
        nextLabel={NEXT_LABELS[stage] || 'Next'}
        showNext={stage >= 2 && stage <= 5}
        isFinale={stage === 6}
        onReplay={handleReplay}
      />

      {isEditMode && (
        <CustomizeModal
          isOpen={isCustomizeOpen}
          onClose={() => setIsCustomizeOpen(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <BirthdayProvider>
      <ExperienceFlow />
    </BirthdayProvider>
  );
}
