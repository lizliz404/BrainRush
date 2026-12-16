/**
 * Exact safe-integer Rational number implementation (ES2019 safe, IEEE-754 integer only).
 * Design adapted from @taleemsquare/math-engine (MIT) rational kernel.
 */

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0 ? 1 : x;
}

export function lcm(a: number, b: number): number {
  const x = Math.abs(Math.trunc(a));
  const y = Math.abs(Math.trunc(b));
  if (x === 0 || y === 0) return 0;
  return (x / gcd(x, y)) * y;
}

const assertSafeInt = (n: number, label: string): void => {
  if (!Number.isSafeInteger(n)) {
    throw new RangeError(`${label} must be a safe integer, received ${n}`);
  }
};

export class Rational {
  readonly num: number;
  readonly den: number;

  constructor(numerator: number, denominator = 1) {
    assertSafeInt(numerator, 'Rational numerator');
    assertSafeInt(denominator, 'Rational denominator');
    if (denominator === 0) {
      throw new RangeError('Rational denominator cannot be zero');
    }
    if (numerator === 0) {
      this.num = 0;
      this.den = 1;
      return;
    }
    const sign = denominator < 0 ? -1 : 1;
    const divisor = gcd(numerator, denominator);
    this.num = (sign * numerator) / divisor;
    this.den = Math.abs(denominator) / divisor;
  }

  static from(value: number | Rational, denominator = 1): Rational {
    if (value instanceof Rational) return value;
    return new Rational(value, denominator);
  }

  static parse(text: string): Rational {
    const raw = text.trim();
    if (!raw) throw new SyntaxError('Empty rational string');

    // Mixed fraction: e.g. "1 1/2" or "-1 1/2"
    const mixedMatch = raw.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);
    if (mixedMatch) {
      const whole = Number(mixedMatch[1]);
      const remNum = Number(mixedMatch[2]);
      const remDen = Number(mixedMatch[3]);
      const sign = raw.startsWith('-') ? -1 : 1;
      const absWhole = Math.abs(whole);
      return new Rational(sign * (absWhole * remDen + remNum), remDen);
    }

    // Simple fraction: e.g. "-3/4"
    const fracMatch = raw.match(/^(-?\d+)\/(-?\d+)$/);
    if (fracMatch) {
      return new Rational(Number(fracMatch[1]), Number(fracMatch[2]));
    }

    // Decimal string: e.g. "-0.25"
    const decMatch = raw.match(/^(-?\d+)\.(\d+)$/);
    if (decMatch) {
      const sign = raw.startsWith('-') ? -1 : 1;
      const intPart = Math.abs(Number(decMatch[1]));
      const fracStr = decMatch[2] ?? '';
      let scale = 1;
      for (let i = 0; i < fracStr.length; i += 1) scale *= 10;
      const num = sign * (intPart * scale + Number(fracStr));
      return new Rational(num, scale);
    }

    // Integer string
    if (/^-?\d+$/.test(raw)) {
      return new Rational(Number(raw), 1);
    }

    throw new SyntaxError(`Invalid rational literal: ${text}`);
  }

  add(other: Rational | number): Rational {
    const rhs = Rational.from(other);
    const g = gcd(this.den, rhs.den);
    const lhsDenDiv = this.den / g;
    const rhsDenDiv = rhs.den / g;
    return new Rational(this.num * rhsDenDiv + rhs.num * lhsDenDiv, lhsDenDiv * rhs.den);
  }

  sub(other: Rational | number): Rational {
    const rhs = Rational.from(other);
    const g = gcd(this.den, rhs.den);
    const lhsDenDiv = this.den / g;
    const rhsDenDiv = rhs.den / g;
    return new Rational(this.num * rhsDenDiv - rhs.num * lhsDenDiv, lhsDenDiv * rhs.den);
  }

  mul(other: Rational | number): Rational {
    const rhs = Rational.from(other);
    if (this.num === 0 || rhs.num === 0) return new Rational(0, 1);
    const g1 = gcd(this.num, rhs.den);
    const g2 = gcd(rhs.num, this.den);
    return new Rational((this.num / g1) * (rhs.num / g2), (this.den / g2) * (rhs.den / g1));
  }

  div(other: Rational | number): Rational {
    const rhs = Rational.from(other);
    if (rhs.num === 0) {
      throw new RangeError('Division by zero in Rational.div');
    }
    return this.mul(new Rational(rhs.den, rhs.num));
  }

  neg(): Rational {
    return new Rational(-this.num, this.den);
  }

  abs(): Rational {
    return new Rational(Math.abs(this.num), this.den);
  }

  equals(other: Rational | number): boolean {
    const rhs = Rational.from(other);
    return this.num === rhs.num && this.den === rhs.den;
  }

  compare(other: Rational | number): -1 | 0 | 1 {
    const rhs = Rational.from(other);
    if (this.num === rhs.num && this.den === rhs.den) return 0;
    const g = gcd(this.den, rhs.den);
    const diff = this.num * (rhs.den / g) - rhs.num * (this.den / g);
    return diff < 0 ? -1 : 1;
  }

  isInteger(): boolean {
    return this.den === 1;
  }

  isTerminatingDecimal(): boolean {
    let d = this.den;
    while (d % 2 === 0) d /= 2;
    while (d % 5 === 0) d /= 5;
    return d === 1;
  }

  toNumber(): number {
    return this.num / this.den;
  }

  toString(): string {
    if (this.den === 1) return String(this.num);
    return `${this.num}/${this.den}`;
  }

  toMixedString(): string {
    if (this.den === 1) return String(this.num);
    const absNum = Math.abs(this.num);
    if (absNum < this.den) return `${this.num}/${this.den}`;
    const sign = this.num < 0 ? '-' : '';
    const whole = Math.floor(absNum / this.den);
    const rem = absNum % this.den;
    return `${sign}${whole} ${rem}/${this.den}`;
  }
}
