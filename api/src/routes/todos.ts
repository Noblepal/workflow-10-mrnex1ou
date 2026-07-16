import { Router, Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Todo } from "../entities/Todo";

const router = Router();
const repo = () => AppDataSource.getRepository(Todo);

/**
 * @swagger
 * /api/todos:
 *   get:
 *     summary: Get all todos
 *     responses:
 *       200:
 *         description: List of todo items
 */
router.get("/", async (_req: Request, res: Response) => {
  const todos = await repo().find({ order: { createdAt: "ASC" } });
  res.json(todos);
});

/**
 * @swagger
 * /api/todos:
 *   post:
 *     summary: Create a new todo
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [text]
 *             properties:
 *               text:
 *                 type: string
 *     responses:
 *       201:
 *         description: Created todo
 *       400:
 *         description: Missing text
 */
router.post("/", async (req: Request, res: Response) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    res.status(400).json({ error: "Text is required" });
    return;
  }
  const todo = repo().create({
    id: crypto.randomUUID(),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  });
  await repo().save(todo);
  res.status(201).json(todo);
});

/**
 * @swagger
 * /api/todos/{id}/toggle:
 *   patch:
 *     summary: Toggle a todo's completed status
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Updated todo
 *       404:
 *         description: Todo not found
 */
router.patch("/:id/toggle", async (req: Request, res: Response) => {
  const todo = await repo().findOneBy({ id: req.params.id });
  if (!todo) {
    res.status(404).json({ error: "Todo not found" });
    return;
  }
  todo.completed = !todo.completed;
  await repo().save(todo);
  res.json(todo);
});

/**
 * @swagger
 * /api/todos/{id}:
 *   delete:
 *     summary: Delete a todo
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Deleted
 *       404:
 *         description: Todo not found
 */
router.delete("/:id", async (req: Request, res: Response) => {
  const todo = await repo().findOneBy({ id: req.params.id });
  if (!todo) {
    res.status(404).json({ error: "Todo not found" });
    return;
  }
  await repo().remove(todo);
  res.status(204).send();
});

export default router;
