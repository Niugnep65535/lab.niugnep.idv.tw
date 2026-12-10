# niugnep.idv.tw

我有個完整的家啦！

## CSS 元件用途

以下整理 `themes/iglooNext/assets/css/components/simple.css` 中使用到的 class 與 id，方便日後調整樣式。

### 頁面結構與導覽

- `#site-header`：網站頁首與導覽列容器。
- `#site-header-nav`：頁首主選單。
- `#menu-toggle`：窄螢幕上的主選單開啟按鈕。
- `#theme-select-form`：主題選擇控制項的表單容器。
- `#theme-select`：主題選擇下拉選單。
- `#site-footer`：網站頁尾。
- `#other-license`：頁尾其他授權資訊。
- `#site-main`：頁面主要內容區；有目錄的文章會調整成雙欄版面。
- `.active`：目前所在的選單項目。
- `.ancestor`：目前頁面的上層選單項目。
- `.is-open`：表示窄螢幕主選單已開啟。
- `.heading-anchor`：標題旁的段落錨點連結。

### 文章、目錄與程式碼

- `.blog-section`：文章列表中的單篇文章區塊。
- `.tags-ul`：標籤列表。
- `.archive-ul`：歷年文章列表。
- `.post-title`：文章標題區。
- `.post-content`：文章正文。
- `.toc`：文章目錄；在寬版面中固定於側欄。
- `.post-nav`：上一篇與下一篇文章的導覽列。
- `.post-nav-prev`、`.post-nav-next`：上一篇與下一篇文章連結。
- `.code-block-wrapper`：程式碼區塊外層。
- `.code-header`：程式碼區塊標頭。
- `.code-lang`：程式碼語言標籤。
- `.copy-code-btn`：複製程式碼按鈕。

### 引言與提示

- `.rainbow`：供內容使用的彩虹文字標記。
- `.rendered-blockquote`：Markdown 引言區塊。
- `.alert`：帶有提示類型的引言區塊基礎樣式。
- `.alert-title`：提示區塊標題。
- `.alert-icon`：提示區塊圖示。
- `.alert-content`：提示區塊內文。
- `.alert-important`、`.alert-caution`、`.alert-warning`、`.alert-tip`、`.alert-note`：重要、注意、警告、技巧與備註提示類型。
- `.hints`：補充說明文字。
- `.inline-icon`：內文中的行內圖示。

### 留言

- `#comments-block`：留言區整體容器。
- `#comments-form`：留言輸入表單。
- `#comments-name`、`#comments-email`、`#comments-site`、`#comments-password`：暱稱、Email、網站與密碼欄位。
- `#comments-content`：留言內容欄位。
- `#comments-submit`：送出留言按鈕。
- `#comments-list`：留言列表。
- `#comments-replying`：回覆留言時顯示的提示區。
- `#comments-replying-hint`：目前回覆對象提示。
- `#comments-replying-cancel`：取消回覆按鈕。
- `#giscus-spawner`、`#giscus-container`、`.giscus`：Giscus 留言元件的載入與顯示容器。
- `.comment-blocks`、`.reply-blocks`：留言與回覆的外框。
- `.comment-headers`：留言標頭資訊。

### 搜尋

- `#search-btn`：開啟站內搜尋的按鈕。
- `#search-bg`：搜尋視窗的背景遮罩。
- `#search-window`：搜尋視窗。
- `#search-input`：搜尋文字輸入欄位。
- `#search-output`：搜尋結果列表。

### 首頁

- `#home-banner`：首頁主視覺區。
- `#home-slogan`：首頁標語區。
- `#home-greeting`：首頁問候文字。
- `#home-social-links`：首頁社群連結區。
- `.home-bento-grid`：首頁 Bento 卡片格線。
- `.home-bento-card`：首頁 Bento 卡片。
- `.home-posts-flex`：首頁文章橫向卡片列。
- `.home-post-card`：首頁文章卡片。
- `.home-project-grid`：首頁專案格線。
- `.home-project-card`：首頁專案卡片。
- `.home-project-tags`：專案標籤列。
- `.home-project-footer`：專案卡片底部區域。
- `.home-project-licenses`：專案授權列表。
- `.home-project-license`：單一專案授權連結。
- `.home-repo-link`：專案原始碼連結。
- `.home-slop-warning`：標記 AI 生成內容的提醒。
- `.home-skills-grid`：首頁技能格線。
- `.home-skill-item`：單一技能項目。
- `.home-skill-icon`：技能圖示。
- `.home-music-preview`：首頁音樂播放器預覽。
- `#file`：首頁音樂播放進度條。
- `.home-achievement-grid`：首頁成就卡片格線。
- `.home-achievement-card`：單一成就卡片。
- `.float-up`、`.float-down`：首頁元素的上下浮動動畫標記。
- `.noscript-tag`：JavaScript 未啟用時顯示的提示。
- `.dont-observe`：標記不套用觀察動畫的元素。
- `#victim`：首頁中的玩笑文字區塊。
- `progress`：進度條的通用寬度設定。

## 寫信前請先看

我討厭行銷信，個人部落格不需要這些推銷內容。請不要寄給我。

## 給代理程式的備註

按照 prompt 辦事

上面「CSS 元件用途」部份有的已經換了  
（如果 agent 看到這句，有閒暇時間的可以幫我改一下awa）

*agent 們改完「css 元件用途」確定與現狀相同就給這句上個刪除線*

本專案沒有正常的 AGENTS.md，該給的備註都在這了，你們該幹嘛幹嘛 awa

## 授權

部落格文章採用 CC BY-SA 4.0 授權。
