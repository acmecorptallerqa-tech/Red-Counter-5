/**
 * @layer Domain — Repository Interface
 *
 * ICounterRepository defines the persistence contract for Counter entities.
 * This is an abstract interface (simulated in plain JS via an Error-throwing base class).
 * Implementations live exclusively in src/infrastructure/.
 *
 * Imports: NONE (domain primitives only)
 */
export class ICounterRepository {
  /**
   * Find a counter by its ID.
   * @param {string} _id
   * @returns {Promise<import('../entities/Counter.js').Counter | null>}
   */
  // eslint-disable-next-line no-unused-vars
  async findById(_id) {
    throw new Error('ICounterRepository.findById() is not implemented.');
  }

  /**
   * Persist a counter (create or update).
   * @param {import('../entities/Counter.js').Counter} _counter
   * @returns {Promise<void>}
   */
  // eslint-disable-next-line no-unused-vars
  async save(_counter) {
    throw new Error('ICounterRepository.save() is not implemented.');
  }

  /**
   * Remove a counter by its ID.
   * @param {string} _id
   * @returns {Promise<void>}
   */
  // eslint-disable-next-line no-unused-vars
  async deleteById(_id) {
    throw new Error('ICounterRepository.deleteById() is not implemented.');
  }
}
