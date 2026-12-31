# HUB75 RGB output driver

The separate `hub75-driver` package reads RGB888 frames from standard input. No editor, layout file or application package is needed. This driver is free software under GNU GPL version 2. The original output helper and timing changes in this archive are offered under GPL-2.0-only. Existing upstream files keep their individual notices and licence options. See `driver/NOTICE.md` for credits and modifications, `driver/rpi-rgb-led-matrix/COPYING` for GPLv2 and `driver/BSD-3-Clause.txt` for BSD terms. The driver is provided without warranty.

The package includes this complete build archive at `/usr/share/doc/hub75-driver/matrix-source.tar.gz`. On Raspberry Pi OS Trixie ARM64, install build-essential, pkg-config, libsdl2-dev and python3. Unpack the archive into an empty directory and run one of the following commands from there. Use a fresh extraction for each build.

```sh
make -j2 MODE=hardware hub75-output
```

For the optional six-panel timing variant, read `timing/README.md` first.

```sh
make -j2 MODE=shade60 hub75-output
```

Run `strip --strip-unneeded hub75-output` for a stripped executable. The ready-made programs are in `/usr/lib/hub75-wizard/hardware/` and `/usr/lib/hub75-wizard/shade60/`.

## Test without a panel

The arguments give panel width, panel height, parallel port count, maximum panels on a port and brightness percentage. For one 64 × 32 panel, send one frame of black pixels in mock mode.

```sh
head -c 6144 /dev/zero | ./hub75-output 64 32 1 1 30 --mock
```

Standard output returns `R` when ready and `K` after each complete frame. A frame contains width × maximum chain length × height × ports RGB triplets, in row order. With `--frame-brightness`, prefix each frame with one unsigned byte from 1 to 50. End the stream to close the driver. Live output requires sudo from a normal Pi account. Stop other matrix programs first.
