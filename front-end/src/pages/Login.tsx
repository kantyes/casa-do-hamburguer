import { useState } from "react";
import Input from "../components/Input";
import { Link } from "react-router";
import Button from "../components/Button";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit() {
    console.log(email);
    console.log(password);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-screen items-center justify-center bg-[#161410]"
    >
      <div className="flex flex-col items-center justify-center gap-2 bg-black">
        <Link to="/">
          <img className="mb-4 w-25" src="./logo.png" alt="" />
        </Link>
        <Input
          placeholder="E-mail"
          type="text"
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          placeholder="Senha"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button variant="default" title="Fazer Login" />
        <Link className="w-full" to="/register">
          <Button title="Não Tenho Uma Conta" variant="outline" />        
        </Link>
      </div>
    </form>
  );
};

export default Login;
