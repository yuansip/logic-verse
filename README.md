# hello_game

一个使用原生 HTML、CSS 和 JavaScript 编写的小游戏合集，入口页为 `index.html`。当前项目包含数独、扫雷、2048、推箱子、五子棋和贪吃蛇六个游戏页面。

## 游戏列表

- `index.html`：游戏中心首页
- `sudoku.html`：数独
- `minesweeper.html`：扫雷
- `2048.html`：2048
- `sokoban.html`：推箱子
- `gomoku.html`：五子棋
- `snake.html`：贪吃蛇
- `snake.css` / `snake.js`：贪吃蛇样式与逻辑

## 运行方式

这个项目不依赖构建工具或安装步骤，直接在浏览器中打开即可。

### 方式一：直接打开

直接用浏览器打开 `index.html`。

### 方式二：本地静态服务器

如果你希望通过本地服务访问，可以在项目根目录执行：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 技术栈

- HTML
- CSS
- JavaScript

## 许可证

本项目采用 MIT License，详见 `LICENSE`。
