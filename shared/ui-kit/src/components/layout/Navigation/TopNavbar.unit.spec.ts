import { describe, expect, it } from 'vitest';

import { TopNavbar_fx } from './TopNavbar.unit.fx';

describe('TopNavbar', () => {
  it('separates the top navigation from content with its own bottom border', () => {
    TopNavbar_fx.render();
    const navbar = TopNavbar_fx.navbar.navigation('Top navigation');
    expect(navbar).toHaveStyle({ borderBottomStyle: 'solid' });
  });
});
