import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";
function PageNotFound() {
  return (
    <div>
       
    <Container maxWidth="md">
      <Box
        sx={{
          minHeight: "90vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        {/* Animated Illustration */}
        <Box
          component="img"
          src="https://cdni.iconscout.com/illustration/premium/thumb/network-warning-404-error-6128597-5059516.png"
          alt="404 illustration"
          sx={{
            width: { xs: "80%", sm: 320, md: 420 },
            mb: 3,
          }}
        />

        {/* 404 */}
        {/* <Typography
          sx={{
            fontSize: { xs: 60, md: 80 },
            fontWeight: 800,
            color: "#2E3A8C",   // header blue
            lineHeight: 1,
          }}
        >
          404
        </Typography> */}

        {/* Title */}
        <Typography
          sx={{
            fontSize: { xs: 22, md: 28 },
            fontWeight: 700,
            color: "#1A1A1A",
            mb: 1,
          }}
        >
          Page Not Found
        </Typography>

        {/* Subtitle */}
        <Typography
          sx={{
            fontSize: 16,
            color: "#6B7280",
            mb: 3,
            maxWidth: 420,
          }}
        >
          The page you are looking for doesn’t exist or was moved.
        </Typography>

        {/* Button */}
        <Button
          onClick={() => navigate("/")}
          sx={{
            backgroundColor: "#2E3A8C",
            color: "#fff",
            px: 4,
            py: 1.2,
            borderRadius: 2,
            fontWeight: 600,
            textTransform: "none",
            boxShadow: "0 6px 16px rgba(46,58,140,0.3)",
            "&:hover": {
              backgroundColor: "#1F2A6D",
            },
          }}
        >
          Back to Home
        </Button>
      </Box>
    </Container>
    </div>
  )
}

export default PageNotFound
