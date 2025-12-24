import { Button } from "@/components/ui/button";
import logo from "@/assets/paw.webp";
import { CiHeart } from "react-icons/ci";
import { IoLanguage } from "react-icons/io5";

export default function Header() {
  return (
    <div className="bg-[#FFF9F5] flex items-center w-full justify-between py-5 px-4">
      <div className="flex gap-10">
        <a href="/" className="flex items-center">
          <img src={logo} className="min-w-10 min-h-10 mr-2" />
          <span className="text-xl font-bold text-[#ff7e5f]">TimBoss</span>
        </a>

        <nav className="flex gap-5 items-center">
          <a>Trang chủ</a>
          <a>Kiến thức</a>
        </nav>
      </div>

      <div className="flex gap-2 text-4xl">
       <Button
  variant="custom"
  size="icon"
  className="text-2xl"
>
  <CiHeart />
</Button>
        <Button variant="custom">
          <IoLanguage className="w-full h-full" />
        </Button>
      </div>
    </div>
  );
}
