/**
 * @layer Infrastructure — Repository Implementation
 *
 * LocalStorageCounterRepository implements ICounterRepository using the
 * browser's localStorage API as the persistence mechanism.
 *
 * Key format: "red-counter-2:counter:<id>"
 *
 * Mapping strategy:
 *   - On write: Counter.toSnapshot() → JSON string → localStorage
 *   - On read:  JSON string → plain object → new Counter(snapshot)
 *
 * Imports: domain/*, infrastructure/* (no interfaces layer)
 */
import { ICounterRepository } from '../../domain/repositories/ICounterRepository.js';
import { Counter } from '../../domain/entities/Counter.js';

const STORAGE_KEY_PREFIX = 'red-counter-2:counter:';

export class LocalStorageCounterRepository extends ICounterRepository {
  /**
   * @param {Storage} [storage=window.localStorage] - Injected for testability.
   */
  constructor(storage = window.localStorage) {
    super();
    this.#storage = storage;
  }

  /** @type {Storage} */
  #storage;

  /**
   * @param {string} id
   * @returns {string}
   */
  #keyFor(id) {
    return `${STORAGE_KEY_PREFIX}${id}`;
  }

  /**
   * Retrieve a Counter by ID.
   * Returns null if not found.
   *
   * @param {string} id
   * @returns {Promise<Counter | null>}
   */
  async findById(id) {
    try {
      const raw = this.#storage.getItem(this.#keyFor(id));
      if (raw === null) {
        return null;
      }

      const snapshot = JSON.parse(raw);
      return new Counter({
        id: snapshot.id,
        value: snapshot.value,
        min: snapshot.min,
        max: snapshot.max,
      });
    } catch (err) {
      // Catch corrupt storage data and treat it as "not found".
      console.warn(`LocalStorageCounterRepository: failed to read counter "${id}".`, err);
      return null;
    }
  }

  /**
   * Persist a Counter (create or update).
   *
   * @param {Counter} counter
   * @returns {Promise<void>}
   */
  async save(counter) {
    try {
      const snapshot = counter.toSnapshot();
      this.#storage.setItem(this.#keyFor(counter.id), JSON.stringify(snapshot));
    } catch (err) {
      throw new Error(
        `LocalStorageCounterRepository: failed to save counter "${counter.id}". ` +
          `Storage may be full or unavailable. ${err.message}`
      );
    }
  }

  /**
   * Remove a Counter by ID.
   *
   * @param {string} id
   * @returns {Promise<void>}
   */
  async deleteById(id) {
    this.#storage.removeItem(this.#keyFor(id));
  }
}
