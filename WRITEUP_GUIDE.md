# My Blog Writeup Guide

File nay la tai lieu noi bo cho repo `my-blog`. Dat o root project nen Hugo khong publish no thanh trang blog. Khi muon them writeup moi, doc tu dau den phan "Mau writeup day du" la du de lam dung format.

## Tong quan repo

| Thu muc\/file | Dung de lam gi |
| --- | --- |
| `content/posts/` | Noi dat bai blog/writeup dang Markdown. Day la thu muc chinh can dung khi them WU. |
| `content/posts/_index.md` | Trang danh sach bai viet `/posts/`. Hiem khi can sua. |
| `content/*.md` | Cac trang rieng nhu About, Data, Gallery, Gear, Wishlist. Nhieu trang da bi an khoi menu nhung file van con. |
| `data/*.yaml` | Du lieu cho cac trang dac biet: gallery, gear, links, wishlist, carousel, popup... |
| `static/` | Asset public tinh. Vi du `static/img/x.png` se truy cap bang `/img/x.png`. |
| `hugo.toml` | Cau hinh site: menu, sidebar, background, encrypt, reward, floating buttons, link card, comment... |
| `layouts/` | Template override cua theme. Sua o day se anh huong cach render. |
| `layouts/shortcodes/` | Source cua cac shortcode nhu `encrypt`, `button`, `collapse`, `tabs`, `timeline`, `linkcard`. |
| `assets/css/`, `assets/js/` | CSS/JS source duoc Hugo build vao `public`. |
| `themes/demius/` | Theme goc. Uu tien sua override o root project truoc, dung sua theme goc neu khong can. |
| `public/` | Output build. Khong sua tay vi `npm.cmd run build` se ghi de. |
| `codex-backups/` | Backup cac file da sua trong nhung lan chinh truoc. |

## Trang thai hien tai cua site

- Menu top-level hien chi co `Home` va `Stat`. `Archive`, `Categories`, `Tags`, `Data` la submenu cua `Stat`, nam trong `hugo.toml` phan `[menu]`.
- Anh banner/cover cua post dang bi tat bang `hugo.toml -> [params.images] -> hidePostImageBanners = true`.
- Avatar, logo, favicon, hero dau trang Home van duoc giu trong `hugo.toml -> [params.images]` va `[params.homeBigImage]`.
- Main background site khong dung anh, dang dung CSS gradient trong `assets/css/_background.css`.
- Like, Share, View count cua bai viet da tat. Reward con bat, chi giu MBbank, Alipay da de rong.
- Sidebar `Contents` khi doc bai da tat anh nen: `hugo.toml -> [params.aside.toc] -> enableBackground = false`, `backgroundImage = ""`.
- `Site Notice` o sidebar sua trong `hugo.toml -> [params.announcement]`.
- `Recommended Reading` sua trong `hugo.toml -> [params.social.custom]`. Muc nay hien van la HTML custom, co the chua anh `/img/bj.jpg` neu ban chua doi noi dung.

## Workflow them mot writeup moi

1. Vao project:

```powershell
cd D:\Privacy\Public\my-blog
```

2. Tao file Markdown trong `content/posts/`. Nen dung slug ASCII, khong dau, khong space:

```text
content/posts/2026-07-30-ten-writeup.md
```

Hoac dung Hugo:

```powershell
hugo new posts/2026-07-30-ten-writeup.md
```

Neu dung `hugo new`, archetype mac dinh se tao `draft = true`; muon publish thi phai doi thanh `draft: false`.

3. Dien front matter o dau file.

4. Viet noi dung bang Markdown va shortcode cua theme.

5. Neu can anh/file public, dat vao `static/img/posts/<slug>/...`, roi link trong bai bang `/img/posts/<slug>/file.png`.

6. Build kiem tra:

```powershell
npm.cmd run build
```

Neu muon xem local, chay:

```powershell
hugo server -D
```

`-D` giup hien ca draft. Khi public that, dam bao bai can public co `draft: false`.

## Front matter day du cho writeup

Nen dung YAML front matter voi `---`.

