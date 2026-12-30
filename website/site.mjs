// One entry per site. Every statement comes from the named repository's source on 2026-12-30.
const gh = (r) => `https://github.com/The-Running-Dev/SubZeroDev.${r}`;

export const site = { name: "licensing-server", title: "Licensing", projects: "Licensing + Licensing.Server", group: "Developer Tools",
  card: "Licensing for Windows apps that checks itself offline.",
  headline: "Activate Once, Then Check Offline",
  source: "https://github.com/AbsoluteZeroDev/SubZeroDev.Licensing.Server", sourceLabel: "Server definition and full guide",
  intro: "Licensing for a small Windows utility. The application asks a server you run to activate a license key on this machine, keeps the signed evidence that comes back, and from then on decides whether it is licensed by checking that evidence itself, with no network.",
  picture: (h) => h.flow(["Customer enters a license key", "Your server activates it", "App keeps signed evidence", "App checks it offline"], "Activation happens once"),
  overview: (h) => h.table([["The server", "A service you run. It knows the products, license keys and activations, and holds the signing key."], ["The client packages", "Your application references them. They hold only the public key."], ["Server license", "Bought once, no subscription. It covers one production and one test signing key. An enrolled server never needs SubZeroDev again."], ["Your applications", "No fee per application, user or copy."], ["Current release", "Server v2.3.0"]]),
  docs: (h) => h.part("What You Provide", ["A Linux host with Docker Engine and Compose v2, a POSIX shell, OpenSSL 3 and git.", ".NET SDK 10 for the operator tool.", "A purchase key.", "A DNS name and a TLS certificate for it.", "Outbound HTTPS while you enroll, and only then."])
    + h.head("First Install") + h.code("export LICENSING_VERSION='2.3.0'\ngit clone --depth 1 --branch \"v$LICENSING_VERSION\" https://github.com/AbsoluteZeroDev/SubZeroDev.Licensing.Server.git licensing-authority\ncd licensing-authority\n# generate the three secrets, add .env and tls/ (see the full guide)\ndocker compose run --rm enroll\ndocker compose up --detach")
    + h.head("Operator Tool") + h.code("dotnet tool install --global SubZeroDev.Licensing.Operator --version \"$LICENSING_VERSION\"\nsubzerodev-licensing health")
    + h.p("Secrets, sign-in, backup, restore and upgrading are in the full guide in the repository.") };
