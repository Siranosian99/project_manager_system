import Comment from "../models/comment_model";

export async function createComment(req, res) {
  try {
    const { content, task } = req.body;
    const user = req.user.id;
    const comment = await Comment.create({
      content,
      task,
      user,
      isEdited: false,
    });
    return res.status(201).json({
      success: true,
      message: "Comment created successfully",
      comment,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function getTaskComments(req, res) {
  try {
    const { taskId } = req.params;
    const comments = await Comment.find(taskId).populate("user", "name");
    if (!comments) {
      return res.status(404).json({
        success: false,
        message: "Couldn't find the comments",
      });
    }
    if (comments.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No comments found for this task",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Comment created successfully",
      comments,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function updateComment(req, res) {
  try {
    const { id } = req.params;
    const user = req.user.id;
    const { content } = req.body;

    const updatedComment = await Comment.findOneAndUpdate(
      {
        _id: id,
        user,
      },
      {
        $set: {
          content,
          isEdited: true,
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );
    if (!updatedComment) {
      return res.status(404).json({
        success: false,
        message: "Cannot find the comment to update",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Commnet updated successfully",
      updatedComment,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function deleteComment(req, res) {
  try {
    const { id } = req.params;
    const user = req.user.id;

    const deletedComment = await Comment.findOneAndDelete({
      _id: id,
      user: user,
    });
    if (!deletedComment) {
      return res.status(404).json({
        success: false,
        message: "Cannot find the comment to delete",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Message Deleted successfully",
      deletedComment,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
