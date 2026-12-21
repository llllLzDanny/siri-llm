&lt;p align=&quot;center&quot;&gt;
  &lt;img src=&quot;icons/siri-llm.png&quot; width=&quot;180&quot; alt=&quot;Siri 大模型图标&quot;&gt;
&lt;/p&gt;

&lt;h1 align=&quot;center&quot;&gt;Siri 大模型&lt;/h1&gt;

&lt;p align=&quot;center&quot;&gt;
  &lt;a href=&quot;https://t.me/SurgeCommunity&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/Surge-%E6%94%AF%E6%8C%81-orange?style=flat-square&quot; alt=&quot;Surge&quot;&gt;&lt;/a&gt;
  &lt;a href=&quot;https://t.me/Loon0x00&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/Loon-%E6%94%AF%E6%8C%81-blue?style=flat-square&quot; alt=&quot;Loon&quot;&gt;&lt;/a&gt;
  &lt;a href=&quot;https://t.me/egern_app&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/Egern-%E6%94%AF%E6%8C%81-0d9488?style=flat-square&quot; alt=&quot;Egern&quot;&gt;&lt;/a&gt;
  &lt;a href=&quot;https://t.me/QuanXApp&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/Quantumult%20X-%E6%94%AF%E6%8C%81-brightgreen?style=flat-square&quot; alt=&quot;Quantumult X&quot;&gt;&lt;/a&gt;
  &lt;a href=&quot;https://t.me/StashFans&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/Stash-%E6%94%AF%E6%8C%81-purple?style=flat-square&quot; alt=&quot;Stash&quot;&gt;&lt;/a&gt;
  &lt;a href=&quot;https://t.me/ShadowrocketApp&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/Shadowrocket-%E6%94%AF%E6%8C%81-red?style=flat-square&quot; alt=&quot;Shadowrocket&quot;&gt;&lt;/a&gt;
  &lt;a href=&quot;https://github.com/concord-net/FlClash&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/FlClash-%E6%94%AF%E6%8C%81-0ea5e9?style=flat-square&quot; alt=&quot;FlClash&quot;&gt;&lt;/a&gt;
&lt;/p&gt;

&lt;p align=&quot;center&quot;&gt;&lt;strong&gt;简体中文&lt;/strong&gt; · &lt;a href=&quot;README.en.md&quot;&gt;English&lt;/a&gt;&lt;/p&gt;

