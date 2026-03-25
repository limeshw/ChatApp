import { Box, Skeleton, Stack } from "@mui/material";
import { BouncingSkeleton } from "../styles/StyledComponents";

const LayoutLoader = () => {
  return (
    <Box
      sx={{
        height: "calc(100vh - 4rem)",
        width: "100vw",
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "300px 1fr",
          md: "300px 1fr 350px",
        },
        gap: "1rem",
        padding: "1rem",
      }}
    >
      {/* LEFT SIDEBAR LOADER */}
      <Box
        sx={{
          display: { xs: "none", sm: "block" },
        }}
      >
        <Skeleton variant="rectangular" height="100%" />
      </Box>

      {/* CENTER CONTENT LOADER */}
      <Box>
        <Stack spacing="1rem">
          {Array.from({ length: 10 }).map((_, index) => (
            <Skeleton
              key={index}
              variant="rounded"
              height="5rem"
            />
          ))}
        </Stack>
      </Box>

      {/* RIGHT SIDEBAR LOADER */}
      <Box
        sx={{
          display: { xs: "none", md: "block" },
        }}
      >
        <Skeleton variant="rectangular" height="100%" />
      </Box>
    </Box>
  );
};

const TypingLoader = () => {
  return (
    <Stack
      spacing={"0.5rem"}
      direction={"row"}
      padding={"0.5rem"}
      justifyContent={"center"}
    >

      <BouncingSkeleton
      variant="circular"
      width={15}
      height={15}
      style={{
        animationDelay: "0.1s",
      }}
      />

      <BouncingSkeleton
      variant="circular"
      width={15}
      height={15}
      style={{
        animationDelay: "0.2s",
      }}
      />

      <BouncingSkeleton
      variant="circular"
      width={15}
      height={15}
      style={{
        animationDelay: "0.4s",
      }}
      />

      <BouncingSkeleton
      variant="circular"
      width={15}
      height={15}
      style={{
        animationDelay: "0.6s",
      }}
      />

    </Stack>
  )
}

export {LayoutLoader , TypingLoader}