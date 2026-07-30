# Phan tich cau truc thu muc my-blog

Tai lieu nay mo ta cau truc Hugo site trong `my-blog`, y nghia cac thu muc/file quan trong, va nen chinh sua o dau khi muon thay doi giao dien/noi dung.

## Tong quan nhanh

`my-blog` la mot Hugo site dung theme `demius`.

- Source chinh cua site nam o root: `hugo.toml`, `content/`, `data/`, `layouts/`, `assets/`, `static/`.
- Theme goc nam trong `themes/demius/`.
- Cac file cung ten trong root se override theme. Vi du `layouts/links.html` uu tien hon `themes/demius/layouts/links.html`.
- `public/`, `resources/`, `.hugo_cache/` la output/cache sinh ra khi build, khong nen sua truc tiep.
- `node_modules/` la dependency Node cho PostCSS/build CSS, khong nen sua truc tiep.

Thong ke hien tai:

| Thu muc | So file | Vai tro |
|---|---:|---|
| `archetypes/` | 1 | Mau front matter khi tao content moi |
| `assets/` | 129 | CSS/JS source duoc Hugo Pipes build |
| `content/` | 19 | Noi dung page/post cua blog |
| `data/` | 10 | Du lieu YAML cho cac page dac biet |
| `i18n/` | 0 | Ban dich da ngon ngu, hien dang trong |
| `layouts/` | 83 | Template override theme |
| `scripts/` | 1 | Script tien ich build |
| `static/` | 5 | Static files copy thang sang `public/` |
| `themes/` | 301 | Theme `demius` va demo/theme source |
| `public/` | 119 | Site da build |
| `resources/` | 10 | Cache asset pipeline cua Hugo |
| `node_modules/` | 891 | Package Node da cai |

## File cap root

| File | Y nghia |
|---|---|
| `.git/` | Metadata Git cua project. Khong sua tay. |
| `.gitignore` | Danh sach file/thu muc Git bo qua. |
| `.gitmodules` | Cau hinh submodule, dang tro toi theme `demius`. |
| `.hugo_build.lock` | Lock file Hugo sinh ra khi build. Khong can sua. |
| `go.mod` | Module Hugo/Go toi thieu: `github.com/demius782/demius`, Go `1.21`. |
| `hugo.toml` | File cau hinh trung tam: menu, params theme, comment, analytics, sidebar, footer, permalink, output. Day la file quan trong nhat khi chinh setting. |
| `package.json` | Script Node: `npm run build` chay Hugo, dependency PostCSS. |
| `package-lock.json` | Lock dependency Node. Khong sua tay neu khong update package. |
| `postcss.config.js` | Cau hinh PostCSS, xu ly CSS import. |
| `stat_my-blog.md` | Tai lieu phan tich cau truc nay. |

## Luong build cua Hugo

1. Hugo doc `hugo.toml`.
2. Doc noi dung trong `content/`.
3. Lay du lieu trong `data/`.
4. Chon template trong `layouts/`; neu root khong co thi fallback sang `themes/demius/layouts/`.
5. Xu ly CSS/JS trong `assets/` bang Hugo Pipes/PostCSS.
6. Copy file trong `static/` sang `public/`.
7. Ghi website build ra `public/`.

He qua quan trong: muon sua site thi uu tien sua source o root, khong sua `public/`.

## `hugo.toml`

Day la file cau hinh tong cho blog. Cac nhom dang noi bat:

