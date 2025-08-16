import { GitHubIcon, HamburgerIcon } from './index.js';

const container = document.getElementById('icon-container');

container.append(
  GitHubIcon({ size: 48, class: 'hover' }),
  HamburgerIcon({ size: 48, class: 'hover' }),
);
