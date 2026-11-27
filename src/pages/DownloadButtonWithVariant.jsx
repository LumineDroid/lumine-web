import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaDownload } from "react-icons/fa";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import Button from "@mui/material/Button";
import { btnPrimary } from "../lib/ui";

const DownloadButtonWithVariant = ({ codename }) => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const variants = ["bellflower", "bynx"];
    const handleSelect = variant => {
        setOpen(false);
        navigate(`/download/devices/${codename}/${variant}`);
    };

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className={`${btnPrimary} w-full py-3 px-4 rounded-xl hover:shadow-lg hover:shadow-pink-500/30 hover:-translate-y-0.5`}
            >
                <FaDownload size={16} />
                Download
            </button>

            <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
                <DialogTitle>Choose Variant</DialogTitle>
                <DialogContent
                    sx={{ display: "flex", flexDirection: "column", gap: 1.5, pb: 3 }}
                >
                    {variants.map(v => (
                        <button
                            key={v}
                            onClick={() => handleSelect(v)}
                            className={`${btnPrimary} w-full py-2 rounded-lg shadow-md hover:shadow-lg`}
                        >
                            {v.charAt(0).toUpperCase() + v.slice(1)}
                        </button>
                    ))}
                    <Button onClick={() => setOpen(false)} color="inherit" fullWidth>
                        Cancel
                    </Button>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default DownloadButtonWithVariant;
