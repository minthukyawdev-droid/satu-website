import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page narrow">
      <p className="kicker">Missing page</p>
      <h1>This page is not on the site.</h1>
      <p className="lede">The address may have changed, or the page was never added.</p>
      <Link className="button" href="/">
        Back to SATU
      </Link>
    </div>
  );
}
