import { useState } from "react";

const OnChangeValidatedForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleChangeEmail = (e) => {
    setEmail(e.target.value);

    if (!email.includes("@") || email.length < 5) {
      setEmailError("올바른 이메일을 입력하세요.");
    } else {
      setEmailError("");
    }
  };

  const handleChangePassword = (e) => {
    setPassword(e.target.value);

    if (password.length < 8) {
      setPasswordError("비밀번호는 8자 이상이어야 합니다.");
    } else {
      setPasswordError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!emailError && !passwordError && email && password) {
      alert("로그인 성공!");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="email"
          placeholder="이메일"
          value={email}
          onChange={handleChangeEmail}
        />
        {emailError && <p className="text-pink-500">{emailError}</p>}
      </div>

      <div>
        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={handleChangePassword}
        />
        {passwordError && <p className="text-pink-500">{passwordError}</p>}
      </div>

      <button type="submit">로그인</button>
    </form>
  );
};

export default OnChangeValidatedForm;
