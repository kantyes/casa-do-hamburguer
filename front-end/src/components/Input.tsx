const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <div>
      <input
        {...props}
        className="w-87.5 rounded-sm bg-white px-2 py-2.75 text-sm text-[#32343E] placeholder-[#32343E] outline-none"
      />
    </div>
  );
};

export default Input;
