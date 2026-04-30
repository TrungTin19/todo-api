import { Request, Response } from "express";

// Mảng lưu tạm
let tasks: any[] = [];
let nextId = 1;

export const getTasks = (req: Request, res: Response) => {
  res.json(tasks);
};

export const createTask = (req: Request, res: Response) => {
  const { title, description } = req.body;
  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "Title must be a non-empty string" });
  }
  if (description && description.length > 500) {
    return res.status(400).json({ error: "Description max 500 characters" });
  }
  const newTask = {
    id: nextId++,
    title,
    description: description || "",
    completed: false,
    createdAt: new Date(),
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
};
