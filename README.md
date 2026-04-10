# 🔐 CLI Password Manager

A simple and secure **Command Line Password Manager** built with Node.js.
It allows you to store, retrieve, list, and delete credentials with encryption.

---

## 🚀 Features

- Add credentials (site, username, password)
- Retrieve decrypted passwords
- Delete credentials with confirmation prompt
- List all saved credentials (passwords masked)
- AES-256 encryption for secure storage
- CLI-based interaction using yargs
- Interactive prompts using inquirer

---

## 🛠️ Tech Stack

- Node.js
- yargs (CLI commands)
- inquirer (user prompts)
- crypto (encryption)
- dotenv (environment variables)
- fs (file system)

---

## 📦 Installation

```bash
git clone https://github.com/mahtab89/CLI-Password-Manager.git
cd CLI-Password-Manager.git
npm install
```

---

## ⚙️ Setup

Create a `.env` file in the root directory:

```env
SECRET_KEY=your_secret_key_here
```

---

## 🧪 Usage

### ➕ Add Credential
```bash
node app.js add --site=instagram --username=your_username --password=your_password
```

---

### 🔍 Get Credential
```bash
node app.js get --site=instagram
```

---

### ❌ Delete Credential
```bash
node app.js delete --site=instagram
```

- You will be asked for confirmation before deletion.

---

### 📋 List Credentials
```bash
node app.js list
```

---

## 🔐 Security

- Passwords are encrypted using `aes-256-cbc`
- Each password uses a unique initialization vector (IV)
- Secret key is stored securely in `.env`

---

## 📁 Project Structure

```
.
├── app.js
├── crypto.js
├── data.json
├── .env
├── .gitignore
└── package.json
```

---

## ⚠️ Important

- Do NOT share your `.env` file
- `node_modules` and `data.json` are ignored in `.gitignore`

---

## 💡 Future Improvements

- Master password authentication
- Search/filter functionality
- Better UI/UX for CLI
- Auto-hide passwords after timeout

---

## 👨‍💻 Author

Built by Mahtab Yasin

---

## ⭐ If you like this project

Give it a star on GitHub!