> 上游项目：[SirilLM/siri-llm](https://github.com/SirilLM/siri-llm)（作者：baby）。本分支在此基础上新增 **FlClash 桌面端模块部署支持** 与 **OpenCode Go 内置服务商支持**。

Surge、Loon、Quantumult X、Stash、Shadowrocket、**FlClash** 通用：把 Siri 的通用问答和画图改成用你自己的大模型，不需要服务器。

写作工具的「撰写」和视觉智能也一并接管，每一项都能单独开关，关掉的原样交给千问。
支持 Grok、Claude、GPT、Gemini、DeepSeek、**OpenCode Go**，以及 OpenAI 兼容和 Claude 格式的中转，还能添加自己的服务商。
Grok、ChatGPT、Gemini、Claude、DeepSeek，以及 Responses、Claude 格式的中转可以打开联网搜索，回答附来源卡片。
Gemini、ChatGPT 和 Grok 可以基于你发来的照片或刚画的图改图。

## 本分支新增

### 1. FlClash 桌面端支持（通用 `.sgmodule`）

FlClash 与 Surge 共用同一份 `Siri.LLM.sgmodule`，无需单独维护另一套模块格式。在电脑端 FlClash 中导入模块、开启 HTTP 解密（MITM）并将 CA 证书设为系统级信任后，即可直接接管 Siri、写作工具与视觉智能请求。详细步骤见下方 [FlClash 部署与 HTTP 解密（MITM）教程](#flclash-部署与-http-解密mitm教程)。

### 2. OpenCode Go 内置服务商支持

- 新增内置 `Provider`: `opencode-go`（不区分大小写，也支持别名 `opencodego`、`opencode_go`、`opencode go`）。
- 统一接入 OpenCode Go 官方 OpenAI Chat Completions 网关（`https://opencode.ai/inference/go/openai/v1`），兼容全部 Go 文本模型（Console 服务端自动完成跨协议转换）。
- 模型列表自动拉取官方目录 `https://opencode.ai/inference/go/v1/models`，过滤 `decision` 与 `embedding` 等非对话模型，并自动提取 `capabilities.reasoning.effort` 思考档位供设置面板展示。
- 对话请求自动附带 `x-opencode-session` 会话头（复用 Siri 会话 ID），配合自定义 `User-Agent`，满足 OpenCode Go 路由与提示词缓存优化要求。
- 纯文本模型（如 `deepseek-v4-pro`、`glm-5.3`）自动关闭识图，其余多模态模型正常支持看图。

#### OpenCode Go 快速配置

| 参数 | 说明 |
| --- | --- |
| `Provider` | 填 `opencode-go` |
| `OpenCodeGoKey` | OpenCode Console 创建的 API Key（如 `oc_sk_...`，自动去除多余的 `Bearer ` 前缀） |
| `OpenCodeGoModel` | 默认 `deepseek-v4.1-flash`，可按需切换为 `glm-5.3`、`kimi-k3.1-pro`、`gpt-6-luna`、`claude-haiku-5-5`、`hy4-flash` 等 Go 对话模型 |
| `ThinkingLevel` | 可选，留空沿用上游默认；支持 `low` / `medium` / `high` / `xhigh` / `max` 等（写入 `reasoning_effort`） |

> 注意：OpenCode Go 订阅主要用于编码代理类流量，部分模型受 Console Privacy 区域设置影响；当前版本尚未接入 `/inference/go/v1/usage` 余额查询接口，且默认 `openai` 格式下不支持服务端联网搜索与原生画图。如需 Anthropic / Responses 原生接口能力，也可在设置面板通过「自定义服务商」指向 `https://opencode.ai/inference/go/anthropic/v1` 或 `https://opencode.ai/inference/go/openai/v1`。

## 打开设置面板

- **iOS / iPadOS**：装好并开启 MITM 后，打开「设置 → 千问 → 反馈与申诉」，浏览器会直接打开设置面板。
- **macOS（FlClash 等桌面端）**：直接在浏览器打开 `https://oauth2-open.qianwen.com/gateway/oauth/banned` 即可进入设置面板。

模型、密钥、提示词和每一项开关都在里面改，Surge、Loon、Stash、FlClash 也可以在模块 / 插件 / 覆写参数里填。

## 安装

先开启 MITM（HTTP 解密）并信任 CA 证书，再按你用的工具安装。

> 以下安装链接已指向本分支仓库 `llllLzDanny/siri-llm`；若你再次 Fork，请替换为自己的用户名和仓库名，并重新执行 `SCRIPT_BASE=<你的 raw dist 前缀> npm run build`。

### Surge / Egern / FlClash 模块（通用）

```text
https://raw.githubusercontent.com/llllLzDanny/siri-llm/main/Siri.LLM.sgmodule
```

### Loon 插件

```text
https://raw.githubusercontent.com/llllLzDanny/siri-llm/main/Siri.LLM.lpx
```

### Quantumult X 远程重写

```text
https://raw.githubusercontent.com/llllLzDanny/siri-llm/main/Siri.LLM.quanx.conf
```

### Stash 覆写

```text
https://raw.githubusercontent.com/llllLzDanny/siri-llm/main/Siri.LLM.stoverride
```

覆写参数需要 Stash 5.0 及以上。

### Shadowrocket 模块

```text
https://raw.githubusercontent.com/llllLzDanny/siri-llm/main/Siri.LLM.shadowrocket.sgmodule
```

脚本用 WebView 引擎，需要 Shadowrocket 2.2.78 及以上。

Surge 和 Stash 的脚本默认一天更新一次，想马上用新版，在工具里手动更新。

## FlClash 部署与 HTTP 解密（MITM）教程

以下以 macOS 版 FlClash 为例。

### 第一步：确保 FlClash 核心运行并导入模块

1. 打开 FlClash，确认代理核心已启动（FlClash 添加、编辑或更新 MITM 模块需要核心处于运行状态）。
2. 进入 FlClash 的 **MITM / 模块** 页面，选择添加远程模块或导入本地文件：
   - **远程订阅**：填入 `https://raw.githubusercontent.com/llllLzDanny/siri-llm/main/Siri.LLM.sgmodule`（与 Surge 共用同一份）。
   - **本地导入**：直接选择仓库根目录的 `Siri.LLM.sgmodule`（若本地离线使用，请同时确保模块内的脚本路径可访问，建议仍使用 GitHub Raw 地址）。
3. 启用该模块。如果模块声明了脚本并弹出确认提示，请点击同意启用。

### 第二步：开启 HTTP 解密（MITM）

1. 在 FlClash 的 **MITM / HTTP 解密** 设置中打开总开关。
2. 生成或导出 FlClash 的 **CA 根证书**（如 `.pem` / `.crt` / `.cer`）。
3. 确认模块注入的以下三个目标域名均已生效在 MITM 解密列表中（`Siri.LLM.sgmodule` 默认已通过 `[MITM]` 声明）：
   - `prod-yabuli.qianwen.com`（Siri 对话与写作工具）
   - `oauth2-open.qianwen.com`（设置面板与账号名）
   - `yabuli-sh-prod.oss-cn-shanghai.aliyuncs.com`（本地生成图片）
4. 开启 **TUN 模式** 或 **系统代理**，确保 Siri / 浏览器流量经过 FlClash。

### 第三步：安装并信任 CA 证书

#### macOS（重要：必须信任到「系统」级）

在 macOS 上，如果只把证书信任在「登录」钥匙串（用户级），Siri 会报「千问不可用」且设置面板请求统计始终为 0。因为实际发起请求的系统扩展 `BlackPowderInferenceExtension` 以系统账户 `_modelmanagerd` 运行，只识别**系统级**信任。

建议直接用终端命令导入并设为系统级信任（需要输入管理员密码）：

```bash
# 1. 如果尚未导出证书文件，先从「登录」钥匙串导出（把「证书名」换成 FlClash 证书实际名称）
security find-certificate -c "证书名" -p ~/Library/Keychains/login.keychain-db > ~/flclash-ca.pem

# 2. 如果已直接从 FlClash 导出了 ca.pem / ca.crt，直接执行下面这条添加到系统钥匙串并信任
sudo security add-trusted-cert -d -r trustRoot -k /Library/Keychains/System.keychain ~/flclash-ca.pem

# 3. 校验是否已进入系统级信任列表（能看到该证书即成功）
security dump-trust-settings -d
```

- 也可以在 FlClash 导出证书后，双击打开「钥匙串访问」→ 选择左侧「**系统**」钥匙串 → 拖入证书。**注意**：部分 macOS 系统版本在图形界面里给「系统」钥匙串点「始终信任」仍会写进用户级，若不生效请以上述 `sudo security add-trusted-cert` 命令为准。
- 不用时可撤销系统级信任：

```bash
sudo security remove-trusted-cert -d ~/flclash-ca.pem
```

- 每次在 FlClash 里重新生成 CA 证书后，都需要重新执行一次信任操作。

### 第四步：打开设置面板并验证

1. 保持 FlClash 核心与 HTTP 解密开启。
2. 在浏览器访问：
   ```text
   https://oauth2-open.qianwen.com/gateway/oauth/banned
   ```
3. 页面会自动跳转并打开 **Siri 大模型设置面板**。
4. 在「模型」页选择 `OpenCode Go`（或其他服务商），填入对应的 API Key 与模型名，点击「测试」确认连通后保存即可。

### 常见问题排查

- **模块无法添加或更新**：先启动 FlClash 核心，再重试导入/更新模块。
- **打开面板提示证书错误或打不开**：确认 HTTP 解密（MITM）总开关已开启、系统/TUN 代理已启用，且 CA 证书已正确信任到系统级存储。
- **macOS 上浏览器能打开面板，但 Siri 仍报不可用**：多半是证书仅信任在「登录」钥匙串，按上面 macOS 命令行步骤写入 `/Library/Keychains/System.keychain` 后用 `security dump-trust-settings -d` 复查。
- **OpenCode Go 请求报错 403 / 区域受限**：检查 OpenCode Console 的 Privacy 区域设置，或更换支持当前区域的 Go 模型。

更多参数、画图、自定义服务商说明见[使用说明](https://www.google.com/search?q=docs%2FUSAGE.md)，自己构建见[开发说明](https://www.google.com/search?q=docs%2FDEVELOPMENT.md)。

> 真机验证过：Surge 和 Loon 的文字回答，视觉智能；续聊和 Gemini 画图的写法由 [@Rabbit-Spec](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FRabbit-Spec) 在 iOS 和 Mac 上测试过；Quantumult X 的远程重写导入由 [@macdaox](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Fmacdaox) 在真机上测试过。
> Shadowrocket 没有官方的模块文档，写法依据官方更新日志和 [@lijedi](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Flijedi) 在真机上跑通的配置；[@find-deer-by-dust](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Ffind-deer-by-dust) 在 2.2.93、iOS 27.3 上实测，Siri 对话、写作工具、视觉智能、设置页账号名、画图、自定义提示词都被接管，DeepSeek 的余额和联网搜索正常。
> 其余的 Quantumult X 导入之后的运行，以及 Stash 没在真机上用过，依据抓包、官方文档和自动测试编写；设置面板换了新界面，还没有在真机上看过。

## 免责声明

本项目仅供学习交流使用，请在合法合规的前提下使用。
与千问及其关联公司无关，使用产生的任何后果由使用者自行承担。

## License

[MIT license](https://www.google.com/search?q=LICENSE)

脚本里打包了 [@nsnanocat/util](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FNSNanoCat%2Futil)（Apache-2.0），见 [NOTICE](https://www.google.com/search?q=NOTICE)。

## 致谢

感谢所有贡献者：

&lt;a href=&quot;https://github.com/imbbbbb&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/69034385?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;imbbbbb&quot; title=&quot;imbbbbb&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/githubdulong&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/59136159?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;githubdulong&quot; title=&quot;githubdulong&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/Rabbit-Spec&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/59154499?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;Rabbit-Spec&quot; title=&quot;Rabbit-Spec&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/macdaox&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/51317376?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;macdaox&quot; title=&quot;macdaox&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/leozvc&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/1546505?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;leozvc&quot; title=&quot;leozvc&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/lijedi&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/28985632?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;lijedi&quot; title=&quot;lijedi&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/shine1973&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/93022214?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;shine1973&quot; title=&quot;shine1973&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/flipped0119&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/46236786?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;flipped0119&quot; title=&quot;flipped0119&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/BlankShuvi&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/117816152?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;BlankShuvi&quot; title=&quot;BlankShuvi&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/yilee&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/1199388?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;yilee&quot; title=&quot;yilee&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/find-deer-by-dust&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/87820959?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;find-deer-by-dust&quot; title=&quot;find-deer-by-dust&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/TFOjojo&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/279183633?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;TFOjojo&quot; title=&quot;TFOjojo&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/NSRingo&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/182791244?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;NSRingo&quot; title=&quot;NSRingo&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/52Lxcloud&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/48159191?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;52Lxcloud&quot; title=&quot;52Lxcloud&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/xuhl945&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/144526205?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;xuhl945&quot; title=&quot;xuhl945&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/HankGrimm&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/87528983?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;HankGrimm&quot; title=&quot;HankGrimm&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/XueCL-lionger&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/74045491?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;XueCL-lionger&quot; title=&quot;XueCL-lionger&quot;&gt;&lt;/a&gt; &lt;a href=&quot;https://github.com/Gary4j&quot;&gt;&lt;img src=&quot;https://avatars.githubusercontent.com/u/20528134?v=4&amp;s=96&quot; width=&quot;48&quot; height=&quot;48&quot; alt=&quot;Gary4j&quot; title=&quot;Gary4j&quot;&gt;&lt;/a&gt;

- [@imbbbbb](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Fimbbbbb)：提供了情感支持和精神鼓励。
- [@githubdulong](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Fgithubdulong)（MuTu）：SirilLM 组织的创建者。
- [@Rabbit-Spec](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FRabbit-Spec)：提交了续聊、Gemini 原生画图和断流重试的修复，重做了设置面板的界面，并在 iOS 和 Mac 上测试。
- [@macdaox](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Fmacdaox)：提交了 Quantumult X 远程重写导入报错的修复（去掉配置文件的段头），并在真机上测试。
- [@leozvc](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Fleozvc)：提交了 Shadowrocket 的支持（专用模块、存储删除和平台识别）。
- [@lijedi](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Flijedi)：提供了小火箭真机跑通文字问答的配置（WebView 引擎、读请求体），脚本引擎的写法参照了它。
- [@shine1973](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Fshine1973)：提交了 DeepSeek 联网搜索和来源引用卡片的实现。
- [@flipped0119](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Fflipped0119)：提交了中转的 Responses 格式、Responses 与 Claude 格式的联网搜索，以及 gpt-image 画图默认 JPEG，并在自己的中转上测试。
- [@BlankShuvi](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FBlankShuvi)：提交了基于原图改图（Gemini、ChatGPT、Grok）、连续改图、视觉智能的联网搜索、联网与画图的自动切换和思考强度设置，并在 Gemini 上用真实接口测试。
- [@yilee](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Fyilee)：提交了填写完整对话接口地址时绘图路径的修复。
- [@find-deer-by-dust](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Ffind-deer-by-dust)：在 Shadowrocket 2.2.93、iOS 27.3 的真机上测试了各项功能，并反馈了账号名刷新和更新模块后失效的问题。
- [@TFOjojo](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FTFOjojo)：用 DeepSeek 的真实接口测出联网搜索和画图同发的限制，并提出了改进建议。
- [@NSRingo](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FNSRingo)：让作者充满了动力。
- [@52Lxcloud](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2F52Lxcloud)：他比较帅。
- [@xuhl945](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Fxuhl945)：反馈了 macOS 上证书要信任到系统级的问题。
- [@HankGrimm](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FHankGrimm)：补全了开发说明的目录。
- [@XueCL-lionger](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FXueCL-lionger)：报告并修复了切换绘图模型后残留思考强度的问题。
- [@Gary4j](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FGary4j)：提交了中转改图和 Sub2API 异步绘图。

由衷感谢点亮 Star 的朋友和所有粉丝，谢谢大家。
