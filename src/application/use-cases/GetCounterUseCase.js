/**
 * @layer Application — Use Case
 *
 * GetCounterUseCase retrieves an existing counter by ID, or creates a new one
 * with sensible defaults if none exists yet (first-run initialisation).
 *
 * Imports: domain/*, application/dtos only
 */
import { Counter } from '../../domain/entities/Counter.js';
import { CounterDomainService } from '../../domain/services/CounterDomainService.js';
import { CounterOutputDto } from '../dtos/CounterOutputDto.js';

export class GetCounterUseCase {
  /**
   * @param {import('../../domain/repositories/ICounterRepository.js').ICounterRepository} counterRepository
   */
  constructor(counterRepository) {
    this.#counterRepository = counterRepository;
  }

  /** @type {import('../../domain/repositories/ICounterRepository.js').ICounterRepository} */
  #counterRepository;

  /**
   * @param {import('../dtos/CounterInputDto.js').GetCounterInputDto} dto
   * @returns {Promise<import('../dtos/CounterOutputDto.js').CounterOutputDto>}
   */
  async execute(dto) {
    const { counterId, min = -Infinity, max = Infinity, defaultValue = 0 } = dto;

    let counter = await this.#counterRepository.findById(counterId);

    if (!counter) {
      // First-run: create and persist a fresh counter with the given config.
      counter = new Counter({ id: counterId, value: defaultValue, min, max });
      await this.#counterRepository.save(counter);
    }

    return CounterOutputDto.fromEntity(
      counter,
      CounterDomainService.describeState(counter),
      CounterDomainService.canIncrement(counter),
      CounterDomainService.canDecrement(counter)
    );
  }
}
