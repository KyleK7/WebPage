import PaymentEstimator from "@/components/PaymentEstimator";
import ProgramFinder from "@/components/ProgramFinder";
import { site } from "@/lib/site";

const minimumDown = [
  { loan: "VA", down: "0%" },
  { loan: "USDA", down: "0%" },
  { loan: "Conventional", down: "3%" },
  { loan: "FHA", down: "3.5%" },
];

const [featuredReview, ...otherReviews] = site.reviews;

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
      >
        Skip to content
      </a>

      <header className="on-dark relative overflow-hidden bg-mangrove text-salt">
        <div className="container-page relative z-10">
          <nav
            aria-label="Main"
            className="ui flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5"
          >
            <a href="#" className="display text-2xl">
              {site.name}
            </a>
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
              <li className="hidden sm:block">
                <a className="hover:text-sun" href="#loans">
                  Loans
                </a>
              </li>
              <li className="hidden sm:block">
                <a className="hover:text-sun" href="#reviews">
                  Reviews
                </a>
              </li>
              <li className="hidden sm:block">
                <a className="hover:text-sun" href="#costs">
                  Costs
                </a>
              </li>
              <li>
                <a
                  className="font-semibold tabular-nums hover:text-sun"
                  href={site.phoneHref}
                >
                  {site.phone}
                </a>
              </li>
            </ul>
          </nav>

          <div className="pb-40 pt-12 md:pb-20 md:pt-16">
            <h1 className="display animate-settle max-w-[13ch] text-hero">
              Know your payment before you fall for the house.
            </h1>
            <p className="mt-8 max-w-[52ch] text-lead text-salt/90">
              {site.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a className="btn btn-primary" href={site.applyHref}>
                Start my application
              </a>
              <a className="btn btn-secondary" href={site.phoneHref}>
                Call or text {site.phone}
              </a>
            </div>
            <p className="ui mt-10 max-w-[30ch] text-salt/75">
              {site.serviceArea}
            </p>
          </div>
        </div>

        {/* The horizon: a half-sun rising behind the bottom edge of the hero. */}
        <div
          aria-hidden="true"
          className="animate-sunrise absolute bottom-0 right-[-8%] aspect-square w-[clamp(240px,48vw,720px)] md:right-[3%]"
        >
          <div className="h-full w-full translate-y-1/2 rounded-full bg-port" />
        </div>
      </header>

      <main id="main">
        <section id="loans" className="py-16 md:py-24">
          <div className="container-page">
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <h2 className="display text-h2 md:col-span-7">
                Pick your situation. See the loan that fits.
              </h2>
              <p className="max-w-[46ch] md:col-span-5">
                A bank offers you its own loans. A broker picks from many
                lenders, so the loan can fit the buyer. Here are eight
                common ones.
              </p>
            </div>
            <div className="mt-10">
              <ProgramFinder />
            </div>
          </div>
        </section>

        <section id="reviews" className="bg-seaglass py-16 md:py-24">
          <div className="container-page">
            <h2 className="display max-w-[14ch] text-h2">
              What clients wrote after closing
            </h2>

            <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-16">
              <figure className="md:col-span-7">
                <blockquote className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.3]">
                  <p>“{featuredReview.quote}”</p>
                </blockquote>
                <figcaption className="ui mt-6 font-semibold">
                  {featuredReview.name}
                </figcaption>
              </figure>

              <ul className="md:col-span-5">
                {otherReviews.map((review, i) => (
                  <li
                    key={i}
                    className="border-t-[1.5px] border-mangrove/20 py-5 first:border-t-0 first:pt-0"
                  >
                    <figure>
                      <blockquote>
                        <p>“{review.quote}”</p>
                      </blockquote>
                      <figcaption className="ui mt-2 font-semibold">
                        {review.name}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>

            {site.reviewSites.length > 0 && (
              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
                <p className="ui text-mangrove/70">Read the rest on</p>
                {site.reviewSites.map((link) => (
                  <a key={link.label} className="link-quiet" href={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="costs" className="py-16 md:py-24">
          <div className="container-page">
            <div className="grid gap-10 md:grid-cols-12 md:gap-16">
              <div className="md:col-span-7">
                <h2 className="display text-h2">
                  What it costs to buy a home
                </h2>
                <p className="mt-6 max-w-[52ch] text-lead">
                  Two numbers matter most: the cash you put down, and the
                  payment you make each month. The down payment depends on
                  the loan. Move the sliders to see the monthly side.
                </p>
                <ul className="mt-6 max-w-[52ch]">
                  <li className="border-t-[1.5px] border-mangrove/15 py-3">
                    Closing costs are separate from the down payment and
                    usually run 2% to 5% of the price.
                  </li>
                  <li className="border-t-[1.5px] border-mangrove/15 py-3">
                    Rates change daily, so a quote is only good for the day
                    you get it.
                  </li>
                  <li className="border-t-[1.5px] border-mangrove/15 py-3">
                    Ask every lender for a written Loan Estimate. The form is
                    standard, so you can compare them line by line.
                  </li>
                </ul>
              </div>

              <div className="md:col-span-5">
                <table className="ui w-full tabular-nums">
                  <caption className="pb-3 text-left font-semibold">
                    Minimum down payment by loan
                  </caption>
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">Loan</th>
                      <th scope="col">Minimum down</th>
                    </tr>
                  </thead>
                  <tbody>
                    {minimumDown.map((row) => (
                      <tr
                        key={row.loan}
                        className="border-t-[1.5px] border-mangrove/15"
                      >
                        <th scope="row" className="py-3 text-left font-medium">
                          {row.loan}
                        </th>
                        <td className="display py-3 text-right text-2xl">
                          {row.down}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-12">
              <PaymentEstimator />
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="on-dark bg-mangrove text-salt">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="display max-w-[13ch] text-h2">
                Apply online, or call and ask us anything.
              </h2>
              <div className="mt-8 flex flex-wrap gap-4">
                <a className="btn btn-primary" href={site.applyHref}>
                  Start my application
                </a>
                <a className="btn btn-secondary" href={site.phoneHref}>
                  Call or text {site.phone}
                </a>
              </div>
            </div>
            <address className="not-italic md:col-span-5">
              <p className="ui font-semibold">{site.name}</p>
              <p className="mt-2">
                {site.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="mt-4">
                <a className="link-quiet" href={site.emailHref}>
                  {site.email}
                </a>
              </p>
            </address>
          </div>

          <nav
            aria-label="Footer"
            className="ui mt-16 border-t-[1.5px] border-tide pt-8"
          >
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              <li>
                <a className="hover:text-sun" href="#loans">
                  Loans
                </a>
              </li>
              <li>
                <a className="hover:text-sun" href="#reviews">
                  Reviews
                </a>
              </li>
              <li>
                <a className="hover:text-sun" href="#costs">
                  Costs
                </a>
              </li>
              <li>
                <a className="hover:text-sun" href={site.applyHref}>
                  Apply
                </a>
              </li>
            </ul>
          </nav>

          <div className="mt-8 grid max-w-[80ch] gap-3 text-small text-salt/75">
            <p className="tabular-nums">
              Company NMLS {site.companyNmls}. Loan officer NMLS{" "}
              {site.loanOfficerNmls}.
            </p>
            <p>
              Program details are summaries and can change. Approval depends
              on your credit, income and the property. {site.name} is not
              affiliated with or acting on behalf of the FHA, the VA, the
              USDA or any government agency.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
