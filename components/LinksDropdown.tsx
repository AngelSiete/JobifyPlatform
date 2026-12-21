import { DropdownMenu } from "@radix-ui/react-dropdown-menu";
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { AlignLeft } from "lucide-react";
import links from "@/utils/links";
import Link from "next/link";

export default function LinksDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className="lg:hidden">
        <Button variant='outline' size='icon'>
          <AlignLeft />
          <span className="sr-only">Toggle Links</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-52 lig:hidden" align="start" sideOffset={25}>
        {links.map((link) => {return <DropdownMenuItem key={link.href}>
          <Link href={link.href} className="flex items-center gap-x-2">
          <span>{link.label}</span></Link>
        </DropdownMenuItem>})}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
