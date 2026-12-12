import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container-page py-28">
      <Seo title="Page not found" />
      <h1 className="text-4xl font-semibold">We couldn't find that page</h1>
      <p className="mt-4">The link may be out of date. Head back to the homepage.</p>
      <Button asChild className="mt-8"><Link to="/">Go to homepage</Link></Button>
    </section>
  );
}
