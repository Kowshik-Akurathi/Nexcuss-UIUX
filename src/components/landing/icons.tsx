import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { strokeWidth?: number };

const paths: Record<string, string> = {
  Check: "M5 12l4 4L19 6",
  Moon: "M21 12.8A8.5 8.5 0 1 1 11.2 3 6.6 6.6 0 0 0 21 12.8Z",
  Sun: "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  Sparkles: "M12 3l1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4L12 3ZM19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z",
  ShieldCheck: "M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Zm-3 9 2 2 4-4",
  Gauge: "M4 14a8 8 0 1 1 16 0M12 14l3-4M6.3 18h11.4",
  Zap: "M13 2 4 14h6l-1 8 9-12h-6l1-8Z",
  Boxes: "M12 3 21 8 12 13 3 8 12 3Zm0 10v8m9-13v10l-9 5-9-5V8",
  LockKeyhole: "M7 10V7a5 5 0 0 1 10 0v3m-12 0h14v10H5V10Zm7 4v2",
  Network: "M12 12V4m0 8-6 5m6-5 6 5M4 20h4m8 0h4M9 4h6"
  ,Link2: "M10 13a5 5 0 0 0 7.1.1l1.8-1.8a5 5 0 0 0-7.1-7.1L10.7 5.3M14 11a5 5 0 0 0-7.1-.1L5.1 12.7a5 5 0 0 0 7.1 7.1l1.1-1.1",
  ServerCog: "M4 4h16v6H4V4Zm0 10h16v6H4v-6Zm4-7h.01M8 17h.01M12 7h.01M12 17h.01",
  Layers3: "m12 2 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5m-18 5 9 5 9-5",
  TerminalSquare: "M4 4h16v16H4V4Zm4 5 3 3-3 3m5 0h3",
  MonitorUp: "M4 4h16v11H4V4Zm5 16h6m-3-5v5",
  ChartColumn: "M5 20V10m7 10V4m7 16v-7",
  Lock: "M6 10h12v10H6V10Zm3 0V7a3 3 0 0 1 6 0v3",
  KeyRound: "m15.5 8.5 5-5m-2 0 2 2m-8.5 1.5a4 4 0 1 1-5.7 5.6 4 4 0 0 1 5.7-5.6Zm0 0L21 3",
  ScrollText: "M8 5h12M8 9h12M8 13h8M4 4h.01M4 8h.01M4 12h.01M4 16h.01M8 17h12",
  Eye: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
};

function Icon({ name, ...props }: IconProps & { name: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d={paths[name] ?? paths.Zap} strokeWidth={props.strokeWidth ?? 2} /></svg>;
}

export const Check = (props: IconProps) => <Icon name="Check" {...props} />;
export const Moon = (props: IconProps) => <Icon name="Moon" {...props} />;
export const Sun = (props: IconProps) => <Icon name="Sun" {...props} />;
export const Sparkles = (props: IconProps) => <Icon name="Sparkles" {...props} />;
export const ShieldCheck = (props: IconProps) => <Icon name="ShieldCheck" {...props} />;
export const Gauge = (props: IconProps) => <Icon name="Gauge" {...props} />;
export const Zap = (props: IconProps) => <Icon name="Zap" {...props} />;
export const Boxes = (props: IconProps) => <Icon name="Boxes" {...props} />;
export const LockKeyhole = (props: IconProps) => <Icon name="LockKeyhole" {...props} />;
export const Network = (props: IconProps) => <Icon name="Network" {...props} />;
export const Link2 = (props: IconProps) => <Icon name="Link2" {...props} />;
export const ServerCog = (props: IconProps) => <Icon name="ServerCog" {...props} />;
export const Layers3 = (props: IconProps) => <Icon name="Layers3" {...props} />;
export const TerminalSquare = (props: IconProps) => <Icon name="TerminalSquare" {...props} />;
export const MonitorUp = (props: IconProps) => <Icon name="MonitorUp" {...props} />;
export const ChartColumn = (props: IconProps) => <Icon name="ChartColumn" {...props} />;
export const Lock = (props: IconProps) => <Icon name="Lock" {...props} />;
export const KeyRound = (props: IconProps) => <Icon name="KeyRound" {...props} />;
export const ScrollText = (props: IconProps) => <Icon name="ScrollText" {...props} />;
export const Eye = (props: IconProps) => <Icon name="Eye" {...props} />;
