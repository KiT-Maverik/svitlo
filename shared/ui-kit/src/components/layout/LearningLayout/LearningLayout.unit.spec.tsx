import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { learningLayout } from '../../../../data/locale/learningLayout';
import LearningLayout, { LearningLayoutTopBar } from './LearningLayout';
import ThemeSwitch from './NavbarPreferences/ThemeSwitch';

const uk = learningLayout.uk;

describe('LearningLayout preparation', () => {
  it('covers the learning area while leaving both navigation bars visible', () => {
    render(
      <LearningLayout
        locale="uk-UA"
        messages={uk}
        pathname="/uk/lesson/test"
        progress={{ ready: true, step: 0, lastStep: 1, testDone: false }}
        topics={[]}
        actions={{ back: vi.fn(), next: vi.fn(), skip: vi.fn() }}
        contentLoading
      >
        <p>Вміст уроку</p>
      </LearningLayout>,
    );

    const top = screen.getByRole('navigation', { name: uk.navigation.top });
    const bottom = screen.getByRole('navigation', { name: uk.navigation.bottom });
    expect(top).toBeVisible();
    expect(top.parentElement).toHaveClass('svitlo-theme-surface');
    expect(top).toHaveClass('svitlo-theme-chrome');
    expect(top).toHaveStyle({ userSelect: 'none' });
    expect(bottom).toBeVisible();
    expect(bottom).toHaveClass('svitlo-theme-chrome');
    expect(screen.getByRole('status')).toHaveTextContent(uk.preparingLesson);
    expect(screen.getByRole('main', { hidden: true })).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('main', { hidden: true })).toHaveAttribute('inert');
    expect(screen.getByRole('button', { name: /Далі/ })).toBeDisabled();
  });

  it('places preferences and page-specific controls inside quick settings, not the navbar', () => {
    render(
      <LearningLayout
        locale="uk-UA"
        messages={uk}
        pathname="/uk/lesson/uk/test"
        progress={{ ready: true, step: 0, lastStep: 1, testDone: false }}
        topics={[]}
        actions={{ back: vi.fn(), next: vi.fn(), skip: vi.fn() }}
        preferences={<button type="button">Interface settings control</button>}
        settingsContent={<p>Additional page control</p>}
      >
        <p>Вміст уроку</p>
      </LearningLayout>,
    );

    expect(
      within(screen.getByRole('navigation', { name: uk.navigation.top })).queryByRole('button', {
        name: 'Interface settings control',
      }),
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: uk.actions.openSettings }));
    expect(screen.getByRole('heading', { name: uk.settingsTitle })).toBeVisible();
    const sidebar = screen.getByRole('complementary', { name: uk.navigation.settings });
    expect(within(sidebar).getByTestId('three-slot-start')).toContainElement(
      screen.getByRole('heading', { name: uk.settingsTitle }),
    );
    const threeSlots = within(sidebar).getByTestId('three-slot-layout');
    expect(threeSlots).toHaveAttribute('data-axis', 'vertical');
    const bottom = within(sidebar).getByTestId('three-slot-end');
    expect(bottom).toContainElement(screen.getByRole('button', { name: 'Interface settings control' }));
    expect(bottom).not.toHaveAttribute('role', 'scrollbar');
    expect(screen.getByRole('button', { name: 'Interface settings control' })).toBeVisible();
    expect(screen.getByText('Additional page control')).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: uk.actions.closeSidebar }));
    expect(screen.getByRole('button', { name: uk.actions.profile })).toHaveAttribute('aria-expanded', 'false');
  });

  it('keeps the lesson title and disabled Back/Skip labels mounted in shared navigation', () => {
    render(
      <LearningLayout
        locale="uk-UA"
        messages={uk}
        pathname="/uk/lesson/test"
        progress={{ ready: true, step: 0, lastStep: 1, testDone: false }}
        topics={[]}
        actions={{ back: vi.fn(), next: vi.fn(), skip: vi.fn() }}
        renderTopBar={props => (
          // Exercise the same component that the LessonController uses.
          <LearningLayoutTopBar {...props} lessonTitle="Тестовий урок" />
        )}
      >
        <p>Вміст уроку</p>
      </LearningLayout>,
    );
    const top = screen.getByRole('navigation', { name: uk.navigation.top });
    const bottom = screen.getByRole('navigation', { name: uk.navigation.bottom });
    expect(within(top).getByRole('heading', { level: 1, name: 'Тестовий урок' })).toBeInTheDocument();
    expect(within(bottom).getByRole('button', { name: /Назад/ })).toBeDisabled();
    expect(within(bottom).getByRole('button', { name: uk.actions.skip })).toBeDisabled();
  });

  it('renders the theme switch before settings in the navbar and nowhere in the drawer', () => {
    const setMode = vi.fn();
    render(
      <LearningLayout
        locale="uk-UA"
        messages={uk}
        pathname="/uk/lesson/uk/test"
        progress={{ ready: true, step: 0, lastStep: 1, testDone: false }}
        topics={[]}
        actions={{ back: vi.fn(), next: vi.fn(), skip: vi.fn() }}
        preferences={<p>Languages</p>}
        themeControl={<ThemeSwitch label="Темна тема" mode="light" onThemeChange={setMode} />}
      >
        <p>Вміст уроку</p>
      </LearningLayout>,
    );
    const navbar = screen.getByRole('navigation', { name: uk.navigation.top });
    const toggle = within(navbar).getByRole('switch', { name: 'Темна тема' });
    const settings = within(navbar).getByRole('button', { name: uk.actions.openSettings });
    expect(toggle.compareDocumentPosition(settings) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    fireEvent.click(toggle);
    expect(setMode).toHaveBeenCalledWith('dark');
    fireEvent.click(settings);
    expect(
      within(screen.getByRole('complementary', { name: uk.navigation.settings })).queryByRole('switch'),
    ).not.toBeInTheDocument();
  });

  it('keeps profile settings separate from quick settings', () => {
    render(
      <LearningLayout
        locale="uk-UA"
        messages={uk}
        pathname="/uk/lesson/uk/test"
        progress={{ ready: true, step: 0, lastStep: 1, testDone: false }}
        topics={[]}
        actions={{ back: vi.fn(), next: vi.fn(), skip: vi.fn() }}
        profileSettingsHref="/uk/profile/settings"
      >
        <p>Вміст уроку</p>
      </LearningLayout>,
    );

    fireEvent.click(screen.getByRole('button', { name: uk.actions.profile }));
    const profileSettings = screen.getByRole('menuitem', { name: uk.actions.profileSettings });
    expect(profileSettings).toHaveAttribute('href', '/uk/profile/settings');
    fireEvent.click(profileSettings);
    expect(screen.getByRole('button', { name: uk.actions.openSettings })).toHaveAttribute('aria-expanded', 'false');
  });

  it('keeps quick settings usable without an account settings route', async () => {
    const user = userEvent.setup();
    render(
      <LearningLayout
        locale="uk-UA"
        messages={uk}
        pathname="/uk/lesson/uk/test"
        progress={{ ready: true, step: 0, lastStep: 1, testDone: false }}
        topics={[]}
        actions={{ back: vi.fn(), next: vi.fn(), skip: vi.fn() }}
      >
        <p>Вміст уроку</p>
      </LearningLayout>,
    );

    await user.click(screen.getByRole('button', { name: uk.actions.profile }));
    expect(screen.queryByRole('menuitem', { name: uk.actions.profileSettings })).not.toBeInTheDocument();
    await user.keyboard('{Escape}');
    await user.click(screen.getByRole('button', { name: uk.actions.openSettings }));
    expect(screen.getByRole('heading', { name: uk.settingsTitle })).toBeVisible();
  });

  it('shows an accessible error and offers retry while keeping lesson content inert', () => {
    const retry = vi.fn();
    render(
      <LearningLayout
        locale="uk-UA"
        messages={uk}
        pathname="/uk/lesson/test"
        progress={{ ready: true, step: 0, lastStep: 1, testDone: false }}
        topics={[]}
        actions={{ back: vi.fn(), next: vi.fn(), skip: vi.fn() }}
        contentLoading
        contentError
        onRetryContent={retry}
      >
        <p>Вміст уроку</p>
      </LearningLayout>,
    );

    expect(screen.getByRole('alert')).toHaveTextContent(uk.preparingLessonError);
    expect(screen.getByRole('main', { hidden: true })).toHaveAttribute('inert');
    fireEvent.click(screen.getByRole('button', { name: uk.actions.retry }));
    expect(retry).toHaveBeenCalledOnce();
  });
});
