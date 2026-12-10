/**
 * Vercel Speed Insights Integration
 * This file initializes Speed Insights for the Vogue Aura website
 */

import { injectSpeedInsights } from '@vercel/speed-insights';

// Initialize Speed Insights when the DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        injectSpeedInsights({
            debug: false // Set to true to enable debug logging in development
        });
    });
} else {
    // DOM is already loaded
    injectSpeedInsights({
        debug: false
    });
}
