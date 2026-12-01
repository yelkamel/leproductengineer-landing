import { masterclass } from "@/content/masterclass";
import { FunnelFooter } from "./_components/blocks";
import { LaunchProvider } from "./_components/launch";

export default function MasterclassLayout({ children }: LayoutProps<"/masterclass">) {
  return (
    <>
      <LaunchProvider>
        <div className="flex flex-1 flex-col">{children}</div>
      </LaunchProvider>
      <FunnelFooter text={masterclass.footer} />
    </>
  );
}
