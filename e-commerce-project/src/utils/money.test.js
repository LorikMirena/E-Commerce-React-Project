import { it, expect, describe } from 'vitest'
import { formatMoney } from './money.js';


describe('Test formatMoney' , () => {
  it('formats 1999 as cents $19.99' , () => {
    expect(formatMoney(1999)).toBe('$19.99')
  })
  it('displays 2 decimals', () => {
    expect(formatMoney(100)).toBe('$1.00')
  })
}) 