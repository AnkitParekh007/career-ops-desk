First public preview of **career-ops desk**: a desktop app that installs and runs [career-ops](https://github.com/career-ops-hq/career-ops) for you, so you never have to type a command.

> **Unofficial.** This is an independent community project, not made or endorsed by the career-ops maintainers. The name is pending their permission ([Discussion #8919](https://github.com/career-ops-hq/career-ops/discussions/8919)).

## Downloads

| System | File |
|---|---|
| Mac with Apple silicon (M1 or newer) | `career-ops-desk-macos-apple-silicon.dmg` |
| Mac with Intel | `career-ops-desk-macos-intel.dmg` |
| Windows 10/11 (64-bit) | `career-ops-desk-windows-x64-setup.exe` |

`SHA256SUMS.txt` lists the checksum of each file.

## The installers are not signed yet

- **macOS:** the first time, right-click the app and choose **Open**. If macOS says it "can't be opened", go to **System Settings → Privacy & Security** and click **Open Anyway**.
- **Windows:** if SmartScreen shows "Windows protected your PC", click **More info → Run anyway**. It installs for your user only, with no admin password needed.

Step-by-step guides: https://ankitparekh007.github.io/career-ops-desk/docs/

## Preview status

- macOS: tested hands-on.
- Windows: the installer is built and smoke-tested in CI (installs, launches, stays up, and leaves no processes behind when closed). A full hands-on run is still to do. Please [open an issue](https://github.com/AnkitParekh007/career-ops-desk/issues) if anything goes wrong.
