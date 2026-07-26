# KahootBomber

<video src="https://github.com/user-attachments/assets/89b26655-adf4-45e7-b220-729470a9f6ad"></video>

# What is it?

This is a website for spam bots in Kahoot. You can add between 1 and 44 bots using the website. They will answer questions randomly or correctly during the game, usually within 5 seconds. Bots will automatically leave the game when it ends, after 30 minutes or when you click the button below.

# Quick Start

The website can be accessed at https://kahoot-bomber.vercel.app

# Source Code

1. Clone the repository:

```bash
git clone https://github.com/sh4man4ik/KahootBomber.git
```

2. Go to the directory:

```bash
cd KahootBomber
```

3. Download frontend dependencies (from _KahootBomber_ directory do):

```bash
cd frontend
npm install
```

4. Download backend dependencies (from _KahootBomber_ directory do):

```bash
cd backend
npm install
```

5. Launch the website (from _frontend_ directory do):

```bash
npm run client
```

6. Launch the server (from _backend_ directory do):

```bash
npm run server
```

# Website Hosting

If you want to host the project:

1. In the _frontend_ directory, create a _.env_ file:

- `VITE_SERVER_URL` — Your server URL

For example:

```bash
VITE_SERVER_URL="https://server.com"
```

2. In the _backend_ directory, create a _.env_ file:

- `CLIENT_URL` — Your client URL

For example:

```bash
CLIENT_URL="https://client.com"
```

# Tech Stack

The following technologies are used to develop the website: **TypeScript**, **React**, **Tailwind CSS (daisyUI)**, **Vite**, **GSAP**, **Node.js**, **Express** and **kahoot.js-latest**.

# Facts about the website

- Google Analytics is used to view stats
- There are no ads on the website
- The website is responsive
