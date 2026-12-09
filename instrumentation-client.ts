import { initBotId } from 'botid/client/core';
import { IS_TEMPLATE_DEMO } from './lib/demo';

// Protect the exact fetch URL, including its trailing slash. Explicit Basic mode
// keeps the browser and server aligned without enabling paid Deep Analysis.
if (!IS_TEMPLATE_DEMO) initBotId({
  protect: ['/api/enquiries', '/api/enquiries/'].map((path) => ({
    path, method: 'POST', advancedOptions: { checkLevel: 'basic' as const },
  })),
});