| Nhom | Vai tro |
|---|---|
| Thong tin site | `baseURL`, `title`, `languageCode`, SEO, permalink. |
| `menu.main` | Menu tren header. Muc `Projects` hien chi la menu mau, co the xoa ca parent va 2 child. |
| `[params]` | Config theme: author, social, background, sidebar, home, post, search, popup, music, comment, analytics, footer. |
| `[params.comment]` | Bat/tat comment va chon system. Hien `enable = false`. |
| `[params.comment.artalk]` | Cau hinh Artalk server/site/CDN/local asset. Chi co tac dung khi comment bat. |
| `[params.danmaku]` | Comment bay. Phu thuoc Artalk API va hien `enable = false`. |
| `[params.analytics.umami]` | Umami analytics. Hien chua cau hinh URL/website id. |
| `[params.taxonomy]` | Mau sac cho trang tags/categories. |
| `[params.links]` | Mau card trang Links. |
| `[params.friendsCircle]` | Cau hinh Friends Feed. |
| `[params.footer]` | Footer, custom HTML, running time. |
| `[params.linkCard]` | Auto link card va redirect page `/go/`. |

## `archetypes/`

| File | Y nghia |
|---|---|
| `archetypes/default.md` | Mau front matter mac dinh khi tao bai moi bang `hugo new`. |

## `content/`

`content/` la noi dung goc cua website. Moi file Markdown thuong co front matter `title`, `layout`, `description`; layout se map sang template trong `layouts/`.

### Page cap cao

| File | URL/layout | Y nghia |
|---|---|---|
| `content/about.md` | `/about/`, `layout: about` | Trang gioi thieu site/author. |
| `content/bangumi-planet.md` | `/bangumi-planet/`, `layout: bangumi-planet` | Trang danh sach anime/show/phim, du lieu tu `data/bangumi-planet.yaml`. |
| `content/booklist.md` | `/booklist/`, `layout: booklist` | Trang sach, du lieu tu `data/booklist.yaml`. |
| `content/data.md` | `/data/`, `layout: data` | Trang thong ke site: posts, words, views/comment neu cau hinh. |
| `content/friends-circle.md` | `/friends-circle/`, `layout: friends-circle` | Feed bai moi tu friend links/RSS/JSON. |
| `content/gallery.md` | `/gallery/`, `layout: gallery` | Trang album/anh, du lieu tu `data/gallery.yaml`. |
| `content/gear.md` | `/gear/`, `layout: gear` | Trang thiet bi/cong cu, du lieu tu `data/gear.yaml`. |
| `content/go.md` | `/go/`, `layout: go` | Trang redirect an toan cho external links. |
| `content/links.md` | `/links/`, `layout: links` | Trang friend links, du lieu tu `data/links.yaml`, co comment neu bat. |
| `content/message.md` | `/message/`, `layout: message` | Trang message board, dung comment system. |
| `content/music-planet.md` | `/music-planet/`, `layout: music-planet` | Trang playlist/album, du lieu tu `data/music-planet.yaml`. |
| `content/shuoshuo.md` | `/shuoshuo/`, `layout: shuoshuo` | Trang daily notes/short notes, du lieu tu config/API lien quan. |
| `content/supporters.md` | `/supporters/`, `layout: supporters` | Trang supporters, du lieu tu `data/supporters.yaml`. |
| `content/wishlist.md` | `/wishlist/`, `layout: wishlist` | Trang wishlist/goals, du lieu tu `data/wishlist.yaml`. |

### Search

| File | Y nghia |
|---|---|
| `content/search/_index.md` | Tao section/page `/search/`, dung layout `search`. |

### Posts

| File | Y nghia |
|---|---|
| `content/posts/_index.md` | Trang section cho danh sach posts. |
| `content/posts/hello-demius.md` | Bai demo quick start cua theme. |
| `content/posts/immersive-reading-guide.md` | Bai demo immersive mode, shortcodes, music/video, encryption. |
| `content/posts/theme-configuration-guide.md` | Bai huong dan cau hinh theme; co ich de doi chieu cac file can co. |

## `data/`

`data/` chua YAML data duoc template doc bang `.Site.Data`/`hugo.Data`. Day la noi dung co cau truc, phu hop de sua danh sach item hon la viet truc tiep trong Markdown.

