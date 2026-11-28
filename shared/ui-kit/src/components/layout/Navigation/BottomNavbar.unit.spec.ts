import { describe, expect, it } from 'vitest';

import { BottomNavbar_fx } from './BottomNavbar.unit.fx';

describe('BottomNavbar', () => {
  it('separates the bottom navigation from content with its own top border', () => {
    BottomNavbar_fx.render();
    const navbar = BottomNavbar_fx.navbar.navigation('Bottom navigation');
    expect(navbar).toHaveStyle({ borderTopStyle: 'solid' });
  });
});
