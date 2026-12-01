import express from "express";
import Notification from "../models/notification_model";

export async function getNotifications(req, res) {
  try {
    const { _id } = req.params;
    const notification = await Notification.find({ _id });
    if (notification.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No notification found for this task",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Message got successfully",
      notification,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}

export async function markAsRead(req, res) {
  try {
    const { _id } = req.params;
    const recipient = req.user.id;
    const notification = await Notification.findOneAndUpdate(
      { _id, recipient },
      {
        $set: {
          isRead: true,
          readAt: Date.now(),
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );
    if (!notification) {
      return res.status(400).json({
        success: false,
        message: "Failed to get notficiation",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Message readed successfully",
      notification,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}

export async function markAllAsRead(req, res) {
  try {
    const user = req.user.id;
    const allNotificaitons = await Notification.updateMany(
      {
        recipient: user,
        isRead: false,
      },
      {
        $set: {
          isRead: true,
          readAt: new Date(),
        },
      },
      {
        runValidators: true,
      },
    );
    return res.status(200).json({
      success: true,
      message: "Marked all as Read",
      modifiedCount: allNotificaitons.modifiedCount,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function deleteNotification(req, res) {
  try {
    const { _id } = req.params;
    const user = req.user.id;
    const notification = await Notification.findOneAndDelete({
      _id,
      recipient: user,
    });
    if (!notification) {
      return res.status(400).json({
        success: false,
        message: "Failed to get notficiation",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Notification Deleted successfully",
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
