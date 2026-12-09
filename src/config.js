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
					<div class="alert alert-warning">
						<div>
							<strong>Please read and understand the following before using this module:</strong>
							<br>
							This module connects to a free program called Tally Arbiter which will provide the tally data to Companion.
							<br><br>
							<strong>Install Instructions:</strong>
							<br><br>
							<ul>
								<li><a href="https://github.com/josephdadams/tallyarbiter" target="_new" class="btn btn-warning mr-1">Download Tally Arbiter here</a></li>
								<li>Install the application on your computer and run it.</li>
								<li>It uses Port 4455 by default. If this port is already in use in your system, you will need to change it.</li>
								<li>Configure this module with the Host IP Address and Port in use. The IP Address should be the IP of the computer running Tally Arbiter.</li>
								<li>If it is the same computer that is running Companion, you can use IP "127.0.0.1".</li>
							</ul>
						</div>
					</div>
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
					<div class="alert alert-info">
						<div>
							Tally Arbiter 3.3 and later require a login before this connection can retrieve data. Without
							credentials the server replies "Access token required. Please login to use this feature."
							<br><br>
							<strong>Create a dedicated user for this connection:</strong>
							<ol>
								<li>Open the Tally Arbiter web UI and log in as a user with the "admin" or "settings:users" role.</li>
								<li>Go to Settings &rarr; Users and click "Add User".</li>
								<li>Enter a username, such as "companion".</li>
								<li>Under Role, select "producer". It is a multi-select list, but "producer" is the only role this
									module needs &mdash; leave the rest unselected.</li>
								<li>Enter a password of at least 8 characters. Do not reuse the password Tally Arbiter ships with:
									an account created on that default is flagged as needing a password change and cannot be used
									until the change is made.</li>
								<li>Click "Add User", then enter that username and password below.</li>
							</ol>
							Use "producer" rather than "admin": this module stores the password in Companion's configuration, so a
							producer-only account limits what could be done with it if that configuration were ever exposed.
							<br><br>
							If you reuse the "producer" or "admin" account that Tally Arbiter seeds on a brand new configuration,
							log in to the web UI as that account once and set a real password first, or this module will report
							that the password must be changed instead of connecting.
							<br><br>
							Servers older than 3.3 do not need a login, so you can leave both fields blank for them. Filling them
							in is also safe: the module recognises the older 2.x and 3.0&ndash;3.2 login replies and falls back to
							connecting without a login if the server does not answer one.
						</div>
					</div>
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
					<div class="alert alert-info">
						Enabling this option will put more detail in the log, which can be useful for troubleshooting purposes.
					</div>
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
