/**
 *  Класс для связи с сервером.
 *  Содержит методы для отправки запросов на сервер и получения ответов
 * */
export default class TicketService {
  constructor(url) {
    this.url = url;
  }

  async list() {
    const response = await fetch(`${this.url}?method=allTickets`);
    return await response.json();
  }

  async get(id) {
    const response = await fetch(`${this.url}?method=ticketById&id=${id}`);
    return await response.json();
  }

  async create(data) {
    const response = await fetch(`${this.url}/?method=createTicket`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    return await response.json();
  }

  async update(id, data) {
    const response = await fetch(`${this.url}/?method=updateById&id=${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    return await response.json();
  }

 async delete(id) {
  return fetch(`${this.url}?method=deleteById&id=${id}`, {
    method: 'DELETE'
  });
}
}