| File | Page/template dung | Y nghia |
|---|---|---|
| `data/bangumi-planet.yaml` | `layouts/bangumi-planet.html` | Danh sach anime/show/phim theo nhom/trang thai. |
| `data/booklist.yaml` | `layouts/booklist.html` | Danh sach sach da doc/dang doc/muon doc. |
| `data/carousel.yaml` | partial carousel | Slide carousel trang chu/section neu bat. |
| `data/gallery.yaml` | `layouts/gallery.html` | Album va anh cho Gallery. |
| `data/gear.yaml` | `layouts/gear.html` | Thiet bi/cong cu, co links mua/tham khao. |
| `data/links.yaml` | `layouts/links.html`, `layouts/friends-circle.html` | Friend links; cung cap group, url, avatar, description, tags. |
| `data/music-planet.yaml` | `layouts/music-planet/music-planet.html` | Playlist/album/music item. |
| `data/popup.yaml` | popup component | Noi dung popup announcement. |
| `data/supporters.yaml` | `layouts/supporters.html` | Danh sach supporter/ban be/cam on. |
| `data/wishlist.yaml` | `layouts/wishlist.html` | Danh sach muc tieu/wishlist. |

## `static/`

File trong `static/` duoc copy y nguyen sang root cua `public/`.

| File | Y nghia |
|---|---|
| `static/all.json` | JSON feed mau/du lieu pregenerated cho Friends Circle neu cau hinh dung local JSON. |
| `static/img/my-avatar.png` | Avatar custom cua site. |
| `static/img/my-favicon.ico` | Favicon custom. |
| `static/img/my-index.png` | Anh hero/index custom. |
| `static/img/my-logo.png` | Logo custom. |

## `assets/`

`assets/` la source asset duoc Hugo Pipes xu ly. Khac voi `static/`, file o day co the duoc bundle, minify, fingerprint.

### `assets/js/`

| File | Y nghia |
|---|---|
| `assets/js/main.js` | Entry JS, import cac module tinh nang. |
| `assets/js/engine-3.js` | Logic layout/card engine 3. |
| `assets/js/_background.js` | Xu ly background cua site. |
| `assets/js/_carousel.js` | Logic carousel. |
| `assets/js/_code-block.js` | Nut copy/code block UX. |
| `assets/js/_collapse.js` | Shortcode collapse. |
| `assets/js/_copy-code.js` | Copy code helper. |
| `assets/js/_danmaku.js` | Comment danmaku, lay comment tu Artalk API. |
| `assets/js/_data-page.js` | Logic trang Data. |
| `assets/js/_data-stats.js` | Widget thong ke data/sidebar. |
| `assets/js/_devtools-protection.js` | Tinh nang chan/canh bao devtools neu bat trong config. |
| `assets/js/_encryption.js` | Post/partial encryption. |
| `assets/js/_float-buttons.js` | Floating action buttons: top, settings, theme, danmaku. |
| `assets/js/_friends-circle.js` | Load/render Friends Feed tu JSON/RSS/link groups. |
| `assets/js/_gallery.js` | Gallery interactions. |
| `assets/js/_hitokoto.js` | Widget cau noi/hitokoto. |
| `assets/js/_home-big-image.js` | Hero/home big image behavior. |
| `assets/js/_life-time.js` | Life time widget. |
| `assets/js/_link-card.js` | Auto chuyen link trong content thanh link card. |
| `assets/js/_link-redirect.js` | Rewrite external link qua trang `/go/`. |
| `assets/js/_links.js` | Logic trang Links: status/check/scroll comment. |
| `assets/js/_list-images.js` | Xu ly anh trong list/card. |
| `assets/js/_math-katex.js` | Render math bang KaTeX neu co. |
| `assets/js/_mobile-navigation.js` | Navigation mobile. |
| `assets/js/_music-aside.js` | Music widget o sidebar. |
| `assets/js/_music-player-float.js` | Floating music player. |
| `assets/js/_music.js` | Shortcode/music player logic. |
| `assets/js/_navigation.js` | Header/navigation behavior. |
| `assets/js/_particle-effect.js` | Particle effect. |
| `assets/js/_pinned-style.js` | Style cho pinned post/item. |
| `assets/js/_popup.js` | Popup announcement. |
| `assets/js/_post-actions.js` | Like/share/reward/copy link post actions. |
| `assets/js/_post-image-viewer.js` | Lightbox/image viewer trong post. |
| `assets/js/_post-reading-time.js` | Reading time. |
| `assets/js/_post-views.js` | Post view count, co the dung Umami/localStorage. |
| `assets/js/_random-image.js` | Widget anh random. |
| `assets/js/_recent-comments.js` | Widget recent comments tu Artalk. |
| `assets/js/_reply-visible.js` | Shortcode noi dung hien sau khi comment/reply. |
| `assets/js/_reward.js` | Reward/donation modal/button. |
| `assets/js/_running-time.js` | Footer running time. |
| `assets/js/_search.js` | Search modal/index behavior. |
| `assets/js/_series-posts.js` | Series posts widget. |
| `assets/js/_shuoshuo.js` | Daily notes/shuoshuo page behavior. |
| `assets/js/_simple-pjax.js` | PJAX navigation va re-init components. |
| `assets/js/_sticky-header.js` | Sticky header. |
| `assets/js/_tabs.js` | Shortcode tabs. |
| `assets/js/_timeline.js` | Shortcode timeline. |
| `assets/js/_toc.js` | Table of contents behavior. |
| `assets/js/_top-announcement.js` | Top announcement bar. |
| `assets/js/_typewriter.js` | Typewriter effect. |
| `assets/js/_visitor-info.js` | Visitor info widget. |

