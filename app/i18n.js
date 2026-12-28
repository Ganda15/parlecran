// The name of this app. To rename it, change these two lines and package.json.
// Every text below keeps the name of the original project, OpenSky, as it is in
// the source. translate() shows this name instead, so its updates still merge.
const appName = "Parlécran";
// Without the accent, for file names and web headers.
const plainName = "Parlecran";

const korean = {
  "Paused · Open the app in Wayland mode to type.":
    "일시 정지 · 입력하려면 앱을 Wayland 모드로 여세요.",
  "Opensky checks one picture of your screen on this computer, then discards it.":
    "Opensky가 이 컴퓨터에서 화면을 한 번 캡처해 확인한 뒤 삭제합니다.",
  "Check screen": "화면 확인",
  "Replace text in “{name}”?": "“{name}”의 텍스트를 바꿀까요?",
  "Choose an option for “{name}”?": "“{name}”의 항목을 선택할까요?",
  "Inside “{scope}”.": "“{scope}” 안에 있습니다.",
  "Opensky couldn’t confirm the change. Check the page before continuing.":
    "Opensky에서 변경 사항을 확인할 수 없습니다. 계속하기 전에 페이지를 확인하세요.",
  "Open a site first. Type “open browser” followed by its https:// address.":
    "먼저 사이트를 여세요. “open browser” 뒤에 https:// 주소를 입력하세요.",
  "Keep one matching control in view and check its name.":
    "이름을 확인하고 일치하는 항목 하나만 화면에 보이게 하세요.",
  "The page changed. Check the control and try again.":
    "페이지가 바뀌었습니다. 항목을 확인하고 다시 시도하세요.",
  "Check the browser command. Use one site and one visible control.":
    "브라우저 명령을 확인하세요. 한 사이트에서 화면에 보이는 항목 하나만 지정하세요.",
  "Couldn’t open this page. Check the site’s final https:// address.":
    "페이지를 열 수 없습니다. 사이트의 최종 https:// 주소를 확인하세요.",
  "Learning · {count}/8": "학습 중 · {count}/8",
  "Saved {workflow}": "{workflow} 저장됨",
  "Edit workflow…": "워크플로 편집…",
  "Draft discarded. Use up to eight supported steps.":
    "초안을 삭제했습니다. 지원되는 단계만 최대 8개 사용하세요.",
  "Type workflow learning commands in the bar.":
    "워크플로 학습 명령은 입력창에 직접 입력하세요.",
  "Workflow draft discarded.": "워크플로 초안을 삭제했습니다.",
  "That name is taken. Change it or press Escape to discard the draft.":
    "이미 사용 중인 이름입니다. 이름을 바꾸거나 Esc 키를 눌러 초안을 삭제하세요.",
  "Couldn’t save the workflow. Check that Opensky can write to its data folder.":
    "워크플로를 저장할 수 없습니다. Opensky에 데이터 폴더 쓰기 권한이 있는지 확인하세요.",
  "Check the name and steps. Use {{text}} for typing. Escape discards the draft.":
    "이름과 단계를 확인하세요. 입력할 내용에는 {{text}}를 사용하세요. Esc 키를 누르면 초안이 삭제됩니다.",
  "Type commands, then “review workflow”. Text and clicks become placeholders. Escape discards the draft.":
    "명령을 입력한 다음 “review workflow”를 입력하세요. 텍스트와 클릭 대상은 자리표시자로 바뀝니다. Esc 키를 누르면 초안이 삭제됩니다.",
  "Other requests can share your screen with {service}.":
    "다른 요청을 하면 화면이 {service}에 공유될 수 있습니다.",
  "Try a command like “scroll down” first.":
    "먼저 “scroll down” 같은 명령을 입력하세요.",
  "Edit the command above. Enter saves it. Escape discards it.":
    "위 명령을 편집하세요. Enter 키를 누르면 저장하고 Esc 키를 누르면 삭제합니다.",
  "Type “review workflow” or “cancel workflow” first.":
    "먼저 “review workflow” 또는 “cancel workflow”를 입력하세요.",
  "Type “learn workflow” followed by a short name.":
    "“learn workflow” 뒤에 짧은 이름을 입력하세요.",
  "Type browser commands in the bar.":
    "브라우저 명령은 입력창에 직접 입력하세요.",
  Cancelled: "취소했습니다",
  "Paused · Waiting for a new screen.":
    "일시 정지 · 새 화면을 기다리고 있습니다.",
  "Opensky did the first part, but can’t tell if it’s finished. Check the screen, then ask for the next step.":
    "Opensky가 첫 부분을 했지만 끝났는지 알 수 없습니다. 화면을 확인한 뒤 다음 단계를 요청하세요.",
  "Your voice and the screen with the active window go to {service} until you stop.":
    "중지할 때까지 음성과 활성 창이 있는 화면이 {service}에 전송됩니다.",
  "Your voice and the screen with the active window go to {service} until you stop. This can cost money.":
    "중지할 때까지 음성과 활성 창이 있는 화면이 {service}에 전송됩니다. 요금이 부과될 수 있습니다.",
  "Your voice and screen go to {service} until you stop. This can cost money.":
    "중지할 때까지 음성과 화면이 {service}(으)로 전송됩니다. 요금이 발생할 수 있습니다.",
  "Encrypted on {computer}. Only ever sent to Google. On its free plan, Google may use what you send to improve its products.":
    "{computer}에 암호화되어 저장됩니다. Google로만 전송됩니다. 무료 요금제에서는 Google이 전송된 내용을 제품 개선에 사용할 수 있습니다.",
  "Checking for updates…": "업데이트 확인 중…",
  "Opensky is up to date": "Opensky가 최신 버전입니다",
  "You’re running {version}. No newer compatible download is available.":
    "현재 버전은 {version}입니다. 호환되는 새 버전이 없습니다.",
  "Opensky {version} is available":
    "Opensky {version}을(를) 사용할 수 있습니다",
  "Current version {version}. Download the update now? You’ll choose when to restart.":
    "현재 버전은 {version}입니다. 지금 업데이트를 다운로드할까요? 다시 시작할 시점은 직접 정할 수 있습니다.",
  "Current version {version}. Open the release page to update this installation manually.":
    "현재 버전은 {version}입니다. 릴리스 페이지를 열어 직접 업데이트하세요.",
  "Update downloaded": "업데이트 다운로드 완료",
  "Stop what Opensky is doing, then check for updates again to restart.":
    "Opensky의 작업을 중지한 뒤 업데이트를 다시 확인하여 재시작하세요.",
  "Opensky {version} is ready": "Opensky {version}이(가) 준비되었습니다",
  "A session is active": "작업이 진행 중입니다",
  "Stop the session before restarting.":
    "다시 시작하기 전에 작업을 중지하세요.",
  "Couldn’t complete the update": "업데이트를 완료할 수 없습니다",
  "Check your connection or download a release from GitHub.":
    "인터넷 연결을 확인하거나 GitHub에서 릴리스를 다운로드하세요.",
  "Download update": "업데이트 다운로드",
  "View release": "릴리스 보기",
  "View releases": "릴리스 보기",
  "ChatGPT isn’t connected yet": "ChatGPT가 아직 연결되지 않았습니다",
  "Nothing has changed. You can try again or choose another way.":
    "변경된 것은 없습니다. 다시 시도하거나 다른 방법을 선택하세요.",
  "Sign in": "로그인",
  "Choose another way": "다른 방법 선택",
  "Add the ChatGPT connector": "ChatGPT 연결 프로그램 추가",
  "A small helper from OpenAI": "OpenAI에서 제공하는 작은 도우미",
  "Opens in your browser": "브라우저에서 열립니다",
  "Pick the best model on your plan": "요금제에서 가장 좋은 모델 선택",
  "Needs to see the screen and answer quickly":
    "화면을 보고 빠르게 답할 수 있어야 합니다",
  "Connecting ChatGPT": "ChatGPT 연결 중",
  "Opensky handles each of these for you.": "Opensky가 모두 알아서 처리합니다.",
  "{done} of {total} MB": "{done} / {total}MB",
  "{done} of {total} GB": "{done} / {total}GB",
  Added: "추가됨",
  "ChatGPT is ready": "ChatGPT가 준비되었습니다",
  "Opensky picked {model}. You can change it in Settings.":
    "Opensky가 {model}을(를) 선택했습니다. 설정에서 바꿀 수 있습니다.",
  "Enough memory": "메모리 충분",
  "Enough storage": "저장 공간 충분",
  "Good at questions and simple steps. ChatGPT does better at longer tasks.":
    "질문과 간단한 작업에 적합합니다. 긴 작업은 ChatGPT가 더 잘합니다.",
  Download: "다운로드",
  "Private on {computer}": "{computer}에서 비공개로",
  "Your screen and voice stay here. Works offline once downloaded.":
    "화면과 음성이 외부로 나가지 않습니다. 다운로드한 뒤에는 오프라인에서도 작동합니다.",
  "Needs {size} GB": "{size}GB 필요",
  "Needs {size} GB free": "여유 공간 {size}GB 필요",
  "Free {size} GB, then check again": "{size}GB를 비운 뒤 다시 확인하세요",
  "{size} GB free": "{size}GB 사용 가능",
  "Continue while it downloads": "다운로드하는 동안 계속",
  Checking: "확인 중",
  "The download stopped. What’s here is kept. Check your internet connection, then carry on.":
    "다운로드가 중단되었습니다. 받은 내용은 보관됩니다. 인터넷 연결을 확인한 뒤 계속하세요.",
  "Opensky couldn’t verify the server’s certificate. Check this computer’s clock, or ask whoever runs your network.":
    "다운로드 서버의 인증서를 확인할 수 없습니다. 이 컴퓨터의 날짜와 시간을 확인하거나 네트워크 관리자에게 문의하세요.",
  "Check again": "다시 확인",
  Resume: "이어받기",
  "This needs the Opensky app for macOS or Windows. Connect Ollama or another server instead.":
    "macOS 또는 Windows용 Opensky 앱이 필요합니다. 대신 Ollama나 다른 서버를 연결하세요.",
  "This model needs more memory than {computer} has. ChatGPT or an API key works well here.":
    "이 모델에는 {computer}보다 많은 메모리가 필요합니다. ChatGPT나 API 키를 사용하면 잘 작동합니다.",
  "Paste a key": "키 붙여넣기",
  "Checking…": "확인 중…",
  "Not accepted": "승인되지 않음",
  "Encrypted on {computer}. Only ever sent to {service}, never to Opensky.":
    "{computer}에 암호화되어 저장됩니다. {service}(으)로만 전송되며 Opensky로는 전송되지 않습니다.",
  "Encrypted on {computer}. Only ever sent to the service it belongs to.":
    "{computer}에 암호화되어 저장됩니다. 키를 발급한 서비스로만 전송됩니다.",
  "A few services use keys like this. Which one is yours from?":
    "이런 형식의 키를 쓰는 서비스가 여러 곳 있습니다. 어디에서 발급받으셨나요?",
  "Opensky doesn’t recognize this key. It works with keys from":
    "Opensky에서 인식할 수 없는 키입니다. 다음 서비스의 키를 지원합니다",
  "Works with keys from these. Choose one to get a key.":
    "다음 서비스의 키를 지원합니다. 선택하면 키를 발급받을 수 있습니다.",
  "Paste your API key": "API 키를 붙여넣으세요",
  "Opensky works out who it’s from and suggests a model. You’ll find more in Settings.":
    "Opensky가 발급처를 확인하고 모델을 추천합니다. 설정에서 더 많은 모델을 볼 수 있습니다.",
  "Server address": "서버 주소",
  "Key, only if your server needs one": "키(서버에서 요구하는 경우에만)",
  Connect: "연결",
  "This address isn’t encrypted. Fine at home, but others on a shared network could see what’s sent.":
    "암호화되지 않은 주소입니다. 집에서는 괜찮지만 공용 네트워크에서는 다른 사람이 전송 내용을 볼 수 있습니다.",
  "Your screen and requests go only to this address. Voice stays on {computer}.":
    "화면과 요청은 이 주소로만 전송됩니다. 음성은 {computer}에만 남습니다.",
  Connecting: "연결 중",
  Testing: "테스트 중",
  Connected: "연결됨",
  "Can see your screen. Passed a quick test.":
    "화면을 볼 수 있습니다. 간단한 테스트를 통과했습니다.",
  "Can’t see pictures, so it can’t help on screen.":
    "이미지를 볼 수 없어 화면 작업을 도울 수 없습니다.",
  "Not tested yet.": "아직 테스트하지 않았습니다.",
  "No answer from this address.": "이 주소에서 응답이 없습니다.",
  "No answer": "응답 없음",
  "Not connected": "연결되지 않음",
  "Nothing answered there. Check that the server is on, allows connections from other computers, and is on the same network.":
    "응답이 없습니다. 서버가 켜져 있고 다른 컴퓨터의 연결을 허용하며 같은 네트워크에 있는지 확인하세요.",
  "Anything that speaks the OpenAI API works, like Ollama, LM Studio or vLLM.":
    "Ollama, LM Studio, vLLM처럼 OpenAI API를 지원하는 서버라면 모두 사용할 수 있습니다.",
  "Off. Opensky can explain and point, but can’t click.":
    "꺼짐. Opensky가 설명하고 가리킬 수는 있지만 클릭할 수는 없습니다.",
  "Off. Opensky can’t find things on your screen.":
    "꺼짐. Opensky가 화면에서 항목을 찾을 수 없습니다.",
  "Continue for now": "일단 계속",
  "Open System Settings": "시스템 설정 열기",
  "Choose a screen": "화면 선택",
  "Screen to share until you quit": "앱을 종료할 때까지 공유할 화면",
  "Main screen": "기본 화면",
  "The screen I’m using": "사용 중인 화면",
  "Follows the window you work in": "작업 중인 창을 따라갑니다",
  "Screen {number}": "화면 {number}",
  "Choose a screen in Settings → More.":
    "설정 → 더 보기에서 화면을 선택하세요.",
  "Paused · Click the window on the shared screen, then carry on.":
    "일시 정지 · 공유 화면에서 작업할 창을 클릭한 후 계속하세요.",
  "Click the window you want to use, then choose Carry on.":
    "작업할 창을 클릭한 다음 계속하기를 선택하세요.",
  "Click the window you want to use on {screen}, then choose Carry on.":
    "{screen}에서 작업할 창을 클릭한 다음 계속하기를 선택하세요.",
  "Open it from the tray": "트레이에서 열기",
  "Open it from the menu bar": "메뉴 막대에서 열기",
  "Other apps already use the usual shortcuts. You can choose your own keys in Settings.":
    "일반적인 단축키는 다른 앱에서 이미 사용 중입니다. 설정에서 원하는 키를 선택할 수 있습니다.",
  "Call it from anywhere": "어디서든 불러오세요",
  "Press {keys} together.": "{keys}를 함께 누르세요.",
  "Try it for real": "직접 해 보세요",
  "Press Shift+Tab for {button}.":
    "{button} 버튼으로 이동하려면 Shift+Tab을 누르세요.",
  "Follow the panel on your desktop.": "바탕 화면의 안내 패널을 따라 하세요.",
  "Voice through {service}": "{service} 음성",
  "Voice on {computer}": "{computer}에서 음성 처리",
  "Voice is off.": "음성이 꺼져 있습니다.",
  "No AI yet.": "아직 AI가 없습니다.",
  "Screen access": "화면 접근",
  "Screen access is off.": "화면 접근이 꺼져 있습니다.",
  "Opensky is ready": "Opensky가 준비되었습니다",
  "Press {keys} whenever you need it. It’s also in your menu bar and Dock.":
    "필요할 때 {keys}를 누르세요. 메뉴 막대와 Dock에도 있습니다.",
  "Press {keys} whenever you need it. It’s also in your tray and taskbar.":
    "필요할 때 {keys}를 누르세요. 트레이와 작업 표시줄에도 있습니다.",
  "Open it from the tray whenever you need it.": "필요할 때 트레이에서 여세요.",
  "Open it from the menu bar whenever you need it.":
    "필요할 때 메뉴 막대에서 여세요.",
  "Start using Opensky": "Opensky 시작하기",
  "Voice couldn’t start. You can skip this and type, then try again later.":
    "음성을 시작할 수 없습니다. 건너뛰고 입력한 뒤 나중에 다시 시도할 수 있습니다.",
  "Heard {words}. Now try {phrase}.":
    "{words}(이)라고 들었습니다. 이제 {phrase}(이)라고 말해 보세요.",
  "It heard you": "잘 들었습니다",
  "That happened on {computer}. The sound was never saved or sent.":
    "모두 {computer}에서 처리되었습니다. 소리는 저장하거나 전송하지 않았습니다.",
  "There it is": "바로 이것입니다",
  "Same keys to hide it. You can pick a different shortcut in Settings.":
    "같은 키를 누르면 숨겨집니다. 설정에서 다른 단축키를 선택할 수 있습니다.",
  "No answer, so Opensky stopped": "응답이 없어 Opensky가 중지했습니다",
  Stopped: "중지됨",
  "Opensky waits 24 seconds, then cancels to be safe.":
    "Opensky는 24초 동안 기다린 뒤 안전을 위해 취소합니다.",
  "Everything is still as it was, in case you cancelled by accident.":
    "모든 것이 그대로입니다. 실수로 취소했다면 다시 시도하세요.",
  Discard: "그만두기",
  "Ask me again": "다시 물어보기",
  "Did that work?": "제대로 되었나요?",
  "Opensky couldn’t confirm the result. It stopped to avoid a second click.":
    "Opensky가 결과를 확인하지 못했습니다. 두 번 클릭하지 않도록 멈췄습니다.",
  "Look again": "다시 보기",
  "Getting Opensky {version}": "Opensky {version} 받는 중",
  "It restarts in a few seconds and keeps your settings.":
    "몇 초 안에 다시 시작되며 설정은 유지됩니다.",
  Restart: "다시 시작",
  "Setup isn’t finished": "설정이 끝나지 않았습니다",
  "Some access is off": "일부 권한이 꺼져 있습니다",
  "Moving the mouse": "마우스 이동 중",
  Clicking: "클릭 중",
  Typing: "입력 중",
  "Pressing keys": "키 누르는 중",
  Scrolling: "스크롤 중",
  "Taking a screenshot": "스크린샷 찍는 중",
  Recording: "녹화 중",
  Thinking: "생각 중",
  "Checking the result": "결과 확인 중",
  "Connecting to ChatGPT": "ChatGPT에 연결 중",
  "There isn’t enough free space for the ChatGPT connector.":
    "ChatGPT 연결 프로그램을 설치할 공간이 부족합니다.",
  "The ChatGPT connector didn’t arrive intact, so Opensky threw it away. Try again.":
    "ChatGPT 연결 프로그램이 온전하게 다운로드되지 않아 삭제했습니다. 다시 시도하세요.",
  "The ChatGPT connector couldn’t be downloaded. Check your internet connection.":
    "ChatGPT 연결 프로그램을 다운로드할 수 없습니다. 인터넷 연결을 확인하세요.",
  "Sign-in timed out. Try again.":
    "로그인 시간이 초과되었습니다. 다시 시도하세요.",
  "Sign-in was cancelled.": "로그인이 취소되었습니다.",
  "Sign-in cancelled.": "로그인이 취소되었습니다.",
  "Turn on Voice first.": "먼저 음성을 켜세요.",
  "That setting couldn’t be changed.": "이 설정을 변경할 수 없습니다.",
  "Opensky couldn’t see the screen.": "Opensky가 화면을 볼 수 없습니다.",
  "Opensky couldn’t see the screen. Check screen capture in Windows Settings.":
    "Opensky가 화면을 볼 수 없습니다. Windows 설정에서 화면 캡처를 확인하세요.",
  "Opensky can’t turn this language into text on this computer yet. Type instead, or choose another language.":
    "아직 이 컴퓨터에서 이 언어를 텍스트로 변환할 수 없습니다. 대신 입력하거나 다른 언어를 선택하세요.",
  "Your plan has no model that can see the screen yet.":
    "현재 요금제에는 화면을 볼 수 있는 모델이 없습니다.",
  "None of its models can see pictures. Load one that can, or type its name.":
    "이미지를 볼 수 있는 모델이 없습니다. 볼 수 있는 모델을 불러오거나 이름을 입력하세요.",
  "Couldn’t reach {service}. Check your internet connection, then try again.":
    "{service}에 연결할 수 없습니다. 인터넷 연결을 확인한 뒤 다시 시도하세요.",
  "{service} didn’t accept this key. Copy the whole key and try again.":
    "{service}에서 이 키를 승인하지 않았습니다. 키 전체를 복사해 다시 시도하세요.",
  "{service} accepted the key, but the account is out of credit or over its limit.":
    "{service}에서 키를 승인했지만 계정의 크레딧이 부족하거나 사용 한도를 초과했습니다.",
  "{service} isn’t answering. Try again soon.":
    "{service}에서 응답하지 않습니다. 잠시 후 다시 시도하세요.",
  "{service} didn’t accept the request. Check your access or try again.":
    "{service}에서 요청을 거부했습니다. 접근 권한을 확인하거나 다시 시도하세요.",
  "This key can’t use that model. Choose another one.":
    "이 키로는 해당 모델을 사용할 수 없습니다. 다른 모델을 선택하세요.",
  "This server needs a key, or didn’t accept the one you entered.":
    "이 서버에는 키가 필요하거나 입력한 키가 승인되지 않았습니다.",
  "This server didn’t list any models. Load one, or type its name.":
    "이 서버에 표시할 모델이 없습니다. 모델을 불러오거나 이름을 입력하세요.",
  "Model name, if it isn’t listed": "목록에 없다면 모델 이름 입력",
  "The server didn’t accept “{name}”. Check the name.":
    "서버가 “{name}”을(를) 받아들이지 않았습니다. 이름을 확인하세요.",
  "“{name}” didn’t give a usable answer. Check the name, or try another model.":
    "“{name}”에서 쓸 수 있는 답을 받지 못했습니다. 이름을 확인하거나 다른 모델을 선택하세요.",
  "That model name can’t be used.": "사용할 수 없는 모델 이름입니다.",
  "It answers, but may not see pictures.":
    "응답하지만 이미지를 보지 못할 수 있습니다.",
  "Sees your screen well, and answers quickly.":
    "화면을 잘 보고 빠르게 답합니다.",
  "Sees your screen well. Billed separately from ChatGPT.":
    "화면을 잘 봅니다. ChatGPT와 별도로 요금이 청구됩니다.",
  "Better at long tasks. Costs more.":
    "긴 작업에 더 적합합니다. 비용이 더 듭니다.",
  "Hears you directly, so your voice goes to OpenAI.":
    "음성을 직접 듣기 때문에 음성이 OpenAI로 전송됩니다.",
  "Follows along live. Your voice and screen go to Google.":
    "실시간으로 따라갑니다. 음성과 화면이 Google로 전송됩니다.",
  "The earlier version. Also hears you directly.":
    "이전 버전입니다. 마찬가지로 음성을 직접 듣습니다.",
  "Your voice stays on this computer.": "음성은 이 컴퓨터에만 남습니다.",
  "Anthropic’s small, quick model.": "Anthropic의 작고 빠른 모델입니다.",
  "Google’s quick model.": "Google의 빠른 모델입니다.",
  "Your voice and screen go to OpenRouter and Google.":
    "음성과 화면이 OpenRouter와 Google로 전송됩니다.",
  "Quick, and sees your screen well.": "빠르고 화면을 잘 봅니다.",
  "Better at long tasks. Uses more of your plan.":
    "긴 작업에 더 적합합니다. 요금제 사용량이 더 많습니다.",
  "The most capable. Uses the most of your plan.":
    "가장 뛰어납니다. 요금제 사용량이 가장 많습니다.",
  "Your server": "내 서버",
  "On-device AI": "기기 내 AI",
  "Use another AI": "다른 AI 사용",
  "Opensky can’t hear you": "Opensky가 들을 수 없습니다",
  "Check that the microphone is on and that Opensky may use it. You can still type.":
    "마이크가 켜져 있고 Opensky가 사용할 수 있는지 확인하세요. 계속 입력할 수 있습니다.",
  "Opensky isn’t allowed to click": "Opensky에 클릭 권한이 없습니다",
  "Turn on “Click and type” and Opensky will finish this for you.":
    "“클릭 및 입력”을 켜면 Opensky가 마무리합니다.",
  "Windows blocked this step": "Windows에서 이 단계를 차단했습니다",
  "This can happen in apps running as administrator. Check the result and finish this step before you carry on.":
    "관리자 권한으로 실행 중인 앱에서 이런 일이 생길 수 있습니다. 결과를 확인하고 이 단계를 직접 마친 뒤 계속하세요.",
  "ChatGPT needs a newer connector":
    "ChatGPT에 최신 연결 프로그램이 필요합니다",
  "The one on {computer} is too old for this model. Opensky adds its own and leaves yours as it is.":
    "{computer}에 있는 프로그램은 이 모델을 쓰기에 너무 오래되었습니다. Opensky가 자체 프로그램을 추가하며 기존 프로그램은 그대로 둡니다.",
  "Add it": "추가",
  "This model needs a newer ChatGPT connector. Press Switch, then ChatGPT, and Opensky adds it.":
    "이 모델에는 최신 ChatGPT 연결 프로그램이 필요합니다. ‘바꾸기’를 누르고 ChatGPT를 선택하면 Opensky가 추가합니다.",
  "ChatGPT needs you to sign in": "ChatGPT에 로그인해야 합니다",
  "Sign in to carry on. Your settings are still here.":
    "계속하려면 로그인하세요. 설정은 그대로 있습니다.",
  "You’ve reached your {service} limit": "{service} 한도에 도달했습니다",
  "It comes back when your plan resets. Quick commands still work.":
    "요금제가 초기화되면 다시 사용할 수 있습니다. 빠른 명령은 계속 작동합니다.",
  "Your server reached its limit": "서버가 한도에 도달했습니다",
  "Check your credit there, or try again soon. Quick commands still work.":
    "서버의 크레딧을 확인하거나 잠시 후 다시 시도하세요. 빠른 명령은 계속 작동합니다.",
  "Check your credit with {service}, or try again soon. Quick commands still work.":
    "{service}의 크레딧을 확인하거나 잠시 후 다시 시도하세요. 빠른 명령은 계속 작동합니다.",
  "{service} didn’t accept your key": "{service}에서 키를 승인하지 않았습니다",
  "It may have been deleted or replaced. Paste a new one to carry on.":
    "키가 삭제되거나 교체되었을 수 있습니다. 계속하려면 새 키를 붙여넣으세요.",
  "Paste a new key": "새 키 붙여넣기",
  "Can’t reach {service}": "{service}에 연결할 수 없습니다",
  "Check your internet connection. Quick commands like “Scroll down” still work.":
    "인터넷 연결을 확인하세요. “아래로 스크롤” 같은 빠른 명령은 계속 작동합니다.",
  "The AI sent something Opensky can’t use. Try again, or use another AI.":
    "AI가 보낸 내용을 Opensky가 사용할 수 없습니다. 다시 시도하거나 다른 AI를 사용하세요.",
  "Opensky can’t do one of these steps. Say it another way, or use another AI.":
    "Opensky가 이 단계 중 하나를 할 수 없습니다. 다르게 말하거나 다른 AI를 사용하세요.",
  "Your server isn’t answering": "서버가 응답하지 않습니다",
  "Check that {service} is open on {computer}.":
    "{computer}에서 {service}이(가) 열려 있는지 확인하세요.",
  "Check that it’s on and on the same network as {computer}.":
    "켜져 있고 {computer}와 같은 네트워크에 있는지 확인하세요.",
  "The model isn’t here yet": "아직 모델이 없습니다",
  "The download needs to finish first. Quick commands already work.":
    "먼저 다운로드가 끝나야 합니다. 빠른 명령은 이미 작동합니다.",
  "Open the download": "다운로드 열기",
  "The model on {computer} stopped": "{computer}의 모델이 중지되었습니다",
  "Closing other large apps can help. Quick commands still work.":
    "다른 큰 앱을 닫으면 도움이 될 수 있습니다. 빠른 명령은 계속 작동합니다.",
  "Not sent": "보내지 않음",
  "Not paid": "결제하지 않음",
  "Nothing deleted": "삭제하지 않음",
  "Nothing moved": "이동하지 않음",
  "Not recorded": "녹화하지 않음",
  "Not run": "실행하지 않음",
  "“Turn on dark mode”": "“다크 모드 켜 줘”",
  "Turn on dark mode": "다크 모드 켜 줘",
  "Dark mode is on": "다크 모드가 켜졌습니다",
  "Changes a setting without the hunt.":
    "설정을 찾아다닐 필요 없이 바꿔 줍니다.",
  "“Where do I turn on captions?”": "“자막은 어디서 켜?”",
  "Points to it on your screen.": "화면에서 위치를 가리켜 줍니다.",
  "“Where did I go over budget?”": "“예산을 어디서 초과했어?”",
  "Where did I go over budget?": "예산을 어디서 초과했어?",
  "Groceries and eating out": "식료품과 외식",
  "Reads the sheet in front of you and explains it.":
    "보고 있는 시트를 읽고 설명해 줍니다.",
  "“Put my screenshots in a folder”": "“스크린샷을 폴더에 넣어 줘”",
  "Put my screenshots in a folder": "스크린샷을 폴더에 넣어 줘",
  "Moved 9 screenshots": "스크린샷 9개를 옮겼습니다",
  "Tidies up, and checks before it moves anything.":
    "정리해 주고, 옮기기 전에 먼저 확인합니다.",
  "“Fill in this form from the PDF”": "“PDF를 보고 이 양식을 채워 줘”",
  "Copies details from one window to another.":
    "한 창의 내용을 다른 창으로 옮겨 적습니다.",
  "“What does this error mean?”": "“이 오류는 무슨 뜻이야?”",
  "Tells you in plain words, and what to do next.":
    "쉬운 말로 설명하고 다음에 할 일을 알려 줍니다.",
  "You’re in control": "언제나 직접 제어합니다",
  "Say or press Stop at any time to end what Opensky is doing.":
    "언제든지 ‘중지’라고 말하거나 눌러 Opensky의 작업을 끝낼 수 있습니다.",
  "Some access is still off": "일부 권한이 아직 꺼져 있습니다",
  "You can turn it on now, or carry on and do it later.":
    "지금 켜거나 일단 계속하고 나중에 켤 수 있습니다.",
  "Let Opensky help on screen": "Opensky가 화면에서 도울 수 있게 해 주세요",
  "macOS asks you to allow two things. Drag Opensky into each list and you’re done.":
    "macOS에서 두 가지를 허용해야 합니다. 각 목록에 Opensky를 끌어다 놓으면 끝입니다.",
  "Your desktop asks once. Pick a screen, turn on remote interaction, then press Share.":
    "데스크톱에서 한 번 묻습니다. 화면을 선택하고 원격 상호작용을 켠 뒤 공유를 누르세요.",
  "This one happens on your real computer, and it’s easy to undo.":
    "실제 컴퓨터에서 실행되며 쉽게 되돌릴 수 있습니다.",
  "Ask to switch it back whenever you like.":
    "언제든지 다시 바꿔 달라고 하세요.",
  "How do I make text bigger?": "글자를 크게 하려면 어떻게 해?",
  "Ask how, and it shows you where to click.":
    "방법을 물으면 클릭할 곳을 보여 줍니다.",
  "Click it yourself, or ask Opensky to do it.":
    "직접 클릭하거나 Opensky에게 부탁하세요.",
  "Before it moves, sends or buys anything, it checks with you.":
    "무언가를 옮기거나 보내거나 구매하기 전에 먼저 확인합니다.",
  "That’s all it takes": "이게 전부입니다",
  "Opensky always asks before a step like that.":
    "Opensky는 이런 단계 전에 항상 확인합니다.",
  "Menu bar": "메뉴 막대",
  Dock: "Dock",
  Tray: "트레이",
  Taskbar: "작업 표시줄",
  "Any page": "모든 페이지",
  "Any app": "모든 앱",
  "Any keys": "모든 키",
  "Where you’re typing": "입력 중인 곳",
  "Then “Click 6”": "그런 다음 “Click 6”",
  "To the clipboard": "클립보드로",
  "Seconds of video": "초 길이의 영상",
  "The local model isn’t part of this version of Opensky.":
    "이 버전의 Opensky에는 로컬 모델이 포함되어 있지 않습니다.",
  "I couldn’t locate that control.": "해당 항목을 찾을 수 없습니다.",
  "Ask a follow-up…": "이어서 질문하기…",
  Send: "보내기",
  "That didn’t work": "잘되지 않았습니다",
  OK: "확인",
  "Recording, {now} of {total}": "녹화 중, {now} / {total}",
  Answer: "답변",
  Answering: "답변 중",
  "Press + below the list, then choose Opensky. Finder shows where it is.":
    "목록 아래의 +를 누르고 Opensky를 선택하세요. Finder에서 위치를 보여 줍니다.",
  "Drag Opensky into the list": "Opensky를 목록으로 끌어다 놓으세요",
  "This turns on “Click and type”. Your Mac may ask for Touch ID.":
    "“클릭 및 입력”이 켜집니다. Mac에서 Touch ID를 요청할 수 있습니다.",
  "This turns on “See your screen”. If your Mac offers “Quit & Reopen”, choose it.":
    "“화면 보기”가 켜집니다. Mac에 “종료 후 다시 열기”가 나오면 선택하세요.",
  "Not now": "나중에",
  "Add Opensky to the list": "Opensky를 목록에 추가",
  "A key is still held down. Press Ctrl, Shift and Alt once, then choose Carry on.":
    "키가 계속 눌려 있습니다. Ctrl, Shift, Alt를 한 번씩 누른 다음 계속하기를 선택하세요.",
  "Paused. You took over.": "일시 정지됨. 직접 조작하셨습니다.",
  Paused: "일시 정지됨",
  "Carry on": "계속하기",
  Later: "나중에",
  "You can keep working.": "계속 작업하셔도 됩니다.",
  "Opensky asks again": "Opensky가 다시 확인을 요청합니다",
  "Opensky asks less now": "Opensky가 이제 덜 묻습니다",
  "It checks with you only when it matters, like before paying or deleting. You can go back to approving every step.":
    "결제나 삭제처럼 중요한 작업 전에만 확인합니다. 모든 단계를 승인하는 방식으로 되돌릴 수 있습니다.",
  "You switched AI, so it checks with you before anything that matters.":
    "AI를 바꾸셨으므로 중요한 작업 전에 먼저 확인합니다.",
  Change: "변경",
  Ready: "준비됨",
  "Finish setup": "설정 마치기",
  "Turn on microphone": "마이크 켜기",
  "Turn on access": "접근 권한 켜기",
  "Stopped. Press Esc again to hide.":
    "중지했습니다. 숨기려면 Esc를 다시 누르세요.",
  "Opening {name}": "{name} 여는 중",
  "Saved to Movies": "‘동영상’ 폴더에 저장됨",
  "Saved to Videos": "‘비디오’ 폴더에 저장됨",
  "Choose a connection in Settings and save before sharing your screen.":
    "화면을 공유하기 전에 설정에서 AI를 선택하세요.",
  "Didn’t catch that. Try again?":
    "잘 듣지 못했습니다. 다시 말씀해 주시겠어요?",
  "Connecting to {service}": "{service}에 연결 중",
  "Voice couldn’t start": "음성을 시작할 수 없습니다",
  "Type instead": "대신 입력하기",
  "Try again": "다시 시도",
  "Looking at your screen": "화면을 보는 중",
  "Couldn’t find that on your screen.": "화면에서 찾을 수 없습니다.",
  "Ask Opensky": "Opensky에게 요청",
  "Stop listening": "듣기 중지",
  "Settings…": "설정…",
  "Check for updates": "업데이트 확인",
  "this Mac": "이 Mac",
  "this PC": "이 PC",
  "this computer": "이 컴퓨터",
  Automatic: "자동",
  "Turned off by whoever manages this computer":
    "이 컴퓨터의 관리자가 꺼 두었습니다",
  Help: "도움말",
  "Turn on": "켜기",
  On: "켜짐",
  Off: "꺼짐",
  "To hear you": "사용자의 말을 듣기 위해",
  "Click and type": "클릭 및 입력",
  "Only when you ask for something": "요청하실 때만",
  "See your screen": "화면 보기",
  "To find the right button": "알맞은 버튼을 찾기 위해",
  "To find the right button, and to check its work":
    "알맞은 버튼을 찾고 결과를 확인하기 위해",
  "Not set up yet": "아직 설정되지 않음",
  "Signed in": "로그인됨",
  "On {computer}": "{computer}에서 실행",
  "Key from {variable}": "{variable}의 키 사용",
  "Key saved on {computer}": "{computer}에 키 저장됨",
  "Your AI": "사용할 AI",
  Voice: "음성",
  "Heard by {service}": "{service}에서 음성 인식",
  "Turned into text on {computer}": "{computer}에서 텍스트로 변환",
  "Ask before": "먼저 확인할 작업",
  Access: "접근 권한",
  "Something is off": "꺼진 항목이 있습니다",
  "Everything is on": "모두 켜져 있습니다",
  Shortcut: "단축키",
  "Not set": "설정되지 않음",
  "Show Opensky in": "Opensky 표시 위치",
  Both: "둘 다",
  "Open at login": "로그인할 때 열기",
  More: "더 보기",
  "Version {version}": "버전 {version}",
  "The one you chose": "직접 선택한 모델",
  Switch: "바꾸기",
  "Switch AI": "AI 바꾸기",
  Suggested: "추천",
  "More models": "다른 모델",
  Speed: "속도",
  "Fast uses more of your plan": "빠름은 요금제 사용량이 더 많습니다",
  Normal: "보통",
  Fast: "빠름",
  "Live conversation": "실시간 대화",
  "Your voice and screen go to {service} while you talk":
    "말하는 동안 음성과 화면이 {service}(으)로 전송됩니다",
  "Follows along as you talk. Costs more.":
    "말하는 동안 계속 따라갑니다. 비용이 더 듭니다.",
  "Looking…": "찾는 중…",
  "Search models": "모델 검색",
  "Nothing found. Try another name.":
    "찾을 수 없습니다. 다른 이름을 입력해 보세요.",
  "Nothing found. Only models that can see are listed.":
    "찾을 수 없습니다. 이미지를 볼 수 있는 모델만 표시됩니다.",
  "Uses the plan you already have": "이미 사용 중인 요금제를 사용합니다",
  "Private and free. One 1.9 GB download.":
    "비공개이며 무료입니다. 1.9GB를 한 번 다운로드합니다.",
  "API key": "API 키",
  "OpenAI, Google, OpenRouter, Vercel and more":
    "OpenAI, Google, OpenRouter, Vercel 등",
  "OpenAI, Google, OpenRouter, Vercel and more.":
    "OpenAI, Google, OpenRouter, Vercel 등을 지원합니다.",
  "Your own server": "직접 운영하는 서버",
  "On your network or online": "내부 네트워크 또는 온라인",
  "Your current AI stays connected until the new one works.":
    "새 AI가 작동할 때까지 현재 AI가 유지됩니다.",
  "Say it instead of typing": "입력하는 대신 말하세요",
  "You can still type": "계속 입력할 수 있습니다",
  "Start listening when Opensky opens": "Opensky를 열 때 듣기 시작",
  "{service} hears you directly while you talk.":
    "말하는 동안 {service}에서 음성을 직접 듣습니다.",
  "Turn speech into text on {computer}": "{computer}에서 음성을 텍스트로 변환",
  "The sound is never saved or sent": "소리는 저장하거나 전송하지 않습니다",
  "Off. ChatGPT hears you directly.": "꺼짐. ChatGPT에서 음성을 직접 듣습니다.",
  "This ChatGPT model can’t hear you. Open Settings → Voice and turn speech into text on this computer.":
    "이 ChatGPT 모델은 음성을 들을 수 없습니다. 설정 → 음성을 열고 이 컴퓨터에서 음성을 텍스트로 변환하도록 켜세요.",
  "Speech is turned into text on {computer}. The sound is never saved or sent.":
    "음성은 {computer}에서 텍스트로 변환됩니다. 소리는 저장하거나 전송하지 않습니다.",
  "Search {count} languages": "언어 {count}개 검색",
  "Search languages": "언어 검색",
  "Switches as you do": "말하는 언어에 맞춰 바뀝니다",
  "Typing only": "입력만 가능",
  "No language with that name.": "해당 이름의 언어가 없습니다.",
  "Moving, sending, buying, deleting or recording.":
    "이동, 전송, 구매, 삭제 또는 녹화할 때.",
  "Moving, sending, buying, deleting": "이동, 전송, 구매, 삭제",
  "Every click and keystroke": "모든 클릭과 키 입력",
  "Slower. You approve each step.": "더 느립니다. 단계마다 승인합니다.",
  Never: "안 함",
  "Never asks": "확인하지 않음",
  "Opensky acts without checking with you.": "Opensky가 확인 없이 작업합니다.",
  "A wrong click could send, buy or delete something. Stop still works at any time.":
    "잘못 클릭하면 전송, 구매 또는 삭제될 수 있습니다. 언제든지 중지할 수 있습니다.",
  "You can always say or press Stop.":
    "언제든지 ‘중지’라고 말하거나 누를 수 있습니다.",
  "The test stays on {computer}.": "테스트는 {computer}에서만 이루어집니다.",
  "Check my computer": "내 컴퓨터 확인",
  "Computer check": "컴퓨터 확인",
  Check: "확인 필요",
  Skipped: "건너뜀",
  "Screen capture": "화면 캡처",
  "The test picture was discarded.": "테스트 화면을 삭제했습니다.",
  "One window only is on. Screen test skipped.":
    "창 하나만 사용 중이라 화면 테스트를 건너뛰었습니다.",
  "Turn on screen access and reopen Opensky.":
    "화면 접근을 허용하고 Opensky를 다시 여세요.",
  Display: "디스플레이",
  "Check your display selection in More.":
    "더보기에서 선택한 디스플레이를 확인하세요.",
  "This desktop can’t report keyboard focus.":
    "이 데스크톱에서는 키보드 포커스를 확인할 수 없습니다.",
  "Keyboard focus": "키보드 포커스",
  "The active window was identified.": "활성 창을 확인했습니다.",
  "Check input access and focus a window.":
    "입력 권한을 확인하고 창을 선택하세요.",
  Pointer: "포인터",
  "Position checked without clicking.": "클릭하지 않고 위치를 확인했습니다.",
  "Move the pointer onto the selected display.":
    "선택한 디스플레이로 포인터를 옮기세요.",
  "Check microphone access.": "마이크 권한을 확인하세요.",
  "Online voice was not tested.": "온라인 음성은 테스트하지 않았습니다.",
  "Local speech is ready.": "로컬 음성 인식이 준비되었습니다.",
  "Check local speech setup.": "로컬 음성 인식 설정을 확인하세요.",
  "No typing, clicks or recording. Results stay on {computer}.":
    "입력, 클릭, 녹음 없이 확인합니다. 결과는 {computer}에만 남습니다.",
  "Stop the current task and check again.":
    "현재 작업을 중지하고 다시 확인하세요.",
  "One window only": "창 하나만 사용",
  "Focus the window, open the bar with your shortcut and type “use this window”.":
    "창을 선택한 후 단축키로 바를 열고 “use this window”를 입력하세요.",
  "Keep other windows out of view.": "다른 창을 공유하지 않습니다.",
  "Using this window only.": "이 창만 사용합니다.",
  "Type your request while One window only is on.":
    "창 하나만 사용할 때는 요청을 입력하세요.",
  "Turn on One window only in Settings → More.":
    "설정 → 더보기에서 창 하나만 사용을 켜세요.",
  "One window only allows typing, navigation keys and verified buttons.":
    "창 하나만 사용할 때는 텍스트 입력, 이동 키 및 확인된 버튼만 사용할 수 있습니다.",
  "Type “use this window” or “check my computer”.":
    "“use this window” 또는 “check my computer”를 입력하세요.",
  "Type computer commands in the bar.": "컴퓨터 명령은 바에 입력하세요.",
  "Workflow learning is unavailable in One window only.":
    "창 하나만 사용할 때는 워크플로를 학습할 수 없습니다.",
  "I couldn’t confirm the scroll. Check whether you reached the edge or move the pointer over the list.":
    "스크롤을 확인할 수 없습니다. 끝에 도달했는지 확인하거나 포인터를 목록 위로 옮기세요.",
  "Check the text in the field before typing again. I couldn’t confirm it appeared.":
    "다시 입력하기 전에 입력란을 확인하세요. 텍스트가 표시되었는지 확인할 수 없습니다.",
  "Check which field has the keyboard before pressing the key again.":
    "키를 다시 누르기 전에 어느 입력란이 선택되었는지 확인하세요.",
  "The control didn’t confirm its new state. Check it before clicking again.":
    "새 상태를 확인할 수 없습니다. 다시 클릭하기 전에 확인하세요.",
  "Check whether the app opened behind another window.":
    "앱이 다른 창 뒤에 열렸는지 확인하세요.",
  "Look again only checks the result.": "다시 보기는 결과만 확인합니다.",
  "Scroll sent": "스크롤 명령 전송됨",
  "Testing…": "테스트 중…",
  "Your desktop doesn’t let apps set this. Add a shortcut in its keyboard settings that opens Opensky.":
    "이 데스크톱에서는 앱이 단축키를 설정할 수 없습니다. 키보드 설정에서 Opensky를 여는 단축키를 추가하세요.",
  "Opens and hides Opensky from any app.":
    "어떤 앱에서든 Opensky를 열고 숨깁니다.",
  "What you can say": "말할 수 있는 명령",
  "Quick commands that skip your AI": "AI를 거치지 않는 빠른 명령",
  Instructions: "지침",
  "How Opensky should work with you": "Opensky가 작업하는 방식",
  "Pause when I move the mouse": "마우스를 움직이면 일시 정지",
  Easily: "민감하게",
  Less: "둔감하게",
  "Slower mouse": "느린 마우스",
  "So you can follow along": "움직임을 따라 볼 수 있게",
  "Share button names": "버튼 이름 공유",
  "Helps your AI find things. Names can include private text.":
    "AI가 항목을 찾는 데 도움이 됩니다. 이름에 개인 정보가 포함될 수 있습니다.",
  Updates: "업데이트",
  "Set up again": "다시 설정하기",
  "These happen right away, without your AI.": "AI 없이 바로 실행됩니다.",
  "For example: use metric units, and keep emails short.":
    "예: 미터법을 사용하고 이메일은 짧게 써 주세요.",
  "Sent to {service} with your requests. Don’t put passwords here.":
    "요청과 함께 {service}(으)로 전송됩니다. 비밀번호는 입력하지 마세요.",
  Save: "저장",
  "Check every day": "매일 확인",
  "Opensky keeps itself up to date": "Opensky가 스스로 최신 상태를 유지합니다",
  "Once a day, it gets new versions from GitHub and installs them when you quit. GitHub sees your internet address, but nothing you say or do.":
    "하루에 한 번 GitHub에서 새 버전을 받아 종료할 때 설치합니다. GitHub에는 인터넷 주소만 보이고, 말하거나 하는 일은 전달되지 않습니다.",
  "This copy can’t update itself. Download the new one.":
    "이 앱은 스스로 업데이트할 수 없습니다. 새 버전을 다운로드하세요.",
  "Update automatically": "자동으로 업데이트",
  "Restart to update": "다시 시작하여 업데이트",
  "Opensky checks for updates": "Opensky가 업데이트를 확인합니다",
  "Once a day, it asks GitHub if there’s a new version. GitHub sees your internet address, but nothing you say or do.":
    "하루에 한 번 GitHub에 새 버전이 있는지 확인합니다. GitHub에는 인터넷 주소만 보이고, 말하거나 하는 일은 전달되지 않습니다.",
  "Keep on": "계속 켜 두기",
  "Turn off": "끄기",
  "Check now": "지금 확인",
  "switching keyboards": "키보드 전환",
  "Hold Control, Option or Command and press another key with it.":
    "Control, Option 또는 Command를 누른 채 다른 키를 함께 누르세요.",
  "{app} already uses this one. Pick another.":
    "{app}에서 이미 사용 중입니다. 다른 키를 선택하세요.",
  "Another app already uses this one. Pick another.":
    "다른 앱에서 이미 사용 중입니다. 다른 키를 선택하세요.",
  "Keep {keys}": "{keys} 유지",
  "Press the keys you want": "원하는 키를 누르세요",
  "Use Control, Option or Command with another key.":
    "Control, Option 또는 Command를 다른 키와 함께 사용하세요.",
  "Use Ctrl or Alt with another key.":
    "Ctrl 또는 Alt를 다른 키와 함께 사용하세요.",
  Back: "뒤로",
  "Step {now} of {total}": "{total}단계 중 {now}단계",
  "Your computer, by voice": "목소리로 쓰는 컴퓨터",
  "Say what you want, or type it. Opensky sees your screen and does the clicking.":
    "원하는 것을 말하거나 입력하세요. Opensky가 화면을 보고 대신 클릭합니다.",
  "Set up Opensky": "Opensky 설정하기",
  "Voice needs one more step": "음성을 쓰려면 한 단계가 더 필요합니다",
  "The built-in voice isn’t in the Linux app yet. You can add it with a short guide, or type for now.":
    "Linux 앱에는 아직 내장 음성 기능이 없습니다. 짧은 안내를 따라 추가하거나 지금은 입력하세요.",
  "Open the guide": "안내 열기",
  "Type for now": "지금은 입력하기",
  "The microphone is off": "마이크가 꺼져 있습니다",
  "Microphone is off": "마이크 꺼짐",
  "Wrong button? Easy to fix. macOS only asks once, so the switch is now in System Settings. Opensky takes you straight to it.":
    "잘못 누르셨나요? 쉽게 고칠 수 있습니다. macOS는 한 번만 묻기 때문에 이제 시스템 설정에서 켜야 합니다. Opensky가 바로 열어 드립니다.",
  "Windows keeps the switch in Settings. Opensky takes you straight to it.":
    "Windows에서는 설정에서 켤 수 있습니다. Opensky가 바로 열어 드립니다.",
  "Let Opensky hear you": "Opensky가 들을 수 있게 해 주세요",
  "Press the button, then choose Allow when your Mac asks. Your speech turns into text right on this Mac.":
    "버튼을 누르고 Mac에서 물으면 ‘허용’을 선택하세요. 음성은 이 Mac에서 바로 텍스트로 변환됩니다.",
  "Press the button and start talking. Your speech turns into text right on this computer.":
    "버튼을 누르고 말해 보세요. 음성은 이 컴퓨터에서 바로 텍스트로 변환됩니다.",
  "Continue without voice": "음성 없이 계속",
  "Open Microphone Settings": "마이크 설정 열기",
  "Things you can say": "이렇게 말해 보세요",
  "Say {phrase}": "{phrase}(이)라고 말해 보세요",
  "Type {phrase}": "{phrase}(이)라고 입력해 보세요",
  "Go ahead. It’s listening.": "말씀하세요. 듣고 있습니다.",
  Skip: "건너뛰기",
  "Nothing yet. Check that the right microphone is selected, or skip this.":
    "아직 들리지 않습니다. 올바른 마이크가 선택되었는지 확인하거나 건너뛰세요.",
  "Choose your AI": "AI 선택",
  "It reads your screen and works out the steps. You can switch any time.":
    "AI가 화면을 읽고 필요한 단계를 정합니다. 언제든지 바꿀 수 있습니다.",
  "Use ChatGPT": "ChatGPT 사용",
  "Sign in with the account you have. Requests count toward your plan.":
    "기존 계정으로 로그인하세요. 요청은 요금제 사용량에 포함됩니다.",
  "Best for most people": "대부분의 사용자에게 추천",
  "Keep it on {computer}": "{computer}에서만 사용",
  "Use an API key": "API 키 사용",
  "Connect your own server": "내 서버 연결",
  "On your network or online, if it’s OpenAI compatible.":
    "OpenAI 호환 서버라면 내부 네트워크와 온라인 모두 가능합니다.",
  "Keep {service}": "{service} 유지",
  "Decide later": "나중에 결정",
  "Only when it matters": "중요할 때만",
  "Click “{name}”?": "“{name}”을(를) 클릭할까요?",
  "Double-click “{name}”?": "“{name}”을(를) 두 번 클릭할까요?",
  "Right-click “{name}”?": "“{name}”을(를) 마우스 오른쪽 버튼으로 클릭할까요?",
  "Opensky will press {keys} in {app}.":
    "Opensky가 {app}에서 {keys} 키를 누릅니다.",
  "Opensky will press {keys}.": "Opensky가 {keys} 키를 누릅니다.",
  "Opensky will click “{name}” in {app}.":
    "Opensky가 {app}에서 “{name}”을(를) 클릭합니다.",
  "Opensky will click “{name}”.": "Opensky가 “{name}”을(를) 클릭합니다.",
  "Opensky can’t read what this button does. Check the picture first.":
    "Opensky가 이 버튼의 기능을 읽을 수 없습니다. 먼저 그림을 확인하세요.",
  "Pay for this?": "결제할까요?",
  "Don’t pay": "결제 안 함",
  "Delete this?": "삭제할까요?",
  "Keep it": "유지",
  "Send this?": "보낼까요?",
  "Don’t send": "보내지 않음",
  "Run this command?": "이 명령을 실행할까요?",
  "Don’t run": "실행 안 함",
  "Move or rename this?": "이동하거나 이름을 바꿀까요?",
  "Record your screen for {seconds} seconds?":
    "화면을 {seconds}초 동안 녹화할까요?",
  "Video only, no sound. It saves to your Movies folder.":
    "소리 없이 영상만 녹화해 ‘동영상’ 폴더에 저장합니다.",
  "Video only, no sound. It saves to your Videos folder.":
    "소리 없이 영상만 녹화해 ‘비디오’ 폴더에 저장합니다.",
  "Copy a picture of your screen?": "화면 사진을 복사할까요?",
  "It replaces what’s on your clipboard.": "클립보드에 있던 내용을 대체합니다.",
  "Type this?": "입력할까요?",
  "Press {keys}?": "{keys} 키를 누를까요?",
  "In {app}.": "{app}에서 실행됩니다.",
  "This can give access or accept terms.":
    "권한을 주거나 약관에 동의하게 될 수 있습니다.",
  "Click here?": "여기를 클릭할까요?",
  Allow: "허용",
  "Click Allow or press {keys}. Voice can’t approve this.":
    "‘허용’을 클릭하거나 {keys} 키를 누르세요. 이 작업은 음성으로 승인할 수 없습니다.",
  "Click Allow to continue. Voice can’t approve this.":
    "계속하려면 ‘허용’을 클릭하세요. 이 작업은 음성으로 승인할 수 없습니다.",
  "Say “Allow” or “{no}”": "“허용” 또는 “{no}”이라고 말하세요",
  "{keys} allows. Esc cancels.": "{keys} 키로 허용하고 Esc 키로 취소합니다.",
  "Waiting for you": "응답을 기다리는 중",
  "Scroll to the end first": "먼저 끝까지 스크롤하세요",
  "Scroll to the end first, or press {keys}":
    "먼저 끝까지 스크롤하거나 {keys}을(를) 누르세요",
  "Starting voice…": "음성 인식 시작 중…",

  "Part of Opensky’s voice is missing. Install Opensky again to use it. You can still type.":
    "Opensky의 음성 인식 구성 요소가 일부 없습니다. 사용하려면 Opensky를 다시 설치하세요. 텍스트 입력은 계속 사용할 수 있습니다.",
  "Voice couldn’t start. Try again, or reopen Opensky. You can still type.":
    "음성 인식을 시작하지 못했습니다. 다시 시도하거나 Opensky를 다시 여세요. 텍스트 입력은 계속 사용할 수 있습니다.",
  "Voice stopped unexpectedly. Try again.":
    "음성 인식이 예기치 않게 중단되었습니다. 다시 시도하세요.",
  "Choose TrustedRouter for this key.":
    "이 키를 사용하려면 TrustedRouter를 선택하세요.",

  "Try scroll, screenshot, open or label.":
    "scroll, screenshot, open 또는 label을 사용하세요.",
  "Paused · The target changed. Ask again.":
    "일시 중지 · 대상이 변경되었습니다. 다시 요청하세요.",
  "Paused. Ask to continue.": "일시 중지됨. 계속하려면 요청하세요.",
  "Paused a repeated action. Ask to continue.":
    "반복되는 동작을 일시 중지했습니다. 계속하려면 요청하세요.",
  "Paused · This is taking a while. Check the screen, then carry on if it’s going well.":
    "일시 중지 · 시간이 오래 걸리고 있습니다. 화면을 확인하고 잘 진행되고 있으면 계속하세요.",
  "Paused · GNOME couldn’t confirm your keyboard layout.":
    "일시 중지 · GNOME에서 키보드 배열을 확인할 수 없습니다.",

  "Focus a window before opening Opensky.":
    "Opensky를 열기 전에 대상 창을 선택하세요.",

  "Use one active display on niri or Sway.":
    "niri 또는 Sway에서는 디스플레이 하나만 활성화하세요.",
  "Check your niri or Sway session.": "niri 또는 Sway 세션을 확인하세요.",
  "Cannot read the Wayland session.": "Wayland 세션을 읽을 수 없습니다.",

  "Display changed. Ask again.":
    "디스플레이가 변경되었습니다. 다시 요청해 주세요.",
  Marked: "표시됨",
  "Say or type “click 1” or “hide numbers”.":
    "“click 1” 또는 “hide numbers”라고 말하거나 입력하세요.",
  "Numbers hidden.": "번호를 숨겼습니다.",
  "No matching number. Try “show numbers”.":
    "일치하는 번호가 없습니다. “show numbers”를 사용하세요.",
  "No supported controls found in the active window.":
    "활성 창에서 지원되는 컨트롤을 찾지 못했습니다.",
  "Stop live sharing before showing numbers.":
    "번호를 표시하려면 먼저 실시간 공유를 중지하세요.",

  Language: "언어",

  "OpenAI-compatible API": "OpenAI 호환 API",

  "These steps came back as text and didn’t run. Choose a model that supports native tool calls.":
    "이 단계는 텍스트로 반환되어 실행되지 않았습니다. 도구 호출을 기본 지원하는 모델을 선택하세요.",

  "Allow Accessibility to click and type.":
    "클릭과 입력을 사용하려면 손쉬운 사용 권한을 허용하세요.",
  "Standard apps only. Windows protects elevated windows.":
    "일반 앱만 제어할 수 있습니다. 관리자 권한으로 실행되는 창은 Windows가 보호합니다.",
  "Use GNOME, Hyprland or an X11 session.":
    "GNOME, Hyprland 또는 X11 세션을 사용하세요.",
  "Choose a display and turn on “Allow Remote Interaction”.":
    "디스플레이를 선택하고 원격 상호작용을 허용하세요.",
  "Uses the same GNOME permission as desktop control.":
    "데스크톱 제어와 같은 GNOME 권한을 사용합니다.",
  "Hyprland tools found. Use one display.":
    "Hyprland 도구가 준비됐습니다. 디스플레이를 하나만 사용하세요.",
  "X11 input via xdotool.": "xdotool을 통해 X11 입력을 제어합니다.",
  "Install grim to capture your display.":
    "화면을 캡처하려면 grim을 설치하세요.",
  "Drag to move Opensky": "드래그하여 Opensky 이동",
  "Ask Opensky…": "Opensky에 요청하세요…",
  Command: "명령",
  Settings: "설정",
  Close: "닫기",
  "Close setup": "설정 닫기",
  Stop: "중지",

  Model: "모델",

  Microphone: "마이크",

  Continue: "계속",

  "Start listening": "듣기 시작",

  Cancel: "취소",

  "whisper-server at {url} timed out. Wait for the model to load, then refresh.":
    "{url}의 whisper-server 응답 시간이 초과되었습니다. 모델이 로드되면 새로고침하세요.",
  "Cannot reach whisper-server at {url}. Start it on this computer. You can still type.":
    "{url}의 whisper-server에 연결할 수 없습니다. 이 컴퓨터에서 서버를 시작하세요. 텍스트 입력은 계속 사용할 수 있습니다.",
  "The service at {url} did not report ready. Check the whisper-server port and model.":
    "{url}의 서비스가 준비 상태를 보고하지 않았습니다. whisper-server 포트와 모델을 확인하세요.",

  "Choose a model first.": "먼저 모델을 선택하세요.",

  Listening: "듣는 중",
  Working: "작업 중",

  "Quit Opensky": "Opensky 종료",
  "Opensky · Sharing screen and microphone": "Opensky · 화면 및 마이크 공유 중",
  "Opensky · Listening": "Opensky · 듣는 중",
  "Opensky · Working": "Opensky · 작업 중",
  "Listening…": "듣는 중…",

  "Whisper didn’t recognize a command. Try again or type it.":
    "Whisper가 명령을 인식하지 못했습니다. 다시 말하거나 직접 입력해 주세요.",
  Done: "완료",
  "Screenshot copied": "화면 캡처를 복사했습니다",
  "Connecting to ChatGPT…": "ChatGPT 연결 중…",

  "Gemini isn’t available in your location. Choose another AI.":
    "현재 지역에서는 Gemini를 사용할 수 없습니다. 다른 AI를 선택하세요.",
  "The Gemini Live connection was refused. Check your network or proxy settings.":
    "Gemini Live 연결이 거부되었습니다. 네트워크 또는 프록시 설정을 확인하세요.",
  "Could not reach Gemini Live. Check your network or proxy settings.":
    "Gemini Live에 연결할 수 없습니다. 네트워크 또는 프록시 설정을 확인하세요.",
  "Could not verify the Gemini Live server certificate. Check your device clock or contact your network administrator.":
    "Gemini Live 서버 인증서를 확인할 수 없습니다. 기기의 날짜와 시간을 확인하거나 네트워크 관리자에게 문의하세요.",
  "Gemini Live connection failed. Try again.":
    "Gemini Live 연결에 실패했습니다. 다시 시도하세요.",
  "{provider} timed out. Try again.":
    "{provider} 응답 시간이 초과되었습니다. 다시 시도하세요.",
  "The response from {provider} ended early. Check your connection.":
    "{provider} 응답이 중간에 끊겼습니다. 네트워크 연결을 확인하세요.",
  "Could not resolve {provider}. Check your network and DNS.":
    "{provider} 서버 주소를 찾을 수 없습니다. 네트워크와 DNS를 확인하세요.",
  "The {provider} connection was refused. Check your network or proxy settings.":
    "{provider} 연결이 거부되었습니다. 네트워크 또는 프록시 설정을 확인하세요.",
  "Could not reach {provider}. Check your network or proxy settings.":
    "{provider}에 연결할 수 없습니다. 네트워크 또는 프록시 설정을 확인하세요.",
  "Could not verify the {provider} server certificate. Check your device clock or contact your network administrator.":
    "{provider} 서버 인증서를 확인할 수 없습니다. 기기의 날짜와 시간을 확인하거나 네트워크 관리자에게 문의하세요.",
  "{provider} request failed. Check your network and API key.":
    "{provider} 요청에 실패했습니다. 네트워크와 API 키를 확인하세요.",
  "OpenAI Realtime connection timed out. Try again.":
    "OpenAI Realtime 연결 시간이 초과되었습니다. 다시 시도하세요.",
  "Could not resolve OpenAI Realtime. Check your network and DNS.":
    "OpenAI Realtime 서버 주소를 찾을 수 없습니다. 네트워크와 DNS를 확인하세요.",
  "Could not reach OpenAI Realtime. Check your network or proxy settings.":
    "OpenAI Realtime에 연결할 수 없습니다. 네트워크 또는 프록시 설정을 확인하세요.",
  "Could not verify the OpenAI Realtime server certificate. Check your device clock or contact your network administrator.":
    "OpenAI Realtime 서버 인증서를 확인할 수 없습니다. 기기의 날짜와 시간을 확인하거나 네트워크 관리자에게 문의하세요.",
  "OpenAI Realtime connection failed. Try again.":
    "OpenAI Realtime 연결에 실패했습니다. 다시 시도하세요.",
  "OpenAI Realtime is temporarily unavailable. Try again shortly.":
    "OpenAI Realtime을 일시적으로 사용할 수 없습니다. 잠시 후 다시 시도하세요.",
  "Check your OpenAI API key.": "OpenAI API 키를 확인하세요.",
  "Check your OpenAI API key and access to this Realtime model.":
    "OpenAI API 키와 이 Realtime 모델에 대한 접근 권한을 확인하세요.",
  "OpenAI rate limit or quota reached. Check your usage and try again.":
    "OpenAI 사용량 한도 또는 할당량에 도달했습니다. 사용량을 확인한 뒤 다시 시도하세요.",
  "OpenAI Realtime refused the connection.":
    "OpenAI Realtime이 연결을 거부했습니다.",

  "Local Whisper disconnected. Restart whisper-server and try again.":
    "로컬 Whisper와의 연결이 끊겼습니다. whisper-server를 다시 시작한 다음 다시 시도하세요.",
  "Local speech recognition failed. Check whisper-server.":
    "로컬 음성 인식에 실패했습니다. whisper-server를 확인하세요.",
  "Local Whisper took more than {seconds} seconds. Try a shorter command or a smaller Whisper model.":
    "로컬 Whisper가 {seconds}초 안에 응답하지 않았습니다. 더 짧은 명령이나 더 작은 Whisper 모델을 사용하세요.",
  "The local model took more than {seconds} seconds to reply. Try a smaller model or a shorter request.":
    "로컬 모델이 {seconds}초 안에 응답하지 않았습니다. 더 작은 모델을 사용하거나 요청을 줄여 보세요.",
  "Ollama cloud models are disabled in local mode.":
    "로컬 모드에서는 Ollama 클라우드 모델을 사용할 수 없습니다.",
  "Choose an installed Ollama model with vision support.":
    "설치된 Ollama 모델 중 화면을 볼 수 있는 모델을 선택하세요.",
};

const simplifiedChinese = {
  "Paused · Open the app in Wayland mode to type.":
    "已暂停 · 请以 Wayland 模式打开应用以便输入。",
  "Opensky checks one picture of your screen on this computer, then discards it.":
    "Opensky 会在这台电脑上检查一张屏幕截图，然后将其删除。",
  "Check screen": "检查屏幕",
  "Replace text in “{name}”?": "替换“{name}”中的文字？",
  "Choose an option for “{name}”?": "为“{name}”选择选项？",
  "Inside “{scope}”.": "位于“{scope}”内。",
  "Opensky couldn’t confirm the change. Check the page before continuing.":
    "Opensky 无法确认更改。请先检查页面再继续。",
  "Open a site first. Type “open browser” followed by its https:// address.":
    "请先打开网站。在“open browser”后输入 https:// 地址。",
  "Keep one matching control in view and check its name.":
    "请检查名称，并确保画面中只有一个匹配的控件。",
  "The page changed. Check the control and try again.":
    "页面已更改。请检查控件后重试。",
  "Check the browser command. Use one site and one visible control.":
    "请检查浏览器命令。每次只指定一个网站和一个可见的控件。",
  "Couldn’t open this page. Check the site’s final https:// address.":
    "无法打开此页面。请检查网站的最终 https:// 地址。",
  "Learning · {count}/8": "学习中 · {count}/8",
  "Saved {workflow}": "已保存 {workflow}",
  "Edit workflow…": "编辑工作流…",
  "Draft discarded. Use up to eight supported steps.":
    "已丢弃草稿。请使用最多八个支持的步骤。",
  "Type workflow learning commands in the bar.":
    "请在输入栏中键入工作流学习命令。",
  "Workflow draft discarded.": "已丢弃工作流草稿。",
  "That name is taken. Change it or press Escape to discard the draft.":
    "名称已被使用。请更改名称，或按 Esc 丢弃草稿。",
  "Couldn’t save the workflow. Check that Opensky can write to its data folder.":
    "无法保存工作流。请确认 Opensky 可以写入其数据文件夹。",
  "Check the name and steps. Use {{text}} for typing. Escape discards the draft.":
    "请检查名称和步骤。用 {{text}} 表示要输入的文本。按 Esc 丢弃草稿。",
  "Type commands, then “review workflow”. Text and clicks become placeholders. Escape discards the draft.":
    "键入命令，再键入“review workflow”。文本和点击目标会替换为占位符。按 Esc 丢弃草稿。",
  "Other requests can share your screen with {service}.":
    "其他请求可能会将屏幕内容分享给 {service}。",
  "Try a command like “scroll down” first.": "请先试试“scroll down”等命令。",
  "Edit the command above. Enter saves it. Escape discards it.":
    "编辑上方的命令。按 Enter 保存，按 Esc 丢弃。",
  "Type “review workflow” or “cancel workflow” first.":
    "请先键入“review workflow”或“cancel workflow”。",
  "Type “learn workflow” followed by a short name.":
    "请键入“learn workflow”，后面加上简短名称。",
  "Type browser commands in the bar.": "请在输入栏中键入浏览器命令。",
  Cancelled: "已取消",
  "Paused · Waiting for a new screen.": "已暂停 · 正在等待新画面。",
  "Opensky did the first part, but can’t tell if it’s finished. Check the screen, then ask for the next step.":
    "Opensky 已完成第一部分，但无法确定是否已全部完成。请查看屏幕，然后提出下一步。",
  "Your voice and the screen with the active window go to {service} until you stop.":
    "在你停止前，语音和活动窗口所在的屏幕会发送给 {service}。",
  "Your voice and the screen with the active window go to {service} until you stop. This can cost money.":
    "在你停止前，语音和活动窗口所在的屏幕会发送给 {service}。这可能会产生费用。",
  "Your voice and screen go to {service} until you stop. This can cost money.":
    "在你停止之前，声音和屏幕会持续发送给 {service}。可能会产生费用。",
  "Encrypted on {computer}. Only ever sent to Google. On its free plan, Google may use what you send to improve its products.":
    "在{computer}上加密保存。只会发送给 Google。使用免费版时，Google 可能会用你发送的内容改进其产品。",
  "Stop what Opensky is doing, then check for updates again to restart.":
    "请先停止 Opensky 的操作，然后再次检查更新以重新启动。",
  "ChatGPT isn’t connected yet": "ChatGPT 尚未连接",
  "Nothing has changed. You can try again or choose another way.":
    "没有任何更改。你可以重试或选择其他方式。",
  "Sign in": "登录",
  "Choose another way": "选择其他方式",
  "Add the ChatGPT connector": "添加 ChatGPT 连接器",
  "A small helper from OpenAI": "OpenAI 提供的小助手程序",
  "Opens in your browser": "在浏览器中打开",
  "Pick the best model on your plan": "选择你套餐中最合适的模型",
  "Needs to see the screen and answer quickly": "需要能看屏幕并快速回答",
  "Connecting ChatGPT": "正在连接 ChatGPT",
  "Opensky handles each of these for you.": "Opensky 会替你完成每一步。",
  "{done} of {total} MB": "{done} / {total} MB",
  "{done} of {total} GB": "{done} / {total} GB",
  Added: "已添加",
  "ChatGPT is ready": "ChatGPT 已就绪",
  "Opensky picked {model}. You can change it in Settings.":
    "Opensky 选择了 {model}。你可以在设置中更改。",
  "Enough memory": "内存充足",
  "Enough storage": "存储空间充足",
  "Good at questions and simple steps. ChatGPT does better at longer tasks.":
    "擅长回答问题和简单操作。较长的任务更适合 ChatGPT。",
  Download: "下载",
  "Private on {computer}": "在{computer}上保持私密",
  "Your screen and voice stay here. Works offline once downloaded.":
    "你的屏幕和声音不会离开这里。下载后可离线使用。",
  "Needs {size} GB": "需要 {size} GB",
  "Needs {size} GB free": "需要 {size} GB 可用空间",
  "Free {size} GB, then check again": "请腾出 {size} GB，然后重新检查",
  "{size} GB free": "可用 {size} GB",
  "Continue while it downloads": "下载时继续",
  Checking: "正在检查",
  "The download stopped. What’s here is kept. Check your internet connection, then carry on.":
    "下载已停止。已下载的部分会保留。请检查网络连接，然后继续。",
  "Opensky couldn’t verify the server’s certificate. Check this computer’s clock, or ask whoever runs your network.":
    "无法验证下载服务器的证书。请检查这台电脑的日期和时间，或联系网络管理员。",
  "Check again": "重新检查",
  Resume: "继续下载",
  "This needs the Opensky app for macOS or Windows. Connect Ollama or another server instead.":
    "这需要 macOS 或 Windows 版 Opensky 应用。你可以改为连接 Ollama 或其他服务器。",
  "This model needs more memory than {computer} has. ChatGPT or an API key works well here.":
    "这个模型需要的内存超过了{computer}。使用 ChatGPT 或 API 密钥效果会很好。",
  "Paste a key": "粘贴密钥",
  "Checking…": "正在检查…",
  "Not accepted": "未被接受",
  "Encrypted on {computer}. Only ever sent to {service}, never to Opensky.":
    "在{computer}上加密保存。只会发送给 {service}，绝不会发送给 Opensky。",
  "Encrypted on {computer}. Only ever sent to the service it belongs to.":
    "在{computer}上加密保存。只会发送给它所属的服务。",
  "A few services use keys like this. Which one is yours from?":
    "有几个服务使用这种密钥。你的来自哪一个？",
  "Opensky doesn’t recognize this key. It works with keys from":
    "Opensky 无法识别这个密钥。它支持以下服务的密钥",
  "Works with keys from these. Choose one to get a key.":
    "支持以下服务的密钥。选择一个即可获取密钥。",
  "Paste your API key": "粘贴你的 API 密钥",
  "Opensky works out who it’s from and suggests a model. You’ll find more in Settings.":
    "Opensky 会识别它的来源并推荐模型。设置中还有更多选择。",
  "Server address": "服务器地址",
  "Key, only if your server needs one": "密钥（仅当服务器需要时）",
  Connect: "连接",
  "This address isn’t encrypted. Fine at home, but others on a shared network could see what’s sent.":
    "此地址未加密。在家使用没有问题，但在共享网络中，他人可能看到发送的内容。",
  "Your screen and requests go only to this address. Voice stays on {computer}.":
    "你的屏幕和请求只会发送到此地址。语音保留在{computer}上。",
  Connecting: "正在连接",
  Testing: "正在测试",
  Connected: "已连接",
  "Can see your screen. Passed a quick test.":
    "能看到你的屏幕。已通过快速测试。",
  "Can’t see pictures, so it can’t help on screen.":
    "无法查看图片，因此不能协助屏幕操作。",
  "Not tested yet.": "尚未测试。",
  "No answer from this address.": "此地址没有响应。",
  "No answer": "没有响应",
  "Not connected": "未连接",
  "Nothing answered there. Check that the server is on, allows connections from other computers, and is on the same network.":
    "那里没有响应。请检查服务器是否已开启、是否允许其他电脑连接，以及是否在同一网络中。",
  "Anything that speaks the OpenAI API works, like Ollama, LM Studio or vLLM.":
    "任何支持 OpenAI API 的服务器都可以，例如 Ollama、LM Studio 或 vLLM。",
  "Off. Opensky can explain and point, but can’t click.":
    "已关闭。Opensky 可以讲解和指示，但无法点按。",
  "Off. Opensky can’t find things on your screen.":
    "已关闭。Opensky 无法在屏幕上查找内容。",
  "Continue for now": "暂时继续",
  "Open System Settings": "打开系统设置",
  "Choose a screen": "选择屏幕",
  "Screen to share until you quit": "退出前要共享的屏幕",
  "Main screen": "主屏幕",
  "The screen I’m using": "我正在使用的屏幕",
  "Follows the window you work in": "跟随你正在使用的窗口",
  "Screen {number}": "屏幕 {number}",
  "Choose a screen in Settings → More.": "在设置 → 更多中选择屏幕。",
  "Paused · Click the window on the shared screen, then carry on.":
    "已暂停 · 点击共享屏幕上的窗口，然后继续。",
  "Click the window you want to use, then choose Carry on.":
    "点击要操作的窗口，然后选择“继续”。",
  "Click the window you want to use on {screen}, then choose Carry on.":
    "点击{screen}上要操作的窗口，然后选择“继续”。",
  "Open it from the tray": "从托盘打开",
  "Open it from the menu bar": "从菜单栏打开",
  "Other apps already use the usual shortcuts. You can choose your own keys in Settings.":
    "常用的快捷键已被其他应用占用。你可以在设置中自选按键。",
  "Call it from anywhere": "随时随地唤出",
  "Press {keys} together.": "同时按下 {keys}。",
  "Try it for real": "实际试一试",
  "Press Shift+Tab for {button}.": "按 Shift+Tab 移到“{button}”按钮。",
  "Follow the panel on your desktop.": "请按照桌面上的面板操作。",
  "Voice through {service}": "通过 {service} 使用语音",
  "Voice on {computer}": "语音在{computer}上处理",
  "Voice is off.": "语音已关闭。",
  "No AI yet.": "尚未选择 AI。",
  "Screen access": "屏幕权限",
  "Screen access is off.": "屏幕权限已关闭。",
  "Opensky is ready": "Opensky 已准备就绪",
  "Press {keys} whenever you need it. It’s also in your menu bar and Dock.":
    "需要时按 {keys}。它也在菜单栏和程序坞中。",
  "Press {keys} whenever you need it. It’s also in your tray and taskbar.":
    "需要时按 {keys}。它也在托盘和任务栏中。",
  "Open it from the tray whenever you need it.": "需要时从托盘打开。",
  "Open it from the menu bar whenever you need it.": "需要时从菜单栏打开。",
  "Start using Opensky": "开始使用 Opensky",
  "Voice couldn’t start. You can skip this and type, then try again later.":
    "无法启动语音。你可以跳过并打字，稍后再试。",
  "Heard {words}. Now try {phrase}.": "听到了{words}。现在试试{phrase}。",
  "It heard you": "它听到了",
  "That happened on {computer}. The sound was never saved or sent.":
    "这一切都在{computer}上完成。声音从未被保存或发送。",
  "There it is": "就是它",
  "Same keys to hide it. You can pick a different shortcut in Settings.":
    "按相同的键即可隐藏。你可以在设置中更换快捷键。",
  "No answer, so Opensky stopped": "没有回应，Opensky 已停止",
  Stopped: "已停止",
  "Opensky waits 24 seconds, then cancels to be safe.":
    "Opensky 会等待 24 秒，然后为安全起见取消。",
  "Everything is still as it was, in case you cancelled by accident.":
    "一切保持原样，如果你是误取消，可以重试。",
  Discard: "放弃",
  "Ask me again": "再问我一次",
  "Did that work?": "成功了吗？",
  "Opensky couldn’t confirm the result. It stopped to avoid a second click.":
    "Opensky 无法确认结果。为避免重复点按，它已停止。",
  "Look again": "再看一次",
  "Getting Opensky {version}": "正在下载 Opensky {version}",
  "It restarts in a few seconds and keeps your settings.":
    "几秒内会重新启动，并保留你的设置。",
  Restart: "重新启动",
  "Setup isn’t finished": "设置尚未完成",
  "Some access is off": "部分权限未打开",
  "Moving the mouse": "正在移动鼠标",
  Clicking: "正在点按",
  Typing: "正在输入",
  "Pressing keys": "正在按键",
  Scrolling: "正在滚动",
  "Taking a screenshot": "正在截屏",
  Recording: "正在录制",
  Thinking: "正在思考",
  "Checking the result": "正在检查结果",
  "Connecting to ChatGPT": "正在连接到 ChatGPT",
  "There isn’t enough free space for the ChatGPT connector.":
    "可用空间不足，无法安装 ChatGPT 连接器。",
  "The ChatGPT connector didn’t arrive intact, so Opensky threw it away. Try again.":
    "ChatGPT 连接器下载不完整，Opensky 已将其删除。请重试。",
  "The ChatGPT connector couldn’t be downloaded. Check your internet connection.":
    "无法下载 ChatGPT 连接器。请检查网络连接。",
  "Turn on Voice first.": "请先打开语音。",
  "That setting couldn’t be changed.": "无法更改此设置。",
  "Opensky couldn’t see the screen.": "Opensky 无法看到屏幕。",
  "Opensky couldn’t see the screen. Check screen capture in Windows Settings.":
    "Opensky 无法看到屏幕。请在 Windows 设置中检查屏幕捕获设置。",
  "Opensky can’t turn this language into text on this computer yet. Type instead, or choose another language.":
    "Opensky 目前无法在这台电脑上将此语言转成文字。请改用打字，或选择其他语言。",
  "Your plan has no model that can see the screen yet.":
    "你的套餐中还没有能查看屏幕的模型。",
  "None of its models can see pictures. Load one that can, or type its name.":
    "它的模型都看不了图片。请加载一个能看图片的，或输入模型名称。",
  "Couldn’t reach {service}. Check your internet connection, then try again.":
    "无法连接到 {service}。请检查网络连接，然后重试。",
  "{service} didn’t accept this key. Copy the whole key and try again.":
    "{service} 未接受此密钥。请复制完整的密钥，然后重试。",
  "{service} accepted the key, but the account is out of credit or over its limit.":
    "{service} 已接受密钥，但账户余额不足或已超出限额。",
  "{service} isn’t answering. Try again soon.":
    "{service} 没有响应。请稍后重试。",
  "{service} didn’t accept the request. Check your access or try again.":
    "{service} 未接受请求。请检查访问权限或重试。",
  "This key can’t use that model. Choose another one.":
    "此密钥无法使用该模型。请选择其他模型。",
  "This server needs a key, or didn’t accept the one you entered.":
    "此服务器需要密钥，或未接受你输入的密钥。",
  "This server didn’t list any models. Load one, or type its name.":
    "这台服务器没有列出任何模型。请加载一个，或输入模型名称。",
  "Model name, if it isn’t listed": "没有列出时，输入模型名称",
  "The server didn’t accept “{name}”. Check the name.":
    "服务器不接受“{name}”。请检查名称。",
  "“{name}” didn’t give a usable answer. Check the name, or try another model.":
    "“{name}”没有给出可用的回答。请检查名称，或换一个模型。",
  "That model name can’t be used.": "这个模型名称不能使用。",
  "It answers, but may not see pictures.": "它能回应，但可能看不了图片。",
  "Sees your screen well, and answers quickly.": "能很好地查看屏幕，回答迅速。",
  "Sees your screen well. Billed separately from ChatGPT.":
    "能很好地查看屏幕。与 ChatGPT 分开计费。",
  "Better at long tasks. Costs more.": "更擅长长任务。费用更高。",
  "Hears you directly, so your voice goes to OpenAI.":
    "直接聆听，因此你的声音会发送给 OpenAI。",
  "Follows along live. Your voice and screen go to Google.":
    "实时跟进。你的声音和屏幕会发送给 Google。",
  "The earlier version. Also hears you directly.":
    "较早的版本。同样会直接聆听。",
  "Your voice stays on this computer.": "你的声音保留在这台电脑上。",
  "Anthropic’s small, quick model.": "Anthropic 的小型快速模型。",
  "Google’s quick model.": "Google 的快速模型。",
  "Your voice and screen go to OpenRouter and Google.":
    "你的声音和屏幕会发送给 OpenRouter 和 Google。",
  "Quick, and sees your screen well.": "速度快，能很好地查看屏幕。",
  "Better at long tasks. Uses more of your plan.":
    "更擅长长任务。会消耗更多套餐用量。",
  "The most capable. Uses the most of your plan.":
    "能力最强。消耗的套餐用量最多。",
  "Your server": "你的服务器",
  "On-device AI": "本机 AI",
  "Use another AI": "使用其他 AI",
  "Opensky can’t hear you": "Opensky 听不到你",
  "Check that the microphone is on and that Opensky may use it. You can still type.":
    "请检查麦克风是否已打开，以及 Opensky 是否可以使用它。你仍可以打字。",
  "Opensky isn’t allowed to click": "Opensky 没有点按权限",
  "Turn on “Click and type” and Opensky will finish this for you.":
    "打开“点按和输入”，Opensky 就会替你完成。",
  "Windows blocked this step": "Windows 阻止了这一步操作",
  "This can happen in apps running as administrator. Check the result and finish this step before you carry on.":
    "以管理员身份运行的应用可能会出现这种情况。请检查结果，手动完成这一步后再继续。",
  "ChatGPT needs a newer connector": "ChatGPT 需要更新的连接器",
  "The one on {computer} is too old for this model. Opensky adds its own and leaves yours as it is.":
    "{computer}上的连接器太旧，无法使用此模型。Opensky 会添加自己的连接器，你原有的保持不变。",
  "Add it": "添加",
  "This model needs a newer ChatGPT connector. Press Switch, then ChatGPT, and Opensky adds it.":
    "此模型需要更新的 ChatGPT 连接器。点击“切换”，再选择 ChatGPT，Opensky 就会添加。",
  "ChatGPT needs you to sign in": "ChatGPT 需要你登录",
  "Sign in to carry on. Your settings are still here.":
    "登录后即可继续。你的设置仍在。",
  "You’ve reached your {service} limit": "你已达到 {service} 的使用上限",
  "It comes back when your plan resets. Quick commands still work.":
    "套餐重置后即可恢复。快捷指令仍然可用。",
  "Your server reached its limit": "你的服务器已达到使用上限",
  "Check your credit there, or try again soon. Quick commands still work.":
    "请检查你在该服务器上的余额，或稍后重试。快捷指令仍然可用。",
  "Check your credit with {service}, or try again soon. Quick commands still work.":
    "请检查你在 {service} 的余额，或稍后重试。快捷指令仍然可用。",
  "{service} didn’t accept your key": "{service} 未接受你的密钥",
  "It may have been deleted or replaced. Paste a new one to carry on.":
    "它可能已被删除或替换。请粘贴新密钥以继续。",
  "Paste a new key": "粘贴新密钥",
  "Can’t reach {service}": "无法连接 {service}",
  "Check your internet connection. Quick commands like “Scroll down” still work.":
    "请检查网络连接。“向下滚动”等快捷指令仍然可用。",
  "The AI sent something Opensky can’t use. Try again, or use another AI.":
    "Opensky 无法使用 AI 发来的内容。请重试，或使用其他 AI。",
  "Opensky can’t do one of these steps. Say it another way, or use another AI.":
    "Opensky 无法完成其中一个步骤。请换一种说法，或使用其他 AI。",
  "Your server isn’t answering": "你的服务器没有响应",
  "Check that {service} is open on {computer}.":
    "请检查 {service} 是否已在{computer}上打开。",
  "Check that it’s on and on the same network as {computer}.":
    "请检查它是否已开启，并与{computer}在同一网络中。",
  "The model isn’t here yet": "模型尚未就绪",
  "The download needs to finish first. Quick commands already work.":
    "需要先完成下载。快捷指令已可使用。",
  "Open the download": "查看下载",
  "The model on {computer} stopped": "{computer}上的模型已停止",
  "Closing other large apps can help. Quick commands still work.":
    "关闭其他大型应用可能有帮助。快捷指令仍然可用。",
  "Not sent": "未发送",
  "Not paid": "未付款",
  "Nothing deleted": "未删除任何内容",
  "Nothing moved": "未移动任何内容",
  "Not recorded": "未录制",
  "Not run": "未运行",
  "“Turn on dark mode”": "“打开深色模式”",
  "Turn on dark mode": "打开深色模式",
  "Dark mode is on": "深色模式已打开",
  "Changes a setting without the hunt.": "无需到处找设置。",
  "“Where do I turn on captions?”": "“在哪里打开字幕？”",
  "Points to it on your screen.": "在屏幕上为你指出来。",
  "“Where did I go over budget?”": "“我哪里超预算了？”",
  "Where did I go over budget?": "我哪里超预算了？",
  "Groceries and eating out": "食品杂货和外出就餐",
  "Reads the sheet in front of you and explains it.":
    "读取眼前的表格并为你讲解。",
  "“Put my screenshots in a folder”": "“把我的截图放进文件夹”",
  "Put my screenshots in a folder": "把我的截图放进文件夹",
  "Moved 9 screenshots": "已移动 9 张截图",
  "Tidies up, and checks before it moves anything.":
    "帮你整理，移动前会先确认。",
  "“Fill in this form from the PDF”": "“根据 PDF 填写这个表单”",
  "Copies details from one window to another.":
    "把信息从一个窗口复制到另一个。",
  "“What does this error mean?”": "“这个错误是什么意思？”",
  "Tells you in plain words, and what to do next.":
    "用简单的话解释，并告诉你下一步。",
  "You’re in control": "一切由你掌控",
  "Say or press Stop at any time to end what Opensky is doing.":
    "随时说“停止”或按停止，即可结束 Opensky 的操作。",
  "Some access is still off": "部分权限仍未打开",
  "You can turn it on now, or carry on and do it later.":
    "你可以现在打开，也可以继续，稍后再设置。",
  "Let Opensky help on screen": "让 Opensky 在屏幕上协助你",
  "macOS asks you to allow two things. Drag Opensky into each list and you’re done.":
    "macOS 需要你允许两项权限。将 Opensky 拖入每个列表即可。",
  "Your desktop asks once. Pick a screen, turn on remote interaction, then press Share.":
    "桌面只会询问一次。选择屏幕，打开远程交互，然后按“共享”。",
  "This one happens on your real computer, and it’s easy to undo.":
    "这会在你的电脑上真实执行，也很容易撤销。",
  "Ask to switch it back whenever you like.": "随时可以让它切换回来。",
  "How do I make text bigger?": "怎么把文字放大？",
  "Ask how, and it shows you where to click.": "问它怎么做，它会告诉你点哪里。",
  "Click it yourself, or ask Opensky to do it.":
    "你可以自己点按，或让 Opensky 来做。",
  "Before it moves, sends or buys anything, it checks with you.":
    "在移动、发送或购买任何内容之前，它会先询问你。",
  "That’s all it takes": "就这么简单",
  "Opensky always asks before a step like that.":
    "执行这类步骤前，Opensky 总会先询问。",
  "Menu bar": "菜单栏",
  Dock: "程序坞",
  Tray: "托盘",
  Taskbar: "任务栏",
  "Any page": "任意页面",
  "Any app": "任意应用",
  "Any keys": "任意按键",
  "Where you’re typing": "你正在输入的位置",
  "Then “Click 6”": "然后说“Click 6”",
  "To the clipboard": "复制到剪贴板",
  "Seconds of video": "秒视频",
  "The local model isn’t part of this version of Opensky.":
    "此版本的 Opensky 不包含本地模型。",
  "I couldn’t locate that control.": "找不到该控件。",
  "Ask a follow-up…": "继续提问…",
  Send: "发送",
  "That didn’t work": "没有成功",
  "Recording, {now} of {total}": "正在录制，{now} / {total}",
  Answer: "回答",
  Answering: "正在回答",
  "Press + below the list, then choose Opensky. Finder shows where it is.":
    "点按列表下方的 +，然后选择 Opensky。访达会显示它的位置。",
  "Drag Opensky into the list": "将 Opensky 拖到列表中",
  "This turns on “Click and type”. Your Mac may ask for Touch ID.":
    "这会打开“点按和输入”。Mac 可能会要求使用触控 ID。",
  "This turns on “See your screen”. If your Mac offers “Quit & Reopen”, choose it.":
    "这会打开“查看屏幕”。如果 Mac 显示“退出并重新打开”，请选择它。",
  "Not now": "暂时不要",
  "Add Opensky to the list": "将 Opensky 添加到列表",
  "A key is still held down. Press Ctrl, Shift and Alt once, then choose Carry on.":
    "有按键仍处于按下状态。请依次按一下 Ctrl、Shift 和 Alt，然后选择“继续”。",
  "Paused. You took over.": "已暂停。你接管了操作。",
  Paused: "已暂停",
  "Carry on": "继续",
  "You can keep working.": "你可以继续工作。",
  "Opensky asks again": "Opensky 会重新询问",
  "Opensky asks less now": "Opensky 现在会少问一些",
  "It checks with you only when it matters, like before paying or deleting. You can go back to approving every step.":
    "只在重要操作前询问你，例如付款或删除。你可以改回逐步批准。",
  "You switched AI, so it checks with you before anything that matters.":
    "你更换了 AI，因此在执行重要操作前会先询问你。",
  Change: "更改",
  Ready: "就绪",
  "Finish setup": "完成设置",
  "Turn on microphone": "打开麦克风",
  "Turn on access": "打开权限",
  "Stopped. Press Esc again to hide.": "已停止。再按一次 Esc 可隐藏。",
  "Opening {name}": "正在打开 {name}",
  "Saved to Movies": "已存储到“影片”文件夹",
  "Saved to Videos": "已保存到“视频”文件夹",
  "Didn’t catch that. Try again?": "没有听清。再说一次？",
  "Connecting to {service}": "正在连接 {service}",
  "Voice couldn’t start": "无法启动语音",
  "Type instead": "改用键盘输入",
  "Try again": "重试",
  "Looking at your screen": "正在查看你的屏幕",
  "Couldn’t find that on your screen.": "在屏幕上找不到它。",
  "Ask Opensky": "询问 Opensky",
  "Stop listening": "停止聆听",
  "Settings…": "设置…",
  "Check for updates": "检查更新",
  "this Mac": "这台 Mac",
  "this PC": "这台电脑",
  "this computer": "这台电脑",
  Automatic: "自动",
  "Turned off by whoever manages this computer": "已被这台电脑的管理员关闭",
  Help: "帮助",
  "Turn on": "打开",
  On: "已打开",
  Off: "已关闭",
  "To hear you": "用于听你说话",
  "Click and type": "点按和输入",
  "Only when you ask for something": "仅在你提出请求时",
  "See your screen": "查看屏幕",
  "To find the right button": "用于找到正确的按钮",
  "To find the right button, and to check its work":
    "用于找到正确的按钮并检查结果",
  "Not set up yet": "尚未设置",
  "Signed in": "已登录",
  "On {computer}": "在{computer}上运行",
  "Key from {variable}": "使用 {variable} 中的密钥",
  "Key saved on {computer}": "密钥已保存在{computer}上",
  "Your AI": "你的 AI",
  Voice: "语音",
  "Heard by {service}": "由 {service} 聆听",
  "Turned into text on {computer}": "在{computer}上转成文字",
  "Ask before": "操作前询问",
  Access: "权限",
  "Something is off": "有项目未打开",
  "Everything is on": "全部已打开",
  Shortcut: "快捷键",
  "Not set": "未设置",
  "Show Opensky in": "Opensky 显示在",
  Both: "两者",
  "Open at login": "登录时打开",
  More: "更多",
  "Version {version}": "版本 {version}",
  "The one you chose": "你选择的模型",
  Switch: "切换",
  "Switch AI": "切换 AI",
  Suggested: "推荐",
  "More models": "更多模型",
  Speed: "速度",
  "Fast uses more of your plan": "“快速”会消耗更多套餐用量",
  Normal: "标准",
  Fast: "快速",
  "Live conversation": "实时对话",
  "Your voice and screen go to {service} while you talk":
    "说话时，你的声音和屏幕会发送给 {service}",
  "Follows along as you talk. Costs more.": "在你说话时实时跟进。费用更高。",
  "Search models": "搜索模型",
  "Nothing found. Try another name.": "未找到。请尝试其他名称。",
  "Nothing found. Only models that can see are listed.":
    "未找到。仅列出能看图的模型。",
  "Uses the plan you already have": "使用你已有的套餐",
  "Private and free. One 1.9 GB download.": "私密且免费。只需下载一次 1.9 GB。",
  "API key": "API 密钥",
  "OpenAI, Google, OpenRouter, Vercel and more":
    "OpenAI、Google、OpenRouter、Vercel 等",
  "OpenAI, Google, OpenRouter, Vercel and more.":
    "支持 OpenAI、Google、OpenRouter、Vercel 等。",
  "Your own server": "你自己的服务器",
  "On your network or online": "在你的网络中或在线",
  "Your current AI stays connected until the new one works.":
    "新 AI 可用之前，当前的 AI 会保持连接。",
  "Say it instead of typing": "用说话代替打字",
  "You can still type": "你仍可以打字",
  "Start listening when Opensky opens": "打开 Opensky 时开始聆听",
  "{service} hears you directly while you talk.":
    "说话时，{service} 会直接听到你的声音。",
  "Turn speech into text on {computer}": "在{computer}上把语音转成文字",
  "The sound is never saved or sent": "声音绝不会被保存或发送",
  "Off. ChatGPT hears you directly.": "已关闭。ChatGPT 会直接听到你的声音。",
  "This ChatGPT model can’t hear you. Open Settings → Voice and turn speech into text on this computer.":
    "这个 ChatGPT 模型听不到声音。请打开“设置 → 语音”，选择在这台电脑上把语音转成文字。",
  "Speech is turned into text on {computer}. The sound is never saved or sent.":
    "语音在{computer}上转成文字。声音绝不会被保存或发送。",
  "Search {count} languages": "搜索 {count} 种语言",
  "Search languages": "搜索语言",
  "Switches as you do": "随你使用的语言切换",
  "Typing only": "仅支持打字",
  "No language with that name.": "没有这个名称的语言。",
  "Moving, sending, buying, deleting or recording.":
    "移动、发送、购买、删除或录制时。",
  "Moving, sending, buying, deleting": "移动、发送、购买、删除",
  "Every click and keystroke": "每次点按和按键",
  "Slower. You approve each step.": "较慢。每一步都由你批准。",
  Never: "从不",
  "Never asks": "从不询问",
  "Opensky acts without checking with you.": "Opensky 会直接操作，不再询问。",
  "A wrong click could send, buy or delete something. Stop still works at any time.":
    "误点可能会发送、购买或删除内容。你仍可随时停止。",
  "You can always say or press Stop.": "你随时可以说“停止”或按停止。",
  "The test stays on {computer}.": "测试只在{computer}上进行。",
  "Check my computer": "检查我的电脑",
  "Computer check": "电脑检查",
  Check: "请检查",
  Skipped: "已跳过",
  "Screen capture": "屏幕截图",
  "The test picture was discarded.": "测试图片已丢弃。",
  "One window only is on. Screen test skipped.":
    "已启用“仅限一个窗口”。已跳过屏幕测试。",
  "Turn on screen access and reopen Opensky.":
    "请允许访问屏幕并重新打开 Opensky。",
  Display: "显示器",
  "Check your display selection in More.": "请在“更多”中检查选择的显示器。",
  "This desktop can’t report keyboard focus.": "此桌面无法报告键盘焦点。",
  "Keyboard focus": "键盘焦点",
  "The active window was identified.": "已识别当前窗口。",
  "Check input access and focus a window.": "请检查输入权限并选中一个窗口。",
  Pointer: "指针",
  "Position checked without clicking.": "已检查位置，没有点击。",
  "Move the pointer onto the selected display.": "请将指针移到所选显示器上。",
  "Check microphone access.": "请检查麦克风权限。",
  "Online voice was not tested.": "未测试在线语音。",
  "Local speech is ready.": "本地语音已就绪。",
  "Check local speech setup.": "请检查本地语音设置。",
  "No typing, clicks or recording. Results stay on {computer}.":
    "不会输入、点击或录音。结果只留在{computer}上。",
  "Stop the current task and check again.": "请停止当前任务后重新检查。",
  "One window only": "仅限一个窗口",
  "Focus the window, open the bar with your shortcut and type “use this window”.":
    "选中窗口，用快捷键打开操作栏并输入“use this window”。",
  "Keep other windows out of view.": "不共享其他窗口。",
  "Using this window only.": "仅使用此窗口。",
  "Type your request while One window only is on.":
    "“仅限一个窗口”开启时，请输入请求。",
  "Turn on One window only in Settings → More.":
    "请在“设置 → 更多”中打开“仅限一个窗口”。",
  "One window only allows typing, navigation keys and verified buttons.":
    "仅限一个窗口时，只能输入文字、使用导航键和经过验证的按钮。",
  "Type “use this window” or “check my computer”.":
    "请输入“use this window”或“check my computer”。",
  "Type computer commands in the bar.": "请在操作栏中输入电脑命令。",
  "Workflow learning is unavailable in One window only.":
    "仅限一个窗口时无法学习工作流。",
  "I couldn’t confirm the scroll. Check whether you reached the edge or move the pointer over the list.":
    "无法确认滚动。请检查是否已到边缘，或将指针移到列表上。",
  "Check the text in the field before typing again. I couldn’t confirm it appeared.":
    "无法确认文字是否已显示。再次输入前请先检查输入框。",
  "Check which field has the keyboard before pressing the key again.":
    "再次按键前，请检查当前选中的输入框。",
  "The control didn’t confirm its new state. Check it before clicking again.":
    "控件未确认新状态。请检查后再点击。",
  "Check whether the app opened behind another window.":
    "请检查应用是否在其他窗口后面打开。",
  "Look again only checks the result.": "“再看一次”只会检查结果。",
  "Scroll sent": "已发送滚动命令",
  "Testing…": "正在测试…",
  "Your desktop doesn’t let apps set this. Add a shortcut in its keyboard settings that opens Opensky.":
    "你的桌面不允许应用设置快捷键。请在键盘设置中添加打开 Opensky 的快捷键。",
  "Opens and hides Opensky from any app.": "在任何应用中打开或隐藏 Opensky。",
  "What you can say": "你可以说什么",
  "Quick commands that skip your AI": "无需 AI 的快捷指令",
  Instructions: "指令",
  "How Opensky should work with you": "Opensky 应如何配合你",
  "Pause when I move the mouse": "移动鼠标时暂停",
  Easily: "灵敏",
  Less: "迟缓",
  "Slower mouse": "放慢鼠标",
  "So you can follow along": "方便你看清操作",
  "Share button names": "共享按钮名称",
  "Helps your AI find things. Names can include private text.":
    "帮助 AI 找到内容。名称可能包含私人文字。",
  Updates: "更新",
  "Set up again": "重新设置",
  "These happen right away, without your AI.": "这些会立即执行，无需 AI。",
  "For example: use metric units, and keep emails short.":
    "例如：使用公制单位，邮件尽量简短。",
  "Sent to {service} with your requests. Don’t put passwords here.":
    "会随你的请求发送给 {service}。请勿填写密码。",
  Save: "保存",
  "Check every day": "每天检查",
  "Opensky keeps itself up to date": "Opensky 会自动保持最新",
  "Once a day, it gets new versions from GitHub and installs them when you quit. GitHub sees your internet address, but nothing you say or do.":
    "每天从 GitHub 获取一次新版本，并在你退出时安装。GitHub 能看到你的网络地址，但看不到你说了什么或做了什么。",
  "This copy can’t update itself. Download the new one.":
    "这个副本无法自行更新。请下载新版本。",
  "Update automatically": "自动更新",
  "Restart to update": "重新启动以更新",
  "Opensky checks for updates": "Opensky 会检查更新",
  "Once a day, it asks GitHub if there’s a new version. GitHub sees your internet address, but nothing you say or do.":
    "每天向 GitHub 询问一次是否有新版本。GitHub 能看到你的网络地址，但看不到你说了什么或做了什么。",
  "Keep on": "保持开启",
  "Turn off": "关闭",
  "Check now": "立即检查",
  "switching keyboards": "切换输入法",
  "Hold Control, Option or Command and press another key with it.":
    "按住 Control、Option 或 Command，再按另一个键。",
  "{app} already uses this one. Pick another.":
    "{app}已在使用这个快捷键。请换一个。",
  "Another app already uses this one. Pick another.":
    "其他应用已在使用这个快捷键。请换一个。",
  "Keep {keys}": "保留 {keys}",
  "Press the keys you want": "按下你想用的按键",
  "Use Control, Option or Command with another key.":
    "将 Control、Option 或 Command 与另一个键组合使用。",
  "Use Ctrl or Alt with another key.": "将 Ctrl 或 Alt 与另一个键组合使用。",
  Back: "返回",
  "Step {now} of {total}": "第 {now} 步，共 {total} 步",
  "Your computer, by voice": "用声音操作电脑",
  "Say what you want, or type it. Opensky sees your screen and does the clicking.":
    "说出或输入你的需求。Opensky 会查看屏幕并替你点按。",
  "Set up Opensky": "设置 Opensky",
  "Voice needs one more step": "语音还需要一步",
  "The built-in voice isn’t in the Linux app yet. You can add it with a short guide, or type for now.":
    "Linux 应用尚未内置语音。你可以按简短指南添加，或者先用打字。",
  "Open the guide": "打开指南",
  "Type for now": "先用打字",
  "The microphone is off": "麦克风已关闭",
  "Microphone is off": "麦克风已关闭",
  "Wrong button? Easy to fix. macOS only asks once, so the switch is now in System Settings. Opensky takes you straight to it.":
    "按错了？很容易解决。macOS 只询问一次，开关现在在“系统设置”中。Opensky 会直接带你过去。",
  "Windows keeps the switch in Settings. Opensky takes you straight to it.":
    "Windows 的开关在“设置”中。Opensky 会直接带你过去。",
  "Let Opensky hear you": "让 Opensky 听到你",
  "Press the button, then choose Allow when your Mac asks. Your speech turns into text right on this Mac.":
    "按下按钮，当 Mac 询问时选择“允许”。你的语音会直接在这台 Mac 上转成文字。",
  "Press the button and start talking. Your speech turns into text right on this computer.":
    "按下按钮并开始说话。你的语音会直接在这台电脑上转成文字。",
  "Continue without voice": "不使用语音继续",
  "Open Microphone Settings": "打开麦克风设置",
  "Things you can say": "你可以这样说",
  "Say {phrase}": "说{phrase}",
  "Type {phrase}": "输入{phrase}",
  "Go ahead. It’s listening.": "请说吧，它正在听。",
  Skip: "跳过",
  "Nothing yet. Check that the right microphone is selected, or skip this.":
    "还没有听到声音。请检查是否选择了正确的麦克风，或跳过此步。",
  "Choose your AI": "选择你的 AI",
  "It reads your screen and works out the steps. You can switch any time.":
    "它会读取屏幕并规划步骤。你可以随时更换。",
  "Use ChatGPT": "使用 ChatGPT",
  "Sign in with the account you have. Requests count toward your plan.":
    "使用你现有的账户登录。请求会计入你的套餐。",
  "Best for most people": "适合大多数人",
  "Keep it on {computer}": "保留在{computer}上",
  "Use an API key": "使用 API 密钥",
  "Connect your own server": "连接你自己的服务器",
  "On your network or online, if it’s OpenAI compatible.":
    "只要兼容 OpenAI，本地网络或在线均可。",
  "Keep {service}": "继续使用 {service}",
  "Decide later": "稍后决定",
  "Only when it matters": "仅在重要时",
  "Click “{name}”?": "点按“{name}”？",
  "Double-click “{name}”?": "双击“{name}”？",
  "Right-click “{name}”?": "右键点按“{name}”？",
  "Opensky will press {keys} in {app}.": "Opensky 将在 {app} 中按下 {keys}。",
  "Opensky will press {keys}.": "Opensky 将按下 {keys}。",
  "Opensky will click “{name}” in {app}.":
    "Opensky 将在 {app} 中点按“{name}”。",
  "Opensky will click “{name}”.": "Opensky 将点按“{name}”。",
  "Opensky can’t read what this button does. Check the picture first.":
    "Opensky 无法识别这个按钮的作用。请先查看图片。",
  "Pay for this?": "要付款吗？",
  "Don’t pay": "不付款",
  "Delete this?": "要删除吗？",
  "Keep it": "保留",
  "Send this?": "要发送吗？",
  "Don’t send": "不发送",
  "Run this command?": "要运行此指令吗？",
  "Don’t run": "不运行",
  "Move or rename this?": "要移动或重命名吗？",
  "Record your screen for {seconds} seconds?": "要录制屏幕 {seconds} 秒吗？",
  "Video only, no sound. It saves to your Movies folder.":
    "仅录制画面，没有声音。视频会保存到“影片”文件夹。",
  "Video only, no sound. It saves to your Videos folder.":
    "仅录制画面，没有声音。视频会保存到“视频”文件夹。",
  "Copy a picture of your screen?": "要复制屏幕截图吗？",
  "It replaces what’s on your clipboard.": "它会替换剪贴板中的内容。",
  "Type this?": "要输入吗？",
  "Press {keys}?": "按下 {keys}？",
  "In {app}.": "在 {app} 中。",
  "This can give access or accept terms.": "这可能会授予权限或接受条款。",
  "Click here?": "点按这里？",
  Allow: "允许",
  "Click Allow or press {keys}. Voice can’t approve this.":
    "点按“允许”或按下 {keys}。此操作无法用语音批准。",
  "Click Allow to continue. Voice can’t approve this.":
    "点按“允许”以继续。此操作无法用语音批准。",
  "Say “Allow” or “{no}”": "说“允许”或“{no}”",
  "{keys} allows. Esc cancels.": "按 {keys} 允许，按 Esc 取消。",
  "Waiting for you": "等待你的回应",
  "Scroll to the end first": "请先滚动到末尾",
  "Scroll to the end first, or press {keys}": "请先滚动到末尾，或按 {keys}",
  "Starting voice…": "正在启动语音识别…",

  "Part of Opensky’s voice is missing. Install Opensky again to use it. You can still type.":
    "Opensky 的语音识别组件不完整。要使用语音，请重新安装 Opensky。仍可输入文字。",
  "Voice couldn’t start. Try again, or reopen Opensky. You can still type.":
    "无法启动语音识别。请重试或重新打开 Opensky。仍可输入文字。",
  "Voice stopped unexpectedly. Try again.": "语音识别意外停止。请重试。",
  "Choose TrustedRouter for this key.": "要使用此密钥，请选择 TrustedRouter。",

  "Try scroll, screenshot, open or label.":
    "请使用 scroll、screenshot、open 或 label。",
  "Paused · The target changed. Ask again.":
    "已暂停 · 目标已改变，请重新发出指令。",
  "Paused. Ask to continue.": "已暂停。如需继续，请告诉我。",
  "Paused a repeated action. Ask to continue.":
    "已暂停重复的操作。如需继续，请告诉我。",
  "Paused · This is taking a while. Check the screen, then carry on if it’s going well.":
    "已暂停 · 这个任务用时较长。请查看屏幕，如果进展顺利，请选择“继续”。",
  "Paused · GNOME couldn’t confirm your keyboard layout.":
    "已暂停 · GNOME 无法确认当前的键盘布局。",

  "Focus a window before opening Opensky.":
    "打开 Opensky 前，请先选中目标窗口。",

  "Use one active display on niri or Sway.":
    "在 niri 或 Sway 中，请只启用一台显示器。",
  "Check your niri or Sway session.": "请检查 niri 或 Sway 会话。",
  "Cannot read the Wayland session.": "无法读取 Wayland 会话。",

  "Display changed. Ask again.": "显示设置已更改。请重新发出指令。",
  Marked: "已标记",
  "Say or type “click 1” or “hide numbers”.":
    "请说出或输入“click 1”或“hide numbers”。",
  "Numbers hidden.": "已隐藏编号。",
  "No matching number. Try “show numbers”.":
    "找不到匹配的编号。请尝试“show numbers”。",
  "No supported controls found in the active window.":
    "当前窗口中没有找到支持的控件。",
  "Stop live sharing before showing numbers.": "请先停止实时共享，再显示编号。",

  Language: "语言",

  "OpenAI-compatible API": "兼容 OpenAI 的 API",

  "These steps came back as text and didn’t run. Choose a model that supports native tool calls.":
    "模型以文本形式返回了这些步骤，因此未执行。请选择原生支持工具调用的模型。",

  "Allow Accessibility to click and type.":
    "请授予“辅助功能”权限，以便点击和输入。",
  "Standard apps only. Windows protects elevated windows.":
    "Windows 会保护管理员窗口，仅可控制普通应用。",
  "Use GNOME, Hyprland or an X11 session.":
    "请使用 GNOME、Hyprland 或 X11 会话。",
  "Choose a display and turn on “Allow Remote Interaction”.":
    "选择一台显示器，并开启“允许远程交互”。",
  "Uses the same GNOME permission as desktop control.":
    "与桌面控制使用相同的 GNOME 权限。",
  "Hyprland tools found. Use one display.":
    "已找到 Hyprland 工具。请仅使用一台显示器。",
  "X11 input via xdotool.": "通过 xdotool 在 X11 中输入。",
  "Install grim to capture your display.": "请安装 grim 以截取屏幕画面。",
  "Drag to move Opensky": "拖动以移动 Opensky",
  "Ask Opensky…": "问问 Opensky…",
  Command: "指令",
  Settings: "设置",
  Close: "关闭",
  "Close setup": "关闭设置",
  Stop: "停止",

  Model: "模型",

  Microphone: "麦克风",

  Continue: "继续",

  "Start listening": "开始聆听",

  Cancel: "取消",

  "whisper-server at {url} timed out. Wait for the model to load, then refresh.":
    "本机 whisper-server（{url}）响应超时。请等待模型加载完成后再刷新。",
  "Cannot reach whisper-server at {url}. Start it on this computer. You can still type.":
    "无法连接本机的 whisper-server（{url}）。请先在这台电脑上启动服务。仍可输入文字。",
  "The service at {url} did not report ready. Check the whisper-server port and model.":
    "本机服务（{url}）未报告就绪状态。请检查 whisper-server 的端口和模型。",

  "Choose a model first.": "请先选择模型。",

  Listening: "正在聆听",
  Working: "正在处理",

  "Quit Opensky": "退出 Opensky",
  "Opensky · Sharing screen and microphone": "Opensky · 正在共享屏幕和麦克风",
  "Opensky · Listening": "Opensky · 正在聆听",
  "Opensky · Working": "Opensky · 正在处理",
  "Listening…": "正在聆听…",

  "Whisper didn’t recognize a command. Try again or type it.":
    "Whisper 未能识别指令。请再说一次或输入指令。",
  Done: "已完成",
  "Screenshot copied": "已复制截图",
  "Connecting to ChatGPT…": "正在连接 ChatGPT…",

  "Gemini isn’t available in your location. Choose another AI.":
    "你所在的地区无法使用 Gemini。请选择其他 AI。",
  "The Gemini Live connection was refused. Check your network or proxy settings.":
    "连接 Gemini Live 的请求被拒绝。请检查网络或代理设置。",
  "Could not reach Gemini Live. Check your network or proxy settings.":
    "无法连接到 Gemini Live。请检查网络或代理设置。",
  "Could not verify the Gemini Live server certificate. Check your device clock or contact your network administrator.":
    "无法验证 Gemini Live 服务器证书。请检查设备的日期和时间，或联系网络管理员。",
  "Gemini Live connection failed. Try again.":
    "连接 Gemini Live 失败。请重试。",
  "{provider} timed out. Try again.": "{provider} 响应超时。请重试。",
  "The response from {provider} ended early. Check your connection.":
    "{provider} 的回复中断了。请检查网络连接。",
  "Could not resolve {provider}. Check your network and DNS.":
    "无法解析 {provider} 的服务器地址。请检查网络和 DNS。",
  "The {provider} connection was refused. Check your network or proxy settings.":
    "连接 {provider} 的请求被拒绝。请检查网络或代理设置。",
  "Could not reach {provider}. Check your network or proxy settings.":
    "无法连接到 {provider}。请检查网络或代理设置。",
  "Could not verify the {provider} server certificate. Check your device clock or contact your network administrator.":
    "无法验证 {provider} 服务器证书。请检查设备的日期和时间，或联系网络管理员。",
  "{provider} request failed. Check your network and API key.":
    "{provider} 请求失败。请检查网络和 API 密钥。",
  "OpenAI Realtime connection timed out. Try again.":
    "连接 OpenAI Realtime 超时。请重试。",
  "Could not resolve OpenAI Realtime. Check your network and DNS.":
    "无法解析 OpenAI Realtime 的服务器地址。请检查网络和 DNS。",
  "Could not reach OpenAI Realtime. Check your network or proxy settings.":
    "无法连接到 OpenAI Realtime。请检查网络或代理设置。",
  "Could not verify the OpenAI Realtime server certificate. Check your device clock or contact your network administrator.":
    "无法验证 OpenAI Realtime 服务器证书。请检查设备的日期和时间，或联系网络管理员。",
  "OpenAI Realtime connection failed. Try again.":
    "连接 OpenAI Realtime 失败。请重试。",
  "OpenAI Realtime is temporarily unavailable. Try again shortly.":
    "OpenAI Realtime 暂时不可用。请稍后重试。",
  "Check your OpenAI API key.": "请检查你的 OpenAI API 密钥。",
  "Check your OpenAI API key and access to this Realtime model.":
    "请检查你的 OpenAI API 密钥以及对此 Realtime 模型的访问权限。",
  "OpenAI rate limit or quota reached. Check your usage and try again.":
    "已达到 OpenAI 的速率限制或额度上限。请检查用量后重试。",
  "OpenAI Realtime refused the connection.": "OpenAI Realtime 拒绝了连接。",

  "Enter a base URL like https://gateway.example.com/v1 without credentials, a query or a fragment.":
    "请输入类似 https://gateway.example.com/v1 的基础 URL，不要包含凭据、查询参数或片段。",

  "Enter the base URL without repeated /chat/completions paths.":
    "请输入基础 URL，避免重复添加 /chat/completions 路径。",
  "Install a local vision model in Ollama.": "请在 Ollama 中安装本地视觉模型。",
  "Start Ollama to list installed models.":
    "请启动 Ollama 以查看已安装的模型。",
  "This Studio model can’t see the screen. For Qwen4, choose 10 GB Memory Saver or turn it off.":
    "此 Studio 模型无法查看屏幕。使用 Qwen4 时，请将 Memory Saver 设为 10 GB 或将其关闭。",
  "Looking…": "正在查找…",

  "Paused · You took control": "已暂停 · 你已接管操作",

  Later: "稍后",
  OK: "确定",
  "Checking for updates…": "正在检查更新…",
  "Opensky is up to date": "Opensky 已是最新版本",
  "You’re running {version}. No newer compatible download is available.":
    "当前版本为 {version}，没有可用的兼容更新。",
  "Opensky {version} is available": "Opensky {version} 已发布",
  "Current version {version}. Download the update now? You’ll choose when to restart.":
    "当前版本为 {version}。现在下载更新吗？你可以自行选择重启时间。",
  "Current version {version}. Open the release page to update this installation manually.":
    "当前版本为 {version}。请打开发行页面手动更新。",
  "Download update": "下载更新",
  "View release": "查看版本",
  "Update downloaded": "更新已下载",

  "Opensky {version} is ready": "Opensky {version} 已准备就绪",

  "A session is active": "会话正在进行中",
  "Stop the session before restarting.": "请先停止会话，再重启。",
  "Couldn’t complete the update": "无法完成更新",
  "Check your connection or download a release from GitHub.":
    "请检查网络连接，或从 GitHub 下载发布版本。",
  "View releases": "查看所有版本",

  "Unknown connection.": "未知的连接方式。",
  "Use a locally installed model.": "请使用本机已安装的模型。",
  "Select a supported Gemini Live model.": "请选择受支持的 Gemini Live 模型。",
  "Choose Vercel AI Gateway for this key.":
    "要使用此密钥，请选择 Vercel AI Gateway。",

  "Use a Vercel AI Gateway API key.": "请使用 Vercel AI Gateway 的 API 密钥。",
  "Choose OpenRouter for this key.": "要使用此密钥，请选择 OpenRouter。",
  "Use an OpenRouter key beginning with sk-or-.":
    "请使用以 sk-or- 开头的 OpenRouter 密钥。",
  "Use a Gemini API key from Google AI Studio.":
    "请使用在 Google AI Studio 获取的 Gemini API 密钥。",

  "Unlock the system key store or set both OPENSKY_CUSTOM_BASE_URL and OPENSKY_CUSTOM_API_KEY.":
    "请解锁系统密钥库，或同时设置 OPENSKY_CUSTOM_BASE_URL 和 OPENSKY_CUSTOM_API_KEY。",
  "Unexpected sign-in location.": "登录地址异常。",
  "Sign-in timed out. Try again.": "登录超时，请重试。",
  "Sign-in was cancelled.": "登录已取消。",
  "Sign-in cancelled.": "登录已取消。",
  "Microphone access is restricted by this Mac’s policy.":
    "这台 Mac 的策略限制了麦克风访问。",
  "Turn on Opensky in System Settings → Privacy & Security → Microphone. Then quit and reopen Opensky.":
    "请在“系统设置 → 隐私与安全性 → 麦克风”中启用 Opensky，然后退出并重新打开 Opensky。",

  "Choose a connection in Settings and save before sharing your screen.":
    "请先在设置中选择连接方式并保存，再共享屏幕。",

  "Local Whisper disconnected. Restart whisper-server and try again.":
    "与本地 Whisper 的连接已断开。请重新启动 whisper-server，然后重试。",
  "Local speech recognition failed. Check whisper-server.":
    "本地语音识别失败。请检查 whisper-server。",
  "Local Whisper took more than {seconds} seconds. Try a shorter command or a smaller Whisper model.":
    "本地 Whisper 超过 {seconds} 秒未完成识别。请缩短指令或换用更小的 Whisper 模型。",
  "The local model took more than {seconds} seconds to reply. Try a smaller model or a shorter request.":
    "本地模型超过 {seconds} 秒未回复。请换用更小的模型或缩短请求。",
  "Ollama cloud models are disabled in local mode.":
    "本地模式下不能使用 Ollama 云端模型。",
  "Choose an installed Ollama model with vision support.":
    "请从已安装的 Ollama 模型中选择能看懂屏幕内容的模型。",
};

const traditionalChinese = {
  "Paused · Open the app in Wayland mode to type.":
    "已暫停 · 請以 Wayland 模式開啟應用程式以便輸入。",
  "Opensky checks one picture of your screen on this computer, then discards it.":
    "Opensky 會在這部電腦上檢查一張螢幕截圖，然後將其刪除。",
  "Check screen": "檢查螢幕",
  "Replace text in “{name}”?": "取代「{name}」中的文字？",
  "Choose an option for “{name}”?": "為「{name}」選擇選項？",
  "Inside “{scope}”.": "位於「{scope}」內。",
  "Opensky couldn’t confirm the change. Check the page before continuing.":
    "Opensky 無法確認變更。請先檢查頁面再繼續。",
  "Open a site first. Type “open browser” followed by its https:// address.":
    "請先開啟網站。在「open browser」後輸入 https:// 網址。",
  "Keep one matching control in view and check its name.":
    "請檢查名稱，並確保畫面中只有一個符合的控制項。",
  "The page changed. Check the control and try again.":
    "頁面已變更。請檢查控制項後再試一次。",
  "Check the browser command. Use one site and one visible control.":
    "請檢查瀏覽器指令。每次只指定一個網站和一個可見的控制項。",
  "Couldn’t open this page. Check the site’s final https:// address.":
    "無法開啟此頁面。請檢查網站的最終 https:// 網址。",
  "Learning · {count}/8": "學習中 · {count}/8",
  "Saved {workflow}": "已儲存 {workflow}",
  "Edit workflow…": "編輯工作流程…",
  "Draft discarded. Use up to eight supported steps.":
    "已捨棄草稿。請使用最多八個支援的步驟。",
  "Type workflow learning commands in the bar.":
    "請在輸入列中鍵入工作流程學習指令。",
  "Workflow draft discarded.": "已捨棄工作流程草稿。",
  "That name is taken. Change it or press Escape to discard the draft.":
    "名稱已有人使用。請變更名稱，或按 Esc 捨棄草稿。",
  "Couldn’t save the workflow. Check that Opensky can write to its data folder.":
    "無法儲存工作流程。請確認 Opensky 可以寫入其資料夾。",
  "Check the name and steps. Use {{text}} for typing. Escape discards the draft.":
    "請檢查名稱和步驟。用 {{text}} 表示要輸入的文字。按 Esc 捨棄草稿。",
  "Type commands, then “review workflow”. Text and clicks become placeholders. Escape discards the draft.":
    "鍵入指令，再鍵入「review workflow」。文字和點按目標會替換成預留位置。按 Esc 捨棄草稿。",
  "Other requests can share your screen with {service}.":
    "其他要求可能會將螢幕內容分享給 {service}。",
  "Try a command like “scroll down” first.": "請先試試「scroll down」等指令。",
  "Edit the command above. Enter saves it. Escape discards it.":
    "編輯上方的指令。按 Enter 儲存，按 Esc 捨棄。",
  "Type “review workflow” or “cancel workflow” first.":
    "請先鍵入「review workflow」或「cancel workflow」。",
  "Type “learn workflow” followed by a short name.":
    "請鍵入「learn workflow」，後面加上簡短名稱。",
  "Type browser commands in the bar.": "請在輸入列中鍵入瀏覽器指令。",
  Cancelled: "已取消",
  "Paused · Waiting for a new screen.": "已暫停 · 正在等候新畫面。",
  "Opensky did the first part, but can’t tell if it’s finished. Check the screen, then ask for the next step.":
    "Opensky 已完成第一部分，但無法確定是否已全部完成。請查看螢幕，然後提出下一步。",
  "Your voice and the screen with the active window go to {service} until you stop.":
    "在你停止前，語音和使用中視窗所在的螢幕會傳送給 {service}。",
  "Your voice and the screen with the active window go to {service} until you stop. This can cost money.":
    "在你停止前，語音和使用中視窗所在的螢幕會傳送給 {service}。這可能會產生費用。",
  "Your voice and screen go to {service} until you stop. This can cost money.":
    "在你停止之前，聲音和螢幕會持續傳送給 {service}。可能會產生費用。",
  "Encrypted on {computer}. Only ever sent to Google. On its free plan, Google may use what you send to improve its products.":
    "在{computer}上加密儲存。只會傳送給 Google。使用免費版時，Google 可能會用你傳送的內容改進其產品。",
  "Stop what Opensky is doing, then check for updates again to restart.":
    "請先停止 Opensky 的操作，然後再次檢查更新以重新啟動。",
  "ChatGPT isn’t connected yet": "ChatGPT 尚未連接",
  "Nothing has changed. You can try again or choose another way.":
    "沒有任何變更。你可以重試或選擇其他方式。",
  "Sign in": "登入",
  "Choose another way": "選擇其他方式",
  "Add the ChatGPT connector": "加入 ChatGPT 連接器",
  "A small helper from OpenAI": "OpenAI 提供的小型輔助程式",
  "Opens in your browser": "在瀏覽器中開啟",
  "Pick the best model on your plan": "選擇你方案中最合適的模型",
  "Needs to see the screen and answer quickly": "需要能看螢幕並快速回答",
  "Connecting ChatGPT": "正在連接 ChatGPT",
  "Opensky handles each of these for you.": "Opensky 會替你完成每一步。",
  "{done} of {total} MB": "{done} / {total} MB",
  "{done} of {total} GB": "{done} / {total} GB",
  Added: "已加入",
  "ChatGPT is ready": "ChatGPT 已就緒",
  "Opensky picked {model}. You can change it in Settings.":
    "Opensky 選擇了 {model}。你可以在設定中更改。",
  "Enough memory": "記憶體充足",
  "Enough storage": "儲存空間充足",
  "Good at questions and simple steps. ChatGPT does better at longer tasks.":
    "擅長回答問題和簡單操作。較長的任務更適合 ChatGPT。",
  Download: "下載",
  "Private on {computer}": "在{computer}上執行，保有隱私",
  "Your screen and voice stay here. Works offline once downloaded.":
    "你的螢幕和聲音不會離開這裡。下載後可離線使用。",
  "Needs {size} GB": "需要 {size} GB",
  "Needs {size} GB free": "需要 {size} GB 可用空間",
  "Free {size} GB, then check again": "請騰出 {size} GB，然後重新檢查",
  "{size} GB free": "可用 {size} GB",
  "Continue while it downloads": "下載時繼續",
  Checking: "正在檢查",
  "The download stopped. What’s here is kept. Check your internet connection, then carry on.":
    "下載已停止。已下載的部分會保留。請檢查網路連線，然後繼續。",
  "Opensky couldn’t verify the server’s certificate. Check this computer’s clock, or ask whoever runs your network.":
    "無法驗證下載伺服器的憑證。請檢查這台電腦的日期和時間，或聯絡網路管理員。",
  "Check again": "重新檢查",
  Resume: "繼續下載",
  "This needs the Opensky app for macOS or Windows. Connect Ollama or another server instead.":
    "這需要 macOS 或 Windows 版 Opensky 應用程式。你可以改為連接 Ollama 或其他伺服器。",
  "This model needs more memory than {computer} has. ChatGPT or an API key works well here.":
    "{computer}的記憶體不足以執行這個模型。改用 ChatGPT 或 API 金鑰會更合適。",
  "Paste a key": "貼上金鑰",
  "Checking…": "正在檢查…",
  "Not accepted": "未獲接受",
  "Encrypted on {computer}. Only ever sent to {service}, never to Opensky.":
    "在{computer}上加密儲存。只會傳送給 {service}，絕不會傳送給 Opensky。",
  "Encrypted on {computer}. Only ever sent to the service it belongs to.":
    "在{computer}上加密儲存。只會傳送給它所屬的服務。",
  "A few services use keys like this. Which one is yours from?":
    "有幾個服務使用這種金鑰。你的來自哪一個？",
  "Opensky doesn’t recognize this key. It works with keys from":
    "Opensky 無法辨識這個金鑰。它支援以下服務的金鑰",
  "Works with keys from these. Choose one to get a key.":
    "支援以下服務的金鑰。選擇一個即可取得金鑰。",
  "Paste your API key": "貼上你的 API 金鑰",
  "Opensky works out who it’s from and suggests a model. You’ll find more in Settings.":
    "Opensky 會辨識它的來源並建議模型。設定中還有更多選擇。",
  "Server address": "伺服器位址",
  "Key, only if your server needs one": "金鑰（僅當伺服器需要時）",
  Connect: "連接",
  "This address isn’t encrypted. Fine at home, but others on a shared network could see what’s sent.":
    "此位址未加密。在家使用沒有問題，但在共用網路中，他人可能看到傳送的內容。",
  "Your screen and requests go only to this address. Voice stays on {computer}.":
    "你的螢幕和請求只會傳送到此位址。語音保留在{computer}上。",
  Connecting: "正在連線",
  Testing: "正在測試",
  Connected: "已連接",
  "Can see your screen. Passed a quick test.":
    "能看到你的螢幕，已通過快速測試。",
  "Can’t see pictures, so it can’t help on screen.":
    "無法查看圖片，因此不能協助螢幕操作。",
  "Not tested yet.": "尚未測試。",
  "No answer from this address.": "此位址沒有回應。",
  "No answer": "沒有回應",
  "Not connected": "未連接",
  "Nothing answered there. Check that the server is on, allows connections from other computers, and is on the same network.":
    "那裡沒有回應。請檢查伺服器是否已開啟、是否允許其他電腦連線，以及是否在同一網路中。",
  "Anything that speaks the OpenAI API works, like Ollama, LM Studio or vLLM.":
    "任何支援 OpenAI API 的伺服器都可以，例如 Ollama、LM Studio 或 vLLM。",
  "Off. Opensky can explain and point, but can’t click.":
    "已關閉。Opensky 可以說明並指出位置，但無法點按。",
  "Off. Opensky can’t find things on your screen.":
    "已關閉。Opensky 無法在螢幕上尋找內容。",
  "Continue for now": "暫時繼續",
  "Open System Settings": "開啟系統設定",
  "Choose a screen": "選擇螢幕",
  "Screen to share until you quit": "結束程式前要分享的螢幕",
  "Main screen": "主螢幕",
  "The screen I’m using": "我正在使用的螢幕",
  "Follows the window you work in": "跟隨你正在使用的視窗",
  "Screen {number}": "螢幕 {number}",
  "Choose a screen in Settings → More.": "在設定 → 更多中選擇螢幕。",
  "Paused · Click the window on the shared screen, then carry on.":
    "已暫停 · 按一下分享螢幕上的視窗，然後繼續。",
  "Click the window you want to use, then choose Carry on.":
    "按一下要操作的視窗，然後選擇「繼續」。",
  "Click the window you want to use on {screen}, then choose Carry on.":
    "按一下{screen}上要操作的視窗，然後選擇「繼續」。",
  "Open it from the tray": "從系統匣開啟",
  "Open it from the menu bar": "從選單列開啟",
  "Other apps already use the usual shortcuts. You can choose your own keys in Settings.":
    "常用的快速鍵已被其他應用程式佔用。你可以在設定中自選按鍵。",
  "Call it from anywhere": "隨時隨地叫出",
  "Press {keys} together.": "同時按下 {keys}。",
  "Try it for real": "實際試一試",
  "Press Shift+Tab for {button}.": "按 Shift+Tab 移到「{button}」按鈕。",
  "Follow the panel on your desktop.": "請依照桌面上的面板操作。",
  "Voice through {service}": "透過 {service} 使用語音",
  "Voice on {computer}": "語音在{computer}上處理",
  "Voice is off.": "語音已關閉。",
  "No AI yet.": "尚未選擇 AI。",
  "Screen access": "螢幕權限",
  "Screen access is off.": "螢幕權限已關閉。",
  "Opensky is ready": "Opensky 已準備就緒",
  "Press {keys} whenever you need it. It’s also in your menu bar and Dock.":
    "需要時按 {keys}。它也在選單列和 Dock 中。",
  "Press {keys} whenever you need it. It’s also in your tray and taskbar.":
    "需要時按 {keys}。它也在系統匣和工作列中。",
  "Open it from the tray whenever you need it.": "需要時從系統匣開啟。",
  "Open it from the menu bar whenever you need it.": "需要時從選單列開啟。",
  "Start using Opensky": "開始使用 Opensky",
  "Voice couldn’t start. You can skip this and type, then try again later.":
    "無法啟動語音。你可以略過並打字，稍後再試。",
  "Heard {words}. Now try {phrase}.": "聽到了{words}。現在試試{phrase}。",
  "It heard you": "它聽到了",
  "That happened on {computer}. The sound was never saved or sent.":
    "這一切都在{computer}上完成。聲音從未被儲存或傳送。",
  "There it is": "就在這裡",
  "Same keys to hide it. You can pick a different shortcut in Settings.":
    "按相同的鍵即可隱藏。你可以在設定中更換快速鍵。",
  "No answer, so Opensky stopped": "沒有回應，Opensky 已停止",
  Stopped: "已停止",
  "Opensky waits 24 seconds, then cancels to be safe.":
    "Opensky 會等待 24 秒，然後基於安全考量取消。",
  "Everything is still as it was, in case you cancelled by accident.":
    "一切保持原樣，以防你是不小心取消的。",
  Discard: "放棄",
  "Ask me again": "再問我一次",
  "Did that work?": "成功了嗎？",
  "Opensky couldn’t confirm the result. It stopped to avoid a second click.":
    "Opensky 無法確認結果。為避免重複點按，它已停止。",
  "Look again": "再看一次",
  "Getting Opensky {version}": "正在下載 Opensky {version}",
  "It restarts in a few seconds and keeps your settings.":
    "幾秒內會重新啟動，並保留你的設定。",
  Restart: "重新啟動",
  "Setup isn’t finished": "設定尚未完成",
  "Some access is off": "部分權限未開啟",
  "Moving the mouse": "正在移動滑鼠",
  Clicking: "正在點按",
  Typing: "正在輸入",
  "Pressing keys": "正在按鍵",
  Scrolling: "正在捲動",
  "Taking a screenshot": "正在截圖",
  Recording: "正在錄製",
  Thinking: "正在思考",
  "Checking the result": "正在檢查結果",
  "Connecting to ChatGPT": "正在連接到 ChatGPT",
  "There isn’t enough free space for the ChatGPT connector.":
    "可用空間不足，無法安裝 ChatGPT 連接器。",
  "The ChatGPT connector didn’t arrive intact, so Opensky threw it away. Try again.":
    "ChatGPT 連接器下載不完整，Opensky 已將其刪除。請重試。",
  "The ChatGPT connector couldn’t be downloaded. Check your internet connection.":
    "無法下載 ChatGPT 連接器。請檢查網路連線。",
  "Turn on Voice first.": "請先開啟語音。",
  "That setting couldn’t be changed.": "無法更改此設定。",
  "Opensky couldn’t see the screen.": "Opensky 無法看到螢幕。",
  "Opensky couldn’t see the screen. Check screen capture in Windows Settings.":
    "Opensky 無法看到螢幕。請在 Windows 設定中檢查螢幕擷取設定。",
  "Opensky can’t turn this language into text on this computer yet. Type instead, or choose another language.":
    "Opensky 目前無法在這台電腦上將此語言轉成文字。請改用打字，或選擇其他語言。",
  "Your plan has no model that can see the screen yet.":
    "你的方案中還沒有能查看螢幕的模型。",
  "None of its models can see pictures. Load one that can, or type its name.":
    "它的模型都看不了圖片。請載入一個能看圖片的，或輸入模型名稱。",
  "Couldn’t reach {service}. Check your internet connection, then try again.":
    "無法連接到 {service}。請檢查網路連線，然後重試。",
  "{service} didn’t accept this key. Copy the whole key and try again.":
    "{service} 未接受此金鑰。請複製完整的金鑰，然後重試。",
  "{service} accepted the key, but the account is out of credit or over its limit.":
    "{service} 已接受金鑰，但帳戶餘額不足或已超出限額。",
  "{service} isn’t answering. Try again soon.":
    "{service} 沒有回應。請稍後重試。",
  "{service} didn’t accept the request. Check your access or try again.":
    "{service} 未接受要求。請檢查存取權限或重試。",
  "This key can’t use that model. Choose another one.":
    "此金鑰無法使用該模型。請選擇其他模型。",
  "This server needs a key, or didn’t accept the one you entered.":
    "此伺服器需要金鑰，或未接受你輸入的金鑰。",
  "This server didn’t list any models. Load one, or type its name.":
    "這台伺服器沒有列出任何模型。請載入一個，或輸入模型名稱。",
  "Model name, if it isn’t listed": "沒有列出時，輸入模型名稱",
  "The server didn’t accept “{name}”. Check the name.":
    "伺服器不接受「{name}」。請檢查名稱。",
  "“{name}” didn’t give a usable answer. Check the name, or try another model.":
    "「{name}」沒有給出可用的回答。請檢查名稱，或換一個模型。",
  "That model name can’t be used.": "這個模型名稱不能使用。",
  "It answers, but may not see pictures.": "它會回應，但可能看不了圖片。",
  "Sees your screen well, and answers quickly.": "能清楚地查看螢幕，回答迅速。",
  "Sees your screen well. Billed separately from ChatGPT.":
    "能清楚地查看螢幕，與 ChatGPT 分開計費。",
  "Better at long tasks. Costs more.": "更擅長長任務，費用較高。",
  "Hears you directly, so your voice goes to OpenAI.":
    "直接聆聽，因此你的聲音會傳送給 OpenAI。",
  "Follows along live. Your voice and screen go to Google.":
    "即時跟上。你的聲音和螢幕會傳送給 Google。",
  "The earlier version. Also hears you directly.":
    "較早的版本，同樣會直接聆聽。",
  "Your voice stays on this computer.": "你的聲音保留在這台電腦上。",
  "Anthropic’s small, quick model.": "Anthropic 的小型快速模型。",
  "Google’s quick model.": "Google 的快速模型。",
  "Your voice and screen go to OpenRouter and Google.":
    "你的聲音和螢幕會傳送給 OpenRouter 和 Google。",
  "Quick, and sees your screen well.": "速度快，能清楚地查看螢幕。",
  "Better at long tasks. Uses more of your plan.":
    "更擅長長任務，會消耗更多方案用量。",
  "The most capable. Uses the most of your plan.":
    "能力最強，消耗的方案用量最多。",
  "Your server": "你的伺服器",
  "On-device AI": "裝置端 AI",
  "Use another AI": "使用其他 AI",
  "Opensky can’t hear you": "Opensky 聽不到你",
  "Check that the microphone is on and that Opensky may use it. You can still type.":
    "請檢查麥克風是否已開啟，以及 Opensky 是否可以使用它。你仍可以打字。",
  "Opensky isn’t allowed to click": "Opensky 沒有點按權限",
  "Turn on “Click and type” and Opensky will finish this for you.":
    "開啟「點按與輸入」，Opensky 就會替你完成。",
  "Windows blocked this step": "Windows 已阻止這一步操作",
  "This can happen in apps running as administrator. Check the result and finish this step before you carry on.":
    "以系統管理員身分執行的應用程式可能會遇到這種情況。請檢查結果，手動完成這一步後再繼續。",
  "ChatGPT needs a newer connector": "ChatGPT 需要較新的連接器",
  "The one on {computer} is too old for this model. Opensky adds its own and leaves yours as it is.":
    "{computer}上的連接器太舊，無法使用此模型。Opensky 會加入自己的連接器，你原有的保持不變。",
  "Add it": "加入",
  "This model needs a newer ChatGPT connector. Press Switch, then ChatGPT, and Opensky adds it.":
    "此模型需要較新的 ChatGPT 連接器。按一下「切換」，再選擇 ChatGPT，Opensky 就會加入。",
  "ChatGPT needs you to sign in": "ChatGPT 需要你登入",
  "Sign in to carry on. Your settings are still here.":
    "登入後即可繼續。你的設定仍在。",
  "You’ve reached your {service} limit": "你已達到 {service} 的使用上限",
  "It comes back when your plan resets. Quick commands still work.":
    "方案用量重置後即可恢復。快速指令仍然可用。",
  "Your server reached its limit": "你的伺服器已達到使用上限",
  "Check your credit there, or try again soon. Quick commands still work.":
    "請檢查你在該伺服器上的餘額，或稍後重試。快速指令仍然可用。",
  "Check your credit with {service}, or try again soon. Quick commands still work.":
    "請檢查你在 {service} 的餘額，或稍後重試。快速指令仍然可用。",
  "{service} didn’t accept your key": "{service} 未接受你的金鑰",
  "It may have been deleted or replaced. Paste a new one to carry on.":
    "它可能已被刪除或更換。請貼上新金鑰以繼續。",
  "Paste a new key": "貼上新金鑰",
  "Can’t reach {service}": "無法連接 {service}",
  "Check your internet connection. Quick commands like “Scroll down” still work.":
    "請檢查網路連線。「向下捲動」等快速指令仍然可用。",
  "The AI sent something Opensky can’t use. Try again, or use another AI.":
    "Opensky 無法使用 AI 傳來的內容。請再試一次，或使用其他 AI。",
  "Opensky can’t do one of these steps. Say it another way, or use another AI.":
    "Opensky 無法完成其中一個步驟。請換個說法，或使用其他 AI。",
  "Your server isn’t answering": "你的伺服器沒有回應",
  "Check that {service} is open on {computer}.":
    "請檢查 {service} 是否已在{computer}上開啟。",
  "Check that it’s on and on the same network as {computer}.":
    "請檢查它是否已開啟，並與{computer}在同一網路中。",
  "The model isn’t here yet": "模型尚未下載完成",
  "The download needs to finish first. Quick commands already work.":
    "需要先完成下載。快速指令已可使用。",
  "Open the download": "查看下載",
  "The model on {computer} stopped": "{computer}上的模型已停止",
  "Closing other large apps can help. Quick commands still work.":
    "關閉其他大型應用程式可能有幫助。快速指令仍然可用。",
  "Not sent": "未傳送",
  "Not paid": "未付款",
  "Nothing deleted": "未刪除任何內容",
  "Nothing moved": "未移動任何內容",
  "Not recorded": "未錄製",
  "Not run": "未執行",
  "“Turn on dark mode”": "「開啟深色模式」",
  "Turn on dark mode": "開啟深色模式",
  "Dark mode is on": "深色模式已開啟",
  "Changes a setting without the hunt.": "不必到處找設定。",
  "“Where do I turn on captions?”": "「在哪裡開啟字幕？」",
  "Points to it on your screen.": "在螢幕上為你指出來。",
  "“Where did I go over budget?”": "「我哪裡超出預算了？」",
  "Where did I go over budget?": "我哪裡超出預算了？",
  "Groceries and eating out": "食品雜貨和外食",
  "Reads the sheet in front of you and explains it.":
    "讀取眼前的試算表並為你說明。",
  "“Put my screenshots in a folder”": "「把我的截圖放進資料夾」",
  "Put my screenshots in a folder": "把我的截圖放進資料夾",
  "Moved 9 screenshots": "已移動 9 張截圖",
  "Tidies up, and checks before it moves anything.":
    "幫你整理，移動前會先確認。",
  "“Fill in this form from the PDF”": "「根據 PDF 填寫這個表單」",
  "Copies details from one window to another.":
    "把資訊從一個視窗複製到另一個。",
  "“What does this error mean?”": "「這個錯誤是什麼意思？」",
  "Tells you in plain words, and what to do next.":
    "用簡單的話解釋，並告訴你下一步。",
  "You’re in control": "一切由你掌控",
  "Say or press Stop at any time to end what Opensky is doing.":
    "隨時說「停止」或按停止，即可結束 Opensky 的操作。",
  "Some access is still off": "部分權限仍未開啟",
  "You can turn it on now, or carry on and do it later.":
    "你可以現在開啟，也可以繼續，稍後再設定。",
  "Let Opensky help on screen": "讓 Opensky 在螢幕上協助你",
  "macOS asks you to allow two things. Drag Opensky into each list and you’re done.":
    "macOS 需要你允許兩項權限。將 Opensky 拖入每個清單即可。",
  "Your desktop asks once. Pick a screen, turn on remote interaction, then press Share.":
    "桌面只會詢問一次。選擇螢幕，開啟遠端互動，然後按「分享」。",
  "This one happens on your real computer, and it’s easy to undo.":
    "這會實際在你的電腦上執行，也很容易復原。",
  "Ask to switch it back whenever you like.": "隨時可以讓它切換回來。",
  "How do I make text bigger?": "怎麼把文字放大？",
  "Ask how, and it shows you where to click.": "問它怎麼做，它會告訴你按哪裡。",
  "Click it yourself, or ask Opensky to do it.":
    "你可以自己點按，或讓 Opensky 來做。",
  "Before it moves, sends or buys anything, it checks with you.":
    "在移動、傳送或購買任何內容之前，它會先詢問你。",
  "That’s all it takes": "就這麼簡單",
  "Opensky always asks before a step like that.":
    "執行這類步驟前，Opensky 總會先詢問。",
  "Menu bar": "選單列",
  Dock: "Dock",
  Tray: "系統匣",
  Taskbar: "工作列",
  "Any page": "任意頁面",
  "Any app": "任意應用程式",
  "Any keys": "任意按鍵",
  "Where you’re typing": "你正在輸入的位置",
  "Then “Click 6”": "然後說「Click 6」",
  "To the clipboard": "複製到剪貼簿",
  "Seconds of video": "錄影秒數",
  "The local model isn’t part of this version of Opensky.":
    "此版本的 Opensky 不包含本機模型。",
  "I couldn’t locate that control.": "找不到該控制項。",
  "Ask a follow-up…": "繼續提問…",
  Send: "傳送",
  "That didn’t work": "沒有成功",
  "Recording, {now} of {total}": "正在錄製，{now} / {total}",
  Answer: "回答",
  Answering: "正在回答",
  "Press + below the list, then choose Opensky. Finder shows where it is.":
    "按一下清單下方的 +，然後選擇 Opensky。Finder 會顯示它的位置。",
  "Drag Opensky into the list": "將 Opensky 拖到清單中",
  "This turns on “Click and type”. Your Mac may ask for Touch ID.":
    "這會開啟「點按與輸入」。Mac 可能會要求使用 Touch ID。",
  "This turns on “See your screen”. If your Mac offers “Quit & Reopen”, choose it.":
    "這會開啟「查看螢幕」。如果 Mac 顯示「結束並重新打開」，請選擇它。",
  "Not now": "暫時不要",
  "Add Opensky to the list": "將 Opensky 加入清單",
  "A key is still held down. Press Ctrl, Shift and Alt once, then choose Carry on.":
    "有按鍵仍處於按下狀態。請依序按一下 Ctrl、Shift 和 Alt，然後選擇「繼續」。",
  "Paused. You took over.": "已暫停。你接手了操作。",
  Paused: "已暫停",
  "Carry on": "繼續",
  "You can keep working.": "你可以繼續工作。",
  "Opensky asks again": "Opensky 會重新詢問",
  "Opensky asks less now": "Opensky 現在會少問一些",
  "It checks with you only when it matters, like before paying or deleting. You can go back to approving every step.":
    "只在重要操作前詢問你，例如付款或刪除。你可以改回逐步核准。",
  "You switched AI, so it checks with you before anything that matters.":
    "你更換了 AI，因此在執行重要操作前會先詢問你。",
  Change: "更改",
  Ready: "就緒",
  "Finish setup": "完成設定",
  "Turn on microphone": "開啟麥克風",
  "Turn on access": "開啟權限",
  "Stopped. Press Esc again to hide.": "已停止。再按一次 Esc 可隱藏。",
  "Opening {name}": "正在開啟 {name}",
  "Saved to Movies": "已儲存到「影片」資料夾",
  "Saved to Videos": "已儲存到「影片」資料夾",
  "Didn’t catch that. Try again?": "沒有聽清楚。再說一次？",
  "Connecting to {service}": "正在連接 {service}",
  "Voice couldn’t start": "無法啟動語音",
  "Type instead": "改用鍵盤輸入",
  "Try again": "重試",
  "Looking at your screen": "正在查看你的螢幕",
  "Couldn’t find that on your screen.": "在螢幕上找不到它。",
  "Ask Opensky": "詢問 Opensky",
  "Stop listening": "停止聆聽",
  "Settings…": "設定…",
  "Check for updates": "檢查更新",
  "this Mac": "這台 Mac",
  "this PC": "這台電腦",
  "this computer": "這台電腦",
  Automatic: "自動",
  "Turned off by whoever manages this computer": "已被這台電腦的管理員關閉",
  Help: "說明",
  "Turn on": "開啟",
  On: "已開啟",
  Off: "已關閉",
  "To hear you": "用於聽你說話",
  "Click and type": "點按與輸入",
  "Only when you ask for something": "僅在你提出請求時",
  "See your screen": "查看螢幕",
  "To find the right button": "用於找到正確的按鈕",
  "To find the right button, and to check its work":
    "用於找到正確的按鈕並檢查結果",
  "Not set up yet": "尚未設定",
  "Signed in": "已登入",
  "On {computer}": "在{computer}上執行",
  "Key from {variable}": "使用 {variable} 中的金鑰",
  "Key saved on {computer}": "金鑰已儲存在{computer}上",
  "Your AI": "你的 AI",
  Voice: "語音",
  "Heard by {service}": "由 {service} 聆聽",
  "Turned into text on {computer}": "在{computer}上轉成文字",
  "Ask before": "操作前詢問",
  Access: "權限",
  "Something is off": "有項目未開啟",
  "Everything is on": "全部已開啟",
  Shortcut: "快速鍵",
  "Not set": "未設定",
  "Show Opensky in": "Opensky 顯示位置",
  Both: "兩者",
  "Open at login": "登入時開啟",
  More: "更多",
  "Version {version}": "版本 {version}",
  "The one you chose": "你選擇的模型",
  Switch: "切換",
  "Switch AI": "切換 AI",
  Suggested: "建議",
  "More models": "更多模型",
  Speed: "速度",
  "Fast uses more of your plan": "「快速」會消耗更多方案用量",
  Normal: "標準",
  Fast: "快速",
  "Live conversation": "即時對話",
  "Your voice and screen go to {service} while you talk":
    "說話時，你的聲音和螢幕會傳送給 {service}",
  "Follows along as you talk. Costs more.": "在你說話時同步跟上，費用較高。",
  "Search models": "搜尋模型",
  "Nothing found. Try another name.": "找不到。請試試其他名稱。",
  "Nothing found. Only models that can see are listed.":
    "找不到。僅列出能看圖的模型。",
  "Uses the plan you already have": "使用你現有的方案",
  "Private and free. One 1.9 GB download.": "私密且免費，只需下載一次 1.9 GB。",
  "API key": "API 金鑰",
  "OpenAI, Google, OpenRouter, Vercel and more":
    "OpenAI、Google、OpenRouter、Vercel 等",
  "OpenAI, Google, OpenRouter, Vercel and more.":
    "支援 OpenAI、Google、OpenRouter、Vercel 等。",
  "Your own server": "你自己的伺服器",
  "On your network or online": "在你的網路中或線上",
  "Your current AI stays connected until the new one works.":
    "新 AI 可用之前，目前的 AI 會保持連接。",
  "Say it instead of typing": "以語音代替打字",
  "You can still type": "你仍可以打字",
  "Start listening when Opensky opens": "開啟 Opensky 時開始聆聽",
  "{service} hears you directly while you talk.":
    "說話時，{service} 會直接聽到你的聲音。",
  "Turn speech into text on {computer}": "在{computer}上把語音轉成文字",
  "The sound is never saved or sent": "聲音絕不會被儲存或傳送",
  "Off. ChatGPT hears you directly.": "已關閉。ChatGPT 會直接聽到你的聲音。",
  "This ChatGPT model can’t hear you. Open Settings → Voice and turn speech into text on this computer.":
    "這個 ChatGPT 模型聽不到聲音。請開啟「設定 → 語音」，選擇在這台電腦上把語音轉成文字。",
  "Speech is turned into text on {computer}. The sound is never saved or sent.":
    "語音在{computer}上轉成文字。聲音絕不會被儲存或傳送。",
  "Search {count} languages": "搜尋 {count} 種語言",
  "Search languages": "搜尋語言",
  "Switches as you do": "隨你使用的語言切換",
  "Typing only": "僅支援打字",
  "No language with that name.": "沒有這個名稱的語言。",
  "Moving, sending, buying, deleting or recording.":
    "移動、傳送、購買、刪除或錄製時。",
  "Moving, sending, buying, deleting": "移動、傳送、購買、刪除",
  "Every click and keystroke": "每次點按和按鍵",
  "Slower. You approve each step.": "較慢，每一步都由你核准。",
  Never: "從不",
  "Never asks": "從不詢問",
  "Opensky acts without checking with you.": "Opensky 會直接操作，不再詢問。",
  "A wrong click could send, buy or delete something. Stop still works at any time.":
    "誤按可能會傳送、購買或刪除內容。你仍可隨時停止。",
  "You can always say or press Stop.": "你隨時可以說「停止」或按停止。",
  "The test stays on {computer}.": "測試只在{computer}上進行。",
  "Check my computer": "檢查我的電腦",
  "Computer check": "電腦檢查",
  Check: "請檢查",
  Skipped: "已略過",
  "Screen capture": "螢幕擷取",
  "The test picture was discarded.": "測試圖片已捨棄。",
  "One window only is on. Screen test skipped.":
    "已開啟「僅限一個視窗」。已略過螢幕測試。",
  "Turn on screen access and reopen Opensky.":
    "請允許存取螢幕並重新開啟 Opensky。",
  Display: "顯示器",
  "Check your display selection in More.": "請在「更多」中檢查選取的顯示器。",
  "This desktop can’t report keyboard focus.": "此桌面無法回報鍵盤焦點。",
  "Keyboard focus": "鍵盤焦點",
  "The active window was identified.": "已辨識目前的視窗。",
  "Check input access and focus a window.": "請檢查輸入權限並選取一個視窗。",
  Pointer: "指標",
  "Position checked without clicking.": "已檢查位置，沒有點按。",
  "Move the pointer onto the selected display.": "請將指標移到所選的顯示器上。",
  "Check microphone access.": "請檢查麥克風權限。",
  "Online voice was not tested.": "未測試線上語音。",
  "Local speech is ready.": "本機語音已就緒。",
  "Check local speech setup.": "請檢查本機語音設定。",
  "No typing, clicks or recording. Results stay on {computer}.":
    "不會輸入、點按或錄音。結果只留在{computer}上。",
  "Stop the current task and check again.": "請停止目前的工作後再檢查。",
  "One window only": "僅限一個視窗",
  "Focus the window, open the bar with your shortcut and type “use this window”.":
    "選取視窗，用快速鍵開啟操作列並輸入「use this window」。",
  "Keep other windows out of view.": "不分享其他視窗。",
  "Using this window only.": "僅使用此視窗。",
  "Type your request while One window only is on.":
    "開啟「僅限一個視窗」時，請輸入要求。",
  "Turn on One window only in Settings → More.":
    "請在「設定 → 更多」中開啟「僅限一個視窗」。",
  "One window only allows typing, navigation keys and verified buttons.":
    "僅限一個視窗時，只能輸入文字、使用導覽鍵及經過驗證的按鈕。",
  "Type “use this window” or “check my computer”.":
    "請輸入「use this window」或「check my computer」。",
  "Type computer commands in the bar.": "請在操作列輸入電腦指令。",
  "Workflow learning is unavailable in One window only.":
    "僅限一個視窗時無法學習工作流程。",
  "I couldn’t confirm the scroll. Check whether you reached the edge or move the pointer over the list.":
    "無法確認捲動。請檢查是否已到邊緣，或將指標移到列表上。",
  "Check the text in the field before typing again. I couldn’t confirm it appeared.":
    "無法確認文字是否已顯示。再次輸入前請先檢查輸入欄位。",
  "Check which field has the keyboard before pressing the key again.":
    "再次按鍵前，請檢查目前選取的輸入欄位。",
  "The control didn’t confirm its new state. Check it before clicking again.":
    "控制項未確認新狀態。請檢查後再點按。",
  "Check whether the app opened behind another window.":
    "請檢查 App 是否在其他視窗後方開啟。",
  "Look again only checks the result.": "「再看一次」只會檢查結果。",
  "Scroll sent": "已送出捲動指令",
  "Testing…": "正在測試…",
  "Your desktop doesn’t let apps set this. Add a shortcut in its keyboard settings that opens Opensky.":
    "你的桌面不允許應用程式設定快速鍵。請在鍵盤設定中加入開啟 Opensky 的快速鍵。",
  "Opens and hides Opensky from any app.":
    "在任何應用程式中開啟或隱藏 Opensky。",
  "What you can say": "你可以說什麼",
  "Quick commands that skip your AI": "不需 AI 的快速指令",
  Instructions: "指示",
  "How Opensky should work with you": "Opensky 應如何配合你",
  "Pause when I move the mouse": "移動滑鼠時暫停",
  Easily: "靈敏",
  Less: "較不靈敏",
  "Slower mouse": "放慢滑鼠",
  "So you can follow along": "方便你看清操作",
  "Share button names": "分享按鈕名稱",
  "Helps your AI find things. Names can include private text.":
    "協助 AI 找到內容。名稱可能包含私人內容。",
  Updates: "更新",
  "Set up again": "重新設定",
  "These happen right away, without your AI.": "這些會立即執行，不需 AI。",
  "For example: use metric units, and keep emails short.":
    "例如：使用公制單位，電子郵件盡量簡短。",
  "Sent to {service} with your requests. Don’t put passwords here.":
    "會隨你的請求傳送給 {service}。請勿在此輸入密碼。",
  Save: "儲存",
  "Check every day": "每天檢查",
  "Opensky keeps itself up to date": "Opensky 會自動保持最新",
  "Once a day, it gets new versions from GitHub and installs them when you quit. GitHub sees your internet address, but nothing you say or do.":
    "每天從 GitHub 取得一次新版本，並在你結束 Opensky 時安裝。GitHub 能看到你的 IP 位址，但看不到你說了什麼或做了什麼。",
  "This copy can’t update itself. Download the new one.":
    "這個副本無法自行更新。請下載新版本。",
  "Update automatically": "自動更新",
  "Restart to update": "重新啟動以更新",
  "Opensky checks for updates": "Opensky 會檢查更新",
  "Once a day, it asks GitHub if there’s a new version. GitHub sees your internet address, but nothing you say or do.":
    "每天向 GitHub 詢問一次是否有新版本。GitHub 能看到你的 IP 位址，但看不到你說了什麼或做了什麼。",
  "Keep on": "保持開啟",
  "Turn off": "關閉",
  "Check now": "立即檢查",
  "switching keyboards": "切換輸入法",
  "Hold Control, Option or Command and press another key with it.":
    "按住 Control、Option 或 Command，再按另一個鍵。",
  "{app} already uses this one. Pick another.":
    "{app}已在使用這個快速鍵。請換一個。",
  "Another app already uses this one. Pick another.":
    "其他應用程式已在使用這個快速鍵。請換一個。",
  "Keep {keys}": "保留 {keys}",
  "Press the keys you want": "按下你想用的按鍵",
  "Use Control, Option or Command with another key.":
    "將 Control、Option 或 Command 與另一個鍵組合使用。",
  "Use Ctrl or Alt with another key.": "將 Ctrl 或 Alt 與另一個鍵組合使用。",
  Back: "返回",
  "Step {now} of {total}": "第 {now} 步，共 {total} 步",
  "Your computer, by voice": "用聲音操作電腦",
  "Say what you want, or type it. Opensky sees your screen and does the clicking.":
    "說出或輸入你的需求。Opensky 會查看螢幕並替你點按。",
  "Set up Opensky": "設定 Opensky",
  "Voice needs one more step": "語音還需要一步",
  "The built-in voice isn’t in the Linux app yet. You can add it with a short guide, or type for now.":
    "Linux 應用程式尚未內建語音。你可以依簡短指南加入，或先用打字。",
  "Open the guide": "開啟指南",
  "Type for now": "先改用打字",
  "The microphone is off": "麥克風已關閉",
  "Microphone is off": "麥克風已關閉",
  "Wrong button? Easy to fix. macOS only asks once, so the switch is now in System Settings. Opensky takes you straight to it.":
    "按錯了？很容易解決。macOS 只詢問一次，開關現在在「系統設定」中。Opensky 會直接帶你過去。",
  "Windows keeps the switch in Settings. Opensky takes you straight to it.":
    "Windows 的開關在「設定」中。Opensky 會直接帶你過去。",
  "Let Opensky hear you": "讓 Opensky 聽到你",
  "Press the button, then choose Allow when your Mac asks. Your speech turns into text right on this Mac.":
    "按下按鈕，當 Mac 詢問時選擇「允許」。你的語音會直接在這台 Mac 上轉成文字。",
  "Press the button and start talking. Your speech turns into text right on this computer.":
    "按下按鈕並開始說話。你的語音會直接在這台電腦上轉成文字。",
  "Continue without voice": "不使用語音繼續",
  "Open Microphone Settings": "開啟麥克風設定",
  "Things you can say": "你可以這樣說",
  "Say {phrase}": "說{phrase}",
  "Type {phrase}": "輸入{phrase}",
  "Go ahead. It’s listening.": "請說吧，它正在聽。",
  Skip: "略過",
  "Nothing yet. Check that the right microphone is selected, or skip this.":
    "還沒有聽到聲音。請檢查是否選擇了正確的麥克風，或略過此步。",
  "Choose your AI": "選擇你的 AI",
  "It reads your screen and works out the steps. You can switch any time.":
    "它會讀取螢幕並規劃步驟。你可以隨時更換。",
  "Use ChatGPT": "使用 ChatGPT",
  "Sign in with the account you have. Requests count toward your plan.":
    "使用你現有的帳號登入。請求會計入你的方案。",
  "Best for most people": "適合大多數人",
  "Keep it on {computer}": "保留在{computer}上",
  "Use an API key": "使用 API 金鑰",
  "Connect your own server": "連接你自己的伺服器",
  "On your network or online, if it’s OpenAI compatible.":
    "只要相容 OpenAI，區域網路或線上皆可。",
  "Keep {service}": "繼續使用 {service}",
  "Decide later": "稍後決定",
  "Only when it matters": "只在重要時",
  "Click “{name}”?": "要按一下「{name}」嗎？",
  "Double-click “{name}”?": "要按兩下「{name}」嗎？",
  "Right-click “{name}”?": "要在「{name}」上按右鍵嗎？",
  "Opensky will press {keys} in {app}.": "Opensky 會在 {app} 中按下 {keys}。",
  "Opensky will press {keys}.": "Opensky 會按下 {keys}。",
  "Opensky will click “{name}” in {app}.":
    "Opensky 會在 {app} 中按一下「{name}」。",
  "Opensky will click “{name}”.": "Opensky 會按一下「{name}」。",
  "Opensky can’t read what this button does. Check the picture first.":
    "Opensky 無法辨識這個按鈕的作用。請先查看圖片。",
  "Pay for this?": "要付款嗎？",
  "Don’t pay": "不付款",
  "Delete this?": "要刪除嗎？",
  "Keep it": "保留",
  "Send this?": "要傳送嗎？",
  "Don’t send": "不傳送",
  "Run this command?": "要執行此指令嗎？",
  "Don’t run": "不執行",
  "Move or rename this?": "要移動或重新命名嗎？",
  "Record your screen for {seconds} seconds?": "要錄製螢幕 {seconds} 秒嗎？",
  "Video only, no sound. It saves to your Movies folder.":
    "只錄製畫面，沒有聲音。影片會儲存到「影片」資料夾。",
  "Video only, no sound. It saves to your Videos folder.":
    "只錄製畫面，沒有聲音。影片會儲存到「影片」資料夾。",
  "Copy a picture of your screen?": "要複製螢幕截圖嗎？",
  "It replaces what’s on your clipboard.": "它會取代剪貼簿中的內容。",
  "Type this?": "要輸入嗎？",
  "Press {keys}?": "要按下 {keys} 嗎？",
  "In {app}.": "在 {app} 中。",
  "This can give access or accept terms.": "這可能會授予權限或接受條款。",
  "Click here?": "要按一下這裡嗎？",
  Allow: "允許",
  "Click Allow or press {keys}. Voice can’t approve this.":
    "按一下「允許」或按下 {keys}。這項操作無法用語音核准。",
  "Click Allow to continue. Voice can’t approve this.":
    "按一下「允許」以繼續。這項操作無法用語音核准。",
  "Say “Allow” or “{no}”": "說「允許」或「{no}」",
  "{keys} allows. Esc cancels.": "按 {keys} 允許，按 Esc 取消。",
  "Waiting for you": "正在等你回應",
  "Scroll to the end first": "請先捲動到最後",
  "Scroll to the end first, or press {keys}": "請先捲動到最後，或按 {keys}",
  "Starting voice…": "正在啟動語音辨識…",

  "Part of Opensky’s voice is missing. Install Opensky again to use it. You can still type.":
    "Opensky 的語音辨識元件不完整。若要使用語音，請重新安裝 Opensky。仍可輸入文字。",
  "Voice couldn’t start. Try again, or reopen Opensky. You can still type.":
    "無法啟動語音辨識。請再試一次或重新開啟 Opensky。仍可輸入文字。",
  "Voice stopped unexpectedly. Try again.": "語音辨識意外停止。請再試一次。",
  "Choose TrustedRouter for this key.": "要使用此金鑰，請選擇 TrustedRouter。",

  "Try scroll, screenshot, open or label.":
    "請使用 scroll、screenshot、open 或 label。",
  "Paused · The target changed. Ask again.":
    "已暫停 · 目標已變更，請重新發出指令。",
  "Paused. Ask to continue.": "已暫停。如需繼續，請告訴我。",
  "Paused a repeated action. Ask to continue.":
    "已暫停重複的操作。如需繼續，請告訴我。",
  "Paused · This is taking a while. Check the screen, then carry on if it’s going well.":
    "已暫停 · 這項工作需要較長時間。請查看螢幕，如果進展順利，請選擇「繼續」。",
  "Paused · GNOME couldn’t confirm your keyboard layout.":
    "已暫停 · GNOME 無法確認目前的鍵盤配置。",

  "Focus a window before opening Opensky.":
    "開啟 Opensky 前，請先選取目標視窗。",

  "Use one active display on niri or Sway.":
    "在 niri 或 Sway 中，請只啟用一台顯示器。",
  "Check your niri or Sway session.": "請檢查 niri 或 Sway 工作階段。",
  "Cannot read the Wayland session.": "無法讀取 Wayland 工作階段。",

  "Display changed. Ask again.": "顯示設定已變更。請重新下達指令。",
  Marked: "已標記",
  "Say or type “click 1” or “hide numbers”.":
    "請說出或輸入「click 1」或「hide numbers」。",
  "Numbers hidden.": "已隱藏編號。",
  "No matching number. Try “show numbers”.":
    "找不到相符的編號。請試試「show numbers」。",
  "No supported controls found in the active window.":
    "目前的視窗中找不到支援的控制項。",
  "Stop live sharing before showing numbers.": "請先停止即時分享，再顯示編號。",

  Language: "語言",

  "OpenAI-compatible API": "相容於 OpenAI 的 API",

  "These steps came back as text and didn’t run. Choose a model that supports native tool calls.":
    "模型以文字形式傳回這些步驟，因此未執行。請選擇原生支援工具呼叫的模型。",

  "Allow Accessibility to click and type.":
    "請授予「輔助使用」權限，以便點按和輸入。",
  "Standard apps only. Windows protects elevated windows.":
    "Windows 會保護系統管理員視窗，只能控制一般應用程式。",
  "Use GNOME, Hyprland or an X11 session.":
    "請使用 GNOME、Hyprland 或 X11 工作階段。",
  "Choose a display and turn on “Allow Remote Interaction”.":
    "選擇一台顯示器，並開啟「允許遠端互動」。",
  "Uses the same GNOME permission as desktop control.":
    "與桌面控制使用相同的 GNOME 權限。",
  "Hyprland tools found. Use one display.":
    "已找到 Hyprland 工具。請只使用一台顯示器。",
  "X11 input via xdotool.": "透過 xdotool 在 X11 中輸入。",
  "Install grim to capture your display.": "請安裝 grim 以擷取螢幕畫面。",
  "Drag to move Opensky": "拖曳以移動 Opensky",
  "Ask Opensky…": "問問 Opensky…",
  Command: "指令",
  Settings: "設定",
  Close: "關閉",
  "Close setup": "關閉設定",
  Stop: "停止",

  Model: "模型",

  Microphone: "麥克風",

  Continue: "繼續",

  "Start listening": "開始聆聽",

  Cancel: "取消",

  "whisper-server at {url} timed out. Wait for the model to load, then refresh.":
    "本機 whisper-server（{url}）回應逾時。請等模型載入完成後再重新整理。",
  "Cannot reach whisper-server at {url}. Start it on this computer. You can still type.":
    "無法連線至本機的 whisper-server（{url}）。請先在這台電腦上啟動服務。仍可輸入文字。",
  "The service at {url} did not report ready. Check the whisper-server port and model.":
    "本機服務（{url}）未回報就緒狀態。請檢查 whisper-server 的連接埠和模型。",

  "Choose a model first.": "請先選擇模型。",

  Listening: "正在聆聽",
  Working: "正在處理",

  "Quit Opensky": "結束 Opensky",
  "Opensky · Sharing screen and microphone": "Opensky · 正在分享螢幕與麥克風",
  "Opensky · Listening": "Opensky · 正在聆聽",
  "Opensky · Working": "Opensky · 正在處理",
  "Listening…": "正在聆聽…",

  "Whisper didn’t recognize a command. Try again or type it.":
    "Whisper 無法辨識指令。請再說一次或輸入指令。",
  Done: "已完成",
  "Screenshot copied": "已複製螢幕截圖",
  "Connecting to ChatGPT…": "正在連線至 ChatGPT…",

  "Gemini isn’t available in your location. Choose another AI.":
    "你所在的地區無法使用 Gemini。請選擇其他 AI。",
  "The Gemini Live connection was refused. Check your network or proxy settings.":
    "連線至 Gemini Live 的要求遭拒。請檢查網路或 Proxy 設定。",
  "Could not reach Gemini Live. Check your network or proxy settings.":
    "無法連線至 Gemini Live。請檢查網路或 Proxy 設定。",
  "Could not verify the Gemini Live server certificate. Check your device clock or contact your network administrator.":
    "無法驗證 Gemini Live 伺服器憑證。請檢查裝置的日期和時間，或聯絡網路管理員。",
  "Gemini Live connection failed. Try again.":
    "連線至 Gemini Live 失敗。請重試。",
  "{provider} timed out. Try again.": "{provider} 回應逾時。請重試。",
  "The response from {provider} ended early. Check your connection.":
    "{provider} 的回覆中斷了。請檢查網路連線。",
  "Could not resolve {provider}. Check your network and DNS.":
    "無法解析 {provider} 的伺服器位址。請檢查網路和 DNS。",
  "The {provider} connection was refused. Check your network or proxy settings.":
    "連線至 {provider} 的要求遭拒。請檢查網路或 Proxy 設定。",
  "Could not reach {provider}. Check your network or proxy settings.":
    "無法連線至 {provider}。請檢查網路或 Proxy 設定。",
  "Could not verify the {provider} server certificate. Check your device clock or contact your network administrator.":
    "無法驗證 {provider} 伺服器憑證。請檢查裝置的日期和時間，或聯絡網路管理員。",
  "{provider} request failed. Check your network and API key.":
    "{provider} 要求失敗。請檢查網路和 API 金鑰。",
  "OpenAI Realtime connection timed out. Try again.":
    "連線至 OpenAI Realtime 逾時。請重試。",
  "Could not resolve OpenAI Realtime. Check your network and DNS.":
    "無法解析 OpenAI Realtime 的伺服器位址。請檢查網路和 DNS。",
  "Could not reach OpenAI Realtime. Check your network or proxy settings.":
    "無法連線至 OpenAI Realtime。請檢查網路或 Proxy 設定。",
  "Could not verify the OpenAI Realtime server certificate. Check your device clock or contact your network administrator.":
    "無法驗證 OpenAI Realtime 伺服器憑證。請檢查裝置的日期和時間，或聯絡網路管理員。",
  "OpenAI Realtime connection failed. Try again.":
    "連線至 OpenAI Realtime 失敗。請重試。",
  "OpenAI Realtime is temporarily unavailable. Try again shortly.":
    "OpenAI Realtime 暫時無法使用。請稍後再試。",
  "Check your OpenAI API key.": "請檢查你的 OpenAI API 金鑰。",
  "Check your OpenAI API key and access to this Realtime model.":
    "請檢查你的 OpenAI API 金鑰以及此 Realtime 模型的存取權限。",
  "OpenAI rate limit or quota reached. Check your usage and try again.":
    "已達到 OpenAI 的速率限制或額度上限。請檢查用量後再試。",
  "OpenAI Realtime refused the connection.": "OpenAI Realtime 拒絕了連線。",

  "Enter a base URL like https://gateway.example.com/v1 without credentials, a query or a fragment.":
    "請輸入類似 https://gateway.example.com/v1 的基礎網址，請勿包含認證資訊、查詢參數或片段。",

  "Enter the base URL without repeated /chat/completions paths.":
    "請輸入基礎網址，避免重複加入 /chat/completions 路徑。",
  "Install a local vision model in Ollama.": "請在 Ollama 安裝本機視覺模型。",
  "Start Ollama to list installed models.":
    "請啟動 Ollama 以查看已安裝的模型。",
  "This Studio model can’t see the screen. For Qwen4, choose 10 GB Memory Saver or turn it off.":
    "此 Studio 模型無法看到螢幕。使用 Qwen4 時，請將 Memory Saver 設為 10 GB 或將其關閉。",
  "Looking…": "正在尋找…",

  "Paused · You took control": "已暫停 · 你已接手操作",

  Later: "稍後",
  OK: "確定",
  "Checking for updates…": "正在檢查更新…",
  "Opensky is up to date": "Opensky 已是最新版本",
  "You’re running {version}. No newer compatible download is available.":
    "目前版本為 {version}，沒有可用的相容更新。",
  "Opensky {version} is available": "Opensky {version} 已推出",
  "Current version {version}. Download the update now? You’ll choose when to restart.":
    "目前版本為 {version}。要立即下載更新嗎？你可以自行選擇重新啟動的時間。",
  "Current version {version}. Open the release page to update this installation manually.":
    "目前版本為 {version}。請開啟版本發布頁面手動更新。",
  "Download update": "下載更新",
  "View release": "檢視版本",
  "Update downloaded": "更新已下載",

  "Opensky {version} is ready": "Opensky {version} 已準備就緒",

  "A session is active": "工作階段正在進行中",
  "Stop the session before restarting.": "請先停止工作階段，再重新啟動。",
  "Couldn’t complete the update": "無法完成更新",
  "Check your connection or download a release from GitHub.":
    "請檢查網路連線，或從 GitHub 下載發行版本。",
  "View releases": "檢視所有版本",

  "Unknown connection.": "未知的連線方式。",
  "Use a locally installed model.": "請使用本機已安裝的模型。",
  "Select a supported Gemini Live model.": "請選擇支援的 Gemini Live 模型。",
  "Choose Vercel AI Gateway for this key.":
    "若要使用此金鑰，請選擇 Vercel AI Gateway。",

  "Use a Vercel AI Gateway API key.": "請使用 Vercel AI Gateway 的 API 金鑰。",
  "Choose OpenRouter for this key.": "若要使用此金鑰，請選擇 OpenRouter。",
  "Use an OpenRouter key beginning with sk-or-.":
    "請使用以 sk-or- 開頭的 OpenRouter 金鑰。",
  "Use a Gemini API key from Google AI Studio.":
    "請使用從 Google AI Studio 取得的 Gemini API 金鑰。",

  "Unlock the system key store or set both OPENSKY_CUSTOM_BASE_URL and OPENSKY_CUSTOM_API_KEY.":
    "請解鎖系統金鑰庫，或同時設定 OPENSKY_CUSTOM_BASE_URL 和 OPENSKY_CUSTOM_API_KEY。",
  "Unexpected sign-in location.": "登入網址異常。",
  "Sign-in timed out. Try again.": "登入逾時，請再試一次。",
  "Sign-in was cancelled.": "已取消登入。",
  "Sign-in cancelled.": "已取消登入。",
  "Microphone access is restricted by this Mac’s policy.":
    "這台 Mac 的政策限制了麥克風存取權限。",
  "Turn on Opensky in System Settings → Privacy & Security → Microphone. Then quit and reopen Opensky.":
    "請在「系統設定 → 隱私權與安全性 → 麥克風」中開啟 Opensky，然後結束並重新開啟 Opensky。",

  "Choose a connection in Settings and save before sharing your screen.":
    "請先在設定中選擇連線方式並儲存，再分享螢幕。",

  "Local Whisper disconnected. Restart whisper-server and try again.":
    "與本機 Whisper 的連線已中斷。請重新啟動 whisper-server，然後再試一次。",
  "Local speech recognition failed. Check whisper-server.":
    "本機語音辨識失敗。請檢查 whisper-server。",
  "Local Whisper took more than {seconds} seconds. Try a shorter command or a smaller Whisper model.":
    "本機 Whisper 超過 {seconds} 秒仍未完成辨識。請縮短指令或改用較小的 Whisper 模型。",
  "The local model took more than {seconds} seconds to reply. Try a smaller model or a shorter request.":
    "本機模型超過 {seconds} 秒仍未回覆。請改用較小的模型或縮短請求。",
  "Ollama cloud models are disabled in local mode.":
    "本機模式無法使用 Ollama 雲端模型。",
  "Choose an installed Ollama model with vision support.":
    "請從已安裝的 Ollama 模型中選擇能看懂螢幕內容的模型。",
};

const french = {
  "Paused · Open the app in Wayland mode to type.":
    "En pause · Ouvrez l’application en mode Wayland pour écrire.",
  "Opensky checks one picture of your screen on this computer, then discards it.":
    "Opensky vérifie une image de votre écran sur cet ordinateur, puis la supprime.",
  "Check screen": "Vérifier l’écran",
  "Replace text in “{name}”?": "Remplacer le texte dans « {name} » ?",
  "Choose an option for “{name}”?": "Choisir une option pour « {name} » ?",
  "Inside “{scope}”.": "Dans « {scope} ».",
  "Opensky couldn’t confirm the change. Check the page before continuing.":
    "Opensky n’a pas pu confirmer la modification. Vérifiez la page avant de continuer.",
  "Open a site first. Type “open browser” followed by its https:// address.":
    "Ouvrez d’abord un site. Tapez « open browser » suivi de son adresse https://.",
  "Keep one matching control in view and check its name.":
    "Gardez un seul élément correspondant à l’écran et vérifiez son nom.",
  "The page changed. Check the control and try again.":
    "La page a changé. Vérifiez l’élément et réessayez.",
  "Check the browser command. Use one site and one visible control.":
    "Vérifiez la commande du navigateur. Utilisez un seul site et un seul élément visible.",
  "Couldn’t open this page. Check the site’s final https:// address.":
    "Impossible d’ouvrir cette page. Vérifiez l’adresse https:// finale du site.",
  "Learning · {count}/8": "Apprentissage · {count}/8",
  "Saved {workflow}": "{workflow} enregistré",
  "Edit workflow…": "Modifier l’enchaînement…",
  "Draft discarded. Use up to eight supported steps.":
    "Brouillon supprimé. Utilisez huit étapes prises en charge au maximum.",
  "Type workflow learning commands in the bar.":
    "Tapez les commandes d’apprentissage dans la barre.",
  "Workflow draft discarded.": "Brouillon de l’enchaînement supprimé.",
  "That name is taken. Change it or press Escape to discard the draft.":
    "Ce nom est déjà pris. Changez-le ou appuyez sur Échap pour supprimer le brouillon.",
  "Couldn’t save the workflow. Check that Opensky can write to its data folder.":
    "Impossible d’enregistrer l’enchaînement. Vérifiez que Opensky peut écrire dans son dossier de données.",
  "Check the name and steps. Use {{text}} for typing. Escape discards the draft.":
    "Vérifiez le nom et les étapes. Utilisez {{text}} pour la saisie. Échap supprime le brouillon.",
  "Type commands, then “review workflow”. Text and clicks become placeholders. Escape discards the draft.":
    "Tapez vos commandes, puis « review workflow ». Les textes et les clics deviennent des champs à remplir. Échap supprime le brouillon.",
  "Other requests can share your screen with {service}.":
    "Les autres demandes peuvent partager votre écran avec {service}.",
  "Try a command like “scroll down” first.":
    "Essayez d’abord une commande comme « descends un peu ».",
  "Edit the command above. Enter saves it. Escape discards it.":
    "Modifiez la commande ci-dessus. Entrée l’enregistre. Échap la supprime.",
  "Type “review workflow” or “cancel workflow” first.":
    "Tapez d’abord « review workflow » ou « cancel workflow ».",
  "Type “learn workflow” followed by a short name.":
    "Tapez « learn workflow » suivi d’un nom court.",
  "Type browser commands in the bar.":
    "Tapez les commandes du navigateur dans la barre.",
  Cancelled: "Annulé",
  "Paused · Waiting for a new screen.":
    "En pause · En attente d’une nouvelle image de l’écran.",
  "Opensky did the first part, but can’t tell if it’s finished. Check the screen, then ask for the next step.":
    "Opensky a fait la première partie, mais ne sait pas si c’est terminé. Vérifiez l’écran, puis demandez l’étape suivante.",
  "Your voice and the screen with the active window go to {service} until you stop.":
    "Votre voix et l’écran avec la fenêtre active partent chez {service} jusqu’à ce que vous arrêtiez.",
  "Your voice and the screen with the active window go to {service} until you stop. This can cost money.":
    "Votre voix et l’écran avec la fenêtre active partent chez {service} jusqu’à ce que vous arrêtiez. Cela peut être payant.",
  "Your voice and screen go to {service} until you stop. This can cost money.":
    "Votre voix et votre écran partent chez {service} jusqu’à ce que vous arrêtiez. Cela peut être payant.",
  "Encrypted on {computer}. Only ever sent to Google. On its free plan, Google may use what you send to improve its products.":
    "Chiffrée sur {computer}. Envoyée uniquement à Google. Avec son offre gratuite, Google peut utiliser vos envois pour améliorer ses produits.",
  "Checking for updates…": "Recherche de mises à jour…",
  "Opensky is up to date": "Opensky est à jour",
  "You’re running {version}. No newer compatible download is available.":
    "Vous utilisez la version {version}. Aucune version compatible plus récente n’est disponible.",
  "Opensky {version} is available": "Opensky {version} est disponible",
  "Current version {version}. Download the update now? You’ll choose when to restart.":
    "Version actuelle : {version}. Télécharger la mise à jour maintenant ? Vous choisirez quand redémarrer.",
  "Current version {version}. Open the release page to update this installation manually.":
    "Version actuelle : {version}. Ouvrez la page de la version pour faire la mise à jour vous-même.",
  "Update downloaded": "Mise à jour téléchargée",
  "Stop what Opensky is doing, then check for updates again to restart.":
    "Arrêtez la tâche en cours, puis recherchez à nouveau les mises à jour pour redémarrer.",
  "Opensky {version} is ready": "Opensky {version} est prêt",
  "A session is active": "Une session est en cours",
  "Stop the session before restarting.":
    "Arrêtez la session avant de redémarrer.",
  "Couldn’t complete the update": "La mise à jour n’a pas pu se terminer",
  "Check your connection or download a release from GitHub.":
    "Vérifiez votre connexion ou téléchargez une version sur GitHub.",
  "Download update": "Télécharger la mise à jour",
  "View release": "Voir la version",
  "View releases": "Voir les versions",
  "ChatGPT isn’t connected yet": "ChatGPT n’est pas encore connecté",
  "Nothing has changed. You can try again or choose another way.":
    "Rien n’a changé. Vous pouvez réessayer ou choisir une autre solution.",
  "Sign in": "Se connecter",
  "Choose another way": "Choisir une autre solution",
  "Add the ChatGPT connector": "Ajouter le connecteur ChatGPT",
  "A small helper from OpenAI": "Un petit programme d’OpenAI",
  "Opens in your browser": "S’ouvre dans votre navigateur",
  "Pick the best model on your plan":
    "Choisir le meilleur modèle de votre abonnement",
  "Needs to see the screen and answer quickly":
    "Il doit voir l’écran et répondre vite",
  "Connecting ChatGPT": "Connexion de ChatGPT",
  "Opensky handles each of these for you.":
    "Opensky s’occupe de chaque étape pour vous.",
  "{done} of {total} MB": "{done} sur {total} Mo",
  "{done} of {total} GB": "{done} sur {total} Go",
  Added: "Ajouté",
  "ChatGPT is ready": "ChatGPT est prêt",
  "Opensky picked {model}. You can change it in Settings.":
    "Opensky a choisi {model}. Vous pouvez changer dans les réglages.",
  "Enough memory": "Assez de mémoire",
  "Enough storage": "Assez d’espace",
  "Good at questions and simple steps. ChatGPT does better at longer tasks.":
    "Bien pour les questions et les étapes simples. ChatGPT réussit mieux les longues tâches.",
  Download: "Télécharger",
  "Private on {computer}": "Privé sur {computer}",
  "Your screen and voice stay here. Works offline once downloaded.":
    "Votre écran et votre voix restent ici. Fonctionne hors ligne après le téléchargement.",
  "Needs {size} GB": "{size} Go nécessaires",
  "Needs {size} GB free": "{size} Go libres nécessaires",
  "Free {size} GB, then check again":
    "Libérez {size} Go, puis vérifiez à nouveau",
  "{size} GB free": "{size} Go libres",
  "Continue while it downloads": "Continuer pendant le téléchargement",
  Checking: "Vérification",
  "The download stopped. What’s here is kept. Check your internet connection, then carry on.":
    "Le téléchargement s’est arrêté. Ce qui est déjà là est conservé. Vérifiez votre connexion Internet, puis reprenez.",
  "Opensky couldn’t verify the server’s certificate. Check this computer’s clock, or ask whoever runs your network.":
    "Opensky n’a pas pu vérifier le certificat du serveur. Vérifiez l’heure de cet ordinateur ou demandez au responsable du réseau.",
  "Check again": "Vérifier à nouveau",
  Resume: "Reprendre",
  "This needs the Opensky app for macOS or Windows. Connect Ollama or another server instead.":
    "Cette option demande l’application complète pour macOS ou Windows. Connectez plutôt Ollama ou un autre serveur.",
  "This model needs more memory than {computer} has. ChatGPT or an API key works well here.":
    "Ce modèle demande plus de mémoire que n’en a {computer}. ChatGPT ou une clé API convient bien ici.",
  "Paste a key": "Collez une clé",
  "Checking…": "Vérification…",
  "Not accepted": "Refusée",
  "Encrypted on {computer}. Only ever sent to {service}, never to Opensky.":
    "Chiffrée sur {computer}. Envoyée uniquement à {service}, jamais aux auteurs de Opensky.",
  "Encrypted on {computer}. Only ever sent to the service it belongs to.":
    "Chiffrée sur {computer}. Envoyée uniquement au service concerné.",
  "A few services use keys like this. Which one is yours from?":
    "Plusieurs services utilisent ce type de clé. De qui vient la vôtre ?",
  "Opensky doesn’t recognize this key. It works with keys from":
    "Opensky ne reconnaît pas cette clé. Les clés acceptées viennent de",
  "Works with keys from these. Choose one to get a key.":
    "Accepte les clés de ces services. Choisissez-en un pour obtenir une clé.",
  "Paste your API key": "Collez votre clé API",
  "Opensky works out who it’s from and suggests a model. You’ll find more in Settings.":
    "Opensky reconnaît le service et propose un modèle. Il y en a d’autres dans les réglages.",
  "Server address": "Adresse du serveur",
  "Key, only if your server needs one":
    "Clé, seulement si votre serveur en demande une",
  Connect: "Connecter",
  "This address isn’t encrypted. Fine at home, but others on a shared network could see what’s sent.":
    "Cette adresse n’est pas chiffrée. C’est correct chez vous, mais sur un réseau partagé, d’autres pourraient voir ce qui est envoyé.",
  "Your screen and requests go only to this address. Voice stays on {computer}.":
    "Votre écran et vos demandes vont uniquement à cette adresse. La voix reste sur {computer}.",
  Connecting: "Connexion",
  Testing: "Test",
  Connected: "Connecté",
  "Can see your screen. Passed a quick test.":
    "Peut voir votre écran. Test rapide réussi.",
  "Can’t see pictures, so it can’t help on screen.":
    "Ne voit pas les images, donc ne peut pas aider à l’écran.",
  "Not tested yet.": "Pas encore testé.",
  "No answer from this address.": "Aucune réponse de cette adresse.",
  "No answer": "Aucune réponse",
  "Not connected": "Non connecté",
  "Nothing answered there. Check that the server is on, allows connections from other computers, and is on the same network.":
    "Rien n’a répondu à cette adresse. Vérifiez que le serveur est allumé, qu’il accepte les autres ordinateurs et qu’il est sur le même réseau.",
  "Anything that speaks the OpenAI API works, like Ollama, LM Studio or vLLM.":
    "Tout serveur compatible avec l’API OpenAI convient, comme Ollama, LM Studio ou vLLM.",
  "Off. Opensky can explain and point, but can’t click.":
    "Désactivé. Opensky peut expliquer et montrer, mais pas cliquer.",
  "Off. Opensky can’t find things on your screen.":
    "Désactivé. Opensky ne peut rien trouver sur votre écran.",
  "Continue for now": "Continuer pour l’instant",
  "Open System Settings": "Ouvrir les Réglages Système",
  "Choose a screen": "Choisir un écran",
  "Screen to share until you quit": "Écran à partager jusqu’à la fermeture",
  "Main screen": "Écran principal",
  "The screen I’m using": "L’écran que j’utilise",
  "Follows the window you work in":
    "Suit la fenêtre dans laquelle vous travaillez",
  "Screen {number}": "Écran {number}",
  "Choose a screen in Settings → More.":
    "Choisissez un écran dans Réglages → Plus.",
  "Paused · Click the window on the shared screen, then carry on.":
    "En pause · Cliquez sur la fenêtre de l’écran partagé, puis continuez.",
  "Click the window you want to use, then choose Carry on.":
    "Cliquez sur la fenêtre à utiliser, puis choisissez Continuer la tâche.",
  "Click the window you want to use on {screen}, then choose Carry on.":
    "Cliquez sur la fenêtre à utiliser sur {screen}, puis choisissez Continuer la tâche.",
  "Open it from the tray": "Ouvrir depuis la zone de notification",
  "Open it from the menu bar": "Ouvrir depuis la barre des menus",
  "Other apps already use the usual shortcuts. You can choose your own keys in Settings.":
    "D’autres applications utilisent déjà les raccourcis habituels. Vous pouvez choisir le vôtre dans les réglages.",
  "Call it from anywhere": "Appelez-le de n’importe où",
  "Press {keys} together.": "Appuyez sur {keys} en même temps.",
  "Try it for real": "Essayez pour de vrai",
  "Press Shift+Tab for {button}.": "Appuyez sur Maj+Tab pour {button}.",
  "Follow the panel on your desktop.": "Suivez le panneau sur votre bureau.",
  "Voice through {service}": "Voix via {service}",
  "Voice on {computer}": "Voix sur {computer}",
  "Voice is off.": "La voix est désactivée.",
  "No AI yet.": "Pas encore d’IA.",
  "Screen access": "Accès à l’écran",
  "Screen access is off.": "L’accès à l’écran est désactivé.",
  "Opensky is ready": "Opensky est prêt",
  "Press {keys} whenever you need it. It’s also in your menu bar and Dock.":
    "Appuyez sur {keys} quand vous en avez besoin. Opensky est aussi dans la barre des menus et le Dock.",
  "Press {keys} whenever you need it. It’s also in your tray and taskbar.":
    "Appuyez sur {keys} quand vous en avez besoin. Opensky est aussi près de l’horloge et dans la barre des tâches.",
  "Open it from the tray whenever you need it.":
    "Ouvrez-le depuis la zone de notification quand vous en avez besoin.",
  "Open it from the menu bar whenever you need it.":
    "Ouvrez-le depuis la barre des menus quand vous en avez besoin.",
  "Start using Opensky": "Commencer avec Opensky",
  "Voice couldn’t start. You can skip this and type, then try again later.":
    "La voix n’a pas démarré. Vous pouvez passer cette étape et écrire, puis réessayer plus tard.",
  "Heard {words}. Now try {phrase}.":
    "Entendu : {words}. Essayez maintenant {phrase}.",
  "It heard you": "Il vous a entendu",
  "That happened on {computer}. The sound was never saved or sent.":
    "Tout s’est passé sur {computer}. Le son n’a été ni enregistré ni envoyé.",
  "There it is": "Le voilà",
  "Same keys to hide it. You can pick a different shortcut in Settings.":
    "Les mêmes touches le masquent. Vous pouvez choisir un autre raccourci dans les réglages.",
  "No answer, so Opensky stopped": "Pas de réponse, donc Opensky s’est arrêté",
  Stopped: "Arrêté",
  "Opensky waits 24 seconds, then cancels to be safe.":
    "Opensky attend 24 secondes, puis annule par sécurité.",
  "Everything is still as it was, in case you cancelled by accident.":
    "Tout est resté en place, au cas où vous auriez annulé par erreur.",
  Discard: "Abandonner",
  "Ask me again": "Me redemander",
  "Did that work?": "Est-ce que ça a marché ?",
  "Opensky couldn’t confirm the result. It stopped to avoid a second click.":
    "Opensky n’a pas pu confirmer le résultat. Il s’est arrêté pour éviter un deuxième clic.",
  "Look again": "Regarder à nouveau",
  "Getting Opensky {version}": "Téléchargement de Opensky {version}",
  "It restarts in a few seconds and keeps your settings.":
    "Il redémarre dans quelques secondes et garde vos réglages.",
  Restart: "Redémarrer",
  "Setup isn’t finished": "L’installation n’est pas terminée",
  "Some access is off": "Certains accès sont désactivés",
  "Moving the mouse": "Déplacement de la souris",
  Clicking: "Clic",
  Typing: "Saisie",
  "Pressing keys": "Appui sur les touches",
  Scrolling: "Défilement",
  "Taking a screenshot": "Capture d’écran",
  Recording: "Enregistrement",
  Thinking: "Réflexion",
  "Checking the result": "Vérification du résultat",
  "Connecting to ChatGPT": "Connexion à ChatGPT",
  "There isn’t enough free space for the ChatGPT connector.":
    "Il n’y a pas assez d’espace libre pour le connecteur ChatGPT.",
  "The ChatGPT connector didn’t arrive intact, so Opensky threw it away. Try again.":
    "Le connecteur ChatGPT est arrivé abîmé, donc Opensky l’a supprimé. Réessayez.",
  "The ChatGPT connector couldn’t be downloaded. Check your internet connection.":
    "Impossible de télécharger le connecteur ChatGPT. Vérifiez votre connexion Internet.",
  "Sign-in timed out. Try again.":
    "La connexion a pris trop de temps. Réessayez.",
  "Sign-in was cancelled.": "La connexion a été annulée.",
  "Sign-in cancelled.": "Connexion annulée.",
  "Turn on Voice first.": "Activez d’abord la voix.",
  "That setting couldn’t be changed.": "Ce réglage n’a pas pu être modifié.",
  "Opensky couldn’t see the screen.": "Opensky n’a pas pu voir l’écran.",
  "Opensky couldn’t see the screen. Check screen capture in Windows Settings.":
    "Opensky n’a pas pu voir l’écran. Vérifiez la capture d’écran dans les Paramètres Windows.",
  "Opensky can’t turn this language into text on this computer yet. Type instead, or choose another language.":
    "Opensky ne sait pas encore transformer cette langue en texte sur cet ordinateur. Écrivez, ou choisissez une autre langue.",
  "Your plan has no model that can see the screen yet.":
    "Votre abonnement n’a pas encore de modèle qui voit l’écran.",
  "None of its models can see pictures. Load one that can, or type its name.":
    "Aucun de ses modèles ne voit les images. Chargez-en un qui le peut, ou tapez son nom.",
  "Couldn’t reach {service}. Check your internet connection, then try again.":
    "{service} est injoignable. Vérifiez votre connexion Internet, puis réessayez.",
  "{service} didn’t accept this key. Copy the whole key and try again.":
    "{service} a refusé cette clé. Copiez la clé entière et réessayez.",
  "{service} accepted the key, but the account is out of credit or over its limit.":
    "{service} a accepté la clé, mais le compte n’a plus de crédit ou dépasse sa limite.",
  "{service} isn’t answering. Try again soon.":
    "{service} ne répond pas. Réessayez bientôt.",
  "{service} didn’t accept the request. Check your access or try again.":
    "{service} a refusé la demande. Vérifiez votre accès ou réessayez.",
  "This key can’t use that model. Choose another one.":
    "Cette clé ne permet pas d’utiliser ce modèle. Choisissez-en un autre.",
  "This server needs a key, or didn’t accept the one you entered.":
    "Ce serveur demande une clé, ou a refusé celle que vous avez saisie.",
  "This server didn’t list any models. Load one, or type its name.":
    "Ce serveur n’a indiqué aucun modèle. Chargez-en un, ou tapez son nom.",
  "Model name, if it isn’t listed":
    "Nom du modèle, s’il n’est pas dans la liste",
  "The server didn’t accept “{name}”. Check the name.":
    "Le serveur a refusé « {name} ». Vérifiez le nom.",
  "“{name}” didn’t give a usable answer. Check the name, or try another model.":
    "« {name} » n’a pas donné de réponse utilisable. Vérifiez le nom ou essayez un autre modèle.",
  "That model name can’t be used.":
    "Ce nom de modèle ne peut pas être utilisé.",
  "It answers, but may not see pictures.":
    "Il répond, mais ne voit peut-être pas les images.",
  "Sees your screen well, and answers quickly.":
    "Voit bien votre écran et répond vite.",
  "Sees your screen well. Billed separately from ChatGPT.":
    "Voit bien votre écran. Facturé séparément de ChatGPT.",
  "Better at long tasks. Costs more.":
    "Meilleur pour les longues tâches. Coûte plus cher.",
  "Hears you directly, so your voice goes to OpenAI.":
    "Vous entend directement, donc votre voix part chez OpenAI.",
  "Follows along live. Your voice and screen go to Google.":
    "Suit en direct. Votre voix et votre écran partent chez Google.",
  "The earlier version. Also hears you directly.":
    "La version précédente. Vous entend aussi directement.",
  "Your voice stays on this computer.": "Votre voix reste sur cet ordinateur.",
  "Anthropic’s small, quick model.": "Le petit modèle rapide d’Anthropic.",
  "Google’s quick model.": "Le modèle rapide de Google.",
  "Your voice and screen go to OpenRouter and Google.":
    "Votre voix et votre écran partent chez OpenRouter et Google.",
  "Quick, and sees your screen well.": "Rapide, et voit bien votre écran.",
  "Better at long tasks. Uses more of your plan.":
    "Meilleur pour les longues tâches. Utilise davantage votre abonnement.",
  "The most capable. Uses the most of your plan.":
    "Le plus puissant. Utilise le plus votre abonnement.",
  "Your server": "Votre serveur",
  "On-device AI": "IA sur l’appareil",
  "Use another AI": "Utiliser une autre IA",
  "Opensky can’t hear you": "Opensky ne vous entend pas",
  "Check that the microphone is on and that Opensky may use it. You can still type.":
    "Vérifiez que le microphone est activé et que Opensky peut l’utiliser. Vous pouvez toujours écrire.",
  "Opensky isn’t allowed to click": "Opensky n’a pas le droit de cliquer",
  "Turn on “Click and type” and Opensky will finish this for you.":
    "Activez « Cliquer et écrire » et Opensky terminera pour vous.",
  "Windows blocked this step": "Windows a bloqué cette étape",
  "This can happen in apps running as administrator. Check the result and finish this step before you carry on.":
    "Cela arrive avec les applications lancées en administrateur. Vérifiez le résultat et terminez cette étape avant de continuer.",
  "ChatGPT needs a newer connector":
    "ChatGPT a besoin d’un connecteur plus récent",
  "The one on {computer} is too old for this model. Opensky adds its own and leaves yours as it is.":
    "Celui de {computer} est trop ancien pour ce modèle. Opensky ajoute le sien et ne touche pas au vôtre.",
  "Add it": "L’ajouter",
  "This model needs a newer ChatGPT connector. Press Switch, then ChatGPT, and Opensky adds it.":
    "Ce modèle demande un connecteur ChatGPT plus récent. Appuyez sur Changer, puis ChatGPT, et Opensky l’ajoute.",
  "ChatGPT needs you to sign in": "ChatGPT vous demande de vous connecter",
  "Sign in to carry on. Your settings are still here.":
    "Connectez-vous pour continuer. Vos réglages sont toujours là.",
  "You’ve reached your {service} limit":
    "Vous avez atteint votre limite {service}",
  "It comes back when your plan resets. Quick commands still work.":
    "Elle se renouvelle avec votre abonnement. Les commandes rapides marchent toujours.",
  "Your server reached its limit": "Votre serveur a atteint sa limite",
  "Check your credit there, or try again soon. Quick commands still work.":
    "Vérifiez votre crédit sur ce serveur ou réessayez bientôt. Les commandes rapides marchent toujours.",
  "Check your credit with {service}, or try again soon. Quick commands still work.":
    "Vérifiez votre crédit chez {service} ou réessayez bientôt. Les commandes rapides marchent toujours.",
  "{service} didn’t accept your key": "{service} a refusé votre clé",
  "It may have been deleted or replaced. Paste a new one to carry on.":
    "Elle a peut-être été supprimée ou remplacée. Collez-en une nouvelle pour continuer.",
  "Paste a new key": "Coller une nouvelle clé",
  "Can’t reach {service}": "{service} est injoignable",
  "Check your internet connection. Quick commands like “Scroll down” still work.":
    "Vérifiez votre connexion Internet. Les commandes rapides comme « Descends » marchent toujours.",
  "The AI sent something Opensky can’t use. Try again, or use another AI.":
    "L’IA a envoyé quelque chose d’inutilisable. Réessayez, ou utilisez une autre IA.",
  "Opensky can’t do one of these steps. Say it another way, or use another AI.":
    "Opensky ne sait pas faire l’une de ces étapes. Dites-le autrement, ou utilisez une autre IA.",
  "Your server isn’t answering": "Votre serveur ne répond pas",
  "Check that {service} is open on {computer}.":
    "Vérifiez que {service} est ouvert sur {computer}.",
  "Check that it’s on and on the same network as {computer}.":
    "Vérifiez qu’il est allumé et sur le même réseau que {computer}.",
  "The model isn’t here yet": "Le modèle n’est pas encore là",
  "The download needs to finish first. Quick commands already work.":
    "Le téléchargement doit d’abord se terminer. Les commandes rapides marchent déjà.",
  "Open the download": "Ouvrir le téléchargement",
  "The model on {computer} stopped": "Le modèle sur {computer} s’est arrêté",
  "Closing other large apps can help. Quick commands still work.":
    "Fermer d’autres grosses applications peut aider. Les commandes rapides marchent toujours.",
  "Not sent": "Non envoyé",
  "Not paid": "Non payé",
  "Nothing deleted": "Rien n’a été supprimé",
  "Nothing moved": "Rien n’a été déplacé",
  "Not recorded": "Non enregistré",
  "Not run": "Non exécuté",
  "“Turn on dark mode”": "« Active le mode sombre »",
  "Turn on dark mode": "Active le mode sombre",
  "Dark mode is on": "Le mode sombre est activé",
  "Changes a setting without the hunt.":
    "Change un réglage sans que vous ayez à le chercher.",
  "“Where do I turn on captions?”":
    "« Où est-ce que j’active les sous-titres ? »",
  "Points to it on your screen.": "Vous le montre à l’écran.",
  "“Where did I go over budget?”":
    "« Où est-ce que j’ai dépassé mon budget ? »",
  "Where did I go over budget?": "Où est-ce que j’ai dépassé mon budget ?",
  "Groceries and eating out": "Les courses et les restaurants",
  "Reads the sheet in front of you and explains it.":
    "Lit le tableau devant vous et l’explique.",
  "“Put my screenshots in a folder”": "« Range mes captures d’écran »",
  "Put my screenshots in a folder": "Range mes captures d’écran",
  "Moved 9 screenshots": "9 captures d’écran déplacées",
  "Tidies up, and checks before it moves anything.":
    "Range, et vous demande avant de déplacer quoi que ce soit.",
  "“Fill in this form from the PDF”":
    "« Remplis ce formulaire à partir du PDF »",
  "Copies details from one window to another.":
    "Copie les informations d’une fenêtre à l’autre.",
  "“What does this error mean?”": "« Que veut dire cette erreur ? »",
  "Tells you in plain words, and what to do next.":
    "Vous l’explique simplement, et dit quoi faire ensuite.",
  "You’re in control": "C’est vous qui décidez",
  "Say or press Stop at any time to end what Opensky is doing.":
    "Dites Stop ou appuyez dessus à tout moment pour arrêter Opensky.",
  "Some access is still off": "Certains accès sont encore désactivés",
  "You can turn it on now, or carry on and do it later.":
    "Vous pouvez les activer maintenant, ou continuer et le faire plus tard.",
  "Let Opensky help on screen": "Laissez Opensky vous aider à l’écran",
  "macOS asks you to allow two things. Drag Opensky into each list and you’re done.":
    "macOS vous demande d’autoriser deux choses. Faites glisser Opensky dans chaque liste et c’est fini.",
  "Your desktop asks once. Pick a screen, turn on remote interaction, then press Share.":
    "Votre bureau demande une seule fois. Choisissez un écran, activez l’interaction à distance, puis appuyez sur Partager.",
  "This one happens on your real computer, and it’s easy to undo.":
    "Ceci se passe sur votre vrai ordinateur, et c’est facile à annuler.",
  "Ask to switch it back whenever you like.":
    "Demandez de revenir en arrière quand vous voulez.",
  "How do I make text bigger?": "Comment agrandir le texte ?",
  "Ask how, and it shows you where to click.":
    "Demandez comment faire, et il vous montre où cliquer.",
  "Click it yourself, or ask Opensky to do it.":
    "Cliquez vous-même, ou demandez à Opensky de le faire.",
  "Before it moves, sends or buys anything, it checks with you.":
    "Avant de déplacer, d’envoyer ou d’acheter, il vous demande.",
  "That’s all it takes": "C’est aussi simple que ça",
  "Opensky always asks before a step like that.":
    "Opensky demande toujours avant une étape comme celle-ci.",
  "Menu bar": "Barre des menus",
  Dock: "Dock",
  Tray: "Zone de notification",
  Taskbar: "Barre des tâches",
  "Any page": "Toute page",
  "Any app": "Toute application",
  "Any keys": "Toute touche",
  "Where you’re typing": "Là où vous écrivez",
  "Then “Click 6”": "Puis « Clique sur le 6 »",
  "To the clipboard": "Dans le presse-papiers",
  "Seconds of video": "Secondes de vidéo",
  "The local model isn’t part of this version of Opensky.":
    "Le modèle local ne fait pas partie de cette version de Opensky.",
  "I couldn’t locate that control.": "Je n’ai pas trouvé cet élément.",
  "Ask a follow-up…": "Posez une autre question…",
  Send: "Envoyer",
  "That didn’t work": "Ça n’a pas marché",
  OK: "OK",
  "Recording, {now} of {total}": "Enregistrement, {now} sur {total}",
  Answer: "Réponse",
  Answering: "Réponse en cours",
  "Press + below the list, then choose Opensky. Finder shows where it is.":
    "Appuyez sur + sous la liste, puis choisissez Opensky. Le Finder montre où il se trouve.",
  "Drag Opensky into the list": "Faites glisser Opensky dans la liste",
  "This turns on “Click and type”. Your Mac may ask for Touch ID.":
    "Ceci active « Cliquer et écrire ». Votre Mac peut demander Touch ID.",
  "This turns on “See your screen”. If your Mac offers “Quit & Reopen”, choose it.":
    "Ceci active « Voir votre écran ». Si votre Mac propose « Quitter et rouvrir », choisissez-le.",
  "Not now": "Pas maintenant",
  "Add Opensky to the list": "Ajouter Opensky à la liste",
  "A key is still held down. Press Ctrl, Shift and Alt once, then choose Carry on.":
    "Une touche est encore enfoncée. Appuyez une fois sur Ctrl, Maj et Alt, puis choisissez Continuer la tâche.",
  "Paused. You took over.": "En pause. Vous avez repris la main.",
  Paused: "En pause",
  "Carry on": "Continuer la tâche",
  Later: "Plus tard",
  "You can keep working.": "Vous pouvez continuer à travailler.",
  "Opensky asks again": "Opensky demande à nouveau",
  "Opensky asks less now": "Opensky demande moins maintenant",
  "It checks with you only when it matters, like before paying or deleting. You can go back to approving every step.":
    "Il vous demande seulement quand c’est important, comme avant de payer ou de supprimer. Vous pouvez revenir à l’approbation de chaque étape.",
  "You switched AI, so it checks with you before anything that matters.":
    "Vous avez changé d’IA, donc il vous demande avant tout ce qui compte.",
  Change: "Modifier",
  Ready: "Prêt",
  "Finish setup": "Terminer l’installation",
  "Turn on microphone": "Activer le microphone",
  "Turn on access": "Activer l’accès",
  "Stopped. Press Esc again to hide.":
    "Arrêté. Appuyez encore sur Échap pour masquer.",
  "Opening {name}": "Ouverture de {name}",
  "Saved to Movies": "Enregistré dans Vidéos",
  "Saved to Videos": "Enregistré dans Vidéos",
  "Choose a connection in Settings and save before sharing your screen.":
    "Choisissez une connexion dans les réglages et enregistrez avant de partager votre écran.",
  "Didn’t catch that. Try again?": "Je n’ai pas compris. On réessaie ?",
  "Connecting to {service}": "Connexion à {service}",
  "Voice couldn’t start": "La voix n’a pas démarré",
  "Type instead": "Écrire à la place",
  "Try again": "Réessayer",
  "Looking at your screen": "Regard sur votre écran",
  "Couldn’t find that on your screen.": "Introuvable sur votre écran.",
  "Ask Opensky": "Demander à Opensky",
  "Stop listening": "Arrêter l’écoute",
  "Settings…": "Réglages…",
  "Check for updates": "Rechercher des mises à jour",
  "this Mac": "ce Mac",
  "this PC": "ce PC",
  "this computer": "cet ordinateur",
  Automatic: "Automatique",
  "Turned off by whoever manages this computer":
    "Désactivé par la personne qui gère cet ordinateur",
  Help: "Aide",
  "Turn on": "Activer",
  On: "Activé",
  Off: "Désactivé",
  "To hear you": "Pour vous entendre",
  "Click and type": "Cliquer et écrire",
  "Only when you ask for something": "Seulement quand vous le demandez",
  "See your screen": "Voir votre écran",
  "To find the right button": "Pour trouver le bon bouton",
  "To find the right button, and to check its work":
    "Pour trouver le bon bouton et vérifier son travail",
  "Not set up yet": "Pas encore configuré",
  "Signed in": "Connecté à votre compte",
  "On {computer}": "Sur {computer}",
  "Key from {variable}": "Clé de {variable}",
  "Key saved on {computer}": "Clé enregistrée sur {computer}",
  "Your AI": "Votre IA",
  Voice: "Voix",
  "Heard by {service}": "Entendue par {service}",
  "Turned into text on {computer}": "Transformée en texte sur {computer}",
  "Ask before": "Demander avant",
  Access: "Accès",
  "Something is off": "Quelque chose est désactivé",
  "Everything is on": "Tout est activé",
  Shortcut: "Raccourci",
  "Not set": "Non défini",
  "Show Opensky in": "Afficher Opensky dans",
  Both: "Les deux",
  "Open at login": "Ouvrir au démarrage",
  More: "Plus",
  "Version {version}": "Version {version}",
  "The one you chose": "Celui que vous avez choisi",
  Switch: "Changer",
  "Switch AI": "Changer d’IA",
  Suggested: "Conseillé",
  "More models": "Plus de modèles",
  Speed: "Vitesse",
  "Fast uses more of your plan": "Rapide utilise davantage votre abonnement",
  Normal: "Normal",
  Fast: "Rapide",
  "Live conversation": "Conversation en direct",
  "Your voice and screen go to {service} while you talk":
    "Votre voix et votre écran partent chez {service} pendant que vous parlez",
  "Follows along as you talk. Costs more.":
    "Suit pendant que vous parlez. Coûte plus cher.",
  "Looking…": "Recherche…",
  "Search models": "Chercher un modèle",
  "Nothing found. Try another name.": "Rien trouvé. Essayez un autre nom.",
  "Nothing found. Only models that can see are listed.":
    "Rien trouvé. Seuls les modèles qui voient les images sont dans la liste.",
  "Uses the plan you already have": "Utilise l’abonnement que vous avez déjà",
  "Private and free. One 1.9 GB download.":
    "Privé et gratuit. Un seul téléchargement de 1,9 Go.",
  "API key": "Clé API",
  "OpenAI, Google, OpenRouter, Vercel and more":
    "OpenAI, Google, OpenRouter, Vercel et d’autres",
  "OpenAI, Google, OpenRouter, Vercel and more.":
    "OpenAI, Google, OpenRouter, Vercel et d’autres.",
  "Your own server": "Votre propre serveur",
  "On your network or online": "Sur votre réseau ou en ligne",
  "Your current AI stays connected until the new one works.":
    "Votre IA actuelle reste connectée tant que la nouvelle ne marche pas.",
  "Say it instead of typing": "Parler au lieu d’écrire",
  "You can still type": "Vous pouvez toujours écrire",
  "Start listening when Opensky opens": "Écouter dès l’ouverture de Opensky",
  "{service} hears you directly while you talk.":
    "{service} vous entend directement pendant que vous parlez.",
  "Turn speech into text on {computer}":
    "Transformer la voix en texte sur {computer}",
  "The sound is never saved or sent": "Le son n’est ni enregistré ni envoyé",
  "Off. ChatGPT hears you directly.":
    "Désactivé. ChatGPT vous entend directement.",
  "This ChatGPT model can’t hear you. Open Settings → Voice and turn speech into text on this computer.":
    "Ce modèle ChatGPT ne peut pas vous entendre. Ouvrez Réglages → Voix et transformez la voix en texte sur cet ordinateur.",
  "Speech is turned into text on {computer}. The sound is never saved or sent.":
    "La voix est transformée en texte sur {computer}. Le son n’est ni enregistré ni envoyé.",
  "Search {count} languages": "Chercher parmi {count} langues",
  "Search languages": "Chercher une langue",
  "Switches as you do": "Change en même temps que vous",
  "Typing only": "Écrit seulement",
  "No language with that name.": "Aucune langue de ce nom.",
  "Moving, sending, buying, deleting or recording.":
    "Déplacer, envoyer, acheter, supprimer ou enregistrer.",
  "Moving, sending, buying, deleting": "Déplacer, envoyer, acheter, supprimer",
  "Every click and keystroke": "Chaque clic et chaque touche",
  "Slower. You approve each step.": "Plus lent. Vous approuvez chaque étape.",
  Never: "Jamais",
  "Never asks": "Ne demande jamais",
  "Opensky acts without checking with you.": "Opensky agit sans vous demander.",
  "A wrong click could send, buy or delete something. Stop still works at any time.":
    "Un mauvais clic pourrait envoyer, acheter ou supprimer quelque chose. Stop marche toujours, à tout moment.",
  "You can always say or press Stop.":
    "Vous pouvez toujours dire Stop ou appuyer dessus.",
  "The test stays on {computer}.": "Le test reste sur {computer}.",
  "Check my computer": "Vérifier mon ordinateur",
  "Computer check": "Vérification de l’ordinateur",
  Check: "Vérifier",
  Skipped: "Ignoré",
  "Screen capture": "Capture de l’écran",
  "The test picture was discarded.": "L’image de test a été supprimée.",
  "One window only is on. Screen test skipped.":
    "« Une seule fenêtre » est activé. Test de l’écran ignoré.",
  "Turn on screen access and reopen Opensky.":
    "Activez l’accès à l’écran et rouvrez Opensky.",
  Display: "Écran",
  "Check your display selection in More.": "Vérifiez l’écran choisi dans Plus.",
  "This desktop can’t report keyboard focus.":
    "Ce bureau ne peut pas indiquer quelle fenêtre reçoit le clavier.",
  "Keyboard focus": "Fenêtre active",
  "The active window was identified.": "La fenêtre active a été identifiée.",
  "Check input access and focus a window.":
    "Vérifiez l’accès au clavier et cliquez dans une fenêtre.",
  Pointer: "Pointeur",
  "Position checked without clicking.": "Position vérifiée sans cliquer.",
  "Move the pointer onto the selected display.":
    "Déplacez le pointeur sur l’écran choisi.",
  "Check microphone access.": "Vérifiez l’accès au microphone.",
  "Online voice was not tested.": "La voix en ligne n’a pas été testée.",
  "Local speech is ready.": "La voix locale est prête.",
  "Check local speech setup.": "Vérifiez l’installation de la voix locale.",
  "No typing, clicks or recording. Results stay on {computer}.":
    "Aucune saisie, aucun clic, aucun enregistrement. Les résultats restent sur {computer}.",
  "Stop the current task and check again.":
    "Arrêtez la tâche en cours et vérifiez à nouveau.",
  "One window only": "Une seule fenêtre",
  "Focus the window, open the bar with your shortcut and type “use this window”.":
    "Cliquez dans la fenêtre, ouvrez la barre avec votre raccourci et tapez « use this window ».",
  "Keep other windows out of view.": "Garder les autres fenêtres hors de vue.",
  "Using this window only.": "Opensky utilise seulement cette fenêtre.",
  "Type your request while One window only is on.":
    "Écrivez votre demande tant que « Une seule fenêtre » est activé.",
  "Turn on One window only in Settings → More.":
    "Activez « Une seule fenêtre » dans Réglages → Plus.",
  "One window only allows typing, navigation keys and verified buttons.":
    "« Une seule fenêtre » permet la saisie, les touches de navigation et les boutons vérifiés.",
  "Type “use this window” or “check my computer”.":
    "Tapez « use this window » ou « check my computer ».",
  "Type computer commands in the bar.":
    "Tapez les commandes de l’ordinateur dans la barre.",
  "Workflow learning is unavailable in One window only.":
    "L’apprentissage d’un enchaînement n’est pas disponible avec « Une seule fenêtre ».",
  "I couldn’t confirm the scroll. Check whether you reached the edge or move the pointer over the list.":
    "Je n’ai pas pu confirmer le défilement. Vérifiez si vous êtes au bout, ou placez le pointeur sur la liste.",
  "Check the text in the field before typing again. I couldn’t confirm it appeared.":
    "Vérifiez le texte dans le champ avant de recommencer. Je n’ai pas pu confirmer qu’il est apparu.",
  "Check which field has the keyboard before pressing the key again.":
    "Vérifiez quel champ reçoit le clavier avant d’appuyer à nouveau sur la touche.",
  "The control didn’t confirm its new state. Check it before clicking again.":
    "L’élément n’a pas confirmé son nouvel état. Vérifiez-le avant de cliquer à nouveau.",
  "Check whether the app opened behind another window.":
    "Vérifiez si l’application s’est ouverte derrière une autre fenêtre.",
  "Look again only checks the result.":
    "Regarder à nouveau vérifie seulement le résultat.",
  "Scroll sent": "Défilement envoyé",
  "Testing…": "Test en cours…",
  "Your desktop doesn’t let apps set this. Add a shortcut in its keyboard settings that opens Opensky.":
    "Votre bureau ne laisse pas les applications définir ceci. Ajoutez dans ses réglages de clavier un raccourci qui ouvre Opensky.",
  "Opens and hides Opensky from any app.":
    "Affiche et masque Opensky depuis n’importe quelle application.",
  "What you can say": "Ce que vous pouvez dire",
  "Quick commands that skip your AI": "Des commandes rapides, sans votre IA",
  Instructions: "Consignes",
  "How Opensky should work with you":
    "Comment Opensky doit travailler avec vous",
  "Pause when I move the mouse": "Pause si la souris bouge",
  Easily: "Facilement",
  Less: "Moins",
  "Slower mouse": "Souris plus lente",
  "So you can follow along": "Pour que vous puissiez suivre",
  "Share button names": "Partager le nom des boutons",
  "Helps your AI find things. Names can include private text.":
    "Aide votre IA à trouver les éléments. Les noms peuvent contenir du texte privé.",
  Updates: "Mises à jour",
  "Set up again": "Recommencer l’installation",
  "These happen right away, without your AI.":
    "Ces commandes s’exécutent tout de suite, sans votre IA.",
  "For example: use metric units, and keep emails short.":
    "Par exemple : utilise le système métrique et écris des e-mails courts.",
  "Sent to {service} with your requests. Don’t put passwords here.":
    "Envoyé à {service} avec vos demandes. N’y mettez aucun mot de passe.",
  Save: "Enregistrer",
  "Check every day": "Vérifier chaque jour",
  "Opensky keeps itself up to date": "Opensky se met à jour tout seul",
  "Once a day, it gets new versions from GitHub and installs them when you quit. GitHub sees your internet address, but nothing you say or do.":
    "Une fois par jour, il récupère les nouvelles versions sur GitHub et les installe quand vous quittez. GitHub voit votre adresse Internet, mais rien de ce que vous dites ou faites.",
  "This copy can’t update itself. Download the new one.":
    "Cette copie ne peut pas se mettre à jour seule. Téléchargez la nouvelle.",
  "Update automatically": "Mettre à jour automatiquement",
  "Restart to update": "Redémarrer pour mettre à jour",
  "Opensky checks for updates": "Opensky recherche les mises à jour",
  "Once a day, it asks GitHub if there’s a new version. GitHub sees your internet address, but nothing you say or do.":
    "Une fois par jour, il demande à GitHub s’il y a une nouvelle version. GitHub voit votre adresse Internet, mais rien de ce que vous dites ou faites.",
  "Keep on": "Laisser activé",
  "Turn off": "Désactiver",
  "Check now": "Vérifier maintenant",
  "switching keyboards": "changer de clavier",
  "Hold Control, Option or Command and press another key with it.":
    "Maintenez Contrôle, Option ou Commande et appuyez sur une autre touche.",
  "{app} already uses this one. Pick another.":
    "{app} utilise déjà ce raccourci. Choisissez-en un autre.",
  "Another app already uses this one. Pick another.":
    "Une autre application utilise déjà ce raccourci. Choisissez-en un autre.",
  "Keep {keys}": "Garder {keys}",
  "Press the keys you want": "Appuyez sur les touches voulues",
  "Use Control, Option or Command with another key.":
    "Utilisez Contrôle, Option ou Commande avec une autre touche.",
  "Use Ctrl or Alt with another key.":
    "Utilisez Ctrl ou Alt avec une autre touche.",
  Back: "Retour",
  "Step {now} of {total}": "Étape {now} sur {total}",
  "Your computer, by voice": "Votre ordinateur, à la voix",
  "Say what you want, or type it. Opensky sees your screen and does the clicking.":
    "Dites ce que vous voulez, ou écrivez-le. Opensky voit votre écran et clique pour vous.",
  "Set up Opensky": "Installer Opensky",
  "Voice needs one more step": "La voix demande une étape de plus",
  "The built-in voice isn’t in the Linux app yet. You can add it with a short guide, or type for now.":
    "La voix intégrée n’est pas encore dans l’application Linux. Vous pouvez l’ajouter avec un petit guide, ou écrire pour l’instant.",
  "Open the guide": "Ouvrir le guide",
  "Type for now": "Écrire pour l’instant",
  "The microphone is off": "Le microphone est désactivé",
  "Microphone is off": "Microphone désactivé",
  "Wrong button? Easy to fix. macOS only asks once, so the switch is now in System Settings. Opensky takes you straight to it.":
    "Mauvais bouton ? C’est facile à corriger. macOS ne demande qu’une fois, donc le réglage est maintenant dans Réglages Système. Opensky vous y emmène.",
  "Windows keeps the switch in Settings. Opensky takes you straight to it.":
    "Windows garde ce réglage dans Paramètres. Opensky vous y emmène.",
  "Let Opensky hear you": "Laissez Opensky vous entendre",
  "Press the button, then choose Allow when your Mac asks. Your speech turns into text right on this Mac.":
    "Appuyez sur le bouton, puis choisissez Autoriser quand votre Mac le demande. Votre voix devient du texte directement sur ce Mac.",
  "Press the button and start talking. Your speech turns into text right on this computer.":
    "Appuyez sur le bouton et parlez. Votre voix devient du texte directement sur cet ordinateur.",
  "Continue without voice": "Continuer sans la voix",
  "Open Microphone Settings": "Ouvrir les réglages du microphone",
  "Things you can say": "Ce que vous pouvez dire",
  "Say {phrase}": "Dites {phrase}",
  "Type {phrase}": "Tapez {phrase}",
  "Go ahead. It’s listening.": "Allez-y. Il écoute.",
  Skip: "Passer",
  "Nothing yet. Check that the right microphone is selected, or skip this.":
    "Rien pour l’instant. Vérifiez que le bon microphone est choisi, ou passez cette étape.",
  "Choose your AI": "Choisissez votre IA",
  "It reads your screen and works out the steps. You can switch any time.":
    "Elle lit votre écran et prépare les étapes. Vous pouvez en changer à tout moment.",
  "Use ChatGPT": "Utiliser ChatGPT",
  "Sign in with the account you have. Requests count toward your plan.":
    "Connectez-vous avec votre compte. Les demandes comptent dans votre abonnement.",
  "Best for most people": "Conseillé pour débuter",
  "Keep it on {computer}": "Tout garder sur {computer}",
  "Use an API key": "Utiliser une clé API",
  "Connect your own server": "Connecter votre propre serveur",
  "On your network or online, if it’s OpenAI compatible.":
    "Sur votre réseau ou en ligne, s’il est compatible avec OpenAI.",
  "Keep {service}": "Garder {service}",
  "Decide later": "Décider plus tard",
  "Only when it matters": "Seulement quand c’est important",
  "Click “{name}”?": "Cliquer sur « {name} » ?",
  "Double-click “{name}”?": "Double-cliquer sur « {name} » ?",
  "Right-click “{name}”?": "Faire un clic droit sur « {name} » ?",
  "Opensky will press {keys} in {app}.":
    "Opensky va appuyer sur {keys} dans {app}.",
  "Opensky will press {keys}.": "Opensky va appuyer sur {keys}.",
  "Opensky will click “{name}” in {app}.":
    "Opensky va cliquer sur « {name} » dans {app}.",
  "Opensky will click “{name}”.": "Opensky va cliquer sur « {name} ».",
  "Opensky can’t read what this button does. Check the picture first.":
    "Opensky ne peut pas lire à quoi sert ce bouton. Regardez d’abord l’image.",
  "Pay for this?": "Payer ceci ?",
  "Don’t pay": "Ne pas payer",
  "Delete this?": "Supprimer ceci ?",
  "Keep it": "Le garder",
  "Send this?": "Envoyer ceci ?",
  "Don’t send": "Ne pas envoyer",
  "Run this command?": "Exécuter cette commande ?",
  "Don’t run": "Ne pas exécuter",
  "Move or rename this?": "Déplacer ou renommer ceci ?",
  "Record your screen for {seconds} seconds?":
    "Enregistrer votre écran pendant {seconds} secondes ?",
  "Video only, no sound. It saves to your Movies folder.":
    "Vidéo seulement, sans le son. Elle va dans votre dossier Vidéos.",
  "Video only, no sound. It saves to your Videos folder.":
    "Vidéo seulement, sans le son. Elle va dans votre dossier Vidéos.",
  "Copy a picture of your screen?": "Copier une image de votre écran ?",
  "It replaces what’s on your clipboard.":
    "Elle remplace le contenu de votre presse-papiers.",
  "Type this?": "Écrire ceci ?",
  "Press {keys}?": "Appuyer sur {keys} ?",
  "In {app}.": "Dans {app}.",
  "This can give access or accept terms.":
    "Cela peut donner un accès ou accepter des conditions.",
  "Click here?": "Cliquer ici ?",
  Allow: "Autoriser",
  "Click Allow or press {keys}. Voice can’t approve this.":
    "Cliquez sur Autoriser ou appuyez sur {keys}. La voix ne suffit pas ici.",
  "Click Allow to continue. Voice can’t approve this.":
    "Cliquez sur Autoriser pour continuer. La voix ne suffit pas ici.",
  "Say “Allow” or “{no}”": "Dites « Autoriser » ou « {no} »",
  "{keys} allows. Esc cancels.": "{keys} autorise. Échap annule.",
  "Waiting for you": "En attente de votre réponse",
  "Scroll to the end first": "Faites d’abord défiler jusqu’à la fin",
  "Scroll to the end first, or press {keys}":
    "Faites d’abord défiler jusqu’à la fin, ou appuyez sur {keys}",
  "Starting voice…": "Démarrage de la voix…",
  "Part of Opensky’s voice is missing. Install Opensky again to use it. You can still type.":
    "Il manque une partie de la voix. Installez à nouveau l’application pour l’utiliser. Vous pouvez toujours écrire.",
  "Voice couldn’t start. Try again, or reopen Opensky. You can still type.":
    "La voix n’a pas démarré. Réessayez, ou rouvrez Opensky. Vous pouvez toujours écrire.",
  "Voice stopped unexpectedly. Try again.":
    "La voix s’est arrêtée sans prévenir. Réessayez.",
  "Choose TrustedRouter for this key.":
    "Choisissez TrustedRouter pour cette clé.",
  "Try scroll, screenshot, open or label.":
    "Essayez scroll, screenshot, open ou label.",
  "Paused · The target changed. Ask again.":
    "En pause · La cible a changé. Redemandez.",
  "Paused. Ask to continue.": "En pause. Demandez de continuer.",
  "Paused a repeated action. Ask to continue.":
    "Action répétée mise en pause. Demandez de continuer.",
  "Paused · This is taking a while. Check the screen, then carry on if it’s going well.":
    "En pause · C’est un peu long. Regardez l’écran, puis continuez si tout va bien.",
  "Paused · GNOME couldn’t confirm your keyboard layout.":
    "En pause · GNOME n’a pas pu confirmer la disposition de votre clavier.",
  "Focus a window before opening Opensky.":
    "Cliquez dans une fenêtre avant d’ouvrir Opensky.",
  "Use one active display on niri or Sway.":
    "Utilisez un seul écran actif avec niri ou Sway.",
  "Check your niri or Sway session.": "Vérifiez votre session niri ou Sway.",
  "Cannot read the Wayland session.": "Impossible de lire la session Wayland.",
  "Display changed. Ask again.": "L’écran a changé. Redemandez.",
  Marked: "Marqué",
  "Say or type “click 1” or “hide numbers”.":
    "Dites ou tapez « clique sur le 1 » ou « masque les numéros ».",
  "Numbers hidden.": "Numéros masqués.",
  "No matching number. Try “show numbers”.":
    "Aucun numéro correspondant. Essayez « affiche les numéros ».",
  "No supported controls found in the active window.":
    "Aucun élément pris en charge dans la fenêtre active.",
  "Stop live sharing before showing numbers.":
    "Arrêtez le partage en direct avant d’afficher les numéros.",
  Language: "Langue",
  "OpenAI-compatible API": "API compatible avec OpenAI",
  "These steps came back as text and didn’t run. Choose a model that supports native tool calls.":
    "Ces étapes sont arrivées sous forme de texte et n’ont pas été exécutées. Choisissez un modèle qui sait utiliser les outils.",
  "Allow Accessibility to click and type.":
    "Autorisez l’accès Accessibilité pour cliquer et écrire.",
  "Standard apps only. Windows protects elevated windows.":
    "Applications classiques seulement. Windows protège les fenêtres d’administrateur.",
  "Use GNOME, Hyprland or an X11 session.":
    "Utilisez GNOME, Hyprland ou une session X11.",
  "Choose a display and turn on “Allow Remote Interaction”.":
    "Choisissez un écran et activez « Autoriser l’interaction à distance ».",
  "Uses the same GNOME permission as desktop control.":
    "Utilise la même autorisation GNOME que le contrôle du bureau.",
  "Hyprland tools found. Use one display.":
    "Outils Hyprland trouvés. Utilisez un seul écran.",
  "X11 input via xdotool.": "Saisie X11 avec xdotool.",
  "Install grim to capture your display.":
    "Installez grim pour capturer votre écran.",
  "Drag to move Opensky": "Faites glisser pour déplacer Opensky",
  "Ask Opensky…": "Demandez à Opensky…",
  Command: "Commande",
  Settings: "Réglages",
  Close: "Fermer",
  "Close setup": "Fermer l’installation",
  Stop: "Stop",
  Model: "Modèle",
  Microphone: "Microphone",
  Continue: "Continuer",
  "Start listening": "Commencer l’écoute",
  Cancel: "Annuler",
  "whisper-server at {url} timed out. Wait for the model to load, then refresh.":
    "whisper-server à l’adresse {url} n’a pas répondu à temps. Attendez que le modèle soit chargé, puis actualisez.",
  "Cannot reach whisper-server at {url}. Start it on this computer. You can still type.":
    "whisper-server est injoignable à l’adresse {url}. Démarrez-le sur cet ordinateur. Vous pouvez toujours écrire.",
  "The service at {url} did not report ready. Check the whisper-server port and model.":
    "Le service à l’adresse {url} n’est pas prêt. Vérifiez le port et le modèle de whisper-server.",
  "Choose a model first.": "Choisissez d’abord un modèle.",
  Listening: "Écoute",
  Working: "En cours",
  "Quit Opensky": "Quitter Opensky",
  "Opensky · Sharing screen and microphone":
    "Opensky · Partage l’écran et le microphone",
  "Opensky · Listening": "Opensky · Écoute",
  "Opensky · Working": "Opensky · Travaille",
  "Listening…": "J’écoute…",
  "Whisper didn’t recognize a command. Try again or type it.":
    "Whisper n’a pas reconnu de commande. Réessayez ou écrivez-la.",
  Done: "Terminé",
  "Screenshot copied": "Capture d’écran copiée",
  "Connecting to ChatGPT…": "Connexion à ChatGPT…",
  "Gemini isn’t available in your location. Choose another AI.":
    "Gemini n’est pas disponible dans votre pays. Choisissez une autre IA.",
  "The Gemini Live connection was refused. Check your network or proxy settings.":
    "La connexion à Gemini Live a été refusée. Vérifiez vos réglages de réseau ou de proxy.",
  "Could not reach Gemini Live. Check your network or proxy settings.":
    "Gemini Live est injoignable. Vérifiez vos réglages de réseau ou de proxy.",
  "Could not verify the Gemini Live server certificate. Check your device clock or contact your network administrator.":
    "Impossible de vérifier le certificat du serveur Gemini Live. Vérifiez l’heure de votre appareil ou contactez votre administrateur réseau.",
  "Gemini Live connection failed. Try again.":
    "La connexion à Gemini Live a échoué. Réessayez.",
  "{provider} timed out. Try again.":
    "{provider} n’a pas répondu à temps. Réessayez.",
  "The response from {provider} ended early. Check your connection.":
    "La réponse de {provider} s’est arrêtée trop tôt. Vérifiez votre connexion.",
  "Could not resolve {provider}. Check your network and DNS.":
    "{provider} est introuvable. Vérifiez votre réseau et votre DNS.",
  "The {provider} connection was refused. Check your network or proxy settings.":
    "La connexion à {provider} a été refusée. Vérifiez vos réglages de réseau ou de proxy.",
  "Could not reach {provider}. Check your network or proxy settings.":
    "{provider} est injoignable. Vérifiez vos réglages de réseau ou de proxy.",
  "Could not verify the {provider} server certificate. Check your device clock or contact your network administrator.":
    "Impossible de vérifier le certificat du serveur {provider}. Vérifiez l’heure de votre appareil ou contactez votre administrateur réseau.",
  "{provider} request failed. Check your network and API key.":
    "La demande à {provider} a échoué. Vérifiez votre réseau et votre clé API.",
  "OpenAI Realtime connection timed out. Try again.":
    "OpenAI Realtime n’a pas répondu à temps. Réessayez.",
  "Could not resolve OpenAI Realtime. Check your network and DNS.":
    "OpenAI Realtime est introuvable. Vérifiez votre réseau et votre DNS.",
  "Could not reach OpenAI Realtime. Check your network or proxy settings.":
    "OpenAI Realtime est injoignable. Vérifiez vos réglages de réseau ou de proxy.",
  "Could not verify the OpenAI Realtime server certificate. Check your device clock or contact your network administrator.":
    "Impossible de vérifier le certificat du serveur OpenAI Realtime. Vérifiez l’heure de votre appareil ou contactez votre administrateur réseau.",
  "OpenAI Realtime connection failed. Try again.":
    "La connexion à OpenAI Realtime a échoué. Réessayez.",
  "OpenAI Realtime is temporarily unavailable. Try again shortly.":
    "OpenAI Realtime est temporairement indisponible. Réessayez bientôt.",
  "Check your OpenAI API key.": "Vérifiez votre clé API OpenAI.",
  "Check your OpenAI API key and access to this Realtime model.":
    "Vérifiez votre clé API OpenAI et l’accès à ce modèle Realtime.",
  "OpenAI rate limit or quota reached. Check your usage and try again.":
    "Limite ou quota OpenAI atteint. Vérifiez votre utilisation et réessayez.",
  "OpenAI Realtime refused the connection.":
    "OpenAI Realtime a refusé la connexion.",
  "Local Whisper disconnected. Restart whisper-server and try again.":
    "Whisper s’est déconnecté. Redémarrez whisper-server et réessayez.",
  "Local speech recognition failed. Check whisper-server.":
    "La reconnaissance vocale locale a échoué. Vérifiez whisper-server.",
  "Local Whisper took more than {seconds} seconds. Try a shorter command or a smaller Whisper model.":
    "Whisper a mis plus de {seconds} secondes. Essayez une commande plus courte ou un modèle Whisper plus petit.",
  "The local model took more than {seconds} seconds to reply. Try a smaller model or a shorter request.":
    "Le modèle local a mis plus de {seconds} secondes à répondre. Essayez un modèle plus petit ou une demande plus courte.",
  "Ollama cloud models are disabled in local mode.":
    "En mode local, les modèles d’Ollama qui tournent en ligne sont désactivés.",
  "Choose an installed Ollama model with vision support.":
    "Choisissez un modèle Ollama installé qui voit les images.",
};

// Translated for this app. A Tamil speaker still has to read all of it.
const tamil = {
  "Paused · Open the app in Wayland mode to type.":
    "இடைநிறுத்தம் · தட்டச்சு செய்ய செயலியை Wayland முறையில் திறக்கவும்.",
  "Opensky checks one picture of your screen on this computer, then discards it.":
    "Opensky உங்கள் திரையின் ஒரு படத்தை இந்தக் கணினியிலேயே சரிபார்த்து, பிறகு நீக்கிவிடும்.",
  "Check screen": "திரையைச் சரிபார்",
  "Replace text in “{name}”?": "“{name}” இல் உள்ள உரையை மாற்றவா?",
  "Choose an option for “{name}”?": "“{name}” க்கு ஒரு விருப்பத்தைத் தேர்வுசெய்யவா?",
  "Inside “{scope}”.": "“{scope}” உள்ளே.",
  "Opensky couldn’t confirm the change. Check the page before continuing.":
    "மாற்றத்தை Opensky உறுதிப்படுத்த முடியவில்லை. தொடரும் முன் பக்கத்தைப் பாருங்கள்.",
  "Open a site first. Type “open browser” followed by its https:// address.":
    "முதலில் ஒரு தளத்தைத் திறக்கவும். “open browser” என்று தட்டச்சு செய்து, அதன் https:// முகவரியை எழுதுங்கள்.",
  "Keep one matching control in view and check its name.":
    "பொருந்தும் ஒரே ஒரு பட்டன் மட்டும் தெரியும்படி வைத்து, அதன் பெயரைப் பாருங்கள்.",
  "The page changed. Check the control and try again.":
    "பக்கம் மாறிவிட்டது. பட்டனைப் பார்த்துவிட்டு மீண்டும் முயலுங்கள்.",
  "Check the browser command. Use one site and one visible control.":
    "உலாவிக் கட்டளையைச் சரிபார்க்கவும். ஒரு தளத்தையும் திரையில் தெரியும் ஒரு பட்டனையும் பயன்படுத்துங்கள்.",
  "Couldn’t open this page. Check the site’s final https:// address.":
    "இந்தப் பக்கத்தைத் திறக்க முடியவில்லை. தளத்தின் இறுதி https:// முகவரியைச் சரிபார்க்கவும்.",
  "Learning · {count}/8": "கற்கிறது · {count}/8",
  "Saved {workflow}": "{workflow} சேமிக்கப்பட்டது",
  "Edit workflow…": "செயல்முறையைத் திருத்து…",
  "Draft discarded. Use up to eight supported steps.":
    "வரைவு நீக்கப்பட்டது. ஆதரிக்கப்படும் எட்டுப் படிகள் வரை பயன்படுத்துங்கள்.",
  "Type workflow learning commands in the bar.":
    "செயல்முறைக் கற்றல் கட்டளைகளைப் பட்டையில் தட்டச்சு செய்யுங்கள்.",
  "Workflow draft discarded.": "செயல்முறை வரைவு நீக்கப்பட்டது.",
  "That name is taken. Change it or press Escape to discard the draft.":
    "அந்தப் பெயர் ஏற்கனவே உள்ளது. பெயரை மாற்றுங்கள், அல்லது வரைவை நீக்க Escape அழுத்துங்கள்.",
  "Couldn’t save the workflow. Check that Opensky can write to its data folder.":
    "செயல்முறையைச் சேமிக்க முடியவில்லை. Opensky தன் தரவுக் கோப்புறையில் எழுத முடிகிறதா என்று பாருங்கள்.",
  "Check the name and steps. Use {{text}} for typing. Escape discards the draft.":
    "பெயரையும் படிகளையும் சரிபார்க்கவும். தட்டச்சுக்கு {{text}} பயன்படுத்துங்கள். Escape வரைவை நீக்கும்.",
  "Type commands, then “review workflow”. Text and clicks become placeholders. Escape discards the draft.":
    "கட்டளைகளைத் தட்டச்சு செய்து, பிறகு “review workflow” என்று எழுதுங்கள். உரைகளும் கிளிக்குகளும் காலியிடங்களாக மாறும். Escape வரைவை நீக்கும்.",
  "Other requests can share your screen with {service}.":
    "மற்ற கோரிக்கைகள் உங்கள் திரையை {service} உடன் பகிரலாம்.",
  "Try a command like “scroll down” first.":
    "முதலில் “scroll down” போன்ற ஒரு கட்டளையை முயன்று பாருங்கள்.",
  "Edit the command above. Enter saves it. Escape discards it.":
    "மேலே உள்ள கட்டளையைத் திருத்துங்கள். Enter சேமிக்கும். Escape நீக்கும்.",
  "Type “review workflow” or “cancel workflow” first.":
    "முதலில் “review workflow” அல்லது “cancel workflow” என்று தட்டச்சு செய்யுங்கள்.",
  "Type “learn workflow” followed by a short name.":
    "“learn workflow” என்று தட்டச்சு செய்து, ஒரு சிறிய பெயரைச் சேர்க்கவும்.",
  "Type browser commands in the bar.":
    "உலாவிக் கட்டளைகளைப் பட்டையில் தட்டச்சு செய்யுங்கள்.",
  Cancelled: "ரத்து செய்யப்பட்டது",
  "Paused · Waiting for a new screen.":
    "இடைநிறுத்தம் · புதிய திரைக்காகக் காத்திருக்கிறது.",
  "Opensky did the first part, but can’t tell if it’s finished. Check the screen, then ask for the next step.":
    "Opensky முதல் பகுதியைச் செய்துவிட்டது. முழுவதும் முடிந்ததா என்று தெரியவில்லை. திரையைப் பார்த்துவிட்டு அடுத்த படியைக் கேளுங்கள்.",
  "Your voice and the screen with the active window go to {service} until you stop.":
    "நீங்கள் நிறுத்தும் வரை உங்கள் குரலும், செயலில் உள்ள சாளரம் இருக்கும் திரையும் {service} க்குச் செல்லும்.",
  "Your voice and the screen with the active window go to {service} until you stop. This can cost money.":
    "நீங்கள் நிறுத்தும் வரை உங்கள் குரலும், செயலில் உள்ள சாளரம் இருக்கும் திரையும் {service} க்குச் செல்லும். இதற்குக் கட்டணம் ஆகலாம்.",
  "Your voice and screen go to {service} until you stop. This can cost money.":
    "நீங்கள் நிறுத்தும் வரை உங்கள் குரலும் திரையும் {service} க்குச் செல்லும். இதற்குக் கட்டணம் ஆகலாம்.",
  "Encrypted on {computer}. Only ever sent to Google. On its free plan, Google may use what you send to improve its products.":
    "{computer} இல் குறியாக்கம் செய்யப்பட்டது. Google க்கு மட்டுமே அனுப்பப்படும். இலவசத் திட்டத்தில், நீங்கள் அனுப்புவதை Google தன் தயாரிப்புகளை மேம்படுத்தப் பயன்படுத்தலாம்.",
  "Checking for updates…": "புதுப்பிப்புகளைத் தேடுகிறது…",
  "Opensky is up to date": "Opensky புதிய பதிப்பில் உள்ளது",
  "You’re running {version}. No newer compatible download is available.":
    "நீங்கள் {version} பயன்படுத்துகிறீர்கள். இதைவிடப் புதிய பொருத்தமான பதிப்பு இல்லை.",
  "Opensky {version} is available": "Opensky {version} வந்துள்ளது",
  "Current version {version}. Download the update now? You’ll choose when to restart.":
    "தற்போதைய பதிப்பு {version}. புதுப்பிப்பை இப்போது பதிவிறக்கவா? எப்போது மறுதொடக்கம் செய்வது என்பதை நீங்களே முடிவு செய்யலாம்.",
  "Current version {version}. Open the release page to update this installation manually.":
    "தற்போதைய பதிப்பு {version}. நீங்களே புதுப்பிக்க, வெளியீட்டுப் பக்கத்தைத் திறக்கவும்.",
  "Update downloaded": "புதுப்பிப்பு பதிவிறங்கியது",
  "Stop what Opensky is doing, then check for updates again to restart.":
    "Opensky செய்வதை நிறுத்திவிட்டு, மறுதொடக்கம் செய்ய மீண்டும் புதுப்பிப்புகளைத் தேடுங்கள்.",
  "Opensky {version} is ready": "Opensky {version} தயார்",
  "A session is active": "ஓர் அமர்வு நடந்துகொண்டிருக்கிறது",
  "Stop the session before restarting.":
    "மறுதொடக்கம் செய்யும் முன் அமர்வை நிறுத்துங்கள்.",
  "Couldn’t complete the update": "புதுப்பிப்பை முடிக்க முடியவில்லை",
  "Check your connection or download a release from GitHub.":
    "இணைய இணைப்பைச் சரிபார்க்கவும், அல்லது GitHub இலிருந்து ஒரு பதிப்பைப் பதிவிறக்கவும்.",
  "Download update": "புதுப்பிப்பைப் பதிவிறக்கு",
  "View release": "வெளியீட்டைப் பார்",
  "View releases": "வெளியீடுகளைப் பார்",
  "ChatGPT isn’t connected yet": "ChatGPT இன்னும் இணைக்கப்படவில்லை",
  "Nothing has changed. You can try again or choose another way.":
    "எதுவும் மாறவில்லை. மீண்டும் முயலலாம், அல்லது வேறு வழியைத் தேர்வுசெய்யலாம்.",
  "Sign in": "உள்நுழை",
  "Choose another way": "வேறு வழியைத் தேர்வுசெய்",
  "Add the ChatGPT connector": "ChatGPT இணைப்பியைச் சேர்",
  "A small helper from OpenAI": "OpenAI வழங்கும் ஒரு சிறிய உதவி நிரல்",
  "Opens in your browser": "உங்கள் உலாவியில் திறக்கும்",
  "Pick the best model on your plan": "உங்கள் திட்டத்தில் உள்ள சிறந்த மாடலைத் தேர்வுசெய்",
  "Needs to see the screen and answer quickly":
    "திரையைப் பார்க்கவும், வேகமாகப் பதிலளிக்கவும் வேண்டும்",
  "Connecting ChatGPT": "ChatGPT இணைக்கப்படுகிறது",
  "Opensky handles each of these for you.":
    "இவை ஒவ்வொன்றையும் Opensky உங்களுக்காகச் செய்யும்.",
  "{done} of {total} MB": "{total} MB இல் {done}",
  "{done} of {total} GB": "{total} GB இல் {done}",
  Added: "சேர்க்கப்பட்டது",
  "ChatGPT is ready": "ChatGPT தயார்",
  "Opensky picked {model}. You can change it in Settings.":
    "Opensky {model} ஐத் தேர்ந்தெடுத்தது. அமைப்புகளில் இதை மாற்றலாம்.",
  "Enough memory": "போதுமான நினைவகம்",
  "Enough storage": "போதுமான சேமிப்பிடம்",
  "Good at questions and simple steps. ChatGPT does better at longer tasks.":
    "கேள்விகளுக்கும் எளிய படிகளுக்கும் நல்லது. நீண்ட வேலைகளுக்கு ChatGPT சிறந்தது.",
  Download: "பதிவிறக்கு",
  "Private on {computer}": "{computer} இல் தனிப்பட்டதாக இருக்கும்",
  "Your screen and voice stay here. Works offline once downloaded.":
    "உங்கள் திரையும் குரலும் இங்கேயே இருக்கும். பதிவிறக்கிய பிறகு இணையம் இல்லாமலும் வேலை செய்யும்.",
  "Needs {size} GB": "{size} GB தேவை",
  "Needs {size} GB free": "{size} GB காலியிடம் தேவை",
  "Free {size} GB, then check again":
    "{size} GB இடத்தைக் காலி செய்து, மீண்டும் சரிபார்க்கவும்",
  "{size} GB free": "{size} GB காலியாக உள்ளது",
  "Continue while it downloads": "பதிவிறங்கும்போதே தொடரவும்",
  Checking: "சரிபார்க்கிறது",
  "The download stopped. What’s here is kept. Check your internet connection, then carry on.":
    "பதிவிறக்கம் நின்றுவிட்டது. இதுவரை வந்தது பாதுகாப்பாக உள்ளது. இணைய இணைப்பைச் சரிபார்த்துத் தொடரவும்.",
  "Opensky couldn’t verify the server’s certificate. Check this computer’s clock, or ask whoever runs your network.":
    "சேவையகத்தின் சான்றிதழை Opensky சரிபார்க்க முடியவில்லை. இந்தக் கணினியின் கடிகாரத்தைப் பாருங்கள், அல்லது உங்கள் பிணைய நிர்வாகியைக் கேளுங்கள்.",
  "Check again": "மீண்டும் சரிபார்",
  Resume: "தொடர்",
  "This needs the Opensky app for macOS or Windows. Connect Ollama or another server instead.":
    "இதற்கு macOS அல்லது Windows க்கான Opensky செயலி தேவை. அதற்குப் பதில் Ollama அல்லது வேறு சேவையகத்தை இணைக்கவும்.",
  "This model needs more memory than {computer} has. ChatGPT or an API key works well here.":
    "இந்த மாடலுக்கு {computer} இல் உள்ளதைவிட அதிக நினைவகம் தேவை. இங்கே ChatGPT அல்லது API சாவி நன்றாக வேலை செய்யும்.",
  "Paste a key": "ஒரு சாவியை ஒட்டவும்",
  "Checking…": "சரிபார்க்கிறது…",
  "Not accepted": "ஏற்கப்படவில்லை",
  "Encrypted on {computer}. Only ever sent to {service}, never to Opensky.":
    "{computer} இல் குறியாக்கம் செய்யப்பட்டது. {service} க்கு மட்டுமே அனுப்பப்படும், Opensky க்கு ஒருபோதும் அனுப்பப்படாது.",
  "Encrypted on {computer}. Only ever sent to the service it belongs to.":
    "{computer} இல் குறியாக்கம் செய்யப்பட்டது. அதற்குரிய சேவைக்கு மட்டுமே அனுப்பப்படும்.",
  "A few services use keys like this. Which one is yours from?":
    "சில சேவைகள் இதுபோன்ற சாவிகளைப் பயன்படுத்துகின்றன. உங்களுடையது எந்தச் சேவை?",
  "Opensky doesn’t recognize this key. It works with keys from":
    "இந்தச் சாவியை Opensky அடையாளம் காணவில்லை. இவற்றின் சாவிகள் வேலை செய்யும்:",
  "Works with keys from these. Choose one to get a key.":
    "இவற்றின் சாவிகள் வேலை செய்யும். ஒரு சாவியைப் பெற ஒன்றைத் தேர்வுசெய்யுங்கள்.",
  "Paste your API key": "உங்கள் API சாவியை ஒட்டவும்",
  "Opensky works out who it’s from and suggests a model. You’ll find more in Settings.":
    "அது எந்தச் சேவையுடையது என்று Opensky கண்டுபிடித்து, ஒரு மாடலைப் பரிந்துரைக்கும். அமைப்புகளில் மேலும் உள்ளன.",
  "Server address": "சேவையக முகவரி",
  "Key, only if your server needs one":
    "சாவி, உங்கள் சேவையகத்துக்குத் தேவைப்பட்டால் மட்டும்",
  Connect: "இணை",
  "This address isn’t encrypted. Fine at home, but others on a shared network could see what’s sent.":
    "இந்த முகவரி குறியாக்கம் செய்யப்படவில்லை. வீட்டில் பரவாயில்லை, ஆனால் பொதுப் பிணையத்தில் மற்றவர்கள் அனுப்பப்படுவதைப் பார்க்கலாம்.",
  "Your screen and requests go only to this address. Voice stays on {computer}.":
    "உங்கள் திரையும் கோரிக்கைகளும் இந்த முகவரிக்கு மட்டுமே செல்லும். குரல் {computer} இலேயே இருக்கும்.",
  Connecting: "இணைக்கிறது",
  Testing: "சோதிக்கிறது",
  Connected: "இணைக்கப்பட்டது",
  "Can see your screen. Passed a quick test.":
    "உங்கள் திரையைப் பார்க்க முடியும். ஒரு சிறு சோதனையில் தேர்ச்சி பெற்றது.",
  "Can’t see pictures, so it can’t help on screen.":
    "படங்களைப் பார்க்க முடியாது, எனவே திரையில் உதவ முடியாது.",
  "Not tested yet.": "இன்னும் சோதிக்கப்படவில்லை.",
  "No answer from this address.": "இந்த முகவரியிலிருந்து பதில் இல்லை.",
  "No answer": "பதில் இல்லை",
  "Not connected": "இணைக்கப்படவில்லை",
  "Nothing answered there. Check that the server is on, allows connections from other computers, and is on the same network.":
    "அங்கிருந்து பதில் இல்லை. சேவையகம் இயங்குகிறதா, மற்ற கணினிகளை அனுமதிக்கிறதா, அதே பிணையத்தில் உள்ளதா என்று பாருங்கள்.",
  "Anything that speaks the OpenAI API works, like Ollama, LM Studio or vLLM.":
    "OpenAI API முறையில் இயங்கும் எதுவும் வேலை செய்யும்: Ollama, LM Studio அல்லது vLLM போன்றவை.",
  "Off. Opensky can explain and point, but can’t click.":
    "நிறுத்தப்பட்டுள்ளது. Opensky விளக்கவும் காட்டவும் முடியும், ஆனால் கிளிக் செய்ய முடியாது.",
  "Off. Opensky can’t find things on your screen.":
    "நிறுத்தப்பட்டுள்ளது. உங்கள் திரையில் உள்ளவற்றை Opensky கண்டுபிடிக்க முடியாது.",
  "Continue for now": "இப்போதைக்குத் தொடர்",
  "Open System Settings": "கணினி அமைப்புகளைத் திற",
  "Choose a screen": "ஒரு திரையைத் தேர்வுசெய்",
  "Screen to share until you quit": "வெளியேறும் வரை பகிர வேண்டிய திரை",
  "Main screen": "முதன்மைத் திரை",
  "The screen I’m using": "நான் பயன்படுத்தும் திரை",
  "Follows the window you work in": "நீங்கள் வேலை செய்யும் சாளரத்தைப் பின்தொடரும்",
  "Screen {number}": "திரை {number}",
  "Choose a screen in Settings → More.":
    "அமைப்புகள் → மேலும் என்பதில் ஒரு திரையைத் தேர்வுசெய்யுங்கள்.",
  "Paused · Click the window on the shared screen, then carry on.":
    "இடைநிறுத்தம் · பகிரப்பட்ட திரையில் உள்ள சாளரத்தைக் கிளிக் செய்துவிட்டுத் தொடரவும்.",
  "Click the window you want to use, then choose Carry on.":
    "நீங்கள் பயன்படுத்த விரும்பும் சாளரத்தைக் கிளிக் செய்து, பிறகு “தொடர்ந்து செய்” என்பதைத் தேர்வுசெய்யுங்கள்.",
  "Click the window you want to use on {screen}, then choose Carry on.":
    "{screen} இல் நீங்கள் பயன்படுத்த விரும்பும் சாளரத்தைக் கிளிக் செய்து, பிறகு “தொடர்ந்து செய்” என்பதைத் தேர்வுசெய்யுங்கள்.",
  "Open it from the tray": "அறிவிப்புப் பகுதியிலிருந்து திறக்கவும்",
  "Open it from the menu bar": "மெனு பட்டையிலிருந்து திறக்கவும்",
  "Other apps already use the usual shortcuts. You can choose your own keys in Settings.":
    "வழக்கமான குறுக்குவழிகளை மற்ற செயலிகள் ஏற்கனவே பயன்படுத்துகின்றன. அமைப்புகளில் உங்கள் சொந்த விசைகளைத் தேர்வுசெய்யலாம்.",
  "Call it from anywhere": "எங்கிருந்தும் அழையுங்கள்",
  "Press {keys} together.": "{keys} விசைகளைச் சேர்த்து அழுத்துங்கள்.",
  "Try it for real": "நேரடியாக முயன்று பாருங்கள்",
  "Press Shift+Tab for {button}.": "{button} க்கு Shift+Tab அழுத்துங்கள்.",
  "Follow the panel on your desktop.": "உங்கள் திரையில் உள்ள பலகத்தைப் பின்பற்றுங்கள்.",
  "Voice through {service}": "குரல் {service} வழியாக",
  "Voice on {computer}": "குரல் {computer} இல்",
  "Voice is off.": "குரல் நிறுத்தப்பட்டுள்ளது.",
  "No AI yet.": "இன்னும் AI இல்லை.",
  "Screen access": "திரை அனுமதி",
  "Screen access is off.": "திரை அனுமதி நிறுத்தப்பட்டுள்ளது.",
  "Opensky is ready": "Opensky தயார்",
  "Press {keys} whenever you need it. It’s also in your menu bar and Dock.":
    "தேவைப்படும்போது {keys} அழுத்துங்கள். மெனு பட்டையிலும் Dock இலும் இது இருக்கும்.",
  "Press {keys} whenever you need it. It’s also in your tray and taskbar.":
    "தேவைப்படும்போது {keys} அழுத்துங்கள். அறிவிப்புப் பகுதியிலும் பணிப்பட்டையிலும் இது இருக்கும்.",
  "Open it from the tray whenever you need it.":
    "தேவைப்படும்போது அறிவிப்புப் பகுதியிலிருந்து திறக்கவும்.",
  "Open it from the menu bar whenever you need it.":
    "தேவைப்படும்போது மெனு பட்டையிலிருந்து திறக்கவும்.",
  "Start using Opensky": "Opensky பயன்படுத்தத் தொடங்கு",
  "Voice couldn’t start. You can skip this and type, then try again later.":
    "குரல் தொடங்கவில்லை. இதைத் தவிர்த்துத் தட்டச்சு செய்து, பிறகு மீண்டும் முயலலாம்.",
  "Heard {words}. Now try {phrase}.":
    "{words} என்று கேட்டது. இப்போது {phrase} என்று சொல்லிப் பாருங்கள்.",
  "It heard you": "உங்கள் குரல் கேட்டது",
  "That happened on {computer}. The sound was never saved or sent.":
    "இது {computer} இலேயே நடந்தது. ஒலி சேமிக்கப்படவோ அனுப்பப்படவோ இல்லை.",
  "There it is": "இதோ வந்துவிட்டது",
  "Same keys to hide it. You can pick a different shortcut in Settings.":
    "மறைக்கவும் அதே விசைகள்தான். அமைப்புகளில் வேறு குறுக்குவழியைத் தேர்வுசெய்யலாம்.",
  "No answer, so Opensky stopped": "பதில் வராததால் Opensky நிறுத்தியது",
  Stopped: "நிறுத்தப்பட்டது",
  "Opensky waits 24 seconds, then cancels to be safe.":
    "Opensky 24 வினாடிகள் காத்திருந்து, பாதுகாப்புக்காக ரத்து செய்யும்.",
  "Everything is still as it was, in case you cancelled by accident.":
    "தவறுதலாக ரத்து செய்திருந்தாலும், எல்லாம் முன்பு இருந்தபடியே உள்ளது.",
  Discard: "கைவிடு",
  "Ask me again": "மீண்டும் கேள்",
  "Did that work?": "அது வேலை செய்ததா?",
  "Opensky couldn’t confirm the result. It stopped to avoid a second click.":
    "முடிவை Opensky உறுதிப்படுத்த முடியவில்லை. இரண்டாவது கிளிக்கைத் தவிர்க்க நிறுத்தியது.",
  "Look again": "மீண்டும் பார்",
  "Getting Opensky {version}": "Opensky {version} பெறப்படுகிறது",
  "It restarts in a few seconds and keeps your settings.":
    "சில வினாடிகளில் மறுதொடக்கம் ஆகும். உங்கள் அமைப்புகள் அப்படியே இருக்கும்.",
  Restart: "மறுதொடக்கம் செய்",
  "Setup isn’t finished": "அமைப்பு இன்னும் முடியவில்லை",
  "Some access is off": "சில அனுமதிகள் நிறுத்தப்பட்டுள்ளன",
  "Moving the mouse": "சுட்டியை நகர்த்துகிறது",
  Clicking: "கிளிக் செய்கிறது",
  Typing: "தட்டச்சு செய்கிறது",
  "Pressing keys": "விசைகளை அழுத்துகிறது",
  Scrolling: "உருட்டுகிறது",
  "Taking a screenshot": "திரைப்பிடிப்பு எடுக்கிறது",
  Recording: "பதிவு செய்கிறது",
  Thinking: "யோசிக்கிறது",
  "Checking the result": "முடிவைச் சரிபார்க்கிறது",
  "Connecting to ChatGPT": "ChatGPT உடன் இணைக்கிறது",
  "There isn’t enough free space for the ChatGPT connector.":
    "ChatGPT இணைப்பிக்குப் போதுமான காலியிடம் இல்லை.",
  "The ChatGPT connector didn’t arrive intact, so Opensky threw it away. Try again.":
    "ChatGPT இணைப்பி முழுமையாக வரவில்லை, எனவே Opensky அதை நீக்கிவிட்டது. மீண்டும் முயலுங்கள்.",
  "The ChatGPT connector couldn’t be downloaded. Check your internet connection.":
    "ChatGPT இணைப்பியைப் பதிவிறக்க முடியவில்லை. இணைய இணைப்பைச் சரிபார்க்கவும்.",
  "Sign-in timed out. Try again.": "உள்நுழைவு நேரம் முடிந்தது. மீண்டும் முயலுங்கள்.",
  "Sign-in was cancelled.": "உள்நுழைவு ரத்து செய்யப்பட்டது.",
  "Sign-in cancelled.": "உள்நுழைவு ரத்து.",
  "Turn on Voice first.": "முதலில் குரலை இயக்குங்கள்.",
  "That setting couldn’t be changed.": "அந்த அமைப்பை மாற்ற முடியவில்லை.",
  "Opensky couldn’t see the screen.": "Opensky திரையைப் பார்க்க முடியவில்லை.",
  "Opensky couldn’t see the screen. Check screen capture in Windows Settings.":
    "Opensky திரையைப் பார்க்க முடியவில்லை. Windows அமைப்புகளில் திரைப் பிடிப்பைச் சரிபார்க்கவும்.",
  "Opensky can’t turn this language into text on this computer yet. Type instead, or choose another language.":
    "இந்த மொழியை இந்தக் கணினியில் உரையாக மாற்ற Opensky இன்னும் முடியாது. தட்டச்சு செய்யுங்கள், அல்லது வேறு மொழியைத் தேர்வுசெய்யுங்கள்.",
  "Your plan has no model that can see the screen yet.":
    "உங்கள் திட்டத்தில் திரையைப் பார்க்கக்கூடிய மாடல் இன்னும் இல்லை.",
  "None of its models can see pictures. Load one that can, or type its name.":
    "இதன் எந்த மாடலும் படங்களைப் பார்க்க முடியாது. பார்க்கக்கூடிய ஒன்றை ஏற்றுங்கள், அல்லது அதன் பெயரைத் தட்டச்சு செய்யுங்கள்.",
  "Couldn’t reach {service}. Check your internet connection, then try again.":
    "{service} ஐ அடைய முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள்.",
  "{service} didn’t accept this key. Copy the whole key and try again.":
    "{service} இந்தச் சாவியை ஏற்கவில்லை. முழுச் சாவியையும் நகலெடுத்து மீண்டும் முயலுங்கள்.",
  "{service} accepted the key, but the account is out of credit or over its limit.":
    "{service} சாவியை ஏற்றது, ஆனால் கணக்கில் இருப்பு இல்லை அல்லது வரம்பு தாண்டிவிட்டது.",
  "{service} isn’t answering. Try again soon.":
    "{service} பதிலளிக்கவில்லை. சிறிது நேரத்தில் மீண்டும் முயலுங்கள்.",
  "{service} didn’t accept the request. Check your access or try again.":
    "{service} கோரிக்கையை ஏற்கவில்லை. உங்கள் அனுமதியைச் சரிபார்க்கவும் அல்லது மீண்டும் முயலவும்.",
  "This key can’t use that model. Choose another one.":
    "இந்தச் சாவியால் அந்த மாடலைப் பயன்படுத்த முடியாது. வேறொன்றைத் தேர்வுசெய்யுங்கள்.",
  "This server needs a key, or didn’t accept the one you entered.":
    "இந்தச் சேவையகத்துக்கு ஒரு சாவி தேவை, அல்லது நீங்கள் கொடுத்ததை அது ஏற்கவில்லை.",
  "This server didn’t list any models. Load one, or type its name.":
    "இந்தச் சேவையகம் எந்த மாடலையும் காட்டவில்லை. ஒன்றை ஏற்றுங்கள், அல்லது அதன் பெயரைத் தட்டச்சு செய்யுங்கள்.",
  "Model name, if it isn’t listed": "மாடல் பெயர், பட்டியலில் இல்லையென்றால்",
  "The server didn’t accept “{name}”. Check the name.":
    "சேவையகம் “{name}” ஐ ஏற்கவில்லை. பெயரைச் சரிபார்க்கவும்.",
  "“{name}” didn’t give a usable answer. Check the name, or try another model.":
    "“{name}” பயன்படுத்தக்கூடிய பதிலைத் தரவில்லை. பெயரைச் சரிபார்க்கவும், அல்லது வேறு மாடலை முயலவும்.",
  "That model name can’t be used.": "அந்த மாடல் பெயரைப் பயன்படுத்த முடியாது.",
  "It answers, but may not see pictures.":
    "பதிலளிக்கிறது, ஆனால் படங்களைப் பார்க்க முடியாமல் இருக்கலாம்.",
  "Sees your screen well, and answers quickly.":
    "உங்கள் திரையை நன்றாகப் பார்க்கும், வேகமாகப் பதிலளிக்கும்.",
  "Sees your screen well. Billed separately from ChatGPT.":
    "உங்கள் திரையை நன்றாகப் பார்க்கும். ChatGPT இலிருந்து தனியாகக் கட்டணம்.",
  "Better at long tasks. Costs more.": "நீண்ட வேலைகளுக்குச் சிறந்தது. கட்டணம் அதிகம்.",
  "Hears you directly, so your voice goes to OpenAI.":
    "நேரடியாகக் கேட்கும், எனவே உங்கள் குரல் OpenAI க்குச் செல்லும்.",
  "Follows along live. Your voice and screen go to Google.":
    "நேரலையாகப் பின்தொடரும். உங்கள் குரலும் திரையும் Google க்குச் செல்லும்.",
  "The earlier version. Also hears you directly.":
    "முந்தைய பதிப்பு. இதுவும் உங்களை நேரடியாகக் கேட்கும்.",
  "Your voice stays on this computer.": "உங்கள் குரல் இந்தக் கணினியிலேயே இருக்கும்.",
  "Anthropic’s small, quick model.": "Anthropic இன் சிறிய, வேகமான மாடல்.",
  "Google’s quick model.": "Google இன் வேகமான மாடல்.",
  "Your voice and screen go to OpenRouter and Google.":
    "உங்கள் குரலும் திரையும் OpenRouter மற்றும் Google க்குச் செல்லும்.",
  "Quick, and sees your screen well.": "வேகமானது, உங்கள் திரையை நன்றாகப் பார்க்கும்.",
  "Better at long tasks. Uses more of your plan.":
    "நீண்ட வேலைகளுக்குச் சிறந்தது. உங்கள் திட்டத்தை அதிகம் பயன்படுத்தும்.",
  "The most capable. Uses the most of your plan.":
    "மிகவும் திறமையானது. உங்கள் திட்டத்தை மிக அதிகம் பயன்படுத்தும்.",
  "Your server": "உங்கள் சேவையகம்",
  "On-device AI": "கணினியிலேயே இயங்கும் AI",
  "Use another AI": "வேறு AI பயன்படுத்து",
  "Opensky can’t hear you": "Opensky க்கு உங்கள் குரல் கேட்கவில்லை",
  "Check that the microphone is on and that Opensky may use it. You can still type.":
    "மைக்ரோஃபோன் இயங்குகிறதா, Opensky க்கு அனுமதி உள்ளதா என்று பாருங்கள். தட்டச்சும் செய்யலாம்.",
  "Opensky isn’t allowed to click": "கிளிக் செய்ய Opensky க்கு அனுமதி இல்லை",
  "Turn on “Click and type” and Opensky will finish this for you.":
    "“கிளிக் மற்றும் தட்டச்சு” என்பதை இயக்குங்கள், Opensky இதை முடித்துத் தரும்.",
  "Windows blocked this step": "இந்தப் படியை Windows தடுத்தது",
  "This can happen in apps running as administrator. Check the result and finish this step before you carry on.":
    "நிர்வாகியாக இயங்கும் செயலிகளில் இது நடக்கலாம். முடிவைப் பார்த்து, இந்தப் படியை நீங்களே முடித்துவிட்டுத் தொடரவும்.",
  "ChatGPT needs a newer connector": "ChatGPT க்குப் புதிய இணைப்பி தேவை",
  "The one on {computer} is too old for this model. Opensky adds its own and leaves yours as it is.":
    "{computer} இல் உள்ளது இந்த மாடலுக்கு மிகப் பழையது. Opensky தனக்கானதைச் சேர்க்கும், உங்களுடையதை மாற்றாது.",
  "Add it": "சேர்",
  "This model needs a newer ChatGPT connector. Press Switch, then ChatGPT, and Opensky adds it.":
    "இந்த மாடலுக்குப் புதிய ChatGPT இணைப்பி தேவை. “மாற்று” அழுத்தி, பிறகு ChatGPT ஐத் தேர்வுசெய்யுங்கள். Opensky அதைச் சேர்க்கும்.",
  "ChatGPT needs you to sign in": "நீங்கள் ChatGPT இல் உள்நுழைய வேண்டும்",
  "Sign in to carry on. Your settings are still here.":
    "தொடர உள்நுழையுங்கள். உங்கள் அமைப்புகள் அப்படியே உள்ளன.",
  "You’ve reached your {service} limit": "உங்கள் {service} வரம்பை எட்டிவிட்டீர்கள்",
  "It comes back when your plan resets. Quick commands still work.":
    "உங்கள் திட்டம் புதுப்பிக்கப்படும்போது மீண்டும் கிடைக்கும். விரைவுக் கட்டளைகள் இப்போதும் வேலை செய்யும்.",
  "Your server reached its limit": "உங்கள் சேவையகம் அதன் வரம்பை எட்டியது",
  "Check your credit there, or try again soon. Quick commands still work.":
    "அங்கே உங்கள் இருப்பைப் பாருங்கள், அல்லது சிறிது நேரத்தில் முயலுங்கள். விரைவுக் கட்டளைகள் இப்போதும் வேலை செய்யும்.",
  "Check your credit with {service}, or try again soon. Quick commands still work.":
    "{service} இல் உங்கள் இருப்பைப் பாருங்கள், அல்லது சிறிது நேரத்தில் முயலுங்கள். விரைவுக் கட்டளைகள் இப்போதும் வேலை செய்யும்.",
  "{service} didn’t accept your key": "{service} உங்கள் சாவியை ஏற்கவில்லை",
  "It may have been deleted or replaced. Paste a new one to carry on.":
    "அது நீக்கப்பட்டிருக்கலாம் அல்லது மாற்றப்பட்டிருக்கலாம். தொடரப் புதிய சாவியை ஒட்டவும்.",
  "Paste a new key": "புதிய சாவியை ஒட்டு",
  "Can’t reach {service}": "{service} ஐ அடைய முடியவில்லை",
  "Check your internet connection. Quick commands like “Scroll down” still work.":
    "இணைய இணைப்பைச் சரிபார்க்கவும். “Scroll down” போன்ற விரைவுக் கட்டளைகள் இப்போதும் வேலை செய்யும்.",
  "The AI sent something Opensky can’t use. Try again, or use another AI.":
    "AI அனுப்பியதை Opensky பயன்படுத்த முடியாது. மீண்டும் முயலுங்கள், அல்லது வேறு AI பயன்படுத்துங்கள்.",
  "Opensky can’t do one of these steps. Say it another way, or use another AI.":
    "இந்தப் படிகளில் ஒன்றை Opensky செய்ய முடியாது. வேறு விதமாகச் சொல்லுங்கள், அல்லது வேறு AI பயன்படுத்துங்கள்.",
  "Your server isn’t answering": "உங்கள் சேவையகம் பதிலளிக்கவில்லை",
  "Check that {service} is open on {computer}.":
    "{computer} இல் {service} திறந்துள்ளதா என்று பாருங்கள்.",
  "Check that it’s on and on the same network as {computer}.":
    "அது இயங்குகிறதா, {computer} உள்ள அதே பிணையத்தில் உள்ளதா என்று பாருங்கள்.",
  "The model isn’t here yet": "மாடல் இன்னும் வரவில்லை",
  "The download needs to finish first. Quick commands already work.":
    "முதலில் பதிவிறக்கம் முடிய வேண்டும். விரைவுக் கட்டளைகள் இப்போதே வேலை செய்யும்.",
  "Open the download": "பதிவிறக்கத்தைத் திற",
  "The model on {computer} stopped": "{computer} இல் உள்ள மாடல் நின்றுவிட்டது",
  "Closing other large apps can help. Quick commands still work.":
    "மற்ற பெரிய செயலிகளை மூடுவது உதவலாம். விரைவுக் கட்டளைகள் இப்போதும் வேலை செய்யும்.",
  "Not sent": "அனுப்பப்படவில்லை",
  "Not paid": "பணம் செலுத்தப்படவில்லை",
  "Nothing deleted": "எதுவும் நீக்கப்படவில்லை",
  "Nothing moved": "எதுவும் நகர்த்தப்படவில்லை",
  "Not recorded": "பதிவு செய்யப்படவில்லை",
  "Not run": "இயக்கப்படவில்லை",
  "“Turn on dark mode”": "“இருண்ட பயன்முறையை இயக்கு”",
  "Turn on dark mode": "இருண்ட பயன்முறையை இயக்கு",
  "Dark mode is on": "இருண்ட பயன்முறை இயக்கப்பட்டது",
  "Changes a setting without the hunt.": "தேடாமலேயே ஓர் அமைப்பை மாற்றும்.",
  "“Where do I turn on captions?”": "“வசன வரிகளை எங்கே இயக்குவது?”",
  "Points to it on your screen.": "உங்கள் திரையில் அதைச் சுட்டிக்காட்டும்.",
  "“Where did I go over budget?”": "“எங்கே அதிகம் செலவு செய்தேன்?”",
  "Where did I go over budget?": "எங்கே அதிகம் செலவு செய்தேன்?",
  "Groceries and eating out": "மளிகையும் வெளியே சாப்பிட்டதும்",
  "Reads the sheet in front of you and explains it.":
    "உங்கள் முன் உள்ள அட்டவணையைப் படித்து விளக்கும்.",
  "“Put my screenshots in a folder”": "“திரைப்பிடிப்புகளை அடுக்கு”",
  "Put my screenshots in a folder": "திரைப்பிடிப்புகளை அடுக்கு",
  "Moved 9 screenshots": "9 திரைப்பிடிப்புகள் நகர்த்தப்பட்டன",
  "Tidies up, and checks before it moves anything.":
    "ஒழுங்குபடுத்தும், எதையும் நகர்த்தும் முன் கேட்கும்.",
  "“Fill in this form from the PDF”": "“PDF இலிருந்து இந்தப் படிவத்தை நிரப்பு”",
  "Copies details from one window to another.":
    "ஒரு சாளரத்திலிருந்து மற்றொன்றுக்கு விவரங்களை நகலெடுக்கும்.",
  "“What does this error mean?”": "“இந்தப் பிழையின் அர்த்தம் என்ன?”",
  "Tells you in plain words, and what to do next.":
    "எளிய சொற்களில் விளக்கி, அடுத்து என்ன செய்வது என்று சொல்லும்.",
  "You’re in control": "கட்டுப்பாடு உங்களிடமே",
  "Say or press Stop at any time to end what Opensky is doing.":
    "Opensky செய்வதை முடிக்க, எப்போது வேண்டுமானாலும் “நிறுத்து” என்று சொல்லுங்கள் அல்லது அழுத்துங்கள்.",
  "Some access is still off": "சில அனுமதிகள் இன்னும் நிறுத்தப்பட்டுள்ளன",
  "You can turn it on now, or carry on and do it later.":
    "இப்போதே இயக்கலாம், அல்லது தொடர்ந்து பிறகு செய்யலாம்.",
  "Let Opensky help on screen": "திரையில் உதவ Opensky ஐ அனுமதியுங்கள்",
  "macOS asks you to allow two things. Drag Opensky into each list and you’re done.":
    "macOS இரண்டு அனுமதிகளைக் கேட்கும். ஒவ்வொரு பட்டியலிலும் Opensky ஐ இழுத்துவிட்டால் போதும்.",
  "Your desktop asks once. Pick a screen, turn on remote interaction, then press Share.":
    "உங்கள் கணினி ஒருமுறை கேட்கும். ஒரு திரையைத் தேர்வுசெய்து, தொலைக் கட்டுப்பாட்டை இயக்கி, Share அழுத்துங்கள்.",
  "This one happens on your real computer, and it’s easy to undo.":
    "இது உங்கள் உண்மையான கணினியில் நடக்கும், எளிதாகப் பழையபடி மாற்றலாம்.",
  "Ask to switch it back whenever you like.":
    "விரும்பும்போது பழையபடி மாற்றச் சொல்லுங்கள்.",
  "How do I make text bigger?": "எழுத்தை எப்படிப் பெரிதாக்குவது?",
  "Ask how, and it shows you where to click.":
    "எப்படி என்று கேளுங்கள், எங்கே கிளிக் செய்வது என்று காட்டும்.",
  "Click it yourself, or ask Opensky to do it.":
    "நீங்களே கிளிக் செய்யுங்கள், அல்லது Opensky ஐச் செய்யச் சொல்லுங்கள்.",
  "Before it moves, sends or buys anything, it checks with you.":
    "எதையும் நகர்த்தும், அனுப்பும் அல்லது வாங்கும் முன் உங்களிடம் கேட்கும்.",
  "That’s all it takes": "அவ்வளவுதான்",
  "Opensky always asks before a step like that.":
    "அத்தகைய படிக்கு முன் Opensky எப்போதும் கேட்கும்.",
  "Menu bar": "மெனு பட்டை",
  Dock: "Dock",
  Tray: "அறிவிப்புப் பகுதி",
  Taskbar: "பணிப்பட்டை",
  "Any page": "எந்தப் பக்கமும்",
  "Any app": "எந்தச் செயலியும்",
  "Any keys": "எந்த விசையும்",
  "Where you’re typing": "நீங்கள் எழுதும் இடத்தில்",
  "Then “Click 6”": "பிறகு “Click 6”",
  "To the clipboard": "கிளிப்போர்டுக்கு",
  "Seconds of video": "வினாடிகள் வீடியோ",
  "The local model isn’t part of this version of Opensky.":
    "Opensky இன் இந்தப் பதிப்பில் உள்ளூர் மாடல் இல்லை.",
  "I couldn’t locate that control.": "அந்தப் பட்டனைக் கண்டுபிடிக்க முடியவில்லை.",
  "Ask a follow-up…": "மேலும் கேளுங்கள்…",
  Send: "அனுப்பு",
  "That didn’t work": "அது வேலை செய்யவில்லை",
  OK: "சரி",
  "Recording, {now} of {total}": "பதிவு செய்கிறது, {total} இல் {now}",
  Answer: "பதில்",
  Answering: "பதிலளிக்கிறது",
  "Press + below the list, then choose Opensky. Finder shows where it is.":
    "பட்டியலின் கீழே + அழுத்தி, Opensky ஐத் தேர்வுசெய்யுங்கள். அது எங்கே உள்ளது என்று Finder காட்டும்.",
  "Drag Opensky into the list": "Opensky ஐப் பட்டியலுக்குள் இழுக்கவும்",
  "This turns on “Click and type”. Your Mac may ask for Touch ID.":
    "இது “கிளிக் மற்றும் தட்டச்சு” ஐ இயக்கும். உங்கள் Mac Touch ID கேட்கலாம்.",
  "This turns on “See your screen”. If your Mac offers “Quit & Reopen”, choose it.":
    "இது “உங்கள் திரையைப் பார்” ஐ இயக்கும். உங்கள் Mac “Quit & Reopen” காட்டினால், அதைத் தேர்வுசெய்யுங்கள்.",
  "Not now": "இப்போது வேண்டாம்",
  "Add Opensky to the list": "Opensky ஐப் பட்டியலில் சேர்",
  "A key is still held down. Press Ctrl, Shift and Alt once, then choose Carry on.":
    "ஒரு விசை இன்னும் அழுத்தப்பட்டுள்ளது. Ctrl, Shift, Alt ஐ ஒருமுறை அழுத்தி, பிறகு “தொடர்ந்து செய்” என்பதைத் தேர்வுசெய்யுங்கள்.",
  "Paused. You took over.": "இடைநிறுத்தம். கட்டுப்பாட்டை நீங்கள் எடுத்தீர்கள்.",
  Paused: "இடைநிறுத்தம்",
  "Carry on": "தொடர்ந்து செய்",
  Later: "பிறகு",
  "You can keep working.": "நீங்கள் தொடர்ந்து வேலை செய்யலாம்.",
  "Opensky asks again": "Opensky மீண்டும் கேட்கும்",
  "Opensky asks less now": "Opensky இனி குறைவாகக் கேட்கும்",
  "It checks with you only when it matters, like before paying or deleting. You can go back to approving every step.":
    "பணம் செலுத்துதல், நீக்குதல் போன்ற முக்கியமானவற்றுக்கு மட்டும் கேட்கும். மீண்டும் ஒவ்வொரு படியையும் அனுமதிக்கும் முறைக்கு மாறலாம்.",
  "You switched AI, so it checks with you before anything that matters.":
    "நீங்கள் AI ஐ மாற்றிவிட்டீர்கள், எனவே முக்கியமான எதற்கும் முன் கேட்கும்.",
  Change: "மாற்று",
  Ready: "தயார்",
  "Finish setup": "அமைப்பை முடி",
  "Turn on microphone": "மைக்ரோஃபோனை இயக்கு",
  "Turn on access": "அனுமதியை இயக்கு",
  "Stopped. Press Esc again to hide.":
    "நிறுத்தப்பட்டது. மறைக்க மீண்டும் Esc அழுத்துங்கள்.",
  "Opening {name}": "{name} திறக்கிறது",
  "Saved to Movies": "Movies இல் சேமிக்கப்பட்டது",
  "Saved to Videos": "Videos இல் சேமிக்கப்பட்டது",
  "Choose a connection in Settings and save before sharing your screen.":
    "உங்கள் திரையைப் பகிரும் முன், அமைப்புகளில் ஓர் இணைப்பைத் தேர்வுசெய்து சேமியுங்கள்.",
  "Didn’t catch that. Try again?": "சரியாகக் கேட்கவில்லை. மீண்டும் சொல்கிறீர்களா?",
  "Connecting to {service}": "{service} உடன் இணைக்கிறது",
  "Voice couldn’t start": "குரல் தொடங்கவில்லை",
  "Type instead": "தட்டச்சு செய்",
  "Try again": "மீண்டும் முயல்",
  "Looking at your screen": "உங்கள் திரையைப் பார்க்கிறது",
  "Couldn’t find that on your screen.":
    "உங்கள் திரையில் அதைக் கண்டுபிடிக்க முடியவில்லை.",
  "Ask Opensky": "Opensky இடம் கேள்",
  "Stop listening": "கேட்பதை நிறுத்து",
  "Settings…": "அமைப்புகள்…",
  "Check for updates": "புதுப்பிப்புகளைத் தேடு",
  "this Mac": "இந்த Mac",
  "this PC": "இந்த PC",
  "this computer": "இந்தக் கணினி",
  Automatic: "தானியங்கி",
  "Turned off by whoever manages this computer":
    "இந்தக் கணினியை நிர்வகிப்பவர் இதை நிறுத்தியுள்ளார்",
  Help: "உதவி",
  "Turn on": "இயக்கு",
  On: "இயக்கத்தில்",
  Off: "நிறுத்தம்",
  "To hear you": "உங்களைக் கேட்க",
  "Click and type": "கிளிக் மற்றும் தட்டச்சு",
  "Only when you ask for something": "நீங்கள் ஏதாவது கேட்கும்போது மட்டும்",
  "See your screen": "உங்கள் திரையைப் பார்",
  "To find the right button": "சரியான பட்டனைக் கண்டுபிடிக்க",
  "To find the right button, and to check its work":
    "சரியான பட்டனைக் கண்டுபிடிக்கவும், வேலையைச் சரிபார்க்கவும்",
  "Not set up yet": "இன்னும் அமைக்கப்படவில்லை",
  "Signed in": "உள்நுழைந்துள்ளீர்கள்",
  "On {computer}": "{computer} இல்",
  "Key from {variable}": "சாவி {variable} இலிருந்து",
  "Key saved on {computer}": "சாவி {computer} இல் சேமிக்கப்பட்டது",
  "Your AI": "உங்கள் AI",
  Voice: "குரல்",
  "Heard by {service}": "{service} கேட்கிறது",
  "Turned into text on {computer}": "{computer} இல் உரையாக மாறும்",
  "Ask before": "முன்பே கேள்",
  Access: "அனுமதிகள்",
  "Something is off": "ஏதோ ஒன்று நிறுத்தத்தில் உள்ளது",
  "Everything is on": "எல்லாம் இயங்குகிறது",
  Shortcut: "குறுக்குவழி",
  "Not set": "அமைக்கப்படவில்லை",
  "Show Opensky in": "Opensky காட்டும் இடம்",
  Both: "இரண்டும்",
  "Open at login": "உள்நுழையும்போது திற",
  More: "மேலும்",
  "Version {version}": "பதிப்பு {version}",
  "The one you chose": "நீங்கள் தேர்ந்தெடுத்தது",
  Switch: "மாற்று",
  "Switch AI": "AI ஐ மாற்று",
  Suggested: "பரிந்துரை",
  "More models": "மேலும் மாடல்கள்",
  Speed: "வேகம்",
  "Fast uses more of your plan": "வேகமானது உங்கள் திட்டத்தை அதிகம் பயன்படுத்தும்",
  Normal: "இயல்பு",
  Fast: "வேகம்",
  "Live conversation": "நேரலை உரையாடல்",
  "Your voice and screen go to {service} while you talk":
    "நீங்கள் பேசும்போது உங்கள் குரலும் திரையும் {service} க்குச் செல்லும்",
  "Follows along as you talk. Costs more.":
    "நீங்கள் பேசும்போதே பின்தொடரும். கட்டணம் அதிகம்.",
  "Looking…": "தேடுகிறது…",
  "Search models": "மாடல்களைத் தேடு",
  "Nothing found. Try another name.":
    "எதுவும் கிடைக்கவில்லை. வேறு பெயரை முயலுங்கள்.",
  "Nothing found. Only models that can see are listed.":
    "எதுவும் கிடைக்கவில்லை. பார்க்கக்கூடிய மாடல்கள் மட்டுமே பட்டியலில் உள்ளன.",
  "Uses the plan you already have": "உங்களிடம் உள்ள திட்டத்தையே பயன்படுத்தும்",
  "Private and free. One 1.9 GB download.":
    "தனிப்பட்டது, இலவசம். ஒருமுறை 1.9 GB பதிவிறக்கம்.",
  "API key": "API சாவி",
  "OpenAI, Google, OpenRouter, Vercel and more":
    "OpenAI, Google, OpenRouter, Vercel மற்றும் பல",
  "OpenAI, Google, OpenRouter, Vercel and more.":
    "OpenAI, Google, OpenRouter, Vercel மற்றும் பல.",
  "Your own server": "உங்கள் சொந்தச் சேவையகம்",
  "On your network or online": "உங்கள் பிணையத்தில் அல்லது இணையத்தில்",
  "Your current AI stays connected until the new one works.":
    "புதியது வேலை செய்யும் வரை தற்போதைய AI இணைந்தே இருக்கும்.",
  "Say it instead of typing": "தட்டச்சுக்குப் பதில் பேசுங்கள்",
  "You can still type": "நீங்கள் தட்டச்சும் செய்யலாம்",
  "Start listening when Opensky opens": "Opensky திறக்கும்போதே கேட்கத் தொடங்கு",
  "{service} hears you directly while you talk.":
    "நீங்கள் பேசும்போது {service} நேரடியாகக் கேட்கும்.",
  "Turn speech into text on {computer}": "பேச்சை {computer} இல் உரையாக மாற்று",
  "The sound is never saved or sent": "ஒலி சேமிக்கப்படாது, அனுப்பப்படாது",
  "Off. ChatGPT hears you directly.":
    "நிறுத்தம். ChatGPT உங்களை நேரடியாகக் கேட்கும்.",
  "This ChatGPT model can’t hear you. Open Settings → Voice and turn speech into text on this computer.":
    "இந்த ChatGPT மாடலால் உங்களைக் கேட்க முடியாது. அமைப்புகள் → குரல் திறந்து, பேச்சை இந்தக் கணினியில் உரையாக மாற்றுவதை இயக்குங்கள்.",
  "Speech is turned into text on {computer}. The sound is never saved or sent.":
    "பேச்சு {computer} இல் உரையாக மாறும். ஒலி சேமிக்கப்படாது, அனுப்பப்படாது.",
  "Search {count} languages": "{count} மொழிகளில் தேடு",
  "Search languages": "மொழிகளைத் தேடு",
  "Switches as you do": "நீங்கள் மாறும்போது அதுவும் மாறும்",
  "Typing only": "தட்டச்சு மட்டும்",
  "No language with that name.": "அந்தப் பெயரில் மொழி இல்லை.",
  "Moving, sending, buying, deleting or recording.":
    "நகர்த்த, அனுப்ப, வாங்க, நீக்க அல்லது பதிவு செய்ய.",
  "Moving, sending, buying, deleting": "நகர்த்த, அனுப்ப, வாங்க, நீக்க",
  "Every click and keystroke": "ஒவ்வொரு கிளிக்கும் விசையும்",
  "Slower. You approve each step.":
    "மெதுவானது. ஒவ்வொரு படியையும் நீங்கள் அனுமதிப்பீர்கள்.",
  Never: "ஒருபோதும் வேண்டாம்",
  "Never asks": "ஒருபோதும் கேட்காது",
  "Opensky acts without checking with you.":
    "உங்களிடம் கேட்காமலேயே Opensky செயல்படும்.",
  "A wrong click could send, buy or delete something. Stop still works at any time.":
    "தவறான ஒரு கிளிக் எதையாவது அனுப்பலாம், வாங்கலாம் அல்லது நீக்கலாம். “நிறுத்து” எப்போதும் வேலை செய்யும்.",
  "You can always say or press Stop.":
    "எப்போது வேண்டுமானாலும் “நிறுத்து” என்று சொல்லலாம் அல்லது அழுத்தலாம்.",
  "The test stays on {computer}.": "சோதனை {computer} இலேயே இருக்கும்.",
  "Check my computer": "என் கணினியைச் சரிபார்",
  "Computer check": "கணினிச் சோதனை",
  Check: "சரிபார்",
  Skipped: "தவிர்க்கப்பட்டது",
  "Screen capture": "திரைப் பிடிப்பு",
  "The test picture was discarded.": "சோதனைப் படம் நீக்கப்பட்டது.",
  "One window only is on. Screen test skipped.":
    "“ஒரே சாளரம்” இயக்கத்தில் உள்ளது. திரைச் சோதனை தவிர்க்கப்பட்டது.",
  "Turn on screen access and reopen Opensky.":
    "திரை அனுமதியை இயக்கி, Opensky ஐ மீண்டும் திறக்கவும்.",
  Display: "திரை",
  "Check your display selection in More.":
    "“மேலும்” பகுதியில் உங்கள் திரைத் தேர்வைச் சரிபார்க்கவும்.",
  "This desktop can’t report keyboard focus.":
    "விசைப்பலகை எங்கே உள்ளது என்பதை இந்தக் கணினி சொல்ல முடியாது.",
  "Keyboard focus": "விசைப்பலகை இருக்கும் இடம்",
  "The active window was identified.": "செயலில் உள்ள சாளரம் கண்டறியப்பட்டது.",
  "Check input access and focus a window.":
    "உள்ளீட்டு அனுமதியைச் சரிபார்த்து, ஒரு சாளரத்தைக் கிளிக் செய்யுங்கள்.",
  Pointer: "சுட்டி",
  "Position checked without clicking.": "கிளிக் செய்யாமல் இடம் சரிபார்க்கப்பட்டது.",
  "Move the pointer onto the selected display.":
    "தேர்ந்தெடுத்த திரைக்குச் சுட்டியை நகர்த்துங்கள்.",
  "Check microphone access.": "மைக்ரோஃபோன் அனுமதியைச் சரிபார்க்கவும்.",
  "Online voice was not tested.": "இணையவழிக் குரல் சோதிக்கப்படவில்லை.",
  "Local speech is ready.": "உள்ளூர் பேச்சு தயார்.",
  "Check local speech setup.": "உள்ளூர் பேச்சு அமைப்பைச் சரிபார்க்கவும்.",
  "No typing, clicks or recording. Results stay on {computer}.":
    "தட்டச்சு, கிளிக், பதிவு எதுவும் இல்லை. முடிவுகள் {computer} இலேயே இருக்கும்.",
  "Stop the current task and check again.":
    "தற்போதைய வேலையை நிறுத்திவிட்டு மீண்டும் சரிபார்க்கவும்.",
  "One window only": "ஒரே சாளரம்",
  "Focus the window, open the bar with your shortcut and type “use this window”.":
    "சாளரத்தைக் கிளிக் செய்து, குறுக்குவழியால் பட்டையைத் திறந்து, “use this window” என்று தட்டச்சு செய்யுங்கள்.",
  "Keep other windows out of view.": "மற்ற சாளரங்களைக் காட்டாதே.",
  "Using this window only.": "இந்தச் சாளரம் மட்டுமே பயன்படுகிறது.",
  "Type your request while One window only is on.":
    "“ஒரே சாளரம்” இயங்கும்போது உங்கள் கோரிக்கையைத் தட்டச்சு செய்யுங்கள்.",
  "Turn on One window only in Settings → More.":
    "அமைப்புகள் → மேலும் என்பதில் “ஒரே சாளரம்” ஐ இயக்குங்கள்.",
  "One window only allows typing, navigation keys and verified buttons.":
    "“ஒரே சாளரம்” தட்டச்சு, நகர்வு விசைகள், சரிபார்க்கப்பட்ட பட்டன்களை மட்டுமே அனுமதிக்கும்.",
  "Type “use this window” or “check my computer”.":
    "“use this window” அல்லது “check my computer” என்று தட்டச்சு செய்யுங்கள்.",
  "Type computer commands in the bar.":
    "கணினிக் கட்டளைகளைப் பட்டையில் தட்டச்சு செய்யுங்கள்.",
  "Workflow learning is unavailable in One window only.":
    "“ஒரே சாளரம்” இயங்கும்போது செயல்முறைக் கற்றல் கிடைக்காது.",
  "I couldn’t confirm the scroll. Check whether you reached the edge or move the pointer over the list.":
    "உருட்டலை உறுதிப்படுத்த முடியவில்லை. முடிவுக்கு வந்துவிட்டதா என்று பாருங்கள், அல்லது சுட்டியைப் பட்டியலின் மேல் வையுங்கள்.",
  "Check the text in the field before typing again. I couldn’t confirm it appeared.":
    "மீண்டும் தட்டச்சு செய்யும் முன் புலத்தில் உள்ள உரையைப் பாருங்கள். அது வந்ததா என்று உறுதிப்படுத்த முடியவில்லை.",
  "Check which field has the keyboard before pressing the key again.":
    "விசையை மீண்டும் அழுத்தும் முன், விசைப்பலகை எந்தப் புலத்தில் உள்ளது என்று பாருங்கள்.",
  "The control didn’t confirm its new state. Check it before clicking again.":
    "பட்டன் தன் புதிய நிலையை உறுதிப்படுத்தவில்லை. மீண்டும் கிளிக் செய்யும் முன் அதைப் பாருங்கள்.",
  "Check whether the app opened behind another window.":
    "செயலி வேறொரு சாளரத்தின் பின்னால் திறந்துள்ளதா என்று பாருங்கள்.",
  "Look again only checks the result.": "“மீண்டும் பார்” முடிவை மட்டுமே சரிபார்க்கும்.",
  "Scroll sent": "உருட்டல் அனுப்பப்பட்டது",
  "Testing…": "சோதிக்கிறது…",
  "Your desktop doesn’t let apps set this. Add a shortcut in its keyboard settings that opens Opensky.":
    "உங்கள் கணினி செயலிகளை இதை அமைக்க விடாது. அதன் விசைப்பலகை அமைப்புகளில் Opensky ஐத் திறக்கும் குறுக்குவழியைச் சேர்க்கவும்.",
  "Opens and hides Opensky from any app.":
    "எந்தச் செயலியிலிருந்தும் Opensky ஐத் திறக்கும், மறைக்கும்.",
  "What you can say": "நீங்கள் சொல்லக்கூடியவை",
  "Quick commands that skip your AI": "உங்கள் AI தேவைப்படாத விரைவுக் கட்டளைகள்",
  Instructions: "அறிவுறுத்தல்கள்",
  "How Opensky should work with you": "Opensky உங்களுடன் எப்படி வேலை செய்ய வேண்டும்",
  "Pause when I move the mouse": "சுட்டி நகர்ந்தால் நிறுத்து",
  Easily: "எளிதில்",
  Less: "குறைவு",
  "Slower mouse": "மெதுவான சுட்டி",
  "So you can follow along": "நீங்கள் பின்தொடர வசதியாக",
  "Share button names": "பட்டன் பெயர்களைப் பகிர்",
  "Helps your AI find things. Names can include private text.":
    "உங்கள் AI தேடுவதற்கு உதவும். பெயர்களில் தனிப்பட்ட உரை இருக்கலாம்.",
  Updates: "புதுப்பிப்புகள்",
  "Set up again": "மீண்டும் அமை",
  "These happen right away, without your AI.":
    "இவை உங்கள் AI இல்லாமல் உடனே நடக்கும்.",
  "For example: use metric units, and keep emails short.":
    "உதாரணம்: மெட்ரிக் அளவுகளைப் பயன்படுத்து, மின்னஞ்சல்களைச் சுருக்கமாக எழுது.",
  "Sent to {service} with your requests. Don’t put passwords here.":
    "உங்கள் கோரிக்கைகளுடன் {service} க்கு அனுப்பப்படும். கடவுச்சொற்களை இங்கே எழுத வேண்டாம்.",
  Save: "சேமி",
  "Check every day": "தினமும் சரிபார்",
  "Opensky keeps itself up to date": "Opensky தன்னைத்தானே புதுப்பித்துக்கொள்ளும்",
  "Once a day, it gets new versions from GitHub and installs them when you quit. GitHub sees your internet address, but nothing you say or do.":
    "தினமும் ஒருமுறை GitHub இலிருந்து புதிய பதிப்புகளைப் பெற்று, நீங்கள் வெளியேறும்போது நிறுவும். GitHub உங்கள் இணைய முகவரியைப் பார்க்கும், ஆனால் நீங்கள் சொல்வதையோ செய்வதையோ பார்க்காது.",
  "This copy can’t update itself. Download the new one.":
    "இந்தப் பிரதி தன்னைத்தானே புதுப்பிக்க முடியாது. புதியதைப் பதிவிறக்கவும்.",
  "Update automatically": "தானாகப் புதுப்பி",
  "Restart to update": "புதுப்பிக்க மறுதொடக்கம் செய்",
  "Opensky checks for updates": "Opensky புதுப்பிப்புகளைத் தேடும்",
  "Once a day, it asks GitHub if there’s a new version. GitHub sees your internet address, but nothing you say or do.":
    "தினமும் ஒருமுறை புதிய பதிப்பு உள்ளதா என்று GitHub இடம் கேட்கும். GitHub உங்கள் இணைய முகவரியைப் பார்க்கும், ஆனால் நீங்கள் சொல்வதையோ செய்வதையோ பார்க்காது.",
  "Keep on": "இயக்கத்திலேயே வை",
  "Turn off": "நிறுத்து",
  "Check now": "இப்போது சரிபார்",
  "switching keyboards": "விசைப்பலகை மாற்றம்",
  "Hold Control, Option or Command and press another key with it.":
    "Control, Option அல்லது Command ஐப் பிடித்துக்கொண்டு, மற்றொரு விசையை அழுத்துங்கள்.",
  "{app} already uses this one. Pick another.":
    "இதை {app} ஏற்கனவே பயன்படுத்துகிறது. வேறொன்றைத் தேர்வுசெய்யுங்கள்.",
  "Another app already uses this one. Pick another.":
    "இதை வேறொரு செயலி ஏற்கனவே பயன்படுத்துகிறது. வேறொன்றைத் தேர்வுசெய்யுங்கள்.",
  "Keep {keys}": "{keys} ஐயே வை",
  "Press the keys you want": "நீங்கள் விரும்பும் விசைகளை அழுத்துங்கள்",
  "Use Control, Option or Command with another key.":
    "Control, Option அல்லது Command ஐ மற்றொரு விசையுடன் பயன்படுத்துங்கள்.",
  "Use Ctrl or Alt with another key.":
    "Ctrl அல்லது Alt ஐ மற்றொரு விசையுடன் பயன்படுத்துங்கள்.",
  Back: "பின்செல்",
  "Step {now} of {total}": "படி {now} / {total}",
  "Your computer, by voice": "உங்கள் கணினி, குரலால்",
  "Say what you want, or type it. Opensky sees your screen and does the clicking.":
    "வேண்டியதைச் சொல்லுங்கள் அல்லது தட்டச்சு செய்யுங்கள். Opensky உங்கள் திரையைப் பார்த்துக் கிளிக் செய்யும்.",
  "Set up Opensky": "Opensky ஐ அமை",
  "Voice needs one more step": "குரலுக்கு இன்னும் ஒரு படி தேவை",
  "The built-in voice isn’t in the Linux app yet. You can add it with a short guide, or type for now.":
    "Linux செயலியில் குரல் இன்னும் இல்லை. ஒரு சிறிய வழிகாட்டியால் சேர்க்கலாம், அல்லது இப்போதைக்குத் தட்டச்சு செய்யலாம்.",
  "Open the guide": "வழிகாட்டியைத் திற",
  "Type for now": "இப்போதைக்குத் தட்டச்சு",
  "The microphone is off": "மைக்ரோஃபோன் நிறுத்தத்தில் உள்ளது",
  "Microphone is off": "மைக்ரோஃபோன் நிறுத்தம்",
  "Wrong button? Easy to fix. macOS only asks once, so the switch is now in System Settings. Opensky takes you straight to it.":
    "தவறான பட்டனா? எளிதில் சரிசெய்யலாம். macOS ஒருமுறைதான் கேட்கும், எனவே அது இப்போது கணினி அமைப்புகளில் உள்ளது. Opensky உங்களை நேராக அங்கே அழைத்துச் செல்லும்.",
  "Windows keeps the switch in Settings. Opensky takes you straight to it.":
    "Windows இதை அமைப்புகளில் வைத்துள்ளது. Opensky உங்களை நேராக அங்கே அழைத்துச் செல்லும்.",
  "Let Opensky hear you": "Opensky உங்களைக் கேட்கட்டும்",
  "Press the button, then choose Allow when your Mac asks. Your speech turns into text right on this Mac.":
    "பட்டனை அழுத்தி, உங்கள் Mac கேட்கும்போது Allow தேர்வுசெய்யுங்கள். உங்கள் பேச்சு இந்த Mac இலேயே உரையாக மாறும்.",
  "Press the button and start talking. Your speech turns into text right on this computer.":
    "பட்டனை அழுத்திப் பேசத் தொடங்குங்கள். உங்கள் பேச்சு இந்தக் கணினியிலேயே உரையாக மாறும்.",
  "Continue without voice": "குரல் இல்லாமல் தொடர்",
  "Open Microphone Settings": "மைக்ரோஃபோன் அமைப்புகளைத் திற",
  "Things you can say": "நீங்கள் சொல்லக்கூடியவை",
  "Say {phrase}": "{phrase} என்று சொல்லுங்கள்",
  "Type {phrase}": "{phrase} என்று தட்டச்சு செய்யுங்கள்",
  "Go ahead. It’s listening.": "பேசுங்கள். அது கேட்கிறது.",
  Skip: "தவிர்",
  "Nothing yet. Check that the right microphone is selected, or skip this.":
    "இன்னும் எதுவும் கேட்கவில்லை. சரியான மைக்ரோஃபோன் தேர்வாகியுள்ளதா என்று பாருங்கள், அல்லது இதைத் தவிர்க்கவும்.",
  "Choose your AI": "உங்கள் AI ஐத் தேர்வுசெய்யுங்கள்",
  "It reads your screen and works out the steps. You can switch any time.":
    "அது உங்கள் திரையைப் படித்துப் படிகளைத் தீர்மானிக்கும். எப்போது வேண்டுமானாலும் மாற்றலாம்.",
  "Use ChatGPT": "ChatGPT ஐப் பயன்படுத்து",
  "Sign in with the account you have. Requests count toward your plan.":
    "உங்களிடம் உள்ள கணக்கால் உள்நுழையுங்கள். கோரிக்கைகள் உங்கள் திட்டத்தில் கணக்கிடப்படும்.",
  "Best for most people": "தொடங்குவதற்கு ஏற்றது",
  "Keep it on {computer}": "{computer} இலேயே வைத்திரு",
  "Use an API key": "API சாவியைப் பயன்படுத்து",
  "Connect your own server": "உங்கள் சேவையகத்தை இணை",
  "On your network or online, if it’s OpenAI compatible.":
    "உங்கள் பிணையத்தில் அல்லது இணையத்தில், OpenAI உடன் இணக்கமாக இருந்தால்.",
  "Keep {service}": "{service} ஐயே வை",
  "Decide later": "பிறகு முடிவு செய்",
  "Only when it matters": "முக்கியமானபோது மட்டும்",
  "Click “{name}”?": "“{name}” ஐக் கிளிக் செய்யவா?",
  "Double-click “{name}”?": "“{name}” ஐ இருமுறை கிளிக் செய்யவா?",
  "Right-click “{name}”?": "“{name}” ஐ வலது கிளிக் செய்யவா?",
  "Opensky will press {keys} in {app}.": "Opensky {app} இல் {keys} அழுத்தும்.",
  "Opensky will press {keys}.": "Opensky {keys} அழுத்தும்.",
  "Opensky will click “{name}” in {app}.":
    "Opensky {app} இல் “{name}” ஐக் கிளிக் செய்யும்.",
  "Opensky will click “{name}”.": "Opensky “{name}” ஐக் கிளிக் செய்யும்.",
  "Opensky can’t read what this button does. Check the picture first.":
    "இந்தப் பட்டன் என்ன செய்யும் என்று Opensky படிக்க முடியவில்லை. முதலில் படத்தைப் பாருங்கள்.",
  "Pay for this?": "இதற்குப் பணம் செலுத்தவா?",
  "Don’t pay": "பணம் செலுத்தாதே",
  "Delete this?": "இதை நீக்கவா?",
  "Keep it": "வைத்திரு",
  "Send this?": "இதை அனுப்பவா?",
  "Don’t send": "அனுப்பாதே",
  "Run this command?": "இந்தக் கட்டளையை இயக்கவா?",
  "Don’t run": "இயக்காதே",
  "Move or rename this?": "இதை நகர்த்தவா அல்லது பெயர் மாற்றவா?",
  "Record your screen for {seconds} seconds?":
    "உங்கள் திரையை {seconds} வினாடிகள் பதிவு செய்யவா?",
  "Video only, no sound. It saves to your Movies folder.":
    "வீடியோ மட்டும், ஒலி இல்லை. உங்கள் Movies கோப்புறையில் சேமிக்கப்படும்.",
  "Video only, no sound. It saves to your Videos folder.":
    "வீடியோ மட்டும், ஒலி இல்லை. உங்கள் Videos கோப்புறையில் சேமிக்கப்படும்.",
  "Copy a picture of your screen?": "உங்கள் திரையின் படத்தை நகலெடுக்கவா?",
  "It replaces what’s on your clipboard.":
    "கிளிப்போர்டில் உள்ளதற்குப் பதிலாக இது வரும்.",
  "Type this?": "இதைத் தட்டச்சு செய்யவா?",
  "Press {keys}?": "{keys} அழுத்தவா?",
  "In {app}.": "{app} இல்.",
  "This can give access or accept terms.":
    "இது அனுமதி அளிக்கலாம் அல்லது விதிமுறைகளை ஏற்கலாம்.",
  "Click here?": "இங்கே கிளிக் செய்யவா?",
  Allow: "அனுமதி",
  "Click Allow or press {keys}. Voice can’t approve this.":
    "“அனுமதி” ஐக் கிளிக் செய்யுங்கள் அல்லது {keys} அழுத்துங்கள். இதைக் குரலால் அனுமதிக்க முடியாது.",
  "Click Allow to continue. Voice can’t approve this.":
    "தொடர “அனுமதி” ஐக் கிளிக் செய்யுங்கள். இதைக் குரலால் அனுமதிக்க முடியாது.",
  "Say “Allow” or “{no}”": "“Allow” அல்லது “{no}” என்று சொல்லுங்கள்",
  "{keys} allows. Esc cancels.": "{keys} அனுமதிக்கும். Esc ரத்து செய்யும்.",
  "Waiting for you": "உங்களுக்காகக் காத்திருக்கிறது",
  "Scroll to the end first": "முதலில் இறுதி வரை உருட்டுங்கள்",
  "Scroll to the end first, or press {keys}":
    "முதலில் இறுதி வரை உருட்டுங்கள், அல்லது {keys} அழுத்துங்கள்",
  "Starting voice…": "குரல் தொடங்குகிறது…",
  "Part of Opensky’s voice is missing. Install Opensky again to use it. You can still type.":
    "Opensky இன் குரலில் ஒரு பகுதி இல்லை. பயன்படுத்த Opensky ஐ மீண்டும் நிறுவுங்கள். தட்டச்சும் செய்யலாம்.",
  "Voice couldn’t start. Try again, or reopen Opensky. You can still type.":
    "குரல் தொடங்கவில்லை. மீண்டும் முயலுங்கள், அல்லது Opensky ஐ மீண்டும் திறக்கவும். தட்டச்சும் செய்யலாம்.",
  "Voice stopped unexpectedly. Try again.":
    "குரல் எதிர்பாராமல் நின்றுவிட்டது. மீண்டும் முயலுங்கள்.",
  "Choose TrustedRouter for this key.":
    "இந்தச் சாவிக்கு TrustedRouter ஐத் தேர்வுசெய்யுங்கள்.",
  "Try scroll, screenshot, open or label.":
    "scroll, screenshot, open அல்லது label என்று முயலுங்கள்.",
  "Paused · The target changed. Ask again.":
    "இடைநிறுத்தம் · இலக்கு மாறிவிட்டது. மீண்டும் கேளுங்கள்.",
  "Paused. Ask to continue.": "இடைநிறுத்தம். தொடரச் சொல்லுங்கள்.",
  "Paused a repeated action. Ask to continue.":
    "திரும்பத் திரும்ப நடந்த செயல் நிறுத்தப்பட்டது. தொடரச் சொல்லுங்கள்.",
  "Paused · This is taking a while. Check the screen, then carry on if it’s going well.":
    "இடைநிறுத்தம் · இதற்கு நேரம் ஆகிறது. திரையைப் பாருங்கள், நன்றாகப் போனால் தொடரவும்.",
  "Paused · GNOME couldn’t confirm your keyboard layout.":
    "இடைநிறுத்தம் · உங்கள் விசைப்பலகை அமைப்பை GNOME உறுதிப்படுத்த முடியவில்லை.",
  "Focus a window before opening Opensky.":
    "Opensky ஐத் திறக்கும் முன் ஒரு சாளரத்தைக் கிளிக் செய்யுங்கள்.",
  "Use one active display on niri or Sway.":
    "niri அல்லது Sway இல் ஒரே ஒரு திரையைப் பயன்படுத்துங்கள்.",
  "Check your niri or Sway session.":
    "உங்கள் niri அல்லது Sway அமர்வைச் சரிபார்க்கவும்.",
  "Cannot read the Wayland session.": "Wayland அமர்வைப் படிக்க முடியவில்லை.",
  "Display changed. Ask again.": "திரை மாறிவிட்டது. மீண்டும் கேளுங்கள்.",
  Marked: "குறிக்கப்பட்டது",
  "Say or type “click 1” or “hide numbers”.":
    "“click 1” அல்லது “hide numbers” என்று சொல்லுங்கள் அல்லது தட்டச்சு செய்யுங்கள்.",
  "Numbers hidden.": "எண்கள் மறைக்கப்பட்டன.",
  "No matching number. Try “show numbers”.":
    "பொருந்தும் எண் இல்லை. “show numbers” என்று முயலுங்கள்.",
  "No supported controls found in the active window.":
    "செயலில் உள்ள சாளரத்தில் ஆதரிக்கப்படும் பட்டன்கள் இல்லை.",
  "Stop live sharing before showing numbers.":
    "எண்களைக் காட்டும் முன் நேரலைப் பகிர்வை நிறுத்துங்கள்.",
  Language: "மொழி",
  "OpenAI-compatible API": "OpenAI இணக்கமான API",
  "These steps came back as text and didn’t run. Choose a model that supports native tool calls.":
    "இந்தப் படிகள் உரையாக மட்டுமே வந்தன, இயங்கவில்லை. native tool calls ஆதரிக்கும் மாடலைத் தேர்வுசெய்யுங்கள்.",
  "Allow Accessibility to click and type.":
    "கிளிக் செய்யவும் தட்டச்சு செய்யவும் Accessibility ஐ அனுமதியுங்கள்.",
  "Standard apps only. Windows protects elevated windows.":
    "சாதாரண செயலிகள் மட்டும். நிர்வாகி சாளரங்களை Windows பாதுகாக்கிறது.",
  "Use GNOME, Hyprland or an X11 session.":
    "GNOME, Hyprland அல்லது X11 அமர்வைப் பயன்படுத்துங்கள்.",
  "Choose a display and turn on “Allow Remote Interaction”.":
    "ஒரு திரையைத் தேர்வுசெய்து, “Allow Remote Interaction” ஐ இயக்குங்கள்.",
  "Uses the same GNOME permission as desktop control.":
    "கணினிக் கட்டுப்பாட்டுக்கு உள்ள அதே GNOME அனுமதியைப் பயன்படுத்தும்.",
  "Hyprland tools found. Use one display.":
    "Hyprland கருவிகள் கிடைத்தன. ஒரே ஒரு திரையைப் பயன்படுத்துங்கள்.",
  "X11 input via xdotool.": "xdotool வழியாக X11 உள்ளீடு.",
  "Install grim to capture your display.":
    "உங்கள் திரையைப் பிடிக்க grim ஐ நிறுவுங்கள்.",
  "Drag to move Opensky": "Opensky ஐ நகர்த்த இழுக்கவும்",
  "Ask Opensky…": "Opensky இடம் கேளுங்கள்…",
  Command: "கட்டளை",
  Settings: "அமைப்புகள்",
  Close: "மூடு",
  "Close setup": "அமைப்பை மூடு",
  Stop: "நிறுத்து",
  Model: "மாடல்",
  Microphone: "மைக்ரோஃபோன்",
  Continue: "தொடரவும்",
  "Start listening": "கேட்கத் தொடங்கு",
  Cancel: "ரத்து",
  "whisper-server at {url} timed out. Wait for the model to load, then refresh.":
    "{url} இல் உள்ள whisper-server க்கு நேரம் முடிந்தது. மாடல் ஏறும் வரை காத்திருந்து, புதுப்பிக்கவும்.",
  "Cannot reach whisper-server at {url}. Start it on this computer. You can still type.":
    "{url} இல் உள்ள whisper-server ஐ அடைய முடியவில்லை. அதை இந்தக் கணினியில் தொடங்குங்கள். தட்டச்சும் செய்யலாம்.",
  "The service at {url} did not report ready. Check the whisper-server port and model.":
    "{url} இல் உள்ள சேவை தயாராக இல்லை. whisper-server இன் port ஐயும் மாடலையும் சரிபார்க்கவும்.",
  "Choose a model first.": "முதலில் ஒரு மாடலைத் தேர்வுசெய்யுங்கள்.",
  Listening: "கேட்கிறது",
  Working: "வேலை செய்கிறது",
  "Quit Opensky": "Opensky இலிருந்து வெளியேறு",
  "Opensky · Sharing screen and microphone":
    "Opensky · திரையும் மைக்ரோஃபோனும் பகிரப்படுகின்றன",
  "Opensky · Listening": "Opensky · கேட்கிறது",
  "Opensky · Working": "Opensky · வேலை செய்கிறது",
  "Listening…": "கேட்கிறது…",
  "Whisper didn’t recognize a command. Try again or type it.":
    "Whisper கட்டளையை அடையாளம் காணவில்லை. மீண்டும் முயலுங்கள் அல்லது தட்டச்சு செய்யுங்கள்.",
  Done: "முடிந்தது",
  "Screenshot copied": "திரைப்பிடிப்பு நகலெடுக்கப்பட்டது",
  "Connecting to ChatGPT…": "ChatGPT உடன் இணைக்கிறது…",
  "Gemini isn’t available in your location. Choose another AI.":
    "உங்கள் இடத்தில் Gemini கிடைக்காது. வேறு AI ஐத் தேர்வுசெய்யுங்கள்.",
  "The Gemini Live connection was refused. Check your network or proxy settings.":
    "Gemini Live இணைப்பு மறுக்கப்பட்டது. பிணையம் அல்லது proxy அமைப்புகளைச் சரிபார்க்கவும்.",
  "Could not reach Gemini Live. Check your network or proxy settings.":
    "Gemini Live ஐ அடைய முடியவில்லை. பிணையம் அல்லது proxy அமைப்புகளைச் சரிபார்க்கவும்.",
  "Could not verify the Gemini Live server certificate. Check your device clock or contact your network administrator.":
    "Gemini Live சேவையகச் சான்றிதழைச் சரிபார்க்க முடியவில்லை. கணினியின் கடிகாரத்தைப் பாருங்கள் அல்லது பிணைய நிர்வாகியைத் தொடர்புகொள்ளுங்கள்.",
  "Gemini Live connection failed. Try again.":
    "Gemini Live இணைப்பு தோல்வி. மீண்டும் முயலுங்கள்.",
  "{provider} timed out. Try again.":
    "{provider} க்கு நேரம் முடிந்தது. மீண்டும் முயலுங்கள்.",
  "The response from {provider} ended early. Check your connection.":
    "{provider} இன் பதில் பாதியில் நின்றது. இணைப்பைச் சரிபார்க்கவும்.",
  "Could not resolve {provider}. Check your network and DNS.":
    "{provider} ஐக் கண்டுபிடிக்க முடியவில்லை. பிணையத்தையும் DNS ஐயும் சரிபார்க்கவும்.",
  "The {provider} connection was refused. Check your network or proxy settings.":
    "{provider} இணைப்பு மறுக்கப்பட்டது. பிணையம் அல்லது proxy அமைப்புகளைச் சரிபார்க்கவும்.",
  "Could not reach {provider}. Check your network or proxy settings.":
    "{provider} ஐ அடைய முடியவில்லை. பிணையம் அல்லது proxy அமைப்புகளைச் சரிபார்க்கவும்.",
  "Could not verify the {provider} server certificate. Check your device clock or contact your network administrator.":
    "{provider} சேவையகச் சான்றிதழைச் சரிபார்க்க முடியவில்லை. கணினியின் கடிகாரத்தைப் பாருங்கள் அல்லது பிணைய நிர்வாகியைத் தொடர்புகொள்ளுங்கள்.",
  "{provider} request failed. Check your network and API key.":
    "{provider} கோரிக்கை தோல்வி. பிணையத்தையும் API சாவியையும் சரிபார்க்கவும்.",
  "OpenAI Realtime connection timed out. Try again.":
    "OpenAI Realtime இணைப்புக்கு நேரம் முடிந்தது. மீண்டும் முயலுங்கள்.",
  "Could not resolve OpenAI Realtime. Check your network and DNS.":
    "OpenAI Realtime ஐக் கண்டுபிடிக்க முடியவில்லை. பிணையத்தையும் DNS ஐயும் சரிபார்க்கவும்.",
  "Could not reach OpenAI Realtime. Check your network or proxy settings.":
    "OpenAI Realtime ஐ அடைய முடியவில்லை. பிணையம் அல்லது proxy அமைப்புகளைச் சரிபார்க்கவும்.",
  "Could not verify the OpenAI Realtime server certificate. Check your device clock or contact your network administrator.":
    "OpenAI Realtime சேவையகச் சான்றிதழைச் சரிபார்க்க முடியவில்லை. கணினியின் கடிகாரத்தைப் பாருங்கள் அல்லது பிணைய நிர்வாகியைத் தொடர்புகொள்ளுங்கள்.",
  "OpenAI Realtime connection failed. Try again.":
    "OpenAI Realtime இணைப்பு தோல்வி. மீண்டும் முயலுங்கள்.",
  "OpenAI Realtime is temporarily unavailable. Try again shortly.":
    "OpenAI Realtime தற்காலிகமாகக் கிடைக்கவில்லை. சிறிது நேரத்தில் முயலுங்கள்.",
  "Check your OpenAI API key.": "உங்கள் OpenAI API சாவியைச் சரிபார்க்கவும்.",
  "Check your OpenAI API key and access to this Realtime model.":
    "உங்கள் OpenAI API சாவியையும், இந்த Realtime மாடலுக்கான அனுமதியையும் சரிபார்க்கவும்.",
  "OpenAI rate limit or quota reached. Check your usage and try again.":
    "OpenAI பயன்பாட்டு வரம்பு முடிந்தது. உங்கள் பயன்பாட்டைப் பார்த்து மீண்டும் முயலுங்கள்.",
  "OpenAI Realtime refused the connection.": "OpenAI Realtime இணைப்பை மறுத்தது.",
  "Local Whisper disconnected. Restart whisper-server and try again.":
    "உள்ளூர் Whisper துண்டிக்கப்பட்டது. whisper-server ஐ மறுதொடக்கம் செய்து மீண்டும் முயலுங்கள்.",
  "Local speech recognition failed. Check whisper-server.":
    "உள்ளூர் பேச்சு அடையாளம் தோல்வி. whisper-server ஐச் சரிபார்க்கவும்.",
  "Local Whisper took more than {seconds} seconds. Try a shorter command or a smaller Whisper model.":
    "உள்ளூர் Whisper {seconds} வினாடிகளுக்கு மேல் எடுத்தது. சிறிய கட்டளையை அல்லது சிறிய Whisper மாடலை முயலுங்கள்.",
  "The local model took more than {seconds} seconds to reply. Try a smaller model or a shorter request.":
    "உள்ளூர் மாடல் பதிலளிக்க {seconds} வினாடிகளுக்கு மேல் எடுத்தது. சிறிய மாடலை அல்லது சிறிய கோரிக்கையை முயலுங்கள்.",
  "Ollama cloud models are disabled in local mode.":
    "உள்ளூர் பயன்முறையில் Ollama-வின் கிளவுட் மாடல்கள் முடக்கப்பட்டுள்ளன.",
  "Choose an installed Ollama model with vision support.":
    "படங்களைப் பார்க்கக்கூடிய, நிறுவப்பட்ட Ollama மாடலைத் தேர்வுசெய்யுங்கள்.",
};

const translations = {
  __proto__: null,
  fr: french,
  ko: korean,
  "zh-Hans": simplifiedChinese,
  "zh-Hant": traditionalChinese,
  ta: tamil,
};

function language(locale) {
  if (/^fr(?:[-_]|$)/i.test(locale)) return "fr";
  if (/^ko(?:[-_]|$)/i.test(locale)) return "ko";
  if (/^ta(?:[-_]|$)/i.test(locale)) return "ta";
  if (!/^zh(?:[-_]|$)/i.test(locale)) return "en";
  // A script subtag takes precedence over the region (e.g. zh-Hans-HK).
  return /^zh[-_](?:Hant|TW|HK|MO)(?:[-_]|$)/i.test(locale)
    ? "zh-Hant"
    : "zh-Hans";
}

function translate(locale, text, values = {}) {
  if (typeof text !== "string") return text;
  const messages = translations[locale];
  const message =
    messages && Object.hasOwn(messages, text) ? messages[text] : text;
  return (
    message
      .replaceAll("Opensky", appName)
      .replace(/\{([a-z]+)\}/g, (token, key) =>
        Object.hasOwn(values, key) ? String(values[key]) : token,
      )
      // In Tamil, "this computer" and "on" become one word.
      .replaceAll("கணினி இல", "கணினியில")
  );
}

// Runs once on the shipped HTML, before provider data or model replies arrive.
// Text nodes are replaced without touching HTML, controls, or command values.
// What each text said in English. The language can change more than once, and a
// translation doesn't tell which text it came from.
const sources = new WeakMap();
function retell(node, slot, now, locale) {
  const known = sources.get(node) ?? {};
  // Something else may have been written there since.
  const same = known[slot]?.said === now;
  const text = same ? known[slot].text : now.trim().replace(/\s+/g, " ");
  const said = translate(locale, text);
  if (!same && said === text) return now;
  sources.set(node, { ...known, [slot]: { text, said } });
  return said;
}
function translateDocument(doc, locale) {
  doc.documentElement.lang = locale;
  const nodes = doc.createTreeWalker(doc.body, 4);
  for (let node = nodes.nextNode(); node; node = nodes.nextNode()) {
    if (node.parentElement?.closest("script, style")) continue;
    const said = retell(node, "data", node.data, locale);
    if (said !== node.data) node.data = said;
  }
  const attrs = ["title", "aria-label", "placeholder", "label"];
  for (const element of doc.querySelectorAll(
    "[title], [aria-label], [placeholder], optgroup[label]",
  ))
    for (const attr of attrs)
      if (element.hasAttribute(attr))
        element.setAttribute(
          attr,
          retell(element, attr, element.getAttribute(attr), locale),
        );
}

let uiLanguage = "en";
function tr(text, values) {
  return translate(uiLanguage, text, values);
}

// Texts that only this app has, not the original: French, Korean, Simplified
// Chinese, Traditional Chinese, Tamil. Missing words would mix two languages on a page.
const ownLanguages = ["fr", "ko", "zh-Hans", "zh-Hant", "ta"];
const ownTexts = {
  "Menus and buttons": [
    "Menus et boutons",
    "메뉴와 버튼",
    "菜单和按钮",
    "選單和按鈕",
    "மெனுவும் பட்டன்களும்",
  ],
  "The words you see in the app.": [
    "Les mots que vous voyez dans l’application.",
    "앱에 보이는 글입니다.",
    "您在应用中看到的文字。",
    "您在應用程式中看到的文字。",
    "செயலியில் நீங்கள் பார்க்கும் சொற்கள்.",
  ],
  "The language you speak": [
    "La langue que vous parlez",
    "말하는 언어",
    "您说的语言",
    "您說的語言",
    "நீங்கள் பேசும் மொழி",
  ],
  "What you say, and the answers you get.": [
    "Ce que vous dites, et les réponses que vous recevez.",
    "말하는 내용과 받는 답변입니다.",
    "您说的话，以及您得到的回答。",
    "您說的話，以及您得到的回答。",
    "நீங்கள் சொல்வதும், கிடைக்கும் பதில்களும்.",
  ],
  "That step didn’t work, so I stopped there. Try again, or say it in other words.":
    [
      "Cette étape n’a pas marché, je me suis donc arrêté là. Réessayez, ou dites-le autrement.",
      "이 단계가 되지 않아 여기서 멈췄습니다. 다시 시도하거나 다른 말로 해 보세요.",
      "这一步没有成功，所以我停在这里。请重试，或换一种说法。",
      "這一步沒有成功，所以我停在這裡。請再試一次，或換個說法。",
      "இந்தப் படி வேலை செய்யவில்லை, அதனால் அங்கே நிறுத்தினேன். மீண்டும் முயலவும், அல்லது வேறு வார்த்தைகளில் சொல்லவும்.",
    ],
  "I couldn’t open {name}. Check that it’s installed.": [
    "Je n’ai pas pu ouvrir {name}. Vérifiez que l’application est installée.",
    "{name} 앱을 열 수 없습니다. 설치되어 있는지 확인하세요.",
    "无法打开 {name}。请检查是否已安装。",
    "無法開啟 {name}。請檢查是否已安裝。",
    "{name} செயலியைத் திறக்க முடியவில்லை. அது நிறுவப்பட்டுள்ளதா எனப் பாருங்கள்.",
  ],
  "Parlécran couldn’t start. Send a picture of this message.": [
    "Parlécran n’a pas pu démarrer. Envoyez une photo de ce message.",
    "Parlécran을 시작하지 못했습니다. 이 메시지의 사진을 보내 주세요.",
    "Parlécran 无法启动。请发送此消息的图片。",
    "Parlécran 無法啟動。請傳送此訊息的圖片。",
    "Parlécran தொடங்க முடியவில்லை. இந்தச் செய்தியின் படத்தை அனுப்புங்கள்.",
  ],
  Languages: ["Langues", "언어", "语言", "語言", "மொழிகள்"],
  "Menus: {menus}. Voice: {voice}.": [
    "Menus : {menus}. Voix : {voice}.",
    "메뉴: {menus}. 음성: {voice}.",
    "菜单：{menus}。语音：{voice}。",
    "選單：{menus}。語音：{voice}。",
    "மெனு: {menus}. குரல்: {voice}.",
  ],
  "Another language": [
    "Une autre langue",
    "다른 언어",
    "其他语言",
    "其他語言",
    "வேறு மொழி",
  ],
  French: ["française", "프랑스어", "法语", "法語", "பிரெஞ்சு"],
  English: ["anglaise", "영어", "英语", "英語", "ஆங்கில"],
  "In French and English. Nothing is sent.": [
    "En français et en anglais. Rien n’est envoyé.",
    "프랑스어와 영어로 읽습니다. 아무것도 전송하지 않습니다.",
    "使用法语和英语。不会发送任何内容。",
    "使用法語和英語。不會傳送任何內容。",
    "பிரெஞ்சிலும் ஆங்கிலத்திலும். எதுவும் அனுப்பப்படாது.",
  ],
  "No {names} voice found. Add one in the speech settings of Windows.": [
    "Aucune voix {names} trouvée. Ajoutez-en une dans les paramètres vocaux de Windows.",
    "{names} 음성을 찾지 못했습니다. Windows 음성 설정에서 추가하세요.",
    "未找到{names}语音。请在 Windows 语音设置中添加。",
    "找不到{names}語音。請在 Windows 語音設定中新增。",
    "{names} குரல் இல்லை. Windows பேச்சு அமைப்புகளில் ஒன்றைச் சேர்க்கவும்.",
  ],
  " or ": [" ou ", "/", "或", "或", " அல்லது "],
  "Read answers aloud": [
    "Lire les réponses à voix haute",
    "답변 소리 내어 읽기",
    "朗读回答",
    "朗讀回答",
    "பதில்களை உரக்கப் படி",
  ],
  "With the natural voice of Gemini": [
    "Avec la voix naturelle de Gemini",
    "Gemini의 자연스러운 음성 사용",
    "使用 Gemini 的自然语音",
    "使用 Gemini 的自然語音",
    "Gemini இன் இயல்பான குரலில்",
  ],
  "Voice of Gemini": [
    "Voix de Gemini",
    "Gemini 음성",
    "Gemini 的语音",
    "Gemini 的語音",
    "Gemini குரல்",
  ],
  Warm: ["Chaleureuse", "따뜻함", "温暖", "溫暖", "இதமானது"],
  Friendly: ["Amicale", "친근함", "友好", "友善", "நட்பானது"],
  Informative: ["Claire", "명확함", "清晰", "清晰", "தெளிவானது"],
  Firm: ["Assurée", "단호함", "坚定", "堅定", "உறுதியானது"],
  Upbeat: ["Enjouée", "경쾌함", "欢快", "輕快", "உற்சாகமானது"],
  "French example": [
    "Exemple français",
    "프랑스어 예시",
    "法语示例",
    "法語範例",
    "பிரெஞ்சு மாதிரி",
  ],
  "English example": [
    "Exemple anglais",
    "영어 예시",
    "英语示例",
    "英語範例",
    "ஆங்கில மாதிரி",
  ],
  "Notes and memory": [
    "Notes et mémoire",
    "메모와 기억",
    "笔记与记忆",
    "筆記與記憶",
    "குறிப்புகளும் நினைவும்",
  ],
  "Reports and lessons": [
    "Rapports et leçons",
    "보고서와 수업",
    "报告和课程",
    "報告和課程",
    "அறிக்கைகளும் பாடங்களும்",
  ],
  "Ask Gemini for a report or a lesson and it is saved here. Pick a folder of your Obsidian vault to find it there.":
    [
      "Demandez un rapport ou une leçon à Gemini : le fichier arrive ici. Choisissez un dossier de votre coffre Obsidian pour l’y retrouver.",
      "Gemini에게 보고서나 수업을 요청하면 여기에 저장됩니다. Obsidian 보관함의 폴더를 선택하면 그곳에서 볼 수 있습니다.",
      "向 Gemini 索取报告或课程，文件会保存在这里。选择 Obsidian 库中的文件夹即可在那里查看。",
      "向 Gemini 索取報告或課程，檔案會儲存在這裡。選擇 Obsidian 保存庫中的資料夾即可在那裡查看。",
      "Gemini இடம் ஓர் அறிக்கை அல்லது பாடம் கேளுங்கள், அது இங்கே சேமிக்கப்படும். அதை Obsidian இல் பார்க்க, உங்கள் vault இல் ஒரு கோப்புறையைத் தேர்வுசெய்யுங்கள்.",
    ],
  Folder: ["Dossier", "폴더", "文件夹", "資料夾", "கோப்புறை"],
  "Change folder": [
    "Changer",
    "폴더 변경",
    "更改文件夹",
    "變更資料夾",
    "மாற்று",
  ],
  "Open folder": ["Ouvrir", "폴더 열기", "打开文件夹", "打開資料夾", "திற"],
  "What it remembers": [
    "Ce qu’il retient",
    "기억하는 내용",
    "它记住的内容",
    "它記住的內容",
    "அது நினைவில் வைப்பவை",
  ],
  "Say “Remember that…”. You can edit this file.": [
    "Dites « Retiens que… ». Vous pouvez modifier ce fichier.",
    "“기억해 줘…”라고 말하세요. 이 파일은 직접 편집할 수 있습니다.",
    "说“请记住……”。您可以编辑此文件。",
    "說「請記住……」。您可以編輯此檔案。",
    "“நினைவில் வை…” என்று சொல்லுங்கள். இந்தக் கோப்பைத் திருத்தலாம்.",
  ],
  "What it remembers goes to Google with your requests. Your other notes in this folder are never read.":
    [
      "Ce qu’il retient part chez Google avec vos demandes. Vos autres notes dans ce dossier ne sont jamais lues.",
      "기억하는 내용은 요청과 함께 Google로 전송됩니다. 이 폴더의 다른 메모는 읽지 않습니다.",
      "它记住的内容会随您的请求发送给 Google。此文件夹中的其他笔记绝不会被读取。",
      "它記住的內容會隨您的要求傳送給 Google。此資料夾中的其他筆記絕不會被讀取。",
      "அது நினைவில் வைப்பவை உங்கள் கோரிக்கைகளுடன் Google க்குச் செல்லும். இந்தக் கோப்புறையில் உள்ள மற்ற குறிப்புகள் ஒருபோதும் படிக்கப்படாது.",
    ],
};
function ownText(locale, text, values = {}) {
  const message = ownTexts[text]?.[ownLanguages.indexOf(locale)] ?? text;
  return message.replace(/\{([a-z]+)\}/g, (token, key) =>
    Object.hasOwn(values, key) ? String(values[key]) : token,
  );
}
const mine = (text, values) => ownText(uiLanguage, text, values);

function setUiLanguage(locale) {
  uiLanguage = language(locale);
  translateDocument(document, uiLanguage);
}

if (typeof module !== "undefined")
  module.exports = {
    appName,
    plainName,
    language,
    translate,
    translateDocument,
    ownText,
    ownTexts,
    ownLanguages,
    tables: {
      fr: french,
      ko: korean,
      "zh-Hans": simplifiedChinese,
      "zh-Hant": traditionalChinese,
      ta: tamil,
    },
  };
