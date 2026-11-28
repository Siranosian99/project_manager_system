import mongoose from "mongoose";
import Team from "../models/team_model.js";
import TeamMember from "../models/team_member.js";

export async function createTeam(req, res) {
  try {
    const { name, description, owner } = req.body;
    const data = { name, description, owner };
    const team = await Team.create({
      name,
      description,
      owner,
    });
    if (!data || !team) {
      return res.status(404).json({
        success: false,
        message: "Empty value can't create team",
      });
    }
    return res.status(201).json({
      success: true,
      message: "Team created successfully",
      team,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}
export async function getAllTeams(req, res) {
  try {
    const teams = await Team.find();
    if (!teams) {
      return res.status(404).json({
        success: false,
        message: "There is no teams",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Team get successfully",
      teams,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function getTeamById(req, res) {
  try {
    const { id } = req.params;
    const team = await Team.findById(id);
    if (!team) {
      return res.status(400).json({
        success: false,
        message: "Failed to get team",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Teams get successfully",
      team,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function updateTeam(req, res) {
  try {
    const { id } = req.params;
    const { name, description, owner } = req.body;
    const data = {
      name,
      description,
      owner,
    };
    const updatedTeam = await Team.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
    if (!updatedTeam) {
      return res.status(404).json({
        success: false,
        message: "Cannot find the team and update",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Team updated successfully",
      updatedTeam,
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function deleteTeam(req, res) {
  try {
    const { id } = req.params;
    const team = await Team.findByIdAndDelete(id);
    if (!team) {
      return res.status(400).json({
        success: false,
        message: "Team deleting failed",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Team deleted successfully",
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function addTeamMember(req, res) {
  try {
    const { id } = req.user;
    const {teamId } = req.params;
       if(!mongoose.Types.ObjectId.isValid(teamId)){
        return res.status(400).json({
        success:false,
        message: "Team membership not found",
    })
    }  
    const addMember = await TeamMember.create({
      team: teamId,
      user: id,
      role: "member",
    });
    return res.status(201).json({
      success: true,
      message: "Member added successfully",
      addMember,
    });
  } catch (e) {
       if (e.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "User already in this team",
      });
    }

    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
export async function removeTeamMember(req, res) {
  try {
    const { id: userId } = req.user;
        const { teamId } = req.
        ;

    if(!mongoose.Types.ObjectId.isValid(teamId)){
        return res.status(400).json({
        success:false,
        message: "Team membership not found",
    })
    }    
    const removeMember = await TeamMember.findOneAndDelete({
      team: teamId,
      user: userId,
    });
    if(!removeMember){
        return res.status(404).json({
        success:false,
        message: "Team membership not found",
    })
}
    return res.status(200).json({
        success:true,
        message:"Member deleted successfully",
        removeMember
    })
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
}
