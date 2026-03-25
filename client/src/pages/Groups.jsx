import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Done as DoneIcon,
  Edit as EditIcon,
  KeyboardBackspace as KeyboardBackspaceIcon,
  Menu as MenuIcon,
} from "@mui/icons-material";
import {
  Backdrop,
  Box,
  Button,
  CircularProgress,
  Drawer,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { lazy, memo, Suspense, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AvatarCard from "../components/shared/AvatarCard";
import UserItem from "../components/shared/UserItem";
import { Link } from "../components/styles/StyledComponents";
import { bgGradient, matBlack } from "../constants/color";
import { sampleChats, sampleUsers } from "../constants/sampleData";
import { useAddGroupMembersMutation, useChatDetailsQuery, useDeleteChatMutation, useMyGroupsQuery, useRemoveGroupMemberMutation, useRenameGroupMutation } from "../redux/api/api";
import { useAsyncMutation, useErrors } from "../hooks/hooks";
import { LayoutLoader } from "../components/layout/Loaders";
import { useDispatch, useSelector } from "react-redux";
import { setIsAddMember } from "../redux/reducers/misc";

const ConfirmDeleteDialog = lazy(
  () => import("../components/dialogs/ConfirmDeleteDialog"),
);

const AddMemberDialog = lazy(
  () => import("../components/dialogs/AddMemberDialog"),
);


const Groups = () => {
  const chatId = useSearchParams()[0].get("group");

  const navigate = useNavigate();

  const myGroups = useMyGroupsQuery("")
  // console.log(myGroups.data);

  const dispatch = useDispatch();

  const {isAddMember} = useSelector((state) => state.misc);

  const groupDetails = useChatDetailsQuery({chatId , populate:true},
    {skip:!chatId}
  )  

  const [ updateGroup , isLoadingGroupName] = useAsyncMutation(useRenameGroupMutation);
  const [removeMember , isLoadingRemoveMember] = useAsyncMutation(useRemoveGroupMemberMutation);
  const [deleteGroup , isLoadingDeleteGroup] = useAsyncMutation(useDeleteChatMutation);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupNameUpdatedValue, setGroupNameUpdatedValue] = useState("");
  const [confirmDeleteDialog, setConfirmDeleteDialog] = useState(false);

  const [members, setMembers] = useState([]);

  const errors = [
    {
    isError : myGroups.isError,
    error:myGroups.error,
  },{
    isError : groupDetails.isError,
    error:groupDetails.error,
  }]
  useErrors(errors);

  useEffect(() => {
    const groupData = groupDetails.data;
    if (groupData) {
      setGroupName(groupData.chat.name);
      setGroupNameUpdatedValue(groupData.chat.name);
      setMembers(groupData.chat.members);
    }

    return () => {
      setGroupName("");
      setGroupNameUpdatedValue("");
      setMembers([]);
      setIsEdit(false);
    };
  }, [groupDetails.data]);


  const navigateBack = () => navigate("/");

  const handleMobile = () => setIsMobileMenuOpen((prev) => !prev);
  const handleMobileClose = () => setIsMobileMenuOpen(false);

  const updateGroupName = () => {
    setIsEdit(true);
    updateGroup("Updating Group Name...",
      {chatId , name:groupNameUpdatedValue}
    )
  }

  const openAddMemberHandler = () => {
    dispatch(setIsAddMember(true));
    console.log("Add Members");
  };

  const openConfirmDeleteHandler = () => {
    setConfirmDeleteDialog(true);
  };

  const closeConfirmDeleteHandler = () => {
    setConfirmDeleteDialog(false);
  };

  const deleteHandler = () => {
    deleteGroup("Deleting Group...",chatId);
    closeConfirmDeleteHandler();
    navigate("/groups")
  };

  const removeMemberHandler = (userId) => {
    removeMember("Removing Member...",{chatId , userId})
  };

  useEffect(() => {
    if (chatId) {
      setGroupName(`Group Name ${chatId}`);
      setGroupNameUpdatedValue(`Group Name ${chatId}`);
    }

    return () => {
      setGroupName("");
      setGroupNameUpdatedValue("");
      setIsEdit(false);
    };
  }, [chatId]);

  /* ================= ICON BUTTONS ================= */

  const IconBtns = (
    <>
      <Box
        sx={{
          display: { xs: "block", sm: "none" },
          position: "fixed",
          right: "1rem",
          top: "1rem",
          zIndex: 1000,
        }}
      >
        <Tooltip title="Menu">
          <IconButton onClick={handleMobile}>
            <MenuIcon />
          </IconButton>
        </Tooltip>
      </Box>

      <Tooltip title="Back">
        <IconButton
          sx={{
            position: "absolute",
            top: "2rem",
            left: "2rem",
            bgcolor: matBlack,
            color: "white",
            ":hover": {
              bgcolor: "rgba(0,0,0,0.7)",
            },
          }}
          onClick={navigateBack}
        >
          <KeyboardBackspaceIcon />
        </IconButton>
      </Tooltip>
    </>
  );

  /* ================= GROUP NAME ================= */

  const GroupName = (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="center"
      spacing="1rem"
      padding="3rem"
    >
      {isEdit ? (
        <>
          <TextField
            value={groupNameUpdatedValue}
            onChange={(e) => setGroupNameUpdatedValue(e.target.value)}
          />
          <IconButton onClick={updateGroupName} disabled={isLoadingGroupName} >
            <DoneIcon />
          </IconButton>
        </>
      ) : (
        <>
          <Typography variant="h4">{groupName}</Typography>
          <IconButton onClick={() => setIsEdit(true)} disabled={isLoadingGroupName}>
            <EditIcon />
          </IconButton>
        </>
      )}
    </Stack>
  );

  /* ================= BUTTON GROUP ================= */

  const ButtonGroup = (
    <Stack
      direction={{ xs: "column-reverse", sm: "row" }}
      spacing="1rem"
      p={{ xs: "0", sm: "1rem", md: "1rem 4rem" }}
    >
      <Button
        size="large"
        color="error"
        startIcon={<DeleteIcon />}
        onClick={openConfirmDeleteHandler}
      >
        Delete Group
      </Button>

      <Button
        size="large"
        variant="contained"
        startIcon={<AddIcon />}
        onClick={openAddMemberHandler}
      >
        Add Members
      </Button>
    </Stack>
  );

  return myGroups.isLoading?<LayoutLoader/> : (
    <>
      {/* ================= PAGE LAYOUT ================= */}
      <Box
        sx={{
          height: "100%",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "300px 1fr",
          },
        }}
      >
        {/* LEFT SIDEBAR */}
        <Box
          sx={{
            display: { xs: "none", sm: "block" },
          }}
        >
          <GroupList myGroups={myGroups?.data?.groups} chatId={chatId} />
        </Box>

        
        {/* CENTER CONTENT  . IN THIS CENTER CONTENT I MADE A SMALL CHANGE FROM THE LINE BELOW THE {ICONBUTTON} UPTO {ButtonGroup} , ITS PREVIOUS VERSION IS IN THE NOTEPADD   */}
        {/* CENTER CONTENT */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
            padding: "1rem 3rem",
          }}
        >
          {IconBtns}

          {groupName && (
            <>
              {GroupName}

              <Typography
                margin="2rem"
                alignSelf="flex-start"
                variant="body1"
              >
                Members
              </Typography>

              <Stack
                maxWidth="45rem"
                width="100%"
                boxSizing="border-box"
                padding={{ sm: "1rem", xs: "0", md: "1rem 4rem" }}
                spacing="2rem"
                height="50vh"
                overflow="auto"
              >
                {isLoadingRemoveMember ? (
                  <CircularProgress/>
                ) : members?.map((i) => (
                  <UserItem
                    key={i._id}
                    user={i}
                    isAdded
                    styling={{
                      boxShadow: "0 0 0.5rem rgba(0,0,0,0.2)",
                      padding: "1rem 2rem",
                      borderRadius: "1rem",
                    }}
                    handler={removeMemberHandler}
                  />
                ))}
              </Stack>

              {ButtonGroup}
            </>
          )}
        </Box>
      </Box>

      {/* ================= MOBILE DRAWER ================= */}
      <Drawer
        sx={{ display: { xs: "block", sm: "none" } }}
        open={isMobileMenuOpen}
        onClose={handleMobileClose}
      >
        <GroupList w="70vw" myGroups={myGroups?.data?.groups} chatId={chatId} />
      </Drawer>

      {/* ================= DIALOGS ================= */}
      {isAddMember && (
        <Suspense fallback={<Backdrop open />}>
          <AddMemberDialog chatId={chatId} />
        </Suspense>
      )}

      {confirmDeleteDialog && (
        <Suspense fallback={<Backdrop open />}>
          <ConfirmDeleteDialog
            open={confirmDeleteDialog}
            handleClose={closeConfirmDeleteHandler}
            deleteHandler={deleteHandler}
          />
        </Suspense>
      )}
    </>
  );
};

/* ================= GROUP LIST ================= */

const GroupList = ({ w = "100%", myGroups = [], chatId }) => {
  return (
    <Stack
      width={w}
      sx={{
        backgroundImage: bgGradient,
        height: "100vh",
      }}
    >
      {myGroups.length > 0 ? (
        myGroups.map((group) => (
          <GroupListItem group={group} chatId={chatId} key={group._id} />
        ))
      ) : (
        <Typography textAlign="center" padding="1rem">
          No groups
        </Typography>
      )}
    </Stack>
  );
};

/* ================= GROUP ITEM ================= */

const GroupListItem = memo(({ group, chatId }) => {
  const { name, avatar, _id } = group;

  return (
    <Link
      to={`?group=${_id}`}
      onClick={(e) => {
        if (chatId === _id) e.preventDefault();
      }}
    >
      <Stack direction="row" spacing="1rem" alignItems="center">
        <AvatarCard avatar={avatar} />
        <Typography>{name}</Typography>
      </Stack>
    </Link>
  );
});

export default Groups;
