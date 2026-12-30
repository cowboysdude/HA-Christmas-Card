# 🎄 Holiday Countdown Card 🥂

### A Christmas and New Year's countdown for Home Assistant, now with a live clock and a big 10‑9‑8 finish.

<p align="center">
  <img src="images/countdown.gif" width="560" alt="The clock counts the last seconds of the year, the last 10 fill the screen, then fireworks and Happy New Year">
</p>

It counts down to Christmas with a twinkling tree, celebrates on the day, then switches to champagne and confetti for New Year's. Then it starts over for next year. Once it's set up, you never have to touch it again.

---

## 🆕 What's new

### Version 2.1.0 (December 30, 2026)

- **Works with the Home Assistant Marketplace.** Add it from a link, and updates show up on their own. See [Install](#-install).
- **The pictures are built in.** The card is now a single file, so there's nothing else to copy.
- **New `finish` setting on the card**, so you can turn the big finish off without touching the resource URL.

### Version 2.0.0 (December 30, 2026)

- **Live New Year's clock.** All day on December 31 the card counts down in hours, minutes and **live seconds** (`09:34:50`) instead of just saying "1 day".
- **Big finish.** The last 10 seconds fill the whole screen: **10… 9… 8…**
- **Fireworks at midnight** with "Happy New Year!" and the new year, for about 30 seconds.
- **Try it any time.** Add `?countdown-demo` to your page address to watch the last seconds of the year right now.
- **Update with `git pull`.** Install it once with `git clone`, then update with one command.
- Fixed the install steps on this page. They pointed to folders that weren't here.

**Already using the older card?** It keeps working just as it is. To get the live clock and the big finish, follow [Upgrading from version 1](#upgrading-from-version-1).

---

## 📅 What it shows

<p align="center"><img src="images/all-states.png" width="760" alt="All five looks of the card"></p>

| Date | Artwork | Text |
|---|---|---|
| Jan 2 – Dec 24 | 🎄 Christmas tree | **X days until Christmas** |
| Dec 25 | 🎄 Christmas tree | **MERRY CHRISTMAS!** |
| Dec 26 – Dec 30 | 🥂 Champagne & confetti | **X days until New Year's** |
| **Dec 31** | 🥂 Champagne & confetti | **Live clock with seconds** |
| **Last 10 seconds** | Whole screen | **10, 9, 8 … 1** |
| **Midnight** | Whole screen | **Fireworks and Happy New Year!** |
| Jan 1 | 🥂 Champagne & confetti | **HAPPY NEW YEAR!** |

You can still tap and click through the big finish. It never locks your screen.

---

## 📦 Install

### From the Marketplace (Home Assistant 2026.11 or newer)

1. Go to **Settings → Marketplace** and select **Add from link** (top right).
2. Enter `cowboysdude/HA-Christmas-Card` and select **Add**. If it asks for a type, choose **Dashboard**.
3. Open **Holiday Countdown Card** and install it.
4. Do [step 3](#3-add-the-card) below to put it on your dashboard.

The Marketplace asks you to connect a GitHub account the first time you add something from a link. If you keep your resources in YAML, it shows you the line to add.

> [!NOTE]
> Already installed it with `git clone`? Stay with that, or remove the old resource first. You only need one of the two.

### With git

#### 1. Get the files

You need a terminal on your Home Assistant, such as the **Terminal & SSH** app. Then run:

```bash
mkdir -p /config/www && cd /config/www && git clone https://github.com/cowboysdude/HA-Christmas-Card.git
```

> [!NOTE]
> If you didn't have a `www` folder before, restart Home Assistant once so it starts using it.

**No terminal?** Click the green **Code** button at the top of this page, choose **Download ZIP**, and copy the files into `/config/www/HA-Christmas-Card/`.

#### 2. Tell Home Assistant about it

Go to **Settings → Dashboards → ⋮ (top right) → Resources → Add resource**:

- **URL:** `/local/HA-Christmas-Card/holiday-countdown-card.js?v=2.1.0`
- **Type:** JavaScript module

*(Don't see Resources? Turn on **Advanced mode** in your user profile.)*

If your resources are in YAML, add this instead:

```yaml
lovelace:
  resources:
    - url: /local/HA-Christmas-Card/holiday-countdown-card.js?v=2.1.0
      type: module
```

#### 3. Add the card

Edit your dashboard, click **Add card**, choose **Manual**, and paste:

```yaml
type: custom:holiday-countdown-card
```

Save, then refresh your browser with **Ctrl+Shift+R** (Mac: **Cmd+Shift+R**).

#### 4. See it in action

Open the page your card is on and add `?countdown-demo` to the end of the address, for example:

```
http://homeassistant.local:8123/lovelace/home?countdown-demo
```

It jumps to the last 24 seconds of the year, plays the whole finish, then goes back to normal.

---

## 🔄 Update

**Installed from the Marketplace?** Update it there. **Installed with git?** Run:

```bash
cd /config/www/HA-Christmas-Card && git pull
```

Then change the number at the end of the resource URL (`?v=2.1.0`) to the newest version listed under [What's new](#-whats-new), so your browsers load the new file. Refresh each screen with **Ctrl+Shift+R**.

> [!IMPORTANT]
> Refresh every wall tablet and phone **before** New Year's Eve. A screen that's still running the old page won't show the big finish.

### Upgrading from version 1

Version 1 was a plain Markdown card, so a `git pull` alone can't change the card already on your dashboard.

1. Do the [Install](#-install) steps above.
2. Delete the old Markdown card from your dashboard.

Would you rather not use JavaScript? The original card is still here in [`holiday-countdown-card.yaml`](holiday-countdown-card.yaml). It counts days only, and needs `christmas-tree.svg` and `new-year.svg` copied straight into `/config/www/`.

---

## 🎨 Settings

None of these are needed.

**On the card:**

| Setting | Default | What it does |
|---|---|---|
| `image_width` | `100` tree, `140` champagne | Picture width in pixels |
| `preview` | none | Pretend it's another date, to see how the card looks. Take it out when you're done |

```yaml
type: custom:holiday-countdown-card
image_width: 120
preview: "2026-12-31 23:59:40"
```

**The big finish:** add `finish` to the card.

| Setting | What it does |
|---|---|
| nothing | The big finish shows on whatever page is open |
| `finish: card` | Only on a page that has the card on it |
| `finish: "off"` | No big finish, just the card |

Each screen picks up the setting the first time it shows the card. You can also put `&finish=card` or `&finish=off` on the end of the resource URL.

**Clock color:** set `countdown-color` in your theme.

---

## ❓ Troubleshooting

| Problem | Fix |
|---|---|
| **Custom element doesn't exist** | Refresh with **Ctrl+Shift+R**. Then check that the resource type is **JavaScript module** and that the URL matches your folder name, including capitals |
| **No big finish** | A page has to be open and showing on the screen at midnight. Refresh it ahead of time |
| **The time is off** | The card uses the clock of the device it's showing on. Check that device's time and time zone |

---

## 📁 What's in here

| File | What it is |
|---|---|
| `holiday-countdown-card.js` | The card, with the artwork built in |
| `holiday-countdown-card.yaml` | The original no-JavaScript card |
| `christmas-tree.svg`, `new-year.svg` | Artwork for the original card |
| `hacs.json` | Marketplace information |
| `images/` | Pictures for this page |

## 🤝 Ideas welcome

More holidays, new artwork or fixes: [open an issue](https://github.com/cowboysdude/HA-Christmas-Card/issues) or a pull request.

## 📄 License

Released under the [MIT License](LICENSE). You're free to use, change and share it.
