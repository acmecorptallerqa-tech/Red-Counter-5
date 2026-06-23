/**
 * @layer Application — DTOs (Output)
 *
 * CounterOutputDto is the data shape returned by every counter use case.
 * It is a plain object — never a domain entity — so that the interfaces
 * layer has no knowledge of or dependency on domain internals.
 *
 * Imports: NONE
 */

/**
 * @typedef {object} CounterOutputDto
 * @property {string}  id          - The counter's unique identifier.
 * @property {number}  value       - Current numeric value.
 * @property {number}  min         - Configured minimum bound.
 * @property {number}  max         - Configured maximum bound.
 * @property {boolean} canIncrement - Whether incrementing by 1 is currently allowed.
 * @property {boolean} canDecrement - Whether decrementing by 1 is currently allowed.
 * @property {string}  stateLabel  - Human-readable description of current state.
 */

export const CounterOutputDto = {
  /**
   * Maps a Counter entity + domain service results into a plain output DTO.
   * This mapper lives in the application layer so the domain stays clean.
   *
   * @param {import('../../domain/entities/Counter.js').Counter} counter
   * @param {string} stateLabel
   * @param {boolean} canIncrement
   * @param {boolean} canDecrement
   * @returns {CounterOutputDto}
   */
  fromEntity(counter, stateLabel, canIncrement, canDecrement) {
    return {
      id: counter.id,
      value: counter.value,
      min: counter.min,
      max: counter.max,
      canIncrement,
      canDecrement,
      stateLabel,
    };
  },
};
