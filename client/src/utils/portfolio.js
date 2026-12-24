import { useEffect, useState } from 'react';
import api from './api';

let request;

// Shares one request between pages; a failed request is retried on the next visit.
function fetchPortfolio() {
  if (!request) {
    request = api
      .get('/portfolio.json')
      .then(({ data }) => {
        // A missing file can come back as index.html with a 200
        if (!data?.projects || !data?.resume) {
          throw new Error('Invalid portfolio response');
        }
        return data;
      })
      .catch((error) => {
        request = undefined;
        throw error;
      });
  }
  return request;
}

export function usePortfolio() {
  const [state, setState] = useState({ data: null, error: null });

  useEffect(() => {
    let active = true;
    fetchPortfolio().then(
      (data) => active && setState({ data, error: null }),
      (error) => active && setState({ data: null, error })
    );
    return () => {
      active = false;
    };
  }, []);

  return state;
}
