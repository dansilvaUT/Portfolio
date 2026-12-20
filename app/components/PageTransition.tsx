import type { JSX, ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

const PageTransition = ({ children }: PageTransitionProps): JSX.Element => {
  return <div className="page-transition">{children}</div>;
};

export default PageTransition;
