# Red-Star-Fireline（舊網址轉址）

赤星火線已經搬到新網址：

- 簡易版：https://nickenvsjcc-workspace.github.io/Red-Star-Fireline-simple-version/
- Ultra：https://nickenvsjcc-workspace.github.io/Red-Star-Fireline-Ultra/

這個 repo 只放轉址頁，讓舊網址 `https://nickenvsjcc-workspace.github.io/Red-Star-Fireline/`（含底下任何路徑）自動跳到新網址，搜尋結果點進來也不會 404。

**請不要刪除或改名這個 repo**，刪掉的話舊網址又會變回 404。

- `index.html`、`404.html`：轉址頁（canonical 指向新網址，告訴 Google 網站已搬家）
- `sw.js`：以前安裝到桌面的舊版會讀到它，自動移除舊的離線快取設定並跳到新網址
