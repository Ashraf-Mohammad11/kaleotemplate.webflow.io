import { NavbarLogo } from "@/sections/Navbar/components/NavbarLogo";
import { DesktopMenu } from "@/sections/Navbar/components/DesktopMenu";
import { MobileMenuButton } from "@/sections/Navbar/components/MobileMenuButton";

export const Navbar = () => {
  return (
    <div
      role="banner"
      className="absolute bg-transparent box-border caret-transparent w-full z-[9999] pt-10 top-[0%] inset-x-[0%] before:accent-auto before:caret-transparent before:text-neutral-900 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-cabinetgrotesk_variable after:accent-auto after:caret-transparent after:clear-both after:text-neutral-900 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-6 after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-cabinetgrotesk_variable"
    >
      <div className="box-border caret-transparent px-4 md:px-10">
        <div className="box-border caret-transparent max-w-[337.5px] w-full mx-auto md:max-w-6xl">
          <div className="items-center box-border caret-transparent gap-x-4 flex auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto_auto] justify-between gap-y-4 md:justify-start">
            <NavbarLogo />
            <DesktopMenu />
            <MobileMenuButton />
          </div>
        </div>
      </div>
      <div className="absolute box-border caret-transparent hidden w-full overflow-hidden top-full inset-x-0"></div>
    </div>
  );
};