```yaml
---
title: "HTB - MachineName Writeup"
date: 2026-07-30T21:00:00+07:00
lastmod: 2026-07-30T21:00:00+07:00
draft: false
slug: "htb-machine-name"
description: "Writeup ngan gon ve foothold, privilege escalation va bai hoc chinh."
summary: "Recon -> exploit -> privesc -> lesson learned."
tags: ["CTF", "HackTheBox", "Web", "Linux", "SQLi"]
categories: ["Writeup"]
cover: "/img/posts/htb-machine-name/cover.png"
pinned: false
---
```

| Field | Bat buoc | Ghi chu |
| --- | --- | --- |
| `title` | Co | Ten hien tren card, bai viet, search, link card noi bo. |
| `date` | Co | Nen dung `YYYY-MM-DDTHH:MM:SS+07:00`. Hugo hien ra `YYYY-MM-DD`. |
| `lastmod` | Nen co | Neu khac `date`, theme hien ngay update. Khi sua bai thi cap nhat field nay. |
| `draft` | Co | `false` de build public. `true` chi xem khi chay `hugo server -D`. |
| `slug` | Nen co | URL bai theo config hien tai la `/posts/<slug>.html`. Dung ASCII/khong dau. |
| `description` | Nen co | Theme dung cho card home, search index, linkcard noi bo, SEO. |
| `summary` | Nen co | Tom tat ngan cho list/card. Neu thieu, Hugo lay tu noi dung dau bai. |
| `tags` | Nen co | Dung list: `["Web", "SQLi"]`. Theme hien toi da 5 tag tren card. |
| `categories` | Nen co | Dung list: `["Writeup"]`, `["CTF"]`, `["Note"]`... |
| `cover` | Tuy chon | Hien tai cover/banner post dang bi tat, nhung giu field nay van tot neu sau nay bat lai. |
| `pinned` | Tuy chon | `true` de ghim len dau Home; co badge `Pinned`. |
| `password` | Tuy chon | Bat full-post encryption bang password client-side. Khong dung cho bi mat that. |
| `passwordHint` | Tuy chon | Hint hien trong popup full-post encryption. |

## Quy tac dat ten file va URL

- File nen dat dang `YYYY-MM-DD-short-slug.md`.
- `slug` nen trung voi ten bai ngan gon, vi permalink dang cau hinh:

```toml
[permalinks]
  posts = "/posts/:slug.html"
```

- Neu co `slug: "htb-machine-name"`, URL la `/posts/htb-machine-name.html`.
- Neu khong co `slug`, Hugo co the fallback theo ten file. Khong nen dua tieng Viet co dau vao slug.

## Mau writeup day du

Copy block nay vao file moi trong `content/posts/`, sau do sua noi dung.

````markdown
---
title: "HTB - MachineName Writeup"
date: 2026-07-30T21:00:00+07:00
lastmod: 2026-07-30T21:00:00+07:00
draft: false
slug: "htb-machine-name"
description: "Writeup ngan gon ve foothold, privilege escalation va bai hoc chinh."
summary: "Recon -> exploit -> privesc -> lesson learned."
tags: ["CTF", "HackTheBox", "Linux", "Web"]
categories: ["Writeup"]
cover: "/img/posts/htb-machine-name/cover.png"
pinned: false
---

## TL;DR

- Target: MachineName
- Vector chinh: ...
- Foothold: ...
- Privilege escalation: ...
- Lesson: ...

## Target Info

| Field | Value |
| --- | --- |
| Platform | HackTheBox / TryHackMe / CTF |
| Difficulty | Easy / Medium / Hard |
| OS | Linux / Windows |
| IP / URL | `10.10.10.x` |
| Date | 2026-07-30 |

## Recon

```bash
nmap -sC -sV -oN nmap.txt 10.10.10.x
```

Ket qua quan trong:

- Port ...
- Service ...
- Note ...

{{< collapse "Raw scan output" "" "chevron" >}}
```text
Paste output dai vao day neu can.
```
{{< /collapse >}}

## Enumeration

