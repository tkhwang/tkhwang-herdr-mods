<p align="center"><a href="./README.md">English</a> · <b>한국어</b></p>

<p align="center">
  <img src="./assets/readme/hero.ko.svg" width="100%" alt="tkhwang-herdr-mods: config/layouts/tkhwang-herdr.json 이 만드는 Herdr app 창의 도식. 블록마다 그 자리를 채우는 mod 의 이름표가 붙어 있다 (sidebar 의 better-spaces 와 agents-dev, 탭 바의 better-tabs, 사이드 패널을 함께 쓰는 file-icons, better-changes, git-graph, status bar 위의 tkhwang-update 알약). 가운데 터미널에서 ./sync.sh apply 를 실행한다">
</p>

<p align="center">
  <a href="https://herdr.dev/core/"><img src="./assets/readme/badge-herdr.svg" height="28" alt="Herdr app 0.1.21"></a>
  <a href="./sources.json"><img src="./assets/readme/badge-mods.svg" height="28" alt="mod 18개, 그중 11개에 patch"></a>
  <a href="https://github.com/MarcozVD/herdr-layout-catppuccin"><img src="./assets/readme/badge-theme.svg" height="28" alt="테마: Catppuccin Mocha 와 Latte"></a>
</p>

내 [Herdr app](https://herdr.dev/core/) 창을 파일로 담은 저장소다: 내 layout 과 config, 그 창이 쓰는 Herdr 와 오픈소스 mod 는 만든 사람이 배포한 그대로, 각 mod 에 대한 내 변경은 mod 하나에 patch 하나로 따로, 그리고 내가 직접 쓴 몇 개의 파일. `sync.sh` 가 이것들을 합쳐 설치한다. [tkhwang-dotfiles](https://github.com/tkhwang/tkhwang-dotfiles) 에서 옮겨 왔다.

## <img src="./assets/readme/section-01.svg" height="28" align="top" alt="01">바뀌는 것

| 자리 | 생기는 것 |
| --- | --- |
| **Orchestrator 목록**<br>`tkhwang-orchestrator` | Spaces 위의 첫 목록: 일을 시키고 챙기는 터미널들. `+` 로 터미널이나 설치된 agent 를 시작하거나 focus 된 터미널을 넣고, 행을 누르면 그리로 간다 |
| **Spaces 목록**<br>`better-spaces` | space 마다 branch, PR 상태, dev server 포트, 중첩된 worktree, 저장소나 task 폴더 이름을 딴 workbranch task, 그리고 space 마다 상태 표시 하나: ▶ 일하는 중, ❚❚ 나를 기다림, ■ 끝남 |
| **Agents 목록**<br>`agents-dev` | space 아래로 묶은 agent 들과 space 마다 실행 중인 dev server 포트. 행마다 agent 색 칸의 아이콘과 agent 가 하는 일 (없으면 그 종류), branch 가 서로 다르면 agent 마다 그 branch, 여러 저장소 task 에서는 그 agent 의 저장소; 현재 space 와 현재 agent 에 각각 막대 |
| **목록의 자리와 접기**<br>Orchestrator, Spaces, Agents | Orchestrator 는 맨 위에, Agents 는 바닥에 붙어 각각 자기 행만큼의 높이를 차지하고 (Agents 는 위로 자란다), 그 사이는 Spaces 가 쓴다. 목록 이름 (뒤에 chevron) 을 누르면 머리줄만 남게 접히고, 다시 누르면 펴진다; 접힌 머리줄에는 그 안의 가장 급한 상태 표시가 남는다 |
| **탭 바**<br>`better-tabs` | 여러 줄로 넘어가고 끌어서 순서를 바꾸는 탭, 그 뒤로 `+`, 창 전환, 그리고 함께 끌 수 있고 ⋮ 메뉴에 넣어 둘 수 있는 **Files**, **Changes**, **Git** 버튼 |
| **창 전환**<br>`tkhwang-view-mode` | [1] \| [1\|2] \| [1\|2/3]: 보이는 탭의 main 창 하나만, 옆에 창 하나와 함께, 또는 옆에 위아래로 쌓은 창 둘과 함께 |
| **사이드 패널**<br>`file-icons`, `better-changes`, `git-graph` | Files, Changes, Git 이 한 폴더를 보인다: 탭의 main 창의 폴더나 위쪽 배너에서 고른 폴더이고, focus 가 바뀌어도 따라가지 않는다; 배너에는 프로젝트, 그 아래 `repo │ branch` 와 git 상태 |
| **사이드 패널, Files**<br>`file-icons` | 그 폴더를 VS Code 의 Material Icon Theme 아이콘과 git 글자가 붙은 tree 로; 파일을 누르면 파일 탭에서 열린다 |
| **사이드 패널, Changes**<br>`better-changes` | staged 와 unstaged 변경을 tree 로, syntax 색을 입힌 diff, discard 버튼, AI commit 메시지, Push 버튼, Files 패널의 아이콘 |
| **사이드 패널, Git**<br>`git-graph` | commit graph, 또는 저장소들을 담은 폴더에서는 Manygit 목록 |
| **포트 배지**<br>`tkhwang-ports` | space 의 dev server 를 스스로 찾아 보인다. 누르면 브라우저로 열거나 Tailscale 로 휴대폰에 공유한다 |
| **Phone 버튼**<br>`tkhwang-phone` | 상태 바 오른쪽: 휴대폰의 Herdr 앱이 이 Mac 의 터미널을 이어받는 데 필요한 것과 앱에 넣을 주소, 그리고 자리를 비운 동안 Mac 을 깨워 두는 스위치 |
| **사이드 패널, 글꼴**<br>`tkhwang-panel-font` | Files, Changes, Git 을 한 글꼴, 글자 크기, 줄 높이로. Mod settings (**⌘⌥,**) 에서 정한다 |
| **가운데, 파일 탭**<br>`tkhwang-markdown` | Files 에서 누른 파일 (Changes 에서는 Markdown 파일) 을 따로 된 탭에: **View**, 마지막 commit 이후의 **Diff**, 또는 입력하는 대로 저장하는 **Edit** |
| **업데이트 알약**<br>`tkhwang-update` | 이 저장소의 `main` 에 앱에 없는 commit 이 있으면 뜨는 알약: **What changed** 가 그것들을 보이고, **Update** 가 설치한다 |
| **Mod settings**<br>`better-config` | **⌘⌥,** 로 설치한 모든 mod 의 설정을 Herdr 자체 Settings 처럼 그린 대화창 하나에서 고친다; `./sync.sh backup` 이 그 값을 `config/mod-settings.json` 에 보관한다 |
| **터미널**<br>copy-on-select | 마우스를 떼면 선택한 것을 복사 |
| **테마**<br>Catppuccin | 다크 모드는 Mocha, 라이트 모드는 Latte, accent 는 `#60b9fc` |

mod 마다 자세한 내용은 아래 **Mod** 에 있다.

<details>
<summary>Fallback: <code>tabs-dev</code>, <code>spaces-dev</code>, <code>changes-dev</code>, <code>files-dev</code></summary>

`tabs-dev`, `spaces-dev`, `changes-dev`, `files-dev` 는 fallback 으로 설치해 둔다: layout 의 tabs, spaces, changes, files block 에 다시 넣으면 바뀐다. `files-dev` 는 `file-icons` 전의 Files 패널이다; files block 에 다시 넣으면 Files 가 `file-icons` 처럼 배너와 함께 Changes, Git 과 같은 폴더를 보인다. `tabs-dev` 는 `better-tabs` 전의 탭 바이고, 그것만 여는 것은 `better-tabs` 에서 닿지 않는다: **Open with Zed** `+` 메뉴 (`herdr-open-with-zed`) 와, `files-dev` 나 Changes 가 가리키는 Markdown 파일을 파일 탭에서 여는 Markdown 아이콘. 그 창 전환은 `tkhwang-view-mode` 로 옮겼다; `tabs-dev` 를 다시 쓸 때는 layout 의 `view-mode` block 을 뺀다. 그러지 않으면 두 전환이 함께 창을 접는다.

</details>

## <img src="./assets/readme/section-02.svg" height="28" align="top" alt="02">빠르게 시작하기

```bash
git clone https://github.com/tkhwang/tkhwang-herdr-mods.git
cd tkhwang-herdr-mods
./sync.sh apply
```

처음 `apply` 한 뒤에는 Herdr 를 다시 시작하고 (새 mod 폴더는 시작할 때 알아본다) ⌘⇧L 로 `tkhwang-herdr` layout 을 고르거나, `herdr-app do layout.switch '{"name":"tkhwang-herdr"}'` 를 실행한다. `apply` 가 바꾸는 파일은 모두 먼저 `~/.config/herdr-app.bak-<time>-<pid>/` 로 옮겨진다. 그 뒤로는 이 저장소의 `main` 이 앞서 나가면 창 아래쪽의 알약이 알려 주고, 설치까지 한다 (아래 `tkhwang-update`).

먼저 아래 **apply 하기 전에** 에서 무엇이 실행되고 무엇이 네트워크에 닿는지 확인한다.

## <img src="./assets/readme/section-03.svg" height="28" align="top" alt="03">저장소 구성

남의 코드와 내 코드를 따로 두어서, 내가 무엇을 바꿨는지 늘 분명하고, upstream 의 새 release 를 내 변경을 손으로 다시 하지 않고 받을 수 있다.

| 폴더 | 무엇 |
| --- | --- |
| `upstream/<mod>/` | **남의 것** · `sources.json` 이 고정한 commit 에서 원본이 배포한 그대로의 mod; 손으로 고치지 않는다 |
| `upstream/<mod>.extra/` | **남의 것** · 다른 저장소에서 그 mod 로 가져온 파일 하나하나 (filipores/herdr-spaces-status 의 `navigation.js`; file-icons 의 `lookup.js` 와 `icons.js`) |
| `patches/<mod>.patch` | **내 것** · 그 mod 에서 내가 바꾼 모든 것, upstream 에 대한 diff 하나로 |
| `own/shared/` | **내 것** · 여러 mod 가 같은 사본을 가지는 파일: `panel-folder.js`, `panel-font.js`, `markdown.js`, `syntax.js`, `ports.js`, `listeners.js`, `tailscale.js`, `section-fold.js`, `play.svg`, `pause.svg`, `stop.svg` |
| `own/mods/<mod>/` | **내 것** · 처음부터 쓴 mod: `tkhwang-view-mode`, `tkhwang-markdown`, `tkhwang-update`, `tkhwang-panel-font`, `tkhwang-orchestrator`, `tkhwang-ports`, `tkhwang-phone` |
| `config/` | **내 것** · `layouts/tkhwang-herdr.json`, `settings.json`, `keys.json`; 각 mod 의 `settings` 를 담은 `mod-settings.json` (아래) |
| `licenses/<source>/` | **남의 것** · 각 원본의 `LICENSE` 와 `NOTICE`, 고정한 commit 에서 배포된 그대로; 한 원본의 mod 들이 서로 다른 commit 에 고정된 동안은 그 옆에 `NOTICE-<commit>` |
| `sources.json` | 각 mod 가 어디서 오는지: 저장소, 경로, commit (과 tag), 라이선스, 추가 파일, 공유 파일 |

<p align="center">
  <img src="./assets/readme/sync-flow.ko.svg" width="100%" alt="sync.sh 가 mod 를 합치는 방법: 남의 코드 (upstream/&lt;mod&gt;/, upstream/&lt;mod&gt;.extra/) 와 내 변경 (patches/&lt;mod&gt;.patch, own/shared/&lt;file&gt;, own/mods/&lt;mod&gt;/, config/) 을 따로 두고, build 가 둘을 build/mods/&lt;mod&gt;/ 에 합치고, apply 가 그것을 ~/.config/herdr-app/ 에 설치하고, backup 이 앱에서 고친 것을 patches/, own/, config/ 로 되가져오고, update 가 원본 저장소의 새 release 를 받아 내 patch 와 3-way merge 한다">
</p>

`sources.json` 의 mod 마다 `kind` 가 있다:

- `herdr`: Herdr 자체 mod 의 복제본. [herdrdev/herdr-app](https://github.com/herdrdev/herdr-app) 의 `defaults/mods/` 에서, 복제한 버전 그대로 (`mod.json` 의 `cloned_from`).
- `oss`: 다른 사람의 오픈소스 mod. 라이선스와 함께 여기에 둔다.
- `fetch`: 라이선스가 없는 오픈소스 mod. 그래서 여기에 두지 않고, `apply` 가 고정한 commit 에서 내려받는다.
- `own`: `own/mods/` 의 mod.

테마도 라이선스가 없다: `apply` 가 고정한 commit 에서 내려받고 하나하나 sha256 을 확인한다.

## <img src="./assets/readme/section-04.svg" height="28" align="top" alt="04">명령

```bash
./sync.sh status                   # mod 마다: 어디서 왔는지, 내 patch 의 크기, 앱에 이 build 가 있는지; 마지막 apply 가 설치한 것
./sync.sh backup                   # ~/.config/herdr-app -> patches/, own/, config/
./sync.sh apply                    # build 한 뒤 ~/.config/herdr-app 에 설치
./sync.sh build                    # mod 를 build/mods 에 합치기만
./sync.sh update                   # 모든 upstream 을 내 patch 를 지키며 최신 버전으로; 내 patch 가 올라가지 않는 것은 그대로 두고 이유를 말한다
./sync.sh update --dry-run         # 같은 일을 하되 work/.cache 로의 fetch 말고는 아무것도 쓰지 않는다
./sync.sh update <name> [<ref>]    # mod 하나나 themes/<file> 을 <ref> (tag, branch, 전체 commit) 나 최신으로; 손이 필요한 merge 는 work/<name>/ 에서 기다린다
./sync.sh update <name> --continue # work/<name>/ 에서 기다리는 것을 고친 뒤 마무리
./sync.sh update <name> --abort    # 버리기
```

**평소에는.** 앱에서 mod 나 layout 을 고치고 (바로 다시 읽힌다), `./sync.sh backup` 한 뒤 commit 한다. commit 에는 내 변경만 담긴다: `backup` 이 각 mod 의 patch 를 그 upstream 에 대해 다시 쓰고, 공유 파일을 `own/shared/` 로 되돌려 놓는다. 앱 안의 공유 파일 사본들이 서로 다르면 아무것도 바꾸지 않고 멈춘다.

<details>
<summary><b>Mod settings</b>: <code>config/mod-settings.json</code> 에 보관하고, patch 에는 넣지 않는다</summary>

mod 의 설정은 설치된 `mod.json` 의 `settings` 아래 값이다: 내가 바꾼 것만 있고, 기본값은 mod 의 코드에 있다. 앱에서는 `better-config` (⌘⌥,) 로 고친다. 설정은 `config/mod-settings.json` 에 mod 마다 항목 하나로 보관하고, `patches/` 나 `own/` 에는 넣지 않는다: `backup` 이 각 mod 의 `settings` 블록을 그 파일로 빼내고, `mod.json` 의 나머지가 build 결과와 같으면 (better-config 는 파일 전체를 자기 모양으로 다시 쓴다) build 한 글자를 되돌려 놓아서 patch 에는 코드만 남는다; `build` 는 patch 와 공유 파일을 얹은 뒤 각 항목을 build 한 mod 의 `mod.json` 에 쓴다. 그래서 upstream 의 새 release 가 `mod.json` 을 바꿔도 내 값에 걸리지 않고 merge 되고, better-config 에서 reset 하면 (키나 블록 전체가 빠진다) 다음 `backup` 에서 그 항목도 빠진다. 내려받는 mod (copy-on-select) 는 여기서 설정을 받지 않는다.

</details>

<details>
<summary><b>upstream release 받기</b>: <code>./sync.sh update</code> 가 새 release 마다 내 patch 와 merge 한다</summary>

`./sync.sh update` 는 `sources.json` 의 모든 upstream 을 하나씩 최신 버전으로 올리되, 내 변경이 여전히 올라가는 것만 옮긴다; 나머지는 그대로 두고 이유를 말한다. 최신 버전은, Herdr 복제본에는 여기 설치된 Herdr 의 버전이다 (`herdr-app --version`; 설치되어 있지 않으면 Herdr 의 최신 release). 복제본이 도는 앱이 그것이기 때문이다. tag 에 고정한 mod 에는 최신 release tag, 그 밖의 mod 에는 그 저장소 기본 branch 의 head 다. upstream 이 폴더를 바꾸지 않은 mod 는 고정한 commit 을 그대로 둔다.

mod 마다 파일 하나씩 3-way merge 한다: 옛 upstream, 옛 upstream 에 내 patch 를 얹은 것, 새 upstream. Herdr 복제본의 두 upstream 에는 먼저 Herdr 의 `mod.clone` 이 복제본에 하는 일을 해 둔다. 내 patch 가 그것을 담고 있기 때문이다: 자기 asset 경로와 overlay 이름 바꾸기 (`mods/agents/…` 를 `mods/agents-dev/…` 로) 와 `mod.json` 의 `cloned_from`. 그래서 merge 에는 내 변경만 보이고, Herdr 의 새 코드는 복제본 자신의 파일을 가리키고, `cloned_from` 은 새 버전을 받는다. 모든 파일이 merge 되고, 새 upstream 에 대한 내 patch 가 merge 한 파일과 똑같이 build 되고, `herdr-app check` 가 공유 파일과 함께 그 mod 를 통과시키면 mod 를 옮긴다. 그때 `upstream/<mod>/` 와 그 추가 파일, patch, `sources.json` 의 고정 정보를 함께 쓴다. mod 의 추가 파일 (`upstream/<mod>.extra/`) 은 같은 merge 에서 각자 저장소의 head 를 따른다. 내려받는 mod 나 테마는 파일이 받아지고 확인을 통과하면 고정한 commit 만, 테마는 sha256 도 함께 옮긴다.

다음 경우에는 mod 를 그대로 두고, update 가 이유를 말한다:
- 내 patch 와 upstream 이 한 파일의 같은 곳을 바꿨거나, 내가 바꾼 파일을 upstream 이 지웠거나, 내가 지운 파일을 upstream 이 바꿨을 때; 그 파일들을 알려 준다;
- `herdr-app check` 가 merge 한 mod 를 거부할 때; 그 오류를 보여 준다;
- upstream 이 mod 의 폴더를 옮겼을 때: 새 폴더를 알려 주고, `sources.json` 의 `path` 를 그것으로 바꾸면 따라간다;
- upstream 이 폴더를 지웠거나, 최신 버전이 고정한 것보다 앞서지 않을 때 (예를 들어 여기 설치된 Herdr 가 복제본보다 오래됐을 때);
- `upstream/<mod>/` 가 고정한 commit 에서 upstream 이 배포한 것과 다를 때: merge 가 거기서 시작하므로, upstream 이 배포한 것을 되돌려 놓고 변경은 patch 에 둔다.

끝에 옮긴 것, 그대로 둔 것, 이미 최신이던 것을 알리고, 그대로 둔 것이 있으면 1 로 끝난다. 옮긴 mod 마다 그 아래에 들어온 upstream commit, 아직 옛 버전을 적고 있는 README.md 의 줄, 원본이 바꾼 `LICENSE` 나 `NOTICE` (`licenses/` 는 고정한 commit 에서 배포된 그대로 둔다) 를 적는다. 그다음 `./sync.sh apply` 하고 앱을 확인한 뒤, `upstream/`, `patches/`, `sources.json` 을 mod 하나에 commit 하나로 commit 한다. update 는 `patches/` 에서 시작하므로, 앱에 따로 고친 것이 있으면 먼저 backup (`./sync.sh backup`) 한다.

그대로 남은 것을 손으로 받으려면, `./sync.sh update agents-dev` (ref 를 주려면 `./sync.sh update git-graph v0.4.0`) 가 같은 방식으로 merge 하되 손이 필요한 것을 conflict marker 와 함께 `work/agents-dev/` 에 남긴다: 거기서 고친 뒤 `./sync.sh update agents-dev --continue` 가 다시 확인해 받아들이고, `--abort` 는 버린다; merge 뒤에 patch 나 `sources.json` 의 그 mod 항목이 바뀌었으면 (그 사이의 `backup`) `--continue` 는 거부한다. 받아들이면 그 변경을 덮어쓰게 되기 때문이다. 그 전에는 `upstream/`, `patches/`, `sources.json` 의 어떤 것도 바뀌지 않는다. upstream 저장소는 `work/.cache/` 에 blobless clone (history 만 받고, 파일 내용은 읽을 때만 내려받는다) 으로 두고, 한 번 실행에 한 번 fetch 한다.

</details>

<details>
<summary><b>apply 가 하는 일</b>: 복사하고, 확인하고, 바꾸는 것을 남겨 두고, 설치한 것을 기록한다</summary>

링크하지 않고 복사한다: 앱은 창을 쓰는 동안 layout 파일을 다시 쓴다. 바뀐 mod 는 앱 폴더 옆에 먼저 모아 두어서 앱이 반쯤 된 mod 를 읽는 일이 없고, 들어가기 전에 모두 `herdr-app check` 로 확인한다; 하나라도 실패하면 아무것도 설치하지 않는다. 바꾸는 파일은 모두 먼저 `~/.config/herdr-app.bak-<time>-<pid>/` 로 옮긴다. 마지막으로 설치한 것을 `~/.config/herdr-app/tkhwang-herdr-mods.json` 에 기록한다: commit, 그 commit 의 tree, branch, checkout 에 커밋하지 않은 변경이 있었는지. `tkhwang-update` 가 이것을 GitHub 와 비교한다; 중간에 멈춘 실행은 그 전 설치의 기록을 그대로 둔다. `sources.json` 에 없는 mod 는 어떤 명령도 건드리지 않는다. `sync.sh` 에는 `jq`, `git`, `rsync`, `curl`, `shasum`, `perl` 이 필요하고, 모두 macOS 에 있다.

포트 배지를 위해 `apply` 는 `sources.json` 순서대로 두 Spaces mod 를 `agents-dev` 보다 먼저 설치한다. 설치가 중간에 멈추면 설치하려던 버전에서 `./sync.sh apply` 를 다시 실행한다. 이전 버전으로 돌아갈 때는 `better-spaces`, `spaces-dev`, `agents-dev` 를 함께 복원한다. Spaces 만 이전 버전으로 돌리면 새 Agents 목록의 포트 정보가 갱신되지 않는다.

</details>

## <img src="./assets/readme/section-05.svg" height="28" align="top" alt="05">apply 하기 전에

- **무엇이 실행되고, 무엇이 네트워크에 닿는지.** `better-spaces` 는 `git`, `hc`, `gh` 를 실행하고 (GitHub 에는 로컬 `gh` 로그인으로), 이 컴퓨터의 dev server 를 찾으려고 5초마다 `lsof` 와 `ps` 를 실행한다. 포트 배지 팝업의 **Share on Tailscale** 은 `tailscale serve` 를 실행해 그 포트 하나를 tailnet 의 접근 규칙이 허용하는 기기에 HTTPS 로 연다; 누르기 전에는 아무것도 공유하지 않고, 인터넷에는 열지 않는다 (Funnel 을 쓰지 않는다). `tkhwang-phone` 은 Tailscale, SSH, herdr-core 가 켜져 있는지 이 컴퓨터에서 읽기만 한다; SSH 를 스스로 켜지 않고, **Off desk** 스위치는 `caffeinate` 를 실행한다. HTTPS 로 처음 열 때 Tailscale 이 인증서를 받으므로, 이 컴퓨터의 `ts.net` 이름이 공개 인증서 로그에 남는다. `better-changes` 의 sparkle **Message** 버튼은 `claude -p` 를 실행하므로 staged diff 가 Claude Code 로그인을 거쳐 Anthropic 으로 가고, Push 버튼은 git 자격 증명으로 `git push` 를 실행한다. `git-graph` 는 Fetch, Pull, Push, remote branch 지우기에서만 네트워크에 닿고, 하루 한 번 GitHub 의 releases API 에 새 release 를 묻는다. `tkhwang-update` 는 3시간마다 GitHub 의 공개 API 에 이 저장소 `main` 의 최신 commit 을 (그리고 그것이 바뀌었으면 설치된 commit 이후의 commit 들을) 묻는다. token 도, 사용자에 대한 어떤 정보도 보내지 않는다; **Update** 는 그 commit 을 GitHub 에서 내려받아 그 `sync.sh apply` 를 실행한다. `markdown-browser` 는 네트워크를 쓰지 않는다. `file-icons` 는 space 의 machine 에서 폴더 목록을 위해 `sh` 를, 상태를 읽기 위해 `git` 을 실행하고, 네트워크를 쓰지 않는다. `tkhwang-markdown` 은 읽기 위해서만 `git` 을 실행하고 (Diff 보기, 파일이 있는 machine 에서), 그 안에서 고치는 파일만 쓰며, 네트워크를 쓰지 않는다. `better-config` 는 `mods/` 목록을 위해 `sh` 를, `~/.config/herdr-mods/better-config/` 를 위해 `mkdir` 를 실행하고, 설정을 바꾼 mod 의 `mod.json` 과 거기 둔 사본만 쓰며, 네트워크를 쓰지 않는다.
- **Workbranch wrapper.** 저장소가 아니면서 저장소들을 담은 폴더에서는 `better-changes` 와 `changes-dev` 가 저장소 선택기를, `git-graph` 가 Manygit 목록을 보인다 (사이드 패널에서는 workbranch task 폴더가 대신 배너에 그 저장소들을, 그 아래에 그중 첫 저장소를 보인다). `better-spaces` 와 `agents-dev` 는 workbranch task space (저장소들 옆에 `.workbranch.task` 파일이 있거나, 프로젝트의 `.workbranch.config` 바로 아래 `_base` 가 아닌 저장소 폴더) 의 이름을, 저장소가 하나면 그 저장소 이름으로 하고 그 아래에 branch 를 두고, 여럿이면 task 폴더 이름으로 한다. 그 저장소들은 어느 task 에서나 같기 때문이다; 그때 `better-spaces` 는 이름 아래에 프로젝트와, task 의 것이 아닌 저장소의 branch 만 보인다 (task 폴더에는 PR 상태가 없다). 그냥 저장소들을 담은 폴더와 프로젝트 자신의 폴더는 이름이 그대로다.
- **테마 선택.** Settings > Look 에서 고른 테마는 layout 마다 `layouts/.state/` 에 기억된다; 전에 다른 테마를 골랐다면 거기서 Catppuccin 테마를 다시 고른다.
- **명령 시간 제한.** Herdr 는 명령을 30초 뒤에 멈추므로, `git-graph` 의 느린 fetch 나 push 는 실패할 수 있다.

## <img src="./assets/readme/section-06.svg" height="28" align="top" alt="06">Mod

각 변경에는 코드에 주석으로 표시가 붙어 있어서, `grep -n "status mark" patches/better-spaces.patch` (또는 `build/mods/better-spaces/` 에서 같은 명령) 로 그 변경의 모든 줄을 찾을 수 있다.

### 내 것: config, 공유 파일, 내가 만든 mod

`config/` 와 `own/` 에 있다.

<details>
<summary><b><code>config/layouts/tkhwang-herdr.json</code></b> · 창</summary>

기본으로 들어 있는 `main` layout 의 복제본이다. 사이드바의 목록들 (`sidebar-lists`) 맨 위에 `tkhwang-orchestrator` 를 가리키는 block `orchestrator` 가 있고, 세 목록 block 의 `min` 은 20 이라 머리줄 높이까지 접힌다 (아래 `section-fold.js`). 목록들은 스스로 크기를 정하므로 (Orchestrator 와 Agents 는 자기 행만큼, Spaces 는 나머지) `sidebar-lists` 는 `resizable: false` 다: 그 경계는 끌지 않는다. spaces block 은 `better-spaces`, agents block 은 `agents-dev`, Files block 은 `file-icons`, Changes 자리는 `better-changes`, 탭 바는 `better-tabs` (그 Files, Changes, Git 버튼은 block 의 `props` 에), 아래쪽의 0px `view-mode` block 은 `tkhwang-view-mode`, 0px `panel-font` block 은 `tkhwang-panel-font` (copy-on-select 의 것 옆) 를 가리킨다. 사이드 패널 (`panel-body`) 에는 `git-graph` 를 위한 세 번째 block `graph` 가 있고, `work` 열은 `tkhwang-update` 를 위한 block `mods-update` 를 아래쪽 가운데에 띄운다. 테마는 Catppuccin 이다: 다크 모드는 `herdr-catppuccin` (Mocha), 라이트 모드는 `herdr-catppuccin-latte`.

</details>

<details>
<summary><b><code>config/settings.json</code>, <code>config/keys.json</code></b> · 앱 모양과 키</summary>

앱의 모양과 키. `keys.json` 에는 markdown-browser 의 `mod:markdown-browser` 섹션 (`⌘⇧O`) 과 better-config 의 `cmd-alt-,` (`⌘⌥,`) 도 들어 있다.

</details>

<details>
<summary><b><code>own/shared/panel-folder.js</code></b> · Files, Changes, Git 에 한 폴더</summary>

**표시:** `panel folder`. `file-icons`, `files-dev`, `better-changes`, `git-graph` 에 있다

기본 패널들은 각자 따로 focus 된 pane 을 따라가서, 두 번째나 세 번째 pane 을 누르거나 탭 바의 창 전환이 focus 를 옮기면 Files, Changes, Git 이 다른 폴더로 옮겨 갔다. 이제 셋은 focus 가 어디 있든 보이는 탭에 대해 한 폴더를 보인다: 그 탭의 main 창, 곧 탭 바의 1 이 보이는 탭의 첫 pane 의 폴더다.

각 패널 맨 위, header 위의 배너가 그것이 무엇인지를 큰 것부터 작은 것 순으로, 프로젝트를 오갈 때 한눈에 읽히도록 크게, 어느 경우에나 같은 모양으로 보인다. 맨 윗줄은 저장소들을 담은 곳의 이름을 그 색의 타일과 이니셜과 함께 보인다: workbranch task (`<project>/<task>/<repo>`, 또는 프로젝트의 `_base`) 에서는 `.workbranch.config` 의 `PROJECT_NAME` 과, 그 아래에 task 와 그것이 담은 저장소 수; 그 밖에서는 저장소가 들어 있는 폴더와, 그 아래에 그 경로. 맨 윗줄 아래에는 저장소마다 `repo │ branch` 행이 따로 있고 (task 에서는 모든 저장소, 그 밖에서는 하나), 이름을 한 열에 두어 막대가 맞는다. 각 행에는 upstream 보다 앞서거나 뒤처진 commit 수 `↑`/`↓`, 커밋하지 않은 변경이 있는 파일 수가 붙은 점 (`git status` 가 보이는 파일마다 하나), 진행 중인 rebase (`REBASE 3/7`), merge, cherry-pick, revert, bisect 의 badge 가 붙는다. 패널들이 보는 저장소의 행이 밝게 표시되고, 다른 행을 누르면 그 탭의 세 패널 모두 그 저장소를 보인다. 행은 넷까지이고, 나머지는 메뉴에 있다. branch 는 터미널 글꼴로, 길면 가운데를 잘라 보이고, 저장소 이름은 자기 자리를 지킨다. task 밖의 저장소는 `.git` 을 담은 폴더 이름으로 불러서, linked worktree 는 자기 폴더가 아니라 그 저장소 이름으로 불린다; 툴팁에는 전체 경로가 있다. detached HEAD 는 짧은 commit 을, 저장소 밖의 폴더는 이름 아래 "Not a git repository" 를 보이고, 다른 machine 의 space 에는 그 machine 이름이 붙는다. task 폴더는 저장소가 아니다: 패널들은 그 첫 저장소를 고른 것처럼 대신 보이고, `better-changes` 가 task 폴더에서 보이던 저장소 선택기는 사이드 패널에 더는 나오지 않는다. 타일과 배너의 바탕색은 왼쪽 Spaces 와 Agents 목록이 그리는 space 의 avatar 색과 이니셜을 따른다 (`better-spaces` 가 shared `space.colors` 에 둔다). 그래서 창의 양쪽이 같은 곳을 같은 색으로 가리킨다; 저장소 행의 네모는 저장소 이름에서 고른 테마 ansi 색이다. space 마다 사이드 패널이 따로 있어서, 패널마다 배너 상태 (메뉴, 너비) 를 따로 가진다. `sh` 호출 한 번이 space 의 machine 에서 모두 읽는다 (저장소마다 `git rev-parse` 와 `git status`, optional lock 없이, 저장소 8개까지). 패널이 그리는 동안 15초에 한 번까지, 그리고 pane 의 branch 가 바뀌면 바로 다시 읽는다; 결과는 폴더와 그 task 의 저장소마다 shared `panel-folder.info` 에 두어서 세 패널이 같은 것을 보인다. branch 를 오른쪽 클릭하면 복사한다.

배너의 맨 윗줄을 누르면 메뉴가 열리고, 어느 경우에나 같다: 먼저 패널들이 있는 곳을 머리줄 (프로젝트와 task, 아니면 저장소가 든 폴더) 아래에, task 의 모든 저장소 (넷째 행 뒤의 것도) 또는 보이는 저장소를 밝게; 그다음 **Other panes** 아래에 탭의 다른 pane 들이 있는 폴더마다 한 행, 거기 있는 첫 pane 의 번호와 그 branch 와 함께; 그리고 늘 **Folder…**. 이것은 시스템의 폴더 선택 창에서 이 machine 의 아무 폴더나 고른다 (다른 machine 의 space 에서는 안 된다). 고른 것은 다른 것을 고를 때까지 그 탭에 유지된다: 고른 pane 이 폴더를 바꾸면 따라가고, 그 pane 이 닫히면 main pane 으로 돌아간다. 고른 것은 탭마다 shared `panel-folder.picks` 에 둔다 (다른 machine 의 space 에서 고른 저장소는 그 machine 과 함께). Changes 의 diff 탭과 파일 탭은 열린 폴더를 유지하고, 그 배너에는 메뉴가 없다. 배너의 글자는 패널의 글자 크기를 따르고 (아래 `panel-font.js`), 배너의 높이도 그렇다.

Herdr 는 agent 의 터미널을 agent 가 일하는 곳과 다른 폴더로 보일 수 있다; 그럴 때는 **Folder…** 로 맞는 폴더를 보인다. 이것은 파일 하나, `own/shared/panel-folder.js` 이고, `sync.sh` 가 네 mod 모두에 복사한다. 앱에서 그중 어느 것을 고쳐도 된다: `backup` 이 되가져오고, 사본들이 서로 다르면 멈춘다.

</details>

<details>
<summary><b><code>own/mods/tkhwang-panel-font</code>, <code>own/shared/panel-font.js</code></b> · Files, Changes, Git 에 한 글꼴</summary>

**표시:** `panel font`. `file-icons`, `better-changes`, `git-graph`, 그리고 `own/shared/panel-folder.js` 에 있다

Files, Changes (diff 탭 포함), Git 을 한 글꼴, 글자 크기, 줄 높이로 그린다. Mod settings (`better-config`, ⌘⌥,) 의 **Side panel** 에서 정한다:

- **Font** (`font`): 글꼴 family. 이 machine 에서의 이름으로 적는다 (여기서는 `MonoLisa Nerd Font Mono`. 인터페이스 글꼴도 이것이라 패널과 diff 가 그에 맞는다). 비어 있거나 이 machine 에 없는 글꼴이면, 기본처럼 인터페이스 글꼴을, 코드 (diff, Git 의 label 과 hash) 에는 터미널 글꼴을 쓴다. 설치된 글꼴 목록이 아니라 글 상자다: better-config 는 schema 가 적어 둔 목록에서만 선택지를 그린다.
- **Text size** (`font_size`, 9 ~ 24 px, 정하지 않으면 13, 여기도 13): 패널 본문 글자의 크기: Files 와 Changes 의 파일 이름, Git 의 commit 설명, Changes 의 diff 코드. 더 작은 글자 (개수, branch 이름, 열 머리, Git 의 label 과 diff) 는 그에 대한 비율을 지킨다.
- **Line height** (`line_height`, 100 ~ 220 %, 정하지 않으면 160; 여기는 130): 글자 크기에 대한 비율로 정하는 한 줄의 높이. diff 한 줄이 그 높이이고, 파일, 폴더, commit 의 행은 4 px 더 높으며 22 px 보다 낮아지지 않는다. Changes 와 Git 에서 여러 줄로 이어지는 글 (commit 메시지 같은) 의 줄 간격도 이것을 따른다.

header, toolbar, 버튼, 아이콘은 높이와 크기를 그대로 지킨다. Git 에서 label 의 너비는 글자 하나를 글자 크기의 0.6 으로 친 그 글의 너비다. upstream 이 고정폭 글꼴을 재는 방식이다: 더 좁은 글꼴이면 label 양 끝에 자리가 남고 (글은 가운데에 놓인다), 비례폭 글꼴이면 잘릴 수 있다. Git 의 Date, Author, Commit 열은 끌어서 맞춘 너비를 글자 크기에 대한 비율로 지킨다.

`tkhwang-panel-font` 는 설정만 가진다. 아무것도 그리지 않고 layout 의 0px block (`panel-font`) 에 놓인다. `mod.json` 옆의 `mod.schema.json` 이 better-config 에 세 설정을 설명하고, better-config 가 그 값을 그 `mod.json` 에 쓴다. Herdr 는 mod 의 파일이 저장되면 그 mod 를 다시 시작하고, 시작할 때마다 `settings` 블록을 읽어 shared `tkhwang-panel-font.look` (`{ font, font_size, line_height }`, 각각 범위 안으로) 으로 알린다; 읽을 수 없는 `mod.json` 이면 look 을 그대로 둔다. shared 값이 바뀌면 모든 mod 가 다시 그리고, 패널들은 그릴 때 look 을 읽으므로 바뀐 것이 모든 패널에 한꺼번에 보인다. look 은 다시 시작해도 남아서, 패널들은 mod 가 처음 시작하기 전에도 그것을 가진다. `./sync.sh backup` 은 그 값을 `config/mod-settings.json` 에 보관한다 (위 Mod settings). 아무 프로그램도 실행하지 않고 네트워크에 닿지 않으며, 읽는 파일은 자기 `mod.json` 하나다.

`own/shared/panel-font.js` 는 패널들이 그것을 읽는 도구다: `panelFont()` (이 machine 에 있으면 그 글꼴), `panelSize()`, `panelPx(px, base)` (그 패널이 기준으로 쓴 본문 글자 크기 `base` (Files 13, Git 12.5) 에 대한 `px` 의 비율을 설정한 크기에 곱한 크기), `panelLeading()`, `panelLine(size)`, `panelRow(min)`. 이것은 `sync.sh` 가 `tkhwang-panel-font`, `file-icons`, `better-changes`, `git-graph`, `files-dev` 에 복사하는 파일 하나다: 앱에서 그중 어느 것을 고쳐도 `backup` 이 되가져오고, 사본들이 서로 다르면 멈춘다. `files-dev` 는 배너의 글자만을 위해 그것을 가진다: 자기 tree 는 `changes-dev` 처럼 기본 크기를 지킨다.

전에는 이것들이 layout 의 `changes` block props (`font`, `font_size`, 배수로 적는 `line_height`) 였고, Changes 만 읽었다. Herdr 자체의 글꼴 설정으로는 이렇게 할 수 없다: 터미널과 인터페이스의 글꼴과 크기는 앱 전체에 걸리고, block 노드의 `ui_font` 는 mod 에 닿지 않는다.

</details>

<details>
<summary><b><code>own/shared/syntax.js</code></b> · Herdr 편집기 밖에서 코드에 syntax 색</summary>

**표시:** `syntax colors`. `better-changes` 와 `tkhwang-markdown` 에 있다

Herdr 의 편집기 (`EditorState`) 는 파일 전체를 Sublime 의 syntax 로 칠한다 (`syntax.rs`); diff 는 mod 가 직접 그리는 행이라서, Changes 의 diff 탭과 파일 탭의 Diff 는 대신 이 파일로 칠한다. 각 줄을 종류별 조각 (keyword, string, comment, function, type, number, constant, variable, property, tag, attribute, heading) 으로 자르고, 행이 조각마다 테마 색으로 그린다: 파일 탭이 Herdr 편집기에도 주는 색이다 (`editorSyntax`: keyword `ansi5`, string `ansi2`, comment `dim`, function `ansi4`, type `ansi3`, number `ansi1`, constant `ansi6`). 그래서 파일이 View, Edit, Diff 에서 같게 읽힌다. 줄 끝에서 열린 채 남은 comment, string, template `${…}`, heredoc, fenced block 은 다음 줄로 이어진다. diff 의 양쪽 (context 와 지운 줄, context 와 더한 줄) 은 각자의 순서로 읽고, hunk 는 새로 시작하거나, 첫 줄이 그렇게 보이면 (` * …`, ` */`) `/* */` comment 안에서 시작한다.

파일 이름과 확장자로 (`languageOf`) JavaScript (JSX 포함), TypeScript, JSON, Python, Ruby, Rust, Go, Java, Kotlin, Scala, Groovy 와 Gradle, Swift, Dart, C, C++, Objective-C, C#, PHP, Lua, Perl, R, Elixir, SQL, shell script, Makefile, Dockerfile, PowerShell, HCL (Terraform), Protocol Buffers, GraphQL, TOML, INI 와 `.env`, ignore 파일, YAML, CSS, SCSS 와 Less, HTML (그 `<script>` 와 `<style>`, 그리고 Vue 와 Svelte 파일도), XML 과 SVG, Markdown (code fence 는 그 언어로) 을 알아본다. 한 줄은 2,000자까지, 조각 240개까지 칠한다. `editorLanguage` 는 Herdr 편집기에 파일이 무엇이라고 알릴지 정한다; 그 syntax 에는 TypeScript, TOML, Kotlin, Swift 가 없어서 가장 가까운 것 (JavaScript, YAML, Scala, Rust 의 것) 을 쓰고, 표가 없는 파일은 자기 확장자를 그대로 둔다.

herdr 호출을 하지 않아서 그냥 node 로 확인할 수 있다. `sync.sh` 가 두 mod 에 복사하는 파일 하나다: 앱에서 어느 쪽을 고쳐도 `backup` 이 되가져오고, 두 사본이 다르면 멈춘다.

</details>

<details>
<summary><b><code>own/mods/tkhwang-view-mode</code></b> · [1] | [1|2] | [1|2/3] 창 전환</summary>

보이는 탭의 main 창 (첫 pane) 과 보조 창들을 바꾸는 전환이 하는 일이다. `tabs-dev` 의 `view mode` 줄들을 탭 바 밖으로 옮긴 것이다. 전환은 탭 바가 `+` 와 Files 사이에 그린다 (아래 `better-tabs` 의 `view mode` 줄): 버튼마다 그것이 보이는 창들의 작은 그림이고, 배너의 메뉴가 매기는 번호를 붙이며, 지금 모드가 밝게 표시되고, 누르면 그 모드를 `tkhwang-view-mode.1`, `2`, `3` 으로 이 mod 에 보낸다. 이 mod 는 아무것도 그리지 않고, copy-on-select 처럼 layout 아래쪽의 빈 0px `view-mode` block 에 놓인다. `tabs-dev` 가 하던 일을 한다:

- **1** 은 main 창을 zoom 해서 보조 창들을 접는다 (계속 실행된다). 사이드 패널은 자리를 지키고, 탭을 바꿀 때나 보이는 탭에서 agent 가 시작하거나 끝나서 접을지가 달라질 때도 그렇다. main 과 보조 창 한두 개인 탭, 또는 창이 더 많고 agent 가 있는 탭을 접는다; 창이 더 많고 agent 가 없는 탭 (`herdr-dev.sh` 의 네 pane dev 탭) 은 1 을 눌러도 모두 둔다.
- **2** 는 main 과 보조 창 하나를 나란히 보인다; main 창만 있는 탭에서 2 를 누르면 가운데를 세로로 나눠 main 의 폴더에서 shell 을 연다. 2 는 탭의 세 번째 창을 닫지 않고 치워 둔다: 그 터미널은 pane 없이 계속 실행된다 (`terminal.park`). 거기서 agent 가 실행 중이면 치우지 않는다.
- **3** 은 main 과, 그 오른쪽에 위아래로 쌓은 보조 창 둘을 보인다; 3 을 누르면 탭에 없는 창을 만들되, 먼저 2 가 치워 둔 shell 을 되돌려 놓아서 (`terminal.keep`) 3 → 2 → 3 에도 history 가 남는다. 탭을 닫으면 그 탭에서 치워 둔 shell 도 끝난다.

모드는 스스로는 손으로 한 zoom 을 건드리지 않고, 탭이 접힌 동안 나눠 넣은 pane 은 보이는 채로 둔다; 어느 버튼이든 (밝은 것도) 누르면 보이는 탭을 그 모드로 만든다 (2 와 3 은 어느 pane 이든 zoom 을 푼다). `herdr-app do tkhwang-view-mode.1` (또는 `2`, `3`; `mobile`, `desktop`, `triple` 도) 이 클릭과 같은 일을 하므로 `keys.json` 의 키로도 할 수 있다; 묶인 키는 없다. 다른 탭 바도 같은 명령을 보내고 shared 모드를 밝게 표시하면 이 전환을 가질 수 있다.

모드, 1 이 zoom 한 pane, 2 가 치워 둔 shell 은 shared `tkhwang-view-mode.view`, `tkhwang-view-mode.zoomed`, `tkhwang-view-mode.parked` 다; 처음 시작할 때 `tabs-dev` 의 `tabs-dev.view*` 를 한 번 넘겨받아서 그 모드와 접힘이 이어진다. 보이는 탭은 render 중이 아니라 매 render 직후에 살펴서, 창이 그려지는 동안 명령을 실행하는 일이 없다.

</details>

<details>
<summary><b><code>own/mods/tkhwang-markdown</code></b> · 파일 탭: View | Diff | Edit</summary>

**표시:** `markdown tab` 과 `file tab`. `file-icons`, `better-changes`, `files-dev`, `tabs-dev` 에, `own/shared/markdown.js` 와 함께; `syntax colors`, `own/shared/syntax.js` 와 함께

Files (`file-icons`) 에서 파일을, 또는 Changes (`better-changes`) 에서 Markdown 파일 (`.md`, `.mdx`, `.markdown`) 을 누르면, Changes 에서 파일을 누르면 diff 가 보이듯이, 그 파일을 가운데에 파일 이름을 딴 따로 된 탭으로 보인다: Files 는 더는 사이드 패널에서 파일을 미리 보이지 않는다. space 마다 이런 탭이 하나 있고 그 자리에서 다시 쓴다: 다른 파일을 누르면 그 파일로 바꾸고 탭을 고른다. Markdown 탭으로 시작해서 그 탭의 mod 이름, shared 키, 명령을 그대로 가지므로, 전부터 열려 있던 탭도 이어진다. Changes 에서 지운 파일은 보이거나 고칠 것이 남아 있지 않으므로 여전히 diff 탭을 연다.

pane 자신의 header 아래 44 px 의 header 에는 파일의 Material 아이콘 (Files 나 Changes 가 그 파일에 그리는 것을 넘겨받는다; 링크로 온 파일은 `.md` 나 일반 파일의 것), 폴더 위에 이름 (`~/…`, 다른 machine 의 space 면 `machine: folder`), 그리고 보이는 모드를 밝게 한 control 하나 **View** | **Diff** | **Edit**, 저장 상태 ("Edited", "Saving…", "Saved"; 다른 machine 의 파일은 "Read only"; 400,000자를 넘으면 "Too large to edit"), Read again, Close 가 있다. Files 에서 누르면 View 로, Changes 에서 누르면 Diff 로 열고, 거기서 header 로 바꾼다. `tkhwang-markdown.view`, `.diff`, `.edit`, `.save` (`herdr-app do`, 또는 `keys.json` 의 키; 묶인 키는 없다) 도 그렇다.

- **View** 는 Markdown 파일을 Herdr 의 `TextView.markdown` 으로 서식을 입혀 그린다. 너비는 920 px 까지이고, 선택할 수 있다; YAML front matter 는 `yaml` code block 으로 보이고, MDX 의 맨 위 `import`/`export` 줄은 뺀다. 다른 파일로 가는 링크는 같은 탭에서 열고, `http(s)` 링크는 브라우저에서 연다. 이미지와 Mermaid 는 그리지 않는다 (`TextView` 가 그리지 않는다). 다른 파일은 Herdr 편집기에서 읽기 전용 소스로, 줄 번호와 접기와 함께 syntax 색으로 보인다: `syntax.js` 가 정한 언어의 Herdr syntax 로 (TypeScript 는 JavaScript 의 것으로, 이런 식이다; 위 `own/shared/syntax.js`), 앞 400,000자까지. 어느 쪽이든 저장했든 안 했든 Edit 에 있는 내용을 보인다.
- **Diff** 는 마지막 commit 이후 바뀐 것이다: 파일이 있는 machine 의 그 폴더에서 그 파일의 `git diff HEAD` 를, 양쪽 줄 번호가 있는 한 열로, 더한 줄은 초록 띠, 지운 줄은 빨간 띠 위에 syntax 색 (`syntax.js`) 코드로, 그 위에 저장소와 `+N −M` 을 보인다; `syntax.js` 가 모르는 언어의 파일은 대신 초록과 빨간 글자다. Git 에 아직 없는 파일이나 commit 이 없는 저장소는 파일 전체를 더한 것으로 보이고, 저장소 밖의 파일은 비교할 것이 없다고 말한다. 4,000자짜리 줄 3,000개까지 자른다.
- **Edit** 은 파일 전체를 그 언어로 Herdr 편집기에서 연다 (줄 번호; Markdown 에는 soft wrap, 코드에는 없음). Markdown 의 색은 일부만이다: Herdr 편집기 (`syntax.rs`) 는 코드 scope 만 색으로 바꿔서, Markdown 표시 (`#`, `**`, `` ` ``, `-`, `>`, `[ ]( )`, fence) 는 테마의 accent 로, fence 의 언어 이름과 링크 제목은 각자 색으로 보이고, 제목, 강조, inline 과 fenced code, URL 의 글은 그냥 보인다. 입력한 것은 멈추고 0.7초 뒤와 ⌘S (다른 곳에서는 Ctrl+S) 에서 저장되고, `writeTextFile` 은 마지막에 읽은 그대로인 파일 위에만 쓴다; Edit 을 떠날 때, 다른 파일을 보일 때, 탭을 닫을 때는 먼저 저장한다. 그 사이 디스크의 파일이 바뀌었으면 (agent 가 썼으면) 아무것도 쓰지 않는다: 막대가 그렇다고 알리고, **Keep mine** (내 것을 그 위에 쓴다) 과 **Take the file's** (내 것을 버린다) 를 보인다; 그 사이 요청한 다른 파일은 고른 뒤에 열린다. 다른 machine 의 파일은 읽을 수 있지만 저장할 수는 없다 (`writeTextFile` 은 여기에만 쓴다).

파일은 폴더가 바뀔 때마다 (`watchFolder`), 다른 machine 에서는 3초마다 다시 읽어서, agent 가 쓰는 것이 쓰는 대로 보인다; 저장하지 않은 글이 있는 동안 그 변경은 위처럼 고르기를 기다린다.

탭은 `own/shared/markdown.js` 가 열고, `file-icons`, `better-changes`, `files-dev`, `tabs-dev` 가 같은 사본을 가진다: `showMarkdown({ file, on, cwd, mode, icon })` 이 `tab.new {mod: "tkhwang-markdown"}` 로 space 의 탭을 열거나 다시 쓰고, 그 탭을 shared `markdown-tab.tabs` (`{ space: { tab, slot, cwd, on } }`) 에, 보이는 것을 `tkhwang-markdown.show` (`{ slot: { file, on, mode, at, icon } }`; 더 새 `at` 은 다른 클릭; `icon` 은 `{ dark, light }`, 테마 밝기마다의 파일 아이콘) 에 기록한다; `markdownTab(space)` 와 `markdownShown(space)` 가 패널들에 어느 탭인지, 어느 파일을 보이는지 알려 준다. 탭이 보이는 동안 Files, Changes, Git 은 파일을 연 폴더 (`cwd`) 를 계속 보이고, Files 는 그 파일의 행을 밝게 표시한다.

</details>

<details>
<summary><b><code>own/mods/tkhwang-update</code></b> · 업데이트 알약: What changed | Update</summary>

설치된 것은 `./sync.sh apply` 가 마지막으로 `~/.config/herdr-app/tkhwang-herdr-mods.json` 에 기록한 것이다: build 한 commit, 그 commit 의 tree, checkout 의 branch, 커밋하지 않은 변경이 있었는지 (알약이 내려받은 사본에는 `.git` 이 없어서, 그 commit 과 tree 는 `TKHWANG_HERDR_MODS_COMMIT` 과 `TKHWANG_HERDR_MODS_TREE` 로 온다). mod 는 3시간마다 GitHub 의 공개 API 에 `main` 의 최신 commit 을 묻고 (`commits/main`, token 없이), 그 commit 이나 설치된 commit 이 새것이면 `main` 이 설치된 commit 보다 더 가진 것을 묻는다 (`compare`). 기록은 1분마다 읽어서, checkout 에서 한 `apply` 도 바로 반영된다.

`main` 에 앱에 없는 것이 있으면, 창 아래쪽 가운데 status bar 위에 알약이 뜬다 (오른쪽 끝은 Herdr 자체의 "Updated to …" 알약 자리다): `● Update for tkhwang-herdr-mods  3 new commits  What changed  Update  ×`. 설치된 commit 이 `main` 의 것이거나, tree 가 같거나 (pull request 가 merge commit 으로 merge 되기 전에 apply 한 branch), `main` 이 가진 것을 모두 가졌으면 (그 위에 쌓은, 아직 merge 하지 않은 작업) 아무것도 보이지 않는다. GitHub 가 둘을 비교할 수 없을 때도 그렇다 (설치된 commit 이 GitHub 에 없거나 (push 한 적 없는 commit 에서 apply 했을 때), 응답이 없을 때): 그때는 `main` 이 설치된 것보다 뒤일 수 있고, 창이 그렇다고 말한다. × 는 그 commit 을 미룬다; `main` 의 다음 commit 이 알약을 다시 불러온다. 다른 떠 있는 block 처럼 다른 가장자리로 끌어 옮길 수 있다.

**Update** 는 그 commit 을 (`codeload.github.com/tkhwang/tkhwang-herdr-mods/tar.gz/<commit>`) 임시 폴더에 내려받고, 그 사본의 `./sync.sh apply` 를 앱 폴더에 대해 실행한다. 떨어져서 (detached) 실행되므로 이 mod 를 다시 읽거나 Herdr 가 다시 시작해도 끝까지 가고, 출력은 매번 새 `~/.config/herdr-app/tkhwang-herdr-mods.log` 에 쓴다. 그 프로세스가 도는 동안 알약이 돌아서 (`Updating tkhwang-herdr-mods…`) 두 번째 update 가 곁에서 시작할 수 없다; 그다음 `Updated tkhwang-herdr-mods to <commit>` 이라고 말하고, `apply` 가 없던 mod 폴더를 만들었으면 "restart Herdr for the new mods" 를 붙인다 (Herdr 는 새 폴더를 다음 시작 때 읽는다). 실패하면 `tkhwang-herdr-mods update failed` (프로세스가 어떻게 끝났는지 말없이 끝났으면 `didn't finish`: kill 되었거나 machine 과 함께 꺼진 경우) 와 함께 **Details** (출력한 것) 와 **Retry** 를 보인다. × 를 누를 때까지 그대로이고, × 는 그 commit 도 미룬다. 여느 `apply` 처럼 바꾸는 파일은 모두 먼저 `~/.config/herdr-app.bak-<time>-<pid>/` 로 옮기므로, 마지막 `backup` 이후 앱에서 고친 것은 거기로 간다.

**What changed** 는 pull request (`#11` 과 그 merge commit 의 제목) 와 그 commit 들을 최신 것부터 보이는 창을 연다. 각각 누르면 GitHub 에서 열리고, **Later** (× 와 같다), **GitHub** (compare 페이지), **Stop checking** (더는 묻지 않는다), **Update now** 가 있다. `herdr-app do mod.open --name tkhwang-update` 는 할 말이 무엇이든 (설치된 것, GitHub 에 물은 때, 마지막 오류) 그 창을 열고, 거기서 **Check now** 는 GitHub 에 바로 묻고 Stop checking 뒤에도 다시 묻기 시작한다. 알약이 보이는 동안은 `herdr-app do` 나 `keys.json` 의 키로 `tkhwang-update.open`, `tkhwang-update.check`, `tkhwang-update.update` (제안된 것을 설치) 도 받는다; 묶인 키는 없다.

상태는 shared `tkhwang-update` 다. 무엇을 확인할지는 `model.js` 의 `REPO` 와 `BRANCH` 가 정한다: fork 는 `REPO` 를 바꾼다.

</details>

<details>
<summary><b><code>own/mods/tkhwang-ports</code>, <code>own/shared/listeners.js</code>, <code>own/shared/tailscale.js</code></b> · dev server 를 스스로 찾고 Tailscale 로 공유</summary>

**표시:** `dev ports`. `better-spaces`, `spaces-dev`, `agents-dev` 에, `own/shared/ports.js` 와 함께

**스스로 찾기.** `herdr-dev.sh` 가 알리는 서버 (`FE 3011`, `BE 5010`) 말고도, space 의 터미널에서 실행한 프로그램이 여는 TCP 포트를 Spaces 와 Agents 에 `:5173` 처럼 보인다. 세 개까지 보이고 나머지는 `+N` 이다. `listeners.js` 가 5초마다 (창이 가려져 있으면 30초마다) 이 컴퓨터만 살핀다. 다른 machine 은 보지 않는다. 포트는 그 프로그램을 실행한 터미널의 것이고, 터미널은 자기 space, 자기를 띄운 터미널의 space (`hc run`), 또는 자기 폴더가 들어 있는 space 에 속한다. agent 와 도구가 시스템이 골라 준 포트를 여는 49152 이상, 그리고 데이터베이스, broker, debugger 는 뺀다.

**배지를 누르면** 그 space 의 서버들, **Open in browser**, **Share on Tailscale** 이 있는 팝업이 열린다. 스위치는 `tailscale serve --bg --https=<port> http://localhost:<port>` 를 실행하고, 같은 tailnet 의 휴대폰에서 `https://<이 컴퓨터>.<tailnet>.ts.net:<port>/` 로 열 수 있다. **Copy** 가 그 주소를 복사한다. 공유 중인 포트는 배지에 점이 붙는다. Tailscale 이 이미 다른 것을 내보내는 포트는 건드리지 않는다.

**공유는 스스로 끝난다.** 그 space 의 서버가 그 포트에 30초 동안 없거나 (창이 가려져 있으면 길게는 1분쯤; 그래서 재시작해도 공유가 남는다), 그 포트가 다른 space 에서 발견되면 끝낸다. 같은 space 의 다른 서버가 그 포트를 열면 재시작으로 본다. 여기서 켠 공유만 그렇게 끝내고, 손으로 설정한 것은 두어 둔다 (여기서 켠 공유 위에 똑같은 것을 손으로 다시 설정한 경우는 예외다: Tailscale 이 둘을 구분해 주지 않는다). Herdr 가 열려 있어야 한다: Herdr 를 닫으면 공유는 재부팅 뒤에도 남고, Herdr 를 다시 열거나 `tailscale serve reset` 을 할 때까지 이어진다.

**필요한 것:** 이 컴퓨터와 휴대폰에 [Tailscale](https://tailscale.com/download/mac) 을 설치하고 같은 tailnet 에 로그인한다. HTTPS 인증서와 Serve 가 켜져 있어야 한다 (Serve 가 꺼져 있으면 팝업이 켜는 페이지로 연결한다). dev server 가 새 host 이름을 거절할 수 있다: Vite 는 `server.allowedHosts` 에 `.ts.net` 을 넣는다. API 를 `localhost` 로 부르는 frontend 는 휴대폰에서 API 를 찾지 못한다; API 포트도 공유해 그 주소를 쓰거나, frontend 서버가 proxy 하게 한다.

`node --test tests/*.test.mjs` 가 셋의 테스트를 실행한다. `tailscale.js` 는 가짜 `tailscale` 로 시험한다.

</details>

<details>
<summary><b><code>own/mods/tkhwang-phone</code></b> · 휴대폰에서 같은 터미널로 이어서 작업</summary>

터미널은 창이 아니라 herdr-core 에 살아 있으므로, 휴대폰의 [Herdr 앱](https://apps.apple.com/us/app/herdr/id6828898364) 이 SSH 와 Tailscale 로 여기 열린 바로 그 터미널에 붙는다. 포트 공유는 dev server 의 화면을 보는 것이고, 이것은 터미널과 agent 를 이어받는 것이다.

상태 바 오른쪽의 **Phone** (키로는 `mod.open:tkhwang-phone`) 을 누르면 팝업이 열려 Tailscale 이 연결됐는지, SSH 가 22번 포트에서 답하는지, herdr-core 가 실행 중인지 보이고, 빠진 것은 켜는 곳으로 연결한다. `<user>@<이 컴퓨터>.<tailnet>.ts.net` 주소도 복사한다. 열려 있는 동안 5초마다 다시 확인한다.

**Mac 마다 한 번:**
1. SSH 옆의 **Turn on** 이 시스템 설정 > 일반 > 공유를 연다. 원격 로그인을 내 계정에만 켠다.
2. 휴대폰 앱에서 복사한 주소로 Mac 을 추가하고 **Sign in once** 를 고른다: Mac 로그인 비밀번호를 한 번 넣으면 앱의 키가 이 Mac 의 `~/.ssh/authorized_keys` 에 들어간다. 앱이 묻는 지문은 Mac 에서 `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` 가 보이는 것과 같아야 한다.

원격 로그인은 tailnet 뿐 아니라 Mac 이 연결된 모든 네트워크에서 답한다. 키로 접속되면 비밀번호 로그인을 끈다: `/etc/ssh/sshd_config.d/` 의 파일에 `PasswordAuthentication no` 와 `KbdInteractiveAuthentication no`. 회사 노트북은 SSH 와 Tailscale 을 써도 되는지 먼저 확인한다.

**Off desk** 는 `caffeinate` 하나로 Mac 이 쉬는 동안 잠들지 않게 하고, 12시간 뒤 스스로 끝난다; 그동안 버튼에 점이 붙는다. Herdr 를 닫아도 이어지고, 재부팅하면 끝난다. 덮개를 닫거나 배터리가 다 되면 그래도 잠들 수 있다.

</details>

<details>
<summary><b><code>own/mods/tkhwang-orchestrator</code>, <code>own/shared/section-fold.js</code></b> · Orchestrator 목록, 그리고 사이드바 목록 접기</summary>

**표시:** `section fold`. `better-spaces` 와 `agents-dev` 에 있다

사이드바의 첫 목록이다. Spaces 는 일이 있는 곳, Agents 는 일하는 agent 이고, orchestrator 는 그 일을 시키고 챙기는 터미널이다: 이야기를 나누는 coding agent 가 그 안에서 돈다. 지금은 다른 터미널과 똑같은 터미널이고, 목록이 더 하는 일은 아직 정하지 않았다.

터미널은 hc label `orchestrator` 를 가진 동안 orchestrator 다. herdr-core 가 label 을 터미널과 함께 두므로 다시 시작해도 남고, 다른 프로그램도 `hc ls --label orchestrator=1` 로 그것들을 찾는다 (`hc label <터미널> orchestrator=1` 로 달고 `orchestrator=` 로 뗀다). 행은 Agents 목록의 행처럼 그린다: agent 색 칸의 아이콘, agent 가 하는 일 (pane 이름, 없으면 agent 가 정한 제목, 없으면 그 종류), 그 아래 흐린 줄에 있는 곳 (space 와 branch), 그 상태가 된 뒤 지난 시간, 오른쪽 끝의 상태 표시 (`play.svg`, `pause.svg`, `stop.svg`, Spaces, Agents 목록과 같은 파일). 누르면 그 터미널로 가고, 행에 마우스를 올리면 뜨는 핀을 누르면 label 만 뗀다: 터미널은 있던 곳에서 계속 돈다.

`+` 는 메뉴를 연다: **Terminal**, 설치된 agent 들 (Herdr 의 `+` 메뉴와 같은 `knownAgents()`), **Use the focused terminal**. 앞의 둘은 `orchestrator` 라는 이름의 space 의 새 탭에서 시작하고 (그 space 가 없으면 focus 된 터미널의 폴더에 만든다), 새 pane 이 생기면 그 터미널에 label 을 단다. 마지막 것은 focus 된 터미널을 있던 자리에 둔 채 label 만 단다. 메뉴는 누르는 순간 닫히는 popup (같은 mod, props `{ menu: true }`) 이라, 고른 것을 shared `tkhwang-orchestrator.request` 에 남기기만 하고 사이드바의 사본이 실행한다.

같은 일을 이름으로도 시킨다. command palette 의 **Orchestrator** 묶음 (`mod.json` 의 `palette`) 이나 `keys.json` 의 키로: `tkhwang-orchestrator.new` (메뉴), `.terminal` (터미널 시작), `.adopt` (focus 된 터미널을 넣기), `.focus` (orchestrator 로 가기: orchestrator 에 있으면 다음 것으로, 다른 곳에 있으면 나를 가장 기다리는 것으로). 묶인 키는 없고, 사이드바가 보이는 동안에만 듣는다.

목록은 자기 행만큼의 높이다 (4 행까지, 그 뒤로는 scroll): 행이 바뀌면 자기 layout block (`orchestrator`) 의 크기를 `layout.resize` 로 맞춘다. 실행하는 프로그램은 `hc label` 하나이고, 네트워크에 닿지 않는다. orchestrator 의 space 와 agent 는 Spaces 와 Agents 목록에도 그대로 보인다.

`own/shared/section-fold.js` 는 세 목록 (Orchestrator, Spaces, Agents) 을 접는 도구이고, `sync.sh` 가 `tkhwang-orchestrator`, `better-spaces`, `agents-dev` 에 복사한다. 목록 이름 뒤에 chevron 이 붙는다 (펴져 있으면 아래, 접혀 있으면 오른쪽): 이름을 누르면 목록이 머리줄만 남게 접히고, 다시 누르면 펴진다. 접힌 머리줄에는 그 안의 가장 급한 상태 표시가 남고 (Agents 는 agent 수도), 좁은 rail 에서는 chevron 과 그 표시만 남는다. 접힘은 따로 둔 값이 아니다: layout block 이 px 크기이고 머리줄보다 높지 않으면 접힌 것이다 (`isFolded`). `fold()` 가 `layout.resize {id, px}` 로 그렇게 만들고, Herdr 가 그 크기를 layout 의 다른 클릭과 함께 보관하므로 다시 시작해도 접혀 있으며, 비운 자리는 펴진 목록이 가진다. 접기 전의 크기는 shared `sidebar.unfolded` (`{ block id: { px } | { weight } }`) 에 두고 `unfold()` 가 그리로 돌아간다. 그래서 layout 은 block 이 머리줄 높이까지 줄어들게 해야 한다: 세 block 의 `min` 이 20 이다. `shares()` 는 목록이 자기 column 의 자리를 다른 목록과 어떻게 나누는지 알려 준다 (자기 weight 와 weight 크기인 다른 목록들의 weight 합): Agents 목록의 `bottom up` 이 쓴다.

</details>

### Herdr 자체 mod, 고친 것

`kind: herdr`: `upstream/<mod>/` 는 복제한 버전의 기본 mod, `patches/<mod>.patch` 는 내 변경이다.

<details>
<summary><b><code>agents-dev</code></b> · Agents 목록 · Herdr 의 <code>agents</code> 0.1.11 복제본</summary>

**표시:** `space headers`, `status mark`, `current highlight`, `current agent`, `current space`, `nested rows`, `wrapper repos`, `sidebar size`, `branch color`, `agent branch`, `space select`, `agent name`, `agent color`, `dev ports`, `section fold`, `bottom up`

"Grouped by space" 머리줄에 space 의 색 이니셜 (Spaces 목록이 그리는 것처럼; `space initials` 표시), 굵은 이름, 구분선을 두고, ahead, behind, PR 은 두지 않는다 (space 의 git 상태는 Spaces 목록이, 누가 어디서 일하는지는 Agents 목록이 보인다); patch 는 `space headers` 표시. 정렬을 고르기 전에는 space 로 묶는다 (기본값은 space 머리줄이 없는 Priority); 고른 것은 이 저장소가 아니라 앱이 기억한다. space 머리줄을 누르면 agent 들을 접는 대신 Spaces 목록의 행처럼 그 space 를 고른다: space 의 agent 들은 늘 보인다 (`space select` 표시). Priority 의 section 머리줄은 여전히 접히고, agent 의 chevron 도 그 sub-terminal 을 접는다.

Spaces 를 접어도 Agents 에서 실행 중인 dev server 의 포트를 볼 수 있다 (`dev ports` 표시). **Grouped by space** 에서는 space 이름과 branch 아래에 한 번만 보인다. **Priority** 에서나 그 space 의 agent 를 모두 고정했을 때는 그 space 의 첫 번째 보이는 행 아래에 나온다. 실행 중인 서버마다 `FE 3011`, `BE 5010` 같은 배지가 붙는다. 숫자는 본문 색이고, FE 와 BE 는 사람이 띄운 서버면 보라색, agent 가 띄웠으면 청록색이다. 여러 task 가 한 space 를 쓰면 한 줄에 하나씩 배지 오른쪽에 task 이름을 보인다. 마우스를 올리면 전체 task 이름, 포트, 각 서버를 띄운 주체를 확인할 수 있다. Spaces 목록이 접힌 동안에도 `own/shared/ports.js` 가 상태 파일을 읽어 shared `space.ports` 로 두 목록에 전달한다. 알리지 않은 서버는 `:5173` 으로 보이고 (위의 `tkhwang-ports`), 어느 배지든 누르면 팝업이 열린다.

agent 행마다 오른쪽 끝에 Herdr 의 상태를 Spaces 목록의 media 버튼으로 그린다 (`play.svg`, `pause.svg`, `stop.svg`, `better-spaces` 와 같은 파일): 일하는 중이면 멈춰 있는 파란 재생 ▶, 나를 기다리면 숨 쉬는 주황 일시정지 ❚❚ (Herdr 가 **Needs you** 라고 쓰던 것), 끝나면 초록 정지 ■, 쉬고 있으면 Herdr 의 고리. 색은 Spaces 목록의 것이다: 기다림은 주황 (`#f97316`), 끝남은 초록 (`#22c55e`) (`status mark` 표시). 행은 Spaces 목록의 배경을 따른다 (`current highlight`, `status mark` 표시): 나를 기다리는 agent 는 옅은 주황, 일하는 agent 의 행은 옅은 파랑; 어느 행에도 테두리는 없다. Grouped by space 에서 현재 space 의 머리줄과 그 agent 들은 옅은 중립색 블록 하나 (글자색 10 %) 에 담기고, 그 왼쪽 가장자리를 따라 글자색 3 px 막대가 있다. 현재 agent 의 행은 굵은 이름, 테마 accent 파랑의 옅은 색 (`agentTint`; 나를 기다리면 대신 더 짙은 주황), 그리고 그 파랑의 자기 막대 (`currentBar`) 를 space 의 막대 안쪽에 둔다: 흰 `|` 는 space, 파란 `|` 는 agent; space 의 유일한 agent 에는 막대가 없다. 끝난 agent 의 행은 옅은 초록이고, agent 가 일하는 다른 space 는 막대 없이 같은 중립색 블록에 담긴다. space 머리줄이 없는 Priority, 고정한 행, 좁은 rail 에서는 agent 의 막대가 행의 가장자리에 놓인다. 현재 agent 는 pane 이나 layout 의 terminal block 에서 focus 된 agent 다; 어느 agent 에도 focus 가 없으면 (Files, Changes, 파일 탭, shell) 현재 space 에서 마지막으로 focus 된 agent (mod 의 storage 에 space 마다 두고, 닫힌 space 의 기록은 지운다), 아니면 보이는 탭의 agent, 아니면 그 첫 agent 다 (`current agent` 표시; `current()`).

현재 space 블록 안에서 agent 행은 왼쪽 22px, 오른쪽 6px 여백을 두어, 행의 배경과 focus 막대가 space 안쪽에 그려진다. 블록은 머리줄 아래 4px, 마지막 행 아래 6px 를 비운다 (둘 다 `row_scale` 을 따른다).

space 머리줄 아래에서 agent 행과 그 sub-terminal 행은 22px 들어간다 (머리줄의 avatar 와 간격, Spaces 목록이 worktree 를 들이는 깊이). 그래서 space 는 제목으로, agent 들은 그 아래 항목으로 읽힌다; space 를 스스로 밝히는 고정한 행과 priority 행은 가장자리에 둔다 (`nested rows` 표시; 깊이는 `NEST` 상수가 정한다).

workbranch task space 의 머리줄은 Spaces 목록처럼 이름과 이니셜을 붙인다: 저장소 하나짜리 task 는 그 저장소 이름, 여럿인 task 는 task 폴더 이름. 이름 아래 줄에는 task 의 branch 가 있다 (어느 task 인지 말해 준다): 저장소가 하나면 그것의, 여럿이면 모두 같을 때 그 branch (서로 다르면 없음). Spaces 목록처럼 초록이고, task 의 branch 를 벗어난 저장소가 있으면 노랑이다 (`branch color` 표시); 여러 저장소 task 에서는 agent 의 행이 그 폴더가 든 저장소 이름을 보인다 (`backend`; task 자신의 폴더면 없음). `better-spaces` 의 shared `better-spaces.wrappers` 에서 읽는다 (`wrapper repos` 표시).

space 머리줄의 branch 는 그 space 의 (첫 터미널의) branch 라서, 다른 branch 의 agent 들을 담은 space (tk-octo 의 `/start-task` 는 한 space 에 branch 마다 탭을 연다) 는 모두 그 branch 에서 일하는 것처럼 읽혔다. 그래서 agent 마다 branch 도 읽는다: 저장소 안이면 그 pane 의 branch; pane 에 branch 가 없으면 space 의 machine 에서 그 폴더에 `sh` 스크립트 `TASK_BRANCHES` 를 실행해 읽는다 (아직 읽지 않은 폴더는 바로, 그 뒤로는 30초마다): workbranch task 폴더에서는 저장소들이 모두 한 branch 일 때 그 branch, 저장소 (Herdr 가 branch 를 주지 않는 detached HEAD) 에서는 그 저장소의 것, 없으면 `detached`. branch 를 아는 agent 가 머리줄의 branch 에 있지 않거나 space 의 agent 들이 서로 다른 branch 에 있으면, 머리줄은 branch 를 보이지 않고 agent 행마다 이름 뒤에 branch 표시와 함께 머리줄의 초록으로 자기 branch 를 보인다; agent 의 branch 이름을 딴 탭 (`feature/x` 에는 `feature-x` 도 같은 이름으로 친다) 의 행도, 행 위나 행 안에서 그 branch 를 말하는 것이 없으면 그렇게 자기 branch 를 보인다: 머리줄에 branch 가 없는 space 에서, 그리고 머리줄이 없는 행 (Priority, 고정한 행) 에서는 space 이름까지 그 branch 를 딴 것이 아닐 때 (branch 는 이제 행의 이름이 아니다: `agent name`). agent 들이 모두 space 의 branch 에 있으면 전과 같다 (`agent branch` 표시).

agent 행은 모두 같은 방식으로 읽힌다 (`agent name` 표시): agent 가 하는 일만 보이고, 어느 agent 인지는 아이콘이 말한다. Herdr 의 행은 탭 이름을 따라서, 어떤 행은 branch 로 (tk-octo 가 branch 이름을 붙인 탭), 어떤 행은 agent 종류로 (숫자 탭에 혼자 있는 agent), 또 어떤 행은 `2`, `3` 으로 (숫자 탭의 여러 agent) 읽혔다. 하는 일은 누군가 pane 에 붙인 이름, 없으면 누군가 탭에 붙인 이름 (탭에 그 agent 하나만 있을 때), 없으면 agent 가 터미널에 올린 제목이다 (Claude Code 는 세션의 주제); 어느 것이든 행과 머리줄이 이미 말한 것보다 더 말할 때만이다 (`echoes`: agent 의 종류, 그 space 나 task, 그 branch, 저장소, 폴더가 아닐 때. Codex 의 제목은 폴더뿐이다; shell 의 경로나 `user@host` 도 아니다). 그중 어느 것도 없는 agent 는 그 종류, 곧 program 의 이름으로 부른다 (Claude Code, Codex, Grok). 행이 자른 제목은 마우스를 올리면 전체가 보인다. 탭 번호는 이름 뒤의 `#2` 로만, 그것 없이는 같게 읽힐 한 space 의 행들에만 보인다 (제목 없는 Claude Code 둘이 서로 다른 탭에 있을 때). 위에 space 머리줄이 없는 행 (Priority, 고정한 행) 은 이름 자리에 space 를 두고, 그 뒤에 흐리게 agent 가 하는 일을, 없으면 그 space 에 agent 가 더 있을 때 그 종류를 둔다.

행의 아이콘은 그 agent 의 색 칸 위에 놓인다 (`agent color` 표시; `main.js` 위쪽의 `BRAND`): Claude Code 의 주황과 Codex 의 파랑은 아이콘 자체의 색이고, 표에 없는 agent (마크가 검정이나 흰색인 Grok) 는 글자색, 곧 회색 칸이다. 색은 칸에만 있다 (옅은 바탕과 테두리): 행의 배경과 오른쪽 끝의 표시는 여전히 상태의 것이고, 거기서 주황은 나를 기다림, 파랑은 일하는 중이다. Herdr 의 program 표는 모든 agent 에 같은 어두운 칸을 주므로 색은 여기에 둔다; 터미널의 테두리로는 보일 수 없다. layout 이 모든 pane 을 같은 테두리로 그리기 때문이다.

layout 의 `agents` block props 가 Spaces 목록과 같은 방식으로 목록의 크기를 정하고, 글꼴은 인터페이스 글꼴이다 (`sidebar size` 표시; `main.js` 맨 위의 `fs` 와 `rowPx`): `font_size` 는 기본 목록을 그리는 13 px 자리에 들어가고 모든 글자 크기가 그에 따라 바뀐다 (여기는 12), `row_scale` 은 모든 행과 머리줄의 높이에 곱한다 (여기는 0.85). 둘이 없으면 인터페이스 글자 크기를 따르지 않는 기본 크기를 지킨다. 자기 props 를 가진 overlay 인 정렬 메뉴도 기본 크기를 지킨다.

목록 이름 **Agents** 를 누르면 머리줄만 남게 접히고, 다시 누르면 펴진다 (`section fold` 표시; 위 `section-fold.js`): 접힌 머리줄에는 agent 수와 그중 가장 급한 상태 표시가 남고, 정렬 버튼은 빠진다. 머리줄이 없는 좁은 rail 에서는 chevron 과 그 표시가 한 행으로 남는다.

목록은 사이드바 바닥에 붙어 있고 위로 자란다 (`bottom up` 표시): block 은 머리줄과 행만큼의 높이이고, 나머지 자리는 Spaces 목록이 쓴다. block 은 weight 크기로 남고, mod 가 그 높이가 되는 weight 를 `layout.resize` 로 정한다. 그 높이는 weight 크기인 목록들이 나누는 자리의 60 % 까지이고 (`MOST`), 넘으면 목록이 scroll 된다; 그 자리는 block 자신의 높이와 weight 들에서 계산한다 (`section-fold.js` 의 `shares()`; mod 는 column 의 높이를 받지 못한다). 행이나 그 자리가 바뀔 때 다시 맞추고, 창 크기를 바꾸는 동안처럼 자리만 바뀔 때는 멈춘 뒤 (150 ms, `SETTLE_MS`) 에 맞춘다. 자리를 나눌 다른 목록이 없으면 (Spaces 를 접었을 때) block 이 그 자리를 다 가지고, 행은 그래도 바닥에 놓인다: 행 위에 남는 높이만큼의 빈 칸을 둔다.

</details>

<details>
<summary><b><code>tabs-dev</code></b> · fallback 탭 바 · Herdr 의 <code>tabs</code> 0.1.11 복제본</summary>

**표시:** `open with zed`, `tab width`, `tab kind`, `git graph`, `markdown browser`, `view mode`

layout 에서는 `better-tabs` 로 바꾸고 fallback 으로 남겨 둔다: layout 의 `tabs` block 에 `tabs-dev` 를 다시 넣으면 바뀐다. 그 `view mode` 줄들 (아래 창 전환) 은 자기 shared 키로 `own/mods/tkhwang-view-mode` 에서도 이어진다: `tabs-dev` 를 다시 쓸 때는 layout 의 `view-mode` block 을 뺀다.

`+` 버튼이 `herdr-open-with-zed` 를 여는 (한 행 더 높은 543px) 기본 탭 바의 복제본이다; patch 는 `open with zed` 표시. 탭은 너비가 적어도 180px 이라 이름이 짧아도 누르기 쉽고, 오른쪽 끝에 상태 점과 닫기 버튼이 있다 (`tab width` 표시).

어느 pane 에든 agent 가 있는 탭은 노랑 (`#facc15`) 으로 칠한다. agent 탭이 가장 중요해서 가장 눈에 띄는 색이다. 다른 탭은 테마의 회색을 지키되 늘 테마 foreground 의 25% 로 테두리를 그린다 (활성 탭은 40% 이고 채우기도 한다). 기본 탭 바는 비활성 탭을 맨 글자로 그리고, 테마 자체의 테두리 색은 탭 바 위에서 거의 사라지기 때문이다 (`tab kind` 표시).

Files 와 Changes 옆의 **Git** 버튼이 같은 사이드 패널에 `git-graph` 를 연다 (`git graph` 표시; 패널의 `graph` block 은 `config/layouts/tkhwang-herdr.json` 에 있다).

**Git** 뒤, 가는 선 너머의 Markdown 아이콘 (Files, Changes, Git 보다 덜 쓰여서 아이콘만 있다; 툴팁이 이름을 알린다) 은 열린 패널이 가리키는 Markdown 파일 (Files 의 미리보기, 또는 Changes 에서 고른 파일) 을 가운데 파일 탭 (위 `tkhwang-markdown`) 에 보인다. space 마다 하나이고, 다음 클릭에 그 자리에서 바뀌며, 그 탭이 보이는 동안 밝게 표시된다; Markdown 파일을 고르기 전에는 흐리다 (`markdown browser` 표시; `markdown.js`, shared `markdown-tab.tabs` 와 `tkhwang-markdown.show`). 아이콘은 `markdown-browser` 의 것이다.

`+` 오른쪽에 탭의 main 창 (첫 pane) 과 보조 창들을 위한 [1] | [1|2] | [1|2/3] 전환이 있다: 버튼마다 그것이 보이는 창들의 작은 그림이고, 배너의 메뉴가 매기는 번호를 붙인다. 1 은 main 창을 zoom 해서 보조 창들을 접고 (계속 실행된다) 파일 패널은 자리를 지킨다. 탭을 바꿀 때나 보이는 탭에서 agent 가 시작하거나 끝나서 접을지가 달라질 때도 그렇다. 2 는 둘을 나란히 보이고, main 창만 있는 탭에서 2 를 누르면 가운데를 세로로 나눠 main 의 폴더에서 보조 shell 을 연다. 3 은 main 과 그 오른쪽에 위아래로 쌓은 보조 창 둘을 보이고, 3 을 누르면 탭에 없는 창을 만든다: main 하나면 가운데를 세로로 나누고, 그다음 두 번째 창을 가로로 나눠 세 번째를 만든다. 모두 main 의 폴더에서 연 shell 이다; 창이 둘인 탭은 두 번째 창 아래에 세 번째만 받는다. 2 도 3 도 탭에 이미 있는 창은 옮기지 않아서, 3 은 main 하나이거나 main 과 그 오른쪽 창 하나인 탭에만 그림의 모양을 준다: 위아래로 쌓인 두 창은 셋이 쌓인 모양이 된다. 2 는 탭의 세 번째 창을 닫지 않고 치워 둔다: 그 터미널은 pane 없이 계속 실행되고 (`terminal.park`), 3 이 바로 그 shell 을 두 번째 창 아래에 되돌려 놓는다 (`terminal.keep`). 그래서 3 → 2 → 3 에도 history 가 남는다; 되돌릴 것이 없을 때만 새로 만든다. agent 가 실행 중인 세 번째 창은 보이는 채로 둔다. 치우면 그 상태가 탭과 agent 목록에서 사라지기 때문이다. 1 의 접기처럼, 치우기와 되돌리기도 탭을 바꿀 때 일어나고, 나누기나 agent 시작에서는 일어나지 않는다; 탭을 닫으면 그 탭에서 치워 둔 shell 이 끝난다. 1 은 main 과 보조 창 한두 개인 탭 (2 와 3 이 만드는 것), 또는 창이 더 많고 agent 가 있는 탭을 접는다; 창이 더 많고 agent 가 없는 탭 (`herdr-dev.sh` 의 네 pane dev 탭) 은 1 을 눌러도 모두 두고, 1 이 거기 남긴 zoom 은 그 탭이 보일 때 풀린다. 모드는 스스로는 손으로 한 zoom 을 건드리지 않고, 탭이 접힌 동안 나눠 넣은 pane 은 보이는 채로 둔다. 어느 버튼이든 (밝은 것도) 누르면 보이는 탭을 그 모드로 만든다: 2 와 3 은 어느 pane 이든 zoom 을 풀고, 1 은 (위처럼) 접는 탭을 main 창으로 접으며 손으로 한 zoom 을 옮긴다 (`view mode` 표시; shared `tabs-dev.view`, `tabs-dev.view-zoomed`, `tabs-dev.view-parked`).

</details>

<details>
<summary><b><code>files-dev</code></b> · fallback Files 패널 · Herdr 의 <code>files</code> 0.1.13 복제본</summary>

**표시:** `markdown tab`, `panel folder`

layout 에서는 `file-icons` 로 바꾸고 fallback 으로 남겨 둔다: layout 의 `files` block 에 `files-dev` 를 다시 넣으면 바뀐다.

기본 Files 패널 (0.1.13) 의 복제본이다. 미리보기가 보이는 파일을 shared `files-dev.shown` 으로 알려서 `tabs-dev` 의 Markdown 아이콘이 그것을 보일 수 있게 하고 (`better-tabs` 에서는 쓰지 않는다), 파일 탭이 보이는 동안에는 space 폴더로 건너뛰지 않고 그 파일이 온 폴더를 계속 보인다 (`markdown tab` 표시; `markdown.js` 는 `tabs-dev` 의 것과 같은 파일).

focus 된 pane 의 폴더 대신 Changes 와 Git 도 보이는 폴더를 보이고 (header 위 배너에 그 이름이 있다), Changes 의 diff 탭에서는 그 diff 의 저장소에 머문다 (`panel folder` 표시; 위 `panel-folder.js`).

</details>

<details>
<summary><b><code>spaces-dev</code></b> · fallback Spaces 목록 · Herdr 의 <code>spaces</code> 0.1.11 복제본</summary>

**표시:** `dev ports`

space 마다 그 아래에 dev server 포트를 보인다 (Agents 와 같은 `FE 3011`, `BE 5010` 배지). `herdr-dev.sh watch` 가 쓰는 파일에서 읽는다 (tkhwang-dotfiles 의 [`scripts/projects/fullstack-multi-repo/`](https://github.com/tkhwang/tkhwang-dotfiles/tree/main/scripts/projects/fullstack-multi-repo) 참고); patch: `own/shared/ports.js` (`better-spaces` 와 `agents-dev` 도 같은 파일을 가진다) 와 `dev ports` 표시 줄들. layout 에서는 `better-spaces` 로 바꾸고 fallback 으로 남겨 둔다.

</details>

<details>
<summary><b><code>changes-dev</code></b> · fallback Changes 패널 · Herdr 의 <code>changes</code> 0.1.11 복제본</summary>

**표시:** `wrapper repos`

workbranch wrapper 폴더 (저장소가 아니고, 바로 아래에 `backend/`, `frontend/` 같은 저장소가 있는 폴더) 에서 저장소마다 변경 수가 붙은 저장소 선택기; commit 은 고른 저장소로 간다; patch 는 `wrapper repos` 표시. `better-changes` 와 달리 배너에서 고른 것이 아니라 focus 된 pane 을 따라간다.

</details>

### 오픈소스 mod, 고친 것

patch 가 있는 `kind: oss`.

<details>
<summary><b><code>better-spaces</code></b> · Spaces 목록 · <a href="https://github.com/munza/herdr-mods/tree/main/better-spaces">munza/herdr-mods</a> 의 <code>77d94f7</code>, patch 있음</summary>

**표시:** `dev ports`, `space colors`, `status mark`, `current highlight`, `wrapper repos`, `sidebar size`, `section fold`

[munza/herdr-mods](https://github.com/munza/herdr-mods/tree/main/better-spaces) 의 `77d94f7` (space 행에 오른쪽 정렬한 branch, 중첩된 worktree, `gh` 에서 읽는 PR 상태) 을 spaces block 에 둔다. 같은 `dev ports` 줄을 patch 로 더하고 (`ports.js` 와 `dev ports` 표시 줄들), `updateColors` 는 시작한 뒤 shared `space.colors` 를 2초까지 기다린다 (`space colors` 표시): 그러지 않으면 첫 tick 이 모든 space 의 색을 다시 칠했다. `git`, `hc`, `gh` 를 실행한다 (GitHub 에는 로컬 `gh` 로그인으로). 첫 터미널이 workbranch task 폴더 (저장소가 아니다: 담은 저장소들 옆에 `.workbranch.task` 파일이 있는 폴더로, 예를 들어 `feature-login-task-a/backend` 와 `feature-login-task-a/frontend` 의 것. 그 파일보다 먼저 만든 task 면 프로젝트의 `.workbranch.config` 바로 아래 `_base` 가 아닌 저장소 폴더) 나 그 바로 안의 저장소에 있는 space 는 행의 너비를 다 쓰고 (이름 옆에 아무것도 없다) 그 아래에 흐린 줄 하나를 둔다. 저장소 하나짜리 task 는 그 저장소 이름 (`tkhwang-herdr-mods`) 으로 부르고, 그 줄에 저장소의 branch (`feat/update-1105-part2`), ahead, behind 를 보인다: 저장소 먼저, 그다음 어느 task 인지 말해 주는 branch. 여러 저장소 task 는 task 폴더 이름 (`feature-login-task-a`) 으로 부른다. 그 저장소들은 어느 task 에서나 같기 때문이다. 그 줄에는 프로젝트 (`.workbranch.config` 의 `PROJECT_NAME`) 와, 할 말이 있는 저장소만 이름으로 보인다: task 의 것이 아닌 branch, ahead, behind. 저장소 하나의 branch 는 초록이고 (Agents 목록처럼 `branch color` 표시), task 의 것이 아닌 branch 는 둘 다에서 노랑이다: task 파일의 `REPO_BRANCH`, 없으면 폴더 이름의 `-` 를 `/` 로 읽은 것. workbranch 가 폴더 이름을 그렇게 짓는다. 모든 저장소의 branch 는 그 줄의 툴팁에, 프로젝트, task, 폴더는 이름의 툴팁에 있다. 사람이 이름을 붙인 space 는 그 이름을 지키고, 저장소 하나의 branch 앞에 저장소 이름을 붙인다. task 들은 Agents 목록을 위해 shared `better-spaces.wrappers` 로 알린다 (`wrapper repos` 표시; `TASK_INFO`, task 확인 뒤의 `better-changes` 저장소 loop, 저장소 6개까지, 창이 활성인 동안 15초마다와 space 에서 명령이 끝난 뒤에 읽는다). task 폴더에는 PR 상태가 없다.

함께 merge 한 것: [filipores/herdr-spaces-status](https://github.com/filipores/herdr-spaces-status) 의 `4881e68` 의 navigation (`navigation.js`; 명령 `better-spaces.first_done` 과 `better-spaces.next_working`, 묶인 키 없음; `status mark` 표시), Apache-2.0 ([`licenses/herdr-spaces-status/LICENSE`](licenses/herdr-spaces-status/LICENSE), [`licenses/herdr-spaces-status/NOTICE`](licenses/herdr-spaces-status/NOTICE)). 그 저장소 자체의 `spaces-glow` mod 는 설치하지 않는다: 같은 Spaces block 을 바꿔서 branch, PR, 포트 줄이 빠지게 된다. space 행마다 끝에 상태 표시 하나가 있고, Herdr 가 매기는 순서로 그 agent 들 중 가장 급한 것을 보인다 (`status mark` 표시; `main.js` 의 `statusMark`): 한 벌로 읽히는 media 버튼이다 (`play.svg`, `pause.svg`, `stop.svg`, `agents-dev` 와 같은 파일, 12 px). 나를 기다림은 옅은 주황 행 위에 숨 쉬는 주황 일시정지 ❚❚ (`#f97316`) 다 (나 때문에 멈춘 것): 가장 급한 상태가 가장 강한 표시를 받고, 한 space 에 둘이 하나씩 있으면 일하는 중을 이긴다 (`rowState`). 끝남은 초록 정지 ■ (`#22c55e`). 일하는 중은 테마의 working 파랑으로 멈춰 있는 재생 ▶ 이고, 오른쪽 끝의 표시만으로는 놓치기 쉬워서 행도 옅은 working 파랑이다 (`rowTint`). 쉬는 중은 아무것도 없다. 자리는 모든 행에 있어서 branch 들이 맞는다. 좁은 rail 에서는 표시가 PR badge 자리를 차지한다. 행에는 테두리도 채우기도 없다: 현재 space 만 배경이 있다.

space 의 avatar 는 이름의 첫 단어와 마지막 단어의 첫 글자를 보인다 (`tkhwang-herdr-mods` 는 TM, `feature-login-task-a` 는 FA, `workbranch` 는 W; `space initials` 표시). Agents 목록의 머리줄도 그렇다: 한 글자면 한 프로젝트나 한 owner 의 space 대부분이 같게 나왔다.

활성 space 행에는 글자색의 옅은 색 (18 %, hover 의 10 % 보다 강하고, 라이트 테마에서도 보인다), 굵은 이름, 왼쪽 가장자리의 글자색 3 px 막대가 있다 (`current highlight` 표시; `currentBar`). 그래서 배경이 무엇이든 지금 어디 있는지 한눈에 읽힌다; 그 agent 가 나를 기다리거나 일하는 중이면 대신 더 짙은 주황이나 working 파랑이다. 행 사이는 3 px 떨어져 있어서, 배경이 있는 두 행이 한 덩어리가 아니라 둘로 읽힌다. 그래서 테마의 working 파랑은 일하는 중만 뜻한다: 전에는 현재 행의 cyan 이 가장 큰 파란 면적이라 일하는 중 표시를 묻었다.

layout 의 `spaces` block props 가 목록의 크기를 정하고, 글꼴은 인터페이스 글꼴이다 (`sidebar size` 표시; `typography.js` 의 `em` 과 `rowPx`): `font_size` 는 모든 글자 크기의 기준 px (여기는 12; 없으면 인터페이스 글자 크기), `row_scale` 은 모든 행 높이에 곱한다 (여기는 0.85; 없으면 1: space 행 30 px, worktree 행 28 px, 그 PR, task, 포트 줄). 아이콘과 avatar 는 크기를 지킨다.

목록 이름 **Spaces** 를 누르면 머리줄만 남게 접히고, 다시 누르면 펴진다 (`section fold` 표시; 위 `section-fold.js`): 접힌 머리줄에는 space 들 중 가장 급한 상태 표시 (`statusMark`) 와 `+` 가 남고, 좁은 rail 에서는 chevron 과 그 표시만 남는다.

</details>

<details>
<summary><b><code>better-changes</code></b> · 사이드 패널, Changes · <a href="https://github.com/munza/herdr-mods/tree/main/better-changes">munza/herdr-mods</a> 의 <code>77d94f7</code>, patch 있음</summary>

**표시:** `wrapper repos`, `commit box`, `ai message`, `push button`, `markdown tab`, `panel folder`, `panel font`, `file icons`, `syntax colors`, `compact folders`, `discard`, `tree indent`

[munza/herdr-mods](https://github.com/munza/herdr-mods/tree/main/better-changes) 의 `77d94f7` (stage 버튼이 있는 staged/unstaged 묶음, tree/flat 목록, 다시 쓰는 탭 하나에서 inline/side-by-side diff) 를 Changes 자리에 둔다. 같은 `wrapper repos` 저장소 선택기를 patch 로 더하고 (고른 저장소의 staged 변경만 commit 한다), 오른쪽 sidebar 를 하나 더 붙이지 않도록 `mod.json` 의 `place` 를 `none` 으로 한다. commit 메시지는 글 상자 (3 ~ 8 행) 이고, 그 아래 버튼 Message, Commit, Push 가 1 : 2 : 1 로 한 줄을 채운다 (`commit box` 표시; `main.js` 맨 위의 `BUTTON_WEIGHTS`). 패널이 git 을 다시 읽는 동안 (10초마다와 파일이 바뀔 때마다) 버튼은 모양을 지키고, 그 사이에 누른 것은 읽기가 끝나자마자 실행된다 (`whenLoaded`).

Commit 왼쪽의 sparkle **Message** 버튼은 staged diff 와 최근 commit 메시지 8개로 AI 에게 메시지를 묻는다. 저장소의 prefix 형식과 언어를 지킨다 (`ai message` 표시; `main.js` 맨 위의 `sparkle.svg`, `AI_COMMAND`, `AI_EXAMPLES`, `model.js` 의 `aiPrompt` 와 `aiMessage`): 도구 없이 `sonnet` 모델로 `claude -p` 를 실행하므로, staged diff 가 Claude Code 로그인을 거쳐 Anthropic 으로 간다; codex 나 grok 을 쓰려면 `AI_COMMAND` 를 바꾼다. 메시지에는 AI attribution 이 붙지 않는다: prompt 가 붙이지 말라고 하고, subject 아래에서 AI 자신의 주소 (`noreply@anthropic.com`, OpenAI 의 것, Copilot, Claude, Codex, Gemini 의 GitHub 계정) 를 가진 `Co-Authored-By` 나 AI 에 대해 "Generated with/by" 로 시작하는 줄은 뺀다 (`no ai trailer` 표시, `model.js` 의 `AI_COAUTHOR` 와 `AI_GENERATED`); 사람의 `Co-Authored-By` 는 이름이나 domain 이 무엇이든 남는다.

Commit 오른쪽의 **Push** 버튼은 HEAD 를 그 upstream branch 로 보내고, 마지막 fetch 기준으로 앞선 commit 수를 보인다 (`Push ↑2`); upstream 이 없는 branch 는 그 remote (없으면 `origin`, 없으면 하나뿐인 remote) 에 자기 이름으로 보내고 그 뒤로 추적한다. 그 remote 에 없는 것을 세는 기준은, 같은 이름의 branch 가 있으면 (`-u` 없이 터미널에서 push 한 경우) 그 branch, 없으면 remote 가 가진 모든 branch 라서, 그중 하나에서 막 만든 branch 는 보낼 것이 없다 (`push button` 표시; `main.js` 의 `push.svg`, `pushTarget`, `pushHead`). 보낼 것이 있고 commit 할 staged 변경이 없으면 꽉 찬 색이 된다. force 하지 않는다: remote 가 거부한 push 는 git 의 이유를 note 로 보인다. 마지막 fetch 기준으로 앞선 것이 없거나, detached HEAD 이거나, remote 가 없거나, upstream 이 다른 로컬 branch 면 꺼진다. git 자격 증명으로 `git push` 를 실행하고, 여느 명령처럼 Herdr 가 30초 뒤에 멈춘다.

패널과 그 diff 탭은 사이드 패널의 글꼴, 글자 크기, 줄 높이로 그린다 (`panel font` 표시; 위 `panel-font.js` 를 쓰는 `typography.js`): 패널의 모든 크기가 설정한 글자 크기 (`em`) 에서 정해지고, diff 한 줄은 설정한 줄 높이의 한 줄, 파일이나 폴더 행은 4 px 더 높다 (stage 버튼 때문에 적어도 22 px). diff 탭도 같은 shared look 을 읽으므로 넘겨줄 것이 없다.

diff 탭은 inline 에서도 side by side 에서도 코드를 syntax 색으로 그린다 (`syntax colors` 표시; 위 `syntax.js`): 더하거나 지운 줄은 초록이나 빨간 `+` 나 `−` 를 지키고, 초록이나 빨간 띠 위에 놓인다. 글자 자체는 더는 초록이나 빨강이 아니어서 띠는 upstream 의 것보다 진하다. `syntax.js` 가 모르는 언어의 파일은 upstream 의 초록과 빨간 글자를 지킨다.

디스크에 아직 있는 Markdown 파일을 누르면 diff 탭 대신 파일 탭 (위 `tkhwang-markdown`) 의 Diff 로 보이고, 그 행은 고른 것으로 밝게 표시된다; 지운 파일은 diff 탭을 쓴다. 여는 것은 `markdown.js` (`markdown tab` 표시, `tkhwang-markdown` 을 쓰는 다른 mod 들과 같은 파일) 이고, 그 탭이 보이는 동안 패널을 원래 저장소에 둔다. `changes-dev` 는 설치해 둔다: layout 의 `changes` block 에 다시 넣으면 바뀐다.

focus 된 pane 의 폴더 대신 Files 와 Git 도 보이는 폴더를 읽는다 (header 위 배너에 그 이름이 있다); workbranch task 폴더는 그 첫 저장소를 보이고 다른 저장소처럼 배너에서 고르므로, 저장소 선택기는 diff 탭의 것에만 나온다 (`panel folder` 표시; 위 `panel-folder.js`).

tree 는 폴더 하나만 담은 폴더를 한 행으로 합쳐서 (`src/main/java`) 깊은 tree 가 단계마다 행과 들여쓰기를 쓰지 않게 한다. 이름이 잘리면 툴팁에 전체가 있다 (`compact folders` 표시). unstaged 파일마다와 Unstaged 머리줄에 있는 discard 버튼은 두 번 눌러야 하고, 두 번째는 5초 안에 붉은 **Discard?** 나 **Delete?** 를 누른다: staged 사본으로 되돌리거나, untracked 나 `git add -N` 파일은 지운다; Git 이 그대로 둔 것은 note 로 알려 준다 (`discard` 표시).

파일과 폴더 행, 그리고 diff 탭의 header 에는 Files 패널 `file-icons` 의 Material Icon Theme 아이콘이 보인다; 폴더 아이콘은 폴더와 함께 열린다 (`file icons` 표시). 아이콘 찾기는 file-icons 자신의 `eae0b91` 의 `lookup.js` 와 `icons.js` 를 배포된 그대로 `upstream/better-changes.extra/` 에 두고 쓴다 (mod 는 다른 mod 의 파일을 import 할 수 없다), MIT ([`licenses/file-icons`](licenses/file-icons)); SVG 는 설치된 `file-icons` 에서 읽으므로, 그것을 설치해 두어야 한다.

tree 에서 파일 행은 Files 처럼 폴더 행의 chevron 이 차지하는 열을 비워 둔다. 그래서 폴더 안 파일이 폴더 아래 한 단계 (14 px) 들어가고, 옆 폴더들과 아이콘은 아이콘끼리, 이름은 이름끼리 맞는다 (`tree indent` 표시). upstream 은 파일을 폴더의 chevron 이 시작하는 곳에서 시작해서, 폴더 안 파일이 폴더 자신과 같은 줄에 맞춰 보였다. flat 목록은 그대로다.

</details>

<details>
<summary><b><code>better-tabs</code></b> · 탭 바 · <a href="https://github.com/munza/herdr-mods/tree/main/better-tabs">munza/herdr-mods</a> 의 <code>6e2ffe0</code> (3.0.0), patch 있음</summary>

**표시:** `new tab place`, `view mode`

[munza/herdr-mods](https://github.com/munza/herdr-mods/tree/main/better-tabs) 의 `6e2ffe0` (`mod.json` 에는 3.0.0) 을 `tabs-dev` 대신 layout 의 `tabs` block 에 둔다. 탭은 여러 줄로 넘어가고 탭 바가 그만큼 커진다 (`tabs` 에 `layout.resize`); 400 ms 누른 채 12 px 움직이면 탭을 끌고, 틈의 선이 놓일 곳을 보인다. 오른쪽의 **Files**, **Changes**, **Git** 은 사이드 패널의 `files`, `changes`, `graph` block 을 연다; ⋮ 위로 끈 버튼은 거기 숨고, 자리가 모자란 버튼도 그렇다. 배치는 layout 마다 shared `better-tabs.toolbar` 에 둔다. space 마다 열린 패널은 mod 자신의 storage 에 두고, 그 space 로 돌아오면 다시 연다. zoom 한 탭은 이름 뒤에 `Z` 를 보인다.

탭 바가 `tabs-dev` 처럼 탭 … `+` [1] | [1|2] | [1|2/3] Files Changes Git ⋮ 로 읽히도록 patch 했다:
- `+` (Herdr 자체의 `new-menu`) 는 마지막 탭을 따라가지 않고 첫 줄 오른쪽 버튼들의 맨 앞에 선다; 그 위에 놓은 탭은 여전히 맨 뒤로 간다 (`new tab place` 표시).
- 그다음 창 전환이 온다 (`view mode` 표시; `views/view-switch.js`). 그리기만 한다: 누르면 모드를 `tkhwang-view-mode` (위) 로 보내고, 밝은 버튼은 shared `tkhwang-view-mode.view` 를 따른다.

버튼은 `config/layouts/tkhwang-herdr.json` 의 `tabs` block 의 `props.buttons` 다: mod 의 기본 둘인 Files 와 Changes, 그리고 `tabs-dev` 가 쓰던 아이콘 `mods/git-graph/icons/graph.svg` 를 쓴 Git. 아무 프로그램도 실행하지 않고 네트워크에 닿지 않으며, 읽는 파일은 `settings` 를 위한 자기 `mod.json` 하나다. Apache-2.0 ([`licenses/herdr-mods/LICENSE`](licenses/herdr-mods/LICENSE), [`licenses/herdr-mods/NOTICE-6e2ffe0`](licenses/herdr-mods/NOTICE-6e2ffe0)). `./sync.sh update` 가 그 저장소의 새 commit 을 받아 온다.

</details>

<details>
<summary><b><code>git-graph</code></b> · 사이드 패널, Git · <a href="https://github.com/rabeeh-ta/herdr-git-graph">rabeeh-ta/herdr-git-graph</a> 의 <code>4a9cd1e</code> (v0.3.1), patch 있음</summary>

**표시:** `review fixes`, `panel folder`, `panel font`

[rabeeh-ta/herdr-git-graph](https://github.com/rabeeh-ta/herdr-git-graph) 의 `4a9cd1e` (v0.3.1): VS Code 의 Git Graph 를 본뜬, focus 된 터미널 저장소의 commit graph (색 있는 lane, branch/remote/tag label, 커밋하지 않은 행, commit 상세와 diff; branch 를 두 번 누르면 checkout, 오른쪽 클릭으로 checkout, merge, rebase, cherry pick, revert, reset, tag, branch, push, commit, stash. 모두 먼저 대화창에서 묻는다). 저장소들을 담은 폴더 (workbranch wrapper) 에서는 branch, 커밋하지 않은 수, ahead/behind 가 있는 Manygit 목록. 탭 바의 **Git** 버튼이 사이드 패널의 `graph` block 에 연다.

이 저장소의 리뷰에서 나온 여섯 가지 수정을 patch 했다 (`review fixes` 표시):
- ASCII 가 아닌 파일 이름을 그대로 두어 (`READ` 의 `core.quotePath=false`) diff 가 열린다.
- 새 untracked 파일의 diff 가 그 내용을 보인다.
- `git add` 가 커밋하지 않은 행을, 그리고 그와 함께 Commit 대화창의 "Stage every change" 기본값을 새로 고친다.
- 메뉴의 fetch, pull, push 는 백그라운드 fetch 처럼 prompt 를 끄고 실행한다.
- 대화창은 그 동작이 실행되는 동안 열려 있다.
- 메뉴의 첫 항목을 두 번 시작할 수 없다.

사이드 패널에서는 focus 된 터미널의 폴더 대신 Files 와 Changes 도 보이는 폴더를 보이고 (header 위 배너에 그 이름이 있다), 저장소가 없는 폴더에 대한 안내도 그 배너를 가리킨다; 폴더와 함께 pane 으로 열면 그 폴더를 지킨다 (`panel folder` 표시; 위 `panel-folder.js`).

사이드 패널의 글꼴, 글자 크기, 줄 높이로 그린다 (`panel font` 표시; `graph.js` 의 `fs`, `diffRowH`, `col`, `relabel`, `git.js` 의 `labelsOf` 의 `scale`, `panel-font.js` 와 함께): 모든 글자 크기가 설정한 크기에 대한 비율을 지키고 (패널은 12.5 px 를 기준으로 쓰였다), commit 행은 설정한 줄 높이의 목록 행 (기본 24 px), diff 줄은 diff 의 더 작은 글자 한 줄 (기본 20 px) 이다. 설정한 줄 높이는 나머지 글 (높이가 정해진 행에 들지 않는 commit 메시지와 상세) 의 줄 간격도 정하고, 설정한 글꼴이 있으면 터미널 글꼴이 그리던 label, hash, diff 도 그 글꼴로 그린다. Manygit 의 폴더 제목은 그 글 한 줄이 더 필요하면 기본 26 px 보다 커진다. 누른 곳이 어느 label 인지를 그 너비로 가리므로, 글자 크기가 바뀌면 label 을 다시 만들고, Date, Author, Commit 열은 끌어서 맞춘 너비를 글자 크기에 대한 비율로 지킨다. 메뉴, 대화창, 설정 popup 은 자기 크기를 지킨다.

`git` 을, Manygit 에는 `find` 와 `env` 도 실행한다; git 은 Fetch, Fetch all, Pull, Push, remote branch 지우기에서만 네트워크에 닿고, mod 자신은 하루 한 번 GitHub 의 공개 releases API 에 새 release 를 묻는다 (그 update 창의 **Stop checking**, 또는 `update.js` 의 `CHECK = false` 로 끈다). Herdr 는 명령을 30초 뒤에 멈추므로, 느린 fetch 나 push 는 거기서 실패할 수 있다.

MIT ([`licenses/herdr-git-graph/LICENSE`](licenses/herdr-git-graph/LICENSE)); 아이콘은 Lucide 를 따르고 ISC (`upstream/git-graph/icons/LICENSE-lucide.txt`). `./sync.sh update` 가 최신 release 를 받아 온다; 그 release 가 이미 고친 `review fixes` hunk 는 그때 뺀다.

</details>

<details>
<summary><b><code>markdown-browser</code></b> · 가운데 탭 · <a href="https://github.com/ohneda/herdr-markdown-browser">ohneda/herdr-markdown-browser</a> 의 <code>bb1f3c7</code>, <code>place</code> 바꿈</summary>

[ohneda/herdr-markdown-browser](https://github.com/ohneda/herdr-markdown-browser) 의 `bb1f3c7`: native Markdown 미리보기 pane (Herdr 의 `TextView.markdown` 이라 이미지와 Mermaid 는 없다). 파일이 바뀌면 다시 읽고, 시스템의 기본 `.md` 앱을 위한 **Default app** 버튼과 `⌘⇧O` (그 `mod:markdown-browser` 섹션은 `keys.json` 에 merge 했다) 가 있다. `tabs-dev` 의 Markdown 아이콘이 열던 viewer 였다; 그 일은 파일 탭 (`tkhwang-markdown`) 이 넘겨받아서, 지금은 아무것도 이것을 열지 않는다. `tabs-dev` 의 Markdown 버튼이 그리는 아이콘 `markdown.svg` 때문에 설치해 둔다; 자체 Markdown 목록 패널은 layout 에 없다. 바꾼 것 하나: `mod.json` 의 `place` 를 `none` 으로 해서 창 오른쪽 가장자리에 열을 붙이지 않는다.

미리 보는 파일을 읽고 그 폴더를 지켜본다; 기본 앱으로 열기는 `realpath` 와 `open` 으로 `sh` 를 실행한다; 그 목록 (여기서는 쓰지 않는다) 은 `git rev-parse`, `git ls-files`, `find` 를 실행할 것이다; 네트워크는 없다. MIT ([`licenses/herdr-markdown-browser/LICENSE`](licenses/herdr-markdown-browser/LICENSE)). `./sync.sh update` 가 그 저장소의 새 commit 을 받아 온다; `place` 변경이 patch 의 전부다.

</details>

<details>
<summary><b><code>file-icons</code></b> · 사이드 패널, Files · <a href="https://github.com/LaiqianDS/herdr-mods/tree/main/file-icons">LaiqianDS/herdr-mods</a> 의 <code>eae0b91</code>, patch 있음</summary>

**표시:** `markdown tab`, `file tab`, `panel font`, `panel folder`

[LaiqianDS/herdr-mods](https://github.com/LaiqianDS/herdr-mods/tree/main/file-icons) 의 `eae0b91`; [cybertron288/herdr-mods](https://github.com/cybertron288/herdr-mods/tree/main/file-icons) 에서 온 것으로, 아이콘 찾기를 `lookup.js` 로 옮겼다. `files-dev` 대신 layout 의 `files` block 에 둔다: VS Code 의 [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme) 5.40.0 아이콘 (`icons/` 의 SVG 1,184개, 약 5 MB; 라이트 테마는 light 판) 을 쓰는 Herdr 의 Files 패널이다. focus 된 pane 의 폴더를 폴더 하나씩 여는 tree 로 보이고, 폴더 먼저, `.git` 은 빼고, 폴더마다 500개, 모두 5,000개까지 보인다; 바뀐 파일에는 git 글자 (`A`, `M`, `D`, `U`) 가 붙는다; 파일을 누르면 **←** 를 누를 때까지 그 글을 syntax 색으로 읽기 전용으로 보인다. 10초마다, 그리고 이 컴퓨터의 폴더면 그 아래가 바뀔 때 새로 고친다.

Changes 에서 누르면 diff 가 보이듯, 파일을 누르면 가운데 파일 탭 (위 `tkhwang-markdown`) 의 View 로 보이도록 patch 했다: Markdown 파일은 서식을 입혀, 다른 파일은 syntax 색 소스로. 패널 안의 읽기 전용 미리보기와 그 **←** 는 없어졌고, 패널은 늘 tree 를 보인다. 그 탭이 파일을 보이는 동안 파일의 행이 밝게 표시되고, 그 탭이 보이는 동안 tree 는 space 의 폴더로 건너뛰지 않고 파일이 온 폴더에 머문다 (`markdown tab` 과 `file tab` 표시; `better-changes` 와 같은 파일인 `markdown.js`). 클릭은 두 테마 밝기의 파일 아이콘을 넘겨서, 탭이 그것을 header 에 그린다.

tree 는 사이드 패널의 글꼴, 글자 크기, 줄 높이로 그린다 (`panel font` 표시; `panel-font.js`): 13 px 인터페이스 글꼴 대신 설정한 글꼴과 글자 크기, 고정 28 px 대신 설정한 줄 높이의 행. 아이콘은 16 px 를 지킨다.

focus 된 pane 의 폴더 대신 Changes 와 Git 도 보이는 폴더를 보이고 (header 위 배너에 그 이름이 있다), 배너의 메뉴가 셋 모두를 위해 그것을 고른다 (`panel folder` 표시; 위 `panel-folder.js`).

그 아이콘은 Changes 에도 보이므로 (`better-changes` 의 `file icons` 가 `mods/file-icons/icons/` 에서 읽는다) 설치해 둔다. space 의 machine 에서 폴더 목록을 위해 `sh` (Windows 에서는 `powershell`) 와 `git rev-parse`, `git status` (optional lock 없이) 를 실행하고, 네트워크는 쓰지 않는다; 파일 탭은 누른 파일을 읽는다. 폴더 이름은 `file-icons` 그대로여야 한다: 아이콘 경로가 `mods/file-icons/icons/…` 이다 (`main.js` 와 `lookup.js` 의 `DIR`). MIT, © cybertron288 ([`licenses/file-icons/LICENSE`](licenses/file-icons/LICENSE)); 아이콘은 MIT, © Material Extensions (`upstream/file-icons/LICENSE-material-icon-theme.txt`); 패널은 Herdr 자체의 `files` mod 를 바탕으로 하고, Apache-2.0 ([`licenses/herdr`](licenses/herdr)). `./sync.sh update` 가 그 저장소의 새 commit 을 받아 온다.

</details>

### 오픈소스 mod, 그대로인 것

patch 가 없는 `kind: oss`, 그리고 여기에 두지 않는 `fetch` mod 와 테마.

<details>
<summary><b><code>better-config</code></b> · mod 설정 대화창 · <a href="https://github.com/munza/herdr-mods/tree/main/better-config">munza/herdr-mods</a> 의 <code>1abf487</code> (0.2.0), 그대로</summary>

[munza/herdr-mods](https://github.com/munza/herdr-mods/tree/main/better-config) 의 `1abf487` (`mod.json` 에는 0.2.0), 그대로: `config/keys.json` 의 `cmd-alt-,` 가 여는 (`mod.open:better-config`) 대화창이다 (`place: none` 이라 layout 에 block 이 없다). 왼쪽에는 `mod.json` 에 설정이 있거나 옆의 `mod.schema.json` 이 설정을 설명하는, 설치된 mod 들 (`better-tabs` 와 `tkhwang-panel-font` 가 그 파일을 가진다); 오른쪽에는 그 mod 의 설정이 각각 switch, 선택지, − 와 +, 또는 글 상자로 있고, 저장하기 전에 검사하며, 기본값과 다른 것에 점을 찍고, **Reset** 이 있다. **Installed mods** 는 `mods/` 의 모든 폴더를 Yours 나 Herdr's 아래에 보인다. 바꾼 것은 그 mod 의 `mod.json` 에만 쓰고, Herdr 가 그 mod 를 다시 읽는다; 그다음 `./sync.sh backup` 이 그것을 `config/mod-settings.json` 으로 옮긴다 (위 Mod settings). 내가 바꾼 것의 사본을 앱 폴더 밖의 `~/.config/herdr-mods/better-config/<mod>.json` 에도 두어서, `apply` 나 update 가 그 위에 기본값을 되돌려 놓으면 맨 위의 상자가 복원을 제안한다. `mods/` 목록을 위해 `/bin/sh` (`ls`) 를, 그 폴더를 위해 `mkdir` 를 실행하고, `layout()` 과 `keys.json` 을 읽으며, 네트워크에 닿지 않는다. Apache-2.0 ([`licenses/herdr-mods/LICENSE`](licenses/herdr-mods/LICENSE), [`licenses/herdr-mods/NOTICE-1abf487`](licenses/herdr-mods/NOTICE-1abf487)); `./sync.sh update` 가 그 저장소의 새 commit 을 받아 온다. 여기에는 patch 가 없다.

</details>

<details>
<summary><b><code>herdr-open-with-zed</code></b> · <code>+</code> 메뉴 · <a href="https://github.com/atleugim/herdr-open-with-zed">atleugim/herdr-open-with-zed</a> 의 <code>a15570e</code>, 그대로</summary>

[atleugim/herdr-open-with-zed](https://github.com/atleugim/herdr-open-with-zed) 의 `a15570e`, 그대로: focus 된 터미널의 폴더를 Zed 로 여는 (`zed`, 없으면 `zeditor`, 없으면 `open -a Zed`) **Open with Zed** 행이 있는 Herdr 의 `+` 메뉴 (`new-menu` 0.1.11). `tabs-dev` 의 `+` 가 이것을 연다; `better-tabs` 의 `+` 는 Herdr 자체의 `new-menu` 를 열어서, layout 이 `better-tabs` 를 쓰는 동안은 닿지 않는다. Apache-2.0 ([`licenses/herdr-open-with-zed/LICENSE`](licenses/herdr-open-with-zed/LICENSE)); `./sync.sh update` 가 그 저장소의 새 commit 을 받아 온다. 여기에는 patch 가 없다.

</details>

<details>
<summary><b>copy-on-select</b> · 터미널 · <code>apply</code> 가 내려받음</summary>

[jspoynor/herdr-copy-on-select](https://github.com/jspoynor/herdr-copy-on-select) 는 마우스를 떼면 터미널에서 선택한 것을 복사한다; 라이선스가 없어서, 여기에 사본을 두는 대신 `apply` 가 `sources.json` 이 고정한 commit 에서 내려받는다.

</details>

<details>
<summary><b>Catppuccin 테마</b> · 테마 · <code>apply</code> 가 내려받음</summary>

[MarcozVD/herdr-layout-catppuccin](https://github.com/MarcozVD/herdr-layout-catppuccin): `themes/herdr-catppuccin.json` 과 `themes/herdr-catppuccin-latte.json`, 하늘색 `#60b9fc` accent; 라이선스가 없어서 `apply` 가 `b58f434` 에서 내려받고 하나하나 sha256 을 확인한다. 테마만 쓴다: 그 저장소의 `catppuccin` layout 은 탭 바, spaces, agents, changes block 을 자기 mod 로 바꿔서 위의 patch 들이 빠지게 된다. Settings > Look 에서 고른 테마는 layout 마다 `layouts/.state/` 에 기억된다; 전에 다른 테마를 골랐다면 거기서 Catppuccin 테마를 다시 고른다.

</details>

## <img src="./assets/readme/section-07.svg" height="28" align="top" alt="07">라이선스

| 코드 | 출처 | 라이선스 |
| --- | --- | --- |
| `upstream/agents-dev`, `changes-dev`, `files-dev`, `spaces-dev`, `tabs-dev` | Herdr 자체 mod ([herdrdev/herdr-app](https://github.com/herdrdev/herdr-app)) | Apache-2.0, [`licenses/herdr`](licenses/herdr) |
| `upstream/better-spaces`, `better-changes`, `better-tabs`, `better-config` | [munza/herdr-mods](https://github.com/munza/herdr-mods) | Apache-2.0, [`licenses/herdr-mods`](licenses/herdr-mods) (`LICENSE`; `better-spaces` 와 `better-changes` 는 `77d94f7` 의 `NOTICE`, `better-tabs` 는 `NOTICE-6e2ffe0`, `better-config` 는 `NOTICE-1abf487`) |
| `upstream/better-spaces.extra/navigation.js` | [filipores/herdr-spaces-status](https://github.com/filipores/herdr-spaces-status) | Apache-2.0, [`licenses/herdr-spaces-status`](licenses/herdr-spaces-status) (`LICENSE`, `NOTICE`) |
| `upstream/better-changes.extra/lookup.js`, `icons.js` | [LaiqianDS/herdr-mods](https://github.com/LaiqianDS/herdr-mods) 의 file-icons | MIT, [`licenses/file-icons`](licenses/file-icons) |
| `upstream/herdr-open-with-zed` | [atleugim/herdr-open-with-zed](https://github.com/atleugim/herdr-open-with-zed) | Apache-2.0, [`licenses/herdr-open-with-zed`](licenses/herdr-open-with-zed) |
| `upstream/git-graph` | [rabeeh-ta/herdr-git-graph](https://github.com/rabeeh-ta/herdr-git-graph) | MIT, [`licenses/herdr-git-graph`](licenses/herdr-git-graph); 아이콘은 Lucide, ISC |
| `upstream/markdown-browser` | [ohneda/herdr-markdown-browser](https://github.com/ohneda/herdr-markdown-browser) | MIT, [`licenses/herdr-markdown-browser`](licenses/herdr-markdown-browser) |
| `upstream/file-icons` | [LaiqianDS/herdr-mods](https://github.com/LaiqianDS/herdr-mods), [cybertron288/herdr-mods](https://github.com/cybertron288/herdr-mods) 에서 | MIT, [`licenses/file-icons`](licenses/file-icons); 아이콘은 Material Icon Theme, MIT (`upstream/file-icons/LICENSE-material-icon-theme.txt`); Herdr 의 `files` mod 바탕, Apache-2.0 |
| copy-on-select | [jspoynor/herdr-copy-on-select](https://github.com/jspoynor/herdr-copy-on-select) | 없음. 그래서 여기에 두지 않는다: `apply` 가 내려받는다 |
| Catppuccin 테마 | [MarcozVD/herdr-layout-catppuccin](https://github.com/MarcozVD/herdr-layout-catppuccin) | 없음. 그래서 여기에 두지 않는다: `apply` 가 내려받는다 |

`patches/` 의 patch 는 그것이 적용되는 mod 의 라이선스 아래에서 코드를 바꾼다.
