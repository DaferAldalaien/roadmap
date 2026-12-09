import { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import RoadmapFrontendBeginner from '@/pages/RoadmapFrontendBeginner';

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

function App() {
  const hash = useHashRoute();
  const route = hash.replace(/^#\/?/, '');

  return (
    <Layout>
      {route === 'frontend-beginner' ? (
        <RoadmapFrontendBeginner />
      ) : (
        <Home />
      )}
    </Layout>
  );
}

export default App;