Mo ta tung buoc, kem command va ly do.

## Exploitation

Giai thich bug, payload, request/response quan trong.

{{< button href="https://example.com/reference" color="primary" icon="fas fa-external-link-alt" target="_blank" rel="noopener" >}}Reference{{< /button >}}

## Privilege Escalation

```bash
id
sudo -l
find / -perm -4000 -type f 2>/dev/null
```

## Sensitive Notes

{{< encrypt password="demo-password" hint="Nhap password da thong nhat de xem ghi chu rieng" >}}
Noi dung nay chi nen la ghi chu it nhay cam. Theme ma hoa/an bang JS phia client, khong phai bao mat that.
{{< /encrypt >}}

## Timeline

{{< timeline >}}
  {{< timeline-item "21:00" "Recon" "info" "info" >}}
  Tim thay port va service chinh.
  {{< /timeline-item >}}

  {{< timeline-item "21:30" "Foothold" "success" "check" >}}
  Co shell user bang ...
  {{< /timeline-item >}}

  {{< timeline-item "22:00" "Root" "warning" "star" >}}
  Privesc qua ...
  {{< /timeline-item >}}
{{< /timeline >}}

## Takeaways

- Dieu can nho 1
- Dieu can nho 2
- Cach fix/phong tranh neu day la bug that
````

## Markdown trong theme nay khac Markdown thuong o dau

Markdown co ban van dung binh thuong: heading, list, table, code fence, image, link. Khac biet nam o nhung lop Hugo/theme chen them:

- Front matter la bat buoc de Hugo biet title, date, draft, tag, category, slug.
- Heading `#`, `##`, `###` duoc Hugo gom vao Table of Contents. Config hien tai lay tu level 1 den 6 trong `hugo.toml -> [markup.tableOfContents]`.
- Code fence duoc JS theme them tool copy/download/fold.
- Link trong `.post-content` co the bi JS doi thanh link card va/hoac redirect qua `/go/`.
- Shortcode `{{< ... >}}` la cu phap Hugo, khong phai Markdown thuong. No render thanh HTML component.
- Anh Markdown `![alt](/img/...)` van hien trong noi dung bai. Chi cover/banner bai viet dang bi tat.
- Full/partial encryption la client-side JS. Khong coi do la bao mat that neu da publish HTML.

## Link, button, link card va trang redirect `/go/`

Theme dang bat:

```toml
[params.linkCard]
  enable = true
  cardMode = "external"
  redirectPage = true
```

Y nghia:

- Link external Markdown nhu `[Google](https://google.com)` trong `.post-content` co the bi doi thanh card external.
- Link external cung co the bi doi sang `/go/?goUrl=...`, roi nguoi doc bam `Redirect Now` hoac cho countdown.
- Link internal nhu `[Archive](/posts/)` khong phai external, nen khong bi redirect.
- Neu muon bo redirect toan site: sua `hugo.toml -> [params.linkCard] -> redirectPage = false`.
- Neu muon bo card toan site: sua `enable = false` hoac `cardMode = "none"`.
- Neu muon bo auto card/redirect cho mot domain, them regex vao `replaceWhitelist` trong `hugo.toml`.

Link Markdown thuong:

```markdown
[Internal archive](/posts/)
[External ref](https://example.com)
```

Link card chu dong:

```markdown
{{< linkcard url="/posts/htb-machine-name.html" type="internal" >}}
{{< linkcard url="https://example.com" title="External Reference" summary="Tai lieu tham khao" type="external" >}}
```

Button:

```markdown
{{< button href="/posts/" color="primary" size="large" icon="fas fa-list" >}}Open Archive{{< /button >}}
{{< button href="https://example.com" color="success" icon="fas fa-external-link-alt" target="_blank" rel="noopener" >}}Open External{{< /button >}}
```

Luu y: do `_link-card.js` quet link trong `.post-content`, external button cung co the bi xu ly thanh card/redirect. Neu muon button external giu nguyen 100%, cach gon nhat la them domain vao `replaceWhitelist` hoac tat `redirectPage`.

