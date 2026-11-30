import express from "express";
import Comment from "../models/comment_model";
export async function createComment(req,res) {
  try {
    const {content,isEdited}=req.params
    const {task}=req.body
    const {user}=req.body
    const comment=await Comment.create({
      content,
      task,
      user,
      isEdited
    })
    return res.status(200).json({
      success:true,
      message:"Comment created successfully",
      comment
    })
  } catch (e) {
    return res.status(500).json({
      message:e.message
    })
  }
}
export async function getTaskComments() {
  try {
  } catch (e) {}
}
export async function updateComment() {
  try {
  } catch (e) {}
}
export async function deleteComment() {
  try {
  } catch (e) {}
}
