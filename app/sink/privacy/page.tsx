"use client"

import React from "react"
import Link from "next/link"
import { siteConfig } from "@/config/site"
import { Navbar } from "@/components/navbar"
import { Badge } from "@/components/ui/badge"

export default function SinkPrivacyPage() {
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
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Privacy Policy</h1>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Sink is designed with transparency and user control as core principles. We operate a
              strictly tiered telemetry model that separates ephemeral anonymous diagnostics from
              optional usage analytics and opt-in account linking.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <Link href="/sink" className="hover:text-foreground underline underline-offset-4">
                Back to Sink
              </Link>
              <span aria-hidden="true">&middot;</span>
              <Link
                href="/sink/terms"
                className="hover:text-foreground underline underline-offset-4"
              >
                Terms of Use
              </Link>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">1. The Three Tiers</h2>
            <div className="overflow-x-auto rounded-xl border border-border/60">
              <table className="w-full text-sm">
                <thead className="bg-muted/30 text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="p-3 text-left">Tier</th>
                    <th className="p-3 text-left">Name</th>
                    <th className="p-3 text-left">Control</th>
                    <th className="p-3 text-left">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  <tr>
                    <td className="p-3 font-medium">Tier 1</td>
                    <td className="p-3">Diagnostics</td>
                    <td className="p-3">On by default &middot; Opt-out in Settings</td>
                    <td className="p-3">
                      Startup load times, coarse hardware profile (on change), scrubbed crashes and
                      deduplicated errors
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Tier 2</td>
                    <td className="p-3">Usage Statistics</td>
                    <td className="p-3">First-run choice &amp; Settings toggle</td>
                    <td className="p-3">
                      Anonymous per-session summaries: listening time, track/skip counts, playback
                      source, visited tabs, sampled render smoothness
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Tier 3</td>
                    <td className="p-3">Spotify Account Link</td>
                    <td className="p-3">
                      Separate opt-in toggle in Settings &middot; 12-month TTL
                    </td>
                    <td className="p-3">
                      Opt-in mapping between your Spotify User ID and your local{" "}
                      <code>usage_id</code>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">2. Tier 1: Diagnostics (Opt-Out in Settings)</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To detect regressions and crashes across platforms while respecting EU GDPR Art. 21
              and ePrivacy principles, Tier 1 diagnostics use{" "}
              <strong>no persistent disk identifier</strong> and can be disabled anytime in{" "}
              <strong>Settings &rarr; Privacy</strong>:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5 pl-2">
              <li>
                <strong>
                  Startup Timing (<code>app_start</code>)
                </strong>
                : startup duration (<code>startup_ms</code>, coarse <code>startup_bucket</code>) and
                optional DOM ready timing (<code>dom_ready_ms</code>).
              </li>
              <li>
                <strong>
                  Coarse Hardware Profile (<code>hardware_profile</code>)
                </strong>
                : sent only when a non-transmitted local fingerprint hash changes — OS name and
                coarsened version (<code>major.minor</code>, e.g. <code>15.3</code>), CPU
                architecture (<code>x86_64</code>, <code>aarch64</code>), CPU core-count bucket (
                <code>2_cores</code>, <code>4_cores</code>, <code>8_cores</code>,{" "}
                <code>16_cores</code>, <code>32_plus_cores</code>), and bucketed display scale (
                <code>1x</code>, <code>1.5x</code>, <code>2x</code>, <code>3x</code>).
              </li>
              <li>
                <strong>
                  Crashes &amp; Deduplicated Errors (<code>app_error</code>)
                </strong>
                : coarse categories (<code>crash</code>, <code>runtime</code>,{" "}
                <code>runtime_rejection</code>, <code>playback</code>, <code>dsp</code>,{" "}
                <code>network</code>), scrubbed summaries capped at 64 characters (URLs, emails,
                file paths, and <code>spotify:</code> URIs stripped on-device and again at the
                edge), deduplicated by signature with an <code>occurrences</code> counter, capped at{" "}
                <strong>5 unique non-crash errors per session</strong>. Offline Rust panic reports
                are saved locally and delivered on next launch only while Tier 1 remains enabled.
              </li>
              <li>
                <strong>Common Build Metadata</strong>: <code>build_channel</code> (
                <code>stable</code>, <code>beta</code>, <code>nightly</code>), short{" "}
                <code>build_commit</code> (when available), and <code>arch</code>.
              </li>
              <li>
                <strong>Identity</strong>: an ephemeral random <code>session_id</code> generated in
                memory per launch and discarded when the app closes. Never saved to disk and never
                linked to your Spotify account or Tier 2 usage statistics.
              </li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Disabling Tier 1 in <strong>Settings &rarr; Privacy</strong> immediately stops
              collection, clears queued diagnostic events, and deletes any pending local{" "}
              <code>crash_report.json</code>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">3. Tier 2: Usage Statistics (Explicit Opt-In)</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Sink prompts you during first-run setup with an equal-visibility choice. Nothing is
              sent in Tier 2 until you explicitly opt in. When enabled, Sink sends{" "}
              <strong>
                one anonymous <code>session_summary</code> per non-trivial session
              </strong>{" "}
              (duration &ge; 15 seconds, at least one track played, or a WebGL error), flushed on
              exit with a local <code>pending_session_summary.json</code> checkpoint so force-quits
              or crashes are not lost:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5 pl-2">
              <li>
                <strong>Listening Duration &amp; Counts</strong>: session duration (minutes),
                listening minutes, tracks played, tracks skipped, shuffle/repeat used, and playback
                source type (<code>playlist</code>, <code>album</code>, <code>search</code>,{" "}
                <code>radio</code>, <code>podcast</code>, <code>queue</code>, <code>other</code>).
              </li>
              <li>
                <strong>Navigation Flow</strong>: up to 8 unique normalized route names per session
                (e.g. <code>&quot;home,search,playlist&quot;</code>). Never includes item IDs, album
                IDs, or playlist IDs.
              </li>
              <li>
                <strong>Sampled Render Smoothness</strong>: active-only burst-sampled frame timing (
                <code>render_frame_p50_ms</code>, <code>render_frame_p95_ms</code>,{" "}
                <code>render_slow_frames</code>), WebGL init failures, context losses, and
                recoveries.
              </li>
              <li>
                <strong>Identity</strong>: your local random <code>usage_id</code> is used{" "}
                <strong>only</strong> by the Cloudflare edge proxy for rate-limiting and erasure
                tombstone checks. It is <strong>never forwarded</strong> to Aptabase EU — Aptabase
                receives only the ephemeral per-session <code>session_id</code>.
              </li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Toggling off Tier 2 in <strong>Settings &rarr; Privacy</strong> immediately purges
              in-memory usage queues, deletes any local <code>pending_session_summary.json</code>{" "}
              checkpoint, discards the local <code>usage_id</code>, sends a <code>/v1/forget</code>{" "}
              request to remove any Tier 3 account link, and ensures zero Tier 2 requests leave your
              computer.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">
              4. Tier 3: Spotify Account Link (Separate Opt-In)
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Available only when Tier 2 is active and a valid Spotify user ID is present. Disabled
              by default. When enabled, Sink stores{" "}
              <code>{"{ spotifyUserId, displayName, linkedAt }"}</code> in Cloudflare{" "}
              <code>TELEMETRY_KV</code> under a <strong>mandatory 12-month TTL</strong> (
              <code>31536000</code> seconds). Disconnecting sends <code>/v1/forget</code> to remove
              both <code>link:&lt;usageId&gt;</code> and <code>user:&lt;spotifyUserId&gt;</code>.{" "}
              <code>/v1/link</code> rejects tombstoned <code>usage_id</code>s with HTTP{" "}
              <code>410 Gone</code>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">5. What We Never Collect (Any Tier)</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Sink will never collect, transmit, or store:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5 pl-2">
              <li>Spotify access tokens, refresh tokens, or passwords</li>
              <li>Track titles, artist names, album titles, or playlist names</li>
              <li>Granular playback history (exact timestamps of individual songs)</li>
              <li>Search queries</li>
              <li>Audio output device names or headphone models</li>
              <li>
                Raw IP addresses (hashed in memory with a daily rotating random salt for
                rate-limiting only; never stored, persisted, or forwarded)
              </li>
              <li>Personal file paths, emails, URLs, or computer hostnames</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">
              6. Subprocessors, Legal Bases &amp; Your EU Rights (GDPR / ePrivacy)
            </h2>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5 pl-2">
              <li>
                <strong>
                  Cloudflare Workers &amp; KV (<code>sextant.sink-app.workers.dev</code>)
                </strong>
                : edge privacy proxy enforcing strict per-event schemas, daily rotating salted IP
                rate-limiting, per-session deduplication, and priority daily caps. Optional Tier 3
                account link records are stored in Cloudflare KV (globally replicated under
                Cloudflare SCCs / EU-US Data Privacy Framework) with a mandatory 12-month TTL and
                instant deletion.
              </li>
              <li>
                <strong>
                  Aptabase EU (<code>eu.aptabase.com</code>)
                </strong>
                : EU-hosted analytics receiving{" "}
                <strong>strictly anonymous, session-scoped events</strong> (<code>app_start</code>,{" "}
                <code>hardware_profile</code>, <code>app_error</code>, <code>session_summary</code>)
                with no <code>usage_id</code>, no IP address, and no Spotify user ID.
              </li>
              <li>
                <strong>Legal Bases</strong>: Tier 1 operates as ephemeral, anonymous reliability
                diagnostics with an opt-out toggle in Settings (GDPR Art. 21). Tier 2 Usage
                Statistics and Tier 3 Account Linking rely exclusively on your explicit opt-in
                consent (GDPR Art. 6(1)(a)), which you can withdraw at any time.
              </li>
              <li>
                <strong>Right to Erasure (Art. 17)</strong>: click <strong>Delete Data</strong> in{" "}
                <strong>Settings &rarr; Privacy</strong> at any time to clear local usage data
                immediately and send <code>/v1/delete-all</code>, which deletes Tier 3 KV records
                and places a 365-day tombstone on the old <code>usage_id</code>. If the remote
                request fails (for example, while offline), Sink displays an explicit notice so you
                can retry.
              </li>
              <li>
                <strong>Outbound Activity Log &amp; Debug Builds</strong>: inspect every queued,
                sent, dropped, or dev-suppressed event in{" "}
                <strong>Settings &rarr; Privacy &rarr; Outbound Activity</strong>. Development and
                debug builds suppress outbound telemetry by default.
              </li>
            </ul>
          </section>

          <div className="pt-6 border-t border-border/40 text-xs text-muted-foreground space-y-2">
            <p>
              Sink is an independent, third-party desktop application developed by xbl4z3r. Not
              affiliated with, maintained, authorized, sponsored, or endorsed by Spotify AB.
            </p>
            <p>
              See also our{" "}
              <Link
                href="/sink/terms"
                className="text-foreground/80 hover:text-foreground underline underline-offset-4"
              >
                Terms of Use
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
    </>
  )
}
