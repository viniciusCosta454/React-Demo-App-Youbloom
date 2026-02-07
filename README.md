# React Demo App - Youbloom

This project was built as part of a technical interview assignment.

It demonstrates:

- React with functional components and hooks
- Client side routing
- Mock authentication flow
- API consumption from a public REST service
- Search and filtering
- Detail view
- Error and loading states
- Modular folder structure
- Unit testing with Jest and React Testing Library
- Custom UI styling inspired by my portfolio

---

## 🚀 Getting Started

Clone the repository and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

## 🔐 Login Flow

This app uses a mock login system.

Valid phone number to log in: +254712345678

Rules:

Phone number is required

- Must start with +254

- Only the mock number above is accepted

- Authentication state is stored in localStorage.

## 📡 API Used

User data is fetched from:
https://jsonplaceholder.typicode.com/users

The API layer is abstracted in: src/services/api.js

## 🧪 Running Tests

This project includes unit tests using Jest and React Testing Library.

Run all tests with:

```bash
npm test
```

Current test coverage includes:

- Phone number validation logic for the login screen (validators.test.js)

---

## 👤 Author

Vinicius Costa
