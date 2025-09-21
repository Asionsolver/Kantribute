import { useLocation } from "react-router";
import SelectAreas from "../assets/address.png";
import Signup from "../assets/bro.png";
import Brand from "../assets/unnamed.png";
import Otps from "../assets/OTP.svg";
import SelectArea from "./select-area";
import SignUp from "./sign-up";
import Otp from "./otp";
const Pattern = () => {
  const location = useLocation();
  const path = location.pathname;
  return (
    <div className="h-fit w-screen md:min-h-full md:w-full md:rounded-2xl bg-white overflow-hidden absolute top-0 flex items-center justify-center flex-col">
      {/* Pattern */}
      <>
        {/* <!-- Outer ring --> */}
        <div className="absolute w-[990px] h-[990px] rounded-full shadow-[0_0_20px_rgba(139,181,230,0.15)]"></div>
        <div className="absolute w-[870px] h-[870px] rounded-full shadow-[0_0_20px_rgba(139,181,230,0.15)]"></div>
        <div className="absolute w-[750px] h-[750px] rounded-full shadow-[0_0_20px_rgba(139,181,230,0.15)]"></div>
        {/* <!-- Next rings --> */}
        <div className="absolute w-[630px] h-[630px] rounded-full shadow-[0_0_20px_rgba(139,181,230,0.15)]"></div>
        <div className="absolute w-[490px] h-[490px] rounded-full shadow-[0_0_20px_rgba(139,181,230,0.15)]"></div>
        <div className="absolute w-[360px] h-[360px] rounded-full  shadow-[0_0_20px_rgba(139,181,230,0.15)]"></div>
        <div className="absolute w-[230px] h-[230px] rounded-full  shadow-[0_0_20px_rgba(139,181,230,0.15)]"></div>
        <div className="absolute w-[100px] h-[100px] rounded-full  shadow-[0_0_20px_rgba(139,181,230,0.15)]"></div>
      </>

      {/* Conditional Rendering */}
      {path === "/select-area" && (
        <>
          {/* Mobile */}
          <div className="block md:hidden w-full  z-10">
            <SelectArea />
          </div>

          {/* Desktop */}
          <div className="hidden md:block">
            <div className="mb-20">
              <h1 className="text-[2.5rem] text-center font-bold text-light-primary mb-4">
                An App <span className="text-primary">for</span> <br />
                <span className="text-primary">Reading the </span>
                Right News
              </h1>
              <div className="w-sm bg-blue-100 rounded-lg flex items-center justify-center">
                <img src={SelectAreas} alt="img" className="w-full h-full" />
              </div>
            </div>

            <div className="flex flex-col items-center gap-10 -mb-40">
              <div className="text-center text-[.875rem]">from</div>
              <div className="w-15">
                <img src={Brand} alt="brand" />
              </div>
            </div>
          </div>
        </>
      )}

      {path === "/signup" && (
        <>
          {/* Mobile */}
          <div className="block md:hidden w-full z-10">
            <SignUp />
          </div>

          {/* Desktop */}
          <div className="hidden md:block">
            <div className="mb-20">
              <h1 className="text-[2.5rem] text-center font-bold text-light-primary mb-4">
                An App <span className="text-primary">for</span> <br />
                <span className="text-primary">Reading the </span>
                Right News
              </h1>
              <div className="w-sm rounded-lg flex items-center justify-center">
                <img src={Signup} alt="img" className="w-full h-full" />
              </div>
            </div>

            <div className="flex flex-col items-center gap-10 -mb-40">
              <div className="text-center text-[.875rem]">from</div>
              <div className="w-15">
                <img src={Brand} alt="brand" />
              </div>
            </div>
          </div>
        </>
      )}

      {path === "/otp" && (
        <>
          {/* Mobile */}
          <div className="block md:hidden w-full z-10">
            <Otp />
          </div>

          {/* Desktop */}
          <div className="hidden md:block">
            <div className="mb-20">
              <h1 className="text-[2.5rem] text-center font-bold text-light-primary mb-4">
                Verify Your <span className="text-primary">Account</span> <br />
                <span className="text-primary">With OTP</span>
              </h1>
              <div className="w-sm rounded-lg flex items-center justify-center">
                <img src={Otps} alt="img" className="w-full h-full" />
              </div>
            </div>

            <div className="flex flex-col items-center gap-10 -mb-40">
              <div className="text-center text-[.875rem]">from</div>
              <div className="w-15">
                <img src={Brand} alt="brand" />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Pattern;