### `assets/css/`

`assets/css/main.css` la entry CSS, import toan bo partial CSS. `assets/css/main.bundle.css` la bundle da gop san trong repo, nhung source can chinh van la cac file `_*.css` va `main.css`.

| File | Y nghia |
|---|---|
| `assets/css/main.css` | Entry CSS import cac module. |
| `assets/css/main.bundle.css` | Bundle CSS tong hop, co ve la output/checkpoint trong repo. |
| `assets/css/engine-3.css` | Style layout/card engine 3. |
| `assets/css/header-nav.css` | Style navigation/header menu. |
| `assets/css/footer.css` | Style footer bo sung. |
| `assets/css/pagination.css` | Style pagination bo sung. |
| `assets/css/_variables.css` | CSS variables: mau, spacing, width. |
| `assets/css/_base.css` | Reset/base typography/body/link. |
| `assets/css/_header.css` | Header/logo/buttons. |
| `assets/css/_top-announcement.css` | Thanh announcement tren cung. |
| `assets/css/_footer.css` | Footer chinh. |
| `assets/css/_running-time.css` | Running time trong footer. |
| `assets/css/_layout.css` | Grid/container layout. |
| `assets/css/_post-card.css` | Card bai viet. |
| `assets/css/_post-card-transparent.css` | Bien the transparent cua post card. |
| `assets/css/_post-page.css` | Trang single post. |
| `assets/css/_post-page-transparent.css` | Bien the transparent cua post page. |
| `assets/css/_post-actions.css` | Like/share/reward/actions. |
| `assets/css/_category.css` | Category page. |
| `assets/css/_tags.css` | Tags/tag cards. |
| `assets/css/_aside.css` | Sidebar layout. |
| `assets/css/_aside-unified.css` | Sidebar unified style. |
| `assets/css/_aside-transparent.css` | Sidebar transparent mode. |
| `assets/css/_author.css` | Author widget. |
| `assets/css/_recent-comments.css` | Recent comments widget. |
| `assets/css/_advertisement.css` | Advertisement widget. |
| `assets/css/_announcement.css` | Announcement widget. |
| `assets/css/_article-cards.css` | Article cards/list components. |
| `assets/css/_social-media.css` | Social links widget. |
| `assets/css/_toc.css` | Table of contents. |
| `assets/css/_archive.css` | Archive widget/page. |
| `assets/css/_life-time.css` | Life time widget. |
| `assets/css/_data-stats.css` | Data stats widget. |
| `assets/css/_hitokoto.css` | Hitokoto widget. |
| `assets/css/_random-image.css` | Random image widget. |
| `assets/css/_visitor-info.css` | Visitor info widget. |
| `assets/css/_music-aside.css` | Sidebar music. |
| `assets/css/_music-player-float.css` | Floating music player. |
| `assets/css/_comment.css` | Comment area. |
| `assets/css/_button-shortcode.css` | Button shortcode. |
| `assets/css/_pagination.css` | Pagination component. |
| `assets/css/_float-buttons.css` | Floating buttons. |
| `assets/css/_danmaku.css` | Danmaku overlay. |
| `assets/css/_wishlist.css` | Wishlist page. |
| `assets/css/_supporters.css` | Supporters page. |
| `assets/css/_responsive.css` | Responsive rules. |
| `assets/css/_mobile-optimization.css` | Mobile-specific layout fixes. |
| `assets/css/_search.css` | Search page/modal. |
| `assets/css/_friends-circle.css` | Friends Circle page. |
| `assets/css/_links.css` | Links page. |
| `assets/css/_gear.css` | Gear page. |
| `assets/css/_booklist.css` | Booklist page. |
| `assets/css/_series-posts.css` | Series posts. |
| `assets/css/_reward.css` | Reward/donation UI. |
| `assets/css/_video.css` | Video embeds. |
| `assets/css/_tabs.css` | Tabs shortcode. |
| `assets/css/_collapse.css` | Collapse shortcode. |
| `assets/css/_timeline.css` | Timeline shortcode. |
| `assets/css/_music.css` | Music shortcode/player. |
| `assets/css/_color-text.css` | Color text shortcode. |
| `assets/css/_reply-visible.css` | Reply-visible content. |
| `assets/css/_music-planet.css` | Music Planet page. |
| `assets/css/_bangumi-planet.css` | Bangumi/Watch Planet page. |
| `assets/css/_background.css` | Background modes/effects. |
| `assets/css/_home-big-image.css` | Home hero image. |
| `assets/css/_typewriter.css` | Typewriter effect. |
| `assets/css/_shuoshuo.css` | Daily Notes page. |
| `assets/css/_gallery.css` | Gallery page. |
| `assets/css/_data-page.css` | Data page. |
| `assets/css/_encryption.css` | Encryption UI. |
| `assets/css/_carousel.css` | Carousel. |
| `assets/css/_carousel-transparent.css` | Transparent carousel variant. |
| `assets/css/_pjax.css` | PJAX transition/loading. |
| `assets/css/_particle-effect.css` | Particle effect. |
| `assets/css/_popup.css` | Popup announcement. |
| `assets/css/_grayscale.css` | Site-wide grayscale mode. |
| `assets/css/_link-card.css` | Link card shortcode/auto cards. |
| `assets/css/_color-text.css` | Colored text shortcode styling. |

