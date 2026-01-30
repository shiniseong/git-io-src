import { useEffect, useState } from 'react';
import Home from './pages/Home/Home';
import MemeGenerator from './pages/MemeGenerator/MemeGenerator';

function App() {
  const [path, setPath] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setPath(window.location.hash || '#/');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // #/this-is-a-great-workout-generator 경로인 경우 밈 생성기 노출
  if (path === '#/this-is-a-great-workout-generator' || path === '#/this-is-a-great-workout-generator/') {
    return <MemeGenerator />;
  }

  // 그 외 홈 노출
  return <Home />;
}

export default App;
