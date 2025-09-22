import { CircularProgress } from "@mui/material";

export default function LoadingProcess() {
  return (
    <div className="fixed bg-black opacity-70 inset-0 flex justify-center items-center">
      <CircularProgress size={70} />
    </div>
  );
}
