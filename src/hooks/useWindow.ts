import {useEffect, useState} from 'react';

interface WindowSize {
  width: number;
  height: number;
}

const useWindow = (): WindowSize => {
  const [windowSize, setWindowSize] = useState<WindowSize>({
    width: 0,
    height: 0,
  });

  const handleSize = () => {
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  };

  // Set size at the first client-side load
  useEffect(() => {
    window.addEventListener('resize', handleSize);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the size is only known in the browser
    handleSize();
    return () => window.removeEventListener('resize', handleSize);
  }, []);

  return windowSize;
};

export default useWindow;