## Shortcode hay dung

### Collapse

Dung de an output dai, payload dai, log scan.

```markdown
{{< collapse "Title" "open" "chevron" >}}
Noi dung co the la Markdown.
{{< /collapse >}}
```

Tham so:

- Tham so 1: title.
- Tham so 2: `"open"` neu muon mo san; de `""` neu muon dong mac dinh.
- Tham so 3: icon, gom `arrow`, `plus`, `chevron`.

### Tabs

Nen luon ghi `index` cho tung `tab`, vi shortcode `tab` mac dinh `index="1"`.

```markdown
{{< tabs id="poc-tabs" tabs="Request,Response,Fix" default="1" >}}
  {{< tab index="1" >}}
  Request o day.
  {{< /tab >}}

  {{< tab index="2" >}}
  Response o day.
  {{< /tab >}}

  {{< tab index="3" >}}
  Cach fix o day.
  {{< /tab >}}
{{< /tabs >}}
```

### Timeline

```markdown
{{< timeline >}}
  {{< timeline-item "2026-07-30 21:00" "Recon" "info" "info" >}}
  Quet port va fingerprint service.
  {{< /timeline-item >}}

  {{< timeline-item "2026-07-30 22:00" "Root" "success" "check" >}}
  Hoan tat privilege escalation.
  {{< /timeline-item >}}
{{< /timeline >}}
```

`type`: `default`, `success`, `warning`, `danger`, `info`.

`icon`: `default`, `check`, `star`, `warning`, `info`, `plus`.

### Encrypt mot doan noi dung

```markdown
{{< encrypt password="demo" hint="Nhap demo de unlock" >}}
Noi dung an mot phan.
{{< /encrypt >}}
```

Config text/background trong `hugo.toml -> [params.encryption]`.

Can nho: day la an/ma hoa bang JS phia client. Noi dung da nam trong HTML build, khong dung de giu secret that.

### Encrypt toan bai

Them vao front matter:

```yaml
password: "demo"
passwordHint: "Nhap demo de xem bai"
```

Neu muon bo anh nen popup full encryption, sua:

```toml
[params.encryption]
  popupBackgroundImage = ""
```

### Button

```markdown
{{< button href="/data/" color="primary" size="normal" icon="fas fa-chart-bar" >}}Open Stat{{< /button >}}
```

Tham so:

- `href`: link.
- `text`: text neu khong dung inner content.
- `icon`: class FontAwesome, vi du `fas fa-download`.
- `color`: `default`, `primary`, `success`, `warning`, `danger`, `info`.
- `size`: `small`, `normal`, `large`.
- `outline`: `"true"` hoac `"false"`.
- `block`: `"true"` de full width.
- `target`: `_blank`, `_self`.
- `rel`: vi du `noopener`.

### Linkcard

```markdown
{{< linkcard url="/posts/htb-machine-name.html" type="internal" >}}
{{< linkcard url="https://example.com" title="Exploit Reference" summary="Tai lieu ngoai" type="external" newtab="true" >}}
```

Tham so hay dung: `url`, `type`, `title`, `summary`, `date`, `newtab`, `showinfo`, `showdate`, `showsummary`.

### Color text

```markdown
{{< color "red" >}}text can nhan manh{{< /color >}}
{{< color "#00bcd4" >}}custom color{{< /color >}}
```

Mau co san: `red`, `blue`, `green`, `yellow`, `orange`, `purple`, `pink`, `cyan`, `gray`, `black`, `white`, `primary`, `accent`.

### Video va media

Video chi render khi `hugo.toml -> [params.video] -> enable = true`.

```markdown
{{< youtube id="dQw4w9WgXcQ" start="60" >}}
{{< bilibili bvid="BVxxxx" page="1" danmaku="false" >}}
{{< douyin id="123456789" >}}
{{< video src="/video/poc.mp4" poster="/img/posts/demo/poster.png" controls="true" >}}
```

Music:

```markdown
{{< music server="netease" type="song" id="1234567" >}}
{{< music name="Local demo" artist="Me" url="/audio/demo.mp3" cover="/img/cover.jpg" >}}
```

