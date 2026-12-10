import { Hero } from "@/components/Hero";
import { SiteNav } from "@/components/SiteNav";
import { Early, Promises, Proof, Rows, Status, Steps } from "@/components/HomeSections";
import { SiteFooter } from "@/components/SiteFooter";

export default function Page() {
  return (
    <>
      <SiteNav tone="page" />
      <main>
        <Hero />
        <Proof />
        <Rows />
        <Steps />
        <Promises />
        <Status />
        <Early />
      </main>
      <SiteFooter />
    </>
  );
}