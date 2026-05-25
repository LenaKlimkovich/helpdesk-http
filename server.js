import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import * as crypto from "crypto";
import pino from 'pino';

const app = express();
const logger = pino({
  transport: {
    target: 'pino-pretty'
  }
});

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true })); 
// CORS preflight
// app.options('/*', cors());

let tickets = [
  {
    id: crypto.randomUUID(),
    name: "Поменять краску в принтере, ком. 404",
    description: "Принтер HP LJ-1210, картриджи на складе",
    status: false,
    created: Date.now(),
  },
  {
    id: crypto.randomUUID(),
    name: "Переустановить Windows, PC-Hall24",
    description: "",
    status: false,
    created: Date.now(),
  },
  {
    id: crypto.randomUUID(),
    name: "Установить обновление KB-31642dv3875",
    description: "Вышло критическое обновление для Windows",
    status: false,
    created: Date.now(),
  },
];

// ----------------------
// GET — получение тикетов
// ----------------------
app.get('/', (req, res) => {
  const { method, id } = req.query;

  switch (method) {
    case "allTickets":
      logger.info('All tickets has been called');
      return res.json(
        tickets.map(t => ({
          id: t.id,
          name: t.name,
          status: t.status,
          created: t.created,
          description: t.description,
        }))
      );

    case "ticketById": {
      const ticket = tickets.find(t => t.id === id);
      if (!ticket) return res.status(404).json({ message: "Ticket not found" });
      return res.json(ticket);
    }

    default:
      return res.status(400).json({ message: "Unknown method" });
  }
});

// ----------------------
// POST — создание тикета
// ----------------------
app.post('/', (req, res) => {
  if (req.query.method !== "createTicket") {
    return res.status(400).json({ message: "Unknown method" });
  }

  const data = req.body;
  const newTicket = {
    id: crypto.randomUUID(),
    name: data.name,
    description: data.description,
    status: false,
    created: Date.now(),
  };

  tickets.push(newTicket);
  logger.info(`New ticket created: ${JSON.stringify(newTicket)}`);
  res.json(newTicket);
});

// ----------------------
// PUT — обновление тикета
// ----------------------
app.put('/', (req, res) => {
  if (req.query.method !== "updateById") {
    return res.status(400).json({ message: "Unknown method" });
  }

  const ticket = tickets.find(t => t.id === req.query.id);
  if (!ticket) return res.status(404).json({ message: "Ticket not found" });

  Object.assign(ticket, req.body);
  logger.info(`Ticket updated: ${JSON.stringify(ticket)}`);
  console.log(JSON.stringify(ticket));
  res.json(ticket);
});

// ----------------------
// DELETE — удаление тикета
// ----------------------
app.delete('/', (req, res) => {
  console.log("DELETE query:", req.query);
  if (req.query.method !== "deleteById") {
    return res.status(400).json({ message: "Unknown method" });
  }

  tickets = tickets.filter(t => t.id !== req.query.id);
  res.status(204).end();
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  logger.info(`Server has been started on http://localhost:${port}`);
});
