---
title: "誰來我家"
date: 2026-12-05
toc: false;
build:
  list: never
  render: always
---
欸對，記得來留個言啊awa
<div id="comments-block">
    <form id="comments-form">
        <input id="comments-name" placeholder="暱稱 *" type="text" name="name" />
        <input id="comments-email" placeholder="Email（不公開；建議）" type="email" />
        <input id="comments-site" placeholder="網站（選填）" type="url" />
        <input id="comments-password" placeholder="密碼" type="password" hidden/>
        <div id="comments-replying" hidden>
            <span id="comments-replying-hint"></span>
            <button id="comments-replying-cancel">取消</button>
        </div>
        <textarea id="comments-content" placeholder="說點什麼吧！（支援 Markdown，圖片需外部圖床）"></textarea>
    </form>
    <button id="comments-submit">送出</button>
    <p class="hints">修改留言需寄信給 Niugnep，且需要確定留言時的 Email 與傳送的 Email 相同。不填寫 Email 將無法更改。</p>
    <div id="comments-list">
        正在載入中...
    </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/dompurify/dist/purify.min.js"></script>
<script src="/js/comments.js"></script>