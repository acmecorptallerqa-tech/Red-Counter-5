/**
 * @layer Domain — Entity
 *
 * Counter is the core entity of this application.
 * It owns its own invariants: it will never allow its value to exceed
 * the configured min/max bounds.
 *
 * Identity: `id` (string)
 * Lifecycle: created with an initial value; mutated via increment/decrement/reset.
 *
 * Imports: domain/value-objects only
 */
import { CounterValue } from '../value-objects/CounterValue.js';

export class Counter {
  /** @type {string} */
  #id;

  /** @type {CounterValue} */
  #value;

  /** @type {number} */
  #min;

  /** @type {number} */
  #max;

  /**
   * @param {object} params
   * @param {string} params.id       - Unique identifier for this counter.
   * @param {number} params.value    - Current numeric value.
   * @param {number} params.min      - Minimum allowed value (inclusive).
   * @param {number} params.max      - Maximum allowed value (inclusive).
   * @throws {Error} If params are invalid or value is out of bounds.
   */
  constructor({ id, value = 0, min = -Infinity, max = Infinity }) {
    if (!id || typeof id !== 'string' || id.trim() === '') {
      throw new Error('Counter: id must be a non-empty string.');
    }
    if (typeof min !== 'number' || typeof max !== 'number') {
      throw new Error('Counter: min and max must be numbers.');
    }
    if (min > max) {
      throw new Error(`Counter: min (${min}) cannot be greater than max (${max}).`);
    }

    this.#id = id;
    this.#min = min;
    this.#max = max;

    const counterValue = new CounterValue(value);
    this.#assertWithinBounds(counterValue.value);
    this.#value = counterValue;
  }

  /** @returns {string} */
  get id() {
    return this.#id;
  }

  /** @returns {number} */
  get value() {
    return this.#value.value;
  }

  /** @returns {number} */
  get min() {
    return this.#min;
  }

  /** @returns {number} */
  get max() {
    return this.#max;
  }

  /** @returns {boolean} Whether the counter is at its maximum value. */
  get isAtMax() {
    return this.#value.value >= this.#max;
  }

  /** @returns {boolean} Whether the counter is at its minimum value. */
  get isAtMin() {
    return this.#value.value <= this.#min;
  }

  /**
   * Increment the counter by 1 (or a custom amount).
   * @param {number} [amount=1]
   * @throws {Error} If the resulting value would exceed max.
   */
  increment(amount = 1) {
    const next = this.#value.increment(amount);
    this.#assertWithinBounds(next.value);
    this.#value = next;
  }

  /**
   * Decrement the counter by 1 (or a custom amount).
   * @param {number} [amount=1]
   * @throws {Error} If the resulting value would fall below min.
   */
  decrement(amount = 1) {
    const next = this.#value.decrement(amount);
    this.#assertWithinBounds(next.value);
    this.#value = next;
  }

  /**
   * Reset the counter to 0 (or a specified value).
   * @param {number} [resetTo=0]
   * @throws {Error} If resetTo is out of bounds.
   */
  reset(resetTo = 0) {
    const next = new CounterValue(resetTo);
    this.#assertWithinBounds(next.value);
    this.#value = next;
  }

  /**
   * @param {number} val
   * @throws {Error}
   */
  #assertWithinBounds(val) {
    if (val < this.#min) {
      throw new Error(
        `Counter: value ${val} is below the minimum allowed value of ${this.#min}.`
      );
    }
    if (val > this.#max) {
      throw new Error(
        `Counter: value ${val} exceeds the maximum allowed value of ${this.#max}.`
      );
    }
  }

  /**
   * Returns a plain-object snapshot (useful for persistence layers to read).
   * @returns {{ id: string, value: number, min: number, max: number }}
   */
  toSnapshot() {
    return {
      id: this.#id,
      value: this.#value.value,
      min: this.#min,
      max: this.#max,
    };
  }
}