Local audio nen dat trong `static/audio/`, goi bang `/audio/file.mp3`.

### Reply-visible

```markdown
{{< reply-visible notice="Binh luan de xem tiep" button="Mo noi dung" >}}
Noi dung an sau comment.
{{< /reply-visible >}}
```

Trang hien tai dang `params.comment.enable = false`, nen component nay khong thuc su doi comment; JS se cho hien noi dung khi bam neu khong tim thay comment system. Chi nen dung khi comment da bat.

## Anh va file dinh kem

Dat asset cho tung bai theo cau truc:

```text
static/img/posts/<slug>/cover.png
static/img/posts/<slug>/step-01.png
static/files/posts/<slug>/payload.txt
```

Dung trong Markdown:

```markdown
![Nmap result](/img/posts/htb-machine-name/nmap.png)
[Download payload](/files/posts/htb-machine-name/payload.txt)
```

Luu y:

- `static/img/...` map thanh `/img/...`.
- `static/files/...` map thanh `/files/...`.
- `public/` la output, khong dat file goc vao do.
- Anh trong noi dung bai van hien binh thuong; chi anh cover/banner cua bai dang bi tat.

## Taxonomy: tag va category

Dung list YAML:

```yaml
tags: ["CTF", "Web", "SQLi", "JWT"]
categories: ["Writeup"]
```

Theme tao trang:

- `/tags/<tag-urlized>/`
- `/categories/<category-urlized>/`

Quy uoc de blog gon:

- `categories` nen it: `Writeup`, `Note`, `Project`, `Research`.
- `tags` nen chi tiet: platform, ky thuat, CVE, ngon ngu, OS.
- Khong nen viet tag qua nhieu kieu: chon mot kieu `SQLi`, `XSS`, `Linux`, `Windows`, `HackTheBox`.

## TOC/Contents

TOC lay tu heading trong bai:

```markdown
## Recon
### Port scan
## Exploit
```

Config:

```toml
[markup.tableOfContents]
  startLevel = 1
  endLevel = 6
  ordered = false
```

Trong bai viet nen dung `##` cho section chinh vi template da co title bai viet la H1.

Sidebar Contents:

- Bat/tat: `hugo.toml -> [params.aside] -> showToc`.
- Nen anh cua Contents: `hugo.toml -> [params.aside.toc]`.
- Hien tai nen anh cua Contents da tat.

## Floating tools va quick actions

Floating buttons duoc render o `layouts/partials/components/float-buttons.html`, config chinh o:

```toml
[params.floatButtons]
  position = "right"
  showBackToTop = true
  showThemeToggle = true
  showSidebarToggle = true
  showImmersiveMode = false
```

Chuc nang thuc te:

- Back to top: hien khi scroll.
- Reading progress: hien phan tram scroll.
- More actions: nut mo cac nut phu.
- Theme toggle: dark/light.
- Sidebar toggle: an/hien sidebar.
- Immersive reading: an sidebar/header bang class `immersive-mode`.
- Danmaku/comment overlay button: render trong partial, nhung danmaku feature dang tat trong config.

Luu y: partial hien tai van render nut immersive va danmaku theo template, khong dung het moi toggle trong `hugo.toml`. Neu muon an nut nao 100%, sua `layouts/partials/components/float-buttons.html` hoac CSS.

Post quick actions duoi bai:

- Reward: dang bat, hien `Thanks for the support`, chi MBbank.
- Like: da tat.
- Share: da tat.
- View count: da tat va script dem view da bo khoi base template.

Sua reward:

```toml
[params.reward]
  enable = true
  buttonText = "Thanks for the support"
  title = "If this article helped you, you can buy me a coffee."
  mbbank = "/img/mbbank.png"
  alipay = ""
```

## Sidebar va cac noi dung phu

Sidebar order:

```toml
[params.aside]
  left  = ["author","announcement","visitor-info","life-time","recent-Comments","popular-Posts","advertisement"]
  right = ["toc","tags","social-Media","hitokoto","random-image","music","series-posts","related-Posts", "recent-Posts","categories", "archive","data-stats"]
```

