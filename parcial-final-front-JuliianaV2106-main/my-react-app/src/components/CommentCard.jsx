import { Box, Typography } from "@mui/material";

import { relativeTimeConversion } from "../utils/RelativeTime";
import CustomAvatar from "./CustomAvatar";

function CommentCard({ comment }) {
    const relativeTime = relativeTimeConversion(comment.createdAt);
    const fullName = `${comment.user.firstName} ${comment.user.lastName}`;

    return (
        <Box
            sx={{
                width: "100%",
                padding: 1,
                marginBottom: 1,
                display: "flex",
                alignItems: "flex-start",
                gap: 2,
            }}
        >
            <Box sx={{ minWidth: 48 }}>
                <CustomAvatar name={fullName} />
            </Box>
            <Box sx={{ flex: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Typography variant="body1" fontWeight="bold">
                        {fullName}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ ml: 1 }}>
                        @{comment.user.username}
                    </Typography>
                    <Typography variant="caption" color="textSecondary" sx={{ ml: 2 }}>
                        {relativeTime}
                    </Typography>
                </Box>
                <Box sx={{ mt: 1, textAlign: "start" }}>
                    <Typography variant="body2">{comment.content}</Typography>
                </Box>
            </Box>
        </Box>
    );
}

export default CommentCard;
