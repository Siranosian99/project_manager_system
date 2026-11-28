import express from "express";
import Task from "../models/task_model.js";

export async function createTask(req, res) {
  try {
    const {
      name,
      description,
      project,
      assignedTo,
      createdBy,
      status,
      priority,
      startDate,
      dueDate,
      completedAt,
    } = req.body;
    const task = await Task.create({
      name,
      description,
      project,
      assignedTo,
      createdBy,
      status,
      priority,
      startDate,
      dueDate,
      completedAt,
    });
    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

export async function getAllTasks(req, res) {
  try {
    const task = await Task.find();
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "There is no tasks",
      });
    }
    return res.status(200).json({
      success: true,
      task,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      success: false,
      message: e,
    });
  }
}
export async function getTaskById(req, res) {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Task founded",
      task,
    });
  } catch (e) {
    console.error(e);
    res.status(400).json({
      success: false,
      message: e.message,
    });
  }
}
export async function updateTask(req, res) {
  try {
    const { id } = req.params;
    const { name, description, status, priority, dueDate } = req.body;
    const data = {
      name,
      description,
      status,
      priority,
      dueDate,
    };
    const updatedTask = await Task.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
    if (!updatedTask || !id) {
      return res.status(404).json({
        success: false,
        message: "Failed to find task to update",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Task updated successfully",
      updatedTask,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function deleteTask(req, res) {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Failed to find task to delete",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete task",
    });
  }
}
export async function assignTask() {
  try {
    const { id } = req.params;
    const { assignedTo } = req.body;
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { assignedTo },
      {
        new: true,
        runValidators: true,
      },
    );
    if (!id) {
      return res.status(400).json({
        success: false,
      });
    }
    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: "Failed to update task",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Task updated successfully",
      updatedTask,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}

/*
export async function updateTaskStatus() {
  try {
  } catch (e) {}
}
export async function updateTaskPriority() {
  try {
  } catch (e) {}
}

export async function updateTaskDeadline() {
  try {
  } catch (e) {}
}

 */
