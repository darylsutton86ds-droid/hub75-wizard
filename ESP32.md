# ESP32 HUB75 Wizard for Windows

**Make a chain of LED panels behave like one screen.** Connect your ESP32 over USB, match the numbered tiles to your wall and run a moving picture across the joins. You can try the layout editor without any hardware.

**[Download the Windows x64 preview](https://github.com/darylsutton86ds-droid/hub75-wizard/releases/download/esp32-v0.2.0-preview.1/ESP32-HUB75-Wizard-0.2-Windows-x64.zip)** · [Checksums](https://github.com/darylsutton86ds-droid/hub75-wizard/releases/download/esp32-v0.2.0-preview.1/SHA256SUMS.txt) · [Application terms](APPLICATION.md) · [Raspberry Pi version](README.md#install-on-a-raspberry-pi)

## Try it on your PC

1. Download **ESP32-HUB75-Wizard-0.2-Windows-x64.zip** and select **Extract All**. The other ZIPs are for developers.
2. Double-click **ESP32 HUB75 Wizard.exe**. This preview is unsigned. Windows needs the [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/) and your board’s USB serial driver for a live connection. No Python or Arduino IDE installation is needed.
3. Choose **Plan up to 64 panels in the demo**. In **Setup**, try **6** panels and **2** across. With all six upright, the canvas is **256 × 192 pixels**.
4. Drag a tile onto another to swap them. Select **Test patterns → Neon Run** to see the scene. Use **Files → Save .cfg to PC** to keep a copy before you leave the demo.

[![Offline demo showing six panels arranged in two columns, with panel 1 in the top right](screenshots/esp32-layout.png)](screenshots/esp32-layout.png)

## Check your hardware

| Part | This preview supports |
| --- | --- |
| Controller | Classic ESP32 with 4 MB flash. The wiring guide uses a 30-pin development board. ESP32-S3, C3 and other variants are outside this preview. |
| LED panels | A single daisy chain of 128 × 64 HUB75E panels with 1/32 scan and E on ribbon pin 8. Check the printed pinout. |
| Firmware 4 | One or two panels. Use **Open wizard** to keep using the existing firmware. |
| Firmware 5 | Up to six panels, depending on available display memory. With three or more, the driver uses one buffer and may reduce colour depth. |
| Offline demo | One to 64 panels. The demo does not measure your controller’s capacity. |

**Test status** — Physical tests covered one and two panels on firmware 4. The Windows preview passed offline tests for six-panel editing, 64-panel planning and file round trips. Firmware 5 on a physical wall, the full install and recovery process on a spare board, and a clean Windows PC still need testing. Use a spare board for a first install.

## Connect over USB

**Already running the wizard?** Connect your board with a USB data cable, choose the correct port and select **Open wizard**. Save your current settings to a PC file before changing firmware or reducing the panel count.

**First installation replaces the board’s program.** Open **Wiring guide** in the app first. If you need the previous program and have no way to restore it, use the demo or a spare board.

1. Power off the panel and ESP32. Disconnect the panel ribbon. Connect only the intended ESP32 to the PC over USB.
2. Select **Refresh**, check the port and select **Install firmware**. Read both confirmations. Keep the same board connected throughout backup, writing and verification.
3. The installer checks a full flash backup before writing. Keep the backup under `%LOCALAPPDATA%\HUB75 Wizard\Backups` private. It may contain credentials or other data from the old program. A `.cfg` file only holds wizard settings.
4. Once installation succeeds, power everything off before reconnecting. Follow the app’s wiring guide. Use a suitable HUB75 interface, the panels’ rated 5 V supply and a shared ground. Connect the controller to **JIN**, then each **JOUT** to the next **JIN**. Leave other controllers disconnected from this chain.
5. Restore power, reconnect USB and choose **Refresh → Open wizard**.

If the port is busy, close any serial monitor. In the earlier browser wizard, use **Setup → Disconnect USB and close server**. If installation fails, keep the ribbon disconnected, retain the backup and check the error before trying again.

## Match the numbers on the wall

In **Setup**, enter the total on the chain, the number across each row and the pixel pitch. The ESP32 may briefly restart the display when the count changes.

Look at the wall **from the front**. Panel **1** is the first panel on the cable. If it lights up at the top right, put tile **1** at the top right, as in the screenshot. Repeat for every number. Leave the wiring in place.

| Action | Keyboard |
| --- | --- |
| Select a tile | Arrow keys |
| Move a tile | Enter, arrows, then Enter to drop |
| Cancel a move | Esc |
| Rotate or mirror | R to rotate, H or V to mirror |
| Switch test patterns | 1–4 in **Test patterns** |

## Check the joins, then match the colours

Run **Alignment**, **Horizontal sweep** and **Vertical sweep**. Watch the LEDs where each pair of panels meets. You can move, rotate or mirror a tile while the pattern runs. Try **Neon Run** for a full picture in motion.

[![Neon Run in the offline demo, with a road and sunset filling the six-panel canvas](screenshots/esp32-neon.png)](screenshots/esp32-neon.png)

Set **Wall brightness** for the room. In **Colour match**, select the panels that look different and adjust one test colour at a time. The 17 colours keep independent adjustments.

Select **Save to ESP32** to keep your settings after power-off. Use **Files → Save .cfg to PC** for a second copy. **Devices** releases the USB port.

## Licence and developer downloads

The original application is free for non-commercial use. Commercial use requires a written agreement. Please share the official download link. [Read the application terms](APPLICATION.md).

Third-party components keep their own licences. The app ZIP contains notices. Developers can download the [esptool 5.3.0 source and build materials](https://github.com/darylsutton86ds-droid/hub75-wizard/releases/download/esp32-v0.2.0-preview.1/esptool-5.3.0-source.zip) and the [firmware 5 library sources and relink kit](https://github.com/darylsutton86ds-droid/hub75-wizard/releases/download/esp32-v0.2.0-preview.1/hub75-esp32-v5-relink.zip) separately.
