/**
 * @layer Interfaces — Controller
 *
 * CounterController is the thin bridge between the DOM and the application use cases.
 * Responsibilities:
 *   1. Capture user events (button clicks, keyboard)
 *   2. Build input DTOs
 *   3. Call the appropriate use case
 *   4. Hand the output DTO to the renderer
 *
 * Contains NO business logic.
 * Imports: application/use-cases, application/dtos only (no domain, no infrastructure).
 */
import { CounterInputDto } from '../../application/dtos/CounterInputDto.js';

export class CounterController {
  /**
   * @param {object} params
   * @param {import('../../application/use-cases/GetCounterUseCase.js').GetCounterUseCase}         params.getCounterUseCase
   * @param {import('../../application/use-cases/IncrementCounterUseCase.js').IncrementCounterUseCase} params.incrementCounterUseCase
   * @param {import('../../application/use-cases/DecrementCounterUseCase.js').DecrementCounterUseCase} params.decrementCounterUseCase
   * @param {import('../../application/use-cases/ResetCounterUseCase.js').ResetCounterUseCase}     params.resetCounterUseCase
   * @param {function(import('../../application/dtos/CounterOutputDto.js').CounterOutputDto): void} params.onUpdate
   * @param {function(string): void} params.onError
   */
  constructor({
    getCounterUseCase,
    incrementCounterUseCase,
    decrementCounterUseCase,
    resetCounterUseCase,
    onUpdate,
    onError,
  }) {
    this.#getCounterUseCase = getCounterUseCase;
    this.#incrementCounterUseCase = incrementCounterUseCase;
    this.#decrementCounterUseCase = decrementCounterUseCase;
    this.#resetCounterUseCase = resetCounterUseCase;
    this.#onUpdate = onUpdate;
    this.#onError = onError;
  }

  #getCounterUseCase;
  #incrementCounterUseCase;
  #decrementCounterUseCase;
  #resetCounterUseCase;
  #onUpdate;
  #onError;

  /** @type {string} */
  #counterId = 'main';

  /**
   * Initialise the counter — fetch or create, then render.
   * @param {object} [opts]
   * @param {string} [opts.counterId='main']
   * @param {number} [opts.min]
   * @param {number} [opts.max]
   * @param {number} [opts.defaultValue]
   * @returns {Promise<void>}
   */
  async init({ counterId = 'main', min, max, defaultValue } = {}) {
    this.#counterId = counterId;
    await this.#run(() =>
      this.#getCounterUseCase.execute(
        CounterInputDto.forGet(counterId, { min, max, defaultValue })
      )
    );
  }

  /**
   * Handle an increment action.
   * @param {number} [amount=1]
   * @returns {Promise<void>}
   */
  async handleIncrement(amount = 1) {
    await this.#run(() =>
      this.#incrementCounterUseCase.execute(
        CounterInputDto.forIncrement(this.#counterId, amount)
      )
    );
  }

  /**
   * Handle a decrement action.
   * @param {number} [amount=1]
   * @returns {Promise<void>}
   */
  async handleDecrement(amount = 1) {
    await this.#run(() =>
      this.#decrementCounterUseCase.execute(
        CounterInputDto.forDecrement(this.#counterId, amount)
      )
    );
  }

  /**
   * Handle a reset action.
   * @param {number} [resetTo=0]
   * @returns {Promise<void>}
   */
  async handleReset(resetTo = 0) {
    await this.#run(() =>
      this.#resetCounterUseCase.execute(CounterInputDto.forReset(this.#counterId, resetTo))
    );
  }

  /**
   * Shared runner: executes a use case, forwards result or error to the appropriate callback.
   * @param {function(): Promise<import('../../application/dtos/CounterOutputDto.js').CounterOutputDto>} useCaseFn
   */
  async #run(useCaseFn) {
    try {
      const result = await useCaseFn();
      this.#onUpdate(result);
    } catch (err) {
      this.#onError(err instanceof Error ? err.message : String(err));
    }
  }
}
