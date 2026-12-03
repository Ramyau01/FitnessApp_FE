"use client";
import { trainerLinks } from "./trainerLinks";
import { NavLinkList } from "../NavLinkList";
const TrainerNav = ({ basePath }: { basePath: string }) => {
  return <NavLinkList links={trainerLinks} basePath={basePath} />;
};
export default TrainerNav;
