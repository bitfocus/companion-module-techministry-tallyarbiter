## TechMinistry-TallyArbiter

This module will allow you to view tally data available on your Tally Arbiter server (as feedbacks on buttons) and send a flash command to any connected listener client/device.

To learn more about the Tally Arbiter project, visit the main repository at <http://www.github.com/josephdadams/tallyarbiter>.

### Configuration

- The remote device must be running the Tally Arbiter server.
- The software can be downloaded from <http://www.github.com/josephdadams/tallyarbiter>.
- Configure the instance with the IP address of the remote machine.
- The module makes HTTP requests over port 4455 by default.
- **Tally Arbiter 3.3 and later require a login.** See "Creating the Tally Arbiter user" below.

### Creating the Tally Arbiter user (Tally Arbiter 3.3 and later)

Tally Arbiter 3.3 closed an authorization gap. The server no longer hands tally data to a
Companion connection until that connection has logged in as a user holding the `producer` role,
so a module configured without credentials reports:

> Access token required. Please login to use this feature.

Create an account dedicated to this connection rather than reusing one you log in with yourself:

1. Open the Tally Arbiter web UI and log in as a user with the `admin` or `settings:users` role.
2. Go to **Settings → Users** and click **Add User**.
3. Enter a username. Something like `companion` makes it obvious later what the account is for.
4. Under **Role**, select `producer`. It is a multi-select list, but `producer` is the only role
   this module needs — leave the rest unselected.
5. Enter a password of at least 8 characters. Do not reuse the password Tally Arbiter ships with:
   an account created on that default is flagged as needing a password change and cannot be used
   for anything until the change is made.
6. Click **Add User**, then enter that username and password in this module's configuration.

Use `producer` rather than `admin`. This module stores the password in Companion's own
configuration, so an account that can only read tally data and flash listeners limits what an
exposed Companion config could be used for.

If you reuse the `producer` or `admin` account that Tally Arbiter seeds on a brand new
configuration, log in to the web UI as that account once and set a real password first. Until you
do, the module reports that the password must be changed instead of connecting.

Servers older than 3.3 do not need a login at all, so you can leave both fields blank for them.
Filling them in is also safe: the module recognises the older 2.x and 3.0-3.2 login replies, and
falls back to connecting without a login if the server does not answer one. That means a single
module configuration can be pointed at servers of any version.

### To use the module

Add an action to a button and choose the action you wish to use.

**Available Actions:**

- Flash All Listener Clients of a Device
- Flash A Specific Listener Client
- Reassign A Specific Listener Client

**Available Variables:**

- Total Sources
- Total Devices
- Total Listener Clients
- Total TSL Clients
- Total Cloud Destinations
- Name of each Source
- Name of each Device

**Available Feedbacks:**

- A tally source is online/offline
- The selected device is in preview or program
- The selected Device is in the selected Bus
- The selected Bus has an active device
- A Listener Client has disconnected
- A TSL Client has disconnected
- A Cloud Destination has disconnected

**Available Presets:**

- Feedback for each Device with Preview and Program status
- Flash a Device
- Flash a Listener Client
- Reassign a Listener Client
- Status of each Source
- Status of each Bus, showing which device(s) are currently active on it
- Status of each Listener Client, TSL Client, and Cloud Destination
