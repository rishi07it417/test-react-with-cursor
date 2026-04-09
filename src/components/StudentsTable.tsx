import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import type { StudentRecord } from "../types/student";

interface StudentsTableProps {
  rows: StudentRecord[];
  total: number;
  page: number;
  pageSize: number;
  isAdmin: boolean;
  onPageChange: (nextPage: number) => void;
  onPageSizeChange: (nextSize: number) => void;
  onUpdate: (record: StudentRecord) => void;
  onDelete: (record: StudentRecord) => void;
}

export function StudentsTable({
  rows,
  total,
  page,
  pageSize,
  isAdmin,
  onPageChange,
  onPageSizeChange,
  onUpdate,
  onDelete
}: StudentsTableProps) {
  return (
    <Paper elevation={1}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Student Name</TableCell>
              <TableCell>Course</TableCell>
              <TableCell>University</TableCell>
              <TableCell>Start Date</TableCell>
              <TableCell>End Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((record) => (
              <TableRow key={record.id}>
                <TableCell>{record.id}</TableCell>
                <TableCell>{record.studentName}</TableCell>
                <TableCell>{record.course}</TableCell>
                <TableCell>{record.university}</TableCell>
                <TableCell>{record.startDate}</TableCell>
                <TableCell>{record.endDate}</TableCell>
                <TableCell>
                  {isAdmin ? (
                    <>
                      <Tooltip title="Update">
                        <IconButton onClick={() => onUpdate(record)} color="primary">
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton onClick={() => onDelete(record)} color="error">
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </>
                  ) : (
                    "-"
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        page={page - 1}
        count={total}
        rowsPerPage={pageSize}
        onPageChange={(_, nextPage) => onPageChange(nextPage + 1)}
        onRowsPerPageChange={(event) => onPageSizeChange(Number(event.target.value))}
        rowsPerPageOptions={[5, 10, 20]}
      />
    </Paper>
  );
}
