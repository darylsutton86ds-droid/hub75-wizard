# HUB75 Wizard & Renderer

**[Visit the HUB75 Wizard website](https://darylsutton86ds-droid.github.io/hub75-wizard/)** for both downloads, an interactive LED wall preview and setup guides.

Choose the controller connected to your LED panels.

| Controller | Get started |
| --- | --- |
| **ESP32 over USB** | [Windows x64 app and illustrated setup guide](ESP32.md) · [Download the preview](https://github.com/darylsutton86ds-droid/hub75-wizard/releases/download/esp32-v0.2.0-preview.1/ESP32-HUB75-Wizard-0.2-Windows-x64.zip) |
| **Raspberry Pi 5** | [Install the wizard and renderer](#install-on-a-raspberry-pi) · [Download for Pi 5](https://github.com/darylsutton86ds-droid/hub75-wizard/releases/download/v0.9.0-rc.3-1/hub75-pi5-arm64.zip) |

## Raspberry Pi 5

**Turn multiple HUB75 RGB LED panels into one display with a Raspberry Pi 5.** Use the wizard to put every panel in the right place, fix upside-down or mirrored sections and match colours across different batches. You can do it all from your computer over SSH.

The **renderer** reads your saved layout and splits each PNG image or RGB frame across the panels. Your app can draw one picture for the whole wall without knowing how the panels are wired.

### Match the screen to your wall

Each physical panel lights up with its own number. Move the numbered tiles in the wizard to match what you see. Leave the panels and cables where they are.

<table>
  <tr>
    <th width="50%">Numbered wall output</th>
    <th width="50%">Matching layout in PowerShell over SSH</th>
  </tr>
  <tr>
    <td><a href="screenshots/wall-numbers.png"><img src="screenshots/wall-numbers.png" width="100%" alt="The wall shows 5 and 6 on top, 1 and 2 in the middle, 3 and 4 below. Panel 5 has a yellow border."></a></td>
    <td><a href="screenshots/powershell-matched.png"><img src="screenshots/powershell-matched.png" width="100%" alt="The SSH editor matches the wall row for row, with tile 05 highlighted at the top left."></a></td>
  </tr>
</table>

Here, **5** on the wall is **05** in the wizard. Both are highlighted in yellow at the top left. Read across each row to check the match. This wall has **5 and 6** on top, **1 and 2** in the middle and **3 and 4** at the bottom. Your numbers may be in a different order.

The left image is a digital capture of the Pi’s numbered output using this wall’s saved layout. The SSH screenshots use preview mode. Select any screenshot to enlarge it.

## Install on a Raspberry Pi

**[Download HUB75 Wizard & Renderer for Pi 5](https://github.com/darylsutton86ds-droid/hub75-wizard/releases/download/v0.9.0-rc.3-1/hub75-pi5-arm64.zip)** · [SHA-256](https://github.com/darylsutton86ds-droid/hub75-wizard/releases/download/v0.9.0-rc.3-1/hub75-pi5-arm64.zip.sha256.txt) · [Application terms](APPLICATION.md)

This release candidate includes the editor, renderer and a separate [LED driver](DRIVER.md). Choose one of the three installation methods below. The green **Code** button downloads the documentation.

You can do the whole setup from your computer over SSH. No monitor or WALL FORGE installation is required. This package is for a **Raspberry Pi 5 Model B with 64-bit Raspberry Pi OS Trixie**. Use a Pi account with `sudo`, internet access for missing libraries and a compatible HUB75 adapter with the **regular** pin layout. Close any other program driving the LEDs.

For a new SD card, use [Raspberry Pi Imager](https://www.raspberrypi.com/documentation/computers/getting-started.html) to set the Pi username, hostname, network and SSH access before you write the card. The examples use `sam` and `matrix.local`. Substitute your own username and hostname or IP address.

### Install directly over SSH

Open PowerShell on your computer and connect to your Pi.

```powershell
ssh -t sam@matrix.local
```

Once you’re signed in, paste this entire block into the same window. It downloads the ZIP, checks the file and both packages, installs them and opens the wizard. You’ll need `curl` and `python3` on the Pi.

```sh
(d=$(mktemp -d) && cd "$d" &&
 curl -q -fsSL --proto '=https' --proto-redir '=https' 'https://github.com/darylsutton86ds-droid/hub75-wizard/releases/download/v0.9.0-rc.3-1/hub75-pi5-arm64.zip' -o wall.zip &&
 echo "7074dd8133f2c4710cddf8b296f7e3eaf492ecb8b37e3eb90621bf6c9ed69a67  wall.zip" | sha256sum -c - &&
 python3 -m zipfile -e wall.zip . && sha256sum -c SHA256SUMS &&
 sudo apt-get update && sudo apt-get install --no-remove ./hub75-wizard-pi5-arm64.deb ./hub75-driver-pi5-arm64.deb) && hub75-wizard
```

When the wizard opens, skip to **First run**.

### Copy the package to the Pi

If you prefer to transfer the files yourself, [download the ZIP](https://github.com/darylsutton86ds-droid/hub75-wizard/releases/download/v0.9.0-rc.3-1/hub75-pi5-arm64.zip) and extract it on your PC. Keep both `.deb` files together. Pick **one** of the following routes.

**From your PC over SSH**

<table>
  <tr>
    <td width="44%">Open PowerShell in the extracted folder. The screenshot shows the wizard file. Copy <strong>both packages</strong> before signing in. Run the four lines below one at a time and check that the first line says <code>True</code>. Replace <code>sam@matrix.local</code> with your Pi login. Keep the colon at the end of each <code>scp</code> line.</td>
    <td width="56%"><a href="screenshots/powershell-connect.png"><img src="screenshots/powershell-connect.png" width="100%" alt="Example PowerShell commands to check the package file, copy it with scp and log in over SSH"></a></td>
  </tr>
</table>

```powershell
Test-Path .\hub75-wizard-pi5-arm64.deb
scp .\hub75-wizard-pi5-arm64.deb sam@matrix.local:
scp .\hub75-driver-pi5-arm64.deb sam@matrix.local:
ssh -t sam@matrix.local
```

Once you’re signed in, run this line in the same window. You’re now typing commands on the Pi.

```sh
cd ~ && sudo apt update && sudo apt-get install --no-remove ./hub75-wizard-pi5-arm64.deb ./hub75-driver-pi5-arm64.deb && hub75-wizard
```

**From an SD card reader** — With the Pi powered off, copy both `.deb` files to the top level of the card’s `bootfs` partition. Eject the card, put it in the Pi and power up. Once the Pi is online, connect with `ssh -t sam@matrix.local`. Copying the files to the card alone does not start the installer. Run this line on the Pi.

```sh
sudo apt update && sudo apt-get install --no-remove /boot/firmware/hub75-wizard-pi5-arm64.deb /boot/firmware/hub75-driver-pi5-arm64.deb && hub75-wizard
```

APT installs the wizard, renderer and driver together and fetches missing libraries. Enter your Pi password if asked. The editor runs as your normal user. Only installation and the live output helper need elevated access.

## First run

<table>
  <tr>
    <th width="50%">Pi desktop (HDMI)</th>
    <th width="50%">PowerShell over SSH</th>
  </tr>
  <tr>
    <td><a href="screenshots/setup.png"><img src="screenshots/setup.png" width="100%" alt="Panel setup on the Pi with six 128 × 64 panels, two on each cable"></a></td>
    <td><a href="screenshots/powershell-setup.png"><img src="screenshots/powershell-setup.png" width="100%" alt="PowerShell setup with the same panel size and two panels on each port"></a></td>
  </tr>
</table>

With no saved profile, the wizard opens **Panel setup**. If you already have a profile, it opens the numbered layout ready for orientation.

1. Enter **Width (px)** and **Height (px)** for **one panel**. Press **Tab** to move to the next field.
2. Enter the number of panels connected to **Port 1**, **Port 2** and **Port 3**. Use **0** for each unused port. The wizard cannot detect your wiring.
3. From **Port 3**, press **Enter** to light up the numbered panels and open the layout. **Esc** cancels setup before the LEDs turn on.

For six 128 × 64 panels with two panels on each port, type **128 → Tab → 64 → Tab → 2 → Tab → 2 → Tab → 2 → Enter**.

| Example wiring | Width (px) | Height (px) | Port 1 | Port 2 | Port 3 |
|---|---:|---:|---:|---:|---:|
| One panel | 64 | 32 | 1 | 0 | 0 |
| Six panels on one cable | 128 | 64 | 6 | 0 | 0 |
| Six panels on three cables | 128 | 64 | 2 | 2 | 2 |

## Arrange the panels

Press **1** to show the numbers. The wizard numbers panels in cable order, starting with **01** on port 1. A panel keeps its number wherever you put its tile. Even **01** can be in the middle of the wall.

With two panels on each of three ports, the starting grid has **01 and 02** on top, **03 and 04** in the middle and **05 and 06** at the bottom.

<table>
  <tr>
    <th width="50%">Starting layout · Pi desktop (HDMI)</th>
    <th width="50%">Starting layout · PowerShell over SSH</th>
  </tr>
  <tr>
    <td><a href="screenshots/editor.png"><img src="screenshots/editor.png" width="100%" alt="Six numbered tiles on the Pi desktop with panel 01 selected"></a></td>
    <td><a href="screenshots/powershell-editor.png"><img src="screenshots/powershell-editor.png" width="100%" alt="The same six panels in PowerShell with 01 highlighted in yellow"></a></td>
  </tr>
</table>

### Match the top left corner

Look at the number on the top left panel of your wall. On the numbered wall at the top of this guide it’s **5**, so tile **05** needs to move from the bottom left to the top left.

<table>
  <tr>
    <th width="50%">Before · 05 selected at bottom left</th>
    <th width="50%">After one swap · 05 at top left</th>
  </tr>
  <tr>
    <td><a href="screenshots/powershell-before.png"><img src="screenshots/powershell-before.png" width="100%" alt="Before the move in PowerShell, tile 05 is highlighted at bottom left and 01 is at top left"></a></td>
    <td><a href="screenshots/powershell-after.png"><img src="screenshots/powershell-after.png" width="100%" alt="After the move, tile 05 is at top left and 01 has swapped to bottom left"></a></td>
  </tr>
</table>

**With a mouse**, drag **05** onto **01** to swap them.

**With a keyboard**, use the arrows to highlight **05**. Press **Enter** to pick it up, press **↑** twice, then press **Enter** again to drop it. Press **Esc** to cancel a move.

### Finish the layout

1. **Match each remaining number.** For the wall at the top of this guide, swap **06 with 02**, then **01 with 03**, then **02 with 04**. For your own wall, follow the numbers you see on the LEDs.
2. **Check the arrows.** Each arrow should point up and each number should read correctly. Highlight a tile and press **R** to rotate it, **H** or **V** to mirror it, or **0** to reset its orientation.
3. **Save the layout.** Press **S** over SSH or **Ctrl+S** on the desktop. The renderer uses the saved file at `~/.config/hub75-wizard/hub75.cfg`.

Press **A** to add a panel to the last active cable. **I** opens full panel details, including pixel pitch and optional starting columns. You can also open these details directly with `hub75-wizard --setup`. Use **T** to reconnect live output and **?** for help.

## Check alignment and motion

Press **2** to check alignment across the panel edges. Press **4** for a horizontal sweep or **5** for a vertical drop. Check that the arrows cross the seams in the same direction. Press **6** for Neon Run. Look for a continuous horizon, smooth motion over panel joins and consistent colour across the sky.

**Watch the wall during motion tests.** PowerShell keeps the numbered grid on screen and shows the test name above it. The animation plays on the LEDs.

<table>
  <tr>
    <th width="50%">Pi desktop (HDMI)</th>
    <th width="50%">PowerShell over SSH</th>
  </tr>
  <tr>
    <td><a href="screenshots/neon.png"><img src="screenshots/neon.png" width="100%" alt="Neon Run on the Pi desktop across the six-panel layout"></a></td>
    <td><a href="screenshots/powershell-neon.png"><img src="screenshots/powershell-neon.png" width="100%" alt="PowerShell shows the Neon Run status above the numbered grid while the wall plays the animation"></a></td>
  </tr>
</table>

Press **1** to return to the numbers. If you’re finished, press **Q** to quit.

The renderer reads the saved profile, converts your picture to cable order and applies the corrections. It supports PNG images, raw RGB frames and a local socket for applications.

## Next time you switch on

Run **`hub75-wizard`** to reopen your saved layout with live output. The command `hub75 wizard` does the same thing in a fresh installation. There is no automatic launch on boot.

| Task | Command |
|---|---|
| Open the SSH editor without lighting the wall | `hub75-wizard --mock` |
| Use an attached HDMI screen from the Pi desktop | `hub75-wizard --hdmi` |
| Test the installation without using the LEDs | `/usr/bin/hub75 check` |
| Remove the package and keep your saved layout | `sudo apt remove hub75-wizard hub75-driver` |

**Special six-panel timing** — Only for a Pi 5 with RP1 PIO, regular wiring, three parallel chains of two 128 × 64 panels, direct 1/32 scan and 11-bit PWM. Run `/usr/bin/hub75 --shade60 wizard`. Use the same `--shade60` before `render` for playback. If all six panels share one cable, use the general driver.

## Troubleshooting

| What you see | What to try |
|---|---|
| No numbers on the LED wall | Press **I**, check size and cable counts, then press **Enter**. Close other programs using the wall and press **T** to reconnect. |
| The SSH window ignores the mouse | Use the arrows and **Enter**, or try a terminal that supports mouse reporting. |
| `Use ssh -t` | Reconnect with `ssh -t sam@matrix.local`, using your Pi details. |
| `hub75` opens an older version | Use `hub75-wizard` or the full path `/usr/bin/hub75 wizard` for the package. |
| File missing on the SD card | Check that both extracted `.deb` files are at the top of `bootfs` and their names match the command. |

## Hardware tested

We downloaded **RC3-1** from GitHub and installed it over RC3 on a Raspberry Pi 5 Model B. Six 128 × 64 panels on three cables formed one 256 × 192 display. We used the specialised 60 Hz setting with 11-bit PWM and a copy of the saved calibration.

The renderer delivered 1,320 frames. The socket server then acknowledged another 240 frames at 60 fps. On the wall, grey was steady, both moving bars stayed straight across panel joins, the gradient was clean and Neon Run looked smooth.

We also verified that a fresh profile opens **Panel setup** in SSH preview mode. The tests covered saving and reopening layouts. The socket server reports zero when a refresh measurement is unavailable. Physical HDMI, a clean OS installation and other Pi models remain untested.

## Free use and commercial enquiries

You can use the wizard and renderer free of charge for non-commercial projects. Share the link to this page. For commercial use, [contact the maintainer](https://github.com/darylsutton86ds-droid/hub75-wizard/issues/new?title=Commercial%20enquiry) and agree terms in writing first. Read the [application terms](APPLICATION.md).

The separate [RGB output driver](DRIVER.md) and its timing changes are distributed under [GPLv2](https://opensource.org/license/gpl-2.0). Its source and build instructions are included in the driver package at `/usr/share/doc/hub75-driver/`.

## Adjust wall brightness

Set the wall to the level you normally use before matching individual panels. The whole-wall control changes every panel together and leaves your saved colour matches intact.

- **During setup**, press **Tab** from **Port 3** to reach **Wall (%)**. Enter a value from **1** to **50** and press **Enter**. Skip this field to use the default of **30%**.
- **While the wall is on**, press **comma** (`,`) to dim it or **full stop** (`.`) to brighten it. Each press changes the level by 5 percentage points, within the 1–50% range. This works during layout, motion tests and colour matching. The change lasts for the current session.
- **When you start the wizard again**, use `hub75-wizard --brightness 50` to start at 50%. Both `hub75-wizard` and `hub75 wizard` normally start at 30%. The bare `hub75` editor and standalone renderer default to 50%. Both wall tests described above used 50%.

To see the renderer’s test chart at the wizard’s default level, quit the wizard and run this command. The chart stays on for ten seconds.

```sh
/usr/bin/hub75 render --pattern --live --brightness 30 --duration 10
```

## Match panel colours

If one batch of panels looks different, press **C** in the layout. In this example the middle two panels, **01** and **02**, need adjusting. Leave the other four alone so you can compare them by eye.

<table>
  <tr>
    <th width="50%">Pi desktop (HDMI)</th>
    <th width="50%">PowerShell over SSH</th>
  </tr>
  <tr>
    <td><a href="screenshots/colour.png"><img src="screenshots/colour.png" width="100%" alt="Red calibration on the Pi with panels 01 and 02 selected"></a></td>
    <td><a href="screenshots/powershell-colour.png"><img src="screenshots/powershell-colour.png" width="100%" alt="Red calibration in PowerShell with check marks next to 01 and 02"></a></td>
  </tr>
</table>

1. **Select the panels to adjust.** Press a panel number from **1** to **9** to toggle it, or use **Tab** and **Space**. The selection outlines disappear from the wall during testing.
2. **Match one colour at a time.** Use `-` and `+` for that colour’s brightness. Use **↑** and **↓** to choose a red, green or blue channel, then **←** and **→** to adjust it. Use `[` and `]` for **Master** only if you want to dim or brighten every colour on the selected panels together.
3. **Press Enter for the next colour** or **P** for the previous one. Each of the 17 test colours keeps its own settings. Adjusting blue leaves your red match intact.

On an Xbox controller, move with the left stick, select with **RT** and cycle colours with **A**. Use the D-pad left and right for brightness, **X** to choose a channel and the D-pad up and down to adjust it.

**Press S to save your matches** to the same `.cfg` file. Press **Esc** to return to the layout and **Q** to quit.
