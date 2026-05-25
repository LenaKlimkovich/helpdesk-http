/**
 *  Основной класс приложения
 * */

import TicketForm from './TicketForm.js';
import TicketView from './TicketView.js';

export default class HelpDesk {
  constructor(container, ticketService) {
    if (!(container instanceof HTMLElement)) {
      throw new Error('This is not HTML element!');
    }

    this.container = container;
    this.ticketService = ticketService;
  }

  async init() {
    // кнопка "Добавить тикет"
    const addTicket = document.querySelector('.add-ticket');

    addTicket.addEventListener('click', () => {
      const form = new TicketForm(async (data) => {
        // создаём тикет на сервере
        const created = await this.ticketService.create(data);

        // рендерим новый тикет
        const view = new TicketView(created, this.ticketService);
        view.render();
      });

      form.render();
    });

    await this.loadTickets();
  }

  async loadTickets() {
    const tickets = await this.ticketService.list();

    tickets.forEach((ticket) => {
      const view = new TicketView(ticket, this.ticketService);
      view.render();
    });
  }
}
