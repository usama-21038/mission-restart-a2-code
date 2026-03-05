
import './App.css'

import React, { useState } from 'react';
import Banner from './componenets/Banner';
import Navbar from './componenets/Navbar';
import TicketsSection from './componenets/TicketsSection';
import Footer from './Footer';

function App() {
  const [inProgress, setInProgress] = useState(0);
  const [resolved, setResolved] = useState(0);

  const handleStatusChange = (inProgressCount, resolvedCount) => {
    setInProgress(inProgressCount);
    setResolved(resolvedCount);
  };

  return (
    <div className='flex flex-col min-h-screen'>
      <header>
        <Navbar />
      </header>
      <main className='bg-gray-200 flex-1'>
        <Banner inProgress={inProgress} resolved={resolved} />
        <TicketsSection onStatusChange={handleStatusChange} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
