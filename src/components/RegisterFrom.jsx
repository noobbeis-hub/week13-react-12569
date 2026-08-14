import { useState } from "react";

function RegisterForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("ข้อมูลที่ส่ง:", formData);
    alert(`สมัครสมาชิกสำเร็จ! ยินดีต้อนรับ ${formData.username}`);
  };

  const inputStyle = {
    display: "block",
    width: "100%",
    padding: "8px 12px",
    marginBottom: "12px",
    fontSize: "14px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    boxSizing: "border-box"
  };

  const labelStyle = {
    display: "block",
    marginBottom: "4px",
    fontWeight: "bold",
    fontSize: "14px"
  };

  return (
    <div style={{ maxWidth: "320px" }}>
      <h2>สมัครสมาชิก</h2>
      <form onSubmit={handleSubmit}>
        <label style={labelStyle}>ชื่อผู้ใช้</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <label style={labelStyle}>อีเมล</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <label style={labelStyle}>รหัสผ่าน</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <button
          type="submit"
          style={{
            padding: "8px 16px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "none",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
            backgroundColor: "#28a745"
          }}
        >
          สมัครสมาชิก
        </button>
      </form>
    </div>
  );
}

export default RegisterForm;