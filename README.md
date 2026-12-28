
# **Yadot-Web**

Yadot-Web is a simple Next.js app that calculates and displays how long you have been alive in days, weeks, and years based on your date of birth. The app auto-updates daily and is fully containerized using Docker for easy deployment.

Live at **<https://yadot.tinyibex.com>**.

## **Features**

- Displays today's date.
- Shows how long you have been alive in:
  - Total days
  - Weeks, with the leftover days after the point (`2,450.3` is 2,450 weeks and 3 days)
  - Years, with the leftover days after the point
- Supports leap years.
- Responsive design using Tailwind CSS.
- Click the days, weeks or years to open a dot chart of the time lived and the time remaining.
- Enter your own date of birth on the first visit, and change it from the menu in the top-right corner. It is saved in a cookie in your browser for a year.
- Set the life expectancy the charts use from the same menu (default 80 years).
- Built for `amd64` and `arm64` architectures.

## **Getting Started**

### **Prerequisites**

- Node.js (version 20.9 or higher)
- Docker (optional, with Docker Buildx enabled, to build images yourself)
- Docker Hub account (only to publish images)
- Unraid server (optional, for deployment)

### **Installation**

1. Clone the repository:

```bash
git clone https://github.com/bferg314/yadot-web.git
cd yadot-web
```

2. Install dependencies:

```bash
npm install
```

3. Optional: set a fallback date of birth in a `.env.local` file in the project root. It is used only when the browser has no saved date. Without it, the app asks for one.

```bash
NEXT_PUBLIC_REFERENCE_DATE=2000-01-01  # Example date
```

The server reads this value when it starts, so for a container set it in the container's environment and restart it.

### **Running Locally**

To start the app locally:

```bash
npm run dev
```

Visit `http://localhost:3000` to view the app in your browser.

### **Building the Docker Image**

Each push to `main` runs semantic-release (`release.yml`). When the commits call for a new version (`feat`, `fix` or a breaking change), it creates the release and then runs `docker.yml`, which builds the images and pushes them to Docker Hub. Other pushes build no image. `docker.yml` can also be run by hand, and runs when a `v*` tag is pushed.

**Automated builds include:**
- `bferg314/yadot-web:latest` - Always the newest release
- `bferg314/yadot-web:vX.Y.Z` - Specific version (e.g., v0.2.1)
- `bferg314/yadot-web:vX.Y` - Minor version (e.g., v0.2)
- `bferg314/yadot-web:vX` - Major version (e.g., v0)

**Manual build (if needed):**

1. Ensure Docker Buildx is enabled:

```bash
docker buildx create --use
```

2. Build and push multi-architecture image:

```bash
docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t bferg314/yadot-web:latest \
  -t bferg314/yadot-web:v$(node -p "require('./package.json').version") \
  --push .
```

3. Run the container locally:

```bash
docker run -p 3000:3000 bferg314/yadot-web:latest
```

### **Deploying on Unraid**

1. Go to the **Docker** tab in Unraid.
2. Click **Add Container**.
3. Set the repository to `bferg314/yadot-web:latest`.
4. Map port `3000` on the host to port `3000` in the container.
5. Apply and start the container.

Your app will be available at `http://<Unraid-IP>:3000`.

## **Development Notes**

- The app automatically refreshes daily using `setInterval` to check for the date every 10 minutes.
- If there is no saved date and no `NEXT_PUBLIC_REFERENCE_DATE`, the app asks for a date of birth.
- Semantic HTML and ARIA labels are used to improve accessibility.
- Supports localization (default: English). You can change the locale by importing a different `dayjs` locale.

## **Future Enhancements**

- Add unit testing with Jest or React Testing Library.
- Expand localization support for different languages.
