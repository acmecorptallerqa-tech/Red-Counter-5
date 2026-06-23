/**
 * @layer Domain — Domain Service
 *
 * CounterDomainService contains domain logic that spans concerns beyond
 * what belongs to the Counter entity alone. For example: computing a
 * display label, or determining whether two counters can be merged.
 *
 * Imports: domain/entities, domain/value-objects only
 */
import { Counter } from '../entities/Counter.js';

export class CounterDomainService {
  /**
   * Returns a human-readable label describing the current state of a counter.
   * This is business-level display logic (not UI formatting).
   *
   * @param {Counter} counter
   * @returns {string}
   */
  static describeState(counter) {
    if (!(counter instanceof Counter)) {
      throw new Error('CounterDomainService.describeState: expected a Counter entity.');
    }

    if (counter.isAtMax) {
      return 'Maximum reached';
    }
    if (counter.isAtMin) {
      return 'Minimum reached';
    }
    if (counter.value === 0) {
      return 'At zero';
    }
    if (counter.value > 0) {
      return 'Positive';
    }
    return 'Negative';
  }

  /**
   * Returns true if incrementing by the given amount would exceed the counter's max.
   * Use this to pre-validate before calling increment (avoids thrown exceptions in UI).
   *
   * @param {Counter} counter
   * @param {number} [amount=1]
   * @returns {boolean}
   */
  static canIncrement(counter, amount = 1) {
    if (!(counter instanceof Counter)) {
      throw new Error('CounterDomainService.canIncrement: expected a Counter entity.');
    }
    return counter.value + amount <= counter.max;
  }

  /**
   * Returns true if decrementing by the given amount would fall below the counter's min.
   * Use this to pre-validate before calling decrement.
   *
   * @param {Counter} counter
   * @param {number} [amount=1]
   * @returns {boolean}
   */
  static canDecrement(counter, amount = 1) {
    if (!(counter instanceof Counter)) {
      throw new Error('CounterDomainService.canDecrement: expected a Counter entity.');
    }
    return counter.value - amount >= counter.min;
  }
}
