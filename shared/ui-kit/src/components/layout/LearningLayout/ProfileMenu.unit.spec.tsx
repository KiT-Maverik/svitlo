import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { learningLayout } from '../../../../data/locale/learningLayout';
import ProfileMenu from './ProfileMenu';

const messages = learningLayout.uk;
const active = { id: 'one', displayName: 'Олена' };
const second = { id: 'two', displayName: 'Богдан' };
const onProfileChange = vi.fn();
const onLogout = vi.fn();

describe('ProfileMenu', () => {
  afterEach(() => vi.clearAllMocks());

  it('has a single enabled profile trigger with a localized name', async () => {
    render(<ProfileMenu messages={messages} />);
    const trigger = screen.getByRole('button', { name: messages.actions.profile });
    expect(trigger).toBeEnabled();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menu', { name: messages.actions.profile })).toBeVisible();
    expect(screen.getByText(messages.actions.profile)).toBeVisible();
    expect(screen.getByRole('menuitem', { name: messages.actions.switchProfile })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    expect(screen.getByRole('menuitem', { name: messages.actions.logout })).toHaveAttribute('aria-disabled', 'true');
  });

  it('shows the current avatar and display name, then expands and switches profiles', async () => {
    render(
      <ProfileMenu
        messages={messages}
        profile={active}
        profiles={[active, second]}
        onProfileChange={onProfileChange}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: messages.actions.profile }));
    expect(screen.getByText(active.displayName)).toBeVisible();

    const switchItem = screen.getByRole('menuitem', { name: messages.actions.switchProfile });
    expect(switchItem).toBeEnabled();
    await userEvent.click(switchItem);
    expect(switchItem).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menuitem', { name: active.displayName })).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(screen.getByRole('menuitem', { name: second.displayName }));
    expect(onProfileChange).toHaveBeenCalledExactlyOnceWith('two');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('omits unavailable profile settings and supports keyboard opening and dismissal', async () => {
    const user = userEvent.setup();
    render(<ProfileMenu messages={messages} />);
    const trigger = screen.getByRole('button', { name: messages.actions.profile });
    trigger.focus();
    await user.keyboard('{Enter}');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.queryByRole('menuitem', { name: messages.actions.profileSettings })).not.toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('exposes a keyboard-focusable host-provided settings destination, not an action stub', async () => {
    const user = userEvent.setup();
    render(<ProfileMenu messages={messages} settingsHref="/uk/profile/settings" />);
    await user.click(screen.getByRole('button', { name: messages.actions.profile }));
    const settings = screen.getByRole('menuitem', { name: messages.actions.profileSettings });
    expect(settings).toHaveAttribute('href', '/uk/profile/settings');
    settings.focus();
    expect(settings).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it.each(['#', '  '])('rejects an explicitly supplied placeholder settings route %s', async href => {
    render(<ProfileMenu messages={messages} settingsHref={href} />);
    await userEvent.click(screen.getByRole('button', { name: messages.actions.profile }));
    expect(screen.queryByRole('menuitem', { name: messages.actions.profileSettings })).not.toBeInTheDocument();
  });

  it('runs the host logout action only when supplied', async () => {
    render(<ProfileMenu messages={messages} onLogout={onLogout} />);
    await userEvent.click(screen.getByRole('button', { name: messages.actions.profile }));
    await userEvent.click(screen.getByRole('menuitem', { name: messages.actions.logout }));
    expect(onLogout).toHaveBeenCalledOnce();
  });

  it('dismisses on Escape without invoking any account action', async () => {
    render(<ProfileMenu messages={messages} onLogout={onLogout} />);
    await userEvent.click(screen.getByRole('button', { name: messages.actions.profile }));
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(onLogout).not.toHaveBeenCalled();
  });

  it('uses the supplied Arabic accessible names', async () => {
    const ar = learningLayout.ar;
    render(<ProfileMenu messages={ar} settingsHref="/ar/profile/settings" />);
    await userEvent.click(screen.getByRole('button', { name: ar.actions.profile }));
    expect(screen.getByRole('menuitem', { name: ar.actions.switchProfile })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: ar.actions.profileSettings })).toBeInTheDocument();
  });
});
