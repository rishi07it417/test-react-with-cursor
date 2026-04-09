import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField
} from "@mui/material";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import type { StudentRecord, StudentRecordPayload } from "../types/student";

const studentSchema = z
  .object({
    studentName: z.string().min(2, "Student Name is required"),
    course: z.string().min(2, "Course is required"),
    university: z.string().min(2, "University is required"),
    startDate: z.string().min(1, "Start Date is required"),
    endDate: z.string().min(1, "End Date is required")
  })
  .refine((value) => new Date(value.endDate) >= new Date(value.startDate), {
    message: "End Date must be after Start Date",
    path: ["endDate"]
  });

type FormValues = z.infer<typeof studentSchema>;

interface StudentFormDialogProps {
  open: boolean;
  mode: "create" | "update";
  initialValue?: StudentRecord | null;
  loading: boolean;
  onClose: () => void;
  onSubmit: (payload: StudentRecordPayload) => void;
}

const defaultValues: FormValues = {
  studentName: "",
  course: "",
  university: "",
  startDate: "",
  endDate: ""
};

export function StudentFormDialog({
  open,
  mode,
  initialValue,
  loading,
  onClose,
  onSubmit
}: StudentFormDialogProps) {
  const { control, handleSubmit, reset } = useForm<FormValues>({
    resolver: zodResolver(studentSchema),
    defaultValues
  });

  useEffect(() => {
    if (!open) {
      reset(defaultValues);
      return;
    }
    if (initialValue) {
      reset({
        studentName: initialValue.studentName,
        course: initialValue.course,
        university: initialValue.university,
        startDate: initialValue.startDate,
        endDate: initialValue.endDate
      });
      return;
    }
    reset(defaultValues);
  }, [open, initialValue, reset]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{mode === "create" ? "Add Student Record" : "Update Student Record"}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={1}>
          <Controller
            name="studentName"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Student Name"
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
              />
            )}
          />
          <Controller
            name="course"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Course"
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
              />
            )}
          />
          <Controller
            name="university"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="University"
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
              />
            )}
          />
          <Controller
            name="startDate"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                type="date"
                label="Start Date"
                InputLabelProps={{ shrink: true }}
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
              />
            )}
          />
          <Controller
            name="endDate"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                type="date"
                label="End Date"
                InputLabelProps={{ shrink: true }}
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
              />
            )}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button onClick={handleSubmit(onSubmit)} variant="contained" disabled={loading}>
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
}
