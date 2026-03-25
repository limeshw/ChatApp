import express from "express";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
import {
  addMembers,
  deleteChat,
  getChatDetails,
  getMessages,
  getMyChats,
  getMyGroups,
  leaveGroup,
  newGroupChat,
  removeMembers,
  renameGroup,
  sendAttachments,
} from "../controllers/chat.controller.js";
import { attachmentsMulter } from "../middlewares/multer.middleware.js";
import {
  addMemberValidator,
  chatIdValidator,
  chatRenameValidator,
  newGroupChatValidator,
  removeMemberValidator,
  sendAttachmentsValidator,
  validateHandler,
} from "../lib/validators.lib.js";

const router = express.Router();

//Autherized routes
router.use(isAuthenticated);
router.post("/new", newGroupChatValidator(), validateHandler, newGroupChat);
router.get("/my", getMyChats);
router.get("/my/groups", getMyGroups);
router.put("/addmembers", addMemberValidator(), validateHandler, addMembers);
router.put("/removemember", removeMemberValidator(), validateHandler, removeMembers);
router.delete("/leave/:id", chatIdValidator(), validateHandler, leaveGroup);
router.post(
  "/message",
  attachmentsMulter,
  sendAttachmentsValidator(),
  validateHandler,
  sendAttachments,
);
router.get("/message/:id", chatIdValidator(), validateHandler, getMessages);

router
  .route("/:id")
  .get(chatIdValidator(), validateHandler, getChatDetails)
  .put(chatRenameValidator(), validateHandler, renameGroup)
  .delete(chatIdValidator(), validateHandler, deleteChat);

export default router;
