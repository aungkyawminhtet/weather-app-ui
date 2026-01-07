import searchIcon from "../assets/images/icon-search.svg";

const InputBox = () => {
  return (
    <div className="flex flex-wrap gap-y-4 w-full md:w-[70%] md:gap-x-4 md:justify-center fade-in">
      <div className="relative w-full md:w-[63%] flex items-center">
        <img
          src={searchIcon}
          alt="Search Icon"
          className="w-4 h-4 absolute text-black left-3.5 "
        />

        <input
          type="text"
          placeholder="Search for a place..."
          className="text-white bg-gray-100/30 py-3 pl-10 ring-0 focus:outline-0 rounded-md w-full"
        />
      </div>
      <button className="py-3 rounded-md w-full md:w-[12%] px-6 text-white bg-blue-700 cursor-pointer">
        Search
      </button>
    </div>
  );
};

export default InputBox;
