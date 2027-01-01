/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  agentRules: false,
  experimental: { agentUpgrade: false },
  env: {
    inviteUrl: 'https://discord.com/api/oauth2/authorize?client_id=584677291318312963&permissions=829811792&scope=bot%20applications.commands',
    serverUrl: 'https://discord.com/invite/xUXTrYG2MZ',
    dstUrl: 'https://discordservers.tw/bots/584677291318312963',
    repoUrl: 'https://github.com/HiZollo/website',
  },
  // Reads its own files through import.meta.dirname, which bundling breaks
  serverExternalPackages: ['@hizollo/hzscript-stdlib'],
  turbopack: {
    resolveAlias: {
      'node:child_process': { browser: './utils/empty.js' },
    },
  },
  async redirects() {
    return [
      {
        source: '/commands',
        destination: '/commands/message',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [{
      protocol: 'https',
      hostname: 'cdn.discordapp.com',
      pathname: '/**',
    }, {
      protocol: 'https',
      hostname: 'i.ytimg.com',
      pathname: '/**',
    }],
  },
};

module.exports = nextConfig;
