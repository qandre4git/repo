import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HP12C from './HP12C';
import { describe, it, expect } from 'vitest';
import Finance from 'tvm-financejs';

const finance = new Finance();

describe('HP12C Calculator', () => {
  it('renders the HP12C calculator', () => {
    render(<HP12C />);
    expect(screen.getByText('ENTER')).toBeInTheDocument();
    expect(screen.getByText('0.00')).toBeInTheDocument();
  });

  it('handles RPN addition correctly', async () => {
    render(<HP12C />);
    // 5 ENTER 3 + = 8
    await userEvent.click(screen.getByText('5'));
    await userEvent.click(screen.getByText('ENTER'));
    await userEvent.click(screen.getByText('3'));
    await userEvent.click(screen.getByText('+'));

    // The result should be on the display
    expect(screen.getByText('8.00')).toBeInTheDocument();
  });

  it('clears the entry with CLX', async () => {
    render(<HP12C />);
    await userEvent.click(screen.getByText('1'));
    await userEvent.click(screen.getByText('2'));
    await userEvent.click(screen.getByText('3'));
    expect(screen.getByText('123')).toBeInTheDocument();

    await userEvent.click(screen.getByText('CLX'));
    expect(screen.getByText('0.00')).toBeInTheDocument();
  });

  it('calculates Present Value (PV) correctly', async () => {
    render(<HP12C />);
    // Set up TVM values
    // n = 120 (10 years * 12)
    await userEvent.click(screen.getByText('1'));
    await userEvent.click(screen.getByText('0'));
    await userEvent.click(screen.getByText('n')); // Store 10 in n

    // i = 5% annual
    await userEvent.click(screen.getByText('5'));
    await userEvent.click(screen.getByText('i')); // Store 5 in i

    // pmt = -100
    await userEvent.click(screen.getByText('1'));
    await userEvent.click(screen.getByText('0'));
    await userEvent.click(screen.getByText('0'));
    await userEvent.click(screen.getByText('CHS'));
    await userEvent.click(screen.getByText('PMT')); // Store -100 in pmt

    // fv = -1000
    await userEvent.click(screen.getByText('1'));
    await userEvent.click(screen.getByText('0'));
    await userEvent.click(screen.getByText('0'));
    await userEvent.click(screen.getByText('0'));
    await userEvent.click(screen.getByText('CHS'));
    await userEvent.click(screen.getByText('FV')); // Store -1000 in fv

    // Compute PV
    await userEvent.click(screen.getByText('f'));
    await userEvent.click(screen.getByText('PV'));

    // Expected result from library itself for consistency
    const rate = 5 / 100 / 12;
    const nper = 10 * 12;
    const expectedPV = finance.PV(rate, nper, -100, -1000, 0);

    const display = screen.getByText(expectedPV.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }));
    expect(display).toBeInTheDocument();
  });
});