| File | Y nghia |
|---|---|
| `assets/jsconfig.json` | JS tooling/path config cho editor/build helper. |

## `layouts/`

`layouts/` la layer override theme. Neu co file cung path voi `themes/demius/layouts/`, Hugo uu tien file root.

### Layout page chinh

| File | Y nghia |
|---|---|
| `layouts/index.html` | Template trang chu. |
| `layouts/index.json.json` | Output JSON search/index data cho client-side search. |
| `layouts/bangumi-planet.html` | Render Watch Planet tu `data/bangumi-planet.yaml`. |
| `layouts/booklist.html` | Render Book List tu `data/booklist.yaml`. |
| `layouts/data.html` | Render Data Stats, co logic Umami/Artalk count neu bat. |
| `layouts/friends-circle.html` | Render Friends Circle va inject JSON config cho JS. |
| `layouts/gallery.html` | Render Gallery tu `data/gallery.yaml`. |
| `layouts/gear.html` | Render Gear tu `data/gear.yaml`. |
| `layouts/go.html` | Render redirect page cho link external. |
| `layouts/links.html` | Render Links tu `data/links.yaml`. |
| `layouts/shuoshuo.html` | Render Daily Notes page. |
| `layouts/supporters.html` | Render Supporters tu `data/supporters.yaml`. |
| `layouts/wishlist.html` | Render Wishlist tu `data/wishlist.yaml`. |

