/**
 * @layer Application — Use Case
 *
 * DecrementCounterUseCase decrements a stored counter by a given amount (default: 1).
 * Delegates all bound-checking to the Counter entity (domain).
 *
 * Imports: domain/*, application/dtos only
 */
import { CounterDomainService } from '../../domain/services/CounterDomainService.js';
import { CounterOutputDto } from '../dtos/CounterOutputDto.js';

export class DecrementCounterUseCase {
  /**
   * @param {import('../../domain/repositories/ICounterRepository.js').ICounterRepository} counterRepository
   */
  constructor(counterRepository) {
    this.#counterRepository = counterRepository;
  }

  /** @type {import('../../domain/repositories/ICounterRepository.js').ICounterRepository} */
  #counterRepository;

  /**
   * @param {import('../dtos/CounterInputDto.js').DecrementCounterInputDto} dto
   * @returns {Promise<import('../dtos/CounterOutputDto.js').CounterOutputDto>}
   * @throws {Error} If the counter is not found or decrement would violate bounds.
   */
  async execute(dto) {
    const { counterId, amount = 1 } = dto;

    const counter = await this.#counterRepository.findById(counterId);
    if (!counter) {
      throw new Error(`Counter "${counterId}" not found.`);
    }

    // Domain entity enforces bounds — throws if decrement is invalid.
    counter.decrement(amount);
    await this.#counterRepository.save(counter);

    return CounterOutputDto.fromEntity(
      counter,
      CounterDomainService.describeState(counter),
      CounterDomainService.canIncrement(counter),
      CounterDomainService.canDecrement(counter)
    );
  }
}
