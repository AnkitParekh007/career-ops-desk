import Link from "next/link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"Page not found · career-ops desk","description":"This page doesn't exist.","path":"/404/","noindex":true});

export default function NotFound() {
  return (
    <>
    <section className="nf">
      <div>
        <b>404</b>
        <h1 style={{"fontSize":"clamp(2rem,4vw,3rem)","marginTop":"24px"}}>This page applied elsewhere.</h1>
        <p className="lede" style={{"margin":"16px auto 32px"}}>It isn't here. Try the home page or the docs.</p>
        <div className="btn-row" style={{"justifyContent":"center"}}><Link className="btn btn-brand" href="/">Home</Link>{" "}<Link className="btn btn-ghost" href="/docs/">Docs</Link></div>
      </div>
    </section>
    </>
  );
}
