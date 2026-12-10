import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function StyleRefresher() {
  const location = useLocation();

  useEffect(() => {
    const styleSheets = document.querySelectorAll('link[rel="stylesheet"]');
    styleSheets.forEach(sheet => {
      const parent = sheet.parentNode;
      const next = sheet.nextSibling;
      parent.removeChild(sheet);
      setTimeout(() => {
        parent.insertBefore(sheet, next);
      }, 10);
    });
  }, [location.pathname]);

  return null;
}

export default StyleRefresher;