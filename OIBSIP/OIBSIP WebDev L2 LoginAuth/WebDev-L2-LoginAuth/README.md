SecureAuth login and registration

A small login and registration system in HTML, CSS and plain JavaScript. There is no framework, no library and no backend, so it runs in a browser by opening index.html.

Files
- index.html: the login and register forms.
- dashboard.html: the page only signed-in users can see.
- styles.css: layout and styling.
- script.js: validation, password hashing, sessions and logout.

Running it
Open index.html in Chrome, Edge or Firefox. If you serve the folder yourself, use localhost or HTTPS. The password hashing needs the browser's Web Crypto API, which is not available on other plain-HTTP addresses, and the forms will say so.

How registration works
The register form asks for full name, username, email, password and a password confirmation. Each field is checked as you leave it and again as you type. A username must be 3 to 20 letters, numbers or underscores. The password must be at least 8 characters and contain a number. The confirmation must match. Before saving, the script checks localStorage for the same username (ignoring case) or email. If one exists, it shows a warning and does not create the account.

How login works
Login accepts a username or an email with the password. A wrong password and an unknown account give the same error message, so the form does not reveal which accounts exist. On success, a session record goes into sessionStorage and the browser moves to dashboard.html.

How the dashboard is protected
dashboard.html starts with its content hidden. When script.js runs, it checks for a session that matches a saved account. If there is none, the visitor goes to index.html before anything shows. Logout deletes the session and returns to index.html. If someone uses the back button after logging out, the page checks the session again.

How passwords are stored
Each password is hashed with crypto.subtle.digest("SHA-256") together with a random 16-byte salt, and only the salt and hash are saved. The plain password is never stored.

Limitations
Everything runs in the browser, so anyone who can open the browser's storage can read the saved accounts and attack the hashes offline. SHA-256 is fast, which is a weakness for passwords; a real system would use Argon2, bcrypt or scrypt on a server. Client-side checks can be bypassed, there is no rate limiting, and there is no password reset. A production version would keep accounts on a server and issue sessions as HttpOnly cookies.

Testing
1. Register with a short password, a password without a number, mismatched confirmation, a bad email and a taken username. Each should block saving.
2. Log in with the username, then with the email. Try a wrong password and an unknown user; both should show the same error.
3. Open dashboard.html directly. You should be sent to index.html.
4. Log in, reload the dashboard, then close and reopen the tab. The session should end when the tab closes.
5. Log out, then press back. The dashboard should not reappear.
6. Check the layout at phone width.

To reset the saved accounts, clear the secureauth.users and secureauth.session keys in the browser's developer tools.
