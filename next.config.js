/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/roadplanner",
        destination: "https://github.com/xbl4z3r/roadplanner",
        permanent: true,
      },
      {
        source: "/discord",
        destination: "https://discord.com/users/678559901789978624",
        permanent: true,
      },
      {
        source: "/github",
        destination: "https://github.com/xbl4z3r/",
        permanent: true,
      },
      {
        source: "/x",
        destination: "https://x.com/xbl4z3r/",
        permanent: true,
      },
      {
        source: "/sponsor",
        destination: "https://patreon.com/xbl4z3r/",
        permanent: true,
      },
      {
        source: "/hyperbot/invite",
        destination: "https://discord.com/oauth2/authorize?client_id=710425933391200276",
        permanent: true,
      },
      {
        source: "/hyperbot/vote",
        destination: "https://top.gg/bot/710425933391200276/vote",
        permanent: true,
      },
      {
        source: "/spotuya/download",
        destination: "https://github.com/xbl4z3r/spotuya/releases",
        permanent: true,
      },
      {
        source: "/spotuya/github",
        destination: "https://github.com/xbl4z3r/spotuya",
        permanent: true,
      },
    ]
  },
  async rewrites() {
    const updateServer = (
      process.env.UPDATE_SERVER_URL || "https://sink-update-server.vercel.app"
    ).replace(/\/+$/, "")
    return {
      beforeFiles: [
        {
          source: "/api/v1/:path*",
          destination: `${updateServer}/api/v1/:path*`,
        },
        {
          source: "/api/auth/:path*",
          destination: `${updateServer}/api/auth/:path*`,
        },
        {
          source: "/sink/admin",
          destination: `${updateServer}/admin/sink`,
        },
        {
          source: "/sink/admin/:path*",
          destination: `${updateServer}/admin/sink/:path*`,
        },
        {
          source: "/admin/sink",
          destination: `${updateServer}/admin/sink`,
        },
        {
          source: "/admin/sink/:path*",
          destination: `${updateServer}/admin/sink/:path*`,
        },
        {
          source: "/sink/changelog",
          destination: `${updateServer}/sink/changelog`,
        },
      ],
      afterFiles: [],
      fallback: [],
    }
  },
  async headers() {
    return [
      {
        source: "/sink/assets/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/sink/assets/kuromoji-dict/:path*",
        headers: [
          { key: "Content-Type", value: "application/octet-stream" },
        ],
      },
    ]
  },
}

module.exports = nextConfig
