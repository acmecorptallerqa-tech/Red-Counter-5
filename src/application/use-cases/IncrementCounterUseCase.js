/**
 * @layer Application — Use Case
 *
 * IncrementCounterUseCase increments a stored counter by a given amount (default: 1).
 * Delegates all bound-checking to the Counter entity (domain).
 *
 * Imports: domain/*, application/dtos only
 */
import { CounterDomainService } from '../../domain/services/CounterDomainService.js';
import { CounterOutputDto } from '../dtos/CounterOutputDto.js';

export class IncrementCounterUseCase {
  /**
   * @param {import('../../domain/repositories/ICounterRepository.js').ICounterRepository} counterRepository
   */
  constructor(counterRepository) {
    this.#counterRepository = counterRepository;
  }

  /** @type {import('../../domain/repositories/ICounterRepository.js').ICounterRepository} */
  #counterRepository;

  /**
   * @param {import('../dtos/CounterInputDto.js').IncrementCounterInputDto} dto
   * @returns {Promise<import('../dtos/CounterOutputDto.js').CounterOutputDto>}
   * @throws {Error} If the counter is not found or increment would violate bounds.
   */
  async execute(dto) {
    const { counterId, amount = 1 } = dto;

    const counter = await this.#counterRepository.findById(counterId);
    if (!counter) {
      throw new Error(`Counter "${counterId}" not found.`);
    }

    // Domain entity enforces bounds — throws if increment is invalid.
    counter.increment(amount);
    await this.#counterRepository.save(counter);

    return CounterOutputDto.fromEntity(
      counter,
      CounterDomainService.describeState(counter),
      CounterDomainService.canIncrement(counter),
      CounterDomainService.canDecrement(counter)
    );
  }
}
