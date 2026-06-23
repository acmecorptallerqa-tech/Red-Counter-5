/**
 * @layer Application — Use Case
 *
 * ResetCounterUseCase resets a stored counter to 0 (or a specified value).
 * Delegates all bound-checking to the Counter entity (domain).
 *
 * Imports: domain/*, application/dtos only
 */
import { CounterDomainService } from '../../domain/services/CounterDomainService.js';
import { CounterOutputDto } from '../dtos/CounterOutputDto.js';

export class ResetCounterUseCase {
  /**
   * @param {import('../../domain/repositories/ICounterRepository.js').ICounterRepository} counterRepository
   */
  constructor(counterRepository) {
    this.#counterRepository = counterRepository;
  }

  /** @type {import('../../domain/repositories/ICounterRepository.js').ICounterRepository} */
  #counterRepository;

  /**
   * @param {import('../dtos/CounterInputDto.js').ResetCounterInputDto} dto
   * @returns {Promise<import('../dtos/CounterOutputDto.js').CounterOutputDto>}
   * @throws {Error} If the counter is not found or the reset value is out of bounds.
   */
  async execute(dto) {
    const { counterId, resetTo = 0 } = dto;

    const counter = await this.#counterRepository.findById(counterId);
    if (!counter) {
      throw new Error(`Counter "${counterId}" not found.`);
    }

    // Domain entity enforces bounds — throws if resetTo is invalid.
    counter.reset(resetTo);
    await this.#counterRepository.save(counter);

    return CounterOutputDto.fromEntity(
      counter,
      CounterDomainService.describeState(counter),
      CounterDomainService.canIncrement(counter),
      CounterDomainService.canDecrement(counter)
    );
  }
}
