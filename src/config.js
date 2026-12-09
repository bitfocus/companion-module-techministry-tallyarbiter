const { Regex } = require('@companion-module/base')

module.exports = {
	getConfigFields() {
		return [
			{
				type: 'static-text',
				id: 'info',
				label: 'Information',
				width: 12,
				value: `
**Please read and understand the following before using this module:**

This module connects to a free program called Tally Arbiter, which provides the tally data to Companion.

**Install instructions:**

1. [Download Tally Arbiter](https://github.com/josephdadams/tallyarbiter).
2. Install the application on your computer and run it.
3. It uses port 4455 by default. If that port is already in use on your system, you will need to change it.
4. Configure this module with the IP address and port in use. The IP address is that of the computer running Tally Arbiter; if that is the same computer running Companion, use \`127.0.0.1\`.
`,
			},
			{
				type: 'textinput',
				id: 'host',
				label: 'IP Address',
				width: 3,
				default: '127.0.0.1',
				regex: Regex.IP,
			},
			{
				type: 'textinput',
				id: 'port',
				label: 'Port',
				width: 3,
				default: 4455,
				regex: Regex.Port,
			},
			{
				type: 'static-text',
				id: 'info3',
				label: 'Login (Tally Arbiter 3.3+)',
				width: 12,
				value: `
Tally Arbiter 3.3 and later require a login before this connection can retrieve data. Without credentials the server replies "Access token required. Please login to use this feature."

**Create a dedicated user for this connection:**

1. Open the Tally Arbiter web UI and log in as a user with the \`admin\` or \`settings:users\` role.
2. Go to Settings → Users and click "Add User".
3. Enter a username, such as \`companion\`.
4. Under Role, select \`producer\`. It is a multi-select list, but \`producer\` is the only role this module needs — leave the rest unselected.
5. Enter a password of at least 8 characters. Do not reuse the password Tally Arbiter ships with: an account created on that default is flagged as needing a password change, and cannot be used until that change is made.
6. Click "Add User", then enter that username and password below.

Use \`producer\` rather than \`admin\`. This module stores the password in Companion's configuration, so a producer-only account limits what could be done with it if that configuration were ever exposed.

If you reuse the \`producer\` or \`admin\` account that Tally Arbiter seeds into a brand new configuration, log in to the web UI as that account once and set a real password first, or this module will report that the password must be changed instead of connecting.

Servers older than 3.3 do not need a login, so you can leave both fields blank for them. Filling them in is also safe: the module recognises the older 2.x and 3.0–3.2 login replies, and falls back to connecting without a login if the server answers neither.
`,
			},
			{
				type: 'textinput',
				id: 'username',
				label: 'Username',
				width: 4,
				default: '',
			},
			{
				type: 'textinput',
				id: 'password',
				label: 'Password',
				width: 4,
				default: '',
			},
			{
				type: 'static-text',
				id: 'dummy1',
				width: 12,
				label: ' ',
				value: ' ',
			},
			{
				type: 'static-text',
				id: 'info2',
				label: 'Verbose Logging',
				width: 12,
				value: `
Enabling this option will put more detail in the log, which can be useful for troubleshooting.
`,
			},
			{
				type: 'checkbox',
				id: 'verbose',
				label: 'Enable Verbose Logging',
				default: false,
			},
		]
	},
}
