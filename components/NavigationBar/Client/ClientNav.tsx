"use client";
import { clientLinks } from "./clientLinks";
import { NavLinkList } from "../NavLinkList";
const ClientNav = ({ basePath }: { basePath: string }) => {
  return <NavLinkList links={clientLinks} basePath={basePath} />;
};
export default ClientNav;
