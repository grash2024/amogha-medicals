import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = {
  children: string;
  icon?: ReactNode;
  variant?: "solid" | "outline";
  className?: string;
} & (
  | { href: string; target?: "_blank"; type?: never; onClick?: never; disabled?: never }
  | ({ href?: never } & Pick<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick" | "disabled" | "aria-haspopup">)
);

export function KineticButton({ children, icon, variant = "solid", className = "", ...props }: Props) {
  const classes = `kinetic kinetic--${variant} ${className}`;
  const line = <>{icon}{children}</>;

  const content = (
    <>
      <span className="kinetic-curtain" aria-hidden="true" />
      <span className="kinetic-window">
        <span className="kinetic-label">{line}</span>
        <span className="kinetic-label kinetic-label--twin" aria-hidden="true">{line}</span>
      </span>
    </>
  );

  return props.href !== undefined
    ? <a className={classes} href={props.href} target={props.target} rel={props.target ? "noreferrer" : undefined}>{content}</a>
    : <button className={classes} type={props.type ?? "button"} onClick={props.onClick} disabled={props.disabled} aria-haspopup={props["aria-haspopup"]}>{content}</button>;
}
