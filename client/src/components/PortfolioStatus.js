import React from 'react';

function PortfolioStatus({ error }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4" role="status">
      <p className="text-gray-600 dark:text-gray-400">
        {error ? 'This page could not be loaded. Please refresh to try again.' : 'Loading…'}
      </p>
    </div>
  );
}

export default PortfolioStatus;
