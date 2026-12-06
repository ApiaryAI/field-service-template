import { initBotId } from 'botid/client/core';

// Protect the exact fetch URL, including its trailing slash. Explicit Basic mode
// keeps the browser and server aligned without enabling paid Deep Analysis.
initBotId({
  protect: ['/api/enquiries', '/api/enquiries/'].map((path) => ({
    path, method: 'POST', advancedOptions: { checkLevel: 'basic' as const },
  })),
});
