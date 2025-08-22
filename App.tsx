
import React from 'react';
import { SignedIn, SignedOut } from '@clerk/clerk-react';
import WebsiteApp from './WebsiteApp';
import DashboardApp from './DashboardApp';

const App: React.FC = () => {
  return (
    <>
      <SignedOut>
        <WebsiteApp />
      </SignedOut>
      <SignedIn>
        <DashboardApp />
      </SignedIn>
    </>
  );
};

export default App;