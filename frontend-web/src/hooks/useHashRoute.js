import { useEffect, useState } from 'react';

// "#/messages/u2" -> { page: 'messages', param: 'u2' }
function parse() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [page = 'home', param = null] = raw.split('/');
  return { page: page || 'home', param };
}

export default function useHashRoute() {
  const [route, setRoute] = useState(parse);

  useEffect(() => {
    const onChange = () => setRoute(parse());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}