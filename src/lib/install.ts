// Every way to install People, from the app's docs/install.md (and the files it names in deploy/). Re-read that
// guide when it changes. A platform whose app is not in its store yet says so in `soon`, in the guide's words;
// never describe it as listed. Runtipi, Home Assistant and Unraid use OpenTodo's own store, add-on repository and templates, not the platforms' catalogues.

const BLOB = 'https://github.com/OpenTodoApp/OpenTodoPeople/blob/main';
const RAW = 'https://raw.githubusercontent.com/OpenTodoApp/OpenTodoPeople/main';
const RELEASES = 'https://github.com/OpenTodoApp/OpenTodoPeople/releases/latest';
const file = (path: string, label = path.split('/').pop()!) => `<a href="${BLOB}/${path}"><code>${label}</code></a>`;

/** A paragraph (HTML from this file only) or a block of commands. */
export type Block = { p: string } | { code: string };
export interface Platform { id: string; name: string; how: string; soon?: string; blocks: Block[] }
export interface Group { id: string; title: string; have: string; icon: string; platforms: Platform[] }

export const GUIDE = `${BLOB}/docs/install.md`;

export const GROUPS: Group[] = [
  {
    id: 'docker', title: 'Docker', have: 'A computer or server with Docker', icon: 'terminal',
    platforms: [
      { id: 'docker', name: 'Docker', how: 'docker run or Compose', blocks: [
        { code: `docker run -d --name people --restart unless-stopped -p 8082:8080 -v people:/data ghcr.io/opentodoapp/opentodopeople
docker logs people 2>&1 | grep code=` },
        { p: `Open <code>http://&lt;the computer's address&gt;:8082</code>. With Docker Compose, take ${file('compose.yaml')} and run <code>docker compose up -d</code>; to update, <code>docker compose pull &amp;&amp; docker compose up -d</code>.` },
        { p: 'The image runs as user 65532 and has no shell. If you mount a folder instead of a volume, give it to that user: <code>chown 65532:65532 &lt;folder&gt;</code>.' },
      ] },
      { id: 'podman', name: 'Podman', how: 'A systemd service of your user', blocks: [
        { p: 'Podman 4.6 or later:' },
        { code: `mkdir -p ~/.config/containers/systemd && cd ~/.config/containers/systemd
base=${RAW}/deploy/podman
curl -fO $base/opentodo-people.container -fO $base/opentodo-people.volume
systemctl --user daemon-reload && systemctl --user start opentodo-people
loginctl enable-linger
podman logs opentodo-people 2>&1 | grep code=` },
        { p: 'Open port 8082. <code>podman auto-update</code> installs new versions.' },
      ] },
      { id: 'portainer', name: 'Portainer', how: 'App template', blocks: [
        { p: `<strong>Settings → App Templates</strong>, set the URL to <code>${RAW}/deploy/portainer/templates.json</code>, then <strong>App Templates → OpenTodo People</strong>. Write a setup code, deploy, open port 8082. To update: <strong>Recreate</strong> with <strong>Re-pull image</strong>.` },
      ] },
    ],
  },
  {
    id: 'home', title: 'Home servers', have: 'A home server', icon: 'house',
    platforms: [
      { id: 'umbrel', name: 'Umbrel', how: 'Package ready', soon: 'Not in the store yet', blocks: [
        { p: `umbrelOS installs only from stores: the package is ready in <a href="https://github.com/OpenTodoApp/OpenTodoPeople/tree/main/deploy/umbrel"><code>deploy/umbrel</code></a>. Once listed, the setup code is the password Umbrel shows for the app.` },
      ] },
      { id: 'casaos', name: 'CasaOS and ZimaOS', how: 'Custom install', soon: 'Not in the store yet', blocks: [
        { p: `<strong>App Store → Custom Install → Import</strong>, and paste ${file('deploy/casaos/docker-compose.yml')}. Write a code of your own in <code>OTPE_SETUP_CODE</code>, install, and open port 8419.` },
      ] },
      { id: 'unraid', name: 'Unraid', how: 'User template', blocks: [
        { p: 'In Unraid\'s terminal:' },
        { code: `wget -O /boot/config/plugins/dockerMan/templates-user/my-OpenTodo-People.xml \\
  ${RAW}/deploy/unraid/opentodo-people.xml
mkdir -p /mnt/user/appdata/opentodo-people && chown 65532:65532 /mnt/user/appdata/opentodo-people` },
        { p: 'Then <strong>Docker → Add Container</strong>, choose <strong>OpenTodo-People</strong> under <em>User templates</em>, write a setup code and <strong>Apply</strong>. Leave <strong>Use Tailscale</strong> off: it needs a shell the image does not have.' },
      ] },
      { id: 'truenas', name: 'TrueNAS', how: 'Install via YAML', blocks: [
        { p: `Make a dataset, such as <code>tank/apps/opentodo-people</code>, owned by <code>apps</code> (568). Then <strong>Apps → Discover Apps → ⋮ → Install via YAML</strong>, name it <code>opentodo-people</code> and paste ${file('deploy/truenas/compose.yaml')} with the path of your dataset and a setup code. Open port 30537. To update, change the version in the YAML.` },
      ] },
      { id: 'synology', name: 'Synology', how: 'Container Manager project', blocks: [
        { p: `On DSM 7.2 or later, make the folders <code>docker/opentodo-people/data</code> in File Station. In <strong>Container Manager → Project → Create</strong>, choose <code>/docker/opentodo-people</code> and paste ${file('deploy/synology/compose.yaml')}, with a setup code and the <code>uid:gid</code> of the account that owns the folder in <code>user</code>. Open port 8082. To update: <strong>Stop</strong>, then <strong>Build</strong>.` },
      ] },
      { id: 'runtipi', name: 'Runtipi', how: 'OpenTodo\'s own app store', blocks: [
        { p: `The app is in <a href="https://github.com/OpenTodoApp/OpenTodoPeople/tree/main/deploy/runtipi"><code>deploy/runtipi</code></a> for OpenTodo's own store, <code>https://github.com/OpenTodoApp/opentodo-runtipi</code> (<strong>Settings → App Stores → Add App Store</strong>). It asks you to choose the setup code.` },
      ] },
      { id: 'cosmos', name: 'Cosmos', how: 'Import compose file', soon: 'Not in the market yet', blocks: [
        { p: `<strong>ServApps → Import Compose File</strong> with ${file('deploy/cosmos/cosmos-compose.json')}. Cosmos makes the setup code, shows it at the end, and keeps People up to date.` },
      ] },
      { id: 'home-assistant', name: 'Home Assistant', how: 'OpenTodo\'s add-on repository', blocks: [
        { p: `The add-on for Home Assistant OS and Supervised is in OpenTodo's own add-on repository, <code>https://github.com/OpenTodoApp/opentodo-homeassistant-addons</code> (its source is in <a href="https://github.com/OpenTodoApp/OpenTodoPeople/tree/main/deploy/homeassistant"><code>deploy/homeassistant</code></a>). Or copy the folder <code>opentodo-people</code> into <code>/addons</code> on the machine (Samba or SSH add-on) and install it from <strong>Local add-ons</strong>. Write a setup code in <strong>Configuration</strong>, start it, open port 8082.` },
      ] },
    ],
  },
  {
    id: 'panels', title: 'Server panels', have: 'A server panel', icon: 'layout-dashboard',
    platforms: [
      { id: 'coolify', name: 'Coolify', how: 'Docker Compose', blocks: [
        { p: `<strong>+ New → Docker Compose Empty</strong>, paste ${file('deploy/coolify/opentodo-people.yaml')}, set the domain, deploy. The setup code is <code>SERVICE_PASSWORD_SETUP</code> in <strong>Environment Variables</strong>. <strong>Deploy</strong> updates it. To build from the repository instead: <a href="${BLOB}/docs/coolify.md">the Coolify guide</a>.` },
      ] },
      { id: 'dokploy', name: 'Dokploy', how: 'Compose service', soon: 'Not in the catalogue yet', blocks: [
        { p: `Make a <strong>Compose</strong> service, paste ${file('deploy/dokploy/opentodo-people/docker-compose.yml')}, set <code>OTPE_SETUP_CODE</code> under <strong>Environment</strong>, add a domain on port 8080, deploy. Once it has https, set <code>OTPE_PUBLIC_URL</code> too.` },
      ] },
      { id: 'caprover', name: 'CapRover', how: 'One-click template', blocks: [
        { p: `<strong>Apps → One-Click Apps → TEMPLATE</strong>, paste ${file('deploy/caprover/opentodo-people.yml')}. The last screen shows the setup code and how to turn on https.` },
      ] },
      { id: 'easypanel', name: 'Easypanel', how: 'App from the image', soon: 'Not in the templates yet', blocks: [
        { p: 'Add an <strong>App</strong> with the image <code>ghcr.io/opentodoapp/opentodopeople:latest</code>, a volume on <code>/data</code>, a domain on port 8080, and <code>OTPE_SETUP_CODE</code> and <code>OTPE_PUBLIC_URL=https://$(PRIMARY_DOMAIN)</code> in <strong>Environment</strong>.' },
      ] },
    ],
  },
  {
    id: 'cloud', title: 'Cloud', have: 'No server', icon: 'cloud',
    platforms: [
      { id: 'render', name: 'Render', how: 'Blueprint', blocks: [
        { p: `<a href="https://render.com/deploy?repo=https://github.com/OpenTodoApp/OpenTodoPeople&amp;path=deploy/render/render.yaml">Deploy to Render</a> with ${file('deploy/render/render.yaml')}. It needs a paid instance, because the free ones cannot keep data. The setup code is <code>OTPE_SETUP_CODE</code> under <strong>Environment</strong>. To update: <strong>Manual Deploy → Deploy latest reference</strong>.` },
      ] },
      { id: 'railway', name: 'Railway', how: 'Docker image', blocks: [
        { p: `<strong>New Project → Docker Image</strong> → <code>ghcr.io/opentodoapp/opentodopeople:latest</code>. Attach a volume on <code>/data</code>, generate a domain on port 8080, and set the variables in ${file('deploy/railway/template.json')}, with a setup code of your own.` },
      ] },
      { id: 'fly', name: 'Fly.io', how: 'fly.toml', blocks: [
        { code: `curl -fO ${RAW}/deploy/fly/fly.toml
fly launch --copy-config --no-deploy --name <app> --region <region>
fly secrets set OTPE_SETUP_CODE=<12 characters or more>` },
        { p: 'Set <code>OTPE_PUBLIC_URL</code> in <code>fly.toml</code> to <code>https://&lt;app&gt;.fly.dev</code>, then <code>fly deploy</code>; the same command updates it. Never run two machines: the database has one writer.' },
      ] },
      { id: 'kubernetes', name: 'Kubernetes', how: 'Helm chart', blocks: [
        { code: 'helm install opentodo-people oci://ghcr.io/opentodoapp/charts/opentodo-people --namespace opentodo-people --create-namespace' },
        { p: `It prints how to read the setup code and open the app. ${file('deploy/helm/opentodo-people/values.yaml')} has the Ingress, the Gateway API route, the volume and the variables. <code>helm upgrade</code> updates it; <code>helm uninstall</code> leaves the data.` },
      ] },
    ],
  },
  {
    id: 'no-docker', title: 'Without Docker', have: 'No Docker', icon: 'package',
    platforms: [
      { id: 'linux', name: 'Debian, Ubuntu, Fedora', how: '.deb and .rpm', blocks: [
        { p: `With systemd 247 or later. Take the <code>.deb</code> or <code>.rpm</code> of your processor from the <a href="${RELEASES}">latest release</a>:` },
        { code: `sudo apt install ./opentodopeople_*_amd64.deb   # or: sudo dnf install ./opentodopeople_*_amd64.rpm
sudo systemctl enable --now opentodopeople
sudo journalctl -u opentodopeople | grep code=` },
        { p: 'Open port 8080. Settings are in <code>/etc/opentodopeople.env</code>, data in <code>/var/lib/opentodopeople</code>. The service has a user of its own and can write nowhere else. <code>otpe</code>, the command line, comes with it. Installing a newer package updates and restarts it; removing it leaves the data.' },
      ] },
      { id: 'homebrew', name: 'Homebrew', how: 'macOS and Linux', blocks: [
        { code: `brew install opentodoapp/tap/opentodo-people
brew services start opentodo-people
grep code= "$(brew --prefix)/var/log/opentodo-people.log"` },
        { p: 'Open <code>http://localhost:8082</code>. It answers only on this computer, and <code>otpe</code> comes with it.' },
      ] },
      { id: 'uberspace', name: 'Uberspace', how: 'A service and a web backend', blocks: [
        { p: 'On an Uberspace 8, over SSH:' },
        { code: `mkdir -p ~/people/data && cd ~/people
curl -fL -o opentodopeople ${RELEASES}/download/opentodopeople-linux-amd64
chmod +x opentodopeople
uberspace service add people "$HOME/people/opentodopeople" --workdir "$HOME/people" \\
  --env OTPE_DATA_DIR="$HOME/people/data" --env OTPE_ADDR=:8082 --env OTPE_PUBLIC_URL="https://$USER.uber.space"
uberspace web backend add / port 8082 --force
journalctl --user -u people | grep code=` },
        { p: '<code>--force</code> replaces what your address serves now. To update, stop it (<code>systemctl --user stop people</code>), run the <code>curl</code> and <code>chmod</code> lines again, and start it.' },
      ] },
      { id: 'windows', name: 'Windows', how: 'Scoop', blocks: [
        { code: `scoop bucket add opentodo https://github.com/OpenTodoApp/scoop-bucket
scoop install opentodo-people
opentodopeople` },
        { p: 'Open <code>http://localhost:8080</code>; the code is in the window. People runs while that window is open.' },
      ] },
      { id: 'binary', name: 'The program alone', how: 'Linux, macOS, Windows, FreeBSD', blocks: [
        { p: `Each <a href="${RELEASES}">release</a> has it, with nothing else to install:` },
        { code: `chmod +x opentodopeople-linux-amd64
OTPE_DATA_DIR=./data ./opentodopeople-linux-amd64` },
        { p: `To keep it running on a Linux with systemd, copy the program to <code>/usr/bin/opentodopeople</code> and ${file('deploy/systemd/opentodopeople.service')} to <code>/etc/systemd/system/</code>. Check a download with <code>sha256sum -c SHA256SUMS --ignore-missing</code>.` },
      ] },
    ],
  },
];
