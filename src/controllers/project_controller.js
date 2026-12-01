import express from "express";
import Project from "../models/project_model.js";
import mongoose from "mongoose";
export async function createProjeoct(req, res) {
  try {
    const { name, description, status, startDate, endDate, priority } =
      req.body;
    const data = { name, description, status, startDate, endDate, priority };
    const owner = req.user.id;
    const project = await Project.create({
      data,
      owner,
    });
    return res.status(200).json({
      success: true,
      message: "Project created successfully",
      project,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function getAllProjects(req, res) {
  try {
    const projects = await Project.find();
    if (!projects) {
      return res.status(400).json({
        success: false,
        message: "Failed to get projects",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Projects get successfully",
      projects,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function getProjectById(req, res) {
  try {
    const { _id } = req.params;
    const project = await Project.findById({ _id });
    if (!project) {
      return res.status(400).json({
        success: false,
        message: "Failed to get project",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Project get successfully",
      project,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function updateProject(req, res) {
  try {
    const { _id } = req.params;
    const { name, description, startDate, endDate, priority } = req.body;
    const project = await Project.findOneAndUpdate(
      { _id },
      {
        $set: {
          name,
          description,
          startDate,
          endDate,
          priority,
          endDate: new Date(),
        },
      },
      {
        runValidators: true,
      },
    );
    if (!project) {
      return res.status(400).json({
        success: false,
        message: "Failed to get project",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Project get successfully",
      project,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function deleteProject(req, res) {
  try {
    const { _id } = req.params;
    const project = await Project.findByIdAndDelete(_id);
    if (!project) {
      return res.status(400).json({
        success: false,
        message: "Failed to get project",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Project deleted successfully",
      project,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function addProjectMember(req, res) {
  try {
    const { _id, user } = req.params;
    const owner = req.user.id;
    const project = await Project.findByIdAndUpdate(
      { _id, user },
      {
        $set: {
          members,
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );
    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Failed to find the project or member",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Member added successfully",
      project,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function removeProjectMember(req, res) {
  try {
    const { _id, user } = req.params;
    const owner = req.user.id;
    const project = await Project.findByIdAndDelete({ _id, user });
    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Failed to find the project or member to delete",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Member added successfully",
      project,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function updateProjectStatus(req, res) {
  try {
    const { _id } = req.params;
    const status = req.body.status;
    const project = await Project.findByIdAndUpdate(
      { _id },
      {
        $set: {
          status,
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );
    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Failed to update project status",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Status updated successfully",
      project,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
