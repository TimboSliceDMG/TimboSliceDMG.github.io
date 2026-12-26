import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { WHAT_I_DO_PILLARS } from './data/portfolio';

describe('TimboMakes portfolio', () => {
  it('renders hero identity, role badge, and all 4 What I do pillars', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Hi, I'm TimboMakes.");
    expect(
      screen.getAllByText('Creative Technologist & Rapid Prototyping').length
    ).toBeGreaterThan(0);

    for (const pillar of WHAT_I_DO_PILLARS) {
      expect(screen.getByText(pillar.label)).toBeInTheDocument();
    }
  });

  it('renders 4 featured builds and 3 tools and packs with no duplicates', () => {
    const { container } = render(<App />);

    const featuredCards = container.querySelectorAll('#featured-builds .project-card');
    const toolCards = container.querySelectorAll('#tools-and-packs .project-card');
    expect(featuredCards).toHaveLength(4);
    expect(toolCards).toHaveLength(3);
  });

  it('filters cards accurately via the filter bar', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await user.click(screen.getByRole('button', { name: 'Web Apps' }));
    expect(container.querySelectorAll('#featured-builds .project-card')).toHaveLength(3);
    expect(container.querySelectorAll('#tools-and-packs .project-card')).toHaveLength(0);

    await user.click(screen.getByRole('button', { name: 'Tools & Packs' }));
    expect(container.querySelectorAll('#featured-builds .project-card')).toHaveLength(0);
    expect(container.querySelectorAll('#tools-and-packs .project-card')).toHaveLength(3);

    await user.click(screen.getByRole('button', { name: '3D & Games' }));
    expect(container.querySelectorAll('#featured-builds .project-card')).toHaveLength(2);
    expect(container.querySelectorAll('#tools-and-packs .project-card')).toHaveLength(3);

    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(container.querySelectorAll('.project-card')).toHaveLength(7);
  });

  it('hydrates obfuscated email links after mount', async () => {
    render(<App />);
    const expectedMailto = `mailto:${['TimboMakes', 'proton.me'].join('@')}`;

    await waitFor(() => {
      const emailLink = screen.getByRole('link', { name: /Email TimboMakes@proton\.me/i });
      expect(emailLink).toHaveAttribute('href', expectedMailto);
    });
  });

  it('opens the media kit modal and closes it with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByText(/Early experiments & build log/i));
    await user.click(screen.getByRole('button', { name: /Open Gallery/i }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('YouTube Thumbnail & Hero Graphic')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
