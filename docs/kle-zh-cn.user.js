// ==UserScript==
// @name         Keyboard Layout Editor 界面中文化
// @namespace    https://www.keyboard-layout-editor.com/
// @version      1.0.0
// @description  汉化 keyboard-layout-editor.com 的界面元素：导航菜单、工具栏、标签页、属性面板、键盘属性、汇总、工具、各种提示气泡、帮助 / 选项 / 已保存布局对话框、确认框，以及默认布局里的入门说明文字；键位字符、预设名、品牌名、代码与编辑器内容一律不动。
// @author       SBHZDYSY
// @match        https://www.keyboard-layout-editor.com/*
// @match        https://keyboard-layout-editor.com/*
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        unsafeWindow
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  /* ============================================================
   * 0. 开关（油猴菜单里可一键切换中文/英文，自动刷新）
   * ============================================================ */
  const STORE_KEY = 'kle-zh-enabled';
  const isEnabled = () => {
    try { return GM_getValue(STORE_KEY, true) !== false; } catch (e) { return true; }
  };
  const setEnabled = (v) => {
    try { GM_setValue(STORE_KEY, v); } catch (e) { /* ignore */ }
  };

  if (typeof GM_registerMenuCommand === 'function') {
    try {
      GM_registerMenuCommand('切换 中文 / 英文（自动刷新页面）', () => {
        setEnabled(!isEnabled());
        location.reload();
      });
    } catch (e) { /* ignore */ }
  }

  if (!isEnabled()) return;

  /* ============================================================
   * 1. 翻译词典：键 = 英文原文（匹配时会归一化空白并转小写），值 = 中文译文
   *    只收录界面文字；预设名、示例名、轴体品牌、颜色名等专有名词不动
   * ============================================================ */
  const DICT = {
    // —— 顶部导航 ——
    'Toggle navigation': '切换导航',
    'Preset': '预设',
    'Standard Layouts:': '标准布局：',
    'Complex Samples:': '复杂示例：',
    'Blank Layout': '空白布局',
    'Color Swatches': '配色样本',
    'Current key colors': '当前按键配色',
    'Character Picker': '字符选择器',
    'User-Defined Glyphs': '自定义字形',
    'Options': '选项',
    'Permalink': '永久链接',
    'Sign in with GitHub': '使用 GitHub 登录',
    'My Layouts': '我的布局',
    'Starred Layouts': '收藏的布局',
    'Manage GitHub Permissions': '管理 GitHub 授权',
    'Log out': '退出登录',
    'GMK / Uniqey Colors': 'GMK / Uniqey 配色',
    'WASD keyboards': 'WASD 键盘配色',
    'Named HTML Entities': '命名 HTML 实体',
    'Combining Diacritical Marks': '组合变音符号',
    'Font Awesome Icons': 'Font Awesome 图标',
    'Keyboard-Layout-Editor Icons': 'Keyboard-Layout-Editor 图标',

    // —— 主工具栏 ——
    'Add Key': '添加按键',
    'Add 1 Key': '添加 1 个按键',
    'Add 5 Keys': '添加 5 个按键',
    'Add 10 Keys': '添加 10 个按键',
    'Add 25 Keys': '添加 25 个按键',
    "Add 'Big-Ass Enter' Key": '添加「大回车」键',
    "Add 'Center-stepped' Key": '添加「居中阶梯」键',
    "Add 'ISO Enter' Key": '添加「ISO 回车」键',
    "Add 'Status LEDs'": '添加「状态指示灯」',
    "Add 'Stepped Caps-Lock' Key": '添加「阶梯大写锁定」键',
    'Delete Keys': '删除按键',
    'Undo': '撤销',
    'Redo': '重做',
    'Cut': '剪切',
    'Copy': '复制',
    'Paste': '粘贴',
    'Star': '收藏',
    'Unstar': '取消收藏',
    'Save': '保存',
    'Download': '下载',
    'Download SVG (Experimental)': '下载 SVG（实验性）',
    'Download PNG (Experimental)': '下载 PNG（实验性）',
    'Download JPG (Experimental)': '下载 JPG（实验性）',
    'Download Thumbnail (PNG) (Experimental)': '下载缩略图（PNG，实验性）',
    'Download JSON': '下载 JSON',

    // —— 标签页 ——
    'Properties': '属性',
    'Keyboard Properties': '键盘属性',
    'Custom Styles': '自定义样式',
    'Raw data': '原始数据',
    'Summary': '汇总',
    'Tools': '工具',

    // —— 属性面板 ——
    'Top Legend:': '顶部字符：',
    'Center Legend:': '居中字符：',
    'Bottom Legend:': '底部字符：',
    'Front Legend:': '前侧字符：',
    'Legend Size:': '字符大小：',
    'Legend Color:': '字符颜色：',
    'Key Color:': '键帽颜色：',
    'Width:': '宽度：',
    'Height:': '高度：',
    'X:': 'X：',
    'Y:': 'Y：',
    'Rotation:': '旋转：',
    'Profile / Row:': '键帽高度 / 行：',
    'Switch:': '轴体：',
    'Misc:': '其他：',
    'Ghosted': '半透明',
    'Stepped': '阶梯',
    'Homing': '定位键',
    'Decal': '水贴',
    'Mount N/A': '轴座未选',
    'Brand N/A': '品牌未选',
    'Switch N/A': '轴体未选',
    'Cherry MX Mount': 'Cherry MX 轴座',
    'Alps Mount': 'Alps 轴座',
    'Close': '关闭',
    '(more info)': '（更多信息）',
    'Filter': '筛选',
    'No glyph selected': '未选择字形',

    // —— 配色 / 字符选择器提示 ——
    'Click on a swatch to set the color of the selected key(s), or Ctrl+Click to set the text color.  You can also drag color swatches to individual legends to set different colors for each one.':
      '点击色块可以设置所选按键的颜色，按住 Ctrl 点击可以设置字符颜色。也可以把色块拖到单个字符的输入框上，为它单独设置颜色。',
    'Click on a glyph to see the HTML code for that glyph.  You can also drag glyphs to the legend edit-boxes to assign them to the legend.':
      '点击字形可以查看它的 HTML 代码。也可以把字形拖到字符输入框上，将其赋给该字符。',

    // —— 键盘属性 ——
    'Case Background:': '外壳背景：',
    'No Texture': '无纹理',
    'None': '无',
    'Radii:': '圆角：',
    'Keyboard Name:': '键盘名称：',
    'Author:': '作者：',
    'Default switch:': '默认轴体：',
    'Mount Style Not Specified': '未指定轴座类型',
    'Brand Not Specified': '未指定品牌',
    'Switch Type Not Specified': '未指定轴体类型',
    'Mounted on:': '安装方式：',
    'Plate': '定位板',
    'Notes:': '备注：',
    'Preview': '预览',
    'Markdown Syntax': 'Markdown 语法',
    'Custom Styles Syntax': '自定义样式语法',
    'Upload JSON': '上传 JSON',
    'Raw Data Syntax': '原始数据语法',

    // —— 背景纹理分类 ——
    'Carbon fibre:': '碳纤维：',
    'Leather:': '皮革：',
    'Marble:': '大理石：',
    'Metal:': '金属：',
    'Plastic ABS (whites):': 'ABS 塑料（白色系）：',
    'Plastic PBT (browns & blacks):': 'PBT 塑料（棕 / 黑色系）：',
    'Plastic PBT (whites):': 'PBT 塑料（白色系）：',
    'Wood:': '木材：',

    // —— 汇总 ——
    'Key sizes summary': '按键尺寸汇总',
    'Switches summary': '轴体汇总',
    'Print summary': '打印汇总',
    'Decals': '水贴',
    '~Total': '合计',
    '~Total less decals': '不含水贴合计',

    // —— 工具 ——
    'Remove Legends:': '移除字符：',
    'All': '全部',
    'Alphas': '字母',
    'Numbers': '数字',
    'Punctuation': '标点',
    'Function': '功能键',
    'Specials': '特殊字符',
    'Others': '其他',
    'Unhide decals': '还原水贴',
    'Align Legends:': '对齐字符：',
    'Move Legends:': '移动字符：',
    'Go': '执行',
    'All tools will affect the selected keys only; if no keys are selected, tools will affect all keys.':
      '所有工具只作用于选中的按键；如果没有选中任何按键，则作用于全部按键。',

    // —— 保存 / 加载提示 ——
    'Saved!  Your saved layout can be accessed via': '已保存！可通过',
    'this link': '此链接',
    "To ensure you don't lose any data, it is recommended that you": '为了确保不丢失任何数据，建议',
    'download your layout as JSON': '将布局下载为 JSON',
    'The requested layout does not exist.': '请求的布局不存在。',

    // —— 页脚 ——
    'changelog': '更新日志',
    'and contributors': '贡献者',
    'LICENSE': '许可证',
    'All rights reserved. (': '保留所有权利（',
    'Copyright © 2013-2018 — Ian Prest (': '版权所有 © 2013-2018 — Ian Prest（',
    'Help & keyboard shortcuts': '帮助与快捷键',
    'Found a bug?': '发现 Bug？',
    'Code hosted on GitHub': '代码托管于 GitHub',

    // —— 对话框（帮助 / 选项 / 已保存布局 / 预览） ——
    'How to use keyboard-layout-editor.com': '如何使用 keyboard-layout-editor.com',
    'OK': '确定',
    'Cancel': '取消',
    'Saved Layouts': '已保存的布局',
    'Name': '名称',
    'Date': '日期',
    'No saved layouts.': '暂无已保存的布局。',
    'No starred layouts.': '暂无收藏的布局。',
    'Delete': '删除',
    'View on GitHub': '在 GitHub 查看',
    'Load': '加载',
    'About This Keyboard Layout': '关于此键盘布局',
    'Editor Step Sizes:': '编辑器步长：',
    'Move Step:': '移动步长：',
    'Size Step:': '尺寸步长：',
    'Rotate Step:': '旋转步长：',
    'units': '单位',
    'degrees': '度',

    // —— 提示气泡（data-hint） ——
    'Sign in to save your layouts.': '登录后即可保存布局。',
    'Specify a top-left legend for the keycap.': '设置键帽左上角的字符。',
    'Specify a top-center legend for the keycap.': '设置键帽顶部居中的字符。',
    'Specify a top-right legend for the keycap.': '设置键帽右上角的字符。',
    'Specify a center-left legend for the keycap.': '设置键帽左侧居中的字符。',
    'Specify a center legend for the keycap.': '设置键帽正中央的字符。',
    'Specify a center-right legend for the keycap.': '设置键帽右侧居中的字符。',
    'Specify a bottom-left legend for the keycap.': '设置键帽左下角的字符。',
    'Specify a bottom-center legend for the keycap.': '设置键帽底部居中的字符。',
    'Specify a bottom-right legend for the keycap.': '设置键帽右下角的字符。',
    'Specify a front-left legend for the keycap.': '设置键帽前侧左边的字符（侧刻）。',
    'Specify a front-center legend for the keycap.': '设置键帽前侧居中的字符（侧刻）。',
    'Specify a front-right legend for the keycap.': '设置键帽前侧右边的字符（侧刻）。',
    'Specify the size for the keycap legends. Setting this value will change the size of all legends, and will replace any existing size overrides.':
      '设置键帽字符的大小。修改后会统一改变所有字符的大小，并覆盖此前单独设置过的字号。',
    'Specify the color to use for the legend text on the selected keycaps.  Setting this value will change the color of all legends, and will replace any existing color overrides.':
      '设置所选键帽字符的颜色。修改后会统一改变所有字符的颜色，并覆盖此前单独设置过的颜色。',
    'Swap the text and keycap colors.': '互换字符颜色与键帽颜色。',
    'Specify the color to use for the background of the selected keycaps.': '设置所选键帽的底色。',
    'Specify the primary and secondary widths for the keycap. The secondary width is used to specify the size of non-rectangular or stepped keys.':
      '设置键帽的主宽度和副宽度。副宽度用于表示非矩形或阶梯形按键的尺寸。',
    'Swap the primary & secondary sizes (affects legend positioning on oddly shaped keys).':
      '互换主、副尺寸（会影响异形键上字符的定位）。',
    'Specify the primary and secondary heights for the keycap. The secondary height is used to specify the size of non-rectangular or stepped keys.':
      '设置键帽的主高度和副高度。副高度用于表示非矩形或阶梯形按键的尺寸。',
    'Specify the X position of the keycap. An X-offset can also be specified to indicate how non-rectangular keys should be displayed.':
      '设置键帽的 X 坐标。还可以指定 X 偏移量，用来表示非矩形按键的显示方式。',
    'Specify the Y position of the keycap. A Y-offset can also be specified to indicate how non-rectangular keys should be displayed.':
      '设置键帽的 Y 坐标。还可以指定 Y 偏移量，用来表示非矩形按键的显示方式。',
    'Specify the angle (in degrees) by which to rotate the keycaps, and the x & y coordinates of the center of rotation.':
      '设置键帽的旋转角度（单位：度），以及旋转中心的 x、y 坐标。',
    "Specify the profile and (optionally) the row-number of the selected keys, e.g., 'DCS R1', 'DSA', 'DSA SPACE', etc.  Supported profiles: • SA, DSA, DCS, OEM, CHICKLET, FLAT  Supported rows: • R1, R2, R3, R4, R5, SPACE":
      "设置所选按键的键帽高度轮廓以及（可选的）行号，例如 'DCS R1'、'DSA'、'DSA SPACE' 等。 支持的轮廓：• SA、DSA、DCS、OEM、CHICKLET、FLAT 支持的行号：• R1、R2、R3、R4、R5、SPACE",
    'Specify the mount style of switch for this key.': '设置此按键的轴座类型。',
    'Specify the brand of key switch for this key.': '设置此按键的轴体品牌。',
    'Specify the type of key switch for this key.': '设置此按键的轴体类型。',
    'Specify whether the selected keys should be rendered slightly transparently; this is useful to draw attention to the other, non-ghosted keycaps.':
      '设置所选按键是否以半透明方式显示；适合用来突出其他未虚化的键帽。',
    "Specify whether the selected keys are 'stepped', i.e., part of the key is at a lower height than the rest.  The secondary 'width' indicates the width of the stepped part.":
      '设置所选按键是否为「阶梯键」，即按键的一部分低于其余部分。副「宽度」用来表示阶梯部分的宽度。',
    "Specifies that the selected keys are 'homing' keys, which help the user find the home-row by touch alone.":
      '将所选按键标记为「定位键」，盲打时可以仅靠触感找到基准行。',
    "Specifies that the selected keys are to be treated as 'decals', i.e., purely decorative additions to the layout.":
      '将所选按键设为「水贴」（decal），即仅作装饰、没有键帽立体边框的图形。',
    'Specify the background color for the keyboard.': '设置键盘的背景颜色。',
    'Specify the background texture for the keyboard.': '设置键盘的背景纹理。',
    'Specify the corner radii for this keyboard, in CSS3 format.  Some examples: • 20px /*all corners rounded equally*/ • 10px 10px 10px 10px /*ditto, but less rounding*/ • 10px 10px 10px 10px / 20px 20px 20px 20px • 40% / 20px • 30px 30px / 40%':
      '以 CSS3 格式设置键盘的圆角半径。 示例：• 20px /*四角圆角相同*/ • 10px 10px 10px 10px /*同上，但圆角更小*/ • 10px 10px 10px 10px / 20px 20px 20px 20px • 40% / 20px • 30px 30px / 40%',
    'Specify the name of this keyboard layout.': '设置此键盘布局的名称。',
    'Specify the author of this keyboard layout.': '设置此键盘布局的作者。',
    'Specify the default mount style of switch for this keyboard layout.': '设置此键盘布局的默认轴座类型。',
    'Specify the default brand of key switch for this keyboard layout.': '设置此键盘布局的默认轴体品牌。',
    'Specify the default type of key switch for this keyboard layout.': '设置此键盘布局的默认轴体类型。',
    'Specify if the switches are PCB mounted.': '设置轴体是否直接焊接在 PCB 上。',
    'Specify if the switches are plate mounted.': '设置轴体是否安装在定位板上。',
    'Specify any additional notes about this keyboard layout, e.g., links to manufacturers, colors used, additional credits, etc.  GitHub-Flavored Markdown is supported for rich formatting.':
      '填写关于此键盘布局的补充说明，例如厂商链接、使用的配色、致谢等。支持 GitHub Flavored Markdown 富文本格式。',
    'Convert decals back into normal keys.': '将水贴转换回普通按键。',
    'Move the legends in the From spot to the To spot.': '把「从」位置的字符移动到「到」位置。',
    'Controls the step size when moving keys around the keyboard layout.': '控制移动按键时的步长。',
    'Controls the step size when resizing keys in the keyboard layout.': '控制调整按键尺寸时的步长。',
    'Controls the step size when rotating keys in the keyboard layout.': '控制旋转按键时的步长。',
    'Error: Invalid HTML in legend field.': '错误：字符输入框中的 HTML 无效。',
    'Remove all the legends from all the keys. Does not remove decals.': '移除所有按键上的全部字符（不会移除水贴）。',
    'Remove the legends from all the Alphabetical keys.': '移除所有字母键上的字符。',
    'Remove the legends from all the Number keys.': '移除所有数字键上的字符。',
    'Remove the legends from all the Punctuation keys.': '移除所有标点键上的字符。',
    'Remove the legends from all the Function keys.': '移除所有功能键（F1–F12 等）上的字符。',
    'Remove the special legends, like FontAwesome, WebFont, images, etc, and anything between them in the same slot.':
      '移除特殊字符（如 FontAwesome、WebFont、图片等），以及同一位置中它们之间的内容。',
    'Remove the legends from (almost) all the other keys except decals.': '移除除水贴外（几乎）所有其他按键上的字符。',
    'Remove the legends from all the Decals.': '移除所有水贴上的字符。',

    // —— 配色样本 / 字符选择器的说明（悬停在“更多信息”上显示） ——
    'This is the set of all printable \'named\' character entities supported by HTML.': 'HTML 支持的全部可打印「命名」字符实体。',
    'This is a selection of various \'combining\' characters superimposed on top of a small circle or rectangle, as commonly seen on foreign-language keyboards.':
      '一组常见的「组合用」附加符号，叠加在小圆圈或矩形之上，常见于外文键盘。',
    'Font Awesome is a large collection of general-purpose scalable vector icons.': 'Font Awesome 是一套庞大的通用可缩放矢量图标库。',
    'A selection of commonly used glyphs for keyboards.  All logos are trademarks of their respective owners.':
      '一组常用于键盘的字形。所有标志均为其各自所有者的商标。',
    'This is a custom palette generated from existing colors in the keyboard layout.': '根据当前键盘布局中已有的颜色生成的自定义配色。',
    'This list will show any glyphs defined in your layout\'s \'Custom Styles\' tab.  See the Commodore VIC-20 sample layout for an example.':
      '这里会列出你在布局「自定义样式」标签页中定义的所有字形。示例可参考 Commodore VIC-20 示例布局。',
    'These are representations of the different keycap colors available from GMK / UniqeyPlastics.  The colors were sampled from sample keycaps using an X-Rite ColorMunki photospectrometer, and converted to sRGB (D65) using the formulas on Bruce Lindbloom\'s website.  The representations you see here will only be accurate if your monitor is properly calibrated to display sRGB colors.':
      '这里展示的是 GMK / UniqeyPlastics 提供的各种键帽颜色的近似色。颜色是用 X-Rite ColorMunki 分光光度计从键帽样品上采集的，并按 Bruce Lindbloom 网站上的公式转换为 sRGB (D65)。只有显示器经过正确的 sRGB 校准，这里显示的颜色才准确。',
    'These are representations of the different ABS plastic colors available for order through Signature Plastics.  The colors were sampled from color-chips using an X-Rite ColorMunki photospectrometer, and converted to sRGB (D65) using the formulas on Bruce Lindbloom\'s website.  The representations you see here will only be accurate if your monitor is properly calibrated to display sRGB colors.':
      '这里展示的是可通过 Signature Plastics 订购的各种 ABS 塑料颜色的近似色。颜色是用 X-Rite ColorMunki 分光光度计从色卡上采集的，并按 Bruce Lindbloom 网站上的公式转换为 sRGB (D65)。只有显示器经过正确的 sRGB 校准，这里显示的颜色才准确。',
    'These are representations of the different PBT plastic colors available for order through Signature Plastics.  Unless noted, the colors were sampled from color-chips using an X-Rite ColorMunki photospectrometer, and converted to sRGB (D65) using the formulas on Bruce Lindbloom\'s website.  The representations you see here will only be accurate if your monitor is properly calibrated to display sRGB colors.':
      '这里展示的是可通过 Signature Plastics 订购的各种 PBT 塑料颜色的近似色。除非另有说明，颜色是用 X-Rite ColorMunki 分光光度计从色卡上采集的，并按 Bruce Lindbloom 网站上的公式转换为 sRGB (D65)。只有显示器经过正确的 sRGB 校准，这里显示的颜色才准确。',
    'These are the 21 colors and their RGB codes, taken from the HTML code of the shop pages.': '这 21 种颜色及其 RGB 代码取自其商店页面的 HTML 代码。'
  };

  /* ============================================================
   * 2. 片段 / 句式规则：处理带插值、后缀或被拆开的文字
   * ============================================================ */
  const PHRASES = [
    // 汇总页：“Title: xxx”“Author: xxx”（xxx 是用户内容，原样保留）
    [/^Title:\s*(.*)$/i, (m, v) => '标题：' + v],
    [/^Author:\s*(.*)$/i, (m, v) => '作者：' + v],
    // 保存失败 / 登录失败，冒号后带原因
    [/^There was an error saving your layout on the server:\s*(.*)$/i, (m, v) => '保存布局到服务器时出错：' + v],
    [/^An error occurred during login:\s*(.*)$/i, (m, v) => '登录时出错：' + v],
    // 页脚版本行：“Keyboard Layout Editor v0.15 (”
    [/^Keyboard Layout Editor v([\d.]+)\s*\($/i, (m, v) => '键盘布局编辑器 v' + v + '（'],
    // 轴体下拉项的后缀：“Cherry MX Mount (default)”
    [/\s*\(default\)$/i, '（默认）'],
    // 轴体手感：“AULA Blue, clicky, 50 cN”
    [/,\s*clicky\b/i, '，有声段落'],
    [/,\s*linear\b/i, '，线性'],
    [/,\s*tactile\b/i, '，段落'],
    // 汇总表行：“Decal 14 x 5” / “1 x 1 (#cccccc)”
    [/^Decal\s+([\d.]+)\s*x\s*([\d.]+)$/i, (m, w, h) => '水贴 ' + w + ' × ' + h],
    [/^([\d.]+)\s*x\s*([\d.]+)\s*(.*?)\s*\((#[0-9a-f]+)\)$/i,
      (m, w, h, name, hex) => w + ' × ' + h + (name ? ' ' + name : '') + '（' + hex + '）']
  ];

  // 单独成节点的标点（页脚、保存成功提示里被 <a> 拆开）
  const PUNCT = { '(': '（', ')': '）', '.': '。' };

  /* ============================================================
   * 3. 整块替换的内容：被行内标签拆散的整段说明
   * ============================================================ */
  // 帮助对话框正文（标题栏和底部按钮由 Angular 绑定，保留原元素不动）
  const ZH_HELP_BODY = `
    <h5>入门：</h5>
    <ul>
      <li>先从页面顶部的下拉菜单载入一个预设布局试试。</li>
      <ul>
        <li><em>标准布局</em>：适合作为自定义修改的起点。</li>
        <li><em>复杂示例</em>：向你展示编辑器能做到什么，以及一些超酷的用户作品！</li>
      </ul>
      <li>在编辑器中点击某个按键即可选中它，然后在右侧的属性编辑表单里修改各项属性。</li>
      <li>按住 CTRL 点击可以选中多个按键；按住 SHIFT 点击可以扩展当前选区。也可以按住鼠标拖出一个选框，把要选的按键框进去。</li>
      <li>试试键盘快捷键（见下方）；用它们修改各种属性会快得多。</li>
      <li>点击工具栏上的「保存」按钮可以把布局保存到服务器。</li>
      <li>把页面顶部的「永久链接」加入浏览器书签，就可以把布局保存在本地。</li>
    </ul>

    <h5>全局快捷键：</h5>
    <dl class='dl-horizontal'>
      <dt><kbd>F1</kbd> / <kbd>?</kbd></dt><dd>显示此帮助对话框</dd>
      <dt><kbd>F7</kbd></dt><dd>显示「选项」对话框</dd>
      <dt><kbd>Ctrl&ndash;S</kbd></dt><dd>保存布局（到服务器）</dd>
    </dl>

    <h5>编辑器快捷键（需要编辑器处于输入焦点）：</h5>
    <dl class='dl-horizontal' style='float:left;width:50%;'>
      <dt><kbd>↑↓←→</kbd></dt><dd>移动选中的按键</dd>
      <dt><kbd>Shift&ndash;↑↓←→</kbd></dt><dd>调整选中按键的尺寸</dd>
      <dt><kbd>Ctrl&ndash;↑↓←→</kbd></dt><dd>移动选中按键的旋转中心</dd>
      <dt><kbd>PgUp</kbd> / <kbd>PgDn</kbd></dt><dd>改变选中按键的旋转角度</dd>
      <dt><kbd>Ins</kbd></dt><dd>添加一个新按键</dd>
      <dt><kbd>Del</kbd></dt><dd>删除选中的按键</dd>
      <dt><kbd>F2</kbd></dt><dd>编辑选中按键的文字</dd>
    </dl>
    <dl class='dl-horizontal' style='float:left;width:50%;'>
      <dt><kbd>Ctrl&ndash;A</kbd> / <kbd>Esc</kbd></dt><dd>全选 / 取消选中所有按键</dd>
      <dt><kbd>J</kbd> / <kbd>K</kbd></dt><dd>选择编辑器中的上一个 / 下一个按键</dd>
      <dt><kbd>Ctrl&ndash;Z</kbd></dt><dd>撤销</dd>
      <dt><kbd>Ctrl&ndash;Shift&ndash;Z</kbd> 或 <kbd>Ctrl&ndash;Y</kbd></dt><dd>重做</dd>
      <dt><kbd>Ctrl&ndash;X</kbd> 或 <kbd>Shift&ndash;Del</kbd></dt><dd>剪切选中的按键</dd>
      <dt><kbd>Ctrl&ndash;C</kbd> 或 <kbd>Ctrl&ndash;Ins</kbd></dt><dd>复制选中的按键</dd>
      <dt><kbd>Ctrl&ndash;V</kbd> 或 <kbd>Shift&ndash;Ins</kbd></dt><dd>粘贴剪贴板中的按键</dd>
    </dl>
    <p>&nbsp;</p>
  `;

  // 默认布局空白处的那段入门说明（只是显示层面的替换，不改布局数据，也不影响导出）
  const ZH_GETTING_STARTED = `
    <h5><b>欢迎使用 Keyboard-Layout-Editor.com</b></h5>
    <p>Keyboard-layout-editor.com 是一个在线编辑键盘布局的网页应用，也就是编辑每个实体按键的位置和外观。</p>
    <p>先从菜单栏的预设和示例开始探索，了解一下它能做到什么。准备好设计自己的键盘后，载入任意一个预设并开始定制吧！一些小提示：</p>
    <ul>
      <li>选中的按键可以在 <i>属性</i> 标签页中修改。</li>
      <li><i>键盘属性</i> 标签页可以编辑键盘背景和键盘元数据。</li>
      <li><i>自定义样式</i> 标签页可以编写高级 CSS 样式规则。</li>
      <li>别忘了 <i>配色样本</i> 和 <i>字符选择器</i> 这两个菜单项！它们分别让你方便地取用颜色和符号字符。</li>
      <li>可用的键盘快捷键非常多；按 '?' 或 'F1' 查看完整列表。</li>
    </ul>
    <p>准备好保存布局时，只需用你的 <a href='https://www.github.com'>GitHub</a> 账号「登录」，再点击 <i>保存</i> 按钮。布局会保存在一条 GitHub Gist 中。</p>
    <p>祝你玩得开心！</p>
  `;

  /* ============================================================
   * 4. 不翻译的区域：键盘画布（键位字符是用户内容）、编辑器、代码等
   * ============================================================ */
  const IGNORE_SELECTOR = [
    'script', 'style', 'noscript', 'template', 'textarea', 'code', 'pre', 'kbd', 'samp',
    'canvas', 'iframe', 'title', 'svg',
    '.no-zh', '[data-no-zh]',
    '#keyboard', '#keyboard-bg', '.key', '.keylabel',
    '.ace_editor', '.ace_text-layer',
    '[contenteditable="true"]'
  ].join(',');

  const ATTRS = ['placeholder', 'title', 'aria-label', 'data-hint'];

  /* ============================================================
   * 5. 翻译核心逻辑
   * ============================================================ */
  const normKey = (s) => s.replace(/\s+/g, ' ').trim().toLowerCase();

  const LOOKUP = Object.create(null);
  Object.keys(DICT).forEach((k) => { LOOKUP[normKey(k)] = DICT[k]; });

  const textDone = new WeakMap();  // 文本节点 -> 我们写入的译文，用于防循环
  const attrDone = new WeakMap();  // 元素 -> Map(属性名 -> 我们写入的译文)

  function translateValue(raw) {
    // 返回译文；不需要翻译则返回 null
    const core = raw.replace(/\s+/g, ' ').trim();
    if (!core) return null;

    const lead = raw.match(/^\s*/)[0];
    const tail = raw.match(/\s*$/)[0];

    if (Object.prototype.hasOwnProperty.call(PUNCT, core)) {
      return lead + PUNCT[core] + tail;
    }
    if (!/[A-Za-z]/.test(core)) return null;

    const key = core.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(LOOKUP, key)) {
      return lead + LOOKUP[key] + tail;
    }
    for (let i = 0; i < PHRASES.length; i++) {
      const re = PHRASES[i][0];
      const rep = PHRASES[i][1];
      if (re.test(core)) {
        re.lastIndex = 0;
        const out = core.replace(re, rep);
        re.lastIndex = 0;
        if (typeof out === 'string' && out !== core) return lead + out + tail;
      }
    }
    return null;
  }

  function handleText(node) {
    let raw;
    try { raw = node.nodeValue; } catch (e) { return; }
    if (!raw) return;
    if (textDone.get(node) === raw) return;           // 已是我们写过的译文
    const parent = node.parentElement;
    if (parent && parent.closest && parent.closest(IGNORE_SELECTOR)) return;

    const out = translateValue(raw);
    if (out !== null && out !== raw) {
      textDone.set(node, out);
      node.nodeValue = out;
    }
  }

  function handleAttr(el, name) {
    if (!el || el.nodeType !== 1) return;
    let v;
    try { v = el.getAttribute(name); } catch (e) { return; }
    if (!v) return;
    let map = attrDone.get(el);
    if (map && map.get(name) === v) return;            // 已处理过
    if (el.closest && el.closest('script,style,noscript,.no-zh,[data-no-zh]')) return;

    const core = v.replace(/\s+/g, ' ').trim();
    let out = null;
    if (Object.prototype.hasOwnProperty.call(LOOKUP, core.toLowerCase())) out = LOOKUP[core.toLowerCase()];
    else {
      for (let i = 0; i < PHRASES.length; i++) {
        const re = PHRASES[i][0], rep = PHRASES[i][1];
        if (re.test(core)) {
          re.lastIndex = 0;
          const r = core.replace(re, rep);
          re.lastIndex = 0;
          if (typeof r === 'string' && r !== core) { out = r; break; }
        }
      }
    }
    if (out !== null && out !== v) {
      if (!map) { map = new Map(); attrDone.set(el, map); }
      map.set(name, out);
      el.setAttribute(name, out);
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { handleText(root); return; }
    if (root.nodeType !== 1) return;                   // 只处理元素与文本
    if (root.matches && root.matches(IGNORE_SELECTOR)) return;

    // 根元素自身的属性
    for (let i = 0; i < ATTRS.length; i++) handleAttr(root, ATTRS[i]);

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
      {
        acceptNode(n) {
          if (n.nodeType === 1) {
            if (n.matches(IGNORE_SELECTOR)) return NodeFilter.FILTER_REJECT;
            for (let i = 0; i < ATTRS.length; i++) handleAttr(n, ATTRS[i]);
            return NodeFilter.FILTER_SKIP;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );
    let n;
    while ((n = walker.nextNode())) handleText(n);
  }

  /* ============================================================
   * 6. 整块替换：帮助对话框 + 默认布局的入门说明
   * ============================================================ */
  function applyBlocks() {
    // 帮助对话框：标题命中（英文或已译的中文）就替换正文
    try {
      const bodies = document.querySelectorAll('.modal-content .modal-body');
      for (let i = 0; i < bodies.length; i++) {
        const body = bodies[i];
        if (body.getAttribute('data-kle-zh') === '1') continue;
        const titleEl = body.parentElement && body.parentElement.querySelector('.modal-title');
        if (!titleEl) continue;
        const t = (titleEl.textContent || '').trim();
        if (t === 'How to use keyboard-layout-editor.com' || t === '如何使用 keyboard-layout-editor.com') {
          body.setAttribute('data-kle-zh', '1');
          body.innerHTML = ZH_HELP_BODY;
        }
      }
    } catch (e) { /* ignore */ }

    // 默认布局里的入门说明（只在空链接首屏出现，属于页面自带内容）
    try {
      const h5 = document.querySelector('#keyboard-bg .keylabel h5');
      if (h5 && /Getting Started with Keyboard-Layout-Editor\.com/i.test(h5.textContent || '')) {
        const holder = h5.parentElement;
        if (holder && holder.getAttribute('data-kle-zh') !== '1') {
          holder.setAttribute('data-kle-zh', '1');
          holder.innerHTML = ZH_GETTING_STARTED;
        }
      }
    } catch (e) { /* ignore */ }
  }

  /* ============================================================
   * 7. window.confirm / onbeforeunload 文案（Angular 代码里写死的提示）
   * ============================================================ */
  const CONFIRM_PAIRS = [
    ['This layout is owned by a different user.', '此布局属于其他用户。'],
    ['Did you want create your own fork of this layout?', '是否要创建属于自己的布局副本（Fork）？'],
    ["You have made changes to the layout that are not saved.  You can save your layout to the server by clicking the 'Save' button.  You can also save your layout locally by bookmarking the 'Permalink' in the application bar.",
      '你对布局所做的修改尚未保存。可以点击工具栏上的「保存」按钮保存到服务器，也可以把顶部栏的「永久链接」加入书签，把布局保存在本地。'],
    ['Are you sure you want to navigate away?', '确定要离开此页面吗？'],
    ['Are you sure you want to delete this layout?', '确定要删除这个布局吗？']
  ];

  const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const CONFIRM_RULES = CONFIRM_PAIRS.map((pair) => [
    new RegExp(escapeRe(pair[0]).replace(/\s+/g, '\\s+'), 'g'),
    pair[1]
  ]);

  function zhMessage(msg) {
    if (typeof msg !== 'string' || !msg) return msg;
    let out = msg;
    for (let i = 0; i < CONFIRM_RULES.length; i++) out = out.replace(CONFIRM_RULES[i][0], CONFIRM_RULES[i][1]);
    return out;
  }

  function patchDialogs() {
    // 优先改页面真实 window（油猴沙箱里 window 可能是代理对象）
    let W = window;
    try {
      if (typeof unsafeWindow !== 'undefined' && unsafeWindow) W = unsafeWindow;
    } catch (e) { /* ignore */ }

    try {
      const rawConfirm = W.confirm;
      if (typeof rawConfirm === 'function' && !rawConfirm.__kleZh) {
        const wrapped = function (message) { return rawConfirm.call(W, zhMessage(message)); };
        wrapped.__kleZh = true;
        W.confirm = wrapped;
      }
    } catch (e) { /* ignore */ }

    try {
      const rawBeforeUnload = W.onbeforeunload;
      if (typeof rawBeforeUnload === 'function' && !rawBeforeUnload.__kleZh) {
        const wrapped = function (e) {
          const r = rawBeforeUnload.call(this, e);
          return typeof r === 'string' ? zhMessage(r) : r;
        };
        wrapped.__kleZh = true;
        W.onbeforeunload = wrapped;
      }
    } catch (e) { /* ignore */ }
  }

  /* ============================================================
   * 8. 首次扫描 + 监听 Angular 动态渲染
   * ============================================================ */
  function scanAll() {
    if (document.body) walk(document.body);
    applyBlocks();
  }

  try { document.title = '键盘布局编辑器'; } catch (e) { /* ignore */ }

  patchDialogs();
  scanAll();
  // Angular 控制器在 DOMContentLoaded 时才注册 onbeforeunload，晚一拍再补一次
  setTimeout(() => { patchDialogs(); scanAll(); }, 300);

  const observer = new MutationObserver((records) => {
    for (let i = 0; i < records.length; i++) {
      const rec = records[i];
      if (rec.type === 'childList') {
        let touched = false;
        for (let j = 0; j < rec.addedNodes.length; j++) {
          const n = rec.addedNodes[j];
          if (n.nodeType === 1 || n.nodeType === 3) { walk(n); touched = true; }
        }
        if (touched) applyBlocks();
      } else if (rec.type === 'characterData') {
        handleText(rec.target);
      } else if (rec.type === 'attributes') {
        handleAttr(rec.target, rec.attributeName);
      }
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRS
  });
})();
