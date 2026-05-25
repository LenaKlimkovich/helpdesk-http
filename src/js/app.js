import HelpDesk from './HelpDesk.js';
import TicketView from './TicketView.js';
import TicketService from './TicketService.js';

async function init() {
  const root = document.getElementById('root');

  // создаём сервис (укажи свой URL, если другой)
  const ticketService = new TicketService('http://localhost:3000')

  // создаём приложение
  const app = new HelpDesk(root, ticketService);
  app.init();

  // загружаем список тикетов
  const tickets = await ticketService.list();

  // рендерим каждый тикет
  tickets.forEach((ticket) => {
    const view = new TicketView(ticket, ticketService);
  
  });
}

init();
