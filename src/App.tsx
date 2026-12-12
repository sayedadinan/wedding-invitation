import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { wedding } from './config/wedding';
import { getGuestName } from './lib/guestName';
import { useAudio } from './hooks/useAudio';
import { ButterflyBurst, WanderingButterflies } from './components/Butterflies';
import { Cover } from './components/Cover';
import { DateReveal } from './components/DateReveal';
import { FloraDefs } from './components/Flora';
import { Hero } from './components/Hero';
import { Petals } from './components/Petals';
import { InvitationMessage } from './components/InvitationMessage';
import { Timeline } from './components/Timeline';
import { Venue } from './components/Venue';
import { Rsvp } from './components/Rsvp';
import { Closing } from './components/Closing';
import { MusicToggle } from './components/MusicToggle';

export default function App() {
  const guestName = useMemo(() => getGuestName(), []);
  const audio = useAudio(wedding.audio.src, wedding.audio.volume);
  const { play } = audio;
  const [revealed, setRevealed] = useState(false); // the page is drawn behind the opening doors
  const [opened, setOpened] = useState(false); // the opening scene is over
  const [burst, setBurst] = useState<{ x: number; y: number } | null>(null);

  // No scrolling until the invitation has opened.
  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
  }, [opened]);

  // The envelope opens by itself, but browsers only allow sound after a touch:
  // try straight away, then start the nasheed on the guest's first tap anywhere.
  useEffect(() => {
    const events = ['pointerup', 'touchend', 'keydown'] as const;
    const stop = () => events.forEach((e) => window.removeEventListener(e, start));
    const start = async (event?: Event) => {
      if ((event?.target as Element | null)?.closest?.('[data-music]')) return stop(); // the button handles itself
      if (await play()) stop();
    };
    events.forEach((e) => window.addEventListener(e, start));
    void start();
    return stop;
  }, [play]);

  const handleBurst = useCallback((x: number, y: number) => setBurst({ x, y }), []);
  const handleReveal = useCallback(() => {
    window.scrollTo(0, 0);
    setRevealed(true);
  }, []);
  const handleDone = useCallback(() => setOpened(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <FloraDefs />
      <AnimatePresence>{!opened && <Cover key="cover" guestName={guestName} onBurst={handleBurst} onReveal={handleReveal} onDone={handleDone} />}</AnimatePresence>
      {burst && <ButterflyBurst x={burst.x} y={burst.y} count={18} />}

      {revealed && (
        <>
          <Petals />
          <WanderingButterflies />
          <div id="top" />
          <main className="relative z-10">
            <Hero />
            <InvitationMessage />
            <DateReveal />
            <Timeline />
            <Venue />
            <Rsvp guestName={guestName} />
          </main>
          <Closing />
          {audio.available && <MusicToggle playing={audio.playing} onToggle={audio.toggle} />}
        </>
      )}
    </MotionConfig>
  );
}
