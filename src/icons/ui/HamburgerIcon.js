export function HamburgerIcon({ size = 24, class: className = '' } = {}) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', size);
  svg.setAttribute('height', size);
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'currentColor');
  svg.setAttribute('aria-label', 'Hamburger Menu');
  if (className) svg.setAttribute('class', className);

  const createLine = (y) => {
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', '4');
    rect.setAttribute('y', y);
    rect.setAttribute('width', '16');
    rect.setAttribute('height', '2');
    rect.setAttribute('rx', '1');
    return rect;
  };

  svg.appendChild(createLine('6'));
  svg.appendChild(createLine('11'));
  svg.appendChild(createLine('16'));

  return svg;
}
