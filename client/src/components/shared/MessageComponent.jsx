// import { Box, Typography } from "@mui/material";
// import React, { memo } from "react";
// import { lightBlue } from "../../constants/color";
// import moment from "moment";
// import { fileFormat } from "../../lib/features";
// import RenderAttachment from "./RenderAttachment";

// const MessageComponent = ({ message, user }) => {
//   const { sender, content, attachments = [], createdAt } = message;
//   const sameSender = sender?._id === user?._id;
//   const timeAgo = moment(createdAt).fromNow();

//   return (
//     <div
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         alignSelf: sameSender ? "flex-end" : "flex-start",
//         bgcolor: sameSender ? lightBlue : "#f1f1f1",
//         color: sameSender ? "white" : "black",
//         borderRadius: 2,
//         p: 1.2,
//         maxWidth: "65%",
//         width: "fit-content",
//         boxShadow: 1,
//         // alignSelf: sameSender ? "flex-end" : "flex-start",
//         // backgroundColor: "white",
//         // color: "black",
//         // borderRadius: "5px",
//         // padding: "0.5rem",
//         // width: "fit-content",
//       }}
//     >
//       {!sameSender && (
//         <Typography color={lightBlue} fontWeight={600} variant="caption">
//           {sender.name}
//         </Typography>
//       )}

//       {content && <Typography>{content}</Typography>}

//       {attachments.length > 0 &&
//         attachments.map((attachment, index) => {
//           const url = attachment.url;
//           const file = fileFormat(url);

//           return (
//             <Box key={index}>
//               <a
//                 href={url}
//                 target="_blank"
//                 download
//                 style={{
//                   color: "black",
//                 }}
//               > 
//                 {RenderAttachment(file,url)}
//               </a>
//             </Box>
//           );
//         })}

//       <Typography variant="caption" color={"text.secondary"}>
//         {timeAgo}
//       </Typography>
//     </div>
//   );
// };

// export default memo(MessageComponent);

import { Box, Typography } from "@mui/material";
import React, { memo } from "react";
import { lightBlue } from "../../constants/color";
import moment from "moment";
import { fileFormat } from "../../lib/features";
import RenderAttachment from "./RenderAttachment";
import {motion} from "framer-motion";

const MessageComponent = ({ message, user }) => {
  const { sender, content, attachments = [], createdAt } = message;

  // Ensure safe ID comparison (important if using MongoDB ObjectId)
  const sameSender =
    sender?._id?.toString() === user?._id?.toString();

  const timeAgo = moment(createdAt).fromNow();

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, x: "-100%" }}
      whileInView={{ opacity: 1, x: 0 }}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignSelf: sameSender ? "flex-end" : "flex-start",
        bgcolor: sameSender ? lightBlue : "#f1f1f1",
        color: sameSender ? "white" : "black",
        borderRadius: 2,
        p: 1.2,
        maxWidth: "65%",
        width: "fit-content",
        boxShadow: 1,
      }}
    >
      {/* Show sender name only for incoming messages */}
      {!sameSender && (
        <Typography
          color="primary"
          fontWeight={600}
          variant="capt ion"
        >
          {sender?.name}
        </Typography>
      )}

      {/* Message Content */}
      {content && (
        <Typography sx={{ wordBreak: "break-word" }}>
          {content}
        </Typography>
      )}

      {/* Attachments */}
      {attachments.length > 0 &&
        attachments.map((attachment, index) => {
          const url = attachment.url;
          const file = fileFormat(url);

          return (
            <Box key={index} sx={{ mt: 0.5 }}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                download
                style={{
                  color: sameSender ? "white" : "black",
                  textDecoration: "none",
                }}
              >
                <RenderAttachment file={file} url={url} />
              </a>
            </Box>
          );
        })}

      {/* Timestamp */}
      <Typography
        variant="caption"
        sx={{
          alignSelf: "flex-end",
          opacity: 0.7,
          fontSize: "0.7rem",
          mt: 0.5,
        }}
      >
        {timeAgo}
      </Typography>
    </Box>
  );
};

export default memo(MessageComponent);