Tung widget co toggle rieng nhu `showAuthor`, `showToc`, `showTags`, `showRecent`, `showCategories`, `showArchive`...

Vi tri hay sua:

- Site Notice sidebar: `hugo.toml -> [params.announcement]`.
- Recommended Reading: `hugo.toml -> [params.social.custom]`.
- Social links: `hugo.toml -> [params.social.links]`.
- TOC/Contents: `hugo.toml -> [params.aside.toc]`.
- Author card/avatar: `hugo.toml -> [params.aside.author]` va `[params.images]`.

## Menu

Menu nam trong `hugo.toml -> [menu]`.

Top-level hien tai:

- `Home`
- `Stat`

Submenu cua `Stat` hien tai:

- `Archive` -> `/posts/`
- `Categories` -> `/categories/`
- `Tags` -> `/tags/`
- `Data` -> `/data/`

Muon them submenu vao `Stat`:

```toml
[[menu.main]]
  name = "New Item"
  url = "/new-url/"
  weight = 5
  parent = "statistics"
  [menu.main.params]
    icon = "/img/icons/blog.svg"
```

Muon them top-level moi thi bo `parent`.

## Cac trang dac biet va file data

Nhung trang nay khong phai writeup binh thuong. Noi dung phan lon lay tu `data/*.yaml`.

| Trang | Content file | Data file |
| --- | --- | --- |
| Gallery | `content/gallery.md` | `data/gallery.yaml` |
| Gear | `content/gear.md` | `data/gear.yaml` |
| Links | `content/links.md` | `data/links.yaml` |
| Wishlist | `content/wishlist.md` | `data/wishlist.yaml` |
| Booklist | `content/booklist.md` | `data/booklist.yaml` |
| Bangumi Planet | `content/bangumi-planet.md` | `data/bangumi-planet.yaml` |
| Music Planet | `content/music-planet.md` | `data/music-planet.yaml` |
| Supporters | `content/supporters.md` | `data/supporters.yaml` |
| Popup | render global | `data/popup.yaml` |
| Carousel | render component | `data/carousel.yaml` |

Khi them writeup binh thuong, khong can dung cac file nay.

## Nhung config quan trong trong `hugo.toml`

| Viec can sua | Vi tri |
| --- | --- |
| Ten site, author, description | `[params]` gan dau file |
| So cot Home | `[params] -> homeColumns` |
| Thu muc bai hien tren Home | `[params] -> mainSections = ["posts"]` |
| Do dai summary | `[params] -> summaryLength` |
| Tat/bat cover post | `[params.images] -> hidePostImageBanners` |
| Avatar/logo/favicon | `[params.images]` |
| Main background | `[params.background]` va `assets/css/_background.css` |
| Home hero | `[params.homeBigImage]` |
| Encryption text/background | `[params.encryption]` |
| Reward/MBbank | `[params.reward]` |
| Like/share | `[params.postActions]` |
| Floating tools | `[params.floatButtons]` va partial `float-buttons.html` |
| Comment | `[params.comment]` |
| Danmaku | `[params.danmaku]` |
| Link card/redirect | `[params.linkCard]` |
| Site Notice | `[params.announcement]` |
| Recommended Reading | `[params.social.custom]` |

## Checklist truoc khi public mot writeup

- `draft: false`.
- `date` va `lastmod` dung ngay gio `+07:00`.
- `slug` ASCII, khong dau, khong space.
- `description` va `summary` khong bo trong.
- `tags` va `categories` da chon dung quy uoc.
- Khong commit flag/token/password/API key that.
- Anh/file dinh kem nam trong `static/`, khong nam trong `public/`.
- Link external co chap nhan redirect `/go/` hay chua.
- Neu dung tabs thi moi `tab` co `index`.
- Neu dung encryption thi hieu ro do la client-side, khong phai bao mat that.
- Chay `npm.cmd run build` thanh cong.
- Kiem tra output trong `public/posts/<slug>.html/index.html` neu can.

