/**
 * Main Entry Point - Simplified
 */

import './styles/main.css';
import { initCarousels } from './modules/carousel.js';
import { initNavigation } from './modules/navigation.js';

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCarousels();
});
