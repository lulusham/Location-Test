import { Request, Response } from "express";
import { prisma } from "../config/db";

export const listTickets = async (_req: Request, res: Response) => {
  const tickets = await prisma.ticket.findMany({
    include: { user: true },
  });
  res.json(tickets);
};

export const createTicket = async (req: Request, res: Response) => {
  const { title, description, userId } = req.body;

  const containsSensitive =
    /password|secret|key|ssn|credit/i.test(description);

  const ticket = await prisma.ticket.create({
    data: { title, description, userId, containsSensitive },
  });

  // DLP demo: logging full description is a data leak
  console.log("Created ticket:", ticket);

  res.status(201).json(ticket);
};
