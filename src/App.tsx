import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { StudentsTable } from "./components/StudentsTable";
import { StudentFormDialog } from "./components/StudentFormDialog";
import { DeleteConfirmDialog } from "./components/DeleteConfirmDialog";
import type { StudentRecord, StudentRecordPayload } from "./types/student";
import type { UserGroup } from "./types/auth";
import { useStudents } from "./hooks/useStudents";
import { useStudentMutations } from "./hooks/useStudentMutations";

type NotificationState = {
  message: string;
  severity: "success" | "error";
} | null;

function App() {
  const [userId, setUserId] = useState("123");
  const [group, setGroup] = useState<UserGroup>("t_admin");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [notification, setNotification] = useState<NotificationState>(null);
  const [formMode, setFormMode] = useState<"create" | "update">("create");
  /** True only after Add is clicked; default "create" mode must not imply the dialog is open */
  const [isAdding, setIsAdding] = useState(false);
  const [editingRecord, setEditingRecord] = useState<StudentRecord | null>(null);
  const [deleteRecord, setDeleteRecord] = useState<StudentRecord | null>(null);

  const isAdmin = group === "t_admin";
  const { data, isFetching, isLoading } = useStudents({ page, pageSize, userId, group });
  const { createMutation, updateMutation, deleteMutation } = useStudentMutations();

  const rows = data?.data ?? [];
  const total = data?.total ?? 0;
  const mutationLoading = createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;

  const onOpenCreate = () => {
    setFormMode("create");
    setEditingRecord(null);
    setIsAdding(true);
  };

  const onOpenUpdate = (record: StudentRecord) => {
    setIsAdding(false);
    setFormMode("update");
    setEditingRecord(record);
  };

  const onCloseForm = () => {
    setIsAdding(false);
    setEditingRecord(null);
    setFormMode("create");
  };

  const onSubmitForm = async (payload: StudentRecordPayload) => {
    try {
      if (formMode === "create") {
        await createMutation.mutateAsync(payload);
        setNotification({ message: "Record created successfully", severity: "success" });
      } else if (editingRecord) {
        await updateMutation.mutateAsync({ id: editingRecord.id, payload });
        setNotification({ message: "Record updated successfully", severity: "success" });
      }
      onCloseForm();
    } catch {
      setNotification({ message: "Operation failed. Please try again.", severity: "error" });
    }
  };

  const onConfirmDelete = async () => {
    if (!deleteRecord) {
      return;
    }
    try {
      await deleteMutation.mutateAsync(deleteRecord.id);
      setNotification({ message: "Record deleted successfully", severity: "success" });
      setDeleteRecord(null);
    } catch {
      setNotification({ message: "Delete failed. Please try again.", severity: "error" });
    }
  };

  const loadingOverlay = useMemo(() => (isLoading || mutationLoading ? <CircularProgress /> : null), [isLoading, mutationLoading]);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Typography variant="h4">Student Course Records</Typography>

        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <TextField label="User ID" value={userId} onChange={(event) => setUserId(event.target.value)} />
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel id="group-label">Group</InputLabel>
            <Select
              labelId="group-label"
              label="Group"
              value={group}
              onChange={(event) => setGroup(event.target.value as UserGroup)}
            >
              <MenuItem value="t_admin">t_admin</MenuItem>
              <MenuItem value="t_user">t_user</MenuItem>
            </Select>
          </FormControl>
          {isAdmin && (
            <Box>
              <Button variant="contained" onClick={onOpenCreate}>
                Add
              </Button>
            </Box>
          )}
        </Stack>

        <Box sx={{ position: "relative", opacity: isFetching ? 0.7 : 1 }}>
          <StudentsTable
            rows={rows}
            total={total}
            page={page}
            pageSize={pageSize}
            isAdmin={isAdmin}
            onPageChange={setPage}
            onPageSizeChange={(nextSize) => {
              setPageSize(nextSize);
              setPage(1);
            }}
            onUpdate={onOpenUpdate}
            onDelete={setDeleteRecord}
          />

          {loadingOverlay ? (
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "grid",
                placeItems: "center",
                backgroundColor: "rgba(255,255,255,0.35)"
              }}
            >
              {loadingOverlay}
            </Box>
          ) : null}
        </Box>
      </Stack>

      <StudentFormDialog
        open={isAdding || Boolean(editingRecord)}
        mode={formMode}
        initialValue={editingRecord}
        loading={mutationLoading}
        onClose={onCloseForm}
        onSubmit={onSubmitForm}
      />

      <DeleteConfirmDialog
        open={Boolean(deleteRecord)}
        id={deleteRecord?.id}
        loading={deleteMutation.isPending}
        onClose={() => setDeleteRecord(null)}
        onConfirm={onConfirmDelete}
      />

      <Snackbar
        open={Boolean(notification)}
        autoHideDuration={3000}
        onClose={() => setNotification(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert onClose={() => setNotification(null)} severity={notification?.severity ?? "success"} variant="filled">
          {notification?.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default App;
