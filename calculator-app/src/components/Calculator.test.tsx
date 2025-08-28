import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Calculator from './Calculator';
import { describe, it, expect } from 'vitest';

describe('Calculator', () => {
  it('renders the calculator', () => {
    render(<Calculator />);
    expect(screen.getByText('AC')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('updates display when numbers are clicked', async () => {
    render(<Calculator />);
    await userEvent.click(screen.getByText('7'));
    await userEvent.click(screen.getByText('8'));
    expect(screen.getByText('78')).toBeInTheDocument();
  });

  it('performs addition correctly', async () => {
    render(<Calculator />);
    await userEvent.click(screen.getByText('7'));
    await userEvent.click(screen.getByText('+'));
    await userEvent.click(screen.getByText('8'));
    await userEvent.click(screen.getByText('='));
    expect(screen.getByText('15')).toBeInTheDocument();
  });

  it('clears the display with AC button', async () => {
    render(<Calculator />);
    await userEvent.click(screen.getByText('7'));
    await userEvent.click(screen.getByText('AC'));
    // After clearing, the display should be '0'
    const display = screen.getByText('0');
    expect(display).toBeInTheDocument();
    // Also check that '7' is gone
    expect(screen.queryByText('7')).not.toBeInTheDocument();
  });

  it('switches to scientific mode and shows scientific buttons', async () => {
    render(<Calculator />);
    // Scientific buttons should not be visible initially
    expect(screen.queryByText('sin')).not.toBeInTheDocument();

    const switchButton = screen.getByText('Switch to Scientific');
    await userEvent.click(switchButton);

    // Scientific buttons should now be visible
    expect(screen.getByText('sin')).toBeInTheDocument();
    expect(screen.getByText('cos')).toBeInTheDocument();
  });

  it('handles parentheses correctly', async () => {
    render(<Calculator />);
    // 5 * ( 2 + 3 ) = 25
    await userEvent.click(screen.getByText('5'));
    await userEvent.click(screen.getByText('×'));
    await userEvent.click(screen.getByText('('));
    await userEvent.click(screen.getByText('2'));
    await userEvent.click(screen.getByText('+'));
    await userEvent.click(screen.getByText('3'));
    await userEvent.click(screen.getByText(')'));
    await userEvent.click(screen.getByText('='));
    expect(screen.getByText('25')).toBeInTheDocument();
  });

  it('handles a scientific function (sin)', async () => {
    render(<Calculator />);
    await userEvent.click(screen.getByText('Switch to Scientific'));

    // sin(0) = 0
    await userEvent.click(screen.getByText('sin'));
    await userEvent.click(screen.getByText('0'));
    await userEvent.click(screen.getByText(')'));
    await userEvent.click(screen.getByText('='));
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('respects order of operations', async () => {
    render(<Calculator />);
    // 2 + 3 * 5 = 17
    await userEvent.click(screen.getByText('2'));
    await userEvent.click(screen.getByText('+'));
    await userEvent.click(screen.getByText('3'));
    await userEvent.click(screen.getByText('×'));
    await userEvent.click(screen.getByText('5'));
    await userEvent.click(screen.getByText('='));
    expect(screen.getByText('17')).toBeInTheDocument();
  });
});