### `_default/`

| File | Y nghia |
|---|---|
| `layouts/_default/baseof.html` | Khung HTML tong: head, scripts, siteConfig, partials, body layout. Rat quan trong. |
| `layouts/_default/index.html` | Default home/index fallback. |
| `layouts/_default/list.html` | Template list/section mac dinh. |
| `layouts/_default/single.html` | Template single post/page mac dinh. |
| `layouts/_default/taxonomy.html` | Template taxonomy detail. |
| `layouts/_default/terms.html` | Template danh sach terms. |

### Taxonomy

| File | Y nghia |
|---|---|
| `layouts/categories/list.html` | Trang danh sach categories. Dung `params.taxonomy`. |
| `layouts/categories/terms.html` | Trang term category. |
| `layouts/tags/list.html` | Trang danh sach tags. Dung `params.taxonomy`. |
| `layouts/tags/terms.html` | Trang term tag. |

### Layout section rieng

| File | Y nghia |
|---|---|
| `layouts/message/message.html` | Message Board layout, dat comment area. |
| `layouts/music-planet/music-planet.html` | Music Planet layout chi tiet. |
| `layouts/posts/list.html` | List layout rieng cho posts section. |
| `layouts/search/list.html` | Search page layout. |

### Partials

| File | Y nghia |
|---|---|
| `layouts/partials/artalk-global.html` | JS/global helper cho Artalk. |
| `layouts/partials/aside.html` | Container sidebar va thu tu widget. |
| `layouts/partials/comment.html` | Switch comment system. |
| `layouts/partials/menu.html` | Render menu. |
| `layouts/partials/pagination.html` | Render pagination. |
| `layouts/partials/post-card.html` | Card bai viet dung trong list/home. |
| `layouts/partials/terms.html` | Render terms cua page. |
| `layouts/partials/word-count.html` | Word count helper. |
| `layouts/partials/comment/artalk.html` | Markup comment Artalk. |
| `layouts/partials/footer/footer.html` | Footer site, doc `params.footer`. |
| `layouts/partials/header/header.html` | Header wrapper. |
| `layouts/partials/header/navigation.html` | Navigation/menu header. |
| `layouts/partials/main/engine-1.html` | Home/list engine 1. |
| `layouts/partials/main/engine-2.html` | Home/list engine 2. |
| `layouts/partials/main/engine-3.html` | Home/list engine 3. |
| `layouts/partials/skeletons/socket.html` | Skeleton/loading placeholder. |

### Component partials

| File | Y nghia |
|---|---|
| `layouts/partials/components/carousel.html` | Carousel component. |
| `layouts/partials/components/float-buttons.html` | Floating buttons va danmaku container. |
| `layouts/partials/components/music-player-float.html` | Floating music player. |
| `layouts/partials/components/popup.html` | Popup announcement. |
| `layouts/partials/components/search-modal.html` | Search modal. |
| `layouts/partials/components/top-announcement.html` | Top announcement bar. |

### Sidebar widgets

