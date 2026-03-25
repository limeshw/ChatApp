import {
  Close as CloseIcon,
  Dashboard as DashboardIcon,
  ExitToApp as ExitToAppIcon,
  Groups as GroupsIcon,
  ManageAccounts as ManageAccountsIcon,
  Menu as MenuIcon,
  Message as MessageIcon,
} from "@mui/icons-material";
import {
  Box,
  Drawer,
  IconButton,
  Stack,
  styled,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link as LinkComponent, Navigate, useLocation } from "react-router-dom";
import { grayColor, matBlack } from "../../constants/color";
import { adminLogout } from "../../redux/thunks/admin";

/* ================= STYLED LINK ================= */

const Link = styled(LinkComponent)`
  text-decoration: none;
  color: black;
  border-radius: 2rem;
  padding: 1rem 2rem;
  &:hover {
    color: rgba(0, 0, 0, 0.54);
  }
`;

/* ================= ADMIN TABS ================= */

const adminTabs = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: <DashboardIcon />,
  },
  {
    name: "Users",
    path: "/admin/users",
    icon: <ManageAccountsIcon />,
  },
  {
    name: "Chats",
    path: "/admin/chats",
    icon: <GroupsIcon />,
  },
  {
    name: "Messages",
    path: "/admin/messages",
    icon: <MessageIcon />,
  },
];

/* ================= SIDEBAR ================= */

const Sidebar = ({ w = "100%" }) => {
  const location = useLocation();
  const dispatch = useDispatch();

  const logoutHandler = () => {
    console.log("logout");
    dispatch(adminLogout());
  };

  return (
    <Stack width={w} direction="column" p="3rem" spacing="3rem">
      <Typography variant="h5" textTransform="uppercase" textAlign="center">
        Chatify
      </Typography>

      <Stack spacing="1rem">
        {adminTabs.map((tab) => (
          <Link
            key={tab.path}
            to={tab.path}
            style={
              location.pathname === tab.path
                ? {
                    backgroundColor: matBlack,
                    color: "white",
                  }
                : undefined
            }
          >
            <Stack direction="row" alignItems="center" spacing="1rem">
              {tab.icon}
              <Typography>{tab.name}</Typography>
            </Stack>
          </Link>
        ))}

        <Link onClick={logoutHandler}>
          <Stack direction="row" alignItems="center" spacing="1rem">
            <ExitToAppIcon />
            <Typography>Logout</Typography>
          </Stack>
        </Link>
      </Stack>
    </Stack>
  );
};

/* ================= ADMIN LAYOUT ================= */

// const isAdmin = true;

const AdminLayout = ({ children }) => {
  const { isAdmin } = useSelector((state) => state.auth);
  const [isMobile, setIsMobile] = useState(false);

  const handleMobile = () => setIsMobile((prev) => !prev);
  const handleClose = () => setIsMobile(false);

  if (!isAdmin) {
    return <Navigate to="/admin" />;
  }

  return (
    <>
      {/* MOBILE MENU BUTTON */}
      <Box
        sx={{
          display: { xs: "block", md: "none" },
          position: "fixed",
          right: "1rem",
          top: "1rem",
          zIndex: 1200,
        }}
      >
        <IconButton onClick={handleMobile}>
          {isMobile ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </Box>

      {/* PAGE LAYOUT */}
      <Box
        sx={{
          minHeight: "100vh",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "300px 1fr",
          },
        }}
      >
        {/* SIDEBAR (DESKTOP) */}
        <Box
          sx={{
            display: { xs: "none", md: "block" },
          }}
        >
          <Sidebar />
        </Box>

        {/* MAIN CONTENT */}
        <Box
          sx={{
            bgcolor: grayColor,
            minHeight: "100vh",
          }}
        >
          {children}
        </Box>
      </Box>

      {/* SIDEBAR (MOBILE DRAWER) */}
      <Drawer open={isMobile} onClose={handleClose}>
        <Sidebar w="70vw" />
      </Drawer>
    </>
  );
};

export default AdminLayout;
