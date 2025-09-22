import {
  Button,
  FormControl,
  FormHelperText,
  MenuItem,
  Select,
  TextField,
  type SelectChangeEvent,
} from "@mui/material";
import React from "react";
import type { Student } from "../utils/types";
import { useAppDispatch } from "../hooks/useRedux";

type InputChangeEvent = React.ChangeEvent<
  HTMLInputElement | HTMLTextAreaElement
>;
type FormChangeEvent = InputChangeEvent | SelectChangeEvent;

export default function StudentForm() {
  const dispatch = useAppDispatch();
  const [form, setForm] = React.useState<Student>({
    id: "",
    name: "",
    gender: "Nam",
    birthday: "",
    hometown: "",
    address: "",
  });
  const [error, setErrors] = React.useState<Record<string, string>>({});

  const handleChange = (e: FormChangeEvent) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({...error, [name]: ""})
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if(!form.id){
      newErrors.id = "mã sinh viên không để trống";
    }
    if(!form.name){
      newErrors.name = "tên sinh viên không để trống";
    }
    if(!form.birthday){
      newErrors.birthday = "ngày sinh sinh viên không để trống";
    }
    if(!form.hometown){
      newErrors.hometown = "nơi sinh sinh viên không để trống";
    }
    if(!form.address){
      newErrors.address = "địa chỉ sinh viên không để trống";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }


  const handleSubmit = () => {
    if(!validate()) {
      return;
    }
    if (!form.id || !form.name) {
      return;
    }

    // Gửi dữ liệu vào reducer
    dispatch({
      type: "ADD",
      payload: form,
    });

    // Reset form
    setForm({
      id: "",
      name: "",
      gender: "Nam",
      birthday: "",
      hometown: "",
      address: "",
    });
  };

  return (
    <div className="w-1/3 p-4 border rounded-xl shadow">
      <h2 className="font-semibold mb-4">Thông Tin Sinh Viên</h2>
      <div className="flex flex-col gap-4">
        <TextField
          label="Mã sinh viên"
          name="id"
          value={form.id}
          onChange={handleChange}
          fullWidth
          error={!!error.id}
          helperText={error.id}
        />
        <TextField
          label="Tên sinh viên"
          name="name"
          value={form.name}
          onChange={handleChange}
          fullWidth
          error={!!error.name}
          helperText={error.name}
        />
        <FormControl fullWidth error={!!error.gender}>
        <Select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          fullWidth
        >
          <MenuItem value="Nam">Nam</MenuItem>
          <MenuItem value="Nữ">Nữ</MenuItem>
        </Select>
        <FormHelperText>{error.gender}</FormHelperText>
        </FormControl>
        <TextField
          type="date"
          label="Ngày sinh"
          name="birthday"
          value={form.birthday}
          onChange={handleChange}
          fullWidth
          InputLabelProps={{ shrink: true }}
          error={!!error.birthday}
          helperText={error.birthday}
        />
        <TextField
          label="Nơi sinh"
          name="hometown"
          value={form.hometown}
          onChange={handleChange}
          fullWidth
          error={!!error.hometown}
          helperText={error.hometown}
        />
        <TextField
          label="Địa chỉ"
          name="address"
          value={form.address}
          onChange={handleChange}
          fullWidth
          error={!!error.address}
          helperText={error.address}
        />
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Submit
        </Button>
      </div>
    </div>
  );
}