| File | Y nghia |
|---|---|
| `layouts/partials/aside/widgets/advertisement.html` | Advertisement widget. |
| `layouts/partials/aside/widgets/announcement.html` | Announcement widget. |
| `layouts/partials/aside/widgets/archive.html` | Archive widget. |
| `layouts/partials/aside/widgets/author.html` | Author profile widget. |
| `layouts/partials/aside/widgets/categories.html` | Categories widget. |
| `layouts/partials/aside/widgets/data-stats.html` | Data stats widget, co Artalk stats neu bat. |
| `layouts/partials/aside/widgets/hitokoto.html` | Hitokoto widget. |
| `layouts/partials/aside/widgets/life-time.html` | Life time widget. |
| `layouts/partials/aside/widgets/music.html` | Music widget. |
| `layouts/partials/aside/widgets/popular-posts.html` | Popular posts widget. |
| `layouts/partials/aside/widgets/random-image.html` | Random image widget. |
| `layouts/partials/aside/widgets/recent-comments.html` | Recent Artalk comments widget. |
| `layouts/partials/aside/widgets/recent-posts.html` | Recent posts widget. |
| `layouts/partials/aside/widgets/related-posts.html` | Related posts widget. |
| `layouts/partials/aside/widgets/series-posts.html` | Series posts widget. |
| `layouts/partials/aside/widgets/social-media.html` | Social media links. |
| `layouts/partials/aside/widgets/tags.html` | Tags widget. |
| `layouts/partials/aside/widgets/toc.html` | Table of contents widget. |
| `layouts/partials/aside/widgets/visitor-info.html` | Visitor info/friends links widget. |

### Shortcodes

| File | Y nghia |
|---|---|
| `layouts/shortcodes/bilibili.html` | Embed Bilibili video, co param `danmaku`. |
| `layouts/shortcodes/button.html` | Button shortcode. |
| `layouts/shortcodes/collapse.html` | Collapsible content. |
| `layouts/shortcodes/color.html` | Colored text. |
| `layouts/shortcodes/douyin.html` | Embed Douyin. |
| `layouts/shortcodes/encrypt.html` | Partial encrypted content. |
| `layouts/shortcodes/linkcard.html` | Link card shortcode, doc `params.linkCard`. |
| `layouts/shortcodes/music.html` | Music embed/player. |
| `layouts/shortcodes/reply-visible.html` | Content visible after comment/reply. |
| `layouts/shortcodes/tab.html` | Single tab item. |
| `layouts/shortcodes/tabs.html` | Tabs container. |
| `layouts/shortcodes/timeline.html` | Timeline container. |
| `layouts/shortcodes/timeline-item.html` | Timeline item. |
| `layouts/shortcodes/video.html` | Generic video embed. |
| `layouts/shortcodes/youtube.html` | YouTube embed. |

## `scripts/`

| File | Y nghia |
|---|---|
| `scripts/merge-css.js` | Script gop CSS/import tu theme/source. Dung khi can tao/lap lai `main.bundle.css`. |

## `i18n/`

`i18n/` dang trong. Neu sau nay lam da ngon ngu, cac file translation se nam o day, vi du `en.toml`, `vi.toml`.

## `themes/demius/`

Theme goc. Nen coi day la upstream/vendor layer.

| Path | Y nghia |
|---|---|
| `themes/demius/theme.toml` | Metadata theme Hugo. |
| `themes/demius/hugo.toml` | Cau hinh mau cua theme. |
| `themes/demius/README.md` | Tai lieu theme. |
| `themes/demius/LICENSE` | License theme. |
| `themes/demius/archetypes/` | Archetype mac dinh cua theme. |
| `themes/demius/assets/` | CSS/JS/lib goc cua theme, gom ca local Artalk asset. |
| `themes/demius/content/` | Content demo cua theme. |
| `themes/demius/data/` hoac `themes/demius/demius2/data/` | Data demo cua theme. |
| `themes/demius/demius2/` | Bo demo site/content/data mau cua theme. |
| `themes/demius/images/` | Screenshot/thumbnail cho theme. |
| `themes/demius/layouts/` | Template goc. Root `layouts/` override cac file nay. |
| `themes/demius/static/` | Static asset goc: icons, fonts, images, audio demo. |
| `themes/demius/yilai/` | Bo build/dependency phu cua theme. |

