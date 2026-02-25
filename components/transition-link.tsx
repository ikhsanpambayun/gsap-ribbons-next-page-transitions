"use client";

import { usePathname, useRouter } from "next/navigation";
import { animatePageOut } from "@/lib/animations";
import { Button } from "./ui/button";

interface Props {
  href: string;
  label: string;
}

const TransitionLink = ({ href, label }: Props) => {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = () => {
    if (pathname !== href) {
      animatePageOut(href, router);
    }
  };

  return <Button onClick={handleClick}>{label}</Button>;
};

export default TransitionLink;
