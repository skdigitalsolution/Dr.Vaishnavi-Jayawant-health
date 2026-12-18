const path = require('node:path')
const { createRequire } = require('node:module')
const sdk = createRequire(path.join(process.argv[2], 'package.json'))
const { Client } = sdk('@modelcontextprotocol/sdk/client/index.js')
const { StdioClientTransport } = sdk('@modelcontextprotocol/sdk/client/stdio.js')
const server = new StdioClientTransport({
  command: process.execPath,
  args: [path.join(process.argv[2], 'src/servers/hosting.js')],
  env: process.env,
  stderr: 'inherit',
})
const client = new Client({ name: 'webinar-deploy', version: '1.0.0' })
async function run() {
  await client.connect(server)
  const domain = 'webinar.vailyfai.com'
  const deploy = process.argv[3] === 'deploy'
  const result = await client.callTool({
    name: 'execute',
    arguments: deploy
      ? { operation: 'hosting_deploy', params: { domain, type: 'static', path: path.join(__dirname, 'source', 'dist') } }
      : { operation: 'hosting_websites_list', params: { domain } },
  }, undefined, { timeout: 180000 })
  console.log(JSON.stringify(result))
}
run().catch(error => { console.error(error.message); process.exitCode = 1 }).finally(() => client.close())
