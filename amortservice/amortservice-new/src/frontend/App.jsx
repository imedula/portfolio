import React, { useState } from 'react';
import AdaptivnyiAppBar from './components/AdaptivnyiAppBar';
import SpisokKursov from './components/SpisokKursov';
import About from './components/About';

export default function App() {
  const [user, setUser] = useState(null);
  const [aboutOpen, setAboutOpen] = useState(false);

  const handleOpenAbout = () => setAboutOpen(true);

  const handleVyborKursa = (kurs) => {
    alert(`Вы выбрали курс: ${kurs.nazvanie}`);
  };

  return (
    <div>
      <AdaptivnyiAppBar onOpenAbout={handleOpenAbout} user={user} setUser={setUser} />
      <SpisokKursov obrabotatVyborKursa={handleVyborKursa} />
      {aboutOpen && <About onClose={() => setAboutOpen(false)} />}
    </div>
  );
}
