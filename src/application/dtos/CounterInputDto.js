/**
 * @layer Application — DTOs (Input)
 *
 * Plain data objects that represent the input contracts for counter use cases.
 * No business logic lives here — these are just typed data carriers.
 *
 * Imports: NONE
 */

/**
 * Input DTO for fetching or initialising a counter.
 * @typedef {object} GetCounterInputDto
 * @property {string} counterId - The ID of the counter to retrieve.
 * @property {number} [min]     - Minimum bound (used on first-time init).
 * @property {number} [max]     - Maximum bound (used on first-time init).
 * @property {number} [defaultValue] - Default value if counter doesn't yet exist.
 */

/**
 * Input DTO for incrementing a counter.
 * @typedef {object} IncrementCounterInputDto
 * @property {string} counterId    - The ID of the counter to increment.
 * @property {number} [amount=1]   - How much to increment by.
 */

/**
 * Input DTO for decrementing a counter.
 * @typedef {object} DecrementCounterInputDto
 * @property {string} counterId    - The ID of the counter to decrement.
 * @property {number} [amount=1]   - How much to decrement by.
 */

/**
 * Input DTO for resetting a counter.
 * @typedef {object} ResetCounterInputDto
 * @property {string} counterId    - The ID of the counter to reset.
 * @property {number} [resetTo=0]  - Value to reset to.
 */

// No classes needed — these are pure shape/type definitions via JSDoc.
// Factory helpers are provided for convenience and validation at the boundary.

export const CounterInputDto = {
  /**
   * @param {string} counterId
   * @param {object} [opts]
   * @param {number} [opts.min]
   * @param {number} [opts.max]
   * @param {number} [opts.defaultValue]
   * @returns {GetCounterInputDto}
   */
  forGet(counterId, { min, max, defaultValue } = {}) {
    return { counterId, min, max, defaultValue };
  },

  /**
   * @param {string} counterId
   * @param {number} [amount=1]
   * @returns {IncrementCounterInputDto}
   */
  forIncrement(counterId, amount = 1) {
    return { counterId, amount };
  },

  /**
   * @param {string} counterId
   * @param {number} [amount=1]
   * @returns {DecrementCounterInputDto}
   */
  forDecrement(counterId, amount = 1) {
    return { counterId, amount };
  },

  /**
   * @param {string} counterId
   * @param {number} [resetTo=0]
   * @returns {ResetCounterInputDto}
   */
  forReset(counterId, resetTo = 0) {
    return { counterId, resetTo };
  },
};
