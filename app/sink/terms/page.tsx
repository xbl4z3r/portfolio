"use client"

import React from "react"
import Link from "next/link"
import { siteConfig } from "@/config/site"
import { Navbar } from "@/components/navbar"
import { Badge } from "@/components/ui/badge"

export default function SinkTermsPage() {
  return (
    <>
      <Navbar navbarData={siteConfig.pages.sink} accentColors={["#0A6F69", "#075a58"]} />
      <main className="container mx-auto px-4 sm:px-6 max-w-3xl py-16 relative z-10">
        <div className="space-y-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-[#0A6F69]/10 text-[#0A6F69] dark:text-[#14b8ad] border-[#0A6F69]/30 dark:border-[#14b8ad]/30">
                Sink
              </Badge>
              <span className="text-xs text-muted-foreground">Last updated: December 20, 2026</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Terms of Use</h1>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              These Terms of Use govern your download and use of Sink, an independent desktop
              application developed by xbl4z3r. By using Sink, you agree to these terms.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <Link href="/sink" className="hover:text-foreground underline underline-offset-4">
                Back to Sink
              </Link>
              <span aria-hidden="true">&middot;</span>
              <Link
                href="/sink/privacy"
                className="hover:text-foreground underline underline-offset-4"
              >
                Privacy Policy
              </Link>
            </div>
          </div>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">1. About Sink &amp; Non-Affiliation</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Sink is an independent, third-party desktop Spotify client developed by xbl4z3r. Sink
              is not affiliated with, maintained, authorized, sponsored, or endorsed by Spotify AB
              or any of its affiliates. All Spotify trademarks, service marks, logos, and brand
              names remain the sole property of Spotify AB.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">2. Eligibility &amp; Acceptable Use</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              You may use Sink for personal, non-commercial use only, subject to these terms and all
              applicable laws. You agree to:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5 pl-2">
              <li>
                Use your own valid Spotify account in compliance with Spotify&apos;s Terms of Use.
              </li>
              <li>
                Not abuse, reverse-engineer for malicious purposes, scrape, circumvent rate limits,
                or flood Sink infrastructure (including <code>sextant.sink-app.workers.dev</code>{" "}
                and update endpoints).
              </li>
              <li>
                Not redistribute Sink binaries or claim ownership or official endorsement without
                permission from xbl4z3r.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">3. Third-Party Services</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Sink interacts with third-party services including Spotify APIs and playback
              infrastructure, optional lyrics providers, Cloudflare Workers &amp; KV (edge proxy and
              optional account-link storage), and Aptabase EU (anonymous analytics). Those services
              are operated by third parties under their own terms and privacy policies. Sink is not
              responsible for third-party outages, API changes, content availability, or actions
              taken on your Spotify account.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">4. Privacy &amp; Telemetry</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Sink operates opt-out ephemeral diagnostics (Tier 1), explicit opt-in anonymous usage
              summaries (Tier 2), and separate opt-in Spotify account linking (Tier 3, 12-month
              TTL). You can inspect outbound events, adjust your choices, or request data erasure
              anytime in <strong>Settings &rarr; Privacy</strong>. For full details on what is
              collected, retention, subprocessors, and your GDPR rights, see the{" "}
              <Link
                href="/sink/privacy"
                className="text-foreground/80 hover:text-foreground underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">5. Pre-Release Software &amp; Updates</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Sink may be distributed across Stable, Beta, and Nightly channels. Features may
              change, break, or be discontinued at any time, especially in pre-release builds.
              Application updates and invite checks may be delivered through{" "}
              <code>xbl4z3r.is-a.dev</code>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">6. Disclaimer &amp; Limitation of Liability</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To the maximum extent permitted by applicable law, Sink is provided &quot;as is&quot;
              and &quot;as available&quot; without warranties of any kind, whether express or
              implied, including fitness for a particular purpose, uninterrupted availability, or
              error-free operation.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Nothing in these Terms excludes or limits liability for intent, gross negligence,
              death or personal injury, fraud, or any mandatory statutory consumer rights or
              remedies under applicable EU or local law.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">7. Changes &amp; Contact</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We may update these Terms of Use from time to time to reflect changes in Sink or legal
              requirements. Updates take effect when published on this page with an updated
              &quot;Last updated&quot; date. For questions or legal inquiries, please contact
              xbl4z3r via{" "}
              <a
                href="https://xbl4z3r.is-a.dev"
                className="text-foreground/80 hover:text-foreground underline underline-offset-4"
              >
                xbl4z3r.is-a.dev
              </a>{" "}
              or{" "}
              <a
                href="https://github.com/xbl4z3r"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/80 hover:text-foreground underline underline-offset-4"
              >
                GitHub
              </a>
              .
            </p>
          </section>

          <div className="pt-6 border-t border-border/40 text-xs text-muted-foreground">
            <p>
              Sink is an independent, third-party desktop application developed by xbl4z3r. Not
              affiliated with, maintained, authorized, sponsored, or endorsed by Spotify AB.
            </p>
          </div>
        </div>
      </main>
    </>
  )
}
