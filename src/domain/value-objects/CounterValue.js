/**
 * @layer Domain — Value Object
 *
 * CounterValue is an immutable wrapper around a numeric counter value.
 * Equality is determined by value, not by reference.
 * Enforces that the value is always a safe integer.
 *
 * Imports: NONE (domain primitives only)
 */
export class CounterValue {
  /** @type {number} */
  #value;

  /**
   * @param {number} value - The numeric counter value.
   * @throws {Error} If value is not a finite, safe integer.
   */
  constructor(value) {
    if (typeof value !== 'number' || !Number.isFinite(value) || !Number.isInteger(value)) {
      throw new Error(`CounterValue: "${value}" is not a valid integer.`);
    }
    this.#value = value;
  }

  /** @returns {number} The raw numeric value. */
  get value() {
    return this.#value;
  }

  /**
   * Returns a new CounterValue incremented by the given amount.
   * @param {number} [amount=1]
   * @returns {CounterValue}
   */
  increment(amount = 1) {
    return new CounterValue(this.#value + amount);
  }

  /**
   * Returns a new CounterValue decremented by the given amount.
   * @param {number} [amount=1]
   * @returns {CounterValue}
   */
  decrement(amount = 1) {
    return new CounterValue(this.#value - amount);
  }

  /**
   * Value equality check.
   * @param {CounterValue} other
   * @returns {boolean}
   */
  equals(other) {
    if (!(other instanceof CounterValue)) {
      return false;
    }
    return this.#value === other.#value;
  }

  /** @returns {string} */
  toString() {
    return String(this.#value);
  }
}
