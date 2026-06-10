import { Link } from "react-router";

const Header = () => {
  return (
    <div className="bg-[#161410]">
      <div className="mx-auto flex w-full items-center justify-between p-3 md:w-184.25 md:p-0">
        <img className="w-25" src="./logo.png" alt="" />
        <Link to="/login">
          <button className="h-8.75 w-32.5 cursor-pointer rounded-sm bg-[#F2DAAC]">
            Entrar
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Header;
