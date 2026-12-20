import type { JSX, ReactNode } from "react";
import { PageTransition } from "./components";

interface TemplateProps {
  children: ReactNode;
}

const Template = ({ children }: TemplateProps): JSX.Element => {
  return <PageTransition>{children}</PageTransition>;
};

export default Template;
