// import { Avatar, AvatarGroup, Stack } from "@mui/material";
// import { Box } from "@mui/material";
// import { transformImage } from "../../lib/features";

// const AvatarCard = ({ avatar = [], max = 4 }) => {
//   return (
//     <Stack direction={"row"} spacing={0.5}>
//       <AvatarGroup
//         max={max}
//         sx={{
//           overflow: "hidden",
//           position: "relative",
//         }}
//       >
//         <Box width={"5rem"} height={"3rem"}>
//           {avatar.map((i, index) => (
//             <Avatar
//               key={Math.random() * 100}
//               src={transformImage(i, 100)}
//               alt={`avatar-${index}`}
//               sx={{
//                 width: "3rem",
//                 height: "3rem",
//                 position: "absolute",
//                 left: {
//                   xs: `${0.5 + index}rem`,
//                   sm: `${index}rem`,
//                 },
//               }}
//             />
//           ))}
//         </Box>
//       </AvatarGroup>
//     </Stack>
//   );
// };

// export default AvatarCard;


import { Avatar, Stack, Box } from "@mui/material";
import { transformImage } from "../../lib/features";

const AvatarCard = ({ avatar = [], max = 4 }) => {
  return (
    <Stack direction={"row"} spacing={0.5}>
      {/* A relative Box guarantees the 5rem space is ALWAYS preserved, even if empty */}
      <Box position={"relative"} width={"5rem"} height={"3rem"}>
        {avatar.map((i, index) => (
          <Avatar
            key={Math.random() * 100}
            src={transformImage(i, 100)}
            alt={`avatar-${index}`}
            sx={{
              width: "3rem",
              height: "3rem",
              position: "absolute",
              left: {
                xs: `${0.5 + index}rem`,
                sm: `${index}rem`,
              },
            }}
          />
        ))}
      </Box>
    </Stack>
  );
};

export default AvatarCard;
