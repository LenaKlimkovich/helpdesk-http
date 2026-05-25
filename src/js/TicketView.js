/**
 *  Класс для отображения тикетов на странице.
 *  Он содержит методы для генерации разметки тикета.
 * */
// constructor({ id, name, description, status, created }) {
//     this.id = id;
//     this.name = name;
//     this.description = description;
//     this.status = status;
//     this.created = created;
//   }
import Ticket from './Ticket.js';
import TicketService from './TicketService.js';

const ticketsContainer = document.querySelector('.tickets-container');
const addTicket = document.querySelector('.add-ticket');

export default class TicketView {
  constructor(ticket, service) {
    this.ticket = ticket;
    this.service = service; 
  }

  createTicket() {
    const container = document.createElement('div');
    container.classList.add('ticket');
    container.dataset.id = this.ticket.id;

    const containerFirst = document.createElement('div');
    containerFirst.classList.add('ticketFirst');

    const containerSecond = document.createElement('div');
    containerSecond.classList.add('ticketSecond');

    const status = document.createElement('input');
    status.type = 'checkbox';
    status.classList.add('ticket-status');
    status.checked = this.ticket.status;

    const span = document.createElement('span');

    const name = document.createElement('div');
    name.classList.add('ticket-name');
    name.textContent = this.ticket.name;

    const description = document.createElement('div');
    description.classList.add('ticket-description');
    description.textContent = this.ticket.description;

    const date = document.createElement('span');
    date.classList.add('ticket-date');
    const dateNow = new Date(this.ticket.created);
    const formatted =
      dateNow.toLocaleDateString('ru-RU') +
      ' ' +
      dateNow.toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
      });
    date.textContent = formatted;

    const editBtn = document.createElement('button');
    editBtn.classList.add('ticket-edit');
    editBtn.textContent = '✎';

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('ticket-delete');
    deleteBtn.textContent = '✖';
    container.append(containerFirst, containerSecond);
    containerFirst.append(status, span, name);
    containerSecond.append(date, editBtn, deleteBtn);
    name.append(description);

    span.addEventListener('click', () => {
      status.checked = !status.checked;
      this.changeStatus(status);
    });
    status.addEventListener('click', () => this.changeStatus(status));
    name.addEventListener('click', () => this.showDescription());
    editBtn.addEventListener('click', () => this.editTicket());
    deleteBtn.addEventListener('click', () => this.removeTicket());

    this.element = container;
    return container;
  }

  changeStatus(el) {
    const isChecked = el.checked;

    // Обновляем data-атрибут у корневого элемента тикета
    this.element.dataset.status = isChecked ? 'checked' : 'unchecked';

    this.ticket.status = isChecked;
     this.service.update(this.ticket.id, this.ticket);

  }

  showDescription() {
    const description = this.element.querySelector('.ticket-description');
    if (description.textContent === '') {
      description.textContent = 'Описание задачи отсутствует';
    }
    if (description.textContent !== '') {
    this.service.get(this.ticket.id);
    }
    description.classList.toggle('visible');
  }

  async editTicket() {
    const full = await this.service.get(this.ticket.id);
    this.ticket.description = full.description;
    this.ticket.name = full.name;
    const editModal = document.createElement('div');
    editModal.classList.add('modal-edit');

    editModal.innerHTML = `
    <div class="modal-content">
      <p>Изменить тикет<p>
      <div class="form-content">
        <label for="edit-name">Краткое описание</label>
        <input type="text" id="edit-name" required value="${this.ticket.name}" />

        <label for="edit-desc">Подробное описание</label>
        <textarea id="edit-desc" required>${this.ticket.description || ''}</textarea>
      </div>

      <div class="modal-buttons">
        <button class="btn-cancel">Отмена</button>
        <button class="btn-confirm">Ок</button>
      </div>
    </div>
  `;

    document.body.append(editModal);

    const nameInput = editModal.querySelector('#edit-name');
    const descInput = editModal.querySelector('#edit-desc');

    editModal.querySelector('.btn-cancel').addEventListener('click', () => {
      editModal.remove();
     
    });

editModal.querySelector('.btn-confirm').addEventListener('click', async () => {
  this.ticket.name = nameInput.value.trim();
  this.ticket.description = descInput.value.trim();

  // обновляем DOM
  const nameEl = this.element.querySelector('.ticket-name');
  nameEl.childNodes[0].textContent = this.ticket.name;

  const descEl = this.element.querySelector('.ticket-name .ticket-description');
  descEl.textContent = this.ticket.description;

  // отправляем на сервер
  await this.service.update(this.ticket.id, this.ticket);

  editModal.remove();
})
  }

  removeTicket() {
    const removeModal = document.createElement('div');
    removeModal.classList.add('modal-remove');

    removeModal.innerHTML = `
      <div class="modal-content">
        <p>Удалить тикет<p>
        <p>Вы уверены, что хотите удалить тикет? Это действие необратимо</p>
        <div class="modal-buttons">
          <button class="btn-cancel">Отмена</button>
          <button class="btn-confirm">Ок</button>
        </div>
      </div>
    `;

    document.body.append(removeModal);
    removeModal.querySelector('.btn-confirm').addEventListener('click', () => {
      removeModal.remove();
      this.service.delete(this.ticket.id);
      this.element.remove();
    });

    removeModal.querySelector('.btn-cancel').addEventListener('click', () => {
      removeModal.remove();
    });
  }

  render() {
    if (!this.element) {
      this.createTicket();
    }
    ticketsContainer.append(this.element);
  }
}
