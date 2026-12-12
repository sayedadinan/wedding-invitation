import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { wedding } from './config/wedding';
import { getGuestName } from './lib/guestName';
import { useAudio } from './hooks/useAudio';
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
  const [opened, setOpened] = useState(false);

  // The cover is its own screen: no scrolling until the guest taps through.
  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
  }, [opened]);

  const handleOpen = () => {
    window.scrollTo(0, 0);
    setOpened(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <FloraDefs />
      <AnimatePresence>{!opened && <Cover key="cover" guestName={guestName} onTap={() => void audio.play()} onOpened={handleOpen} />}</AnimatePresence>

      {opened && (
        <>
          <Petals />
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
