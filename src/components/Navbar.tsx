import logo from "../assets/images/logo.svg";
import settingIcon from "../assets/images/icon-units.svg";
import dropDownIcon from "../assets/images/icon-dropdown.svg";

const Navbar = () => {
  return (
    <div className="flex flex-row justify-between fade-in">
      <div>
        <img src={logo} alt="Weather log" className=" object-cover w-full" />
      </div>

      <div className="flex items-center gap-x-2 py-0.5 px-3 rounded-md bg-gray-100/30 cursor-pointer">
        <img
          src={settingIcon}
          alt="setting icon"
          className=" object-cover w-3 h-3"
        />

        <span className="text-white text-[13px]">Units</span>

        <img
          src={dropDownIcon}
          alt="dropdown icon"
          className="object-cover w-2 h-2"
        />
      </div>
    </div>
  );
};

export default Navbar;
