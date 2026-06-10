import { useState } from "react";
import Input from "../components/Input";
import { Link } from "react-router";
import Button from "../components/Button";

const Register = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [cep, setCep] = useState("")

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    console.log({ name, email, password, confirmPassword, cep })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-screen items-center justify-center bg-[#161410]">
      <div className="flex flex-col items-center justify-center gap-2 bg-black">
        <Link to="/">
          <img className="mb-4 w-25" src="./logo.png" alt="" />        
        </Link>

        <Input
          placeholder="Nome"
          type="text"
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          placeholder="E-mail"
          type="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          placeholder="Senha"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <Input 
        placeholder="Confirme sua senha"
        type="password"
        onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <Input 
        placeholder="CEP"
        type="text"
        onChange={(e) => setCep(e.target.value)}
        />

        <Button title="Criar Conta" />
        <Link to="/login" className="w-full">
          <Button title="Já Tenho Uma Conta" variant="outline" />        
        </Link>

      </div>
    </form>
  );
};

export default Register;
