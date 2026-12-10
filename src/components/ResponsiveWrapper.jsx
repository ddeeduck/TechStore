import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ResponsiveWrapper({ children }) {
  const [width, setWidth] = useState(window.innerWidth);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    
    // Вызываем сразу при монтировании и при переходе
    handleResize();
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [location.pathname]);

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 992;
  const isDesktop = width >= 992;

  return (
    <div className={`
      ${isMobile ? 'is-mobile' : ''}
      ${isTablet ? 'is-tablet' : ''}
      ${isDesktop ? 'is-desktop' : ''}
    `}>
      {children}
    </div>
  );
}

export default ResponsiveWrapper;