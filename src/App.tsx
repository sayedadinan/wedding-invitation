import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { wedding } from './config/wedding';
import { getGuestName } from './lib/guestName';
import { useAudio } from './hooks/useAudio';
import { Cover } from './components/Cover';
import { DateReveal } from './components/DateReveal';
import { Hero } from './components/Hero';
import { InvitationMessage } from './components/InvitationMessage';
import { Timeline } from './components/Timeline';
import { Venue } from './components/Venue';
import { Rsvp } from './components/Rsvp';
import { Closing } from './components/Closing';
import { MusicToggle } from './components/MusicToggle';
import { Drifters, Flow } from './components/Flow';

export default function App() {
  const guestName = useMemo(() => getGuestName(), []);
  const audio = useAudio(wedding.audio.src, wedding.audio.volume);
  const { play } = audio;
  const [opened, setOpened] = useState(false); // the cover has been opened; the page is drawn behind it as it fades

  // No scrolling until the invitation has opened.
  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
  }, [opened]);

  // The cover opens by itself, but browsers only allow sound after a touch:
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

  const handleOpen = useCallback(() => {
    window.scrollTo(0, 0);
    setOpened(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Drifters />
      <AnimatePresence>{!opened && <Cover key="cover" guestName={guestName} onOpen={handleOpen} />}</AnimatePresence>

      {opened && (
        <>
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
          <Flow />
          {audio.available && <MusicToggle playing={audio.playing} onToggle={audio.toggle} />}
        </>
      )}
    </MotionConfig>
  );
}
