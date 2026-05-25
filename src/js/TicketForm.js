/**
 *  Класс для создания формы создания нового тикета
 * */
export default class TicketForm {
  constructor(onSubmit) {
    this.onSubmit = onSubmit;
    this.element = null;
  }

  render() {
    const modal = document.createElement('div');
    modal.classList.add('modal-create');

    modal.innerHTML = `
      <div class="modal-content">
        <p>Добавить тикет<p>
        <div class="form-content">
          <label for="create-name">Краткое описание</label>
          <input type="text" id="create-name" required />

          <label for="create-desc">Подробное описание</label>
          <textarea id="create-desc" required></textarea>
        </div>

        <div class="modal-buttons">
          <button class="btn-cancel">Отмена</button>
          <button class="btn-confirm">Ок</button>
        </div>
      </div>
    `;

    document.body.append(modal);
    this.element = modal;

    const nameInput = modal.querySelector('#create-name');
    const descInput = modal.querySelector('#create-desc');

    modal.querySelector('.btn-cancel').addEventListener('click', () => {
      modal.remove();
    });

    modal.querySelector('.btn-confirm').addEventListener('click', () => {
      const name = nameInput.value.trim();
      const description = descInput.value.trim();

      if (!name) return;

      this.onSubmit({
        name,
        description,
        status: false,
        created: Date.now(),
      });
      modal.remove();
    });
  }
}
