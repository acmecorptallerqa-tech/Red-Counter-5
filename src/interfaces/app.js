/**
 * @layer Interfaces — Application Entry Point / Composition Root
 *
 * This is the only file allowed to know about ALL layers simultaneously.
 * It wires up:
 *   - Infrastructure (repository implementation)
 *   - Application (use cases, injected with the repository)
 *   - Interfaces (controller, injected with use cases)
 *   - DOM event listeners
 *
 * Nothing here contains business logic.
 * Imports: application/use-cases, infrastructure/repositories, interfaces/controllers
 */

import { LocalStorageCounterRepository } from '../infrastructure/repositories/LocalStorageCounterRepository.js';

import { GetCounterUseCase } from '../application/use-cases/GetCounterUseCase.js';
import { IncrementCounterUseCase } from '../application/use-cases/IncrementCounterUseCase.js';
import { DecrementCounterUseCase } from '../application/use-cases/DecrementCounterUseCase.js';
import { ResetCounterUseCase } from '../application/use-cases/ResetCounterUseCase.js';

import { CounterController } from './controllers/CounterController.js';

// ─── DOM References ──────────────────────────────────────────────────────────

const valueEl = document.getElementById('counter-value');
const stateLabelEl = document.getElementById('counter-state-label');
const btnIncrement = document.getElementById('btn-increment');
const btnDecrement = document.getElementById('btn-decrement');
const btnReset = document.getElementById('btn-reset');
const errorBannerEl = document.getElementById('error-banner');
const errorMessageEl = document.getElementById('error-message');
const errorDismissEl = document.getElementById('error-dismiss');

// ─── Renderer ────────────────────────────────────────────────────────────────

/**
 * Pure rendering function — takes a CounterOutputDto and updates the DOM.
 * No logic; only DOM mutations.
 *
 * @param {import('../application/dtos/CounterOutputDto.js').CounterOutputDto} dto
 */
function render(dto) {
  // Value display
  valueEl.textContent = dto.value;
  valueEl.setAttribute('aria-label', `Current count: ${dto.value}`);

  // State label
  stateLabelEl.textContent = dto.stateLabel;

  // Button disabled states — reflects domain boundaries
  btnIncrement.disabled = !dto.canIncrement;
  btnDecrement.disabled = !dto.canDecrement;

  // Add/remove visual modifiers based on value sign
  valueEl.classList.remove('counter-value--positive', 'counter-value--negative', 'counter-value--zero');
  if (dto.value > 0) {
    valueEl.classList.add('counter-value--positive');
  } else if (dto.value < 0) {
    valueEl.classList.add('counter-value--negative');
  } else {
    valueEl.classList.add('counter-value--zero');
  }

  // Hide error banner on successful update
  hideError();
}

/**
 * Displays an error message in the error banner.
 * @param {string} message
 */
function showError(message) {
  errorMessageEl.textContent = message;
  errorBannerEl.hidden = false;
  errorBannerEl.setAttribute('aria-live', 'assertive');
}

/** Hides the error banner. */
function hideError() {
  errorBannerEl.hidden = true;
  errorMessageEl.textContent = '';
}

// ─── Dependency Injection (Composition Root) ─────────────────────────────────

const counterRepository = new LocalStorageCounterRepository();

const getCounterUseCase = new GetCounterUseCase(counterRepository);
const incrementCounterUseCase = new IncrementCounterUseCase(counterRepository);
const decrementCounterUseCase = new DecrementCounterUseCase(counterRepository);
const resetCounterUseCase = new ResetCounterUseCase(counterRepository);

const controller = new CounterController({
  getCounterUseCase,
  incrementCounterUseCase,
  decrementCounterUseCase,
  resetCounterUseCase,
  onUpdate: render,
  onError: showError,
});

// ─── Event Listeners ─────────────────────────────────────────────────────────

btnIncrement.addEventListener('click', () => controller.handleIncrement());
btnDecrement.addEventListener('click', () => controller.handleDecrement());
btnReset.addEventListener('click', () => controller.handleReset());
errorDismissEl.addEventListener('click', hideError);

// Keyboard shortcuts: ArrowUp / ArrowDown / r
document.addEventListener('keydown', (event) => {
  // Ignore keypresses while focus is on an interactive element (other than the body)
  if (event.target !== document.body && event.target.tagName !== 'MAIN') {
    return;
  }
  switch (event.key) {
    case 'ArrowUp':
      event.preventDefault();
      controller.handleIncrement();
      break;
    case 'ArrowDown':
      event.preventDefault();
      controller.handleDecrement();
      break;
    case 'r':
    case 'R':
      controller.handleReset();
      break;
  }
});

// ─── Boot ─────────────────────────────────────────────────────────────────────

controller.init({
  counterId: 'main',
  min: -999,
  max: 999,
  defaultValue: 0,
});