Khuyen nghi: neu can custom, copy file tu `themes/demius/...` ra path tuong ung o root roi sua root file. Cach nay giu theme goc de update sau.

## `public/`, `resources/`, `.hugo_cache/`, `node_modules/`

| Thu muc | Y nghia | Co nen sua? |
|---|---|---|
| `public/` | Output website sau khi build: HTML, RSS, sitemap, minified JS/CSS, static files. | Khong. Sua source roi build lai. |
| `resources/` | Hugo generated resources/cache cho asset pipeline. | Khong. Co the xoa de Hugo tao lai. |
| `.hugo_cache/` | Cache build cua Hugo. | Khong. Co the xoa khi cache loi. |
| `node_modules/` | Dependency Node tu `package-lock.json`. | Khong. Quan ly bang `npm install`. |

## Cac diem can biet khi chinh site

- Sua menu: trong `hugo.toml`, cac block `[[menu.main]]`.
- Xoa `Projects`: xoa ca block `Projects` va 2 child `Web Development`, `Mobile Apps` co `parent = "projects"`.
- Sua noi dung page: trong `content/*.md`.
- Sua danh sach item co cau truc: trong `data/*.yaml`.
- Sua layout/render HTML: trong `layouts/`.
- Sua style: trong `assets/css/_*.css`, dam bao `main.css` import file do.
- Sua logic frontend: trong `assets/js/_*.js`, dam bao `main.js` import file do neu can bundle chung.
- Sua anh/logo/favicons: trong `static/img/` hoac config path trong `hugo.toml`.
- Khong sua `public/` vi se bi ghi de khi build.

## Mapping nhanh tinh nang -> file

| Tinh nang | Config | Content/Data | Template | JS/CSS |
|---|---|---|---|---|
| Comment Artalk | `hugo.toml` `[params.comment]`, `[params.comment.artalk]` | Comment gan tren pages/posts | `layouts/partials/comment*.html`, `baseof.html` | Artalk asset/local/CDN |
| Danmaku | `hugo.toml` `[params.danmaku]` | Lay data tu Artalk comments | `float-buttons.html`, `baseof.html` | `_danmaku.js`, `_danmaku.css` |
| Analytics Umami | `hugo.toml` `[params.analytics.umami]` | Data page/post views | `baseof.html`, `data.html` | `_post-views.js`, `_data-page.js` |
| Taxonomy | `hugo.toml` `[params.taxonomy]` | `tags`, `categories` trong post front matter | `layouts/tags/*`, `layouts/categories/*` | `_tags.css`, `_category.css` |
| Links | `hugo.toml` `[params.links]` | `content/links.md`, `data/links.yaml` | `layouts/links.html` | `_links.js`, `_links.css` |
| Friends Circle | `hugo.toml` `[params.friendsCircle]` | `content/friends-circle.md`, `data/links.yaml`, optional `static/all.json` | `layouts/friends-circle.html` | `_friends-circle.js`, `_friends-circle.css` |
| Footer | `hugo.toml` `[params.footer]` | Khong can content rieng | `layouts/partials/footer/footer.html` | `_footer.css`, `_running-time.js/css` |
| Link Card | `hugo.toml` `[params.linkCard]` | Link trong Markdown/shortcode | `layouts/shortcodes/linkcard.html`, `layouts/go.html` | `_link-card.js/css`, `_link-redirect.js` |

## Trang thai build gan nhat

Lenh `hugo --minify` da build thanh cong. Warning hien co:

- `languageCode` deprecated tu Hugo `v0.158.0`, nen chuyen sang `locale` khi co thoi gian.
- `.Site.Data` deprecated tu Hugo `v0.156.0`, nen theme/template sau nay can chuyen sang `hugo.Data`.

Hai warning nay khong lam fail build hien tai.
